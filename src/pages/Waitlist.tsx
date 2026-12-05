import { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle2, Mail, Sparkles, AlertCircle, Loader2 } from 'lucide-react';
import gsap from 'gsap';
import { supabase } from '@/lib/supabase';
import Magnetic from '@/components/Magnetic';
import { useSplitText, useReveal } from '@/lib/gsap';

interface WaitlistProps {
  onNavigate: (route: 'home' | 'waitlist') => void;
}

type Status = 'idle' | 'loading' | 'success' | 'already' | 'error';

export default function Waitlist({ onNavigate }: WaitlistProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  const titleRef = useSplitText<HTMLHeadingElement>({ type: 'lines', stagger: 0.1, duration: 0.8, start: 'top 90%' });
  const cardRef = useReveal<HTMLDivElement>({ delay: 0.3, start: 'top 90%' });

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.wl-badge', { opacity: 0, y: 20, duration: 0.6 });
    return () => {
      tl.kill();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    const { error } = await supabase.from('waitlist').insert({ email: trimmed });

    if (error) {
      if (error.code === '23505') {
        setStatus('already');
      } else {
        setStatus('error');
      }
      return;
    }
    setStatus('success');
  };

  return (
    <div className="animated-gradient relative flex min-h-screen items-center overflow-hidden">
      {/* Decorative glows */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />

      {/* Background video, very subtle */}
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-20"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="https://assets.mixkit.co/videos/47285/47285-360.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center px-5 pt-28 pb-16 sm:px-8">
        <div className="wl-badge inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-bold text-white backdrop-blur-sm">
          <Sparkles className="h-4 w-4 text-gold" />
          Indépo
        </div>

        {status === 'success' ? (
          <div ref={cardRef} className="mt-10 w-full rounded-3xl border border-white/10 bg-white/[0.03] p-10 text-center backdrop-blur-xl sm:p-12">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold/10 ring-1 ring-gold/30">
              <CheckCircle2 className="h-10 w-10 text-gold" />
            </div>
            <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Merci ! Vous êtes sur la liste.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/50">
              Nous vous contacterons dès que l'application est prête. À très vite.
            </p>
            <Magnetic
              as="button"
              strength={0.4}
              onClick={() => onNavigate('home')}
              className="mt-10 inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-gold hover:text-gold"
            >
              Retour à l'accueil
            </Magnetic>
          </div>
        ) : (
          <div ref={cardRef} className="mt-10 w-full rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-xl sm:p-12">
            <h1
              ref={titleRef}
              className="text-center text-4xl font-extrabold leading-tight tracking-tightest text-white sm:text-5xl"
            >
              Rejoignez la liste d'attente.
            </h1>
            <p className="mt-5 text-center text-base leading-relaxed text-white/50 sm:text-lg">
              Soyez parmi les premiers à tester Indépo. Nous vous contacterons dès que l'application est prête.
            </p>

            <form onSubmit={handleSubmit} className="mt-10 space-y-4">
              <div className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/30" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status === 'error' || status === 'already') setStatus('idle');
                  }}
                  placeholder="vous@email.com"
                  className="w-full rounded-2xl border border-white/15 bg-white/5 py-4 pl-12 pr-4 text-base text-white placeholder-white/30 transition focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
                  disabled={status === 'loading'}
                  aria-label="Adresse email"
                />
              </div>

              <Magnetic
                as="button"
                strength={0.3}
                onClick={undefined}
                className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gold px-6 py-4 text-base font-bold text-ink transition-colors hover:bg-gold-300 disabled:opacity-60"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Inscription…
                  </>
                ) : (
                  <>
                    Je m'inscris
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </Magnetic>
            </form>

            {status === 'already' && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-gold/20 bg-gold/[0.06] px-4 py-3 text-sm text-gold">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Cet email est déjà sur la liste d'attente. À très vite !</span>
              </div>
            )}
            {status === 'error' && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-500/20 bg-red-500/[0.06] px-4 py-3 text-sm text-red-400">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Veuillez saisir une adresse email valide.</span>
              </div>
            )}

            <p className="mt-8 text-center text-xs text-white/30">
              Pas de spam. Désinscription en un clic.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
