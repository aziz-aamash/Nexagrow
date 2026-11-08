import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import api from '../api';
import { assetUrl } from '../config';
import Reveal from './Reveal.jsx';
import { External } from './Icons.jsx';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);

  useEffect(() => {
    api
      .get('/projects')
      .then((r) => setProjects(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : '';
    const esc = (e) => e.key === 'Escape' && setActive(null);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [active]);

  const cats = useMemo(() => ['All', ...new Set(projects.map((p) => p.category).filter(Boolean))], [projects]);
  const list = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Our Work</span>
          <h2>Projects we are <span className="gradient-text">proud of</span></h2>
          <p>A selection of websites and web apps we have designed and built for real clients.</p>
        </Reveal>

        {cats.length > 2 && (
          <div className="filters">
            {cats.map((c) => (
              <button key={c} className={`chip ${filter === c ? 'on' : ''}`} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="empty">Loading projects…</div>
        ) : list.length === 0 ? (
          <div className="empty">New projects are coming soon. Have an idea? Let’s build it together.</div>
        ) : (
          <motion.div layout className="projects">
            <AnimatePresence>
              {list.map((p, i) => (
                <motion.article
                  layout
                  key={p.id}
                  className="pj"
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  onClick={() => setActive(p)}
                >
                  <div className="pj-img">
                    {p.image ? <img src={assetUrl(p.image)} alt={p.title} loading="lazy" /> : <span className="pj-ph">{'</>'}</span>}
                    <span className="pj-badge">{p.category}</span>
                    {p.featured && <span className="pj-star">★ Featured</span>}
                  </div>
                  <div className="pj-body">
                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                    <div className="tags">{p.techStack?.slice(0, 5).map((t) => <span key={t}>{t}</span>)}</div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
            <motion.div className="modal" initial={{ scale: 0.88, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
              <button className="modal-x" onClick={() => setActive(null)} aria-label="Close">✕</button>
              <div className="pj-img">
                {active.image ? <img src={assetUrl(active.image)} alt={active.title} /> : <span className="pj-ph">{'</>'}</span>}
              </div>
              <div className="modal-body">
                <span className="eyebrow">{active.category}</span>
                <h3>{active.title}</h3>
                <p>{active.description}</p>
                <div className="tags">{active.techStack?.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="modal-actions">
                  {active.liveUrl && (
                    <a className="btn btn-primary" href={active.liveUrl} target="_blank" rel="noreferrer">Visit Live Site <External width="18" height="18" /></a>
                  )}
                  {active.githubUrl && (
                    <a className="btn btn-ghost" href={active.githubUrl} target="_blank" rel="noreferrer">Source Code</a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
