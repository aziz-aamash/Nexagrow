import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Logo } from './Icons.jsx';

export default function Loader({ onDone }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p += Math.random() * 14 + 6;
      if (p >= 100) {
        p = 100;
        clearInterval(id);
        setTimeout(onDone, 350);
      }
      setPct(Math.floor(p));
    }, 130);
    return () => clearInterval(id);
  }, [onDone]);

  return (
    <motion.div
      className="loader"
      exit={{ clipPath: 'circle(0% at 50% 50%)', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
      initial={{ clipPath: 'circle(150% at 50% 50%)' }}
      animate={{ clipPath: 'circle(150% at 50% 50%)' }}
    >
      <div className="loader-inner">
        <motion.div className="loader-logo" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 140, damping: 12 }}>
          <Logo size={44} />
        </motion.div>
        <div className="loader-word" aria-label="NexaGrow">
          {'NEXAGROW'.split('').map((ch, i) => (
            <motion.span
              key={i}
              initial={{ y: 40, opacity: 0, filter: 'blur(8px)' }}
              animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
              transition={{ delay: 0.25 + i * 0.07, duration: 0.5 }}
              className={i >= 4 ? 'gradient-text' : ''}
            >
              {ch}
            </motion.span>
          ))}
        </div>
        <div className="loader-bar">
          <i style={{ width: `${pct}%`, transition: 'width 0.15s' }} />
        </div>
        <div className="loader-pct">Launching experience… {pct}%</div>
      </div>
    </motion.div>
  );
}
