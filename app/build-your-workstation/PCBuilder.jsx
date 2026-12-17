'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check, Eye, Lock, Plus, Sparkles, X } from 'lucide-react';
import { ModernSelect } from '../../components/brand/ModernFormControls';
import styles from './pc-builder.module.css';

const visuals = {
  cpu: 'CPU',
  gpu: 'GPU',
  ram: 'RAM',
  storage: 'SSD',
  cooling: 'Cooling',
  motherboard: 'Motherboard',
  powerSupply: 'Power supply',
  case: 'PC case',
};

function PartArt({ kind }) {
  const source =
    kind === 'case' ? '/workstation/open-chassis.webp' : `/workstation/parts/${kind}.webp`;
  return <img className={styles.partArt} data-kind={kind} src={source} alt="" draggable={false} />;
}
const dragType = 'application/x-abstergo-part';

export default function PCBuilder({ components, values, onChange, recommend }) {
  const bench = useRef(null);
  const caseRef = useRef(null);
  const [flight, setFlight] = useState(null);
  const [active, setActive] = useState('cpu');
  const [draft, setDraft] = useState({});
  const [dragging, setDragging] = useState(null);
  const [over, setOver] = useState(false);
  const [notice, setNotice] = useState('');
  const [sealed, setSealed] = useState(false);
  const isInstalled = (key) => values[key] !== recommend;
  const model = (key) =>
    draft[key] ?? (isInstalled(key) ? values[key] : components.find(([id]) => id === key)[2][0]);
  const installed = components.filter(([key]) => isInstalled(key)).length;
  const progressPct = Math.round((installed / components.length) * 100);
  const allInstalled = installed === components.length;

  useEffect(() => {
    if (allInstalled) {
      const t = setTimeout(() => setSealed(true), 420);
      return () => clearTimeout(t);
    } else {
      setSealed(false);
    }
  }, [allInstalled]);

  useEffect(() => {
    const stage = bench.current;
    const caseEl = caseRef.current;
    if (!stage || !caseEl) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 900) {
      return;
    }

    const xTo = gsap.quickTo(caseEl, 'rotateY', { duration: 0.65, ease: 'power3.out' });
    const yTo = gsap.quickTo(caseEl, 'rotateX', { duration: 0.65, ease: 'power3.out' });

    const onMove = (e) => {
      const rect = stage.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(nx * 7);
      yTo(-ny * 5);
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

  function place(key, point) {
    if (!Object.hasOwn(visuals, key)) return;
    const choice = model(key);
    const target = bench.current.querySelector(`[data-slot="${key}"]`).getBoundingClientRect();
    const origin = bench.current.querySelector(`[data-part="${key}"] img`).getBoundingClientRect();
    setFlight((previous) => ({
      key,
      id: (previous?.id ?? 0) + 1,
      x: (point?.clientX ?? origin.x + origin.width / 2) - target.x - target.width / 2,
      y: (point?.clientY ?? origin.y + origin.height / 2) - target.y - target.height / 2,
    }));
    onChange(key, choice);
    setActive(key);
    setNotice(`${choice} placed in the ${visuals[key]} slot.`);
    setDragging(null);
    setOver(false);
  }

  return (
    <section ref={bench} aria-labelledby="pc-builder-title">
      <header className={styles.heading}>
        <div>
          <h3 id="pc-builder-title">Assemble your PC</h3>
          <p>Drag a part into the case, or choose a model below it and select Place part.</p>
        </div>
        <div className={styles.countWrap}>
          <span className={styles.count}>
            {installed} / {components.length} placed
          </span>
          <div className={styles.countBar} aria-hidden="true">
            <span style={{ transform: `scaleX(${progressPct / 100})` }} />
          </div>
        </div>
      </header>
      <div className={styles.workspace}>
        {[
          ['left', ['cooling', 'gpu', 'ram', 'powerSupply']],
          ['right', ['cpu', 'storage', 'motherboard', 'case']],
        ].map(([side, keys]) => (
          <div
            key={side}
            className={styles.parts}
            data-side={side}
            role="group"
            aria-label={`PC parts, ${side} side`}
          >
            {keys.map((key) => {
              const short = visuals[key];
              const [, label, options] = components.find(([id]) => id === key);
              const filled = isInstalled(key);
              return (
                <div key={key} className={styles.partCard} data-installed={filled}>
                  <button
                    className={styles.partButton}
                    type="button"
                    data-part={key}
                    draggable
                    aria-pressed={active === key}
                    onClick={() => setActive(key)}
                    onDragStart={(event) => {
                      event.dataTransfer.setData(dragType, key);
                      event.dataTransfer.effectAllowed = 'copy';
                      setActive(key);
                      setDragging(key);
                      if (sealed) setSealed(false);
                    }}
                    onDragEnd={() => {
                      setDragging(null);
                      setOver(false);
                    }}
                  >
                    <span className={styles.thumbnail}>
                      <PartArt kind={key} />
                    </span>
                    <span className={styles.partName}>{short}</span>
                    {filled && <Check size={14} aria-hidden="true" />}
                  </button>
                  <div className={styles.picker}>
                    <ModernSelect
                      name={`part-preview-${key}`}
                      label={label}
                      value={model(key)}
                      options={options}
                      onChange={(value) => {
                        setDraft((old) => ({ ...old, [key]: value }));
                        setActive(key);
                      }}
                    />
                    <button
                      className={styles.place}
                      type="button"
                      aria-label={`${filled ? 'Replace' : 'Place'} ${short}`}
                      onClick={() => place(key)}
                    >
                      <Plus size={15} />
                      {filled ? 'Replace part' : 'Place part'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
        <div
          className={styles.stage}
          data-dragging={Boolean(dragging)}
          data-over={over}
          data-sealed={sealed}
        >
          <div
            ref={caseRef}
            className={styles.case}
            aria-label="PC case"
            onDragOver={(event) => {
              if (!event.dataTransfer.types.includes(dragType)) return;
              event.preventDefault();
              event.dataTransfer.dropEffect = 'copy';
              setOver(true);
            }}
            onDragLeave={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setOver(false);
            }}
            onDrop={(event) => {
              if (!event.dataTransfer.types.includes(dragType)) return;
              event.preventDefault();
              place(event.dataTransfer.getData(dragType), event);
            }}
          >
            <div className={styles.caseAura} aria-hidden="true" />
            <img
              className={styles.chassis}
              src="/workstation/open-chassis.webp"
              alt=""
              draggable={false}
            />
            <div className={styles.side}>
              <svg className={styles.traces} viewBox="0 0 100 100" aria-hidden="true">
                <path data-active={isInstalled('cpu')} d="M35 26 L67 26" />
                <path data-active={isInstalled('ram')} d="M67 26 L67 62" />
                <path data-active={isInstalled('gpu')} d="M50 62 L62 87" />
                <path data-active={isInstalled('storage')} d="M62 87 L24 110" />
                <path data-active={isInstalled('cooling')} d="M9 24 L35 26" />
                <path data-active={isInstalled('motherboard')} d="M91 26 L67 26" />
              </svg>
              {components.map(([key]) => {
                const short = visuals[key];
                const filled = isInstalled(key);
                const isJustPlaced = filled && flight?.key === key;
                return (
                  <button
                    type="button"
                    key={key}
                    data-slot={key}
                    data-filled={filled}
                    data-active={active === key}
                    data-target={dragging === key}
                    className={styles.socket}
                    aria-label={filled ? `${short} slot: ${values[key]}` : `${short} slot: empty`}
                    onClick={() => setActive(key)}
                  >
                    {isJustPlaced && <span key={`pulse-${flight.id}`} className={styles.socketPulse} aria-hidden="true" />}
                    <span
                      key={isJustPlaced ? flight.id : values[key]}
                      className={styles.socketPart}
                      style={
                        flight?.key === key
                          ? { '--seat-x': `${flight.x}px`, '--seat-y': `${flight.y}px` }
                          : undefined
                      }
                    >
                      {filled ? <PartArt kind={key} /> : <span>{short}</span>}
                    </span>
                  </button>
                );
              })}
            </div>
            {[29, 49, 69].map((top) => (
              <span
                key={top}
                className={styles.fanRing}
                data-sealed={sealed}
                aria-hidden="true"
                style={{ top: `${top}%` }}
              />
            ))}
            <div className={styles.glassDoor} data-sealed={sealed} aria-hidden="true">
              <div className={styles.glassSheen} />
              <span className={styles.screw} />
              <span className={styles.screw} />
              <span className={styles.screw} />
              <span className={styles.screw} />
            </div>
            <div className={styles.sealedBadge} data-sealed={sealed} aria-hidden="true">
              <i /> SYSTEM SEALED · READY
            </div>
          </div>
          {installed >= 3 && (
            <button
              type="button"
              className={styles.sealToggle}
              onClick={() => setSealed((s) => !s)}
            >
              {sealed ? <Eye size={13} /> : <Lock size={13} />}
              <span>{sealed ? 'Open Side Panel' : 'Close & Seal Case'}</span>
            </button>
          )}
        </div>
      </div>
      <footer className={styles.foot}>
        <p role="status">
          {allInstalled && <Sparkles size={14} className={styles.readySpark} aria-hidden="true" />}
          {notice || 'Unfilled slots are left for expert recommendation.'}
        </p>
        {isInstalled(active) && (
          <button
            type="button"
            onClick={() => {
              onChange(active, recommend);
              setNotice(`${visuals[active]} removed.`);
            }}
          >
            <X size={14} /> Remove {visuals[active]}
          </button>
        )}
      </footer>
    </section>
  );
}
