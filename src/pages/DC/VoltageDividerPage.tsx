import Calculator from '../../components/Calculator/Calculator';
import { VoltageDividerDiagram } from '../../components/CircuitDiagram';
import { voltageDivider } from '../../modules/dc';
import { parseWithUnit } from '../../utils/units';

export default function VoltageDividerPage() {
  return (
    <Calculator
      title="Voltage Divider"
      description="Calculate output voltage: Vout = Vin × R2 / (R1 + R2)"
      variant="dc"
      fields={[
        { id: 'Vin', label: 'Input Voltage (Vin)', placeholder: '12', unit: 'V' },
        { id: 'R1', label: 'R1 (top resistor)', placeholder: '4k', unit: 'Ω' },
        { id: 'R2', label: 'R2 (bottom resistor)', placeholder: '8k', unit: 'Ω' },
      ]}
      examples={[{ label: '12V, 4kΩ, 8kΩ', values: { Vin: '12', R1: '4k', R2: '8k' } }]}
      diagram={<VoltageDividerDiagram labels={{ Vin: 'Vin', R1: 'R1', R2: 'R2' }} />}
      onCalculate={(v) => {
        const vin = parseWithUnit(v.Vin);
        const r1 = parseWithUnit(v.R1);
        const r2 = parseWithUnit(v.R2);
        if (vin === null || r1 === null || r2 === null) throw new Error('All fields are required.');
        return voltageDivider(vin, r1, r2);
      }}
    />
  );
}
