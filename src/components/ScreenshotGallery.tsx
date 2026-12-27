import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SCREENSHOTS_18, type ScreenshotItem } from '../data/noirflacData';
import type { LiveGitHubData } from '../hooks/useNoirFlacGithub';
import { MaterialIcon } from './MaterialIcons';
import { SyncedLyricsPreview } from './SyncedLyricsPreview';

interface ScreenshotGalleryProps {
  github: LiveGitHubData;
}

interface ScreenVisualProps {
  screen: ScreenshotItem;
  isFirst: boolean;
}

function ScreenVisual({ screen, isFirst }: ScreenVisualProps) {
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);

  useEffect(() => {
    setStage(0);
  }, [screen.id, screen.optimizedUrl, screen.githubUrl]);

  const loadingMode = isFirst ? 'eager' : 'lazy';

  if (stage === 0 && screen.optimizedUrl) {
    return (
      <img
        src={screen.optimizedUrl}
        alt={`NoirFLAC Android app screenshot ${screen.index}`}
        width={364}
        height={759}
        loading={loadingMode}
        decoding="async"
        draggable={false}
        onError={() => setStage(1)}
        className="block h-full w-full select-none object-cover object-top"
      />
    );
  }

  if (stage <= 1) {
    return (
      <img
        src={screen.githubUrl}
        alt={`NoirFLAC Android app screenshot ${screen.index}`}
        width={364}
        height={759}
        loading={loadingMode}
        decoding="async"
        referrerPolicy="no-referrer"
        draggable={false}
        onError={() => {
          if (screen.isInteractiveLyricsFallback || screen.fallbackImageUrl) {
            setStage(2);
          } else {
            setStage(3);
          }
        }}
        className="block h-full w-full select-none object-cover object-top"
      />
    );
  }

  if (stage === 2) {
    if (screen.isInteractiveLyricsFallback) {
      return <SyncedLyricsPreview compact />;
    }
    if (screen.fallbackImageUrl) {
      return (
        <img
          src={screen.fallbackImageUrl}
          alt={`NoirFLAC Android app screenshot ${screen.index}`}
          width={364}
          height={759}
          loading={loadingMode}
          decoding="async"
          referrerPolicy="no-referrer"
          draggable={false}
          onError={() => setStage(3)}
          className={`block h-full w-full select-none object-cover ${screen.fallbackClassName ?? 'scale-100 object-center'}`}
        />
      );
    }
  }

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

export function ScreenshotGallery({ github }: ScreenshotGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mouseDragRef = useRef<{ active: boolean; startX: number; scrollStart: number }>({
    active: false,
    startX: 0,
    scrollStart: 0,
  });

  const screens = useMemo<ScreenshotItem[]>(() => {
    if (!github.liveScreenshots || github.liveScreenshots.length === 0) {
      return SCREENSHOTS_18;
    }

    const fallbackByName = new Map(
      SCREENSHOTS_18.map((slot) => [slot.filename.toLowerCase(), slot])
    );

    return github.liveScreenshots.map((file, idx) => {
      const matched = fallbackByName.get(file.name.toLowerCase());
      if (matched) {
        return {
          ...matched,
          index: idx + 1,
          githubUrl: file.downloadUrl,
        };
      }
      return {
        id: `screen-${String(idx + 1).padStart(2, '0')}`,
        index: idx + 1,
        filename: file.name,
        caption: `Screen ${idx + 1}`,
        summary: 'NoirFLAC Android music player interface.',
        specs: file.name,
        githubUrl: file.downloadUrl,
      };
    });
  }, [github.liveScreenshots]);

  const safeIndex = Math.min(activeIndex, screens.length - 1);

  const getStepSize = () => (window.innerWidth >= 768 ? 3 : 1);

  const scrollToIndex = useCallback(
    (targetIdx: number) => {
      const wrapped = (targetIdx + screens.length) % screens.length;
      const track = trackRef.current;
      const slide = slideRefs.current[wrapped];
      if (!track || !slide) return;

      track.scrollTo({
        left: Math.max(0, slide.offsetLeft),
        behavior: 'smooth',
      });
      setActiveIndex(wrapped);
    },
    [screens.length]
  );

  const goPrev = useCallback(() => {
    const step = getStepSize();
    scrollToIndex(safeIndex - step);
  }, [safeIndex, scrollToIndex]);

  const goNext = useCallback(() => {
    const step = getStepSize();
    scrollToIndex(safeIndex + step);
  }, [safeIndex, scrollToIndex]);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const trackLeft = track.scrollLeft;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;

    for (let i = 0; i < screens.length; i += 1) {
      const slide = slideRefs.current[i];
      if (!slide) continue;
      const dist = Math.abs(slide.offsetLeft - trackLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = i;
      }
    }

    setActiveIndex(closestIdx);
  }, [screens.length]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    mouseDragRef.current = {
      active: true,
      startX: e.clientX,
      scrollStart: track.scrollLeft,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mouseDragRef.current.active || !trackRef.current) return;
    const dx = e.clientX - mouseDragRef.current.startX;
    trackRef.current.scrollLeft = mouseDragRef.current.scrollStart - dx;
  };

  const handleMouseUp = () => {
    mouseDragRef.current.active = false;
  };

  const visibleCount = typeof window !== 'undefined' && window.innerWidth >= 768 ? 3 : 1;
  const progressPercent = Math.min(100, ((safeIndex + visibleCount) / screens.length) * 100);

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
              onClick={goPrev}
              aria-label="Previous screens"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--m3-outline-strong)] bg-[var(--m3-surface)] text-[var(--m3-text)] transition-colors hover:border-[var(--m3-accent-border)] hover:bg-[var(--m3-surface-high)]"
            >
              <MaterialIcon name="chevron_left" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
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
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') {
              e.preventDefault();
              goPrev();
            } else if (e.key === 'ArrowRight') {
              e.preventDefault();
              goNext();
            }
          }}
          aria-label="NoirFLAC app screenshots. Swipe horizontally or use arrow buttons."
          className="relative mt-3 flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto pb-2 select-none outline-none [scrollbar-width:none] active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-[var(--m3-primary)] [&::-webkit-scrollbar]:hidden"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {screens.map((screen, index) => (
            <div
              key={screen.id}
              ref={(el) => {
                slideRefs.current[index] = el;
              }}
              className="w-[82vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-[2.2rem] bg-[#050507] shadow-[0_20px_54px_rgba(0,0,0,0.55)] md:w-[calc((100%-2rem)/3)] md:max-w-none"
            >
              <div className="aspect-[9/19.4] w-full overflow-hidden">
                <ScreenVisual screen={screen} isFirst={index === 0} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-4 max-w-[220px] px-4">
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-[var(--m3-primary)] transition-[width] duration-200 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </section>
  );
}
