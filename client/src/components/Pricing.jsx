import Reveal from './Reveal.jsx';
import { waLink } from '../config';
import { WhatsApp } from './Icons.jsx';

// Edit prices and features here.
const plans = [
  {
    name: 'Starter Website',
    price: 'Rs 10,000',
    note: 'one-time',
    for: 'For shops, clinics, salons and small businesses',
    features: [
      'Up to 5 pages',
      'Works perfectly on mobile',
      'WhatsApp button & Google Maps location',
      'Contact form',
      'Basic Google SEO',
      'Ready in about 7 days',
    ],
    cta: 'Get Starter',
  },
  {
    name: 'Business Website',
    price: 'Rs 25,000',
    note: 'one-time',
    for: 'For businesses that want to grow online',
    popular: true,
    features: [
      'Up to 10 pages',
      'Admin panel to update content yourself',
      'Google Business Profile setup',
      'Speed & SEO optimisation',
      'Online booking or order form',
      '1 month of free support',
    ],
    cta: 'Get Business',
  },
  {
    name: 'School / Custom System',
    price: 'Rs 50,000',
    note: 'starting from',
    for: 'For schools, academies and custom business software',
    features: [
      'Admin, principal, teacher & student logins',
      'Attendance, marks & results',
      'Fee records & reports',
      'Campus, events & announcements',
      'Built around how you work',
      'Training for your staff',
    ],
    cta: 'Get a Quote',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Packages</span>
          <h2>Simple, <span className="gradient-text">clear pricing</span></h2>
          <p>No hidden charges. You know the price before we start.</p>
        </Reveal>
        <div className="price-grid">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1} direction="zoom" className={`price ${p.popular ? 'popular' : ''}`}>
              {p.popular && <span className="price-tag">Most popular</span>}
              <h3>{p.name}</h3>
              <p className="price-for">{p.for}</p>
              <div className="price-amt">
                {p.note === 'starting from' && <small>from </small>}
                <b>{p.price}</b>
                {p.note === 'one-time' && <small> one-time</small>}
              </div>
              <ul>
                {p.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <a
                className={`btn ${p.popular ? 'btn-primary' : 'btn-ghost'}`}
                href={waLink(`Hi NexaGrow! I'm interested in the ${p.name} package (${p.price}).`)}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsApp width="18" height="18" /> {p.cta}
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal className="price-extra">
          <span>🛒 Online store: <b>from Rs 30,000</b></span>
          <span>🌐 Domain, hosting & updates: <b>Rs 3,000 / month</b> (optional)</span>
          <span>💳 50% to start, 50% when your site goes live</span>
        </Reveal>
      </div>
    </section>
  );
}
