export const motionSettings = {
  ease: 'cubic-bezier(.22,1,.36,1)',
  feedback: { fast: 220, slow: 520 },
  intro: { duration: 1100, contentDelay: 440 },
  route: { duration: 900 },
  decor: { orbitDuration: 24000, traceDuration: 1400 },
  enter: { duration: 900, delays: [0, 60, 120, 180], distances: [36, 24, 18, 12] },
  reveal: { duration: 650, distance: 24, threshold: 0.12 },
  pointer: { imageX: 7, imageY: 5, labelSize: 96, magneticX: 6, magneticY: 4, surfaceX: 12, surfaceY: 10, fillDuration: 360 },
  parallax: { distance: 20, minimumWidth: 900 },
  curve: { minimumScale: 0.12, maximumScale: 1 },
  menu: { duration: 420, closeDuration: 280, stagger: 45 },
  greeting: { duration: 620 },
} as const;
