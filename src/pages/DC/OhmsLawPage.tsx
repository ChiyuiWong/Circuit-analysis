import Calculator from '../../components/Calculator/Calculator';
import { OhmsLawDiagram } from '../../components/CircuitDiagram';
import { ohmsLaw } from '../../modules/dc';
import { parseWithUnit } from '../../utils/units';

export default function OhmsLawPage() {
  return (
    <Calculator
      title="Ohm's Law & Power"
      description="Enter any two of voltage (V), current (I), and resistance (R). Leave the unknown blank. Supports prefixes: m, k, M."
      variant="dc"
      fields={[
        { id: 'V', label: 'Voltage (V)', placeholder: 'e.g. 12 or 12k', hint: 'Leave blank if unknown', unit: 'V' },
        { id: 'I', label: 'Current (I)', placeholder: 'e.g. 2 or 500m', hint: 'Leave blank if unknown', unit: 'A' },
        { id: 'R', label: 'Resistance (R)', placeholder: 'e.g. 6 or 4.7k', hint: 'Leave blank if unknown', unit: 'Ω' },
      ]}
      examples={[
        { label: '12V, 2A → find R', values: { V: '12', I: '2', R: '' } },
        { label: '9V, 3kΩ → find I', values: { V: '9', I: '', R: '3k' } },
      ]}
      diagram={<OhmsLawDiagram labels={{ V: 'V', I: 'I', R: 'R' }} />}
      onCalculate={(v) => {
        const voltage = v.V ? parseWithUnit(v.V) : null;
        const current = v.I ? parseWithUnit(v.I) : null;
        const resistance = v.R ? parseWithUnit(v.R) : null;
        return ohmsLaw(voltage, current, resistance);
      }}
    />
  );
}
