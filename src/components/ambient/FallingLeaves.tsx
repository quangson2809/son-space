'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { leafSettings as settings } from '../../config/ambient';
import './falling-leaves.css';

type Leaf = { x: number; y: number; depth: number; phase: number; rate: number; size: number; shape: number; color: number };

export function FallingLeaves() {
  const pathname = usePathname().replace(/\/$/, '') || '/';
  const enabled = pathname === '/' || pathname === '/bai-viet' || pathname.startsWith('/khong-gian');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!enabled || !canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const shapes = settings.shapes.map(path => new Path2D(path));
    let width = 0, height = 0, leaves: Leaf[] = [], frame = 0, previous = 0, time = 0;
    let inView = true;
    // Hạt cố định: giữ nhịp riêng từng lá, không lấy random theo frame.
    const seed = (n: number) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
    const resize = () => {
      width = window.innerWidth; height = window.innerHeight;
      const ratio = Math.min(devicePixelRatio || 1, settings.maximumPixelRatio);
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = width <= settings.mobileWidth ? settings.mobileCount : settings.desktopCount;
      leaves = Array.from({ length: count }, (_, i) => ({
        x: seed(i + 1) * (width + 160) - 80, y: seed(i + 41) * (height + 160) - 80,
        depth: .5 + seed(i + 81), phase: seed(i + 121) * Math.PI * 2,
        rate: .5 + seed(i + 161) * .65, size: 15 + seed(i + 201) * 21, shape: i % shapes.length, color: i % settings.palette.length,
      }));
    };
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (previous && now - previous < settings.frameInterval) return;
      const delta = previous ? Math.min((now - previous) / 1000, .05) : 0;
      previous = now; time += delta;
      context.clearRect(0, 0, width, height);
      const wind = settings.windSpeed + Math.sin(time * .22) * settings.gustStrength + Math.sin(time * .61) * 5;
      for (const leaf of leaves) {
        const angle = leaf.phase + time * leaf.rate;
        leaf.x += (wind + Math.sin(angle) * 18) * leaf.depth * delta;
        leaf.y += settings.fallSpeed * leaf.depth * delta;
        if (leaf.y > height + 80) { leaf.y = -80; leaf.x = (leaf.x + width * .37) % (width + 160) - 80; }
        if (leaf.x > width + 80) leaf.x = -80;
        if (leaf.x < -80) leaf.x = width + 80;
        const face = Math.cos(angle);
        context.save();
        context.translate(leaf.x, leaf.y);
        context.rotate(Math.sin(angle * .63) * .8 + wind * .009);
        context.scale(leaf.size / 100 * face, leaf.size / 100);
        context.translate(-50, -50);
        context.globalAlpha = .5 + leaf.depth * .14;
        context.fillStyle = settings.palette[leaf.color];
        context.fill(shapes[leaf.shape]);
        if (face < 0) { context.globalAlpha = .24; context.fillStyle = '#eee0bc'; context.fill(shapes[leaf.shape]); }
        context.globalAlpha = .45; context.strokeStyle = '#5c472c'; context.lineWidth = 1.2;
        context.beginPath(); context.moveTo(50, 91); context.quadraticCurveTo(45, 48, 50, 17);
        context.moveTo(48, 65); context.lineTo(29, 44); context.moveTo(49, 53); context.lineTo(68, 33); context.stroke();
        context.restore();
      }
    };
    const sync = () => {
      cancelAnimationFrame(frame); previous = 0;
      const running = !document.hidden && !reduced.matches && inView;
      canvas.dataset.motion = running ? 'running' : 'paused';
      if (reduced.matches) context.clearRect(0, 0, width, height);
      if (running) frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); });
    observer.observe(canvas);
    resize(); sync();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', sync); reduced.addEventListener('change', sync);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', sync); reduced.removeEventListener('change', sync); };
  }, [enabled]);
  return enabled ? <canvas ref={canvasRef} className="falling-leaves" aria-hidden="true" /> : null;
}
