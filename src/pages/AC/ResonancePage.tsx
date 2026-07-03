import Calculator from '../../components/Calculator/Calculator';
import { ResonanceDiagram } from '../../components/CircuitDiagram';
import { rlcResonance } from '../../modules/ac';
import { parseWithUnit } from '../../utils/units';

export default function ResonancePage() {
  return (
    <Calculator
      title="RLC Resonance"
      description="Find resonant frequency f₀, quality factor Q, and bandwidth for a series RLC circuit."
      variant="ac"
      fields={[
        { id: 'R', label: 'R', placeholder: '10', unit: 'Ω' },
        { id: 'L', label: 'L', placeholder: '1m', unit: 'H' },
        { id: 'C', label: 'C', placeholder: '100n', unit: 'F' },
      ]}
      examples={[
        { label: 'R=10Ω, L=1mH, C=100nF', values: { R: '10', L: '1m', C: '100n' } },
      ]}
      diagram={<ResonanceDiagram labels={{ f0: 'f₀' }} />}
      onCalculate={(v) => {
        const r = parseWithUnit(v.R);
        const l = parseWithUnit(v.L);
        const c = parseWithUnit(v.C);
        if (r === null || l === null || c === null) throw new Error('All fields are required.');
        return rlcResonance(r, l, c);
      }}
    />
  );
}
