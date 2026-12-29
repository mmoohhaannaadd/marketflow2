import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLoad } from '../api';

export const route = { path: '/tasks', label: 'Tasks', order: 1 };

const COLUMNS = ['TODO', 'IN_PROGRESS', 'IN_REVIEW', 'DONE'];

export default function Board() {
  const [type, setType] = useState('');
  const [clientId, setClientId] = useState('');
  const clients = useLoad('/clients');
  const { data, error } = useLoad(`/tasks?type=${type}&clientId=${clientId}`);

  return (
    <>
      <h2>Task Board</h2>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">All types</option>
        {['POST', 'VIDEO', 'PHOTO', 'CAPTION'].map((t) => <option key={t}>{t}</option>)}
      </select>{' '}
      <select value={clientId} onChange={(e) => setClientId(e.target.value)}>
        <option value="">All clients</option>
        {clients.data?.map((c) => <option key={c.id} value={c.id}>{c.companyName}</option>)}
      </select>
      <p className="error">{error}</p>
      {!data && !error && <p>Loading...</p>}
      <div className="board">
        {COLUMNS.map((status) => (
          <div key={status}>
            <h3>{status}</h3>
            {data?.filter((t) => t.status === status).map((t) => (
              <div className="card" key={t.id}>
                <Link to={`/tasks/${t.id}`}>{t.title}</Link>
                <p>{t.client.companyName} - {t.assignee.fullName}</p>
                <small>{t.deadline}</small>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
