import Calculator from '../../components/Calculator/Calculator';
import { SeriesACDiagram } from '../../components/CircuitDiagram';
import { seriesAC } from '../../modules/ac';
import { parseWithUnit } from '../../utils/units';

export default function SeriesACPage() {
  return (
    <Calculator
      title="Series AC Circuit"
      description="Total impedance of R, L, and C in series. Set C=0 for RL circuit."
      variant="ac"
      fields={[
        { id: 'R', label: 'R', placeholder: '50', unit: 'Ω' },
        { id: 'L', label: 'L', placeholder: '5m', unit: 'H' },
        { id: 'C', label: 'C (0 if none)', placeholder: '100n', unit: 'F' },
        { id: 'f', label: 'Frequency', placeholder: '1k', unit: 'Hz' },
      ]}
      examples={[
        { label: '50Ω, 5mH, 100nF @ 1kHz', values: { R: '50', L: '5m', C: '100n', f: '1k' } },
      ]}
      diagram={<SeriesACDiagram labels={{ f: 'f' }} />}
      onCalculate={(v) => {
        const r = parseWithUnit(v.R) ?? 0;
        const l = parseWithUnit(v.L) ?? 0;
        const c = parseWithUnit(v.C) ?? 0;
        const f = parseWithUnit(v.f);
        if (f === null) throw new Error('Frequency is required.');
        return seriesAC(r, l, c, f);
      }}
    />
  );
}
