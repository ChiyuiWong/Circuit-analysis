interface PhasorDiagramProps {
  vAngle?: number;
  iAngle?: number;
  vLabel?: string;
  iLabel?: string;
}

export default function PhasorDiagram({
  vAngle = 0,
  iAngle = 0,
  vLabel = 'V',
  iLabel = 'I',
}: PhasorDiagramProps) {
  const cx = 120;
  const cy = 120;
  const len = 80;

  const toXY = (angleDeg: number, length: number) => {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: cx + length * Math.cos(rad),
      y: cy + length * Math.sin(rad),
    };
  };

  const vEnd = toXY(vAngle, len);
  const iEnd = toXY(iAngle, len * 0.75);

  return (
    <svg viewBox="0 0 240 240" width="240" height="240">
      <line x1={cx - 90} y1={cy} x2={cx + 90} y2={cy} stroke="#e2e8f0" strokeWidth="1" />
      <line x1={cx} y1={cy - 90} x2={cx} y2={cy + 90} stroke="#e2e8f0" strokeWidth="1" />
      <defs>
        <marker id="arrowV" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6" fill="#2563eb" />
        </marker>
        <marker id="arrowI" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6" fill="#d97706" />
        </marker>
      </defs>
      <line
        x1={cx}
        y1={cy}
        x2={vEnd.x}
        y2={vEnd.y}
        stroke="#2563eb"
        strokeWidth="2.5"
        markerEnd="url(#arrowV)"
      />
      <text x={vEnd.x + 8} y={vEnd.y} fontSize="13" fill="#2563eb" fontWeight="600">
        {vLabel}
      </text>
      <line
        x1={cx}
        y1={cy}
        x2={iEnd.x}
        y2={iEnd.y}
        stroke="#d97706"
        strokeWidth="2.5"
        markerEnd="url(#arrowI)"
      />
      <text x={iEnd.x + 8} y={iEnd.y + 12} fontSize="13" fill="#d97706" fontWeight="600">
        {iLabel}
      </text>
      <text x={cx} y={225} textAnchor="middle" fontSize="11" fill="#64748b">
        φ = {(vAngle - iAngle).toFixed(1)}°
      </text>
    </svg>
  );
}
