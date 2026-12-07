import Link from '../NavigationLink';
import {
  ArrowUpRight,
  ShieldCheck,
  Cpu,
  Wrench,
  Building2,
  Headphones,
  Compass,
} from 'lucide-react';
import BrandShell, { BrandHero, BrandTitle, BrandLink } from './BrandShell';
import InquiryForm from './InquiryForm';
import {
  businessCategories,
  businessChallenges,
  supportServices,
  solutionPaths,
  articles,
} from '../../lib/content/website';
const laptop = '/loomic/precision-workspace.jpg';
export function AboutPage() {
  return (
    <BrandShell>
      <BrandHero
        eyebrow="ABOUT ABSTERGO"
        title="We believe technology should be chosen intelligently."
        copy="A technology advisor, performance guide and innovation partner—built around what you actually need."
        image={laptop}
        alt="A considered technology workspace"
      >
        <BrandLink href="/contact">Talk to an Advisor</BrandLink>
      </BrandHero>
      <section className="ab-section ab-belief">
        <span className="ab-eyebrow" data-reveal>
          TECHNOLOGY. GUIDANCE. PERFORMANCE.
        </span>
        <BrandTitle as="h2">We don’t simply sell devices.</BrandTitle>
        <p data-reveal>
          We understand your needs, recommend the right technology and support you throughout its
          lifecycle.
        </p>
      </section>
      <section className="ab-section ab-dark ab-two">
        <article data-reveal>
          <span className="ab-eyebrow">01 / OUR MISSION</span>
          <h2>Expertise opens possibilities.</h2>
          <p>Democratize access to high-end technology through expertise, advice and innovation.</p>
        </article>
        <article data-reveal>
          <span className="ab-eyebrow">02 / OUR VISION</span>
          <h2>Useful. Reliable. Lasting.</h2>
          <p>Premium technology experiences built around useful, reliable and lasting solutions.</p>
        </article>
      </section>
      <section className="ab-section">
        <span className="ab-eyebrow">OUR DNA</span>
        <BrandTitle as="h2">The way we think. The way we help.</BrandTitle>
        <div className="ab-four-grid">
          {['Advice', 'Innovation', 'Accessible excellence', 'Human-centered technology'].map(
            (v, i) => (
              <article className="ab-number-card" data-reveal key={v}>
                <span>0{i + 1}</span>
                <h3>{v}</h3>
              </article>
            ),
          )}
        </div>
        <div className="ab-values" data-reveal>
          <span>OUR VALUES</span>
          {['Expertise', 'Trust', 'Innovation', 'Service', 'Performance'].map((v) => (
            <strong key={v}>{v}</strong>
          ))}
        </div>
      </section>
    </BrandShell>
  );
}
export function BusinessPage() {
  return (
    <BrandShell>
      <BrandHero
        eyebrow="ABSTERGO / FOR ORGANIZATIONS"
        title="Technology built around your business."
        copy="From employee devices to infrastructure, Abstergo helps organizations choose, deploy and maintain technology that supports performance."
        image="/loomic/precision-studio.jpg"
        alt="Professional keyboard and mouse workspace"
      >
        <BrandLink href="#challenges">Find your business solution</BrandLink>
        <BrandLink href="#inquiry">Talk to B2B</BrandLink>
      </BrandHero>
      <section className="ab-section">
        <span className="ab-eyebrow">FROM PEOPLE TO INFRASTRUCTURE</span>
        <BrandTitle as="h2">Your organization. A connected approach.</BrandTitle>
        <div className="ab-four-grid">
          {businessCategories.map((v, i) => (
            <Link
              href={'/contact?service=' + encodeURIComponent(v)}
              className="ab-number-card"
              data-reveal
              key={v}
            >
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{v}</h3>
              <ArrowUpRight />
            </Link>
          ))}
        </div>
      </section>
      <section className="ab-section ab-dark" id="challenges">
        <span className="ab-eyebrow">START WITH THE NEED</span>
        <BrandTitle as="h2">What challenge are you solving?</BrandTitle>
        <div className="ab-challenge-list">
          {businessChallenges.map((v, i) => (
            <a
              href={'/business?challenge=' + encodeURIComponent(v) + '#inquiry'}
              key={v}
              data-reveal
            >
              <span>0{i + 1}</span>
              <h3>{v}</h3>
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </section>
      <InquiryForm business />
    </BrandShell>
  );
}
export function ContactPage() {
  return (
    <BrandShell>
      <BrandHero
        eyebrow="ABSTERGO / LET’S CONNECT"
        title="Let’s find the right solution."
        copy="Start with what you want to achieve. We’ll help you choose the next step."
        image="/loomic/precision-carry.jpg"
        alt="Technology for work on the move"
      >
        <BrandLink href="#inquiry">Start consultation</BrandLink>
      </BrandHero>
      <section className="ab-section ab-three-grid">
        {[
          [
            Compass,
            'I want technology advice',
            'Talk with an Abstergo Advisor.',
            'Start consultation',
            '#inquiry',
          ],
          [
            Building2,
            'I represent a business',
            'Request equipment / quotation / partnership.',
            'Talk to B2B',
            '/business#inquiry',
          ],
          [
            Headphones,
            'I need support',
            'Warranty / maintenance / repair.',
            'Get support',
            '/support',
          ],
        ].map(([Icon, title, copy, cta, url]) => (
          <article className="ab-path-card" data-reveal key={title}>
            <Icon />
            <h2>{title}</h2>
            <p>{copy}</p>
            <BrandLink href={url}>{cta}</BrandLink>
          </article>
        ))}
      </section>
      <InquiryForm />
    </BrandShell>
  );
}
export function SupportPage() {
  return (
    <BrandShell>
      <BrandHero
        eyebrow="ABSTERGO / SUPPORT"
        title="We’re still here after the sale."
        copy="From warranty questions to maintenance, repairs and setup, choose the support you need."
        image="/loomic/precision-pro-2.webp"
        alt="Precision keyboard detail"
      >
        <BrandLink href="#services">Find support</BrandLink>
        <BrandLink href="#inquiry">Talk to support</BrandLink>
      </BrandHero>
      <section className="ab-section" id="services">
        <span className="ab-eyebrow">CARE THROUGHOUT THE LIFECYCLE</span>
        <BrandTitle as="h2">Keep your technology performing.</BrandTitle>
        <div className="ab-three-grid">
          {supportServices.map(([title, cta, copy, service], i) => (
            <article className="ab-path-card" data-reveal key={title}>
              <span className="ab-eyebrow">0{i + 1}</span>
              <h2>{title}</h2>
              <p>{copy}</p>
              <a
                className="ab-button"
                href={'/support?service=' + encodeURIComponent(service) + '#inquiry'}
              >
                {cta}
                <ArrowUpRight size={18} />
              </a>
            </article>
          ))}
        </div>
      </section>
      <InquiryForm support />
    </BrandShell>
  );
}
export function RepairPage() {
  return (
    <BrandShell>
      <BrandHero
        eyebrow="ABSTERGO / DIAGNOSIS & REPAIR"
        title="Support that keeps you performing."
        copy="We’re still here after the sale. Begin with a diagnosis, then choose the right way forward for your technology."
        image="/loomic/precision-pro-3.webp"
        alt="Keyboard and mouse equipment"
      >
        <BrandLink href="#inquiry">Request diagnosis</BrandLink>
        <BrandLink href="/support">Explore all support</BrandLink>
      </BrandHero>
      <section className="ab-section ab-three-grid">
        {[
          [Cpu, 'Understand the issue', 'Share the model, symptoms and when the issue started.'],
          [
            Wrench,
            'Choose the next step',
            'An assessment comes before repair or upgrade recommendations.',
          ],
          [
            ShieldCheck,
            'Care beyond the repair',
            'Ask about preventive maintenance and continued support.',
          ],
        ].map(([Icon, title, copy]) => (
          <article className="ab-path-card" data-reveal key={title}>
            <Icon />
            <h2>{title}</h2>
            <p>{copy}</p>
          </article>
        ))}
      </section>
      <InquiryForm support />
    </BrandShell>
  );
}
export function SolutionsPage() {
  return (
    <BrandShell>
      <BrandHero
        eyebrow="TECHNOLOGY / GUIDANCE / PERFORMANCE"
        title="What do you want your technology to do?"
        copy="Start with your ambition. Find technology around the way you work, create, play and grow."
        image="/loomic/precision-workspace.jpg"
        alt="An organized everyday workspace"
      >
        <BrandLink href="#paths">Find my solution</BrandLink>
      </BrandHero>
      <section className="ab-section" id="paths">
        <div className="ab-three-grid">
          {solutionPaths.map((p) => (
            <Link className="ab-path-card" data-reveal key={p.title} href={p.href}>
              <span className="ab-eyebrow">{p.number} / YOUR NEXT STEP</span>
              <h2>{p.title}</h2>
              <p>{p.detail}</p>
              <ArrowUpRight />
            </Link>
          ))}
        </div>
      </section>
    </BrandShell>
  );
}
export function InsightsPage() {
  return (
    <BrandShell>
      <BrandHero
        eyebrow="ABSTERGO INSIGHTS"
        title="Choose with understanding."
        copy="Practical guidance for the decisions behind your next device, workspace or business infrastructure."
        image="/loomic/precision-studio.jpg"
        alt="Technology and workspace details"
      >
        <BrandLink href="#articles">Explore the advice</BrandLink>
      </BrandHero>
      <section className="ab-section" id="articles">
        <span className="ab-eyebrow">EXPERTISE / EXPLAINED</span>
        <BrandTitle as="h2">Questions worth asking.</BrandTitle>
        <div className="ab-three-grid">
          {articles.map((a, i) => (
            <Link
              className="ab-path-card ab-article-card"
              data-reveal
              key={a.slug}
              href={'/insights/' + a.slug}
            >
              <span className="ab-eyebrow">{a.category}</span>
              <span className="ab-article-number">0{i + 1}</span>
              <h2>{a.title}</h2>
              <p>{a.intro}</p>
              <span className="ab-read">
                Read the guidance <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </BrandShell>
  );
}
export function ArticlePage({ article }) {
  return (
    <BrandShell>
      <section className="ab-article-hero">
        <Link className="ab-eyebrow" href="/insights">
          ← ABSTERGO INSIGHTS / {article.category}
        </Link>
        <BrandTitle>{article.title}</BrandTitle>
        <p data-reveal>{article.intro}</p>
      </section>
      <article className="ab-article-body">
        {article.sections.map(([title, copy], i) => (
          <section data-reveal key={title}>
            <span className="ab-eyebrow">0{i + 1}</span>
            <h2>{title}</h2>
            <p>{copy}</p>
          </section>
        ))}
        <aside className="ab-article-cta" data-reveal>
          <h2>Still unsure?</h2>
          <BrandLink href="/contact">Ask an Abstergo Advisor</BrandLink>
        </aside>
      </article>
    </BrandShell>
  );
}
