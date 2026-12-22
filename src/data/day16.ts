import { DayModule } from '../types/syllabus';

export const day16Module: DayModule = {
  dayNumber: 16,
  phaseTitle: 'Phase 2: Core Linear Algebra & Matrix Theory (Days 8–16)',
  dayTheme:
    'Hermitian & Skew-Hermitian Operators, Unitary & Orthogonal Gates, Normal Matrices & Projectors (P²=P) & Phase 2 Consolidation Drills',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 15 Verified): Audited all 4 topics of Day 15 (Sesquilinear Inner Product Axioms, Orthogonality & Orthonormal Bases, Cauchy-Schwarz & Triangle Inequalities, and Gram-Schmidt Orthonormalization) against all 7 mandatory sections, 4×4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.',
  topics: [
    {
      id: 'd16-t1',
      dayNumber: 16,
      topicNumber: 1,
      title: 'Hermitian (A = A†) & Skew-Hermitian Matrices',
      subtitle:
        'Self-adjoint observables A = A† (real eigenvalues, real diagonals) vs. skew-Hermitian generators K = −K† = −iH generating unitary evolution e^(Kt)',
      definition: {
        intuition:
          'A square complex matrix A ∈ ℂ^{n×n} is Hermitian (self-adjoint) if it equals its own conjugate transpose: A = A† (meaning A_{jk} = A_{kj}*, so every diagonal entry is strictly real). A matrix K is Skew-Hermitian (anti-Hermitian) if K = −K† (purely imaginary diagonal entries). Multiplying any Hermitian matrix H by -i produces a Skew-Hermitian matrix K = −iH, and vice versa: every square matrix decomposes uniquely as M = H + K.',
        formalLatex:
          'A = A^\\dagger \\implies \\lambda_k \\in \\mathbb{R}; \\qquad K = -K^\\dagger \\implies \\lambda_k \\in i\\mathbb{R}; \\qquad K = -iH \\implies e^{Kt} = e^{-iHt} \\in U(n)',
        keyTerms: [
          {
            term: 'Hermitian Observable A = A†',
            traceId: 'd16t1-herm',
            description:
              'Every measurable physical quantity (Energy H, Spin X/Y/Z, Parity Z⊗Z) is Hermitian so measurement outcomes are always real.',
          },
          {
            term: 'Skew-Hermitian Generator K = −K† = −iH',
            traceId: 'd16t1-skew',
            description:
              'Forms the Lie algebra u(n): exponentiating any skew-Hermitian matrix produces a strictly unitary quantum gate U = e^K.',
          },
          {
            term: 'Real Expectation Value Guarantee ⟨ψ|H|ψ⟩ ∈ ℝ',
            traceId: 'd16t1-exp',
            description:
              'Because (⟨ψ|H|ψ⟩)* = ⟨ψ|H†|ψ⟩ = ⟨ψ|H|ψ⟩, the average measurement value of any Hermitian operator is guaranteed real.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Hermitian and Skew-Hermitian matrices form the twin mathematical backbone of quantum physics: physical observables and Hamiltonians are Hermitian (H = H†) so measured energies are real numbers, while the Schrödinger equation d|ψ⟩/dt = (−iH/ℏ)|ψ⟩ is driven by the Skew-Hermitian generator K = −iH/ℏ, guaranteeing that the time-evolution operator U(t) = e^(Kt) = e^(-iHt/ℏ) preserves unit probability for all time!',
        quantumDomains: [
          'Molecular & Spin Hamiltonians (H = ∑ c_k P_k, H = H†) in VQE & Quantum Chemistry',
          'Skew-Hermitian Generators K = −i(θ/2)σ_n of Continuous Pauli Rotation Gates R_n(θ) = e^K',
          'Antihermitian Coupled-Cluster Excitation Operators (T − T†) in UCCSD Ansätze',
        ],
        coreIdentityLatex:
          'H = H^\\dagger \\iff K = -iH \\text{ satisfies } K^\\dagger = (-iH)^\\dagger = +iH^\\dagger = +iH = -K',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'H = \\begin{bmatrix}1&0&0&0\\\\0&0&-i&0\\\\0&i&0&0\\\\0&0&0&-1\\end{bmatrix} = H^\\dagger, \\qquad K = -iH = \\begin{bmatrix}-i&0&0&0\\\\0&0&-1&0\\\\0&1&0&0\\\\0&0&0&i\\end{bmatrix} = -K^\\dagger',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Hermiticity H = H† Entry-by-Entry',
            formulaLatex:
              'H_{00}=1\\in\\mathbb{R},\\; H_{33}=-1\\in\\mathbb{R},\\; (H_{12})^* = (-i)^* = +i = H_{21} \\implies H = H^\\dagger',
            explanation:
              'Real diagonals and complex-conjugate mirror symmetry across the main diagonal confirm H is Hermitian.',
            traceIds: ['d16t1-herm', 'd16t1-l1'],
          },
          {
            stepNumber: 2,
            title: 'Construct Skew-Hermitian Generator K = −iH and Verify K† = −K',
            formulaLatex:
              'K_{00}=-i,\\; K_{33}=+i,\\; K_{12}=-1 = -K_{21}^* \\implies K^\\dagger = -K, \\quad K^\\dagger K = I_4',
            explanation:
              'Notice that because H² = I₄, K = -iH is simultaneously Skew-Hermitian AND Unitary!',
            traceIds: ['d16t1-skew', 'd16t1-l2'],
          },
          {
            stepNumber: 3,
            title: 'Verify Product Identity K · H = −iH² = −i I₄',
            formulaLatex:
              'K(H|\\psi_0\\rangle) = (-iH)(H|\\psi_0\\rangle) = -i(H^2|\\psi_0\\rangle) = -i|\\psi_0\\rangle',
            explanation:
              'Applying H followed by its skew-Hermitian partner K = -iH recovers |ψ₀⟩ up to the global phase -i.',
            traceIds: ['d16t1-exp', 'd16t1-l2'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Hermitian & Skew-Hermitian Pipeline: Evolving |ψ₀⟩ Through H = H†, K = −iH, Phase Restoration & Orthogonal Focus',
        scenarioDescription:
          'Starting from |ψ₀⟩ = [0.6, 0.8, 0, 0]ᵀ, Layer 1 applies the Hermitian-Unitary 2-qubit operator U₁ = H (with real eigenvalues {+1, +1, -1, -1} and complex off-diagonal entries ±i); Layer 2 applies its Skew-Hermitian partner U₂ = K = −iH (purely imaginary eigenvalues {±i}), verifying KH|ψ₀⟩ = −i|ψ₀⟩; Layer 3 cancels the −i global phase via U₃ = diag(i, i, 1, 1); and Layer 4 rotates the restored state cleanly onto |01⟩ via U₄.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.6 \\\\ 0.8 \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd16t1-v1',
            symbol: 'H_{12} = -i,\\; H_{21} = +i,\\; |\\psi_0\\rangle = [0.6, 0.8, 0, 0]^T',
            latex: '\\langle \\psi_0 | H | \\psi_0 \\rangle = (0.6)^2(1) + 0 = 0.36 \\in \\mathbb{R}',
            valueDisplay: 'Hermitian Observable & Real Expectation Value',
            tag: 'User-Defined',
            explanation: 'Non-diagonal complex Hermitian operator with exact real expectation 0.36.',
          },
          {
            id: 'd16t1-v2',
            symbol: 'K = -iH,\\; H^\\dagger = H,\\; K^\\dagger = -K',
            latex: 'K H = -i H^2 = -i I_4',
            valueDisplay: 'Hermitian / Skew-Hermitian Duality Constant',
            tag: 'Constant',
            explanation: 'Fundamental i-factor linking physical observables to Lie-algebra generators.',
          },
          {
            id: 'd16t1-v3',
            symbol: '|\\psi_2\\rangle = [-0.6i, -0.8i, 0, 0]^T,\\; |\\psi_4\\rangle = [0, 1, 0, 0]^T',
            latex: 'P(01) = 1.0000',
            valueDisplay: 'Verified Duality & Final Pure Output',
            tag: 'Formula-Defined',
            explanation: 'Exact layer-by-layer confirmation of Hermitian and skew-Hermitian actions.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Complex Hermitian Operator U₁ = H = H†',
            gateName: 'Hermitian Gate H',
            matrixLatex:
              'U_1 = H = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & -i & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = H|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\sum_{k=0}^{3} H_{j,k}\\,\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (1)(0.6) = 0.6',
              '\\psi_{1,1} = (-i)(0) = 0',
              '\\psi_{1,2} = (i)(0.8) = 0.8i',
              '\\psi_{1,3} = (-1)(0) = 0',
            ],
            arithmeticBreakdown: [
              'Maps real 0.8|01⟩ to imaginary 0.8i|10⟩ via the Pauli-Y middle block [[0,-i],[i,0]]',
              'Expectation check ⟨ψ₀|ψ₁⟩ = (0.6)(0.6) + (0.8)(0) = 0.36 ∈ ℝ',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '|0.6|^2 + |0.8i|^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd16t1-herm', label: 'Hermitian H = H†', latex: 'H = H^\\dagger', role: 'operator' },
              { tokenId: 'd16t1-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0.6, 0, 0.8i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Skew-Hermitian Partner Gate U₂ = K = −iH = −K†',
            gateName: 'Skew-Hermitian K',
            matrixLatex:
              'U_2 = K = \\begin{bmatrix} -i & 0 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = K|\\psi_1\\rangle = (-iH)H|\\psi_0\\rangle = -i|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (-i)(0.6) = -0.6i',
              '\\psi_{2,1} = (-1)(0.8i) = -0.8i',
              '\\psi_{2,2} = (1)(0) = 0,\\quad \\psi_{2,3} = (i)(0) = 0',
            ],
            arithmeticBreakdown: [
              'Real off-diagonal entries (-1 and +1) are antisymmetric: K₁₂ = -K₂₁',
              'Recovers -i|ψ₀⟩ = [-0.6i, -0.8i, 0, 0]ᵀ identically!',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} -0.6i \\\\ -0.8i \\\\ 0 \\\\ 0 \\end{bmatrix} = -i|\\psi_0\\rangle',
            probabilityVerificationLatex: '|-0.6i|^2 + |-0.8i|^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd16t1-skew', label: 'Skew-Hermitian K = -K†', latex: 'K = -iH', role: 'operator' },
              { tokenId: 'd16t1-l2', label: 'Layer 2 -i|ψ₀⟩', latex: '[-0.6i, -0.8i, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Global-Subspace Phase Uncomputation U₃ = diag(i, i, 1, 1)',
            gateName: 'Phase Uncompute U₃',
            matrixLatex:
              'U_3 = \\begin{bmatrix} i & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle,\\quad \\psi_{3,j} = \\sum_{k=0}^{3} (U_3)_{j,k}\\,\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (i)(-0.6i) = -0.6 i^2 = +0.6',
              '\\psi_{3,1} = (i)(-0.8i) = -0.8 i^2 = +0.8',
              '\\psi_{3,2} = 0,\\quad \\psi_{3,3} = 0',
            ],
            arithmeticBreakdown: [
              'Cancels the -i factor using i(-i) = +1, restoring exact initial vector [0.6, 0.8, 0, 0]ᵀ',
              'Norm check: 0.36 + 0.64 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.6 \\\\ 0.8 \\\\ 0 \\\\ 0 \\end{bmatrix} = |\\psi_0\\rangle',
            probabilityVerificationLatex: '0.6^2 + 0.8^2 = 1.00',
            traceTokens: [
              { tokenId: 'd16t1-l2', label: 'Input -i|ψ₀⟩', latex: '[-0.6i, -0.8i, 0, 0]^T', role: 'input' },
              { tokenId: 'd16t1-l3', label: 'Restored |ψ₃⟩', latex: '[0.6, 0.8, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Orthogonal Focusing Rotation U₄ Onto Basis Ket |01⟩',
            gateName: 'Focusing Rotation U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3} (U_4)_{j,k}\\,\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (0.8)(0.6) + (-0.6)(0.8) = 0.48 - 0.48 = 0',
              '\\psi_{4,1} = (0.6)(0.6) + (0.8)(0.8) = 0.36 + 0.64 = 1.0',
              '\\psi_{4,2} = 0,\\quad \\psi_{4,3} = 0',
            ],
            arithmeticBreakdown: [
              'Complete destructive cancellation in |00⟩ (0.48 − 0.48 = 0) and constructive sum in |01⟩ (1.00)',
              'Final deterministic state: |ψ₄⟩ = |01⟩ with P(01) = 1.00',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ 1.0 \\\\ 0 \\\\ 0 \\end{bmatrix} = |01\\rangle',
            probabilityVerificationLatex: '0 + |1.0|^2 + 0 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd16t1-l3', label: 'Input |ψ₃⟩', latex: '[0.6, 0.8, 0, 0]^T', role: 'input' },
              { tokenId: 'd16t1-l4', label: 'Deterministic |01⟩', latex: '[0, 1, 0, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'H = H^\\dagger,\\; K = -iH = -K^\\dagger,\\; K H |\\psi_0\\rangle = -i|\\psi_0\\rangle,\\; |\\psi_4\\rangle = |01\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector([0.6, 0.8, 0.0, 0.0])
H = Operator([[1,0,0,0],[0,0,-1j,0],[0,1j,0,0],[0,0,0,-1]])
K = Operator(-1j * H.data)
U3 = Operator(np.diag([1j, 1j, 1, 1]))
U4 = Operator([[0.8,-0.6,0,0],[0.6,0.8,0,0],[0,0,1,0],[0,0,0,1]])

print("H == H†:", np.allclose(H.data, H.adjoint().data))
print("K == -K†:", np.allclose(K.data, -K.adjoint().data))
print("<psi0|H|psi0>:", np.round(psi0.expectation_value(H), 4))

psi1 = psi0.evolve(H)
psi2 = psi1.evolve(K)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1:", np.round(psi1.data, 4))
print("Layer 2:", np.round(psi2.data, 4))
print("Layer 4:", np.round(psi4.data, 4))`,
        expectedOutput: `H == H†: True
K == -K†: True
<psi0|H|psi0>: (0.36+0j)
Layer 1: [0.6+0.j  0. +0.j  0. +0.8j 0. +0.j ]
Layer 2: [0.-0.6j 0.-0.8j 0.+0.j  0.+0.j ]
Layer 4: [0.+0.j 1.+0.j 0.+0.j 0.+0.j]`,
      },
      useCase: {
        title: 'Hermitian Hamiltonians & Skew-Hermitian UCCSD Generators in PennyLane / Qiskit Nature',
        libraryMapping:
          'Qiskit Nature’s `SparsePauliOp` enforces Hermiticity H = H† for molecular energy observables, while `PauliEvolutionGate(H, time=t)` exponentiates the skew-Hermitian generator `-1j * H * t` into a unitary quantum circuit.',
        algorithmicRole:
          'Separates static measurable physical properties (Hermitian matrices) from continuous dynamical symmetry generators (Skew-Hermitian Lie algebra elements).',
        classicalAnalogy:
          'Analogous to symmetric stiffness matrices (real natural frequencies) versus skew-symmetric angular-velocity cross-product matrices in 3D rigid-body kinematics.',
      },
      recap: [
        'Hermitian matrices (A = A†) have real diagonal entries, real eigenvalues, and real expectation values.',
        'Skew-Hermitian matrices (K = −K†) have purely imaginary eigenvalues and generate unitaries U = e^K.',
        'Multiplying any Hermitian observable H by -i yields a Skew-Hermitian generator K = -iH.',
        'Every complex square matrix splits uniquely into Hermitian + Skew-Hermitian parts: M = ½(M+M†) + ½(M−M†).',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: Math.PI,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Hermitian Observable Axis vs. Skew-Hermitian Generator Phase Rotation on the Bloch Sphere',
      },
    },
    {
      id: 'd16-t2',
      dayNumber: 16,
      topicNumber: 2,
      title: 'Unitary Matrices (U†U = I) & Orthogonal Matrices',
      subtitle:
        'Probability-preserving reversible gates U†U = UU† = I, real orthogonal subgroup O(n) ⊂ U(n) where QᵀQ = I, and exact uncomputation',
      definition: {
        intuition:
          'A complex square matrix U ∈ ℂ^{n×n} is Unitary if its conjugate transpose is its exact inverse: U†U = UU† = I. Equivalently, its columns (and rows) form an orthonormal basis of ℂⁿ, and multiplying any state |ψ⟩ by U preserves both its norm (‖Uψ‖ = ‖ψ‖) and all inner products (⟨Uφ|Uψ⟩ = ⟨φ|ψ⟩). When a unitary matrix has strictly real entries, U† simplifies to Uᵀ, defining the real Orthogonal subgroup O(n) (QᵀQ = I).',
        formalLatex:
          'U^\\dagger U = U U^\\dagger = I_n \\implies U^{-1} = U^\\dagger; \\qquad Q \\in \\mathbb{R}^{n\\times n},\\; Q^T Q = I_n \\implies O(n) \\subset U(n)',
        keyTerms: [
          {
            term: 'Unitary Reversibility U⁻¹ = U†',
            traceId: 'd16t2-unit',
            description:
              'Every quantum gate can be undone with zero information loss simply by applying its adjoint U†.',
          },
          {
            term: 'Real Orthogonal Subgroup O(n) ⊂ U(n)',
            traceId: 'd16t2-orth',
            description:
              'Real-entry gates (H, X, Z, CNOT, SWAP, R_y(θ)) obey QᵀQ = I and keep real statevectors inside ℝ^(2^n).',
          },
          {
            term: 'Exact Uncomputation V†V = I & QᵀQ = I',
            traceId: 'd16t2-uncomp',
            description:
              'Applying (Qᵀ V†)(V Q)|ψ₀⟩ cleanly disentangles ancillas and restores |ψ₀⟩ with 100% fidelity.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Unitarity U†U = I IS the law of conservation of quantum probability! Because the Born probabilities of a closed quantum system must always sum to 1 before and after every gate, EVERY valid noiseless quantum gate MUST be a unitary matrix. Moreover, complex unitaries (not just real orthogonal matrices) are strictly necessary for quantum phase interference—gates like S, T, Y, and R_z(φ) satisfy U†U = I while UᵀU ≠ I.',
        quantumDomains: [
          'Reversible Quantum Circuit Uncomputation (Ancilla Cleanup via U†)',
          'Distinguishing Complex Unitary Gates (U†U = I) from Real Orthogonal Gates (QᵀQ = I)',
          'Randomized Benchmarking & Haar-Random Unitary Sampling in U(2ⁿ)',
        ],
        coreIdentityLatex:
          '(Q^T V^\\dagger)(V Q)|\\psi_0\\rangle = Q^T (V^\\dagger V) Q |\\psi_0\\rangle = Q^T Q |\\psi_0\\rangle = |\\psi_0\\rangle',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'V = \\begin{bmatrix}0.6 & 0.8i & 0 & 0 \\\\ 0.8i & 0.6 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1\\end{bmatrix} \\implies V^\\dagger V = I_4,\\quad V^T V = \\begin{bmatrix}-0.28 & 0.96i & 0 & 0 \\\\ 0.96i & -0.28 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1\\end{bmatrix} \\neq I_4',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Real Orthogonality QᵀQ = I₄ for Block Rotation Q',
            formulaLatex:
              'Q = \\operatorname{blockdiag}\\!\\left(\\begin{bmatrix}0.8&-0.6\\\\0.6&0.8\\end{bmatrix}, \\begin{bmatrix}0.6&-0.8\\\\0.8&0.6\\end{bmatrix}\\right) \\implies Q^T Q = I_4',
            explanation:
              'Every entry is real and columns are orthonormal, placing Q inside both O(4) and U(4).',
            traceIds: ['d16t2-orth', 'd16t2-l1'],
          },
          {
            stepNumber: 2,
            title: 'Prove V Is Unitary (V†V = I₄) Yet NOT Orthogonal (VᵀV ≠ I₄)',
            formulaLatex:
              '(V^\\dagger V)_{00} = 0.6^2 + (-0.8i)(0.8i) = 0.36 + 0.64 = 1; \\quad (V^\\dagger V)_{01} = (0.6)(0.8i) + (-0.8i)(0.6) = 0',
            explanation:
              'Complex conjugation in V† is mandatory—without conjugation, VᵀV fails to equal the identity!',
            traceIds: ['d16t2-unit', 'd16t2-l2'],
          },
          {
            stepNumber: 3,
            title: 'Execute Full 4-Layer Compute-Uncompute Round Trip Qᵀ V† V Q |ψ₀⟩ = |ψ₀⟩',
            formulaLatex:
              '|\\psi_0\\rangle \\xrightarrow{Q} |\\psi_1\\rangle \\xrightarrow{V} |\\psi_2\\rangle \\xrightarrow{V^\\dagger} |\\psi_1\\rangle \\xrightarrow{Q^T} |\\psi_0\\rangle',
            explanation:
              'Confirms lossless quantum reversibility across both real orthogonal and complex unitary stages.',
            traceIds: ['d16t2-uncomp', 'd16t2-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Compute-Uncompute Reversibility Proof: Orthogonal Q → Complex Unitary V → Adjoint V† → Transpose Qᵀ',
        scenarioDescription:
          'Starting from |ψ₀⟩ = [0.8, 0, 0.6, 0]ᵀ, Layer 1 spreads amplitude across all 4 basis states via real orthogonal gate Q ∈ O(4); Layer 2 injects complex unitary interference via V ∈ U(4) \\ O(4) (creating complex amplitudes in rows 0 and 1 while preserving total norm 1.000000); Layer 3 uncomputes V using its complex conjugate transpose V†; and Layer 4 uncomputes Q using its real transpose Qᵀ, recovering |ψ₀⟩ = [0.8, 0, 0.6, 0]ᵀ exactly.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd16t2-v1',
            symbol: '|\\psi_0\\rangle = [0.8, 0, 0.6, 0]^T,\\; V_{01} = V_{10} = 0.8i',
            latex: 'V = \\exp\\!\\left(i\\,\\arccos(0.6)\\,X\\right) \\oplus I_2',
            valueDisplay: 'Initial State & Complex X-Rotation Unitary V',
            tag: 'User-Defined',
            explanation: 'Non-orthogonal complex unitary gate built from 3-4-5 rational parameters.',
          },
          {
            id: 'd16t2-v2',
            symbol: 'Q^T Q = I_4,\\quad V^\\dagger V = I_4',
            latex: 'O(4) \\subset U(4)',
            valueDisplay: 'Orthogonal & Unitary Group Axioms',
            tag: 'Constant',
            explanation: 'Guarantees exact inversion via transpose (real) or conjugate transpose (complex).',
          },
          {
            id: 'd16t2-v3',
            symbol: '|\\psi_2\\rangle = [0.384+0.384i,\\, 0.288+0.512i,\\, 0.36,\\, 0.48]^T,\\; |\\psi_4\\rangle = |\\psi_0\\rangle',
            latex: '\\|\\psi_2\\|_2^2 = 0.294912 + 0.345088 + 0.1296 + 0.2304 = 1.000000',
            valueDisplay: 'Exact Mid-Circuit Norm & Uncomputed Return',
            tag: 'Formula-Defined',
            explanation: 'Verified to 6 decimal places across all 4 sequential layers.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Real Orthogonal Gate U₁ = Q ∈ O(4)',
            gateName: 'Orthogonal Gate Q',
            matrixLatex:
              'U_1 = Q = \\begin{bmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.6 & -0.8 \\\\ 0 & 0 & 0.8 & 0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = Q|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\sum_{k=0}^{3} Q_{j,k}\\,\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (0.8)(0.8) = 0.64,\\quad \\psi_{1,1} = (0.6)(0.8) = 0.48',
              '\\psi_{1,2} = (0.6)(0.6) = 0.36,\\quad \\psi_{1,3} = (0.8)(0.6) = 0.48',
            ],
            arithmeticBreakdown: [
              'Real orthogonal gate keeps all 4 amplitudes strictly real in ℝ⁴',
              'Norm² check: 0.4096 + 0.2304 + 0.1296 + 0.2304 = 0.64 + 0.36 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.64 \\\\ 0.48 \\\\ 0.36 \\\\ 0.48 \\end{bmatrix}',
            probabilityVerificationLatex: '0.4096 + 0.2304 + 0.1296 + 0.2304 = 1.0000',
            traceTokens: [
              { tokenId: 'd16t2-orth', label: 'Orthogonal Q ∈ O(4)', latex: 'Q^T Q = I_4', role: 'operator' },
              { tokenId: 'd16t2-l1', label: 'Real |ψ₁⟩', latex: '[0.64, 0.48, 0.36, 0.48]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Complex Non-Orthogonal Unitary Gate U₂ = V ∈ U(4)',
            gateName: 'Complex Unitary V',
            matrixLatex:
              'U_2 = V = \\begin{bmatrix} 0.6 & 0.8i & 0 & 0 \\\\ 0.8i & 0.6 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = V|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3} V_{j,k}\\,\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (0.6)(0.64) + (0.8i)(0.48) = 0.384 + 0.384i',
              '\\psi_{2,1} = (0.8i)(0.64) + (0.6)(0.48) = 0.288 + 0.512i',
              '\\psi_{2,2} = 0.36,\\quad \\psi_{2,3} = 0.48',
            ],
            arithmeticBreakdown: [
              '|ψ_{2,0}|² = 0.384² + 0.384² = 0.294912; |ψ_{2,1}|² = 0.288² + 0.512² = 0.345088',
              'Top block sum: 0.294912 + 0.345088 = 0.640000 → total norm² = 0.64 + 0.36 = 1.000000!',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.384 + 0.384i \\\\ 0.288 + 0.512i \\\\ 0.36 \\\\ 0.48 \\end{bmatrix}',
            probabilityVerificationLatex: '0.294912 + 0.345088 + 0.1296 + 0.2304 = 1.000000',
            traceTokens: [
              { tokenId: 'd16t2-unit', label: 'Complex Unitary V', latex: 'V^\\dagger V = I_4', role: 'operator' },
              { tokenId: 'd16t2-l2', label: 'Complex |ψ₂⟩', latex: '[0.384+0.384i, 0.288+0.512i, 0.36, 0.48]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Complex Adjoint Uncomputation U₃ = V† (Conjugate + Transpose)',
            gateName: 'Adjoint Inverse V†',
            matrixLatex:
              'U_3 = V^\\dagger = \\begin{bmatrix} 0.6 & -0.8i & 0 & 0 \\\\ -0.8i & 0.6 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = V^\\dagger|\\psi_2\\rangle = (V^\\dagger V)|\\psi_1\\rangle = |\\psi_1\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.6(0.384+0.384i) - 0.8i(0.288+0.512i) = (0.2304+0.4096) + i(0.2304-0.2304) = 0.64',
              '\\psi_{3,1} = -0.8i(0.384+0.384i) + 0.6(0.288+0.512i) = (0.3072+0.1728) + i(-0.3072+0.3072) = 0.48',
              '\\psi_{3,2} = 0.36,\\quad \\psi_{3,3} = 0.48',
            ],
            arithmeticBreakdown: [
              'Imaginary terms cancel identically (0.2304 − 0.2304 = 0 and -0.3072 + 0.3072 = 0)',
              'Exact restoration of |ψ₁⟩ = [0.64, 0.48, 0.36, 0.48]ᵀ proves V† = V⁻¹!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.64 \\\\ 0.48 \\\\ 0.36 \\\\ 0.48 \\end{bmatrix} = |\\psi_1\\rangle',
            probabilityVerificationLatex: '0.4096 + 0.2304 + 0.1296 + 0.2304 = 1.0000',
            traceTokens: [
              { tokenId: 'd16t2-l2', label: 'Complex |ψ₂⟩', latex: 'V|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd16t2-l3', label: 'Uncomputed |ψ₁⟩', latex: '[0.64, 0.48, 0.36, 0.48]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Real Transpose Uncomputation U₄ = Qᵀ (Restoring |ψ₀⟩)',
            gateName: 'Orthogonal Inverse Qᵀ',
            matrixLatex:
              'U_4 = Q^T = \\begin{bmatrix} 0.8 & 0.6 & 0 & 0 \\\\ -0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.6 & 0.8 \\\\ 0 & 0 & -0.8 & 0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = Q^T|\\psi_3\\rangle = (Q^T Q)|\\psi_0\\rangle = |\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.8(0.64) + 0.6(0.48) = 0.512 + 0.288 = 0.80',
              '\\psi_{4,1} = -0.6(0.64) + 0.8(0.48) = -0.384 + 0.384 = 0',
              '\\psi_{4,2} = 0.6(0.36) + 0.8(0.48) = 0.216 + 0.384 = 0.60',
              '\\psi_{4,3} = -0.8(0.36) + 0.6(0.48) = -0.288 + 0.288 = 0',
            ],
            arithmeticBreakdown: [
              'Both off-target components vanish (-0.384 + 0.384 = 0 and -0.288 + 0.288 = 0)',
              'Exact 100% fidelity restoration of initial state |ψ₀⟩ = [0.8, 0, 0.6, 0]ᵀ!',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix} = |\\psi_0\\rangle',
            probabilityVerificationLatex: '0.8^2 + 0 + 0.6^2 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd16t2-uncomp', label: 'Exact Uncomputation', latex: 'Q^T V^\\dagger V Q = I_4', role: 'operator' },
              { tokenId: 'd16t2-l4', label: 'Restored |ψ₀⟩', latex: '[0.8, 0, 0.6, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'Q^T V^\\dagger V Q |\\psi_0\\rangle = |\\psi_0\\rangle = [0.8, 0, 0.6, 0]^T, \\qquad V^\\dagger V = I_4 \\;\\text{while}\\; V^T V \\neq I_4',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector([0.8, 0.0, 0.6, 0.0])
Q = Operator([[0.8,-0.6,0,0],[0.6,0.8,0,0],[0,0,0.6,-0.8],[0,0,0.8,0.6]])
V = Operator([[0.6,0.8j,0,0],[0.8j,0.6,0,0],[0,0,1,0],[0,0,0,1]])

print("V is Unitary (V†V=I):", V.is_unitary())
print("V is Orthogonal (V^T V=I):", np.allclose(V.data.T @ V.data, np.eye(4)))

psi1 = psi0.evolve(Q)
psi2 = psi1.evolve(V)
psi3 = psi2.evolve(V.adjoint())
psi4 = psi3.evolve(Q.adjoint())

print("Layer 1 (Q):", np.round(psi1.data.real, 4))
print("Layer 2 (V):", np.round(psi2.data, 4))
print("Layer 3 (V†):", np.round(psi3.data, 4))
print("Layer 4 (Q^T):", np.round(psi4.data.real, 4))`,
        expectedOutput: `V is Unitary (V†V=I): True
V is Orthogonal (V^T V=I): False
Layer 1 (Q): [0.64 0.48 0.36 0.48]
Layer 2 (V): [0.384+0.384j 0.288+0.512j 0.36 +0.j    0.48 +0.j   ]
Layer 3 (V†): [0.64+0.j 0.48+0.j 0.36+0.j 0.48+0.j]
Layer 4 (Q^T): [0.8 0.  0.6 0. ]`,
      },
      useCase: {
        title: 'Automatic Circuit Inversion (circuit.inverse()) & Uncomputation in Qiskit / PennyLane',
        libraryMapping:
          'Calling `qc.inverse()` in Qiskit or `qml.adjoint(fn)` in PennyLane reverses gate order and replaces every gate U_k with its adjoint U_k†, guaranteeing exact ancilla uncomputation by unitarity.',
        algorithmicRole:
          'Mandatory in Grover oracles, quantum arithmetic adders, and QSP/QSVT circuits to disentangle temporary ancilla qubits before interference steps.',
        classicalAnalogy:
          'Like lossless invertible neural networks (Normalizing Flows / RevNet) where every forward layer can be inverted analytically without storing intermediate activations.',
      },
      recap: [
        'Unitary matrices satisfy U†U = UU† = I and preserve norms, inner products, and total Born probability 1.',
        'Real orthogonal matrices (QᵀQ = I) form the real subgroup O(n) ⊂ U(n).',
        'Complex unitaries require the conjugate transpose U† for inversion—plain transpose Uᵀ fails.',
        'Reversing a multi-layer quantum circuit requires reversing gate order and taking adjoints: (VQ)† = Q†V†.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Lossless Unitary Compute-Uncompute Trajectory Returning to [0.8, 0, 0.6, 0]ᵀ',
      },
    },
    {
      id: 'd16-t3',
      dayNumber: 16,
      topicNumber: 3,
      title: 'Normal Matrices (AA† = A†A) & Projection Operators (P² = P)',
      subtitle:
        'Normality criterion for unitary diagonalizability, orthogonal Hermitian projectors P² = P = P†, complementary projectors I − P, and spectral decomposition',
      definition: {
        intuition:
          'A square matrix A ∈ ℂ^{n×n} is Normal if it commutes with its own conjugate transpose: AA† = A†A. Normality is the unified umbrella containing all Hermitian, Skew-Hermitian, and Unitary matrices—and by the Spectral Theorem, a matrix is unitarily diagonalizable IF AND ONLY IF it is Normal! An Orthogonal Projection Operator P satisfies two crisp rules: idempotence (P² = P, projecting twice does nothing new) and Hermiticity (P = P†), splitting Hilbert space into orthogonal subspaces.',
        formalLatex:
          'A A^\\dagger = A^\\dagger A \\iff A = U D U^\\dagger; \\qquad P^2 = P,\\; P^\\dagger = P \\implies P_{\\perp} = I - P,\\; P P_{\\perp} = 0',
        keyTerms: [
          {
            term: 'Normal Matrix Commutation AA† = A†A',
            traceId: 'd16t3-norm',
            description:
              'Exact necessary and sufficient condition for a matrix to possess an orthonormal basis of eigenvectors.',
          },
          {
            term: 'Idempotent Orthogonal Projector P² = P = P†',
            traceId: 'd16t3-proj',
            description:
              'Projects any quantum state onto a measurement outcome subspace; eigenvalues are strictly {0, 1}.',
          },
          {
            term: 'Unitary Synthesis from Complementary Projectors',
            traceId: 'd16t3-synth',
            description:
              'Any orthogonal projector pair (P, I−P) generates a Normal Unitary operator U = e^(iα)P + e^(iβ)(I−P).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Projective (von Neumann) measurement in quantum mechanics is defined directly by a complete set of mutually orthogonal projectors {P_k} satisfying P_k² = P_k, P_k† = P_k, P_j P_k = δ_{jk} P_k, and ∑ P_k = I! The probability of observing outcome k is p_k = ⟨ψ|P_k|ψ⟩ = ‖P_k|ψ⟩‖², and the post-measurement collapsed state is P_k|ψ⟩/√p_k. Moreover, every reflection and phase-oracle unitary is built as U = P + e^(iφ)(I − P).',
        quantumDomains: [
          'Projective (von Neumann) Measurement Postulate & State Collapse P_k|ψ⟩/√p_k',
          'Spectral Decomposition of Normal Operators A = ∑ λ_k P_k',
          'Quantum Error Correction Parity Projectors P_even = ½(I + Z⊗Z) and P_odd = ½(I − Z⊗Z)',
        ],
        coreIdentityLatex:
          'P_{\\text{even}} = \\frac{I_4 + Z\\otimes Z}{2} = \\operatorname{diag}(1,0,0,1), \\qquad P_{\\text{odd}} = \\frac{I_4 - Z\\otimes Z}{2} = \\operatorname{diag}(0,1,1,0)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'U_1 = P_{\\text{even}} + i P_{\\text{odd}} = \\operatorname{diag}(1, i, i, 1) \\implies U_1 U_1^\\dagger = U_1^\\dagger U_1 = I_4 \\;(\\text{Normal & Unitary})',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Idempotence, Hermiticity, and Completeness of Parity Projectors',
            formulaLatex:
              'P_{\\text{even}}^2 = P_{\\text{even}},\\; P_{\\text{odd}}^2 = P_{\\text{odd}},\\; P_{\\text{even}} P_{\\text{odd}} = 0,\\; P_{\\text{even}} + P_{\\text{odd}} = I_4',
            explanation:
              'Every diagonal entry is 0 or 1 (eigenvalues of any orthogonal projector), splitting ℂ⁴ cleanly into even and odd parity.',
            traceIds: ['d16t3-proj'],
          },
          {
            stepNumber: 2,
            title: 'Construct Normal Unitary Operators from Complementary Projectors',
            formulaLatex:
              'U_1 = P_{\\text{even}} + i P_{\\text{odd}} = \\operatorname{diag}(1, i, i, 1); \\quad U_3 = P_{\\text{even}} - P_{\\text{odd}} = Z \\otimes Z',
            explanation:
              'Using P_even·P_odd = 0 immediately verifies U₁†U₁ = P_even + (-i)(i)P_odd = P_even + P_odd = I₄.',
            traceIds: ['d16t3-norm', 'd16t3-synth', 'd16t3-l1'],
          },
          {
            stepNumber: 3,
            title: 'Verify Measurement Subspace Probability via p_even = ‖P_even|ψ₂⟩‖²',
            formulaLatex:
              'P_{\\text{even}}|\\psi_2\\rangle = [0.1, 0, 0, 0.7]^T \\implies p_{\\text{even}} = 0.1^2 + 0.7^2 = 0.50,\\quad p_{\\text{odd}} = 0.25 + 0.25 = 0.50',
            explanation:
              'Complementary projector probabilities always sum to p_even + p_odd = 0.50 + 0.50 = 1.00.',
            traceIds: ['d16t3-proj', 'd16t3-l2'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Projector-Synthesized Normal Operators: Parity Phase U₁, Even-Subspace Rotation U₂, Parity Reflection U₃ & Interference U₄',
        scenarioDescription:
          'Starting from |ψ₀⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ, Layer 1 applies the projector-synthesized normal unitary U₁ = P_even + i P_odd; Layer 2 rotates strictly inside the even-parity projector subspace via U₂ (commuting with P_even and P_odd); Layer 3 applies the parity reflection U₃ = P_even − P_odd = Z ⊗ Z; and Layer 4 interferes both projected subspaces via U₄ = H ⊗ H.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd16t3-v1',
            symbol: 'P_{\\text{even}} = \\operatorname{diag}(1,0,0,1),\\; P_{\\text{odd}} = \\operatorname{diag}(0,1,1,0)',
            latex: 'P_{\\text{even}}^2 = P_{\\text{even}},\\quad P_{\\text{odd}}^2 = P_{\\text{odd}}',
            valueDisplay: 'Complementary Parity Projectors',
            tag: 'User-Defined',
            explanation: 'Orthogonal projectors partitioning the 2-qubit basis by bitstring parity.',
          },
          {
            id: 'd16t3-v2',
            symbol: 'U_1 = P_{\\text{even}} + iP_{\\text{odd}},\\; U_3 = P_{\\text{even}} - P_{\\text{odd}}',
            latex: 'U_m U_m^\\dagger = U_m^\\dagger U_m = I_4',
            valueDisplay: 'Normal Unitary Spectral Synthesis',
            tag: 'Constant',
            explanation: 'Linear combinations of orthogonal projectors with unit-modulus weights are always Normal & Unitary.',
          },
          {
            id: 'd16t3-v3',
            symbol: '|\\psi_4\\rangle = [0.4-0.5i,\\, -0.3,\\, -0.3,\\, 0.4+0.5i]^T',
            latex: 'P = [0.41,\\, 0.09,\\, 0.09,\\, 0.41],\\quad p_{\\text{even}}(\\psi_4) = 0.82',
            valueDisplay: 'Final Interfered Subspace Probabilities',
            tag: 'Formula-Defined',
            explanation: 'Even-parity probability rises from 0.50 to 0.82 via projector phase interference.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Projector-Built Normal Unitary U₁ = P_even + i P_odd',
            gateName: 'Parity Phase U₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (P_{\\text{even}} + i P_{\\text{odd}})|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (1)(0.5) = 0.5,\\quad \\psi_{1,1} = (i)(0.5) = 0.5i',
              '\\psi_{1,2} = (i)(0.5) = 0.5i,\\quad \\psi_{1,3} = (1)(0.5) = 0.5',
            ],
            arithmeticBreakdown: [
              'Tags the entire odd-parity subspace {|01⟩, |10⟩} with phase factor +i while leaving even parity unchanged',
              'Check normality: U₁U₁† = U₁†U₁ = I₄; norm² = 4(0.25) = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5i \\\\ 0.5i \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex: '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd16t3-synth', label: 'Projector Sum P_even+iP_odd', latex: 'U_1', role: 'operator' },
              { tokenId: 'd16t3-l1', label: 'Tagged |ψ₁⟩', latex: '[0.5, 0.5i, 0.5i, 0.5]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Even-Subspace Block Rotation U₂ (Commutes with P_even)',
            gateName: 'Even-Subspace Gate U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.8 & 0 & 0 & -0.6 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0.6 & 0 & 0 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3} (U_2)_{j,k}\\,\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (0.8)(0.5) + (-0.6)(0.5) = 0.4 - 0.3 = 0.1',
              '\\psi_{2,1} = 0.5i,\\quad \\psi_{2,2} = 0.5i',
              '\\psi_{2,3} = (0.6)(0.5) + (0.8)(0.5) = 0.3 + 0.4 = 0.7',
            ],
            arithmeticBreakdown: [
              'Redistributes probability inside P_even from (0.25, 0.25) to (0.01, 0.49) while keeping total p_even = 0.50 invariant!',
              'Norm² = 0.01 + 0.25 + 0.25 + 0.49 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.1 \\\\ 0.5i \\\\ 0.5i \\\\ 0.7 \\end{bmatrix}',
            probabilityVerificationLatex: '0.01 + 0.25 + 0.25 + 0.49 = 1.00',
            traceTokens: [
              { tokenId: 'd16t3-l1', label: 'Input |ψ₁⟩', latex: '[0.5, 0.5i, 0.5i, 0.5]^T', role: 'input' },
              { tokenId: 'd16t3-l2', label: 'Subspace-Rotated |ψ₂⟩', latex: '[0.1, 0.5i, 0.5i, 0.7]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Projector Parity Reflection U₃ = P_even − P_odd = Z ⊗ Z',
            gateName: 'Parity Reflection Z⊗Z',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (P_{\\text{even}} - P_{\\text{odd}})|\\psi_2\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (1)(0.1) = 0.1,\\quad \\psi_{3,1} = (-1)(0.5i) = -0.5i',
              '\\psi_{3,2} = (-1)(0.5i) = -0.5i,\\quad \\psi_{3,3} = (1)(0.7) = 0.7',
            ],
            arithmeticBreakdown: [
              'Negates only the odd-parity subspace components (+0.5i → -0.5i)',
              'Notice U₃ is simultaneously Hermitian, Unitary, and Normal',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.1 \\\\ -0.5i \\\\ -0.5i \\\\ 0.7 \\end{bmatrix}',
            probabilityVerificationLatex: '0.01 + 0.25 + 0.25 + 0.49 = 1.00',
            traceTokens: [
              { tokenId: 'd16t3-l2', label: 'Input |ψ₂⟩', latex: '[0.1, 0.5i, 0.5i, 0.7]^T', role: 'input' },
              { tokenId: 'd16t3-l3', label: 'Reflected |ψ₃⟩', latex: '[0.1, -0.5i, -0.5i, 0.7]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Walsh-Hadamard Interference Across Parity Subspaces U₄ = H ⊗ H',
            gateName: 'Walsh-Hadamard H⊗H',
            matrixLatex:
              'U_4 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (H\\otimes H)|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3} (U_4)_{j,k}\\,\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5(0.1 - 0.5i - 0.5i + 0.7) = 0.4 - 0.5i',
              '\\psi_{4,1} = 0.5(0.1 + 0.5i - 0.5i - 0.7) = -0.3',
              '\\psi_{4,2} = 0.5(0.1 - 0.5i + 0.5i - 0.7) = -0.3',
              '\\psi_{4,3} = 0.5(0.1 + 0.5i + 0.5i + 0.7) = 0.4 + 0.5i',
            ],
            arithmeticBreakdown: [
              '|0.4 ± 0.5i|² = 0.16 + 0.25 = 0.41; |-0.3|² = 0.09',
              'Born check: 0.41 + 0.09 + 0.09 + 0.41 = 1.00 (even-parity probability amplified to 82%!)',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.4 - 0.5i \\\\ -0.3 \\\\ -0.3 \\\\ 0.4 + 0.5i \\end{bmatrix}',
            probabilityVerificationLatex: '0.41 + 0.09 + 0.09 + 0.41 = 1.00',
            traceTokens: [
              { tokenId: 'd16t3-l3', label: 'Input |ψ₃⟩', latex: '[0.1, -0.5i, -0.5i, 0.7]^T', role: 'input' },
              { tokenId: 'd16t3-l4', label: 'Final |ψ₄⟩', latex: '[0.4-0.5i, -0.3, -0.3, 0.4+0.5i]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'P_{\\text{even}}^2 = P_{\\text{even}},\\; U_1 = P_{\\text{even}} + iP_{\\text{odd}},\\; P(|\\psi_4\\rangle) = [0.41, 0.09, 0.09, 0.41]',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

P_even = np.diag([1, 0, 0, 1])
P_odd = np.diag([0, 1, 1, 0])
print("P_even^2 == P_even:", np.allclose(P_even @ P_even, P_even))

U1 = Operator(P_even + 1j * P_odd)
U2 = Operator([[0.8,0,0,-0.6],[0,1,0,0],[0,0,1,0],[0.6,0,0,0.8]])
U3 = Operator(P_even - P_odd)
U4 = Operator(0.5 * np.array([[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]]))

print("U1 is Normal (U1 U1† == U1† U1):", np.allclose(U1.data @ U1.adjoint().data, U1.adjoint().data @ U1.data))

psi0 = Statevector([0.5, 0.5, 0.5, 0.5])
psi4 = psi0.evolve(U1).evolve(U2).evolve(U3).evolve(U4)
print("Layer 4 Statevector:", np.round(psi4.data, 4))
print("Layer 4 Probabilities:", np.round(psi4.probabilities(), 4))
print("Final Even-Parity Prob:", round(np.real(psi4.data.conj() @ P_even @ psi4.data), 4))`,
        expectedOutput: `P_even^2 == P_even: True
U1 is Normal (U1 U1† == U1† U1): True
Layer 4 Statevector: [ 0.4-0.5j -0.3+0.j  -0.3+0.j   0.4+0.5j]
Layer 4 Probabilities: [0.41 0.09 0.09 0.41]
Final Even-Parity Prob: 0.82`,
      },
      useCase: {
        title: 'Projective Syndrome Measurements & Spectral Observables in Qiskit / PennyLane',
        libraryMapping:
          'PennyLane `qml.Projector(state, wires)` and Qiskit `Statevector.measure()` implement orthogonal projection operators P² = P directly to simulate mid-circuit parity measurements and post-selection.',
        algorithmicRole:
          'Underpins Quantum Error Correction syndrome projection, repeat-until-success state preparation, and spectral theorem decompositions of normal operators.',
        classicalAnalogy:
          'Equivalent to orthogonal projection matrices P = X(XᵀX)⁻¹Xᵀ in ordinary least-squares regression projecting noisy data onto the column space.',
      },
      recap: [
        'A matrix is Normal (AA† = A†A) iff it can be unitarily diagonalized as A = UDU†.',
        'Hermitian, Skew-Hermitian, and Unitary matrices are all special subclasses of Normal matrices.',
        'Orthogonal projectors satisfy P² = P and P = P† with eigenvalues restricted strictly to {0, 1}.',
        'Complementary projectors P and I − P satisfy P(I−P) = 0 and synthesize normal unitaries e^(iα)P + e^(iβ)(I−P).',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 1.5708,
        defaultPhi: 0.8961,
        defaultRadius: 1.0,
        caption: 'Projector Parity Subspaces & Final Complex Interference Amplitudes [0.4 ± 0.5i, -0.3]',
      },
    },
    {
      id: 'd16-t4',
      dayNumber: 16,
      topicNumber: 4,
      title: 'Phase 2 Consolidation: 2×2 & 4×4 Matrix Computation Drills',
      subtitle:
        'Master synthesis of Days 8–16: complex vector normalization, 4×4 CNOT entanglement, trace/determinant tracking, diagonalization, and unitary invariance',
      definition: {
        intuition:
          'Phase 2 Consolidation integrates every linear-algebra tool from Days 8–16 into one unified 2-qubit computation drill: normalizing a complex column vector in ℂ⁴, applying a complex diagonal phase gate, generating entanglement via a 4×4 CNOT matrix, transforming bases via H ⊗ H, and applying a local Pauli-Z observable—while auditing Trace, Determinant, Rank, Eigenvalues, Norm, and Inner Products at every step.',
        formalLatex:
          '|\\psi_0\\rangle = \\frac{v_0}{\\|v_0\\|_2} \\xrightarrow{U_1} |\\psi_1\\rangle \\xrightarrow{\\text{CNOT}} |\\psi_2\\rangle \\xrightarrow{H\\otimes H} |\\psi_3\\rangle \\xrightarrow{I\\otimes Z} |\\psi_4\\rangle',
        keyTerms: [
          {
            term: 'End-to-End ℂ⁴ Normalization & Unitarity Audit',
            traceId: 'd16t4-norm',
            description:
              'Normalize raw amplitudes by ‖v₀‖₂ = √(∑|v_k|²), then confirm ∑|ψ_{m,k}|² = 1.00 across all 4 matrix layers.',
          },
          {
            term: 'Invariant Tracking (Tr, det, Rank, Eigenvalues)',
            traceId: 'd16t4-inv',
            description:
              'Every 4×4 quantum gate has full Rank = 4, |det(U)| = 1, and unit-circle eigenvalues.',
          },
          {
            term: 'Entanglement & Basis-Interference Drill',
            traceId: 'd16t4-ent',
            description:
              'Combining CNOT with H ⊗ H and I ⊗ Z connects computational-basis amplitudes directly to X-basis correlations.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Mastering Phase 2 (Days 8–16) equips you to read, hand-verify, and debug any 2-qubit quantum algorithm before entering Phase 3 (Hilbert Spaces, Dirac Notation, Tensor Products, Entanglement, and Density Matrices). Every tool checked in this consolidation drill—complex inner products, matrix adjoints, CNOT/Hadamard 4×4 multiplication, trace/determinant invariants, and unitarity—reappears daily in research-level quantum computing.',
        quantumDomains: [
          'Full Manual Verification of 2-Qubit Quantum Circuits Against Qiskit Statevector',
          'Debugging Gate Ordering (Little-Endian vs. Big-Endian) & Complex Phase Signs',
          'Bridging Core Matrix Algebra (Phase 2) to Dirac Bra-Ket Hilbert Spaces (Phase 3)',
        ],
        coreIdentityLatex:
          '\\operatorname{rank}(U_m)=4,\\quad |\\det(U_m)|=1,\\quad U_m^\\dagger U_m = I_4,\\quad \\|\\psi_m\\|_2 = 1 \\;\\forall m \\in \\{0,1,2,3,4\\}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'v_0 = \\begin{bmatrix}3\\\\0\\\\4i\\\\0\\end{bmatrix} \\implies \\|v_0\\|_2 = 5 \\implies |\\psi_0\\rangle = \\begin{bmatrix}0.6\\\\0\\\\0.8i\\\\0\\end{bmatrix} \\xrightarrow{U_4 U_3 U_2 U_1} \\begin{bmatrix}0.7\\\\0.1\\\\-0.1\\\\-0.7\\end{bmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Normalize Raw Complex Vector v₀ ∈ ℂ⁴ via Euclidean Norm (Day 8)',
            formulaLatex:
              '\\|v_0\\|_2 = \\sqrt{|3|^2 + 0 + |4i|^2 + 0} = \\sqrt{9 + 16} = 5 \\implies |\\psi_0\\rangle = [0.6, 0, 0.8i, 0]^T',
            explanation:
              'Always take squared moduli |4i|² = +16 (never (4i)² = -16!) when computing norms in ℂ⁴.',
            traceIds: ['d16t4-norm'],
          },
          {
            stepNumber: 2,
            title: 'Audit Matrix Invariants (Rank, Trace, Determinant) Across All Four 4×4 Gates (Days 10–14)',
            formulaLatex:
              '\\det(U_1)=-i,\\; \\det(\\text{CNOT})=-1,\\; \\det(H\\otimes H)=+1,\\; \\det(I\\otimes Z)=+1; \\quad \\operatorname{Tr}(\\text{CNOT})=2,\\; \\operatorname{Tr}(H\\otimes H)=0',
            explanation:
              'All four gates have |det| = 1 and full Rank = 4, guaranteeing reversible bijective evolution.',
            traceIds: ['d16t4-inv', 'd16t4-l2'],
          },
          {
            stepNumber: 3,
            title: 'Execute Entanglement, Hadamard Transform & Local Z Phase Across Layers 1–4',
            formulaLatex:
              '[0.6,0,0.8i,0]^T \\xrightarrow{U_1} [0.6,0,0.8,0]^T \\xrightarrow{\\text{CNOT}} [0.6,0,0,0.8]^T \\xrightarrow{H\\otimes H} [0.7,-0.1,-0.1,0.7]^T \\xrightarrow{I\\otimes Z} [0.7,0.1,-0.1,-0.7]^T',
            explanation:
              'Every single arithmetic step uses exact 1-decimal numbers with final Born check 0.49 + 0.01 + 0.01 + 0.49 = 1.00.',
            traceIds: ['d16t4-ent', 'd16t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          'Phase 2 Capstone 4-Layer Computation Drill: Normalization → Phase Alignment → CNOT Entanglement → H⊗H → I⊗Z',
        scenarioDescription:
          'Normalize the raw complex vector v₀ = [3, 0, 4i, 0]ᵀ to obtain |ψ₀⟩ = [0.6, 0, 0.8i, 0]ᵀ. Layer 1 removes the complex phase on |10⟩ via U₁ = diag(1, 1, -i, 1); Layer 2 entangles both qubits via U₂ = CNOT₀→₁; Layer 3 transforms into the X-basis via U₃ = H ⊗ H; and Layer 4 applies the local Hermitian-Unitary gate U₄ = I₂ ⊗ Z = diag(1, -1, 1, -1).',
        initialStateLatex:
          '|\\psi_0\\rangle = \\frac{1}{5}\\begin{bmatrix} 3 \\\\ 0 \\\\ 4i \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8i \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd16t4-v1',
            symbol: 'v_0 = [3, 0, 4i, 0]^T',
            latex: '\\|v_0\\|_2 = 5 \\implies |\\psi_0\\rangle = [0.6, 0, 0.8i, 0]^T',
            valueDisplay: 'Unnormalized Raw Complex Input',
            tag: 'User-Defined',
            explanation: 'Classic 3-4-5 complex vector testing Day 8 normalization and complex modulus.',
          },
          {
            id: 'd16t4-v2',
            symbol: '\\text{CNOT}_{0\\to 1},\\; H \\otimes H,\\; I_2 \\otimes Z',
            latex: '\\operatorname{rank} = 4,\\quad |\\det(U_m)| = 1,\\quad U_m^\\dagger U_m = I_4',
            valueDisplay: 'Canonical 2-Qubit Gate Library',
            tag: 'Constant',
            explanation: 'Standard 4×4 matrices combining Phase 2 Kronecker, permutation, and Hermitian concepts.',
          },
          {
            id: 'd16t4-v3',
            symbol: '|\\psi_4\\rangle = [0.7, 0.1, -0.1, -0.7]^T',
            latex: 'P = [0.49, 0.01, 0.01, 0.49],\\quad \\langle \\psi_4 | Z\\otimes Z | \\psi_4 \\rangle = +0.96',
            valueDisplay: 'Capstone Verified State & Correlation',
            tag: 'Formula-Defined',
            explanation: 'High even-parity correlation (+0.96) preserved through all 4 Phase 2 operations.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Diagonal Complex Phase Alignment U₁ = diag(1, 1, -i, 1)',
            gateName: 'Phase Gate U₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -i & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\sum_{k=0}^{3} (U_1)_{j,k}\\,\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (1)(0.6) = 0.6,\\quad \\psi_{1,1} = 0',
              '\\psi_{1,2} = (-i)(0.8i) = -0.8 i^2 = +0.8,\\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Converts imaginary amplitude 0.8i on |10⟩ into real +0.8 via (-i)(i) = +1',
              'det(U₁) = -i (|det| = 1), Tr(U₁) = 3 − i, Rank = 4',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.6^2 + 0 + 0.8^2 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd16t4-norm', label: 'Normalized |ψ₀⟩', latex: '[0.6, 0, 0.8i, 0]^T', role: 'input' },
              { tokenId: 'd16t4-l1', label: 'Aligned |ψ₁⟩', latex: '[0.6, 0, 0.8, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — 4×4 Entangling Gate U₂ = CNOT₀→₁',
            gateName: 'CNOT₀→₁ Gate',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = \\text{CNOT}_{0\\to 1}|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3} (U_2)_{j,k}\\,\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (1)(0.6) = 0.6,\\quad \\psi_{2,1} = 0',
              '\\psi_{2,2} = (1)(0) = 0,\\quad \\psi_{2,3} = (1)(0.8) = 0.8',
            ],
            arithmeticBreakdown: [
              'Swaps rows 2 and 3, creating non-separable entangled state 0.6|00⟩ + 0.8|11⟩',
              'det(CNOT) = -1, Tr(CNOT) = 2, eigenvalues {+1, +1, +1, -1}',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0 \\\\ 0.8 \\end{bmatrix}',
            probabilityVerificationLatex: '0.6^2 + 0 + 0 + 0.8^2 = 1.00',
            traceTokens: [
              { tokenId: 'd16t4-inv', label: 'CNOT det=-1, Tr=2', latex: '\\text{CNOT}_{0\\to 1}', role: 'operator' },
              { tokenId: 'd16t4-l2', label: 'Entangled |ψ₂⟩', latex: '[0.6, 0, 0, 0.8]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — 2-Qubit Walsh-Hadamard Basis Transform U₃ = H ⊗ H',
            gateName: 'Walsh-Hadamard H⊗H',
            matrixLatex:
              'U_3 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (H\\otimes H)|\\psi_2\\rangle,\\quad \\psi_{3,j} = \\sum_{k=0}^{3} (U_3)_{j,k}\\,\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.5(0.6 + 0.8) = 0.7,\\quad \\psi_{3,1} = 0.5(0.6 - 0.8) = -0.1',
              '\\psi_{3,2} = 0.5(0.6 - 0.8) = -0.1,\\quad \\psi_{3,3} = 0.5(0.6 + 0.8) = 0.7',
            ],
            arithmeticBreakdown: [
              'Constructive interference on even parity (0.7, 0.7) vs. destructive interference on odd parity (-0.1, -0.1)',
              'Norm² check: 0.49 + 0.01 + 0.01 + 0.49 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.7 \\\\ -0.1 \\\\ -0.1 \\\\ 0.7 \\end{bmatrix}',
            probabilityVerificationLatex: '0.49 + 0.01 + 0.01 + 0.49 = 1.00',
            traceTokens: [
              { tokenId: 'd16t4-l2', label: 'Entangled |ψ₂⟩', latex: '[0.6, 0, 0, 0.8]^T', role: 'input' },
              { tokenId: 'd16t4-l3', label: 'Hadamard |ψ₃⟩', latex: '[0.7, -0.1, -0.1, 0.7]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Local Hermitian-Unitary Phase Gate U₄ = I₂ ⊗ Z',
            gateName: 'Local Pauli I₂⊗Z',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (I_2 \\otimes Z)|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3} (U_4)_{j,k}\\,\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (1)(0.7) = 0.7,\\quad \\psi_{4,1} = (-1)(-0.1) = +0.1',
              '\\psi_{4,2} = (1)(-0.1) = -0.1,\\quad \\psi_{4,3} = (-1)(0.7) = -0.7',
            ],
            arithmeticBreakdown: [
              'Flips the phase of states where qubit 1 is |1⟩ (|01⟩ and |11⟩)',
              'Final Born probabilities [0.49, 0.01, 0.01, 0.49] sum to 1.00; ⟨ψ₄|Z⊗Z|ψ₄⟩ = 0.49 − 0.01 − 0.01 + 0.49 = +0.96',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.7 \\\\ 0.1 \\\\ -0.1 \\\\ -0.7 \\end{bmatrix}',
            probabilityVerificationLatex: '0.49 + 0.01 + 0.01 + 0.49 = 1.00',
            traceTokens: [
              { tokenId: 'd16t4-ent', label: 'Final Correlation +0.96', latex: '\\langle Z\\otimes Z\\rangle = 0.96', role: 'intermediate' },
              { tokenId: 'd16t4-l4', label: 'Phase 2 Output |ψ₄⟩', latex: '[0.7, 0.1, -0.1, -0.7]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = (I_2\\otimes Z)(H\\otimes H)\\,\\text{CNOT}_{0\\to 1}\\,U_1\\,|\\psi_0\\rangle = [0.7,\\, 0.1,\\, -0.1,\\, -0.7]^T',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

raw_v0 = np.array([3.0, 0.0, 4.0j, 0.0])
psi0 = Statevector(raw_v0 / np.linalg.norm(raw_v0))

U1 = Operator(np.diag([1, 1, -1j, 1]))
U2 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
U3 = Operator(0.5 * np.array([[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]]))
U4 = Operator(np.diag([1, -1, 1, -1]))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

ZZ = Operator(np.diag([1, -1, -1, 1]))
print("Layer 1:", np.round(psi1.data.real, 4))
print("Layer 2:", np.round(psi2.data.real, 4))
print("Layer 3:", np.round(psi3.data.real, 4))
print("Layer 4:", np.round(psi4.data.real, 4))
print("Probabilities:", np.round(psi4.probabilities(), 4))
print("<Z⊗Z>:", round(psi4.expectation_value(ZZ).real, 4))`,
        expectedOutput: `Layer 1: [0.6 0.  0.8 0. ]
Layer 2: [0.6 0.  0.  0.8]
Layer 3: [ 0.7 -0.1 -0.1  0.7]
Layer 4: [ 0.7  0.1 -0.1 -0.7]
Probabilities: [0.49 0.01 0.01 0.49]
<Z⊗Z>: 0.96`,
      },
      useCase: {
        title: 'End-to-End 2-Qubit Circuit Debugging & Invariant Auditing in Qiskit',
        libraryMapping:
          'Combines `np.linalg.norm`, `Operator.is_unitary()`, `np.linalg.det`, `np.trace`, `Statevector.evolve`, and `Statevector.expectation_value` into a single automated regression test for custom quantum circuits.',
        algorithmicRole:
          'Provides the complete linear-algebraic foundation required before advancing to Phase 3 (Dirac Bra-Ket Notation, Hilbert Spaces, Tensor Products, SVD, and Density Matrices).',
        classicalAnalogy:
          'Analogous to a full numerical unit-test harness validating tensor shapes, orthogonality, conditioning, and forward-pass outputs in deep-learning pipelines.',
      },
      recap: [
        'Always normalize raw complex vectors in ℂ⁴ via ‖v‖₂ = √(∑|v_k|²) using complex moduli.',
        'Every 4×4 quantum gate obeys U†U = I₄, |det(U)| = 1, full Rank = 4, and unit-circle eigenvalues.',
        'Hermitian observables (A = A†) yield real expectation values like ⟨ψ₄|Z⊗Z|ψ₄⟩ = +0.96.',
        'Phase 2 linear algebra seamlessly prepares you for Phase 3 abstract Dirac & Hilbert-space formalism.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Phase 2 Capstone: Entangled 2-Qubit Matrix Evolution & Parity Correlation ⟨Z⊗Z⟩ = +0.96',
      },
    },
  ],
};
