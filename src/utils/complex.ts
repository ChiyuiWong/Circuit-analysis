export interface Complex {
  re: number;
  im: number;
}

export function complex(re: number, im = 0): Complex {
  return { re, im };
}

export function add(a: Complex, b: Complex): Complex {
  return { re: a.re + b.re, im: a.im + b.im };
}

export function sub(a: Complex, b: Complex): Complex {
  return { re: a.re - b.re, im: a.im - b.im };
}

export function mul(a: Complex, b: Complex): Complex {
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re,
  };
}

export function div(a: Complex, b: Complex): Complex {
  const denom = b.re * b.re + b.im * b.im;
  if (denom === 0) throw new Error('Division by zero');
  return {
    re: (a.re * b.re + a.im * b.im) / denom,
    im: (a.im * b.re - a.re * b.im) / denom,
  };
}

export function magnitude(z: Complex): number {
  return Math.sqrt(z.re * z.re + z.im * z.im);
}

export function phase(z: Complex): number {
  return (Math.atan2(z.im, z.re) * 180) / Math.PI;
}

export function polarToRect(mag: number, angleDeg: number): Complex {
  const rad = (angleDeg * Math.PI) / 180;
  return { re: mag * Math.cos(rad), im: mag * Math.sin(rad) };
}

export function formatComplex(z: Complex, unit = ''): string {
  const sign = z.im >= 0 ? '+' : '-';
  const imAbs = Math.abs(z.im);
  if (imAbs < 1e-10) return `${z.re.toFixed(4)}${unit}`;
  if (Math.abs(z.re) < 1e-10) return `${z.im.toFixed(4)}j${unit}`;
  return `${z.re.toFixed(4)} ${sign} j${imAbs.toFixed(4)}${unit}`;
}

export function formatPolar(z: Complex, unit = ''): string {
  const mag = magnitude(z);
  const ang = phase(z);
  return `${mag.toFixed(4)}∠${ang.toFixed(2)}° ${unit}`;
}

export function parallelImpedances(impedances: Complex[]): Complex {
  if (impedances.length === 0) throw new Error('No impedances');
  let sum = complex(0);
  for (const z of impedances) {
    const denom = z.re * z.re + z.im * z.im;
    if (denom === 0) throw new Error('Zero impedance in parallel');
    sum = add(sum, { re: z.re / denom, im: -z.im / denom });
  }
  const denom = sum.re * sum.re + sum.im * sum.im;
  return { re: sum.re / denom, im: -sum.im / denom };
}

export function seriesImpedances(impedances: Complex[]): Complex {
  return impedances.reduce((acc, z) => add(acc, z), complex(0));
}
