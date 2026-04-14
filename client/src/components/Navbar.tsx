import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Activity } from 'lucide-react';
import clsx from 'clsx';
import Logo from './Logo';

const links = [
  { to: '/', label: 'Ana Sayfa' },
  { to: '/analyze', label: 'X-Ray Analiz' },
  { to: '/about', label: 'Hakkında' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={clsx(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled
          ? 'glass-strong border-b border-white/5'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Logo size={36} />
              <span className="absolute -inset-1 rounded-lg bg-accent-blue/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display font-bold text-lg text-white tracking-tight">
                RescueScan
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-accent-teal">
                AI · Emergency · Radiology
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  clsx(
                    'relative px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                    isActive
                      ? 'text-white'
                      : 'text-text-secondary hover:text-white'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative z-10">{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="active-nav"
                        className="absolute inset-0 bg-white/5 border border-white/10 rounded-lg"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:block">
            <Link to="/analyze" className="btn-primary text-sm px-5 py-2.5">
              <Activity size={16} />
              X-Ray Analiz Et
            </Link>
          </div>

          <button
            className="md:hidden p-2 rounded-lg border border-white/10 bg-white/5"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menüyü aç/kapa"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-white/5 glass-strong"
          >
            <nav className="px-4 py-4 flex flex-col gap-1">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    clsx(
                      'px-4 py-3 rounded-lg text-sm font-medium',
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'text-text-secondary hover:bg-white/5'
                    )
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link to="/analyze" className="btn-primary mt-2">
                <Activity size={16} />
                X-Ray Analiz Et
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
