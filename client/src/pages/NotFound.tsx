import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Activity } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center px-6 pt-28 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-lg"
      >
        <div className="font-display font-black text-8xl text-gradient-blue">
          404
        </div>
        <h1 className="mt-4 font-display font-bold text-3xl text-gradient">
          Sayfa bulunamadı
        </h1>
        <p className="mt-3 text-text-secondary">
          Aradığınız sayfa mevcut değil veya taşınmış olabilir. Ana sayfaya
          dönebilir ya da analiz aracını başlatabilirsiniz.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
          <Link to="/" className="btn-secondary">
            <Home size={16} /> Ana Sayfa
          </Link>
          <Link to="/analyze" className="btn-primary">
            <Activity size={16} /> X-Ray Analiz
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
