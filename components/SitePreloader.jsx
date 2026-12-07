'use client';
import { motionQuery } from '../lib/motion/preferences';
import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createLoadingGate } from '../lib/motion/loading-gate';
export default function SitePreloader({
  assets = ['/logo.png', '/hero-geometric.png'],
  label = 'Loading Abstergo website',
}) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading');
  useEffect(() => {
    let cancelled = false,
      frame = 0,
      minimumTimer = 0,
      exitTimer = 0,
      finished = 0,
      current = 0;
    const started = performance.now(),
      reduced = matchMedia(motionQuery('(prefers-reduced-motion: reduce)')).matches;
    const previousOverflow = document.documentElement.style.overflow;
    const main = document.querySelector('main');
    const surfaces = [...(main?.children || [])].filter(
      (el) => !el.classList.contains('site-preloader'),
    );
    const previousInert = surfaces.map((el) => el.inert);
    document.documentElement.style.overflow = 'hidden';
    document.documentElement.classList.add('site-is-loading');
    surfaces.forEach((el) => (el.inert = true));
    const unlock = () => {
      surfaces.forEach((el, i) => (el.inert = previousInert[i] || false));
      document.documentElement.style.overflow = previousOverflow;
      document.documentElement.classList.remove('site-is-loading');
    };
    const imageTasks = [];
    const tasks = [...new Set(assets)].map((src) => {
      const img = new Image();
      imageTasks.push(img);
      return new Promise((resolve) => {
        img.onload = resolve;
        img.onerror = resolve;
        img.src = src;
        if (img.complete) resolve();
      });
    });
    tasks.push(document.fonts?.ready || Promise.resolve());
    const total = tasks.length;
    tasks.forEach((task) =>
      Promise.resolve(task).then(
        () => {
          finished++;
        },
        () => {
          finished++;
        },
      ),
    );
    const leave = () => {
      if (cancelled) return;
      cancelAnimationFrame(frame);
      setProgress(100);
      unlock();
      setPhase('leaving');
      exitTimer = setTimeout(
        () => {
          if (cancelled) return;
          setPhase('done');
          document.dispatchEvent(new Event('abstergo:layout-ready'));
          ScrollTrigger.refresh();
        },
        reduced ? 0 : 450,
      );
    };
    const gate = createLoadingGate({
      tasks,
      onReady: () => {
        if (cancelled) return;
        minimumTimer = setTimeout(
          leave,
          Math.max(0, (reduced ? 0 : 850) - (performance.now() - started)),
        );
      },
      deadline: 5000,
    });
    const tick = () => {
      if (cancelled) return;
      const target = Math.round((finished / total) * 100);
      current = Math.min(99, current + Math.max(0.35, (target - current) * 0.08));
      setProgress(Math.floor(current));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      gate.cancel();
      cancelAnimationFrame(frame);
      clearTimeout(minimumTimer);
      clearTimeout(exitTimer);
      imageTasks.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
      unlock();
    };
  }, []);
  if (phase === 'done') return null;
  return (
    <div
      className={'site-preloader ' + (phase === 'leaving' ? 'preloader-leaving' : '')}
      role="status"
      aria-label={label}
    >
      <div className="preloader-top">
        <img src="/logo-white.png" alt="Abstergo Technology" />
        <span>YOUR NEXT CHAPTER</span>
      </div>
      <div className="preloader-center">
        <span className="preloader-label">OPENING POSSIBILITIES</span>
        <div className="preloader-number" aria-hidden="true">
          {String(progress).padStart(2, '0')}
          <span>%</span>
        </div>
        <div
          className="preloader-track"
          role="progressbar"
          aria-label="Website loading"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
        >
          <div style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <div className="preloader-caption">
          <span>{progress === 100 ? 'READY TO EXPLORE' : 'LOADING YOUR EXPERIENCE'}</span>
          <span>ABSTERGO / TECHNOLOGY</span>
        </div>
      </div>
      <div className="preloader-bottom">
        <span>PLAY. CREATE. GO BEYOND.</span>
        <span>PLEASE WAIT</span>
      </div>
    </div>
  );
}
