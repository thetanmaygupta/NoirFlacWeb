import { isHolidaySeason } from '../utils/holidayTheme';

interface NoirFlacLogoProps {
  className?: string;
}

export function NoirFlacLogo({ className }: NoirFlacLogoProps) {
  const showSantaHat = isHolidaySeason();
  const svgClassName =
    className ?? (showSantaHat ? 'h-9 w-auto -mt-1' : 'h-7 w-auto');

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        viewBox={showSantaHat ? '0 -8 48 36' : '0 2 48 24'}
        fill="none"
        aria-hidden="true"
        className={svgClassName}
      >
        <path
          d="M8.5 8C5 11.4 5 17 8.5 20.4"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M12.6 21V7.6L20.2 21V7.6"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M24.8 4.8V23.6"
          stroke="var(--m3-primary)"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M36.2 7.6H29.4V21M29.4 14.3H34.8"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M39.5 8C43 11.4 43 17 39.5 20.4"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {showSantaHat && (
          <g transform="translate(-1.5, -0.5) rotate(-14 14 4)">
            <path
              d="M8.2 3.6C9.8 -4.2 17.4 -7.4 24.2 -4.8C27.0 -3.7 28.6 -1.3 29.1 0.7C27.1 -0.5 24.9 -0.5 23.1 0.6C20.7 2.1 19.8 3.6 19.8 3.6H8.2Z"
              fill="#D9383A"
            />
            <path
              d="M18.2 -5.8C21.8 -6.0 25.8 -4.4 28.4 -0.4C26.5 -1.6 24.2 -1.9 22.0 -1.1C20.0 -0.4 18.8 1.2 18.2 3.2H19.8C19.8 3.2 20.7 2.1 23.1 0.6C24.9 -0.5 27.1 -0.5 29.1 0.7C28.6 -1.3 27.0 -3.7 24.2 -4.8C22.2 -5.6 20.2 -5.9 18.2 -5.8Z"
              fill="#B32426"
            />
            <rect
              x="6.8"
              y="1.9"
              width="14.6"
              height="3.4"
              rx="1.7"
              fill="#F8FAFC"
            />
            <circle cx="29.4" cy="1.2" r="2.2" fill="#F8FAFC" />
          </g>
        )}
      </svg>
      <span className="font-display text-lg font-semibold tracking-tight text-[var(--m3-text)]">
        NoirFLAC
      </span>
    </span>
  );
}
