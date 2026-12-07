'use client';
import { formatPrice } from '../../lib/pricing';
import { motionQuery } from '../../lib/motion/preferences';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from '../NavigationLink';
import {
  ArrowUpRight,
  ArrowDown,
  Plus,
  Minus,
  Check,
  Camera,
  ShieldCheck,
  Star,
} from 'lucide-react';
import BrandShell from './BrandShell';
import ProductReviews from './ProductReviews';
import { loomicProducts } from '../../lib/content/loomic-products';
import s from './LoomicProductExperience.module.css';
const chapters = [
  ['product', '01', 'Product'],
  ['benefits', '02', 'Benefits'],
  ['experience', '03', 'Experience'],
  ['proof', '04', 'Reviews'],
  ['decision', '05', 'Your next move'],
];
function Title({ lines, as: Tag = 'h2', className = '' }) {
  return (
    <Tag className={className} data-product-title>
      {lines.map((line, i) => (
        <span className={s.titleLine} key={i}>
          {line.split(' ').map((word, j) => (
            <span className={s.wordMask} key={j}>
              <span data-product-word>{word}</span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
export default function LoomicProductExperience({ product: p }) {
  const root = useRef(null),
    [view, setView] = useState(0),
    [feature, setFeature] = useState(0),
    [role, setRole] = useState(0),
    [chapter, setChapter] = useState('product');
  const isUltra = p.slug === 'voltis-power-ultra';
  const inquiry = (service) =>
    '/contact?service=' + encodeURIComponent(service + ' ' + p.name) + '#inquiry';
  const power = p.pillar === 'VOLTIS',
    sound = p.pillar === 'PULSE',
    comfort = p.pillar === 'ERGONA';
  const roles =
    p.slug === 'voltis-power-ultra'
      ? [
          ['Executive', 'Laptop + smartphone while travelling.'],
          ['Creative', 'Keep editing away from an outlet.'],
          ['Engineer', 'Stay operational on site.'],
          ['Student', 'Work anywhere on campus.'],
          ['Traveller', 'One power system for multiple devices.'],
        ]
      : sound
        ? [
            ['Focus', 'Make space for what matters.'],
            ['Everyday', 'Find your own rhythm.'],
            ['Together', 'Bring your moments together.'],
          ]
        : comfort
          ? [
              ['Work', 'A considered place to begin.'],
              ['Unwind', 'Make time to settle in.'],
              ['Everyday', 'Build comfort into your setup.'],
            ]
          : power
            ? [
                ['On the move', 'Keep your essentials connected.'],
                ['Workspace', 'Simplify your everyday setup.'],
                ['Everyday', 'Choose power around your devices.'],
              ]
            : [
                ['Professional', 'Make space for your next idea.'],
                ['Creative', 'Build around your flow.'],
                ['Everyday', 'Put every detail in its place.'],
              ];
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = matchMedia(motionQuery('(prefers-reduced-motion: reduce)')).matches;
    const ctx = gsap.context(() => {
      if (!reduced) {
        root.current.querySelectorAll('[data-product-title]').forEach((h) => {
          gsap.fromTo(
            h.querySelectorAll('[data-product-word]'),
            { yPercent: 115, rotation: 3 },
            {
              yPercent: 0,
              rotation: 0,
              stagger: 0.035,
              duration: 1.05,
              ease: 'power4.out',
              scrollTrigger: { trigger: h, start: 'top 90%', once: true },
            },
          );
        });
        gsap.fromTo(
          '[data-hero-object]',
          { y: 45, rotation: 7, opacity: 0 },
          { y: 0, rotation: 0, opacity: 1, duration: 1.4, ease: 'power3.out' },
        );
        gsap.to('[data-hero-drift]', {
          y: -65,
          rotation: -6,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: { trigger: '#product', start: 'top top', end: 'bottom top', scrub: 1.5 },
        });
        gsap.to('[data-hero-ghost]', {
          xPercent: -13,
          ease: 'none',
          scrollTrigger: { trigger: '#product', start: 'top top', end: 'bottom top', scrub: 1.5 },
        });
        gsap.fromTo(
          '[data-story-image]',
          { scale: 1.12, yPercent: 4 },
          {
            scale: 1,
            yPercent: -4,
            ease: 'none',
            scrollTrigger: {
              trigger: '.' + s.storyFrame,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.4,
            },
          },
        );
        gsap.fromTo(
          '[data-benefit-object]',
          { rotation: 8, y: 45 },
          {
            rotation: -8,
            y: -30,
            ease: 'none',
            scrollTrigger: {
              trigger: '#benefits',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            },
          },
        );
        gsap.to('[data-decision-orbit]', {
          rotation: 90,
          ease: 'none',
          scrollTrigger: {
            trigger: '#decision',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        });
      }
      if (!reduced) {
        root.current.querySelectorAll('[data-benefit-index]').forEach((el, i) =>
          ScrollTrigger.create({
            trigger: el,
            start: 'top 55%',
            end: 'bottom 45%',
            onEnter: () => setFeature(i),
            onEnterBack: () => setFeature(i),
          }),
        );
      }
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => root.current?.style.setProperty('--product-progress', self.progress),
      });
    }, root);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setChapter(e.target.id);
      },
      { rootMargin: '-20% 0px -55% 0px' },
    );
    chapters.forEach(([id]) => {
      const el = root.current.querySelector('#' + id);
      if (el) observer.observe(el);
    });
    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, [p.slug]);
  const related = loomicProducts
    .filter((x) => x.slug !== p.slug)
    .sort((a, b) => (b.pillar === p.pillar) - (a.pillar === p.pillar))
    .slice(0, 3);
  return (
    <BrandShell loomic>
      <div className={`${s.page} ${s.ultra}`} ref={root}>
        <nav className={s.chapterNav} aria-label="Product story">
          <span className={s.miniBrand}>
            LOOMIC <i>/</i> {p.pillar}
          </span>
          <div>
            {chapters.map(([id, n, label]) => (
              <a href={'#' + id} key={id} aria-current={chapter === id ? 'location' : undefined}>
                <small>{n}</small>
                {label}
              </a>
            ))}
          </div>
          <span className={s.navIndex}>EXPLORE / 05</span>
        </nav>
        <section className={s.hero} id="product">
          <div className={s.top}>
            <Link href="/loomic">
              THE WORLD OF LOOMIC <ArrowUpRight size={12} />
            </Link>
            <span>
              {p.pillar} / {p.name.toUpperCase()}
            </span>
          </div>
          <div className={s.heroGrid}>
            <div className={s.heroCopy}>
              <span className={s.eyebrow}>ESSENTIALS ENGINEERED FOR MODERN PERFORMANCE.</span>
              <Title as="h1" lines={['Loomic', p.name.replace(/^Loomic /, '')]} />
              <p className={s.lead}>{p.line}</p>
              <div className={s.price}>
                <strong>{formatPrice(p)}</strong>
              </div>
              <div className={s.actions}>
                <Link className={s.button} href="/contact">
                  Buy now{' '}
                  <span>
                    <ArrowUpRight size={17} />
                  </span>
                </Link>
                <Link className={s.textLink} href={inquiry('Experience')}>
                  Experience it at Abstergo <ArrowUpRight size={15} />
                </Link>
              </div>
              <small className={s.note}>
                Start your purchase with an Advisor. No payment is taken here.
              </small>
            </div>
            <div className={s.gallery}>
              <span className={s.ghost} data-hero-ghost aria-hidden="true">
                {isUltra ? '165W' : p.name.split(' ').at(-1).toUpperCase()}
              </span>
              <div className={s.stageRing} aria-hidden="true" />
              <div className={s.objectEntry} data-hero-object>
                <div data-hero-drift className={s.productWrap}>
                  <img
                    key={view}
                    className={s.product}
                    src={p.images[view]}
                    alt={p.name + ' — view ' + (view + 1)}
                  />
                </div>
              </div>
              <div className={s.galleryFoot}>
                <span>OBJECT STUDY / 0{view + 1}</span>
                <div className={s.thumbs}>
                  {p.images.map((src, i) => (
                    <button
                      key={src}
                      aria-label={'View ' + (i + 1) + ' of ' + p.name}
                      aria-pressed={view === i}
                      onClick={() => setView(i)}
                    >
                      <img src={src} alt="" />
                    </button>
                  ))}
                </div>
                <span>
                  0{view + 1} — 0{p.images.length}
                </span>
              </div>
            </div>
          </div>
          {isUltra && (
            <div className={s.heroSignature} aria-hidden="true">
              <span>ENERGY, WITHOUT INTERRUPTION.</span>
              <span>165W / 20,000mAh / 100W CABLE / SMART DISPLAY</span>
            </div>
          )}
          <div className={s.heroFoot}>
            <a href="#story">
              SCROLL TO EXPERIENCE <ArrowDown size={13} />
            </a>
            <span>FORM. FUNCTION. POSSIBILITY.</span>
          </div>
        </section>
        <div className={s.specs}>
          {(p.specs.length
            ? p.specs
            : [
                ['Form', 'Considered details'],
                ['Function', 'Your everyday setup'],
                ['Experience', 'At Abstergo'],
              ]
          ).map(([n, l], i) => (
            <div key={l} data-reveal>
              <small>0{i + 1} / THE ESSENTIALS</small>
              <strong>{n}</strong>
              <span>{l}</span>
            </div>
          ))}
        </div>
        <section className={s.story} id="story">
          <div className={s.storyIntro}>
            <span className={s.eyebrow}>01 / BEYOND THE OBJECT</span>
            <Title lines={[p.story]} />
            <p>{p.copy}</p>
          </div>
          <figure className={s.storyFrame}>
            <div className={s.storyImage}>
              <img
                data-story-image
                src={p.lifestyle}
                alt={p.name + ' — everyday details and setup'}
                loading="lazy"
              />
            </div>
            <figcaption>
              <span>{isUltra ? 'YOUR WORK DOESN’T STOP AT THE OUTLET.' : 'MADE ESSENTIAL.'}</span>
              <strong>
                {p.pillar === 'VOLTIS' ? 'More of your day.' : 'Designed around you.'}
              </strong>
              <span>
                LOOMIC / {p.name.toUpperCase()} <ArrowUpRight size={18} />
              </span>
            </figcaption>
          </figure>
        </section>
        <section className={s.features} id="benefits">
          <div className={s.featureVisual}>
            <span className={s.eyebrow}>02 / ENGINEERED AROUND YOU</span>
            <Title lines={['Every feature.', 'A better everyday.']} />
            <div className={s.benefitStage}>
              <span className={s.benefitNumber} aria-hidden="true">
                0{feature + 1}
              </span>
              <img
                data-benefit-object
                src={p.images[Math.max(0, feature) % p.images.length]}
                alt={p.name + ' product details'}
                loading="lazy"
              />
            </div>
            <small>DESIGN THAT SERVES A PURPOSE.</small>
            {isUltra && (
              <div className={s.benefitReadout}>
                <strong>{['165W', '21700', '100W', 'SMART'][Math.max(0, feature)]}</strong>
                <span>
                  {
                    ['TOTAL OUTPUT', 'HIGH-DENSITY CELLS', 'RETRACTABLE CABLE', 'DISPLAY'][
                      Math.max(0, feature)
                    ]
                  }
                </span>
              </div>
            )}
          </div>
          <div className={s.accordion}>
            {p.features.map(([t, b, d], i) => (
              <article
                className={feature === i ? s.openFeature : ''}
                key={t}
                data-benefit-index={i}
              >
                <h3>
                  <button
                    onClick={() => setFeature(feature === i ? -1 : i)}
                    aria-expanded={true}
                    aria-controls={'feature-' + i}
                  >
                    <small>0{i + 1}</small>
                    {t}
                    <span>{<ArrowDown size={17} />}</span>
                  </button>
                </h3>
                <div id={'feature-' + i} hidden={false}>
                  <h4>{b}</h4>
                  <p>{d}</p>
                  <span className={s.featureRule} />
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className={s.useCases} id="experience">
          <span className={s.eyebrow}>03 / YOUR LIFE, IN MOTION</span>
          <Title lines={['Built for your day.']} />
          <div className={s.roleGrid}>
            <div className={s.roles}>
              {roles.map(([t], i) => (
                <button key={t} aria-pressed={role === i} onClick={() => setRole(i)}>
                  <small>0{i + 1}</small>
                  <span>
                    {t}
                    {<em>{roles[i][1]}</em>}
                  </span>
                  <ArrowUpRight size={20} />
                </button>
              ))}
            </div>
            <div className={s.rolePanel} key={role}>
              <span className={s.roleWatermark} aria-hidden="true">
                {roles[role][0]}
              </span>
              <small>
                {p.pillar} / {roles[role][0].toUpperCase()}
              </small>
              {isUltra && (
                <span className={s.roleSceneLabel}>YOUR DAY, IN FOCUS / 0{role + 1}</span>
              )}
              <h3>{roles[role][1]}</h3>
              <img src={p.images[role % p.images.length]} alt={p.name} loading="lazy" />
              <Link className={s.textLink} href={inquiry('Find my setup —')}>
                Find your setup <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </section>
        <ProductReviews key={p.slug} product={p} />
        <section className={s.decision} id="decision">
          <div className={s.decisionOrbit} data-decision-orbit aria-hidden="true" />
          <span className={s.eyebrow}>05 / YOUR NEXT MOVE</span>
          <Title
            lines={
              power
                ? ['Take your power', 'further.']
                : sound
                  ? ['Find your', 'own rhythm.']
                  : comfort
                    ? ['Make room', 'for comfort.']
                    : ['Make space', 'for more.']
            }
          />
          <p>
            {p.name}.<br />
            {p.line}
          </p>
          <div className={s.actions}>
            <Link className={s.lightButton} href="/contact">
              Buy now <ArrowUpRight size={17} />
            </Link>
            <Link className={s.textLink} href={inquiry('Experience')}>
              Experience it at Abstergo <ArrowUpRight size={17} />
            </Link>
          </div>
          <small>Talk to an Advisor about availability and the right setup for you.</small>
        </section>
        <section className={s.related}>
          <div>
            <span className={s.eyebrow}>ONE ECOSYSTEM. FEWER COMPROMISES.</span>
            <h2>Keep exploring.</h2>
            <Link className={s.textLink} href="/loomic">
              The world of Loomic <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className={s.relatedGrid}>
            {related.map((q) => (
              <Link key={q.slug} href={'/loomic/' + q.slug}>
                <div>
                  <img src={q.images[0]} alt={q.name} loading="lazy" />
                </div>
                <span>
                  {q.pillar}
                  <ArrowUpRight size={18} />
                </span>
                <h3>{q.name}</h3>
                <strong>{formatPrice(q)}</strong>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </BrandShell>
  );
}
