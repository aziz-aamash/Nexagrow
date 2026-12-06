import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import api from '../api';
import { assetUrl } from '../config';
import { FEATURED_PROJECTS, mergeProjects } from '../data/projects';
import Reveal from './Reveal.jsx';
import { External } from './Icons.jsx';

// Shows a placeholder instead of a broken image if a file is missing.
function ProjectImage({ src, alt, lazy = true }) {
  const [broken, setBroken] = useState(false);
  if (!src || broken) return <span className="pj-ph">{'</>'}</span>;
  return <img src={assetUrl(src)} alt={alt} loading={lazy ? 'lazy' : 'eager'} onError={() => setBroken(true)} />;
}

export default function Projects() {
  // Built-in projects show instantly; admin-panel projects are added when the server answers.
  const [projects, setProjects] = useState(FEATURED_PROJECTS);
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);

  useEffect(() => {
    api
      .get('/projects')
      .then((r) => Array.isArray(r.data) && setProjects(mergeProjects(r.data)))
      .catch(() => {});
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
          <h2>Real projects, <span className="gradient-text">live right now</span></h2>
          <p>Every project below is a real website in use today. Click any one to see what it does, then open the live site yourself.</p>
        </Reveal>

        {cats.length > 2 && (
          <div className="filters">
            {cats.map((c) => (
              <button key={c} className={`chip ${filter === c ? 'on' : ''}`} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>
        )}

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
                  <ProjectImage src={p.image} alt={p.title} />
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
      </div>

      <AnimatePresence>
        {active && (
          <motion.div className="modal-bg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
            <motion.div className="modal" initial={{ scale: 0.88, y: 40 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0 }} onClick={(e) => e.stopPropagation()}>
              <button className="modal-x" onClick={() => setActive(null)} aria-label="Close">✕</button>
              <div className="pj-img">
                <ProjectImage src={active.image} alt={active.title} lazy={false} />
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
