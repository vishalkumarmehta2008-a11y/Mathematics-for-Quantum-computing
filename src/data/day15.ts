import { DayModule } from '../types/syllabus';

export const day15Module: DayModule = {
  dayNumber: 15,
  phaseTitle: 'Phase 2: Core Linear Algebra & Matrix Theory (Days 8–16)',
  dayTheme:
    'Sesquilinear Inner Product Axioms in ℝⁿ & ℂⁿ, Orthonormal Bases, Cauchy-Schwarz & Triangle Inequalities & Gram-Schmidt Orthonormalization',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 14 Verified): Audited all 4 topics of Day 14 (Characteristic Polynomial & Eigenvalues, Eigenvectors & Eigenspace Computation, Matrix Diagonalization A = PDP⁻¹, and Matrix Powers Aᵏ via Diagonalization) against all 7 mandatory sections, 4×4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.',
  topics: [
    {
      id: 'd15-t1',
      dayNumber: 15,
      topicNumber: 1,
      title: 'Inner Product Axioms in ℝⁿ and ℂⁿ (Sesquilinearity)',
      subtitle:
        'Complex conjugate-linear inner product ⟨u|v⟩ = ∑ u_k* v_k, Hermitian symmetry ⟨u|v⟩ = ⟨v|u⟩*, positive definiteness, and unitary invariance',
      definition: {
        intuition:
          'An inner product on ℂⁿ pairs any two vectors u and v to produce a single complex scalar ⟨u|v⟩ = ∑_{k=0}^{n-1} u_k^* v_k that generalizes the real dot product. In quantum physics, it is sesquilinear ("one-and-a-half linear"): conjugate-linear in the first argument ⟨c·u|v⟩ = c*⟨u|v⟩ and linear in the second argument ⟨u|c·v⟩ = c⟨u|v⟩. This complex conjugation guarantees that the squared norm ⟨v|v⟩ = ∑ |v_k|² is always real and strictly positive for every non-zero vector.',
        formalLatex:
          '\\langle u | v \\rangle = u^\\dagger v = \\sum_{k=0}^{n-1} u_k^* v_k, \\quad \\langle u | v \\rangle = \\langle v | u \\rangle^*, \\quad \\langle v | v \\rangle \\ge 0',
        keyTerms: [
          {
            term: 'Sesquilinearity (Conjugate-Linear Left, Linear Right)',
            traceId: 'd15t1-sesq',
            description:
              'Scalars pull out of the left slot with a complex conjugate (c*) and out of the right slot unchanged (c).',
          },
          {
            term: 'Conjugate Symmetry ⟨u|v⟩ = ⟨v|u⟩*',
            traceId: 'd15t1-sym',
            description:
              'Swapping the order of two complex quantum states conjugates their inner product while preserving |⟨u|v⟩|².',
          },
          {
            term: 'Unitary Inner-Product Preservation ⟨Uφ|Uψ⟩ = ⟨φ|ψ⟩',
            traceId: 'd15t1-inv',
            description:
              'Because U†U = I, evolving both states by the same quantum gate leaves their overlap completely unchanged.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'The complex inner product ⟨φ|ψ⟩ is the probability amplitude of observing state |φ⟩ when measuring a system prepared in state |ψ⟩, and its squared modulus F(φ, ψ) = |⟨φ|ψ⟩|² is the Quantum State Fidelity! Without complex conjugation in the first slot, a state like |ψ⟩ = [0, i]ᵀ would give a negative "norm" i² = -1, destroying probability theory.',
        quantumDomains: [
          'Quantum State Fidelity F = |⟨φ|ψ⟩|² & Quantum Kernel Methods (QSVM)',
          'Transition Probability Amplitudes ⟨x|U|0⟩ in Quantum Circuit Sampling',
          'Expectation Value Geometry ⟨ψ|A|ψ⟩ = ⟨ψ|(Aψ)⟩ for Physical Observables',
        ],
        coreIdentityLatex:
          'F(|\\phi\\rangle, |\\psi\\rangle) = |\\langle \\phi | \\psi \\rangle|^2 = \\left|\\sum_{k=0}^{2^n-1} \\phi_k^* \\psi_k\\right|^2 \\in [0, 1]',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\langle \\phi | \\psi \\rangle = \\phi_0^* \\psi_0 + \\phi_1^* \\psi_1 + \\phi_2^* \\psi_2 + \\phi_3^* \\psi_3',
        steps: [
          {
            stepNumber: 1,
            title: 'Take the Complex Conjugate of Every Entry in the Left Vector ⟨φ| = (|φ⟩*)ᵀ',
            formulaLatex:
              '|\\phi\\rangle = [0.6,\\, 0.8i,\\, 0,\\, 0]^T \\implies \\langle \\phi | = [0.6,\\, -0.8i,\\, 0,\\, 0]',
            explanation:
              'Positive imaginary entry +0.8i flips sign to -0.8i when forming the dual row vector.',
            traceIds: ['d15t1-sesq'],
          },
          {
            stepNumber: 2,
            title: 'Compute Initial Complex Overlap ⟨φ|ψ₀⟩ and Fidelity |⟨φ|ψ₀⟩|²',
            formulaLatex:
              '\\langle \\phi | \\psi_0 \\rangle = (0.6)(0.8) + (-0.8i)(0.6) = 0.48 - 0.48i \\implies |\\langle \\phi | \\psi_0 \\rangle|^2 = 0.48^2 + (-0.48)^2 = 0.4608',
            explanation:
              'Notice the phase mismatch between 0.8i in |φ⟩ and real 0.6 in |ψ₀⟩ limits fidelity to 46.08%.',
            traceIds: ['d15t1-sym', 'd15t1-l1'],
          },
          {
            stepNumber: 3,
            title: 'Align Relative Phase via U₁ = diag(1, i, 1, 1) to Boost Inner Product',
            formulaLatex:
              '\\langle \\phi | \\psi_1 \\rangle = (0.6)(0.8) + (-0.8i)(0.6i) = 0.48 + 0.48 = 0.96 \\implies |\\langle \\phi | \\psi_1 \\rangle|^2 = 0.9216',
            explanation:
              'Because (-i)(i) = +1, aligning the complex phase doubles fidelity from 0.4608 to 0.9216 without changing Born probabilities!',
            traceIds: ['d15t1-inv', 'd15t1-l1'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Complex Overlap & Fidelity Tracker Against Reference State |φ⟩ = [0.6, 0.8i, 0, 0]ᵀ',
        scenarioDescription:
          'Fix a target reference state |φ⟩ = 0.6|00⟩ + 0.8i|01⟩ and evolve |ψ₀⟩ = 0.8|00⟩ + 0.6|01⟩ through 4 unitary layers while computing the exact sesquilinear inner product ⟨φ|ψ_m⟩ and fidelity |⟨φ|ψ_m⟩|² at every step: Layer 1 aligns the phase via U₁ = diag(1, i, 1, 1); Layer 2 swaps middle amplitudes via U₂ = SWAP; Layer 3 removes the imaginary phase on |10⟩ via U₃ = diag(1, 1, -i, 1); and Layer 4 rotates the {|00⟩, |10⟩} subspace via U₄.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.8 \\\\ 0.6 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad \\langle \\phi | = \\begin{bmatrix} 0.6 & -0.8i & 0 & 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd15t1-v1',
            symbol: '|\\phi\\rangle = [0.6, 0.8i, 0, 0]^T,\\; |\\psi_0\\rangle = [0.8, 0.6, 0, 0]^T',
            latex: '\\langle \\phi | \\psi_0 \\rangle = 0.48 - 0.48i',
            valueDisplay: 'Reference State & Initial Probe State',
            tag: 'User-Defined',
            explanation: 'Complex reference state paired with a purely real initial probe state.',
          },
          {
            id: 'd15t1-v2',
            symbol: 'i^* = -i,\\; (-i)(i) = +1',
            latex: '\\langle u | v \\rangle = \\sum_{k=0}^{3} u_k^* v_k',
            valueDisplay: 'Complex Conjugation Constant Rule',
            tag: 'Constant',
            explanation: 'Sesquilinear conjugation rule ensuring real non-negative self-inner products.',
          },
          {
            id: 'd15t1-v3',
            symbol: '\\langle \\phi | \\psi_1 \\rangle = 0.96,\\; \\langle \\phi | \\psi_4 \\rangle = 0.576',
            latex: 'F_1 = 0.9216,\\quad F_4 = 0.576^2 = 0.3318',
            valueDisplay: 'Layer-by-Layer State Fidelities',
            tag: 'Formula-Defined',
            explanation: 'Computed directly from sesquilinear inner products at each circuit layer.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Relative Phase Alignment U₁ = diag(1, i, 1, 1)',
            gateName: 'Phase Aligner U₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle,\\quad \\langle \\phi | \\psi_1 \\rangle = \\sum_{k=0}^{3} \\phi_k^* \\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (1)(0.8) = 0.8,\\quad \\psi_{1,1} = (i)(0.6) = 0.6i,\\quad \\psi_{1,2} = 0,\\; \\psi_{1,3} = 0',
              '\\langle \\phi | \\psi_1 \\rangle = (0.6)(0.8) + (-0.8i)(0.6i) = 0.48 - 0.48 i^2 = 0.48 + 0.48 = 0.96',
            ],
            arithmeticBreakdown: [
              'Notice (-0.8i)(0.6i) = -0.48(-1) = +0.48, turning destructive phase mismatch into constructive overlap 0.96',
              'Fidelity jumps from 0.4608 to 0.96² = 0.9216!',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.8 \\\\ 0.6i \\\\ 0 \\\\ 0 \\end{bmatrix}, \\quad \\langle \\phi | \\psi_1 \\rangle = 0.96',
            probabilityVerificationLatex: '|0.8|^2 + |0.6i|^2 = 0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd15t1-sesq', label: 'Conjugate Inner Product', latex: '(-0.8i)(0.6i)=+0.48', role: 'intermediate' },
              { tokenId: 'd15t1-l1', label: 'Aligned |ψ₁⟩', latex: '[0.8, 0.6i, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — SWAP Gate Moves 0.6i Out of Reference Support',
            gateName: 'SWAP Gate U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad \\langle \\phi | \\psi_2 \\rangle = \\sum_{k=0}^{3} \\phi_k^* \\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.8,\\quad \\psi_{2,1} = 0,\\quad \\psi_{2,2} = 0.6i,\\quad \\psi_{2,3} = 0',
              '\\langle \\phi | \\psi_2 \\rangle = (0.6)(0.8) + (-0.8i)(0) + (0)(0.6i) + (0)(0) = 0.48',
            ],
            arithmeticBreakdown: [
              'Moving 0.6i from |01⟩ to |10⟩ orthogonalizes that component against |φ⟩',
              'Overlap drops to 0.48 (Fidelity = 0.48² = 0.2304)',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6i \\\\ 0 \\end{bmatrix}, \\quad \\langle \\phi | \\psi_2 \\rangle = 0.48',
            probabilityVerificationLatex: '|0.8|^2 + |0.6i|^2 = 1.00',
            traceTokens: [
              { tokenId: 'd15t1-l1', label: 'Input |ψ₁⟩', latex: '[0.8, 0.6i, 0, 0]^T', role: 'input' },
              { tokenId: 'd15t1-l2', label: 'Swapped |ψ₂⟩', latex: '[0.8, 0, 0.6i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — De-Phasing Gate U₃ = diag(1, 1, -i, 1)',
            gateName: 'De-Phase Gate U₃',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -i & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle,\\quad \\langle \\phi | \\psi_3 \\rangle = \\sum_{k=0}^{3} \\phi_k^* \\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.8,\\quad \\psi_{3,1} = 0,\\quad \\psi_{3,2} = (-i)(0.6i) = 0.6,\\quad \\psi_{3,3} = 0',
              '\\langle \\phi | \\psi_3 \\rangle = (0.6)(0.8) + 0 + 0 + 0 = 0.48',
            ],
            arithmeticBreakdown: [
              '(-i)(0.6i) = -0.6i² = +0.6 brings the |10⟩ component back onto the positive real axis',
              'Because φ₂ = 0, changing the phase of |10⟩ leaves ⟨φ|ψ₃⟩ = 0.48 unchanged',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix}, \\quad \\langle \\phi | \\psi_3 \\rangle = 0.48',
            probabilityVerificationLatex: '0.8^2 + 0.6^2 = 1.00',
            traceTokens: [
              { tokenId: 'd15t1-l2', label: 'Input |ψ₂⟩', latex: '[0.8, 0, 0.6i, 0]^T', role: 'input' },
              { tokenId: 'd15t1-l3', label: 'Real |ψ₃⟩', latex: '[0.8, 0, 0.6, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Subspace Rotation U₄ Re-Injecting Amplitude Into |00⟩',
            gateName: 'Subspace Reflector U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0.6 & 0 & 0.8 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\quad \\langle \\phi | \\psi_4 \\rangle = \\sum_{k=0}^{3} \\phi_k^* \\psi_{4,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (0.6)(0.8) + (0.8)(0.6) = 0.48 + 0.48 = 0.96',
              '\\psi_{4,2} = (0.8)(0.8) + (-0.6)(0.6) = 0.64 - 0.36 = 0.28',
              '\\langle \\phi | \\psi_4 \\rangle = (0.6)(0.96) + (-0.8i)(0) = 0.576',
            ],
            arithmeticBreakdown: [
              'Concentrates 92.16% probability onto |00⟩: |ψ₄⟩ = [0.96, 0, 0.28, 0]ᵀ',
              'Final overlap ⟨φ|ψ₄⟩ = 0.576 → Final Fidelity |0.576|² = 0.3318',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.96 \\\\ 0 \\\\ 0.28 \\\\ 0 \\end{bmatrix}, \\quad \\langle \\phi | \\psi_4 \\rangle = 0.576',
            probabilityVerificationLatex: '0.96^2 + 0.28^2 = 0.9216 + 0.0784 = 1.0000',
            traceTokens: [
              { tokenId: 'd15t1-l3', label: 'Input |ψ₃⟩', latex: '[0.8, 0, 0.6, 0]^T', role: 'input' },
              { tokenId: 'd15t1-l4', label: 'Final |ψ₄⟩', latex: '[0.96, 0, 0.28, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\langle \\phi | \\psi_0 \\rangle = 0.48-0.48i \\;\\to\\; \\langle \\phi | \\psi_1 \\rangle = 0.96 \\;\\to\\; \\langle \\phi | \\psi_4 \\rangle = 0.576',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

phi = Statevector([0.6, 0.8j, 0.0, 0.0])
psi0 = Statevector([0.8, 0.6, 0.0, 0.0])
U1 = Operator(np.diag([1, 1j, 1, 1]))
U2 = Operator([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]])
U3 = Operator(np.diag([1, 1, -1j, 1]))
U4 = Operator([[0.6,0,0.8,0],[0,1,0,0],[0.8,0,-0.6,0],[0,0,0,1]])

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("<phi|psi0>:", np.round(phi.inner(psi0), 4), "F0:", round(abs(phi.inner(psi0))**2, 4))
print("<phi|psi1>:", np.round(phi.inner(psi1), 4), "F1:", round(abs(phi.inner(psi1))**2, 4))
print("<phi|psi2>:", np.round(phi.inner(psi2), 4), "F2:", round(abs(phi.inner(psi2))**2, 4))
print("<phi|psi4>:", np.round(phi.inner(psi4), 4), "F4:", round(abs(phi.inner(psi4))**2, 4))`,
        expectedOutput: `<phi|psi0>: (0.48-0.48j) F0: 0.4608
<phi|psi1>: (0.96+0j) F1: 0.9216
<phi|psi2>: (0.48+0j) F2: 0.2304
<phi|psi4>: (0.576+0j) F4: 0.3318`,
      },
      useCase: {
        title: 'Quantum Kernel Evaluation & Fidelity Benchmarking in Qiskit / PennyLane',
        libraryMapping:
          'Qiskit `phi.inner(psi)` and NumPy `np.vdot(phi, psi)` implement the exact sesquilinear inner product (conjugating the first argument), whereas `np.dot(phi, psi)` omits conjugation and produces wrong complex overlaps!',
        algorithmicRole:
          'Defines quantum kernel matrices K(x_i, x_j) = |⟨φ(x_i)|φ(x_j)⟩|² in Quantum Support Vector Machines (QSVM) and state-preparation fidelity metrics.',
        classicalAnalogy:
          'Generalizes cosine similarity in vector embeddings (NLP/LLMs) to complex Hilbert spaces where relative phase angles govern constructive and destructive overlap.',
      },
      recap: [
        'In ℂⁿ, the inner product ⟨u|v⟩ = ∑ u_k* v_k conjugates the first vector so ⟨v|v⟩ = ∑|v_k|² ≥ 0.',
        'Sesquilinearity: ⟨αu|βv⟩ = α*β⟨u|v⟩ and conjugate symmetry: ⟨u|v⟩ = ⟨v|u⟩*.',
        'Unitary quantum gates preserve all inner products: ⟨Uφ|Uψ⟩ = ⟨φ|ψ⟩.',
        'Always use `np.vdot(u, v)` (not `np.dot`) in Python for complex quantum inner products.',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 0.5679,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Complex Inner Product Alignment (0.48 − 0.48i → 0.96) & 3D Fidelity Sphere',
      },
    },
    {
      id: 'd15-t2',
      dayNumber: 15,
      topicNumber: 2,
      title: 'Orthogonality, Orthonormal Sets & Orthonormal Bases',
      subtitle:
        'Orthogonal states ⟨u|v⟩ = 0 (perfectly distinguishable), Kronecker delta condition ⟨e_j|e_k⟩ = δ_{jk}, and Parseval’s identity',
      definition: {
        intuition:
          'Two quantum states |u⟩ and |v⟩ are orthogonal (|u⟩ ⊥ |v⟩) if their inner product is zero: ⟨u|v⟩ = 0. A set of vectors {e₀, …, e_{n-1}} is orthonormal if every vector has unit length (⟨e_k|e_k⟩ = 1) and every distinct pair is orthogonal (⟨e_j|e_k⟩ = 0 for j ≠ k), summarized compactly by the Kronecker delta ⟨e_j|e_k⟩ = δ_{jk}. An orthonormal set of n vectors in ℂⁿ automatically forms an orthonormal basis.',
        formalLatex:
          '\\langle e_j | e_k \\rangle = \\delta_{jk} = \\begin{cases} 1 & j = k \\\\ 0 & j \\neq k \\end{cases}, \\qquad |\\psi\\rangle = \\sum_{k=0}^{n-1} \\langle e_k | \\psi \\rangle\\, |e_k\\rangle',
        keyTerms: [
          {
            term: 'Kronecker Delta Orthonormality ⟨e_j|e_k⟩ = δ_{jk}',
            traceId: 'd15t2-kron',
            description:
              'Compact condition meaning the columns of Q = [e₀ … e_{n-1}] satisfy Q†Q = I_n (Q is unitary).',
          },
          {
            term: 'Perfect Quantum Distinguishability',
            traceId: 'd15t2-dist',
            description:
              'Two quantum states can be distinguished with 100% certainty in a single measurement if and only if they are orthogonal (⟨u|v⟩ = 0).',
          },
          {
            term: 'Parseval’s Identity ∑|⟨e_k|ψ⟩|² = ‖ψ‖²',
            traceId: 'd15t2-pars',
            description:
              'The sum of squared projection coordinates in ANY orthonormal basis equals the total probability 1.00.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Quantum information transmission relies directly on orthogonality: the 4 Bell states {|Φ⁺⟩, |Φ⁻⟩, |Ψ⁺⟩, |Ψ⁻⟩} form an orthonormal basis of ℂ⁴, which is why Superdense Coding can pack 2 error-free classical bits into a single transmitted qubit—the receiver measures in the orthonormal Bell basis and distinguishes all 4 messages with 100% accuracy! Non-orthogonal states (like |0⟩ and |+⟩ in BB84 QKD) cannot be reliably distinguished, which is what stops eavesdroppers.',
        quantumDomains: [
          'Superdense Coding & Quantum Teleportation via the Orthonormal Bell Basis',
          'BB84 Quantum Key Distribution Security from Non-Orthogonal States (⟨0|+⟩ = 1/√2 ≠ 0)',
          'Error-Syndrome Orthogonal Subspaces in Stabilizer QEC Codes',
        ],
        coreIdentityLatex:
          'Q = \\begin{bmatrix} e_0 & e_1 & e_2 & e_3 \\end{bmatrix} \\text{ is orthonormal} \\iff Q^\\dagger Q = I_4 \\iff \\sum_{k=0}^{3} |\\langle e_k | \\psi \\rangle|^2 = 1',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'Q = \\begin{bmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.6 & -0.8 \\\\ 0 & 0 & 0.8 & 0.6 \\end{bmatrix} \\implies Q^T Q = I_4',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Unit Norm of All 4 Basis Columns ⟨e_k|e_k⟩ = 1',
            formulaLatex:
              '\\|e_0\\|^2 = 0.8^2+0.6^2=1,\\; \\|e_1\\|^2 = (-0.6)^2+0.8^2=1,\\; \\|e_2\\|^2 = 0.6^2+0.8^2=1,\\; \\|e_3\\|^2 = (-0.8)^2+0.6^2=1',
            explanation:
              'All four basis vectors sit cleanly on the unit hypersphere of ℂ⁴.',
            traceIds: ['d15t2-kron'],
          },
          {
            stepNumber: 2,
            title: 'Verify Pairwise Orthogonality ⟨e_j|e_k⟩ = 0 for All j ≠ k',
            formulaLatex:
              '\\langle e_0|e_1\\rangle = (0.8)(-0.6)+(0.6)(0.8) = 0, \\quad \\langle e_2|e_3\\rangle = (0.6)(-0.8)+(0.8)(0.6) = 0',
            explanation:
              'Cross-block pairs vanish identically by disjoint support, proving QᵀQ = I₄.',
            traceIds: ['d15t2-kron', 'd15t2-dist'],
          },
          {
            stepNumber: 3,
            title: 'Expand Uniform State |ψ₀⟩ in Orthonormal Basis Q and Verify Parseval’s Identity',
            formulaLatex:
              'c = Q^T|\\psi_0\\rangle = [0.7, 0.1, 0.7, -0.1]^T \\implies \\sum_{k=0}^{3} |c_k|^2 = 0.49 + 0.01 + 0.49 + 0.01 = 1.00',
            explanation:
              'Orthonormal coordinates are computed directly by inner products c_k = ⟨e_k|ψ₀⟩ with zero matrix inversion.',
            traceIds: ['d15t2-pars', 'd15t2-l1'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Orthonormal Basis Expansion, Parity Phase Flip, Reconstruction & Walsh-Hadamard Readout',
        scenarioDescription:
          'Starting from the uniform 2-qubit state |ψ₀⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ, Layer 1 computes its orthonormal coordinates in the custom 3-4-5 block basis Q via U₁ = Qᵀ; Layer 2 flips the sign of odd-index orthonormal basis vectors via U₂ = diag(1, -1, 1, -1); Layer 3 reconstructs the Z-basis vector via U₃ = Q; and Layer 4 rotates into the orthonormal X-basis via U₄ = H ⊗ H, concentrating 92.16% of probability onto |00⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd15t2-v1',
            symbol: 'Q = \\operatorname{blockdiag}(R_1, R_2),\\; |\\psi_0\\rangle = |++\\rangle',
            latex: 'e_0 = [0.8, 0.6, 0, 0]^T,\\; e_2 = [0, 0, 0.6, 0.8]^T',
            valueDisplay: 'Custom Orthonormal Basis & Uniform Input',
            tag: 'User-Defined',
            explanation: 'Four mutually orthogonal unit vectors constructed from complementary 3-4-5 triangles.',
          },
          {
            id: 'd15t2-v2',
            symbol: '\\langle e_j | e_k \\rangle = \\delta_{jk},\\; H \\otimes H',
            latex: 'Q^T Q = I_4,\\quad (H\\otimes H)^2 = I_4',
            valueDisplay: 'Orthonormality Kronecker Delta Constant',
            tag: 'Constant',
            explanation: 'Guarantees Parseval norm conservation across all basis transformations.',
          },
          {
            id: 'd15t2-v3',
            symbol: '|\\psi_1\\rangle = [0.7, 0.1, 0.7, -0.1]^T,\\; |\\psi_4\\rangle = [0.96, 0, 0, 0.28]^T',
            latex: '0.49+0.01+0.49+0.01 = 1.00,\\quad 0.96^2+0.28^2 = 1.0000',
            valueDisplay: 'Parseval-Verified Coordinates & Output',
            tag: 'Formula-Defined',
            explanation: 'Exact rational state evolution verifying Parseval’s theorem at all 4 layers.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Orthonormal Coordinate Projection U₁ = Qᵀ (c_k = ⟨e_k|ψ₀⟩)',
            gateName: 'Orthonormal Map Qᵀ',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.8 & 0.6 & 0 & 0 \\\\ -0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.6 & 0.8 \\\\ 0 & 0 & -0.8 & 0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = Q^T|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\langle e_j | \\psi_0 \\rangle = \\sum_{k=0}^{3} (U_1)_{j,k}\\,\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (0.8)(0.5) + (0.6)(0.5) = 0.4 + 0.3 = 0.7',
              '\\psi_{1,1} = (-0.6)(0.5) + (0.8)(0.5) = -0.3 + 0.4 = 0.1',
              '\\psi_{1,2} = (0.6)(0.5) + (0.8)(0.5) = 0.3 + 0.4 = 0.7',
              '\\psi_{1,3} = (-0.8)(0.5) + (0.6)(0.5) = -0.4 + 0.3 = -0.1',
            ],
            arithmeticBreakdown: [
              'Projects |++⟩ onto all 4 orthonormal vectors via simple dot products',
              'Parseval check: 0.7² + 0.1² + 0.7² + (-0.1)² = 0.49 + 0.01 + 0.49 + 0.01 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.7 \\\\ 0.1 \\\\ 0.7 \\\\ -0.1 \\end{bmatrix}',
            probabilityVerificationLatex: '0.49 + 0.01 + 0.49 + 0.01 = 1.00',
            traceTokens: [
              { tokenId: 'd15t2-pars', label: 'Parseval Sum = 1.00', latex: '\\sum |\\langle e_k|\\psi\\rangle|^2 = 1', role: 'intermediate' },
              { tokenId: 'd15t2-l1', label: 'Q-Basis Coords |ψ₁⟩', latex: '[0.7, 0.1, 0.7, -0.1]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Odd-Basis Sign Flip U₂ = diag(1, -1, 1, -1)',
            gateName: 'Basis Reflection U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3} (U_2)_{j,k}\\,\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (1)(0.7) = 0.7,\\quad \\psi_{2,1} = (-1)(0.1) = -0.1',
              '\\psi_{2,2} = (1)(0.7) = 0.7,\\quad \\psi_{2,3} = (-1)(-0.1) = +0.1',
            ],
            arithmeticBreakdown: [
              'Reflects coordinates along orthonormal axes e₁ and e₃ while keeping e₀ and e₂ fixed',
              'Norm preserved: 0.49 + 0.01 + 0.49 + 0.01 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.7 \\\\ -0.1 \\\\ 0.7 \\\\ 0.1 \\end{bmatrix}',
            probabilityVerificationLatex: '0.49 + 0.01 + 0.49 + 0.01 = 1.00',
            traceTokens: [
              { tokenId: 'd15t2-l1', label: 'Input |ψ₁⟩', latex: '[0.7, 0.1, 0.7, -0.1]^T', role: 'input' },
              { tokenId: 'd15t2-l2', label: 'Reflected |ψ₂⟩', latex: '[0.7, -0.1, 0.7, 0.1]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Orthonormal Synthesis U₃ = Q (∑ c_k |e_k⟩)',
            gateName: 'Orthonormal Synthesis Q',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.6 & -0.8 \\\\ 0 & 0 & 0.8 & 0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = Q|\\psi_2\\rangle = \\sum_{k=0}^{3} \\psi_{2,k}\\,|e_k\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (0.8)(0.7) + (-0.6)(-0.1) = 0.56 + 0.06 = 0.62',
              '\\psi_{3,1} = (0.6)(0.7) + (0.8)(-0.1) = 0.42 - 0.08 = 0.34',
              '\\psi_{3,2} = (0.6)(0.7) + (-0.8)(0.1) = 0.42 - 0.08 = 0.34',
              '\\psi_{3,3} = (0.8)(0.7) + (0.6)(0.1) = 0.56 + 0.06 = 0.62',
            ],
            arithmeticBreakdown: [
              'Produces a symmetric palindromic state [0.62, 0.34, 0.34, 0.62]ᵀ',
              'Norm² check: 0.62² + 0.34² + 0.34² + 0.62² = 0.3844 + 0.1156 + 0.1156 + 0.3844 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.62 \\\\ 0.34 \\\\ 0.34 \\\\ 0.62 \\end{bmatrix}',
            probabilityVerificationLatex: '0.3844 + 0.1156 + 0.1156 + 0.3844 = 1.0000',
            traceTokens: [
              { tokenId: 'd15t2-l2', label: 'Input |ψ₂⟩', latex: '[0.7, -0.1, 0.7, 0.1]^T', role: 'input' },
              { tokenId: 'd15t2-l3', label: 'Synthesized |ψ₃⟩', latex: '[0.62, 0.34, 0.34, 0.62]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Orthonormal Walsh-Hadamard Basis Transform U₄ = H ⊗ H',
            gateName: 'Orthonormal Basis H⊗H',
            matrixLatex:
              'U_4 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (H\\otimes H)|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3} (U_4)_{j,k}\\,\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5(0.62 + 0.34 + 0.34 + 0.62) = 0.5(1.92) = 0.96',
              '\\psi_{4,1} = 0.5(0.62 - 0.34 + 0.34 - 0.62) = 0',
              '\\psi_{4,2} = 0.5(0.62 + 0.34 - 0.34 - 0.62) = 0',
              '\\psi_{4,3} = 0.5(0.62 - 0.34 - 0.34 + 0.62) = 0.5(0.56) = 0.28',
            ],
            arithmeticBreakdown: [
              'Palindromic symmetry causes exact destructive cancellation in |01⟩ and |10⟩',
              'Leaves clean even-parity entangled output 0.96|00⟩ + 0.28|11⟩ with probabilities [0.9216, 0, 0, 0.0784]',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.96 \\\\ 0 \\\\ 0 \\\\ 0.28 \\end{bmatrix}',
            probabilityVerificationLatex: '0.96^2 + 0 + 0 + 0.28^2 = 0.9216 + 0.0784 = 1.0000',
            traceTokens: [
              { tokenId: 'd15t2-l3', label: 'Palindromic |ψ₃⟩', latex: '[0.62,0.34,0.34,0.62]^T', role: 'input' },
              { tokenId: 'd15t2-l4', label: 'Final |ψ₄⟩', latex: '[0.96, 0, 0, 0.28]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = (H\\otimes H)\\,Q\\,U_2\\,Q^T|++\\rangle = 0.96|00\\rangle + 0.28|11\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector([0.5, 0.5, 0.5, 0.5])
Q = Operator([[0.8,-0.6,0,0],[0.6,0.8,0,0],[0,0,0.6,-0.8],[0,0,0.8,0.6]])
U2 = Operator(np.diag([1, -1, 1, -1]))
HH = Operator(0.5 * np.array([[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]]))

print("Q^T Q == I4:", np.allclose(Q.data.T @ Q.data, np.eye(4)))
psi1 = psi0.evolve(Q.adjoint())
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(Q)
psi4 = psi3.evolve(HH)

print("Layer 1 (Q-basis):", np.round(psi1.data.real, 4))
print("Layer 2:", np.round(psi2.data.real, 4))
print("Layer 3 (Z-basis):", np.round(psi3.data.real, 4))
print("Layer 4 (H⊗H):", np.round(psi4.data.real, 4))
print("Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Q^T Q == I4: True
Layer 1 (Q-basis): [ 0.7  0.1  0.7 -0.1]
Layer 2: [ 0.7 -0.1  0.7  0.1]
Layer 3 (Z-basis): [0.62 0.34 0.34 0.62]
Layer 4 (H⊗H): [0.96 0.   0.   0.28]
Probabilities: [0.9216 0.     0.     0.0784]`,
      },
      useCase: {
        title: 'Orthonormal Bell-Basis & QFT-Basis Decoders in Qiskit QuantumCircuit',
        libraryMapping:
          'Qiskit’s `Statevector.probabilities_dict()` measures in the standard orthonormal basis, while appending `Q†` (such as the Bell decoder `cx(0,1); h(0)`) decodes any orthonormal basis cleanly into classical bitstrings.',
        algorithmicRole:
          'Guarantees zero cross-talk between distinct basis codewords in quantum communication (Superdense Coding) and quantum error correction.',
        classicalAnalogy:
          'Identical to Orthogonal Frequency-Division Multiplexing (OFDM) in 5G/Wi-Fi, where orthogonal sinusoidal subcarriers transmit independent data streams without mutual interference.',
      },
      recap: [
        'Two quantum states are orthogonal iff ⟨u|v⟩ = 0, making them 100% distinguishable in one measurement.',
        'An orthonormal basis satisfies ⟨e_j|e_k⟩ = δ_{jk}, equivalent to Q†Q = I.',
        'Coordinates in any orthonormal basis are direct inner products c_k = ⟨e_k|ψ⟩.',
        'Parseval’s Identity guarantees ∑|⟨e_k|ψ⟩|² = 1 across every orthonormal basis.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.5679,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Parseval-Conserved Orthonormal Projection & Even-Parity Output [0.96, 0, 0, 0.28]ᵀ',
      },
    },
    {
      id: 'd15-t3',
      dayNumber: 15,
      topicNumber: 3,
      title: 'Cauchy-Schwarz & Triangle Inequalities',
      subtitle:
        'Bounding complex overlaps |⟨u|v⟩| ≤ ‖u‖‖v‖, proving Born probability bounds ≤ 1, Triangle Inequality ‖u+v‖ ≤ ‖u‖+‖v‖, and Robertson-Heisenberg uncertainty',
      definition: {
        intuition:
          'The Cauchy-Schwarz Inequality |⟨u|v⟩| ≤ ‖u‖ · ‖v‖ is the single most important inequality in inner-product geometry: it proves that the magnitude of an inner product can NEVER exceed the product of the two vector lengths, with equality if and only if u and v are scalar multiples of each other (u = c·v). From Cauchy-Schwarz immediately follows the Triangle Inequality ‖u + v‖ ≤ ‖u‖ + ‖v‖, ensuring Euclidean distance satisfies metric geometry.',
        formalLatex:
          '|\\langle u | v \\rangle| \\le \\|u\\|_2\\,\\|v\\|_2, \\qquad \\|u + v\\|_2 \\le \\|u\\|_2 + \\|v\\|_2',
        keyTerms: [
          {
            term: 'Cauchy-Schwarz Inequality |⟨u|v⟩| ≤ ‖u‖‖v‖',
            traceId: 'd15t3-cs',
            description:
              'Bounds state overlap and guarantees quantum fidelity F = |⟨φ|ψ⟩|² ≤ 1 for all unit-norm states.',
          },
          {
            term: 'Collinearity Equality Condition u = e^(iγ) v',
            traceId: 'd15t3-eq',
            description:
              'For normalized quantum states, |⟨φ|ψ⟩| = 1 holds if and only if |φ⟩ and |ψ⟩ represent the exact same physical state up to global phase.',
          },
          {
            term: 'Triangle Inequality ‖u + v‖ ≤ ‖u‖ + ‖v‖',
            traceId: 'd15t3-tri',
            description:
              'Bounds cumulative gate approximation error (Solovay-Kitaev & Trotter error accumulation across circuit depth).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Two pillars of quantum physics are direct corollaries of Cauchy-Schwarz and the Triangle Inequality: (1) Heisenberg’s Uncertainty Principle ΔA · ΔB ≥ ½|⟨[A, B]⟩| is proved in three lines by applying Cauchy-Schwarz to vectors |(A − ⟨A⟩)ψ⟩ and |(B − ⟨B⟩)ψ⟩; and (2) Fault-Tolerant Circuit Error Budgeting relies on the Triangle Inequality ‖U_ideal − U_noisy‖ ≤ ∑ ‖U_k − Ũ_k‖, proving that errors across m sequential quantum gates accumulate at most linearly!',
        quantumDomains: [
          'Rigorous Proof of the Heisenberg-Robertson Uncertainty Relation ΔA·ΔB ≥ ½|⟨[A,B]⟩|',
          'Linear Gate-Error Accumulation Bound ‖U₄U₃U₂U₁ − Ũ₄Ũ₃Ũ₂Ũ₁‖ ≤ ∑ ε_k in Circuit Compilation',
          'Guaranteeing Valid Born Probabilities 0 ≤ |⟨φ|ψ⟩|² ≤ 1',
        ],
        coreIdentityLatex:
          '\\Delta A \\cdot \\Delta B = \\|(A-\\langle A\\rangle)\\psi\\|\\,\\|(B-\\langle B\\rangle)\\psi\\| \\ge |\\langle \\psi|(A-\\langle A\\rangle)(B-\\langle B\\rangle)|\\psi\\rangle| \\ge \\tfrac{1}{2}|\\langle [A,B] \\rangle|',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\|u + v\\|^2 = \\|u\\|^2 + 2\\operatorname{Re}\\langle u|v\\rangle + \\|v\\|^2 \\le \\|u\\|^2 + 2|\\langle u|v\\rangle| + \\|v\\|^2 \\le (\\|u\\| + \\|v\\|)^2',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Cauchy-Schwarz on Normalized 2-Qubit States u and v',
            formulaLatex:
              'u = [0.6, 0.8, 0, 0]^T,\\; v = [0.8, 0, 0.6, 0]^T \\implies |\\langle u|v\\rangle| = |(0.6)(0.8)| = 0.48 \\le (1)(1) = 1.00',
            explanation:
              'Strict inequality 0.48 < 1 proves u and v are linearly independent quantum states.',
            traceIds: ['d15t3-cs'],
          },
          {
            stepNumber: 2,
            title: 'Verify Triangle Inequality ‖u + v‖ ≤ ‖u‖ + ‖v‖ Numerically',
            formulaLatex:
              'u + v = [1.4, 0.8, 0.6, 0]^T \\implies \\|u+v\\|_2 = \\sqrt{1.96 + 0.64 + 0.36} = \\sqrt{2.96} \\approx 1.7205 \\le 1 + 1 = 2.00',
            explanation:
              'Non-collinear interference yields 1.7205, strictly below the constructive upper bound 2.00.',
            traceIds: ['d15t3-tri'],
          },
          {
            stepNumber: 3,
            title: 'Track Overlap |⟨v|ψ_m⟩| ≤ 1 Across 4 Sequential Unitary Layers',
            formulaLatex:
              '0.48 \\xrightarrow{U_1} 0.96 \\xrightarrow{U_2} 0.60 \\xrightarrow{U_3} 0.936 \\xrightarrow{U_4} 0.96 \\le 1.00',
            explanation:
              'Every unitary transformation keeps |⟨v|ψ_m⟩| bounded within [0, 1] by Cauchy-Schwarz.',
            traceIds: ['d15t3-cs', 'd15t3-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Cauchy-Schwarz Overlap & Triangle Bound Verification Against Target State |v⟩ = [0.8, 0, 0.6, 0]ᵀ',
        scenarioDescription:
          'Start with |ψ₀⟩ = u = [0.6, 0.8, 0, 0]ᵀ and fixed target |v⟩ = [0.8, 0, 0.6, 0]ᵀ (initial overlap 0.48, triangle distance ‖ψ₀ − v‖ = √(0.04+0.64+0.36) = √1.04 ≈ 1.0198). Layer 1 applies SWAP to boost overlap to 0.96; Layer 2 applies a Householder-type block reflection U₂; Layer 3 flips the negative phase on |10⟩ via U₃ = diag(1, 1, -1, 1); and Layer 4 re-applies U₄ = U₂, yielding |ψ₄⟩ = [0.936, 0, 0.352, 0]ᵀ with exact overlap ⟨v|ψ₄⟩ = 0.9600 ≤ 1.0000.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.6 \\\\ 0.8 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad |v\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd15t3-v1',
            symbol: '|\\psi_0\\rangle = [0.6, 0.8, 0, 0]^T,\\; |v\\rangle = [0.8, 0, 0.6, 0]^T',
            latex: '\\|\\psi_0\\|_2 = 1.0,\\quad \\|v\\|_2 = 1.0,\\quad \\|\\psi_0 + v\\|_2 = \\sqrt{2.96} \\approx 1.7205',
            valueDisplay: 'Initial Probe & Target Unit States',
            tag: 'User-Defined',
            explanation: 'Non-collinear unit vectors demonstrating strict Cauchy-Schwarz and Triangle bounds.',
          },
          {
            id: 'd15t3-v2',
            symbol: '|\\langle v | \\psi_m \\rangle| \\le \\|v\\|_2\\|\\psi_m\\|_2 = 1.00',
            latex: '\\|u + v\\|_2 \\le \\|u\\|_2 + \\|v\\|_2 = 2.00',
            valueDisplay: 'Universal Cauchy-Schwarz & Triangle Ceiling',
            tag: 'Constant',
            explanation: 'Unbreakable upper bounds for all normalized vectors in Hilbert space.',
          },
          {
            id: 'd15t3-v3',
            symbol: '\\langle v | \\psi_4 \\rangle = 0.9600 \\le 1.0000',
            latex: '|\\psi_4\\rangle = [0.936, 0, 0.352, 0]^T,\\quad \\|\\psi_4 - v\\|_2 = \\sqrt{0.08} \\approx 0.2828',
            valueDisplay: 'Final Tight Overlap & Euclidean Distance',
            tag: 'Formula-Defined',
            explanation: 'Note ‖ψ₄ − v‖² = 2 − 2⟨v|ψ₄⟩ = 2 − 1.92 = 0.08 (exact geometric identity!).',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — SWAP Gate Moves Amplitude Into Target Support',
            gateName: 'SWAP Gate U₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle,\\quad |\\langle v|\\psi_1\\rangle| \\le \\|v\\|\\|\\psi_1\\|',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.6,\\; \\psi_{1,1} = 0,\\; \\psi_{1,2} = 0.8,\\; \\psi_{1,3} = 0',
              '\\langle v|\\psi_1\\rangle = (0.8)(0.6) + (0.6)(0.8) = 0.48 + 0.48 = 0.96 \\le 1.00',
            ],
            arithmeticBreakdown: [
              'Overlap jumps from 0.48 to 0.96, approaching the Cauchy-Schwarz ceiling 1.00',
              'Triangle sum norm: ‖ψ₁ + v‖ = √(1.4² + 1.4²) = √3.92 ≈ 1.9799 ≤ 2.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{bmatrix}, \\quad |\\langle v|\\psi_1\\rangle| = 0.96 \\le 1',
            probabilityVerificationLatex: '0.6^2 + 0.8^2 = 1.00',
            traceTokens: [
              { tokenId: 'd15t3-cs', label: 'Cauchy-Schwarz 0.96 ≤ 1', latex: '|\\langle v|\\psi_1\\rangle| \\le 1', role: 'intermediate' },
              { tokenId: 'd15t3-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0.6, 0, 0.8, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Subspace Reflection U₂ Mapping |v⟩ to |00⟩',
            gateName: 'Subspace Reflector U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.8 & 0 & 0.6 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0.6 & 0 & -0.8 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3} (U_2)_{j,k}\\,\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (0.8)(0.6) + (0.6)(0.8) = 0.48 + 0.48 = 0.96',
              '\\psi_{2,2} = (0.6)(0.6) + (-0.8)(0.8) = 0.36 - 0.64 = -0.28',
              '\\langle v|\\psi_2\\rangle = (0.8)(0.96) + (0.6)(-0.28) = 0.768 - 0.168 = 0.600 \\le 1.00',
            ],
            arithmeticBreakdown: [
              'Notice Row 0 of U₂ IS ⟨v|, so ψ_{2,0} directly equals ⟨v|ψ₁⟩ = 0.96!',
              'Norm check: 0.96² + (-0.28)² = 0.9216 + 0.0784 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.96 \\\\ 0 \\\\ -0.28 \\\\ 0 \\end{bmatrix}, \\quad |\\langle v|\\psi_2\\rangle| = 0.60 \\le 1',
            probabilityVerificationLatex: '0.96^2 + (-0.28)^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd15t3-l1', label: 'Input |ψ₁⟩', latex: '[0.6, 0, 0.8, 0]^T', role: 'input' },
              { tokenId: 'd15t3-l2', label: 'Reflected |ψ₂⟩', latex: '[0.96, 0, -0.28, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Sign-Alignment Phase Gate U₃ = diag(1, 1, -1, 1)',
            gateName: 'Phase Flip U₃',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle,\\quad \\psi_{3,j} = \\sum_{k=0}^{3} (U_3)_{j,k}\\,\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (1)(0.96) = 0.96,\\quad \\psi_{3,2} = (-1)(-0.28) = +0.28',
              '\\langle v|\\psi_3\\rangle = (0.8)(0.96) + (0.6)(0.28) = 0.768 + 0.168 = 0.936 \\le 1.00',
            ],
            arithmeticBreakdown: [
              'Flipping -0.28 to +0.28 converts destructive subtraction into constructive addition: 0.768 + 0.168 = 0.936',
              'Unit norm remains 0.9216 + 0.0784 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.96 \\\\ 0 \\\\ 0.28 \\\\ 0 \\end{bmatrix}, \\quad |\\langle v|\\psi_3\\rangle| = 0.936 \\le 1',
            probabilityVerificationLatex: '0.96^2 + 0.28^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd15t3-l2', label: 'Input |ψ₂⟩', latex: '[0.96, 0, -0.28, 0]^T', role: 'input' },
              { tokenId: 'd15t3-l3', label: 'Positive |ψ₃⟩', latex: '[0.96, 0, 0.28, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Second Subspace Reflection U₄ = U₂ Verifying Overlap Ceiling',
            gateName: 'Subspace Reflector U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0.8 & 0 & 0.6 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0.6 & 0 & -0.8 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\quad |\\langle v|\\psi_4\\rangle| \\le \\|v\\|_2\\|\\psi_4\\|_2 = 1',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (0.8)(0.96) + (0.6)(0.28) = 0.768 + 0.168 = 0.936',
              '\\psi_{4,2} = (0.6)(0.96) + (-0.8)(0.28) = 0.576 - 0.224 = 0.352',
              '\\langle v|\\psi_4\\rangle = (0.8)(0.936) + (0.6)(0.352) = 0.7488 + 0.2112 = 0.9600 \\le 1.0000',
            ],
            arithmeticBreakdown: [
              'Final state [0.936, 0, 0.352, 0]ᵀ satisfies 0.936² + 0.352² = 0.876096 + 0.123904 = 1.000000',
              'Triangle distance ‖ψ₄ − v‖₂ = √((0.136)² + (-0.248)²) = √(0.018496 + 0.061504) = √0.08 ≈ 0.2828 ≤ 2.00',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.936 \\\\ 0 \\\\ 0.352 \\\\ 0 \\end{bmatrix}, \\quad \\langle v|\\psi_4\\rangle = 0.9600 \\le 1.0000',
            probabilityVerificationLatex: '0.936^2 + 0.352^2 = 0.8761 + 0.1239 = 1.0000',
            traceTokens: [
              { tokenId: 'd15t3-tri', label: 'Distance ‖ψ₄−v‖ = 0.2828', latex: '\\|\\psi_4-v\\|_2 \\le 2', role: 'intermediate' },
              { tokenId: 'd15t3-l4', label: 'Final |ψ₄⟩', latex: '[0.936, 0, 0.352, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\langle v|\\psi_4\\rangle| = 0.9600 \\le \\|v\\|_2\\|\\psi_4\\|_2 = 1.0000, \\qquad \\|\\psi_4 + v\\|_2 = \\sqrt{3.92} \\approx 1.9799 \\le 2.0000',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

v = Statevector([0.8, 0.0, 0.6, 0.0])
psi0 = Statevector([0.6, 0.8, 0.0, 0.0])
U1 = Operator([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]])
U2 = Operator([[0.8,0,0.6,0],[0,1,0,0],[0.6,0,-0.8,0],[0,0,0,1]])
U3 = Operator(np.diag([1, 1, -1, 1]))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U2)

print("Initial ||psi0 + v||:", round(np.linalg.norm(psi0.data + v.data), 4), "<= 2.0")
print("Overlaps <v|psi_m>:", [round(abs(v.inner(s)), 4) for s in [psi0, psi1, psi2, psi3, psi4]])
print("Layer 4 Statevector:", np.round(psi4.data.real, 4))
print("Final ||psi4 - v||:", round(np.linalg.norm(psi4.data - v.data), 4))`,
        expectedOutput: `Initial ||psi0 + v||: 1.7205 <= 2.0
Overlaps <v|psi_m>: [0.48, 0.96, 0.6, 0.936, 0.96]
Layer 4 Statevector: [0.936 0.    0.352 0.   ]
Final ||psi4 - v||: 0.2828`,
      },
      useCase: {
        title: 'Circuit Compilation Error Bounds & Heisenberg Uncertainty in Quantum Control',
        libraryMapping:
          'Qiskit transpiler verification (`Operator(circ_approx).equiv(target)` and `diamond_norm`) bounds cumulative approximation error across multi-layer gates directly via the Triangle Inequality.',
        algorithmicRole:
          'Proves that approximating each of L quantum gates to precision ε/L guarantees total circuit state error ≤ ε (foundation of the Solovay-Kitaev Theorem and Trotter error bounds).',
        classicalAnalogy:
          'Corresponds to bounding Pearson correlation coefficient |r| ≤ 1 in statistics and proving the Euclidean shortest-path triangle rule in geometry.',
      },
      recap: [
        'Cauchy-Schwarz: |⟨u|v⟩| ≤ ‖u‖₂‖v‖₂, with equality iff u and v are collinear (same quantum ray).',
        'Triangle Inequality: ‖u + v‖₂ ≤ ‖u‖₂ + ‖v‖₂, proved directly from Cauchy-Schwarz.',
        'Cauchy-Schwarz proves both Born fidelity bounds (0 ≤ F ≤ 1) and the Heisenberg Uncertainty Principle.',
        'The Triangle Inequality guarantees that small gate errors accumulate at most linearly with circuit depth.',
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 0.7202,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Cauchy-Schwarz Overlap Cone (0.96 ≤ 1.00) & Triangle Vector Distance on the Unit Sphere',
      },
    },
    {
      id: 'd15-t4',
      dayNumber: 15,
      topicNumber: 4,
      title: 'Gram-Schmidt Orthonormalization Process',
      subtitle:
        'Sequential orthogonal projection subtraction u_k = w_k − ∑_{j<k} ⟨e_j|w_k⟩ e_j, normalization e_k = u_k/‖u_k‖, and QR unitary completion',
      definition: {
        intuition:
          'Given any linearly independent set of vectors {w₀, w₁, …, w_{m-1}} in ℂⁿ, the Gram-Schmidt process converts them step-by-step into an orthonormal basis {e₀, e₁, …, e_{m-1}} spanning the exact same subspace. At step k, you subtract off the shadow (orthogonal projection) of w_k along every previously built orthonormal vector e_j (j < k), leaving a purely perpendicular residual u_k, and then divide u_k by its Euclidean norm ‖u_k‖₂.',
        formalLatex:
          'u_k = w_k - \\sum_{j=0}^{k-1} \\langle e_j | w_k \\rangle\\, e_j, \\qquad e_k = \\frac{u_k}{\\|u_k\\|_2}',
        keyTerms: [
          {
            term: 'Orthogonal Projection Subtraction ⟨e_j|w_k⟩ e_j',
            traceId: 'd15t4-proj',
            description:
              'Removes the component of w_k already lying along previously orthonormalized basis vector e_j.',
          },
          {
            term: 'QR Factorization W = Q R',
            traceId: 'd15t4-qr',
            description:
              'Matrix form of Gram-Schmidt: Q has orthonormal columns e_k and R is upper-triangular with entries R_{jk} = ⟨e_j|w_k⟩.',
          },
          {
            term: 'Unitary Gate Completion from Partial Basis States',
            traceId: 'd15t4-comp',
            description:
              'Given a single target state |ψ⟩ = e₀, Gram-Schmidt fills in the remaining 2ⁿ−1 orthonormal columns to construct a full valid quantum gate U.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Whenever you need to build a quantum state-preparation circuit U such that U|00⟩ = |ψ_target⟩, you only know Column 0 of U! How do Qiskit and PennyLane fill in Columns 1, 2, and 3 so that U is strictly unitary (U†U = I)? They run Gram-Schmidt (or Householder QR) to complete Column 0 into a full 2ⁿ×2ⁿ orthonormal unitary matrix! It is also essential for orthogonalizing degenerate eigenvectors inside an eigenspace E_λ and for Krylov/Lanczos quantum subspace diagonalization.',
        quantumDomains: [
          'Unitary Gate Completion for State Preparation U|0…0⟩ = |ψ_target⟩',
          'Orthonormalizing Degenerate Eigenvectors Inside Quantum Eigenspaces',
          'Quantum Krylov & Lanczos Subspace Diagonalization (QSD) Algorithms',
        ],
        coreIdentityLatex:
          'W = Q R, \\quad Q^\\dagger Q = I_4, \\quad R_{j,k} = \\langle e_j | w_k \\rangle \\; (j < k), \\quad R_{k,k} = \\|u_k\\|_2 > 0',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'w_0 = \\begin{bmatrix}3\\\\4\\\\0\\\\0\\end{bmatrix},\\; w_1 = \\begin{bmatrix}0\\\\5\\\\0\\\\0\\end{bmatrix} \\xrightarrow{\\text{Gram-Schmidt}} e_0 = \\begin{bmatrix}0.6\\\\0.8\\\\0\\\\0\\end{bmatrix},\\; e_1 = \\begin{bmatrix}-0.8\\\\0.6\\\\0\\\\0\\end{bmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Normalize First Vector w₀ to Obtain Orthonormal Vector e₀',
            formulaLatex:
              '\\|w_0\\|_2 = \\sqrt{3^2 + 4^2} = 5 \\implies e_0 = \\frac{1}{5}\\begin{bmatrix}3\\\\4\\\\0\\\\0\\end{bmatrix} = \\begin{bmatrix}0.6\\\\0.8\\\\0\\\\0\\end{bmatrix}',
            explanation:
              'First diagonal entry of R is R_{00} = ‖w₀‖₂ = 5.',
            traceIds: ['d15t4-qr', 'd15t4-l1'],
          },
          {
            stepNumber: 2,
            title: 'Project w₁ onto e₀ and Subtract to Get Orthogonal Residual u₁',
            formulaLatex:
              '\\langle e_0 | w_1 \\rangle = (0.6)(0) + (0.8)(5) = 4.0 \\implies u_1 = \\begin{bmatrix}0\\\\5\\\\0\\\\0\\end{bmatrix} - 4.0\\begin{bmatrix}0.6\\\\0.8\\\\0\\\\0\\end{bmatrix} = \\begin{bmatrix}-2.4\\\\1.8\\\\0\\\\0\\end{bmatrix}',
            explanation:
              'Check orthogonality immediately: ⟨e₀|u₁⟩ = (0.6)(-2.4) + (0.8)(1.8) = -1.44 + 1.44 = 0!',
            traceIds: ['d15t4-proj'],
          },
          {
            stepNumber: 3,
            title: 'Normalize u₁ and Complete the Full 4×4 Unitary Gate Q',
            formulaLatex:
              '\\|u_1\\|_2 = \\sqrt{(-2.4)^2 + 1.8^2} = \\sqrt{9} = 3 \\implies e_1 = \\begin{bmatrix}-0.8\\\\0.6\\\\0\\\\0\\end{bmatrix},\\; Q = \\begin{bmatrix}0.6&-0.8&0&0\\\\0.8&0.6&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}',
            explanation:
              'Appending |10⟩ and |11⟩ completes a 100% unitary 2-qubit state-preparation gate satisfying Q†Q = I₄ and QR = [w₀, w₁, e₂, e₃].',
            traceIds: ['d15t4-comp', 'd15t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Gram-Schmidt Unitary Completion Circuit: Preparing e₀, Entangling via CNOT, Complex Phasing & Uncomputing with Qᵀ',
        scenarioDescription:
          'Using the 4×4 unitary Q = [e₀, e₁, |10⟩, |11⟩] synthesized via Gram-Schmidt from non-orthogonal vectors w₀ = [3, 4, 0, 0]ᵀ and w₁ = [0, 5, 0, 0]ᵀ, start at |ψ₀⟩ = |00⟩ = [1, 0, 0, 0]ᵀ. Layer 1 applies U₁ = Q to prepare the normalized state e₀ = [0.6, 0.8, 0, 0]ᵀ; Layer 2 entangles the register via reversed CNOT₁→₀; Layer 3 applies a complex phase gate U₃ = diag(1, 1, 1, i) on |11⟩; and Layer 4 applies the inverse Gram-Schmidt basis map U₄ = Qᵀ.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad W = \\begin{bmatrix}3&0&0&0\\\\4&5&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix} = Q R',
        taggedValues: [
          {
            id: 'd15t4-v1',
            symbol: 'w_0 = [3, 4, 0, 0]^T,\\; w_1 = [0, 5, 0, 0]^T',
            latex: '\\langle w_0 | w_1 \\rangle = 20 \\neq 0',
            valueDisplay: 'Non-Orthogonal Raw Input Vectors',
            tag: 'User-Defined',
            explanation: 'Skewed initial vectors requiring Gram-Schmidt orthogonalization.',
          },
          {
            id: 'd15t4-v2',
            symbol: 'R = \\begin{bmatrix}5&4&0&0\\\\0&3&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix},\\; Q^T Q = I_4',
            latex: '\\langle e_0 | e_1 \\rangle = 0,\\quad \\|e_0\\|_2 = \\|e_1\\|_2 = 1',
            valueDisplay: 'Upper-Triangular R & Orthonormal Q',
            tag: 'Constant',
            explanation: 'QR factorization identity satisfied identically by the Gram-Schmidt output.',
          },
          {
            id: 'd15t4-v3',
            symbol: '|\\psi_4\\rangle = [0.36, -0.48, 0, 0.8i]^T',
            latex: 'P(00) = 0.1296,\\; P(01) = 0.2304,\\; P(11) = 0.6400',
            valueDisplay: 'Final Uncomputed Probability Split',
            tag: 'Formula-Defined',
            explanation: 'Exact rational sum: 0.1296 + 0.2304 + 0.6400 = 1.0000.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Gram-Schmidt State-Preparation Gate U₁ = Q',
            gateName: 'Gram-Schmidt Unitary Q',
            matrixLatex:
              'U_1 = Q = \\begin{bmatrix} 0.6 & -0.8 & 0 & 0 \\\\ 0.8 & 0.6 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = Q|00\\rangle = e_0 = \\frac{w_0}{\\|w_0\\|_2}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (0.6)(1) = 0.6,\\quad \\psi_{1,1} = (0.8)(1) = 0.8,\\quad \\psi_{1,2} = 0,\\; \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Multiplying Q by |00⟩ prepares the exact normalized Gram-Schmidt vector e₀ = [0.6, 0.8, 0, 0]ᵀ',
              'Unit norm verified: 0.6² + 0.8² = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.6 \\\\ 0.8 \\\\ 0 \\\\ 0 \\end{bmatrix} = e_0',
            probabilityVerificationLatex: '0.6^2 + 0.8^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd15t4-qr', label: 'Gram-Schmidt Q', latex: 'Q = [e_0, e_1, |10\\rangle, |11\\rangle]', role: 'operator' },
              { tokenId: 'd15t4-l1', label: 'Prepared e₀', latex: '[0.6, 0.8, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Reversed Entangling Gate U₂ = CNOT₁→₀',
            gateName: 'CNOT₁→₀ Gate U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3} (U_2)_{j,k}\\,\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (1)(0.6) = 0.6,\\quad \\psi_{2,1} = (1)(0) = 0',
              '\\psi_{2,2} = (1)(0) = 0,\\quad \\psi_{2,3} = (1)(0.8) = 0.8',
            ],
            arithmeticBreakdown: [
              'Maps |01⟩ → |11⟩, creating an entangled Bell-type superposition 0.6|00⟩ + 0.8|11⟩',
              'Norm preserved: 0.36 + 0.64 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0 \\\\ 0.8 \\end{bmatrix}',
            probabilityVerificationLatex: '0.6^2 + 0 + 0 + 0.8^2 = 1.00',
            traceTokens: [
              { tokenId: 'd15t4-l1', label: 'Input e₀', latex: '[0.6, 0.8, 0, 0]^T', role: 'input' },
              { tokenId: 'd15t4-l2', label: 'Entangled |ψ₂⟩', latex: '[0.6, 0, 0, 0.8]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Controlled Imaginary Phase Gate U₃ = diag(1, 1, 1, i)',
            gateName: 'Controlled-S Gate U₃',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle,\\quad \\psi_{3,j} = \\sum_{k=0}^{3} (U_3)_{j,k}\\,\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (1)(0.6) = 0.6,\\quad \\psi_{3,1} = 0,\\quad \\psi_{3,2} = 0,\\quad \\psi_{3,3} = (i)(0.8) = 0.8i',
            ],
            arithmeticBreakdown: [
              'Attaches a +90° relative phase to the entangled |11⟩ branch',
              'Norm check: 0.6² + |0.8i|² = 0.36 + 0.64 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0 \\\\ 0.8i \\end{bmatrix}',
            probabilityVerificationLatex: '0.6^2 + |0.8i|^2 = 1.00',
            traceTokens: [
              { tokenId: 'd15t4-l2', label: 'Input |ψ₂⟩', latex: '[0.6, 0, 0, 0.8]^T', role: 'input' },
              { tokenId: 'd15t4-l3', label: 'Phased |ψ₃⟩', latex: '[0.6, 0, 0, 0.8i]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Gram-Schmidt Adjoint Analysis Gate U₄ = Qᵀ',
            gateName: 'Adjoint Basis Map Qᵀ',
            matrixLatex:
              'U_4 = Q^T = \\begin{bmatrix} 0.6 & 0.8 & 0 & 0 \\\\ -0.8 & 0.6 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = Q^T|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3} (U_4)_{j,k}\\,\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (0.6)(0.6) + (0.8)(0) = 0.36',
              '\\psi_{4,1} = (-0.8)(0.6) + (0.6)(0) = -0.48',
              '\\psi_{4,2} = (1)(0) = 0,\\quad \\psi_{4,3} = (1)(0.8i) = 0.8i',
            ],
            arithmeticBreakdown: [
              'Splits the 0.6|00⟩ branch across both Gram-Schmidt axes e₀ (0.36) and e₁ (-0.48)',
              'Born check: 0.36² + (-0.48)² + |0.8i|² = 0.1296 + 0.2304 + 0.6400 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.36 \\\\ -0.48 \\\\ 0 \\\\ 0.8i \\end{bmatrix}',
            probabilityVerificationLatex: '0.1296 + 0.2304 + 0 + 0.6400 = 1.0000',
            traceTokens: [
              { tokenId: 'd15t4-comp', label: 'Adjoint Qᵀ', latex: 'Q^\\dagger', role: 'operator' },
              { tokenId: 'd15t4-l4', label: 'Final |ψ₄⟩', latex: '[0.36, -0.48, 0, 0.8i]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'W = Q R, \\quad Q^\\dagger Q = I_4, \\quad |\\psi_4\\rangle = Q^T U_3 U_2 Q |00\\rangle = 0.36|00\\rangle - 0.48|01\\rangle + 0.8i|11\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

# Gram-Schmidt QR decomposition of W = [w0, w1, e2, e3]
w0 = np.array([3.0, 4.0, 0.0, 0.0])
w1 = np.array([0.0, 5.0, 0.0, 0.0])
e0 = w0 / np.linalg.norm(w0)
u1 = w1 - np.vdot(e0, w1) * e0
e1 = u1 / np.linalg.norm(u1)

Q = Operator(np.column_stack([e0, e1, [0,0,1,0], [0,0,0,1]]))
U2 = Operator([[1,0,0,0],[0,0,0,1],[0,0,1,0],[0,1,0,0]])
U3 = Operator(np.diag([1, 1, 1, 1j]))

psi0 = Statevector([1, 0, 0, 0])
psi1 = psi0.evolve(Q)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(Q.adjoint())

print("e0:", np.round(e0, 4), "e1:", np.round(e1, 4), "<e0|e1>:", round(np.vdot(e0, e1), 6))
print("Layer 4 Statevector:", np.round(psi4.data, 4))
print("Layer 4 Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `e0: [0.6 0.8 0.  0. ] e1: [-0.8  0.6  0.   0. ] <e0|e1>: 0.0
Layer 4 Statevector: [ 0.36+0.j  -0.48+0.j   0.  +0.j   0.  +0.8j]
Layer 4 Probabilities: [0.1296 0.2304 0.     0.64  ]`,
      },
      useCase: {
        title: 'Quantum State Preparation & Krylov Subspace Orthogonalization in SciPy / Qiskit',
        libraryMapping:
          'Using `Q, R = np.linalg.qr(W)` (modified Gram-Schmidt / Householder QR), engineers turn arbitrary linearly independent basis columns into a strictly unitary `qiskit.quantum_info.Operator(Q)`.',
        algorithmicRole:
          'Powers Modified Gram-Schmidt orthogonalization in Quantum Lanczos ground-state solvers and unitary extension of partial state-preparation circuits.',
        classicalAnalogy:
          'Core numerical linear algebra routine behind least-squares regression (`np.linalg.lstsq`), QR eigenvalue iteration, and orthogonal polynomial generation.',
      },
      recap: [
        'Gram-Schmidt subtracts projections onto all prior unit vectors: u_k = w_k − ∑_{j<k} ⟨e_j|w_k⟩ e_j, then sets e_k = u_k/‖u_k‖.',
        'In matrix form, Gram-Schmidt produces the factorization W = QR with unitary Q and upper-triangular R.',
        'Always verify orthogonality ⟨e_j|e_k⟩ = 0 immediately after each subtraction step.',
        'Unitary completion turns any single target state vector into a full valid 2ⁿ×2ⁿ quantum gate.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption: 'Gram-Schmidt Orthonormal Axes {e₀, e₁} & Final 4-Layer Quantum State Projection',
      },
    },
  ],
};
