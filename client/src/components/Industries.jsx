import Reveal from './Reveal.jsx';
import { waLink } from '../config';

const list = [
  {
    icon: '🏫',
    title: 'Schools & Academies',
    text: 'A website parents trust, online admissions, and a management system for attendance, results, fees and staff.',
    proof: 'We built the system for Aziz Public Schools, four campuses in Multan.',
    color: '#22e6a8',
    msg: 'Hi NexaGrow! I run a school/academy and want a website or school system.',
  },
  {
    icon: '🩺',
    title: 'Clinics & Doctors',
    text: 'Show your doctors, timings and location, and let patients book appointments on WhatsApp.',
    color: '#22c8e8',
    msg: 'Hi NexaGrow! I want a website for my clinic.',
  },
  {
    icon: '🛍️',
    title: 'Shops & Online Stores',
    text: 'Cash-on-delivery stores with product pages and order forms that work on every phone.',
    color: '#2f7cf0',
    msg: 'Hi NexaGrow! I want an online store for my shop.',
  },
  {
    icon: '🍽️',
    title: 'Restaurants & Cafes',
    text: 'Your menu, photos and location online, plus WhatsApp ordering so customers can order in one tap.',
    color: '#7c2be8',
    msg: 'Hi NexaGrow! I want a website for my restaurant.',
  },
];

export default function Industries() {
  return (
    <section id="industries" className="section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Who We Help</span>
          <h2>Built for <span className="gradient-text">local businesses</span></h2>
          <p>We work with businesses in Multan and across Pakistan that want more customers to find them online.</p>
        </Reveal>
        <div className="ind-grid">
          {list.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08} className="ind" style={{ '--c': it.color }}>
              <div className="ind-ico" aria-hidden="true">{it.icon}</div>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              {it.proof && <div className="ind-proof">✓ {it.proof}</div>}
              <a className="ind-link" href={waLink(it.msg)} target="_blank" rel="noreferrer">Ask on WhatsApp →</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
