import { motionSettings as motion } from '../../config/motion';

export const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

// Chỉ gọi khi thiết bị có chuột và người xem cho phép chuyển động.
export function connectPointerMotion(root: HTMLElement) {
  const cleanups: (() => void)[] = [];
  const resets: (() => void)[] = [];
  root.querySelectorAll<HTMLElement>('[data-studio-card], [data-studio-magnetic]').forEach(target => {
    const visual = target.querySelector<HTMLElement>('[data-studio-visual]');
    const label = target.querySelector<HTMLElement>('[data-studio-pointer]');
    const content = target.querySelector<HTMLElement>('.studio-magnetic-content');
    let frame = 0;
    let latest: PointerEvent | null = null;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      latest = null;
      for (const item of [visual, label, content]) item?.style.removeProperty('transform');
      delete target.dataset.pointerActive;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      latest = event;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!latest) return;
        const rect = target.getBoundingClientRect();
        const px = clamp(latest.clientX - rect.left, 0, rect.width);
        const py = clamp(latest.clientY - rect.top, 0, rect.height);
        const x = rect.width ? px / rect.width * 2 - 1 : 0;
        const y = rect.height ? py / rect.height * 2 - 1 : 0;
        // Transform đặt trực tiếp lên phần tử chuyển động, không lan style xuống cây con.
        if (content) content.style.transform = `translate3d(${x * motion.pointer.magneticX}px,${y * motion.pointer.magneticY}px,0)`;
        if (visual) visual.style.transform = `translate3d(${x * motion.pointer.imageX}px,${y * motion.pointer.imageY}px,0)`;
        if (label) {
          const radius = motion.pointer.labelSize / 2;
          label.style.transform = `translate3d(${clamp(px, radius, rect.width - radius) - radius}px,${clamp(py, radius, rect.height - radius) - radius}px,0)`;
        }
        target.dataset.pointerActive = 'true';
      });
    };
    target.addEventListener('pointermove', move);
    target.addEventListener('pointerleave', reset);
    target.addEventListener('pointercancel', reset);
    target.addEventListener('focusin', reset);
    resets.push(reset);
    cleanups.push(() => {
      target.removeEventListener('pointermove', move);
      target.removeEventListener('pointerleave', reset);
      target.removeEventListener('pointercancel', reset);
      target.removeEventListener('focusin', reset);
      reset();
    });
  });
  const resetAll = () => resets.forEach(reset => reset());
  window.addEventListener('scroll', resetAll, { passive: true });
  return () => { window.removeEventListener('scroll', resetAll); cleanups.forEach(cleanup => cleanup()); };
}

export function connectScrollMotion(root: HTMLElement) {
  const portraits = Array.from(root.querySelectorAll<HTMLElement>('[data-studio-parallax]'));
  const curves = Array.from(root.querySelectorAll<HTMLElement>('[data-studio-curve]'));
  if (!portraits.length && !curves.length) return () => {};
  let frame = 0;
  const update = () => {
    frame = 0;
    // Đọc geometry trước, ghi transform sau để tránh xen kẽ layout read/write.
    const positions = [...portraits, ...curves].map(item => ({ item, rect: item.parentElement?.getBoundingClientRect() }));
    for (const { item, rect } of positions) {
      if (!rect || rect.bottom < 0 || rect.top > window.innerHeight) continue;
      if (item.hasAttribute('data-studio-parallax')) {
        const progress = clamp((window.innerHeight / 2 - rect.top - rect.height / 2) / window.innerHeight, -1, 1);
        item.style.transform = `translate3d(0,${progress * motion.parallax.distance}px,0)`;
      } else {
        const progress = clamp(rect.top / window.innerHeight, motion.curve.minimumScale, motion.curve.maximumScale);
        item.style.transform = `scaleY(${progress})`;
      }
    }
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  schedule();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    [...portraits, ...curves].forEach(item => item.style.removeProperty('transform'));
  };
}
