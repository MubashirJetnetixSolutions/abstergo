'use client';
import { motionQuery } from '../../lib/motion/preferences';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Check, Link as LinkIcon } from 'lucide-react';
import BrandShell from './BrandShell';
import Link from '../NavigationLink';
import { guides } from '../../lib/content/insights';
import './blog.css';
const photos = {
  'laptop-for-architects': '/xperience/thinkpad-x1.webp',
  'rtx-5070-vs-5080': '/xperience/rog-gaming.webp',
  'workstation-vs-gaming-laptop': '/xperience/custom-pyramid.webp',
  'how-much-ram': '/xperience/thinkpad-x1.webp',
  'nas-or-cloud': '/xperience/smart-business.webp',
  'server-for-20-employees': '/xperience/smart-business.webp',
};
export function blogPhoto(article) {
  return photos[article.slug] || article.image;
}
function JournalTitle({ children, as: Tag = 'h1', className = '' }) {
  return (
    <Tag className={className} data-title>
      {String(children)
        .split(' ')
        .map((word, i) => (
          <span className="journal-word-mask" key={i}>
            <span className="ab-word">{word}</span>
          </span>
        ))}
    </Tag>
  );
}
function JournalMotion() {
  useEffect(() => {
    if (matchMedia(motionQuery('(prefers-reduced-motion: reduce)')).matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.journal-card').forEach((card, i) =>
        gsap.from(card, {
          y: 65,
          opacity: 0,
          duration: 0.85,
          delay: (i % 3) * 0.08,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 94%' },
        }),
      );
      gsap.to('.journal-marquee-track', {
        xPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: '.journal-marquee',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
      gsap.fromTo(
        '.journal-feature img',
        { scale: 1.12 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.journal-feature',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        },
      );
    }, '.journal');
    return () => ctx.revert();
  }, []);
  return null;
}
function ArticleCard({ article }) {
  return (
    <Link href={'/blog/' + article.slug} className="journal-card">
      <div className="journal-card-image">
        <img
          src={blogPhoto(article)}
          alt={
            photos[article.slug]
              ? `${article.group} technology featured in the Abstergo Journal`
              : article.imageAlt
          }
          loading="lazy"
        />
        <span>{article.group}</span>
      </div>
      <div className="journal-card-meta">
        {article.category} <span>{article.readTime} read</span>
      </div>
      <h3>{article.title}</h3>
      <p>{article.summary}</p>
      <span className="journal-read">
        Read story <span aria-hidden="true">↗</span>
      </span>
    </Link>
  );
}
export default function BlogExperience() {
  const [category, setCategory] = useState('All'),
    [query, setQuery] = useState('');
  const featured = guides[0];
  const filtered = guides.filter(
    (a) =>
      (category === 'All' || a.group === category) &&
      `${a.title} ${a.summary} ${a.category}`.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <BrandShell>
      <div className="journal">
        <JournalMotion />
        <section className="journal-hero">
          <div className="journal-kicker">
            <span className="journal-dot" /> THE ABSTERGO JOURNAL{' '}
            <span>Ideas for what’s next.</span>
          </div>
          <JournalTitle className="journal-title">Good technology.</JournalTitle>
          <JournalTitle className="journal-title journal-title-accent" as="h2">
            Even better understanding.
          </JournalTitle>
          <div className="journal-intro">
            <p>
              A closer look at the tools, ideas and decisions
              <br className="journal-desktop" /> that move your world forward.
            </p>
            <a href="#journal-stories" className="journal-explore">
              Explore the journal <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>
        <section className="journal-feature" aria-label="Featured story">
          <img src={blogPhoto(featured)} alt="ThinkPad laptop in a professional workspace" />
          <div className="journal-feature-shade" />
          <div className="journal-feature-copy">
            <span className="journal-label">IN FOCUS / PROFESSIONAL</span>
            <h2 data-reveal>{featured.title}</h2>
            <p>{featured.summary}</p>
            <Link className="journal-button journal-button-light" href={'/blog/' + featured.slug}>
              Read the story
            </Link>
          </div>
          <span className="journal-feature-note">
            A little perspective.
            <br />A smarter next move.
          </span>
        </section>
        <div className="journal-marquee" aria-hidden="true">
          <div className="journal-marquee-track">
            Think further. <i>Choose smarter.</i> Create more. <i>Think further.</i>
          </div>
        </div>
        <section className="journal-stories" id="journal-stories">
          <div className="journal-section-heading">
            <div>
              <span className="journal-label">THE READING ROOM</span>
              <h2 data-reveal>
                A fresh perspective<span>.</span>
              </h2>
            </div>
            <p>
              Practical advice.
              <br />
              Made for real decisions.
            </p>
          </div>
          <div className="journal-tools">
            <div className="journal-filters" aria-label="Filter articles">
              {['All', 'Professional', 'Creator', 'Business'].map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={c === category}
                  onClick={() => setCategory(c)}
                >
                  {c === 'All' ? 'All stories' : c}
                </button>
              ))}
            </div>
            <label className="journal-search">
              <Search size={18} />
              <input
                type="search"
                placeholder="Find your next read"
                aria-label="Search journal"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          </div>
          <div className="journal-result" role="status">
            {filtered.length} stories to explore
          </div>
          <div className="journal-grid">
            {filtered.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
          {!filtered.length && (
            <div className="journal-empty">
              <h3>No stories found.</h3>
              <p>Try a different topic or explore the complete journal.</p>
              <button
                className="journal-button"
                onClick={() => {
                  setQuery('');
                  setCategory('All');
                }}
              >
                Show all stories
              </button>
            </div>
          )}
        </section>
        <section className="journal-callout">
          <span className="journal-label">KNOWLEDGE MEETS EXPERIENCE</span>
          <h2 data-reveal>
            Your next idea.
            <br />
            <em>Our expertise.</em>
          </h2>
          <p>Turn what you’ve read into a solution built around you.</p>
          <Link href="/contact" className="journal-button">
            Talk to an advisor
          </Link>
        </section>
      </div>
    </BrandShell>
  );
}
export function BlogArticle({ article }) {
  const body = useRef(null);
  const [progress, setProgress] = useState(0),
    [active, setActive] = useState(0),
    [copied, setCopied] = useState(false);
  useEffect(() => {
    let frame;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = body.current?.getBoundingClientRect();
        if (rect)
          setProgress(Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight))));
        const sections = body.current?.querySelectorAll('[data-article-section]');
        let current = 0;
        sections?.forEach((s, i) => {
          if (s.getBoundingClientRect().top < innerHeight * 0.4) current = i;
        });
        setActive(current);
      });
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', update);
      cancelAnimationFrame(frame);
    };
  }, []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }
  return (
    <BrandShell>
      <div className="journal journal-article">
        <div
          className="journal-progress"
          aria-hidden="true"
          style={{ transform: `scaleX(${progress})` }}
        />
        <header className="journal-article-head">
          <Link href="/blog" className="journal-back">
            ← Back to the journal
          </Link>
          <span className="journal-label">
            {article.category} / {article.group}
          </span>
          <JournalTitle className="journal-article-title">{article.title}</JournalTitle>
          <p className="journal-deck">{article.summary}</p>
          <div className="journal-byline">
            <span className="journal-author-mark">A.</span>
            <div>
              <strong>Abstergo Editorial</strong>
              <span>Technology, chosen intelligently.</span>
            </div>
            <span className="journal-time">{article.readTime} read</span>
            <button type="button" className="journal-share" onClick={copy}>
              {copied ? <Check size={17} /> : <LinkIcon size={17} />}{' '}
              {copied ? 'Link copied' : 'Copy link'}
            </button>
            <span className="journal-sr" role="status">
              {copied ? 'Article link copied to clipboard' : ''}
            </span>
          </div>
        </header>
        <div className="journal-article-cover">
          <img
            src={blogPhoto(article)}
            alt={
              photos[article.slug]
                ? `${article.group} technology featured in the Abstergo Journal`
                : article.imageAlt
            }
            data-parallax
          />
          <span>THE ABSTERGO JOURNAL / {article.group.toUpperCase()}</span>
        </div>
        <div className="journal-reading-layout" ref={body}>
          <aside className="journal-contents">
            <span className="journal-label">IN THIS STORY</span>
            <nav aria-label="Article contents">
              {article.sections.map(([title], i) => (
                <a
                  href={'#story-' + i}
                  key={title}
                  aria-current={active === i ? 'location' : undefined}
                >
                  {title}
                </a>
              ))}
            </nav>
            <div className="journal-reading-meter">
              <span>Reading progress</span>
              <strong>{Math.round(progress * 100)}%</strong>
              <div>
                <i style={{ width: `${progress * 100}%` }} />
              </div>
            </div>
          </aside>
          <article className="journal-prose">
            <div className="journal-takeaways">
              <span className="journal-label">THE SHORT VERSION</span>
              {article.takeaways.map((t) => (
                <p key={t}>
                  <Check size={19} />
                  {t}
                </p>
              ))}
            </div>
            {article.sections.map(([title, copy], i) => (
              <section key={title} id={'story-' + i} data-article-section>
                <h2 data-reveal>{title}</h2>
                <p>{copy}</p>
                {i === 1 && (
                  <blockquote>
                    “{article.takeaways[0]}”<cite>The Abstergo approach</cite>
                  </blockquote>
                )}
              </section>
            ))}
            <section className="journal-checklist">
              <h2>Your decision checklist</h2>
              <p>Bring these details to your next conversation.</p>
              <ul>
                {article.checklist.map((item) => (
                  <li key={item}>
                    <Check size={18} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="journal-button">
                Discuss your requirements
              </Link>
            </section>
            <section className="journal-resources">
              <h2>Further reading</h2>
              <p>Manufacturer documentation referenced in this guide.</p>
              {article.resources.map(([label, url]) => (
                <a href={url} target="_blank" rel="noopener noreferrer" key={url}>
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </section>
          </article>
        </div>
        <section className="journal-stories journal-related">
          <div className="journal-section-heading">
            <div>
              <span className="journal-label">KEEP EXPLORING</span>
              <h2>
                Another good read<span>.</span>
              </h2>
            </div>
            <Link href="/blog" className="journal-explore">
              All stories
            </Link>
          </div>
          <div className="journal-grid">
            {guides
              .filter((a) => a.slug !== article.slug)
              .slice(0, 3)
              .map((a) => (
                <ArticleCard article={a} key={a.slug} />
              ))}
          </div>
        </section>
      </div>
    </BrandShell>
  );
}
