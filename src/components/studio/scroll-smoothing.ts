import { motionSettings as motion } from '../../config/motion';

// Giữ scrollY thật để anchor, focus, history và menu fixed dùng hệ tọa độ của browser.
export function connectSmoothScroll() {
  let frame = 0;
  let target = window.scrollY;
  let current = target;
  let written: number | null = null;
  let previousTime = 0;
  const maximum = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const limit = (value: number) => Math.min(maximum(), Math.max(0, value));
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    written = null;
    current = target = window.scrollY;
  }
  function tick(time: number) {
    const elapsed = Math.min(64, Math.max(0, time - previousTime));
    previousTime = time;
    target = limit(target);
    current += (target - current) * (1 - Math.exp(-elapsed / (motion.scroll.settleDuration / 4)));
    const finished = Math.abs(target - current) < motion.scroll.stopDistance;
    if (finished) current = target;
    written = current;
    window.scrollTo({ top: current, behavior: 'instant' });
    frame = finished ? 0 : requestAnimationFrame(tick);
  }
  function nativeSurface(target: EventTarget | null) {
    if (!(target instanceof Element)) return true;
    if (target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"]), video, audio, iframe, [data-native-scroll]')) return true;
    for (let item: Element | null = target; item && item !== document.body; item = item.parentElement) {
      if (item.scrollHeight > item.clientHeight + 1 && /auto|scroll|overlay/.test(getComputedStyle(item).overflowY)) return true;
    }
    return false;
  }
  function wheel(event: WheelEvent) {
    if (event.defaultPrevented || !event.cancelable || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
      Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY || nativeSurface(event.target) ||
      document.querySelector('dialog[open]') || document.documentElement.hasAttribute('data-studio-intro')) { stop(); return; }
    const unit = event.deltaMode === 1 ? motion.scroll.lineHeight : event.deltaMode === 2 ? window.innerHeight : 1;
    const delta = event.deltaY * unit * motion.scroll.wheelMultiplier;
    if (!frame) current = target = window.scrollY;
    // Đổi hướng ngay từ vị trí đang thấy, không chạy hết quán tính cũ rồi mới quay lại.
    if ((target - current) * delta < 0) target = current;
    const next = limit(Math.min(current + window.innerHeight, Math.max(current - window.innerHeight, target + delta)));
    if (Math.abs(next - current) < motion.scroll.stopDistance) { stop(); return; }
    event.preventDefault();
    target = next;
    if (!frame) { previousTime = performance.now(); frame = requestAnimationFrame(tick); }
  }
  function nativeScroll() {
    if (frame && written !== null && Math.abs(window.scrollY - written) > 2) stop();
  }
  window.addEventListener('wheel', wheel, { passive: false });
  window.addEventListener('scroll', nativeScroll, { passive: true });
  const interruptions = ['keydown', 'pointerdown', 'touchstart', 'resize', 'hashchange', 'popstate', 'pagehide', 'pageshow'] as const;
  for (const name of interruptions) window.addEventListener(name, stop, { passive: true });
  document.addEventListener('focusin', stop);
  document.addEventListener('visibilitychange', stop);
  return () => {
    stop();
    window.removeEventListener('wheel', wheel);
    window.removeEventListener('scroll', nativeScroll);
    for (const name of interruptions) window.removeEventListener(name, stop);
    document.removeEventListener('focusin', stop);
    document.removeEventListener('visibilitychange', stop);
  };
}
