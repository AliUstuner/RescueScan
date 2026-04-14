import type { ComponentType } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  Bone,
  CalendarClock,
  Download,
  HeartPulse,
  ListChecks,
  Stethoscope,
  Timer,
  TriangleAlert,
} from 'lucide-react';
import SeverityBadge from './SeverityBadge';
import ConfidenceBar from './ConfidenceBar';
import Disclaimer from './Disclaimer';
import { getSeverityMeta } from '@/utils/severity';
import { downloadAnalysisPdf } from '@/utils/pdf';
import type { AnalysisResult } from '@/types/analysis';

interface Props {
  result: AnalysisResult;
  elapsedMs?: number;
  imageUrl?: string;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function ResultsPanel({ result, elapsedMs, imageUrl }: Props) {
  const overallMeta = getSeverityMeta(result.overallSeverity);

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-5"
    >
      {/* ---- Header / Summary ---- */}
      <motion.div
        variants={item}
        className="card relative overflow-hidden"
        style={{
          borderColor: `${overallMeta.color}40`,
        }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(600px 200px at 20% 0%, ${overallMeta.color}40, transparent 60%)`,
          }}
        />
        <div className="relative flex flex-col lg:flex-row lg:items-start gap-6">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs uppercase tracking-[0.25em] text-text-secondary">
                Genel Değerlendirme
              </span>
              <SeverityBadge severity={result.overallSeverity} size="md" />
              {elapsedMs && (
                <span className="inline-flex items-center gap-1.5 text-xs text-text-secondary">
                  <Timer size={12} />
                  {(elapsedMs / 1000).toFixed(1)} sn
                </span>
              )}
            </div>
            <h2 className="mt-3 font-display font-bold text-3xl md:text-4xl text-gradient">
              {result.bodyRegion}
            </h2>
            <p className="mt-3 text-text-secondary leading-relaxed">
              {result.diagnosisSummary}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:min-w-[220px]">
            <div className="card !p-4 !rounded-xl bg-white/[0.03]">
              <div className="flex items-center gap-2 text-xs text-text-secondary uppercase tracking-widest">
                <CalendarClock size={12} />
                İyileşme Süresi
              </div>
              <div className="mt-1 font-display font-bold text-xl">
                {result.recoveryTimeline.estimatedDuration}
              </div>
            </div>
            <button
              onClick={() => downloadAnalysisPdf(result, imageUrl)}
              className="btn-primary w-full !py-3"
            >
              <Download size={16} />
              PDF Rapor İndir
            </button>
          </div>
        </div>
      </motion.div>

      {/* ---- Findings ---- */}
      {result.findings.length > 0 && (
        <motion.div variants={item} className="card">
          <SectionHeader
            icon={Bone}
            title="Tespit Edilen Bulgular"
            count={result.findings.length}
          />
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-5 space-y-3"
          >
            {result.findings.map((f, i) => {
              const meta = getSeverityMeta(f.severity);
              return (
                <motion.div
                  key={`${f.name}-${i}`}
                  variants={item}
                  className="p-4 rounded-xl border bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
                  style={{ borderColor: `${meta.color}30` }}
                >
                  <div className="flex flex-wrap items-center gap-3 justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className="w-2.5 h-2.5 rounded-full animate-pulse-slow"
                        style={{ background: meta.color }}
                      />
                      <h4 className="font-display font-semibold">{f.name}</h4>
                    </div>
                    <SeverityBadge severity={f.severity} size="sm" />
                  </div>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                    {f.description}
                  </p>
                  <div className="mt-3">
                    <ConfidenceBar
                      value={f.confidence}
                      severity={f.severity}
                    />
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      )}

      {/* ---- Immediate Actions ---- */}
      {result.immediateActions.length > 0 && (
        <motion.div
          variants={item}
          className="card border-severity-critical/30 relative overflow-hidden"
        >
          <div className="absolute -top-16 -right-16 w-40 h-40 bg-severity-critical/10 rounded-full blur-3xl" />
          <div className="relative">
            <SectionHeader
              icon={AlertTriangle}
              title="Ne Yapmalısınız? (Acil)"
              accent="#E53935"
            />
            <motion.ul
              variants={container}
              initial="hidden"
              animate="show"
              className="mt-5 grid gap-2 md:grid-cols-2"
            >
              {result.immediateActions.map((a, i) => (
                <motion.li
                  key={i}
                  variants={item}
                  className="flex items-start gap-3 p-3 rounded-lg bg-severity-critical/5 border border-severity-critical/20"
                >
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-severity-critical/20 border border-severity-critical/30 text-severity-critical text-xs font-semibold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-sm leading-relaxed">{a}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
      )}

      {/* ---- Treatment ---- */}
      {result.treatmentRecommendations.length > 0 && (
        <motion.div variants={item} className="card">
          <SectionHeader
            icon={Stethoscope}
            title="Tedavi Önerileri"
            accent="#00B4D8"
          />
          <motion.ul
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-5 grid gap-2 md:grid-cols-2"
          >
            {result.treatmentRecommendations.map((a, i) => (
              <motion.li
                key={i}
                variants={item}
                className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/5"
              >
                <ListChecks
                  size={16}
                  className="text-accent-teal mt-0.5 shrink-0"
                />
                <span className="text-sm leading-relaxed text-text-secondary">
                  {a}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      )}

      {/* ---- Recovery Timeline ---- */}
      {result.recoveryTimeline.phases.length > 0 && (
        <motion.div variants={item} className="card">
          <SectionHeader
            icon={HeartPulse}
            title="İyileşme Süreci"
            subtitle={`Tahmini süre: ${result.recoveryTimeline.estimatedDuration}`}
          />
          <div className="mt-6 relative">
            <div className="absolute left-[17px] top-2 bottom-2 w-px bg-gradient-to-b from-accent-blue via-accent-teal to-transparent" />
            <div className="space-y-4">
              {result.recoveryTimeline.phases.map((p, i) => (
                <motion.div
                  key={`${p.phase}-${i}`}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="pl-12 relative"
                >
                  <div className="absolute left-0 top-0 w-9 h-9 rounded-full bg-accent-blue/20 border border-accent-blue/40 flex items-center justify-center font-display font-bold text-sm text-accent-teal">
                    {i + 1}
                  </div>
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h4 className="font-display font-semibold">{p.phase}</h4>
                    <span className="text-xs text-accent-teal">
                      {p.duration}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-text-secondary leading-relaxed">
                    {p.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* ---- Emergency Warnings ---- */}
      {result.whenToSeekEmergency.length > 0 && (
        <motion.div
          variants={item}
          className="card border-severity-warning/40 relative overflow-hidden"
        >
          <div className="absolute -top-16 -left-16 w-40 h-40 bg-severity-warning/10 rounded-full blur-3xl" />
          <div className="relative">
            <SectionHeader
              icon={TriangleAlert}
              title="Ne Zaman Acil Servise Başvurmalısınız?"
              accent="#F39C12"
            />
            <motion.ul
              variants={container}
              initial="hidden"
              animate="show"
              className="mt-5 space-y-2"
            >
              {result.whenToSeekEmergency.map((w, i) => (
                <motion.li
                  key={i}
                  variants={item}
                  className="flex items-start gap-3 p-3 rounded-lg bg-severity-warning/5 border border-severity-warning/20"
                >
                  <AlertTriangle
                    size={16}
                    className="text-severity-warning mt-0.5 shrink-0"
                  />
                  <span className="text-sm leading-relaxed">{w}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </motion.div>
      )}

      {/* ---- Disclaimer ---- */}
      <motion.div variants={item}>
        <Disclaimer />
      </motion.div>
    </motion.div>
  );
}

function SectionHeader({
  icon: Icon,
  title,
  subtitle,
  count,
  accent = '#00B4D8',
}: {
  icon: ComponentType<{
    size?: number;
    className?: string;
    color?: string;
  }>;
  title: string;
  subtitle?: string;
  count?: number;
  accent?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="p-2.5 rounded-lg border"
        style={{
          background: `${accent}15`,
          borderColor: `${accent}40`,
        }}
      >
        <Icon size={18} color={accent} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-display font-semibold text-lg">{title}</h3>
          {typeof count === 'number' && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-text-secondary">
              {count}
            </span>
          )}
        </div>
        {subtitle && (
          <div className="text-xs text-text-secondary mt-0.5">{subtitle}</div>
        )}
      </div>
      <Activity
        size={14}
        className="text-text-secondary opacity-40 hidden md:block"
      />
    </div>
  );
}
