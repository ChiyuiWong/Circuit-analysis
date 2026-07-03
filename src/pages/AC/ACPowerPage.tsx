import Calculator from '../../components/Calculator/Calculator';
import PhasorDiagram from '../../components/PhasorDiagram/PhasorDiagram';
import { acPower } from '../../modules/ac';
import { parseWithUnit } from '../../utils/units';

export default function ACPowerPage() {
  return (
    <Calculator
      title="AC Power"
      description="Calculate real (P), reactive (Q), and apparent (S) power from Vrms, Irms, and power factor."
      variant="ac"
      fields={[
        { id: 'Vrms', label: 'Vrms', placeholder: '120', unit: 'V' },
        { id: 'Irms', label: 'Irms', placeholder: '5', unit: 'A' },
        { id: 'pf', label: 'Power Factor (cos φ)', placeholder: '0.85', hint: 'Between -1 and 1' },
      ]}
      examples={[
        { label: '120V, 5A, pf=0.85', values: { Vrms: '120', Irms: '5', pf: '0.85' } },
      ]}
      diagram={<PhasorDiagram vAngle={0} iAngle={-31.8} vLabel="S" iLabel="P" />}
      onCalculate={(v) => {
        const vRms = parseWithUnit(v.Vrms);
        const iRms = parseWithUnit(v.Irms);
        const pf = parseFloat(v.pf);
        if (vRms === null || iRms === null || isNaN(pf)) {
          throw new Error('All fields are required.');
        }
        return acPower(vRms, iRms, pf);
      }}
    />
  );
}
