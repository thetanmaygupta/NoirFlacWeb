export type MaterialIconName =
  | 'download'
  | 'code'
  | 'album'
  | 'music_note'
  | 'bluetooth_audio'
  | 'tune'
  | 'verified_user'
  | 'palette'
  | 'menu'
  | 'close'
  | 'chevron_left'
  | 'chevron_right'
  | 'open_in_full'
  | 'arrow_outward'
  | 'arrow_forward'
  | 'content_copy'
  | 'check'
  | 'add'
  | 'remove'
  | 'play_arrow'
  | 'pause'
  | 'skip_previous'
  | 'skip_next'
  | 'mail'
  | 'language';

interface MaterialIconProps {
  name: MaterialIconName;
  className?: string;
}

export function MaterialIcon({ name, className = 'h-5 w-5' }: MaterialIconProps) {
  const baseProps = {
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    'aria-hidden': true as const,
    className: `${className} shrink-0`,
  };

  switch (name) {
    case 'download':
      return (
        <svg {...baseProps}>
          <path d="M12 15.2a1 1 0 0 1-.7-.29l-3.6-3.6a1 1 0 1 1 1.4-1.42L11 11.79V4a1 1 0 1 1 2 0v7.79l1.9-1.9a1 1 0 1 1 1.4 1.42l-3.6 3.6a1 1 0 0 1-.7.29ZM5 20a1 1 0 0 1 0-2h14a1 1 0 1 1 0 2H5Z" />
        </svg>
      );
    case 'code':
      return (
        <svg {...baseProps}>
          <path d="M8.7 16.7a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4l4-4a1 1 0 1 1 1.4 1.4L5.42 12l3.3 3.3a1 1 0 0 1 0 1.4Zm6.6 0a1 1 0 0 1 0-1.4l3.3-3.3-3.3-3.3a1 1 0 0 1 1.4-1.4l4 4a1 1 0 0 1 0 1.4l-4 4a1 1 0 0 1-1.4 0Z" />
        </svg>
      );
    case 'album':
      return (
        <svg {...baseProps}>
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8Zm0-13a5 5 0 1 0 5 5 5 5 0 0 0-5-5Zm0 7a2 2 0 1 1 2-2 2 2 0 0 1-2 2Z" />
        </svg>
      );
    case 'music_note':
      return (
        <svg {...baseProps}>
          <path d="M19 3.5a1.5 1.5 0 0 0-1.78-1.47l-8 1.6A1.5 1.5 0 0 0 8 5.1v9.57A3.5 3.5 0 1 0 10 17.8V9.23l7-1.4v4.84A3.5 3.5 0 1 0 19 15.8V3.5Z" />
        </svg>
      );
    case 'bluetooth_audio':
      return (
        <svg {...baseProps}>
          <path d="M14.2 12l3.1-3.1a1 1 0 0 0 0-1.42l-4.58-4.58A1 1 0 0 0 11 3.6v6.2L7.7 6.5a1 1 0 1 0-1.4 1.42L10.38 12 6.3 16.08a1 1 0 1 0 1.4 1.42L11 14.2v6.2a1 1 0 0 0 1.72.7l4.58-4.58a1 1 0 0 0 0-1.42L14.2 12ZM13 6.4l1.8 1.8L13 10V6.4Zm0 11.2V14l1.8 1.8-1.8 1.8Zm6.3-8.6a1 1 0 0 1 1.41.05 4.4 4.4 0 0 1 0 5.9 1 1 0 1 1-1.46-1.36 2.4 2.4 0 0 0 0-3.18 1 1 0 0 1 .05-1.41Z" />
        </svg>
      );
    case 'tune':
      return (
        <svg {...baseProps}>
          <path d="M4 7a1 1 0 0 1 1-1h6.17a3 3 0 0 1 5.66 0H19a1 1 0 1 1 0 2h-2.17a3 3 0 0 1-5.66 0H5a1 1 0 0 1-1-1Zm0 10a1 1 0 0 1 1-1h2.17a3 3 0 0 1 5.66 0H19a1 1 0 1 1 0 2h-6.17a3 3 0 0 1-5.66 0H5a1 1 0 0 1-1-1Zm11-5a1 1 0 0 1 1-1h3a1 1 0 1 1 0 2h-3a1 1 0 0 1-1-1Zm-11 0a1 1 0 0 1 1-1h6a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1Z" />
        </svg>
      );
    case 'verified_user':
      return (
        <svg {...baseProps}>
          <path d="M12 2.2a1 1 0 0 0-.37.07l-7 2.8A1 1 0 0 0 4 6v5.2c0 5.15 3.4 9.74 7.69 10.76a1.3 1.3 0 0 0 .62 0C16.6 20.94 20 16.35 20 11.2V6a1 1 0 0 0-.63-.93l-7-2.8A1 1 0 0 0 12 2.2Zm3.7 7.5-4.3 4.3a1 1 0 0 1-1.4 0l-2-2a1 1 0 1 1 1.4-1.42l1.3 1.3 3.6-3.6a1 1 0 1 1 1.4 1.42Z" />
        </svg>
      );
    case 'palette':
      return (
        <svg {...baseProps}>
          <path d="M12 2C6.49 2 2 6.04 2 11c0 4.96 4.04 9 9 9h1.25a2.25 2.25 0 0 0 1.66-3.77 1.25 1.25 0 0 1 .93-2.08H16.5c3.04 0 5.5-2.46 5.5-5.5C22 4.9 17.52 2 12 2ZM6.5 11.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3-4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm5 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Zm3 4a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...baseProps}>
          <path d="M5 9.25a1.15 1.15 0 0 1 1.15-1.15h11.7a1.15 1.15 0 1 1 0 2.3H6.15A1.15 1.15 0 0 1 5 9.25Zm0 5.5a1.15 1.15 0 0 1 1.15-1.15h11.7a1.15 1.15 0 1 1 0 2.3H6.15A1.15 1.15 0 0 1 5 14.75Z" />
        </svg>
      );
    case 'close':
      return (
        <svg {...baseProps}>
          <path d="M18.3 5.71a1 1 0 0 0-1.42 0L12 10.59 7.12 5.7A1 1 0 1 0 5.7 7.12L10.59 12 5.7 16.88a1 1 0 1 0 1.42 1.42L12 13.41l4.88 4.89a1 1 0 0 0 1.42-1.42L13.41 12l4.89-4.88a1 1 0 0 0 0-1.41Z" />
        </svg>
      );
    case 'chevron_left':
      return (
        <svg {...baseProps}>
          <path d="M14.7 6.3a1 1 0 0 1 0 1.4L10.42 12l4.3 4.3a1 1 0 1 1-1.42 1.4l-5-5a1 1 0 0 1 0-1.4l5-5a1 1 0 0 1 1.4 0Z" />
        </svg>
      );
    case 'chevron_right':
      return (
        <svg {...baseProps}>
          <path d="M9.3 6.3a1 1 0 0 1 1.4 0l5 5a1 1 0 0 1 0 1.4l-5 5a1 1 0 1 1-1.4-1.4l4.29-4.3-4.3-4.3a1 1 0 0 1 0-1.4Z" />
        </svg>
      );
    case 'open_in_full':
      return (
        <svg {...baseProps}>
          <path d="M4 20a1 1 0 0 1-1-1v-5a1 1 0 1 1 2 0v2.59l11.59-11.59H14a1 1 0 1 1 0-2h5a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0V6.41L6.41 18H9a1 1 0 1 1 0 2H4Z" />
        </svg>
      );
    case 'arrow_outward':
      return (
        <svg {...baseProps}>
          <path d="M7.7 17.7a1 1 0 0 1-1.4-1.4L14.59 8H9a1 1 0 1 1 0-2h8a1 1 0 0 1 1 1v8a1 1 0 1 1-2 0V9.41L7.7 17.7Z" />
        </svg>
      );
    case 'arrow_forward':
      return (
        <svg {...baseProps}>
          <path d="M13.3 5.3a1 1 0 0 1 1.4 0l6 6a1 1 0 0 1 0 1.4l-6 6a1 1 0 0 1-1.4-1.4l4.29-4.3H4a1 1 0 1 1 0-2h13.59l-4.3-4.3a1 1 0 0 1 0-1.4Z" />
        </svg>
      );
    case 'content_copy':
      return (
        <svg {...baseProps}>
          <path d="M16 3H7a2 2 0 0 0-2 2v11a1 1 0 1 0 2 0V5h9a1 1 0 1 0 0-2Zm3 4H10a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2Zm0 13h-9V9h9v11Z" />
        </svg>
      );
    case 'check':
      return (
        <svg {...baseProps}>
          <path d="M9.55 17.65a1 1 0 0 1-.7-.29l-4.2-4.2a1 1 0 1 1 1.4-1.42l3.5 3.5 8.4-8.4a1 1 0 1 1 1.4 1.42l-9.1 9.1a1 1 0 0 1-.7.29Z" />
        </svg>
      );
    case 'add':
      return (
        <svg {...baseProps}>
          <path d="M12 5a1 1 0 0 1 1 1v5h5a1 1 0 1 1 0 2h-5v5a1 1 0 1 1-2 0v-5H6a1 1 0 1 1 0-2h5V6a1 1 0 0 1 1-1Z" />
        </svg>
      );
    case 'remove':
      return (
        <svg {...baseProps}>
          <path d="M5 12a1 1 0 0 1 1-1h12a1 1 0 1 1 0 2H6a1 1 0 0 1-1-1Z" />
        </svg>
      );
    case 'play_arrow':
      return (
        <svg {...baseProps}>
          <path d="M8 6.82v10.36c0 .79.87 1.27 1.54.84l8.14-5.18a1 1 0 0 0 0-1.68L9.54 5.98A1 1 0 0 0 8 6.82Z" />
        </svg>
      );
    case 'pause':
      return (
        <svg {...baseProps}>
          <path d="M8 5a2 2 0 0 0-2 2v10a2 2 0 1 0 4 0V7a2 2 0 0 0-2-2Zm8 0a2 2 0 0 0-2 2v10a2 2 0 1 0 4 0V7a2 2 0 0 0-2-2Z" />
        </svg>
      );
    case 'skip_previous':
      return (
        <svg {...baseProps}>
          <path d="M7 6a1 1 0 0 1 1 1v10a1 1 0 1 1-2 0V7a1 1 0 0 1 1-1Zm10.45.84a1 1 0 0 1 .55.9v8.52a1 1 0 0 1-1.54.84l-6.66-4.26a1 1 0 0 1 0-1.68l6.66-4.26a1 1 0 0 1 .99-.06Z" />
        </svg>
      );
    case 'skip_next':
      return (
        <svg {...baseProps}>
          <path d="M17 6a1 1 0 0 1 1 1v10a1 1 0 1 1-2 0V7a1 1 0 0 1 1-1ZM6.55 6.84a1 1 0 0 1 .99.06l6.66 4.26a1 1 0 0 1 0 1.68l-6.66 4.26A1 1 0 0 1 6 16.26V7.74a1 1 0 0 1 .55-.9Z" />
        </svg>
      );
    case 'mail':
      return (
        <svg {...baseProps}>
          <path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6Zm2.4.2 5.6 4.2 5.6-4.2H6.4ZM18 8.4l-5.4 4.05a1 1 0 0 1-1.2 0L6 8.4V18h12V8.4Z" />
        </svg>
      );
    case 'language':
      return (
        <svg {...baseProps}>
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm6.93 6h-3.17a15.3 15.3 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8ZM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96ZM4.26 14A7.94 7.94 0 0 1 4 12c0-.69.1-1.36.26-2h3.38a16.5 16.5 0 0 0-.14 2c0 .68.05 1.35.14 2H4.26Zm.81 2h3.17a15.3 15.3 0 0 0 1.38 3.56A8.03 8.03 0 0 1 5.07 16Zm3.17-8H5.07a8.03 8.03 0 0 1 4.55-3.56A15.3 15.3 0 0 0 8.24 8ZM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96ZM14.34 14H9.66a14.4 14.4 0 0 1-.16-2c0-.68.06-1.35.16-2h4.68c.1.65.16 1.32.16 2s-.06 1.35-.16 2Zm.04 5.56A15.3 15.3 0 0 0 15.76 16h3.17a8.03 8.03 0 0 1-4.55 3.56ZM16.36 14c.09-.65.14-1.32.14-2s-.05-1.35-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38Z" />
        </svg>
      );
  }
}
