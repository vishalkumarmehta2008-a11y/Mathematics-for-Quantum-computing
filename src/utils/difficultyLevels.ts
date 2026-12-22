import { DayModule, SyllabusTopic } from '../types/syllabus';

export type DifficultyLevelId = 'beginner' | 'intermediate' | 'advanced' | 'research';

export interface DifficultyLevelMeta {
  id: DifficultyLevelId;
  order: number;
  label: string;
  shortLabel: string;
  summary: string;
  prerequisites: string;
  targetGoal: string;
  accentText: string;
  accentBorder: string;
  accentBg: string;
  accentButton: string;
}

export interface CategorizedTopic {
  level: DifficultyLevelId;
  dayNumber: number;
  phaseTitle: string;
  dayTheme: string;
  topic: SyllabusTopic;
}

export const DIFFICULTY_LEVELS: DifficultyLevelMeta[] = [
  {
    id: 'beginner',
    order: 1,
    label: 'Beginner',
    shortLabel: 'Level 1 · Beginner',
    summary:
      'Foundational algebra, unit-circle trigonometry, complex numbers, binary/reversible logic, vectors, matrices, linear systems, determinants, and basic probability.',
    prerequisites: 'High-school algebra and geometry.',
    targetGoal: 'Read quantum state vectors, complex amplitudes, and basic matrix operations fluently.',
    accentText: 'text-emerald-800',
    accentBorder: 'border-emerald-200',
    accentBg: 'bg-emerald-50/70',
    accentButton: 'bg-emerald-700 text-white',
  },
  {
    id: 'intermediate',
    order: 2,
    label: 'Intermediate',
    shortLabel: 'Level 2 · Intermediate',
    summary:
      'Eigenvalues, diagonalization, inner products, Hermitian and unitary operators, Dirac Bra-Ket notation, Hilbert spaces, the Bloch sphere, Pauli algebra, distributions, and single-variable calculus.',
    prerequisites: 'Comfort with vectors, complex division, and matrix multiplication (Beginner level).',
    targetGoal: 'Work confidently with single-qubit states, Bloch rotations, Born probabilities, and spectral theory.',
    accentText: 'text-sky-800',
    accentBorder: 'border-sky-200',
    accentBg: 'bg-sky-50/70',
    accentButton: 'bg-sky-700 text-white',
  },
  {
    id: 'advanced',
    order: 3,
    label: 'Advanced',
    shortLabel: 'Level 3 · Advanced',
    summary:
      'Tensor products, Bell entanglement, SVD and Schmidt decomposition, density matrices, von Neumann entropy, POVMs, parameter-shift gradients, the Schrödinger equation, QFT, Lie and Clifford groups, and canonical algorithms.',
    prerequisites: 'Dirac notation, Hermitian/unitary operators, and calculus essentials (Intermediate level).',
    targetGoal: 'Derive multi-qubit entanglement, variational gradients, group symmetries, Grover, and QPE from scratch.',
    accentText: 'text-indigo-800',
    accentBorder: 'border-indigo-200',
    accentBg: 'bg-indigo-50/70',
    accentButton: 'bg-indigo-700 text-white',
  },
  {
    id: 'research',
    order: 4,
    label: 'Research Level',
    shortLabel: 'Level 4 · Research',
    summary:
      'Solovay-Kitaev approximation, Shor order-finding proofs, CPTP/Kraus/Stinespring channels, Lindblad dynamics, Trotter-Suzuki, LCU/QSVT, Knill-Laflamme QEC, stabilizer and surface codes, BQP/QMA complexity, query lower bounds, and MPS tensor networks.',
    prerequisites: 'Density operators, entropy bounds, QFT, and Clifford/Pauli group theory (Advanced level).',
    targetGoal: 'Read and derive current quantum computing, error correction, and complexity research papers.',
    accentText: 'text-amber-900',
    accentBorder: 'border-amber-200',
    accentBg: 'bg-amber-50/70',
    accentButton: 'bg-slate-900 text-white',
  },
];

