'use client';

import { useEffect, useState } from 'react';
type Theme = 'system' | 'light' | 'dark';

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
  return <label className="theme-control"><span className="sr-only">Giao diện</span>
    <select aria-label="Giao diện" value={theme} onChange={event => {
      const value = event.target.value;
      if (value === 'system' || value === 'light' || value === 'dark') change(value);
    }}>
      <option value="system">Tự động</option><option value="light">Sáng</option><option value="dark">Tối</option>
    </select></label>;
}
