'use client';

import { useEffect, useRef } from 'react';
import { ArrowDownRight, MoveUpRight, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Link from '../NavigationLink';
import { motionQuery } from '../../lib/motion/preferences';
import s from './ClosingCTA.module.css';

export default function ClosingCTA() {
  const root = useRef(null);
  useEffect(() => {
    if (matchMedia(motionQuery('(prefers-reduced-motion: reduce)')).matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const reveal = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top 85%', once: true },
      });
      reveal
        .from('[data-closing-line]', {
          yPercent: 115,
          duration: 1.05,
          stagger: 0.14,
          ease: 'power4.out',
        })
        .from('[data-closing-detail]', { y: 20, opacity: 0, duration: 0.7, stagger: 0.1 }, '-=.65')
        .from(
          '[data-closing-cta]',
          {
            scale: 0.78,
            rotation: -15,
            opacity: 0,
            duration: 0.9,
            ease: 'back.out(1.4)',
          },
          '-=.7',
        );
      gsap.to('[data-closing-orbit]', {
        rotation: 50,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
      gsap.fromTo(
        '[data-closing-background]',
        { xPercent: 3 },
        {
          xPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        },
      );
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section className={s.section} id="next-step" ref={root} aria-labelledby="next-step-title">
      <div className={s.watermark} aria-hidden="true" data-closing-background>
        WHAT’S NEXT?
      </div>
      <div className={s.top} data-closing-detail>
        <span>
          <Sparkles size={16} /> YOUR NEXT CHAPTER
        </span>
        <span>ABSTERGO / HUMAN EXPERTISE</span>
      </div>
      <div className={s.main}>
        <div className={s.copy}>
          <h2 id="next-step-title">
            <span className={s.mask}>
              <span data-closing-line>Your next move.</span>
            </span>
            <span className={s.mask}>
              <span className={s.orange} data-closing-line>
                Made possible.
              </span>
            </span>
          </h2>
          <div className={s.description} data-closing-detail>
            <ArrowDownRight size={30} />
            <p>
              The idea is yours. The guidance is ours.
              <br />
              Let’s find the technology to take you further.
            </p>
          </div>
        </div>
        <div className={s.actionArea}>
          <div className={s.orbit} aria-hidden="true" data-closing-orbit>
            <i />
            <i />
            <i />
            <i />
          </div>
          <Link href="/contact" className={s.cta} data-closing-cta>
            <MoveUpRight size={40} strokeWidth={1.4} />
            <span>
              Let’s talk.<small>Find your solution</small>
            </span>
          </Link>
          <span className={s.actionNote} data-closing-detail>
            ONE CONVERSATION.
            <br />
            NEW POSSIBILITIES.
          </span>
        </div>
      </div>
      <div className={s.bottom} data-closing-detail>
        <span>
          <i /> Technology, chosen around you.
        </span>
        <Link href="/build-your-workstation">
          Prefer to build your own? <span>Configure a workstation</span>
          <MoveUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
