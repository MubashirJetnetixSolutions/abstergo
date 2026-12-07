'use client';
import SiteHeader from '../SiteHeader';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from '../NavigationLink';
import { ArrowUpRight, Menu, X, ArrowUp } from 'lucide-react';
import BrandMotion from './BrandMotion';
import './brand-pages.css';
export function BrandTitle({ children, as: Tag = 'h1', className = '' }) {
  return (
    <Tag className={'ab-title ' + className} data-title>
      {String(children)
        .split(' ')
        .map((word, i) => (
          <span className="ab-word-mask" key={i}>
            <span className="ab-word">{word}</span>{' '}
          </span>
        ))}
    </Tag>
  );
}
export function BrandLink({ href, children, light = false }) {
  return (
    <Link href={href} className={'ab-button' + (light ? ' ab-button-light' : '')}>
      {children}
      <ArrowUpRight size={18} />
    </Link>
  );
}
export function BrandHero({ eyebrow, title, copy, image, alt, children, dark = false }) {
  return (
    <section className={'ab-hero' + (dark ? ' ab-dark' : '')}>
      <div className="ab-hero-pattern" aria-hidden="true" />
      <div className="ab-hero-copy">
        <span className="ab-eyebrow" data-reveal>
          {eyebrow}
        </span>
        <BrandTitle>{title}</BrandTitle>
        <p data-reveal>{copy}</p>
        <div className="ab-actions" data-reveal>
          {children}
        </div>
      </div>
      {image && (
        <div className="ab-hero-visual">
          <div className="ab-orbit" aria-hidden="true" />
          <img src={image} alt={alt} data-parallax />
        </div>
      )}
      <span className="ab-hero-foot">
        TECHNOLOGY / GUIDANCE / PERFORMANCE <i>SCROLL TO EXPLORE ↓</i>
      </span>
    </section>
  );
}
export default function BrandShell({ children, loomic = false }) {
  const [menu, setMenu] = useState(false);
  const path = usePathname();
  return (
    <div className={'ab-page' + (loomic ? ' ab-loomic' : '')}>
      <BrandMotion />
      <SiteHeader />
      <main>{children}</main>
      <footer className="ab-footer">
        <span className="ab-eyebrow" data-reveal>
          YOUR NEXT STEP
        </span>
        <BrandTitle as="h2">Let’s find the right solution.</BrandTitle>
        <BrandLink href="/contact" light>
          Ask an Abstergo Advisor
        </BrandLink>
        <div className="ab-footer-grid">
          <div>
            <img src="/logo-white.png" alt="Abstergo Technology" />
            <p>
              Technology, chosen intelligently.
              <br />
              Expertise, advice and lasting support.
            </p>
          </div>
          <nav>
            {[
              ['/solutions', 'Find my solution'],
              ['/shop', 'Selected by Abstergo'],
              ['/business', 'For businesses'],
              ['/about', 'Our belief'],
              ['/support', 'Support'],
              ['/blog', 'Abstergo Journal'],
            ].map(([url, label]) => (
              <Link key={url} href={url}>
                {label}
              </Link>
            ))}
          </nav>
          <Link href="/loomic">
            LOOMIC
            <br />
            The essential, perfectly executed. <ArrowUpRight />
          </Link>
        </div>
        <div className="ab-footer-meta">
          <span>© {new Date().getFullYear()} Abstergo Technology</span>
          <a href="#" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
      </footer>
    </div>
  );
}
