import { formatNumber, formatValue } from '../../utils/units';

export interface CalcResult {
  results: { label: string; value: string }[];
  steps: string[];
}

export function ohmsLaw(
  voltage: number | null,
  current: number | null,
  resistance: number | null
): CalcResult {
  const known = [voltage, current, resistance].filter((v) => v !== null).length;
  if (known < 2) {
    throw new Error('Enter at least 2 of V, I, and R to solve Ohm\'s law.');
  }

  let V = voltage;
  let I = current;
  let R = resistance;
  const steps: string[] = [];

  if (V === null && I !== null && R !== null) {
    steps.push('Using V = I × R');
    V = I * R;
    steps.push(`V = ${formatNumber(I)} × ${formatNumber(R)} = ${formatValue(V, 'V')}`);
  } else if (I === null && V !== null && R !== null) {
    if (R === 0) throw new Error('Resistance cannot be zero.');
    steps.push('Using I = V / R');
    I = V / R;
    steps.push(`I = ${formatNumber(V)} / ${formatNumber(R)} = ${formatValue(I!, 'A')}`);
  } else if (R === null && V !== null && I !== null) {
    if (I === 0) throw new Error('Current cannot be zero.');
    steps.push('Using R = V / I');
    R = V / I;
    steps.push(`R = ${formatNumber(V)} / ${formatNumber(I)} = ${formatValue(R!, 'Ω')}`);
  }

  const P = V! * I!;
  steps.push('Power: P = V × I');
  steps.push(`P = ${formatNumber(V!)} × ${formatNumber(I!)} = ${formatValue(P, 'W')}`);
  steps.push(`Also: P = I²R = ${formatValue(I! * I! * R!, 'W')}`);
  steps.push(`Also: P = V²/R = ${formatValue((V! * V!) / R!, 'W')}`);

  return {
    results: [
      { label: 'Voltage (V)', value: formatValue(V!, 'V') },
      { label: 'Current (I)', value: formatValue(I!, 'A') },
      { label: 'Resistance (R)', value: formatValue(R!, 'Ω') },
      { label: 'Power (P)', value: formatValue(P, 'W') },
    ],
    steps,
  };
}

export function seriesResistors(resistances: number[]): CalcResult {
  if (resistances.length < 2) throw new Error('Enter at least 2 resistors.');
  const req = resistances.reduce((a, b) => a + b, 0);
  const steps = [
    'Series: Req = R1 + R2 + ... + Rn',
    `Req = ${resistances.map((r) => formatNumber(r)).join(' + ')} = ${formatValue(req, 'Ω')}`,
    'Current is the same through all series elements.',
    'Voltage divides: Vi = I × Ri',
  ];
  return {
    results: [{ label: 'Equivalent Resistance', value: formatValue(req, 'Ω') }],
    steps,
  };
}

export function parallelResistors(resistances: number[]): CalcResult {
  if (resistances.length < 2) throw new Error('Enter at least 2 resistors.');
  if (resistances.some((r) => r === 0)) throw new Error('Resistance cannot be zero.');
  const invSum = resistances.reduce((sum, r) => sum + 1 / r, 0);
  const req = 1 / invSum;
  const steps = [
    'Parallel: 1/Req = 1/R1 + 1/R2 + ... + 1/Rn',
    `1/Req = ${resistances.map((r) => `1/${formatNumber(r)}`).join(' + ')} = ${formatNumber(invSum)}`,
    `Req = ${formatValue(req, 'Ω')}`,
    'Voltage is the same across all parallel branches.',
    'Current divides: Ii = V / Ri',
  ];
  return {
    results: [{ label: 'Equivalent Resistance', value: formatValue(req, 'Ω') }],
    steps,
  };
}

export function voltageDivider(vin: number, r1: number, r2: number): CalcResult {
  if (r1 <= 0 || r2 <= 0) throw new Error('Resistances must be positive.');
  const vout = (vin * r2) / (r1 + r2);
  const steps = [
    'Vout = Vin × R2 / (R1 + R2)',
    `Vout = ${formatNumber(vin)} × ${formatNumber(r2)} / (${formatNumber(r1)} + ${formatNumber(r2)})`,
    `Vout = ${formatValue(vout, 'V')}`,
    `Current: I = Vin / (R1 + R2) = ${formatValue(vin / (r1 + r2), 'A')}`,
  ];
  return {
    results: [
      { label: 'Output Voltage (Vout)', value: formatValue(vout, 'V') },
      { label: 'Total Current', value: formatValue(vin / (r1 + r2), 'A') },
    ],
    steps,
  };
}

