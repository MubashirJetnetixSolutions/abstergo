'use client';
import { motionQuery } from '../../lib/motion/preferences';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  Check,
  Monitor,
  Laptop,
  Server,
  Database,
  Printer,
  Zap,
  Settings2,
  Network,
  Users,
  RefreshCw,
  Briefcase,
  Layers,
  Cpu,
} from 'lucide-react';
import BrandShell, { BrandTitle } from './BrandShell';
import InquiryForm from './InquiryForm';
import BusinessHero from './BusinessHero';
import { businessCategories, businessChallenges } from '../../lib/content/website';
import styles from './BusinessExperience.module.css';

const services = [
  {
    icon: Laptop,
    tag: 'PEOPLE / PRODUCTIVITY',
    title: 'Equip people to do their best work.',
    copy: 'Employee devices selected around roles, daily applications and the way your team works.',
    detail: 'Everyday productivity · Mobility · Consistent setups',
    image: '/products/x1-carbon-gen13.png',
    alt: 'Lenovo ThinkPad business laptop',
  },
  {
    icon: Cpu,
    tag: 'SPECIALIST / PERFORMANCE',
    title: 'Give demanding work the right machine.',
    copy: 'Workstations chosen around professional software and demanding creative, engineering and technical workloads.',
    detail: 'Architecture · Engineering · Creation · 3D',
    image: '/products/dell-precision-7680-cutout.png',
    alt: 'Dell Precision professional workstation',
  },
  {
    icon: Network,
    tag: 'SYSTEMS / CONNECTION',
    title: 'Build the foundation for your next stage.',
    copy: 'Bring devices, connectivity and core systems into one considered technology plan.',
    detail: 'Connected systems · Deployment planning · Growth',
    diagram: true,
  },
  {
    icon: Server,
    tag: 'COMPUTE / INFRASTRUCTURE',
    title: 'Start with the workload. Build from there.',
    copy: 'Plan server equipment around your applications, users and operational requirements.',
    detail: 'Business applications · Compute · Scalability',
    diagram: true,
  },
  {
    icon: Database,
    tag: 'DATA / CONTINUITY',
    title: 'Make room for what matters.',
    copy: 'Explore storage and NAS around capacity, shared access and your data protection needs.',
    detail: 'Shared storage · Capacity planning · Backup needs',
    diagram: true,
  },
  {
    icon: Printer,
    tag: 'OFFICE / WORKFLOW',
    title: 'Keep everyday operations moving.',
    copy: 'Choose printing equipment around your document workflows, team size and office requirements.',
    detail: 'Office printing · Document workflows · Team needs',
    diagram: true,
  },
  {
    icon: Zap,
    tag: 'POWER / EVERYDAY ESSENTIALS',
    title: 'Complete the working environment.',
    copy: 'Power, precision and comfort essentials that support your people throughout the working day.',
    detail: 'Charging · Workspace essentials · Loomic',
    image: '/loomic/charger-140-2.webp',
    alt: 'Loomic charging essential',
  },
  {
    icon: Settings2,
    tag: 'SUPPORT / LIFECYCLE',
    title: 'Support the fleet beyond deployment.',
    copy: 'Plan maintenance and ongoing care around the equipment your organization depends on.',
    detail: 'Fleet review · Preventive care · Lasting support',
    image: '/products/x1-carbon-gen13.png',
    alt: 'Business laptop for fleet maintenance planning',
  },
];
const challenges = [
  {
    icon: Users,
    description: 'Build a consistent starting point for new employees.',
    needs: ['Team size & roles', 'Applications & working style', 'Deployment date'],
  },
  {
    icon: RefreshCw,
    description: 'Plan the next chapter for your existing equipment.',
    needs: ['Current fleet & age', 'Performance priorities', 'Replacement schedule'],
  },
  {
    icon: Server,
    description: 'Define the infrastructure around your business workloads.',
    needs: ['Applications & users', 'Existing infrastructure', 'Capacity & rollout needs'],
  },
  {
    icon: Database,
    description: 'Match your storage to the way your business uses data.',
    needs: ['Current & future capacity', 'Access & sharing needs', 'Backup requirements'],
  },
  {
    icon: Briefcase,
    description: 'Balance mobility, presentation and everyday performance.',
    needs: ['Travel & working style', 'Key applications', 'Device preferences'],
  },
  {
    icon: Cpu,
    description: 'Choose professional performance around specialist work.',
    needs: ['Software & workloads', 'Graphics & memory needs', 'Number of workstations'],
  },
  {
    icon: Layers,
    description: 'Bring clarity and consistency to employee technology.',
    needs: ['Employee profiles', 'Existing equipment', 'Standards & rollout plan'],
  },
];
function Infrastructure({ icon: Icon }) {
  return (
    <div className={styles.infrastructure} aria-hidden="true">
      <div className={styles.rack}>
        {[0, 1, 2].map((i) => (
          <div key={i}>
            <span />
            <i />
            <i />
            <b>AB / 0{i + 1}</b>
          </div>
        ))}
      </div>
      <div className={styles.systemLines} />
      <div className={styles.nodes}>
        <span>
          <Monitor size={27} />
        </span>
        <span>
          <Icon size={32} />
        </span>
        <span>
          <Database size={27} />
        </span>
      </div>
      <small>CONNECTED AROUND YOUR BUSINESS</small>
    </div>
  );
}
export default function BusinessExperience() {
  const root = useRef(null),
    [active, setActive] = useState(0),
    [challenge, setChallenge] = useState(0),
    [topic, setTopic] = useState('');
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    const selected = p.get('challenge') || p.get('service');
    if (selected) {
      setTopic(selected);
      const index = businessChallenges.indexOf(selected);
      if (index >= 0) setChallenge(index);
    }
  }, []);
  useEffect(() => {
    if (matchMedia(motionQuery('(prefers-reduced-motion: reduce)')).matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const statement = root.current.querySelector('[data-business-statement]');
      gsap.fromTo(
        statement.querySelectorAll('[data-statement-word]'),
        { color: '#cccccf' },
        {
          color: '#111214',
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: { trigger: statement, start: 'top 75%', end: 'bottom 40%', scrub: 0.8 },
        },
      );
      gsap.fromTo(
        '[data-marquee-track]',
        { xPercent: -12 },
        {
          xPercent: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-business-statement]',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          },
        },
      );
      gsap.fromTo(
        '[data-capability-item]',
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.07,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-capability-list]', start: 'top 85%' },
        },
      );
      gsap.fromTo(
        '[data-challenge-item]',
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-challenge-list]', start: 'top 86%' },
        },
      );
      gsap.fromTo(
        '[data-process-rail]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.' + styles.approachSteps,
            start: 'top 75%',
            end: 'bottom 65%',
            scrub: 1,
          },
        },
      );
      gsap.utils.toArray('[data-process-card]').forEach((card) =>
        gsap.fromTo(
          card,
          { y: 48, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: card, start: 'top 90%', end: 'top 60%', scrub: 0.6 },
          },
        ),
      );
      gsap.fromTo(
        '[data-brief-panel]',
        { y: 70 },
        {
          y: -15,
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-challenge-list]',
            start: 'top bottom',
            end: 'bottom center',
            scrub: 1.2,
          },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);
  const service = services[active],
    ActiveIcon = service.icon;
  const selectChallenge = (i) => {
    setChallenge(i);
    setTopic(businessChallenges[i]);
  };
  const prepare = (value) => {
    setTopic(value);
    document.getElementById('inquiry')?.scrollIntoView({
      behavior: matchMedia(motionQuery('(prefers-reduced-motion: reduce)')).matches
        ? 'auto'
        : 'smooth',
      block: 'start',
    });
  };
  return (
    <BrandShell>
      <div ref={root} className={styles.page}>
        <BusinessHero />
        <div className={styles.lifecycle} aria-label="Business technology lifecycle">
          {[
            ['01', 'Choose intelligently.'],
            ['02', 'Deploy with purpose.'],
            ['03', 'Maintain performance.'],
          ].map(([n, title]) => (
            <div key={n}>
              <span>{n}</span>
              <p>{title}</p>
              <ArrowRight size={19} />
            </div>
          ))}
        </div>
        <section className={styles.scrollStatement} data-business-statement>
          <span className={styles.eyebrow}>TECHNOLOGY IS ONLY THE BEGINNING.</span>
          <p>
            {[
              'The',
              'right',
              'technology.',
              'The',
              'right',
              'advice.',
              'A',
              'stronger',
              'business.',
            ].map((word, i) => (
              <span data-statement-word key={i}>
                {word}{' '}
              </span>
            ))}
          </p>
          <div className={styles.statementBottom}>
            <span>
              CHOSEN INTELLIGENTLY.
              <br />
              BUILT AROUND YOUR ORGANIZATION.
            </span>
            <ArrowDown size={30} />
          </div>
          <div className={styles.marquee} aria-hidden="true">
            <div data-marquee-track>
              PEOPLE <i>✳</i> SYSTEMS <i>✳</i> PERFORMANCE <i>✳</i> PEOPLE <i>✳</i> SYSTEMS{' '}
              <i>✳</i>
            </div>
          </div>
        </section>
        <section
          id="business-capabilities"
          className={styles.capabilities}
          aria-label="Business technology capabilities"
        >
          <div className={styles.sectionHead}>
            <div>
              <span className={styles.eyebrow}>THE COMPLETE BUSINESS PICTURE</span>
              <BrandTitle as="h2" className={styles.sectionTitle}>
                From people to infrastructure.
              </BrandTitle>
            </div>
            <p data-reveal>One considered approach to the technology your organization runs on.</p>
          </div>
          <div className={styles.serviceLayout}>
            <div
              className={styles.serviceList}
              data-capability-list
              aria-label="Business technology categories"
            >
              {businessCategories.map((name, i) => {
                const Icon = services[i].icon;
                return (
                  <button
                    data-capability-item
                    key={name}
                    type="button"
                    aria-pressed={active === i}
                    aria-controls="business-service-detail"
                    onClick={() => setActive(i)}
                    className={active === i ? styles.activeService : ''}
                  >
                    <span className={styles.serviceNumber}>{String(i + 1).padStart(2, '0')}</span>
                    <Icon size={19} />
                    <span>{name}</span>
                    <ArrowUpRight size={17} />
                  </button>
                );
              })}
            </div>
            <article
              className={styles.serviceDetail}
              id="business-service-detail"
              aria-live="polite"
            >
              <div className={styles.serviceArtwork} key={active}>
                {service.image ? (
                  <img src={service.image} alt={service.alt} loading="lazy" />
                ) : (
                  <Infrastructure icon={ActiveIcon} />
                )}
                <span>
                  <ActiveIcon size={14} />
                  {service.tag}
                </span>
              </div>
              <div className={styles.serviceContent}>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <span className={styles.serviceTags}>{service.detail}</span>
                <button
                  onClick={() => prepare(businessCategories[active])}
                  className={styles.textLink}
                >
                  Discuss {businessCategories[active].toLowerCase()} <ArrowUpRight size={17} />
                </button>
              </div>
            </article>
          </div>
        </section>
        <section id="challenges" className={styles.challenges}>
          <div className={styles.challengeIntro}>
            <span className={styles.eyebrow}>START WITH WHAT YOU NEED</span>
            <BrandTitle as="h2" className={styles.sectionTitle}>
              What challenge are you solving?
            </BrandTitle>
            <p data-reveal>Your goal comes first. Choose a challenge to shape the conversation.</p>
          </div>
          <div className={styles.challengeGrid}>
            <div className={styles.challengeOptions} data-challenge-list>
              {businessChallenges.map((name, i) => {
                const Icon = challenges[i].icon;
                return (
                  <button
                    data-challenge-item
                    key={name}
                    onClick={() => selectChallenge(i)}
                    aria-pressed={challenge === i}
                    className={challenge === i ? styles.selectedChallenge : ''}
                  >
                    <Icon size={20} />
                    <span>{name}</span>
                    <span className={styles.challengeCheck}>
                      {challenge === i ? <Check size={14} /> : <ArrowUpRight size={15} />}
                    </span>
                  </button>
                );
              })}
            </div>
            <aside data-brief-panel className={styles.brief} aria-live="polite">
              <div className={styles.briefTop}>
                <span>
                  <i /> YOUR STARTING POINT
                </span>
                <span>{String(challenge + 1).padStart(2, '0')} / 07</span>
              </div>
              <div key={challenge} className={styles.briefBody}>
                <h3>{businessChallenges[challenge]}</h3>
                <p>{challenges[challenge].description}</p>
                <span className={styles.briefLabel}>LET’S UNDERSTAND</span>
                <ul>
                  {challenges[challenge].needs.map((v) => (
                    <li key={v}>
                      <Check size={14} />
                      {v}
                    </li>
                  ))}
                </ul>
              </div>
              <button
                className={styles.primary}
                onClick={() => prepare(businessChallenges[challenge])}
              >
                Build my business brief{' '}
                <span>
                  <ArrowUpRight size={18} />
                </span>
              </button>
              <p className={styles.briefNote}>
                A focused conversation. A more considered solution.
              </p>
            </aside>
          </div>
        </section>
        <section className={styles.approach}>
          <div className={styles.processIntro}>
            <span className={styles.eyebrow}>MORE THAN AN EQUIPMENT ORDER</span>
            <h2 className={styles.processTitle}>
              <span>A partner through</span>
              <span>
                the lifecycle<span>.</span>
              </span>
            </h2>
            <p>Choose intelligently. Deploy with purpose. Keep your technology performing.</p>
            <div className={styles.processDiagram} aria-hidden="true">
              <div className={styles.processRing} />
              <span>
                <Network size={30} />
              </span>
              <i className={styles.processNodeOne}>01 / CHOOSE</i>
              <i className={styles.processNodeTwo}>02 / DEPLOY</i>
              <i className={styles.processNodeThree}>03 / MAINTAIN</i>
            </div>
            <a className={styles.textLink} href="#inquiry">
              Plan your next step <ArrowUpRight size={17} />
            </a>
          </div>
          <div className={styles.approachSteps}>
            <div className={styles.processRail} aria-hidden="true">
              <i data-process-rail />
            </div>
            {[
              [
                Cpu,
                '01',
                'Choose',
                'Define the people, applications and business priorities behind the equipment.',
                'YOUR NEEDS, UNDERSTOOD',
              ],
              [
                Layers,
                '02',
                'Deploy',
                'Plan consistent setups around your team, working environment and timeline.',
                'YOUR TEAM, EQUIPPED',
              ],
              [
                Settings2,
                '03',
                'Maintain',
                'Consider fleet care and ongoing support from the very beginning.',
                'YOUR PERFORMANCE, SUPPORTED',
              ],
            ].map(([Icon, n, title, copy, note]) => (
              <article key={title} data-process-card>
                <span>{n}</span>
                <div className={styles.processCardTop}>
                  <Icon size={24} />
                  <ArrowUpRight size={17} />
                </div>
                <h3>
                  {title}
                  <span>.</span>
                </h3>
                <p>{copy}</p>
                <small>{note}</small>
              </article>
            ))}
          </div>
        </section>
        <div className={styles.inquiry}>
          <InquiryForm business selectedService={topic} />
        </div>
      </div>
    </BrandShell>
  );
}
