import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import vm from 'node:vm';
import { motionSettings as motion } from '../src/config/motion.ts';

class ElementMock extends EventTarget {
  constructor() {
    super(); this.dataset = {}; this.disabled = false;
    this.style = { removeProperty(name) { delete this[name]; } };
    this.animations = [];
  }
  animate() { const animation = { cancel() { this.cancelled = true; } }; this.animations.push(animation); return animation; }
  matches() { return this.disabled; }
  getBoundingClientRect() { return { left: 0, top: 0, width: 200, height: 100 }; }
}
function environment(kind = 'button') {
  const target = new ElementMock(), content = new ElementMock(), surface = new ElementMock(), fill = new ElementMock();
  const visual = new ElementMock(), label = new ElementMock();
  const parts = kind === 'card' ? { '[data-studio-visual]': visual, '[data-studio-pointer]': label } :
    { '[data-studio-content]': content, ...(kind === 'button' ? { '[data-studio-surface]': surface, '[data-studio-fill]': fill } : {}) };
  target.querySelector = selector => parts[selector] || null;
  target.hasAttribute = name => name === 'data-studio-hover' && kind === 'link';
  const window = new EventTarget(), frames = new Map();
  let time = 0, next = 0;
  const context = vm.createContext({ window, motion, performance: { now: () => time },
    getComputedStyle: element => ({ transform: element.style.transform || 'none' }),
    requestAnimationFrame: callback => { frames.set(++next, callback); return next; }, cancelAnimationFrame: id => frames.delete(id) });
  const source = stripTypeScriptTypes(readFileSync(new URL('../src/components/studio/motion-effects.ts', import.meta.url), 'utf8'))
    .replace(/^import .*;\s*$/gm, '').replace(/^export /gm, '');
  vm.runInContext(source + '\nglobalThis.connect = connectPointerMotion;', context);
  const dispose = context.connect({ querySelectorAll: () => [target] });
  const step = (delta = 1000 / 60) => { time += delta; const callbacks = [...frames.values()]; frames.clear(); callbacks.forEach(callback => callback(time)); };
  const settle = () => { for (let i = 0; i < 180 && frames.size; i++) step(); assert.equal(frames.size, 0, 'Idle RAF stops'); };
  const fire = (type, properties = {}) => target.dispatchEvent(Object.assign(new Event(type), { pointerType: 'mouse', clientX: 180, clientY: 70, ...properties }));
  const x = () => Number((content.style.transform || '').match(/translate3d\(([-.\d]+)px/)?.[1] || 0);
  return { target, content, surface, fill, visual, label, window, frames, step, settle, fire, x, dispose };
}
const button = environment();
button.fire('pointerenter'); button.step();
assert.ok(button.x() > 0 && button.x() < 2.4, 'Movement starts progressively');
button.settle(); assert.ok(Math.abs(button.x() - 2.4) < 0.001);
assert.match(button.surface.style.transform, /rotate\(/);
assert.equal(button.target.style.transform, undefined, 'Hit target stays still');
button.fire('pointerleave'); const beforeReturn = button.x(); button.step();
assert.ok(button.x() < beforeReturn && button.x() > 0, 'Exit settles from current position');
button.fire('pointerenter', { clientX: 20 }); button.step(); button.settle();
assert.ok(Math.abs(button.x() + 2.4) < 0.001, 'Re-entry reverses the current spring');
assert.ok(button.fill.animations.slice(0, -1).every(animation => animation.cancelled), 'Interrupted fill animations cancel');
button.fire('pointerleave'); button.settle();
assert.equal(button.content.style.transform, undefined, 'Return removes inline transform'); button.dispose();

const slow = environment(), fast = environment(); slow.fire('pointerenter'); fast.fire('pointerenter');
for (let i = 0; i < 12; i++) slow.step(1000 / 60);
for (let i = 0; i < 24; i++) fast.step(1000 / 120);
assert.ok(Math.abs(slow.x() - fast.x()) < 0.000001, '60/120Hz trajectories match elapsed time'); slow.dispose(); fast.dispose();

const link = environment('link');
link.fire('pointerenter', { pointerType: 'touch' }); assert.equal(link.frames.size, 0);
link.fire('pointerenter', { buttons: 1 }); assert.equal(link.frames.size, 0, 'Dragging keeps native control feedback');
link.target.disabled = true; link.fire('pointerenter'); assert.equal(link.frames.size, 0);
link.target.disabled = false; link.fire('pointerenter', { clientX: 1000 }); link.settle();
assert.equal(link.x(), motion.pointer.linkX, 'Link travel is bounded even outside geometry');
link.target.disabled = true; link.fire('pointermove'); link.fire('pointerleave'); link.step();
assert.equal(link.content.style.transform, undefined, 'Pending/disabled controls clear motion'); link.dispose();

for (const type of ['focusin', 'pointerdown', 'pointercancel', 'scroll', 'blur']) {
  const env = environment(); env.fire('pointerenter'); env.step();
  if (['scroll', 'blur'].includes(type)) env.window.dispatchEvent(new Event(type)); else env.fire(type);
  assert.equal(env.frames.size, 0, type + ' stops motion immediately');
  assert.equal(env.content.style.transform, undefined); env.dispose();
}
const cleanup = environment(); cleanup.fire('pointerenter'); cleanup.step(); cleanup.dispose();
assert.equal(cleanup.frames.size, 0); assert.equal(cleanup.target.dataset.pointerManaged, undefined);
assert.equal(cleanup.target.dataset.fillManaged, undefined); assert.equal(cleanup.fill.style.transform, undefined);
cleanup.fire('pointerenter'); assert.equal(cleanup.frames.size, 0, 'Disposed handlers are detached');

const card = environment('card'); card.fire('pointerenter'); card.step();
assert.match(card.visual.style.transform, /5.6/); assert.match(card.label.style.transform, /104px/);
assert.equal(card.frames.size, 0, 'Image reveal does not acquire a perpetual spring'); card.dispose();
console.log(JSON.stringify({ result: 'PASS', scope: 'Actual pointer controller in isolated events/geometry; not browser rendering or hover feel',
  checks: ['inner layers and stable hit target', 'damped entry/exit and idle stop', 'interrupted fill and re-entry', '60/120Hz', 'bounded links',
    'touch and disabled', 'focus/press/cancel/scroll/blur reset', 'cleanup', 'project image and pointer label'] }));
