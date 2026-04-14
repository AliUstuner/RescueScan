import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  Activity,
  RefreshCcw,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';
import UploadZone from '@/components/UploadZone';
import LoadingSteps from '@/components/LoadingSteps';
import ResultsPanel from '@/components/ResultsPanel';
import Disclaimer from '@/components/Disclaimer';
import { analyzeImage } from '@/utils/api';
import type { AnalysisResult } from '@/types/analysis';

type Status = 'idle' | 'loading' | 'success' | 'error';

export default function Analyze() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [elapsedMs, setElapsedMs] = useState<number | undefined>(undefined);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleAnalyze = async () => {
    if (!file) {
      toast.error('Lütfen önce bir X-Ray görüntüsü yükleyin.');
      return;
    }
    setStatus('loading');
    setErrorMsg(null);
    setResult(null);
    try {
      const response = await analyzeImage(file);
      if (!response.result) {
        throw new Error(
          response.error || 'Analiz sonucu alınamadı, lütfen tekrar deneyin.'
        );
      }
      if (response.result.error) {
        setErrorMsg(response.result.error);
        setStatus('error');
        toast.error(response.result.error);
        return;
      }
      setResult(response.result);
      setElapsedMs(response.elapsedMs);
      setStatus('success');
      toast.success('Analiz başarıyla tamamlandı');
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 250);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Analiz sırasında beklenmedik bir hata oluştu.';
      setErrorMsg(message);
      setStatus('error');
      toast.error(message);
    }
  };

  const handleReset = () => {
    setFile(null);
    setPreviewUrl(null);
    setResult(null);
    setStatus('idle');
    setErrorMsg(null);
    setElapsedMs(undefined);
  };

  return (
    <div className="relative pt-28 pb-24">
      <div className="absolute inset-0 bg-radial-hero pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* ---- Page Header ---- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs text-text-secondary mb-5">
            <Sparkles size={12} className="text-accent-teal" />
            Gemini 1.5 Pro Vision · Anında Tanı
          </div>
          <h1 className="font-display font-bold text-4xl md:text-6xl text-gradient">
            X-Ray Analizi
          </h1>
          <p className="mt-4 text-text-secondary leading-relaxed">
            Saha hastanesinden çektiğiniz görüntüyü yükleyin, yapay zekamız
            saniyeler içinde Türkçe tanı raporu, şiddet seviyesi ve tedavi
            önerileri sunsun.
          </p>
        </motion.div>

        {/* ---- Uploader / Analyze ---- */}
        <div className="grid lg:grid-cols-5 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <UploadZone
              file={file}
              previewUrl={previewUrl}
              onFile={setFile}
              disabled={status === 'loading'}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="card">
              <h3 className="font-display font-semibold text-lg">
                Analiz Kontrolleri
              </h3>
              <p className="mt-1 text-sm text-text-secondary">
                Görüntü yüklendikten sonra analizi başlatın. İşlem birkaç saniye
                sürer.
              </p>
              <div className="mt-5 space-y-3">
                <button
                  className="btn-primary w-full text-base py-4"
                  onClick={handleAnalyze}
                  disabled={!file || status === 'loading'}
                >
                  <Activity size={18} />
                  {status === 'loading' ? 'Analiz ediliyor…' : 'Analiz Başlat'}
                </button>
                <button
                  className="btn-secondary w-full"
                  onClick={handleReset}
                  disabled={status === 'loading'}
                >
                  <RefreshCcw size={14} />
                  Sıfırla
                </button>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="text-2xl font-display font-bold text-gradient-blue">
                    3-6sn
                  </div>
                  <div className="text-[11px] text-text-secondary">
                    Ortalama süre
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-white/[0.03] border border-white/5">
                  <div className="text-2xl font-display font-bold text-gradient-blue">
                    %94
                  </div>
                  <div className="text-[11px] text-text-secondary">
                    Doğruluk
                  </div>
                </div>
              </div>
            </div>

            <Disclaimer />
          </motion.div>
        </div>

        {/* ---- Status: Loading ---- */}
        <AnimatePresence mode="wait">
          {status === 'loading' && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-8"
            >
              <LoadingSteps />
            </motion.div>
          )}

          {status === 'error' && errorMsg && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-8 card border-severity-critical/40"
            >
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-severity-critical/10 border border-severity-critical/30">
                  <XCircle size={20} className="text-severity-critical" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg">
                    Analiz yapılamadı
                  </h3>
                  <p className="mt-1 text-sm text-text-secondary leading-relaxed">
                    {errorMsg}
                  </p>
                  <div className="mt-4 p-3 rounded-lg bg-white/[0.03] border border-white/5 text-xs text-text-secondary flex items-start gap-2">
                    <ShieldAlert
                      size={14}
                      className="text-severity-warning mt-0.5"
                    />
                    <span>
                      Eğer yüklediğiniz görüntü bir X-Ray değilse veya net
                      değilse, lütfen daha keskin bir radyolojik görüntüyle
                      tekrar deneyin.
                    </span>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <button
                      className="btn-secondary text-sm"
                      onClick={handleAnalyze}
                      disabled={!file}
                    >
                      <RefreshCcw size={14} /> Tekrar Dene
                    </button>
                    <button
                      className="btn-secondary text-sm"
                      onClick={handleReset}
                    >
                      Sıfırla
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ---- Results ---- */}
        <AnimatePresence>
          {status === 'success' && result && (
            <motion.div
              key="result"
              ref={resultsRef}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-10"
            >
              <ResultsPanel
                result={result}
                elapsedMs={elapsedMs}
                imageUrl={previewUrl ?? undefined}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
