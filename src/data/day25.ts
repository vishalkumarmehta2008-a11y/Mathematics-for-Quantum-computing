import { DayModule } from '../types/syllabus';

export const day25Module: DayModule = {
  dayNumber: 25,
  phaseTitle: 'Phase 4: Probability, Statistics & Information Theory (Days 25–31)',
  dayTheme: 'Kolmogorov Axioms, Conditional Independence, Total Probability & Bayes’ Theorem',
  auditSummaryFromPrevDay:
    'Day 24 Audited & Verified (100% Compliant): Frobenius & Trace norms, Operator (Spectral) & Schatten p-norms, Trace Distance & Uhlmann Fidelity, and Phase 3 Consolidation all passed audit with verified 4×4 arithmetic, complete value tagging, 4-layer derivations, and Qiskit/NumPy alignment.',
  topics: [
    // =========================================================================
    // DAY 25 - TOPIC 1
    // =========================================================================
    {
      id: 'd25-t1',
      dayNumber: 25,
      topicNumber: 1,
      title: 'Sample Spaces, Events & Kolmogorov Probability Axioms',
      subtitle: 'Mapping 2-Qubit Bitstring Outcomes Ω = {0,1}² to Normalized Born Probabilities',
      definition: {
        intuition:
          'When you measure an n-qubit quantum register, the classical readout is a bitstring in the sample space Ω = {0, 1}ⁿ. An event E ⊆ Ω is any subset of bitstrings (such as "even parity" {00, 11}), and Kolmogorov’s three axioms guarantee that every event has a non-negative probability, the whole space sums to 1, and mutually exclusive events add cleanly.',
        formalLatex:
          '\\text{(1) } P(E) \\ge 0, \\qquad \\text{(2) } P(\\Omega) = 1, \\qquad \\text{(3) } A \\cap B = \\emptyset \\implies P(A \\cup B) = P(A) + P(B)',
        keyTerms: [
          {
            term: 'Sample Space Ω = {0,1}ⁿ',
            traceId: 'd25t1-omega',
            description:
              'The finite set of all 2ⁿ classical bitstring outcomes observable from measuring an n-qubit register.',
          },
          {
            term: 'Event Subsets & Parity Events',
            traceId: 'd25t1-event',
            description:
              'Collections of outcomes E ⊆ Ω such as E_even = {00, 11} and E_odd = {01, 10} used in quantum parity checks.',
          },
          {
            term: 'Kolmogorov Normalization P(Ω) = 1',
            traceId: 'd25t1-norm',
            description:
              'Directly guaranteed in quantum mechanics by unit-norm statevectors ∑ |c_x|² = 1.',
          },
          {
            term: 'Inclusion-Exclusion Principle',
            traceId: 'd25t1-incexc',
            description:
              'For overlapping events A and B, P(A ∪ B) = P(A) + P(B) − P(A ∩ B), derived from Kolmogorov’s axioms.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Quantum mechanics generates probabilities via squared complex amplitudes P(x) = |c_x|². Once measurement occurs in a fixed orthonormal basis, the resulting bitstring distribution obeys Kolmogorov’s classical probability space (Ω, 2^Ω, P)—allowing error-correcting decoders, shot estimators, and parity-check circuits to reason rigorously about event unions and complements.',
        quantumDomains: [
          'Quantum Measurement Readout Spaces',
          'Parity-Check & Stabilizer Syndrome Events',
          'Quantum Sampling & Shot Statistics',
          'Classical-Quantum Probability Bridge',
        ],
        coreIdentityLatex:
          'P(E) = \\sum_{x \\in E} |\\langle x|\\psi\\rangle|^2, \\qquad P(A \\cup B) = P(A) + P(B) - P(A \\cap B)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\Omega = \\{00, 01, 10, 11\\}, \\quad P(x) = |c_x|^2 \\ge 0, \\quad \\sum_{x \\in \\Omega} P(x) = 1',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Non-Negativity & Normalization on Ω',
            formulaLatex:
              'P(x) = |c_x|^2 = c_x^* c_x \\ge 0, \\qquad P(\\Omega) = \\sum_{x \\in \\{00,01,10,11\\}} |c_x|^2 = \\langle\\psi|\\psi\\rangle = 1',
            explanation:
              'Every squared complex modulus is real and non-negative, and unit-norm ket vectors satisfy Kolmogorov’s Axiom 2 automatically.',
            traceIds: ['d25t1-omega', 'd25t1-norm'],
          },
          {
            stepNumber: 2,
            title: 'Evaluate Disjoint Parity Events via Axiom 3',
            formulaLatex:
              'E_{\\text{even}} = \\{00, 11\\},\\; E_{\\text{odd}} = \\{01, 10\\} \\implies P(E_{\\text{even}}) + P(E_{\\text{odd}}) = P(\\Omega) = 1',
            explanation:
              'Because E_even ∩ E_odd = ∅ and E_even ∪ E_odd = Ω, their probabilities partition 1 cleanly at every circuit layer.',
            traceIds: ['d25t1-event', 'd25t1-norm'],
          },
          {
            stepNumber: 3,
            title: 'Apply Inclusion-Exclusion to Overlapping Marginal Events',
            formulaLatex:
              'A = \\{10, 11\\},\\; B = \\{01, 11\\} \\implies P(A \\cup B) = P(A) + P(B) - P(11)',
            explanation:
              'When events share outcome 11, subtracting P(A ∩ B) = P(11) avoids double-counting the intersection.',
            traceIds: ['d25t1-event', 'd25t1-incexc'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer 2-Qubit Kolmogorov Axiom & Parity-Event Audit on Ω = {00, 01, 10, 11}',
        scenarioDescription:
          'Initialize a 2-qubit state |ψ₀⟩ = 0.6|00⟩ + 0.8|10⟩ and evolve through 4 sequential 4×4 unitary layers (I⊗R_y(θ₁), CNOT, Z⊗S, H⊗I). At every layer, compute all four elementary probabilities P(00), P(01), P(10), P(11), verify Kolmogorov’s three axioms on disjoint parity events E_even = {00, 11} and E_odd = {01, 10}, and verify Inclusion-Exclusion on overlapping events A = {q_A=1} and B = {q_B=1}.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{pmatrix} 0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{pmatrix}, \\qquad P_0 = [0.3600,\\; 0.0000,\\; 0.6400,\\; 0.0000]',
        taggedValues: [
          {
            id: 'd25t1-v1',
            symbol: 'c₀, c₂, θ₁',
            latex: 'c_0 = 0.6,\\; c_2 = 0.8,\\; \\theta_1 = 2\\arccos(0.8)',
            valueDisplay: '0.6, 0.8, and θ₁ ≈ 1.2870 rad',
            tag: 'User-Defined',
            explanation:
              'Initial amplitudes and target rotation angle chosen so cos(θ₁/2) = 0.8 and sin(θ₁/2) = 0.6.',
          },
          {
            id: 'd25t1-v2',
            symbol: 'Ω, 1/√2, i',
            latex: '\\Omega = \\{00, 01, 10, 11\\},\\; \\frac{1}{\\sqrt{2}},\\; i',
            valueDisplay: '4-outcome sample space & exact gate constants',
            tag: 'Constant',
            explanation:
              'Canonical 2-qubit bitstring sample space and standard entries of CNOT, Z, S, and H.',
          },
          {
            id: 'd25t1-v3',
            symbol: 'P₁(x)',
            latex: 'P_1 = [0.2304,\\; 0.1296,\\; 0.4096,\\; 0.2304]',
            valueDisplay: '0.2304, 0.1296, 0.4096, 0.2304',
            tag: 'Formula-Defined',
            explanation:
              'Squared amplitudes after Layer 1: 0.48² = 0.2304, 0.36² = 0.1296, 0.64² = 0.4096, 0.48² = 0.2304.',
          },
          {
            id: 'd25t1-v4',
            symbol: 'P₄(A ∪ B)',
            latex: 'P_4(A) + P_4(B) - P_4(11) = 0.9608 + 0.5392 - 0.5000 = 1.0000',
            valueDisplay: '1.0000 (exact)',
            tag: 'Formula-Defined',
            explanation:
              'Inclusion-exclusion check at Layer 4 matching 1 − P₄(00) = 1 − 0 = 1.0000.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Target Superposition I₂ ⊗ R_y(θ₁) (Populating All 4 Sample Outcomes)',
            gateName: 'U₁ = I₂ ⊗ R_y(θ₁)',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & -0.6 \\\\ 0 & 0 & 0.6 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\qquad P_1(E_{\\text{even}}) = |c_{00}|^2 + |c_{11}|^2',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\begin{pmatrix} 0.8(0.6) \\\\ 0.6(0.6) \\\\ 0.8(0.8) \\\\ 0.6(0.8) \\end{pmatrix} = \\begin{pmatrix} 0.48 \\\\ 0.36 \\\\ 0.64 \\\\ 0.48 \\end{pmatrix}',
              'P_1(00) = 0.2304,\\; P_1(01) = 0.1296,\\; P_1(10) = 0.4096,\\; P_1(11) = 0.2304',
            ],
            arithmeticBreakdown: [
              'Every outcome is strictly positive: 0.2304, 0.1296, 0.4096, 0.2304 ≥ 0 (Axiom 1).',
              'Total space: P₁(Ω) = (0.2304 + 0.1296) + (0.4096 + 0.2304) = 0.3600 + 0.6400 = 1.0000 (Axiom 2).',
              'Even parity event: P₁(E_even) = P₁(00) + P₁(11) = 0.2304 + 0.2304 = 0.4608.',
              'Odd parity event: P₁(E_odd) = P₁(01) + P₁(10) = 0.1296 + 0.4096 = 0.5392; 0.4608 + 0.5392 = 1.0000 (Axiom 3).',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.48, 0.36, 0.64, 0.48]^T, \\qquad P_1(E_{\\text{even}}) = 0.4608,\\; P_1(E_{\\text{odd}}) = 0.5392',
            probabilityVerificationLatex:
              'P_1(\\Omega) = 0.4608 + 0.5392 = 1.0000',
            traceTokens: [
              { tokenId: 'd25t1-omega', label: 'Ω = {00,01,10,11}', latex: '\\Omega', role: 'input' },
              { tokenId: 'd25t1-event', label: 'P₁(even) = 0.4608', latex: '0.4608', role: 'output' },
              { tokenId: 'd25t1-norm', label: 'P₁(Ω) = 1.0000', latex: '1.0000', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Entangling CNOT Layer (Reassigning Parity Event Mass)',
            gateName: 'U₂ = CNOT₀→₁',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\qquad P_2(E_{\\text{even}}) = P_2(00) + P_2(11)',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\begin{pmatrix} 0.48 \\\\ 0.36 \\\\ 0.48 \\\\ 0.64 \\end{pmatrix} \\implies P_2 = [0.2304,\\; 0.1296,\\; 0.2304,\\; 0.4096]',
              'P_2(E_{\\text{even}}) = 0.2304 + 0.4096 = 0.6400, \\qquad P_2(E_{\\text{odd}}) = 0.1296 + 0.2304 = 0.3600',
            ],
            arithmeticBreakdown: [
              'Swapping |10⟩ and |11⟩ shifts probability 0.4096 from odd parity to even parity.',
              'P₂(E_even) rises cleanly from 0.4608 to 0.6400; P₂(E_odd) drops from 0.5392 to 0.3600.',
              'Axiom 3 check: 0.6400 + 0.3600 = 1.0000.',
              'Complement rule check: P₂(E_odd) = 1 − P₂(E_even) = 1 − 0.6400 = 0.3600.',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.48, 0.36, 0.48, 0.64]^T, \\qquad P_2(E_{\\text{even}}) = 0.6400,\\; P_2(E_{\\text{odd}}) = 0.3600',
            probabilityVerificationLatex:
              'P_2(\\Omega) = 0.2304 + 0.1296 + 0.2304 + 0.4096 = 1.0000',
            traceTokens: [
              { tokenId: 'd25t1-event', label: 'P₂(even) = 0.6400', latex: '0.6400', role: 'output' },
              { tokenId: 'd25t1-norm', label: 'P₂(Ω) = 1.0000', latex: '1.0000', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Diagonal Phase Layer Z ⊗ S (Invariance of Classical Event Probabilities)',
            gateName: 'U₃ = Z ⊗ S',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\qquad P_3(x) = |e^{i\\phi_x} c_x|^2 = |c_x|^2',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\begin{pmatrix} 0.48 \\\\ 0.36i \\\\ -0.48 \\\\ -0.64i \\end{pmatrix}',
              '|0.36i|^2 = 0.1296,\\quad |-0.48|^2 = 0.2304,\\quad |-0.64i|^2 = 0.4096',
            ],
            arithmeticBreakdown: [
              'Relative phases (±1, ±i) have unit modulus |e^(iφ)| = 1, leaving every elementary probability unchanged.',
              'P₃ = [0.2304, 0.1296, 0.2304, 0.4096] matches P₂ identically.',
              'Parity probabilities remain P₃(E_even) = 0.6400 and P₃(E_odd) = 0.3600.',
              'Crucially, these complex phases will drive quantum interference in Layer 4!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.48, 0.36i, -0.48, -0.64i]^T, \\qquad P_3(E_{\\text{even}}) = 0.6400',
            probabilityVerificationLatex:
              'P_3(\\Omega) = 0.2304 + 0.1296 + 0.2304 + 0.4096 = 1.0000',
            traceTokens: [
              { tokenId: 'd25t1-omega', label: 'Phase-Invariant P₃', latex: 'P_3 = P_2', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Hadamard Interference Layer H ⊗ I₂ (Destructive Cancellation & Inclusion-Exclusion)',
            gateName: 'U₄ = H ⊗ I₂',
            matrixLatex:
              'U_4 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\qquad P_4(A \\cup B) = P_4(A) + P_4(B) - P_4(A \\cap B)',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0.48 - 0.48 \\\\ 0.36i - 0.64i \\\\ 0.48 + 0.48 \\\\ 0.36i + 0.64i \\end{pmatrix} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0 \\\\ -0.28i \\\\ 0.96 \\\\ 1.00i \\end{pmatrix}',
              'P_4 = \\left[0.0000,\\; \\frac{0.0784}{2},\\; \\frac{0.9216}{2},\\; \\frac{1.0000}{2}\\right] = [0.0000,\\; 0.0392,\\; 0.4608,\\; 0.5000]',
            ],
            arithmeticBreakdown: [
              'Destructive interference cancels |00⟩ completely: (0.48 − 0.48)/√2 = 0 ⇒ P₄(00) = 0.0000.',
              'Constructive interference lifts |11⟩ to i/√2 ⇒ P₄(11) = 0.5000, while P₄(01) = 0.0392 and P₄(10) = 0.4608.',
              'Parity events balance cleanly: P₄(E_even) = 0 + 0.5000 = 0.5000; P₄(E_odd) = 0.0392 + 0.4608 = 0.5000.',
              'Inclusion-Exclusion for A = {10, 11} (P = 0.9608) and B = {01, 11} (P = 0.5392): P(A ∪ B) = 0.9608 + 0.5392 − 0.5000 = 1.0000 = 1 − P₄(00).',
            ],
            outputStateLatex:
              'P_4 = [0.0000, 0.0392, 0.4608, 0.5000], \\qquad P_4(A \\cup B) = 1.0000',
            probabilityVerificationLatex:
              'P_4(\\Omega) = 0.0000 + 0.0392 + 0.4608 + 0.5000 = 1.0000, \\quad P_4(E_{\\text{even}}) = 0.5000',
            traceTokens: [
              { tokenId: 'd25t1-incexc', label: 'P(A∪B) = 1.0000', latex: '1.0000', role: 'output' },
              { tokenId: 'd25t1-event', label: 'P₄(even) = 0.5000', latex: '0.5000', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'P_4 = [0.0000, 0.0392, 0.4608, 0.5000], \\quad P_4(\\Omega) = 1.0000, \\quad P_4(A) + P_4(B) - P_4(A \\cap B) = 0.9608 + 0.5392 - 0.5000 = 1.0000',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi = Statevector([0.6, 0.0, 0.8, 0.0])
Ry = np.array([[0.8, -0.6], [0.6, 0.8]])
U1 = Operator(np.kron(np.eye(2), Ry))
U2 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
U3 = Operator(np.diag([1, 1j, -1, -1j]))
U4 = Operator(np.kron(np.array([[1,1],[1,-1]])/np.sqrt(2), np.eye(2)))

for idx, U in enumerate([U1, U2, U3, U4], start=1):
    psi = psi.evolve(U)
    p = psi.probabilities()
    p_even, p_odd = p[0] + p[3], p[1] + p[2]
    print(f"Layer {idx}: P={np.round(p, 4)}, P(even)={p_even:.4f}, P(odd)={p_odd:.4f}, Sum={p.sum():.4f}")

p4 = psi.probabilities()
pA, pB, pAB = p4[2] + p4[3], p4[1] + p4[3], p4[3]
print(f"Inclusion-Exclusion P(A U B) = {pA + pB - pAB:.4f}")`,
        expectedOutput: `Layer 1: P=[0.2304 0.1296 0.4096 0.2304], P(even)=0.4608, P(odd)=0.5392, Sum=1.0000
Layer 2: P=[0.2304 0.1296 0.2304 0.4096], P(even)=0.6400, P(odd)=0.3600, Sum=1.0000
Layer 3: P=[0.2304 0.1296 0.2304 0.4096], P(even)=0.6400, P(odd)=0.3600, Sum=1.0000
Layer 4: P=[0.     0.0392 0.4608 0.5   ], P(even)=0.5000, P(odd)=0.5000, Sum=1.0000
Inclusion-Exclusion P(A U B) = 1.0000`,
      },
      useCase: {
        title: 'Quantum Parity-Check Event Aggregation in Surface Code Syndromes',
        libraryMapping:
          'Qiskit Statevector.probabilities_dict() and SamplerV2 bitstring counts partition Ω = {0,1}ⁿ into disjoint syndrome events.',
        algorithmicRole:
          'Guarantees that summing probabilities across mutually exclusive bitstring outcomes yields valid normalized syndrome probabilities in [0, 1].',
        classicalAnalogy:
          'Like rolling two weighted dice and partitioning the 36 outcomes into disjoint "even sum" and "odd sum" events whose probabilities must sum to 1.',
      },
      recap: [
        'For an n-qubit measurement, the sample space is the set of 2ⁿ bitstrings Ω = {0, 1}ⁿ.',
        'Kolmogorov’s axioms (P(E) ≥ 0, P(Ω) = 1, finite additivity for disjoint events) are enforced by Born’s rule P(x) = |c_x|².',
        'Quantum phases do not change current-basis probabilities, yet drive destructive/constructive interference in subsequent layers.',
        'Overlapping events obey Inclusion-Exclusion: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Unit-norm states guarantee Kolmogorov Axiom 2 (P(Ω) = 1) across all 2ⁿ bitstring outcomes.',
      },
    },

    // =========================================================================
    // DAY 25 - TOPIC 2
    // =========================================================================
    {
      id: 'd25-t2',
      dayNumber: 25,
      topicNumber: 2,
      title: 'Conditional Probability & Statistical Independence',
      subtitle: 'Factorizing Joint Qubit Distributions: Separable Independence vs. Entangled Dependence',
      definition: {
        intuition:
          'Conditional probability P(B | A) = P(A ∩ B) / P(A) updates the probability of outcome B once we learn that event A occurred. Two measurement events are statistically independent if knowing A gives zero information about B, i.e., P(A ∩ B) = P(A)P(B). In quantum circuits, separable product states |a⟩ ⊗ |b⟩ always yield statistically independent measurement outcomes, whereas entangling gates like CNOT break independence and create correlations.',
        formalLatex:
          'P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)} \\; (P(A) > 0); \\qquad A \\perp B \\iff P(A \\cap B) = P(A)P(B)',
        keyTerms: [
          {
            term: 'Conditional Probability P(B | A)',
            traceId: 'd25t2-cond',
            description:
              'Renormalized probability of measuring qubit B = 1 restricted to the post-selected subspace where qubit A = 1.',
          },
          {
            term: 'Statistical Independence',
            traceId: 'd25t2-indep',
            description:
              'Condition P(q_A=a, q_B=b) = P(q_A=a)P(q_B=b), automatically satisfied by every tensor-product state |ψ_A⟩ ⊗ |ψ_B⟩.',
          },
          {
            term: 'Marginal Probability P(q_A = 1)',
            traceId: 'd25t2-marg',
            description:
              'Sum of joint probabilities over the other qubit: P(q_A = 1) = P(10) + P(11) and P(q_B = 1) = P(01) + P(11).',
          },
          {
            term: 'Entanglement-Induced Dependence',
            traceId: 'd25t2-ent',
            description:
              'CNOT correlates q_B with q_A so that P(q_B = 1 | q_A = 1) ≠ P(q_B = 1).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Post-selection, mid-circuit measurements, and feedforward error correction all rely on conditional probability P(q_B | q_A). Comparing the joint distribution P(a, b) against the product of marginals P(a)P(b) is the simplest experimental test for classical/quantum correlations generated by multi-qubit entangling gates.',
        quantumDomains: [
          'Mid-Circuit Measurement & Post-Selection',
          'Bell Inequality & Entanglement Correlation Tests',
          'Repeat-Until-Success (RUS) Quantum Circuits',
          'Ancilla-Conditioned State Preparation',
        ],
        coreIdentityLatex:
          '|\\psi_{AB}\\rangle = |\\alpha\\rangle \\otimes |\\beta\\rangle \\implies P(a, b) = |\\alpha_a \\beta_b|^2 = |\\alpha_a|^2 |\\beta_b|^2 = P(a)P(b)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'P(q_B = 1 \\mid q_A = 1) = \\frac{P(11)}{P(10) + P(11)}, \\qquad \\Delta_{\\text{indep}} = P(11) - P(q_A = 1)P(q_B = 1)',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Joint & Marginal Probabilities From Statevector',
            formulaLatex:
              'P(q_A = 1) = P(10) + P(11), \\qquad P(q_B = 1) = P(01) + P(11)',
            explanation:
              'Sum joint bitstring probabilities across rows and columns of the 2×2 outcome table to obtain single-qubit marginals.',
            traceIds: ['d25t2-marg'],
          },
          {
            stepNumber: 2,
            title: 'Evaluate Conditional Probability P(q_B = 1 | q_A = 1)',
            formulaLatex:
              'P(q_B = 1 \\mid q_A = 1) = \\frac{P(11)}{P(q_A = 1)}',
            explanation:
              'Divide the joint probability of |11⟩ by the marginal probability of measuring q_A = 1.',
            traceIds: ['d25t2-cond', 'd25t2-marg'],
          },
          {
            stepNumber: 3,
            title: 'Test Statistical Independence vs. Correlation',
            formulaLatex:
              '\\Delta_{\\text{indep}} = P(11) - P(q_A=1)P(q_B=1) = \\begin{cases} 0 & \\text{(independent)} \\\\ \\neq 0 & \\text{(correlated)} \\end{cases}',
            explanation:
              'If Δ_indep = 0 then P(q_B = 1 | q_A = 1) = P(q_B = 1); non-zero Δ_indep certifies statistical dependence induced by entanglement.',
            traceIds: ['d25t2-indep', 'd25t2-ent'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Independence Tracking: Product → CNOT Entangled → Bit/Phase → Restored Product',
        scenarioDescription:
          'Begin with the separable product state |ψ₀⟩ = (0.6|0⟩ + 0.8|1⟩) ⊗ (0.8|0⟩ + 0.6|1⟩) where P(11) = 0.2304 = 0.64 × 0.36 (exact independence). Apply 4 sequential 4×4 unitary layers (CNOT, I⊗X, S⊗Z, CNOT) and track P(q_B=1 | q_A=1) versus P(q_B=1) as entanglement breaks independence in Layers 1–3 and disentanglement restores exact independence in Layer 4.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{pmatrix} 0.48 \\\\ 0.36 \\\\ 0.64 \\\\ 0.48 \\end{pmatrix}, \\quad P_0(11) = 0.2304 = P_0(q_A=1)P_0(q_B=1) = 0.64 \\times 0.36',
        taggedValues: [
          {
            id: 'd25t2-v1',
            symbol: '|a⟩, |b⟩',
            latex: '|a\\rangle = 0.6|0\\rangle + 0.8|1\\rangle,\\; |b\\rangle = 0.8|0\\rangle + 0.6|1\\rangle',
            valueDisplay: 'Product amplitudes (0.6, 0.8) and (0.8, 0.6)',
            tag: 'User-Defined',
            explanation:
              'Initial single-qubit states whose tensor product guarantees statistical independence at Layer 0.',
          },
          {
            id: 'd25t2-v2',
            symbol: 'i, −1, 1',
            latex: 'S = \\operatorname{diag}(1, i),\\; Z = \\operatorname{diag}(1, -1)',
            valueDisplay: 'Exact CNOT, X, S, Z matrix entries',
            tag: 'Constant',
            explanation:
              'Standard unitary entries governing entanglement, bit-flips, and phase rotations.',
          },
          {
            id: 'd25t2-v3',
            symbol: 'P₁(q_B=1 | q_A=1)',
            latex: '\\frac{0.4096}{0.64} = 0.6400 \\neq 0.5392 = P_1(q_B=1)',
            valueDisplay: '0.6400 vs. marginal 0.5392 (Dependent!)',
            tag: 'Formula-Defined',
            explanation:
              'Post-CNOT conditional probability differs sharply from the marginal, certifying statistical dependence.',
          },
          {
            id: 'd25t2-v4',
            symbol: 'P₄(11)',
            latex: 'P_4(11) = 0.4096 = 0.64 \\times 0.64 = P_4(q_A=1)P_4(q_B=1)',
            valueDisplay: '0.4096 (Independence Restored!)',
            tag: 'Formula-Defined',
            explanation:
              'After Layer 4 CNOT, |ψ₄⟩ factorizes cleanly into (0.6|0⟩ − 0.8i|1⟩) ⊗ (0.6|0⟩ − 0.8|1⟩).',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Entangling CNOT Layer (Breaking Statistical Independence)',
            gateName: 'U₁ = CNOT₀→₁',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\qquad P_1(q_B=1 \\mid q_A=1) = \\frac{P_1(11)}{P_1(q_A=1)}',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\begin{pmatrix} 0.48 \\\\ 0.36 \\\\ 0.48 \\\\ 0.64 \\end{pmatrix} \\implies P_1 = [0.2304,\\; 0.1296,\\; 0.2304,\\; 0.4096]',
              'P_1(q_A=1) = 0.6400,\\; P_1(q_B=1) = 0.5392,\\; P_1(q_B=1\\mid q_A=1) = \\frac{0.4096}{0.6400} = 0.6400',
            ],
            arithmeticBreakdown: [
              'Marginal P₁(q_A=1) = 0.2304 + 0.4096 = 0.6400; Marginal P₁(q_B=1) = 0.1296 + 0.4096 = 0.5392.',
              'Conditional P₁(q_B=1 | q_A=1) = 0.4096 / 0.6400 = 0.6400 ≠ 0.5392.',
              'Product test: P₁(q_A=1)P₁(q_B=1) = 0.6400 × 0.5392 = 0.345088 ≠ 0.4096 = P₁(11).',
              'Dependence gap Δ_indep = 0.4096 − 0.345088 = +0.064512 > 0 (positive correlation).',
            ],
            outputStateLatex:
              'P_1(q_B=1 \\mid q_A=1) = 0.6400 \\neq P_1(q_B=1) = 0.5392 \\; (\\text{Dependent})',
            probabilityVerificationLatex:
              '\\sum P_1 = 0.2304 + 0.1296 + 0.2304 + 0.4096 = 1.0000',
            traceTokens: [
              { tokenId: 'd25t2-ent', label: 'U₁ = CNOT', latex: 'U_1', role: 'operator' },
              { tokenId: 'd25t2-cond', label: 'P(B=1|A=1) = 0.64', latex: '0.6400', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Local Bit-Flip I₂ ⊗ X (Flipping Correlation Sign)',
            gateName: 'U₂ = I₂ ⊗ X',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\qquad P_2(q_B=1 \\mid q_A=1) = \\frac{P_2(11)}{P_2(q_A=1)}',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\begin{pmatrix} 0.36 \\\\ 0.48 \\\\ 0.64 \\\\ 0.48 \\end{pmatrix} \\implies P_2 = [0.1296,\\; 0.2304,\\; 0.4096,\\; 0.2304]',
              'P_2(q_A=1) = 0.6400,\\; P_2(q_B=1) = 0.4608,\\; P_2(q_B=1\\mid q_A=1) = \\frac{0.2304}{0.6400} = 0.3600',
            ],
            arithmeticBreakdown: [
              'Flipping qubit B changes P₂(q_B=1) to 1 − 0.5392 = 0.4608 while keeping P₂(q_A=1) = 0.6400.',
              'Conditional P₂(q_B=1 | q_A=1) becomes 0.2304 / 0.6400 = 0.3600 < 0.4608.',
              'Product test: 0.6400 × 0.4608 = 0.294912 ≠ 0.2304.',
              'Dependence gap Δ_indep = 0.2304 − 0.294912 = −0.064512 (equal magnitude, opposite anti-correlation).',
            ],
            outputStateLatex:
              'P_2(q_B=1 \\mid q_A=1) = 0.3600 \\neq P_2(q_B=1) = 0.4608 \\; (\\text{Anti-Correlated})',
            probabilityVerificationLatex:
              '\\sum P_2 = 0.1296 + 0.2304 + 0.4096 + 0.2304 = 1.0000',
            traceTokens: [
              { tokenId: 'd25t2-cond', label: 'P(B=1|A=1) = 0.36', latex: '0.3600', role: 'output' },
              { tokenId: 'd25t2-marg', label: 'P(B=1) = 0.4608', latex: '0.4608', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Local Phase Gate S ⊗ Z (Preserving Computational Dependence)',
            gateName: 'U₃ = S ⊗ Z',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & -i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\qquad P_3(q_B=1 \\mid q_A=1) = \\frac{P_3(11)}{P_3(q_A=1)}',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\begin{pmatrix} 0.36 \\\\ -0.48 \\\\ 0.64i \\\\ -0.48i \\end{pmatrix} \\implies P_3 = [0.1296,\\; 0.2304,\\; 0.4096,\\; 0.2304]',
              'P_3(q_B=1\\mid q_A=1) = \\frac{0.2304}{0.6400} = 0.3600 \\neq 0.4608',
            ],
            arithmeticBreakdown: [
              'Diagonal phase gate leaves all four Born probabilities unchanged: P₃ = P₂.',
              'Conditionals remain P₃(q_B=1 | q_A=1) = 0.3600 and P₃(q_B=1 | q_A=0) = 0.2304 / 0.3600 = 0.6400.',
              'Notice P₃(q_B=1 | q_A=1) ≠ P₃(q_B=1 | q_A=0), confirming strong statistical dependence.',
              'Complex phases prepare exact tensor factorization in Layer 4.',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.36, -0.48, 0.64i, -0.48i]^T, \\qquad P_3(q_B=1 \\mid q_A=1) = 0.3600',
            probabilityVerificationLatex:
              '\\sum P_3 = 0.1296 + 0.2304 + 0.4096 + 0.2304 = 1.0000',
            traceTokens: [
              { tokenId: 'd25t2-cond', label: '0.3600 ≠ 0.4608', latex: '0.3600', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Disentangling CNOT Layer (Restoring Exact Statistical Independence)',
            gateName: 'U₄ = CNOT₀→₁',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle = (0.6|0\\rangle - 0.8i|1\\rangle) \\otimes (0.6|0\\rangle - 0.8|1\\rangle)',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\begin{pmatrix} 0.36 \\\\ -0.48 \\\\ -0.48i \\\\ 0.64i \\end{pmatrix} \\implies P_4 = [0.1296,\\; 0.2304,\\; 0.2304,\\; 0.4096]',
              'P_4(q_A=1) = 0.6400,\\; P_4(q_B=1) = 0.6400,\\; P_4(11) = 0.4096 = 0.6400 \\times 0.6400',
            ],
            arithmeticBreakdown: [
              'Swapping |10⟩ ↔ |11⟩ gives [0.36, -0.48, -0.48i, 0.64i]^T, which factors exactly as (0.6|0⟩ − 0.8i|1⟩) ⊗ (0.6|0⟩ − 0.8|1⟩).',
              'Marginals: P₄(q_A=1) = 0.2304 + 0.4096 = 0.6400; P₄(q_B=1) = 0.2304 + 0.4096 = 0.6400.',
              'Conditional: P₄(q_B=1 | q_A=1) = 0.4096 / 0.6400 = 0.6400 = P₄(q_B=1).',
              'Dependence gap Δ_indep = 0.4096 − (0.6400 × 0.6400) = 0.0000 (exact statistical independence restored!).',
            ],
            outputStateLatex:
              'P_4(q_B=1 \\mid q_A=1) = 0.6400 = P_4(q_B=1), \\qquad \\Delta_{\\text{indep}} = 0.0000',
            probabilityVerificationLatex:
              'P_4(a, b) = P_4(a)P_4(b) \\;\\forall a, b \\in \\{0,1\\}, \\qquad \\sum P_4 = 1.0000',
            traceTokens: [
              { tokenId: 'd25t2-indep', label: 'Δ_indep = 0.0000', latex: '0.0000', role: 'output' },
              { tokenId: 'd25t2-cond', label: 'P(B=1|A=1) = P(B=1)', latex: '0.6400', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\Delta_{\\text{indep}}: \\quad 0.0000 \\xrightarrow{\\text{CNOT}} +0.0645 \\xrightarrow{I\\otimes X} -0.0645 \\xrightarrow{S\\otimes Z} -0.0645 \\xrightarrow{\\text{CNOT}} 0.0000',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi = Statevector([0.48, 0.36, 0.64, 0.48])
CNOT = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
I_X  = Operator(np.kron(np.eye(2), np.array([[0,1],[1,0]])))
S_Z  = Operator(np.diag([1, -1, 1j, -1j]))

for idx, U in enumerate([CNOT, I_X, S_Z, CNOT], start=1):
    psi = psi.evolve(U)
    p = psi.probabilities()
    pA1, pB1, p11 = p[2] + p[3], p[1] + p[3], p[3]
    cond = p11 / pA1
    gap = p11 - pA1 * pB1
    print(f"Layer {idx}: P(B=1|A=1)={cond:.4f}, P(B=1)={pB1:.4f}, Gap={gap:+.6f}, Indep={np.isclose(gap, 0)}")`,
        expectedOutput: `Layer 1: P(B=1|A=1)=0.6400, P(B=1)=0.5392, Gap=+0.064512, Indep=False
Layer 2: P(B=1|A=1)=0.3600, P(B=1)=0.4608, Gap=-0.064512, Indep=False
Layer 3: P(B=1|A=1)=0.3600, P(B=1)=0.4608, Gap=-0.064512, Indep=False
Layer 4: P(B=1|A=1)=0.6400, P(B=1)=0.6400, Gap=+0.000000, Indep=True`,
      },
      useCase: {
        title: 'Mid-Circuit Post-Selection & Crosstalk Independence Diagnostics',
        libraryMapping:
          'Qiskit dynamic circuits (with qc.if_test) and SamplerV2 marginal checks detect unwanted crosstalk when supposedly independent qubits exhibit Δ_indep ≠ 0.',
        algorithmicRole:
          'Verifies whether two idling qubits remain statistically independent (product state) or have developed unwanted ZZ-crosstalk entanglement during parallel gate execution.',
        classicalAnalogy:
          'Like testing whether two separate coin flips are truly independent or secretly linked by a hidden magnet underneath the table.',
      },
      recap: [
        'Conditional probability P(B | A) = P(A ∩ B) / P(A) restricts probabilities to the post-selected subspace where A occurred.',
        'Two qubits are statistically independent in the computational basis iff P(a, b) = P(a)P(b) for all bit pairs.',
        'Every separable product state |ψ_A⟩ ⊗ |ψ_B⟩ produces statistically independent measurements in any product basis.',
        'Entangling gates like CNOT break factorization (Δ_indep ≠ 0), while disentangling restores exact independence (Δ_indep = 0).',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 1.8546,
        defaultPhi: 4.7124,
        defaultRadius: 1.0,
        caption: 'After Layer 4 disentanglement, qubit A sits cleanly at 0.6|0⟩ − 0.8i|1⟩ with zero correlation to qubit B.',
      },
    },

    // =========================================================================
    // DAY 25 - TOPIC 3
    // =========================================================================
    {
      id: 'd25-t3',
      dayNumber: 25,
      topicNumber: 3,
      title: 'Law of Total Probability',
      subtitle: 'Marginalizing Target-Qubit Outcomes Across Disjoint Control-Qubit Partitions',
      definition: {
        intuition:
          'If an event space Ω is sliced into disjoint, exhaustive cases A₀, A₁, …, A_m (a partition), then the overall probability of any outcome B equals the weighted average of its conditional probabilities in each slice: P(B) = ∑ P(B | A_k) P(A_k). In a 2-qubit controlled quantum gate, qubit A partitions the circuit into two branches (q_A = 0 and q_A = 1), so qubit B’s marginal readout probability follows the Law of Total Probability identically.',
        formalLatex:
          'P(B) = \\sum_{k} P(B \\mid A_k)\\,P(A_k), \\qquad \\bigcup_k A_k = \\Omega,\\; A_i \\cap A_j = \\emptyset \\; (i \\neq j)',
        keyTerms: [
          {
            term: 'Exhaustive Partition {A₀, A₁}',
            traceId: 'd25t3-part',
            description:
              'Mutually exclusive control-qubit branches q_A = 0 and q_A = 1 satisfying P(A₀) + P(A₁) = 1.',
          },
          {
            term: 'Branch Likelihood P(B | A_k)',
            traceId: 'd25t3-like',
            description:
              'Probability of measuring target qubit q_B = 1 inside branch k (governed by controlled rotation angle θ_k).',
          },
          {
            term: 'Total Marginal Probability P(B)',
            traceId: 'd25t3-total',
            description:
              'Weighted average P(q_B=1) = P(q_B=1|q_A=0)P(q_A=0) + P(q_B=1|q_A=1)P(q_A=1).',
          },
          {
            term: 'Controlled-Rotation Multiplexing',
            traceId: 'd25t3-mux',
            description:
              'Quantum block-diagonal gate diag(U₀, U₁) implementing distinct conditional transitions on qubit B per branch of qubit A.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'The Law of Total Probability underlies classical readout error mitigation (where measured bitstring probabilities equal a transition matrix times ideal probabilities), noisy quantum channel mixtures, and multiplexed controlled-rotation circuits used in Quantum Amplitude Estimation (QAE) and Quantum Finance.',
        quantumDomains: [
          'Readout Error Mitigation & Confusion Matrices',
          'Multiplexed Controlled Rotations (QAE)',
          'Quantum Channel Ensemble Averaging',
          'Ancilla Measurement Marginalization',
        ],
        coreIdentityLatex:
          'P(q_B = 1) = P(q_B = 1 \\mid q_A = 0)P(q_A = 0) + P(q_B = 1 \\mid q_A = 1)P(q_A = 1)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'P(q_B = 1) = |c_{01}|^2 + |c_{11}|^2 = \\frac{|c_{01}|^2}{|c_{00}|^2+|c_{01}|^2}P(q_A=0) + \\frac{|c_{11}|^2}{|c_{10}|^2+|c_{11}|^2}P(q_A=1)',
        steps: [
          {
            stepNumber: 1,
            title: 'Identify Partition Weights P(q_A = 0) and P(q_A = 1)',
            formulaLatex:
              'P(q_A = 0) = |c_{00}|^2 + |c_{01}|^2, \\qquad P(q_A = 1) = |c_{10}|^2 + |c_{11}|^2',
            explanation:
              'Sum squared amplitudes within each control-qubit branch; their sum equals 1.',
            traceIds: ['d25t3-part'],
          },
          {
            stepNumber: 2,
            title: 'Compute Conditional Target Probabilities per Branch',
            formulaLatex:
              'P(q_B = 1 \\mid q_A = 0) = \\frac{|c_{01}|^2}{P(q_A = 0)}, \\qquad P(q_B = 1 \\mid q_A = 1) = \\frac{|c_{11}|^2}{P(q_A = 1)}',
            explanation:
              'Each controlled rotation determines the exact branch-conditional excitation probability of qubit B.',
            traceIds: ['d25t3-like', 'd25t3-mux'],
          },
          {
            stepNumber: 3,
            title: 'Reconstruct Marginal P(q_B = 1) via Total Probability',
            formulaLatex:
              'P(q_B = 1) = P(q_B = 1 \\mid q_A = 0)P(q_A = 0) + P(q_B = 1 \\mid q_A = 1)P(q_A = 1)',
            explanation:
              'Combine branch weights and conditional probabilities to obtain the exact overall probability of measuring q_B = 1.',
            traceIds: ['d25t3-total', 'd25t3-part', 'd25t3-like'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Multiplexed Controlled-Rotation Circuit & Total Probability Verification',
        scenarioDescription:
          'Start in |ψ₀⟩ = (0.8|0⟩ + 0.6|1⟩) ⊗ |0⟩ (partition weights P(q_A=0) = 0.64, P(q_A=1) = 0.36). Evolve through 4 sequential 4×4 unitary layers: (1) Controlled-R_y(θ₁) on q_A=1, (2) Anti-Controlled-R_y(θ₂) on q_A=0, (3) Target bit-flip I⊗X, and (4) Joint Pauli X⊗Z. Recompute P(q_B=1) via the Law of Total Probability at every layer.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{pmatrix}, \\qquad P_0(q_A = 0) = 0.64,\\; P_0(q_A = 1) = 0.36',
        taggedValues: [
          {
            id: 'd25t3-v1',
            symbol: 'θ₁, θ₂',
            latex: '\\cos\\frac{\\theta_1}{2} = 0.6,\\; \\sin\\frac{\\theta_1}{2} = 0.8; \\quad \\cos\\frac{\\theta_2}{2} = 0.8,\\; \\sin\\frac{\\theta_2}{2} = 0.6',
            valueDisplay: 'Branch-1 sin²=0.64; Branch-0 sin²=0.36',
            tag: 'User-Defined',
            explanation:
              'Controlled rotation angles assigning exact conditional excitation probabilities 0.64 (on q_A=1) and 0.36 (on q_A=0).',
          },
          {
            id: 'd25t3-v2',
            symbol: 'I₂, X, Z',
            latex: 'I_2 = \\operatorname{diag}(1,1),\\; X = \\begin{pmatrix}0&1\\\\1&0\\end{pmatrix},\\; Z = \\operatorname{diag}(1,-1)',
            valueDisplay: 'Standard Pauli gate constants',
            tag: 'Constant',
            explanation:
              'Fixed 2×2 gate matrices used to build the 4×4 multiplexed and Pauli layers.',
          },
          {
            id: 'd25t3-v3',
            symbol: 'P₂(q_B = 1)',
            latex: '(0.36)(0.64) + (0.64)(0.36) = 0.2304 + 0.2304 = 0.4608',
            valueDisplay: '0.4608 (Layer 2)',
            tag: 'Formula-Defined',
            explanation:
              'Total probability of measuring q_B = 1 after both controlled branches are activated.',
          },
          {
            id: 'd25t3-v4',
            symbol: 'P₄(q_B = 1)',
            latex: '(0.36)(0.36) + (0.64)(0.64) = 0.1296 + 0.4096 = 0.5392',
            valueDisplay: '0.5392 (Layers 3 & 4)',
            tag: 'Formula-Defined',
            explanation:
              'Total probability after I⊗X and X⊗Z; swapping partition labels in Layer 4 preserves P(q_B=1) = 0.5392 identically.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Controlled-R_y(θ₁) on Branch q_A = 1',
            gateName: 'U₁ = CR_y(θ₁)',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0.6 & -0.8 \\\\ 0 & 0 & 0.8 & 0.6 \\end{pmatrix}',
            fullFormulaLatex:
              'P_1(q_B=1) = P_1(q_B=1\\mid q_A=0)P_1(q_A=0) + P_1(q_B=1\\mid q_A=1)P_1(q_A=1)',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\begin{pmatrix} 0.80 \\\\ 0.00 \\\\ 0.36 \\\\ 0.48 \\end{pmatrix} \\implies P_1 = [0.6400,\\; 0.0000,\\; 0.1296,\\; 0.2304]',
              'P_1(q_B=1) = (0.00)(0.64) + (0.64)(0.36) = 0 + 0.2304 = 0.2304',
            ],
            arithmeticBreakdown: [
              'Branch q_A = 0 is untouched: P₁(q_B=1 | q_A=0) = 0 / 0.64 = 0.00.',
              'Branch q_A = 1 rotates [0.6, 0]^T to [0.36, 0.48]^T: P₁(q_B=1 | q_A=1) = 0.2304 / 0.36 = 0.64.',
              'Law of Total Probability: (0.00)(0.64) + (0.64)(0.36) = 0.2304.',
              'Direct Born check: P₁(01) + P₁(11) = 0 + 0.2304 = 0.2304.',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.80, 0, 0.36, 0.48]^T, \\qquad P_1(q_B = 1) = 0.2304',
            probabilityVerificationLatex:
              '0.6400 + 0.0000 + 0.1296 + 0.2304 = 1.0000',
            traceTokens: [
              { tokenId: 'd25t3-mux', label: 'U₁ = CR_y(θ₁)', latex: 'U_1', role: 'operator' },
              { tokenId: 'd25t3-total', label: 'P₁(q_B=1) = 0.2304', latex: '0.2304', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Anti-Controlled-R_y(θ₂) on Branch q_A = 0',
            gateName: 'U₂ = Anti-CR_y(θ₂)',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              'P_2(q_B=1) = P_2(q_B=1\\mid q_A=0)P_2(q_A=0) + P_2(q_B=1\\mid q_A=1)P_2(q_A=1)',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\begin{pmatrix} 0.64 \\\\ 0.48 \\\\ 0.36 \\\\ 0.48 \\end{pmatrix} \\implies P_2 = [0.4096,\\; 0.2304,\\; 0.1296,\\; 0.2304]',
              'P_2(q_B=1) = (0.36)(0.64) + (0.64)(0.36) = 0.2304 + 0.2304 = 0.4608',
            ],
            arithmeticBreakdown: [
              'Branch q_A = 0 rotates [0.80, 0]^T to [0.64, 0.48]^T: P₂(q_B=1 | q_A=0) = 0.2304 / 0.64 = 0.36.',
              'Branch q_A = 1 stays at P₂(q_B=1 | q_A=1) = 0.2304 / 0.36 = 0.64.',
              'Total probability sums equal branch contributions: 0.2304 + 0.2304 = 0.4608.',
              'Total norm check: 0.4096 + 0.2304 + 0.1296 + 0.2304 = 1.0000.',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.64, 0.48, 0.36, 0.48]^T, \\qquad P_2(q_B = 1) = 0.4608',
            probabilityVerificationLatex:
              '0.4096 + 0.2304 + 0.1296 + 0.2304 = 1.0000',
            traceTokens: [
              { tokenId: 'd25t3-like', label: '0.36 & 0.64', latex: '0.36, 0.64', role: 'intermediate' },
              { tokenId: 'd25t3-total', label: 'P₂(q_B=1) = 0.4608', latex: '0.4608', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Target Bit-Flip I₂ ⊗ X (Complementing Both Branch Likelihoods)',
            gateName: 'U₃ = I₂ ⊗ X',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'P_3(q_B=1) = (1 - 0.36)(0.64) + (1 - 0.64)(0.36) = (0.64)^2 + (0.36)^2',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\begin{pmatrix} 0.48 \\\\ 0.64 \\\\ 0.48 \\\\ 0.36 \\end{pmatrix} \\implies P_3 = [0.2304,\\; 0.4096,\\; 0.2304,\\; 0.1296]',
              'P_3(q_B=1) = (0.64)(0.64) + (0.36)(0.36) = 0.4096 + 0.1296 = 0.5392',
            ],
            arithmeticBreakdown: [
              'Flipping qubit B replaces each branch likelihood p with 1 − p: 0.36 → 0.64 and 0.64 → 0.36.',
              'Total probability becomes (0.64)(0.64) + (0.36)(0.36) = 0.4096 + 0.1296 = 0.5392.',
              'Complement check: P₃(q_B=1) = 1 − P₂(q_B=1) = 1 − 0.4608 = 0.5392.',
              'Partition weights remain P₃(q_A=0) = 0.64 and P₃(q_A=1) = 0.36.',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.48, 0.64, 0.48, 0.36]^T, \\qquad P_3(q_B = 1) = 0.5392',
            probabilityVerificationLatex:
              '0.2304 + 0.4096 + 0.2304 + 0.1296 = 1.0000',
            traceTokens: [
              { tokenId: 'd25t3-part', label: '0.64 & 0.36', latex: '0.64, 0.36', role: 'input' },
              { tokenId: 'd25t3-total', label: 'P₃(q_B=1) = 0.5392', latex: '0.5392', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Joint Pauli Layer X ⊗ Z (Partition Relabeling Invariance)',
            gateName: 'U₄ = X ⊗ Z',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'P_4(q_B=1) = P_4(q_B=1\\mid q_A=0)P_4(q_A=0) + P_4(q_B=1\\mid q_A=1)P_4(q_A=1)',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\begin{pmatrix} 0.48 \\\\ -0.36 \\\\ 0.48 \\\\ -0.64 \\end{pmatrix} \\implies P_4 = [0.2304,\\; 0.1296,\\; 0.2304,\\; 0.4096]',
              'P_4(q_B=1) = (0.36)(0.36) + (0.64)(0.64) = 0.1296 + 0.4096 = 0.5392',
            ],
            arithmeticBreakdown: [
              'X on qubit A swaps the partition labels: P₄(q_A=0) becomes 0.36 and P₄(q_A=1) becomes 0.64.',
              'Branch likelihoods swap along with their labels: P₄(q_B=1 | q_A=0) = 0.36 and P₄(q_B=1 | q_A=1) = 0.64.',
              'Z on qubit B adds (−1) phases to |01⟩ and |11⟩ without altering squared moduli.',
              'Law of Total Probability confirms invariance: 0.1296 + 0.4096 = 0.5392 = P₃(q_B=1).',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.48, -0.36, 0.48, -0.64]^T, \\qquad P_4(q_B = 1) = 0.5392',
            probabilityVerificationLatex:
              '0.2304 + 0.1296 + 0.2304 + 0.4096 = 1.0000',
            traceTokens: [
              { tokenId: 'd25t3-part', label: 'Swapped Partition', latex: '0.36, 0.64', role: 'intermediate' },
              { tokenId: 'd25t3-total', label: 'Invariant 0.5392', latex: '0.5392', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'P(q_B = 1): \\quad 0.0000 \\xrightarrow{U_1} 0.2304 \\xrightarrow{U_2} 0.4608 \\xrightarrow{U_3} 0.5392 \\xrightarrow{U_4} 0.5392',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi = Statevector([0.8, 0.0, 0.6, 0.0])
U1 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0.6,-0.8],[0,0,0.8,0.6]])
U2 = Operator([[0.8,-0.6,0,0],[0.6,0.8,0,0],[0,0,1,0],[0,0,0,1]])
U3 = Operator(np.kron(np.eye(2), np.array([[0,1],[1,0]])))
U4 = Operator(np.kron(np.array([[0,1],[1,0]]), np.diag([1,-1])))

for idx, U in enumerate([U1, U2, U3, U4], start=1):
    psi = psi.evolve(U)
    p = psi.probabilities()
    pA0, pA1 = p[0] + p[1], p[2] + p[3]
    pB1_given_A0 = p[1] / pA0
    pB1_given_A1 = p[3] / pA1
    pB1_total = pB1_given_A0 * pA0 + pB1_given_A1 * pA1
    print(f"Layer {idx}: P(B=1|A=0)={pB1_given_A0:.2f}, P(B=1|A=1)={pB1_given_A1:.2f}, Total P(B=1)={pB1_total:.4f}")`,
        expectedOutput: `Layer 1: P(B=1|A=0)=0.00, P(B=1|A=1)=0.64, Total P(B=1)=0.2304
Layer 2: P(B=1|A=0)=0.36, P(B=1|A=1)=0.64, Total P(B=1)=0.4608
Layer 3: P(B=1|A=0)=0.64, P(B=1|A=1)=0.36, Total P(B=1)=0.5392
Layer 4: P(B=1|A=0)=0.36, P(B=1|A=1)=0.64, Total P(B=1)=0.5392`,
      },
      useCase: {
        title: 'Quantum Readout Error Mitigation (M3 / Confusion Matrix Inversion)',
        libraryMapping:
          'Qiskit mthree (M3) models noisy measurement vectors p_noisy = M · p_ideal where each row applies the Law of Total Probability: P(meas = y) = ∑_x P(meas = y | true = x) P(true = x).',
        algorithmicRole:
          'Allows calibration matrices measured on computational basis states to be inverted to recover unbiased expectation values from noisy hardware.',
        classicalAnalogy:
          'Like computing the total defect rate across two factory lines by multiplying each line’s production share by its individual defect rate and summing.',
      },
      recap: [
        'A partition {A_k} divides the sample space into disjoint, exhaustive branches summing to probability 1.',
        'Law of Total Probability computes P(B) = ∑ P(B | A_k) P(A_k).',
        'In 2-qubit controlled-rotation circuits, qubit A partitions the state space so qubit B’s marginal readout obeys Total Probability exactly.',
        'Relabeling control branches via X on qubit A permutes terms in the sum without changing P(q_B = 1).',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Partition weights P(q_A=0) = 0.64 and P(q_A=1) = 0.36 weight the two conditional target branches.',
      },
    },

    // =========================================================================
    // DAY 25 - TOPIC 4
    // =========================================================================
    {
      id: 'd25-t4',
      dayNumber: 25,
      topicNumber: 4,
      title: 'Bayes’ Theorem & Posterior Updating',
      subtitle: 'Inverting Syndrome Measurements to Infer Hidden Qubit Error Hypotheses',
      definition: {
        intuition:
          'While the Law of Total Probability predicts forward from causes to observations, Bayes’ Theorem works backward from an observed syndrome measurement E to update our belief about the hidden hypothesis H_k that caused it. Posterior belief equals (Likelihood × Prior) divided by Total Evidence.',
        formalLatex:
          'P(H_k \\mid E) = \\frac{P(E \\mid H_k)\\,P(H_k)}{P(E)} = \\frac{P(E \\mid H_k)\\,P(H_k)}{\\sum_j P(E \\mid H_j)\\,P(H_j)}',
        keyTerms: [
          {
            term: 'Prior Probability P(H_k)',
            traceId: 'd25t4-prior',
            description:
              'Initial probability of error hypothesis H₀ (no error) or H₁ (bit-flip error) before measuring the syndrome ancilla.',
          },
          {
            term: 'Likelihood P(E | H_k)',
            traceId: 'd25t4-like',
            description:
              'Probability that the syndrome detector clicks (q_B = 1) assuming hypothesis H_k is true.',
          },
          {
            term: 'Marginal Evidence P(E)',
            traceId: 'd25t4-evid',
            description:
              'Normalizing denominator ∑ P(E | H_j) P(H_j) computed directly by the Law of Total Probability.',
          },
          {
            term: 'Posterior Probability P(H_k | E)',
            traceId: 'd25t4-post',
            description:
              'Updated probability of hypothesis H_k after observing syndrome outcome E = {q_B = 1}.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Bayes’ Theorem powers Iterative Bayesian Quantum Phase Estimation (updating the phase distribution after every single-qubit shot without an inverse QFT), Maximum-Likelihood Quantum Error Correction decoders (inferring the most probable Pauli error chain given a stabilizer syndrome), and adaptive quantum sensing.',
        quantumDomains: [
          'Bayesian Quantum Phase Estimation (RFPE)',
          'Quantum Error Correction Syndrome Decoding',
          'Quantum Hypothesis Testing & Discrimination',
          'Adaptive Quantum Metrology',
        ],
        coreIdentityLatex:
          'P(H_1 \\mid q_B = 1) = \\frac{P(q_B = 1 \\mid H_1)\\,P(H_1)}{P(q_B = 1 \\mid H_0)\\,P(H_0) + P(q_B = 1 \\mid H_1)\\,P(H_1)}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'P(H_1 \\mid E) = \\frac{P(E \\mid H_1)P(H_1)}{P(E \\mid H_0)P(H_0) + P(E \\mid H_1)P(H_1)}',
        steps: [
          {
            stepNumber: 1,
            title: 'Identify Prior Probabilities P(H₀) and P(H₁)',
            formulaLatex:
              'P(H_0) = P(q_A = 0), \\qquad P(H_1) = P(q_A = 1) = 1 - P(H_0)',
            explanation:
              'Read the pre-measurement error distribution directly from the data qubit’s marginal probabilities.',
            traceIds: ['d25t4-prior'],
          },
          {
            stepNumber: 2,
            title: 'Compute Likelihoods & Total Evidence P(q_B = 1)',
            formulaLatex:
              'P(q_B = 1) = P(q_B = 1 \\mid H_0)P(H_0) + P(q_B = 1 \\mid H_1)P(H_1)',
            explanation:
              'Evaluate both the false-alarm rate P(q_B=1|H₀) and true-detection rate P(q_B=1|H₁), then sum weighted by priors.',
            traceIds: ['d25t4-like', 'd25t4-evid'],
          },
          {
            stepNumber: 3,
            title: 'Apply Bayes’ Rule for Exact Posterior Confidence',
            formulaLatex:
              'P(H_1 \\mid q_B = 1) = \\frac{P(q_B = 1 \\mid H_1)P(H_1)}{P(q_B = 1)}',
            explanation:
              'As false alarms are suppressed and true detections are amplified across circuit layers, posterior confidence climbs toward 1.0000.',
            traceIds: ['d25t4-post', 'd25t4-evid'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Quantum Syndrome Extraction & Bayesian Posterior Updating (0.36 → 0.50 → 0.6098 → 1.00)',
        scenarioDescription:
          'Data qubit A holds error-hypothesis superposition |ψ_A⟩ = 0.8|0⟩ + 0.6|1⟩ (prior P(H₀) = 0.64 "No Error", P(H₁) = 0.36 "Error") coupled to ancilla syndrome qubit B in |0⟩. Apply 4 sequential 4×4 unitary layers that (1) extract a noisy syndrome, (2) amplify true detections to 100%, (3) cancel false alarms to 0% for exact posterior P(H₁ | q_B=1) = 1.0000, and (4) apply syndrome-controlled recovery CNOT₁→₀ restoring data qubit A to |0⟩ with probability 1.0000.',
        initialStateLatex:
          '|\\psi_0\\rangle = (0.8|0\\rangle + 0.6|1\\rangle) \\otimes |0\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{pmatrix}, \\quad P(H_0) = 0.64,\\; P(H_1) = 0.36',
        taggedValues: [
          {
            id: 'd25t4-v1',
            symbol: 'P(H₀), P(H₁)',
            latex: 'P(H_0) = 0.64,\\; P(H_1) = 0.36',
            valueDisplay: 'Prior 64% No-Error / 36% Error',
            tag: 'User-Defined',
            explanation:
              'Initial error hypothesis priors encoded into amplitudes 0.8 and 0.6 of data qubit A.',
          },
          {
            id: 'd25t4-v2',
            symbol: '0.8, 0.6',
            latex: '\\cos(\\alpha/2) = 0.8,\\; \\sin(\\alpha/2) = 0.6',
            valueDisplay: '3-4-5 rotation matrix entries',
            tag: 'Constant',
            explanation:
              'Exact rational cosine/sine constants powering the controlled syndrome-extraction rotations and recovery CNOT.',
          },
          {
            id: 'd25t4-v3',
            symbol: 'P₁(H₁ | q_B=1)',
            latex: '\\frac{0.64 \\times 0.36}{0.36 \\times 0.64 + 0.64 \\times 0.36} = \\frac{0.2304}{0.4608} = 0.5000',
            valueDisplay: '0.5000 (Layer 1 Posterior)',
            tag: 'Formula-Defined',
            explanation:
              'First noisy syndrome boosts error belief from 36.0% prior to exactly 50.0% posterior.',
          },
          {
            id: 'd25t4-v4',
            symbol: 'P₃(H₁ | q_B=1)',
            latex: '\\frac{1.00 \\times 0.36}{0.00 \\times 0.64 + 1.00 \\times 0.36} = 1.0000',
            valueDisplay: '1.0000 (Exact Posterior Certainty)',
            tag: 'Formula-Defined',
            explanation:
              'Once false alarms are canceled in Layer 3, measuring q_B = 1 certifies error H₁ with 100% Bayesian confidence.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Noisy Syndrome Extraction BlockDiag(R_y(θ_a), R_y(θ_b))',
            gateName: 'U₁ = Multiplexed R_y',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.6 & -0.8 \\\\ 0 & 0 & 0.8 & 0.6 \\end{pmatrix}',
            fullFormulaLatex:
              'P_1(H_1 \\mid q_B=1) = \\frac{P_1(q_B=1\\mid H_1)P(H_1)}{P_1(q_B=1\\mid H_0)P(H_0) + P_1(q_B=1\\mid H_1)P(H_1)}',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\begin{pmatrix} 0.64 \\\\ 0.48 \\\\ 0.36 \\\\ 0.48 \\end{pmatrix} \\implies P_1 = [0.4096,\\; 0.2304,\\; 0.1296,\\; 0.2304]',
              'P_1(H_1 \\mid q_B=1) = \\frac{0.2304}{0.2304 + 0.2304} = \\frac{0.2304}{0.4608} = 0.5000',
            ],
            arithmeticBreakdown: [
              'False-alarm likelihood P₁(q_B=1 | H₀) = 0.2304 / 0.64 = 0.36; true-detection likelihood P₁(q_B=1 | H₁) = 0.2304 / 0.36 = 0.64.',
              'Total evidence: P₁(q_B=1) = (0.36)(0.64) + (0.64)(0.36) = 0.2304 + 0.2304 = 0.4608.',
              'Bayes’ posterior: P₁(H₁ | q_B=1) = 0.2304 / 0.4608 = 0.5000 (up from 0.3600 prior).',
              'If syndrome stays 0: P₁(H₁ | q_B=0) = 0.1296 / (0.4096 + 0.1296) = 0.1296 / 0.5392 ≈ 0.2404.',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.64, 0.48, 0.36, 0.48]^T, \\qquad P_1(H_1 \\mid q_B = 1) = 0.5000',
            probabilityVerificationLatex:
              'P_1(H_0 \\mid q_B=1) + P_1(H_1 \\mid q_B=1) = 0.5000 + 0.5000 = 1.0000',
            traceTokens: [
              { tokenId: 'd25t4-prior', label: 'Prior 0.36', latex: '0.36', role: 'input' },
              { tokenId: 'd25t4-evid', label: 'Evidence 0.4608', latex: '0.4608', role: 'intermediate' },
              { tokenId: 'd25t4-post', label: 'Posterior 0.5000', latex: '0.5000', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'True-Detection Amplification Controlled-R_y(α) on H₁',
            gateName: 'U₂ = CR_y(α)',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0.8 & -0.6 \\\\ 0 & 0 & 0.6 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              'P_2(H_1 \\mid q_B=1) = \\frac{P_2(q_B=1\\mid H_1)P(H_1)}{P_2(q_B=1)}',
            substitutionStepsLatex: [
              'R_y(\\alpha)\\begin{pmatrix}0.36\\\\0.48\\end{pmatrix} = \\begin{pmatrix}0.288 - 0.288 \\\\ 0.216 + 0.384\\end{pmatrix} = \\begin{pmatrix}0.00 \\\\ 0.60\\end{pmatrix} \\implies |\\psi_2\\rangle = \\begin{pmatrix}0.64\\\\0.48\\\\0.00\\\\0.60\\end{pmatrix}',
              'P_2(H_1 \\mid q_B=1) = \\frac{0.3600}{0.2304 + 0.3600} = \\frac{0.3600}{0.5904} = \\frac{25}{41} \\approx 0.6098',
            ],
            arithmeticBreakdown: [
              'On branch H₁, |10⟩ cancels completely (0.288 − 0.288 = 0) and |11⟩ reaches 0.60 (P = 0.3600).',
              'True-detection likelihood reaches 100%: P₂(q_B=1 | H₁) = 0.3600 / 0.3600 = 1.0000.',
              'Total evidence P₂(q_B=1) = 0.2304 + 0.3600 = 0.5904 ⇒ Posterior P₂(H₁ | q_B=1) = 25/41 ≈ 0.6098.',
              'Meanwhile P₂(H₁ | q_B=0) = 0 / 0.4096 = 0.0000: a 0 syndrome now guarantees no error with 100% certainty!',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.64, 0.48, 0.00, 0.60]^T, \\qquad P_2(H_1 \\mid q_B = 1) = \\frac{25}{41} \\approx 0.6098',
            probabilityVerificationLatex:
              '0.4096 + 0.2304 + 0.0000 + 0.3600 = 1.0000',
            traceTokens: [
              { tokenId: 'd25t4-like', label: 'P(B=1|H₁) = 1.00', latex: '1.0000', role: 'intermediate' },
              { tokenId: 'd25t4-post', label: 'Posterior 0.6098', latex: '0.6098', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'False-Alarm Cancellation Anti-Controlled-R_y(−α) on H₀',
            gateName: 'U₃ = Anti-CR_y(−α)',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 0.8 & 0.6 & 0 & 0 \\\\ -0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              'P_3(H_1 \\mid q_B=1) = \\frac{P_3(q_B=1\\mid H_1)P(H_1)}{P_3(q_B=1\\mid H_0)P(H_0) + P_3(q_B=1\\mid H_1)P(H_1)}',
            substitutionStepsLatex: [
              'R_y(-\\alpha)\\begin{pmatrix}0.64\\\\0.48\\end{pmatrix} = \\begin{pmatrix}0.512 + 0.288 \\\\ -0.384 + 0.384\\end{pmatrix} = \\begin{pmatrix}0.80 \\\\ 0.00\\end{pmatrix} \\implies |\\psi_3\\rangle = \\begin{pmatrix}0.80\\\\0.00\\\\0.00\\\\0.60\\end{pmatrix}',
              'P_3(H_1 \\mid q_B=1) = \\frac{1.00 \\times 0.36}{0.00 \\times 0.64 + 1.00 \\times 0.36} = \\frac{0.3600}{0.3600} = 1.0000',
            ],
            arithmeticBreakdown: [
              'On branch H₀, the false-alarm amplitude cancels identically: −0.384 + 0.384 = 0.00.',
              'False-alarm likelihood drops to P₃(q_B=1 | H₀) = 0.0000 while true-detection stays 1.0000.',
              'Total evidence equals P₃(q_B=1) = 0.3600 = P(H₁).',
              'Bayes’ posterior reaches exact certainty: P₃(H₁ | q_B=1) = 1.0000 and P₃(H₀ | q_B=0) = 1.0000!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = 0.8|00\\rangle + 0.6|11\\rangle, \\qquad P_3(H_1 \\mid q_B = 1) = 1.0000',
            probabilityVerificationLatex:
              '0.6400 + 0.0000 + 0.0000 + 0.3600 = 1.0000',
            traceTokens: [
              { tokenId: 'd25t4-like', label: 'False Alarm = 0', latex: '0.0000', role: 'intermediate' },
              { tokenId: 'd25t4-post', label: 'Posterior = 1.0000', latex: '1.0000', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Syndrome-Controlled Recovery CNOT₁→₀ (Restoring Clean Data Qubit |0⟩)',
            gateName: 'U₄ = CNOT₁→₀',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\qquad P_4(q_A = 0 \\mid q_B = 1) = \\frac{P_4(01)}{P_4(01) + P_4(11)}',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = U_4 \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{pmatrix} = \\begin{pmatrix} 0.8 \\\\ 0.6 \\\\ 0 \\\\ 0 \\end{pmatrix} = |0\\rangle_A \\otimes (0.8|0\\rangle + 0.6|1\\rangle)_B',
              'P_4(q_A = 0) = 0.64 + 0.36 = 1.0000, \\qquad P_4(q_A = 0 \\mid q_B = 1) = \\frac{0.36}{0.36} = 1.0000',
            ],
            arithmeticBreakdown: [
              'Controlled on syndrome q_B = 1, CNOT₁→₀ swaps |01⟩ ↔ |11⟩, flipping the corrupted data qubit back to |0⟩.',
              'Final state factorizes cleanly into |0⟩_A ⊗ (0.8|0⟩ + 0.6|1⟩)_B.',
              'Data qubit A is now error-free with P₄(q_A = 0) = 1.0000 regardless of whether the syndrome clicked.',
              'Complete Bayesian inference-to-recovery pipeline verified with 100% exact probabilities.',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = |0\\rangle_A \\otimes (0.8|0\\rangle + 0.6|1\\rangle)_B, \\qquad P_4(q_A = 0) = 1.0000',
            probabilityVerificationLatex:
              'P_4(00) + P_4(01) = 0.6400 + 0.3600 = 1.0000',
            traceTokens: [
              { tokenId: 'd25t4-post', label: 'Recovered P(q_A=0)=1.00', latex: '1.0000', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'P(H_1 \\mid q_B = 1): \\quad 0.3600\\text{ (Prior)} \\xrightarrow{U_1} 0.5000 \\xrightarrow{U_2} 0.6098 \\xrightarrow{U_3} 1.0000 \\xrightarrow{U_4} \\text{100\\% Recovery } |0\\rangle_A',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi = Statevector([0.8, 0.0, 0.6, 0.0])
U1 = Operator([[0.8,-0.6,0,0],[0.6,0.8,0,0],[0,0,0.6,-0.8],[0,0,0.8,0.6]])
U2 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0.8,-0.6],[0,0,0.6,0.8]])
U3 = Operator([[0.8,0.6,0,0],[-0.6,0.8,0,0],[0,0,1,0],[0,0,0,1]])
U4 = Operator([[1,0,0,0],[0,0,0,1],[0,0,1,0],[0,1,0,0]])

for idx, U in enumerate([U1, U2, U3], start=1):
    psi = psi.evolve(U)
    p = psi.probabilities()
    evid = p[1] + p[3]
    post = p[3] / evid
    print(f"Layer {idx}: Evidence P(qB=1)={evid:.4f}, Posterior P(H1|qB=1)={post:.4f}")

psi = psi.evolve(U4)
p4 = psi.probabilities()
print(f"Layer 4 Recovery: P(qA=0)={p4[0]+p4[1]:.4f}, State={np.round(np.real(psi.data), 2)}")`,
        expectedOutput: `Layer 1: Evidence P(qB=1)=0.4608, Posterior P(H1|qB=1)=0.5000
Layer 2: Evidence P(qB=1)=0.5904, Posterior P(H1|qB=1)=0.6098
Layer 3: Evidence P(qB=1)=0.3600, Posterior P(H1|qB=1)=1.0000
Layer 4 Recovery: P(qA=0)=1.0000, State=[0.8 0.6 0.  0. ]`,
      },
      useCase: {
        title: 'Iterative Bayesian Quantum Phase Estimation & QEC Decoders',
        libraryMapping:
          'Bayesian QPE scripts (Qiskit Runtime Sampler + NumPy Bayesian update loop) update a Gaussian/grid prior P(φ | m_1…m_k) ∝ P(m_k | φ) P(φ | m_1…m_{k-1}) after every single-qubit shot.',
        algorithmicRole:
          'Replaces deep multi-qubit inverse-QFT circuits with shallow 1-ancilla adaptive Bayesian circuits that achieve Heisenberg-limited precision on NISQ hardware.',
        classicalAnalogy:
          'Like a medical diagnostic test updating the probability of an illness after each new lab result—combining base prevalence (prior) with test sensitivity and false-positive rate (likelihood).',
      },
      recap: [
        'Bayes’ Theorem inverts conditional probabilities: P(H_k | E) = P(E | H_k) P(H_k) / P(E).',
        'The denominator P(E) is computed via the Law of Total Probability across all competing hypotheses.',
        'Suppressing false-alarm likelihoods while amplifying true-detection likelihoods drives posterior certainty toward 1.',
        'Bayesian updating is the engine behind iterative Bayesian QPE and maximum-likelihood quantum error-correction decoders.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'After Layer 4 recovery, ancilla B carries (0.8|0⟩ + 0.6|1⟩) while data qubit A is restored to |0⟩ with probability 1.',
      },
    },
  ],
};
