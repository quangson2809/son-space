'use client';

import { useEffect, useState } from 'react';
import { sitePresentation } from '../config/site-presentation';
import './theme-control.css';
type Theme = 'system' | 'light' | 'dark';
const copy = sitePresentation.theme;

export function ThemeControl() {
  const [theme, setTheme] = useState<Theme>('system');
  useEffect(() => {
    try {
      const saved = localStorage.getItem('son-space-theme');
      if (saved === 'light' || saved === 'dark') { setTheme(saved); document.documentElement.dataset.theme = saved; }
    } catch { /* Trình duyệt có thể chặn lưu tùy chọn; giao diện theo hệ thống vẫn dùng được. */ }
  }, []);
  function change(value: Theme) {
    setTheme(value); document.documentElement.dataset.theme = value;
    try { localStorage.setItem('son-space-theme', value); } catch { /* Tùy chọn vẫn áp dụng trong phiên trang. */ }
  }
  const mode = copy.modes[theme];
  const label = `${copy.current} ${mode.label}. ${copy.change} ${copy.modes[mode.next].label}.`;
  return <button className="theme-control" type="button" data-theme-control={theme} title={label} data-studio-hover
    aria-label={label} onClick={() => change(mode.next)}>
    <svg data-studio-content viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {theme === 'system' ? <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></> :
        theme === 'light' ? <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5" /></> :
          <path d="M20.8 13.2A9 9 0 0 1 10.8 3.2a9 9 0 1 0 10 10Z" />}
    </svg>
  </button>;
}
