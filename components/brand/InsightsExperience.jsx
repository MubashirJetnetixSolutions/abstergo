'use client';
import { useState } from 'react';
import Link from '../NavigationLink';
import { Search, ArrowUpRight, ArrowRight, X, BookOpen } from 'lucide-react';
import BrandShell, { BrandTitle } from './BrandShell';
import { guides } from '../../lib/content/insights';
import styles from './InsightsExperience.module.css';
export default function InsightsExperience() {
  const [filter, setFilter] = useState('All'),
    [query, setQuery] = useState('');
  const visible = guides.filter(
    (a) =>
      (filter === 'All' || a.group === filter) &&
      `${a.title} ${a.category} ${a.intro}`.toLowerCase().includes(query.toLowerCase()),
  );
  const featured = guides[0];
  return (
    <BrandShell>
      <div className={styles.page}>
        <section className={styles.hero}>
          <span className={styles.eyebrow}>ABSTERGO INSIGHTS / KNOWLEDGE & ADVICE</span>
          <div className={styles.heroHeading}>
            <BrandTitle className={styles.title}>Choose with understanding.</BrandTitle>
            <div>
              <BookOpen size={27} strokeWidth={1} />
              <p>
                Practical guidance for the decisions behind your next device, workspace or business
                infrastructure.
              </p>
            </div>
          </div>
          <Link href={'/insights/' + featured.slug} className={styles.featured}>
            <div className={styles.featuredVisual}>
              <span>THE ARCHITECT’S BRIEF</span>
              <span className={styles.featuredGhost} aria-hidden="true">
                CREATE.
              </span>
              <img src={featured.image} alt={featured.imageAlt} />
              <small>SOFTWARE / PROJECTS / PERFORMANCE</small>
            </div>
            <div className={styles.featuredCopy}>
              <span className={styles.eyebrow}>FEATURED GUIDANCE / {featured.readTime} READ</span>
              <h2>{featured.title}</h2>
              <p>{featured.summary}</p>
              <span>
                Start with your workload <ArrowUpRight size={23} />
              </span>
            </div>
          </Link>
        </section>
        <section className={styles.collection} id="guides">
          <div className={styles.collectionHead}>
            <div>
              <span className={styles.eyebrow}>EXPERTISE / EXPLAINED</span>
              <h2>
                Questions worth asking<span>.</span>
              </h2>
            </div>
            <p>
              Six starting points.
              <br />A clearer next step.
            </p>
          </div>
          <div className={styles.tools}>
            <div className={styles.filters} aria-label="Filter advice by audience">
              {['All', 'Professional', 'Creator', 'Business'].map((v) => (
                <button
                  type="button"
                  key={v}
                  aria-pressed={filter === v}
                  className={filter === v ? styles.activeFilter : ''}
                  onClick={() => setFilter(v)}
                >
                  {v}
                </button>
              ))}
            </div>
            <div className={styles.search}>
              <Search size={16} />
              <input
                aria-label="Search Abstergo Insights"
                placeholder="Find an answer…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear search">
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
          <p role="status" className={styles.results}>
            {visible.length} {visible.length === 1 ? 'guide' : 'guides'} /{' '}
            {filter === 'All' ? 'ALL TOPICS' : filter.toUpperCase()}
          </p>
          <div className={styles.cards}>
            {visible.map((a) => (
              <Link href={'/insights/' + a.slug} className={styles.card} key={a.slug}>
                <div className={styles.cardVisual}>
                  <span>{a.group.toUpperCase()} / GUIDANCE</span>
                  <img src={a.image} alt={a.imageAlt} loading="lazy" />
                  <span className={styles.cardArrow}>
                    <ArrowUpRight size={20} />
                  </span>
                </div>
                <div className={styles.cardCopy}>
                  <span className={styles.eyebrow}>
                    {a.category} / {a.readTime}
                  </span>
                  <h3>{a.title}</h3>
                  <p>{a.summary}</p>
                  <span>
                    Read the guidance <ArrowRight size={17} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          {!visible.length && (
            <div className={styles.empty}>
              <BookOpen size={30} />
              <h3>No guides match that search.</h3>
              <p>Try “RAM”, “workstation” or “storage”, or ask an Advisor about your needs.</p>
              <button
                onClick={() => {
                  setFilter('All');
                  setQuery('');
                }}
              >
                Show all guides <ArrowRight size={16} />
              </button>
            </div>
          )}
        </section>
        <section className={styles.advisor}>
          <span className={styles.eyebrow}>CONTEXT MAKES THE DIFFERENCE.</span>
          <h2>
            Still unsure<span>?</span>
          </h2>
          <p>
            Your applications. Your projects. Your priorities.
            <br />
            Bring the context behind your next technology decision.
          </p>
          <Link href="/contact" className={styles.advisorButton}>
            Ask an Abstergo Advisor <ArrowUpRight size={20} />
          </Link>
        </section>
      </div>
    </BrandShell>
  );
}
