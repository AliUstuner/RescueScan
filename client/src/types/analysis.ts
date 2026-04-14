export type Severity = 'kritik' | 'orta' | 'hafif' | 'normal';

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
  overallSeverity: Severity;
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

export interface AnalyzeResponse {
  success: boolean;
  elapsedMs?: number;
  result?: AnalysisResult;
  error?: string;
}
