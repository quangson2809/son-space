'use client';

import { useEffect, useRef } from 'react';

// Chỉ chạy trang trí khi nhìn thấy và tab đang hoạt động.
export function useAmbientMotion() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => { element.dataset.visible = String(entry.isIntersecting); })
      : null;
    if (observer) observer.observe(element);
    else element.dataset.visible = 'true';
    const visibility = () => { element.dataset.hidden = String(document.hidden); };
    visibility();
    document.addEventListener('visibilitychange', visibility);
    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);
  return root;
}
