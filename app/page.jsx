'use client';
import { formatPrice } from '../lib/pricing';
import { motionQuery } from '../lib/motion/preferences';
import SiteHeader from '../components/SiteHeader';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Preloader from '../components/SitePreloader';
import LoomicProductSlider from '../components/LoomicProductSlider';
import HomePositioning from '../components/HomePositioning';
import AbstergoWordmark from '../components/AbstergoWordmark';
import heroStyles from '../components/HomeHero.module.css';
import HomeBrandStrip from '../components/HomeBrandStrip';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  Gamepad2,
  PenTool,
  Briefcase,
  Monitor,
  Wrench,
  Check,
  Plus,
  Minus,
  ChevronDown,
  ShieldCheck,
  Cpu,
  Play,
  Film,
  Volume2,
  Maximize2,
  ArrowUp,
} from 'lucide-react';
import { products } from '../lib/products';
import { solutionPaths } from '../lib/content/website';
const productById = (id) => products.find((product) => product.id === id);
const visionProduct = productById(9);
const showcaseStories = [
  productById(5),
  { ...productById(1), type: 'Creator', color: 'light' },
  productById(6),
  productById(7),
  productById(8),
];
const openLaptop = '/products/rog-g16-front.png';
function LetterReveal({ text, className = '' }) {
  if (text === 'ABSTERGO') return <AbstergoWordmark className={className} />;
  return (
    <div className={'letter-reveal-title ' + className} aria-label={text}>
      {[...text].map((letter, i) => (
        <span className="letter-window" style={{ '--letter-index': i }} aria-hidden="true" key={i}>
          <span className="reveal-letter">{letter}</span>
        </span>
      ))}
    </div>
  );
}
function ColorText({ text, className = '' }) {
  return (
    <h2 className={'color-sweep-title ' + className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span className="color-sweep-word" key={i} aria-hidden="true">
          <span>{word}</span>
          <span className="color-overlay">{word}</span>
        </span>
      ))}
    </h2>
  );
}
function AnimatedText({ text, className = '', as: Tag = 'h2' }) {
  return (
    <Tag className={'animated-text ' + className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span className="word-mask" aria-hidden="true" key={i}>
          <span className="text-word">{word}</span>{' '}
        </span>
      ))}
    </Tag>
  );
}
export default function Home() {
  const root = useRef(null);
  const [filter, setFilter] = useState('All');
  const [menu, setMenu] = useState(false);
  const [panel, setPanel] = useState(null);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [faq, setFaq] = useState(0);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = matchMedia(motionQuery('(prefers-reduced-motion: reduce)')).matches;
    let lenis;
    if (!reduced) {
      try {
        lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: true });
        lenis.on('scroll', ScrollTrigger.update);
        const ticker = (t) => lenis.raf(t * 1000);
        gsap.ticker.add(ticker);
        lenis._ticker = ticker;
      } catch {
        /* Continue with native scrolling. */
      }
    }
    const ctx = gsap.context(() => {
      if (reduced) return;
      const mobile = window.innerWidth < 700;
      const tablet = window.innerWidth >= 700 && window.innerWidth <= 1100;
      const hero = gsap.timeline({
        scrollTrigger: {
          trigger: '.hero-cinema',
          start: 'top top',
          end: () => '+=' + Math.round(window.innerHeight * (mobile ? 2.1 : 2.8)),
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      gsap.set('.laptop-open', { autoAlpha: 1, scale: 0.94 });
      gsap.set('.laptop-lid', {
        rotationX: -48,
        transformOrigin: '50% 70%',
        transformPerspective: 1800,
      });
      gsap.set('.experience-tile', {
        autoAlpha: 0,
        x: 0,
        y: 90,
        z: -250,
        scale: 0.15,
        rotation: 0,
        rotationY: 0,
        transformPerspective: 1400,
      });
      gsap.set('.hero-second-title', { autoAlpha: 0, y: 80 });
      gsap.set('.hero-progress-fill', { scaleX: 0, transformOrigin: 'left' });
      hero
        .to('.hero-main-title', { y: -90, autoAlpha: 0, scale: 0.92, duration: 0.7 }, 0)
        .to('.hero-opening-copy', { autoAlpha: 0, y: -25, duration: 0.6 }, 0)
        .to('.laptop-open', { autoAlpha: 1, scale: 1, duration: 1.5, ease: 'power2.inOut' }, 0.25)
        .to('.laptop-lid', { rotationX: 0, duration: 2.1, ease: 'power2.inOut' }, 0.05)
        .to('.screen-illumination', { opacity: 0.35, duration: 1.4 }, 0.7)
        .to('.hero-second-title', { autoAlpha: 1, y: 0, duration: 0.8 }, 1.3)
        .to(
          '.experience-gaming',
          {
            autoAlpha: 1,
            x: mobile ? -72 : -235,
            y: mobile ? -120 : -155,
            z: 70,
            scale: 1,
            rotation: -9,
            rotationY: 12,
            duration: 1.25,
          },
          2.05,
        )
        .to(
          '.experience-video',
          {
            autoAlpha: 1,
            x: mobile ? 85 : 210,
            y: mobile ? -25 : -75,
            z: 150,
            scale: 1,
            rotation: 7,
            rotationY: -14,
            duration: 1.25,
          },
          2.25,
        )
        .to(
          '.experience-work',
          {
            autoAlpha: 1,
            x: mobile ? 0 : -10,
            y: mobile ? -185 : -245,
            z: 0,
            scale: 1,
            rotation: -3,
            rotationY: 5,
            duration: 1.3,
          },
          1.9,
        )
        .to('.laptop-floor-shadow', { scaleX: 1.15, opacity: 0.4, duration: 1.8 }, 1.5)
        .to(
          '.experience-audio',
          {
            autoAlpha: 1,
            x: mobile ? -70 : -210,
            y: mobile ? 130 : 160,
            scale: 1,
            rotation: -5,
            duration: 1,
          },
          2.45,
        )
        .to(
          '.laptop-open',
          {
            scale: mobile ? 1.05 : 1.1,
            y: 40,
            rotation: tablet ? 0 : mobile ? -3 : -6,
            rotationY: tablet ? 0 : 8,
            duration: 1.3,
          },
          2.25,
        )
        .to('.hero-second-title .accent-word', { color: '#e95118', duration: 1 }, 2)
        .to('.hero-progress-fill', { scaleX: 1, duration: 3.9, ease: 'none' }, 0)
        .to('.hero-cinema-stage', { scale: 0.97, duration: 0.5 }, 3.5);
      gsap.fromTo(
        '.cta-laptop-main',
        { y: 65, rotation: -16, scale: 0.9 },
        {
          y: -25,
          rotation: -5,
          scale: 1.08,
          scrollTrigger: {
            trigger: '.contact-banner',
            start: 'top bottom',
            end: 'bottom 40%',
            scrub: 1,
          },
        },
      );
      gsap.fromTo(
        '.cta-laptop-secondary',
        { y: 100, rotation: 14 },
        {
          y: 0,
          rotation: 5,
          scrollTrigger: {
            trigger: '.contact-banner',
            start: 'top bottom',
            end: 'bottom 40%',
            scrub: 1,
          },
        },
      );
      gsap.utils.toArray('.reveal').forEach((el) =>
        gsap.from(el, {
          y: 45,
          opacity: 0,
          duration: 0.9,
          scrollTrigger: { trigger: el, start: 'top 91%' },
        }),
      );
      gsap.utils.toArray('.animated-text:not(.cta-title)').forEach((el) =>
        gsap.from(el.querySelectorAll('.text-word'), {
          yPercent: 115,
          rotation: 5,
          opacity: 0,
          stagger: 0.08,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%' },
        }),
      );
      const loomic = gsap.timeline({
        scrollTrigger: {
          trigger: '.loomic-transition',
          start: 'top 78%',
          toggleActions: 'play none none reverse',
        },
      });
      loomic
        .from('.loomic-section-top', { opacity: 0, y: 18, duration: 0.7 })
        .fromTo(
          '.loomic-letter',
          { yPercent: -115, opacity: 0, rotationX: 65 },
          {
            yPercent: 0,
            opacity: 1,
            rotationX: 0,
            stagger: 0.13,
            duration: 1.6,
            ease: 'power4.out',
          },
          0.1,
        )
        .from(
          '.loomic-tagline-word',
          { yPercent: 110, opacity: 0, stagger: 0.12, duration: 1.15, ease: 'power3.out' },
          0.65,
        )
        .from(
          '.loomic-description,.loomic-cta',
          { y: 25, opacity: 0, stagger: 0.13, duration: 0.8 },
          0.8,
        );
      gsap.fromTo(
        '.selected-workstation-visual>img',
        { y: 25, rotation: -3 },
        {
          y: -8,
          rotation: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.selected-workstation',
            start: 'top bottom',
            end: 'bottom 35%',
            scrub: 1,
          },
        },
      );
      gsap.to('.loomic-word', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.loomic-transition',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
      gsap.utils.toArray('.color-sweep-title').forEach((el) =>
        gsap.fromTo(
          el,
          { '--color-reveal': '100%' },
          {
            '--color-reveal': '0%',
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              end: 'top 42%',
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          },
        ),
      );
      gsap.utils.toArray('.showcase').forEach((el) => {
        gsap.fromTo(
          el.querySelector('img'),
          { rotation: -9, y: 70, scale: 0.88 },
          {
            rotation: 0,
            y: 0,
            scale: 1,
            scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 15%', scrub: 1 },
          },
        );
        gsap.to(el.querySelector('.giant-word'), {
          x: -100,
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1 },
        });
      });
      gsap.fromTo(
        '.repair-device img',
        { y: 50, rotation: -8, scale: 0.85 },
        {
          y: -20,
          rotation: 3,
          scale: 1.05,
          scrollTrigger: { trigger: '.repair', start: 'top 85%', end: 'bottom 30%', scrub: 1 },
        },
      );
      gsap.from('.diagnostic-chip', {
        y: 40,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        scrollTrigger: { trigger: '.repair', start: 'top 65%' },
      });
      gsap.utils.toArray('.expertise-grid > div').forEach((el, i) => {
        gsap.from(el, {
          y: 60,
          opacity: 0,
          duration: 0.9,
          delay: i * 0.12,
          scrollTrigger: { trigger: '.expertise-grid', start: 'top 85%' },
        });
        gsap.to(el.querySelector('svg'), {
          rotation: 12,
          y: -8,
          scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 35%', scrub: 1 },
        });
      });
      gsap.utils.toArray('.faq-scroll-title > *').forEach((el, i) =>
        gsap.fromTo(
          el,
          { color: '#c4c4c4', x: i % 2 ? -18 : 18 },
          {
            color: i === 2 ? '#e95118' : '#111112',
            x: 0,
            scrollTrigger: { trigger: '.faq', start: 'top 80%', end: 'bottom 60%', scrub: 1 },
          },
        ),
      );
      gsap.from('.faq-item', {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        scrollTrigger: { trigger: '.faq-list', start: 'top 85%' },
      });
      gsap.to('.cta-outline', {
        xPercent: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: '.contact-banner',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
      gsap.from('.contact-banner > .button', {
        y: 40,
        scale: 0.85,
        opacity: 0,
        duration: 1,
        ease: 'back.out(1.5)',
        scrollTrigger: { trigger: '.contact-banner', start: 'top 75%' },
      });
      const track = document.querySelector('.motion-products-track');
      gsap.to(track, {
        x: () =>
          -Math.max(
            0,
            track.scrollWidth - document.querySelector('.motion-products-window').clientWidth,
          ),
        ease: 'none',
        scrollTrigger: {
          trigger: '.motion-products',
          start: 'top top',
          end: () => '+=' + Math.max(1000, track.scrollWidth),
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      gsap.to('.motion-products-heading', {
        xPercent: -15,
        ease: 'none',
        scrollTrigger: {
          trigger: '.motion-products',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
      const overlap = gsap.timeline({
        scrollTrigger: {
          trigger: '.type-overlap',
          start: 'top top',
          end: () => '+=' + window.innerHeight * 1.7,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
      overlap
        .fromTo(
          '.overlap-line-one',
          { xPercent: -27 },
          { xPercent: 10, duration: 2, ease: 'none' },
          0,
        )
        .fromTo(
          '.overlap-line-two',
          { xPercent: 24 },
          { xPercent: -12, duration: 2, ease: 'none' },
          0,
        )
        .fromTo(
          '.overlap-line-three',
          { xPercent: -18 },
          { xPercent: 12, duration: 2, ease: 'none' },
          0,
        )
        .fromTo(
          '.overlap-photo',
          {
            x: 0,
            xPercent: -50,
            scale: mobile ? 0.68 : tablet ? 0.76 : 0.62,
            rotation: tablet ? 0 : -7,
          },
          {
            x: 0,
            xPercent: -50,
            scale: mobile ? 1.1 : tablet ? 1.05 : 1.65,
            rotation: tablet ? 0 : 3,
            y: mobile ? -10 : -30,
            duration: 2,
            ease: 'power1.inOut',
          },
          0,
        )
        .fromTo(
          '.overlap-caption',
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, duration: 0.7 },
          1.2,
        );
    }, root);
    const textTargets = [...root.current.querySelectorAll('.letter-reveal-title,.cta-title')];
    const textObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          entry.target.classList.toggle('text-in-view', entry.isIntersecting);
        }),
      { threshold: 0.16 },
    );
    textTargets.forEach((el) => textObserver.observe(el));
    const refresh = () => ScrollTrigger.refresh();
    const images = [...root.current.querySelectorAll('img')];
    images.forEach((img) => img.addEventListener('load', refresh));
    return () => {
      textObserver.disconnect();
      images.forEach((img) => img.removeEventListener('load', refresh));
      ctx.revert();
      if (lenis) {
        gsap.ticker.remove(lenis._ticker);
        lenis.destroy();
      }
    };
  }, []);
  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [faq]);
  useEffect(() => {
    const escape = (e) => {
      if (e.key === 'Escape') {
        setPanel(null);
        setSelected(null);
      }
    };
    window.addEventListener('keydown', escape);
    return () => window.removeEventListener('keydown', escape);
  }, []);
  useEffect(() => {
    document.body.style.overflow = panel || selected ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [panel, selected]);
  const open = (p) => {
    if (['contact', 'repair'].includes(p)) {
      window.location.href = '/' + p;
      return;
    }
    setPanel(p);
    setMenu(false);
    setSubmitted(false);
  };
  const detail = (p) => {
    window.location.href = '/products/' + p.id;
  };
  return (
    <main ref={root}>
      <Preloader assets={['/logo.png', '/hero-geometric.png', openLaptop]} />
      <SiteHeader />
      <section className="hero-cinema" aria-label="Discover your laptop’s possibilities">
        <div className={`hero-cinema-stage ${heroStyles.stage}`}>
          <div className={heroStyles.background} aria-hidden="true">
            <span className={heroStyles.horizon} />
          </div>
          <div className="laptop-floor-shadow" />
          <div className="cinema-top">
            <span className="eyebrow">
              <i /> ABSTERGO TECHNOLOGY
            </span>
            <span className="edition">OPEN A NEW DIMENSION.</span>
          </div>
          <div className="hero-main-title">
            <h1>
              Technology,
              <br />
              chosen <em>intelligently.</em>
            </h1>
          </div>
          <div className="hero-second-title">
            <h2>
              Play. Create.
              <br />
              <span className="accent-word">Go beyond.</span>
            </h2>
          </div>
          <div className="hero-opening-copy">
            <p>
              High-performance technology, expert advice and lasting support—designed around what
              you actually need.
            </p>
            <a href="/solutions" className="button black">
              Find my solution <Plus size={16} />
            </a>
            <a href="/contact" className="hero-advisor-link">
              Talk to an Advisor ↗
            </a>
          </div>
          <div className="cinema-laptop">
            <div
              className="laptop-open"
              role="img"
              aria-label="ASUS ROG Zephyrus G16 with its screen opening"
            >
              <img className="laptop-base" src={openLaptop} alt="" />
              <div className="laptop-lid">
                <img src={openLaptop} alt="" />
                <div className="screen-illumination" />
              </div>
            </div>
            <div className="experience-tile experience-gaming">
              <div className="window-chrome">
                <i />
                <i />
                <i />
                <span>abstergo / play</span>
              </div>
              <div className="tile-top">
                <Gamepad2 size={15} />
                <span>GAMING / IMMERSION</span>
                <Maximize2 size={12} />
              </div>
              <div className="game-preview">
                <img src={products[0].image} alt="ASUS ROG gaming" />
                <div className="game-title">
                  NEXT
                  <br />
                  <strong>LEVEL.</strong>
                </div>
              </div>
              <div className="tile-bottom">
                <span>Ready for your next game.</span>
                <span className="tile-dot" />
              </div>
            </div>
            <div className="experience-tile experience-video">
              <div className="window-chrome">
                <i />
                <i />
                <i />
                <span>abstergo / studio</span>
              </div>
              <div className="tile-top">
                <Film size={15} />
                <span>CREATOR / STUDIO</span>
                <Plus size={13} />
              </div>
              <div className="video-preview">
                <img src={products[1].image} alt="ASUS ProArt laptop for video creation" />
                <span className="play-circle">
                  <Play size={17} fill="currentColor" />
                </span>
              </div>
              <div className="timeline-ruler">
                <span>00:00</span>
                <span>00:15</span>
                <span>00:30</span>
              </div>
              <div className="video-timeline">
                <i />
                <i />
                <i />
                <div className="playhead" />
              </div>
              <div className="audio-track" />
            </div>
            <div className="experience-tile experience-work" aria-hidden="true">
              <div className="window-chrome">
                <i />
                <i />
                <i />
                <span>abstergo / workspace</span>
              </div>
              <div className="workspace-preview">
                <div className="workspace-sidebar">
                  <span className="workspace-monogram">A.</span>
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className="workspace-content">
                  <span className="workspace-eyebrow">SPACE TO DO MORE</span>
                  <strong>
                    Your next
                    <br />
                    big idea.
                  </strong>
                  <div className="workspace-projects">
                    <div>
                      <PenTool size={15} />
                      <span>Create</span>
                    </div>
                    <div>
                      <Briefcase size={15} />
                      <span>Build</span>
                    </div>
                    <div>
                      <Cpu size={15} />
                      <span>Explore</span>
                    </div>
                  </div>
                  <div className="workspace-line" />
                  <div className="workspace-line short" />
                </div>
              </div>
            </div>
            <div className="experience-tile experience-audio">
              <Volume2 size={23} />
              <div>
                <span>YOUR CREATIVITY, IN MOTION.</span>
                <div className="waveform">
                  {Array.from({ length: 27 }, (_, i) => (
                    <i
                      key={i}
                      style={{ height: 8 + ((i * 13) % 28), animationDelay: i * 0.055 + 's' }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="cinema-bottom">
            <span className="cinema-scroll">
              SCROLL. LET THE POSSIBILITIES OPEN.
              <ChevronDown size={15} />
            </span>
            <div className="hero-progress">
              <span className="hero-progress-fill" />
            </div>
            <button onClick={() => detail(products[0])}>
              ROG ZEPHYRUS G16 <Plus size={16} />
            </button>
          </div>
        </div>
      </section>
      <HomePositioning />
      <HomeBrandStrip />
      <section id="univers" className="univers section-space">
        <div className="section-heading reveal">
          <div>
            <span className="eyebrow">WHAT ARE YOU LOOKING TO ACHIEVE?</span>
            <ColorText text="What do you want your technology to do?" />
          </div>
          <p>Start with your goals. We’ll help you find the right technology.</p>
        </div>
        <div className="universe-options reveal">
          {solutionPaths.map((path, i) => {
            const Icon = [Briefcase, PenTool, Gamepad2, Monitor, Cpu, Plus][i];
            return (
              <a key={path.title} href={path.href}>
                <Icon size={30} strokeWidth={1.3} />
                <div>
                  <h3>{path.title}</h3>
                  <p>{path.detail}</p>
                </div>
                <Plus size={18} />
              </a>
            );
          })}
        </div>
      </section>
      <section className="stack-section">
        <div className="stack-intro reveal">
          <span className="eyebrow">TECHNOLOGY FOR THE WAY YOU PERFORM</span>
          <AnimatedText text="Technology for the way you perform." />
          <p className="audience-intro">
            For productive creatives, business decision-makers, ambitious students, modern office
            professionals and technology enthusiasts.
          </p>
        </div>
        {showcaseStories.map((p, i) => (
          <article
            className={'showcase ' + p.color + (i === 4 ? ' showcase-business' : '')}
            key={p.id + '-' + i}
            style={{ top: 80 + i * 12 }}
          >
            <span className="giant-word">{['WORK', 'CREATE', 'PLAY', 'LEARN', 'GROW'][i]}</span>
            <div className="showcase-copy">
              <span className="eyebrow">
                0{i + 1} / {['PROFESSIONALS', 'CREATORS', 'GAMERS', 'STUDENTS', 'BUSINESSES'][i]}
              </span>
              <AnimatedText
                text={
                  [
                    'Reliable technology for demanding work.',
                    'Machines designed for creativity without bottlenecks.',
                    'Performance without compromise.',
                    'Invest once. Perform for years.',
                    'Technology infrastructure that supports growth.',
                  ][i]
                }
              />
              <p>
                {
                  [
                    'Technology selected around your professional software and everyday needs.',
                    'Choose around the way you design, edit and create.',
                    'Build a setup around the experience you want.',
                    'Plan around your studies, portability and long-term needs.',
                    'The target profiles already identified by Abstergo include productive creatives, business decision-makers, ambitious students, modern office professionals and technology enthusiasts.',
                  ][i]
                }
              </p>
              <button
                className={'button ' + (p.color === 'light' ? 'black' : 'white')}
                onClick={() => detail(p)}
              >
                Discover {p.name}
                <Plus size={16} />
              </button>
              <div className="showcase-spec">
                <span>{p.brand}</span>
                <span>{p.name}</span>
              </div>
            </div>
            <img src={p.image} alt={p.name} />
            <span className="showcase-count">0{i + 1} — 05</span>
          </article>
        ))}
      </section>
      <section className="motion-products" aria-label="Laptops in motion">
        <div className="motion-products-inner">
          <div className="motion-products-top">
            <span className="eyebrow">THE ICONS OF YOUR NEXT CHAPTER</span>
            <a href="/shop">
              View collection <Plus size={16} />
            </a>
          </div>
          <h2 className="motion-products-heading">
            CHOOSE <em>EXCEPTIONAL.</em>
          </h2>
          <div className="motion-products-window">
            <div className="motion-products-track">
              {products.map((p, i) => (
                <article className={'motion-product motion-product-' + i} key={p.id}>
                  <div className="motion-product-top">
                    <span>
                      0{i + 1} / {p.type.toUpperCase()}
                    </span>
                    <span>{p.brand}</span>
                  </div>
                  <div className="motion-product-photo">
                    <span className="motion-model-word">
                      {p.type === 'Creator' ? 'CREATE' : p.type === 'Gaming' ? 'PLAY' : 'WORK'}
                    </span>
                    <img
                      src={p.id === 9 ? '/products/yoga-book-9i-angle.png' : p.image}
                      alt={p.name}
                    />
                  </div>
                  <div className="motion-product-bottom">
                    <div>
                      <h3>{p.name}</h3>
                      <p>{p.spec}</p>
                    </div>
                    <button aria-label={'Discover ' + p.name} onClick={() => detail(p)}>
                      <Plus size={25} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="motion-products-bottom">
            <span>GAMING · CREATOR · BUSINESS</span>
            <span>
              SCROLL TO EXPLORE <ChevronDown size={15} />
            </span>
          </div>
        </div>
      </section>
      <section className="type-overlap" aria-label="Power meets your vision">
        <div className="overlap-inner">
          <span className="eyebrow overlap-eyebrow">ONE MACHINE. ALL YOUR POSSIBILITIES.</span>
          <div className="overlap-words" aria-hidden="true">
            <div className="overlap-line-one">THE POWER.</div>
            <div className="overlap-line-two">YOUR VISION.</div>
            <div className="overlap-line-three">NO LIMITS.</div>
          </div>
          <div className={`overlap-photo ${heroStyles.visionVisual}`}>
            <img
              src="/products/yoga-book-9i-dual-screen.jpg"
              alt="Lenovo Yoga Book 9i in dual-screen book mode for creative work"
            />
          </div>
          <div className="overlap-caption">
            <h2>Power meets your vision.</h2>
            <p>
              From first ideas to projects coming to life.
              <br />
              Choose a machine that matches your ambition.
            </p>
            <button className="button black" onClick={() => detail(visionProduct)}>
              Discover Yoga Book 9i <Plus size={16} />
            </button>
          </div>
        </div>
      </section>
      <section id="collection" className="collection section-space">
        <div className="section-heading reveal">
          <div>
            <span className="eyebrow">SELECTED BY ABSTERGO</span>
            <ColorText text="Selected for performance." />
          </div>
          <p>
            Curated technology for your work.
            <br />
            Understand why we recommend it.
          </p>
        </div>
        {(filter === 'All' || filter === 'Business') && (
          <article className="selected-workstation reveal">
            <div className="selected-workstation-visual">
              <span className="eyebrow">ABSTERGO RECOMMENDS / WORKSTATION</span>
              <span className="workstation-watermark" aria-hidden="true">
                PRECISION
              </span>
              <img
                src="/products/dell-precision-7680-cutout.png"
                alt="Dell Precision 7680 mobile workstation"
                loading="lazy"
              />
              <span className="workstation-model-number" aria-hidden="true">
                ENGINEERED FOR YOUR AMBITION
              </span>
            </div>
            <div className="selected-workstation-copy">
              <span className="eyebrow">DELL / PROFESSIONAL PERFORMANCE</span>
              <h3>Dell Precision 7680</h3>
              <p className="selected-workstation-benefit">
                Built for demanding professional workloads
              </p>
              <p className="selected-workstation-uses">Architecture • Engineering • 3D • AI</p>
              <details className="workstation-recommendation">
                <summary>
                  Why we recommend it <span aria-hidden="true">→</span>
                </summary>
                <div>
                  <p>
                    Start with your professional workload. We help you assess the right
                    configuration for your architecture, engineering, 3D or AI applications, with
                    advice around performance, memory, graphics and lasting support.
                  </p>
                  <a href="/contact?interest=Dell%20Precision%207680">
                    Discuss your workload with an Advisor <Plus size={15} />
                  </a>
                </div>
              </details>
            </div>
          </article>
        )}
        <div className="filters">
          {['All', 'Gaming', 'Creator', 'Business'].map((f) => (
            <button className={filter === f ? 'active' : ''} key={f} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
          <span>
            {products.filter((p) => filter === 'All' || p.type === filter).length +
              (filter === 'All' || filter === 'Business' ? 1 : 0)}{' '}
            models
          </span>
        </div>
        <div className="product-grid">
          {products
            .filter((p) => filter === 'All' || p.type === filter)
            .map((p) => (
              <article className="product-card" key={p.id}>
                <div className="product-picture" onClick={() => detail(p)}>
                  <span>{p.type}</span>
                  <img src={p.image} alt={p.name} />
                  <button aria-label={'View ' + p.name}>
                    <Plus size={22} />
                  </button>
                </div>
                <small>{p.brand}</small>
                <h3>{p.name}</h3>
                <p className="product-benefit">
                  {p.benefit ||
                    [
                      'Built for uncompromising gaming performance',
                      'Designed for creative workflows',
                      'Made for demanding professional work',
                      'Professional performance, wherever you work',
                    ][p.id - 1]}
                </p>
                <p className="product-use-cases">
                  {p.useCases ||
                    [
                      'Gaming • Immersion • Performance',
                      'Video • Design • 3D • Creativity',
                      'Professional software • Productivity • Mobility',
                      'Business • Mobility • Everyday productivity',
                    ][p.id - 1]}
                </p>
                <p>{p.spec}</p>
                <p className="product-display-price">{formatPrice(p)}</p>
                <button className="text-button" onClick={() => detail(p)}>
                  Why we recommend it <Plus size={15} />
                </button>
              </article>
            ))}
        </div>
      </section>
      <section id="loomic" className="loomic-transition" aria-labelledby="loomic-title">
        <div className="loomic-light-pattern" aria-hidden="true" />
        <div className="loomic-glow loomic-glow-one" aria-hidden="true" />
        <div className="loomic-glow loomic-glow-two" aria-hidden="true" />
        <div className="loomic-section-top">
          <span>
            ABSTERGO <span className="loomic-cross">X</span> LOOMIC
          </span>
          <span>ESSENTIALS. ELEVATED.</span>
        </div>
        <div className="loomic-content">
          <span className="loomic-overline">A NEW EXPRESSION OF EVERYDAY TECHNOLOGY</span>
          <h2
            id="loomic-title"
            className="loomic-word loomic-cobrand"
            aria-label="Abstergo × Loomic"
          >
            <span className="loomic-abstergo-logo loomic-letter">
              <img src="/branding/abstergo.svg" alt="Abstergo Technology" loading="lazy" />
            </span>
            <span className="loomic-brand-cross" aria-hidden="true">
              ×
            </span>
            <span className="loomic-logo-mask">
              <span
                className="loomic-letter loomic-brand-logo"
                role="img"
                aria-label="Loomic logo"
              />
            </span>
          </h2>
          <h3 className="loomic-tagline" aria-label="The essential, perfectly executed">
            <span className="loomic-tagline-line" aria-hidden="true">
              <span className="loomic-tagline-word">The</span>{' '}
              <span className="loomic-tagline-word">essential,</span>
            </span>
            <span className="loomic-tagline-line loomic-tagline-accent" aria-hidden="true">
              <span className="loomic-tagline-word">perfectly</span>{' '}
              <span className="loomic-tagline-word">executed</span>
            </span>
          </h3>
          <p className="loomic-description">
            Premium technology essentials engineered around power, mobility, sound, comfort and
            productivity.
          </p>
          <LoomicProductSlider />
          <p className="loomic-partnership">
            Abstergo helps you choose the right technology solution. Loomic provides the daily
            essentials around power, sound, comfort, precision and mobility.
          </p>
          <a className="loomic-cta" href="/loomic">
            <span>Discover Loomic</span>
            <Plus size={22} />
          </a>
        </div>
        <div className="loomic-section-bottom" aria-hidden="true">
          <span>POWER / MOBILITY / SOUND</span>
          <span>COMFORT / PRODUCTIVITY</span>
        </div>
      </section>
      <section className="service-type-band">
        <div className="service-type-top">
          <span className="eyebrow">THE TECHNOLOGY BEHIND YOUR NEXT MOVE.</span>
          <span>GAMING / CREATOR / BUSINESS</span>
        </div>
        <LetterReveal text="ABSTERGO" />
        <div className="service-type-bottom">
          <span>One name. A world of possibilities.</span>
          <Plus size={24} />
        </div>
      </section>
      <section id="repair" className="repair">
        <div className="repair-art">
          <div className="repair-orbit" />
          <div className="repair-device">
            <img src={openLaptop} alt="Laptop being assessed for repair" />
            <div className="diagnostic-scan" />
            <div className="diagnostic-chip chip-one">
              <Cpu size={18} />
              <div>
                <small>PERFORMANCE</small>
                <strong>Hardware check</strong>
              </div>
            </div>
            <div className="diagnostic-chip chip-two">
              <ShieldCheck size={18} />
              <div>
                <small>SYSTEM HEALTH</small>
                <strong>Care. Restore. Upgrade.</strong>
              </div>
            </div>
            <div className="repair-device-glow" />
          </div>
          <div className="repair-label">
            <span>DIAGNOSTIC</span>
            <strong>Precision. At every step.</strong>
          </div>
          <span className="repair-number">02</span>
        </div>
        <div className="repair-copy reveal">
          <span className="eyebrow">03 — REPAIR. RESTORE. KEEP GOING.</span>
          <h2>
            A second life.
            <br />
            <em>Never second best.</em>
          </h2>
          <p>
            A damaged screen, a tired battery, or a laptop slowing you down? Our team finds the
            problem and guides you to the right solution.
          </p>
          <div className="repair-services">
            <span>
              <Check size={16} /> Diagnostics & advice
            </span>
            <span>
              <Check size={16} /> Hardware repair
            </span>
            <span>
              <Check size={16} /> Upgrade SSD & RAM
            </span>
            <span>
              <Check size={16} /> Care & optimization
            </span>
          </div>
          <button className="button orange" onClick={() => open('repair')}>
            Request a diagnostic <Plus size={16} />
          </button>
        </div>
      </section>
      <section id="expertise" className="expertise section-space">
        <div className="section-heading reveal">
          <div>
            <span className="eyebrow">04 — THE ABSTERGO EXPERTISE</span>
            <ColorText text="Precise technology. Human expertise." />
          </div>
        </div>
        <div className="expertise-grid">
          {[
            [
              Cpu,
              'Selected with care',
              'Configurations that fit how you work, play, and create — beyond the spec sheet.',
            ],
            [
              ShieldCheck,
              'Expert advice, clearly',
              'Clear answers to help you choose, maintain, and upgrade your hardware.',
            ],
            [
              Wrench,
              'Support beyond the sale',
              'From your first question to your next repair, your laptop is in good hands.',
            ],
          ].map(([Icon, title, text], i) => (
            <div key={title}>
              <span>0{i + 1}</span>
              <Icon size={32} strokeWidth={1.2} />
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="faq" className="faq section-space">
        <div className="faq-title-column">
          <span className="eyebrow">A FEW ANSWERS</span>
          <h2 className="faq-scroll-title">
            <span>Clarity.</span>
            <span>Confidence.</span>
            <em>Your next step.</em>
          </h2>
          <p className="faq-intro">The answers you need. Before you make your move.</p>
        </div>
        <div className="faq-list">
          {[
            [
              'How do I choose the right laptop?',
              'Tell us which software you use, how you work, and your budget. We’ll help you find a configuration that fits.',
            ],
            [
              'Can you repair my laptop?',
              'Yes. Describe the issue in our diagnostic form. Your hardware will be assessed before a repair is proposed.',
            ],
            [
              'How do I check pricing and availability?',
              'Contact our team about the model you’re interested in. We’ll confirm available configurations and pricing.',
            ],
          ].map(([q, a], i) => (
            <div className="faq-item" key={q}>
              <button onClick={() => setFaq(faq === i ? -1 : i)} aria-expanded={faq === i}>
                {q}
                {faq === i ? <Minus size={19} /> : <Plus size={19} />}
              </button>
              {faq === i && <p>{a}</p>}
            </div>
          ))}
        </div>
      </section>
      <div className="closing-scene">
        <section className="contact-banner">
          <span className="eyebrow">TECHNOLOGY. GUIDANCE. PERFORMANCE.</span>
          <AnimatedText text="Let’s find the right solution." className="cta-title" />
          <div className="cta-outline" aria-hidden="true">
            YOUR NEXT MOVE.
          </div>
          <button className="button white" onClick={() => window.location.assign('/contact')}>
            LET’S TALK <Plus size={16} />
          </button>
          <div className="cta-product-scene" aria-hidden="true">
            <div className="cta-product-ring" />
            <span className="cta-product-word">NEXT.</span>
            <img className="cta-laptop-main" src={products[0].image} alt="" />
            <img className="cta-laptop-secondary" src={products[1].image} alt="" />
            <div className="cta-product-tag">
              <span>YOUR NEXT CHAPTER</span>
              <strong>Starts with the right laptop.</strong>
              <Plus size={18} />
            </div>
          </div>
          <div className="banner-orb" />
        </section>
        <footer className="professional-footer reference-footer">
          <div className="footer-panel">
            <div className="reference-footer-top">
              <div className="reference-brand">
                <img src="/logo-white.png" alt="Abstergo Technology" />
                <p>
                  The right technology. In the right hands.
                  <br />
                  Technology advice. Performance guidance. Lasting support.
                </p>
                <button onClick={() => window.location.assign('/contact')}>
                  LET’S BUILD YOUR NEXT CHAPTER <Plus size={16} />
                </button>
              </div>
              <div className="footer-links">
                <span>QUICK LINKS</span>
                <a href="/shop">Find your world</a>
                <a href="/shop">Our laptops</a>
                <a href="/about">Our expertise</a>
                <a href="/business">Business solutions</a>
                <a href="/blog">Abstergo Journal</a>
                <a href="/support">Support beyond the sale</a>
              </div>
              <div className="footer-links">
                <span>LAPTOP WORLDS</span>
                {['Gaming', 'Creator', 'Business'].map((type) => (
                  <a key={type} href="/shop" onClick={() => setFilter(type)}>
                    {type} laptops
                  </a>
                ))}
                <a href="/shop" onClick={() => setFilter('All')}>
                  Full collection
                </a>
              </div>
              <div className="footer-links">
                <span>SUPPORT</span>
                <button onClick={() => open('repair')}>Repair your laptop</button>
                <button onClick={() => window.location.assign('/contact')}>Buying advice</button>
                <button onClick={() => window.location.assign('/contact')}>
                  Configuration help
                </button>
                <a href="/support">Warranty & support</a>
                <a href="#faq">Your questions</a>
              </div>
              <div className="footer-links">
                <span>LET’S CONNECT</span>
                <button onClick={() => window.location.assign('/contact')}>
                  Talk to an expert
                </button>
                <button onClick={() => open('search')}>Find a laptop</button>
                <a href="/shop">Explore what’s next</a>
              </div>
            </div>
            <div className="footer-guidance">
              <div>
                <ShieldCheck size={24} />
                <h3>Choose with confidence.</h3>
                <p>
                  Tell us your budget and everyday software. Find the configuration that suits your
                  work.
                </p>
                <button onClick={() => window.location.assign('/contact')}>
                  Get buying advice <Plus size={16} />
                </button>
              </div>
              <div>
                <Wrench size={24} />
                <h3>Keep your laptop going.</h3>
                <p>
                  From hardware issues to upgrade questions, start with a clear assessment of your
                  machine.
                </p>
                <button onClick={() => open('repair')}>
                  Request a diagnostic <Plus size={16} />
                </button>
              </div>
              <div>
                <Briefcase size={24} />
                <h3>Your next purchase. Expert advice.</h3>
                <p>Talk to our team about the model, configuration and availability you need.</p>
                <button onClick={() => window.location.assign('/contact')}>
                  Discuss your purchase <Plus size={16} />
                </button>
              </div>
            </div>
            <div className="reference-footer-meta">
              <span>© {new Date().getFullYear()} Abstergo Technology. All rights reserved.</span>
              <span>LAPTOPS / EXPERTISE / REPAIR</span>
              <a href="#" className="backtop" aria-label="Back to top">
                <ArrowUp size={24} />
              </a>
            </div>
            <LetterReveal text="ABSTERGO" className="footer-bigword" />
          </div>
        </footer>
      </div>
      {(panel || selected) && (
        <div
          className="modal-backdrop"
          onClick={() => {
            setPanel(null);
            setSelected(null);
          }}
        >
          <section
            className={'modal ' + (selected ? 'detail-modal' : '')}
            role="dialog"
            aria-modal="true"
            aria-label={selected?.name || 'Abstergo'}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close"
              onClick={() => {
                setPanel(null);
                setSelected(null);
              }}
              aria-label="Close"
            >
              <X />
            </button>
            {selected ? (
              <>
                <div className="detail-image">
                  <img src={selected.image} alt={selected.name} />
                </div>
                <span className="eyebrow">
                  {selected.brand} / {selected.type}
                </span>
                <h2>{selected.name}</h2>
                <p>{selected.spec}</p>
                <p>
                  {selected.recommendation ||
                    'Choose around your software, workload and everyday needs. Our team can help compare available configurations.'}
                </p>
                <p className="product-display-price">{formatPrice(selected)}</p>
                <a className="button orange" href="/contact">
                  Buy now
                </a>
              </>
            ) : panel === 'search' ? (
              <>
                <span className="eyebrow">FIND YOUR LAPTOP</span>
                <h2>What are you looking for?</h2>
                <input
                  autoFocus
                  placeholder="Brand, model, or use…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <div className="search-results">
                  {products
                    .filter((p) =>
                      (p.name + ' ' + p.brand + ' ' + p.type)
                        .toLowerCase()
                        .includes(query.toLowerCase()),
                    )
                    .map((p) => (
                      <button onClick={() => detail(p)} key={p.id}>
                        <img src={p.image} alt="" />
                        <div>
                          <strong>{p.name}</strong>
                          <span>{p.type}</span>
                        </div>
                        <Plus size={18} />
                      </button>
                    ))}
                  {!products.some((p) =>
                    (p.name + ' ' + p.brand + ' ' + p.type)
                      .toLowerCase()
                      .includes(query.toLowerCase()),
                  ) && <p>No models found. Try another brand or contact us.</p>}
                </div>
              </>
            ) : (
              <>
                <span className="eyebrow">
                  {panel === 'repair' ? 'DIAGNOSTICS & REPAIR' : 'LET’S TALK ABOUT YOUR PROJECT'}
                </span>
                <h2>
                  {submitted
                    ? 'Your request is ready.'
                    : panel === 'repair'
                      ? 'Let’s bring it back to life.'
                      : 'Let’s find the right solution.'}
                </h2>
                {submitted ? (
                  <>
                    <p>
                      Your request has been prepared on this device. No message has been sent.
                      Customer-service delivery will be connected before launch.
                    </p>
                    <button className="button black" onClick={() => setPanel(null)}>
                      Done
                    </button>
                  </>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                  >
                    <label>
                      Your name
                      <input required name="name" placeholder="Full name" />
                    </label>
                    <label>
                      Your email
                      <input required type="email" name="email" placeholder="you@example.com" />
                    </label>
                    <label>
                      {panel === 'repair' ? 'Your laptop and the issue' : 'What you need'}
                      <textarea
                        required
                        name="message"
                        placeholder={
                          panel === 'repair'
                            ? 'Brand, model, symptoms…'
                            : 'Usage, budget, preferred models…'
                        }
                        rows={4}
                      />
                    </label>
                    <p className="form-note">
                      Prepare your request. Customer-service delivery will be enabled with the
                      business contact details.
                    </p>
                    <button className="button orange" type="submit">
                      Prepare my request <Plus size={16} />
                    </button>
                  </form>
                )}
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
