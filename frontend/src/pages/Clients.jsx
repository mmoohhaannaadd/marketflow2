import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api, useLoad, getUser } from '../api';

export const route = { path: '/clients', label: 'Clients', order: 2 };

export default function Clients() {
  const [search, setSearch] = useState('');
  const { data, error, reload } = useLoad(`/clients?search=${encodeURIComponent(search)}`);
  const [form, setForm] = useState({ companyName: '', contentPlan: '' });
  const [message, setMessage] = useState('');
  const isAdmin = getUser().role === 'ADMIN';

  async function add(e) {
    e.preventDefault();
    try {
      await api('/clients', 'POST', form);
      setForm({ companyName: '', contentPlan: '' });
      setMessage('');
      reload();
    } catch (err) {
      setMessage(err.message);
    }
  }

  async function archive(id) {
    await api(`/clients/${id}/archive`, 'PATCH');
    reload();
  }

  return (
    <>
      <h2>Clients</h2>
      {isAdmin && (
        <form onSubmit={add} className="row">
          <input placeholder="Company name" required value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })} />
          <input placeholder="Content plan" value={form.contentPlan}
            onChange={(e) => setForm({ ...form, contentPlan: e.target.value })} />
          <button>Add</button>
        </form>
      )}
      <input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} />
      <p className="error">{error || message}</p>
      {!data && !error && <p>Loading...</p>}
      {data?.map((client) => (
        <div className="card" key={client.id}>
          <b>{client.companyName}</b>
          <p>{client.contentPlan}</p>
          <Link to={`/clients/${client.id}/chat`}>AI chat</Link>{' '}
          {isAdmin && <button onClick={() => archive(client.id)}>Archive</button>}
        </div>
      ))}
    </>
  );
}
