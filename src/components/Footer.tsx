import { NOIRFLAC_LINKS } from '../data/noirflacData';
import { MaterialIcon } from './MaterialIcons';
import { NoirFlacLogo } from './NoirFlacLogo';

interface FooterProps {
  downloadUrl?: string;
  repoUrl?: string;
  releasesUrl?: string;
  issuesUrl?: string;
}

function getIndianCalendarYear(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
    }).format(new Date());
  } catch {
    return String(new Date().getFullYear());
  }
}

export function Footer({
  downloadUrl = NOIRFLAC_LINKS.releases,
  repoUrl = NOIRFLAC_LINKS.repo,
  releasesUrl = NOIRFLAC_LINKS.releases,
  issuesUrl = NOIRFLAC_LINKS.issues,
}: FooterProps) {
  const currentIndiaYear = getIndianCalendarYear();

  return (
    <footer className="relative z-10 px-4 pt-2 pb-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-[32px] border border-[var(--m3-outline)] bg-[var(--m3-surface-low)] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
          {/* Left: Brand, Tagline & Social Icons */}
          <div className="max-w-sm">
            <a
              href="#top"
              className="inline-block text-[var(--m3-text)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--m3-primary)]"
            >
              <NoirFlacLogo />
            </a>
            <p className="mt-2.5 text-base leading-relaxed text-[var(--m3-text-muted)]">
              Hi-Res Android music player by{' '}
              <a
                href={NOIRFLAC_LINKS.portfolio}
                aria-label="Tanmay Gupta portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--m3-text)] underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
              >
                thetanmaygupta
              </a>
              .
            </p>

            <div className="mt-4 flex items-center gap-3">
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NoirFLAC on GitHub"
                title="GitHub Repository"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--m3-outline-strong)] bg-[var(--m3-surface)] text-[var(--m3-text)] transition-colors hover:border-[var(--m3-accent-border)] hover:bg-[var(--m3-surface-high)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m3-primary)]"
              >
                <MaterialIcon name="code" className="h-5 w-5" />
              </a>
              <a
                href={downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download latest NoirFLAC APK"
                title="Download APK"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--m3-outline-strong)] bg-[var(--m3-surface)] text-[var(--m3-text)] transition-colors hover:border-[var(--m3-accent-border)] hover:bg-[var(--m3-surface-high)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m3-primary)]"
              >
                <MaterialIcon name="download" className="h-5 w-5" />
              </a>
              <a
                href={NOIRFLAC_LINKS.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Developer website"
                title="Website"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--m3-outline-strong)] bg-[var(--m3-surface)] text-[var(--m3-text)] transition-colors hover:border-[var(--m3-accent-border)] hover:bg-[var(--m3-surface-high)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m3-primary)]"
              >
                <MaterialIcon name="language" className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${NOIRFLAC_LINKS.email}`}
                aria-label="Email developer"
                title="Email"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--m3-outline-strong)] bg-[var(--m3-surface)] text-[var(--m3-text)] transition-colors hover:border-[var(--m3-accent-border)] hover:bg-[var(--m3-surface-high)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m3-primary)]"
              >
                <MaterialIcon name="mail" className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right: Navigation Columns */}
          <div className="grid grid-cols-2 gap-12 sm:gap-20">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--m3-text)]">
                Explore
              </p>
              <ul className="mt-3.5 flex flex-col gap-2.5 text-[15px] text-[var(--m3-text-muted)]">
                <li>
                  <a href="#features" className="transition-colors hover:text-[var(--m3-text)]">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#screenshots" className="transition-colors hover:text-[var(--m3-text)]">
                    Screenshots
                  </a>
                </li>
                <li>
                  <a href="#install" className="transition-colors hover:text-[var(--m3-text)]">
                    Install &amp; Releases
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-[var(--m3-text)]">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--m3-text)]">
                Project
              </p>
              <ul className="mt-3.5 flex flex-col gap-2.5 text-[15px] text-[var(--m3-text-muted)]">
                <li>
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--m3-text)]"
                  >
                    <span>GitHub</span>
                    <MaterialIcon name="arrow_outward" className="h-4 w-4" />
                  </a>
                </li>
                <li>
                  <a
                    href={releasesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--m3-text)]"
                  >
                    <span>Releases</span>
                    <MaterialIcon name="arrow_outward" className="h-4 w-4" />
                  </a>
                </li>
                <li>
                  <a
                    href={issuesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--m3-text)]"
                  >
                    <span>Report a Bug</span>
                    <MaterialIcon name="arrow_outward" className="h-4 w-4" />
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy.html"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--m3-text)]"
                  >
                    <span>Privacy Policy</span>
                    <MaterialIcon name="arrow_outward" className="h-4 w-4" />
                  </a>
                </li>
                <li>
                  <a
                    href="/sitemap.xml"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--m3-text)]"
                  >
                    <span>Sitemap</span>
                    <MaterialIcon name="arrow_outward" className="h-4 w-4" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-6 flex flex-col gap-2 border-t border-[var(--m3-outline)] pt-5 text-sm text-[var(--m3-text-subtle)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentIndiaYear} All rights reserved to{' '}
            <a
              href={NOIRFLAC_LINKS.developer}
              aria-label="Tanmay Gupta on GitHub"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--m3-text-muted)] underline decoration-white/25 underline-offset-4 transition-colors hover:text-[var(--m3-text)] hover:decoration-white"
            >
              @thetanmaygupta
            </a>
            .
          </p>
          <p className="font-mono text-xs text-[var(--m3-text-subtle)]">
            Bit-Perfect Local Audio
          </p>
        </div>
      </div>
    </footer>
  );
}