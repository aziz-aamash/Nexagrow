import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import api from '../api';
import Reveal from './Reveal.jsx';

const fallback = [
  { id: 'f1', title: 'Business Websites', description: 'Clean, fast and built to impress', icon: '</>', color: '#22e6a8' },
  { id: 'f2', title: 'Web Apps', description: 'Custom full-stack systems that scale', icon: '{ }', color: '#2f7cf0' },
  { id: 'f3', title: 'E-commerce', description: 'Online stores that actually sell', icon: '$', color: '#7c2be8' },
  { id: 'f4', title: 'Landing Pages', description: 'Designed to turn visitors into clients', icon: '↗', color: '#22c8e8' },
];

function TiltCard({ s }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 200, damping: 18 });

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const leave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div className="s-card" style={{ '--c': s.color, rotateX: rx, rotateY: ry, transformPerspective: 900 }} onMouseMove={move} onMouseLeave={leave}>
      <div className="s-icon">{s.icon}</div>
      <h3>{s.title}</h3>
      <p>{s.description}</p>
      <div className="s-bar" />
    </motion.div>
  );
}

export default function Services() {
  const [services, setServices] = useState(fallback);

  useEffect(() => {
    api
      .get('/services')
      .then((r) => r.data.length && setServices(r.data))
      .catch(() => {});
  }, []);

  return (
    <section id="services" className="section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">What We Do</span>
          <h2>Services built to <span className="gradient-text">grow your business</span></h2>
          <p>From a first website to a full custom platform — everything you need to look professional and win more clients online.</p>
        </Reveal>
        <div className="cards">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1} direction="zoom">
              <TiltCard s={s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
