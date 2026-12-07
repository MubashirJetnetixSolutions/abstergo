'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function MotionLifecycle() {
  const path = usePathname();
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // Keep GSAP and Lenis on the same clock after a slow frame or a sleeping tab.
    gsap.ticker.lagSmoothing(0);
    let disposed = false,
      timer = 0,
      frame = 0;
    const refresh = () => {
      if (disposed || document.hidden) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        frame = requestAnimationFrame(() => {
          if (!disposed && !ScrollTrigger.isRefreshing) {
            ScrollTrigger.refresh();
            ScrollTrigger.update();
          }
        });
      }, 160);
    };
    const resume = () => {
      if (!document.hidden) {
        gsap.ticker.wake();
        refresh();
      }
    };
    const assetReady = (e) => {
      if (e.target instanceof HTMLImageElement || e.target instanceof HTMLVideoElement) refresh();
    };
    window.addEventListener('load', refresh);
    window.addEventListener('pageshow', resume);
    window.addEventListener('focus', resume);
    window.addEventListener('resize', refresh, { passive: true });
    document.addEventListener('visibilitychange', resume);
    document.addEventListener('load', assetReady, true);
    document.addEventListener('error', assetReady, true);
    document.addEventListener('loadedmetadata', assetReady, true);
    document.addEventListener('abstergo:layout-ready', refresh);
    document.fonts?.ready
      .then(() => {
        if (!disposed) refresh();
      })
      .catch(() => {});
    // Product tabs, accordions and image decoding can change the document after hydration.
    let lastHeight = document.body.scrollHeight,
      lastWidth = document.body.clientWidth;
    const observer =
      typeof ResizeObserver === 'function'
        ? new ResizeObserver(() => {
            const height = document.body.scrollHeight,
              width = document.body.clientWidth;
            if (height !== lastHeight || width !== lastWidth) {
              lastHeight = height;
              lastWidth = width;
              refresh();
            }
          })
        : null;
    observer?.observe(document.body);
    refresh();
    return () => {
      disposed = true;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('load', refresh);
      window.removeEventListener('pageshow', resume);
      window.removeEventListener('focus', resume);
      window.removeEventListener('resize', refresh);
      document.removeEventListener('visibilitychange', resume);
      document.removeEventListener('load', assetReady, true);
      document.removeEventListener('error', assetReady, true);
      document.removeEventListener('loadedmetadata', assetReady, true);
      document.removeEventListener('abstergo:layout-ready', refresh);
    };
  }, [path]);
  return null;
}
