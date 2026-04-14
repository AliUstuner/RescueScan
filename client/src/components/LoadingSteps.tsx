import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Loader2 } from 'lucide-react';
import clsx from 'clsx';

const STEPS = [
  'Görüntü hazırlanıyor',
  'Radyolojik özellikler çıkarılıyor',
  'Anormallikler taranıyor',
  'Yapay zeka modeli çalışıyor',
  'Türkçe rapor derleniyor',
];

export default function LoadingSteps() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrent((c) => Math.min(c + 1, STEPS.length - 1));
    }, 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="card space-y-3 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/10 via-transparent to-accent-teal/5 pointer-events-none" />
      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-accent-blue/20 border border-accent-blue/30 flex items-center justify-center">
              <Loader2 size={18} className="text-accent-teal animate-spin" />
            </div>
            <div className="absolute inset-0 rounded-xl animate-pulse-slow bg-accent-teal/20 blur-xl" />
          </div>
          <div>
            <div className="font-display font-semibold">
              Analiz ediliyor…
            </div>
            <div className="text-xs text-text-secondary">
              Bu işlem genellikle 3-6 saniye sürer
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {STEPS.map((step, i) => {
            const isDone = i < current;
            const isActive = i === current;
            return (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className={clsx(
                  'flex items-center gap-3 p-2.5 rounded-lg transition-colors',
                  isActive && 'bg-accent-blue/10 border border-accent-blue/20'
                )}
              >
                <div className="w-6 h-6 rounded-full flex items-center justify-center">
                  {isDone ? (
                    <CheckCircle2 size={18} className="text-severity-success" />
                  ) : isActive ? (
                    <Loader2 size={16} className="text-accent-teal animate-spin" />
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-white/20" />
                  )}
                </div>
                <span
                  className={clsx(
                    'text-sm',
                    isDone
                      ? 'text-text-secondary line-through decoration-white/10'
                      : isActive
                        ? 'text-white'
                        : 'text-text-secondary/60'
                  )}
                >
                  {step}
                </span>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-4 h-1 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-accent-blue via-accent-teal to-accent-blue bg-[length:200%_100%]"
            animate={{ backgroundPosition: ['0% 50%', '100% 50%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            style={{ width: `${((current + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
