export const MOTION_PREFERENCE_KEY = 'abstergo-motion-preference';
export function motionQuery(query) {
  let preference = 'system';
  try {
    preference = window.localStorage.getItem(MOTION_PREFERENCE_KEY) || 'system';
  } catch {}
  if (preference !== 'full') return query;
  return query.replace(/\(prefers-reduced-motion:\s*(reduce|no-preference)\)/g, (_, mode) => {
    const matches = preference === 'full' ? mode === 'no-preference' : mode === 'reduce';
    return matches ? '(min-width: 0px)' : '(max-width: 0px)';
  });
}
