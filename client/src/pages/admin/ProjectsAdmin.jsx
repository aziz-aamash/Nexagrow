import { useEffect, useRef, useState } from 'react';
import api, { errMsg } from '../../api';
import { assetUrl } from '../../config';

const blank = { title: '', description: '', category: 'Web App', techStack: '', liveUrl: '', githubUrl: '', featured: false, imageUrl: '' };

export default function ProjectsAdmin({ onChange }) {
  const [list, setList] = useState([]);
  const [form, setForm] = useState(blank);
  const [file, setFile] = useState(null);
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState({ ok: '', err: '' });
  const [busy, setBusy] = useState(false);
  const fileRef = useRef();

  const load = () => api.get('/projects').then((r) => setList(r.data)).catch(() => {});
  useEffect(() => {
    load();
  }, []);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const reset = () => {
    setForm(blank);
    setFile(null);
    setEditing(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setMsg({ ok: '', err: '' });
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (file) fd.append('image', file);
      if (editing) await api.put(`/projects/${editing}`, fd);
      else await api.post('/projects', fd);
      setMsg({ ok: editing ? 'Project updated.' : 'Project added — it is now live on your website.', err: '' });
      reset();
      load();
      onChange?.();
    } catch (er) {
      setMsg({ ok: '', err: errMsg(er) });
    } finally {
      setBusy(false);
    }
  };

  const edit = (p) => {
    setEditing(p.id);
    setFile(null);
    setForm({
      title: p.title,
      description: p.description,
      category: p.category || '',
      techStack: (p.techStack || []).join(', '),
      liveUrl: p.liveUrl || '',
      githubUrl: p.githubUrl || '',
      featured: !!p.featured,
      imageUrl: p.image || '',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const del = async (p) => {
    if (!window.confirm(`Delete project "${p.title}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/projects/${p.id}`);
      load();
      onChange?.();
    } catch (er) {
      setMsg({ ok: '', err: errMsg(er) });
    }
  };

  return (
    <>
      <h1>Projects</h1>
      <p className="adm-sub">Add, edit or delete the projects shown on your website.</p>

      <form className="box" onSubmit={submit}>
        <h3>{editing ? 'Edit project' : 'Add new project'}</h3>
        {msg.ok && <div className="notice ok">{msg.ok}</div>}
        {msg.err && <div className="notice err">{msg.err}</div>}
        <div className="f-grid">
          <div className="field">
            <label>Title *</label>
            <input className="input" required maxLength={120} value={form.title} onChange={set('title')} />
          </div>
          <div className="field">
            <label>Category (e.g. E-commerce, Web App, Landing Page)</label>
            <input className="input" maxLength={60} value={form.category} onChange={set('category')} />
          </div>
          <div className="field full">
            <label>Description *</label>
            <textarea className="input" required maxLength={1500} value={form.description} onChange={set('description')} />
          </div>
          <div className="field full">
            <label>Tech stack (comma separated)</label>
            <input className="input" placeholder="React, Node.js, MongoDB" value={form.techStack} onChange={set('techStack')} />
          </div>
          <div className="field">
            <label>Live website URL</label>
            <input className="input" placeholder="https://…" value={form.liveUrl} onChange={set('liveUrl')} />
          </div>
          <div className="field">
            <label>GitHub URL (optional)</label>
            <input className="input" placeholder="https://github.com/…" value={form.githubUrl} onChange={set('githubUrl')} />
          </div>
          <div className="field">
            <label>Upload screenshot (jpg, png, webp — max 5MB)</label>
            <input ref={fileRef} type="file" accept="image/*" className="input" onChange={(e) => setFile(e.target.files[0] || null)} />
          </div>
          <div className="field">
            <label>…or image URL</label>
            <input className="input" placeholder="https://…/image.jpg" value={form.imageUrl} onChange={set('imageUrl')} />
          </div>
        </div>
        <label className="check">
          <input type="checkbox" checked={form.featured} onChange={set('featured')} /> Mark as featured (shown first)
        </label>
        <div className="row-actions">
          <button className="btn btn-primary btn-sm" disabled={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Add project'}</button>
          {editing && <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>Cancel edit</button>}
        </div>
      </form>

      <div className="box">
        <h3>All projects ({list.length})</h3>
        <div className="list">
          {list.length === 0 && <div className="empty">No projects yet. Add your first one above.</div>}
          {list.map((p) => (
            <div className="item" key={p.id}>
              <div className="thumb">{p.image ? <img src={assetUrl(p.image)} alt="" /> : '</>'}</div>
              <div className="grow">
                <b>{p.title} {p.featured && <span className="pill ok">featured</span>}</b>
                <div className="meta">
                  <span className="pill">{p.category}</span>
                  {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer">Live site ↗</a>}
                </div>
                <small>{(p.techStack || []).join(' · ')}</small>
              </div>
              <div className="row-actions">
                <button className="btn btn-ghost btn-sm" onClick={() => edit(p)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => del(p)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
