import { useState } from 'react';
import api, { errMsg } from '../../api';

export default function SettingsAdmin() {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '' });
  const [msg, setMsg] = useState({ ok: '', err: '' });

  const submit = async (e) => {
    e.preventDefault();
    setMsg({ ok: '', err: '' });
    try {
      await api.put('/auth/password', form);
      setMsg({ ok: 'Password changed successfully.', err: '' });
      setForm({ currentPassword: '', newPassword: '' });
    } catch (er) {
      setMsg({ ok: '', err: errMsg(er) });
    }
  };

  return (
    <>
      <h1>Settings</h1>
      <p className="adm-sub">Change your admin password.</p>
      <form className="box" onSubmit={submit} style={{ maxWidth: 480 }}>
        {msg.ok && <div className="notice ok">{msg.ok}</div>}
        {msg.err && <div className="notice err">{msg.err}</div>}
        <div className="field">
          <label>Current password</label>
          <input type="password" className="input" required autoComplete="current-password" value={form.currentPassword} onChange={(e) => setForm({ ...form, currentPassword: e.target.value })} />
        </div>
        <div className="field">
          <label>New password (min 8 characters)</label>
          <input type="password" className="input" required minLength={8} autoComplete="new-password" value={form.newPassword} onChange={(e) => setForm({ ...form, newPassword: e.target.value })} />
        </div>
        <button className="btn btn-primary btn-sm">Update password</button>
      </form>
    </>
  );
}
