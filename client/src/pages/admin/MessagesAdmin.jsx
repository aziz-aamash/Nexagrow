import { useEffect, useState } from 'react';
import api, { errMsg } from '../../api';

export default function MessagesAdmin({ onChange }) {
  const [list, setList] = useState([]);
  const [err, setErr] = useState('');
  const [filter, setFilter] = useState('all');

  const load = () => api.get('/contacts').then((r) => setList(r.data)).catch((e) => setErr(errMsg(e)));
  useEffect(() => {
    load();
  }, []);

  const toggle = async (c) => {
    await api.patch(`/contacts/${c.id}/read`, { read: !c.read });
    load();
    onChange?.();
  };

  const del = async (c) => {
    if (!window.confirm(`Delete the message from ${c.name}?`)) return;
    await api.delete(`/contacts/${c.id}`);
    load();
    onChange?.();
  };

  const shown = filter === 'unread' ? list.filter((c) => !c.read) : list;
  const waNumber = (p) => (p || '').replace(/[^\d]/g, '');

  return (
    <>
      <h1>Contact messages</h1>
      <p className="adm-sub">Everyone who contacted you through the website form.</p>
      {err && <div className="notice err">{err}</div>}
      <div className="row-actions" style={{ marginBottom: 18 }}>
        <button className={`chip ${filter === 'all' ? 'on' : ''}`} onClick={() => setFilter('all')}>All ({list.length})</button>
        <button className={`chip ${filter === 'unread' ? 'on' : ''}`} onClick={() => setFilter('unread')}>Unread ({list.filter((c) => !c.read).length})</button>
      </div>
      <div className="list">
        {shown.length === 0 && <div className="empty">No messages yet.</div>}
        {shown.map((c) => (
          <div className={`item ${c.read ? '' : 'unread'}`} key={c.id} style={{ alignItems: 'flex-start' }}>
            <div className="grow">
              <b><span className="dot" style={{ background: c.read ? '#3b4d70' : 'var(--cyan)' }} />{c.name}</b>
              <div className="meta">
                <a href={`mailto:${c.email}`}>{c.email}</a>
                {c.phone && <a href={`https://wa.me/${waNumber(c.phone)}`} target="_blank" rel="noreferrer">{c.phone} (WhatsApp)</a>}
                {c.service && <span className="pill">{c.service}</span>}
                <span>{new Date(c.createdAt).toLocaleString()}</span>
              </div>
              <p>{c.message}</p>
            </div>
            <div className="row-actions" style={{ flexDirection: 'column' }}>
              <button className="btn btn-ghost btn-sm" onClick={() => toggle(c)}>{c.read ? 'Mark unread' : 'Mark read'}</button>
              <a className="btn btn-ghost btn-sm" href={`mailto:${c.email}?subject=Re: your enquiry to NexaGrow`}>Reply</a>
              <button className="btn btn-danger btn-sm" onClick={() => del(c)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
