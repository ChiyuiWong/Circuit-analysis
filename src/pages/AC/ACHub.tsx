import { Link, Outlet, useLocation } from 'react-router-dom';
import '../DC/DCHub.css';

const tools = [
  { path: 'impedance', label: 'Impedance (R, L, C)' },
  { path: 'series', label: 'Series AC' },
  { path: 'parallel', label: 'Parallel AC' },
  { path: 'phasor', label: 'Phasor Analysis' },
  { path: 'power', label: 'AC Power' },
  { path: 'resonance', label: 'RLC Resonance' },
];

export default function ACHub() {
  const location = useLocation();
  const isIndex = location.pathname === '/ac' || location.pathname === '/ac/';

  if (!isIndex) return <Outlet />;

  return (
    <div className="hub">
      <h1>AC Circuits</h1>
      <p className="hub-desc">Alternating current analysis with phasors and complex impedance.</p>
      <div className="hub-grid">
        {tools.map((t) => (
          <Link key={t.path} to={`/ac/${t.path}`} className="hub-card hub-ac">
            {t.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
