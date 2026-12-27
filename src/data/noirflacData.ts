export const NOIRFLAC_LINKS = {
  repo: 'https://github.com/thetanmaygupta/PulseT',
  releases: 'https://github.com/thetanmaygupta/PulseT/releases',
  issues: 'https://github.com/thetanmaygupta/PulseT/issues',
  screenshotsDir: 'https://github.com/thetanmaygupta/PulseT/tree/main/screenshots',
  license: 'https://github.com/thetanmaygupta/PulseT/blob/main/LICENSE',
  developer: 'https://github.com/thetanmaygupta',
  portfolio: 'https://thetanmaygupta.netlify.app',
  email: 'thetanmaygupta@proton.me',
} as const;

export const NOIRFLAC_RELEASE = {
  version: 'v1.2',
  codename: 'Brownie',
  eyebrowTitle: 'v1.2 "Brownie"',
  fullTitle: 'v1.2 Brownie',
  apkFilename: 'PulseT_v1.2_Brownie.apk',
  apkSize: '~800 KB',
  minAndroid: 'Android 8.0+',
  privacy: 'Zero Ads & Zero Trackers',
  licenseName: 'GPL-3.0',
} as const;

const RAW_SCREENSHOT_BASE =
  'https://raw.githubusercontent.com/thetanmaygupta/PulseT/main/screenshots';

export interface ScreenshotItem {
  id: string;
  index: number;
  filename: string;
  caption: string;
  summary: string;
  specs: string;
  optimizedUrl?: string;
  githubUrl: string;
  fallbackImageUrl?: string;
  fallbackClassName?: string;
  isInteractiveLyricsFallback?: boolean;
}

