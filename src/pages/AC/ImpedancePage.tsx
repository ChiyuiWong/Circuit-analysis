import Calculator from '../../components/Calculator/Calculator';
import { SeriesACDiagram } from '../../components/CircuitDiagram';
import { componentImpedances } from '../../modules/ac';
import { parseWithUnit } from '../../utils/units';

export default function ImpedancePage() {
  return (
    <Calculator
      title="Component Impedances"
      description="Calculate Z_R, Z_L, and Z_C at frequency f. Set C=0 to omit capacitor."
      variant="ac"
      fields={[
        { id: 'R', label: 'Resistance (R)', placeholder: '100', unit: 'Ω' },
        { id: 'L', label: 'Inductance (L)', placeholder: '10m', unit: 'H' },
        { id: 'C', label: 'Capacitance (C)', placeholder: '100n or 0', unit: 'F' },
        { id: 'f', label: 'Frequency (f)', placeholder: '1k or 60', unit: 'Hz' },
      ]}
      examples={[
        { label: 'R=100Ω, L=10mH, C=100nF, f=1kHz', values: { R: '100', L: '10m', C: '100n', f: '1k' } },
      ]}
      diagram={<SeriesACDiagram labels={{ f: 'f' }} />}
      onCalculate={(v) => {
        const r = parseWithUnit(v.R) ?? 0;
        const l = parseWithUnit(v.L) ?? 0;
        const c = parseWithUnit(v.C) ?? 0;
        const f = parseWithUnit(v.f);
        if (f === null) throw new Error('Frequency is required.');
        return componentImpedances(r, l, c, f);
      }}
    />
  );
}
