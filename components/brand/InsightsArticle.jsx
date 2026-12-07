import Link from '../NavigationLink';
import { ArrowLeft, ArrowUpRight, Check, ArrowRight } from 'lucide-react';
import BrandShell from './BrandShell';
import { guides } from '../../lib/content/insights';
import styles from './InsightsArticle.module.css';
export default function InsightsArticle({ article }) {
  const related = guides.filter((g) => g.slug !== article.slug).slice(0, 2);
  return (
    <BrandShell>
      <article className={styles.article}>
        <header className={styles.hero}>
          <Link className={styles.back} href="/insights">
            <ArrowLeft size={13} /> ABSTERGO INSIGHTS
          </Link>
          <div className={styles.meta}>
            <span>{article.category}</span>
            <span>{article.readTime} READ / ABSTERGO ADVICE</span>
          </div>
          <h1>{article.title}</h1>
          <p>{article.summary}</p>
          <div className={styles.heroRule} />
        </header>
        <div className={styles.bodyGrid}>
          <aside className={styles.toc}>
            <span>IN THIS GUIDE</span>
            <nav aria-label="Article contents">
              {article.sections.map(([title], i) => (
                <a key={title} href={'#guide-section-' + i}>
                  <span>0{i + 1}</span>
                  {title}
                </a>
              ))}
              <a href="#decision-checklist">
                <span>↗</span>Your decision checklist
              </a>
            </nav>
          </aside>
          <div className={styles.body}>
            <section className={styles.takeaways}>
              <span>THE STARTING POINT</span>
              <h2>
                What matters most<span>.</span>
              </h2>
              <ul>
                {article.takeaways.map((t) => (
                  <li key={t}>
                    <Check size={15} />
                    {t}
                  </li>
                ))}
              </ul>
            </section>
            {article.sections.map(([title, copy], i) => (
              <section className={styles.contentSection} id={'guide-section-' + i} key={title}>
                <span>0{i + 1}</span>
                <h2>{title}</h2>
                <p>{copy}</p>
              </section>
            ))}
            <section className={styles.checklist} id="decision-checklist">
              <span>BRING THE CONTEXT</span>
              <h2>
                Your decision checklist<span>.</span>
              </h2>
              <p>Use these points to make your next conversation more useful.</p>
              <ul>
                {article.checklist.map((t) => (
                  <li key={t}>
                    <span />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className={styles.resources}>
              <h2>Official references</h2>
              <p>
                Check the current publisher guidance and the exact product configuration before
                purchase.
              </p>
              {article.resources.map(([name, url]) => (
                <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                  {name}
                  <ArrowUpRight size={15} />
                </a>
              ))}
            </section>
            <div className={styles.articleCta}>
              <span>YOUR WORKLOAD. YOUR NEXT STEP.</span>
              <h2>
                Still unsure<span>?</span>
              </h2>
              <p>Bring your applications, priorities and budget. Let’s find the right solution.</p>
              <Link href={'/contact?interest=' + encodeURIComponent(article.title)}>
                Ask an Abstergo Advisor <ArrowUpRight size={19} />
              </Link>
            </div>
          </div>
        </div>
        <section className={styles.related}>
          <div>
            <span>CONTINUE THE CONVERSATION</span>
            <h2>
              More to consider<span>.</span>
            </h2>
          </div>
          {related.map((a) => (
            <Link href={'/insights/' + a.slug} key={a.slug}>
              <span>{a.category}</span>
              <h3>{a.title}</h3>
              <span>
                Read the guidance <ArrowRight size={17} />
              </span>
            </Link>
          ))}
        </section>
      </article>
    </BrandShell>
  );
}
