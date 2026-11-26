import assert from 'node:assert/strict';
import vm from 'node:vm';
import { introScript } from '../src/components/studio/intro-script.ts';

function scenario({ type = 'navigate', pathname = '/', referrer = '', reduced = false } = {}) {
  const document = Object.assign(new EventTarget(), { documentElement: { dataset: {} }, readyState: 'loading', referrer });
  const window = new EventTarget();
  const media = Object.assign(new EventTarget(), { matches: reduced });
  const frames = new Map();
  let nextID = 0;
  let clock = 100;
  const context = vm.createContext({
    document, Event, URL,
    location: { pathname, origin: 'https://studio.test' },
    performance: { getEntriesByType: () => [{ type }], now: () => clock },
    matchMedia: () => media,
    addEventListener: window.addEventListener.bind(window),
    requestAnimationFrame: callback => { frames.set(++nextID, callback); return nextID; },
    cancelAnimationFrame: id => frames.delete(id),
    sessionStorage: { getItem() { throw new Error('Không được đọc cờ intro đã xem của phiên cũ'); } },
  });
  vm.runInContext(introScript, context);
  const fire = (target, name, properties = {}) => target.dispatchEvent(Object.assign(new Event(name), properties));
  const frame = () => { const batch = [...frames.values()]; frames.clear(); clock += 16; batch.forEach(callback => callback(clock)); };
  const ready = () => { document.readyState = 'interactive'; fire(document, 'DOMContentLoaded'); };
  return { document, window, media, fire, frame, ready, context, get state() { return document.documentElement.dataset.studioIntro; } };
}

const initial = scenario();
assert.equal(initial.state, 'pending', 'Chờ DOM thay vì bắt đầu đồng hồ animation trong lúc parse');
initial.frame(); initial.frame();
assert.equal(initial.state, 'pending', 'Trang chưa sẵn sàng không được tiêu hết intro');
initial.ready(); initial.frame();
assert.equal(initial.state, 'pending', 'Cho trình duyệt một nhịp paint trước khi phát');
initial.frame();
assert.equal(initial.state, 'playing');
assert.ok(Number(initial.document.documentElement.dataset.studioIntroStarted) > 0);
initial.fire(initial.document, 'animationend', { animationName: 'studio-curtain-exit' });
assert.equal(initial.state, undefined);
vm.runInContext(introScript, initial.context);
assert.equal(initial.state, undefined, 'Script bị thực thi lại khi hydrate không được bật intro lần hai');

const reload = scenario({ type: 'reload', referrer: 'https://studio.test/' });
assert.equal(reload.state, 'pending', 'Reload phải hiện intro dù referrer cùng origin/cờ cũ còn lưu');
reload.ready(); reload.frame(); reload.frame();
assert.equal(reload.state, 'playing');

for (const options of [
  { type: 'back_forward' },
  { pathname: '/du-an' },
  { pathname: '/xem-truoc/9' },
  { referrer: 'https://studio.test/du-an' },
  { reduced: true },
]) assert.equal(scenario(options).state, undefined);

const native = scenario();
native.fire(native.window, 'pagereveal', { viewTransition: {} });
native.ready(); native.frame(); native.frame();
assert.equal(native.state, undefined, 'Native chuyển trang không được chồng thêm intro');

const leaving = scenario();
leaving.ready(); leaving.frame();
leaving.fire(leaving.window, 'pagehide'); leaving.frame();
assert.equal(leaving.state, undefined, 'Rời trang phải hủy callback đang đợi');

const preference = scenario();
preference.media.matches = true;
preference.fire(preference.media, 'change'); preference.ready(); preference.frame(); preference.frame();
assert.equal(preference.state, undefined);

console.log(JSON.stringify({ result: 'PASS', scope: 'Intro lifecycle logic, not browser rendering', scenarios: ['delayed DOM', 'reload with legacy state', 'hydration replay', 'history', 'internal navigation', 'private route', 'reduced motion', 'native transition', 'pagehide', 'preference change'] }));
