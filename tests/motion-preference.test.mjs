import { test } from 'node:test';
import assert from 'node:assert/strict';
import { motionQuery, MOTION_PREFERENCE_KEY } from '../lib/motion/preferences.js';
function preference(t, value) {
  const original = globalThis.window;
  globalThis.window = {
    localStorage: {
      getItem: (key) => {
        assert.equal(key, MOTION_PREFERENCE_KEY);
        return value;
      },
    },
  };
  t.after(() => {
    if (original === undefined) delete globalThis.window;
    else globalThis.window = original;
  });
}
test('device preference is preserved until a visitor explicitly opts in', (t) => {
  preference(t, null);
  assert.equal(motionQuery('(prefers-reduced-motion: reduce)'), '(prefers-reduced-motion: reduce)');
  assert.equal(
    motionQuery('(prefers-reduced-motion: no-preference)'),
    '(prefers-reduced-motion: no-preference)',
  );
});
test('explicit full motion enables both GSAP and native animation branches', (t) => {
  preference(t, 'full');
  assert.equal(motionQuery('(prefers-reduced-motion: reduce)'), '(max-width: 0px)');
  assert.equal(motionQuery('(prefers-reduced-motion: no-preference)'), '(min-width: 0px)');
});
test('unrelated media conditions survive a full-motion override', (t) => {
  preference(t, 'full');
  assert.equal(
    motionQuery('(min-width: 900px) and (prefers-reduced-motion: no-preference)'),
    '(min-width: 900px) and (min-width: 0px)',
  );
});
test('unavailable storage falls back to the device preference', (t) => {
  const original = globalThis.window;
  globalThis.window = {
    localStorage: {
      getItem() {
        throw new Error('blocked');
      },
    },
  };
  t.after(() => {
    if (original === undefined) delete globalThis.window;
    else globalThis.window = original;
  });
  assert.equal(motionQuery('(prefers-reduced-motion: reduce)'), '(prefers-reduced-motion: reduce)');
});
