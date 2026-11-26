export type YouTubeVideo = {
  videoId: string;
  title: string;
  description: string;
  thumbnailURL: string;
  channelId: string;
  channelTitle: string;
  youtubePublishedAt: string;
  duration: string;
  viewCount: string;
  embeddable: boolean;
};

export class YouTubeError extends Error {
  status: number;
  constructor(message: string, status = 502) { super(message); this.status = status; }
}

export const validVideoID = (value: unknown): value is string => typeof value === 'string' && /^[\w-]{11}$/.test(value);
const object = (value: unknown): Record<string, unknown> => value && typeof value === 'object' ? value as Record<string, unknown> : {};
const string = (value: unknown) => typeof value === 'string' ? value : '';
const items = (value: unknown): Record<string, unknown>[] => Array.isArray(value) ? value.map(object) : [];

async function request(resource: string, parameters: Record<string, string>) {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) throw new YouTubeError('Chưa kết nối YouTube. Thêm YOUTUBE_API_KEY trên máy chủ rồi thử lại.', 503);
  const url = new URL('https://www.googleapis.com/youtube/v3/' + resource);
  Object.entries(parameters).forEach(([name, value]) => url.searchParams.set(name, value));
  let response: Response;
  try {
    response = await fetch(url, { headers: { 'X-Goog-Api-Key': key }, signal: AbortSignal.timeout(10000), cache: 'no-store' });
  } catch { throw new YouTubeError('Chưa thể kết nối YouTube. Hãy thử lại sau.'); }
  if (!response.ok) throw new YouTubeError(response.status === 403 || response.status === 429
    ? 'YouTube chưa cho phép truy vấn hoặc đã hết hạn mức. Kiểm tra cấu hình API và thử lại sau.'
    : 'YouTube chưa trả được thông tin video. Hãy thử lại sau.');
  try { return object(await response.json()); }
  catch { throw new YouTubeError('Thông tin YouTube trả về chưa hợp lệ. Hãy thử lại sau.'); }
}

export function parseVideo(value: unknown): YouTubeVideo | null {
  const video = object(value), snippet = object(video.snippet), status = object(video.status);
  if (!validVideoID(video.id) || !string(snippet.title) || status.privacyStatus !== 'public') return null;
  const thumbnails = object(snippet.thumbnails);
  const thumbnail = object(thumbnails.maxres ?? thumbnails.standard ?? thumbnails.high ?? thumbnails.medium ?? thumbnails.default);
  const thumbnailURL = string(thumbnail.url);
  // Chỉ hiển thị ảnh từ hostname thumbnail chính thức, không nhận URL tùy ý từ client.
  let safeThumbnail = '';
  try { const url = new URL(thumbnailURL); if (url.protocol === 'https:' && url.hostname === 'i.ytimg.com') safeThumbnail = url.href; } catch { /* Dùng thumbnail rỗng nếu nguồn không hợp lệ. */ }
  const publishedAt = string(snippet.publishedAt);
  if (Number.isNaN(Date.parse(publishedAt))) return null;
  return { videoId: video.id, title: string(snippet.title), description: string(snippet.description),
    thumbnailURL: safeThumbnail, channelId: string(snippet.channelId), channelTitle: string(snippet.channelTitle),
    youtubePublishedAt: publishedAt, duration: string(object(video.contentDetails).duration),
    viewCount: string(object(video.statistics).viewCount), embeddable: status.embeddable === true };
}

export async function getYouTubeVideo(videoId: string) {
  if (!validVideoID(videoId)) throw new YouTubeError('Chọn một video hợp lệ từ danh sách YouTube.', 400);
  const result = await request('videos', { part: 'snippet,contentDetails,statistics,status', id: videoId });
  const video = parseVideo(items(result.items)[0]);
  if (!video) throw new YouTubeError('Video không còn công khai hoặc không tồn tại trên YouTube.', 400);
  return video;
}

export async function listYouTubeVideos(cursor = '') {
  if (cursor.length > 200 || (cursor && !/^[\w=-]+$/.test(cursor))) throw new YouTubeError('Trang video không hợp lệ.', 400);
  const channel = await request('channels', { part: 'contentDetails', forHandle: process.env.YOUTUBE_CHANNEL_HANDLE || '@son-lg8so' });
  const channelItem = items(channel.items)[0];
  const playlistId = string(object(object(channelItem?.contentDetails).relatedPlaylists).uploads);
  if (!playlistId) throw new YouTubeError('Chưa tìm thấy kênh YouTube đã cấu hình.', 404);
  const playlist = await request('playlistItems', { part: 'contentDetails', playlistId, maxResults: '12', ...(cursor ? { pageToken: cursor } : {}) });
  const ids = items(playlist.items).map(item => string(object(item.contentDetails).videoId)).filter(validVideoID);
  const result = ids.length ? await request('videos', { part: 'snippet,contentDetails,statistics,status', id: ids.join(',') }) : { items: [] };
  const videos = items(result.items).map(parseVideo).filter((video): video is YouTubeVideo => video !== null);
  return { videos, nextCursor: string(playlist.nextPageToken), previousCursor: string(playlist.prevPageToken) };
}

export function durationLabel(value?: string | null) {
  const match = value?.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!match) return '';
  const [, hours, minutes = '0', seconds = '0'] = match;
  return hours ? `${hours}:${minutes.padStart(2, '0')}:${seconds.padStart(2, '0')}` : `${minutes}:${seconds.padStart(2, '0')}`;
}
