import { useMemo, useState } from 'react';
import katex from 'katex';
import 'katex/dist/katex.min.css';
import './Reference.css';

interface Formula {
  category: string;
  name: string;
  latex: string;
  description: string;
}

const formulas: Formula[] = [
  { category: 'DC', name: "Ohm's Law", latex: 'V = I R', description: 'Voltage equals current times resistance' },
  { category: 'DC', name: 'Power', latex: 'P = V I = I^2 R = \\frac{V^2}{R}', description: 'Electrical power dissipation' },
  { category: 'DC', name: 'Series Resistance', latex: 'R_{eq} = R_1 + R_2 + \\cdots + R_n', description: 'Resistors in series add' },
  { category: 'DC', name: 'Parallel Resistance', latex: '\\frac{1}{R_{eq}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\cdots', description: 'Reciprocals add in parallel' },
  { category: 'DC', name: 'Voltage Divider', latex: 'V_{out} = V_{in} \\frac{R_2}{R_1 + R_2}', description: 'Output from resistive divider' },
  { category: 'DC', name: 'Current Divider', latex: 'I_1 = I_{total} \\frac{R_2}{R_1 + R_2}', description: 'Current split in parallel branches' },
  { category: 'DC', name: 'KCL', latex: '\\sum I_{in} = \\sum I_{out}', description: 'Kirchhoff Current Law at a node' },
  { category: 'DC', name: 'KVL', latex: '\\sum V = 0', description: 'Kirchhoff Voltage Law around a loop' },
  { category: 'DC', name: 'Thevenin', latex: 'R_{th} = \\frac{V_{oc}}{I_{sc}}', description: 'Equivalent resistance from open/short' },
  { category: 'AC', name: 'Angular Frequency', latex: '\\omega = 2\\pi f', description: 'Radians per second' },
  { category: 'AC', name: 'Inductive Impedance', latex: 'Z_L = j\\omega L', description: 'Inductor impedance' },
  { category: 'AC', name: 'Capacitive Impedance', latex: 'Z_C = \\frac{1}{j\\omega C}', description: 'Capacitor impedance' },
  { category: 'AC', name: 'Phasor Ohm', latex: '\\mathbf{V} = \\mathbf{I}\\,\\mathbf{Z}', description: 'AC Ohm\'s law with phasors' },
  { category: 'AC', name: 'Apparent Power', latex: 'S = V_{rms} I_{rms}', description: 'VA — product of RMS values' },
  { category: 'AC', name: 'Real Power', latex: 'P = S \\cos\\varphi', description: 'Watts — average power' },
  { category: 'AC', name: 'Reactive Power', latex: 'Q = S \\sin\\varphi', description: 'VAR — energy storage' },
  { category: 'AC', name: 'Resonance', latex: 'f_0 = \\frac{1}{2\\pi\\sqrt{LC}}', description: 'Series/parallel LC resonant frequency' },
  { category: 'AC', name: 'Quality Factor', latex: 'Q = \\frac{\\omega_0 L}{R}', description: 'Sharpness of resonance' },
];

function FormulaCard({ formula }: { formula: Formula }) {
  const html = useMemo(
    () => katex.renderToString(formula.latex, { throwOnError: false, displayMode: true }),
    [formula.latex]
  );

  return (
    <div className={`formula-card formula-${formula.category.toLowerCase()}`}>
      <h3>{formula.name}</h3>
      <div className="formula-latex" dangerouslySetInnerHTML={{ __html: html }} />
      <p>{formula.description}</p>
    </div>
  );
}

export default function Reference() {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'DC' | 'AC'>('all');

  const filtered = formulas.filter((f) => {
    const matchCat = filter === 'all' || f.category === filter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      f.name.toLowerCase().includes(q) ||
      f.description.toLowerCase().includes(q) ||
      f.category.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  return (
    <div className="reference">
      <h1>Formula Reference</h1>
      <p className="ref-desc">Searchable cheat sheet for DC and AC circuit analysis.</p>

      <div className="ref-controls">
        <input
          type="search"
          placeholder="Search formulas..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="ref-search"
        />
        <div className="ref-filters">
          {(['all', 'DC', 'AC'] as const).map((f) => (
            <button
              key={f}
              type="button"
              className={`ref-filter ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All' : f}
            </button>
          ))}
        </div>
      </div>

      <div className="formula-grid">
        {filtered.map((f) => (
          <FormulaCard key={f.name} formula={f} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="ref-empty">No formulas match your search.</p>
      )}
    </div>
  );
}
