import { Router, Request, Response } from 'express';
import multer from 'multer';
import { analyzeXrayImage } from '../services/gemini';

const router = Router();

const ACCEPTED_MIME_PREFIXES = ['image/'];
const MAX_BYTES = 12 * 1024 * 1024; // 12 MB

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_BYTES },
  fileFilter: (_req, file, cb) => {
    const ok = ACCEPTED_MIME_PREFIXES.some((prefix) =>
      file.mimetype.startsWith(prefix)
    );
    if (!ok) {
      cb(
        new Error(
          'Sadece görüntü dosyaları kabul edilir (JPG, PNG, DICOM benzeri).'
        )
      );
      return;
    }
    cb(null, true);
  },
});

router.post(
  '/',
  (req: Request, res: Response, next) => {
    upload.single('image')(req, res, (err: unknown) => {
      if (err instanceof multer.MulterError) {
        return res.status(400).json({
          error:
            err.code === 'LIMIT_FILE_SIZE'
              ? 'Görüntü dosyası çok büyük. Maksimum 12 MB yükleyebilirsiniz.'
              : 'Yükleme sırasında bir hata oluştu.',
        });
      }
      if (err instanceof Error) {
        return res.status(400).json({ error: err.message });
      }
      next();
    });
  },
  async (req: Request, res: Response) => {
    try {
      if (!req.file) {
        return res
          .status(400)
          .json({ error: 'Lütfen bir X-Ray görüntüsü yükleyin.' });
      }

      const { buffer, mimetype } = req.file;
      const startedAt = Date.now();

      const result = await analyzeXrayImage(buffer, mimetype);
      const elapsedMs = Date.now() - startedAt;

      return res.json({
        success: !result.error,
        elapsedMs,
        result,
      });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Analiz sırasında beklenmedik bir hata oluştu.';
      console.error('[RescueScan][analyze] error:', err);
      return res.status(500).json({
        success: false,
        error: message,
      });
    }
  }
);

export default router;
