/**
 * Parses YouTube links and ids (D-085). Shared by the YouTube tools in the browser and the API route on the server.
 */

/** Video id from a watch, youtu.be, Shorts, live or embed link — or an 11-character id. */
export function parseVideoId(input: string): string | null {
  const s = input.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(s)) return s;
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`);
    const host = u.hostname.replace(/^(www|m|music)\./, '');
    if (host === 'youtu.be') {
      const id = u.pathname.slice(1, 12);
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const v = u.searchParams.get('v');
      if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
      const m = u.pathname.match(/^\/(?:shorts|live|embed|v)\/([A-Za-z0-9_-]{11})/);
      if (m) return m[1]!;
    }
  } catch {
    /* not a URL */
  }
  return null;
}

export type ChannelRef = { kind: 'id'; value: string } | { kind: 'handle'; value: string } | { kind: 'user'; value: string } | { kind: 'video'; value: string };

/** What a channel link points at: an id (UC…), a @handle, a legacy /user/ or /c/ name, or a video. */
export function parseChannelRef(input: string): ChannelRef | null {
  const s = input.trim();
  if (/^UC[A-Za-z0-9_-]{22}$/.test(s)) return { kind: 'id', value: s };
  if (/^@[A-Za-z0-9._-]{3,30}$/.test(s)) return { kind: 'handle', value: s.slice(1) };
  const video = parseVideoId(s);
  if (video && s.length > 11) return { kind: 'video', value: video };
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`);
    const host = u.hostname.replace(/^(www|m)\./, '');
    if (host === 'youtube.com') {
      const parts = u.pathname.split('/').filter(Boolean).map(decodeURIComponent);
      const first = parts[0] ?? '';
      if (first.startsWith('@') && /^@[A-Za-z0-9._-]{3,30}$/.test(first)) return { kind: 'handle', value: first.slice(1) };
      if (first === 'channel' && /^UC[A-Za-z0-9_-]{22}$/.test(parts[1] ?? '')) return { kind: 'id', value: parts[1]! };
      if ((first === 'user' || first === 'c') && /^[A-Za-z0-9._-]{1,60}$/.test(parts[1] ?? '')) return { kind: 'user', value: parts[1]! };
      return null;
    }
    if (s.includes('/')) return null; // a link to another site
  } catch {
    /* not a URL */
  }
  if (/^[A-Za-z0-9._-]{3,30}$/.test(s)) return { kind: 'handle', value: s };
  return null;
}
