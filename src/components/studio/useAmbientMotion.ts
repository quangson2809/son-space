'use client';

import { useEffect, useRef, useState } from 'react';

// Decor và chữ chạy cùng dừng khi khuất màn hình/tab; mỗi loại nhớ lựa chọn riêng.
export function useAmbientMotion(storageKey: string) {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    setReady(true);
    try { setPaused(sessionStorage.getItem(storageKey) === '1'); } catch {}
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
      element.dataset.visible = String(entry.isIntersecting);
    }) : null;
    if (observer) observer.observe(element);
    else element.dataset.visible = 'true';
    const visibility = () => { element.dataset.hidden = String(document.hidden); };
    visibility();
    document.addEventListener('visibilitychange', visibility);
    return () => { observer?.disconnect(); document.removeEventListener('visibilitychange', visibility); };
  }, [storageKey]);
  function toggle() {
    const next = !paused;
    setPaused(next);
    try { sessionStorage.setItem(storageKey, next ? '1' : '0'); } catch {}
  }
  return { root, paused, ready, toggle };
}
