import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WhatsApp } from './Icons.jsx';
import { COMPANY, LINKS } from '../config';

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const [tip, setTip] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const show = setTimeout(() => !seen && setTip(true), 4500);
    const hide = setTimeout(() => setTip(false), 11000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [seen]);

  const toggle = () => {
    setOpen((o) => !o);
    setTip(false);
    setSeen(true);
  };

  return (
    <div className="wa-wrap">
      <AnimatePresence>
        {open && (
          <motion.div className="wa-pop" initial={{ opacity: 0, scale: 0.7, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.7, y: 30 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}>
            <div className="wa-head">
              <div className="wa-av">N</div>
              <div>
                <b>NexaGrow</b>
                <small>Typically replies within minutes</small>
              </div>
              <button className="wa-x" onClick={toggle} aria-label="Close chat">✕</button>
            </div>
            <div className="wa-body">
              <div className="wa-msg">
                👋 Hi there! Need a website, web app or online store? Tell us about your idea and we will help you right away.
                <small>NexaGrow • now</small>
              </div>
            </div>
            <div className="wa-foot">
              <a className="wa-go" href={LINKS.whatsapp} target="_blank" rel="noreferrer">
                <WhatsApp width="22" height="22" /> Start chat on WhatsApp
              </a>
              <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '0.78rem', marginTop: 10 }}>{COMPANY.whatsappDisplay}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ position: 'relative' }}>
        <AnimatePresence>
          {tip && !open && (
            <motion.div className="wa-tip" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              Chat with us 💬
            </motion.div>
          )}
        </AnimatePresence>
        <motion.button className="wa-fab" onClick={toggle} aria-label="Chat on WhatsApp" whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.92 }} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.4, type: 'spring', stiffness: 200 }}>
          <WhatsApp />
          {!seen && <span className="wa-badge">1</span>}
        </motion.button>
      </div>
    </div>
  );
}
