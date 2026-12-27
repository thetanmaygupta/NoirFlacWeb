import { useEffect, useState } from 'react';
import {
  NOIRFLAC_LINKS,
  NOIRFLAC_RELEASE,
  type ReleaseNoteGroup,
} from '../data/noirflacData';

export interface LiveGitHubData {
  repoUrl: string;
  releasesUrl: string;
  issuesUrl: string;
  latestTag: string;
  latestName: string;
  codename: string;
  releaseDisplayName: string;
  apkFilename: string;
  apkDownloadUrl: string;
  releaseUrl: string;
  apkSizeLabel: string | null;
  downloadCount: number | null;
  releaseNotes: ReleaseNoteGroup[] | null;
  liveScreenshots: { name: string; downloadUrl: string }[] | null;
  loaded: boolean;
}

interface StoredGitHubCache {
  timestamp: number;
  activeRepo?: string;
  releaseEtag?: string;
  screensEtag?: string;
  payload: LiveGitHubData;
}

// Switch PRIMARY_REPO to 'thetanmaygupta/NoirFLAC' once that repository has a published release
const PRIMARY_REPO = 'thetanmaygupta/PulseT';
const LEGACY_REPO = 'thetanmaygupta/PulseT';
const CACHE_KEY = 'noirflac_github_cache_v3';
const REVALIDATE_INTERVAL_MS = 60 * 1000;

const DEFAULT_DATA: LiveGitHubData = {
  repoUrl: NOIRFLAC_LINKS.repo,
  releasesUrl: NOIRFLAC_LINKS.releases,
  issuesUrl: NOIRFLAC_LINKS.issues,
  latestTag: NOIRFLAC_RELEASE.version,
  latestName: NOIRFLAC_RELEASE.fullTitle,
  codename: NOIRFLAC_RELEASE.codename,
  releaseDisplayName: `NoirFLAC ${NOIRFLAC_RELEASE.codename}`,
  apkFilename: NOIRFLAC_RELEASE.apkFilename,
  apkDownloadUrl: NOIRFLAC_LINKS.releases,
  releaseUrl: NOIRFLAC_LINKS.releases,
  apkSizeLabel: null,
  downloadCount: null,
  releaseNotes: null,
  liveScreenshots: null,
  loaded: false,
};

function readCache(): StoredGitHubCache | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredGitHubCache>;
    if (typeof parsed.timestamp === 'number' && parsed.payload) {
      return {
        timestamp: parsed.timestamp,
        activeRepo: parsed.activeRepo,
        releaseEtag: parsed.releaseEtag,
        screensEtag: parsed.screensEtag,
        payload: { ...DEFAULT_DATA, ...parsed.payload, loaded: true },
      };
    }
  } catch {
  }
  return null;
}

