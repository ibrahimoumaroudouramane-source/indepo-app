import { useEffect, useRef } from 'react';
import { ArrowRight, FileText, Bell, Calculator, Check } from 'lucide-react';
import gsap from 'gsap';
import Magnetic from '@/components/Magnetic';
import TiltCard from '@/components/TiltCard';
import { useSplitText, useFadeUp, useReveal, refreshScroll } from '@/lib/gsap';

interface HomeProps {
  onNavigate: (route: 'home' | 'waitlist') => void;
}

const VIDEO_SRC = 'https://assets.mixkit.co/videos/18142/18142-720.mp4';
const VIDEO_FALLBACK = 'https://assets.mixkit.co/videos/47285/47285-720.mp4';

const features = [
  {
    icon: FileText,
    title: 'Factures El Fatoora en 30s',
    description:
      "Décrivez votre mission, l'IA génère une facture conforme à la norme El Fatoora — prête à envoyer.",
  },
  {
    icon: Bell,
    title: 'Rappels Fiscaux et CNSS',
    description:
      'Ne manquez plus une échéance. Indépo vous alerte avant chaque déclaration CNSS, TVA et acompte.',
  },
  {
    icon: Calculator,
    title: 'Calcul automatique de la TVA',
    description:
      'La TVA, la retenue à la source et le timbre fiscal calculés automatiquement, sans erreur de calcul.',
  },
];

const steps = [
  { number: '01', title: 'Décrivez votre mission', description: "En une phrase, expliquez ce que vous avez réalisé pour votre client." },
  { number: '02', title: "L'IA génère la facture", description: 'Une facture conforme, complète et prête à envoyer en quelques secondes.' },
  { number: '03', title: 'Envoyez et suivez', description: "Envoyez directement à votre client et suivez le paiement en un coup d'œil." },
];

