import { useState, type ReactNode } from 'react';
import './Calculator.css';

export interface CalcField {
  id: string;
  label: string;
  placeholder?: string;
  hint?: string;
  unit?: string;
}

export interface ExampleProblem {
  label: string;
  values: Record<string, string>;
}

interface CalculatorProps {
  title: string;
  description: string;
  fields: CalcField[];
  examples?: ExampleProblem[];
  diagram?: ReactNode;
  onCalculate: (values: Record<string, string>) => {
    results: { label: string; value: string }[];
    steps: string[];
  };
  variant?: 'dc' | 'ac';
}

export default function Calculator({
  title,
  description,
  fields,
  examples = [],
  diagram,
  onCalculate,
  variant = 'dc',
}: CalculatorProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [results, setResults] = useState<{ label: string; value: string }[] | null>(null);
  const [steps, setSteps] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [showSteps, setShowSteps] = useState(true);

  const handleChange = (id: string, val: string) => {
    setValues((prev) => ({ ...prev, [id]: val }));
    setError(null);
  };

  const loadExample = (example: ExampleProblem) => {
    setValues(example.values);
    setResults(null);
    setSteps([]);
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const output = onCalculate(values);
      setResults(output.results);
      setSteps(output.steps);
      setError(null);
    } catch (err) {
      setResults(null);
      setSteps([]);
      setError(err instanceof Error ? err.message : 'Calculation failed.');
    }
  };

  return (
    <div className={`calculator calculator--${variant}`}>
      <div className="calculator-header">
        <h1>{title}</h1>
        <p className="calculator-desc">{description}</p>
      </div>

      {examples.length > 0 && (
        <div className="examples">
          <span className="examples-label">Try an example:</span>
          <div className="examples-list">
            {examples.map((ex) => (
              <button
                key={ex.label}
                type="button"
                className="example-btn"
                onClick={() => loadExample(ex)}
              >
                {ex.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="calculator-body">
        <form className="calc-form" onSubmit={handleSubmit}>
          {fields.map((field) => (
            <div key={field.id} className="field">
              <label htmlFor={field.id}>{field.label}</label>
              <div className="field-input-wrap">
                <input
                  id={field.id}
                  type="text"
                  value={values[field.id] ?? ''}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                  placeholder={field.placeholder}
                  className="field-input"
                />
                {field.unit && <span className="field-unit">{field.unit}</span>}
              </div>
              {field.hint && <span className="field-hint">{field.hint}</span>}
            </div>
          ))}

          {error && <div className="calc-error">{error}</div>}

          <button type="submit" className="calc-submit">
            Calculate
          </button>
        </form>

        <div className="calc-output">
          {diagram && <div className="diagram-wrap">{diagram}</div>}

          {results && (
            <div className="results">
              <h2>Results</h2>
              <dl className="results-list">
                {results.map((r) => (
                  <div key={r.label} className="result-row">
                    <dt>{r.label}</dt>
                    <dd className="mono">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {steps.length > 0 && (
            <div className="steps">
              <div className="steps-header">
                <h2>Step-by-Step Solution</h2>
                <label className="steps-toggle">
                  <input
                    type="checkbox"
                    checked={showSteps}
                    onChange={(e) => setShowSteps(e.target.checked)}
                  />
                  Show steps
                </label>
              </div>
              {showSteps && (
                <ol className="steps-list">
                  {steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
