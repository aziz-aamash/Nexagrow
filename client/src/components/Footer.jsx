import { COMPANY, LINKS } from '../config';
import { Logo, Mail, WhatsApp, Instagram, TikTok } from './Icons.jsx';

export default function Footer() {
  const go = (id) => (e) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <footer className="footer">
      <div className="container">
        <div className="foot-grid">
          <div>
            <a href="#home" className="logo" onClick={go('home')}>
              <span className="logo-mark"><Logo /></span>
              <span>Nexa<span className="gradient-text">Grow</span></span>
            </a>
            <p>We design and build fast, modern websites and web apps that help businesses grow online.</p>
            <div className="socials">
              <a className="soc" href={LINKS.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsApp width="22" height="22" /></a>
              <a className="soc" href={LINKS.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram width="22" height="22" /></a>
              <a className="soc" href={LINKS.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><TikTok width="20" height="20" /></a>
              <a className="soc" href={LINKS.email} aria-label="Email"><Mail width="22" height="22" /></a>
            </div>
          </div>
          <div>
            <h5>Quick links</h5>
            <ul>
              {['services', 'process', 'projects', 'reviews', 'contact'].map((id) => (
                <li key={id}><a href={`#${id}`} onClick={go(id)} style={{ textTransform: 'capitalize' }}>{id}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h5>Get in touch</h5>
            <ul>
              <li><a href={LINKS.whatsapp} target="_blank" rel="noreferrer">{COMPANY.whatsappDisplay}</a></li>
              <li><a href={LINKS.email}>{COMPANY.email}</a></li>
              <li><a href={LINKS.instagram} target="_blank" rel="noreferrer">@{COMPANY.instagramId}</a></li>
              <li><a href={LINKS.tiktok} target="_blank" rel="noreferrer">@{COMPANY.tiktokId}</a></li>
            </ul>
          </div>
        </div>
        <div className="copy">© {new Date().getFullYear()} NexaGrow. All rights reserved.</div>
      </div>
    </footer>
  );
}
