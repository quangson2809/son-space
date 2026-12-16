'use client';

import { useEffect, useRef } from 'react';
import { observeIntersection } from './motion-lifecycle';

// Chỉ chạy trang trí khi nhìn thấy và tab đang hoạt động.
export function useAmbientMotion() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const stopObserver = observeIntersection(
      element,
      visible => { element.dataset.visible = String(visible); },
      () => { element.dataset.visible = 'true'; },
    );
    const visibility = () => { element.dataset.hidden = String(document.hidden); };
    visibility();
    document.addEventListener('visibilitychange', visibility);
    return () => {
      stopObserver();
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);
  return root;
}
