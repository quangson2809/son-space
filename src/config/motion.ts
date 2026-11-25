export const motionSettings = {
  ease: 'cubic-bezier(.22,1,.36,1)',
  feedback: { fast: 220, slow: 520 },
  enter: { duration: 760, delays: [0, 70, 110, 150], distances: [28, 24, 12, 0] },
  reveal: { duration: 650, distance: 24, threshold: 0.12 },
  pointer: { imageX: 7, imageY: 5, labelSize: 96, magneticX: 10, magneticY: 8 },
  parallax: { distance: 20, minimumWidth: 900 },
  curve: { minimumScale: 0.12, maximumScale: 1 },
  greeting: { duration: 620 },
} as const;
