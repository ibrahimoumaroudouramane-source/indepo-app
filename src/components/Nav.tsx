import { useState, useEffect } from 'react';
import { Sparkles, Menu, X } from 'lucide-react';
import Magnetic from './Magnetic';

interface NavProps {
  onNavigate: (route: 'home' | 'waitlist') => void;
  current: 'home' | 'waitlist';
}

export default function Nav({ onNavigate, current }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (route: 'home' | 'waitlist') => {
    setOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/10 bg-ink/70 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Magnetic
          as="button"
          strength={0.3}
          onClick={() => go('home')}
          className="group flex items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold text-ink transition-transform group-hover:scale-110">
            <Sparkles className="h-4.5 w-4.5" />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-white">Indépo</span>
        </Magnetic>

        <div className="hidden items-center gap-10 md:flex">
          <button
            onClick={() => go('home')}
            className={`text-sm font-medium transition-colors ${
              current === 'home' ? 'text-white' : 'text-white/50 hover:text-white'
            }`}
          >
            Accueil
          </button>
          <a href="#probleme" className="text-sm font-medium text-white/50 transition-colors hover:text-white">
            Le problème
          </a>
          <a href="#fonctionnalites" className="text-sm font-medium text-white/50 transition-colors hover:text-white">
            Fonctionnalités
          </a>
          <a href="#process" className="text-sm font-medium text-white/50 transition-colors hover:text-white">
            Comment ça marche
          </a>
        </div>

        <div className="hidden md:block">
          <Magnetic
            as="button"
            strength={0.4}
            onClick={() => go('waitlist')}
            className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-gold hover:bg-gold hover:text-ink"
          >
            Rejoindre la liste
          </Magnetic>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white md:hidden"
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-ink/95 backdrop-blur-xl md:hidden">
          <div className="space-y-1 px-5 py-4">
            <button
              onClick={() => go('home')}
              className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-white hover:bg-white/5"
            >
              Accueil
            </button>
            <a href="#probleme" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-white/60 hover:bg-white/5">
              Le problème
            </a>
            <a href="#fonctionnalites" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-white/60 hover:bg-white/5">
              Fonctionnalités
            </a>
            <a href="#process" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2.5 text-sm font-medium text-white/60 hover:bg-white/5">
              Comment ça marche
            </a>
            <button
              onClick={() => go('waitlist')}
              className="mt-2 block w-full rounded-lg bg-gold px-3 py-2.5 text-center text-sm font-bold text-ink"
            >
              Rejoindre la liste
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