// Explicit per-topic difficulty classification covering all 45 days × 4 topics = 180 topics.
const DAY_TOPIC_LEVEL_MAP: Record<string, DifficultyLevelId> = {
  // Day 1–5: Beginner foundations (20)
  '1-1': 'beginner', '1-2': 'beginner', '1-3': 'beginner', '1-4': 'beginner',
  '2-1': 'beginner', '2-2': 'beginner', '2-3': 'beginner', '2-4': 'beginner',
  '3-1': 'beginner', '3-2': 'beginner', '3-3': 'beginner', '3-4': 'beginner',
  '4-1': 'beginner', '4-2': 'beginner', '4-3': 'beginner', '4-4': 'beginner',
  '5-1': 'beginner', '5-2': 'beginner', '5-3': 'beginner', '5-4': 'beginner',
  // Day 6: GCD beginner; modular inverse, totient, continued fractions intermediate
  '6-1': 'beginner', '6-2': 'intermediate', '6-3': 'intermediate', '6-4': 'intermediate',
  // Day 7–11: Beginner counting & core matrices (20)
  '7-1': 'beginner', '7-2': 'beginner', '7-3': 'beginner', '7-4': 'beginner',
  '8-1': 'beginner', '8-2': 'beginner', '8-3': 'beginner', '8-4': 'beginner',
  '9-1': 'beginner', '9-2': 'beginner', '9-3': 'beginner', '9-4': 'beginner',
  '10-1': 'beginner', '10-2': 'beginner', '10-3': 'beginner', '10-4': 'beginner',
  '11-1': 'beginner', '11-2': 'beginner', '11-3': 'beginner', '11-4': 'beginner',
  // Day 12: determinants beginner; inverse & trace intermediate
  '12-1': 'beginner', '12-2': 'beginner', '12-3': 'intermediate', '12-4': 'intermediate',
  // Days 13–19: Intermediate quantum linear algebra, Dirac, Hilbert & Pauli (28)
  '13-1': 'intermediate', '13-2': 'intermediate', '13-3': 'intermediate', '13-4': 'intermediate',
  '14-1': 'intermediate', '14-2': 'intermediate', '14-3': 'intermediate', '14-4': 'intermediate',
  '15-1': 'intermediate', '15-2': 'intermediate', '15-3': 'intermediate', '15-4': 'intermediate',
  '16-1': 'intermediate', '16-2': 'intermediate', '16-3': 'intermediate', '16-4': 'intermediate',
  '17-1': 'intermediate', '17-2': 'intermediate', '17-3': 'intermediate', '17-4': 'intermediate',
  '18-1': 'intermediate', '18-2': 'intermediate', '18-3': 'intermediate', '18-4': 'intermediate',
  '19-1': 'intermediate', '19-2': 'intermediate', '19-3': 'intermediate', '19-4': 'intermediate',
  // Day 20: spectral intermediate; matrix exp & BCH advanced
  '20-1': 'intermediate', '20-2': 'intermediate', '20-3': 'advanced', '20-4': 'advanced',
  // Day 21: tensor basics intermediate; Bell entanglement advanced
  '21-1': 'intermediate', '21-2': 'intermediate', '21-3': 'intermediate', '21-4': 'advanced',
  // Days 22–24: Advanced decompositions, density operators & quantum norms (12)
  '22-1': 'advanced', '22-2': 'advanced', '22-3': 'advanced', '22-4': 'advanced',
  '23-1': 'advanced', '23-2': 'advanced', '23-3': 'advanced', '23-4': 'advanced',
  '24-1': 'advanced', '24-2': 'advanced', '24-3': 'advanced', '24-4': 'advanced',
  // Day 25: probability axioms beginner; Bayes & total probability intermediate
  '25-1': 'beginner', '25-2': 'beginner', '25-3': 'intermediate', '25-4': 'intermediate',
  // Days 26–27: Intermediate random variables & distributions (8)
  '26-1': 'intermediate', '26-2': 'intermediate', '26-3': 'intermediate', '26-4': 'intermediate',
  '27-1': 'intermediate', '27-2': 'intermediate', '27-3': 'intermediate', '27-4': 'intermediate',
  // Days 28–29: Advanced concentration bounds, Markov chains & Shannon info theory (8)
  '28-1': 'advanced', '28-2': 'advanced', '28-3': 'advanced', '28-4': 'advanced',
  '29-1': 'advanced', '29-2': 'advanced', '29-3': 'advanced', '29-4': 'advanced',
  // Day 30: Born rule intermediate; POVM, expectation/std dev, uncertainty advanced
  '30-1': 'intermediate', '30-2': 'advanced', '30-3': 'advanced', '30-4': 'advanced',
  // Day 31: Advanced quantum entropy (4)
  '31-1': 'advanced', '31-2': 'advanced', '31-3': 'advanced', '31-4': 'advanced',
  // Day 32: limits beginner; chain rule, Taylor, integration intermediate
  '32-1': 'beginner', '32-2': 'intermediate', '32-3': 'intermediate', '32-4': 'intermediate',
  // Days 33–35: Advanced multivariable/VQE gradients, ODE/Schrödinger & QFT (12)
  '33-1': 'advanced', '33-2': 'advanced', '33-3': 'advanced', '33-4': 'advanced',
  '34-1': 'advanced', '34-2': 'advanced', '34-3': 'advanced', '34-4': 'advanced',
  '35-1': 'advanced', '35-2': 'advanced', '35-3': 'advanced', '35-4': 'advanced',
  // Day 36: group basics intermediate; cosets/Lagrange & homomorphisms advanced
  '36-1': 'intermediate', '36-2': 'intermediate', '36-3': 'advanced', '36-4': 'advanced',
  // Days 37–38: Advanced Lie groups, representations, finite fields & Clifford group (8)
  '37-1': 'advanced', '37-2': 'advanced', '37-3': 'advanced', '37-4': 'advanced',
  '38-1': 'advanced', '38-2': 'advanced', '38-3': 'advanced', '38-4': 'advanced',
  // Day 39: universal gates/Z-Y-Z/identities advanced; Solovay-Kitaev research
  '39-1': 'advanced', '39-2': 'advanced', '39-3': 'research', '39-4': 'advanced',
  // Day 40: DJ/BV, Grover, QPE advanced; Shor proof research
  '40-1': 'advanced', '40-2': 'advanced', '40-3': 'advanced', '40-4': 'research',
  // Days 41–42: Research open systems, CPTP, Lindblad, Trotter, LCU & QSVT (8)
  '41-1': 'research', '41-2': 'research', '41-3': 'research', '41-4': 'research',
  '42-1': 'research', '42-2': 'research', '42-3': 'research', '42-4': 'research',
  // Day 43: classical linear codes advanced; Knill-Laflamme, Stabilizer, CSS/Surface research
  '43-1': 'advanced', '43-2': 'research', '43-3': 'research', '43-4': 'research',
  // Day 44: classical complexity advanced; BQP/QMA, query lower bounds, MPS research
  '44-1': 'advanced', '44-2': 'research', '44-3': 'research', '44-4': 'research',
  // Day 45: Research capstone synthesis, proof conventions & Cartan hardware roadmap (4)
  '45-1': 'research', '45-2': 'research', '45-3': 'research', '45-4': 'research',
};

