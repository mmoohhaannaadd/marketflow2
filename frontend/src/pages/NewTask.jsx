import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, useLoad } from '../api';

export const route = { path: '/new-task', label: 'New Task', role: 'ADMIN', order: 3 };

const empty = { clientId: '', assigneeId: '', title: '', description: '', taskType: 'POST', deadline: '' };

export default function NewTask() {
  const clients = useLoad('/clients');
  const users = useLoad('/users');
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const field = (name) => ({
    value: form[name],
    required: name !== 'description',
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
  });

  async function submit(e) {
    e.preventDefault();
    try {
      await api('/tasks', 'POST', form);
      navigate('/tasks');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={submit} className="card">
      <h2>New Task</h2>
      <select {...field('clientId')}>
        <option value="">Client...</option>
        {clients.data?.map((c) => <option key={c.id} value={c.id}>{c.companyName}</option>)}
      </select>{' '}
      <select {...field('assigneeId')}>
        <option value="">Assignee...</option>
        {users.data?.filter((u) => u.role === 'STAFF' && u.isActive)
          .map((u) => <option key={u.id} value={u.id}>{u.fullName}</option>)}
      </select>{' '}
      <select {...field('taskType')}>
        {['POST', 'VIDEO', 'PHOTO', 'CAPTION'].map((t) => <option key={t}>{t}</option>)}
      </select>
      <div><input placeholder="Title" {...field('title')} /></div>
      <div><textarea placeholder="Description" {...field('description')} /></div>
      <div><input type="date" {...field('deadline')} /></div>
      <button>Create</button>
      <p className="error">{error || clients.error || users.error}</p>
    </form>
  );
}
