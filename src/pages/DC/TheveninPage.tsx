import Calculator from '../../components/Calculator/Calculator';
import { TheveninDiagram } from '../../components/CircuitDiagram';
import { theveninNorton } from '../../modules/dc';
import { parseWithUnit } from '../../utils/units';

export default function TheveninPage() {
  return (
    <Calculator
      title="Thevenin & Norton Equivalents"
      description="From open-circuit voltage (Voc) and short-circuit current (Isc), find equivalent resistance and Norton/Thevenin parameters."
      variant="dc"
      fields={[
        { id: 'Voc', label: 'Open-Circuit Voltage (Voc)', placeholder: '10', unit: 'V' },
        { id: 'Isc', label: 'Short-Circuit Current (Isc)', placeholder: '2', unit: 'A' },
      ]}
      examples={[{ label: 'Voc=10V, Isc=2A', values: { Voc: '10', Isc: '2' } }]}
      diagram={<TheveninDiagram labels={{ Voc: 'Voc', Req: 'Req' }} />}
      onCalculate={(v) => {
        const voc = parseWithUnit(v.Voc);
        const isc = parseWithUnit(v.Isc);
        if (voc === null || isc === null) throw new Error('Both Voc and Isc are required.');
        return theveninNorton(voc, isc);
      }}
    />
  );
}
