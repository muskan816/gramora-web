import React from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal.js';
import { TornDivider } from '../components/TornDivider.jsx';
import { Stamp } from '../components/Stamp.jsx';

const VALUES = [
  { title: 'Real weight, every time', body: 'If we say 10 kg, it\u2019s 10 kg. Every order is weighed before it\u2019s sealed, not estimated.' },
  { title: 'Wholesale pricing, retail simplicity', body: 'Bulk prices without needing a trade license or a wholesaler relationship — just an order in the app.' },
  { title: 'Delivery on your terms', body: 'A schedule you set, not a driver who shows up whenever the queue clears.' },
  { title: 'Source over shine', body: 'We\u2019d rather work with a good farm partner than a good ad campaign.' },
];

export const About = React.memo(function About() {
  const containerRef = useReveal();

  return (
    <div ref={containerRef}>
      <section className="page-hero">
        <div className="container reveal">
          <span className="eyebrow">About Gramvigo</span>
          <h1>We got tired of the monthly mandi run.</h1>
          <p>
            Gramvigo started as a way to skip the physical trip to buy grain, produce and dairy in bulk — and turn
            it into something you can schedule from home.
          </p>
        </div>
      </section>

      <section>
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">The problem</span>
            <h2 style={{ marginTop: '0.6rem', fontSize: 'clamp(1.6rem,3vw,2.2rem)' }}>
              Bulk buying meant a whole Sunday.
            </h2>
            <p style={{ marginTop: 'var(--space-2)', color: 'var(--ink-soft)' }}>
              In most Indian households, stocking up on rice, wheat, pulses, and seasonal produce for the month
              means a trip to the mandi, haggling over weight, and hauling sacks home. It&apos;s a task that eats a
              morning and depends entirely on whoever has the time and the vehicle to do it.
            </p>
            <p style={{ marginTop: 'var(--space-2)', color: 'var(--ink-soft)' }}>
              Retail grocery apps solved this for small top-up shops — a few vegetables, a loaf of bread — but they
              price and pack for single households buying small, not for anyone trying to restock at wholesale
              quantities.
            </p>
          </div>
          <div className="reveal" style={{ display: 'flex', justifyContent: 'center' }}>
            <AboutIllustration />
          </div>
        </div>
      </section>

      <TornDivider />

      <section className="bg-paper">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">What we believe</span>
            <h2>A short list of things we&apos;re not willing to compromise on.</h2>
          </div>
          <div className="value-list">
            {VALUES.map((value) => (
              <div className="value-row reveal" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container" style={{ textAlign: 'center', maxWidth: 640 }}>
          <div className="reveal" style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-3)' }}>
            <Stamp variant="forest" size="sm" rotate={4} />
          </div>
          <h2 className="reveal" style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)' }}>
            Still a small team, still figuring it out in public.
          </h2>
          <p className="reveal" style={{ marginTop: 'var(--space-2)', color: 'var(--ink-soft)' }}>
            Gramvigo is early. We&apos;re building the app alongside the people who&apos;ll actually use it, one
            delivery window at a time.
          </p>
          <div className="reveal" style={{ marginTop: 'var(--space-3)' }}>
            <Link to="/contact" className="btn btn-primary">Get in touch</Link>
          </div>
        </div>
      </section>
    </div>
  );
});

const AboutIllustration = React.memo(function AboutIllustration() {
  return (
    <svg viewBox="0 0 320 320" style={{ width: '100%', maxWidth: 320 }} xmlns="http://www.w3.org/2000/svg">
      <circle cx="160" cy="160" r="150" fill="#EFE6CE" />
      <rect x="90" y="130" width="60" height="110" rx="6" fill="#F6EFDD" stroke="#1A3C2E" strokeWidth="2" />
      <path d="M90 155 Q120 145 150 155" stroke="#1A3C2E" strokeWidth="1.5" fill="none" opacity="0.5" />
      <rect x="170" y="90" width="70" height="150" rx="6" fill="#FBF7EC" stroke="#1A3C2E" strokeWidth="2.5" />
      <rect x="185" y="70" width="40" height="24" rx="12" fill="#E8A020" />
      <path d="M170 120 Q205 108 240 120" stroke="#1A3C2E" strokeWidth="1.5" fill="none" opacity="0.5" />
      <path d="M170 180 Q205 168 240 180" stroke="#1A3C2E" strokeWidth="1.5" fill="none" opacity="0.5" />
    </svg>
  );
});
