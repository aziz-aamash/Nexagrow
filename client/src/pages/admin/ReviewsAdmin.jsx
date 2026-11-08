import { useEffect, useState } from 'react';
import api, { errMsg } from '../../api';
import { Stars } from '../../components/Icons.jsx';

export default function ReviewsAdmin({ onChange }) {
  const [list, setList] = useState([]);
  const [err, setErr] = useState('');

  const load = () => api.get('/reviews/admin/all').then((r) => setList(r.data)).catch((e) => setErr(errMsg(e)));
  useEffect(() => {
    load();
  }, []);

  const toggle = async (r) => {
    await api.patch(`/reviews/${r.id}/approve`);
    load();
  };
  const del = async (r) => {
    if (!window.confirm(`Delete the review from ${r.name}?`)) return;
    await api.delete(`/reviews/${r.id}`);
    load();
    onChange?.();
  };

  return (
    <>
      <h1>Customer reviews</h1>
      <p className="adm-sub">Hide or delete any review you do not want to show publicly.</p>
      {err && <div className="notice err">{err}</div>}
      <div className="list">
        {list.length === 0 && <div className="empty">No reviews yet.</div>}
        {list.map((r) => (
          <div className="item" key={r.id} style={{ alignItems: 'flex-start' }}>
            <div className="grow">
              <b>{r.name} <span className={`pill ${r.approved ? 'ok' : 'warn'}`}>{r.approved ? 'visible' : 'hidden'}</span></b>
              <div className="meta"><Stars value={r.rating} /><span>{new Date(r.createdAt).toLocaleString()}</span></div>
              <p>{r.message}</p>
            </div>
            <div className="row-actions" style={{ flexDirection: 'column' }}>
              <button className="btn btn-ghost btn-sm" onClick={() => toggle(r)}>{r.approved ? 'Hide' : 'Approve'}</button>
              <button className="btn btn-danger btn-sm" onClick={() => del(r)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
