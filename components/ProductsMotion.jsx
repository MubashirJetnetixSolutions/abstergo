'use client';
import { motionQuery } from '../lib/motion/preferences';
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function ProductsMotion() {
  useEffect(() => {
    if (matchMedia(motionQuery('(prefers-reduced-motion: reduce)')).matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-product-reveal]').forEach((el) =>
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        }),
      );
      gsap.to('[data-product-ring]', {
        rotation: 70,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-product-hero]',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
      gsap.to('[data-product-word]', {
        xPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-product-hero]',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
      if (document.querySelector('[data-loomic-banner]')) {
        gsap.fromTo(
          '[data-loomic-float]',
          { y: 45, rotation: -6 },
          {
            y: -35,
            rotation: 3,
            stagger: 0.12,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-loomic-banner]',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          },
        );
        gsap.fromTo(
          '[data-loomic-word]',
          { xPercent: 8 },
          {
            xPercent: -8,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-loomic-banner]',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          },
        );
      }
    }, '[data-products-page]');
    return () => ctx.revert();
  }, []);
  return null;
}
