'use client';
import { useState } from 'react';
import { youtubeSource } from '../../content/post-media';
import { resourcePresentation as copy } from '../../config/resources';

export function VideoPlayer({ url, title }: { url: string; title: string }) {
  const [opened, setOpened] = useState(false);
  const source = youtubeSource(url);
  if (!source) return null;
  return <div className="resource-player">
    {opened ? <iframe src={source.embed} title={title} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /> :
      <button type="button" className="resource-play" onClick={() => setOpened(true)} aria-label={copy.play + ': ' + title}>
        <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="m9 5 11 7-11 7Z" fill="currentColor" /></svg><span>{copy.play}</span>
      </button>}
  </div>;
}
