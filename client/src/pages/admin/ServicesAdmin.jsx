import { useEffect, useState } from 'react';
import api, { errMsg } from '../../api';

const palette = ['#22e6a8', '#2f7cf0', '#7c2be8', '#22c8e8', '#ff8a3d', '#ff4d8d', '#ffc247'];
const blank = { title: '', description: '', icon: '</>', color: palette[0] };

export default function ServicesAdmin({ onChange }) {
  const [list, setList] = useState([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState({ ok: '', err: '' });

  const load = () => api.get('/services').then((r) => setList(r.data)).catch(() => {});
  useEffect(() => {
    load();
  }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMsg({ ok: '', err: '' });
    try {
      if (editing) await api.put(`/services/${editing}`, form);
      else await api.post('/services', form);
      setMsg({ ok: editing ? 'Service updated.' : 'Service added to your website.', err: '' });
      setForm(blank);
      setEditing(null);
      load();
      onChange?.();
    } catch (er) {
      setMsg({ ok: '', err: errMsg(er) });
    }
  };

  const del = async (s) => {
    if (!window.confirm(`Delete service "${s.title}"?`)) return;
    try {
      await api.delete(`/services/${s.id}`);
      load();
      onChange?.();
    } catch (er) {
      setMsg({ ok: '', err: errMsg(er) });
    }
  };

  return (
    <>
      <h1>Services</h1>
      <p className="adm-sub">These cards appear in the “Services” section and in the contact form dropdown. Add any new facility you offer.</p>

      <form className="box" onSubmit={submit}>
        <h3>{editing ? 'Edit service' : 'Add new service'}</h3>
        {msg.ok && <div className="notice ok">{msg.ok}</div>}
        {msg.err && <div className="notice err">{msg.err}</div>}
        <div className="f-grid">
          <div className="field">
            <label>Service name *</label>
            <input className="input" required maxLength={80} value={form.title} onChange={set('title')} placeholder="e.g. Mobile Apps" />
          </div>
          <div className="field">
            <label>Icon (short symbol or emoji)</label>
            <input className="input" maxLength={8} value={form.icon} onChange={set('icon')} placeholder="📱" />
          </div>
          <div className="field full">
            <label>Short description *</label>
            <input className="input" required maxLength={300} value={form.description} onChange={set('description')} placeholder="One line describing the service" />
          </div>
          <div className="field full">
            <label>Accent colour</label>
            <div className="row-actions">
              {palette.map((c) => (
                <button type="button" key={c} onClick={() => setForm({ ...form, color: c })} aria-label={c}
                  style={{ width: 38, height: 38, borderRadius: '50%', background: c, border: form.color === c ? '3px solid #fff' : '3px solid transparent' }} />
              ))}
              <input type="color" value={form.color} onChange={set('color')} style={{ width: 42, height: 38, border: 0, background: 'none' }} />
            </div>
          </div>
        </div>
        <div className="row-actions">
          <button className="btn btn-primary btn-sm">{editing ? 'Save changes' : 'Add service'}</button>
          {editing && <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setEditing(null); setForm(blank); }}>Cancel</button>}
        </div>
      </form>

      <div className="box">
        <h3>Current services ({list.length})</h3>
        <div className="list">
          {list.length === 0 && <div className="empty">No services saved. The website shows the 4 default services until you add some.</div>}
          {list.map((s) => (
            <div className="item" key={s.id}>
              <div className="thumb" style={{ background: s.color, color: '#06101f', width: 56, height: 56, borderRadius: '50%', fontWeight: 700 }}>{s.icon}</div>
              <div className="grow">
                <b>{s.title}</b>
                <small>{s.description}</small>
              </div>
              <div className="row-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => { setEditing(s.id); setForm({ title: s.title, description: s.description, icon: s.icon, color: s.color }); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => del(s)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
