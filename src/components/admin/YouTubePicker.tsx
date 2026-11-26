'use client';
import { useEffect, useState } from 'react';
import { useField, useConfig } from '@payloadcms/ui';
import type { TextFieldClientComponent } from 'payload';
import type { YouTubeVideo } from '../../video/youtube';
import './youtube-picker.css';

type Page = { videos: YouTubeVideo[]; nextCursor: string; previousCursor: string };
export const YouTubePicker: TextFieldClientComponent = ({ path, readOnly }) => {
  const { value, setValue, errorMessage, showError } = useField<string>({ path });
  const { config } = useConfig();
  const [page, setPage] = useState<Page>();
  const [cursor, setCursor] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setError('');
    fetch(`${config.routes.api}/videos/youtube?cursor=${encodeURIComponent(cursor)}`, { signal: controller.signal, credentials: 'same-origin' })
      .then(async response => { const data = await response.json(); if (!response.ok) throw new Error(data.error || 'Chưa tải được video.'); return data as Page; })
      .then(data => { if (!controller.signal.aborted) setPage(data); })
      .catch(cause => { if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : 'Chưa tải được video.'); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [cursor, attempt, config.routes.api]);
  return <div className="youtube-picker field-type">
    <p className="field-label">Chọn video từ YouTube *</p>
    <p>Chọn video trong danh sách. Tiêu đề, ảnh, thời lượng và thông tin nguồn sẽ được lấy khi lưu.</p>
    {value && <p role="status">Đã chọn: <a href={'https://www.youtube.com/watch?v=' + encodeURIComponent(value)} target="_blank" rel="noreferrer">Xem video đã chọn</a></p>}
    {showError && <p role="alert">{errorMessage}</p>}
    {loading && <p role="status">Đang lấy danh sách YouTube…</p>}
    {error && <div role="alert"><p>{error}</p><button type="button" onClick={() => setAttempt(attempt + 1)}>Thử lại</button></div>}
    {!loading && !error && <>
      {!page?.videos.length && <p>Kênh chưa có video công khai trên trang này.</p>}
      <div className="youtube-picker-grid" role="group" aria-label="Video của kênh YouTube">
        {page?.videos.map(video => <button type="button" key={video.videoId} disabled={readOnly}
          aria-pressed={value === video.videoId} onClick={() => setValue(video.videoId)}>
          {video.thumbnailURL && <img src={video.thumbnailURL} alt="" width="320" height="180" loading="lazy" />}
          <span>{video.title}</span><small>{value === video.videoId ? 'Đã chọn' : 'Chọn video'}</small>
        </button>)}
      </div>
      <div className="youtube-picker-pages">
        <button type="button" disabled={!page?.previousCursor} onClick={() => setCursor(page?.previousCursor || '')}>Trang trước</button>
        <button type="button" disabled={!page?.nextCursor} onClick={() => setCursor(page?.nextCursor || '')}>Trang sau</button>
      </div>
    </>}
  </div>;
};
