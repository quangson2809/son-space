import assert from 'node:assert/strict';
import { parseVideo, getYouTubeVideo, listYouTubeVideos, durationLabel, YouTubeError } from '../src/video/youtube.ts';

const raw = { id: '55pTFVoclvE', snippet: { title: 'Video kiểm tra', description: 'Mô tả', channelId: 'UC-test', channelTitle: 'Kênh kiểm tra', publishedAt: '2026-11-20T01:00:00Z', thumbnails: { high: { url: 'https://i.ytimg.com/vi/55pTFVoclvE/hqdefault.jpg' } } }, contentDetails: { duration: 'PT1H2M3S' }, statistics: { viewCount: '1234' }, status: { privacyStatus: 'public', embeddable: false } };
assert.equal(parseVideo(raw).duration, 'PT1H2M3S');
assert.equal(parseVideo(raw).embeddable, false);
assert.equal(parseVideo({ ...raw, status: { privacyStatus: 'private' } }), null);
assert.equal(parseVideo({ ...raw, snippet: { ...raw.snippet, publishedAt: 'invalid' } }), null);
assert.equal(parseVideo({ ...raw, id: 'invalid' }), null);
assert.equal(parseVideo({ ...raw, snippet: { ...raw.snippet, thumbnails: { high: { url: 'https://attacker.test/image.png' } } } }).thumbnailURL, '');
assert.equal(durationLabel('PT1H2M3S'), '1:02:03');
assert.equal(durationLabel('PT4M5S'), '4:05');
assert.equal(durationLabel('PT58S'), '0:58');
assert.equal(durationLabel(null), '');
const originalFetch = globalThis.fetch, originalKey = process.env.YOUTUBE_API_KEY;
try {
  delete process.env.YOUTUBE_API_KEY;
  await assert.rejects(getYouTubeVideo(raw.id), error => error instanceof YouTubeError && error.status === 503);
  process.env.YOUTUBE_API_KEY = 'fixture-key-never-sent';
  const requests = [];
  globalThis.fetch = async (url, options) => {
    requests.push(new URL(url));
    assert.equal(options.headers['X-Goog-Api-Key'], 'fixture-key-never-sent');
    assert.equal(new URL(url).searchParams.has('key'), false);
    const path = new URL(url).pathname;
    if (path.endsWith('/channels')) return Response.json({ items: [{ contentDetails: { relatedPlaylists: { uploads: 'UPLOADS-FIXTURE' } } }] });
    if (path.endsWith('/playlistItems')) return Response.json({ nextPageToken: 'NEXT', prevPageToken: 'PREVIOUS', items: [{ contentDetails: { videoId: raw.id } }] });
    return Response.json({ items: [raw] });
  };
  const page = await listYouTubeVideos('PAGE');
  assert.equal(page.videos[0].videoId, raw.id); assert.equal(page.nextCursor, 'NEXT');
  assert.equal(requests[1].searchParams.get('pageToken'), 'PAGE');
  assert.equal(requests[1].searchParams.get('maxResults'), '12');
  assert.equal((await getYouTubeVideo(raw.id)).title, raw.snippet.title);
  await assert.rejects(listYouTubeVideos('../evil'), error => error.status === 400);
  await assert.rejects(getYouTubeVideo('https://evil.test'), error => error.status === 400);
  globalThis.fetch = async () => Response.json({ items: [] });
  await assert.rejects(getYouTubeVideo(raw.id), error => error.status === 400);
  globalThis.fetch = async () => new Response('SECRET must not escape', { status: 403 });
  await assert.rejects(getYouTubeVideo(raw.id), error => !error.message.includes('SECRET') && !error.message.includes('fixture-key'));
  globalThis.fetch = async () => { throw new Error('network fixture-key'); };
  await assert.rejects(getYouTubeVideo(raw.id), error => !error.message.includes('fixture-key'));
  console.log('PASS: YouTube mapping, source validation, cursor, missing key/video, quota/network errors and secret redaction (stub API, no live calls).');
} finally {
  globalThis.fetch = originalFetch;
  if (originalKey === undefined) delete process.env.YOUTUBE_API_KEY; else process.env.YOUTUBE_API_KEY = originalKey;
}
