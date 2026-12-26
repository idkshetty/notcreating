import { useCallback, useEffect, useRef, useState } from 'react';
import { LenisProvider, useLenis } from './hooks/useLenis';
import { GlobalSvgMasks } from './components/BrandSvgs';
import { Preloader } from './components/Preloader';
import { PageTransition, type PageTransitionHandle } from './components/PageTransition';
import { CustomCursor } from './components/CustomCursor';
import { LeftRail } from './components/LeftRail';
import { RightHud, type HudTone } from './components/RightHud';
import { NavDrawer } from './components/NavDrawer';
import { ContactDrawers } from './components/ContactDrawers';
import { VimeoModal, type VimeoModalData } from './components/VimeoModal';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { AboutPage } from './pages/AboutPage';
import { TeamPage } from './pages/TeamPage';
import { CastingPage } from './pages/CastingPage';
import { PressPage } from './pages/PressPage';
import { ArticlePage } from './pages/ArticlePage';
import { PrivacyPage } from './pages/PrivacyPage';
import {
  ARTICLE_SLUGS,
  getRouteTitle,
  type ArticleSlug,
  type DrawerIndex,
  type PageRoute,
} from './data/monumentData';

const STATIC_ROUTES: PageRoute[] = [
  '/',
  '/work',
  '/about',
  '/team',
  '/talent',
  '/casting',
  '/press',
  '/privacy-policy',
];

function isArticleSlug(s: string): s is ArticleSlug {
  return (ARTICLE_SLUGS as readonly string[]).includes(s);
}

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

function parseRouteFromLocation(): PageRoute {
  const raw = window.location.pathname;
  const stripped =
    BASE && raw.toLowerCase().startsWith(BASE.toLowerCase()) ? raw.slice(BASE.length) : raw;
  const path = stripped.replace(/\/$/, '') || '/';
  if (STATIC_ROUTES.includes(path as PageRoute)) {
    return path as PageRoute;
  }
  const bare = path.replace(/^\//, '');
  if (isArticleSlug(bare)) {
    return `/${bare}` as PageRoute;
  }
  return '/';
}

function AppInner() {
  const initial = parseRouteFromLocation();
  const [route, setRoute] = useState<PageRoute>(initial);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDrawer, setActiveDrawer] = useState<DrawerIndex | null>(null);
  const [activeVimeo, setActiveVimeo] = useState<VimeoModalData | null>(null);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [hudTone, setHudTone] = useState<HudTone>(initial === '/' ? 'dark' : 'light');
  const [showTagline, setShowTagline] = useState(initial !== '/');

  const transitionRef = useRef<PageTransitionHandle | null>(null);
  const { scrollTo, stop, start } = useLenis();

  // Keep document.title synced with current route
  useEffect(() => {
    document.title = getRouteTitle(route);
  }, [route]);

  // Lock Lenis while preloader, nav drawer, contact drawer, or Vimeo modal is active
  useEffect(() => {
    if (!preloaderDone || menuOpen || activeDrawer !== null || activeVimeo !== null) stop();
    else start();
  }, [preloaderDone, menuOpen, activeDrawer, activeVimeo, stop, start]);

  const navigate = useCallback(
    (nextRoute: PageRoute) => {
      setMenuOpen(false);
      setActiveDrawer(null);
      setActiveVimeo(null);
      if (nextRoute === route) {
        scrollTo(0, { duration: 0.9 });
        return;
      }

      const performSwap = () => {
        window.history.pushState({}, '', `${BASE}${nextRoute}`);
        setRoute(nextRoute);
        scrollTo(0, { immediate: true });
      };

      if (transitionRef.current) {
        transitionRef.current.runTransition(performSwap);
      } else {
        performSwap();
      }
    },
    [route, scrollTo],
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromLocation());
      setActiveDrawer(null);
      setActiveVimeo(null);
      setMenuOpen(false);
      scrollTo(0, { immediate: true });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [scrollTo]);

  useEffect(() => {
    const checkHudTone = () => {
      const y = window.scrollY;
      const vh = window.innerHeight || 900;
      setShowTagline(route !== '/' || y > vh * 0.4);

      if (route === '/' && window.innerWidth >= 1025) {
        const ratio = y / vh;
        if (ratio < 0.42) setHudTone('dark');
        else if (ratio >= 13.55 && ratio < 15.45) setHudTone('dark');
        else setHudTone('light');
        return;
      }

      const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-hud-tone]'));
      const probeY = 48;
      let activeTone: HudTone = route === '/' && y < vh * 0.42 ? 'dark' : 'light';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const t = sec.getAttribute('data-hud-tone');
          if (t === 'dark' || t === 'light' || t === 'piper') activeTone = t;
        }
      }
      setHudTone(activeTone);
    };

    checkHudTone();
    window.addEventListener('scroll', checkHudTone, { passive: true });
    window.addEventListener('resize', checkHudTone, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkHudTone);
      window.removeEventListener('resize', checkHudTone);
    };
  }, [route]);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const currentBare = route.replace(/^\//, '');
  const activeArticleSlug = isArticleSlug(currentBare) ? currentBare : null;

  return (
    <div className="min-h-screen w-full bg-[#760000]">
      <GlobalSvgMasks />
      <Preloader isHome={initial === '/'} onComplete={handlePreloaderComplete} />
      <PageTransition ref={transitionRef} />
      <CustomCursor />
      <ContactDrawers activeDrawer={activeDrawer} onClose={() => setActiveDrawer(null)} />
      <VimeoModal video={activeVimeo} onClose={() => setActiveVimeo(null)} />

      <LeftRail
        menuOpen={menuOpen}
        ready={preloaderDone}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onNavigate={navigate}
      />

      <NavDrawer
        open={menuOpen}
        currentRoute={route}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigate}
      />

      <RightHud tone={hudTone} showTagline={showTagline} />

      <main className="app-shell">
        {route === '/' && (
          <HomePage
            ready={preloaderDone}
            onNavigate={navigate}
            onOpenDrawer={(idx) => setActiveDrawer(idx)}
            onOpenVimeo={(video) => setActiveVimeo(video)}
          />
        )}
        {route === '/work' && (
          <WorkPage
            onNavigate={navigate}
            onOpenDrawer={(idx) => setActiveDrawer(idx)}
            onOpenVimeo={(video) => setActiveVimeo(video)}
          />
        )}
        {route === '/about' && (
          <AboutPage onNavigate={navigate} onOpenDrawer={(idx) => setActiveDrawer(idx)} />
        )}
        {route === '/team' && (
          <TeamPage onNavigate={navigate} onOpenDrawer={(idx) => setActiveDrawer(idx)} />
        )}
        {(route === '/talent' || route === '/casting') && (
          <CastingPage onNavigate={navigate} onOpenDrawer={(idx) => setActiveDrawer(idx)} />
        )}
        {route === '/press' && (
          <PressPage onNavigate={navigate} onOpenDrawer={(idx) => setActiveDrawer(idx)} />
        )}
        {route === '/privacy-policy' && (
          <PrivacyPage onNavigate={navigate} onOpenDrawer={(idx) => setActiveDrawer(idx)} />
        )}
        {activeArticleSlug && (
          <ArticlePage
            slug={activeArticleSlug}
            onNavigate={navigate}
            onOpenDrawer={(idx) => setActiveDrawer(idx)}
          />
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <LenisProvider>
      <AppInner />
    </LenisProvider>
  );
}
