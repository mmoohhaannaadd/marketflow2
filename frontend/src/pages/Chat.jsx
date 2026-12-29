import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { api, useLoad } from '../api';

export const route = { path: '/clients/:id/chat' };

export default function Chat() {
  const { id } = useParams();
  const { data, error, reload } = useLoad(`/clients/${id}/ai/messages`);
  const [content, setContent] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function send(e) {
    e.preventDefault();
    setBusy(true);
    setMessage('');
    try {
      await api(`/clients/${id}/ai/messages`, 'POST', { content });
      setContent('');
      reload();
    } catch (err) {
      setMessage(err.message);
    }
    setBusy(false);
  }

  return (
    <>
      <h2>AI Assistant</h2>
      {data?.map((m) => (
        <div className="card" key={m.id}>
          <b>{m.role === 'USER' ? 'You' : 'AI'}: </b>{m.content}
        </div>
      ))}
      <form onSubmit={send} className="row">
        <input required placeholder="Ask about this client..." value={content}
          onChange={(e) => setContent(e.target.value)} />
        <button disabled={busy}>{busy ? 'Thinking...' : 'Send'}</button>
      </form>
      <p className="error">{error || message}</p>
    </>
  );
}