export const SCREENSHOTS_18: ScreenshotItem[] = [
  {
    id: 'screen-01',
    index: 1,
    filename: 'screen_01.png',
    caption: 'Violet Theme',
    summary:
      'True dark OLED Now Playing canvas with curated Violet accents, live waveform scrubbing, and effortless one-handed playback controls.',
    specs: 'OLED Dark · Violet Theme · Waveform Scrubber',
    optimizedUrl: '/screenshots/screen_01_hd.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_01.png`,
  },
  {
    id: 'screen-02',
    index: 2,
    filename: 'screen_02.png',
    caption: 'Dynamic Album Accents',
    summary:
      'Live palette extraction adapts button fills, waveforms, and ambient highlights directly from the current track artwork.',
    specs: 'Dynamic Color · Album Art Extraction',
    optimizedUrl: '/screenshots/screen_02.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_02.png`,
  },
  {
    id: 'screen-03',
    index: 3,
    filename: 'screen_03.png',
    caption: 'Synced Lyrics',
    summary:
      'Millisecond-aligned LRC lyrics with active-line focus, soft contextual framing, and instant tap-to-seek navigation.',
    specs: 'screen_03.png · LRC Sync · Tap-to-Seek',
    optimizedUrl: '/screenshots/screen_03.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_03.png`,
    isInteractiveLyricsFallback: true,
  },
  {
    id: 'screen-04',
    index: 4,
    filename: 'screen_04.png',
    caption: 'Direct Cover Swiping',
    summary:
      '1:1 finger-tracking cover gestures let you flick horizontally across album art to jump cleanly between tracks.',
    specs: '1:1 Cover Gesture · Instant Track Switch',
    optimizedUrl: '/screenshots/screen_04.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_04.png`,
  },
  {
    id: 'screen-05',
    index: 5,
    filename: 'screen_05.png',
    caption: 'Library & Tracks',
    summary:
      'Fast local library indexing with instant search and zero lag across large lossless FLAC and MP3 collections.',
    specs: 'Local Library · Zero Indexing Delay',
    optimizedUrl: '/screenshots/screen_05.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_05.png`,
  },
  {
    id: 'screen-06',
    index: 6,
    filename: 'screen_06.png',
    caption: 'Albums & Artists',
    summary:
      'Clean Material 3 browsing across albums, artists, and folders with embedded artwork preservation.',
    specs: 'Album Grid · Folder Hierarchy',
    optimizedUrl: '/screenshots/screen_06.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_06.png`,
  },
  {
    id: 'screen-07',
    index: 7,
    filename: 'screen_07.png',
    caption: 'Queue Management',
    summary:
      'Drag-to-reorder playback queue and Up Next sheet accessible with a single swipe from Now Playing.',
    specs: 'Live Queue · Reorder & Clear',
    optimizedUrl: '/screenshots/screen_07.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_07.png`,
  },
  {
    id: 'screen-08',
    index: 8,
    filename: 'screen_08.png',
    caption: 'Bluetooth Telemetry',
    summary:
      'Live wireless diagnostics showing negotiated codec (LDAC, aptX, AAC, SBC), sample rate, bitrate stability, and channel balance.',
    specs: 'screen_08.png · LDAC 990 kbps · Live Codec Route',
    optimizedUrl: '/screenshots/screen_08.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_08.png`,
  },
  {
    id: 'screen-09',
    index: 9,
    filename: 'screen_09.png',
    caption: 'Audio Stream Details',
    summary:
      'Honest bit-depth, sample-rate, codec, and bitrate readouts pulled straight from the active file and audio output route.',
    specs: '24-bit / 192 kHz · Real Codec Telemetry',
    optimizedUrl: '/screenshots/screen_09.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_09.png`,
  },
  {
    id: 'screen-10',
    index: 10,
    filename: 'screen_10.png',
    caption: 'EQ & ReplayGain',
    summary:
      'Hardware-backed equalizer with smooth response curve, Track/Album ReplayGain normalization, preamp, and anti-clipping limiter.',
    specs: 'Equalizer · Track/Album ReplayGain · Limiter',
    optimizedUrl: '/screenshots/screen_10.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_10.png`,
  },
  {
    id: 'screen-11',
    index: 11,
    filename: 'screen_11.png',
    caption: 'Tone & Preamp Controls',
    summary:
      'Tactile Bass and Treble shaping paired with precision preamp gain and limiter safeguards.',
    specs: 'Bass & Treble · ±12 dB Preamp',
    optimizedUrl: '/screenshots/screen_11.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_11.png`,
  },
  {
    id: 'screen-12',
    index: 12,
    filename: 'screen_12.png',
    caption: 'Playback & Crossfade',
    summary:
      'Configure gapless album transitions, crossfade duration, and variable playback speed from one clean sheet.',
    specs: 'Gapless · Crossfade · Variable Speed',
    optimizedUrl: '/screenshots/screen_12.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_12.png`,
  },
  {
    id: 'screen-13',
    index: 13,
    filename: 'screen_13.png',
    caption: 'Playlists & Favorites',
    summary:
      'Create, organize, and export local playlists completely offline without cloud accounts or sync locks.',
    specs: 'Offline Playlists · Local M3U Support',
    optimizedUrl: '/screenshots/screen_13.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_13.png`,
  },
  {
    id: 'screen-14',
    index: 14,
    filename: 'screen_14.png',
    caption: 'Theme & Accent Studio',
    summary:
      'Switch between curated Material 3 accent swatches, Violet Theme, or pure OLED monochrome surfaces.',
    specs: 'Material 3 Expressive · OLED Swatches',
    optimizedUrl: '/screenshots/screen_14.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_14.png`,
  },
  {
    id: 'screen-15',
    index: 15,
    filename: 'screen_15.png',
    caption: 'Sleep Timer & Controls',
    summary:
      'Built-in playback sleep timer, headset button behavior, and lock-screen transport customization.',
    specs: 'Sleep Timer · Media Controls',
    optimizedUrl: '/screenshots/screen_15.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_15.png`,
  },
  {
    id: 'screen-16',
    index: 16,
    filename: 'screen_16.png',
    caption: 'Folder & Scan Filters',
    summary:
      'Include or exclude specific Android storage directories and filter out short ringtone or notification clips.',
    specs: 'Folder Whitelist · Duration Filter',
    optimizedUrl: '/screenshots/screen_16.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_16.png`,
  },
  {
    id: 'screen-17',
    index: 17,
    filename: 'screen_17.png',
    caption: '192 kHz USB DAC',
    summary:
      'Direct hi-res USB Audio output delivering 24-bit / 192 kHz PCM straight to external USB-C dongles and desktop DACs.',
    specs: 'screen_17.png · 24-bit / 192 kHz · Direct USB DAC',
    optimizedUrl: '/screenshots/screen_17.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_17.png`,
  },
  {
    id: 'screen-18',
    index: 18,
    filename: 'screen_18.png',
    caption: 'Settings & About NoirFLAC',
    summary:
      'Compact preferences, version info for v1.2 "Brownie", and in-app GitHub Releases OTA update checks.',
    specs: 'v1.2 "Brownie" · Android 8.0+',
    optimizedUrl: '/screenshots/screen_18_hd.webp',
    githubUrl: `${RAW_SCREENSHOT_BASE}/screen_18.png`,
  },
];

export interface M3FeatureCard {
  id: string;
  kicker: string;
  title: string;
  description: string;
  detail: string;
  icon: 'music' | 'disc' | 'bluetooth' | 'sliders' | 'shield' | 'palette';
  expressiveCorner: 'tr' | 'br' | 'tl';
}