export default function Home({ onNavigate }: HomeProps) {
  // Split-text refs
  const heroTitleRef = useSplitText<HTMLHeadingElement>({ type: 'lines', stagger: 0.15, duration: 1, y: 0, start: 'top 90%' });
  const problemTitleRef = useSplitText<HTMLHeadingElement>({ type: 'lines', stagger: 0.12, duration: 0.9, start: 'top 80%' });
  const featuresTitleRef = useSplitText<HTMLHeadingElement>({ type: 'lines', stagger: 0.12, duration: 0.9, start: 'top 80%' });
  const processTitleRef = useSplitText<HTMLHeadingElement>({ type: 'lines', stagger: 0.12, duration: 0.9, start: 'top 80%' });
  const ctaTitleRef = useSplitText<HTMLHeadingElement>({ type: 'lines', stagger: 0.1, duration: 0.8, start: 'top 85%' });

  // Fade-up containers
  const heroSubRef = useReveal<HTMLParagraphElement>({ delay: 0.6, start: 'top 90%' });
  const heroCtaRef = useReveal<HTMLDivElement>({ delay: 0.8, start: 'top 90%' });
  const problemBodyRef = useFadeUp<HTMLDivElement>({ stagger: 0.15, start: 'top 75%' });
  const featuresGridRef = useFadeUp<HTMLDivElement>({ stagger: 0.15, start: 'top 75%' });
  const processStepsRef = useFadeUp<HTMLDivElement>({ stagger: 0.2, start: 'top 75%' });
  const ctaListRef = useFadeUp<HTMLUListElement>({ stagger: 0.1, delay: 0.3, start: 'top 85%' });

  // Hero entrance animation (runs on mount, independent of scroll)
  const heroBadgeRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from(heroBadgeRef.current, { opacity: 0, y: 20, duration: 0.6 })
      .from('.hero-video', { opacity: 0, scale: 1.05, duration: 1.4 }, 0);

    // Refresh after mount so triggers measured against final layout
    const t = setTimeout(() => refreshScroll(), 200);
    return () => {
      clearTimeout(t);
      tl.kill();
    };
  }, []);

  return (
    <div className="relative bg-ink">
      {/* ===== HERO ===== */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        {/* Background video */}
        <video
          className="hero-video absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src={VIDEO_SRC} type="video/mp4" />
          <source src={VIDEO_FALLBACK} type="video/mp4" />
        </video>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60" />
        {/* Subtle gold glow at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink via-ink/60 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-24 pb-16 sm:px-8">
          <div
            ref={heroBadgeRef}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/70 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            Propulsé par l'IA · Pour les freelances tunisiens
          </div>

          <h1
            ref={heroTitleRef}
            className="mt-8 max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-tightest text-white sm:text-7xl md:text-8xl"
          >
            La paperasse, c'est fini.
          </h1>

          <p
            ref={heroSubRef}
            className="mt-8 max-w-xl text-lg leading-relaxed text-white/60 sm:text-xl"
          >
            Indépo génère vos factures conformes et vous rappelle vos échéances. Pour les freelances tunisiens.
          </p>

          <div ref={heroCtaRef} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Magnetic
              as="button"
              strength={0.5}
              onClick={() => onNavigate('waitlist')}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-base font-bold text-ink transition-colors hover:bg-gold-300"
            >
              Découvrir Indépo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Magnetic>
            <Magnetic
              as="a"
              href="#fonctionnalites"
              strength={0.3}
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-4 text-base font-semibold text-white transition-colors hover:border-white/60"
            >
              Voir les fonctionnalités
            </Magnetic>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/30 p-1.5">
            <span className="h-2 w-1 animate-bounce rounded-full bg-white/60" />
          </div>
        </div>
      </section>

      {/* ===== PROBLEM ===== */}
      <section id="probleme" className="relative border-t border-white/5 bg-ink">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Le problème</p>
          <h2
            ref={problemTitleRef}
            className="mt-5 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl"
          >
            La conformité n'est pas une option.
          </h2>

          <div ref={problemBodyRef} className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
              <p className="text-6xl font-extrabold tracking-tight text-gold sm:text-7xl">45,6%</p>
              <p className="mt-4 text-lg leading-relaxed text-white/70">
                des indépendants tunisiens ne sont pas couverts par la CNSS.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
              <p className="text-6xl font-extrabold tracking-tight text-white sm:text-7xl">2026</p>
              <p className="mt-4 text-lg leading-relaxed text-white/70">
                la facturation électronique <span className="font-semibold text-gold">El Fatoora</span> devient obligatoire.
              </p>
            </div>
          </div>

          <p className="mt-12 text-2xl font-semibold text-white/80 sm:text-3xl">
            Indépo est là pour vous.
          </p>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section id="fonctionnalites" className="relative border-t border-white/5 bg-ink-50">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Fonctionnalités</p>
          <h2
            ref={featuresTitleRef}
            className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl"
          >
            Tout ce qu'il faut, rien de superflu.
          </h2>

          <div ref={featuresGridRef} className="mt-16 grid gap-6 md:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <TiltCard
                  key={f.title}
                  maxTilt={10}
                  className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.01] p-8"
                >
                  <div className="relative z-10" style={{ transform: 'translateZ(40px)' }}>
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/10 text-gold ring-1 ring-gold/20">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-6 text-xl font-bold tracking-tight text-white">{f.title}</h3>
                    <p className="mt-3 text-base leading-relaxed text-white/50">{f.description}</p>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="process" className="relative border-t border-white/5 bg-ink">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold">Comment ça marche</p>
          <h2
            ref={processTitleRef}
            className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl"
          >
            Trois étapes. C'est tout.
          </h2>

          <div ref={processStepsRef} className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.number} className="relative bg-white/[0.02] p-8 transition-colors hover:bg-white/[0.04] sm:p-10">
                <span className="block text-7xl font-extrabold tracking-tight text-white/10">{s.number}</span>
                <h3 className="mt-4 text-xl font-bold tracking-tight text-white">{s.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-white/50">{s.description}</p>
              </div>
            ))}
          </div>

          {/* CTA band */}
          <div className="mt-16 overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-br from-gold/[0.08] to-transparent p-10 sm:p-14">
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div>
                <h3 ref={ctaTitleRef} className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                  Prêt à dire adieu à la paperasse ?
                </h3>
                <ul ref={ctaListRef} className="mt-5 flex flex-col gap-2 text-white/60 sm:flex-row sm:gap-8">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-gold" /> Accès anticipé
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-gold" /> Gratuit pendant le beta
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-gold" /> Aucune carte bancaire
                  </li>
                </ul>
              </div>
              <Magnetic
                as="button"
                strength={0.5}
                onClick={() => onNavigate('waitlist')}
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-7 py-4 text-base font-bold text-ink transition-colors hover:bg-gold-300"
              >
                Rejoindre la liste
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Magnetic>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
