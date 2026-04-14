import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import Analyze from './pages/Analyze';
import About from './pages/About';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      <div className="fixed inset-0 grid-bg pointer-events-none opacity-60" />
      <Navbar />
      <main className="relative flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/analyze" element={<Analyze />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(15, 30, 53, 0.95)',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
            backdropFilter: 'blur(12px)',
            fontFamily: 'Inter, sans-serif',
          },
        }}
      />
    </div>
  );
}
