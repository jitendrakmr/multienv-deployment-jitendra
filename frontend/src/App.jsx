import React, { useEffect, useState } from 'react';
const config = {
  dev: { label: 'Development', endpoint: '/api/dev/tickets', accent: 'blue' },
  prod: { label: 'Production', endpoint: '/api/prod/tickets', accent: 'violet' }
};
function EnvironmentPanel({ env }) {
  const cfg = config[env];
  const [tickets, setTickets] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  async function load() {
    setLoading(true); setError('');
    try {
      const response = await fetch(cfg.endpoint);
      if (!response.ok) throw new Error(`API returned HTTP ${response.status}`);
      const data = await response.json(); setTickets(data.tasks || []);
    } catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, [env]);
  async function create(e) {
    e.preventDefault();
    try {
      const r = await fetch(cfg.endpoint, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({title,description}) });
      const data = await r.json(); if (!r.ok) throw new Error(data.error || 'Create failed');
      setTitle(''); setDescription(''); await load();
    } catch(e) { setError(e.message); }
  }
  async function toggle(ticket) {
    try {
      const r = await fetch(`${cfg.endpoint}/${ticket.id}`, {method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({completed:!ticket.completed})});
      if (!r.ok) throw new Error('Update failed'); await load();
    } catch(e) { setError(e.message); }
  }
  async function remove(ticket) {
    try { const r = await fetch(`${cfg.endpoint}/${ticket.id}`, {method:'DELETE'}); if (!r.ok) throw new Error('Delete failed'); await load(); }
    catch(e) { setError(e.message); }
  }
  return <section className="panel">
    <div className="panel-head"><div><span className={`tag ${cfg.accent}`}>{cfg.label} environment</span><h2>{cfg.label} tickets</h2><p>Connected through the frontend reverse proxy.</p></div><button className="secondary" onClick={load}>Refresh</button></div>
    <form onSubmit={create} className="ticket-form">
      <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Ticket title" required />
      <input value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description (optional)" />
      <button type="submit">Add ticket</button>
    </form>
    {error && <div className="error" role="alert">{error} — check backend and MongoDB logs.</div>}
    {loading ? <p>Loading tickets…</p> : tickets.length === 0 ? <div className="empty">No tickets yet. Create the first one above.</div> :
      <ul className="tickets">{tickets.map(t=><li key={t.id}><div><strong className={t.completed?'done':''}>{t.title}</strong><p>{t.description}</p><small>{t.created_at ? new Date(t.created_at).toLocaleString() : ''}</small></div><div className="actions"><button className="secondary" onClick={()=>toggle(t)}>{t.completed?'Reopen':'Complete'}</button><button className="danger" onClick={()=>remove(t)}>Delete</button></div></li>)}</ul>}
    <div className="footnote">API: <code>{cfg.endpoint}</code> · {tickets.length} ticket(s)</div>
  </section>
}
export default function App({environment}) {
  return <main className="shell">
    <header><div className="brand">ME<span>.</span></div><div><h1>Multi-environment ticket manager</h1><p>One frontend. Two isolated backend environments.</p></div></header>
    <nav><a href="/">Dashboard</a><a href="/dev">Development</a><a href="/prod">Production</a></nav>
    {environment ? <EnvironmentPanel env={environment}/> : <div className="overview"><a className="env-card blue" href="/dev"><span>01 / DEVELOPMENT</span><h2>Development API</h2><p>Test ticket creation, updates and deletion in the development database.</p><b>Open development →</b></a><a className="env-card violet" href="/prod"><span>02 / PRODUCTION</span><h2>Production API</h2><p>Manage production tickets in a separate database.</p><b>Open production →</b></a></div>}
    <footer>Local Docker Compose deployment · React + Nginx + Flask + MongoDB</footer>
  </main>
}
