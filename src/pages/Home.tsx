import { Link } from 'react-router-dom';
import './Home.css';

const dcTools = [
  { path: '/dc/ohms-law', title: "Ohm's Law & Power", desc: 'Solve V, I, R and power from any two values' },
  { path: '/dc/series-parallel', title: 'Series & Parallel', desc: 'Equivalent resistance for resistor networks' },
  { path: '/dc/voltage-divider', title: 'Voltage Divider', desc: 'Output voltage from a resistive divider' },
  { path: '/dc/current-divider', title: 'Current Divider', desc: 'Branch currents in parallel resistors' },
  { path: '/dc/nodal', title: 'Nodal Analysis', desc: 'KCL at a node with sources and resistors' },
  { path: '/dc/thevenin', title: 'Thevenin & Norton', desc: 'Equivalent circuits from Voc and Isc' },
];

const acTools = [
  { path: '/ac/impedance', title: 'Impedance (R, L, C)', desc: 'Component impedances at frequency f' },
  { path: '/ac/series', title: 'Series AC Circuit', desc: 'Total impedance of series RLC' },
  { path: '/ac/parallel', title: 'Parallel AC Circuit', desc: 'Total impedance of parallel RLC' },
  { path: '/ac/phasor', title: 'Phasor Analysis', desc: 'V = IZ using phasor notation' },
  { path: '/ac/power', title: 'AC Power', desc: 'Real, reactive, and apparent power' },
  { path: '/ac/resonance', title: 'RLC Resonance', desc: 'Resonant frequency and Q factor' },
];

const labTools = [
  {
    path: '/circuit-lab',
    title: 'Circuit Lab',
    desc: 'Draw a circuit graph, enter values, and solve node voltages and branch currents',
  },
];

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Circuit Theory Analysis</h1>
        <p>
          Interactive DC and AC calculators with step-by-step solutions.
          Built for students learning circuit analysis — see the method, not just the answer.
        </p>
        <Link to="/reference" className="hero-link">
          View formula reference →
        </Link>
      </section>

      <section className="module-section">
        <h2 className="module-title dc">DC Circuits</h2>
        <div className="card-grid">
          {dcTools.map((tool) => (
            <Link key={tool.path} to={tool.path} className="card card-dc">
              <h3>{tool.title}</h3>
              <p>{tool.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="module-section">
        <h2 className="module-title ac">AC Circuits</h2>
        <div className="card-grid">
          {acTools.map((tool) => (
            <Link key={tool.path} to={tool.path} className="card card-ac">
              <h3>{tool.title}</h3>
              <p>{tool.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="module-section">
        <h2 className="module-title">Circuit Lab</h2>
        <div className="card-grid">
          {labTools.map((tool) => (
            <Link key={tool.path} to={tool.path} className="card">
              <h3>{tool.title}</h3>
              <p>{tool.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
