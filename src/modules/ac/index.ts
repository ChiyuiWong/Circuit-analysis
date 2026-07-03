import {
  complex,
  formatComplex,
  formatPolar,
  magnitude,
  phase,
  polarToRect,
  seriesImpedances,
  parallelImpedances,
  mul,
  div,
} from '../../utils/complex';
import { formatNumber, formatValue } from '../../utils/units';
import type { CalcResult } from '../dc';

export function componentImpedances(
  r: number,
  l: number,
  c: number,
  freq: number
): CalcResult {
  if (freq <= 0) throw new Error('Frequency must be positive.');
  const omega = 2 * Math.PI * freq;
  const zR = complex(r);
  const zL = complex(0, omega * l);
  const zC = c > 0 ? complex(0, -1 / (omega * c)) : complex(0);

  const steps = [
    `ω = 2πf = 2π × ${formatNumber(freq)} = ${formatNumber(omega)} rad/s`,
    `ZR = R = ${formatComplex(zR, ' Ω')}`,
    `ZL = jωL = j × ${formatNumber(omega)} × ${formatNumber(l)} = ${formatComplex(zL, ' Ω')}`,
    c > 0
      ? `ZC = 1/(jωC) = -j/(ωC) = ${formatComplex(zC, ' Ω')}`
      : 'ZC = ∞ (no capacitor)',
  ];

  const results = [
    { label: 'ZR', value: formatComplex(zR, ' Ω') },
    { label: 'ZL', value: formatComplex(zL, ' Ω') },
  ];
  if (c > 0) results.push({ label: 'ZC', value: formatComplex(zC, ' Ω') });

  return { results, steps };
}

export function seriesAC(
  r: number,
  l: number,
  c: number,
  freq: number
): CalcResult {
  if (freq <= 0) throw new Error('Frequency must be positive.');
  const omega = 2 * Math.PI * freq;
  const zR = complex(r);
  const zL = complex(0, omega * l);
  const impedances = [zR, zL];
  if (c > 0) impedances.push(complex(0, -1 / (omega * c)));

  const zTotal = seriesImpedances(impedances);
  const mag = magnitude(zTotal);
  const ang = phase(zTotal);

  const steps = [
    `ω = 2π × ${formatNumber(freq)} = ${formatNumber(omega)} rad/s`,
    `Series: Ztotal = ZR + ZL${c > 0 ? ' + ZC' : ''}`,
    `Ztotal = ${formatComplex(zTotal, ' Ω')}`,
    `|Z| = ${formatValue(mag, 'Ω')}, ∠Z = ${ang.toFixed(2)}°`,
  ];

  return {
    results: [
      { label: 'Total Impedance', value: formatComplex(zTotal, ' Ω') },
      { label: 'Magnitude |Z|', value: formatValue(mag, 'Ω') },
      { label: 'Phase ∠Z', value: `${ang.toFixed(2)}°` },
    ],
    steps,
  };
}

export function parallelAC(
  r: number,
  l: number,
  c: number,
  freq: number
): CalcResult {
  if (freq <= 0) throw new Error('Frequency must be positive.');
  if (r === 0) throw new Error('Resistance cannot be zero.');
  const omega = 2 * Math.PI * freq;
  const zR = complex(r);
  const zL = complex(0, omega * l);
  const impedances = [zR, zL];
  if (c > 0) impedances.push(complex(0, -1 / (omega * c)));

  const zTotal = parallelImpedances(impedances);
  const mag = magnitude(zTotal);
  const ang = phase(zTotal);

  const steps = [
    `ω = 2π × ${formatNumber(freq)} = ${formatNumber(omega)} rad/s`,
    'Parallel: 1/Ztotal = 1/ZR + 1/ZL' + (c > 0 ? ' + 1/ZC' : ''),
    `Ztotal = ${formatComplex(zTotal, ' Ω')}`,
    `|Z| = ${formatValue(mag, 'Ω')}, ∠Z = ${ang.toFixed(2)}°`,
  ];

  return {
    results: [
      { label: 'Total Impedance', value: formatComplex(zTotal, ' Ω') },
      { label: 'Magnitude |Z|', value: formatValue(mag, 'Ω') },
      { label: 'Phase ∠Z', value: `${ang.toFixed(2)}°` },
    ],
    steps,
  };
}

