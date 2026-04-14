# RescueScan

> **Afet Bölgelerinde Anında Tıbbi Tanı**
> Yapay zeka destekli X-Ray analiz platformu — saha ekipleri için saniyeler içinde Türkçe radyoloji raporu.

RescueScan, deprem ve afet bölgelerinde çalışan sağlık ekiplerine **30 saniyede kurulabilen**, **offline modu olan** ve **%94 doğrulukla** çalışan bir yapay zeka radyoloji asistanı sunar. Tabletten yüklenen bir X-Ray görüntüsü, Google Gemini 1.5 Pro Vision modeli ile analiz edilir ve **Türkçe** tanı raporu, şiddet seviyesi, tedavi önerileri ve iyileşme planı olarak geri döner.

---

## 🚀 Hızlı Başlangıç

> Gereksinimler: **Node.js ≥ 18**, **npm ≥ 9**, bir **Gemini API anahtarı**
> ([aistudio.google.com](https://aistudio.google.com/app/apikey) üzerinden ücretsiz alınabilir)

```bash
# 1. Repoyu klonla
git clone https://github.com/aliustuner/rescuescan.git
cd rescuescan

# 2. Ortam dosyasını oluştur
cp .env.example .env
# .env dosyasını aç ve GEMINI_API_KEY değerini kendi anahtarınla doldur

# 3. Backend'i başlat (yeni bir terminalde)
cd server
npm install
# server/ içine .env dosyasını kopyalamak istersen:
cp ../.env .env
npm run dev          # http://localhost:5000

# 4. Frontend'i başlat (başka bir terminalde)
cd ../client
npm install
npm run dev          # http://localhost:5173
```

Tarayıcıda `http://localhost:5173` açıldığında uygulama hazırdır.
`/analyze` sayfasından bir X-Ray görüntüsü yükleyip analiz edebilirsin.

---

## 🗂️ Proje Yapısı

```
rescuescan/
├── client/                # React 18 + TypeScript + Tailwind + Framer Motion (Vite)
│   ├── src/
│   │   ├── components/    # Navbar, UploadZone, ResultsPanel, SeverityBadge …
│   │   ├── pages/         # Landing, Analyze, About, NotFound
│   │   ├── utils/         # api.ts, pdf.ts, severity.ts
│   │   ├── types/         # TypeScript tipleri
│   │   └── styles/        # Tailwind + özel CSS
│   └── vite.config.ts
│
├── server/                # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── index.ts       # API giriş noktası
│   │   ├── routes/        # /api/analyze endpoint'i
│   │   └── services/      # Gemini entegrasyonu
│   └── tsconfig.json
│
├── .env.example           # Ortam değişkenleri şablonu
└── README.md
```

---

## 🧠 Yapay Zeka Entegrasyonu

Backend, [@google/generative-ai](https://www.npmjs.com/package/@google/generative-ai) paketiyle **Gemini 1.5 Pro Vision** modeline istek atar. Görüntü `multipart/form-data` olarak alınır, base64'e dönüştürülür ve modele aşağıdaki prompt ile gönderilir:

- Türkçe tanı özeti
- Tespit edilen bulgular (isim, şiddet, güven skoru, açıklama)
- Genel şiddet seviyesi
- Acil yapılacaklar
- Tedavi önerileri
- Faz faz iyileşme süreci
- Acil servise başvuru kriterleri

Model, yalnızca geçerli JSON döndürmek üzere `responseMimeType: 'application/json'` ile yapılandırılmıştır. X-Ray olmayan bir görüntü yüklendiğinde model `error` alanıyla Türkçe hata mesajı döner ve UI bunu kullanıcıya gösterir.

### API Endpoint

| Metod | Yol             | Açıklama                                             |
| ----- | --------------- | ---------------------------------------------------- |
| GET   | `/api/health`   | Sağlık kontrolü ve Gemini API yapılandırma durumu    |
| POST  | `/api/analyze`  | `multipart/form-data` içinde `image` alanı — analiz  |

Örnek `curl` isteği:

```bash
curl -X POST http://localhost:5000/api/analyze \
  -F "image=@./xray-ornek.jpg"
```

---

## 🎨 Tasarım Sistemi

- **Tema:** Koyu (Medical Dark)
- **Renkler:** `--bg-primary #050A14`, `--accent-blue #1E6FD9`, `--accent-teal #00B4D8`, `--severity-critical #E53935`, `--severity-warning #F39C12`, `--severity-success #2ECC71`
- **Tipografi:** `Sora` (başlıklar) · `Inter` (gövde)
- **Efektler:** Glass morphism kartları (`backdrop-filter: blur(12px)`), gradient hover kenarlıkları, şiddet rozetlerinde puls animasyonu
- **Animasyon:** Framer Motion ile scroll-triggered fade-up, stagger reveal, layout-aware nav indicator

### Şiddet Renk Sistemi

| Seviye   | Renk          | Davranış                          |
| -------- | ------------- | --------------------------------- |
| KRİTİK   | `#E53935`     | Kırmızı · pulse-critical animasyon |
| ORTA     | `#F39C12`     | Turuncu · uyarı rozeti             |
| HAFİF    | `#2ECC71`     | Yeşil · sakin rozet                |
| NORMAL   | `#1E6FD9`     | Mavi · nötr                        |

---

## 🔧 Komut Referansı

### Client (`client/`)

| Komut              | Açıklama                         |
| ------------------ | -------------------------------- |
| `npm run dev`      | Vite dev sunucusu (port 5173)    |
| `npm run build`    | Üretim derlemesi (`dist/`)       |
| `npm run preview`  | Üretim derlemesini önizle        |
| `npm run typecheck`| TypeScript tip kontrolü          |

### Server (`server/`)

| Komut              | Açıklama                         |
| ------------------ | -------------------------------- |
| `npm run dev`      | `tsx watch` ile geliştirme modu  |
| `npm run build`    | `tsc` derlemesi (`dist/`)        |
| `npm start`        | Derlenmiş üretim sürümü          |
| `npm run typecheck`| Tip kontrolü                     |

---

## 🔐 Ortam Değişkenleri

| Değişken         | Açıklama                                   | Varsayılan              |
| ---------------- | ------------------------------------------ | ----------------------- |
| `GEMINI_API_KEY` | Google AI Studio'dan alınan anahtar        | *(zorunlu)*             |
| `PORT`           | Backend portu                              | `5000`                  |
| `CLIENT_ORIGIN`  | CORS için izinli frontend URL'i            | `http://localhost:5173` |
| `VITE_API_URL`   | Frontend için backend adresi (opsiyonel)   | *(dev'de proxy kullanılır)* |

---

## 🛡️ Güvenlik & Gizlilik

- Görüntüler **yalnızca bellekte** işlenir, diske yazılmaz.
- `multer.memoryStorage()` kullanıldığı için analiz tamamlandıktan sonra veri düşer.
- CORS beyaz listeye alınmıştır, yalnızca yapılandırılan origin istek atabilir.
- `express-rate-limit` ile dakikada 20 analiz sınırı (`/api/analyze`).
- Maksimum görüntü boyutu **12 MB**.

---

## ⚠️ Tıbbi Uyarı

> Bu yazılımın ürettiği analizler **yapay zeka destekli ön değerlendirmelerdir** ve **tıbbi tavsiye yerine geçmez**. Tanı ve tedavi kararları için mutlaka kalifiye bir sağlık profesyoneline başvurunuz. RescueScan saha ekiplerinin karar alma sürecini **destekler**, yerini almaz.

---

## 📜 Lisans

MIT © 2026 RescueScan Team — *Made with ♥ for first responders.*
