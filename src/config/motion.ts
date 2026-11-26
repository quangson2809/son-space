export const motionSettings = {
  ease: 'cubic-bezier(.22,1,.36,1)',
  sceneEase: 'cubic-bezier(.77,0,.175,1)',
  feedback: { fast: 220, slow: 520 },
  intro: { firstHold: 500, wordStep: 250, lastHold: 350, exitDuration: 800, contentOverlap: 520 },
  route: { duration: 1400 },
  decor: { orbitDuration: 24000, traceDuration: 1400 },
  enter: { duration: 900, delays: [0, 60, 120, 180], distances: [36, 24, 18, 12] },
  reveal: { duration: 760, distance: 30, threshold: 0.12 },
  pointer: { imageX: 7, imageY: 5, labelSize: 96, magneticX: 3, magneticY: 2, surfaceX: 6, surfaceY: 4,
    tilt: 1.2, linkX: 2.5, linkY: 1.5, linkTilt: 0.6, frequency: 21, damping: 0.72, enterImpulse: 7,
    restDistance: 0.001, restSpeed: 0.01, fillDuration: 460 },
  parallax: { distance: 36, minimumWidth: 900 },
  curve: { minimumScale: 0.12, maximumScale: 1 },
  menu: { duration: 720, closeDuration: 560, stagger: 70 },
  hero: { marqueeDuration: 26000, imageDrift: 0.32, imageScale: 0.04, imageFade: 0.65, copyDrift: 0.16, nameShift: 120, fadeStart: 0.15 },
  scroll: { wheelMultiplier: 0.8, settleDuration: 520, stopDistance: 0.5, lineHeight: 20 },
} as const;

// Cùng một timeline cho CSS mở màn và nhịp xuất hiện nội dung phía dưới.
export function getIntroTimeline(wordCount: number) {
  const count = Math.max(1, wordCount);
  const { firstHold, wordStep, lastHold, exitDuration, contentOverlap } = motionSettings.intro;
  const starts = Array.from({ length: count }, (_, index) => index ? firstHold + (index - 1) * wordStep : 0);
  const exitDelay = starts[count - 1] + (count === 1 ? firstHold : lastHold);
  const duration = exitDelay + exitDuration;
  return { starts, exitDelay, duration, contentDelay: Math.max(0, duration - contentOverlap) };
}
