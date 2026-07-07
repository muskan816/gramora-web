import React from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal.js';
import { TornDivider } from '../components/TornDivider.jsx';
import { Stamp } from '../components/Stamp.jsx';
import {
  FruitIcon,
  VegetableIcon,
  GrainIcon,
  DryFruitIcon,
  DairyIcon,
  SourceIcon,
  ScaleIcon,
  HouseIcon,
  TagIcon,
  PhoneDeviceIcon,
} from '../components/Icons.jsx';

const CATEGORIES = [
  { Icon: FruitIcon, name: 'Fruits', desc: 'Seasonal fruit sourced fresh and sold in crate-sized lots.', unit: '2–10 kg crates' },
  { Icon: VegetableIcon, name: 'Vegetables', desc: 'Daily-use produce packed in bulk so you restock less often.', unit: '3–15 kg crates' },
  { Icon: GrainIcon, name: 'Grains', desc: 'Rice, wheat, millets and pulses, sold by the sack.', unit: '5–25 kg sacks' },
  { Icon: DryFruitIcon, name: 'Dry Fruits', desc: 'Almonds, cashews, raisins and more, priced by the kilo.', unit: '500 g–5 kg packs' },
  { Icon: DairyIcon, name: 'Dairy', desc: 'Milk, paneer, ghee and curd, delivered on a standing schedule.', unit: 'By the case or crate' },
];

const LEDGER_STEPS = [
  {
    num: '01',
    title: 'Pick your bulk order',
    body: 'Sacks of grain, crates of produce, dairy by the case, dry fruits by the kilo. Order the quantities a household or small kitchen actually goes through.',
  },
  {
    num: '02',
    title: 'Choose a delivery window',
    body: 'Morning, evening, or a standing weekly slot — set a time that fits your kitchen instead of waiting in for an unscheduled drop.',
  },
  {
    num: '03',
    title: 'It shows up, weighed and packed',
    body: 'No last-minute scramble to the mandi. Everything arrives measured, sealed, and ready to store.',
  },
];

const TRUST_ITEMS = [
  { Icon: SourceIcon, title: 'Direct from source', body: 'Sourced through mandi and farm partners, not resold through extra layers of markup.' },
  { Icon: ScaleIcon, title: 'Weighed, not eyeballed', body: 'Every sack and crate is measured before it leaves the warehouse — what you order is what arrives.' },
  { Icon: HouseIcon, title: 'Built for real kitchens', body: 'Quantities sized for households and small kitchens, not restaurants or retailers.' },
  { Icon: TagIcon, title: 'Transparent bulk pricing', body: 'Prices shown per kilo and per sack up front — no hidden per-item markup to work out later.' },
];

