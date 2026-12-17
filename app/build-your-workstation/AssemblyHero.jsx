'use client';
import { motionQuery } from '../../lib/motion/preferences';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Check, Cpu } from 'lucide-react';
import styles from './assembly-hero.module.css';

const parts = [
  { key: 'cpu', label: 'Processor', spec: 'Core Architecture', short: 'CPU', x: 31, y: 32, w: 12, h: 15, dx: -195, dy: -65 },
  { key: 'ram', label: 'Memory', spec: 'High-Speed DDR5', short: 'RAM', x: 44.5, y: 32, w: 8, h: 20, dx: 205, dy: -65 },
  { key: 'gpu', label: 'Graphics', spec: 'RTX Ray-Traced', short: 'GPU', x: 41, y: 54, w: 38, h: 16, dx: -210, dy: 50 },
  { key: 'storage', label: 'Storage', spec: 'NVMe Gen5 SSD', short: 'SSD', x: 48, y: 69, w: 20, h: 8, dx: 195, dy: 72 },
  { key: 'cooling', label: 'Cooling', spec: 'Precision Airflow', short: 'Cooler', x: 17, y: 30, w: 11, h: 15, dx: -175, dy: 120 },
];

const steps = [...parts.map((p) => p.short), 'Sealed'];

export default function AssemblyHero() {
  const root = useRef(null);
  const caseRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const [progressPct, setProgressPct] = useState(0);

  const jumpToStep = (index) => {
    const el = root.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetProgress = Math.min(1, (index + 0.85) / steps.length);
    window.scrollTo({ top: top + scrollable * targetProgress, behavior: 'smooth' });
  };

  useEffect(() => {
    const stage = root.current;
    const caseEl = caseRef.current;
    if (!stage || !caseEl) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || window.innerWidth < 900) return;

    const xTo = gsap.quickTo(caseEl, 'rotateY', { duration: 0.7, ease: 'power3.out' });
    const yTo = gsap.quickTo(caseEl, 'rotateX', { duration: 0.7, ease: 'power3.out' });

    const onMove = (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(nx * 9);
      yTo(-ny * 7);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);
    return () => {
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add(
      motionQuery('(prefers-reduced-motion: no-preference)'),
      () => {
        const select = gsap.utils.selector(root.current);
        gsap.from(select('[data-title]'), {
          yPercent: 105,
          opacity: 0,
          duration: 0.95,
          stagger: 0.1,
          ease: 'power3.out',
        });

        // Subtle ambient breathing on outer glow rings
        gsap.to(select('[data-glow]'), {
          scale: 1.03,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              setProgressPct(Math.round(p * 100));
              setActiveStep(Math.min(steps.length - 1, Math.floor(p * steps.length)));
            },
          },
        });

        // Chassis subtly settles from angled 3D view into hero front alignment
        timeline.fromTo(
          select('[data-case-inner]'),
          { scale: 0.94, rotateY: -8, rotateX: 4 },
          { scale: 1, rotateY: 0, rotateX: 0, duration: 0.7, ease: 'power2.out' },
          0,
        );

        parts.forEach((part, index) => {
          const node = select('[data-part="' + part.key + '"]')[0];
          const slot = select('[data-slot="' + part.key + '"]')[0];
          const lock = node.querySelector('[data-lock]');
          const trace = select('[data-trace="' + part.key + '"]')[0];
          const startAt = 0.04 + index * 0.135;

          timeline.fromTo(
            node,
            {
              x: () => part.dx * Math.min(1, window.innerWidth / 1100),
              y: () => part.dy * Math.min(1, window.innerWidth / 1100),
              scale: () => (window.innerWidth < 600 ? 1.24 : 1.38),
              rotation: index % 2 ? 6 : -6,
              opacity: 0.9,
            },
            {
              x: 0,
              y: 0,
              scale: 1,
              rotation: 0,
              opacity: 1,
              duration: 0.24,
              ease: 'power3.inOut',
            },
            startAt,
          );

          timeline.to(
            node.querySelector('[data-label]'),
            { opacity: 0, y: -6, duration: 0.1, ease: 'power2.in' },
            startAt + 0.11,
          );

          if (slot) {
            timeline.to(slot, { opacity: 0, scale: 0.95, duration: 0.14 }, startAt + 0.15);
          }

          if (lock) {
            timeline
              .fromTo(
                lock,
                { opacity: 0, scale: 0.65 },
                { opacity: 1, scale: 1.18, duration: 0.09, ease: 'power2.out' },
                startAt + 0.2,
              )
              .to(lock, { opacity: 0, scale: 1.55, duration: 0.14 }, startAt + 0.29);
          }

          if (trace) {
            timeline.fromTo(
              trace,
              { strokeDashoffset: 120, opacity: 0.2 },
              { strokeDashoffset: 0, opacity: 0.85, duration: 0.2, ease: 'power2.out' },
              startAt + 0.18,
            );
          }
        });

        // Hinged 3D tempered-glass door swings shut + front fans & core ignition
        timeline
          .fromTo(
            select('[data-glass]'),
            { rotateY: 18, xPercent: 10, opacity: 0 },
            { rotateY: 0, xPercent: 0, opacity: 1, duration: 0.28, ease: 'power3.out' },
            0.76,
          )
          .fromTo(
            select('[data-sheen]'),
            { xPercent: -130, opacity: 0 },
            { xPercent: 160, opacity: 0.85, duration: 0.28, ease: 'power2.inOut' },
            0.9,
          )
          .to(select('[data-aura]'), { opacity: 1, duration: 0.28, ease: 'power2.out' }, 0.84)
          .to(select('[data-fan-ring]'), { opacity: 1, rotation: 180, stagger: 0.04, duration: 0.35, ease: 'power2.out' }, 0.84)
          .to(select('[data-glow]'), { opacity: 0.95, duration: 0.25 }, 0.84)
          .fromTo(
            select('[data-status]'),
            { opacity: 0, y: 6, scale: 0.95 },
            { opacity: 1, y: 0, scale: 1, duration: 0.2, ease: 'back.out(1.6)' },
            0.94,
          )
          .to(select('[data-prompt]'), { opacity: 0, y: -8, duration: 0.16 }, 0.12)
          .fromTo(
            select('[data-ready]'),
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' },
            0.9,
          )
          .to(select('[data-progress]'), { scaleX: 1, duration: 1.25, ease: 'none' }, 0)
          .to(select('[data-title]'), { y: -6, opacity: 0.78, duration: 0.4 }, 0.75);
      },
      root.current,
    );
    return () => media.revert();
  }, []);

  return (
    <section ref={root} className={styles.hero} aria-label="Build your workstation">
      <div className={styles.scene}>
        <header className={styles.heading}>
          <img src="/logo-white.png" alt="Abstergo Technology" />
          <p>ABSTERGO CUSTOM WORKSTATIONS</p>
          <h1>
            <span data-title>Your vision.</span> <em data-title>Built to perform.</em>
          </h1>
        </header>

        <div className={styles.stage}>
          <div className={styles.floor} aria-hidden="true" />
          <div className={styles.glow} data-glow aria-hidden="true" />
          <div ref={caseRef} className={styles.caseTilt}>
            <div className={styles.case} data-case-inner>
              <div className={styles.coreAura} data-aura aria-hidden="true" />
              <img
                className={styles.chassis}
                src="/workstation/open-chassis.webp"
                alt="Open workstation case"
                fetchPriority="high"
              />
              <svg className={styles.traces} viewBox="0 0 100 100" aria-hidden="true">
                <path data-trace="cpu" d="M31 32 L44.5 32" />
                <path data-trace="ram" d="M44.5 32 L44.5 54" />
                <path data-trace="gpu" d="M41 54 L48 69" />
                <path data-trace="storage" d="M48 69 L31 69" />
                <path data-trace="cooling" d="M17 30 L31 32" />
              </svg>
              {[29, 49, 69].map((top, i) => (
                <span
                  key={top}
                  className={styles.fanRing}
                  data-fan-ring
                  aria-hidden="true"
                  style={{ top: `${top}%` }}
                />
              ))}
              {parts.map((part) => (
                <div
                  key={part.key + '-slot'}
                  className={styles.slot}
                  data-slot={part.key}
                  aria-hidden="true"
                  style={{
                    left: part.x + '%',
                    top: part.y + '%',
                    width: part.w + '%',
                    height: part.h + '%',
                  }}
                />
              ))}
              {parts.map((part) => (
                <div
                  key={part.key}
                  className={styles.part}
                  data-part={part.key}
                  style={{
                    left: part.x + '%',
                    top: part.y + '%',
                    width: part.w + '%',
                    height: part.h + '%',
                  }}
                >
                  <span className={styles.lockRing} data-lock aria-hidden="true" />
                  <img src={'/workstation/parts/' + part.key + '.webp'} alt={part.label} />
                  <span className={styles.partLabel} data-label>
                    <strong>{part.label}</strong>
                    <small>{part.spec}</small>
                  </span>
                </div>
              ))}
              <div className={styles.glassPanel} data-glass aria-hidden="true">
                <div className={styles.glassSheen} data-sheen />
                <span className={styles.screw} />
                <span className={styles.screw} />
                <span className={styles.screw} />
                <span className={styles.screw} />
              </div>
              <div className={styles.statusPill} data-status aria-hidden="true">
                <i /> SYSTEM SEALED · POST OK
              </div>
            </div>
          </div>
        </div>

        <footer className={styles.footer}>
          <div className={styles.progress} aria-hidden="true">
            <span data-progress />
          </div>
          <div className={styles.steps} role="navigation" aria-label="Assembly stages">
            {steps.map((step, i) => {
              const done = i < activeStep || progressPct >= 96;
              const current = i === activeStep && progressPct < 96;
              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => jumpToStep(i)}
                  className={`${styles.stepBtn} ${done ? styles.stepDone : ''} ${current ? styles.stepActive : ''}`}
                  aria-current={current ? 'step' : undefined}
                >
                  <span className={styles.stepDot}>
                    {done ? <Check size={10} strokeWidth={3} /> : `0${i + 1}`}
                  </span>
                  <span>{step}</span>
                </button>
              );
            })}
          </div>
          <div className={styles.footerRow}>
            <div className={styles.caption}>
              <p data-prompt>
                <span className={styles.scrollIcon}>
                  <ArrowDown size={15} />
                </span>{' '}
                Scroll to assemble &amp; seal your workstation ({progressPct}%)
              </p>
              <p data-ready className={styles.ready}>
                <Cpu size={15} /> Your components. One sealed, tested workstation.
              </p>
            </div>
            <a href="#configure" className={styles.ctaLink}>
              Configure your workstation <ArrowDown size={17} />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
