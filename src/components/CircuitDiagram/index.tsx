interface DiagramProps {
  labels?: Record<string, string>;
}

const stroke = '#334155';
const accent = 'var(--accent, #2563eb)';

export function OhmsLawDiagram({ labels = {} }: DiagramProps) {
  return (
    <svg viewBox="0 0 280 120" width="280" height="120">
      <rect x="20" y="40" width="240" height="40" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="140" y="65" textAnchor="middle" fontSize="14" fill={stroke}>R = {labels.R ?? '?'}</text>
      <line x1="20" y1="60" x2="5" y2="60" stroke={stroke} strokeWidth="2" />
      <line x1="260" y1="60" x2="275" y2="60" stroke={stroke} strokeWidth="2" />
      <text x="140" y="25" textAnchor="middle" fontSize="12" fill={accent}>V = {labels.V ?? '?'}</text>
      <text x="140" y="105" textAnchor="middle" fontSize="12" fill={accent}>I = {labels.I ?? '?'}</text>
    </svg>
  );
}

export function VoltageDividerDiagram({ labels = {} }: DiagramProps) {
  return (
    <svg viewBox="0 0 200 180" width="200" height="180">
      <line x1="100" y1="20" x2="100" y2="40" stroke={stroke} strokeWidth="2" />
      <circle cx="100" cy="15" r="8" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="115" y="18" fontSize="11" fill={accent}>Vin={labels.Vin ?? '?'}</text>
      <rect x="85" y="40" width="30" height="50" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="120" y="70" fontSize="11" fill={stroke}>R1={labels.R1 ?? '?'}</text>
      <circle cx="100" cy="105" r="4" fill={stroke} />
      <text x="115" y="108" fontSize="11" fill={accent}>Vout</text>
      <rect x="85" y="105" width="30" height="50" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="120" y="135" fontSize="11" fill={stroke}>R2={labels.R2 ?? '?'}</text>
      <line x1="100" y1="155" x2="100" y2="170" stroke={stroke} strokeWidth="2" />
      <line x1="80" y1="170" x2="120" y2="170" stroke={stroke} strokeWidth="2" />
    </svg>
  );
}

export function CurrentDividerDiagram({ labels = {} }: DiagramProps) {
  return (
    <svg viewBox="0 0 260 140" width="260" height="140">
      <line x1="20" y1="70" x2="60" y2="70" stroke={stroke} strokeWidth="2" />
      <text x="10" y="65" fontSize="11" fill={accent}>Itotal</text>
      <line x1="60" y1="70" x2="60" y2="30" stroke={stroke} strokeWidth="2" />
      <line x1="60" y1="70" x2="60" y2="110" stroke={stroke} strokeWidth="2" />
      <rect x="60" y="20" width="30" height="20" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="95" y="35" fontSize="11" fill={stroke}>R1={labels.R1 ?? '?'}</text>
      <text x="95" y="50" fontSize="10" fill={accent}>I1</text>
      <rect x="60" y="100" width="30" height="20" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="95" y="115" fontSize="11" fill={stroke}>R2={labels.R2 ?? '?'}</text>
      <text x="95" y="130" fontSize="10" fill={accent}>I2</text>
      <line x1="90" y1="30" x2="200" y2="30" stroke={stroke} strokeWidth="2" />
      <line x1="90" y1="110" x2="200" y2="110" stroke={stroke} strokeWidth="2" />
      <line x1="200" y1="30" x2="200" y2="110" stroke={stroke} strokeWidth="2" />
      <line x1="200" y1="70" x2="240" y2="70" stroke={stroke} strokeWidth="2" />
    </svg>
  );
}

export function SeriesDiagram({ labels = {} }: DiagramProps) {
  const rs = (labels.resistors ?? 'R1, R2').split(',').map((s) => s.trim());
  return (
    <svg viewBox="0 0 300 80" width="300" height="80">
      <line x1="10" y1="40" x2="40" y2="40" stroke={stroke} strokeWidth="2" />
      {rs.map((r, i) => (
        <g key={i} transform={`translate(${40 + i * 70}, 0)`}>
          <rect x="0" y="25" width="50" height="30" fill="none" stroke={stroke} strokeWidth="2" />
          <text x="25" y="45" textAnchor="middle" fontSize="11" fill={stroke}>{r}</text>
          {i < rs.length - 1 && <line x1="50" y1="40" x2="70" y2="40" stroke={stroke} strokeWidth="2" />}
        </g>
      ))}
      <line x1={40 + rs.length * 70} y1="40" x2="290" y2="40" stroke={stroke} strokeWidth="2" />
      <text x="150" y="75" textAnchor="middle" fontSize="11" fill={accent}>Series</text>
    </svg>
  );
}

