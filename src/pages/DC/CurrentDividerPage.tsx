import Calculator from '../../components/Calculator/Calculator';
import { CurrentDividerDiagram } from '../../components/CircuitDiagram';
import { currentDivider } from '../../modules/dc';
import { parseWithUnit } from '../../utils/units';

export default function CurrentDividerPage() {
  return (
    <Calculator
      title="Current Divider"
      description="Split total current between two parallel resistors."
      variant="dc"
      fields={[
        { id: 'Itotal', label: 'Total Current', placeholder: '6 or 500m', unit: 'A' },
        { id: 'R1', label: 'R1', placeholder: '4', unit: 'Ω' },
        { id: 'R2', label: 'R2', placeholder: '8', unit: 'Ω' },
      ]}
      examples={[{ label: '6A, 4Ω, 8Ω', values: { Itotal: '6', R1: '4', R2: '8' } }]}
      diagram={<CurrentDividerDiagram labels={{ R1: 'R1', R2: 'R2' }} />}
      onCalculate={(v) => {
        const iTotal = parseWithUnit(v.Itotal);
        const r1 = parseWithUnit(v.R1);
        const r2 = parseWithUnit(v.R2);
        if (iTotal === null || r1 === null || r2 === null) throw new Error('All fields are required.');
        return currentDivider(iTotal, r1, r2);
      }}
    />
  );
}
