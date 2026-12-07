// A real-time deadline keeps the loader independent of animation-frame throttling.
export function createLoadingGate({
  tasks,
  onReady,
  deadline = 5000,
  schedule = setTimeout,
  cancel = clearTimeout,
}) {
  let complete = false;
  const timer = schedule(finish, deadline);
  function finish() {
    if (complete) return;
    complete = true;
    cancel(timer);
    onReady();
  }
  Promise.allSettled(tasks).then(finish);
  return {
    finish,
    cancel() {
      complete = true;
      cancel(timer);
    },
  };
}
