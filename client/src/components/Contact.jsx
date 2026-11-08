import { useEffect, useState } from 'react';
import api, { errMsg } from '../api';
import { COMPANY, LINKS } from '../config';
import Reveal from './Reveal.jsx';
import { Mail, WhatsApp, Instagram, TikTok } from './Icons.jsx';

const empty = { name: '', email: '', phone: '', service: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [services, setServices] = useState([]);
  const [state, setState] = useState({ busy: false, ok: '', err: '' });

  useEffect(() => {
    api
      .get('/services')
      .then((r) => setServices(r.data.map((s) => s.title)))
      .catch(() => setServices(['Business Websites', 'Web Apps', 'E-commerce', 'Landing Pages']));
  }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, ok: '', err: '' });
    try {
      const r = await api.post('/contacts', form);
      setState({ busy: false, ok: r.data.message, err: '' });
      setForm(empty);
    } catch (er) {
      setState({ busy: false, ok: '', err: errMsg(er) });
    }
  };

  const items = [
    { href: LINKS.whatsapp, icon: <WhatsApp width="26" height="26" />, label: 'WhatsApp', value: COMPANY.whatsappDisplay, c: '#25d366' },
    { href: LINKS.email, icon: <Mail width="26" height="26" />, label: 'Email', value: COMPANY.email, c: '#22c8e8' },
    { href: LINKS.instagram, icon: <Instagram width="26" height="26" />, label: 'Instagram', value: `@${COMPANY.instagramId}`, c: '#e1306c' },
    { href: LINKS.tiktok, icon: <TikTok width="24" height="24" />, label: 'TikTok', value: `@${COMPANY.tiktokId}`, c: '#7c8cff' },
  ];

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Contact Us</span>
          <h2>Let’s build something <span className="gradient-text">great together</span></h2>
          <p>Tell us about your project and we will get back to you quickly with ideas and a clear quote.</p>
        </Reveal>

        <div className="contact-grid">
          <div className="c-info">
            {items.map((it, i) => (
              <Reveal key={it.label} delay={i * 0.1} direction="right">
                <a className="c-item" style={{ '--c': it.c }} href={it.href} target="_blank" rel="noreferrer">
                  <span className="c-ico">{it.icon}</span>
                  <span>
                    <small>{it.label}</small>
                    <b>{it.value}</b>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal direction="left">
            <form className="panel" onSubmit={submit}>
              <h3>Send us a message</h3>
              <p>We usually reply within a few hours.</p>
              {state.ok && <div className="notice ok">{state.ok}</div>}
              {state.err && <div className="notice err">{state.err}</div>}
              <div className="two">
                <div className="field">
                  <label htmlFor="c-name">Full name *</label>
                  <input id="c-name" className="input" required maxLength={80} value={form.name} onChange={set('name')} placeholder="Your name" />
                </div>
                <div className="field">
                  <label htmlFor="c-email">Email *</label>
                  <input id="c-email" type="email" className="input" required maxLength={120} value={form.email} onChange={set('email')} placeholder="you@example.com" />
                </div>
              </div>
              <div className="two">
                <div className="field">
                  <label htmlFor="c-phone">Phone / WhatsApp</label>
                  <input id="c-phone" className="input" maxLength={30} value={form.phone} onChange={set('phone')} placeholder="+92 …" />
                </div>
                <div className="field">
                  <label htmlFor="c-service">Service needed</label>
                  <select id="c-service" className="input" value={form.service} onChange={set('service')}>
                    <option value="">Select a service</option>
                    {services.map((s) => <option key={s}>{s}</option>)}
                    <option>Something else</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor="c-msg">Project details *</label>
                <textarea id="c-msg" className="input" required maxLength={2000} value={form.message} onChange={set('message')} placeholder="Tell us what you want to build…" />
              </div>
              <button className="btn btn-primary" style={{ width: '100%' }} disabled={state.busy}>
                {state.busy ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
