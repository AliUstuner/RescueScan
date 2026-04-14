import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import path from 'path';

import analyzeRouter from './routes/analyze';

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

// ---- Middleware ----
app.use(
  cors({
    origin: [CLIENT_ORIGIN, 'http://localhost:3000', 'http://localhost:5173'],
    credentials: true,
  })
);
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));
app.use(morgan('dev'));

// Basic rate limiting on the AI endpoint to avoid accidental overuse
const analyzeLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error:
      'Çok fazla istek gönderildi. Lütfen bir dakika sonra tekrar deneyin.',
  },
});

// ---- Routes ----
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'RescueScan API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY),
  });
});

app.use('/api/analyze', analyzeLimiter, analyzeRouter);

// ---- 404 ----
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Endpoint bulunamadı',
    path: req.path,
  });
});

// ---- Error handler ----
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[RescueScan][error]', err);
  res.status(500).json({
    error:
      'Sunucuda beklenmedik bir hata oluştu. Lütfen daha sonra tekrar deneyin.',
    detail: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

app.listen(PORT, () => {
  console.log(
    `\n🚑 RescueScan API http://localhost:${PORT} üzerinde çalışıyor`
  );
  console.log(
    `   Gemini API: ${
      process.env.GEMINI_API_KEY ? '✅ yapılandırıldı' : '⚠️  GEMINI_API_KEY eksik'
    }`
  );
  console.log(`   İzin verilen origin: ${CLIENT_ORIGIN}\n`);
});
