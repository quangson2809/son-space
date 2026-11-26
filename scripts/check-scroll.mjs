import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import vm from 'node:vm';
import { motionSettings as motion } from '../src/config/motion.ts';

class ElementMock {
  constructor({ native = false, overflowY = 'visible', scrollHeight = 0, clientHeight = 0, parentElement = null } = {}) {
    Object.assign(this, { native, overflowY, scrollHeight, clientHeight, parentElement });
    this.style = { removeProperty(name) { delete this[name]; } };
  }
  closest() { return this.native ? this : null; }
}
function environment(file, exported) {
  const window = Object.assign(new EventTarget(), { scrollY: 0, innerHeight: 1000 });
  const body = new ElementMock();
  const document = Object.assign(new EventTarget(), { body, documentElement: { scrollHeight: 5000, hasAttribute: () => false }, querySelector: () => null });
  const frames = new Map();
  let time = 0, next = 0;
  const context = vm.createContext({ window, document, Element: ElementMock, motion,
    getComputedStyle: element => ({ overflowY: element.overflowY }), performance: { now: () => time },
    requestAnimationFrame: callback => { frames.set(++next, callback); return next; }, cancelAnimationFrame: id => frames.delete(id) });
  window.scrollTo = ({ top }) => { window.scrollY = Math.max(0, Math.min(4000, top)); };
  const source = stripTypeScriptTypes(readFileSync(new URL(file, import.meta.url), 'utf8')).replace(/^import .*;\s*$/gm, '').replace(/^export /gm, '');
  vm.runInContext(source + '\nglobalThis.connect = ' + exported, context);
  const step = (delta = 16) => { time += delta; const callbacks = [...frames.values()]; frames.clear(); callbacks.forEach(callback => callback(time)); };
  const fire = (target, type) => target.dispatchEvent(new Event(type));
  const wheel = (properties = {}, target = body) => {
    const { cancelable = true, ...values } = properties;
    const event = Object.assign(new Event('wheel', { cancelable }), { deltaY: 120, deltaX: 0, deltaMode: 0,
      ctrlKey: false, metaKey: false, altKey: false, shiftKey: false, ...values });
    Object.defineProperty(event, 'target', { value: target }); window.dispatchEvent(event); return event;
  };
  return { window, document, body, frames, step, fire, wheel, connect: context.connect };
}
function scrollEnvironment() {
  const env = environment('../src/components/studio/scroll-smoothing.ts', 'connectSmoothScroll');
  return { ...env, dispose: env.connect() };
}

const smooth = scrollEnvironment();
assert.equal(smooth.wheel().defaultPrevented, true);
assert.equal(smooth.window.scrollY, 0, 'Wheel waits for an animation frame');
smooth.step();
assert.ok(smooth.window.scrollY > 0 && smooth.window.scrollY < 96, 'Wheel movement is distributed across frames');
for (let i = 0; i < 90; i++) smooth.step();
assert.equal(smooth.window.scrollY, 96);
assert.equal(smooth.frames.size, 0, 'No perpetual idle RAF');
smooth.dispose();
assert.equal(smooth.wheel().defaultPrevented, false, 'Cleanup returns native scrolling');

const reverse = scrollEnvironment();
reverse.wheel(); reverse.step(); reverse.step();
const beforeReverse = reverse.window.scrollY;
reverse.wheel({ deltaY: -40 }); reverse.step();
assert.ok(reverse.window.scrollY < beforeReverse, 'Direction reverses without completing the old queue');
reverse.dispose();

const slow = scrollEnvironment(), fast = scrollEnvironment();
slow.wheel(); fast.wheel();
for (let i = 0; i < 12; i++) slow.step(1000 / 60);
for (let i = 0; i < 24; i++) fast.step(1000 / 120);
assert.ok(Math.abs(slow.window.scrollY - fast.window.scrollY) < 0.1, '60/120Hz use elapsed time');
slow.dispose(); fast.dispose();

const native = scrollEnvironment();
for (const properties of [{ ctrlKey: true }, { shiftKey: true }, { metaKey: true }, { deltaX: 200 }, { cancelable: false }, { deltaY: -120 }]) {
  assert.equal(native.wheel(properties).defaultPrevented, false, 'Modified/horizontal/boundary input stays native');
}
assert.equal(native.wheel({}, new ElementMock({ native: true })).defaultPrevented, false, 'Form/media/explicit native surfaces stay native');
assert.equal(native.wheel({}, new ElementMock({ scrollHeight: 800, clientHeight: 200, overflowY: 'auto', parentElement: native.body })).defaultPrevented, false, 'Nested scroll stays native');
native.document.querySelector = () => ({});
assert.equal(native.wheel().defaultPrevented, false, 'Modal scroll stays native');
native.dispose();

for (const name of ['keydown', 'pointerdown', 'touchstart', 'hashchange', 'popstate', 'pagehide', 'resize']) {
  const env = scrollEnvironment(); env.wheel(); env.step(); const y = env.window.scrollY;
  env.fire(env.window, name); env.step();
  assert.equal(env.window.scrollY, y, name + ' interrupts inertia'); assert.equal(env.frames.size, 0); env.dispose();
}
const external = scrollEnvironment(); external.wheel(); external.step();
external.window.scrollY = 1000; external.fire(external.window, 'scroll'); external.step();
assert.equal(external.window.scrollY, 1000, 'Focus/history/programmatic scroll is not pulled back'); external.dispose();

const hero = environment('../src/components/studio/motion-effects.ts', 'connectScrollMotion');
const image = new ElementMock(), copy = new ElementMock(), name = new ElementMock();
let top = 0;
const section = { getBoundingClientRect: () => ({ top, height: 1000 }), querySelector: selector => ({
  '[data-studio-hero-image]': image, '[data-studio-hero-copy]': copy, '[data-studio-hero-name]': name })[selector] };
const disposeHero = hero.connect({ querySelectorAll: () => [], querySelector: () => section }, false);
hero.step(); assert.equal(image.style.opacity, '1');
top = -500; hero.fire(hero.window, 'scroll'); hero.step();
assert.ok(Number(image.style.opacity) < 1 && Number(copy.style.opacity) < 1);
assert.match(image.style.transform, /160px/);
top = 0; hero.fire(hero.window, 'scroll'); hero.step();
assert.equal(image.style.opacity, '1'); assert.equal(copy.style.opacity, '1'); assert.equal(name.style.opacity, '1');
disposeHero(); assert.equal(image.style.transform, undefined); assert.equal(copy.style.opacity, undefined);

console.log(JSON.stringify({ result: 'PASS', scope: 'Actual scroll controllers in isolated event/geometry mocks; not browser feel or rendering',
  checks: ['damped wheel and idle stop', 'immediate reversal', '60/120Hz', 'native surfaces and modifiers', 'input/navigation interruptions', 'external scroll', 'reversible hero without desktop ambient effects', 'cleanup'] }));
