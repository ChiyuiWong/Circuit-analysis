import { useState } from 'react';
import Calculator from '../../components/Calculator/Calculator';
import PhasorDiagram from '../../components/PhasorDiagram/PhasorDiagram';
import { phasorAnalysis, getPhasorAngles } from '../../modules/ac';
import { parseWithUnit } from '../../utils/units';

export default function PhasorPage() {
  const [angles, setAngles] = useState({ vAngle: 0, iAngle: 0 });

  return (
    <Calculator
      title="Phasor Analysis"
      description="Solve V = I × Z. Enter voltage OR current magnitude (leave the other blank). Angles in degrees."
      variant="ac"
      fields={[
        { id: 'Vmag', label: 'Voltage magnitude', placeholder: '120', hint: 'Leave blank to solve V', unit: 'V' },
        { id: 'Vangle', label: 'Voltage angle', placeholder: '0', unit: '°' },
        { id: 'Imag', label: 'Current magnitude', placeholder: '2', hint: 'Leave blank to solve I', unit: 'A' },
        { id: 'Iangle', label: 'Current angle', placeholder: '-30', unit: '°' },
        { id: 'Zmag', label: 'Impedance |Z|', placeholder: '50', unit: 'Ω' },
        { id: 'Zangle', label: 'Impedance angle', placeholder: '45', unit: '°' },
      ]}
      examples={[
        { label: 'I=2∠-30°, Z=50∠45°', values: { Vmag: '', Vangle: '0', Imag: '2', Iangle: '-30', Zmag: '50', Zangle: '45' } },
        { label: 'V=120∠0°, Z=60∠0°', values: { Vmag: '120', Vangle: '0', Imag: '', Iangle: '0', Zmag: '60', Zangle: '0' } },
      ]}
      diagram={
        <PhasorDiagram vAngle={angles.vAngle} iAngle={angles.iAngle} />
      }
      onCalculate={(v) => {
        const vMag = v.Vmag ? parseWithUnit(v.Vmag) : null;
        const iMag = v.Imag ? parseWithUnit(v.Imag) : null;
        const zMag = parseWithUnit(v.Zmag);
        const zAngle = parseFloat(v.Zangle) || 0;
        const vAngle = v.Vangle ? parseFloat(v.Vangle) : null;
        const iAngle = v.Iangle ? parseFloat(v.Iangle) : null;
        if (zMag === null) throw new Error('Impedance magnitude is required.');
        if (vMag === null && iMag === null) throw new Error('Enter voltage or current magnitude.');
        const result = phasorAnalysis(vMag, vAngle, iMag, iAngle, zMag, zAngle);
        const ph = getPhasorAngles(vMag, vAngle, iMag, iAngle, zMag, zAngle);
        setAngles(ph);
        return result;
      }}
    />
  );
}