export function ParallelDiagram({ labels = {} }: DiagramProps) {
  return (
    <svg viewBox="0 0 260 120" width="260" height="120">
      <line x1="10" y1="60" x2="50" y2="60" stroke={stroke} strokeWidth="2" />
      <line x1="50" y1="30" x2="50" y2="90" stroke={stroke} strokeWidth="2" />
      <rect x="50" y="20" width="40" height="20" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="95" y="35" fontSize="10" fill={stroke}>{labels.R1 ?? 'R1'}</text>
      <rect x="50" y="70" width="40" height="20" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="95" y="85" fontSize="10" fill={stroke}>{labels.R2 ?? 'R2'}</text>
      <line x1="90" y1="30" x2="200" y2="30" stroke={stroke} strokeWidth="2" />
      <line x1="90" y1="90" x2="200" y2="90" stroke={stroke} strokeWidth="2" />
      <line x1="200" y1="30" x2="200" y2="90" stroke={stroke} strokeWidth="2" />
      <line x1="200" y1="60" x2="250" y2="60" stroke={stroke} strokeWidth="2" />
      <text x="130" y="115" textAnchor="middle" fontSize="11" fill={accent}>Parallel</text>
    </svg>
  );
}

export function NodalDiagram({ labels = {} }: DiagramProps) {
  return (
    <svg viewBox="0 0 280 160" width="280" height="160">
      <circle cx="140" cy="60" r="6" fill={accent} />
      <text x="150" y="55" fontSize="12" fill={accent}>V1={labels.V1 ?? '?'}</text>
      <rect x="60" y="50" width="30" height="20" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="55" y="85" fontSize="10" fill={stroke}>R1→GND</text>
      <line x1="75" y1="70" x2="75" y2="130" stroke={stroke} strokeWidth="2" />
      <line x1="60" y1="130" x2="90" y2="130" stroke={stroke} strokeWidth="2" />
      <rect x="130" y="90" width="30" height="20" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="165" y="105" fontSize="10" fill={stroke}>R2</text>
      <circle cx="200" cy="100" r="8" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="210" y="105" fontSize="10" fill={accent}>Vsrc</text>
      <text x="20" y="60" fontSize="10" fill={accent}>Isource</text>
      <line x1="30" y1="60" x2="134" y2="60" stroke={stroke} strokeWidth="2" />
    </svg>
  );
}

export function TheveninDiagram({ labels = {} }: DiagramProps) {
  return (
    <svg viewBox="0 0 280 100" width="280" height="100">
      <circle cx="60" cy="50" r="12" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="45" y="55" fontSize="10" fill={accent}>Vth</text>
      <rect x="100" y="35" width="40" height="30" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="108" y="55" fontSize="11" fill={stroke}>Req</text>
      <text x="160" y="55" fontSize="11" fill={stroke}>Thevenin: Voc={labels.Voc ?? '?'}, Req={labels.Req ?? '?'}</text>
      <circle cx="220" cy="50" r="12" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="205" y="80" fontSize="10" fill={accent}>Norton In</text>
    </svg>
  );
}

export function SeriesACDiagram({ labels = {} }: DiagramProps) {
  return (
    <svg viewBox="0 0 320 80" width="320" height="80">
      <line x1="10" y1="40" x2="40" y2="40" stroke={stroke} strokeWidth="2" />
      <rect x="40" y="28" width="35" height="24" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="48" y="44" fontSize="10" fill={stroke}>R</text>
      <rect x="85" y="28" width="35" height="24" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="95" y="44" fontSize="10" fill={stroke}>L</text>
      <rect x="130" y="28" width="35" height="24" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="140" y="44" fontSize="10" fill={stroke}>C</text>
      <line x1="75" y1="40" x2="85" y2="40" stroke={stroke} strokeWidth="2" />
      <line x1="120" y1="40" x2="130" y2="40" stroke={stroke} strokeWidth="2" />
      <line x1="165" y1="40" x2="310" y2="40" stroke={stroke} strokeWidth="2" />
      <text x="160" y="70" textAnchor="middle" fontSize="11" fill={accent}>f={labels.f ?? '?'}</text>
    </svg>
  );
}

export function ResonanceDiagram({ labels = {} }: DiagramProps) {
  return (
    <svg viewBox="0 0 280 80" width="280" height="80">
      <rect x="40" y="28" width="35" height="24" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="50" y="44" fontSize="10" fill={stroke}>R</text>
      <rect x="90" y="28" width="35" height="24" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="98" y="44" fontSize="10" fill={stroke}>L</text>
      <rect x="140" y="28" width="35" height="24" fill="none" stroke={stroke} strokeWidth="2" />
      <text x="148" y="44" fontSize="10" fill={stroke}>C</text>
      <line x1="10" y1="40" x2="40" y2="40" stroke={stroke} strokeWidth="2" />
      <line x1="75" y1="40" x2="90" y2="40" stroke={stroke} strokeWidth="2" />
      <line x1="125" y1="40" x2="140" y2="40" stroke={stroke} strokeWidth="2" />
      <line x1="175" y1="40" x2="270" y2="40" stroke={stroke} strokeWidth="2" />
      <text x="140" y="70" textAnchor="middle" fontSize="11" fill={accent}>f₀={labels.f0 ?? '?'}</text>
    </svg>
  );
}
