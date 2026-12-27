import { useState } from 'react';
import { FAQ_ITEMS, NOIRFLAC_RELEASE } from '../data/noirflacData';
import { MaterialIcon } from './MaterialIcons';

interface FaqSectionProps {
  releaseDisplayName?: string;
  apkFilename?: string;
  apkSizeLabel?: string | null;
}

export function FaqSection({
  releaseDisplayName = `NoirFLAC ${NOIRFLAC_RELEASE.codename}`,
  apkFilename = NOIRFLAC_RELEASE.apkFilename,
  apkSizeLabel,
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const defaultReleaseDisplayName = `NoirFLAC ${NOIRFLAC_RELEASE.codename}`;
  const liveSize = apkSizeLabel || '800 KB';

  const releaseLabel =
    apkFilename && !/^pulset/i.test(apkFilename)
      ? `${releaseDisplayName} (${apkFilename})`
      : releaseDisplayName;

  const items = FAQ_ITEMS.map((item) => ({
    ...item,
    answer: item.answer
      .replaceAll(defaultReleaseDisplayName, releaseLabel)
      .replaceAll('800 KB', liveSize),
  }));

  return (
    <section id="faq" className="px-4 pt-6 pb-5 sm:px-6 sm:pt-9 sm:pb-7 lg:px-8 lg:pt-12 lg:pb-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-bold tracking-[-0.025em] text-balance text-[var(--m3-text)]">
              Questions
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-base leading-relaxed text-[var(--m3-text-muted)]">
              Quick answers on privacy, supported formats, and installing the APK.
            </p>
          </div>

          <div className="mt-8 space-y-3">
          {items.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.question}
                  className={`overflow-hidden rounded-[20px] border bg-[var(--m3-surface-low)] transition-colors duration-150 hover:border-[var(--m3-accent-border)] ${
                    isOpen ? 'border-[var(--m3-accent-border)]' : 'border-[var(--m3-outline)]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[var(--m3-surface-high)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--m3-primary)] sm:px-6 sm:py-5"
                  >
                    <span className="font-display text-base font-semibold text-[var(--m3-text)] sm:text-lg">
                      {item.question}
                    </span>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--m3-primary-container)] text-[var(--m3-accent-text)]">
                      <MaterialIcon name={isOpen ? 'remove' : 'add'} className="h-4 w-4" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[var(--m3-outline)] px-5 pt-4 pb-5 text-sm leading-relaxed text-[var(--m3-text-muted)] sm:px-6 sm:pb-6 sm:text-[15px]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
          })}
          </div>
        </div>
      </div>
    </section>
  );
}
