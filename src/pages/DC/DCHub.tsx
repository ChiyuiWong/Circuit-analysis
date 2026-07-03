import { Link, Outlet, useLocation } from 'react-router-dom';
import './DCHub.css';

const tools = [
  { path: 'ohms-law', label: "Ohm's Law" },
  { path: 'series-parallel', label: 'Series & Parallel' },
  { path: 'voltage-divider', label: 'Voltage Divider' },
  { path: 'current-divider', label: 'Current Divider' },
  { path: 'nodal', label: 'Nodal Analysis' },
  { path: 'thevenin', label: 'Thevenin & Norton' },
];

export default function DCHub() {
  const location = useLocation();
  const isIndex = location.pathname === '/dc' || location.pathname === '/dc/';

  if (!isIndex) return <Outlet />;

  return (
    <div className="hub">
      <h1>DC Circuits</h1>
      <p className="hub-desc">Direct current analysis tools with step-by-step solutions.</p>
      <div className="hub-grid">
        {tools.map((t) => (
          <Link key={t.path} to={`/dc/${t.path}`} className="hub-card hub-dc">
            {t.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
