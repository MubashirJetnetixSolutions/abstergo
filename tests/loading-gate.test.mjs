import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createLoadingGate } from '../lib/motion/loading-gate.js';
function clock() {
  let next = 0;
  const timers = new Map();
  return {
    timers,
    schedule(fn, delay) {
      const id = ++next;
      timers.set(id, { fn, delay });
      return id;
    },
    cancel(id) {
      timers.delete(id);
    },
    expire() {
      for (const { fn } of [...timers.values()]) fn();
    },
  };
}
test('a never-loading asset cannot hold the page beyond the real-time deadline', () => {
  const time = clock();
  let released = 0;
  createLoadingGate({ tasks: [new Promise(() => {})], onReady: () => released++, ...time });
  assert.equal([...time.timers.values()][0].delay, 5000);
  time.expire();
  assert.equal(released, 1);
});
test('successful and failed assets both release the gate without waiting for the deadline', async () => {
  const time = clock();
  let released = 0;
  createLoadingGate({
    tasks: [Promise.resolve(), Promise.reject(new Error('offline image'))],
    onReady: () => released++,
    ...time,
  });
  await new Promise((resolve) => queueMicrotask(() => queueMicrotask(resolve)));
  assert.equal(released, 1);
  assert.equal(time.timers.size, 0);
});
test('late assets do not release the same page twice', async () => {
  const time = clock();
  let resolveAsset,
    released = 0;
  createLoadingGate({
    tasks: [
      new Promise((resolve) => {
        resolveAsset = resolve;
      }),
    ],
    onReady: () => released++,
    ...time,
  });
  time.expire();
  resolveAsset();
  await new Promise((resolve) => queueMicrotask(() => queueMicrotask(resolve)));
  assert.equal(released, 1);
});
test('unmounting cancels a pending gate', () => {
  const time = clock();
  let released = 0;
  const gate = createLoadingGate({
    tasks: [new Promise(() => {})],
    onReady: () => released++,
    ...time,
  });
  gate.cancel();
  time.expire();
  assert.equal(released, 0);
});
