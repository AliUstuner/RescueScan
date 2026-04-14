import { AlertTriangle } from 'lucide-react';
import clsx from 'clsx';

export default function Disclaimer({
  variant = 'default',
  className,
}: {
  variant?: 'default' | 'compact';
  className?: string;
}) {
  if (variant === 'compact') {
    return (
      <div
        className={clsx(
          'inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-severity-warning/30 bg-severity-warning/5 text-xs text-severity-warning',
          className
        )}
      >
        <AlertTriangle size={12} />
        Bu analiz tıbbi tavsiye değildir, uzman görüşü alınız
      </div>
    );
  }

  return (
    <div
      className={clsx(
        'flex items-start gap-3 p-4 rounded-xl border border-severity-warning/30 bg-severity-warning/5 text-sm',
        className
      )}
    >
      <AlertTriangle
        size={18}
        className="text-severity-warning shrink-0 mt-0.5"
      />
      <div className="text-text-secondary leading-relaxed">
        <span className="font-semibold text-severity-warning">Tıbbi Uyarı: </span>
        Bu analiz yapay zeka tarafından üretilmiştir ve tıbbi tavsiye yerine
        geçmez. Tanı ve tedavi için mutlaka kalifiye bir sağlık profesyoneline
        başvurunuz.
      </div>
    </div>
  );
}
