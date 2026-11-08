import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Arrow, Bolt, Shield, Phone2 } from './Icons.jsx';

const words = ['Business Websites', 'Custom Web Apps', 'E-commerce Stores', 'Landing Pages'];

function useTypewriter(list) {
  const [text, setText] = useState('');
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = list[i % list.length];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(word.slice(0, text.length + 1));
          if (text.length + 1 === word.length) setTimeout(() => setDel(true), 1300);
        } else {
          setText(word.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDel(false);
            setI((n) => n + 1);
          }
        }
      },
      del ? 40 : 85
    );
    return () => clearTimeout(t);
  }, [text, del, i, list]);
  return text;
}

const lines = [
  [['tk-c', '// nexagrow.config.js']],
  [['tk-k', 'const '], ['tk-f', 'project'], ['', ' = {']],
  [['', '  type: '], ['tk-s', "'full-stack'"], ['', ',']],
  [['', '  stack: ['], ['tk-s', "'MongoDB'"], ['', ', '], ['tk-s', "'Express'"], ['', ',']],
  [['', '          '], ['tk-s', "'React'"], ['', ', '], ['tk-s', "'Node'"], ['', '],']],
  [['', '  speed: '], ['tk-n', '100'], ['', ',  '], ['tk-c', '// lighthouse']],
  [['', '  responsive: '], ['tk-p', 'true']],
  [['', '};']],
  [['tk-f', 'launch'], ['', '(project); '], ['tk-c', '// 🚀 live!']],
];

function CodeWindow() {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (shown >= lines.length) return;
    const t = setTimeout(() => setShown((n) => n + 1), 420);
    return () => clearTimeout(t);
  }, [shown]);
  return (
    <div className="code-window">
      <div className="win-bar">
        <i style={{ background: '#ff5f57' }} />
        <i style={{ background: '#febc2e' }} />
        <i style={{ background: '#28c840' }} />
        <span>nexagrow.config.js</span>
      </div>
      <div className="code-body">
        {lines.slice(0, shown).map((ln, idx) => (
          <div key={idx}>
            {ln.map(([cls, t], k) => (
              <span key={k} className={cls}>{t}</span>
            ))}
          </div>
        ))}
        {shown < lines.length && <span className="typed">&nbsp;</span>}
      </div>
    </div>
  );
}

export default function Hero() {
  const typed = useTypewriter(words);
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero">
      <div className="hero-grid-floor" />
      <div className="container hero-grid">
        <div>
          <motion.span className="eyebrow" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            Web Development Company
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.8 }}>
            We build <span className="gradient-text">digital growth</span> for your brand
            <br />
            <span className="typed">{typed}</span>
          </motion.h1>
          <motion.p className="lead" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8 }}>
            NexaGrow designs and develops fast, beautiful, conversion-focused websites and web applications that help businesses win clients online.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.8 }}>
            <button className="btn btn-primary" onClick={() => go('contact')}>Start Your Project <Arrow width="20" height="20" /></button>
            <button className="btn btn-ghost" onClick={() => go('projects')}>View Our Work</button>
          </motion.div>
          <motion.div className="hero-badges" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
            <div><Bolt width="20" height="20" /> Lightning fast</div>
            <div><Phone2 width="20" height="20" /> Mobile-first</div>
            <div><Shield width="20" height="20" /> Secure &amp; scalable</div>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, x: 80, rotateY: -20 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} transition={{ delay: 0.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}>
          <CodeWindow />
          <div className="float-chip a"><span className="chip-dot" style={{ color: '#22e6a8' }} /> React + Node.js</div>
          <div className="float-chip b"><span className="chip-dot" style={{ color: '#2f7cf0' }} /> MongoDB Ready</div>
          <div className="float-chip c"><span className="chip-dot" style={{ color: '#7c2be8' }} /> SEO Optimized</div>
        </motion.div>
      </div>
      <div className="scroll-hint" />
    </section>
  );
}
