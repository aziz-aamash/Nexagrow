import Reveal from './Reveal.jsx';
import { LINKS } from '../config';
import { WhatsApp } from './Icons.jsx';

export default function CTA() {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <Reveal direction="zoom" className="cta">
          <h2>Ready to get more clients <span className="gradient-text">online?</span></h2>
          <p>Message us on WhatsApp now and get a free consultation for your website or web app idea.</p>
          <a className="btn btn-primary" href={LINKS.whatsapp} target="_blank" rel="noreferrer">
            <WhatsApp width="22" height="22" /> Chat on WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}
