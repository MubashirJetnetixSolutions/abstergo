'use client';
import { motionQuery } from '../lib/motion/preferences';
import SiteHeader from './SiteHeader';
import { useEffect, useRef, useState } from 'react';
import Link from './NavigationLink';
import {
    ArrowDown,
    ArrowUpRight,
    ArrowUp,
    Menu,
    X,
    Laptop,
    Smartphone,
    Headphones,
    Watch,
} from 'lucide-react';
import './loomic-experience.css';
import LoomicLogo from './LoomicLogo';
import LoomicMotion from './LoomicMotion';
import LoomicSmoothScroll from './LoomicSmoothScroll';
import LoomicHero from './LoomicHero';
import LoomicType from './LoomicType';
import SitePreloader from './SitePreloader';
import LoomicChair from './LoomicChair';
import './loomic-refinement.css';
import './loomic-brand.css';
import philosophy from './LoomicPhilosophy.module.css';
const base = '/loomic/';
const cinema = [
    {
        name: 'CHARGING',
        line: 'Power. In perfect focus.',
        image: 'charger-140-2.webp',
        className: 'charger',
        alt: 'Loomic 140W display charger',
        href: '#charging',
    },
    {
        name: 'VOLTIS POWER PRO',
        line: 'Power, beautifully portable.',
        image: 'voltis-power-pro-1.webp',
        className: 'voltis',
        alt: 'Loomic Voltis Power Pro power bank',
        href: '#voltis',
    },
    {
        name: 'MOBILITY',
        line: 'Take possibility with you.',
        image: 'slim-powerbank.webp',
        className: 'mobile',
        alt: 'Loomic slim power bank',
        href: '#mobile-power',
    },
    {
        name: 'COMFORT',
        line: 'Settle into possibility.',
        image: 'chair-quarter-cutout.webp',
        className: 'chair',
        alt: 'Loomic black chair',
    },
    {
        name: 'PRODUCTIVITY',
        line: 'Precision, in every move.',
        image: 'precision-pro-3.webp',
        className: 'precision',
        alt: 'Loomic Precision Pro keyboard and mouse',
        href: '#precision-pro',
    },
    {
        name: 'SOUND',
        line: 'Your world. On your terms.',
        image: 'pulse-m-5.webp',
        className: 'earbuds',
        alt: 'Loomic Pulse Pro earbuds',
        href: '#pulse-m',
    },
    {
        name: 'POWER',
        line: 'Keep your day moving.',
        image: 'cable-black-coil.webp',
        className: 'power',
        alt: 'Loomic charging cable',
    },
];
const chapters = [
    ['COMFORT', 'Performance starts\nwith comfort.', 'Nemesis. Hyperion. Titan.', 'chair-front'],
    ['PRODUCTIVITY', 'Built around\nyour performance.', 'Keyboard. Desk. Desk pads.', 'desk'],
    ['SOUND', 'Hear\nwhat matters.', 'Earbuds. Headsets. Speakers.', 'headphones'],
    ['POWER', 'Power without\ninterruption.', 'Powerbanks. GaN chargers. Cables.', 'cable'],
];
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export default function LoomicExperience() {
    const root = useRef(null),
        [menu, setMenu] = useState(false);
    useEffect(() => {
        let frame;
        const smoothSections = new WeakMap();
        const el = root.current;
        const reduced = matchMedia(motionQuery('(prefers-reduced-motion: reduce)')).matches;
        let last = 0;
        const tick = (now = performance.now()) => {
            const dt = last ? Math.min(50, now - last) : 16.67;
            last = now;
            const follow = 1 - Math.exp(-dt / 150);
            const h = innerHeight;
            let settling = false;
            el.querySelectorAll('.lm-chapter').forEach((s, i) => {
                const r = s.getBoundingClientRect();
                const goal = clamp(-r.top / (s.offsetHeight - h));
                const prev = smoothSections.get(s) ?? goal;
                const v = reduced ? goal : prev + (goal - prev) * follow;
                smoothSections.set(s, v);
                settling = settling || Math.abs(goal - v) > 0.0001;
                s.style.setProperty('--progress', v);
                const enter = reduced ? 1 : clamp((h - r.top) / (h * 0.65));
                s.querySelectorAll('.lm-heading-line').forEach((line, j) => {
                    const a = clamp(enter * 1.5 - j * 0.25);
                    line.style.opacity = a;
                    line.style.transform = `translateY(${(1 - a) * 80}%)`;
                });
                s.querySelector('.lm-scene-word').style.transform = `translateX(${(v - 0.5) * -12}%)`;
                s.querySelector('.lm-scene-grid').style.transform = `translateY(${v * -50}px)`;
                const media = s.querySelector('.lm-product');
                media.style.transform =
                    reduced || i === 0
                        ? 'none'
                        : `translateY(${(0.5 - v) * 24}px) rotate(${i === 1 ? (v - 0.5) * -8 : i === 2 ? (v - 0.5) * 12 : 0}deg) scale(${i === 0 || i === 3 ? 1 : 0.94 + Math.sin(v * Math.PI) * 0.06})`;
                s.querySelector('.lm-chapter-meter i').style.transform = `scaleX(${v})`;
            });
            el.querySelectorAll('.lm-real-shot').forEach((shot) => {
                const r = shot.getBoundingClientRect();
                const t = clamp((h - r.top) / (h + r.height));
                shot.style.setProperty('--shot-progress', reduced ? 0.5 : t);
            });
            frame = settling ? requestAnimationFrame(tick) : null;
        };
        const update = () => {
            if (!frame) frame = requestAnimationFrame(tick);
        };
        addEventListener('scroll', update, { passive: true });
        addEventListener('resize', update);
        tick();
        const observer = new IntersectionObserver(
            (es) =>
                es.forEach((e) => {
                    if (e.isIntersecting) e.target.classList.add('lm-visible');
                }),
            { threshold: 0.15 },
        );
        el.querySelectorAll('.lm-reveal').forEach((e) => observer.observe(e));
        return () => {
            removeEventListener('scroll', update);
            removeEventListener('resize', update);
            cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, []);
    return (
        <main className="lm-page" ref={root}>
            <SitePreloader
                assets={[
                    '/loomic/voltis-ultra-cable-cutout-v2.webp',
                    '/loomic/voltis-pro-duo-cutout-v3.webp',
                    '/logo-white.png',
                    '/loomic/logo.svg',
                    '/loomic/charger-140-2.webp',
                    '/loomic/chair-front-cutout.webp',
                    '/loomic/chair-quarter-cutout.webp',
                    '/loomic/chair-side-cutout.webp',
                    '/loomic/chair-back-quarter-cutout.webp',
                    '/loomic/chair-back-cutout.webp',
                ]}
                label="Loading Loomic experience"
            />
            <LoomicSmoothScroll />
            <LoomicMotion />
            <nav className="lm-world-nav" aria-label="Loomic product chapters">
                {[
                    ['mobile-power', 'Voltis Power Ultra'],
                    ['voltis', 'Voltis Power Pro'],
                    ['precision-pro', 'Precision Pro'],
                    ['pulse-m', 'Loomic Pulse Pro'],
                    ['speaker-501', '501 Pro'],
                    ['charging', 'Charging'],
                    ['comfort', 'Ergona'],
                ].map(([id, label]) => (
                    <a key={id} href={'#' + id} aria-label={label} title={label} />
                ))}
            </nav>
            <SiteHeader />
            <LoomicHero />
            <div className="lm-kinetic-band" aria-hidden="true">
                <div>
                    MADE ESSENTIAL. <i>✳</i> INFINITE INNOVATION. <i>✳</i> MADE ESSENTIAL. <i>✳</i>
                </div>
            </div>
            <section className={philosophy.section} id="loomic-philosophy" aria-label="Loomic philosophy">
                <div className={philosophy.topline}>
                    <span className="lm-kicker">Loomic philosophy</span>
                    <span>01 / THE EVERYDAY, CONSIDERED</span>
                </div>
                <div className={philosophy.editorial}>
                    <div className={philosophy.title}>
                        <LoomicType text="MADE ESSENTIAL." />
                    </div>
                    <div className={philosophy.statement}>
                        <p className="lm-reveal">
                            The technology we use every day should never be an <strong>afterthought.</strong>
                        </p>
                        <p className="lm-reveal">
                            Loomic engineers these essentials to perform{' '}
                            <strong>beautifully, reliably and effortlessly.</strong>
                        </p>
                    </div>
                </div>
                <div
                    className={philosophy.pillars}
                    aria-label="Power. Sound. Precision. Comfort. Mobility."
                >
                    {['Power', 'Sound', 'Precision', 'Comfort', 'Mobility'].map((name, i) => (
                        <div className="lm-reveal" key={name}>
                            <span>0{i + 1}</span>
                            <p>
                                {name}
                                <span aria-hidden="true">.</span>
                            </p>
                        </div>
                    ))}
                </div>
                <div className={philosophy.footnote}>
                    <span>THE LOOMIC STANDARD</span>
                    <p className="lm-reveal">
                        Loomic's official positioning already describes the brand as{' '}
                        <strong>premium, minimalist and ultra-reliable,</strong> with an ecosystem focused on
                        real-world uses.
                    </p>
                </div>
            </section>
            <section className="lm-collection" id="loomic-ecosystem">
                <div className="lm-reveal">
                    <span className="lm-kicker">THE LOOMIC ECOSYSTEM</span>
                    <h2>
                        The Loomic
                        <br />
                        <em>ecosystem.</em>
                    </h2>
                    <p>Essentials engineered for modern performance.</p>
                </div>
                <div className="lm-tiles">
                    {[3, 2, 1, 0].map((i, position) => {
                        const [cat, title, copy, img] = chapters[i];
                        return (
                            <a href={'#' + cat.toLowerCase()} className="lm-tile lm-reveal" key={cat}>
                                <div>
                                    <img
                                        src={base + (i === 0 ? 'chair-front-cutout.webp' : img + '-cutout.webp')}
                                        alt={'Explore Loomic ' + cat.toLowerCase()}
                                        loading="lazy"
                                    />
                                </div>
                                <span>
                                    <small>
                                        0{position + 1} / {['ERGONA', 'PRECISION', 'PULSE', 'VOLTIS'][i]}
                                    </small>
                                    <ArrowUpRight />
                                </span>
                                <h3>
                                    {
                                        [
                                            'Performance starts with comfort.',
                                            'Built around your performance.',
                                            'Hear what matters.',
                                            'Power without interruption.',
                                        ][i]
                                    }
                                </h3>
                                <p>{copy}</p>
                            </a>
                        );
                    })}
                </div>
            </section>
            <div
                className={`lm-type-interlude lm-type-interlude-light ${philosophy.why}`}
                id="loomic-why"
            >
                <span className="lm-kicker">LOOMIC / OUR WHY</span>
                <div className={philosophy.whyHeading}>
                    <LoomicType text="Built around" />
                    <LoomicType text="real problems." as="p" />
                </div>
                <p className="lm-philosophy-copy">One ecosystem. Fewer compromises.</p>
            </div>
            <section
                className="lm-mobile-power lm-ultra-feature"
                id="mobile-power"
                aria-label="Voltis Power Ultra — best seller"
            >
                <div className="lm-real-shot">
                    <div className="lm-scene-atmosphere" aria-hidden="true" />
                    <span className="lm-real-ghost" aria-hidden="true">
                        ULTRA
                    </span>
                    <div className="lm-real-copy lm-reveal">
                        <span className="lm-ultra-bestseller">
                            <i /> BEST SELLER
                        </span>
                        {/* <span className="lm-kicker">LOW BATTERY → VOLTIS / VOLTIS POWER ULTRA</span> */}
                        <h2>
                            Voltis Power
                            <br />
                            <em>Ultra.</em>
                        </h2>
                        <p>Power without interruption. Essentials engineered for modern performance.</p>
                        <Link href="/loomic/voltis-power-ultra" className="lm-link">
                            Discover Voltis Power Ultra <ArrowUpRight size={18} />
                        </Link>
                    </div>
                    <img
                        src={base + 'voltis-ultra-cable-cutout-v2.webp'}
                        alt="Loomic Voltis Power Ultra — best-selling power bank"
                    />
                </div>
                <div className="lm-ultra-edit">
                    <div className="lm-ultra-edit-heading lm-reveal">
                        <span className="lm-kicker">THE BEST SELLER / A CLOSER LOOK</span>
                        <h2>
                            Considered.
                            <br />
                            <em>From every angle.</em>
                        </h2>
                        <span className="lm-ultra-index">01 — 03</span>
                    </div>
                    <div className="lm-ultra-gallery">
                        {[
                            ['voltis-ultra-cable-cutout-v2.webp', 'Always connected'],
                            ['voltis-ultra-pair-cutout-v2.webp', 'Two perspectives'],
                            ['slim-powerbank.webp', 'The everyday essential'],
                        ].map(([image, label], i) => (
                            <figure className="lm-reveal" key={image}>
                                <div>
                                    <img
                                        src={base + image}
                                        alt={'Voltis Power Ultra — ' + label.toLowerCase()}
                                        loading="lazy"
                                    />
                                </div>
                                <figcaption>
                                    <span>0{i + 1}</span>
                                    {label}
                                </figcaption>
                            </figure>
                        ))}
                    </div>
                    <div className="lm-ultra-pair-story lm-reveal">
                        <div>
                            <span className="lm-kicker">VOLTIS POWER ULTRA / IN DETAIL</span>
                            <h2>
                                Built for
                                <br />
                                <em>your day.</em>
                            </h2>
                            <p>
                                Your laptop no longer decides when your day ends. Charge laptops, tablets and phones
                                from one compact source.
                            </p>
                        </div>
                        <img
                            src={base + 'voltis-ultra-pair-cutout-v2.webp'}
                            alt="Two views of Voltis Power Ultra, showing the display and the integrated cable storage"
                            loading="lazy"
                        />
                    </div>
                </div>
            </section>
            <section className="lm-real-power" id="voltis">
                <div className="lm-real-shot">
                    <div className="lm-scene-atmosphere" aria-hidden="true" />
                    <div className="lm-power-orb" />
                    <span className="lm-real-ghost" aria-hidden="true">
                        VOLTIS
                    </span>
                    <img
                        src={base + 'voltis-pro-duo-cutout-v3.webp'}
                        alt="Voltis Power Pro front and rear views with integrated cables"
                    />
                    <div className="lm-real-copy lm-reveal">
                        <span className="lm-kicker">LOOMIC / VOLTIS POWER PRO</span>
                        <h2>
                            <span className="lm-word-mask">
                                <span className="lm-word">Real</span>
                            </span>{' '}
                            <span className="lm-word-mask">
                                <span className="lm-word">power.</span>
                            </span>
                            <br />
                            <span className="lm-word-mask">
                                <span className="lm-word"></span>
                            </span>
                            <em>
                                <span className="lm-word-mask">
                                    <span className="lm-word">Ready</span>
                                </span>{' '}
                                <span className="lm-word-mask">
                                    <span className="lm-word">to</span>
                                </span>{' '}
                                <span className="lm-word-mask">
                                    <span className="lm-word">move.</span>
                                </span>
                            </em>
                            <span className="lm-word-mask">
                                <span className="lm-word"></span>
                            </span>
                        </h2>
                        <p>
                            Power without interruption. An integrated cable and a considered form keep your
                            everyday essentials connected.
                        </p>
                        <Link href="/loomic/voltis-power-pro" className="lm-link">
                            Discover Voltis Power Pro <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </div>
                <div className="lm-voltis-details">
                    {[1, 2, 3, 5].map((n, i) => (
                        <figure className="lm-reveal" key={n}>
                            <img
                                src={base + 'voltis-power-pro-' + n + '.webp'}
                                alt={
                                    [
                                        'Voltis Power Pro front view',
                                        'Voltis Power Pro slim side profile',
                                        'Voltis Power Pro rear view',
                                        'Voltis Power Pro charging a laptop',
                                    ][i]
                                }
                                loading="lazy"
                            />
                            <figcaption>
                                <span>0{i + 1}</span>
                                {['The silhouette', 'The profile', 'The finish', 'Power in motion'][i]}
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </section>
            <section className="lm-precision-section" id="precision-pro">
                <div className="lm-real-shot lm-precision-clean">
                    <div className="lm-precision-heading">
                        <span className="lm-kicker">LOOMIC PRECISION PRO</span>
                        <LoomicType text="PRECISION" />
                        <div className="lm-precision-rule">
                            <i />
                        </div>
                    </div>
                    <div className="lm-real-copy">
                        <span className="lm-kicker">UNORGANIZED WORKSPACE → PRECISION</span>
                        <h2>
                            Built around
                            <br />
                            <em>your performance.</em>
                        </h2>
                        <p>
                            Built around your performance. Bring order to your workspace with a keyboard and mouse
                            pairing for work and creativity.
                        </p>
                        <Link href="/loomic/precision-pro" className="lm-link">
                            Discover Precision Pro <ArrowUpRight size={18} />
                        </Link>
                    </div>
                    <img src={base + 'precision-pro-3.webp'} alt="Loomic Precision Pro keyboard and mouse" />
                    <span className="lm-precision-caption">DESIGNED AROUND YOUR FLOW / KEYBOARD + MOUSE</span>
                </div>
                <div className="lm-precision-details">
                    <figure className="lm-reveal">
                        <img
                            src={base + 'precision-pro-1.webp'}
                            alt="Precision Pro keyboard and mouse top view"
                            loading="lazy"
                        />
                        <figcaption>Everything in its place.</figcaption>
                    </figure>
                    <figure className="lm-reveal">
                        <img
                            src={base + 'precision-pro-2.webp'}
                            alt="Precision Pro keyboard profile"
                            loading="lazy"
                        />
                        <figcaption>The details make the difference.</figcaption>
                    </figure>
                </div>
                <div className="lm-precision-life">
                    {[
                        ['precision-studio.jpg', 'Precision Pro keyboard and mouse studio image'],
                        ['precision-workspace.jpg', 'Precision Pro desk setup'],
                        ['precision-carry.jpg', 'Precision Pro keyboard and mouse alongside a bag and laptop'],
                    ].map(([img, alt]) => (
                        <figure className="lm-reveal" key={img}>
                            <img src={base + img} alt={alt} loading="lazy" />
                        </figure>
                    ))}
                </div>
            </section>
            <section className="lm-recliner-section" id="recliner">
                <div className="lm-real-shot">
                    <div className="lm-power-orb" />
                    <span className="lm-real-ghost" aria-hidden="true">
                        UNWIND
                    </span>
                    <div className="lm-real-copy lm-reveal">
                        <span className="lm-kicker">ERGONA</span>
                        <h2>
                            Make time
                            <br />
                            <em>to settle in.</em>
                        </h2>
                        <p>
                            Performance starts with comfort. A reclining chair with stitched upholstery and an
                            extended footrest—made for the way you settle in.
                        </p>
                        <Link href="/loomic/recliner" className="lm-link">
                            Explore reclining comfort <ArrowUpRight size={18} />
                        </Link>
                    </div>
                    <img
                        src={base + 'recliner-front.webp'}
                        alt="Loomic black reclining chair with cushion"
                        loading="lazy"
                    />
                </div>
                <div className="lm-recliner-wide lm-real-shot">
                    <span className="lm-kicker">ERGONA / PERFORMANCE STARTS WITH COMFORT</span>
                    <h3 className="lm-reveal">
                        Lean back.
                        <br />
                        <em>Let the day slow down.</em>
                    </h3>
                    <img
                        src={base + 'recliner-reclined.webp'}
                        alt="Loomic chair reclined with footrest extended"
                        loading="lazy"
                    />
                </div>
            </section>
            <figure className="lm-desk-editorial lm-reveal">
                <div className="lm-desk-light" aria-hidden="true" />
                <div className="lm-desk-scan" aria-hidden="true" />
                <img
                    src={base + 'desk-rgb-studio.webp'}
                    alt="Loomic gaming desk with RGB lighting in a dark studio"
                    loading="lazy"
                />
                <figcaption>
                    <span className="lm-kicker">PRECISION / BUILT AROUND YOUR PERFORMANCE</span>
                    <h2>
                        <span className="lm-motion-mask">
                            <span className="lm-motion-line">Set the scene</span>
                        </span>
                        <span className="lm-motion-mask">
                            <span className="lm-motion-line">for what’s next.</span>
                        </span>
                    </h2>
                    <a href="#productivity" className="lm-link">
                        Explore the desk <ArrowUpRight size={18} />
                    </a>
                </figcaption>
            </figure>
            <section className="lm-pulse-section" id="pulse-m">
                <div className="lm-real-shot">
                    <div className="lm-audio-halo" />
                    <span className="lm-real-ghost" aria-hidden="true">
                        LOOMIC PULSE PRO
                    </span>
                    <div className="lm-real-copy lm-reveal">
                        <span className="lm-kicker">LOOMIC PULSE PRO</span>
                        <h2>
                            Hear
                            <br />
                            <em>what matters.</em>
                        </h2>
                        <p>
                            Hear what matters. Make room for your sound, from the first listen to the moments you
                            take for yourself.
                        </p>
                        <Link href="/loomic/pulse-m" className="lm-link">
                            Discover Loomic Pulse Pro <ArrowUpRight size={18} />
                        </Link>
                    </div>
                    <img src={base + 'pulse-m-3.webp'} alt="Loomic Pulse Pro open charging case with earbuds" />
                </div>
                <div className="lm-audio-detail-grid">
                    {[
                        [1, 'The case'],
                        [3, 'Ready to go'],
                        [4, 'The earbuds'],
                        [6, 'Every detail'],
                    ].map(([n, label]) => (
                        <figure className="lm-reveal" key={n}>
                            <img
                                src={base + 'pulse-m-' + n + '.webp'}
                                alt={'Loomic Pulse Pro — ' + label.toLowerCase()}
                                loading="lazy"
                            />
                            <figcaption>{label}</figcaption>
                        </figure>
                    ))}
                </div>
                <div className="lm-pulse-editorial">
                    <figure className="lm-reveal">
                        <img
                            src={base + 'pulse-m-life-1.jpg'}
                            alt="Loomic Pulse Pro earbuds in an orange studio campaign"
                            loading="lazy"
                        />
                        <figcaption>
                            <span>YOUR SOUND, YOUR SPACE</span>
                            <h3>
                                Take your
                                <br />
                                moment.
                            </h3>
                        </figcaption>
                    </figure>
                    <div>
                        {[
                            [7, 'Loomic Pulse Pro case and earbuds campaign image'],
                            [8, 'Loomic Pulse Pro charging case campaign image'],
                        ].map(([n, alt]) => (
                            <img key={n} src={base + 'pulse-m-life-' + n + '.jpg'} alt={alt} loading="lazy" />
                        ))}
                    </div>
                </div>
                <figure className="lm-pulse-travel lm-reveal">
                    <img
                        src={base + 'pulse-m-life-10.jpg'}
                        alt="Supplied Loomic Pulse Pro travel lifestyle photograph"
                        loading="lazy"
                    />
                    <figcaption>
                        <span>LOOMIC / EVERYDAY SOUND</span>
                        <h3>
                            A moment
                            <br />
                            of your own.
                        </h3>
                    </figcaption>
                </figure>
            </section>
            <section className="lm-speaker-section" id="speaker-501">
                <div className="lm-real-shot">
                    <div className="lm-scene-atmosphere" aria-hidden="true" />
                    <div className="lm-speaker-rings" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                    </div>
                    <div className="lm-real-copy lm-reveal">
                        <span className="lm-kicker">LOOMIC PULSE FLOWMAX</span>
                        <h2>
                            <span className="lm-word-mask">
                                <span className="lm-word">Bring</span>
                            </span>{' '}
                            <span className="lm-word-mask">
                                <span className="lm-word">the</span>
                            </span>
                            <br />
                            <span className="lm-word-mask">
                                <span className="lm-word"></span>
                            </span>
                            <em>
                                <span className="lm-word-mask">
                                    <span className="lm-word">room</span>
                                </span>{' '}
                                <span className="lm-word-mask">
                                    <span className="lm-word">together.</span>
                                </span>
                            </em>
                            <span className="lm-word-mask">
                                <span className="lm-word"></span>
                            </span>
                        </h2>
                        <p>
                            Hear what matters, together. A portable speaker, illuminated details and a microphone
                            bring sound and voice into your space.
                        </p>
                        <Link href="/loomic/501-pro" className="lm-link">
                            Discover 501 Pro <ArrowUpRight size={18} />
                        </Link>
                    </div>
                    <img
                        src={base + 'speaker-501-1.webp'}
                        alt="Loomic 501 Pro portable speaker"
                        loading="lazy"
                    />
                </div>
                <div className="lm-speaker-details">
                    {[
                        [2, 'Front view'],
                        [3, 'Illuminated side'],
                        [4, 'Rear detail'],
                        [5, 'Top controls'],
                    ].map(([n, label]) => (
                        <figure className="lm-reveal" key={n}>
                            <img
                                src={base + 'speaker-501-' + n + '.webp'}
                                alt={'501 Pro ' + label.toLowerCase()}
                                loading="lazy"
                            />
                            <figcaption>{label}</figcaption>
                        </figure>
                    ))}
                </div>
                <div className="lm-speaker-kit">
                    <div className="lm-reveal">
                        <span className="lm-kicker">THE COMPLETE PICTURE</span>
                        <h3>
                            Make room
                            <br />
                            for your voice.
                        </h3>
                        <Link href="/loomic/speaker-microphone" className="lm-link">
                            Ask about the speaker set <ArrowUpRight size={18} />
                        </Link>
                    </div>
                    <img
                        src={base + 'speaker-mic-kit-cutout.webp'}
                        alt="Supplied Loomic speaker, microphone and remote product image"
                        loading="lazy"
                    />
                </div>
                <div className="lm-speaker-kit-views">
                    <img
                        src={base + 'speaker-mic-front-cutout.webp'}
                        alt="Speaker and microphone front product view"
                        loading="lazy"
                    />
                    <img
                        src={base + 'speaker-mic-angle-cutout.webp'}
                        alt="Speaker and microphone angled product view"
                        loading="lazy"
                    />
                </div>
            </section>
            <section className="lm-power-cinema" aria-label="Loomic charger in focus">
                <div className="lm-power-cinema-stage">
                    <div className="lm-power-cinema-light" />
                    <div className="lm-power-cinema-orbit" />
                    <span className="lm-power-cinema-label">LOOMIC / POWER, IN FOCUS</span>
                    <div className="lm-power-cinema-caption">
                        <h2>
                            Closer.
                            <br />
                            <em>To every detail.</em>
                        </h2>
                        <p>SCROLL TO TAKE A CLOSER LOOK</p>
                    </div>
                    <img
                        className="lm-power-cinema-main"
                        src={base + 'charger-140-2.webp'}
                        alt="Loomic display charger"
                    />
                    <img
                        className="lm-power-cinema-detail"
                        src={base + 'charger-140-3.webp'}
                        alt="Close-up of Loomic charger connections"
                    />
                    <span className="lm-power-cinema-note">THE FORM. THE FINISH. THE CONNECTION.</span>
                </div>
            </section>
            <section className="lm-charging-range" id="charging">
                <div className="lm-real-shot">
                    <div className="lm-scene-atmosphere" aria-hidden="true" />
                    <span className="lm-real-ghost" aria-hidden="true">
                        140W
                    </span>
                    <div className="lm-real-copy lm-reveal">
                        <span className="lm-kicker">VOLTIS / GanVoltis 140W</span>
                        <h2>
                            <span className="lm-word-mask">
                                <span className="lm-word">Power</span>
                            </span>{' '}
                            <span className="lm-word-mask">
                                <span className="lm-word">with</span>
                            </span>
                            <br />
                            <span className="lm-word-mask">
                                <span className="lm-word"></span>
                            </span>
                            <em>
                                <span className="lm-word-mask">
                                    <span className="lm-word">a</span>
                                </span>{' '}
                                <span className="lm-word-mask">
                                    <span className="lm-word">clear</span>
                                </span>{' '}
                                <span className="lm-word-mask">
                                    <span className="lm-word">view.</span>
                                </span>
                            </em>
                            <span className="lm-word-mask">
                                <span className="lm-word"></span>
                            </span>
                        </h2>
                        <p>
                            Power without interruption. Keep the display and connections in clear view with the
                            Loomic 140W charger.
                        </p>
                        <Link href="/loomic/140w-charger" className="lm-link">
                            Explore the 140W charger <ArrowUpRight size={18} />
                        </Link>
                    </div>
                    <img
                        src={base + 'charger-140-2.webp'}
                        alt="Loomic 140W charger with display and multiple ports"
                    />
                </div>
                <div className="lm-charger-angles">
                    {[1, 3, 4].map((n, i) => (
                        <figure className="lm-reveal" key={n}>
                            <img
                                src={base + 'charger-140-' + n + '.webp'}
                                alt={
                                    ['140W charger display view', '140W charger port view', '140W charger rear view'][
                                    i
                                    ]
                                }
                                loading="lazy"
                            />
                            <figcaption>{['The display', 'The connections', 'The finish'][i]}</figcaption>
                        </figure>
                    ))}
                </div>
                <div className="lm-charger-display">
                    <div className="lm-reveal">
                        <span className="lm-kicker">A DIFFERENT SIDE OF POWER</span>
                        <h3 className="lm-color-heading">
                            <span>Small details.</span>
                            <br />
                            <em>More character.</em>
                        </h3>
                        <p>
                            A clear view of your charging essentials. Considered details bring power into your
                            everyday setup.
                        </p>
                        <Link href="/loomic/140w-charger" className="lm-link">
                            Discover the details <ArrowUpRight size={18} />
                        </Link>
                    </div>
                    <figure className="lm-hand-editorial">
                        <div className="lm-hand-arch" aria-hidden="true" />
                        <span className="lm-hand-overline">LOOMIC / THE DISPLAY EDIT</span>
                        <div className="lm-hand-image">
                            <img
                                src={base + 'charger-display-hand-cutout.webp'}
                                alt="Loomic charger display shown in hand"
                                loading="lazy"
                            />
                        </div>
                        <figcaption>
                            <span>
                                Small detail.
                                <br />
                                <strong>Big personality.</strong>
                            </span>
                            <i>01 / CLOSE UP</i>
                        </figcaption>
                    </figure>
                </div>
            </section>
            <section className="lm-charger-65">
                <div className="lm-reveal">
                    <span className="lm-kicker">VOLTIS / 65W CHARGING</span>
                    <h2>
                        A daily essential.
                        <br />
                        <em>Two expressions.</em>
                    </h2>
                </div>
                <div className="lm-charger-colorways">
                    {[
                        ['charger-65-white.webp', 'White'],
                        ['charger-65-grey.webp', 'Grey'],
                    ].map(([img, color]) => (
                        <article className="lm-reveal" key={color}>
                            <img
                                src={base + img}
                                alt={'Loomic 65W charger in ' + color.toLowerCase()}
                                loading="lazy"
                            />
                            <span>65W / {color}</span>
                            <Link href={'/loomic/65w-charger'}>
                                Enquire <ArrowUpRight size={16} />
                            </Link>
                        </article>
                    ))}
                </div>
                <div className="lm-charger-details">
                    <img src={base + 'charger-65-side.webp'} alt="65W charger side profile" loading="lazy" />
                    <img src={base + 'charger-65-back.webp'} alt="65W charger plug detail" loading="lazy" />
                </div>
                <div className="lm-charger-lifestyle">
                    <img
                        src={base + 'charger-65-life-cutout.webp'}
                        alt="Loomic 65W charger held in hand"
                        loading="lazy"
                    />
                    <div className="lm-device-world">
                        <div className="lm-device-orbit" />
                        <span className="lm-kicker">YOUR EVERYDAY / CONNECTED</span>
                        <img src={base + 'charger-65-white.webp'} alt="Loomic 65W charger" loading="lazy" />
                        {[
                            [Laptop, 'Work'],
                            [Smartphone, 'On the move'],
                            [Headphones, 'Your sound'],
                            [Watch, 'Everyday'],
                        ].map(([Icon, label], i) => (
                            <span className={'lm-device-node lm-device-node-' + i} key={label}>
                                <Icon size={24} />
                                <small>{label}</small>
                            </span>
                        ))}
                        <p>
                            One place to explore
                            <br />
                            <strong>your charging essentials.</strong>
                        </p>
                    </div>
                </div>
            </section>
            <section className="lm-charger-45">
                <div className="lm-real-shot">
                    <div className="lm-real-copy lm-reveal">
                        <span className="lm-kicker">VOLTIS / Ganvoltis 45W</span>
                        <h2>
                            Less to carry.
                            <br />
                            <em>More to your day.</em>
                        </h2>
                        <p>Power without interruption. Explore the U45 charging range in black and white.</p>
                        <Link href="/loomic/u45" className="lm-link">
                            Discover U45 <ArrowUpRight size={18} />
                        </Link>
                    </div>
                    <img
                        src={base + 'charger-45-pair.webp'}
                        alt="Loomic U45 black and white chargers"
                        loading="lazy"
                    />
                </div>
                <div className="lm-u45-gallery">
                    {[
                        ['charger-45-display.webp', 'U45 charger display view'],
                        ['charger-45-colors.webp', 'Black and white U45 chargers'],
                        ['charger-45-life.jpg', 'Loomic U45 charger in use'],
                    ].map(([img, alt]) => (
                        <figure className="lm-reveal" key={img}>
                            <img src={base + img} alt={alt} loading="lazy" />
                        </figure>
                    ))}
                </div>
            </section>

            <section className="lm-cable-edit" id="cable-edit">
                <div className="lm-reveal">
                    <span className="lm-kicker">VOLTIS CABLE</span>
                    <h2>
                        Details you
                        <br />
                        <em>can feel.</em>
                    </h2>
                </div>
                <div className="lm-cable-pair">
                    {[
                        ['cable-black-coil.webp', 'Black'],
                        ['cable-white-coil.webp', 'White'],
                    ].map(([img, name]) => (
                        <article className="lm-reveal" key={name}>
                            <img
                                src={base + img}
                                alt={'Loomic ' + name.toLowerCase() + ' cable'}
                                loading="lazy"
                            />
                            <span>{name} / LOOMIC ESSENTIALS</span>
                        </article>
                    ))}
                </div>
                <div className="lm-cable-macro">
                    {[
                        ['cable-black-tips.webp', 'Black connector detail'],
                        ['cable-white-tips.webp', 'White connector detail'],
                    ].map(([img, alt]) => (
                        <img key={img} src={base + img} alt={alt} loading="lazy" />
                    ))}
                </div>
                <div className="lm-cable-life">
                    {[
                        ['cable-studio.jpg', 'Loomic charging cable in use'],
                        ['cable-workspace.jpg', 'Cable connected to a laptop'],
                        ['cable-connection.jpg', 'Loomic cable connection detail'],
                        ['cable-material.jpg', 'Braided Loomic cable material'],
                    ].map(([img, alt]) => (
                        <figure className="lm-reveal" key={img}>
                            <img src={base + img} alt={alt} loading="lazy" />
                        </figure>
                    ))}
                </div>
            </section>
            <div id="essentials">
                {chapters.map(([cat, title, copy, img], i) => (
                    <section className={'lm-chapter lm-chapter-' + i} key={cat} id={cat.toLowerCase()}>
                        <div className="lm-chapter-stage">
                            <div className="lm-scene-grid" />
                            <div className="lm-scene-halo" />
                            {i === 0 && (
                                <div className="lm-comfort-echo" aria-hidden="true">
                                    <span>FEEL</span>
                                    <span>THE DIFFERENCE.</span>
                                </div>
                            )}
                            <div className="lm-scene-top">
                                <span>LOOMIC / {['ERGONA', 'PRECISION', 'PULSE', 'VOLTIS'][i]}</span>
                                <span>0{i + 1} — 04</span>
                            </div>
                            <div className="lm-chapter-copy lm-reveal">
                                <span className="lm-kicker">
                                    {
                                        [
                                            'MAKE YOURSELF COMFORTABLE',
                                            'ROOM FOR YOUR IDEAS',
                                            'TUNE INTO YOUR WORLD',
                                            'KEEP YOUR DAY MOVING',
                                        ][i]
                                    }
                                </span>
                                <h2>
                                    {title.split('\n').map((t, j) => (
                                        <span className="lm-line-mask" key={j}>
                                            <span className="lm-heading-line">{t}</span>
                                        </span>
                                    ))}
                                </h2>
                                <p>{copy}</p>
                                <Link
                                    className="lm-link"
                                    href={
                                        '/loomic/' +
                                        ({
                                            COMFORT: 'comfort',
                                            PRODUCTIVITY: 'desk',
                                            SOUND: 'headphones',
                                            POWER: 'cable',
                                        }[cat] || cat.toLowerCase())
                                    }
                                >
                                    Discover {['Ergona', 'Precision', 'Pulse', 'Voltis'][i]}{' '}
                                    <ArrowUpRight size={18} />
                                </Link>
                            </div>
                            <div className={'lm-product' + (i === 3 ? ' lm-power-still-life' : '')}>
                                {i === 0 && <span className="lm-chair-ground" aria-hidden="true" />}
                                {i === 0 ? (
                                    <LoomicChair />
                                ) : (
                                    <img src={base + img + '-cutout.webp'} alt={'Loomic ' + cat.toLowerCase()} />
                                )}
                                {i === 3 && (
                                    <span className="lm-power-image-label">
                                        THE CONNECTION <i>MACRO / 01</i>
                                    </span>
                                )}
                            </div>
                            <div className="lm-scene-word" aria-hidden="true">
                                {['ERGONA', 'PRECISION', 'PULSE', 'VOLTIS'][i]}
                            </div>
                            <div className="lm-chapter-bottom">
                                <span>
                                    {i === 0
                                        ? 'COMFORT, IN MOTION'
                                        : i === 1
                                            ? 'A SPACE THAT WORKS FOR YOU'
                                            : i === 2
                                                ? 'YOUR SOUND. YOUR MOMENT.'
                                                : 'BUILT TO CHARGE. REINFORCED TO LAST.'}
                                </span>
                                <div className="lm-chapter-meter">
                                    <i />
                                </div>
                                <ArrowDown size={18} />
                            </div>
                        </div>
                    </section>
                ))}
            </div>

            <footer className="lm-footer">
                <div className="lm-footer-top lm-reveal">
                    <span className="lm-kicker">LOOMIC / INFINITE INNOVATION</span>
                    <h2>
                        One ecosystem.
                        <br />
                        Fewer compromises.
                    </h2>
                    <Link href="/contact">
                        Let’s talk Loomic <ArrowUpRight />
                    </Link>
                </div>
                <div className="lm-footer-links">
                    <Link href="/" aria-label="Back to Abstergo">
                        <img className="lm-footer-abstergo" src="/logo-white.png" alt="Abstergo Technology" />
                    </Link>
                    <p>Voltis / Pulse / Precision / Ergona</p>
                    <a href="#" aria-label="Back to top">
                        <ArrowUp />
                    </a>
                </div>
                <img className="lm-footer-logo" src={base + 'logo.svg'} alt="Loomic" />
                <div className="lm-legal">
                    <span>© {new Date().getFullYear()} Abstergo Technology</span>
                    <span>Infinite Innovation.</span>
                </div>
            </footer>
        </main>
    );
}
