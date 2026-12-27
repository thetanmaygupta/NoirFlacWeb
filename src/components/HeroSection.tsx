import { useState } from 'react';
import { NOIRFLAC_LINKS, SCREENSHOTS_18 } from '../data/noirflacData';
import type { LiveGitHubData } from '../hooks/useNoirFlacGithub';
import { MaterialIcon } from './MaterialIcons';

interface HeroSectionProps {
  onOpenInstallGuide: () => void;
  github: LiveGitHubData;
}

export function HeroSection({ onOpenInstallGuide, github }: HeroSectionProps) {
  const [fallbackStage, setFallbackStage] = useState<0 | 1 | 2>(0);

  const heroScreen = SCREENSHOTS_18[17] ?? SCREENSHOTS_18[0];
  const fallbackScreen = SCREENSHOTS_18[0];
  const liveHeroUrl = github.liveScreenshots?.find(
    (file) => file.name.toLowerCase() === 'screen_18.png'
  )?.downloadUrl;

  const imgSrc =
    fallbackStage === 0 && heroScreen.optimizedUrl
      ? heroScreen.optimizedUrl
      : fallbackStage <= 1
        ? liveHeroUrl || heroScreen.githubUrl
        : fallbackScreen.fallbackImageUrl || heroScreen.githubUrl;

  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pt-6 pb-6 sm:px-6 sm:pt-10 sm:pb-10 lg:px-8 lg:pt-14 lg:pb-12"
    >
      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="animate-hero-copy lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--m3-outline)] bg-[var(--m3-surface)] px-3.5 py-1.5 text-xs">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-[var(--m3-primary)] shadow-[0_0_8px_rgba(245,166,35,0.85)]"
              />
              <span className="font-medium text-[var(--m3-text)]">
                Bit-Perfect Lossless
              </span>
              <span aria-hidden="true" className="text-[var(--m3-outline-strong)]">
                ·
              </span>
              <span className="font-mono font-medium text-[var(--m3-primary)] tabular-nums">
                {github.latestTag}
              </span>
            </div>

            <h1 className="text-[32px] leading-[1.08] font-bold tracking-[-0.03em] text-balance sm:text-[clamp(2.5rem,5.5vw,4.35rem)] sm:leading-[1.03] sm:tracking-[-0.035em]">
              <span className="text-[var(--m3-text)]">Bit-Perfect Hi-Res Audio</span>{' '}
              <span className="text-[var(--m3-accent-text)]">
                in{' '}
                <span className="font-mono tracking-[-0.04em] tabular-nums">
                  {github.apkSizeLabel || '800 KB'}
                </span>
                .
              </span>
            </h1>

            <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-[var(--m3-text-muted)] sm:text-lg">
              A lightweight, ad-free Android music player built for local Hi-Res files, gapless playback, and live{' '}
              <span className="font-mono text-[0.92em] text-[var(--m3-text)]">USB DAC</span> &amp; Bluetooth telemetry.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5">
              <button
                type="button"
                onClick={onOpenInstallGuide}
                className="inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[var(--m3-primary)] px-7 py-3.5 text-sm font-bold text-[var(--m3-on-primary)] whitespace-nowrap shadow-[0_10px_28px_rgba(245,166,35,0.24)] transition-all duration-150 hover:bg-[var(--m3-primary-hover)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m3-primary)]"
              >
                <MaterialIcon name="download" className="h-[18px] w-[18px]" />
                <span>Download NoirFLAC</span>
              </button>

              <a
                href={github.repoUrl || NOIRFLAC_LINKS.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border border-[var(--m3-outline-strong)] bg-[var(--m3-surface)] px-7 py-3.5 text-sm font-medium text-[var(--m3-text)] whitespace-nowrap transition-colors duration-150 hover:border-[var(--m3-accent-border)] hover:bg-[var(--m3-surface-high)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m3-primary)]"
              >
                <MaterialIcon name="code" className="h-[18px] w-[18px] text-[var(--m3-accent-text)]" />
                <span>View source</span>
              </a>
            </div>
          </div>

          <div className="animate-hero-device relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
              style={{ background: 'radial-gradient(circle, var(--m3-accent-glow) 0%, transparent 68%)' }}
            />

            <div className="relative mx-auto w-full max-w-[265px]">
              <img
                src={imgSrc}
                alt="NoirFLAC Android music player interface"
                width={265}
                height={552}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (fallbackStage < 2) {
                    setFallbackStage((s) => (s + 1) as 0 | 1 | 2);
                  }
                }}
                className="block h-auto w-full drop-shadow-[0_24px_48px_rgba(0,0,0,0.72)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
