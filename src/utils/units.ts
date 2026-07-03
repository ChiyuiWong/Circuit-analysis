export type UnitPrefix = '' | 'm' | 'k' | 'M' | 'μ' | 'n';

const MULTIPLIERS: Record<UnitPrefix, number> = {
  '': 1,
  m: 1e-3,
  k: 1e3,
  M: 1e6,
  μ: 1e-6,
  n: 1e-9,
};

export function parseWithUnit(value: string, defaultPrefix: UnitPrefix = ''): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;

  const match = trimmed.match(/^([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)\s*([mkMμn]?)$/);
  if (!match) return null;

  const num = parseFloat(match[1]);
  if (isNaN(num)) return null;

  const prefix = (match[2] || defaultPrefix) as UnitPrefix;
  const mult = MULTIPLIERS[prefix] ?? 1;
  return num * mult;
}

export function formatValue(value: number, unit: string, decimals = 4): string {
  const abs = Math.abs(value);
  if (abs === 0) return `0 ${unit}`;

  const scales: { threshold: number; prefix: string; mult: number }[] = [
    { threshold: 1e6, prefix: 'M', mult: 1e-6 },
    { threshold: 1e3, prefix: 'k', mult: 1e-3 },
    { threshold: 1, prefix: '', mult: 1 },
    { threshold: 1e-3, prefix: 'm', mult: 1e3 },
    { threshold: 1e-6, prefix: 'μ', mult: 1e6 },
    { threshold: 0, prefix: 'n', mult: 1e9 },
  ];

  for (const { threshold, prefix, mult } of scales) {
    if (abs >= threshold) {
      return `${(value * mult).toFixed(decimals)} ${prefix}${unit}`;
    }
  }
  return `${value.toExponential(3)} ${unit}`;
}

export function formatNumber(value: number, decimals = 4): string {
  if (Math.abs(value) >= 1000 || (Math.abs(value) < 0.001 && value !== 0)) {
    return value.toExponential(3);
  }
  return value.toFixed(decimals);
}
