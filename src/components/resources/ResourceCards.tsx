import type { Post } from '../../payload-types';
import { contentHref } from '../../config/spaces';
import { resourcePresentation as copy } from '../../config/resources';
import { postVideos, type VideoSource } from '../../content/post-media';
import { VideoPlayer } from './VideoPlayer';
import './resources.css';

export type ResourcePost = Pick<Post, 'id' | 'title' | 'slug' | 'excerpt' | 'publishedAt'> & { coverImage?: Post['coverImage']; body?: unknown; videos?: VideoSource[] };
const date = (value: string) => new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium', timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date(value));

function PostDate({ value }: { value?: string | null }) {
  return value && !Number.isNaN(Date.parse(value)) ? <time dateTime={value}>{date(value)}</time> : null;
}

// Ảnh bìa đồ họa nguyên gốc; nội dung bài vẫn lấy hoàn toàn từ CMS.
function JournalCover({ index }: { index: number }) {
  return <div className="resource-cover" data-cover-tone={index % 3} aria-hidden="true"><svg viewBox="0 0 640 400" fill="none">
    <circle cx="455" cy="110" r="160" /><path d="M-40 325Q180 80 345 295T700 180M-40 350Q200 185 370 345T700 240" />
    <path d="M300 345Q220 160 385 48Q445 245 300 345Z" className="cover-leaf" /><path d="m300 345 85-297m-69 228-45-57m67-21 48-31m-31-61-23-29" />
    <circle cx="110" cy="105" r="44" /><path d="M76 105h68m-34-34v68" />
  </svg></div>;
}

export function ResourceCards({ posts, spaceSlug, headingLevel: Heading = 'h2' }: { posts: ResourcePost[]; spaceSlug?: string; headingLevel?: 'h2' | 'h3' }) {
  return <div className="resource-grid">{posts.map((post, index) => <article className={'resource-card' + (index === 0 ? ' resource-featured' : '')} data-post-id={post.id} key={post.id}>
    <a className="resource-cover-link" href={contentHref('bai-viet', post.slug, spaceSlug)} tabIndex={-1} aria-hidden="true">
      {post.coverImage && typeof post.coverImage === 'object' && post.coverImage.url ? <img className="resource-cover-image" src={post.coverImage.url} alt="" width={post.coverImage.width || 640} height={post.coverImage.height || 400} loading="lazy" /> : <JournalCover index={index} />}
    </a>
    <div className="resource-card-copy"><div className="resource-meta">{index === 0 && <span>{copy.latest}</span>}<PostDate value={post.publishedAt} /></div>
      <Heading><a href={contentHref('bai-viet', post.slug, spaceSlug)}>{post.title}</a></Heading>
      <p>{post.excerpt}</p><a className="resource-read" href={contentHref('bai-viet', post.slug, spaceSlug)}>{copy.read}<span className="sr-only">: {post.title}</span></a>
    </div>
  </article>)}</div>;
}

export type ResourceVideo = { post: ResourcePost; source: VideoSource };
export function videosFromPosts(posts: ResourcePost[]): ResourceVideo[] {
  const seen = new Set<string>();
  return posts.flatMap(post => (post.videos ?? postVideos(post.body)).filter(source => { if (seen.has(source.id)) return false; seen.add(source.id); return true; }).map(source => ({ post, source })));
}

export function VideoShelf({ videos, spaceSlug }: { videos: ResourceVideo[]; spaceSlug?: string }) {
  return <section className="resource-videos" id="video" aria-labelledby="resource-video-heading"><header className="resource-section-head">
    <div><p className="eyebrow">VIDEO & GÓC NHÌN</p><h2 id="resource-video-heading">{copy.videos}</h2></div>
  </header>{videos.length ? <div className="resource-video-grid">{videos.map(({ post, source }) => <article className="resource-video-card" key={source.id}>
    <VideoPlayer url={source.url} title={post.title} /><div className="resource-video-copy"><div className="resource-meta"><span>{copy.video}</span><PostDate value={post.publishedAt} /></div>
      <h3>{post.title}</h3><div className="resource-video-links"><a href={source.url} target="_blank" rel="noreferrer">{copy.source}</a><a href={contentHref('bai-viet', post.slug, spaceSlug)}>{copy.article}</a></div></div>
  </article>)}</div> : <div className="resource-video-empty"><svg viewBox="0 0 24 24" width="32" height="32" fill="none" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3" stroke="currentColor" /><path d="m10 8 6 4-6 4Z" fill="currentColor" /></svg><div><h3>{copy.emptyVideos}</h3><p>{copy.emptyVideosNote}</p></div></div>}</section>;
}
