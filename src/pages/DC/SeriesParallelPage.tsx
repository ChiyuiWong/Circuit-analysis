import { useState } from 'react';
import Calculator from '../../components/Calculator/Calculator';
import { SeriesDiagram, ParallelDiagram } from '../../components/CircuitDiagram';
import { seriesResistors, parallelResistors } from '../../modules/dc';
import { parseWithUnit } from '../../utils/units';

export default function SeriesParallelPage() {
  const [mode, setMode] = useState<'series' | 'parallel'>('series');

  return (
    <div>
      <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
        <button
          type="button"
          onClick={() => setMode('series')}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            border: mode === 'series' ? '2px solid var(--dc-accent)' : '1px solid var(--border)',
            background: mode === 'series' ? 'var(--accent-soft)' : 'var(--surface)',
            cursor: 'pointer',
          }}
        >
          Series
        </button>
        <button
          type="button"
          onClick={() => setMode('parallel')}
          style={{
            padding: '0.5rem 1rem',
            borderRadius: '6px',
            border: mode === 'parallel' ? '2px solid var(--dc-accent)' : '1px solid var(--border)',
            background: mode === 'parallel' ? 'var(--accent-soft)' : 'var(--surface)',
            cursor: 'pointer',
          }}
        >
          Parallel
        </button>
      </div>
      <Calculator
        key={mode}
        title={mode === 'series' ? 'Series Resistors' : 'Parallel Resistors'}
        description={
          mode === 'series'
            ? 'Enter resistor values separated by commas (e.g. 4, 8, 12 or 4k, 8k).'
            : 'Enter parallel resistor values separated by commas.'
        }
        variant="dc"
        fields={[
          {
            id: 'resistors',
            label: 'Resistors',
            placeholder: 'e.g. 4, 8, 12',
            hint: 'Comma-separated values with optional m/k prefix',
          },
        ]}
        examples={[
          { label: '4Ω, 8Ω, 12Ω series', values: { resistors: '4, 8, 12' } },
          { label: '6Ω, 12Ω parallel', values: { resistors: '6, 12' } },
        ]}
        diagram={
          mode === 'series' ? (
            <SeriesDiagram labels={{ resistors: 'R1, R2, R3' }} />
          ) : (
            <ParallelDiagram labels={{ R1: 'R1', R2: 'R2' }} />
          )
        }
        onCalculate={(v) => {
          const parts = v.resistors.split(',').map((s) => s.trim()).filter(Boolean);
          if (parts.length < 2) throw new Error('Enter at least 2 comma-separated resistor values.');
          const resistances = parts.map((p) => {
            const val = parseWithUnit(p);
            if (val === null || val <= 0) throw new Error(`Invalid resistance: ${p}`);
            return val;
          });
          return mode === 'series' ? seriesResistors(resistances) : parallelResistors(resistances);
        }}
      />
    </div>
  );
}
