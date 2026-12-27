import { useEffect, useRef, useState } from 'react';
import { NOIRFLAC_LINKS, NOIRFLAC_RELEASE } from '../data/noirflacData';
import { MaterialIcon } from './MaterialIcons';
import { NoirFlacLogo } from './NoirFlacLogo';

interface NavbarProps {
  onSelectInstallTab: (tab: 'install' | 'release') => void;
  downloadUrl: string;
  versionTag?: string;
}

export function Navbar({
  onSelectInstallTab,
  downloadUrl,
  versionTag = NOIRFLAC_RELEASE.version,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const getScrollTop = () =>
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;

    const startScrollY = getScrollTop();
    let touchStartY: number | null = null;

    const closeMenu = () => setMobileOpen(false);

    const handleScroll = (event: Event) => {
      const target = event.target as HTMLElement | Document | Window | null;
      if (target && target !== document && target !== window && 'scrollTop' in target) {
        closeMenu();
        return;
      }
      if (Math.abs(getScrollTop() - startScrollY) > 4) {
        closeMenu();
      }
    };

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) > 2) {
        closeMenu();
      }
    };

    const handleTouchStart = (event: TouchEvent) => {
      if (event.touches.length > 0) {
        touchStartY = event.touches[0].clientY;
      }
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (touchStartY === null || event.touches.length === 0) return;
      if (Math.abs(event.touches[0].clientY - touchStartY) > 8) {
        closeMenu();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (headerRef.current && target && !headerRef.current.contains(target)) {
        closeMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('scroll', handleScroll, { passive: true, capture: true });
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('pointerdown', handlePointerDown, { capture: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('scroll', handleScroll, { capture: true });
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('pointerdown', handlePointerDown, { capture: true });
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleJump = (sectionId: string, tab?: 'install' | 'release') => {
    setMobileOpen(false);
    if (tab) {
      onSelectInstallTab(tab);
    }
    window.setTimeout(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[var(--m3-outline)] bg-[var(--m3-bg)]/88 backdrop-blur-md"
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:h-16 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="text-[var(--m3-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--m3-primary)]"
        >
          <NoirFlacLogo />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[var(--m3-text-muted)] md:flex"
        >
          <a
            href="#features"
            className="py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[var(--m3-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--m3-primary)]"
          >
            Features
          </a>
          <a
            href="#screenshots"
            className="py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[var(--m3-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--m3-primary)]"
          >
            Screenshots
          </a>
          <button
            type="button"
            onClick={() => handleJump('install', 'install')}
            className="cursor-pointer py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[var(--m3-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--m3-primary)]"
          >
            Install APK
          </button>
          <a
            href="#faq"
            className="py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[var(--m3-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--m3-primary)]"
          >
            Questions
          </a>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={downloadUrl || NOIRFLAC_LINKS.releases}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-10 items-center gap-2 rounded-full bg-[var(--m3-primary)] px-5 py-2 text-xs font-semibold text-[var(--m3-on-primary)] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[var(--m3-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m3-primary)] md:inline-flex"
          >
            <MaterialIcon name="download" className="h-4 w-4" />
            <span>
              Download{' '}
              <span className="font-mono tabular-nums">{versionTag}</span>
            </span>
          </a>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((open) => !open)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--m3-outline-strong)] bg-[var(--m3-surface)] text-[var(--m3-text)] transition-colors duration-150 hover:bg-[var(--m3-surface-high)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m3-primary)] md:hidden"
          >
            <MaterialIcon name={mobileOpen ? 'close' : 'menu'} className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: 'scaleX(0)' }}
        className="h-[2px] w-full origin-left bg-[var(--m3-primary)]/80 will-change-transform"
      />

      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        className={`absolute inset-x-0 top-full z-40 overflow-hidden border-b border-[var(--m3-outline-strong)] bg-[var(--m3-surface-low)] shadow-[0_20px_48px_rgba(0,0,0,0.72)] transition-all duration-180 ease-out md:hidden ${
          mobileOpen
            ? 'pointer-events-auto visible translate-y-0 opacity-100'
            : 'pointer-events-none invisible -translate-y-2 opacity-0'
        }`}
      >
        <div className="px-4 pt-3 pb-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            <a
              href="#features"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-12 items-center rounded-full px-4 text-base font-medium text-[var(--m3-text)] transition-colors hover:bg-[var(--m3-surface)]"
            >
              NoirFLAC features
            </a>
            <a
              href="#screenshots"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-12 items-center rounded-full px-4 text-base font-medium text-[var(--m3-text)] transition-colors hover:bg-[var(--m3-surface)]"
            >
              Screenshots
            </a>
            <button
              type="button"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => handleJump('install', 'install')}
              className="flex min-h-12 cursor-pointer items-center rounded-full px-4 text-left text-base font-medium text-[var(--m3-text)] transition-colors hover:bg-[var(--m3-surface)]"
            >
              How to Install APK
            </button>
            <a
              href="#faq"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-12 items-center rounded-full px-4 text-base font-medium text-[var(--m3-text)] transition-colors hover:bg-[var(--m3-surface)]"
            >
              Questions
            </a>
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[var(--m3-outline)] pt-4">
            <a
              href={downloadUrl || NOIRFLAC_LINKS.releases}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-[var(--m3-primary)] px-6 py-3 text-sm font-semibold text-[var(--m3-on-primary)] transition-colors hover:bg-[var(--m3-primary-hover)]"
            >
              <MaterialIcon name="download" className="h-4 w-4" />
              <span>
                Download NoirFLAC{' '}
                <span className="font-mono tabular-nums">{versionTag}</span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
