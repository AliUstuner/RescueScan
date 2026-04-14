import type { AnalyzeResponse } from '@/types/analysis';

// In dev, Vite proxies /api to localhost:5000. In prod, set VITE_API_URL.
const BASE =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ||
  '';

export async function analyzeImage(file: File): Promise<AnalyzeResponse> {
  const formData = new FormData();
  formData.append('image', file);

  const res = await fetch(`${BASE}/api/analyze`, {
    method: 'POST',
    body: formData,
  });

  let data: AnalyzeResponse;
  try {
    data = (await res.json()) as AnalyzeResponse;
  } catch {
    throw new Error('Sunucudan geçersiz bir yanıt alındı.');
  }

  if (!res.ok) {
    throw new Error(
      data.error || `Analiz başarısız oldu (HTTP ${res.status}).`
    );
  }

  return data;
}

export async function checkHealth(): Promise<{
  status: string;
  geminiConfigured: boolean;
}> {
  const res = await fetch(`${BASE}/api/health`);
  if (!res.ok) throw new Error('API yanıt vermiyor.');
  return res.json();
}
