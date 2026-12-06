import Reveal from './Reveal.jsx';
import { COMPANY, LINKS } from '../config';
import { WhatsApp } from './Icons.jsx';

const points = [
  ['📍', 'Based in Multan', 'We can meet you in person in Multan, and work online with clients anywhere in Pakistan.'],
  ['💬', 'Talk to the developer', 'No middlemen. The person you talk to on WhatsApp is the one building your site.'],
  ['🗣️', 'Urdu or English', 'Explain what you need in whichever language you are comfortable with.'],
  ['🤝', 'Support after launch', 'Need a change later? Message us and we will sort it out.'],
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal direction="right">
          <span className="eyebrow">About NexaGrow</span>
          <h2 className="about-h">A Multan web studio that <span className="gradient-text">builds real systems</span></h2>
          <p className="about-p">
            NexaGrow was started by <b>Aamash Aziz</b>, a full-stack developer from Multan studying Computer Science at
            FAST-NUCES. Before NexaGrow he worked as a full-stack developer intern at Vision Giants in Multan.
          </p>
          <p className="about-p">
            We have built a management system for a school group with four campuses, a full e-commerce store with its own
            admin dashboard, and a cash-on-delivery shop selling across Pakistan. Now we build the same quality of work for
            your business.
          </p>
          <a className="btn btn-primary" href={LINKS.whatsapp} target="_blank" rel="noreferrer">
            <WhatsApp width="20" height="20" /> Talk on WhatsApp · {COMPANY.whatsappDisplay}
          </a>
        </Reveal>
        <div className="about-points">
          {points.map(([ico, t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="why">
              <div className="why-ico" aria-hidden="true" style={{ fontSize: '1.4rem' }}>{ico}</div>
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
