/** Helpers for turning Google Drive / YouTube links into embeddable URLs. */

export function driveFileId(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (/^[a-zA-Z0-9_-]{20,}$/.test(trimmed)) return trimmed;

  const patterns = [
    /\/file\/d\/([a-zA-Z0-9_-]+)/,
    /[?&]id=([a-zA-Z0-9_-]+)/,
    /\/d\/([a-zA-Z0-9_-]+)/,
    /folders\/([a-zA-Z0-9_-]+)/,
  ];
  for (const pattern of patterns) {
    const match = trimmed.match(pattern);
    if (match?.[1]) return match[1];
  }
  return null;
}

/** Returns a URL that can be used in an <iframe> to stream a Drive video. */
export function drivePreviewUrl(value: string): string {
  const id = driveFileId(value);
  return id ? `https://drive.google.com/file/d/${id}/preview` : value;
}

/** Returns a normal Google Drive viewer URL. */
export function driveViewUrl(value: string): string {
  const id = driveFileId(value);
  return id ? `https://drive.google.com/file/d/${id}/view` : value;
}

export function youtubeEmbedUrl(value: string): string {
  try {
    const parsed = new URL(value);
    if (parsed.hostname.includes('youtu.be')) {
      const id = parsed.pathname.replace('/', '');
      return id ? `https://www.youtube.com/embed/${id}` : value;
    }
    const id = parsed.searchParams.get('v');
    if (id) return `https://www.youtube.com/embed/${id}`;
    const embedMatch = parsed.pathname.match(/\/embed\/([a-zA-Z0-9_-]+)/);
    if (embedMatch?.[1]) return `https://www.youtube.com/embed/${embedMatch[1]}`;
    return value;
  } catch {
    return value;
  }
}
