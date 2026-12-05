import { useState, useEffect } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import CustomCursor from '@/components/CustomCursor';
import Home from '@/pages/Home';
import Waitlist from '@/pages/Waitlist';
import { refreshScroll } from '@/lib/gsap';

type Route = 'home' | 'waitlist';

function routeFromHash(): Route {
  return window.location.hash.replace('#', '') === 'waitlist' ? 'waitlist' : 'home';
}

export default function App() {
  const [route, setRoute] = useState<Route>(routeFromHash);

  useEffect(() => {
    const onHash = () => setRoute(routeFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Refresh ScrollTrigger after route change so triggers align to new layout
  useEffect(() => {
    const t = setTimeout(() => refreshScroll(), 100);
    return () => clearTimeout(t);
  }, [route]);

  const navigate = (next: Route) => {
    window.location.hash = next === 'home' ? '' : next;
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <div className="min-h-screen bg-ink text-white">
      <div className="grain" />
      <CustomCursor />
      <Nav onNavigate={navigate} current={route} />
      <main className="relative z-[2]">
        {route === 'waitlist' ? <Waitlist onNavigate={navigate} /> : <Home onNavigate={navigate} />}
      </main>
      {route === 'home' && <Footer onNavigate={navigate} />}
    </div>
  );
}
