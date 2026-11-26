import { motionSettings as motion } from '../../config/motion';

export const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

// Chỉ gọi khi thiết bị có chuột và người xem cho phép chuyển động.
export function connectPointerMotion(root: HTMLElement) {
  const cleanups: (() => void)[] = [];
  const resets: (() => void)[] = [];
  root.querySelectorAll<HTMLElement>('[data-studio-card], [data-studio-magnetic]').forEach(target => {
    const visual = target.querySelector<HTMLElement>('[data-studio-visual]');
    const label = target.querySelector<HTMLElement>('[data-studio-pointer]');
    const surface = target.querySelector<HTMLElement>('[data-studio-surface]');
    const fill = target.querySelector<HTMLElement>('[data-studio-fill]');
    let fillAnimation: Animation | null = null;
    let fillAtRest = true;
    if (fill) target.dataset.fillManaged = 'true';
    const content = target.querySelector<HTMLElement>('[data-studio-content]');
    let frame = 0;
    let latest: PointerEvent | null = null;
    function fillTo(inside: boolean) {
      if (!fill) return;
      const from = inside && fillAtRest ? 'translateY(105%)' : getComputedStyle(fill).transform;
      fillAnimation?.cancel();
      fill.style.transform = inside ? 'translateY(0)' : 'translateY(-105%)';
      fillAnimation = fill.animate([{ transform: from }, { transform: fill.style.transform }], { duration: motion.pointer.fillDuration, easing: motion.ease });
      fillAtRest = false;
      fillAnimation.onfinish = () => { fillAtRest = !inside; fillAnimation = null; };
    }
    const enter = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || target.dataset.pointerActive) return;
      target.dataset.pointerActive = 'true';
      fillTo(true);
    };
    const reset = () => {
      if (!frame && !target.dataset.pointerActive) return;
      cancelAnimationFrame(frame);
      frame = 0;
      latest = null;
      for (const item of [visual, label, content, surface]) item?.style.removeProperty('transform');
      if (target.dataset.pointerActive) fillTo(false);
      delete target.dataset.pointerActive;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      enter(event);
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
        if (surface) surface.style.transform = `translate3d(${x * motion.pointer.surfaceX}px,${y * motion.pointer.surfaceY}px,0)`;
        if (content) content.style.transform = `translate3d(${x * motion.pointer.magneticX}px,${y * motion.pointer.magneticY}px,0)`;
        if (visual) visual.style.transform = `translate3d(${x * motion.pointer.imageX}px,${y * motion.pointer.imageY}px,0)`;
        if (label) {
          const radius = motion.pointer.labelSize / 2;
          const labelX = clamp(px - radius, 0, Math.max(0, rect.width - 2 * radius));
          const labelY = clamp(py - radius, 0, Math.max(0, rect.height - 2 * radius));
          label.style.transform = `translate3d(${labelX}px,${labelY}px,0)`;
        }
        target.dataset.pointerActive = 'true';
      });
    };
    target.addEventListener('pointerenter', enter);
    target.addEventListener('pointermove', move);
    target.addEventListener('pointerleave', reset);
    target.addEventListener('pointercancel', reset);
    target.addEventListener('focusin', reset);
    resets.push(reset);
    cleanups.push(() => {
      target.removeEventListener('pointerenter', enter);
      target.removeEventListener('pointermove', move);
      target.removeEventListener('pointerleave', reset);
      target.removeEventListener('pointercancel', reset);
      target.removeEventListener('focusin', reset);
      reset();
      fillAnimation?.cancel();
      fill?.style.removeProperty('transform');
      delete target.dataset.fillManaged;
    });
  });
  const resetAll = () => resets.forEach(reset => reset());
  window.addEventListener('scroll', resetAll, { passive: true });
  return () => { window.removeEventListener('scroll', resetAll); cleanups.forEach(cleanup => cleanup()); };
}

export function connectScrollMotion(root: HTMLElement, ambient = true) {
  const portraits = ambient ? Array.from(root.querySelectorAll<HTMLElement>('[data-studio-parallax]')) : [];
  const curves = ambient ? Array.from(root.querySelectorAll<HTMLElement>('[data-studio-curve]')) : [];
  const hero = root.querySelector<HTMLElement>('.studio-hero');
  const image = hero?.querySelector<HTMLElement>('[data-studio-hero-image]');
  const copy = hero?.querySelector<HTMLElement>('[data-studio-hero-copy]');
  const name = hero?.querySelector<HTMLElement>('[data-studio-hero-name]');
  if (!portraits.length && !curves.length && !hero) return () => {};
  let frame = 0;
  let previousProgress = -1;
  const update = () => {
    frame = 0;
    // Đọc geometry trước, ghi transform sau để tránh xen kẽ layout read/write.
    const positions = [...portraits, ...curves].map(item => ({ item, rect: item.parentElement?.getBoundingClientRect() }));
    const heroRect = hero?.getBoundingClientRect();
    if (heroRect) {
      const progress = clamp(-heroRect.top / Math.max(1, heroRect.height), 0, 1);
      if (progress !== previousProgress) {
        previousProgress = progress;
        const fade = clamp((progress - motion.hero.fadeStart) / (1 - motion.hero.fadeStart), 0, 1);
        if (image) {
          image.style.transform = `translate3d(0,${progress * heroRect.height * motion.hero.imageDrift}px,0) scale(${1 + progress * motion.hero.imageScale})`;
          image.style.opacity = String(1 - fade * motion.hero.imageFade);
        }
        if (copy) {
          copy.style.transform = `translate3d(0,${progress * heroRect.height * motion.hero.copyDrift}px,0)`;
          copy.style.opacity = String(1 - fade);
        }
        if (name) {
          name.style.transform = `translate3d(${-progress * motion.hero.nameShift}px,${progress * heroRect.height * motion.hero.copyDrift}px,0)`;
          name.style.opacity = String(1 - fade);
        }
      }
    }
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
    for (const item of [image, copy, name]) {
      item?.style.removeProperty('transform');
      item?.style.removeProperty('opacity');
    }
  };
}
