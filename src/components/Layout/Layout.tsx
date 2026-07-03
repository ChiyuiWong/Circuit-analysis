import { Link, Outlet, useLocation } from 'react-router-dom';
import './Layout.css';

const navItems = [
  { path: '/', label: 'Home' },
  { path: '/dc', label: 'DC Circuits' },
  { path: '/ac', label: 'AC Circuits' },
  { path: '/circuit-lab', label: 'Circuit Lab' },
  { path: '/reference', label: 'Formulas' },
];

export default function Layout() {
  const location = useLocation();
  const isDC = location.pathname.startsWith('/dc');
  const isAC = location.pathname.startsWith('/ac');

  return (
    <div className={`layout ${isDC ? 'theme-dc' : ''} ${isAC ? 'theme-ac' : ''}`}>
      <header className="header">
        <div className="header-inner">
          <Link to="/" className="logo">
            <span className="logo-icon">⚡</span>
            Circuit Analysis
          </Link>
          <nav className="nav">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={
                  item.path === '/'
                    ? location.pathname === '/'
                      ? 'nav-link active'
                      : 'nav-link'
                    : location.pathname.startsWith(item.path)
                      ? 'nav-link active'
                      : 'nav-link'
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="main">
        <Outlet />
      </main>
      <footer className="footer">
        Circuit Theory Learning Tool — DC &amp; AC Analysis
      </footer>
    </div>
  );
}
