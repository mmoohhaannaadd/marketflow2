import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { getUser } from './api';
import Layout from './Layout';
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
      <Layout user={user} links={allowed.filter((p) => p.route.label)}>
        <Routes>
          {allowed.map((p) => (
            <Route key={p.route.path} path={p.route.path} element={<p.default />} />
          ))}
          <Route path="*" element={<Navigate to="/tasks" />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
