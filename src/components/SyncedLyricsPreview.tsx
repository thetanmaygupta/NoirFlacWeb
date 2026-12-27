import { useState } from 'react';
import { MaterialIcon } from './MaterialIcons';

interface SyncedLyricsPreviewProps {
  compact?: boolean;
}

const LYRIC_LINES = [
  { time: '01:58', text: 'Static clears along the silver wire' },
  { time: '02:06', text: 'Every harmonic settles into view' },
  { time: '02:14', text: 'Through midnight glass and quiet violet light' },
  { time: '02:23', text: 'Uncompressed, the room begins to breathe' },
  { time: '02:32', text: 'Hold the tempo as the low end wakes' },
  { time: '02:41', text: 'Nothing lost between the tape and ear' },
];

export function SyncedLyricsPreview({ compact = false }: SyncedLyricsPreviewProps) {
  const [activeIndex, setActiveIndex] = useState(2);
  const [isPlaying, setIsPlaying] = useState(true);

  const currentLine = LYRIC_LINES[activeIndex];
  const progressPercent = Math.round(((activeIndex + 1) / LYRIC_LINES.length) * 68 + 18);

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#050507] px-4 py-3.5 text-left select-none">
      <div className="flex items-center justify-between font-mono text-[10px] text-[#A1A1AA] tabular-nums">
        <span>10:12</span>
        <span>FLAC · LRC</span>
      </div>

      <div className="mt-2.5 flex items-center gap-2.5 border-b border-white/10 pb-2.5">
        <div
          aria-hidden="true"
          className="h-9 w-9 shrink-0 rounded-md bg-gradient-to-br from-[#6D28D9] via-[#2E1065] to-[#111116]"
        />
        <div className="min-w-0">
          <p className="truncate font-display text-xs font-semibold text-[#F4F4F6]">
            Midnight Resonance
          </p>
          <p className="truncate text-[10px] text-[#A1A1AA]">
            Synthwave Collective · Eternal Night
          </p>
        </div>
      </div>

      <div className={`my-auto flex flex-col ${compact ? 'gap-2 py-2' : 'gap-2.5 py-3'}`}>
        {LYRIC_LINES.map((line, index) => {
          const isActive = index === activeIndex;
          const distance = Math.abs(index - activeIndex);
          const rowClass = `group flex items-baseline gap-2 rounded-md px-1.5 py-1 text-left transition-all duration-150 ${
            isActive ? 'bg-[#8B5CF6]/12' : compact ? '' : 'hover:bg-white/[0.03]'
          }`;
          const content = (
            <>
              <span
                className={`shrink-0 font-mono text-[9px] tabular-nums ${
                  isActive ? 'text-[#C4B5FD]' : 'text-[#52525B]'
                }`}
              >
                {line.time}
              </span>
              <span
                className={`leading-snug transition-colors duration-150 ${
                  compact ? 'text-[11px]' : 'text-xs sm:text-[13px]'
                } ${
                  isActive
                    ? 'font-semibold text-white'
                    : distance === 1
                      ? 'font-medium text-[#A1A1AA]'
                      : 'font-normal text-[#52525B]'
                }`}
              >
                {line.text}
              </span>
            </>
          );

          if (compact) {
            return (
              <div key={line.time} className={rowClass}>
                {content}
              </div>
            );
          }

          return (
            <button
              key={line.time}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setActiveIndex(index);
              }}
              className={`${rowClass} cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8B5CF6]`}
            >
              {content}
            </button>
          );
        })}
      </div>

      <div className="border-t border-white/10 pt-2.5">
        <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-[#8B5CF6] transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="mt-1.5 flex items-center justify-between font-mono text-[9px] text-[#71717A] tabular-nums">
          <span>{currentLine.time}</span>
          <span>04:12</span>
        </div>

        <div className="mt-2 flex items-center justify-center gap-4">
          {compact ? (
            <>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#A1A1AA]"
              >
                <MaterialIcon name="skip_previous" className="h-4 w-4" />
              </span>
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8B5CF6] text-white"
              >
                <MaterialIcon name="pause" className="h-4 w-4" />
              </span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[#A1A1AA]"
              >
                <MaterialIcon name="skip_next" className="h-4 w-4" />
              </span>
            </>
          ) : (
            <>
              <button
                type="button"
                aria-label="Previous lyric line"
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveIndex((prev) => (prev > 0 ? prev - 1 : LYRIC_LINES.length - 1));
                }}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#A1A1AA] transition-colors hover:text-white"
              >
                <MaterialIcon name="skip_previous" className="h-4 w-4" />
              </button>

              <button
                type="button"
                aria-label={isPlaying ? 'Pause lyrics preview' : 'Play lyrics preview'}
                onClick={(event) => {
                  event.stopPropagation();
                  setIsPlaying((playing) => !playing);
                }}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[#8B5CF6] text-white transition-colors hover:bg-[#7C3AED]"
              >
                <MaterialIcon
                  name={isPlaying ? 'pause' : 'play_arrow'}
                  className="h-4 w-4"
                />
              </button>

              <button
                type="button"
                aria-label="Next lyric line"
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveIndex((prev) => (prev + 1) % LYRIC_LINES.length);
                }}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#A1A1AA] transition-colors hover:text-white"
              >
                <MaterialIcon name="skip_next" className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
