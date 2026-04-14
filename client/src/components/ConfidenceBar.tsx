import { motion } from 'framer-motion';
import { getSeverityMeta } from '@/utils/severity';
import type { Severity } from '@/types/analysis';

interface Props {
  value: number;
  severity: Severity | string;
}

export default function ConfidenceBar({ value, severity }: Props) {
  const meta = getSeverityMeta(severity);
  const pct = Math.max(0, Math.min(100, value));

  return (
    <div className="w-full">
      <div className="flex justify-between items-center text-xs mb-1">
        <span className="text-text-secondary uppercase tracking-wider">
          Güven
        </span>
        <span className="font-display font-semibold" style={{ color: meta.color }}>
          %{pct.toFixed(0)}
        </span>
      </div>
      <div className="relative h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: `linear-gradient(90deg, ${meta.color}, ${meta.color}bb)`,
            boxShadow: `0 0 12px ${meta.color}66`,
          }}
        />
      </div>
    </div>
  );
}
