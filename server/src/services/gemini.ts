import { GoogleGenerativeAI } from '@google/generative-ai';

export interface AnalysisFinding {
  name: string;
  severity: 'kritik' | 'orta' | 'hafif';
  confidence: number;
  description: string;
}

export interface RecoveryPhase {
  phase: string;
  duration: string;
  description: string;
}

export interface AnalysisResult {
  bodyRegion: string;
  findings: AnalysisFinding[];
  overallSeverity: 'kritik' | 'orta' | 'hafif' | 'normal';
  diagnosisSummary: string;
  immediateActions: string[];
  treatmentRecommendations: string[];
  recoveryTimeline: {
    estimatedDuration: string;
    phases: RecoveryPhase[];
  };
  whenToSeekEmergency: string[];
  disclaimer: string;
  error?: string;
}

const SYSTEM_PROMPT = `You are an expert radiologist AI assistant specialized in emergency medicine and disaster response. Analyze the provided X-ray image and return a JSON response with this exact structure:

{
  "bodyRegion": "string (e.g., 'Ön Kol', 'Göğüs', 'Omurga', 'Bacak')",
  "findings": [
    {
      "name": "string (finding name in Turkish)",
      "severity": "kritik | orta | hafif",
      "confidence": number (0-100),
      "description": "string (detailed description in Turkish)"
    }
  ],
  "overallSeverity": "kritik | orta | hafif | normal",
  "diagnosisSummary": "string (2-3 sentences in Turkish)",
  "immediateActions": ["string array of immediate steps in Turkish"],
  "treatmentRecommendations": ["string array in Turkish"],
  "recoveryTimeline": {
    "estimatedDuration": "string (e.g., '6-8 hafta')",
    "phases": [
      {
        "phase": "string (phase name)",
        "duration": "string",
        "description": "string in Turkish"
      }
    ]
  },
  "whenToSeekEmergency": ["string array of red flag symptoms in Turkish"],
  "disclaimer": "Bu analiz yapay zeka tarafından üretilmiştir ve tıbbi tavsiye yerine geçmez."
}

If the image is not an X-ray or medical image, return an error field explaining this in Turkish.
Respond ONLY with valid JSON, no markdown.`;

function stripMarkdownFences(text: string): string {
  return text
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/```$/i, '')
    .trim();
}

function extractJson(text: string): string {
  const cleaned = stripMarkdownFences(text);
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1) return cleaned;
  return cleaned.substring(start, end + 1);
}

export async function analyzeXrayImage(
  imageBuffer: Buffer,
  mimeType: string
): Promise<AnalysisResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY tanımlı değil. Lütfen .env dosyanızı kontrol edin.'
    );
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: 'gemini-1.5-pro-latest',
    generationConfig: {
      temperature: 0.2,
      topP: 0.9,
      maxOutputTokens: 4096,
      responseMimeType: 'application/json',
    },
  });

  const base64 = imageBuffer.toString('base64');

  const result = await model.generateContent([
    { text: SYSTEM_PROMPT },
    {
      inlineData: {
        mimeType,
        data: base64,
      },
    },
  ]);

  const responseText = result.response.text();
  const jsonText = extractJson(responseText);

  let parsed: AnalysisResult;
  try {
    parsed = JSON.parse(jsonText);
  } catch (err) {
    throw new Error(
      'AI yanıtı geçerli bir JSON formatında değil. Lütfen farklı bir görüntü ile tekrar deneyin.'
    );
  }

  if (parsed.error) {
    return parsed;
  }

  // Defensive defaults so the frontend never crashes on missing fields
  return {
    bodyRegion: parsed.bodyRegion || 'Belirtilmemiş',
    findings: Array.isArray(parsed.findings) ? parsed.findings : [],
    overallSeverity: parsed.overallSeverity || 'normal',
    diagnosisSummary: parsed.diagnosisSummary || '',
    immediateActions: Array.isArray(parsed.immediateActions)
      ? parsed.immediateActions
      : [],
    treatmentRecommendations: Array.isArray(parsed.treatmentRecommendations)
      ? parsed.treatmentRecommendations
      : [],
    recoveryTimeline: parsed.recoveryTimeline || {
      estimatedDuration: 'Belirtilmemiş',
      phases: [],
    },
    whenToSeekEmergency: Array.isArray(parsed.whenToSeekEmergency)
      ? parsed.whenToSeekEmergency
      : [],
    disclaimer:
      parsed.disclaimer ||
      'Bu analiz yapay zeka tarafından üretilmiştir ve tıbbi tavsiye yerine geçmez.',
  };
}
