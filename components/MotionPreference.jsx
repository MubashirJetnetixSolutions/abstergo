'use client';
import { useEffect, useRef, useState } from 'react';
import { Activity, Check, X } from 'lucide-react';
import { MOTION_PREFERENCE_KEY } from '../lib/motion/preferences';
import './motion-preference.css';
const choices = [
  ['system', 'Use device setting'],
  ['full', 'Full animations'],
];
export default function MotionPreference() {
  const [ready, setReady] = useState(false),
    [open, setOpen] = useState(false),
    [value, setValue] = useState('system'),
    [reduced, setReduced] = useState(false);
  const root = useRef(null),
    button = useRef(null);
  useEffect(() => {
    let saved = 'system';
    try {
      saved = localStorage.getItem(MOTION_PREFERENCE_KEY) || 'system';
    } catch {}
    setValue(saved);
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(saved !== 'full' && media.matches);
    update();
    setReady(true);
    media.addEventListener?.('change', update);
    return () => media.removeEventListener?.('change', update);
  }, []);
  useEffect(() => {
    if (!open) return;
    const outside = (e) => {
      if (!root.current?.contains(e.target)) setOpen(false);
    };
    const escape = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);
  function choose(next) {
    try {
      localStorage.setItem(MOTION_PREFERENCE_KEY, next);
    } catch {
      return;
    }
    location.reload();
  }
  if (!ready) return null;
  return (
    <div className="motion-preference" ref={root}>
      {open && (
        <div
          className="motion-preference-panel"
          id="motion-preference-panel"
          role="group"
          aria-label="Animation preferences"
        >
          <div>
            <strong>Your motion preference</strong>
            <button
              type="button"
              aria-label="Close animation preferences"
              onClick={() => {
                setOpen(false);
                button.current?.focus();
              }}
            >
              <X size={16} />
            </button>
          </div>
          <p>
            {reduced
              ? 'Motion is reduced on this device. You can enable full animations for this website.'
              : 'Choose how this website moves. Your preference is saved on this device.'}
          </p>
          {choices.map(([key, label]) => (
            <button
              type="button"
              className="motion-choice"
              key={key}
              onClick={() => choose(key)}
              aria-pressed={value === key}
            >
              <span>{label}</span>
              {value === key && <Check size={16} />}
            </button>
          ))}
          <small>Changing the preference reloads this page.</small>
        </div>
      )}
      <button
        type="button"
        ref={button}
        className="motion-preference-toggle"
        aria-expanded={open}
        aria-controls="motion-preference-panel"
        onClick={() => setOpen((v) => !v)}
      >
        <Activity size={15} />
        <span>{reduced ? 'Animations: reduced' : 'Animations: on'}</span>
      </button>
    </div>
  );
}
