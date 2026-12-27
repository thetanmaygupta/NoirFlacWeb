import { useCallback, useRef, useState } from 'react';
import { SCREENSHOTS_18, type ScreenshotItem } from '../data/noirflacData';
import { MaterialIcon } from './MaterialIcons';
import { SyncedLyricsPreview } from './SyncedLyricsPreview';

function ScreenVisual({ screen, isEager }: { screen: ScreenshotItem; isEager: boolean }) {
  const [hasError, setHasError] = useState(false);

  if (!hasError && screen.optimizedUrl) {
    return (
      <img
        src={screen.optimizedUrl}
        alt={`NoirFLAC Android app screenshot ${screen.index}`}
        width={364}
        height={759}
        loading={isEager ? 'eager' : 'lazy'}
        decoding={isEager ? 'sync' : 'async'}
        draggable={false}
        onError={() => setHasError(true)}
        className="block h-full w-full select-none object-cover object-top"
      />
    );
  }

  if (screen.isInteractiveLyricsFallback) return <SyncedLyricsPreview compact />;

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#0B0B0E] p-6 text-center">
      <div className="inline-flex h-14 w-14 items-center justify-center rounded-[14px] border border-[var(--m3-outline-strong)] bg-white/8 text-white">
        <MaterialIcon name="album" className="h-7 w-7" />
      </div>
      <p className="font-mono text-xs text-neutral-400 tabular-nums">
        NoirFLAC · {String(screen.index).padStart(2, '0')}
      </p>
    </div>
  );
}

export function ScreenshotGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dragRef = useRef({ active: false, startX: 0, scrollStart: 0 });

  const screens = SCREENSHOTS_18;
  const safeIndex = Math.min(activeIndex, Math.max(0, screens.length - 1));
  const step = () => (window.innerWidth >= 768 ? 3 : 1);

  const scrollToIndex = useCallback(
    (targetIdx: number) => {
      if (!screens.length) return;
      const wrapped = (targetIdx + screens.length) % screens.length;
      const slide = slideRefs.current[wrapped];
      if (trackRef.current && slide) {
        trackRef.current.scrollTo({ left: Math.max(0, slide.offsetLeft), behavior: 'smooth' });
        setActiveIndex(wrapped);
      }
    },
    [screens.length]
  );

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    let closest = 0;
    let minDist = Infinity;
    screens.forEach((_, i) => {
      const slide = slideRefs.current[i];
      if (slide) {
        const dist = Math.abs(slide.offsetLeft - track.scrollLeft);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      }
    });
    setActiveIndex(closest);
  }, [screens]);

  const visibleCount = typeof window !== 'undefined' && window.innerWidth >= 768 ? 3 : 1;
  const progress = screens.length ? Math.min(100, ((safeIndex + visibleCount) / screens.length) * 100) : 0;

  return (
    <section id="screenshots" className="py-4 sm:py-6 lg:py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-bold tracking-[-0.025em] text-balance text-[var(--m3-text)]">
              Inside NoirFLAC.
            </h2>
            <p className="mt-1.5 max-w-xl text-base leading-relaxed text-[var(--m3-text-muted)]">
              Swipe sideways through all{' '}
              <span className="font-mono text-[0.92em] text-[var(--m3-text)] tabular-nums">
                {screens.length}
              </span>{' '}
              screens.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToIndex(safeIndex - step())}
              aria-label="Previous screens"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--m3-outline-strong)] bg-[var(--m3-surface)] text-[var(--m3-text)] transition-colors hover:border-[var(--m3-accent-border)] hover:bg-[var(--m3-surface-high)]"
            >
              <MaterialIcon name="chevron_left" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(safeIndex + step())}
              aria-label="Next screens"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--m3-outline-strong)] bg-[var(--m3-surface)] text-[var(--m3-text)] transition-colors hover:border-[var(--m3-accent-border)] hover:bg-[var(--m3-surface-high)]"
            >
              <MaterialIcon name="chevron_right" className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseDown={(e) => {
            if (trackRef.current) dragRef.current = { active: true, startX: e.clientX, scrollStart: trackRef.current.scrollLeft };
          }}
          onMouseMove={(e) => {
            if (dragRef.current.active && trackRef.current) {
              trackRef.current.scrollLeft = dragRef.current.scrollStart - (e.clientX - dragRef.current.startX);
            }
          }}
          onMouseUp={() => { dragRef.current.active = false; }}
          onMouseLeave={() => { dragRef.current.active = false; }}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') { e.preventDefault(); scrollToIndex(safeIndex - step()); }
            else if (e.key === 'ArrowRight') { e.preventDefault(); scrollToIndex(safeIndex + step()); }
          }}
          aria-label="NoirFLAC app screenshots. Swipe horizontally or use arrow buttons."
          className="relative mt-3 flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto pb-2 select-none outline-none [scrollbar-width:none] active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-[var(--m3-primary)] [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {screens.map((screen, index) => (
            <div
              key={screen.id}
              ref={(el) => { slideRefs.current[index] = el; }}
              className="w-[82vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-[2.2rem] bg-[#050507] shadow-[0_20px_54px_rgba(0,0,0,0.55)] md:w-[calc((100%-2rem)/3)] md:max-w-none"
            >
              <div className="aspect-[9/19.4] w-full overflow-hidden">
                <ScreenVisual screen={screen} isEager={index < 3} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-4 max-w-[220px] px-4">
        <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-[var(--m3-primary)] transition-[width] duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </section>
  );
}
