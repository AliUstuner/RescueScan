import clsx from 'clsx';
import { getSeverityMeta } from '@/utils/severity';
import type { Severity } from '@/types/analysis';

interface Props {
  severity: Severity | string;
  size?: 'sm' | 'md' | 'lg';
  pulse?: boolean;
  className?: string;
}

export default function SeverityBadge({
  severity,
  size = 'md',
  pulse,
  className,
}: Props) {
  const meta = getSeverityMeta(severity);
  const isCritical = meta.label === 'KRİTİK';
  const shouldPulse = pulse ?? isCritical;

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-2 rounded-full font-display font-semibold tracking-wider uppercase border',
        size === 'sm' && 'text-[10px] px-2.5 py-1',
        size === 'md' && 'text-xs px-3 py-1.5',
        size === 'lg' && 'text-sm px-4 py-2',
        meta.bg,
        meta.border,
        meta.text,
        shouldPulse && 'animate-pulse-critical',
        className
      )}
      style={{ color: meta.color }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full animate-pulse-slow"
        style={{ background: meta.color }}
      />
      {meta.label}
    </span>
  );
}