export const Home = React.memo(function Home() {
  const containerRef = useReveal();

  return (
    <div ref={containerRef}>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="reveal">
            <span className="eyebrow">Wholesale, not retail</span>
            <h1>
              Buy grain by the <em>sack</em>,<br />not the scoop.
            </h1>
            <p className="hero-sub">
              Gramora brings wholesale-grade fruits, vegetables, grains, dry fruits and dairy to your door — in
              bulk, on a delivery window that fits your kitchen.
            </p>
            <div className="hero-ctas">
              <Link to="/categories" className="btn btn-primary">See categories</Link>
              <Link to="/#download" className="btn btn-outline">Get the app</Link>
            </div>
            <div className="hero-badges">
              <span><strong>5</strong>&nbsp;core categories</span>
              <span><strong>Weighed</strong>&nbsp;not eyeballed</span>
              <span><strong>Scheduled</strong>&nbsp;delivery windows</span>
            </div>
          </div>
          <div className="reveal" style={{ position: 'relative' }}>
            <HeroIllustration />
          </div>
        </div>
      </section>

      <TornDivider />

      {/* HOW IT WORKS */}
      <section className="bg-paper">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">How it works</span>
            <h2>Three steps, same as any good mandi run.</h2>
            <p>Except you don&apos;t have to go anywhere, and someone else does the weighing.</p>
          </div>
          <div className="ledger">
            {LEDGER_STEPS.map((step) => (
              <div className="ledger-row reveal" key={step.num}>
                <span className="ledger-num">{step.num}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES SHOWCASE */}
      <section>
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">What you can order</span>
            <h2>Five categories, wholesale quantities.</h2>
            <p>Everything a kitchen restocks on a cycle — not single items, but the amounts you&apos;d actually plan a month around.</p>
          </div>
          <div className="crate-grid">
            {CATEGORIES.map(({ Icon, name, desc, unit }) => (
              <div className="crate reveal" key={name}>
                <Icon />
                <h3>{name}</h3>
                <p>{desc}</p>
                <span className="crate-unit">{unit}</span>
              </div>
            ))}
            <div
              className="crate reveal"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'flex-start',
                background: 'transparent',
                borderStyle: 'dashed',
              }}
            >
              <p style={{ color: 'var(--forest-deep)', fontWeight: 600, fontSize: '1.05rem' }}>
                See full pricing and unit sizes for every category.
              </p>
              <Link to="/categories" className="btn-ghost" style={{ marginTop: '0.6rem' }}>
                Browse categories →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TornDivider flip />

      {/* WHY GRAMORA */}
      <section className="bg-paper">
        <div
          className="container"
          style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 'var(--space-5)', alignItems: 'center' }}
        >
          <div className="reveal" style={{ display: 'flex', justifyContent: 'center' }}>
            <Stamp variant="rust" />
          </div>
          <div>
            <div className="section-head reveal" style={{ marginBottom: 'var(--space-3)' }}>
              <span className="eyebrow">Why Gramora</span>
              <h2>Wholesale trust, household scale.</h2>
            </div>
            <div className="trust-grid">
              {TRUST_ITEMS.map(({ Icon, title, body }) => (
                <div className="trust-item reveal" key={title}>
                  <Icon />
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DOWNLOAD CTA */}
      <section id="download">
        <div className="container">
          <div className="cta-banner reveal">
            <div>
              <span className="eyebrow">Coming to your pocket</span>
              <h2>Gramora, on your phone.</h2>
              <p>The app is where you&apos;ll actually place orders and manage delivery windows. This site is just the front counter.</p>
            </div>
            <div className="cta-actions">
              <a href="#" className="store-btn">
                <PhoneDeviceIcon />
                Notify me — iOS
              </a>
              <a href="#" className="store-btn">
                <PhoneDeviceIcon />
                Notify me — Android
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
});

const HeroIllustration = React.memo(function HeroIllustration() {
  return (
    <svg viewBox="0 0 480 460" style={{ width: '100%', height: 'auto' }} xmlns="http://www.w3.org/2000/svg">
      <rect x="60" y="220" width="150" height="180" rx="8" fill="#EFE6CE" stroke="#C7CBB8" strokeWidth="2" />
      <path d="M60 250 Q135 235 210 250" stroke="#C7CBB8" strokeWidth="2" fill="none" />
      <path d="M60 320 Q135 305 210 320" stroke="#C7CBB8" strokeWidth="2" fill="none" />
      <rect x="80" y="200" width="110" height="30" rx="15" fill="#1A3C2E" />

      <rect x="230" y="150" width="180" height="250" rx="8" fill="#F6EFDD" stroke="#1A3C2E" strokeWidth="2.5" />
      <path d="M230 190 Q320 172 410 190" stroke="#1A3C2E" strokeWidth="2" fill="none" opacity="0.4" />
      <path d="M230 280 Q320 262 410 280" stroke="#1A3C2E" strokeWidth="2" fill="none" opacity="0.4" />
      <rect x="255" y="120" width="130" height="34" rx="17" fill="#E8A020" />

      <g transform="translate(300 60) rotate(-8)">
        <path d="M0 12 L28 0 L58 22 L34 58 L4 46 Z" fill="#FBF7EC" stroke="#1A3C2E" strokeWidth="2" />
        <circle cx="16" cy="18" r="4" fill="#1A3C2E" />
        <text x="14" y="42" fontFamily="IBM Plex Mono, monospace" fontSize="11" fill="#1A3C2E">25kg</text>
      </g>

      <g transform="translate(30 40)">
        <rect x="0" y="60" width="140" height="90" rx="6" fill="none" stroke="#1A3C2E" strokeWidth="2.5" />
        <line x1="0" y1="90" x2="140" y2="90" stroke="#1A3C2E" strokeWidth="2" />
        <line x1="35" y1="60" x2="35" y2="150" stroke="#1A3C2E" strokeWidth="2" />
        <line x1="70" y1="60" x2="70" y2="150" stroke="#1A3C2E" strokeWidth="2" />
        <line x1="105" y1="60" x2="105" y2="150" stroke="#1A3C2E" strokeWidth="2" />
        <circle cx="17" cy="45" r="16" fill="#B4502A" />
        <circle cx="52" cy="38" r="14" fill="#E8A020" />
        <circle cx="87" cy="45" r="15" fill="#B4502A" />
        <circle cx="120" cy="40" r="13" fill="#E8A020" />
      </g>
    </svg>
  );
});