function writeCache(cache: StoredGitHubCache): void {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
  } catch {
  }
}

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes < 1024 * 1024) {
    return `${Math.round(bytes / 1024)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function normalizeReleaseName(rawName: string, fallbackTag: string): string {
  const cleaned = rawName
    .replace(/^(?:pulset|noirflac)\s+/i, '')
    .replace(/["“”()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return cleaned || fallbackTag;
}

function extractCodename(rawName: string, apkName: string, fallbackTag: string): string {
  const fromTitle = rawName
    .replace(/^(?:pulset|noirflac)\s+/i, '')
    .replace(/["“”()]/g, '')
    .replace(/\bv?\d+(?:\.\d+)+(?:-[a-z0-9.]+)?\b/gi, '')
    .replace(/^[\s\-–—:]+|[\s\-–—:]+$/g, '')
    .trim();

  if (fromTitle) return fromTitle;

  const fromApk = apkName
    .replace(/\.apk$/i, '')
    .replace(/^(?:pulset|noirflac)[_\s-]*/i, '')
    .replace(/\bv?\d+(?:\.\d+)+(?:-[a-z0-9.]+)?\b/gi, '')
    .replace(/[_\-]+/g, ' ')
    .trim();

  if (fromApk) return fromApk;

  return fallbackTag;
}

function cleanMarkdownText(line: string): string {
  return line
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/(^|\s)\*([^*]+)\*(?=\s|[.,;:!?)]|$)/g, '$1$2')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseReleaseNotesMarkdown(body: string): ReleaseNoteGroup[] | null {
  if (!body || !body.trim()) return null;

  const lines = body.split(/\r?\n/);
  const groups: ReleaseNoteGroup[] = [];
  let currentGroup: ReleaseNoteGroup | null = null;
  let skipSection = false;

  const isIgnoredHeading = (heading: string) =>
    /^(installation|install|how to install|downloads?|assets|checksums?|sha256|full changelog)\b/i.test(
      heading
    );

  const isIntroHeading = (heading: string) =>
    /^what['’]s new\b/i.test(heading);

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) continue;

    const headingMatch = trimmed.match(/^#{1,4}\s+(.+)$/);
    if (headingMatch) {
      const headingText = cleanMarkdownText(headingMatch[1]);
      if (!headingText) continue;

      if (isIgnoredHeading(headingText)) {
        skipSection = true;
        currentGroup = null;
        continue;
      }

      skipSection = false;
      if (isIntroHeading(headingText)) {
        currentGroup = null;
        continue;
      }

      currentGroup = { category: headingText, items: [] };
      groups.push(currentGroup);
      continue;
    }

    if (skipSection) continue;

    const bulletMatch = trimmed.match(/^(?:[-*•]|\d+\.)\s+(.+)$/);
    if (bulletMatch) {
      const itemText = cleanMarkdownText(bulletMatch[1]);
      if (!itemText) continue;

      if (!currentGroup) {
        currentGroup = { category: 'Highlights', items: [] };
        groups.push(currentGroup);
      }
      currentGroup.items.push(itemText);
    }
  }

  const populated = groups.filter((group) => group.items.length > 0);
  return populated.length > 0 ? populated : null;
}

interface GitHubReleaseAsset {
  name?: string;
  browser_download_url?: string;
  size?: number;
  download_count?: number;
}

interface GitHubReleasePayload {
  tag_name?: string;
  name?: string;
  html_url?: string;
  body?: string;
  assets?: GitHubReleaseAsset[];
}

function applyReleasePayload(
  base: LiveGitHubData,
  relJson: GitHubReleasePayload,
  repoSlug: string
): Partial<LiveGitHubData> {
  const rawReleaseName = typeof relJson.name === 'string' ? relJson.name.trim() : '';
  const latestTag =
    typeof relJson.tag_name === 'string' && relJson.tag_name.trim()
      ? relJson.tag_name.trim()
      : base.latestTag;

  const latestName = rawReleaseName
    ? normalizeReleaseName(rawReleaseName, latestTag)
    : latestTag;

  const repoUrl = `https://github.com/${repoSlug}`;
  const releasesUrl = `${repoUrl}/releases`;
  const issuesUrl = `${repoUrl}/issues`;

  const releaseUrl =
    typeof relJson.html_url === 'string' && relJson.html_url.trim()
      ? relJson.html_url.trim()
      : releasesUrl;

  let apkFilename = base.apkFilename;
  let apkDownloadUrl = base.apkDownloadUrl;
  let apkSizeLabel = base.apkSizeLabel;
  let downloadCount = base.downloadCount;

  if (Array.isArray(relJson.assets)) {
    const apkAsset = relJson.assets.find(
      (asset) =>
        typeof asset.name === 'string' && asset.name.toLowerCase().endsWith('.apk')
    );
    if (apkAsset) {
      if (typeof apkAsset.name === 'string' && apkAsset.name.trim()) {
        apkFilename = apkAsset.name.trim();
      }
      if (typeof apkAsset.browser_download_url === 'string') {
        apkDownloadUrl = apkAsset.browser_download_url;
      }
      if (typeof apkAsset.size === 'number') {
        apkSizeLabel = formatBytes(apkAsset.size);
      }
      if (typeof apkAsset.download_count === 'number') {
        downloadCount = apkAsset.download_count;
      }
    }
  }

  const codename = extractCodename(rawReleaseName, apkFilename, latestTag);
  const releaseDisplayName = `NoirFLAC ${codename}`;
  const releaseNotes =
    typeof relJson.body === 'string'
      ? parseReleaseNotesMarkdown(relJson.body)
      : base.releaseNotes;

  return {
    repoUrl,
    releasesUrl,
    issuesUrl,
    latestTag,
    latestName,
    codename,
    releaseDisplayName,
    apkFilename,
    apkDownloadUrl,
    releaseUrl,
    apkSizeLabel,
    downloadCount,
    releaseNotes,
  };
}

