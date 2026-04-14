import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Award,
  Brain,
  Cloud,
  Database,
  Globe2,
  HeartHandshake,
  Layers,
  Lightbulb,
  Lock,
  Rocket,
  Server,
  Smartphone,
  Target,
  Users,
} from 'lucide-react';
import Disclaimer from '@/components/Disclaimer';

const pillars = [
  {
    icon: HeartHandshake,
    title: 'İnsan Odaklı',
    desc: '6 Şubat depremi sonrası sahada gözlemlenen eksikleri gideren bir mühendislik projesi.',
  },
  {
    icon: Rocket,
    title: 'Hızlı',
    desc: 'Bir tabletle 30 saniyede kurulup çalışmaya başlayan hafif mimari.',
  },
  {
    icon: Lock,
    title: 'Güvenli',
    desc: 'KVKK ve HIPAA prensipleriyle uyumlu, verilerin saklanmadığı bir akış.',
  },
  {
    icon: Globe2,
    title: 'Evrensel',
    desc: 'Düşük bant genişliği ve çevrimdışı moduyla küresel saha ekipleri için.',
  },
];

const stack = [
  {
    category: 'Frontend',
    icon: Smartphone,
    items: ['React 18', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    color: 'from-accent-blue/20 to-transparent',
  },
  {
    category: 'Backend',
    icon: Server,
    items: ['Node.js', 'Express', 'TypeScript', 'Multer', 'Rate Limiting'],
    color: 'from-accent-teal/20 to-transparent',
  },
  {
    category: 'AI / ML',
    icon: Brain,
    items: [
      'Google Gemini 1.5 Pro',
      'Vision API',
      'Prompt Engineering',
      'JSON Schema',
    ],
    color: 'from-severity-success/20 to-transparent',
  },
  {
    category: 'Altyapı',
    icon: Cloud,
    items: ['Docker-ready', 'Edge Runtime', 'Offline First', 'PWA Ready'],
    color: 'from-severity-warning/20 to-transparent',
  },
];

const team = [
  {
    name: 'Ali Üstüner',
    role: 'Kurucu · Ürün & AI',
    bio: 'AI uygulamaları üzerinde çalışan mühendis ve girişimci.',
    initials: 'AÜ',
    gradient: 'from-accent-blue to-accent-teal',
  },
  {
    name: 'Klinik Danışman',
    role: 'Radyoloji Uzmanı',
    bio: 'Model doğrulama ve bulgu sınıflandırması için klinik danışmanlık.',
    initials: 'RX',
    gradient: 'from-severity-success to-accent-teal',
  },
  {
    name: 'Saha Ekibi',
    role: 'Afet Yönetimi',
    bio: 'Afet bölgelerinde ilk yardım ve triaj deneyimine sahip gönüllüler.',
    initials: 'SA',
    gradient: 'from-severity-warning to-severity-critical',
  },
];

const flowSteps = [
  { label: 'Tablet / Telefon', icon: Smartphone },
  { label: 'HTTPS + Multipart', icon: Layers },
  { label: 'Express API', icon: Server },
  { label: 'Gemini Vision', icon: Brain },
  { label: 'JSON + Türkçe Rapor', icon: Database },
];

export default function About() {
  return (
    <div className="relative pt-28 pb-24">
      <div className="absolute inset-0 bg-radial-hero pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* ---- Header ---- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs text-text-secondary mb-5">
            <Award size={12} className="text-accent-teal" />
            Girişimcilik Yarışması · 2026
          </div>
          <h1 className="font-display font-bold text-4xl md:text-6xl text-gradient">
            Hayat kurtarmak için kod yazıyoruz
          </h1>
          <p className="mt-4 text-text-secondary text-lg leading-relaxed">
            RescueScan, afet bölgelerinde çalışan sağlık ekiplerinin doğru
            kararı daha hızlı vermesi için tasarlanan bir yapay zeka
            platformudur.
          </p>
        </motion.div>

        {/* ---- Story ---- */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid lg:grid-cols-5 gap-6"
        >
          <div className="card lg:col-span-3 relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-60 h-60 bg-accent-blue/10 rounded-full blur-3xl" />
            <div className="relative">
              <div className="inline-flex items-center gap-2 text-accent-teal text-xs uppercase tracking-[0.25em] mb-3">
                <Lightbulb size={14} /> Hikayemiz
              </div>
              <h2 className="font-display font-bold text-3xl text-gradient">
                6 Şubat depremi, bir kod satırının başlangıcıydı
              </h2>
              <div className="mt-5 space-y-4 text-text-secondary leading-relaxed">
                <p>
                  Kahramanmaraş depremleri sonrası saha hastanelerinde
                  gönüllü olarak görev yapan ekiplerden aldığımız geri bildirim
                  netti: X-Ray cihazı vardı, ancak onu yorumlayacak radyolog
                  yoktu. Saatlerce bekleyen görüntüler, gecikmiş tanılar ve
                  kaybedilen zaman…
                </p>
                <p>
                  RescueScan, bu pencereyi kapatmak için doğdu. Bir tablet, bir
                  internet bağlantısı (veya offline modu) ve saniyeler içinde
                  Türkçe bir tanı raporu. Yapay zeka burada radyologların
                  yerini almaz; onlara zaman kazandırır ve ilk triaj kararını
                  destekler.
                </p>
                <p>
                  Hedefimiz, herhangi bir afet bölgesinde bir tabletle
                  açıldığında 30 saniyede çalışmaya başlayan, dünyanın en
                  ulaşılabilir tıbbi görüntüleme asistanını inşa etmek.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="card">
              <div className="inline-flex items-center gap-2 text-accent-teal text-xs uppercase tracking-[0.25em] mb-3">
                <Target size={14} /> Misyon
              </div>
              <p className="text-text-secondary leading-relaxed">
                Acil durumlarda ilk yardım ekiplerine kaliteli radyoloji
                hizmetini saniyeler içinde ulaştırmak.
              </p>
            </div>
            <div className="card">
              <div className="inline-flex items-center gap-2 text-accent-teal text-xs uppercase tracking-[0.25em] mb-3">
                <Rocket size={14} /> Vizyon
              </div>
              <p className="text-text-secondary leading-relaxed">
                Dünyanın her afet bölgesinde çalışabilen, offline ve
                düşük-maliyetli bir AI radyoloji asistanı olmak.
              </p>
            </div>
            <div className="card">
              <div className="inline-flex items-center gap-2 text-accent-teal text-xs uppercase tracking-[0.25em] mb-3">
                <Users size={14} /> Kimler için?
              </div>
              <p className="text-text-secondary leading-relaxed">
                AFAD, Kızılay, sivil toplum örgütleri, saha hastaneleri ve mobil
                sağlık ekipleri.
              </p>
            </div>
          </div>
        </motion.section>

        {/* ---- Architecture ---- */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-accent-teal text-xs uppercase tracking-[0.25em] mb-3">
              Teknik Mimari
            </div>
            <h2 className="font-display font-bold text-4xl text-gradient">
              Hafif, güvenli ve ölçeklenebilir
            </h2>
          </div>

          <div className="card relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/5 via-transparent to-accent-teal/5" />
            <div className="relative flex flex-wrap items-center justify-between gap-6 py-4">
              {flowSteps.map((s, i) => {
                const Icon = s.icon;
                const isLast = i === flowSteps.length - 1;
                return (
                  <div
                    key={s.label}
                    className="flex items-center gap-4 flex-1 min-w-[140px]"
                  >
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.1 }}
                      className="flex flex-col items-center gap-2 text-center w-full"
                    >
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-teal/20 border border-accent-blue/30 flex items-center justify-center">
                        <Icon size={22} className="text-accent-teal" />
                      </div>
                      <div className="text-xs font-medium">{s.label}</div>
                    </motion.div>
                    {!isLast && (
                      <ArrowRight
                        size={18}
                        className="text-text-secondary/40 hidden sm:block shrink-0"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {stack.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="card relative overflow-hidden"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-60 pointer-events-none`}
                  />
                  <div className="relative">
                    <div className="flex items-center gap-2 text-xs text-text-secondary uppercase tracking-widest">
                      <Icon size={14} className="text-accent-teal" />
                      {s.category}
                    </div>
                    <ul className="mt-3 space-y-1.5">
                      {s.items.map((item) => (
                        <li
                          key={item}
                          className="text-sm flex items-center gap-2"
                        >
                          <span className="w-1 h-1 rounded-full bg-accent-teal" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* ---- Pillars ---- */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-accent-teal text-xs uppercase tracking-[0.25em] mb-3">
              Değerlerimiz
            </div>
            <h2 className="font-display font-bold text-4xl text-gradient">
              Ne üzerine inşa ettik?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {pillars.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="card gradient-border"
                >
                  <div className="inline-flex p-2.5 rounded-lg bg-accent-blue/10 border border-accent-blue/20">
                    <Icon size={20} className="text-accent-teal" />
                  </div>
                  <h3 className="mt-4 font-display font-semibold">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">
                    {p.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* ---- Team ---- */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-accent-teal text-xs uppercase tracking-[0.25em] mb-3">
              Ekip
            </div>
            <h2 className="font-display font-bold text-4xl text-gradient">
              Arkasındaki İnsanlar
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {team.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="card text-center relative overflow-hidden"
              >
                <div
                  className={`mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br ${m.gradient} flex items-center justify-center font-display font-bold text-2xl text-white shadow-glow`}
                >
                  {m.initials}
                </div>
                <h3 className="mt-4 font-display font-semibold text-lg">
                  {m.name}
                </h3>
                <div className="text-xs text-accent-teal uppercase tracking-widest">
                  {m.role}
                </div>
                <p className="mt-3 text-sm text-text-secondary leading-relaxed">
                  {m.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ---- Competition ---- */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="card relative overflow-hidden p-10">
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-accent-teal/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-accent-blue/10 rounded-full blur-3xl" />
            <div className="relative grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-accent-teal text-xs uppercase tracking-[0.25em] mb-3">
                  <Award size={14} /> Yarışma Bağlamı
                </div>
                <h3 className="font-display font-bold text-3xl text-gradient">
                  Girişimcilik Yarışması 2026
                </h3>
                <p className="mt-4 text-text-secondary leading-relaxed">
                  RescueScan; sağlık teknolojileri, afet yönetimi ve yapay zeka
                  kesişiminde çalışan genç bir girişim olarak bu yarışmaya
                  katılmaktadır. Proje, finansal sürdürülebilirlik için lisans
                  modeli, kamu işbirlikleri ve bağış destekli açık kaynak
                  dağıtım katmanları ile yapılandırılmıştır.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Hedef Pazar', value: 'Global' },
                  { label: 'İş Modeli', value: 'SaaS + Kamu' },
                  { label: 'TRL Seviyesi', value: 'TRL 6' },
                  { label: 'MVP', value: 'Hazır' },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="p-4 rounded-xl bg-white/[0.03] border border-white/10"
                  >
                    <div className="text-xs text-text-secondary uppercase tracking-widest">
                      {m.label}
                    </div>
                    <div className="mt-1 font-display font-bold text-xl text-gradient-blue">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        <div className="mt-16">
          <Disclaimer />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col items-center gap-4 text-center"
        >
          <h3 className="font-display font-bold text-3xl">
            Denemek için hazır mısınız?
          </h3>
          <p className="text-text-secondary max-w-md">
            İlk X-Ray analizinizi saniyeler içinde alın. Kayıt gerekmez.
          </p>
          <Link to="/analyze" className="btn-primary">
            <Activity size={16} /> Hemen Başla <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
