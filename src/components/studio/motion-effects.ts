import { motionSettings as motion } from '../../config/motion';

export const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

// Chỉ gọi khi thiết bị có chuột và người xem cho phép chuyển động.
export function connectPointerMotion(root: HTMLElement) {
  const cleanups: (() => void)[] = [];
  const resets: (() => void)[] = [];
  root.querySelectorAll<HTMLElement>('[data-studio-card], [data-studio-magnetic], [data-studio-hover]').forEach(target => {
    const visual = target.querySelector<HTMLElement>('[data-studio-visual]');
    const label = target.querySelector<HTMLElement>('[data-studio-pointer]');
    const surface = target.querySelector<HTMLElement>('[data-studio-surface]');
    const fill = target.querySelector<HTMLElement>('[data-studio-fill]');
    let fillAnimation: Animation | null = null;
    let fillAtRest = true;
    if (fill) target.dataset.fillManaged = 'true';
    const content = target.querySelector<HTMLElement>('[data-studio-content]');
    const link = target.hasAttribute('data-studio-hover');
    const spring = Boolean(surface || content);
    if (spring) target.dataset.pointerManaged = 'true';
    const position = { x: 0, y: 0 };
    const velocity = { x: 0, y: 0 };
    const destination = { x: 0, y: 0 };
    let frame = 0;
    let previousTime = 0;
    let latest: PointerEvent | null = null;
    const disabled = () => target.matches(':disabled, [aria-disabled=true]');
    const clearTransforms = () => {
      for (const item of [visual, label, content, surface]) item?.style.removeProperty('transform');
    };
    function advance(delta: number) {
      // Nghiệm lò xo theo thời gian: cùng nhịp ở 60/120Hz, không chạy RAF khi đã nghỉ.
      const frequency = motion.pointer.frequency;
      const decay = motion.pointer.damping * frequency;
      const wave = frequency * Math.sqrt(1 - motion.pointer.damping ** 2);
      const envelope = Math.exp(-decay * delta);
      const sin = Math.sin(wave * delta), cos = Math.cos(wave * delta);
      for (const axis of ['x', 'y'] as const) {
        const offset = position[axis] - destination[axis];
        const coefficient = (velocity[axis] + decay * offset) / wave;
        position[axis] = destination[axis] + envelope * (offset * cos + coefficient * sin);
        velocity[axis] = envelope * (velocity[axis] * cos - (decay * coefficient + wave * offset) * sin);
      }
    }
    function update(time: number) {
      frame = 0;
      if (disabled()) { reset(); return; }
      if (latest) {
        const rect = target.getBoundingClientRect();
        const px = clamp(latest.clientX - rect.left, 0, rect.width);
        const py = clamp(latest.clientY - rect.top, 0, rect.height);
        destination.x = rect.width ? px / rect.width * 2 - 1 : 0;
        destination.y = rect.height ? py / rect.height * 2 - 1 : 0;
        if (visual) visual.style.transform = `translate3d(${destination.x * motion.pointer.imageX}px,${destination.y * motion.pointer.imageY}px,0)`;
        if (label) {
          const radius = motion.pointer.labelSize / 2;
          label.style.transform = `translate3d(${clamp(px - radius, 0, Math.max(0, rect.width - 2 * radius))}px,${clamp(py - radius, 0, Math.max(0, rect.height - 2 * radius))}px,0)`;
        }
        latest = null;
      }
      if (!spring) return;
      advance(Math.min(0.064, Math.max(0, time - previousTime) / 1000));
      previousTime = time;
      const resting = (['x', 'y'] as const).every(axis => Math.abs(destination[axis] - position[axis]) < motion.pointer.restDistance && Math.abs(velocity[axis]) < motion.pointer.restSpeed);
      if (resting) {
        Object.assign(position, destination); velocity.x = velocity.y = 0;
        if (!target.dataset.pointerActive) { clearTransforms(); return; }
      }
      // Vùng bấm đứng yên; chỉ lớp nền/chữ con được hút và nghiêng.
      if (surface) surface.style.transform = `translate3d(${position.x * motion.pointer.surfaceX}px,${position.y * motion.pointer.surfaceY}px,0) rotate(${position.x * motion.pointer.tilt}deg)`;
      if (content) content.style.transform = `translate3d(${position.x * (link ? motion.pointer.linkX : motion.pointer.magneticX)}px,${position.y * (link ? motion.pointer.linkY : motion.pointer.magneticY)}px,0) rotate(${position.x * (link ? motion.pointer.linkTilt : -motion.pointer.tilt / 3)}deg)`;
      if (!resting) frame = requestAnimationFrame(update);
    }
    function schedule() {
      if (frame) return;
      previousTime = performance.now();
      frame = requestAnimationFrame(update);
    }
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
      if (event.pointerType !== 'mouse' || event.buttons || disabled() || target.dataset.pointerActive) return;
      target.dataset.pointerActive = 'true';
      latest = event;
      velocity.x = clamp(velocity.x + motion.pointer.enterImpulse, -motion.pointer.enterImpulse, motion.pointer.enterImpulse);
      schedule();
      fillTo(true);
    };
    const leave = () => {
      latest = null;
      destination.x = destination.y = 0;
      visual?.style.removeProperty('transform'); label?.style.removeProperty('transform');
      if (target.dataset.pointerActive) fillTo(false);
      delete target.dataset.pointerActive;
      if (spring) schedule();
    };
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      latest = null;
      position.x = position.y = velocity.x = velocity.y = destination.x = destination.y = 0;
      clearTransforms();
      if (target.dataset.pointerActive) fillTo(false);
      delete target.dataset.pointerActive;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.buttons || disabled()) return;
      enter(event);
      latest = event;
      schedule();
    };
    target.addEventListener('pointerenter', enter);
    target.addEventListener('pointermove', move);
    target.addEventListener('pointerleave', leave);
    target.addEventListener('pointercancel', reset);
    target.addEventListener('focusin', reset);
    target.addEventListener('pointerdown', reset);
    resets.push(reset);
    cleanups.push(() => {
      target.removeEventListener('pointerenter', enter);
      target.removeEventListener('pointermove', move);
      target.removeEventListener('pointerleave', leave);
      target.removeEventListener('pointercancel', reset);
      target.removeEventListener('focusin', reset);
      target.removeEventListener('pointerdown', reset);
      reset();
      fillAnimation?.cancel();
      fill?.style.removeProperty('transform');
      delete target.dataset.fillManaged;
      delete target.dataset.pointerManaged;
    });
  });
  const resetAll = () => resets.forEach(reset => reset());
  window.addEventListener('scroll', resetAll, { passive: true });
  window.addEventListener('blur', resetAll);
  return () => { window.removeEventListener('scroll', resetAll); window.removeEventListener('blur', resetAll); cleanups.forEach(cleanup => cleanup()); };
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
