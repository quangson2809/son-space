'use client';
import { useState } from 'react';
import { youtubeSource } from '../../content/post-media';
import { resourcePresentation as copy } from '../../config/resources';

export function VideoPlayer({ url, title, thumbnailURL, duration, embeddable = true }: { url: string; title: string; thumbnailURL?: string | null; duration?: string; embeddable?: boolean | null }) {
  const [opened, setOpened] = useState(false);
  const source = youtubeSource(url);
  if (!source) return null;
  return <div className="resource-player">
    {opened ? <iframe src={source.embed + '?autoplay=1'} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> : <>
      {(thumbnailURL || source.id) && <img className="resource-thumbnail" src={thumbnailURL || 'https://i.ytimg.com/vi/' + source.id + '/hqdefault.jpg'} alt="" width="640" height="360" loading="lazy" />}
      {embeddable ?
      <button type="button" className="resource-play" onClick={() => setOpened(true)} aria-label={copy.play + ': ' + title}>
        <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="m9 5 11 7-11 7Z" fill="currentColor" /></svg><span>{copy.play}</span>
      </button> : <a className="resource-play" href={source.url} target="_blank" rel="noreferrer">{copy.source}</a>}
      {duration && <span className="resource-duration">{duration}</span>}
      </>}
  </div>;
}
