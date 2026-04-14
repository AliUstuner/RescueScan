import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileImage, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

interface Props {
  file: File | null;
  previewUrl: string | null;
  onFile: (file: File | null) => void;
  disabled?: boolean;
}

const MAX_MB = 12;

export default function UploadZone({
  file,
  previewUrl,
  onFile,
  disabled,
}: Props) {
  const onDrop = useCallback(
    (accepted: File[]) => {
      const f = accepted[0];
      if (f) onFile(f);
    },
    [onFile]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } =
    useDropzone({
      onDrop,
      accept: {
        'image/*': ['.jpg', '.jpeg', '.png', '.webp', '.dcm', '.dicom'],
      },
      multiple: false,
      maxSize: MAX_MB * 1024 * 1024,
      disabled,
    });

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {!previewUrl ? (
          <motion.div
            key="dropzone"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            {...getRootProps()}
            className={clsx(
              'relative rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-300 p-10 md:p-14 text-center',
              'bg-white/[0.02] hover:bg-white/[0.04]',
              isDragActive && !isDragReject
                ? 'border-accent-teal bg-accent-teal/5'
                : isDragReject
                  ? 'border-severity-critical bg-severity-critical/5'
                  : 'border-white/15',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          >
            <input {...getInputProps()} />
            <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-blue/20 to-accent-teal/20 border border-accent-blue/30 flex items-center justify-center mb-4">
              <Upload size={28} className="text-accent-teal" />
            </div>
            <h3 className="font-display font-bold text-xl">
              {isDragActive
                ? 'Görüntüyü buraya bırakın'
                : 'X-Ray görüntüsünü sürükleyin veya tıklayın'}
            </h3>
            <p className="mt-2 text-sm text-text-secondary">
              JPG, PNG, WEBP veya DICOM benzeri formatlar · Maks. {MAX_MB} MB
            </p>
            <div className="mt-6 inline-flex items-center gap-2 text-xs text-text-secondary">
              <FileImage size={14} />
              Dosyalarınız sunucuya sadece analiz için gönderilir, saklanmaz.
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/40 shadow-card"
          >
            <img
              src={previewUrl}
              alt="X-Ray önizleme"
              className="w-full h-[320px] md:h-[460px] object-contain bg-black"
            />
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-xs text-text-secondary truncate">
                  Yüklenen Dosya
                </div>
                <div className="font-medium text-sm truncate">
                  {file?.name}
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onFile(null);
                }}
                disabled={disabled}
                className="p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-text-secondary hover:text-white transition-colors disabled:opacity-50"
                aria-label="Dosyayı kaldır"
              >
                <X size={16} />
              </button>
            </div>
            <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 text-[10px] uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-teal animate-pulse-slow" />
              Görüntü hazır
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