async function fetchLatestReleaseForRepo(
  repoSlug: string,
  signal: AbortSignal,
  etag?: string
): Promise<{
  status: 'ok' | 'not-modified' | 'missing';
  payload?: GitHubReleasePayload;
  etag?: string;
}> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
  };
  if (etag) {
    headers['If-None-Match'] = etag;
  }

  const res = await fetch(`https://api.github.com/repos/${repoSlug}/releases/latest`, {
    signal,
    headers,
  });

  if (res.status === 304) {
    return { status: 'not-modified', etag };
  }

  if (res.ok) {
    const payload = (await res.json()) as GitHubReleasePayload;
    return {
      status: 'ok',
      payload,
      etag: res.headers.get('etag') ?? etag,
    };
  }

  if (res.status === 404) {
    const listRes = await fetch(
      `https://api.github.com/repos/${repoSlug}/releases?per_page=1`,
      {
        signal,
        headers: { Accept: 'application/vnd.github+json' },
      }
    );
    if (listRes.ok) {
      const listJson = (await listRes.json()) as GitHubReleasePayload[];
      if (Array.isArray(listJson) && listJson[0]) {
        return {
          status: 'ok',
          payload: listJson[0],
        };
      }
    }
  }

  return { status: 'missing' };
}

export function useNoirFlacGithub(): LiveGitHubData {
  const [data, setData] = useState<LiveGitHubData>(
    () => readCache()?.payload ?? DEFAULT_DATA
  );

  useEffect(() => {
    let activeController: AbortController | null = null;

    async function syncFromGitHub(forceCheck: boolean) {
      const cached = readCache();
      if (
        !forceCheck &&
        cached &&
        Date.now() - cached.timestamp < REVALIDATE_INTERVAL_MS
      ) {
        return;
      }

      if (activeController) {
        activeController.abort();
      }
      const controller = new AbortController();
      activeController = controller;

      try {
        let nextData: LiveGitHubData = cached?.payload ?? { ...DEFAULT_DATA };
        let activeRepo = cached?.activeRepo ?? LEGACY_REPO;
        let nextReleaseEtag = cached?.releaseEtag;
        let nextScreensEtag = cached?.screensEtag;
        let shouldPersist = false;

        const primaryEtag =
          cached?.activeRepo === PRIMARY_REPO ? cached.releaseEtag : undefined;
        let releaseResult = await fetchLatestReleaseForRepo(
          PRIMARY_REPO,
          controller.signal,
          primaryEtag
        );

        if (releaseResult.status !== 'missing') {
          activeRepo = PRIMARY_REPO;
        } else {
          const legacyEtag =
            cached?.activeRepo === LEGACY_REPO ? cached.releaseEtag : undefined;
          releaseResult = await fetchLatestReleaseForRepo(
            LEGACY_REPO,
            controller.signal,
            legacyEtag
          );
          if (releaseResult.status !== 'missing') {
            activeRepo = LEGACY_REPO;
          }
        }

        if (releaseResult.status === 'not-modified') {
          shouldPersist = true;
        } else if (releaseResult.status === 'ok' && releaseResult.payload) {
          nextData = {
            ...nextData,
            ...applyReleasePayload(nextData, releaseResult.payload, activeRepo),
          };
          nextReleaseEtag = releaseResult.etag ?? nextReleaseEtag;
          shouldPersist = true;
        }

        const screensHeaders: Record<string, string> = {
          Accept: 'application/vnd.github+json',
        };
        if (cached?.activeRepo === activeRepo && cached.screensEtag) {
          screensHeaders['If-None-Match'] = cached.screensEtag;
        }

        const screensRes = await fetch(
          `https://api.github.com/repos/${activeRepo}/contents/screenshots`,
          {
            signal: controller.signal,
            headers: screensHeaders,
          }
        );

        if (screensRes.status === 304) {
          shouldPersist = true;
        } else if (screensRes.ok) {
          const filesJson = await screensRes.json();
          if (Array.isArray(filesJson)) {
            const images = filesJson
              .filter(
                (file: { name?: string; download_url?: string }) =>
                  typeof file.name === 'string' &&
                  typeof file.download_url === 'string' &&
                  /\.(png|jpe?g|webp|avif)$/i.test(file.name)
              )
              .sort((a: { name: string }, b: { name: string }) =>
                a.name.localeCompare(b.name, undefined, { numeric: true })
              )
              .map((file: { name: string; download_url: string }) => ({
                name: file.name,
                downloadUrl: file.download_url,
              }));

            if (images.length > 0) {
              nextData = {
                ...nextData,
                liveScreenshots: images,
              };
            }
          }
          nextScreensEtag = screensRes.headers.get('etag') ?? nextScreensEtag;
          shouldPersist = true;
        }

        nextData = { ...nextData, loaded: true };

        if (shouldPersist) {
          writeCache({
            timestamp: Date.now(),
            activeRepo,
            releaseEtag: nextReleaseEtag,
            screensEtag: nextScreensEtag,
            payload: nextData,
          });
        }

        setData(nextData);
      } catch {
        setData((prev) => ({ ...prev, loaded: true }));
      }
    }

    syncFromGitHub(true);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        syncFromGitHub(false);
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (activeController) {
        activeController.abort();
      }
    };
  }, []);

  return data;
}
