'use client';

import { useEffect, useRef, useState } from 'react';
import {
  BriefcaseBusiness,
  Palette,
  Gamepad2,
  Building2,
  ArrowDown,
  MoveUpRight,
  Check,
  Asterisk,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from '../NavigationLink';
import { motionQuery } from '../../lib/motion/preferences';
import s from './SolutionsHero.module.css';

const experiences = [
  {
    key: 'work',
    label: 'Work',
    word: 'FOCUS',
    icon: BriefcaseBusiness,
    name: 'ThinkPad X1 Carbon',
    image: '/products/catalog-4.png',
    description: 'A lighter way to take your work further.',
    tags: ['Professional mobility', 'Everyday productivity'],
    href: '/products?category=Business',
    action: 'Explore work essentials',
  },
  {
    key: 'create',
    label: 'Create',
    word: 'CREATE',
    icon: Palette,
    name: 'ASUS ProArt P16',
    image: '/products/catalog-2.png',
    description: 'More room for the ideas you haven’t made yet.',
    tags: ['Creative workflows', 'Design & production'],
    href: '/products?category=Creator',
    action: 'Explore creative tools',
  },
  {
    key: 'play',
    label: 'Play',
    word: 'PLAY',
    icon: Gamepad2,
    name: 'ROG Zephyrus G16',
    image: '/products/rog-g16-front.png',
    description: 'Get closer to the worlds you love.',
    tags: ['Immersive gaming', 'Performance first'],
    href: '/products?category=Gaming',
    action: 'Explore gaming systems',
  },
  {
    key: 'business',
    label: 'Business',
    word: 'GROW',
    icon: Building2,
    name: 'Dell XPS 16',
    image: '/products/catalog-3.png',
    description: 'Equip the people behind your next big move.',
    tags: ['Team equipment', 'Expert guidance'],
    href: '/business',
    action: 'Explore business solutions',
  },
];

export default function SolutionsHero() {
  const [selected, setSelected] = useState('create');
  const root = useRef(null);
  const current = experiences.find((item) => item.key === selected);

  useEffect(() => {
    if (matchMedia(motionQuery('(prefers-reduced-motion: reduce)')).matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.from('[data-solution-line]', {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.13,
        ease: 'power4.out',
      });
      gsap.from('[data-solution-intro]', {
        y: 22,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
        stagger: 0.1,
      });
      gsap.from('[data-solution-stage]', {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
      });
      gsap.to('[data-solution-art]', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
      gsap.to('[data-solution-watermark]', {
        xPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, root);
    return () => context.revert();
  }, []);

  function handleKeys(event) {
    const index = experiences.findIndex((item) => item.key === selected);
    const next =
      event.key === 'ArrowRight'
        ? (index + 1) % experiences.length
        : event.key === 'ArrowLeft'
          ? (index + experiences.length - 1) % experiences.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? experiences.length - 1
              : -1;
    if (next < 0) return;
    event.preventDefault();
    setSelected(experiences[next].key);
    root.current.querySelector('#solution-tab-' + experiences[next].key)?.focus();
  }

  return (
    <section className={s.hero} ref={root} aria-labelledby="solutions-heading">
      <div className={s.layout}>
        <div className={s.copy}>
          <span className={s.eyebrow} data-solution-intro>
            <span /> ABSTERGO / FIND YOUR SOLUTION
          </span>
          <h1 id="solutions-heading">
            <span className={s.line}>
              <span data-solution-line>Your ambition.</span>
            </span>
            <span className={s.line}>
              <span className={s.accent} data-solution-line>
                Our technology.
              </span>
            </span>
          </h1>
          <p className={s.lead} data-solution-intro>
            Great technology starts with you. Tell us what you want to achieve. We’ll help you find
            the right tools to make it happen.
          </p>
          <div className={s.actions} data-solution-intro>
            <Link className={s.primary} href="#paths">
              Find my solution <ArrowDown size={18} />
            </Link>
            <Link className={s.advisor} href="/contact">
              Talk to an advisor
            </Link>
          </div>
          <div className={s.chooser} data-solution-intro>
            <span>WHAT’S YOUR NEXT MOVE?</span>
            <div
              className={s.tabs}
              role="tablist"
              aria-label="Explore technology by purpose"
              onKeyDown={handleKeys}
            >
              {experiences.map(({ key, label, icon: Icon }) => (
                <button
                  type="button"
                  role="tab"
                  id={'solution-tab-' + key}
                  aria-selected={selected === key}
                  aria-controls="solution-preview"
                  tabIndex={selected === key ? 0 : -1}
                  onClick={() => setSelected(key)}
                  key={key}
                >
                  <Icon size={18} />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className={s.visual} data-solution-stage>
          <div
            className={s.stage}
            role="tabpanel"
            id="solution-preview"
            aria-labelledby={'solution-tab-' + selected}
          >
            <div className={s.topline}>
              <span>THE RIGHT TOOLS. YOUR POSSIBILITIES.</span>
              <span className={s.symbol} aria-hidden="true">
                <Asterisk size={30} />
              </span>
            </div>
            <div className={s.art} data-solution-art>
              <div className={s.orbit} aria-hidden="true" />
              <span className={s.watermark} data-solution-watermark aria-hidden="true">
                {current.word}
              </span>
              <div className={s.pedestal} aria-hidden="true" />
              <div key={current.key} className={s.device}>
                <img src={current.image} alt={current.name} fetchPriority="high" />
              </div>
              <span className={s.annotation}>
                <span />
                Chosen around
                <br />
                your ambition.
              </span>
            </div>
            <div className={s.caption} key={'caption-' + current.key}>
              <div>
                <small>YOUR NEXT POSSIBILITY</small>
                <h2>{current.name}</h2>
                <p>{current.description}</p>
              </div>
              <Link href={current.href} aria-label={current.action}>
                <MoveUpRight size={23} />
              </Link>
            </div>
          </div>
          <div className={s.tags} aria-live="polite">
            {current.tags.map((tag) => (
              <span key={tag}>
                <Check size={15} />
                {tag}
              </span>
            ))}
            <span className={s.signature}>SELECTED BY ABSTERGO</span>
          </div>
        </div>
      </div>
      <div className={s.footer}>
        <span>GOOD ADVICE. BETTER POSSIBILITIES.</span>
        <a href="#paths">
          DISCOVER YOUR DIRECTION <ArrowDown size={14} />
        </a>
      </div>
    </section>
  );
}
