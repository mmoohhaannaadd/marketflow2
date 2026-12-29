import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { logout } from './api';
import Icon from './Icon';

// top bar + side menu around every page
export default function Layout({ user, links, children }) {
  const [open, setOpen] = useState(false);
  // "/clients" gives "page-clients", so style.css can lay out each page
  const page = useLocation().pathname.slice(1).replace(/\/.*/, '-details');

  return (
    <>
      <header>
        <div className="user">
          <span className="avatar">{user.fullName[0]}</span>
          <b>{user.fullName}</b>
          <span className="badge">{user.role}</span>
        </div>
        <div className="logo"><Icon name="logo" /> MarketFlow</div>
        <button className="logout" onClick={logout}><Icon name="logout" /> Logout</button>
      </header>
      <nav className={open ? 'open' : ''}>
        <button className="toggle" onClick={() => setOpen(!open)} aria-label="Open or close the menu">
          <Icon name={open ? 'close' : 'open'} />
        </button>
        {links.map(({ route }) => (
          <NavLink key={route.path} to={route.path} end title={route.label}>
            <Icon name={route.path} /> <span>{route.label}</span>
          </NavLink>
        ))}
      </nav>
      <main className={`page-${page}`}>{children}</main>
    </>
  );
}
