import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';
import { Logo } from '../../components/Icons.jsx';
import ProjectsAdmin from './ProjectsAdmin.jsx';
import ServicesAdmin from './ServicesAdmin.jsx';
import MessagesAdmin from './MessagesAdmin.jsx';
import ReviewsAdmin from './ReviewsAdmin.jsx';
import SettingsAdmin from './SettingsAdmin.jsx';

export default function AdminDashboard() {
  const nav = useNavigate();
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [menu, setMenu] = useState(false);

  const logout = useCallback(() => {
    localStorage.removeItem('nexa_token');
    localStorage.removeItem('nexa_email');
    nav('/admin/login', { replace: true });
  }, [nav]);

  const loadStats = useCallback(
    () =>
      api
        .get('/stats')
        .then((r) => setStats(r.data))
        .catch((e) => e.response?.status === 401 && logout()),
    [logout]
  );

  useEffect(() => {
    loadStats();
  }, [loadStats, tab]);

  const tabs = [
    ['overview', 'Overview'],
    ['projects', 'Projects'],
    ['services', 'Services'],
    ['messages', 'Messages', stats?.unread],
    ['reviews', 'Reviews'],
    ['settings', 'Settings'],
  ];

  const pick = (id) => {
    setTab(id);
    setMenu(false);
  };

  return (
    <div className="adm">
      <aside className={`adm-side ${menu ? 'open' : ''}`}>
        <a className="logo" href="/">
          <span className="logo-mark"><Logo /></span>
          <span>Nexa<span className="gradient-text">Grow</span></span>
        </a>
        {tabs.map(([id, label, count]) => (
          <button key={id} className={`adm-tab ${tab === id ? 'on' : ''}`} onClick={() => pick(id)}>
            {label}
            {count > 0 && <span className="adm-count">{count}</span>}
          </button>
        ))}
        <div className="spacer" />
        <a className="adm-tab" href="/" target="_blank" rel="noreferrer">View website ↗</a>
        <button className="adm-tab" onClick={logout}>Log out</button>
      </aside>

      <div>
        <div className="adm-top">
          <b>Admin Panel</b>
          <button className="burger" style={{ display: 'inline-flex' }} onClick={() => setMenu((m) => !m)}>☰</button>
        </div>
        <main className="adm-main">
          {tab === 'overview' && (
            <>
              <h1>Welcome back 👋</h1>
              <p className="adm-sub">Signed in as {localStorage.getItem('nexa_email')}. Here is a quick look at your site.</p>
              <div className="stat-grid">
                <div className="stat"><b className="gradient-text">{stats?.projects ?? '–'}</b><span>Projects</span></div>
                <div className="stat"><b className="gradient-text">{stats?.services ?? '–'}</b><span>Services</span></div>
                <div className="stat"><b className="gradient-text">{stats?.messages ?? '–'}</b><span>Contact messages</span></div>
                <div className="stat"><b style={{ color: '#ff8a9a' }}>{stats?.unread ?? '–'}</b><span>Unread messages</span></div>
                <div className="stat"><b className="gradient-text">{stats?.reviews ?? '–'}</b><span>Reviews</span></div>
              </div>
              <div className="box">
                <h3>Quick actions</h3>
                <div className="row-actions">
                  <button className="btn btn-primary btn-sm" onClick={() => pick('projects')}>+ Add project</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => pick('services')}>+ Add service</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => pick('messages')}>Check messages</button>
                </div>
              </div>
            </>
          )}
          {tab === 'projects' && <ProjectsAdmin onChange={loadStats} />}
          {tab === 'services' && <ServicesAdmin onChange={loadStats} />}
          {tab === 'messages' && <MessagesAdmin onChange={loadStats} />}
          {tab === 'reviews' && <ReviewsAdmin onChange={loadStats} />}
          {tab === 'settings' && <SettingsAdmin />}
        </main>
      </div>
    </div>
  );
}
