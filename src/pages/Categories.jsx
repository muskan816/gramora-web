import React from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal.js';
import { FruitIcon, VegetableIcon, GrainIcon, DryFruitIcon, DairyIcon, InboxIcon } from '../components/Icons.jsx';

const CATEGORY_DETAILS = [
  {
    Icon: FruitIcon,
    eyebrow: '01 — Fruits',
    title: 'Seasonal, crated, sold fresh.',
    body: 'Apples, bananas, citrus, melons and whatever\u2019s in season locally — sourced in crate lots rather than picked piece by piece, so pricing per kilo stays close to mandi rate.',
    units: ['2 kg crate', '5 kg crate', '10 kg crate'],
    reverse: false,
  },
  {
    Icon: VegetableIcon,
    eyebrow: '02 — Vegetables',
    title: 'The daily-use staples, in bulk.',
    body: 'Onions, potatoes, tomatoes, leafy greens and other everyday vegetables — the ones a kitchen goes through fastest, packed in quantities that mean fewer restocks.',
    units: ['3 kg crate', '8 kg crate', '15 kg crate'],
    reverse: true,
  },
  {
    Icon: GrainIcon,
    eyebrow: '03 — Grains',
    title: 'Rice, wheat, millets, pulses — by the sack.',
    body: 'The category bulk buying was built for. Sold in sealed sacks with weight stamped on the outside, sourced directly from mill and mandi partners.',
    units: ['5 kg sack', '10 kg sack', '25 kg sack'],
    reverse: false,
  },
  {
    Icon: DryFruitIcon,
    eyebrow: '04 — Dry Fruits',
    title: 'Almonds, cashews, raisins, dates.',
    body: 'Priced by the kilo like everything else here — no boutique small tins, just the quantities a household actually uses across festival season and everyday cooking.',
    units: ['500 g pack', '1 kg pack', '5 kg pack'],
    reverse: true,
  },
  {
    Icon: DairyIcon,
    eyebrow: '05 — Dairy',
    title: 'Milk, curd, paneer, ghee — on a standing schedule.',
    body: 'The category that most needs a delivery window rather than a one-off order. Set a recurring slot and it arrives the same way every time.',
    units: ['500 ml – 5 L', 'By the case', 'Weekly standing order'],
    reverse: false,
  },
];

export const Categories = React.memo(function Categories() {
  const containerRef = useReveal();

  return (
    <div ref={containerRef}>
      <section className="page-hero">
        <div className="container reveal">
          <span className="eyebrow">The full stock list</span>
          <h1>Five categories, priced by weight.</h1>
          <p>Everything below ships in bulk units — this is what shows up on your order, not single items priced one by one.</p>
        </div>
      </section>

      <section>
        <div className="container">
          {CATEGORY_DETAILS.map((cat) => (
            <div className={`cat-detail reveal${cat.reverse ? ' reverse' : ''}`} key={cat.eyebrow}>
              <div className="cat-visual">
                <cat.Icon className="" />
              </div>
              <div className="cat-text">
                <span className="eyebrow">{cat.eyebrow}</span>
                <h2>{cat.title}</h2>
                <p>{cat.body}</p>
                <div className="cat-units">
                  {cat.units.map((unit) => (
                    <span key={unit}>{unit}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-paper">
        <div className="container">
          <div className="cta-banner reveal" style={{ background: 'var(--forest-deep)' }}>
            <div>
              <span className="eyebrow">Ready to plan an order?</span>
              <h2>Ordering happens in the Gramvigo app.</h2>
              <p>This page is just the catalogue — quantities, delivery scheduling and checkout live in the app once it&apos;s live.</p>
            </div>
            <div className="cta-actions">
              <Link to="/contact" className="store-btn">
                <InboxIcon />
                Ask us a question
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
});
