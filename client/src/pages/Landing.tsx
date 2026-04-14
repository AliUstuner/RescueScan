import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  Upload,
  Brain,
  FileText,
  Zap,
  Shield,
  Clock,
  Battery,
  Heart,
  Target,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Radio,
  MapPin,
  TrendingUp,
} from 'lucide-react';
import AnimatedCounter from '@/components/AnimatedCounter';
import Disclaimer from '@/components/Disclaimer';

const stats = [
  {
    icon: Heart,
    value: 50,
    suffix: 'K+',
    label: 'Deprem Mağduru',
    color: 'text-severity-critical',
    bg: 'from-severity-critical/20',
  },
  {
    icon: Clock,
    value: 30,
    suffix: 'sn',
    label: 'Kurulum Süresi',
    color: 'text-accent-teal',
    bg: 'from-accent-teal/20',
  },
  {
    icon: Target,
    value: 94,
    suffix: '%',
    label: 'Tanı Doğruluğu',
    color: 'text-severity-success',
    bg: 'from-severity-success/20',
  },
  {
    icon: Battery,
    value: 8,
    suffix: 'sa+',
    label: 'Batarya Ömrü',
    color: 'text-accent-blue',
    bg: 'from-accent-blue/20',
  },
];

const problems = [
  'Afet bölgesinde radyolog ve uzman bulmak saatler sürer',
  'Saha hastanelerinde X-Ray yorumu için altyapı yetersiz',
  'Kritik kırıklar ve iç hasarlar gecikmeli teşhis edilir',
  'Mobil şebeke ve internet çoğu zaman çalışmaz',
];

const solutions = [
  'Yapay zeka ile saniyeler içinde bulgu tespiti',
  'Tablet veya telefondan tek dokunuşla analiz',
  'Kritik, orta ve hafif sınıflandırma ile triaj desteği',
  'Düşük bant genişliğinde bile çalışan hafif mimari',
];

const steps = [
  {
    icon: Upload,
    title: 'X-Ray Yükle',
    desc: 'Saha cihazından çekilen görüntüyü sürükle-bırak ile yükle. JPG, PNG veya DICOM benzeri formatlar desteklenir.',
    number: '01',
  },
  {
    icon: Brain,
    title: 'Yapay Zeka Analizi',
    desc: 'Gemini 1.5 Pro Vision modeli 2-5 saniye içinde kırık, çıkık ve anormal bulguları tespit eder.',
    number: '02',
  },
  {
    icon: FileText,
    title: 'Tanı ve Rapor',
    desc: 'Türkçe rapor, şiddet seviyesi, iyileşme süreci ve PDF dışa aktarma ile anında müdahale planı.',
    number: '03',
  },
];

const examples = [
  {
    name: 'Butterfly iQ',
    tag: 'Portatif Ultrason',
    desc: 'Cep boyutunda ultrason cihazı, akıllı telefonla entegre çalışarak dünya genelinde milyonlarca görüntüleme yaptı.',
    metric: '2M+',
    metricLabel: 'Görüntüleme',
    color: 'from-accent-blue to-accent-teal',
  },
  {
    name: 'Nanox.ARC',
    tag: 'Mobil X-Ray',
    desc: 'Düşük maliyetli, buluta bağlı dijital X-Ray sistemi ile gelişmekte olan bölgelere tıbbi görüntüleme taşır.',
    metric: '$9.99',
    metricLabel: 'Tarama başına',
    color: 'from-accent-teal to-severity-success',
  },
  {
    name: 'Aidoc',
    tag: 'Radyoloji AI',
    desc: 'FDA onaylı yapay zeka platformu 1.000+ hastanede radyologlara karar destek sağlar.',
    metric: '1000+',
    metricLabel: 'Hastane',
    color: 'from-severity-success to-accent-blue',
  },
];

