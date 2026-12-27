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
    <section
      id="faq"
      className="px-4 pt-8 pb-10 sm:px-6 sm:pt-12 sm:pb-14 lg:px-8 lg:pt-16 lg:pb-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.08] font-bold tracking-[-0.025em] text-balance text-[var(--m3-text)]">
              Questions
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[var(--m3-text-muted)] sm:text-lg">
              Quick answers on privacy, supported formats, and installing the APK.
            </p>
          </div>

          <div className="mt-10 space-y-4">
            {items.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.question}
                  className={`overflow-hidden rounded-[22px] border bg-[var(--m3-surface-low)] transition-colors duration-150 hover:border-[var(--m3-accent-border)] ${
                    isOpen ? 'border-[var(--m3-accent-border)]' : 'border-[var(--m3-outline)]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[var(--m3-surface-high)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--m3-primary)] sm:px-7 sm:py-6"
                  >
                    <span className="font-display text-lg font-semibold text-[var(--m3-text)] sm:text-xl">
                      {item.question}
                    </span>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--m3-primary-container)] text-[var(--m3-accent-text)]">
                      <MaterialIcon name={isOpen ? 'remove' : 'add'} className="h-5 w-5" />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="border-t border-[var(--m3-outline)] px-6 pt-5 pb-6 text-base leading-relaxed text-[var(--m3-text-muted)] sm:px-7 sm:pb-7 sm:text-[17px]">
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