export const M3_FEATURE_CARDS: M3FeatureCard[] = [
  {
    id: 'local-music',
    kicker: 'Local playback',
    title: 'Keep playing with the screen off',
    description:
      'Listen in the background with instant cold-start to Now Playing, gapless & crossfade transitions, 1:1 cover swipe, and lock-screen controls.',
    detail: '',
    icon: 'music',
    expressiveCorner: 'tr',
  },
  {
    id: 'hires-dac',
    kicker: 'Hi-Res output',
    title: 'Hear every lossless detail',
    description:
      'Native playback for Hi-Res lossless (FLAC, WAV up to 24-bit / 192 kHz) and all bitrates of OPUS, AAC, OGG, and MP3 with live USB DAC detection.',
    detail: '',
    icon: 'disc',
    expressiveCorner: 'br',
  },
  {
    id: 'bluetooth-telemetry',
    kicker: 'Bluetooth telemetry',
    title: 'Know your active wireless codec',
    description:
      'View your connected headset name, active codec (AAC / LDAC), sample rate, volume, and live headset battery percentage.',
    detail: '',
    icon: 'bluetooth',
    expressiveCorner: 'tr',
  },
  {
    id: 'eq-replaygain',
    kicker: 'Audio DSP',
    title: 'Equalizer, ReplayGain & Limiter',
    description:
      'Shape your sound with a 5-band equalizer, tactile Bass & Treble rotary dials, Tone & Limiter switches, and ReplayGain support.',
    detail: '',
    icon: 'sliders',
    expressiveCorner: 'tl',
  },
  {
    id: 'strict-privacy',
    kicker: 'Strictly private',
    title: 'Zero Ads & Zero Trackers',
    description:
      'Local playback works 100% offline with no accounts or telemetry. Internet access is used strictly on-demand for optional online catalog discovery, synced .lrc lyrics, and in-app GitHub Releases OTA updates.',
    detail: '',
    icon: 'shield',
    expressiveCorner: 'tr',
  },
  {
    id: 'material-you',
    kicker: 'OLED interface',
    title: 'Synced lyrics & dynamic accents',
    description:
      'True black surfaces paired with the curated Violet Theme, live album-art color extraction, and tap-to-seek .lrc lyrics.',
    detail: '',
    icon: 'palette',
    expressiveCorner: 'br',
  },
];

export interface InstallStep {
  number: string;
  title: string;
  detail: string;
  hint: string;
}

export const INSTALL_STEPS: InstallStep[] = [
  {
    number: '01',
    title: 'Download NoirFLAC Brownie',
    detail:
      'Tap Download APK above or grab the latest release APK from GitHub Releases on your Android phone.',
    hint: 'github.com/thetanmaygupta/PulseT/releases',
  },
  {
    number: '02',
    title: 'Allow Install unknown apps',
    detail:
      'Tap the downloaded APK and enable Install unknown apps for your browser or file manager when prompted.',
    hint: 'Android Settings · Install unknown apps',
  },
  {
    number: '03',
    title: 'Install and start listening',
    detail:
      'Confirm Install, grant audio storage access, and start playing your local music library.',
    hint: 'Zero account · Local playback 100% offline',
  },
];

export interface ReleaseNoteGroup {
  category: string;
  items: string[];
}

export const RELEASE_NOTES_V12: ReleaseNoteGroup[] = [
  {
    category: 'Hi-Res USB DAC & Playback',
    items: [
      'Native playback for Hi-Res lossless (FLAC, WAV up to 24-bit / 192 kHz) and all bitrates of OPUS, AAC, OGG, and MP3 with live USB DAC detection.',
      'Lightweight APK supporting Android 8.0+ with instant cold-starts, gapless playback, and fast USB DAC hot-plug recovery.',
    ],
  },
  {
    category: 'Bluetooth Telemetry & DSP',
    items: [
      'Live Bluetooth Telemetry sheet displaying connected headset name, active codec (AAC / LDAC), sample rate, volume, and headset battery percentage.',
      '5-band equalizer paired with tactile Bass & Treble rotary dials, Tone & Limiter switches, and ReplayGain loudness normalization.',
    ],
  },
  {
    category: 'Synced Lyrics, Discovery & OTA',
    items: [
      'On-demand synced .lrc lyrics with active-line focus, optional online catalog discovery, and in-app GitHub Releases OTA update checks.',
      'Refined Violet Theme OLED contrast and dynamic album-art accent extraction with zero ads and zero trackers.',
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What happened to PulseT? Why NoirFLAC?',
    answer:
      'PulseT sounded like a fitness tracker. We built a bit-perfect 24-bit/192 kHz Hi-Res audio engine in 800 KB—not a step counter. Same zero-bloat code, dark OLED soul, and a name that actually belongs next to your DAC. (Already on PulseT? Install NoirFLAC right over it—your playlists and settings stay intact.)',
  },
  {
    question: 'Does NoirFLAC track me or require an account?',
    answer:
      'No. NoirFLAC requires no account and contains zero trackers or ads. Local music playback works 100% offline, and the app only connects online on-demand when you fetch synced .lrc lyrics, browse the optional online catalog tab, or check GitHub Releases for OTA updates.',
  },
  {
    question: 'What audio formats and output hardware work?',
    answer:
      'Supports FLAC, WAV, OPUS, AAC, OGG, and MP3 across phone speakers, wired 3.5mm jacks, USB-C DACs, and Bluetooth headphones.',
  },
  {
    question: 'Why do I need to allow "Install unknown apps"?',
    answer:
      'Because NoirFLAC Brownie is distributed directly as a signed open-source APK on GitHub Releases rather than through a proprietary store. Android requires a one-time toggle per browser or file manager to install APKs directly.',
  },
];
