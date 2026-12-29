import { useLoad } from '../api';

export const route = { path: '/dashboard', label: 'Dashboard', role: 'ADMIN', order: 5 };

function Counts({ title, counts }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      {Object.entries(counts).map(([name, n]) => <p key={name}>{name}: <b>{n}</b></p>)}
    </div>
  );
}

export default function Dashboard() {
  const { data, error } = useLoad('/dashboard');
  if (error) return <p className="error">{error}</p>;
  if (!data) return <p>Loading...</p>;
  return (
    <>
      <h2>Dashboard</h2>
      <div className="board">
        <Counts title="By status" counts={data.byStatus} />
        <Counts title="By staff" counts={data.byAssignee} />
        <Counts title="By client" counts={data.byClient} />
        <div className="card">
          <h3>Overdue</h3>
          {data.overdue.map((t) => <p key={t.id}>{t.title} ({t.deadline})</p>)}
          {data.overdue.length === 0 && <p>None</p>}
        </div>
      </div>
    </>
  );
}
