import { useEffect, useRef } from 'react';
import { M3_FEATURE_CARDS, type M3FeatureCard } from '../data/noirflacData';
import { MaterialIcon, type MaterialIconName } from './MaterialIcons';

const ICON_MAP: Record<M3FeatureCard['icon'], MaterialIconName> = {
  music: 'music_note',
  disc: 'album',
  bluetooth: 'bluetooth_audio',
  sliders: 'tune',
  shield: 'verified_user',
  palette: 'palette',
};

const TECH_SPEC_REGEX =
  /(24-bit \/ 192 kHz|USB DAC|FLAC|WAV|OPUS|AAC|OGG|MP3|LDAC|ReplayGain|\.lrc|5-band|1:1)/g;

function formatTechnicalCopy(text: string) {
  const parts = text.split(TECH_SPEC_REGEX);
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <span
        key={`${part}-${idx}`}
        className="font-mono text-[0.91em] text-[var(--m3-text)]/90 tabular-nums"
      >
        {part}
      </span>
    ) : (
      part
    )
  );
}

export function CapabilitiesSection() {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-reveal-card]'));
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      cards.forEach((card) => card.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" className="px-4 py-6 sm:px-6 sm:py-9 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-bold tracking-[-0.025em] text-balance text-[var(--m3-text)]">
            NoirFLAC features
          </h2>
          <p className="mt-1.5 text-base leading-relaxed text-[var(--m3-text-muted)]">
            Engineered for instant cold-starts and crisp{' '}
            <span className="font-mono text-[0.92em] text-[var(--m3-text)] tabular-nums">
              24-bit / 192 kHz
            </span>{' '}
            audio playback.
          </p>
        </div>

        <div
          ref={gridRef}
          className="mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        >
          {M3_FEATURE_CARDS.map((card, index) => (
            <article
              key={card.id}
              data-reveal-card
              style={{ transitionDelay: `${(index % 3) * 50}ms` }}
              className="reveal-card flex flex-col rounded-[20px] border border-[var(--m3-outline)] bg-[var(--m3-surface)] p-6 hover:border-[var(--m3-accent-border)] sm:p-7"
            >
              <div className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[14px] border border-[var(--m3-accent-border)] bg-[var(--m3-primary-container)] text-[var(--m3-accent-text)]">
                <MaterialIcon name={ICON_MAP[card.icon]} className="h-[22px] w-[22px]" />
              </div>

              <p className="mt-5 font-mono text-[11px] font-medium tracking-wide text-[var(--m3-accent-text)]">
                {card.kicker}
              </p>

              <h3 className="mt-2 text-xl leading-snug font-semibold tracking-tight text-[var(--m3-text)] sm:text-[1.35rem]">
                {card.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--m3-text-muted)] sm:text-[15px]">
                {formatTechnicalCopy(card.description)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
