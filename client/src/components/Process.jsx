import Reveal from './Reveal.jsx';
import { Bolt, Shield, Phone2, Search, Support, Palette } from './Icons.jsx';

const steps = [
  ['01', 'Discover', 'We learn about your business, goals and audience, then agree on scope and timeline.'],
  ['02', 'Design', 'Modern, on-brand layouts and prototypes you approve before any code is written.'],
  ['03', 'Develop', 'Clean, scalable code with React and Node.js, tested on every screen size.'],
  ['04', 'Launch & Grow', 'We deploy, optimize for speed and SEO, and stay on hand as you grow.'],
];

const why = [
  [Bolt, 'Blazing performance', 'Optimized builds that load fast and rank better.'],
  [Phone2, 'Mobile-first design', 'Pixel-perfect on phones, tablets and desktops.'],
  [Shield, 'Secure by default', 'Best-practice authentication and data protection.'],
  [Search, 'SEO-ready', 'Semantic structure and meta setup to get found on Google.'],
  [Palette, 'Unique design', 'Custom interfaces, not recycled templates.'],
  [Support, 'Friendly support', 'Quick replies on WhatsApp, before and after launch.'],
];

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">How We Work</span>
          <h2>A simple process that <span className="gradient-text">delivers</span></h2>
          <p>Clear steps, honest communication and no surprises from idea to launch.</p>
        </Reveal>
        <div className="process">
          {steps.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 0.12} className="p-step">
              <div className="p-num">{n}</div>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
        <div className="why-grid">
          {why.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="why">
              <div className="why-ico"><Icon width="24" height="24" /></div>
              <div>
                <h4>{t}</h4>
                <p>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
