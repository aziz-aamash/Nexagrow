import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api, { errMsg } from '../../api';
import { Logo } from '../../components/Icons.jsx';

export default function AdminLogin() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setErr('');
    try {
      const r = await api.post('/auth/login', form);
      localStorage.setItem('nexa_token', r.data.token);
      localStorage.setItem('nexa_email', r.data.email);
      nav('/admin', { replace: true });
    } catch (er) {
      setErr(errMsg(er));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login-wrap">
      <div className="bg-glow" />
      <form className="panel login" onSubmit={submit}>
        <a className="logo" href="/">
          <span className="logo-mark"><Logo /></span>
          <span>Nexa<span className="gradient-text">Grow</span></span>
        </a>
        <h3 style={{ textAlign: 'center' }}>Admin Login</h3>
        <p style={{ textAlign: 'center' }}>Sign in to manage projects, services and messages.</p>
        {err && <div className="notice err">{err}</div>}
        <div className="field">
          <label htmlFor="a-email">Email</label>
          <input id="a-email" type="email" className="input" required autoComplete="username" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="a-pass">Password</label>
          <input id="a-pass" type="password" className="input" required autoComplete="current-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </div>
        <button className="btn btn-primary" style={{ width: '100%' }} disabled={busy}>{busy ? 'Signing in…' : 'Sign In'}</button>
        <p style={{ textAlign: 'center', marginTop: 18, marginBottom: 0 }}>
          <Link to="/" style={{ color: 'var(--cyan)' }}>← Back to website</Link>
        </p>
      </form>
    </div>
  );
}