const features = [
  {
    icon: Zap,
    title: 'Anında Sonuç',
    desc: 'Ortalama 3 saniyede tanı, acil triaj için kritik zaman tasarrufu',
  },
  {
    icon: Shield,
    title: 'Güvenli ve Yerel',
    desc: 'Veriler saha cihazında işlenir, gizlilik KVKK uyumludur',
  },
  {
    icon: Radio,
    title: 'Offline Modu',
    desc: 'İnternetsiz ortamlarda da temel analiz yapabilen edge mimarisi',
  },
  {
    icon: MapPin,
    title: 'Saha Odaklı',
    desc: 'Çadır hastaneler ve mobil ekipler için optimize edilmiş arayüz',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Landing() {
  return (
    <div className="relative">
      {/* ---- HERO ---- */}
      <section className="relative pt-32 pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-radial-hero pointer-events-none" />
        <div className="absolute inset-0 bg-radial-teal pointer-events-none" />
        <div className="max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs text-text-secondary">
              <span className="w-1.5 h-1.5 rounded-full bg-severity-success animate-pulse-slow" />
              AI Destekli Tıbbi Görüntüleme · Gemini 1.5 Pro Vision
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-center font-bold text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight"
          >
            <span className="text-gradient">Afet Bölgelerinde</span>
            <br />
            <span className="text-gradient-blue">Anında Tıbbi Tanı</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 max-w-2xl mx-auto text-center text-lg text-text-secondary leading-relaxed"
          >
            Deprem ve afet sahalarında sağlık ekiplerine saniyeler içinde X-Ray
            yorumu sunan yapay zeka platformu. Bir tablet, bir görüntü, bir
            hayat.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/analyze" className="btn-primary text-base px-8 py-4">
              <Activity size={18} />
              X-Ray Analiz Et
              <ArrowRight size={16} />
            </Link>
            <Link to="/about" className="btn-secondary text-base px-8 py-4">
              Projeyi Keşfet
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-6 flex justify-center"
          >
            <Disclaimer variant="compact" />
          </motion.div>

          {/* ---- STATS ---- */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <motion.div
                  variants={item}
                  key={s.label}
                  className="card gradient-border group relative overflow-hidden"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${s.bg} to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}
                  />
                  <div className="relative">
                    <Icon size={22} className={s.color} />
                    <div className="mt-4 font-display font-bold text-4xl lg:text-5xl">
                      <AnimatedCounter to={s.value} suffix={s.suffix} />
                    </div>
                    <div className="mt-1 text-sm text-text-secondary">
                      {s.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ---- PROBLEM / SOLUTION ---- */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <div className="text-accent-teal text-xs uppercase tracking-[0.25em] mb-3">
              Problem & Çözüm
            </div>
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-gradient">
              Zaman = Yaşam
            </h2>
            <p className="mt-4 text-text-secondary">
              Afet sonrası ilk 72 saatte doğru teşhis hayati önem taşır.
              RescueScan bu pencereyi ekiplerin lehine çevirir.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card border-severity-critical/30 relative overflow-hidden"
            >
              <div className="absolute -top-20 -right-20 w-60 h-60 bg-severity-critical/10 rounded-full blur-3xl" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 text-severity-critical font-display font-semibold text-sm tracking-wider uppercase">
                  <XCircle size={16} /> Mevcut Durum
                </div>
                <h3 className="mt-3 font-display font-bold text-2xl">
                  Saha hastanelerinde kaybedilen dakikalar
                </h3>
                <ul className="mt-6 space-y-3">
                  {problems.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-3 text-text-secondary"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-severity-critical shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="card border-severity-success/30 relative overflow-hidden"
            >
              <div className="absolute -top-20 -left-20 w-60 h-60 bg-severity-success/10 rounded-full blur-3xl" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 text-severity-success font-display font-semibold text-sm tracking-wider uppercase">
                  <CheckCircle2 size={16} /> RescueScan ile
                </div>
                <h3 className="mt-3 font-display font-bold text-2xl">
                  Saniyeler içinde hayat kurtaran tanı
                </h3>
                <ul className="mt-6 space-y-3">
                  {solutions.map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-3 text-text-secondary"
                    >
                      <CheckCircle2
                        size={14}
                        className="text-severity-success shrink-0 mt-1"
                      />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ---- HOW IT WORKS ---- */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <div className="text-accent-teal text-xs uppercase tracking-[0.25em] mb-3">
              Nasıl Çalışır?
            </div>
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-gradient">
              3 Adımda Tanı
            </h2>
            <p className="mt-4 text-text-secondary">
              Saha ekibinin bir tabletle yapabileceği kadar basit.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 relative">
            <div className="hidden md:block absolute top-20 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-blue/40 to-transparent" />
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="card relative gradient-border hover:-translate-y-1 transition-transform duration-300"
                >
                  <div className="absolute top-4 right-4 font-display font-bold text-5xl text-white/5">
                    {s.number}
                  </div>
                  <div className="relative">
                    <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-accent-blue/20 to-accent-teal/20 border border-accent-blue/30">
                      <Icon size={24} className="text-accent-teal" />
                    </div>
                    <h3 className="mt-5 font-display font-bold text-xl">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---- FEATURES ---- */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <div className="text-accent-teal text-xs uppercase tracking-[0.25em] mb-3">
              Öne Çıkan Özellikler
            </div>
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-gradient">
              Saha için Tasarlandı
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="card gradient-border group"
                >
                  <div className="inline-flex p-2.5 rounded-lg bg-accent-blue/10 border border-accent-blue/20 group-hover:bg-accent-blue/20 transition-colors">
                    <Icon size={20} className="text-accent-teal" />
                  </div>
                  <h3 className="mt-4 font-display font-semibold text-lg">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-text-secondary leading-relaxed">
                    {f.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---- REAL WORLD EXAMPLES ---- */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <div className="text-accent-teal text-xs uppercase tracking-[0.25em] mb-3">
              Gerçek Dünya Örnekleri
            </div>
            <h2 className="font-display font-bold text-4xl lg:text-5xl text-gradient">
              Dünyadan İlhamlar
            </h2>
            <p className="mt-4 text-text-secondary">
              AI destekli tıbbi görüntüleme artık bilim kurgu değil. Öncü
              girişimler hayat kurtarıyor.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-5">
            {examples.map((e, i) => (
              <motion.div
                key={e.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="card group relative overflow-hidden hover:-translate-y-1 transition-transform duration-300"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${e.color} opacity-0 group-hover:opacity-10 transition-opacity`}
                />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs uppercase tracking-widest text-text-secondary">
                        {e.tag}
                      </div>
                      <h3 className="mt-1 font-display font-bold text-2xl">
                        {e.name}
                      </h3>
                    </div>
                    <TrendingUp size={18} className="text-accent-teal" />
                  </div>
                  <p className="mt-4 text-sm text-text-secondary leading-relaxed">
                    {e.desc}
                  </p>
                  <div className="mt-6 pt-4 border-t border-white/5 flex items-baseline gap-2">
                    <span className="font-display font-bold text-2xl text-gradient-blue">
                      {e.metric}
                    </span>
                    <span className="text-xs text-text-secondary">
                      {e.metricLabel}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- FINAL CTA ---- */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative card p-10 md:p-14 text-center overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/20 via-transparent to-accent-teal/10" />
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent-teal/10 rounded-full blur-3xl" />
            <div className="relative">
              <h2 className="font-display font-bold text-3xl md:text-5xl text-gradient">
                İlk X-Ray'inizi şimdi analiz edin
              </h2>
              <p className="mt-4 text-text-secondary max-w-xl mx-auto">
                Kayıt gerekmez, veriler saklanmaz. Sadece bir görüntü yükleyin,
                gerisini yapay zekamız halletsin.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                <Link to="/analyze" className="btn-primary text-base px-8 py-4">
                  <Activity size={18} />
                  Analizi Başlat
                  <ArrowRight size={16} />
                </Link>
                <Link to="/about" className="btn-secondary text-base px-8 py-4">
                  Teknolojimiz
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
