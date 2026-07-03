import { formatNumber, formatValue } from '../../utils/units';

export type CircuitNodeId = string;

export interface CircuitNode {
  id: CircuitNodeId;
  label: string;
  x: number;
  y: number;
  isGround?: boolean;
}

export type CircuitComponentKind = 'resistor' | 'voltageSource' | 'currentSource';

export interface CircuitComponent {
  id: string;
  label: string;
  kind: CircuitComponentKind;
  from: CircuitNodeId;
  to: CircuitNodeId;
  value: number;
}

export interface CircuitState {
  nodes: CircuitNode[];
  components: CircuitComponent[];
}

export interface CircuitNodeResult {
  id: string;
  label: string;
  voltage: number;
}

export interface CircuitComponentResult {
  id: string;
  label: string;
  kind: CircuitComponentKind;
  current: number;
  voltageDrop: number;
  power: number;
}

export interface CircuitSimulationResult {
  nodeVoltages: CircuitNodeResult[];
  componentResults: CircuitComponentResult[];
}

function createMatrix(size: number): number[][] {
  return Array.from({ length: size }, () => Array(size).fill(0));
}

function solveLinearSystem(matrix: number[][], rhs: number[]): number[] {
  const size = rhs.length;
  const augmented = matrix.map((row, index) => [...row, rhs[index]]);

  for (let pivot = 0; pivot < size; pivot += 1) {
    let bestRow = pivot;
    for (let row = pivot + 1; row < size; row += 1) {
      if (Math.abs(augmented[row][pivot]) > Math.abs(augmented[bestRow][pivot])) {
        bestRow = row;
      }
    }

    if (Math.abs(augmented[bestRow][pivot]) < 1e-12) {
      throw new Error('Circuit is singular. Check for an unconnected node or missing reference ground.');
    }

    if (bestRow !== pivot) {
      [augmented[pivot], augmented[bestRow]] = [augmented[bestRow], augmented[pivot]];
    }

    const divisor = augmented[pivot][pivot];
    for (let col = pivot; col <= size; col += 1) {
      augmented[pivot][col] /= divisor;
    }

    for (let row = 0; row < size; row += 1) {
      if (row === pivot) continue;
      const factor = augmented[row][pivot];
      if (Math.abs(factor) < 1e-12) continue;
      for (let col = pivot; col <= size; col += 1) {
        augmented[row][col] -= factor * augmented[pivot][col];
      }
    }
  }

  return augmented.map((row) => row[size]);
}

function getNodeLabel(node: CircuitNode): string {
  return node.isGround ? 'GND' : node.label;
}

export function formatDirectedCurrent(current: number, fromLabel: string, toLabel: string): string {
  const direction = current >= 0 ? `${fromLabel} → ${toLabel}` : `${toLabel} → ${fromLabel}`;
  return `${formatValue(Math.abs(current), 'A')} ${direction}`;
}

export function createStarterCircuit(): CircuitState {
  return {
    nodes: [
      { id: 'gnd', label: 'N0', x: 120, y: 390, isGround: true },
      { id: 'n1', label: 'N1', x: 340, y: 220 },
      { id: 'n2', label: 'N2', x: 560, y: 220 },
    ],
    components: [
      { id: 'v1', label: 'V1', kind: 'voltageSource', from: 'gnd', to: 'n1', value: 12 },
      { id: 'r1', label: 'R1', kind: 'resistor', from: 'n1', to: 'n2', value: 1000 },
      { id: 'r2', label: 'R2', kind: 'resistor', from: 'n2', to: 'gnd', value: 2000 },
    ],
  };
}

export function describeNodeVoltages(results: CircuitNodeResult[]): string[] {
  return results.map((node) => `${node.label}: ${formatNumber(node.voltage)} V`);
}

export function solveCircuit(circuit: CircuitState): CircuitSimulationResult {
  const groundNode = circuit.nodes.find((node) => node.isGround) ?? circuit.nodes[0];
  if (!groundNode) {
    throw new Error('Add a ground/reference node before simulating.');
  }

  const unknownNodes = circuit.nodes.filter((node) => node.id !== groundNode.id);
  const nodeIndex = new Map<string, number>();
  unknownNodes.forEach((node, index) => {
    nodeIndex.set(node.id, index);
  });

  const voltageSources = circuit.components.filter((component) => component.kind === 'voltageSource');
  const size = unknownNodes.length + voltageSources.length;

  if (size === 0) {
    throw new Error('Add at least one element before simulating.');
  }

  const matrix = createMatrix(size);
  const rhs = Array(size).fill(0);
  const nodeCount = unknownNodes.length;
  const voltageSourceIndex = new Map<string, number>();

  const nodeRow = (nodeId: string): number | null => {
    if (nodeId === groundNode.id) return null;
    const index = nodeIndex.get(nodeId);
    if (index === undefined) {
      throw new Error('Circuit contains a component connected to an unknown node.');
    }
    return index;
  };

  for (const component of circuit.components) {
    const fromRow = nodeRow(component.from);
    const toRow = nodeRow(component.to);

    if (component.kind === 'resistor') {
      if (component.value <= 0) {
        throw new Error(`Resistor ${component.label} must be greater than zero.`);
      }

      const conductance = 1 / component.value;
      if (fromRow !== null) matrix[fromRow][fromRow] += conductance;
      if (toRow !== null) matrix[toRow][toRow] += conductance;
      if (fromRow !== null && toRow !== null) {
        matrix[fromRow][toRow] -= conductance;
        matrix[toRow][fromRow] -= conductance;
      }
      continue;
    }

    if (component.kind === 'currentSource') {
      if (fromRow !== null) rhs[fromRow] -= component.value;
      if (toRow !== null) rhs[toRow] += component.value;
    }
  }

  voltageSources.forEach((component, index) => {
    const branch = nodeCount + index;
    voltageSourceIndex.set(component.id, branch);
    const fromRow = nodeRow(component.from);
    const toRow = nodeRow(component.to);

    if (fromRow !== null) {
      matrix[fromRow][branch] += 1;
      matrix[branch][fromRow] += 1;
    }
    if (toRow !== null) {
      matrix[toRow][branch] -= 1;
      matrix[branch][toRow] -= 1;
    }

    rhs[branch] = component.value;
  });

  const solution = solveLinearSystem(matrix, rhs);
  const nodeVoltages = new Map<string, number>();
  nodeVoltages.set(groundNode.id, 0);
  unknownNodes.forEach((node, index) => {
    nodeVoltages.set(node.id, solution[index]);
  });

  const nodeResults = circuit.nodes.map((node) => ({
    id: node.id,
    label: getNodeLabel(node),
    voltage: nodeVoltages.get(node.id) ?? 0,
  }));

  const componentResults = circuit.components.map((component) => {
    const fromVoltage = nodeVoltages.get(component.from);
    const toVoltage = nodeVoltages.get(component.to);

    if (fromVoltage === undefined || toVoltage === undefined) {
      throw new Error(`Component ${component.label} references an unknown node.`);
    }

    const voltageDrop = fromVoltage - toVoltage;
    let current = 0;

    if (component.kind === 'resistor') {
      current = voltageDrop / component.value;
    } else if (component.kind === 'currentSource') {
      current = component.value;
    } else {
      const branch = voltageSourceIndex.get(component.id);
      current = branch !== undefined ? solution[branch] : 0;
    }

    return {
      id: component.id,
      label: component.label,
      kind: component.kind,
      current,
      voltageDrop,
      power: voltageDrop * current,
    };
  });

  return {
    nodeVoltages: nodeResults,
    componentResults,
  };
}