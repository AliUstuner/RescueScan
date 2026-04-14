import { Link } from 'react-router-dom';
import { Mail, Github, MapPin, Phone } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/5 bg-bg-secondary/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Logo size={36} />
              <div>
                <div className="font-display font-bold text-lg">RescueScan</div>
                <div className="text-xs text-accent-teal tracking-widest uppercase">
                  Afet Bölgelerinde Anında Tıbbi Tanı
                </div>
              </div>
            </div>
            <p className="text-text-secondary text-sm max-w-md leading-relaxed">
              RescueScan, deprem ve afet bölgelerinde sağlık ekipleri için
              geliştirilmiş, saniyeler içinde X-Ray analizi yapabilen yapay zeka
              destekli bir tıbbi görüntüleme platformudur.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-severity-warning/30 bg-severity-warning/5 text-xs text-severity-warning">
              <span className="w-1.5 h-1.5 rounded-full bg-severity-warning animate-pulse-slow" />
              Tıbbi tavsiye değildir — uzman görüşü alınız
            </div>
          </div>

          <div>
            <div className="font-display font-semibold mb-4">Gezin</div>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Ana Sayfa
                </Link>
              </li>
              <li>
                <Link
                  to="/analyze"
                  className="hover:text-white transition-colors"
                >
                  X-Ray Analiz
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-white transition-colors"
                >
                  Hakkında
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="font-display font-semibold mb-4">İletişim</div>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li className="flex items-center gap-2">
                <Mail size={14} className="text-accent-teal" />
                iletisim@rescuescan.health
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="text-accent-teal" />
                +90 (212) 000 00 00
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={14} className="text-accent-teal" />
                İstanbul, Türkiye
              </li>
              <li className="flex items-center gap-2">
                <Github size={14} className="text-accent-teal" />
                github.com/rescuescan
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-secondary">
          <div>© {new Date().getFullYear()} RescueScan. Tüm hakları saklıdır.</div>
          <div className="flex items-center gap-4">
            <span>Powered by Google Gemini 1.5 Pro Vision</span>
            <span className="hidden md:inline">·</span>
            <span>Made with ♥ for first responders</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
