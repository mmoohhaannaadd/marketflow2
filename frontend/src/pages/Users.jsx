import { useState } from 'react';
import { api, useLoad } from '../api';

export const route = { path: '/users', label: 'Staff', role: 'ADMIN', order: 4 };

const empty = { fullName: '', email: '', password: '', staffTitle: 'DESIGNER' };

export default function Users() {
  const { data, error, reload } = useLoad('/users');
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState('');
  const field = (name) => ({
    value: form[name],
    required: true,
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  async function run(action) {
    try {
      await action();
      setMessage('');
      reload();
    } catch (err) {
      setMessage(err.message);
    }
  }

  const add = (e) => {
    e.preventDefault();
    run(async () => {
      await api('/users', 'POST', form);
      setForm(empty);
    });
  };

  const deactivate = (id) =>
    run(async () => {
      try {
        await api(`/users/${id}/deactivate`, 'PATCH');
      } catch (err) {
        const reassignTo = window.prompt(`${err.message}. New staff ID:`);
        if (!reassignTo) throw err;
        await api(`/users/${id}/deactivate`, 'PATCH', { reassignTo: Number(reassignTo) });
      }
    });

  return (
    <>
      <h2>Staff</h2>
      <form onSubmit={add} className="row">
        <input placeholder="Full name" {...field('fullName')} />
        <input type="email" placeholder="Email" {...field('email')} />
        <input type="password" placeholder="Password (8+)" {...field('password')} />
        <select {...field('staffTitle')}>
          {['DESIGNER', 'EDITOR', 'PHOTOGRAPHER', 'WRITER'].map((t) => <option key={t}>{t}</option>)}
        </select>
        <button>Add</button>
      </form>
      <p className="error">{error || message}</p>
      {!data && !error && <p>Loading...</p>}
      {data?.map((u) => (
        <div className="card" key={u.id}>
          #{u.id} <b>{u.fullName}</b> - {u.email} - {u.staffTitle || u.role}
          {!u.isActive && ' (deactivated)'}{' '}
          {u.isActive && u.role === 'STAFF' && <button onClick={() => deactivate(u.id)}>Deactivate</button>}
        </div>
      ))}
    </>
  );
}
