import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import { getUser, logout } from './api';
import Login from './Login';
import './style.css';

// every file in pages/ is added automatically
const pages = Object.values(import.meta.glob('./pages/*.jsx', { eager: true }))
  .sort((a, b) => (a.route.order || 9) - (b.route.order || 9));

function App() {
  const user = getUser();
  if (!user) return <Login />;
  const allowed = pages.filter((p) => !p.route.role || p.route.role === user.role);

  return (
    <BrowserRouter>
      <nav>
        <b>MarketFlow</b>
        {allowed.filter((p) => p.route.label).map((p) => (
          <NavLink key={p.route.path} to={p.route.path}>{p.route.label}</NavLink>
        ))}
        <button onClick={logout}>Logout ({user.fullName})</button>
      </nav>
      <main>
        <Routes>
          {allowed.map((p) => (
            <Route key={p.route.path} path={p.route.path} element={<p.default />} />
          ))}
          <Route path="*" element={<Navigate to="/tasks" />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
