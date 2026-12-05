import { Sparkles } from 'lucide-react';

interface FooterProps {
  onNavigate: (route: 'home' | 'waitlist') => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold text-ink">
                <Sparkles className="h-4.5 w-4.5" />
              </span>
              <span className="text-xl font-extrabold tracking-tight text-white">Indépo</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
              La facturation conforme, simplifiée par l'IA. Pensé pour les freelances tunisiens.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:gap-10">
            <button
              onClick={() => onNavigate('waitlist')}
              className="text-sm font-medium text-white/50 transition-colors hover:text-gold"
            >
              Liste d'attente
            </button>
            <a href="#" className="text-sm font-medium text-white/50 transition-colors hover:text-gold">
              Mentions légales
            </a>
            <a href="#" className="text-sm font-medium text-white/50 transition-colors hover:text-gold">
              Contact
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <p className="text-xs text-white/30">
            Projet étudiant — Horizon School of Digital Technologies. © {new Date().getFullYear()} Indépo.
          </p>
        </div>
      </div>
    </footer>
  );
}
