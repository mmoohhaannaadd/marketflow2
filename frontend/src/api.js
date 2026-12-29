import { useCallback, useEffect, useState } from 'react';

export const getUser = () => JSON.parse(localStorage.getItem('user'));

export function logout() {
  localStorage.clear();
  window.location.href = '/';
}

// one helper for all API requests
export async function api(path, method = 'GET', body) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path !== '/auth/login') logout();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

// loads data and gives loading / error / reload
export function useLoad(path) {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const reload = useCallback(() => {
    api(path)
      .then((d) => { setData(d); setError(''); })
      .catch((e) => setError(e.message));
  }, [path]);
  useEffect(reload, [reload]);
  return { data, error, reload };
}
