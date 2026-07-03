import Calculator from '../../components/Calculator/Calculator';
import { SeriesACDiagram } from '../../components/CircuitDiagram';
import { parallelAC } from '../../modules/ac';
import { parseWithUnit } from '../../utils/units';

export default function ParallelACPage() {
  return (
    <Calculator
      title="Parallel AC Circuit"
      description="Total impedance of R, L, and C in parallel."
      variant="ac"
      fields={[
        { id: 'R', label: 'R', placeholder: '100', unit: 'Ω' },
        { id: 'L', label: 'L', placeholder: '10m', unit: 'H' },
        { id: 'C', label: 'C (0 if none)', placeholder: '100n', unit: 'F' },
        { id: 'f', label: 'Frequency', placeholder: '60', unit: 'Hz' },
      ]}
      examples={[
        { label: '100Ω, 10mH, 100nF @ 60Hz', values: { R: '100', L: '10m', C: '100n', f: '60' } },
      ]}
      diagram={<SeriesACDiagram labels={{ f: 'f' }} />}
      onCalculate={(v) => {
        const r = parseWithUnit(v.R);
        const l = parseWithUnit(v.L) ?? 0;
        const c = parseWithUnit(v.C) ?? 0;
        const f = parseWithUnit(v.f);
        if (r === null || f === null) throw new Error('R and frequency are required.');
        return parallelAC(r, l, c, f);
      }}
    />
  );
}