export function getTopicDifficultyLevel(dayNumber: number, topicNumber: number): DifficultyLevelId {
  return DAY_TOPIC_LEVEL_MAP[`${dayNumber}-${topicNumber}`] ?? 'advanced';
}

export function getDifficultyMeta(levelId: DifficultyLevelId): DifficultyLevelMeta {
  return DIFFICULTY_LEVELS.find((lvl) => lvl.id === levelId) ?? DIFFICULTY_LEVELS[0];
}

export function categorizeTopicsByDifficulty(
  days: DayModule[]
): Record<DifficultyLevelId, CategorizedTopic[]> {
  const result: Record<DifficultyLevelId, CategorizedTopic[]> = {
    beginner: [],
    intermediate: [],
    advanced: [],
    research: [],
  };

  for (const day of days) {
    for (const topic of day.topics) {
      const level = getTopicDifficultyLevel(day.dayNumber, topic.topicNumber);
      result[level].push({
        level,
        dayNumber: day.dayNumber,
        phaseTitle: day.phaseTitle,
        dayTheme: day.dayTheme,
        topic,
      });
    }
  }

  return result;
}

export function getPhaseNumberFromDay(dayNumber: number): number {
  if (dayNumber <= 7) return 1;
  if (dayNumber <= 16) return 2;
  if (dayNumber <= 24) return 3;
  if (dayNumber <= 31) return 4;
  if (dayNumber <= 38) return 5;
  return 6;
}

export interface PhaseInfo {
  phase: number;
  label: string;
  range: string;
  title: string;
  summary: string;
  firstDay: number;
  lastDay: number;
}

export const PHASE_OVERVIEW: PhaseInfo[] = [
  {
    phase: 1,
    label: 'Phase 1',
    range: 'Days 1–7',
    title: 'Foundational Math & Complex Numbers',
    summary: 'Number systems, trigonometry, complex arithmetic, Euler formula, binary/reversible logic & modular math.',
    firstDay: 1,
    lastDay: 7,
  },
  {
    phase: 2,
    label: 'Phase 2',
    range: 'Days 8–16',
    title: 'Core Linear Algebra & Matrix Theory',
    summary: 'Vectors, vector spaces, linear systems, determinants, eigenvalues, Gram-Schmidt, Hermitian & unitary maps.',
    firstDay: 8,
    lastDay: 16,
  },
  {
    phase: 3,
    label: 'Phase 3',
    range: 'Days 17–24',
    title: 'Advanced Linear Algebra & Hilbert Spaces',
    summary: 'Dirac Bra-Ket, Bloch sphere, Pauli algebra, tensor products, SVD/Schmidt, density matrices & quantum fidelity.',
    firstDay: 17,
    lastDay: 24,
  },
  {
    phase: 4,
    label: 'Phase 4',
    range: 'Days 25–31',
    title: 'Probability, Statistics & Information Theory',
    summary: 'Kolmogorov/Bayes, distributions, concentration bounds, Shannon entropy, Born rule, POVMs & von Neumann entropy.',
    firstDay: 25,
    lastDay: 31,
  },
  {
    phase: 5,
    label: 'Phase 5',
    range: 'Days 32–38',
    title: 'Calculus, ODEs, Fourier & Group Theory',
    summary: 'Differentiation, parameter-shift gradients, Schrödinger ODE, QFT, Lie groups SU(2)/SO(3) & Clifford group.',
    firstDay: 32,
    lastDay: 38,
  },
  {
    phase: 6,
    label: 'Phase 6',
    range: 'Days 39–45',
    title: 'Advanced Quantum Computing Mathematics',
    summary: 'Gate synthesis, Grover/QPE/Shor, CPTP/Lindblad, QSVT, QEC/surface codes, QMA complexity, MPS & capstone.',
    firstDay: 39,
    lastDay: 45,
  },
];
