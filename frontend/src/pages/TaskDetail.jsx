import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { api, useLoad, getUser } from '../api';

export const route = { path: '/tasks/:id' };

export default function TaskDetail() {
  const { id } = useParams();
  const task = useLoad(`/tasks/${id}`);
  const comments = useLoad(`/tasks/${id}/comments`);
  const history = useLoad(`/tasks/${id}/history`);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const user = getUser();

  async function run(path, method = 'POST', body) {
    try {
      await api(`/tasks/${id}/${path}`, method, body);
      setError('');
      setText('');
      task.reload();
      comments.reload();
      history.reload();
    } catch (err) {
      setError(err.message);
    }
  }

  const t = task.data;
  if (task.error) return <p className="error">{task.error}</p>;
  if (!t) return <p>Loading...</p>;
  const isAdmin = user.role === 'ADMIN';
  const isMine = t.assigneeId === user.id;

  return (
    <>
      <h2>{t.title}</h2>
      <div className="card">
        <p>{t.description}</p>
        <p>{t.client.companyName} - {t.assignee.fullName} - {t.taskType} - due {t.deadline}</p>
        <p>Status: <b>{t.status}</b> {t.publishedAt && '(published)'}</p>
        {t.deliverableUrl && <a href={t.deliverableUrl} target="_blank" rel="noreferrer">Open work</a>}
      </div>

      <input placeholder="Comment, note or work link" value={text} onChange={(e) => setText(e.target.value)} />{' '}
      <button onClick={() => run('comments', 'POST', { body: text })}>Comment</button>{' '}
      {isMine && t.status === 'TODO' && <button onClick={() => run('start')}>Start</button>}
      {isMine && t.status === 'IN_PROGRESS' &&
        <button onClick={() => run('submit', 'POST', { deliverableUrl: text })}>Submit for review</button>}
      {isAdmin && t.status === 'IN_REVIEW' && (
        <>
          <button onClick={() => run('approve')}>Approve</button>{' '}
          <button onClick={() => run('reject', 'POST', { note: text })}>Reject with note</button>
        </>
      )}
      {isAdmin && t.status === 'DONE' && !t.publishedAt &&
        <button onClick={() => run('publish', 'PATCH')}>Mark as published</button>}
      <p className="error">{error}</p>

      <h3>Comments</h3>
      {comments.data?.map((c) => <div className="card" key={c.id}><small>{c.kind}</small> {c.body}</div>)}
      <h3>History</h3>
      {history.data?.map((h) => (
        <p key={h.id}>
          {h.fromStatus} to {h.toStatus} by user #{h.changedBy} at {new Date(h.changedAt).toLocaleString()}
        </p>
      ))}
    </>
  );
}
