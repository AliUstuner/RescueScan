import type { Severity } from '@/types/analysis';

export interface SeverityMeta {
  label: string;
  color: string;
  bg: string;
  border: string;
  glow: string;
  text: string;
}

export const severityMeta: Record<Severity, SeverityMeta> = {
  kritik: {
    label: 'KRİTİK',
    color: '#E53935',
    bg: 'bg-severity-critical/10',
    border: 'border-severity-critical/40',
    glow: 'shadow-glow-red',
    text: 'text-severity-critical',
  },
  orta: {
    label: 'ORTA',
    color: '#F39C12',
    bg: 'bg-severity-warning/10',
    border: 'border-severity-warning/40',
    glow: 'shadow-[0_0_40px_rgba(243,156,18,0.3)]',
    text: 'text-severity-warning',
  },
  hafif: {
    label: 'HAFİF',
    color: '#2ECC71',
    bg: 'bg-severity-success/10',
    border: 'border-severity-success/40',
    glow: 'shadow-[0_0_40px_rgba(46,204,113,0.3)]',
    text: 'text-severity-success',
  },
  normal: {
    label: 'NORMAL',
    color: '#1E6FD9',
    bg: 'bg-severity-normal/10',
    border: 'border-severity-normal/40',
    glow: 'shadow-glow',
    text: 'text-severity-normal',
  },
};

export function getSeverityMeta(severity: Severity | string): SeverityMeta {
  const key = (severity || 'normal').toLowerCase() as Severity;
  return severityMeta[key] ?? severityMeta.normal;
}
