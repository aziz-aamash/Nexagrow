import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Logo, WhatsApp } from './Icons.jsx';
import { LINKS } from '../config';

const items = [
  ['home', 'Home'],
  ['services', 'Services'],
  ['process', 'Process'],
  ['projects', 'Projects'],
  ['reviews', 'Reviews'],
  ['contact', 'Contact'],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let cur = 'home';
      items.forEach(([id]) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 160) cur = id;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header className={`nav ${scrolled ? 'scrolled' : ''}`} initial={{ y: -90 }} animate={{ y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
      <div className="container nav-inner">
        <a href="#home" className="logo" onClick={go('home')}>
          <span className="logo-mark"><Logo /></span>
          <span>Nexa<span className="gradient-text">Grow</span></span>
        </a>
        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {items.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={go(id)}>{label}</a>
            </li>
          ))}
        </ul>
        <a href={LINKS.whatsapp} target="_blank" rel="noreferrer" className="btn btn-primary nav-cta nav-cta-desktop">
          <WhatsApp width="18" height="18" /> Get a Quote
        </a>
        <button className="burger" aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          {open ? '✕' : '☰'}
        </button>
      </div>
    </motion.header>
  );
}