export function currentDivider(iTotal: number, r1: number, r2: number): CalcResult {
  if (r1 <= 0 || r2 <= 0) throw new Error('Resistances must be positive.');
  const i1 = (iTotal * r2) / (r1 + r2);
  const i2 = (iTotal * r1) / (r1 + r2);
  const steps = [
    'I1 = Itotal × R2 / (R1 + R2)',
    `I1 = ${formatNumber(iTotal)} × ${formatNumber(r2)} / (${formatNumber(r1)} + ${formatNumber(r2)}) = ${formatValue(i1, 'A')}`,
    'I2 = Itotal × R1 / (R1 + R2)',
    `I2 = ${formatNumber(iTotal)} × ${formatNumber(r1)} / (${formatNumber(r1)} + ${formatNumber(r2)}) = ${formatValue(i2, 'A')}`,
    `Check: I1 + I2 = ${formatValue(i1 + i2, 'A')}`,
  ];
  return {
    results: [
      { label: 'Current through R1 (I1)', value: formatValue(i1, 'A') },
      { label: 'Current through R2 (I2)', value: formatValue(i2, 'A') },
    ],
    steps,
  };
}

/** Simple 2-node nodal: V1 connected to ground via R1, to Vsource via R2, Isource into node */
export function nodalAnalysis2Node(
  r1: number,
  r2: number,
  vSource: number,
  iSource: number
): CalcResult {
  if (r1 <= 0 || r2 <= 0) throw new Error('Resistances must be positive.');
  // KCL at node 1: (V1 - 0)/R1 + (V1 - Vsource)/R2 = Isource
  const g1 = 1 / r1;
  const g2 = 1 / r2;
  const v1 = (iSource + g2 * vSource) / (g1 + g2);
  const iR1 = v1 / r1;
  const iR2 = (v1 - vSource) / r2;

  const steps = [
    'KCL at Node 1: (V1/R1) + (V1 - Vsource)/R2 = Isource',
    `Conductances: G1 = 1/R1 = ${formatNumber(g1)} S, G2 = 1/R2 = ${formatNumber(g2)} S`,
    `V1 × (G1 + G2) = Isource + Vsource × G2`,
    `V1 = (${formatNumber(iSource)} + ${formatNumber(vSource)} × ${formatNumber(g2)}) / ${formatNumber(g1 + g2)}`,
    `V1 = ${formatValue(v1, 'V')}`,
    `Current through R1: I = V1/R1 = ${formatValue(iR1, 'A')}`,
    `Current through R2: I = (V1 - Vsource)/R2 = ${formatValue(iR2, 'A')}`,
  ];

  return {
    results: [
      { label: 'Node Voltage V1', value: formatValue(v1, 'V') },
      { label: 'Current through R1', value: formatValue(iR1, 'A') },
      { label: 'Current through R2', value: formatValue(iR2, 'A') },
    ],
    steps,
  };
}

export function theveninNorton(
  voc: number,
  isc: number
): CalcResult {
  if (isc === 0) throw new Error('Short-circuit current cannot be zero.');
  const req = voc / isc;
  const steps = [
    'Thevenin: Voc (open-circuit voltage), Req (equivalent resistance)',
    'Norton: Isc (short-circuit current), RN = Req',
    `Given Voc = ${formatValue(voc, 'V')}, Isc = ${formatValue(isc, 'A')}`,
    'Req = Voc / Isc',
    `Req = ${formatNumber(voc)} / ${formatNumber(isc)} = ${formatValue(req, 'Ω')}`,
    `Norton current IN = Isc = ${formatValue(isc, 'A')}`,
    `Thevenin voltage Vth = Voc = ${formatValue(voc, 'V')}`,
  ];
  return {
    results: [
      { label: 'Thevenin Voltage (Vth)', value: formatValue(voc, 'V') },
      { label: 'Norton Current (IN)', value: formatValue(isc, 'A') },
      { label: 'Equivalent Resistance (Req)', value: formatValue(req, 'Ω') },
    ],
    steps,
  };
}
