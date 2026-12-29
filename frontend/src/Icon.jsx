// small line icons, the key is the page path or the action name
const PATHS = {
  logo: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM16 8l-2 6-6 2 2-6z',
  '/tasks': 'M4 4h5v16H4zM15 4h5v10h-5z',
  '/clients': 'M6 21V3h12v18M3 21h18M10 7h.01M14 7h.01M10 11h.01M14 11h.01M10 21v-5h4v5',
  '/new-task': 'M12 5v14M5 12h14',
  '/users': 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-4',
  '/dashboard': 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  logout: 'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9',
  open: 'M6 17l5-5-5-5M13 17l5-5-5-5',
  close: 'M18 17l-5-5 5-5M11 17l-5-5 5-5',
};

export default function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
