import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api, { errMsg } from '../api';
import Reveal from './Reveal.jsx';
import { Star, Stars } from './Icons.jsx';

const ago = (d) =>
  new Date(d).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

export default function Reviews() {
  const [data, setData] = useState({ reviews: [], count: 0, average: 0 });
  const [loaded, setLoaded] = useState(false);
  const [form, setForm] = useState({ name: '', rating: 0, message: '' });
  const [hover, setHover] = useState(0);
  const [state, setState] = useState({ busy: false, ok: '', err: '' });

  const load = () =>
    api
      .get('/reviews')
      .then((r) => setData(r.data))
      .catch(() => {})
      .finally(() => setLoaded(true));

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.rating) return setState({ busy: false, ok: '', err: 'Please choose a star rating.' });
    setState({ busy: true, ok: '', err: '' });
    try {
      const r = await api.post('/reviews', form);
      setState({
        busy: false,
        ok: r.data.approved ? 'Thank you! Your review is now live.' : 'Thank you! Your review will appear after approval.',
        err: '',
      });
      setForm({ name: '', rating: 0, message: '' });
      load();
    } catch (er) {
      setState({ busy: false, ok: '', err: errMsg(er) });
    }
  };

  // Hidden until there is at least one real review, so visitors never see an empty section.
  if (!loaded || !data.count) return null;

  return (
    <section id="reviews" className="section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Client Reviews</span>
          <h2>What our <span className="gradient-text">clients say</span></h2>
          <p>Worked with NexaGrow? Share your experience — it helps other businesses choose with confidence.</p>
        </Reveal>

        <div className="rev-layout">
          <Reveal direction="right">
            {data.count > 0 && (
              <div className="rev-summary">
                <div className="rev-avg gradient-text">{data.average.toFixed(1)}</div>
                <div>
                  <Stars value={data.average} />
                  <div style={{ color: 'var(--muted)', marginTop: 4 }}>
                    Based on {data.count} review{data.count > 1 ? 's' : ''}
                  </div>
                </div>
              </div>
            )}
            <div className="rev-list">
              {data.reviews.length === 0 && <div className="empty">No reviews yet — be the first to share your experience!</div>}
              {data.reviews.map((r, i) => (
                <motion.div key={r.id} className="rev" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i * 0.05, 0.4) }}>
                  <div className="rev-top">
                    <div className="avatar">{r.name.trim().charAt(0).toUpperCase()}</div>
                    <div>
                      <b>{r.name}</b>
                      <small>{ago(r.createdAt)}</small>
                    </div>
                    <div style={{ marginLeft: 'auto' }}><Stars value={r.rating} /></div>
                  </div>
                  <p>{r.message}</p>
                </motion.div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="left">
            <form className="panel" onSubmit={submit}>
              <h3>Leave a review</h3>
              <p>Rate your experience and tell us what you think.</p>
              {state.ok && <div className="notice ok">{state.ok}</div>}
              {state.err && <div className="notice err">{state.err}</div>}
              <div className="field">
                <label>Your rating</label>
                <div className="star-pick" onMouseLeave={() => setHover(0)}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button type="button" key={n} aria-label={`${n} stars`} onMouseEnter={() => setHover(n)} onClick={() => setForm({ ...form, rating: n })}>
                      <Star filled={n <= (hover || form.rating)} />
                    </button>
                  ))}
                </div>
              </div>
              <div className="field">
                <label htmlFor="rv-name">Your name</label>
                <input id="rv-name" className="input" required maxLength={60} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Ali Khan" />
              </div>
              <div className="field">
                <label htmlFor="rv-msg">Your message</label>
                <textarea id="rv-msg" className="input" required maxLength={600} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your experience…" />
              </div>
              <button className="btn btn-primary" style={{ width: '100%' }} disabled={state.busy}>
                {state.busy ? 'Submitting…' : 'Submit Review'}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
