import Calculator from '../../components/Calculator/Calculator';
import { NodalDiagram } from '../../components/CircuitDiagram';
import { nodalAnalysis2Node } from '../../modules/dc';
import { parseWithUnit } from '../../utils/units';

export default function NodalPage() {
  return (
    <Calculator
      title="Nodal Analysis (2-Node)"
      description="KCL at node V1: connected to ground via R1, to voltage source via R2, with current source into the node."
      variant="dc"
      fields={[
        { id: 'R1', label: 'R1 (to ground)', placeholder: '2k', unit: 'Ω' },
        { id: 'R2', label: 'R2 (to Vsource)', placeholder: '4k', unit: 'Ω' },
        { id: 'Vsource', label: 'Voltage Source', placeholder: '12', unit: 'V' },
        { id: 'Isource', label: 'Current Source (into node)', placeholder: '1m', unit: 'A' },
      ]}
      examples={[
        { label: 'R1=2k, R2=4k, V=12V, I=1mA', values: { R1: '2k', R2: '4k', Vsource: '12', Isource: '1m' } },
      ]}
      diagram={<NodalDiagram labels={{ V1: 'V1' }} />}
      onCalculate={(v) => {
        const r1 = parseWithUnit(v.R1);
        const r2 = parseWithUnit(v.R2);
        const vSource = parseWithUnit(v.Vsource);
        const iSource = parseWithUnit(v.Isource);
        if (r1 === null || r2 === null || vSource === null || iSource === null) {
          throw new Error('All fields are required.');
        }
        return nodalAnalysis2Node(r1, r2, vSource, iSource);
      }}
    />
  );
}