export function phasorAnalysis(
  vMag: number | null,
  vAngle: number | null,
  iMag: number | null,
  iAngle: number | null,
  zMag: number,
  zAngle: number
): CalcResult {
  const z = polarToRect(zMag, zAngle);
  const known = [vMag, iMag].filter((v) => v !== null).length;
  if (known < 1) throw new Error('Enter voltage or current magnitude.');

  let V = vMag !== null ? polarToRect(vMag, vAngle ?? 0) : null;
  let I = iMag !== null ? polarToRect(iMag, iAngle ?? 0) : null;
  const steps: string[] = [`Z = ${formatPolar(z, 'Ω')}`];

  if (V === null && I !== null) {
    steps.push('Using V = I × Z');
    V = mul(I, z);
    steps.push(`V = ${formatPolar(I, 'A')} × ${formatPolar(z, 'Ω')} = ${formatPolar(V, 'V')}`);
  } else if (I === null && V !== null) {
    steps.push('Using I = V / Z');
    I = div(V, z);
    steps.push(`I = ${formatPolar(V, 'V')} / ${formatPolar(z, 'Ω')} = ${formatPolar(I, 'A')}`);
  }

  return {
    results: [
      { label: 'Voltage Phasor V', value: formatPolar(V!, 'V') },
      { label: 'Current Phasor I', value: formatPolar(I!, 'A') },
      { label: 'Impedance Z', value: formatPolar(z, 'Ω') },
    ],
    steps,
  };
}

export function acPower(
  vRms: number,
  iRms: number,
  powerFactor: number
): CalcResult {
  if (powerFactor < -1 || powerFactor > 1) throw new Error('Power factor must be between -1 and 1.');
  const S = vRms * iRms;
  const P = S * powerFactor;
  const Q = S * Math.sqrt(Math.max(0, 1 - powerFactor * powerFactor));
  const phi = (Math.acos(Math.abs(powerFactor)) * 180) / Math.PI;

  const steps = [
    'Apparent power: S = Vrms × Irms',
    `S = ${formatNumber(vRms)} × ${formatNumber(iRms)} = ${formatValue(S, 'VA')}`,
    'Real power: P = S × cos(φ)',
    `P = ${formatValue(P, 'W')}`,
    'Reactive power: Q = S × sin(φ)',
    `Q = ${formatValue(Q, 'VAR')}`,
    `Power factor = cos(φ) = ${powerFactor.toFixed(4)}, φ = ${phi.toFixed(2)}°`,
  ];

  return {
    results: [
      { label: 'Real Power (P)', value: formatValue(P, 'W') },
      { label: 'Reactive Power (Q)', value: formatValue(Q, 'VAR') },
      { label: 'Apparent Power (S)', value: formatValue(S, 'VA') },
      { label: 'Power Factor', value: powerFactor.toFixed(4) },
    ],
    steps,
  };
}

export function rlcResonance(r: number, l: number, c: number): CalcResult {
  if (l <= 0 || c <= 0) throw new Error('L and C must be positive.');
  const f0 = 1 / (2 * Math.PI * Math.sqrt(l * c));
  const omega0 = 2 * Math.PI * f0;
  const q = (omega0 * l) / r;
  const bw = r / (2 * Math.PI * l);

  const steps = [
    'Resonant frequency: f₀ = 1 / (2π√(LC))',
    `f₀ = 1 / (2π × √(${formatNumber(l)} × ${formatNumber(c)}))`,
    `f₀ = ${formatValue(f0, 'Hz')}`,
    `ω₀ = 2πf₀ = ${formatNumber(omega0)} rad/s`,
    'Quality factor: Q = ω₀L / R',
    `Q = ${q.toFixed(4)}`,
    'Bandwidth: BW ≈ R / (2πL)',
    `BW = ${formatValue(bw, 'Hz')}`,
  ];

  return {
    results: [
      { label: 'Resonant Frequency (f₀)', value: formatValue(f0, 'Hz') },
      { label: 'Quality Factor (Q)', value: q.toFixed(4) },
      { label: 'Bandwidth (BW)', value: formatValue(bw, 'Hz') },
    ],
    steps,
  };
}

export function getPhasorAngles(
  vMag: number | null,
  vAngle: number | null,
  iMag: number | null,
  iAngle: number | null,
  zMag: number,
  zAngle: number
): { vAngle: number; iAngle: number } {
  if (vMag !== null && iMag !== null) {
    return { vAngle: vAngle ?? 0, iAngle: iAngle ?? 0 };
  }
  if (vMag !== null) {
    const vA = vAngle ?? 0;
    return { vAngle: vA, iAngle: vA - zAngle };
  }
  const iA = iAngle ?? 0;
  return { vAngle: iA + zAngle, iAngle: iA };
}
