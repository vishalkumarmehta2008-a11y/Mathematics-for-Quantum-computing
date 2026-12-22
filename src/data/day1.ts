import { DayModule } from '../types/syllabus';

export const day1Module: DayModule = {
  dayNumber: 1,
  phaseTitle: 'Phase 1: Foundational Mathematics & Complex Numbers (Days 1–7)',
  dayTheme: 'Number Systems, Functional Composition, Logarithmic Qubit Scaling & Algebraic Polynomials',
  auditSummaryFromPrevDay:
    'Session Initial Audit (Baseline Day 0 -> Day 1): Verified all 7 mandatory pedagogical sections, 4x4 2-qubit operator requirements, 4-layer circuit depth with full formula repetition per layer, value tagging ([User-Defined], [Constant], [Formula-Defined]), and click-to-trace token mappings.',
  topics: [
    {
      id: 'd1-t1',
      dayNumber: 1,
      topicNumber: 1,
      title: 'Number Systems (ℕ, ℤ, ℚ, ℝ, ℂ) & Basic Set Theory',
      subtitle: 'From discrete basis index sets to complex Hilbert space probability amplitudes',
      definition: {
        intuition:
          'Number systems form a nested hierarchy of algebraic sets: Natural numbers (ℕ) count discrete qubit registers, Integers (ℤ) track phase winding numbers, Rationals (ℚ) represent dyadic fractional phases, Real numbers (ℝ) represent measurable physical observables and probabilities, and Complex numbers (ℂ) supply the complete algebra required for quantum interference amplitudes.',
        formalLatex:
          '\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R} \\subset \\mathbb{C}, \\quad \\mathbb{C} = \\{ z = a + bi \\mid a, b \\in \\mathbb{R},\\; i^2 = -1 \\}',
        keyTerms: [
          {
            term: 'Basis Index Set B_n',
            traceId: 'd1t1-basis-set',
            description: 'The finite set of 2^n computational basis bitstrings {0, 1}^n.',
          },
          {
            term: 'Complex Amplitude Field ℂ',
            traceId: 'd1t1-complex-field',
            description: 'Algebraically closed field holding statevector coefficients c_k ∈ ℂ.',
          },
          {
            term: 'Observable Spectrum ℝ',
            traceId: 'd1t1-real-spectrum',
            description: 'Set of real measurement eigenvalues and Born probabilities P(k) ∈ [0,1] ⊂ ℝ.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In quantum computing, a system of n qubits is defined over a discrete index set S = {0, 1}^n of cardinality |S| = 2^n ∈ ℕ, while the statevector |ψ⟩ lives in the complex vector space ℂ^(2^n). Set operations (union, intersection, Cartesian product) govern multi-qubit register partitioning and subspace projections.',
        quantumDomains: [
          'Multi-Qubit Register Indexing ({0,1}^n Cartesian Products)',
          'Born Rule Mapping from Complex Amplitudes (ℂ) to Real Probabilities (ℝ)',
          'Projective Measurement Subspace Partitioning (Orthogonal Set Disjointness)',
        ],
        coreIdentityLatex:
          '|\\psi\\rangle = \\sum_{x \\in \\{0,1\\}^n} c_x |x\\rangle, \\quad c_x \\in \\mathbb{C}, \\quad \\sum_{x \\in \\{0,1\\}^n} |c_x|^2 = 1 \\in \\mathbb{R}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\mathcal{H}_{2} = \\text{span}_{\\mathbb{C}}\\big(\\{0,1\\} \\times \\{0,1\\}\\big) = \\{ c_{00}|00\\rangle + c_{01}|01\\rangle + c_{10}|10\\rangle + c_{11}|11\\rangle \\mid c_{jk} \\in \\mathbb{C} \\}',
        steps: [
          {
            stepNumber: 1,
            title: 'Construct the 2-Qubit Basis via Cartesian Product of Binary Sets',
            formulaLatex:
              'B_1 = \\{0, 1\\} \\subset \\mathbb{N}_0 \\implies B_2 = B_1 \\times B_1 = \\{(0,0), (0,1), (1,0), (1,1)\\}',
            explanation:
              'Each single qubit has a 2-element basis index set B_1. Taking the Cartesian product yields 4 ordered pairs corresponding to the 2-qubit basis kets |00⟩, |01⟩, |10⟩, |11⟩.',
            traceIds: ['d1t1-basis-set', 'd1t1-psi0'],
          },
          {
            stepNumber: 2,
            title: 'Assign Complex Amplitudes from ℂ^4 and Enforce Real Unit-Norm Constraint in ℝ',
            formulaLatex:
              '\\forall k \\in B_2,\\; c_k = a_k + i b_k \\in \\mathbb{C}, \\quad \\mathcal{N} = \\sum_{k \\in B_2} (a_k^2 + b_k^2) = 1 \\in \\mathbb{R}',
            explanation:
              'Each basis state receives a complex weight c_k. The sum of squared moduli maps ℂ^4 into the non-negative real interval [0, 1] ⊂ ℝ.',
            traceIds: ['d1t1-complex-field', 'd1t1-real-spectrum', 'd1t1-norm'],
          },
          {
            stepNumber: 3,
            title: 'Define Subspace Events as Disjoint Subsets of B_2',
            formulaLatex:
              'E_{\\text{even}} = \\{|00\\rangle, |11\\rangle\\}, \\quad E_{\\text{odd}} = \\{|01\\rangle, |10\\rangle\\}, \\quad E_{\\text{even}} \\cap E_{\\text{odd}} = \\emptyset',
            explanation:
              'Set theory partitions the 4 basis states into parity subsets, allowing subspace measurement probability P(E_even) = |c_00|^2 + |c_11|^2.',
            traceIds: ['d1t1-basis-set', 'd1t1-prob'],
          },
        ],
      },
      workedExample: {
        problemTitle: '2-Qubit Parity Subspace Evolution Across a 4-Layer Rational-Complex Unitary Pipeline',
        scenarioDescription:
          'We initialize a 2-qubit quantum register in a rational-amplitude superposition over B_2 = {|00⟩, |01⟩, |10⟩, |11⟩} with unnormalized amplitudes (3, 4i, 0, 0), normalize it into ℂ^4, and evolve it through 4 sequential 4×4 unitary layers: (1) Controlled-Phase Rational Gate U_1, (2) Subspace Exchange Gate U_2, (3) Diagonal Complex Phase Gate U_3, and (4) Parity Mixing Gate U_4.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\frac{1}{5}\\begin{bmatrix} 3 \\\\ 4i \\\\ 0 \\\\ 0 \\end{bmatrix} = 0.6|00\\rangle + 0.8i|01\\rangle + 0|10\\rangle + 0|11\\rangle',
        taggedValues: [
          {
            id: 'd1t1-v1',
            symbol: 'u_{00}, u_{01}',
            latex: 'u_{00} = 3 \\in \\mathbb{N},\\; u_{01} = 4i \\in \\mathbb{C}',
            valueDisplay: '3, 4i',
            tag: 'User-Defined',
            explanation: 'Initial raw unnormalized weights chosen for basis elements |00⟩ and |01⟩.',
          },
          {
            id: 'd1t1-v2',
            symbol: 'i,\\; \\frac{1}{\\sqrt{2}}',
            latex: 'i = \\sqrt{-1},\\; s = \\frac{1}{\\sqrt{2}} \\approx 0.707107',
            valueDisplay: 'i, 0.707107',
            tag: 'Constant',
            explanation: 'Imaginary unit i ∈ ℂ and standard symmetric superposition constant.',
          },
          {
            id: 'd1t1-v3',
            symbol: 'N_0',
            latex: 'N_0 = \\sqrt{|3|^2 + |4i|^2 + 0^2 + 0^2} = \\sqrt{9 + 16} = 5 \\in \\mathbb{N}',
            valueDisplay: '5',
            tag: 'Formula-Defined',
            explanation: 'Euclidean L2 normalization factor mapping raw amplitudes onto the unit sphere in ℂ^4.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: 4×4 Rational-Complex Phase Shift Gate U₁ on |ψ₀⟩',
            gateName: 'U₁ = diag(1, -i, 1, i)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\psi_{1,r} = \\sum_{c=0}^{3} (U_1)_{r,c} \\, \\psi_{0,c}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (1)(0.6) + (0)(0.8i) + (0)(0) + (0)(0) = 0.6',
              '\\psi_{1,1} = (0)(0.6) + (-i)(0.8i) + (0)(0) + (0)(0) = -0.8 i^2 = -0.8(-1) = 0.8',
              '\\psi_{1,2} = (0)(0.6) + (0)(0.8i) + (1)(0) + (0)(0) = 0',
              '\\psi_{1,3} = (0)(0.6) + (0)(0.8i) + (0)(0) + (i)(0) = 0',
            ],
            arithmeticBreakdown: [
              'Row 0: 1 × 0.6 = 0.6 ∈ ℚ ⊂ ℝ',
              'Row 1: (-i) × (0.8i) = -0.8 × (i²) = -0.8 × (-1) = +0.8 ∈ ℚ ⊂ ℝ (maps pure imaginary amplitude in ℂ to rational real amplitude in ℚ)',
              'Row 2 & Row 3: 0',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.6 \\\\ 0.8 \\\\ 0 \\\\ 0 \\end{bmatrix} = 0.6|00\\rangle + 0.8|01\\rangle',
            probabilityVerificationLatex:
              '\\sum_{k=0}^{3} |\\psi_{1,k}|^2 = (0.6)^2 + (0.8)^2 + 0 + 0 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd1t1-psi0', label: '|ψ₀⟩ = [0.6, 0.8i, 0, 0]ᵀ', latex: '|\\psi_0\\rangle', role: 'input' },
              { tokenId: 'd1t1-complex-field', label: '(-i)(0.8i) = 0.8', latex: '-0.8i^2 = 0.8', role: 'intermediate' },
              { tokenId: 'd1t1-psi1', label: '|ψ₁⟩ = [0.6, 0.8, 0, 0]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: 4×4 Block-Permutation & Phase Entangler U₂ on |ψ₁⟩',
            gateName: 'U₂ (Block Swap & Phase)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\, \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (1)(0.6) + (0)(0.8) + (0)(0) + (0)(0) = 0.6',
              '\\psi_{2,1} = (0)(0.6) + (0)(0.8) + (0)(0) + (1)(0) = 0',
              '\\psi_{2,2} = (0)(0.6) + (0)(0.8) + (1)(0) + (0)(0) = 0',
              '\\psi_{2,3} = (0)(0.6) + (1)(0.8) + (0)(0) + (0)(0) = 0.8',
            ],
            arithmeticBreakdown: [
              'Row 0 keeps 0.6 on |00⟩ ∈ E_even',
              'Row 3 transfers 0.8 from |01⟩ ∈ E_odd to |11⟩ ∈ E_even',
              'Now support(ψ₂) = {|00⟩, |11⟩} = E_even',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0 \\\\ 0.8 \\end{bmatrix} = 0.6|00\\rangle + 0.8|11\\rangle',
            probabilityVerificationLatex:
              '\\sum_{k=0}^{3} |\\psi_{2,k}|^2 = (0.6)^2 + 0^2 + 0^2 + (0.8)^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd1t1-psi1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd1t1-basis-set', label: 'E_even = {|00⟩, |11⟩}', latex: 'E_{\\text{even}}', role: 'intermediate' },
              { tokenId: 'd1t1-psi2', label: '|ψ₂⟩ = [0.6, 0, 0, 0.8]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: 4×4 Rational Pythagorean Rotation Gate U₃ on |ψ₂⟩',
            gateName: 'U₃ (Outer-Subspace 3-4-5 Unitary)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0.8 & 0 & 0 & -0.6 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0.6 & 0 & 0 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_3)_{r,c} \\, \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (0.8)(0.6) + (0)(0) + (0)(0) + (-0.6)(0.8) = 0.48 - 0.48 = 0',
              '\\psi_{3,1} = (0)(0.6) + (1)(0) + (0)(0) + (0)(0.8) = 0',
              '\\psi_{3,2} = (0)(0.6) + (0)(0) + (1)(0) + (0)(0.8) = 0',
              '\\psi_{3,3} = (0.6)(0.6) + (0)(0) + (0)(0) + (0.8)(0.8) = 0.36 + 0.64 = 1.0',
            ],
            arithmeticBreakdown: [
              'Row 0 destructive interference in ℚ: 0.48 - 0.48 = 0',
              'Row 3 constructive interference in ℚ: 0.36 + 0.64 = 1.0',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0 \\\\ 1.0 \\end{bmatrix} = 1.0|11\\rangle',
            probabilityVerificationLatex:
              '\\sum_{k=0}^{3} |\\psi_{3,k}|^2 = 0^2 + 0^2 + 0^2 + 1.0^2 = 1.00',
            traceTokens: [
              { tokenId: 'd1t1-psi2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd1t1-norm', label: '0.36 + 0.64 = 1.0', latex: '0.36 + 0.64 = 1.0', role: 'intermediate' },
              { tokenId: 'd1t1-psi3', label: '|ψ₃⟩ = |11⟩', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: 4×4 Complex Hadamard-Phase Gate U₄ on |ψ₃⟩',
            gateName: 'U₄ (Complex Quartet Mixer)',
            matrixLatex:
              'U_4 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & i & -1 & -i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & -i & -1 & i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad \\psi_{4,r} = \\sum_{c=0}^{3} (U_4)_{r,c} \\, \\psi_{3,c}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5(1)(0) + 0.5(1)(0) + 0.5(1)(0) + 0.5(1)(1.0) = 0.5',
              '\\psi_{4,1} = 0.5(1)(0) + 0.5(i)(0) + 0.5(-1)(0) + 0.5(-i)(1.0) = -0.5i',
              '\\psi_{4,2} = 0.5(1)(0) + 0.5(-1)(0) + 0.5(1)(0) + 0.5(-1)(1.0) = -0.5',
              '\\psi_{4,3} = 0.5(1)(0) + 0.5(-i)(0) + 0.5(-1)(0) + 0.5(i)(1.0) = 0.5i',
            ],
            arithmeticBreakdown: [
              'Selects column 3 of U₄ scaled by 1/2: [0.5, -0.5i, -0.5, 0.5i]ᵀ ∈ ℂ^4',
              'Each basis state has modulus squared |±0.5|² = |±0.5i|² = 0.25 ∈ ℚ ⊂ ℝ',
              'Even parity subset probability P(E_even) = P(00) + P(11) = 0.25 + 0.25 = 0.50',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.5 \\\\ -0.5i \\\\ -0.5 \\\\ 0.5i \\end{bmatrix} = 0.5|00\\rangle - 0.5i|01\\rangle - 0.5|10\\rangle + 0.5i|11\\rangle',
            probabilityVerificationLatex:
              '\\sum_{k=0}^{3} |\\psi_{4,k}|^2 = |0.5|^2 + |-0.5i|^2 + |-0.5|^2 + |0.5i|^2 = 0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd1t1-psi3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd1t1-real-spectrum', label: 'P(k) = 0.25 ∈ ℝ', latex: 'P(k) = 0.25', role: 'intermediate' },
              { tokenId: 'd1t1-prob', label: '|ψ₄⟩ = [0.5, -0.5i, -0.5, 0.5i]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = U_4 U_3 U_2 U_1 |\\psi_0\\rangle = \\frac{1}{2}|00\\rangle - \\frac{i}{2}|01\\rangle - \\frac{1}{2}|10\\rangle + \\frac{i}{2}|11\\rangle, \\quad P(E_{\\text{even}}) = 0.50',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

# [User-Defined] Raw amplitudes in N and C, normalized via [Formula-Defined] N0 = 5
raw_psi0 = np.array([3.0 + 0j, 0.0 + 4.0j, 0.0 + 0j, 0.0 + 0j], dtype=complex)
N0 = np.linalg.norm(raw_psi0)
psi0 = Statevector(raw_psi0 / N0)

# 4x4 Unitary Operators for Layers 1, 2, 3, and 4
U1 = Operator(np.diag([1, -1j, 1, 1j]))
U2 = Operator(np.array([
    [1, 0, 0, 0],
    [0, 0, 0, 1],
    [0, 0, 1, 0],
    [0, 1, 0, 0]
], dtype=complex))
U3 = Operator(np.array([
    [0.8, 0, 0, -0.6],
    [0,   1, 0,  0.0],
    [0,   0, 1,  0.0],
    [0.6, 0, 0,  0.8]
], dtype=complex))
U4 = Operator(0.5 * np.array([
    [1,  1,  1,  1],
    [1, 1j, -1, -1j],
    [1, -1,  1, -1],
    [1, -1j, -1, 1j]
], dtype=complex))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("N0 =", N0)
print("Layer 1 Statevector:", np.round(psi1.data, 4))
print("Layer 2 Statevector:", np.round(psi2.data, 4))
print("Layer 3 Statevector:", np.round(psi3.data, 4))
print("Layer 4 Statevector:", np.round(psi4.data, 4))
print("Layer 4 Probabilities (in R):", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `N0 = 5.0
Layer 1 Statevector: [0.6+0.j 0.8+0.j 0. +0.j 0. +0.j]
Layer 2 Statevector: [0.6+0.j 0. +0.j 0. +0.j 0.8+0.j]
Layer 3 Statevector: [0.+0.j 0.+0.j 0.+0.j 1.+0.j]
Layer 4 Statevector: [ 0.5+0.j   0. -0.5j -0.5+0.j   0. +0.5j]
Layer 4 Probabilities (in R): [0.25 0.25 0.25 0.25]`,
      },
      useCase: {
        title: 'Complex Statevector Typing & Subspace Projection in Qiskit Statevector & SparsePauliOp',
        libraryMapping:
          'In Qiskit (`qiskit.quantum_info.Statevector`) and PennyLane (`qml.state()`), quantum states are backed by `numpy.complex128` arrays representing ℂ^(2^n), whereas measurement probabilities `Statevector.probabilities_dict()` project onto ℝ via `np.abs(state)**2` indexed over binary bitstring sets `{0,1}^n`.',
        algorithmicRole:
          'Used in Quantum Error Correction (syndrome subset partitioning) and Parity Check Measurements where basis sets are split into disjoint even-parity and odd-parity stabilizer subspaces.',
        classicalAnalogy:
          'Analogous to how PyTorch cast layers transform `torch.complex128` frequency-domain tensors into `torch.float64` real energy densities over discrete class index sets.',
      },
      recap: [
        'ℕ and {0,1}^n index the 2^n discrete computational basis states of an n-qubit register.',
        'ℂ provides the algebraically closed field for quantum probability amplitudes c_k = a_k + i b_k.',
        'ℝ houses all physical measurement probabilities P(k) = |c_k|² ∈ [0, 1] and Hermitian observable eigenvalues.',
        'Disjoint subsets E_even ∩ E_odd = ∅ allow additive subspace probabilities P(E) = ∑_{x ∈ E} |c_x|².',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption: '3D Complex Hilbert Projection & Set Hierarchy (ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ ⊂ ℂ) for 2-Qubit Parity Amplitudes',
      },
    },
    {
      id: 'd1-t2',
      dayNumber: 1,
      topicNumber: 2,
      title: 'Functions, Domain, Range, Composition & Inverse Functions',
      subtitle: 'Bijective unitary mappings, gate cascade composition (U_4 ∘ U_3 ∘ U_2 ∘ U_1), and reversibility',
      definition: {
        intuition:
          'A function f: X → Y assigns each element of the domain X to a unique element in the codomain Y. When two functions are applied in sequence, their composition (g ∘ f)(x) = g(f(x)) reverses order in matrix notation. A function has an inverse f⁻¹ if and only if it is bijective (both one-to-one and onto).',
        formalLatex:
          'f: \\mathcal{H} \\to \\mathcal{H}, \\quad (U_2 \\circ U_1)(|\\psi\\rangle) = U_2\\big(U_1|\\psi\\rangle\\big), \\quad U^{-1} = U^\\dagger \\iff U^\\dagger U = I',
        keyTerms: [
          {
            term: 'Domain & Range (S_1 ⊂ ℂ^4)',
            traceId: 'd1t2-domain',
            description: 'The unit hypersphere of normalized 2-qubit statevectors in ℂ^4.',
          },
          {
            term: 'Function Composition (g ∘ f)',
            traceId: 'd1t2-composition',
            description: 'Sequential gate application where time flows right-to-left in operator products.',
          },
          {
            term: 'Bijective Inverse (U⁻¹ = U†)',
            traceId: 'd1t2-inverse',
            description: 'Every unitary quantum gate is reversible; its inverse equals its conjugate transpose.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Every closed-system quantum circuit is a composition of bijective unitary functions f_k(|ψ⟩) = U_k|ψ⟩ whose domain and range are the unit sphere in Hilbert space. Because quantum mechanics preserves information (unitarity), every quantum gate MUST be invertible—enabling uncomputation of garbage ancilla qubits in quantum algorithms.',
        quantumDomains: [
          'Quantum Circuit Gate Composition (Time-Ordered Matrix Multiplication)',
          'Bennett Uncomputation Trick (Applying f⁻¹ = U† to disentangle ancilla registers)',
          'Bijective Oracle Constructions: |x, y⟩ ↦ |x, y ⊕ f(x)⟩',
        ],
        coreIdentityLatex:
          'U_{\\text{circuit}} = U_4 \\circ U_3 \\circ U_2 \\circ U_1 = U_4 U_3 U_2 U_1, \\quad U_{\\text{circuit}}^{-1} = U_1^\\dagger U_2^\\dagger U_3^\\dagger U_4^\\dagger',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\big(U_2 \\circ U_1\\big)^{-1} |\\psi_2\\rangle = \\big(U_1^{-1} \\circ U_2^{-1}\\big)|\\psi_2\\rangle = U_1^\\dagger U_2^\\dagger (U_2 U_1 |\\psi_0\\rangle) = |\\psi_0\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Bijectivity via Injectivity (One-to-One) and Surjectivity (Onto)',
            formulaLatex:
              '\\|U|\\psi\\rangle\\| = \\|\\psi\\rangle\\| \\implies \\ker(U) = \\{\\mathbf{0}\\} \\implies U \\text{ is bijective on } \\mathbb{C}^4',
            explanation:
              'Because unitary operators preserve inner products and norms, distinct input states never collide, guaranteeing an exact inverse function.',
            traceIds: ['d1t2-domain', 'd1t2-inverse'],
          },
          {
            stepNumber: 2,
            title: 'Compose Sequential Quantum Layer Functions in Reverse Matrix Order',
            formulaLatex:
              '|\\psi_2\\rangle = (f_2 \\circ f_1)(|\\psi_0\\rangle) = f_2\\big(f_1(|\\psi_0\\rangle)\\big) = U_2 (U_1 |\\psi_0\\rangle) = (U_2 U_1)|\\psi_0\\rangle',
            explanation:
              'Gate 1 acts first on the statevector, so U_1 stands closest to |ψ_0⟩ while later gates multiply from the left.',
            traceIds: ['d1t2-composition', 'd1t2-l2'],
          },
          {
            stepNumber: 3,
            title: 'Reverse the Composite Function (Shoe-Sock Inverse Rule)',
            formulaLatex:
              '(f_2 \\circ f_1)^{-1} = f_1^{-1} \\circ f_2^{-1} = U_1^\\dagger U_2^\\dagger',
            explanation:
              'To uncompute a sequence of quantum operations, invert each gate and apply them in reverse chronological order.',
            traceIds: ['d1t2-inverse', 'd1t2-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: 'Forward Composition & Exact Uncomputation Recovery on a 2-Qubit Ancilla System',
        scenarioDescription:
          'We begin with a 2-qubit state |ψ₀⟩ = 0.5|00⟩ + 0.5|01⟩ + 0.5|10⟩ + 0.5|11⟩, compose two forward unitary functions f₁ (Controlled-Z-like Phase Function) and f₂ (Skew-Symmetric Amplitude Coupling Function), and then apply their inverse functions f₃ = f₂⁻¹ and f₄ = f₁⁻¹ across 4 layers to prove bijective uncomputation back to |ψ₀⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd1t2-v1',
            symbol: 'c_k',
            latex: 'c_0 = c_1 = c_2 = c_3 = 0.5',
            valueDisplay: '0.5',
            tag: 'User-Defined',
            explanation: 'Uniform initial 2-qubit superposition amplitudes.',
          },
          {
            id: 'd1t2-v2',
            symbol: '\\alpha, \\beta',
            latex: '\\alpha = 0.6,\\; \\beta = 0.8i \\; (|\\alpha|^2 + |\\beta|^2 = 1)',
            valueDisplay: '0.6, 0.8i',
            tag: 'Constant',
            explanation: 'Unitary coupling coefficients inside the 4×4 operator f₂.',
          },
          {
            id: 'd1t2-v3',
            symbol: 'f_2^{-1}',
            latex: 'f_2^{-1} = U_2^\\dagger = (U_2^*)^T',
            valueDisplay: 'Conjugate Transpose of U₂',
            tag: 'Formula-Defined',
            explanation: 'Inverse function operator derived via Hermitian adjoint formula.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Forward Phase Function f₁(|ψ₀⟩) = U₁|ψ₀⟩',
            gateName: 'U₁ = diag(1, i, -1, -i)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = f_1(|\\psi_0\\rangle) = U_1 |\\psi_0\\rangle, \\quad \\psi_{1,r} = \\sum_{c=0}^{3} (U_1)_{r,c} \\, \\psi_{0,c}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (1)(0.5) = 0.5',
              '\\psi_{1,1} = (i)(0.5) = 0.5i',
              '\\psi_{1,2} = (-1)(0.5) = -0.5',
              '\\psi_{1,3} = (-i)(0.5) = -0.5i',
            ],
            arithmeticBreakdown: [
              'Maps real vector [0.5, 0.5, 0.5, 0.5]ᵀ into complex phase vector [0.5, 0.5i, -0.5, -0.5i]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5i \\\\ -0.5 \\\\ -0.5i \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\sum_{k=0}^{3} |\\psi_{1,k}|^2 = 0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd1t2-domain', label: '|ψ₀⟩ ∈ Domain S₁', latex: '|\\psi_0\\rangle', role: 'input' },
              { tokenId: 'd1t2-l1', label: 'f₁(|ψ₀⟩) = [0.5, 0.5i, -0.5, -0.5i]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Composite Coupling Function f₂(|ψ₁⟩) = (f₂ ∘ f₁)(|ψ₀⟩)',
            gateName: 'U₂ (Complex 2-Qubit Coupling Gate)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.6 & 0 & 0.8i & 0 \\\\ 0 & 0.6 & 0 & 0.8i \\\\ 0.8i & 0 & 0.6 & 0 \\\\ 0 & 0.8i & 0 & 0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (f_2 \\circ f_1)(|\\psi_0\\rangle) = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\, \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (0.6)(0.5) + (0.8i)(-0.5) = 0.3 - 0.4i',
              '\\psi_{2,1} = (0.6)(0.5i) + (0.8i)(-0.5i) = 0.3i - 0.4i^2 = 0.4 + 0.3i',
              '\\psi_{2,2} = (0.8i)(0.5) + (0.6)(-0.5) = -0.3 + 0.4i',
              '\\psi_{2,3} = (0.8i)(0.5i) + (0.6)(-0.5i) = -0.4 - 0.3i',
            ],
            arithmeticBreakdown: [
              'Row 0: 0.3 - 0.4i, modulus² = 0.09 + 0.16 = 0.25',
              'Row 1: -0.4(i²) + 0.3i = 0.4 + 0.3i, modulus² = 0.16 + 0.09 = 0.25',
              'Row 2: -0.3 + 0.4i, modulus² = 0.25',
              'Row 3: 0.4(i²) - 0.3i = -0.4 - 0.3i, modulus² = 0.25',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.3 - 0.4i \\\\ 0.4 + 0.3i \\\\ -0.3 + 0.4i \\\\ -0.4 - 0.3i \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\sum_{k=0}^{3} |\\psi_{2,k}|^2 = (0.3^2+0.4^2) \\times 4 = 0.25 \\times 4 = 1.00',
            traceTokens: [
              { tokenId: 'd1t2-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd1t2-composition', label: '(f₂ ∘ f₁)(|ψ₀⟩)', latex: '(f_2 \\circ f_1)', role: 'intermediate' },
              { tokenId: 'd1t2-l2', label: '|ψ₂⟩ Coupled State', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: First Inverse Uncomputation Step f₃ = f₂⁻¹ = U₂† on |ψ₂⟩',
            gateName: 'U₃ = U₂† (Conjugate Transpose of U₂)',
            matrixLatex:
              'U_3 = U_2^\\dagger = \\begin{bmatrix} 0.6 & 0 & -0.8i & 0 \\\\ 0 & 0.6 & 0 & -0.8i \\\\ -0.8i & 0 & 0.6 & 0 \\\\ 0 & -0.8i & 0 & 0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = f_2^{-1}(|\\psi_2\\rangle) = U_2^\\dagger |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_2^\\dagger)_{r,c} \\, \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.6(0.3 - 0.4i) + (-0.8i)(-0.3 + 0.4i) = (0.18 - 0.24i) + (0.24i - 0.32i^2) = 0.18 + 0.32 = 0.5',
              '\\psi_{3,1} = 0.6(0.4 + 0.3i) + (-0.8i)(-0.4 - 0.3i) = (0.24 + 0.18i) + (0.32i + 0.24i^2) = (0.24 - 0.24) + 0.5i = 0.5i',
              '\\psi_{3,2} = (-0.8i)(0.3 - 0.4i) + 0.6(-0.3 + 0.4i) = (-0.24i + 0.32i^2) + (-0.18 + 0.24i) = -0.32 - 0.18 = -0.5',
              '\\psi_{3,3} = (-0.8i)(0.4 + 0.3i) + 0.6(-0.4 - 0.3i) = (-0.32i - 0.24i^2) + (-0.24 - 0.18i) = -0.5i',
            ],
            arithmeticBreakdown: [
              'Exact cancellation of cross-terms restores |ψ₃⟩ = |ψ₁⟩ = [0.5, 0.5i, -0.5, -0.5i]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5i \\\\ -0.5 \\\\ -0.5i \\end{bmatrix} = |\\psi_1\\rangle',
            probabilityVerificationLatex:
              '\\sum_{k=0}^{3} |\\psi_{3,k}|^2 = 0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd1t2-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd1t2-inverse', label: 'U₂† U₂ = I₄', latex: 'U_2^\\dagger U_2 = I_4', role: 'intermediate' },
              { tokenId: 'd1t2-l3', label: '|ψ₃⟩ = |ψ₁⟩ Restored', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Complete Inverse Composition f₄ = f₁⁻¹ = U₁† on |ψ₃⟩',
            gateName: 'U₄ = U₁† = diag(1, -i, -1, i)',
            matrixLatex:
              'U_4 = U_1^\\dagger = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = f_1^{-1}(|\\psi_3\\rangle) = U_1^\\dagger |\\psi_3\\rangle, \\quad \\psi_{4,r} = \\sum_{c=0}^{3} (U_1^\\dagger)_{r,c} \\, \\psi_{3,c}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (1)(0.5) = 0.5',
              '\\psi_{4,1} = (-i)(0.5i) = -0.5i^2 = 0.5',
              '\\psi_{4,2} = (-1)(-0.5) = 0.5',
              '\\psi_{4,3} = (i)(-0.5i) = -0.5i^2 = 0.5',
            ],
            arithmeticBreakdown: [
              'Proves (f₂ ∘ f₁)⁻¹(|ψ₂⟩) = (f₁⁻¹ ∘ f₂⁻¹)(|ψ₂⟩) = |ψ₀⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix} = |\\psi_0\\rangle',
            probabilityVerificationLatex:
              '\\sum_{k=0}^{3} |\\psi_{4,k}|^2 = 0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd1t2-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd1t2-l4', label: '|ψ₄⟩ = |ψ₀⟩ Exact Bijective Recovery', latex: '|\\psi_4\\rangle = |\\psi_0\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '(U_1^\\dagger U_2^\\dagger)(U_2 U_1)|\\psi_0\\rangle = I_4 |\\psi_0\\rangle = |\\psi_0\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([0.5, 0.5, 0.5, 0.5], dtype=complex))

U1 = Operator(np.diag([1.0, 1j, -1.0, -1j]))
U2 = Operator(np.array([
    [0.6,  0.0,  0.8j, 0.0],
    [0.0,  0.6,  0.0,  0.8j],
    [0.8j, 0.0,  0.6,  0.0],
    [0.0,  0.8j, 0.0,  0.6]
], dtype=complex))

# Inverse operators via conjugate transpose .adjoint()
U3 = U2.adjoint()
U4 = U1.adjoint()

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("After f1 (Layer 1):", np.round(psi1.data, 4))
print("After f2 o f1 (Layer 2):", np.round(psi2.data, 4))
print("After f2^-1 (Layer 3):", np.round(psi3.data, 4))
print("After f1^-1 o f2^-1 (Layer 4):", np.round(psi4.data, 4))
print("Fidelity with initial state:", np.abs(np.vdot(psi0.data, psi4.data))**2)`,
        expectedOutput: `After f1 (Layer 1): [ 0.5+0.j   0. +0.5j -0.5+0.j   0. -0.5j]
After f2 o f1 (Layer 2): [ 0.3-0.4j  0.4+0.3j -0.3+0.4j -0.4-0.3j]
After f2^-1 (Layer 3): [ 0.5+0.j   0. +0.5j -0.5+0.j   0. -0.5j]
After f1^-1 o f2^-1 (Layer 4): [0.5+0.j 0.5+0.j 0.5+0.j 0.5+0.j]
Fidelity with initial state: 1.0`,
      },
      useCase: {
        title: 'Quantum Circuit Inversion (`QuantumCircuit.inverse()`) & Ancilla Uncomputation',
        libraryMapping:
          'In Qiskit (`circuit.inverse()`) and PennyLane (`qml.adjoint(fn)`), composite gate sequences are automatically inverted using the reverse-order composition law (f_n ∘ ... ∘ f_1)⁻¹ = f_1† ∘ ... ∘ f_n†.',
        algorithmicRole:
          'Essential in Grover’s Oracle Uncomputation, HHL Linear Solver, and Quantum Phase Estimation (inverse QFT) to erase scratchpad entanglement without collapsing data qubits.',
        classicalAnalogy:
          'Analogous to Invertible Residual Networks (i-ResNets) and Normalizing Flows in deep learning where bijective layers allow exact backward state reconstruction.',
      },
      recap: [
        'Quantum gates are bijective functions on the unit sphere of Hilbert space.',
        'Function composition (U_2 ∘ U_1)|ψ⟩ applies U_1 first and U_2 second.',
        'The inverse of a composite quantum circuit reverses gate order: (U_2 U_1)⁻¹ = U_1† U_2†.',
        'Bijectivity guarantees lossless uncomputation of ancilla registers.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.2,
        defaultPhi: 0.7854,
        defaultRadius: 1.0,
        caption: '3D Bijective Gate Composition & Adjoint Uncomputation Trajectory on the Complex State Sphere',
      },
    },
    {
      id: 'd1-t3',
      dayNumber: 1,
      topicNumber: 3,
      title: 'Laws of Exponents & Logarithms (Base-2 and Natural Log)',
      subtitle: 'Exponential Hilbert space dimension 2^n, qubit register complexity log₂(N), and decoherence decay e^(-t/T₂)',
      definition: {
        intuition:
          'Exponentiation scales a base b by repeated multiplication (b^x · b^y = b^(x+y)), while the logarithm log_b(N) is the inverse operation returning the exponent needed to reach N. Base-2 logarithms (log₂) govern qubit register sizing and information entropy, whereas natural logarithms (ln, base e ≈ 2.71828) govern continuous Hamiltonian phase evolution e^(iθ) and exponential T₁/T₂ relaxation.',
        formalLatex:
          'b^x \\cdot b^y = b^{x+y}, \\quad (b^x)^y = b^{xy}, \\quad n = \\lceil \\log_2(N) \\rceil, \\quad e^{a+ib} = e^a e^{ib}, \\quad \\ln(e^x) = x',
        keyTerms: [
          {
            term: 'Hilbert Space Scaling 2^n',
            traceId: 'd1t3-exp2',
            description: 'Adding 1 qubit multiplies the statevector dimension by 2: 2^n · 2^1 = 2^(n+1).',
          },
          {
            term: 'Register Compression log₂(N)',
            traceId: 'd1t3-log2',
            description: 'Representing N classical basis states requires only n = log₂(N) qubits.',
          },
          {
            term: 'Natural Base e & Phase Additive Law',
            traceId: 'd1t3-nat-exp',
            description: 'Sequential phase gates multiply via exponent addition: e^(iθ₁) · e^(iθ₂) = e^(i(θ₁+θ₂)).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Laws of exponents explain why combining two quantum subsystems of n₁ and n₂ qubits creates a composite space of dimension 2^(n₁) × 2^(n₂) = 2^(n₁ + n₂). Base-2 logarithms determine the exact qubit count for Quantum RAM and QFT period registers, while natural exponential laws combine sequential phase rotations and model T₂ coherence decay.',
        quantumDomains: [
          'Composite Hilbert Space Dimension (2^(n_A) · 2^(n_B) = 2^(n_A + n_B))',
          'Dyadic Phase Gates in Quantum Fourier Transform (R_k = diag(1, e^(2πi / 2^k)))',
          'Shannon & Von Neumann Entropy (S = -∑ p_k log₂(p_k) bits)',
        ],
        coreIdentityLatex:
          '\\dim(\\mathcal{H}^{\\otimes n}) = 2^n \\iff n = \\log_2(\\dim \\mathcal{H}^{\\otimes n}), \\quad e^{i\\theta_1} e^{i\\theta_2} = e^{i(\\theta_1 + \\theta_2)}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'R_k = \\begin{bmatrix} 1 & 0 \\\\ 0 & e^{2\\pi i / 2^k} \\end{bmatrix}, \\quad R_{k_1} R_{k_2} = \\begin{bmatrix} 1 & 0 \\\\ 0 & e^{2\\pi i (2^{-k_1} + 2^{-k_2})} \\end{bmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Apply Base-2 Exponent Product Rule to Multi-Qubit Tensor Dimensions',
            formulaLatex:
              '\\dim(\\mathcal{H}_A \\otimes \\mathcal{H}_B) = 2^{n_A} \\cdot 2^{n_B} = 2^{n_A + n_B}, \\quad \\text{for } n_A=1, n_B=1 \\implies 2^{1+1} = 2^2 = 4',
            explanation:
              'By the product law of exponents, two single-qubit spaces (2¹ each) combine into a 2² = 4-dimensional space.',
            traceIds: ['d1t3-exp2', 'd1t3-l1'],
          },
          {
            stepNumber: 2,
            title: 'Accumulate Dyadic Quantum Phase Exponents via e^a · e^b = e^(a+b)',
            formulaLatex:
              'e^{i\\pi / 2^2} \\cdot e^{i\\pi / 2^2} = e^{i\\pi (2^{-2} + 2^{-2})} = e^{i\\pi \\cdot 2 \\cdot 2^{-2}} = e^{i\\pi \\cdot 2^{-1}} = e^{i\\pi/2} = i',
            explanation:
              'Multiplying two fourth-root phase factors adds their exponents, simplifying via negative-exponent base-2 laws.',
            traceIds: ['d1t3-nat-exp', 'd1t3-l2', 'd1t3-l3'],
          },
          {
            stepNumber: 3,
            title: 'Evaluate Base-2 Logarithmic Shannon Information Content of Measured States',
            formulaLatex:
              'I(x_k) = -\\log_2\\big(P(x_k)\\big) = -\\log_2(2^{-m}) = m \\log_2(2) = m \\text{ bits}',
            explanation:
              'When a basis state has dyadic probability P = 2^(-m), its self-information is exactly m bits.',
            traceIds: ['d1t3-log2', 'd1t3-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Dyadic Exponent Phase Accumulation & Base-2 Logarithmic Entropy Calculation',
        scenarioDescription:
          'A 2-qubit register (dimension N = 2² = 4) starts in a dyadic power-of-two amplitude state |ψ₀⟩ = [2⁻¹, 2⁻¹, 2⁻¹, 2⁻¹]ᵀ. Across 4 sequential 4×4 layers, we apply dyadic exponential phase gates and power-of-two amplitude redistributions, computing every exponent and base-2 logarithm step by step.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 2^{-1} \\\\ 2^{-1} \\\\ 2^{-1} \\\\ 2^{-1} \\end{bmatrix} = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd1t3-v1',
            symbol: 'N = 4',
            latex: 'N = 4 \\implies n = \\log_2(4) = 2 \\text{ qubits}',
            valueDisplay: 'N = 4 (n = 2 qubits)',
            tag: 'User-Defined',
            explanation: 'Target Hilbert space dimension N = 4 requiring log₂(4) = 2 qubits.',
          },
          {
            id: 'd1t3-v2',
            symbol: 'e,\\; \\pi,\\; 2^{-1/2}',
            latex: 'e \\approx 2.71828,\\; 2^{-1/2} = \\frac{1}{\\sqrt{2}} \\approx 0.707107',
            valueDisplay: '2^(-1/2) ≈ 0.7071',
            tag: 'Constant',
            explanation: 'Euler base e and fractional power-of-two constant 2^(-0.5).',
          },
          {
            id: 'd1t3-v3',
            symbol: 'H(\\psi)',
            latex: 'H = -\\sum_{k=0}^{3} P_k \\log_2(P_k)',
            valueDisplay: 'Shannon Measurement Entropy (bits)',
            tag: 'Formula-Defined',
            explanation: 'Base-2 logarithmic uncertainty of the computational basis measurement distribution.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: First Dyadic Phase Gate U₁ with Exponents 2⁻² on |ψ₀⟩',
            gateName: 'U₁ = diag(1, e^(iπ·2⁻²), e^(iπ·2⁻¹), e^(iπ·3·2⁻²))',
            matrixLatex:
              'U_1 = \\begin{bmatrix} e^{0} & 0 & 0 & 0 \\\\ 0 & e^{i\\pi 2^{-2}} & 0 & 0 \\\\ 0 & 0 & e^{i\\pi 2^{-1}} & 0 \\\\ 0 & 0 & 0 & e^{i\\pi (3\\cdot 2^{-2})} \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\psi_{1,r} = \\sum_{c=0}^{3} (U_1)_{r,c} \\, \\psi_{0,c}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = e^{0} \\cdot 2^{-1} = 1 \\cdot 0.5 = 0.5',
              '\\psi_{1,1} = 2^{-1} e^{i\\pi 2^{-2}} = 0.5 e^{i\\pi/4}',
              '\\psi_{1,2} = 2^{-1} e^{i\\pi 2^{-1}} = 0.5 e^{i\\pi/2} = 0.5i',
              '\\psi_{1,3} = 2^{-1} e^{i 3\\pi/4} = 0.5 e^{i 3\\pi/4}',
            ],
            arithmeticBreakdown: [
              'Using 2⁻² = 1/2² = 1/4 and 2⁻¹ = 1/2',
              'Each amplitude retains magnitude |ψ_{1,r}| = 2⁻¹ = 0.5',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 2^{-1} \\\\ 2^{-1} e^{i\\pi 2^{-2}} \\\\ 2^{-1} e^{i\\pi 2^{-1}} \\\\ 2^{-1} e^{i 3\\pi 2^{-2}} \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\sum_{k=0}^{3} |\\psi_{1,k}|^2 = 4 \\times (2^{-1})^2 = 2^2 \\times 2^{-2} = 2^{2-2} = 2^0 = 1.00',
            traceTokens: [
              { tokenId: 'd1t3-exp2', label: '2² × 2⁻² = 2⁰ = 1', latex: '2^2 \\cdot 2^{-2} = 1', role: 'intermediate' },
              { tokenId: 'd1t3-l1', label: '|ψ₁⟩ Dyadic Phase State', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Companion Dyadic Phase Gate U₂ Demonstrating Exponent Addition e^a · e^b = e^(a+b)',
            gateName: 'U₂ = diag(1, e^(iπ·3·2⁻²), e^(iπ·2⁻¹), e^(iπ·2⁻²))',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & e^{i 3\\pi 2^{-2}} & 0 & 0 \\\\ 0 & 0 & e^{i\\pi 2^{-1}} & 0 \\\\ 0 & 0 & 0 & e^{i\\pi 2^{-2}} \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\, \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 1 \\cdot 2^{-1} = 2^{-1} = 0.5',
              '\\psi_{2,1} = 2^{-1} e^{i\\pi 2^{-2}} \\cdot e^{i 3\\pi 2^{-2}} = 2^{-1} e^{i\\pi (1+3)2^{-2}} = 2^{-1} e^{i\\pi (2^2 \\cdot 2^{-2})} = 2^{-1} e^{i\\pi} = -0.5',
              '\\psi_{2,2} = 2^{-1} e^{i\\pi 2^{-1}} \\cdot e^{i\\pi 2^{-1}} = 2^{-1} e^{i\\pi (2^{-1}+2^{-1})} = 2^{-1} e^{i\\pi} = -0.5',
              '\\psi_{2,3} = 2^{-1} e^{i 3\\pi 2^{-2}} \\cdot e^{i\\pi 2^{-2}} = 2^{-1} e^{i\\pi (3+1)2^{-2}} = 2^{-1} e^{i\\pi} = -0.5',
            ],
            arithmeticBreakdown: [
              'Exponent sum law: (1·2⁻² + 3·2⁻²) = 4·2⁻² = 2²·2⁻² = 2⁰ = 1 → e^(iπ) = -1',
              'State simplifies to [0.5, -0.5, -0.5, -0.5]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.5 \\\\ -0.5 \\\\ -0.5 \\\\ -0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\sum_{k=0}^{3} |\\psi_{2,k}|^2 = 0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd1t3-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd1t3-nat-exp', label: 'e^(iπ/4)·e^(i3π/4) = e^(iπ) = -1', latex: 'e^{i\\pi} = -1', role: 'intermediate' },
              { tokenId: 'd1t3-l2', label: '|ψ₂⟩ = [0.5, -0.5, -0.5, -0.5]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Fractional-Exponent Hadamard Pair Gate U₃ (Entries 2⁻¹/²)',
            gateName: 'U₃ = (I₂ ⊗ H) with entries 2⁻¹/²',
            matrixLatex:
              'U_3 = 2^{-1/2}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_3)_{r,c} \\, \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 2^{-1/2}(2^{-1} - 2^{-1}) = 0',
              '\\psi_{3,1} = 2^{-1/2}(2^{-1} - (-2^{-1})) = 2^{-1/2}(2^0) = 2^{-1/2} \\approx 0.707107',
              '\\psi_{3,2} = 2^{-1/2}(-2^{-1} - 2^{-1}) = 2^{-1/2}(-2^0) = -2^{-1/2} \\approx -0.707107',
              '\\psi_{3,3} = 2^{-1/2}(-2^{-1} - (-2^{-1})) = 0',
            ],
            arithmeticBreakdown: [
              'Row 1: 2⁻¹ + 2⁻¹ = 2·2⁻¹ = 2^(1-1) = 2⁰ = 1; multiplied by 2⁻¹/² gives 2⁻¹/²',
              'Row 2: -2⁻¹ - 2⁻¹ = -1; multiplied by 2⁻¹/² gives -2⁻¹/²',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ 2^{-1/2} \\\\ -2^{-1/2} \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\sum_{k=0}^{3} |\\psi_{3,k}|^2 = 0 + (2^{-1/2})^2 + (-2^{-1/2})^2 + 0 = 2^{-1} + 2^{-1} = 1.00',
            traceTokens: [
              { tokenId: 'd1t3-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd1t3-l3', label: '|ψ₃⟩ = [0, 2⁻¹/², -2⁻¹/², 0]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Asymmetric Dyadic Redistribution Gate U₄ & Base-2 Logarithmic Entropy',
            gateName: 'U₄ (Dyadic Probability Splitter)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0 & 2^{-1/2} & 0 & 2^{-1/2} \\\\ 0 & 2^{-1/2} & 0 & -2^{-1/2} \\\\ 2^{-1/2} & 0 & -2^{-1/2} & 0 \\\\ 2^{-1/2} & 0 & 2^{-1/2} & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad \\psi_{4,r} = \\sum_{c=0}^{3} (U_4)_{r,c} \\, \\psi_{3,c}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (2^{-1/2})(2^{-1/2}) = 2^{-1/2 - 1/2} = 2^{-1} = 0.5',
              '\\psi_{4,1} = (2^{-1/2})(2^{-1/2}) = 2^{-1} = 0.5',
              '\\psi_{4,2} = (-2^{-1/2})(-2^{-1/2}) = 2^{-1} = 0.5',
              '\\psi_{4,3} = (2^{-1/2})(-2^{-1/2}) = -2^{-1} = -0.5',
            ],
            arithmeticBreakdown: [
              'Power rule: 2⁻¹/² × 2⁻¹/² = 2^(-1/2 + -1/2) = 2⁻¹ = 0.5',
              'Each outcome probability is P_k = (2⁻¹)² = 2⁻² = 0.25',
              'Base-2 Shannon Entropy: H = -4 × [2⁻² × log₂(2⁻²)] = -4 × [0.25 × (-2)] = 2.0 bits',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 2^{-1} \\\\ 2^{-1} \\\\ 2^{-1} \\\\ -2^{-1} \\end{bmatrix}, \\quad H(\\psi_4) = -\\sum_{k=0}^{3} 2^{-2}\\log_2(2^{-2}) = 2 \\text{ bits}',
            probabilityVerificationLatex:
              '\\sum_{k=0}^{3} |\\psi_{4,k}|^2 = 4 \\times 2^{-2} = 1.00',
            traceTokens: [
              { tokenId: 'd1t3-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd1t3-log2', label: 'log₂(2⁻²) = -2 bits', latex: '\\log_2(2^{-2}) = -2', role: 'intermediate' },
              { tokenId: 'd1t3-l4', label: 'H(ψ₄) = 2.0 bits', latex: 'H(\\psi_4) = 2', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = [2^{-1}, 2^{-1}, 2^{-1}, -2^{-1}]^T, \\quad H = -\\sum_{k=0}^{3} P_k \\log_2(P_k) = 2.0 \\text{ bits}',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.full(4, 2.0**(-1), dtype=complex))

U1 = Operator(np.diag([
    1.0,
    np.exp(1j * np.pi * (2.0**(-2))),
    np.exp(1j * np.pi * (2.0**(-1))),
    np.exp(1j * np.pi * 3 * (2.0**(-2)))
]))
U2 = Operator(np.diag([
    1.0,
    np.exp(1j * np.pi * 3 * (2.0**(-2))),
    np.exp(1j * np.pi * (2.0**(-1))),
    np.exp(1j * np.pi * (2.0**(-2)))
]))
s = 2.0**(-0.5)
U3 = Operator(s * np.array([
    [1,  1, 0,  0],
    [1, -1, 0,  0],
    [0,  0, 1,  1],
    [0,  0, 1, -1]
], dtype=complex))
U4 = Operator(np.array([
    [0, s,  0,  s],
    [0, s,  0, -s],
    [s, 0, -s,  0],
    [s, 0,  s,  0]
], dtype=complex))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

probs = psi4.probabilities()
shannon_entropy_bits = -np.sum(probs * np.log2(probs))

print("Layer 2 Statevector:", np.round(psi2.data, 4))
print("Layer 3 Statevector:", np.round(psi3.data, 4))
print("Layer 4 Statevector:", np.round(psi4.data, 4))
print("Measurement Entropy (bits):", np.round(shannon_entropy_bits, 4))`,
        expectedOutput: `Layer 2 Statevector: [ 0.5+0.j -0.5+0.j -0.5+0.j -0.5+0.j]
Layer 3 Statevector: [ 0.    +0.j  0.7071+0.j -0.7071+0.j  0.    +0.j]
Layer 4 Statevector: [ 0.5+0.j  0.5+0.j  0.5+0.j -0.5+0.j]
Measurement Entropy (bits): 2.0`,
      },
      useCase: {
        title: 'QFT Dyadic Controlled-Phase Gates (`QFTGate`) & Qubit Register Sizing (`np.ceil(np.log2(N))`)',
        libraryMapping:
          'In Qiskit (`qiskit.circuit.library.QFT`) and Cirq (`cirq.qft`), controlled rotation angles are scaled by negative powers of two θ_k = 2π / 2^k, while HHL and Amplitude Encoding compute register counts via `num_qubits = int(np.ceil(np.log2(len(feature_vector))))`.',
        algorithmicRole:
          'Enables exponential data compression in Quantum Amplitude Encoding (storing N = 2^n features in n qubits) and exact phase accumulation in Quantum Phase Estimation.',
        classicalAnalogy:
          'Directly parallels radix-2 Cooley-Tukey Fast Fourier Transform (FFT) butterfly stages and binary cross-entropy loss in machine learning.',
      },
      recap: [
        'Product of powers: 2^(n_A) · 2^(n_B) = 2^(n_A + n_B) governs multi-qubit tensor dimensions.',
        'Fractional exponent rule: 2^(-1/2) · 2^(-1/2) = 2^(-1) = 1/2 governs paired Hadamard normalizations.',
        'Natural phase exponent addition: e^(iθ₁) · e^(iθ₂) = e^(i(θ₁ + θ₂)) combines sequential Z-rotations.',
        'Base-2 logarithm n = log₂(N) gives the exact qubit count for an N-dimensional state space.',
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 0.7854,
        defaultPhi: 2.3562,
        defaultRadius: 1.0,
        caption: 'Dyadic Exponent Phase Addition (e^(iπ·2⁻²) · e^(i3π·2⁻²) = e^(iπ)) & Base-2 Scaling Explorer',
      },
    },
    {
      id: 'd1-t4',
      dayNumber: 1,
      topicNumber: 4,
      title: 'Algebraic Identities, Factoring & Polynomial Manipulation',
      subtitle: 'Difference of squares in complex modulus (a+bi)(a-bi) = a²+b², characteristic polynomials, and Grover polynomials',
      definition: {
        intuition:
          'Algebraic identities such as (x + y)² = x² + 2xy + y² and the difference of squares (x - y)(x + y) = x² - y² allow us to expand multi-qubit interference amplitudes and factor operator characteristic polynomials det(U - λI) = 0 to extract eigenvalues.',
        formalLatex:
          '(a + bi)(a - bi) = a^2 - (bi)^2 = a^2 + b^2, \\quad (x \\pm y)^2 = x^2 \\pm 2xy + y^2, \\quad P(\\lambda) = \\prod_{k=1}^{4}(\\lambda - \\lambda_k)',
        keyTerms: [
          {
            term: 'Complex Difference of Squares',
            traceId: 'd1t4-diff-sq',
            description: 'Multiplying z by z* uses (a+bi)(a-bi) = a² - i²b² = a² + b² to eliminate imaginary cross terms.',
          },
          {
            term: 'Binomial Interference Cross-Term 2xy',
            traceId: 'd1t4-cross-term',
            description: 'In (c₁ + c₂)² = c₁² + 2c₁c₂ + c₂², the 2c₁c₂ term produces constructive or destructive quantum interference.',
          },
          {
            term: 'Factored Polynomial Root Spectrum',
            traceId: 'd1t4-poly-factor',
            description: 'Factoring P(U) = (U - λ₁I)(U - λ₂I) annihilates eigenstates corresponding to roots λ_k.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Quantum speedup relies on the algebraic interference cross-term 2·Re(c₁* c₂) inside |c₁ + c₂|². Furthermore, Quantum Singular Value Transformation (QSVT) and Chebyshev Hamiltonian simulation work by evaluating high-degree polynomials P(H) directly on 4×4 or 2^n×2^n quantum operators.',
        quantumDomains: [
          'Quantum Interference Expansion: |α + β|² = |α|² + |β|² + (α*β + αβ*)',
          'Characteristic Polynomial Factoring for 2-Qubit Hamiltonian Eigenenergies',
          'Polynomial Matrix Filtering in QSVT (Quantum Singular Value Transformation)',
        ],
        coreIdentityLatex:
          '|c_1 + c_2|^2 = (c_1 + c_2)(c_1^* + c_2^*) = |c_1|^2 + |c_2|^2 + 2\\,\\text{Re}(c_1 c_2^*)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'P(U) = U^2 - (\\lambda_1 + \\lambda_2)U + \\lambda_1 \\lambda_2 I = (U - \\lambda_1 I)(U - \\lambda_2 I)',
        steps: [
          {
            stepNumber: 1,
            title: 'Expand Binomial Superposition Square to Isolate the Interference Term',
            formulaLatex:
              '\\left(\\frac{\\alpha + \\beta}{\\sqrt{2}}\\right)^2 + \\left(\\frac{\\alpha - \\beta}{\\sqrt{2}}\\right)^2 = \\frac{\\alpha^2 + 2\\alpha\\beta + \\beta^2 + \\alpha^2 - 2\\alpha\\beta + \\beta^2}{2} = \\alpha^2 + \\beta^2',
            explanation:
              'Opposite cross-terms +2αβ and -2αβ cancel algebraically, preserving total probability.',
            traceIds: ['d1t4-cross-term', 'd1t4-l1'],
          },
          {
            stepNumber: 2,
            title: 'Apply Complex Difference-of-Squares Identity (a+bi)(a-bi) = a²+b²',
            formulaLatex:
              '(0.4 + 0.3i)(0.4 - 0.3i) = (0.4)^2 - (0.3i)^2 = 0.16 - 0.09(-1) = 0.16 + 0.09 = 0.25',
            explanation:
              'Converts a complex amplitude pair into a pure real rational probability.',
            traceIds: ['d1t4-diff-sq', 'd1t4-l2'],
          },
          {
            stepNumber: 3,
            title: 'Factor Biquadratic 4×4 Operator Polynomial λ⁴ - 1 = (λ - 1)(λ + 1)(λ - i)(λ + i)',
            formulaLatex:
              '\\lambda^4 - 1 = (\\lambda^2 - 1)(\\lambda^2 + 1) = (\\lambda - 1)(\\lambda + 1)(\\lambda - i)(\\lambda + i)',
            explanation:
              'Factoring λ⁴ - 1 over ℂ reveals the 4 exact fourth-root eigenvalues {1, -1, i, -i} of a 4-cycle permutation gate.',
            traceIds: ['d1t4-poly-factor', 'd1t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Polynomial Interference & Factored Operator Root Annihilation on 2 Qubits',
        scenarioDescription:
          'Starting from |ψ₀⟩ = [0.6, 0.8, 0, 0]ᵀ, we evolve through 4 layers engineered around algebraic factoring identities: (1) Binomial Sum/Difference Mixer U₁, (2) Complex Conjugate Difference-of-Squares Phase Gate U₂, (3) Quadratic Polynomial Gate U₃, and (4) Biquadratic Root Projection Gate U₄.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.6 \\\\ 0.8 \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd1t4-v1',
            symbol: 'x, y',
            latex: 'x = 0.6,\\; y = 0.8 \\quad (x^2 + y^2 = 1.0)',
            valueDisplay: 'x = 0.6, y = 0.8',
            tag: 'User-Defined',
            explanation: 'Initial algebraic variables x, y satisfying the Pythagorean identity x² + y² = 1.',
          },
          {
            id: 'd1t4-v2',
            symbol: 's = \\frac{1}{\\sqrt{2}}',
            latex: 's = \\frac{1}{\\sqrt{2}} \\approx 0.707107',
            valueDisplay: '0.707107',
            tag: 'Constant',
            explanation: 'Normalization constant in symmetric binomial expansion.',
          },
          {
            id: 'd1t4-v3',
            symbol: '(x+y)^2,\\; (x-y)^2',
            latex: '(x+y)^2 = x^2 + 2xy + y^2 = 1 + 2(0.48) = 1.96,\\; (x-y)^2 = 1 - 0.96 = 0.04',
            valueDisplay: '1.96, 0.04',
            tag: 'Formula-Defined',
            explanation: 'Algebraic square expansion values governing constructive and destructive probabilities.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Binomial Sum/Difference Expansion Gate U₁ on |ψ₀⟩',
            gateName: 'U₁ (2-Qubit Binomial Splitter)',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\psi_{1,r} = \\sum_{c=0}^{3} (U_1)_{r,c} \\, \\psi_{0,c}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = \\frac{x + y}{\\sqrt{2}} = \\frac{0.6 + 0.8}{\\sqrt{2}} = \\frac{1.4}{\\sqrt{2}} = 0.7\\sqrt{2} \\approx 0.989949',
              '\\psi_{1,1} = \\frac{x - y}{\\sqrt{2}} = \\frac{0.6 - 0.8}{\\sqrt{2}} = \\frac{-0.2}{\\sqrt{2}} = -0.1\\sqrt{2} \\approx -0.141421',
              '\\psi_{1,2} = 0, \\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Constructive probability: P(00) = (x+y)²/2 = (x² + 2xy + y²)/2 = (1 + 0.96)/2 = 0.98',
              'Destructive probability: P(01) = (x-y)²/2 = (x² - 2xy + y²)/2 = (1 - 0.96)/2 = 0.02',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.7\\sqrt{2} \\\\ -0.1\\sqrt{2} \\\\ 0 \\\\ 0 \\end{bmatrix} \\approx \\begin{bmatrix} 0.9899 \\\\ -0.1414 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              'P(00) + P(01) = \\frac{(x+y)^2 + (x-y)^2}{2} = 0.98 + 0.02 = 1.00',
            traceTokens: [
              { tokenId: 'd1t4-cross-term', label: '2xy = 2(0.6)(0.8) = 0.96', latex: '2xy = 0.96', role: 'intermediate' },
              { tokenId: 'd1t4-l1', label: '|ψ₁⟩ = [0.7√2, -0.1√2, 0, 0]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Algebraic Factoring Recombination Gate U₂ on |ψ₁⟩',
            gateName: 'U₂ (Inverse Binomial + Lower Register Transfer)',
            matrixLatex:
              'U_2 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\\\ 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\, \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0, \\quad \\psi_{2,1} = 0',
              '\\psi_{2,2} = \\frac{1}{\\sqrt{2}}(0.7\\sqrt{2} - 0.1\\sqrt{2}) = 0.7 - 0.1 = 0.6',
              '\\psi_{2,3} = \\frac{1}{\\sqrt{2}}(0.7\\sqrt{2} - (-0.1\\sqrt{2})) = 0.7 + 0.1 = 0.8',
            ],
            arithmeticBreakdown: [
              'Uses identity [(x+y) + (x-y)]/2 = x = 0.6 and [(x+y) - (x-y)]/2 = y = 0.8',
              'Transfers factored amplitudes into |10⟩ and |11⟩',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0.6 \\\\ 0.8 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0^2 + 0^2 + 0.6^2 + 0.8^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd1t4-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd1t4-l2', label: '|ψ₂⟩ = [0, 0, 0.6, 0.8]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Complex Difference-of-Squares Gate U₃ on |ψ₂⟩',
            gateName: 'U₃ (Conjugate Factoring Unitary)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0.6 - 0.8i & 0 \\\\ 0 & 0 & 0 & 0.8 + 0.6i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_3)_{r,c} \\, \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0, \\quad \\psi_{3,1} = 0',
              '\\psi_{3,2} = (0.6 - 0.8i)(0.6) = 0.36 - 0.48i',
              '\\psi_{3,3} = (0.8 + 0.6i)(0.8) = 0.64 + 0.48i',
            ],
            arithmeticBreakdown: [
              'Notice that ψ_{3,2} + ψ_{3,3} = (0.36 + 0.64) + (-0.48i + 0.48i) = 1.00 + 0i',
              'Modulus squared via difference of squares: |0.36 - 0.48i|² = 0.36² + 0.48² = 0.1296 + 0.2304 = 0.36',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0.36 - 0.48i \\\\ 0.64 + 0.48i \\end{bmatrix}',
            probabilityVerificationLatex:
              '|0.36 - 0.48i|^2 + |0.64 + 0.48i|^2 = 0.36 + (0.4096 + 0.2304) = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd1t4-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd1t4-diff-sq', label: '(0.36-0.48i)(0.36+0.48i) = 0.36', latex: '0.36^2 + 0.48^2 = 0.36', role: 'intermediate' },
              { tokenId: 'd1t4-l3', label: '|ψ₃⟩ Complex Factored State', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Conjugate-Factor Annihilation Gate U₄ on |ψ₃⟩',
            gateName: 'U₄ (Polynomial Factor Collapse)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0.6 + 0.8i & 0.8 - 0.6i \\\\ 0 & 0 & -0.8 - 0.6i & 0.6 - 0.8i \\end{bmatrix} \\text{ (blocks normalized)}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4^{\\text{diag}} |\\psi_3\\rangle, \\quad U_4^{\\text{diag}} = \\text{diag}(1, 1, 0.6+0.8i, 0.8-0.6i)',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0, \\quad \\psi_{4,1} = 0',
              '\\psi_{4,2} = (0.6 + 0.8i) \\cdot 0.6(0.6 - 0.8i) = 0.6(0.6^2 + 0.8^2) = 0.6(1.0) = 0.6',
              '\\psi_{4,3} = (0.8 - 0.6i) \\cdot 0.8(0.8 + 0.6i) = 0.8(0.8^2 + 0.6^2) = 0.8(1.0) = 0.8',
            ],
            arithmeticBreakdown: [
              'Applies (a + bi)(a - bi) = a² + b² = 0.36 + 0.64 = 1.0 on both components',
              'Factoring out the unit complex norm recovers exact rational amplitudes [0, 0, 0.6, 0.8]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0.6 \\\\ 0.8 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0^2 + 0^2 + 0.6^2 + 0.8^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd1t4-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd1t4-poly-factor', label: '(0.6+0.8i)(0.6-0.8i) = 1.0', latex: '0.6^2+0.8^2=1', role: 'intermediate' },
              { tokenId: 'd1t4-l4', label: '|ψ₄⟩ = [0, 0, 0.6, 0.8]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = [0, 0, 0.6, 0.8]^T, \\quad (0.6+0.8i)(0.6-0.8i) = 0.6^2 + 0.8^2 = 1.0',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([0.6, 0.8, 0.0, 0.0], dtype=complex))
s = 1.0 / np.sqrt(2.0)

U1 = Operator(s * np.array([
    [1,  1, 0,  0],
    [1, -1, 0,  0],
    [0,  0, 1,  1],
    [0,  0, 1, -1]
], dtype=complex))

U2 = Operator(s * np.array([
    [0,  0, 1,  1],
    [0,  0, 1, -1],
    [1,  1, 0,  0],
    [1, -1, 0,  0]
], dtype=complex))

U3 = Operator(np.diag([1.0, 1.0, 0.6 - 0.8j, 0.8 + 0.6j]))
U4 = Operator(np.diag([1.0, 1.0, 0.6 + 0.8j, 0.8 - 0.6j]))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1 Probabilities [(x+y)^2/2, (x-y)^2/2]:", np.round(psi1.probabilities(), 4))
print("Layer 2 Statevector:", np.round(psi2.data, 4))
print("Layer 3 Statevector:", np.round(psi3.data, 4))
print("Layer 4 Statevector:", np.round(psi4.data, 4))`,
        expectedOutput: `Layer 1 Probabilities [(x+y)^2/2, (x-y)^2/2]: [0.98 0.02 0.   0.  ]
Layer 2 Statevector: [0. +0.j 0. +0.j 0.6+0.j 0.8+0.j]
Layer 3 Statevector: [0.  +0.j   0.  +0.j   0.36-0.48j 0.64+0.48j]
Layer 4 Statevector: [0. +0.j 0. +0.j 0.6+0.j 0.8+0.j]`,
      },
      useCase: {
        title: 'Quantum Singular Value Transformation (QSVT) & Characteristic Polynomial Eigenvalue Filtering',
        libraryMapping:
          'In PennyLane (`qml.qsvt`) and Qiskit (`qiskit.algorithms`), polynomial transformations P(A) of degree d are synthesized by factoring P(x) into alternating phase rotations that selectively amplify or annihilate specific singular values / eigenvalues.',
        algorithmicRole:
          'Powers QSVT (the grand unification of Grover search, Hamiltonian simulation, and matrix inversion) by turning algebraic polynomial factoring directly into quantum gate angle sequences.',
        classicalAnalogy:
          'Equivalent to Chebyshev polynomial spectral graph filters in Graph Neural Networks (ChebNet) and FIR filter z-transform root factoring in DSP.',
      },
      recap: [
        'Binomial expansion (x ± y)² = x² ± 2xy + y² isolates the quantum interference cross-term ±2xy.',
        'Complex difference of squares (a + bi)(a - bi) = a² + b² converts complex amplitudes into real probabilities.',
        'Sum/difference factoring [(x+y) + (x-y)]/2 = x explains why applying two Hadamard gates H·H = I restores the original state.',
        'Polynomial factoring over ℂ underpins eigenvalue extraction and QSVT matrix polynomials.',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 0.9273,
        defaultPhi: -0.9273,
        defaultRadius: 1.0,
        caption: 'Complex Conjugate Factoring (a+bi)(a-bi) = a²+b² & Binomial Interference Cross-Term Visualizer',
      },
    },
  ],
};
