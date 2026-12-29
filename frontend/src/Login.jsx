import { useState } from 'react';
import { api } from './api';
import Icon from './Icon';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    try {
      const { token, user } = await api('/auth/login', 'POST', { email, password });
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      window.location.href = '/tasks';
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="login" onSubmit={submit}>
      <div className="logo"><Icon name="logo" /> MarketFlow</div>
      <p>Sign in to continue</p>
      <input type="email" placeholder="Email" required value={email}
        onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" required value={password}
        onChange={(e) => setPassword(e.target.value)} />
      <button>Login</button>
      <p className="error">{error}</p>
    </form>
  );
}
