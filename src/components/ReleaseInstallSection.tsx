import {
  INSTALL_STEPS,
  NOIRFLAC_LINKS,
  NOIRFLAC_RELEASE,
  RELEASE_NOTES_V12,
} from '../data/noirflacData';
import type { LiveGitHubData } from '../hooks/useNoirFlacGithub';
import { MaterialIcon } from './MaterialIcons';

export type ReleaseSectionTab = 'install' | 'release';

interface ReleaseInstallSectionProps {
  activeTab: ReleaseSectionTab;
  onTabChange: (tab: ReleaseSectionTab) => void;
  github: LiveGitHubData;
}

export function ReleaseInstallSection({
  activeTab,
  onTabChange,
  github,
}: ReleaseInstallSectionProps) {
  const releaseDisplayName =
    github.releaseDisplayName || `NoirFLAC ${NOIRFLAC_RELEASE.codename}`;
  const releaseTitle = github.latestName || NOIRFLAC_RELEASE.fullTitle;
  const apkFilename = github.apkFilename || NOIRFLAC_RELEASE.apkFilename;
  const apkDownloadUrl = github.apkDownloadUrl || NOIRFLAC_LINKS.releases;
  const releaseUrl = github.releaseUrl || NOIRFLAC_LINKS.releases;
  const releaseNotes =
    github.releaseNotes && github.releaseNotes.length > 0
      ? github.releaseNotes
      : RELEASE_NOTES_V12;
  const notesGridCols =
    releaseNotes.length === 1
      ? 'lg:grid-cols-1'
      : releaseNotes.length === 2
        ? 'lg:grid-cols-2'
        : 'lg:grid-cols-3';

  const apkLabel = /^pulset/i.test(apkFilename)
    ? 'the latest release APK'
    : apkFilename;

  const dynamicInstallSteps = INSTALL_STEPS.map((step) =>
    step.number === '01'
      ? {
          ...step,
          title: `Download ${releaseDisplayName}`,
          detail: `Tap Download APK above or grab ${apkLabel} from GitHub Releases on your Android phone.`,
        }
      : step
  );

  return (
    <section id="install" className="px-4 py-6 sm:px-6 sm:py-9 lg:px-8 lg:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--m3-outline)] bg-[var(--m3-surface)] px-3 py-1 font-mono text-xs text-[var(--m3-text-muted)] tabular-nums">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--m3-primary)] shadow-[0_0_6px_rgba(245,166,35,0.85)]"
              />
              <span className="text-[var(--m3-text)]">{github.latestTag}</span>
              <span aria-hidden="true" className="text-[var(--m3-outline-strong)]">·</span>
              <span>{github.apkSizeLabel || '800 KB'} APK</span>
            </div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-bold tracking-[-0.025em] text-balance text-[var(--m3-text)]">
              Install &amp; releases
            </h2>
            <p className="mt-1.5 text-base leading-relaxed text-[var(--m3-text-muted)]">
              Install <span className="font-medium text-[var(--m3-text)]">{releaseDisplayName}</span> directly on Android or review what&apos;s new in{' '}
              <span className="font-mono text-[0.92em] text-[var(--m3-text)] tabular-nums">{releaseTitle}</span>.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={apkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[var(--m3-primary)] px-6 py-3 text-sm font-semibold text-[var(--m3-on-primary)] whitespace-nowrap transition-colors duration-150 hover:bg-[var(--m3-primary-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m3-primary)] sm:w-auto"
            >
              <MaterialIcon name="download" className="h-[18px] w-[18px]" />
              <span>Download APK</span>
              <MaterialIcon name="arrow_outward" className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-[24px] border border-[var(--m3-outline)] bg-[var(--m3-surface-low)] p-5 sm:p-8">
          <div
            role="tablist"
            aria-label="Installation guide and release notes"
            className="inline-flex w-full flex-col gap-1 rounded-2xl border border-[var(--m3-outline)] bg-[var(--m3-bg)] p-1.5 sm:w-auto sm:flex-row sm:rounded-full"
          >
            <button
              id="tab-install"
              type="button"
              role="tab"
              aria-selected={activeTab === 'install'}
              aria-controls="panel-install"
              onClick={() => onTabChange('install')}
              className={`min-h-11 cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m3-primary)] sm:rounded-full ${
                activeTab === 'install'
                  ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)]'
                  : 'text-[var(--m3-text-muted)] hover:text-[var(--m3-text)]'
              }`}
            >
              How to Install APK
            </button>

            <button
              id="tab-release"
              type="button"
              role="tab"
              aria-selected={activeTab === 'release'}
              aria-controls="panel-release"
              onClick={() => onTabChange('release')}
              className={`min-h-11 cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--m3-primary)] sm:rounded-full ${
                activeTab === 'release'
                  ? 'bg-[var(--m3-primary)] text-[var(--m3-on-primary)]'
                  : 'text-[var(--m3-text-muted)] hover:text-[var(--m3-text)]'
              }`}
            >
              Release Notes (
              <span className="font-mono text-[0.92em] tabular-nums">
                {releaseTitle}
              </span>
              )
            </button>
          </div>

          {activeTab === 'install' && (
            <div
              id="panel-install"
              role="tabpanel"
              aria-labelledby="tab-install"
              className="mt-7"
            >
              <ol className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
                {dynamicInstallSteps.map((step) => (
                  <li key={step.number} className="flex flex-col">
                    <p className="font-mono text-xs font-medium text-[var(--m3-primary)] tabular-nums">
                      Step {step.number}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight text-[var(--m3-text)]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--m3-text-muted)]">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {activeTab === 'release' && (
            <div
              id="panel-release"
              role="tabpanel"
              aria-labelledby="tab-release"
              className="mt-7"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[var(--m3-outline)] pb-6 sm:flex-row sm:items-center">
                <h3 className="text-xl font-bold tracking-tight text-[var(--m3-text)] sm:text-2xl">
                  NoirFLAC {releaseTitle}
                </h3>

                <a
                  href={releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-[var(--m3-primary)] whitespace-nowrap transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--m3-primary)]"
                >
                  <span>Full release notes on GitHub</span>
                  <MaterialIcon name="arrow_outward" className="h-4 w-4" />
                </a>
              </div>

              <div className={`mt-6 grid grid-cols-1 gap-7 ${notesGridCols}`}>
                {releaseNotes.map((group) => (
                  <div key={group.category}>
                    <h4 className="font-display text-base font-semibold text-[var(--m3-text)]">
                      {group.category}
                    </h4>
                    <ul className="mt-3.5 space-y-3 text-sm leading-relaxed text-[var(--m3-text-muted)]">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span aria-hidden="true" className="shrink-0 font-mono text-[var(--m3-primary)]">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
