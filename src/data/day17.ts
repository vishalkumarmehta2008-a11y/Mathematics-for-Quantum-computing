import { DayModule } from '../types/syllabus';

export const day17Module: DayModule = {
  dayNumber: 17,
  phaseTitle: 'Phase 3: Advanced Linear Algebra & Hilbert Spaces (Days 17–24)',
  dayTheme:
    'Dirac Bra-Ket Notation (|ψ⟩ & ⟨φ|), Inner Product ⟨φ|ψ⟩ & Normalization, Outer Product |ψ⟩⟨φ| Rank-1 Operators & Completeness ∑|i⟩⟨i|=I',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 16 Verified): Audited all 4 topics of Day 16 (Hermitian & Skew-Hermitian Matrices, Unitary & Orthogonal Matrices, Normal Matrices & Projection Operators, and Phase 2 Consolidation Drills) against all 7 mandatory sections, 4×4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.',
  topics: [
    {
      id: 'd17-t1',
      dayNumber: 17,
      topicNumber: 1,
      title: 'Dirac Bra-Ket Notation (Ket |ψ⟩ & Dual Bra ⟨φ|)',
      subtitle:
        'Column kets |ψ⟩ ∈ ℋ, dual conjugate-transpose row bras ⟨ψ| = (|ψ⟩)† ∈ ℋ*, adjoint action (U|ψ⟩)† = ⟨ψ|U†, and basis-independent physics',
      definition: {
        intuition:
          'Introduced by Paul Dirac in 1939, Bra-Ket notation writes any quantum state vector as a Ket |ψ⟩ (represented in a chosen basis as a 2ⁿ×1 column vector) and its conjugate-transpose dual functional as a Bra ⟨ψ| = |ψ⟩† (a 1×2ⁿ row vector with every entry complex-conjugated). When a linear operator U evolves a ket to |ψ′⟩ = U|ψ⟩, its dual bra evolves on the right via the adjoint: ⟨ψ′| = ⟨ψ|U†.',
        formalLatex:
          '|\\psi\\rangle = \\begin{bmatrix} c_0 \\\\ c_1 \\\\ c_2 \\\\ c_3 \\end{bmatrix} \\in \\mathbb{C}^4 \\iff \\langle \\psi | = (|\\psi\\rangle)^\\dagger = \\begin{bmatrix} c_0^* & c_1^* & c_2^* & c_3^* \\end{bmatrix}',
        keyTerms: [
          {
            term: 'Ket State Vector |ψ⟩ (Column Vector)',
            traceId: 'd17t1-ket',
            description:
              'Represents a physical quantum state in Hilbert space ℋ, expanded as ∑ c_k |k⟩.',
          },
          {
            term: 'Dual Bra Functional ⟨ψ| = |ψ⟩† (Conjugate Row)',
            traceId: 'd17t1-bra',
            description:
              'Conjugate-transpose partner of |ψ⟩; flipping every +i to -i ensures ⟨ψ|ψ⟩ = ∑|c_k|² ≥ 0.',
          },
          {
            term: 'Adjoint Dual Rule (U|ψ⟩)† = ⟨ψ|U†',
            traceId: 'd17t1-adj',
            description:
              'Operators act from the left on kets (U|ψ⟩) and via their conjugate transpose from the right on bras (⟨ψ|U†).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Dirac notation is the universal language of quantum computing papers, textbooks, and circuit derivations because it cleanly separates basis-independent quantum states from arbitrary coordinate representations while visually distinguishing column vectors (|ψ⟩), row functionals (⟨φ|), scalar inner products (⟨φ|ψ⟩), and matrix outer products (|ψ⟩⟨φ|) at a single glance!',
        quantumDomains: [
          'Basis-Independent Specification of Bell, GHZ, W, and Dicke Quantum States',
          'Computing Observable Expectations ⟨ψ|H|ψ⟩ = (⟨ψ|)(H|ψ⟩) in VQE & Quantum Chemistry',
          'Bra-Ket Operator Identities in Quantum Error Correction & Quantum Information Theory',
        ],
        coreIdentityLatex:
          '(c_1|\\psi_1\\rangle + c_2|\\psi_2\\rangle)^\\dagger = c_1^*\\langle\\psi_1| + c_2^*\\langle\\psi_2|, \\qquad (U|\\psi\\rangle)^\\dagger = \\langle\\psi|U^\\dagger',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '|\\psi_0\\rangle = 0.6|00\\rangle - 0.8i|01\\rangle \\iff \\langle\\psi_0| = 0.6\\langle 00| + 0.8i\\langle 01|',
        steps: [
          {
            stepNumber: 1,
            title: 'Construct Dual Bra ⟨ψ₀| by Complex-Conjugating Every Ket Coefficient',
            formulaLatex:
              '|\\psi_0\\rangle = \\begin{bmatrix}0.6\\\\-0.8i\\\\0\\\\0\\end{bmatrix} \\implies \\langle\\psi_0| = \\begin{bmatrix}0.6 & +0.8i & 0 & 0\\end{bmatrix}',
            explanation:
              'Notice (-0.8i)* = +0.8i! Anti-linearity of the dagger (†) flips the sign of every imaginary unit.',
            traceIds: ['d17t1-ket', 'd17t1-bra'],
          },
          {
            stepNumber: 2,
            title: 'Verify Anti-Linear Evolution of Both Ket and Dual Bra Through U₁',
            formulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle = [0.6, 0.8, 0, 0]^T \\iff \\langle\\psi_1| = \\langle\\psi_0|U_1^\\dagger = [0.6, 0.8, 0, 0]',
            explanation:
              'Using U₁† = diag(1, -i, 1, 1): (+0.8i)(-i) = +0.8 matches (i)(-0.8i) = +0.8 identically.',
            traceIds: ['d17t1-adj', 'd17t1-l1'],
          },
          {
            stepNumber: 3,
            title: 'Confirm Unit Bracket ⟨ψ_m|ψ_m⟩ = 1.00 Across All 4 Dirac Layers',
            formulaLatex:
              '\\langle\\psi_4|\\psi_4\\rangle = |0.3-0.4i|^2 + |0.3+0.4i|^2 + |0.3+0.4i|^2 + |0.3-0.4i|^2 = 4(0.25) = 1.00',
            explanation:
              'Every final ket amplitude c_k pairs with its conjugated bra entry c_k* so c_k* c_k = |c_k|².',
            traceIds: ['d17t1-bra', 'd17t1-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Dirac Ket & Dual Bra Tracking: Complex Phase Alignment, CNOT Entanglement, Relative Phase & H⊗H Interference',
        scenarioDescription:
          'Starting from |ψ₀⟩ = 0.6|00⟩ − 0.8i|01⟩ (dual bra ⟨ψ₀| = 0.6⟨00| + 0.8i⟨01|), track BOTH the ket |ψ_m⟩ and its exact dual bra ⟨ψ_m| through 4 sequential 4×4 unitary gates: Layer 1 applies U₁ = diag(1, i, 1, 1); Layer 2 applies U₂ = CNOT₁→₀; Layer 3 applies U₃ = diag(1, 1, 1, -i); and Layer 4 applies U₄ = H ⊗ H.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.6 \\\\ -0.8i \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad \\langle\\psi_0| = \\begin{bmatrix} 0.6 & +0.8i & 0 & 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd17t1-v1',
            symbol: '|\\psi_0\\rangle = 0.6|00\\rangle - 0.8i|01\\rangle',
            latex: '\\langle\\psi_0| = 0.6\\langle 00| + 0.8i\\langle 01|',
            valueDisplay: 'Initial Complex Ket & Conjugated Dual Bra',
            tag: 'User-Defined',
            explanation: 'Negative imaginary ket amplitude highlights the conjugate sign flip in the dual bra.',
          },
          {
            id: 'd17t1-v2',
            symbol: '(|\\psi\\rangle)^\\dagger = \\langle\\psi|,\\quad (i)^* = -i',
            latex: '(U|\\psi\\rangle)^\\dagger = \\langle\\psi|U^\\dagger',
            valueDisplay: 'Dirac Adjoint Conjugation Law',
            tag: 'Constant',
            explanation: 'Universal rule connecting ket space ℋ to dual bra space ℋ*.',
          },
          {
            id: 'd17t1-v3',
            symbol: '|\\psi_4\\rangle = [0.3-0.4i,\\, 0.3+0.4i,\\, 0.3+0.4i,\\, 0.3-0.4i]^T',
            latex: '\\langle\\psi_4| = [0.3+0.4i,\\, 0.3-0.4i,\\, 0.3-0.4i,\\, 0.3+0.4i]',
            valueDisplay: 'Final Complex Ket & Mirror-Conjugated Bra',
            tag: 'Formula-Defined',
            explanation: 'Every entry has squared modulus 0.09 + 0.16 = 0.25 → total norm 1.00.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Phase Gate U₁ = diag(1, i, 1, 1) on Ket & U₁† on Dual Bra',
            gateName: 'Phase Gate U₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\qquad \\langle\\psi_1| = \\langle\\psi_0|U_1^\\dagger',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (1)(0.6) = 0.6,\\quad \\psi_{1,1} = (i)(-0.8i) = -0.8 i^2 = +0.8',
              '\\langle\\psi_1| = [0.6, +0.8i, 0, 0]\\operatorname{diag}(1,-i,1,1) = [0.6, 0.8, 0, 0]',
            ],
            arithmeticBreakdown: [
              'Both ket-side (i)(-0.8i) = +0.8 and bra-side (+0.8i)(-i) = +0.8 agree identically',
              'Bracket norm: ⟨ψ₁|ψ₁⟩ = 0.36 + 0.64 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = 0.6|00\\rangle + 0.8|01\\rangle, \\quad \\langle\\psi_1| = 0.6\\langle 00| + 0.8\\langle 01|',
            probabilityVerificationLatex: '0.6^2 + 0.8^2 = 1.00',
            traceTokens: [
              { tokenId: 'd17t1-adj', label: 'Dual Rule ⟨ψ₀|U₁†', latex: '\\langle\\psi_1| = \\langle\\psi_0|U_1^\\dagger', role: 'operator' },
              { tokenId: 'd17t1-l1', label: 'Layer 1 Ket |ψ₁⟩', latex: '0.6|00\\rangle + 0.8|01\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Entangling CNOT₁→₀ Gate Producing Bell-Type Ket',
            gateName: 'CNOT₁→₀ Gate U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad \\langle\\psi_2| = \\langle\\psi_1|U_2^\\dagger',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.6,\\; \\psi_{2,1} = 0,\\; \\psi_{2,2} = 0,\\; \\psi_{2,3} = 0.8',
              '\\langle\\psi_2| = 0.6\\langle 00| + 0.8\\langle 11|',
            ],
            arithmeticBreakdown: [
              'Since U₂ is real symmetric, U₂† = U₂ and maps |01⟩ → |11⟩ (and ⟨01| → ⟨11|)',
              'Bracket check: ⟨ψ₂|ψ₂⟩ = 0.36 + 0.64 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = 0.6|00\\rangle + 0.8|11\\rangle, \\quad \\langle\\psi_2| = 0.6\\langle 00| + 0.8\\langle 11|',
            probabilityVerificationLatex: '0.6^2 + 0.8^2 = 1.00',
            traceTokens: [
              { tokenId: 'd17t1-l1', label: 'Input |ψ₁⟩', latex: '[0.6, 0.8, 0, 0]^T', role: 'input' },
              { tokenId: 'd17t1-l2', label: 'Entangled |ψ₂⟩', latex: '0.6|00\\rangle + 0.8|11\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Complex Phase Injection U₃ = diag(1, 1, 1, -i)',
            gateName: 'Controlled-S† Gate U₃',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle,\\quad \\langle\\psi_3| = \\langle\\psi_2|U_3^\\dagger',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.6,\\quad \\psi_{3,3} = (-i)(0.8) = -0.8i',
              '\\langle\\psi_3| = 0.6\\langle 00| + 0.8i\\langle 11| \\;(\\text{since } (-0.8i)^* = +0.8i)',
            ],
            arithmeticBreakdown: [
              'Ket carries -0.8i|11⟩ while dual bra carries +0.8i⟨11|',
              'Inner product ⟨ψ₃|ψ₃⟩ = (0.6)(0.6) + (+0.8i)(-0.8i) = 0.36 + 0.64 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = 0.6|00\\rangle - 0.8i|11\\rangle, \\quad \\langle\\psi_3| = 0.6\\langle 00| + 0.8i\\langle 11|',
            probabilityVerificationLatex: '|0.6|^2 + |-0.8i|^2 = 1.00',
            traceTokens: [
              { tokenId: 'd17t1-l2', label: 'Input |ψ₂⟩', latex: '0.6|00\\rangle + 0.8|11\\rangle', role: 'input' },
              { tokenId: 'd17t1-l3', label: 'Phased |ψ₃⟩', latex: '0.6|00\\rangle - 0.8i|11\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Walsh-Hadamard Interference U₄ = H ⊗ H on Complex Ket & Bra',
            gateName: 'Walsh-Hadamard H⊗H',
            matrixLatex:
              'U_4 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (H\\otimes H)|\\psi_3\\rangle,\\quad \\langle\\psi_4| = \\langle\\psi_3|(H\\otimes H)^\\dagger',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5(0.6 - 0.8i) = 0.3 - 0.4i,\\quad \\psi_{4,1} = 0.5(0.6 + 0.8i) = 0.3 + 0.4i',
              '\\psi_{4,2} = 0.5(0.6 + 0.8i) = 0.3 + 0.4i,\\quad \\psi_{4,3} = 0.5(0.6 - 0.8i) = 0.3 - 0.4i',
            ],
            arithmeticBreakdown: [
              'Dual bra conjugates every entry: ⟨ψ₄| = [0.3+0.4i, 0.3-0.4i, 0.3-0.4i, 0.3+0.4i]',
              'Each Born probability is (0.3² + 0.4²) = 0.25 → total ⟨ψ₄|ψ₄⟩ = 1.00',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.3-0.4i \\\\ 0.3+0.4i \\\\ 0.3+0.4i \\\\ 0.3-0.4i \\end{bmatrix}, \\quad \\langle\\psi_4| = [0.3+0.4i,\\, 0.3-0.4i,\\, 0.3-0.4i,\\, 0.3+0.4i]',
            probabilityVerificationLatex: '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd17t1-l3', label: 'Input |ψ₃⟩', latex: '0.6|00\\rangle - 0.8i|11\\rangle', role: 'input' },
              { tokenId: 'd17t1-l4', label: 'Final Ket & Bra', latex: '|\\psi_4\\rangle \\leftrightarrow \\langle\\psi_4|', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = (0.3-0.4i)(|00\\rangle+|11\\rangle) + (0.3+0.4i)(|01\\rangle+|10\\rangle), \\quad \\langle\\psi_4|\\psi_4\\rangle = 1.00',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector([0.6, -0.8j, 0.0, 0.0])
U1 = Operator(np.diag([1, 1j, 1, 1]))
U2 = Operator([[1,0,0,0],[0,0,0,1],[0,0,1,0],[0,1,0,0]])
U3 = Operator(np.diag([1, 1, 1, -1j]))
U4 = Operator(0.5 * np.array([[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]]))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

bra4 = psi4.data.conj()
print("Ket |psi4>:", np.round(psi4.data, 4))
print("Bra <psi4|:", np.round(bra4, 4))
print("<psi4|psi4>:", np.round(bra4 @ psi4.data, 4))
print("Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Ket |psi4>: [0.3-0.4j 0.3+0.4j 0.3+0.4j 0.3-0.4j]
Bra <psi4|: [0.3+0.4j 0.3-0.4j 0.3-0.4j 0.3+0.4j]
<psi4|psi4>: (1+0j)
Probabilities: [0.25 0.25 0.25 0.25]`,
      },
      useCase: {
        title: 'Symbolic Ket/Bra Manipulation & Statevector Conjugation in Qiskit / QuTiP',
        libraryMapping:
          'In Qiskit, `psi.data` is the column ket |ψ⟩ and `psi.conjugate().data` (or `psi.draw("latex")`) yields the dual bra ⟨ψ|; QuTiP explicitly distinguishes `Qobj(type="ket")` and `psi.dag()` (`type="bra"`).',
        algorithmicRole:
          'Forms the notational foundation for every Phase 3–6 quantum derivation: expectation values, outer-product projectors, density matrices, and Kraus operators.',
        classicalAnalogy:
          'Mirrors contravariant column vectors versus covariant dual row functionals in differential geometry and tensor calculus.',
      },
      recap: [
        'A ket |ψ⟩ is a column vector in ℂ^(2^n); its dual bra ⟨ψ| = |ψ⟩† is the complex-conjugated row vector.',
        'Taking the dagger (†) is anti-linear: (c|ψ⟩)† = c*⟨ψ|.',
        'When a ket evolves as |ψ′⟩ = U|ψ⟩, its bra evolves as ⟨ψ′| = ⟨ψ|U†.',
        'Pairing a bra and ket ⟨ψ|ψ⟩ always yields the real squared norm ∑|c_k|² = 1.',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 1.5708,
        defaultPhi: -0.9273,
        defaultRadius: 1.0,
        caption: 'Ket Amplitude (0.3 − 0.4i) vs. Conjugate Dual Bra Mirror (0.3 + 0.4i) on the Argand Plane',
      },
    },
    {
      id: 'd17-t2',
      dayNumber: 17,
      topicNumber: 2,
      title: 'Inner Product ⟨φ|ψ⟩ & State Normalization Condition',
      subtitle:
        'Dirac bracket ⟨φ|ψ⟩ = ∑ φ_k* ψ_k, normalization constant 𝒩 = √⟨ψ̃|ψ̃⟩, Born probability |⟨x|ψ⟩|², and unit-overlap state steering',
      definition: {
        intuition:
          'Closing a bra ⟨φ| against a ket |ψ⟩ forms a "bra-c-ket" ⟨φ|ψ⟩ ∈ ℂ—the Dirac inner product. For any physical quantum state, the self-bracket must satisfy the State Normalization Condition ⟨ψ|ψ⟩ = ∑ |c_k|² = 1. Whenever an unnormalized raw ket |ψ̃⟩ arises from post-selection or linear superposition, we divide it by its normalization constant 𝒩 = √⟨ψ̃|ψ̃⟩ to restore unit total probability.',
        formalLatex:
          '\\langle\\phi|\\psi\\rangle = \\sum_{k=0}^{2^n-1} \\phi_k^* \\psi_k, \\qquad |\\psi\\rangle = \\frac{|\\tilde{\\psi}\\rangle}{\\sqrt{\\langle\\tilde{\\psi}|\\tilde{\\psi}\\rangle}} \\implies \\langle\\psi|\\psi\\rangle = 1',
        keyTerms: [
          {
            term: 'Dirac Bracket ⟨φ|ψ⟩ (Probability Amplitude)',
            traceId: 'd17t2-brac',
            description:
              'Complex scalar transition amplitude from state |ψ⟩ to target state |φ⟩; Born probability is |⟨φ|ψ⟩|².',
          },
          {
            term: 'Normalization Constant 𝒩 = √⟨ψ̃|ψ̃⟩',
            traceId: 'd17t2-norm',
            description:
              'Rescales any non-zero raw ket onto the unit sphere of Hilbert space so total probability equals 1.',
          },
          {
            term: 'Unit Overlap Condition |⟨φ|ψ⟩| = 1',
            traceId: 'd17t2-unit',
            description:
              'Achieved iff |ψ⟩ = e^(iγ)|φ⟩—meaning the circuit has steered the state to the exact target state |φ⟩.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Every time a qubit is measured or a quantum amplitude is estimated, the normalization condition ⟨ψ|ψ⟩ = 1 guarantees that probabilities sum to 100%, while ⟨φ|ψ⟩ directly measures how close a circuit’s output |ψ⟩ is to a desired target state |φ⟩ (e.g., an exact molecular ground state or a quantum classifier label state).',
        quantumDomains: [
          'Post-Measurement State Renormalization P_k|ψ⟩ / √⟨ψ|P_k|ψ⟩',
          'State Preparation Fidelity Optimization (Maximizing |⟨φ_target|U(θ)|0⟩|² → 1)',
          'Transition Amplitudes ⟨f|e^(-iHt)|i⟩ in Quantum Scattering & Dynamics',
        ],
        coreIdentityLatex:
          '|\\tilde{\\psi}_0\\rangle = 5|00\\rangle + 12i|10\\rangle \\implies \\mathcal{N} = \\sqrt{5^2 + |12i|^2} = \\sqrt{169} = 13 \\implies |\\psi_0\\rangle = \\tfrac{5}{13}|00\\rangle + \\tfrac{12i}{13}|10\\rangle',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\langle\\phi|\\psi_0\\rangle = \\left(\\tfrac{12}{13}\\langle 00| - \\tfrac{5i}{13}\\langle 10|\\right)\\left(\\tfrac{5}{13}|00\\rangle + \\tfrac{12i}{13}|10\\rangle\\right) = \\frac{60 + 60}{169} = \\frac{120}{169}',
        steps: [
          {
            stepNumber: 1,
            title: 'Normalize Raw 5-12-13 Complex Ket |ψ̃₀⟩ = 5|00⟩ + 12i|10⟩',
            formulaLatex:
              '\\langle\\tilde{\\psi}_0|\\tilde{\\psi}_0\\rangle = 5^2 + |12i|^2 = 25 + 144 = 169 \\implies \\mathcal{N} = 13,\\; |\\psi_0\\rangle = [\\tfrac{5}{13}, 0, \\tfrac{12i}{13}, 0]^T',
            explanation:
              'The 5-12-13 Pythagorean triple gives exact rational fractions over 13 with 25/169 + 144/169 = 1.',
            traceIds: ['d17t2-norm'],
          },
          {
            stepNumber: 2,
            title: 'Evaluate Initial Dirac Inner Product ⟨φ|ψ₀⟩ With Target |φ⟩ = (12/13)|00⟩ + (5i/13)|10⟩',
            formulaLatex:
              '\\langle\\phi|\\psi_0\\rangle = \\frac{12}{13}\\cdot\\frac{5}{13} + \\left(-\\frac{5i}{13}\\right)\\left(\\frac{12i}{13}\\right) = \\frac{60}{169} + \\frac{60}{169} = \\frac{120}{169} \\approx 0.7101',
            explanation:
              'Because (-i)(i) = +1, both terms add constructively to give initial fidelity (120/169)² ≈ 0.5042.',
            traceIds: ['d17t2-brac'],
          },
          {
            stepNumber: 3,
            title: 'Steer |ψ₀⟩ to Exact Target |φ⟩ Across 4 Layers Achieving ⟨φ|ψ₄⟩ = 1.0000',
            formulaLatex:
              '\\langle\\phi|\\psi_0\\rangle = \\frac{120}{169} \\xrightarrow{U_1} \\frac{60-60i}{169} \\xrightarrow{U_2} \\frac{12}{13} \\xrightarrow{U_3} \\frac{144-25i}{169} \\xrightarrow{U_4} \\frac{144+25}{169} = 1.0000',
            explanation:
              'Demonstrates exact unitary steering from 50.42% fidelity all the way to 100.00% unit overlap!',
            traceIds: ['d17t2-unit', 'd17t2-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Exact 5-12-13 State Steering: Normalizing |ψ̃₀⟩ and Driving Dirac Inner Product ⟨φ|ψ_m⟩ → 1.0000',
        scenarioDescription:
          'Normalize the raw state |ψ̃₀⟩ = 5|00⟩ + 12i|10⟩ (𝒩 = 13) and steer it onto the target state |φ⟩ = (12/13)|00⟩ + (5i/13)|10⟩ through 4 exact unitary layers: Layer 1 removes the phase on |10⟩ via U₁ = diag(1, 1, -i, 1); Layer 2 collapses onto |00⟩ via a 5-12-13 Householder reflection U₂; Layer 3 rotates to [(12/13), 0, (5/13), 0]ᵀ via Givens gate U₃; and Layer 4 injects +i onto |10⟩ via U₄ = diag(1, 1, i, 1), reaching ⟨φ|ψ₄⟩ = 1.0000!',
        initialStateLatex:
          '|\\psi_0\\rangle = \\frac{1}{13}\\begin{bmatrix} 5 \\\\ 0 \\\\ 12i \\\\ 0 \\end{bmatrix}, \\qquad |\\phi\\rangle = \\frac{1}{13}\\begin{bmatrix} 12 \\\\ 0 \\\\ 5i \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd17t2-v1',
            symbol: '|\\tilde{\\psi}_0\\rangle = 5|00\\rangle + 12i|10\\rangle,\\; |\\phi\\rangle = \\frac{12}{13}|00\\rangle + \\frac{5i}{13}|10\\rangle',
            latex: '\\mathcal{N} = \\sqrt{5^2 + 12^2} = 13',
            valueDisplay: '5-12-13 Raw Ket & Target State',
            tag: 'User-Defined',
            explanation: 'Distinct Pythagorean triple (5, 12, 13) never used in earlier topics.',
          },
          {
            id: 'd17t2-v2',
            symbol: '\\langle\\psi|\\psi\\rangle = 1,\\quad |\\langle\\phi|\\psi\\rangle|^2 \\in [0, 1]',
            latex: '\\left(\\frac{5}{13}\\right)^2 + \\left(\\frac{12}{13}\\right)^2 = \\frac{25+144}{169} = 1',
            valueDisplay: 'Dirac Normalization Axiom',
            tag: 'Constant',
            explanation: 'Guarantees valid probability amplitudes at every layer.',
          },
          {
            id: 'd17t2-v3',
            symbol: '\\langle\\phi|\\psi_4\\rangle = 1.0000',
            latex: '|\\psi_4\\rangle = |\\phi\\rangle = [0.9231,\\, 0,\\, 0.3846i,\\, 0]^T',
            valueDisplay: '100% Exact Target Overlap Achieved',
            tag: 'Formula-Defined',
            explanation: 'Exact fraction 169/169 = 1.0000 verified against Qiskit Statevector.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — De-Phasing Gate U₁ = diag(1, 1, -i, 1)',
            gateName: 'De-Phase Gate U₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -i & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle,\\quad \\langle\\phi|\\psi_1\\rangle = \\sum_{k=0}^{3} \\phi_k^* \\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = \\tfrac{5}{13},\\quad \\psi_{1,2} = (-i)(\\tfrac{12i}{13}) = \\tfrac{12}{13}',
              '\\langle\\phi|\\psi_1\\rangle = (\\tfrac{12}{13})(\\tfrac{5}{13}) + (-\\tfrac{5i}{13})(\\tfrac{12}{13}) = \\tfrac{60 - 60i}{169}',
            ],
            arithmeticBreakdown: [
              'Rotates |10⟩ amplitude onto positive real 12/13 ≈ 0.9231',
              'Norm check: (5/13)² + (12/13)² = 169/169 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{13}\\begin{bmatrix} 5 \\\\ 0 \\\\ 12 \\\\ 0 \\end{bmatrix}, \\quad \\langle\\phi|\\psi_1\\rangle = \\frac{60-60i}{169}',
            probabilityVerificationLatex: '\\frac{25}{169} + \\frac{144}{169} = 1.00',
            traceTokens: [
              { tokenId: 'd17t2-norm', label: 'Normalized 1/13', latex: '\\mathcal{N}=13', role: 'input' },
              { tokenId: 'd17t2-l1', label: 'Real |ψ₁⟩', latex: '[5/13, 0, 12/13, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — 5-12-13 Householder Reset Reflection U₂ Onto |00⟩',
            gateName: 'Householder Reset U₂',
            matrixLatex:
              'U_2 = \\frac{1}{13}\\begin{bmatrix} 5 & 0 & 12 & 0 \\\\ 0 & 13 & 0 & 0 \\\\ 12 & 0 & -5 & 0 \\\\ 0 & 0 & 0 & 13 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3} (U_2)_{j,k}\\,\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = \\frac{5}{13}\\cdot\\frac{5}{13} + \\frac{12}{13}\\cdot\\frac{12}{13} = \\frac{25+144}{169} = 1.0',
              '\\psi_{2,2} = \\frac{12}{13}\\cdot\\frac{5}{13} - \\frac{5}{13}\\cdot\\frac{12}{13} = \\frac{60-60}{169} = 0',
              '\\langle\\phi|\\psi_2\\rangle = \\frac{12}{13} \\approx 0.9231',
            ],
            arithmeticBreakdown: [
              'Exact destructive cancellation collapses the state cleanly to |00⟩',
              'Overlap with |φ⟩ surges to 12/13 ≈ 0.9231 (Fidelity = 144/169 ≈ 85.21%)',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix} = |00\\rangle, \\quad \\langle\\phi|\\psi_2\\rangle = \\frac{12}{13}',
            probabilityVerificationLatex: '|1.0|^2 = 1.00',
            traceTokens: [
              { tokenId: 'd17t2-l1', label: 'Input |ψ₁⟩', latex: '[5/13, 0, 12/13, 0]^T', role: 'input' },
              { tokenId: 'd17t2-l2', label: 'Reset |00⟩', latex: '[1, 0, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — 5-12-13 Target Amplitude Rotation U₃',
            gateName: 'Givens Target U₃',
            matrixLatex:
              'U_3 = \\frac{1}{13}\\begin{bmatrix} 12 & 0 & -5 & 0 \\\\ 0 & 13 & 0 & 0 \\\\ 5 & 0 & 12 & 0 \\\\ 0 & 0 & 0 & 13 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle,\\quad \\psi_{3,j} = \\sum_{k=0}^{3} (U_3)_{j,k}\\,\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (\\tfrac{12}{13})(1) = \\tfrac{12}{13},\\quad \\psi_{3,2} = (\\tfrac{5}{13})(1) = \\tfrac{5}{13}',
              '\\langle\\phi|\\psi_3\\rangle = \\frac{144}{169} + \\left(-\\frac{5i}{13}\\right)\\left(\\frac{5}{13}\\right) = \\frac{144 - 25i}{169}',
            ],
            arithmeticBreakdown: [
              'Matches exact target magnitudes |12/13| and |5/13|; only the +i relative phase on |10⟩ remains',
              'Norm check: (144 + 25)/169 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{13}\\begin{bmatrix} 12 \\\\ 0 \\\\ 5 \\\\ 0 \\end{bmatrix}, \\quad \\langle\\phi|\\psi_3\\rangle = \\frac{144-25i}{169}',
            probabilityVerificationLatex: '\\frac{144}{169} + \\frac{25}{169} = 1.00',
            traceTokens: [
              { tokenId: 'd17t2-l2', label: 'Input |00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd17t2-l3', label: 'Magnitude-Matched |ψ₃⟩', latex: '[12/13, 0, 5/13, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Phase Locking Gate U₄ = diag(1, 1, i, 1) Achieving ⟨φ|ψ₄⟩ = 1',
            gateName: 'Phase Lock U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\quad \\langle\\phi|\\psi_4\\rangle = \\sum_{k=0}^{3} \\phi_k^* \\psi_{4,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = \\tfrac{12}{13},\\quad \\psi_{4,2} = (i)(\\tfrac{5}{13}) = \\tfrac{5i}{13}',
              '\\langle\\phi|\\psi_4\\rangle = (\\tfrac{12}{13})(\\tfrac{12}{13}) + (-\\tfrac{5i}{13})(\\tfrac{5i}{13}) = \\frac{144 + 25}{169} = 1.0000',
            ],
            arithmeticBreakdown: [
              '(-5i/13)(5i/13) = -25i²/169 = +25/169 locks the phase to achieve 169/169 = 1.0000 exact overlap!',
              'Final probabilities: P(00) = 144/169 ≈ 0.8521, P(10) = 25/169 ≈ 0.1479',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{13}\\begin{bmatrix} 12 \\\\ 0 \\\\ 5i \\\\ 0 \\end{bmatrix} = |\\phi\\rangle, \\quad \\langle\\phi|\\psi_4\\rangle = 1.0000',
            probabilityVerificationLatex: '\\frac{144}{169} + \\frac{25}{169} = 1.0000',
            traceTokens: [
              { tokenId: 'd17t2-unit', label: 'Unit Overlap ⟨φ|ψ₄⟩ = 1', latex: '\\langle\\phi|\\psi_4\\rangle = 1', role: 'intermediate' },
              { tokenId: 'd17t2-l4', label: 'Target Reached |φ⟩', latex: '[12/13, 0, 5i/13, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\tilde{\\psi}_0\\rangle \\xrightarrow{\\div 13} |\\psi_0\\rangle \\xrightarrow{U_4 U_3 U_2 U_1} |\\phi\\rangle, \\qquad \\langle\\phi|\\psi_4\\rangle = 1.0000',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

raw_psi0 = np.array([5.0, 0.0, 12.0j, 0.0])
N = np.linalg.norm(raw_psi0)
psi0 = Statevector(raw_psi0 / N)
phi = Statevector([12/13, 0.0, 5j/13, 0.0])

U1 = Operator(np.diag([1, 1, -1j, 1]))
U2 = Operator(np.array([[5,0,12,0],[0,13,0,0],[12,0,-5,0],[0,0,0,13]]) / 13.0)
U3 = Operator(np.array([[12,0,-5,0],[0,13,0,0],[5,0,12,0],[0,0,0,13]]) / 13.0)
U4 = Operator(np.diag([1, 1, 1j, 1]))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Normalization N:", N)
print("Overlaps <phi|psi_m>:", [np.round(phi.inner(s), 4) for s in [psi0, psi1, psi2, psi3, psi4]])
print("Final Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Normalization N: 13.0
Overlaps <phi|psi_m>: [(0.7101+0j), (0.355-0.355j), (0.9231+0j), (0.8521-0.1479j), (1+0j)]
Final Probabilities: [0.8521 0.     0.1479 0.    ]`,
      },
      useCase: {
        title: 'Quantum State Fidelity & Post-Selection Renormalization in Qiskit / PennyLane',
        libraryMapping:
          'Qiskit `state_fidelity(phi, psi)` evaluates |⟨φ|ψ⟩|² directly and `Statevector.is_valid()` verifies the normalization condition ⟨ψ|ψ⟩ = 1 within floating-point tolerance.',
        algorithmicRole:
          'Controls quantum state preparation benchmarks, variational circuit fidelity loss functions (1 − |⟨φ|ψ(θ)⟩|²), and measurement collapse renormalization.',
        classicalAnalogy:
          'Analogous to L2-normalizing embedding vectors onto the unit hypersphere before computing cosine similarity in vector databases.',
      },
      recap: [
        'Closing bra ⟨φ| with ket |ψ⟩ produces the complex scalar inner product ⟨φ|ψ⟩ = ∑ φ_k* ψ_k.',
        'Every valid quantum state obeys the normalization condition ⟨ψ|ψ⟩ = 1.',
        'Unnormalized states |ψ̃⟩ are normalized by dividing by 𝒩 = √⟨ψ̃|ψ̃⟩.',
        'Unit overlap |⟨φ|ψ⟩| = 1 holds iff |ψ⟩ equals |φ⟩ up to a global phase.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.7896,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption: '5-12-13 Target State |φ⟩ = (12/13)|00⟩ + (5i/13)|10⟩ Steered to Exact Fidelity 1.0000',
      },
    },
    {
      id: 'd17-t3',
      dayNumber: 17,
      topicNumber: 3,
      title: 'Outer Product |ψ⟩⟨φ| & Rank-1 Operator Construction',
      subtitle:
        'Multiplying column ket by row bra to build 2ⁿ×2ⁿ rank-1 matrices, pure-state projectors |u⟩⟨u|, Householder reflectors I − 2|u⟩⟨u|, and Dirac operator synthesis',
      definition: {
        intuition:
          'While ⟨φ|ψ⟩ (bra on left, ket on right) collapses two vectors into a 1×1 scalar, reversing the order to |ψ⟩⟨φ| (ket on left, bra on right) multiplies a 2ⁿ×1 column vector by a 1×2ⁿ row vector to construct a full 2ⁿ×2ⁿ matrix of Rank 1! Its action on any third vector |x⟩ is instant and intuitive: (|ψ⟩⟨φ|)|x⟩ = |ψ⟩(⟨φ|x⟩) = (⟨φ|x⟩)|ψ⟩—it measures the overlap with |φ⟩ and outputs that scalar multiple of |ψ⟩.',
        formalLatex:
          '(|\\psi\\rangle\\langle\\phi|)_{j,k} = \\psi_j \\phi_k^*, \\qquad (|\\psi\\rangle\\langle\\phi|)|x\\rangle = \\langle\\phi|x\\rangle\\,|\\psi\\rangle, \\qquad \\operatorname{rank}(|\\psi\\rangle\\langle\\phi|) = 1',
        keyTerms: [
          {
            term: 'Rank-1 Outer Product Matrix |ψ⟩⟨φ|',
            traceId: 'd17t3-out',
            description:
              'Every column is a scalar multiple of |ψ⟩, so the matrix has rank 1 and trace Tr(|ψ⟩⟨φ|) = ⟨φ|ψ⟩.',
          },
          {
            term: 'Pure-State Projector P_u = |u⟩⟨u|',
            traceId: 'd17t3-proj',
            description:
              'Hermitian idempotent rank-1 matrix (P_u² = |u⟩⟨u|u⟩⟨u| = |u⟩⟨u| = P_u) with trace 1—also the density matrix ρ = |u⟩⟨u|!',
          },
          {
            term: 'Grover / Householder Reflection I − 2|u⟩⟨u|',
            traceId: 'd17t3-grov',
            description:
              'Any normalized outer product |u⟩⟨u| constructs a unitary reflection with (I − 2|u⟩⟨u|)² = I − 4|u⟩⟨u| + 4|u⟩⟨u| = I.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Outer products are the LEGO bricks of quantum operators! Every quantum gate (like SWAP = |00⟩⟨00| + |10⟩⟨01| + |01⟩⟨10| + |11⟩⟨11|), every Grover oracle (I − 2|w⟩⟨w|) and diffusion operator (2|s⟩⟨s| − I), and every pure-state density matrix (ρ = |ψ⟩⟨ψ|) is written and manipulated directly as a sum of Rank-1 outer products!',
        quantumDomains: [
          'Grover’s Phase Oracle (I − 2|w⟩⟨w|) & Diffusion Operator (2|s⟩⟨s| − I)',
          'Pure-State Density Matrices ρ = |ψ⟩⟨ψ| & Mixed-State Ensembles ∑ p_k |ψ_k⟩⟨ψ_k|',
          'Building Transition Operators |j⟩⟨k| and Pauli Gates (X = |0⟩⟨1| + |1⟩⟨0|)',
        ],
        coreIdentityLatex:
          '\\operatorname{Tr}(|\\psi\\rangle\\langle\\phi|) = \\langle\\phi|\\psi\\rangle, \\qquad (I - 2|u\\rangle\\langle u|)^2 = I - 4|u\\rangle\\langle u| + 4|u\\rangle\\underbrace{\\langle u|u\\rangle}_{1}\\langle u| = I',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '|u\\rangle = \\begin{bmatrix}0.6\\\\0.8\\\\0\\\\0\\end{bmatrix} \\implies |u\\rangle\\langle u| = \\begin{bmatrix}0.36&0.48&0&0\\\\0.48&0.64&0&0\\\\0&0&0&0\\\\0&0&0&0\\end{bmatrix} \\implies I_4 - 2|u\\rangle\\langle u| = \\begin{bmatrix}0.28&-0.96&0&0\\\\-0.96&-0.28&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute the 4×4 Rank-1 Outer Product Matrix P_u = |u⟩⟨u|',
            formulaLatex:
              '(|u\\rangle\\langle u|)_{j,k} = u_j u_k^* \\implies P_{00}=0.36,\\; P_{01}=P_{10}=0.48,\\; P_{11}=0.64,\\; \\operatorname{Tr}(P_u) = 1.00',
            explanation:
              'Notice Row 1 = (4/3)·Row 0, confirming Rank(P_u) = 1 and P_u² = P_u.',
            traceIds: ['d17t3-out', 'd17t3-proj'],
          },
          {
            stepNumber: 2,
            title: 'Build Unitary Householder Reflector U₁ = I₄ − 2|u⟩⟨u| and Apply Directly in Dirac Form',
            formulaLatex:
              'U_1|00\\rangle = (I_4 - 2|u\\rangle\\langle u|)|00\\rangle = |00\\rangle - 2(0.6)|u\\rangle = [1,0,0,0]^T - [0.72, 0.96, 0, 0]^T = [0.28, -0.96, 0, 0]^T',
            explanation:
              'Outer-product Dirac arithmetic computes U₁|00⟩ in one line without even writing the 4×4 matrix!',
            traceIds: ['d17t3-grov', 'd17t3-l1'],
          },
          {
            stepNumber: 3,
            title: 'Compose Outer-Product Oracle U₂ = I₄ − 2|01⟩⟨01| and Grover Diffusion U₃ = 2|u⟩⟨u| − I₄',
            formulaLatex:
              'U_3 U_2 |\\psi_1\\rangle = (2|u\\rangle\\langle u| - I_4)[0.28, 0.96, 0, 0]^T = [0.8432, 0.5376, 0, 0]^T',
            explanation:
              'Grover-style pair of outer-product reflections amplifies amplitude coherently while preserving exact unit norm.',
            traceIds: ['d17t3-grov', 'd17t3-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Outer-Product Operator Circuit: Householder I−2|u⟩⟨u|, Rank-1 Oracle I−2|01⟩⟨01|, Diffusion 2|u⟩⟨u|−I & Transition-Sum SWAP',
        scenarioDescription:
          'Define normalized ket |u⟩ = 0.6|00⟩ + 0.8|01⟩ and its Rank-1 outer product |u⟩⟨u|. Starting from |ψ₀⟩ = |00⟩, Layer 1 applies the outer-product reflection U₁ = I₄ − 2|u⟩⟨u|; Layer 2 applies the rank-1 target oracle U₂ = I₄ − 2|01⟩⟨01|; Layer 3 applies the Grover-type diffusion operator U₃ = 2|u⟩⟨u| − I₄; and Layer 4 applies the transition-outer-product sum U₄ = |00⟩⟨00| + |10⟩⟨01| + |01⟩⟨10| + |11⟩⟨11| (SWAP).',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad |u\\rangle\\langle u| = \\begin{bmatrix}0.36&0.48&0&0\\\\0.48&0.64&0&0\\\\0&0&0&0\\\\0&0&0&0\\end{bmatrix}',
        taggedValues: [
          {
            id: 'd17t3-v1',
            symbol: '|u\\rangle = [0.6, 0.8, 0, 0]^T,\\; P_u = |u\\rangle\\langle u|',
            latex: '\\operatorname{rank}(|u\\rangle\\langle u|) = 1,\\quad \\operatorname{Tr}(|u\\rangle\\langle u|) = 1',
            valueDisplay: 'Rank-1 Outer Product Generator',
            tag: 'User-Defined',
            explanation: 'Single unit vector whose outer product generates both Layers 1 and 3.',
          },
          {
            id: 'd17t3-v2',
            symbol: '(I - 2|u\\rangle\\langle u|)^2 = I_4,\\; (|01\\rangle\\langle 01|)^2 = |01\\rangle\\langle 01|',
            latex: '\\text{SWAP} = |00\\rangle\\langle 00| + |10\\rangle\\langle 01| + |01\\rangle\\langle 10| + |11\\rangle\\langle 11|',
            valueDisplay: 'Outer-Product Reflection & Transition Laws',
            tag: 'Constant',
            explanation: 'Fundamental Dirac identities turning rank-1 pieces into full rank-4 unitaries.',
          },
          {
            id: 'd17t3-v3',
            symbol: '|\\psi_4\\rangle = [0.8432, 0, 0.5376, 0]^T',
            latex: '0.8432^2 + 0.5376^2 = 0.710986 + 0.289014 = 1.000000',
            valueDisplay: 'Exact 4-Layer Amplified Output',
            tag: 'Formula-Defined',
            explanation: 'Exact 4-decimal verification of pure outer-product circuit evolution.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Outer-Product Householder Reflection U₁ = I₄ − 2|u⟩⟨u|',
            gateName: 'Reflector I−2|u⟩⟨u|',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.28 & -0.96 & 0 & 0 \\\\ -0.96 & -0.28 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (I_4 - 2|u\\rangle\\langle u|)|\\psi_0\\rangle = |\\psi_0\\rangle - 2\\langle u|\\psi_0\\rangle|u\\rangle',
            substitutionStepsLatex: [
              '\\langle u|\\psi_0\\rangle = 0.6 \\implies 2\\langle u|\\psi_0\\rangle|u\\rangle = 1.2[0.6, 0.8, 0, 0]^T = [0.72, 0.96, 0, 0]^T',
              '|\\psi_1\\rangle = [1, 0, 0, 0]^T - [0.72, 0.96, 0, 0]^T = [0.28, -0.96, 0, 0]^T',
            ],
            arithmeticBreakdown: [
              'Transfers 92.16% of probability into |01⟩ (-0.96² = 0.9216) using one rank-1 reflection',
              'Unit norm check: 0.28² + (-0.96)² = 0.0784 + 0.9216 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.28 \\\\ -0.96 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.0784 + 0.9216 = 1.0000',
            traceTokens: [
              { tokenId: 'd17t3-grov', label: 'I − 2|u⟩⟨u|', latex: 'I_4 - 2|u\\rangle\\langle u|', role: 'operator' },
              { tokenId: 'd17t3-l1', label: 'Reflected |ψ₁⟩', latex: '[0.28, -0.96, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Rank-1 Oracle Phase Flip U₂ = I₄ − 2|01⟩⟨01|',
            gateName: 'Oracle I−2|01⟩⟨01|',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (I_4 - 2|01\\rangle\\langle 01|)|\\psi_1\\rangle = |\\psi_1\\rangle - 2\\langle 01|\\psi_1\\rangle|01\\rangle',
            substitutionStepsLatex: [
              '\\langle 01|\\psi_1\\rangle = -0.96 \\implies -2(-0.96)|01\\rangle = +1.92|01\\rangle',
              '\\psi_{2,1} = -0.96 + 1.92 = +0.96,\\quad \\psi_{2,0} = 0.28',
            ],
            arithmeticBreakdown: [
              'Rank-1 projector |01⟩⟨01| isolates and flips only the sign of |01⟩',
              'Norm remains 0.0784 + 0.9216 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.28 \\\\ 0.96 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.28^2 + 0.96^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd17t3-l1', label: 'Input |ψ₁⟩', latex: '[0.28, -0.96, 0, 0]^T', role: 'input' },
              { tokenId: 'd17t3-l2', label: 'Oracle Output |ψ₂⟩', latex: '[0.28, 0.96, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Grover Diffusion Operator U₃ = 2|u⟩⟨u| − I₄',
            gateName: 'Diffusion 2|u⟩⟨u|−I',
            matrixLatex:
              'U_3 = \\begin{bmatrix} -0.28 & 0.96 & 0 & 0 \\\\ 0.96 & 0.28 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (2|u\\rangle\\langle u| - I_4)|\\psi_2\\rangle = 2\\langle u|\\psi_2\\rangle|u\\rangle - |\\psi_2\\rangle',
            substitutionStepsLatex: [
              '\\langle u|\\psi_2\\rangle = (0.6)(0.28) + (0.8)(0.96) = 0.168 + 0.768 = 0.936',
              '\\psi_{3,0} = 2(0.936)(0.6) - 0.28 = 1.1232 - 0.28 = 0.8432',
              '\\psi_{3,1} = 2(0.936)(0.8) - 0.96 = 1.4976 - 0.96 = 0.5376',
            ],
            arithmeticBreakdown: [
              'Direct Dirac evaluation 2(0.936)|u⟩ − |ψ₂⟩ matches matrix multiplication (-0.28)(0.28) + (0.96)(0.96) = 0.8432 identically!',
              'Norm² check: 0.8432² + 0.5376² = 0.71098624 + 0.28901376 = 1.00000000',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.8432 \\\\ 0.5376 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.8432^2 + 0.5376^2 = 0.7110 + 0.2890 = 1.0000',
            traceTokens: [
              { tokenId: 'd17t3-l2', label: 'Input |ψ₂⟩', latex: '[0.28, 0.96, 0, 0]^T', role: 'input' },
              { tokenId: 'd17t3-l3', label: 'Diffused |ψ₃⟩', latex: '[0.8432, 0.5376, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Transition Outer-Product Sum U₄ = |00⟩⟨00| + |10⟩⟨01| + |01⟩⟨10| + |11⟩⟨11|',
            gateName: 'Transition Sum SWAP',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (|00\\rangle\\langle 00| + |10\\rangle\\langle 01| + |01\\rangle\\langle 10| + |11\\rangle\\langle 11|)|\\psi_3\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = \\langle 00|\\psi_3\\rangle = 0.8432,\\quad \\psi_{4,1} = \\langle 10|\\psi_3\\rangle = 0',
              '\\psi_{4,2} = \\langle 01|\\psi_3\\rangle = 0.5376,\\quad \\psi_{4,3} = \\langle 11|\\psi_3\\rangle = 0',
            ],
            arithmeticBreakdown: [
              'Term |10⟩⟨01| catches amplitude 0.5376 from |01⟩ and emits it into |10⟩',
              'Final Born probabilities: P(00) = 0.7110, P(10) = 0.2890 (sum = 1.0000)',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.8432 \\\\ 0 \\\\ 0.5376 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.7110 + 0 + 0.2890 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd17t3-out', label: 'Transition |10⟩⟨01|', latex: '|10\\rangle\\langle 01|', role: 'operator' },
              { tokenId: 'd17t3-l4', label: 'Final |ψ₄⟩', latex: '[0.8432, 0, 0.5376, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'P_u = |u\\rangle\\langle u| \\;(\\operatorname{rank}=1), \\qquad |\\psi_4\\rangle = \\text{SWAP}(2P_u-I_4)(I_4-2|01\\rangle\\langle 01|)(I_4-2P_u)|00\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

u = np.array([0.6, 0.8, 0.0, 0.0])
P_u = np.outer(u, u.conj())  # |u><u| Rank-1 outer product
print("rank(|u><u|):", np.linalg.matrix_rank(P_u), "Tr(|u><u|):", round(np.trace(P_u), 4))

I4 = np.eye(4)
U1 = Operator(I4 - 2 * P_u)
e01 = np.array([0, 1, 0, 0])
U2 = Operator(I4 - 2 * np.outer(e01, e01))
U3 = Operator(2 * P_u - I4)
U4 = Operator([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]])

psi0 = Statevector([1, 0, 0, 0])
psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1:", np.round(psi1.data.real, 4))
print("Layer 2:", np.round(psi2.data.real, 4))
print("Layer 3:", np.round(psi3.data.real, 4))
print("Layer 4:", np.round(psi4.data.real, 4))
print("Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `rank(|u><u|): 1 Tr(|u><u|): 1.0
Layer 1: [ 0.28 -0.96  0.    0.  ]
Layer 2: [0.28 0.96 0.   0.  ]
Layer 3: [0.8432 0.5376 0.     0.    ]
Layer 4: [0.8432 0.     0.5376 0.    ]
Probabilities: [0.711 0.    0.289 0.   ]`,
      },
      useCase: {
        title: 'Grover Diffusion Synthesis & Pure-State Density Matrices in Qiskit / NumPy',
        libraryMapping:
          'NumPy `np.outer(psi, psi.conj())` and Qiskit `DensityMatrix(psi)` compute the exact Rank-1 outer product |ψ⟩⟨ψ|, which also underpins `qml.GroverOperator` in PennyLane.',
        algorithmicRole:
          'Constructs every reflection operator (I − 2|ψ⟩⟨ψ|), state projector, and pure-state density operator across quantum algorithms and quantum information.',
        classicalAnalogy:
          'Directly parallels Rank-1 Hebbian weight updates ΔW = x yᵀ in associative memory networks and rank-1 singular value components σ_k u_k v_kᵀ in SVD.',
      },
      recap: [
        'Outer product |ψ⟩⟨φ| multiplies a column ket by a row bra to form a Rank-1 matrix with entries ψ_j φ_k*.',
        'Its action on any ket is simply (|ψ⟩⟨φ|)|x⟩ = ⟨φ|x⟩|ψ⟩, and its trace equals ⟨φ|ψ⟩.',
        'For unit |u⟩, |u⟩⟨u| is a Rank-1 orthogonal projector and I − 2|u⟩⟨u| is a unitary reflection.',
        'Any quantum gate can be assembled as a weighted sum of transition outer products |j⟩⟨k|.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.1353,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Outer-Product Reflection & Grover Diffusion Output [0.8432, 0, 0.5376, 0]ᵀ',
      },
    },
    {
      id: 'd17-t4',
      dayNumber: 17,
      topicNumber: 4,
      title: 'Completeness Relation / Resolution of Identity (∑ |i⟩⟨i| = I)',
      subtitle:
        'Summing rank-1 projectors over any orthonormal basis ∑|b_k⟩⟨b_k| = I, Bell-basis resolution of identity, and inserting I to transform operators',
      definition: {
        intuition:
          'The Completeness Relation (also called the Resolution of the Identity) states that summing the Rank-1 outer-product projectors over ALL vectors of ANY orthonormal basis {|b_k⟩} equals the identity operator: ∑_{k=0}^{n-1} |b_k⟩⟨b_k| = I. It is the single most powerful algebraic trick in quantum mechanics: you can freely insert ∑|b_k⟩⟨b_k| anywhere inside a bracket or operator product to expand a state, change basis, or compute matrix elements in one line!',
        formalLatex:
          '\\sum_{k=0}^{2^n-1} |b_k\\rangle\\langle b_k| = I_{2^n} \\implies |\\psi\\rangle = \\sum_{k} |b_k\\rangle\\langle b_k|\\psi\\rangle, \\qquad \\langle\\phi|\\psi\\rangle = \\sum_{k} \\langle\\phi|b_k\\rangle\\langle b_k|\\psi\\rangle',
        keyTerms: [
          {
            term: 'Resolution of Identity ∑|b_k⟩⟨b_k| = I',
            traceId: 'd17t4-comp',
            description:
              'Holds for EVERY orthonormal basis—Z-basis, X-basis, QFT basis, and the entangled 4-state Bell basis.',
          },
          {
            term: 'Bell-Basis Spectral Decomposition',
            traceId: 'd17t4-bell',
            description:
              'Weighting the 4 Bell projectors |Φ⁺⟩⟨Φ⁺|, |Φ⁻⟩⟨Φ⁻|, |Ψ⁺⟩⟨Ψ⁺|, |Ψ⁻⟩⟨Ψ⁻| by unit phases builds entangled 2-qubit unitaries directly.',
          },
          {
            term: 'Matrix Element Insertion A = ∑ |j⟩⟨j|A|k⟩⟨k|',
            traceId: 'd17t4-ins',
            description:
              'Inserting I on both sides of any abstract operator A immediately reveals its concrete matrix entries A_{jk} = ⟨j|A|k⟩.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Inserting the Resolution of Identity ∑|i⟩⟨i| = I is how physicists derive matrix multiplication (AB)_{jl} = ⟨j|AB|l⟩ = ∑_k ⟨j|A|k⟩⟨k|B|l⟩, prove Feynman’s Path Integral (inserting completeness at every infinitesimal time slice!), verify the Born probability sum ∑|⟨i|ψ⟩|² = ⟨ψ|(∑|i⟩⟨i|)|ψ⟩ = ⟨ψ|ψ⟩ = 1, and construct Bell-diagonal quantum gates and quantum channels.',
        quantumDomains: [
          'Deriving Born Probability Normalization ∑|⟨x|ψ⟩|² = ⟨ψ|I|ψ⟩ = 1',
          'Constructing Bell-Diagonal Gates & Entangled Error Channels via ∑ λ_k |B_k⟩⟨B_k|',
          'Feynman Path Integral & Discrete Quantum Circuit Sum-Over-Histories',
        ],
        coreIdentityLatex:
          '|\\Phi^+\\rangle\\langle\\Phi^+| + |\\Phi^-\\rangle\\langle\\Phi^-| + |\\Psi^+\\rangle\\langle\\Psi^+| + |\\Psi^-\\rangle\\langle\\Psi^-| = I_4',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'X\\otimes X = |\\Phi^+\\rangle\\langle\\Phi^+| - |\\Phi^-\\rangle\\langle\\Phi^-| + |\\Psi^+\\rangle\\langle\\Psi^+| - |\\Psi^-\\rangle\\langle\\Psi^-|',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Bell-Basis Completeness Sum Equals Exact 4×4 Identity I₄',
            formulaLatex:
              '|\\Phi^+\\rangle\\langle\\Phi^+| + |\\Phi^-\\rangle\\langle\\Phi^-| = |00\\rangle\\langle 00| + |11\\rangle\\langle 11|; \\quad |\\Psi^+\\rangle\\langle\\Psi^+| + |\\Psi^-\\rangle\\langle\\Psi^-| = |01\\rangle\\langle 01| + |10\\rangle\\langle 10|',
            explanation:
              'Cross-terms ±½|00⟩⟨11| cancel identically between |Φ⁺⟩ and |Φ⁻⟩, summing to exact I₄!',
            traceIds: ['d17t4-comp', 'd17t4-bell'],
          },
          {
            stepNumber: 2,
            title: 'Build Bell-Diagonal Phase Unitary U₃ From the Bell Resolution of Identity',
            formulaLatex:
              'U_3 = (|\\Phi^+\\rangle\\langle\\Phi^+| + |\\Psi^+\\rangle\\langle\\Psi^+|) + i(|\\Phi^-\\rangle\\langle\\Phi^-| + |\\Psi^-\\rangle\\langle\\Psi^-|) = \\tfrac{1+i}{2}I_4 + \\tfrac{1-i}{2}(X\\otimes X)',
            explanation:
              'Because the 4 Bell projectors sum to I₄ and are mutually orthogonal, assigning unit phases {1, i, 1, i} automatically produces a unitary matrix!',
            traceIds: ['d17t4-bell', 'd17t4-l3'],
          },
          {
            stepNumber: 3,
            title: 'Verify Matrix Element Insertion Formula (AB)_{jl} = ∑_k ⟨j|A|k⟩⟨k|B|l⟩',
            formulaLatex:
              '\\langle j | U_4 U_3 | l \\rangle = \\sum_{k=0}^{3} \\langle j | U_4 | k \\rangle \\langle k | U_3 | l \\rangle',
            explanation:
              'Every layer-to-layer transition in a quantum circuit is literally inserting the computational completeness relation between gates.',
            traceIds: ['d17t4-ins', 'd17t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Bell-Basis Resolution of Identity Circuit: X⊗X, Z⊗Z, Bell-Phase Unitary U₃ & Hadamard Readout',
        scenarioDescription:
          'Starting from |ψ₀⟩ = 0.6|00⟩ + 0.8|10⟩, apply three operators constructed directly from the Bell-basis Resolution of Identity ∑|B_k⟩⟨B_k| = I₄: Layer 1 applies U₁ = X ⊗ X (Bell eigenvalues {+1,-1,+1,-1}); Layer 2 applies U₂ = Z ⊗ Z (Bell eigenvalues {+1,+1,-1,-1}); Layer 3 applies the complex Bell-phase gate U₃ = ½(1+i)I₄ + ½(1−i)(X⊗X) (Bell eigenvalues {1, i, 1, i}); and Layer 4 transforms into the X-basis via U₄ = H ⊗ H.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd17t4-v1',
            symbol: '|\\psi_0\\rangle = 0.6|00\\rangle + 0.8|10\\rangle',
            latex: '\\text{Bell weights: } \\langle\\Phi^\\pm|\\psi_0\\rangle = \\tfrac{0.6}{\\sqrt{2}},\\; \\langle\\Psi^\\pm|\\psi_0\\rangle = \\pm\\tfrac{0.8}{\\sqrt{2}}',
            valueDisplay: 'Initial State Expanded via Bell Completeness',
            tag: 'User-Defined',
            explanation: 'Non-entangled input state analyzed through the entangled Bell resolution of identity.',
          },
          {
            id: 'd17t4-v2',
            symbol: '\\sum_{k=1}^{4} |B_k\\rangle\\langle B_k| = I_4',
            latex: 'U_3 = \\frac{1+i}{2}I_4 + \\frac{1-i}{2}(X\\otimes X)',
            valueDisplay: 'Bell-Basis Completeness Constant',
            tag: 'Constant',
            explanation: 'Guarantees exact unitarity for any phase assignment across the 4 Bell states.',
          },
          {
            id: 'd17t4-v3',
            symbol: '|\\psi_4\\rangle = [-0.1,\\, 0.1i,\\, -0.7i,\\, 0.7]^T',
            latex: 'P = [0.01,\\, 0.01,\\, 0.49,\\, 0.49]',
            valueDisplay: 'Exact Final Interfered Distribution',
            tag: 'Formula-Defined',
            explanation: 'Complex interference cleanly resolves to exact 1-decimal entries with 0.01+0.01+0.49+0.49 = 1.00.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Bell-Diagonal Operator U₁ = X ⊗ X = |Φ⁺⟩⟨Φ⁺| − |Φ⁻⟩⟨Φ⁻| + |Ψ⁺⟩⟨Ψ⁺| − |Ψ⁻⟩⟨Ψ⁻|',
            gateName: 'Bell-Diagonal X⊗X',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (X\\otimes X)|\\psi_0\\rangle = \\sum_{k} \\lambda_k |B_k\\rangle\\langle B_k|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0,\\quad \\psi_{1,1} = 0.8,\\quad \\psi_{1,2} = 0,\\quad \\psi_{1,3} = 0.6',
            ],
            arithmeticBreakdown: [
              'Bit-flips both qubits: |00⟩ → |11⟩ and |10⟩ → |01⟩',
              'Norm check: 0.8² + 0.6² = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0 \\\\ 0.8 \\\\ 0 \\\\ 0.6 \\end{bmatrix}',
            probabilityVerificationLatex: '0 + 0.64 + 0 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd17t4-bell', label: 'Bell Resolution X⊗X', latex: '\\sum \\lambda_k |B_k\\rangle\\langle B_k|', role: 'operator' },
              { tokenId: 'd17t4-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0, 0.8, 0, 0.6]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Bell-Diagonal Parity Operator U₂ = Z ⊗ Z = |Φ⁺⟩⟨Φ⁺| + |Φ⁻⟩⟨Φ⁻| − |Ψ⁺⟩⟨Ψ⁺| − |Ψ⁻⟩⟨Ψ⁻|',
            gateName: 'Bell-Diagonal Z⊗Z',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (Z\\otimes Z)|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3} (U_2)_{j,k}\\,\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0,\\quad \\psi_{2,1} = (-1)(0.8) = -0.8,\\quad \\psi_{2,2} = 0,\\quad \\psi_{2,3} = (1)(0.6) = 0.6',
            ],
            arithmeticBreakdown: [
              'Flips sign of the odd-parity Ψ subspace while leaving the even-parity Φ subspace untouched',
              'Norm check: (-0.8)² + 0.6² = 1.00',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0 \\\\ -0.8 \\\\ 0 \\\\ 0.6 \\end{bmatrix}',
            probabilityVerificationLatex: '0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd17t4-l1', label: 'Input |ψ₁⟩', latex: '[0, 0.8, 0, 0.6]^T', role: 'input' },
              { tokenId: 'd17t4-l2', label: 'Parity-Flipped |ψ₂⟩', latex: '[0, -0.8, 0, 0.6]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Complex Bell-Phase Unitary U₃ = ½(1+i)I₄ + ½(1−i)(X⊗X)',
            gateName: 'Bell-Phase Gate U₃',
            matrixLatex:
              'U_3 = \\frac{1}{2}\\begin{bmatrix} 1+i & 0 & 0 & 1-i \\\\ 0 & 1+i & 1-i & 0 \\\\ 0 & 1-i & 1+i & 0 \\\\ 1-i & 0 & 0 & 1+i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle,\\quad \\psi_{3,j} = \\sum_{k=0}^{3} (U_3)_{j,k}\\,\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\tfrac{1-i}{2}(0.6) = 0.3 - 0.3i,\\quad \\psi_{3,1} = \\tfrac{1+i}{2}(-0.8) = -0.4 - 0.4i',
              '\\psi_{3,2} = \\tfrac{1-i}{2}(-0.8) = -0.4 + 0.4i,\\quad \\psi_{3,3} = \\tfrac{1+i}{2}(0.6) = 0.3 + 0.3i',
            ],
            arithmeticBreakdown: [
              '|0.3 ± 0.3i|² = 0.09 + 0.09 = 0.18; |-0.4 ± 0.4i|² = 0.16 + 0.16 = 0.32',
              'Total Born probability: 0.18 + 0.32 + 0.32 + 0.18 = 1.00 (entangled √(X⊗X)-type gate!)',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.3 - 0.3i \\\\ -0.4 - 0.4i \\\\ -0.4 + 0.4i \\\\ 0.3 + 0.3i \\end{bmatrix}',
            probabilityVerificationLatex: '0.18 + 0.32 + 0.32 + 0.18 = 1.00',
            traceTokens: [
              { tokenId: 'd17t4-comp', label: 'Bell Completeness Gate', latex: 'U_3', role: 'operator' },
              { tokenId: 'd17t4-l3', label: 'Entangled |ψ₃⟩', latex: '[0.3-0.3i,-0.4-0.4i,-0.4+0.4i,0.3+0.3i]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Walsh-Hadamard Readout U₄ = H ⊗ H (X-Basis Resolution)',
            gateName: 'Walsh-Hadamard H⊗H',
            matrixLatex:
              'U_4 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (H\\otimes H)|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3} (U_4)_{j,k}\\,\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5[(0.3-0.3i)+(-0.4-0.4i)+(-0.4+0.4i)+(0.3+0.3i)] = 0.5(-0.2) = -0.1',
              '\\psi_{4,1} = 0.5[(0.3-0.3i)-(-0.4-0.4i)+(-0.4+0.4i)-(0.3+0.3i)] = 0.5(0.2i) = 0.1i',
              '\\psi_{4,2} = 0.5[(0.3-0.3i)+(-0.4-0.4i)-(-0.4+0.4i)-(0.3+0.3i)] = 0.5(-1.4i) = -0.7i',
              '\\psi_{4,3} = 0.5[(0.3-0.3i)-(-0.4-0.4i)-(-0.4+0.4i)+(0.3+0.3i)] = 0.5(1.4) = 0.7',
            ],
            arithmeticBreakdown: [
              'Exact cancellation turns 4 complex entries into clean pure-real/pure-imaginary amplitudes [-0.1, 0.1i, -0.7i, 0.7]ᵀ',
              'Born check: 0.01 + 0.01 + 0.49 + 0.49 = 1.00 (98% concentrated in qubit-0 = |1⟩!)',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} -0.1 \\\\ 0.1i \\\\ -0.7i \\\\ 0.7 \\end{bmatrix}',
            probabilityVerificationLatex: '0.01 + 0.01 + 0.49 + 0.49 = 1.00',
            traceTokens: [
              { tokenId: 'd17t4-ins', label: 'Completeness Expansion', latex: '\\sum_k |k\\rangle\\langle k|', role: 'operator' },
              { tokenId: 'd17t4-l4', label: 'Final |ψ₄⟩', latex: '[-0.1, 0.1i, -0.7i, 0.7]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\sum_{k=1}^{4} |B_k\\rangle\\langle B_k| = I_4, \\qquad |\\psi_4\\rangle = [-0.1,\\, 0.1i,\\, -0.7i,\\, 0.7]^T',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

# Verify Bell-basis Resolution of Identity
s2 = 1 / np.sqrt(2)
bells = [
    np.array([s2, 0, 0, s2]),
    np.array([s2, 0, 0, -s2]),
    np.array([0, s2, s2, 0]),
    np.array([0, s2, -s2, 0]),
]
I_bell = sum(np.outer(b, b.conj()) for b in bells)
print("Bell Completeness == I4:", np.allclose(I_bell, np.eye(4)))

XX = np.array([[0,0,0,1],[0,0,1,0],[0,1,0,0],[1,0,0,0]])
U1 = Operator(XX)
U2 = Operator(np.diag([1, -1, -1, 1]))
U3 = Operator(0.5 * (1 + 1j) * np.eye(4) + 0.5 * (1 - 1j) * XX)
U4 = Operator(0.5 * np.array([[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]]))

psi0 = Statevector([0.6, 0.0, 0.8, 0.0])
psi3 = psi0.evolve(U1).evolve(U2).evolve(U3)
psi4 = psi3.evolve(U4)
print("Layer 3:", np.round(psi3.data, 4))
print("Layer 4:", np.round(psi4.data, 4))
print("Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Bell Completeness == I4: True
Layer 3: [ 0.3-0.3j -0.4-0.4j -0.4+0.4j  0.3+0.3j]
Layer 4: [-0.1+0.j   0. +0.1j  0. -0.7j  0.7+0.j ]
Probabilities: [0.01 0.01 0.49 0.49]`,
      },
      useCase: {
        title: 'Resolution of Identity in Quantum Path Integrals, POVMs & Bell-Diagonal Channels',
        libraryMapping:
          'Qiskit `Kraus` and `SuperOp` representations verify trace preservation via the generalized completeness relation ∑ K_j† K_j = I, directly generalizing ∑ |i⟩⟨i| = I.',
        algorithmicRole:
          'Allows decomposing any multi-qubit operator or circuit layer into basis transition paths for tensor-network contraction and spectral analysis.',
        classicalAnalogy:
          'Corresponds to the Law of Total Probability ∑ P(A|B_k)P(B_k) = P(A) generalized to complex interfering amplitudes.',
      },
      recap: [
        'For any orthonormal basis {|b_k⟩}, summing its rank-1 projectors gives the identity: ∑ |b_k⟩⟨b_k| = I.',
        'The 4 Bell projectors sum identically to I₄, proving the Bell basis is complete in ℂ⁴.',
        'Inserting I = ∑|b_k⟩⟨b_k| expands any ket into basis coordinates and proves ∑|⟨b_k|ψ⟩|² = 1.',
        'Weighting complete orthogonal projectors by unit phases e^(iφ_k) always constructs a valid unitary gate.',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 2.8578,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption: 'Bell-Basis Resolution of Identity Interference & Final State [-0.1, 0.1i, -0.7i, 0.7]ᵀ',
      },
    },
  ],
};
