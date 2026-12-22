import { DayModule } from '../types/syllabus';

export const day24Module: DayModule = {
  dayNumber: 24,
  phaseTitle: 'Phase 3: Advanced Linear Algebra & Hilbert Spaces (Days 17–24)',
  dayTheme: 'Matrix Norms, Trace Distance, Fidelity & Phase 3 Consolidation',
  auditSummaryFromPrevDay:
    'Day 23 Audited & Verified (100% Compliant): Density matrix formalism (pure vs. statistical mixed states), density operator axioms (Tr = 1, ρ = ρ†, ρ ≥ 0), partial trace Tr_B(ρ_AB), and state purity / ancilla purification all passed audit with verified 4×4 arithmetic, complete value tagging, 4-layer derivations, and Qiskit/NumPy output alignment.',
  topics: [
    // =========================================================================
    // DAY 24 - TOPIC 1
    // =========================================================================
    {
      id: 'd24-t1',
      dayNumber: 24,
      topicNumber: 1,
      title: 'Frobenius (Hilbert-Schmidt) Norm & Trace Norm ||A||_1',
      subtitle: 'Measuring Operator Magnitude via Singular Values & Unitary Invariance',
      definition: {
        intuition:
          'To measure how large a quantum operator is or how far a noisy gate drifts from its ideal matrix, we need matrix norms. The Frobenius (Hilbert-Schmidt) norm ||A||_F treats a matrix like a flattened Euclidean vector of its entries (or singular values σ_k), while the Trace (Nuclear) norm ||A||_1 sums the singular values directly—making it the natural yardstick for distinguishing density matrices.',
        formalLatex:
          '\\|A\\|_F = \\sqrt{\\operatorname{Tr}(A^{\\dagger} A)} = \\sqrt{\\sum_{i,j}|A_{ij}|^2} = \\sqrt{\\sum_{k} \\sigma_k^2}, \\qquad \\|A\\|_1 = \\operatorname{Tr}\\big(\\sqrt{A^{\\dagger} A}\\big) = \\sum_{k} \\sigma_k',
        keyTerms: [
          {
            term: 'Frobenius Norm ||A||_F',
            traceId: 'd24t1-frob',
            description:
              'Induced by the Hilbert-Schmidt inner product ⟨A, B⟩_HS = Tr(A†B); equals the L₂ norm of the singular values.',
          },
          {
            term: 'Trace Norm ||A||_1',
            traceId: 'd24t1-trace',
            description:
              'Also called the nuclear norm; equals the sum of all singular values ∑ σ_k = Tr(|A|) where |A| = √(A†A).',
          },
          {
            term: 'Singular Values {σ_k}',
            traceId: 'd24t1-sv',
            description:
              'Non-negative square roots of the eigenvalues of A†A that completely determine all unitarily invariant matrix norms.',
          },
          {
            term: 'Unitary Invariance ||UAV|| = ||A||',
            traceId: 'd24t1-uinv',
            description:
              'Multiplying A on the left or right by any unitary gates U, V leaves both ||A||_F and ||A||_1 strictly unchanged.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Gate synthesis compilers minimize Frobenius distance ||U_target − U_compiled||_F to optimize variational circuit parameters, while quantum information theorists rely on the trace norm ||ρ − σ||_1 to bound the maximum statistical distinguishability between two quantum states under any measurement.',
        quantumDomains: [
          'Quantum Gate Synthesis & Compilation Loss',
          'State Distinguishability & Trace Distance',
          'Hilbert-Schmidt Inner Product Geometry',
          'Tensor Network Truncation Error Bounds',
        ],
        coreIdentityLatex:
          '\\|U A V\\|_F = \\|A\\|_F, \\qquad \\|U A V\\|_1 = \\|A\\|_1 \\qquad \\forall\\, U, V \\in U(d)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\|A\\|_F = \\left(\\sum_{k=1}^{d} \\sigma_k^2\\right)^{1/2} \\le \\|A\\|_1 = \\sum_{k=1}^{d} \\sigma_k \\le \\sqrt{d}\\,\\|A\\|_F',
        steps: [
          {
            stepNumber: 1,
            title: 'Form the Positive Semi-Definite Operator A†A',
            formulaLatex:
              'A^{\\dagger} A = V \\Sigma^2 V^{\\dagger} \\implies \\sigma_k = \\sqrt{\\lambda_k(A^{\\dagger} A)} \\ge 0',
            explanation:
              'Compute A†A and extract the square roots of its eigenvalues to obtain the singular values σ_1 ≥ σ_2 ≥ ⋯ ≥ σ_d ≥ 0.',
            traceIds: ['d24t1-sv', 'd24t1-frob'],
          },
          {
            stepNumber: 2,
            title: 'Evaluate Frobenius & Trace Norms From Singular Values',
            formulaLatex:
              '\\|A\\|_F = \\sqrt{\\sigma_1^2 + \\sigma_2^2 + \\cdots + \\sigma_d^2}, \\qquad \\|A\\|_1 = \\sigma_1 + \\sigma_2 + \\cdots + \\sigma_d',
            explanation:
              'Frobenius norm sums the squares then takes a square root (matching √∑|A_ij|²); trace norm sums the singular values linearly.',
            traceIds: ['d24t1-frob', 'd24t1-trace', 'd24t1-sv'],
          },
          {
            stepNumber: 3,
            title: 'Verify Left & Right Unitary Invariance',
            formulaLatex:
              '(U A V)^{\\dagger}(U A V) = V^{\\dagger} A^{\\dagger} (U^{\\dagger} U) A V = V^{\\dagger} (A^{\\dagger} A) V',
            explanation:
              'Because U†U = I cancels left unitaries and similarity conjugation by V preserves eigenvalues, all singular values—and hence ||A||_F and ||A||_1—are invariant.',
            traceIds: ['d24t1-uinv', 'd24t1-frob', 'd24t1-trace'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Unitary Invariance Proof for ||A||_F = 2.50 and ||A||_1 = 4.90 on 2 Qubits',
        scenarioDescription:
          'Start with a 4×4 non-unitary 2-qubit amplitude-scaling operator A₀ = diag(1.6, 1.2, 1.2, 0.9) whose exact singular values satisfy ∑σ_k² = 6.25 ⇒ ||A₀||_F = 2.50 and ||A₀||_1 = 4.90. Transform A₀ across 4 sequential 4×4 unitary layers (left CNOT, left I⊗S, right H⊗I, left X⊗Z) and verify exact Frobenius and Trace norm invariance alongside a 2-qubit probe Statevector |ψ₀⟩ = [0.6, 0, 0, 0.8]^T.',
        initialStateLatex:
          'A_0 = \\begin{pmatrix} 1.6 & 0 & 0 & 0 \\\\ 0 & 1.2 & 0 & 0 \\\\ 0 & 0 & 1.2 & 0 \\\\ 0 & 0 & 0 & 0.9 \\end{pmatrix}, \\qquad \\|A_0\\|_F = 2.50, \\quad \\|A_0\\|_1 = 4.90',
        taggedValues: [
          {
            id: 'd24t1-v1',
            symbol: 'σ₁, σ₂, σ₃, σ₄',
            latex: '\\sigma = \\{1.6, 1.2, 1.2, 0.9\\}',
            valueDisplay: '1.6, 1.2, 1.2, 0.9',
            tag: 'User-Defined',
            explanation:
              'Four positive diagonal entries forming two scaled 3-4-5 triangles (1.6²+1.2² = 4.00 and 1.2²+0.9² = 2.25).',
          },
          {
            id: 'd24t1-v2',
            symbol: '1/√2, i, −1',
            latex: '\\frac{1}{\\sqrt{2}},\\; i,\\; -1',
            valueDisplay: 'Standard CNOT, S, H, X, Z entries',
            tag: 'Constant',
            explanation:
              'Exact unitary gate matrix constants used across the four left/right operator transformations.',
          },
          {
            id: 'd24t1-v3',
            symbol: '||A₀||_F',
            latex: '\\|A_0\\|_F = \\sqrt{1.6^2 + 1.2^2 + 1.2^2 + 0.9^2} = \\sqrt{6.25} = 2.50',
            valueDisplay: '2.5000 (exact)',
            tag: 'Formula-Defined',
            explanation:
              'Square root of the sum of squared moduli: 2.56 + 1.44 + 1.44 + 0.81 = 6.25, giving exactly 2.50.',
          },
          {
            id: 'd24t1-v4',
            symbol: '||A₀||_1',
            latex: '\\|A_0\\|_1 = 1.6 + 1.2 + 1.2 + 0.9 = 4.90',
            valueDisplay: '4.9000 (exact)',
            tag: 'Formula-Defined',
            explanation:
              'Direct sum of the four singular values; satisfies ||A₀||_F = 2.50 ≤ ||A₀||_1 = 4.90 ≤ √4 × 2.50 = 5.00.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Left Entangling Unitary Layer A₁ = CNOT · A₀',
            gateName: 'U₁ = CNOT₀→₁ (Left)',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'A_1 = U_1 A_0, \\qquad \\|A_1\\|_F = \\sqrt{\\operatorname{Tr}(A_1^{\\dagger} A_1)}, \\qquad \\|A_1\\|_1 = \\sum_{k=1}^{4}\\sigma_k(A_1)',
            substitutionStepsLatex: [
              'A_1 = \\begin{pmatrix} 1.6 & 0 & 0 & 0 \\\\ 0 & 1.2 & 0 & 0 \\\\ 0 & 0 & 0 & 0.9 \\\\ 0 & 0 & 1.2 & 0 \\end{pmatrix}',
              'A_1^{\\dagger} A_1 = A_0^{\\dagger} U_1^{\\dagger} U_1 A_0 = \\operatorname{diag}(2.56, 1.44, 1.44, 0.81)',
            ],
            arithmeticBreakdown: [
              'Left multiplication by CNOT swaps Row 2 and Row 3 of A₀, making A₁ non-diagonal and non-Hermitian.',
              'Entrywise Frobenius sum: |1.6|² + |1.2|² + |0.9|² + |1.2|² = 2.56 + 1.44 + 0.81 + 1.44 = 6.25 ⇒ ||A₁||_F = √6.25 = 2.50.',
              'Singular values of A₁ are √{2.56, 1.44, 1.44, 0.81} = {1.6, 1.2, 1.2, 0.9}.',
              'Trace norm: ||A₁||_1 = 1.6 + 1.2 + 1.2 + 0.9 = 4.90 (strictly invariant).',
            ],
            outputStateLatex:
              'A_1 = \\begin{pmatrix} 1.6 & 0 & 0 & 0 \\\\ 0 & 1.2 & 0 & 0 \\\\ 0 & 0 & 0 & 0.9 \\\\ 0 & 0 & 1.2 & 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\|A_1\\|_F = 2.5000, \\qquad \\|A_1\\|_1 = 4.9000, \\qquad \\|U_1|\\psi_0\\rangle\\|_2 = 1.0000',
            traceTokens: [
              { tokenId: 'd24t1-uinv', label: 'U₁ = CNOT', latex: 'U_1', role: 'operator' },
              { tokenId: 'd24t1-frob', label: '||A₁||_F = 2.50', latex: '2.50', role: 'output' },
              { tokenId: 'd24t1-trace', label: '||A₁||_1 = 4.90', latex: '4.90', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Left Complex Phase Layer A₂ = (I₂ ⊗ S) · A₁',
            gateName: 'U₂ = I₂ ⊗ S (Left)',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & i \\end{pmatrix}',
            fullFormulaLatex:
              'A_2 = U_2 A_1, \\qquad \\|A_2\\|_F = \\sqrt{\\sum_{i,j}|(A_2)_{ij}|^2}, \\qquad \\|A_2\\|_1 = \\operatorname{Tr}\\big(\\sqrt{A_2^{\\dagger} A_2}\\big)',
            substitutionStepsLatex: [
              'A_2 = \\operatorname{diag}(1, i, 1, i)\\,A_1 = \\begin{pmatrix} 1.6 & 0 & 0 & 0 \\\\ 0 & 1.2i & 0 & 0 \\\\ 0 & 0 & 0 & 0.9 \\\\ 0 & 0 & 1.2i & 0 \\end{pmatrix}',
              '|1.2i|^2 = 1.2^2 |i|^2 = 1.44 \\times 1 = 1.44',
            ],
            arithmeticBreakdown: [
              'Rows 1 and 3 are multiplied by i, turning entries (1,1) and (3,2) into 1.2i.',
              'Complex moduli squared: |1.6|² + |1.2i|² + |0.9|² + |1.2i|² = 2.56 + 1.44 + 0.81 + 1.44 = 6.25.',
              'Hence ||A₂||_F = √6.25 = 2.50.',
              'Because U₂†U₂ = I₄, A₂†A₂ = A₁†A₁ = diag(2.56, 1.44, 1.44, 0.81) ⇒ ||A₂||_1 = 4.90.',
            ],
            outputStateLatex:
              'A_2 = \\begin{pmatrix} 1.6 & 0 & 0 & 0 \\\\ 0 & 1.2i & 0 & 0 \\\\ 0 & 0 & 0 & 0.9 \\\\ 0 & 0 & 1.2i & 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\|A_2\\|_F = 2.5000, \\qquad \\|A_2\\|_1 = 4.9000, \\qquad \\|U_2 U_1|\\psi_0\\rangle\\|_2 = 1.0000',
            traceTokens: [
              { tokenId: 'd24t1-uinv', label: 'U₂ = I⊗S', latex: 'U_2', role: 'operator' },
              { tokenId: 'd24t1-frob', label: '||A₂||_F = 2.50', latex: '2.50', role: 'output' },
              { tokenId: 'd24t1-sv', label: 'σ = {1.6,1.2,1.2,0.9}', latex: '\\sigma', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Right Hadamard Mixing Layer A₃ = A₂ · (H ⊗ I₂)',
            gateName: 'V₃ = H ⊗ I₂ (Right)',
            matrixLatex:
              'V_3 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              'A_3 = A_2 V_3, \\qquad \\|A_3\\|_F = \\sqrt{\\sum_{i,j}|(A_3)_{ij}|^2}, \\qquad \\|A_3\\|_1 = \\sum_{k=1}^{4}\\sigma_k(A_3)',
            substitutionStepsLatex: [
              'A_3 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1.6 & 0 & 1.6 & 0 \\\\ 0 & 1.2i & 0 & 1.2i \\\\ 0 & 0.9 & 0 & -0.9 \\\\ 1.2i & 0 & -1.2i & 0 \\end{pmatrix}',
              '\\sum_{j}|(A_3)_{0j}|^2 = \\frac{1.6^2 + 1.6^2}{2} = 2.56, \\quad \\sum_{j}|(A_3)_{2j}|^2 = \\frac{0.9^2 + (-0.9)^2}{2} = 0.81',
            ],
            arithmeticBreakdown: [
              'Right multiplication by H⊗I₂ mixes columns (0,2) and (1,3), spreading the 4 entries into 8 dense non-zero entries.',
              'Row 0 squared norm: (2.56 + 2.56)/2 = 2.56; Row 1: (1.44 + 1.44)/2 = 1.44.',
              'Row 2 squared norm: (0.81 + 0.81)/2 = 0.81; Row 3: (1.44 + 1.44)/2 = 1.44.',
              'Total squared norm = 2.56 + 1.44 + 0.81 + 1.44 = 6.25 ⇒ ||A₃||_F = 2.50, and singular values stay {1.6, 1.2, 1.2, 0.9} ⇒ ||A₃||_1 = 4.90.',
            ],
            outputStateLatex:
              'A_3 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1.6 & 0 & 1.6 & 0 \\\\ 0 & 1.2i & 0 & 1.2i \\\\ 0 & 0.9 & 0 & -0.9 \\\\ 1.2i & 0 & -1.2i & 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\|A_3\\|_F = 2.5000, \\qquad \\|A_3\\|_1 = 4.9000, \\qquad \\|V_3 U_2 U_1|\\psi_0\\rangle\\|_2 = 1.0000',
            traceTokens: [
              { tokenId: 'd24t1-uinv', label: 'V₃ = H⊗I (Right)', latex: 'V_3', role: 'operator' },
              { tokenId: 'd24t1-frob', label: '√6.25 = 2.50', latex: '2.50', role: 'output' },
              { tokenId: 'd24t1-trace', label: '||A₃||_1 = 4.90', latex: '4.90', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Left Pauli Permutation Layer A₄ = (X ⊗ Z) · A₃',
            gateName: 'U₄ = X ⊗ Z (Left)',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'A_4 = U_4 A_3 = (U_4 U_2 U_1) A_0 V_3, \\qquad \\|A_4\\|_F = \\|A_0\\|_F, \\qquad \\|A_4\\|_1 = \\|A_0\\|_1',
            substitutionStepsLatex: [
              'A_4 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0 & 0.9 & 0 & -0.9 \\\\ -1.2i & 0 & 1.2i & 0 \\\\ 1.6 & 0 & 1.6 & 0 \\\\ 0 & -1.2i & 0 & -1.2i \\end{pmatrix}',
              '\\|A_4\\|_F = \\sqrt{0.81 + 1.44 + 2.56 + 1.44} = \\sqrt{6.25} = 2.50, \\quad \\|A_4\\|_1 = 1.6 + 1.2 + 1.2 + 0.9 = 4.90',
            ],
            arithmeticBreakdown: [
              'U₄ = X⊗Z swaps row pairs (0↔2) and (1↔3) while negating rows 1 and 3.',
              'Every row’s Euclidean norm squared is preserved: Row 0 → 0.81, Row 1 → 1.44, Row 2 → 2.56, Row 3 → 1.44.',
              'Total ||A₄||_F = √6.25 = 2.5000 and ||A₄||_1 = 4.9000.',
              'Norm inequality confirmed: 2.50 ≤ 4.90 ≤ √4 × 2.50 = 5.00.',
            ],
            outputStateLatex:
              'A_4 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0 & 0.9 & 0 & -0.9 \\\\ -1.2i & 0 & 1.2i & 0 \\\\ 1.6 & 0 & 1.6 & 0 \\\\ 0 & -1.2i & 0 & -1.2i \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\|A_4\\|_F = 2.5000 = \\|A_0\\|_F, \\qquad \\|A_4\\|_1 = 4.9000 = \\|A_0\\|_1',
            traceTokens: [
              { tokenId: 'd24t1-uinv', label: 'U₄ = X⊗Z', latex: 'U_4', role: 'operator' },
              { tokenId: 'd24t1-frob', label: '||A₄||_F = 2.50', latex: '2.50', role: 'output' },
              { tokenId: 'd24t1-trace', label: '||A₄||_1 = 4.90', latex: '4.90', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\forall m \\in \\{0,1,2,3,4\\}: \\quad \\|A_m\\|_F = 2.5000, \\quad \\|A_m\\|_1 = 4.9000, \\quad 2.50 \\le 4.90 \\le 2 \\times 2.50 = 5.00',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

A = np.diag([1.6, 1.2, 1.2, 0.9]).astype(complex)
psi = Statevector([0.6, 0.0, 0.0, 0.8])

CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)
I_S  = np.diag([1, 1j, 1, 1j])
H_I  = np.kron(np.array([[1,1],[1,-1]])/np.sqrt(2), np.eye(2))
X_Z  = np.kron(np.array([[0,1],[1,0]]), np.diag([1, -1]))

ops = [("L", CNOT), ("L", I_S), ("R", H_I), ("L", X_Z)]
for idx, (side, U) in enumerate(ops, start=1):
    A = (U @ A) if side == "L" else (A @ U)
    psi = psi.evolve(Operator(U))
    frob = np.linalg.norm(A, "fro")
    tr_norm = np.sum(np.linalg.svd(A, compute_uv=False))
    print(f"Layer {idx}: ||A||_F = {frob:.4f}, ||A||_1 = {tr_norm:.4f}, ||psi|| = {np.linalg.norm(psi.data):.4f}")`,
        expectedOutput: `Layer 1: ||A||_F = 2.5000, ||A||_1 = 4.9000, ||psi|| = 1.0000
Layer 2: ||A||_F = 2.5000, ||A||_1 = 4.9000, ||psi|| = 1.0000
Layer 3: ||A||_F = 2.5000, ||A||_1 = 4.9000, ||psi|| = 1.0000
Layer 4: ||A||_F = 2.5000, ||A||_1 = 4.9000, ||psi|| = 1.0000`,
      },
      useCase: {
        title: 'Variational Gate Compilation & MPS Bond-Dimension Truncation',
        libraryMapping:
          'Qiskit transpile(optimization_level=3) and PennyLane qml.math.frobenius_inner_product minimize Hilbert-Schmidt distance between target and hardware-native unitaries.',
        algorithmicRole:
          'Provides differentiable quadratic loss functions (||U − V||_F² = 2d − 2 Re Tr(U†V)) for circuit synthesis and exact nuclear-norm bounds for state approximation.',
        classicalAnalogy:
          'Like measuring the total length of a 3D arrow (Frobenius norm) versus walking strictly along city-block axes (Trace/L₁ norm)—both stay identical no matter how you rotate the coordinate system.',
      },
      recap: [
        'Frobenius norm ||A||_F = √Tr(A†A) = √(∑ σ_k²) equals the Euclidean norm of all matrix entries.',
        'Trace (nuclear) norm ||A||_1 = Tr(√(A†A)) = ∑ σ_k sums all singular values linearly.',
        'Both norms are unitarily invariant: ||UAV||_F = ||A||_F and ||UAV||_1 = ||A||_1 for all unitary U, V.',
        'For any d×d operator, ||A||_F ≤ ||A||_1 ≤ √d · ||A||_F.',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 1.047,
        defaultPhi: 0.785,
        defaultRadius: 1.0,
        caption: 'Unitary transformations rotate operator singular vectors without changing Frobenius (2.50) or Trace (4.90) lengths.',
      },
    },

    // =========================================================================
    // DAY 24 - TOPIC 2
    // =========================================================================
    {
      id: 'd24-t2',
      dayNumber: 24,
      topicNumber: 2,
      title: 'Operator (Spectral) Norm & Schatten p-Norms',
      subtitle: 'Worst-Case Gate Error Bounds ||A||_∞ and the Unified Schatten Hierarchy',
      definition: {
        intuition:
          'While Frobenius and Trace norms aggregate all singular values, the Operator (Spectral) norm ||A||_∞ captures the single worst-case amplification factor σ_max that an operator can inflict on any unit quantum state |ψ⟩. All three norms belong to one unified family called the Schatten p-norms: ||A||_p = (∑ σ_k^p)^(1/p), with p = 1 (trace), p = 2 (Frobenius), and p = ∞ (spectral).',
        formalLatex:
          '\\|A\\|_p = \\left(\\sum_{k=1}^{d} \\sigma_k(A)^p\\right)^{1/p}, \\qquad \\|A\\|_{\\infty} = \\max_{\\||\\psi\\rangle\\|_2 = 1} \\|A|\\psi\\rangle\\|_2 = \\sigma_{\\max}(A)',
        keyTerms: [
          {
            term: 'Operator / Spectral Norm ||A||_∞',
            traceId: 'd24t2-spec',
            description:
              'Largest singular value σ_max(A); equals the tightest worst-case upper bound on ||A|ψ⟩||₂ over all normalized states.',
          },
          {
            term: 'Schatten p-Norm Family ||A||_p',
            traceId: 'd24t2-schatten',
            description:
              'Unifies trace norm (p = 1), Hilbert-Schmidt/Frobenius norm (p = 2), and spectral norm (p = ∞) as L_p norms of singular values.',
          },
          {
            term: 'Schatten Ordering Inequality',
            traceId: 'd24t2-order',
            description:
              'For every d×d matrix A: ||A||_∞ ≤ ||A||_2 ≤ ||A||_1 ≤ √d ||A||_2 ≤ d ||A||_∞.',
          },
          {
            term: 'Submultiplicativity ||AB||_∞ ≤ ||A||_∞||B||_∞',
            traceId: 'd24t2-submult',
            description:
              'Crucial property enabling linear error accumulation bounds across deep quantum circuits (Solovay-Kitaev & Trotterization).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In fault-tolerant quantum computing and Hamiltonian simulation (Trotterization, QSVT), accuracy guarantees are stated in the operator norm ||U_ideal − U_approx||_∞ ≤ ε. Because ||U_m⋯U_1 − Ũ_m⋯Ũ_1||_∞ ≤ ∑ ||U_k − Ũ_k||_∞, bounding each single-layer spectral error automatically guarantees worst-case accuracy for every possible input state |ψ⟩.',
        quantumDomains: [
          'Solovay-Kitaev Gate Approximation Theorem',
          'Trotter-Suzuki Simulation Error Analysis',
          'Quantum Singular Value Transformation (QSVT)',
          'Fault-Tolerant Threshold Analysis',
        ],
        coreIdentityLatex:
          '\\|A|\\psi\\rangle\\|_2 \\le \\|A\\|_{\\infty}, \\qquad \\|A\\|_{\\infty} \\le \\|A\\|_2 \\le \\|A\\|_1 \\le \\sqrt{d}\\,\\|A\\|_2 \\le d\\,\\|A\\|_{\\infty}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\|U_L\\cdots U_1 - \\tilde{U}_L\\cdots\\tilde{U}_1\\|_{\\infty} \\le \\sum_{m=1}^{L} \\|U_m - \\tilde{U}_m\\|_{\\infty}',
        steps: [
          {
            stepNumber: 1,
            title: 'Extract Singular Values & Evaluate Schatten p-Norms',
            formulaLatex:
              '\\|E\\|_{\\infty} = \\sigma_1, \\qquad \\|E\\|_2 = \\sqrt{\\sum_k \\sigma_k^2}, \\qquad \\|E\\|_1 = \\sum_k \\sigma_k',
            explanation:
              'Order singular values σ_1 ≥ σ_2 ≥ ⋯ ≥ σ_d ≥ 0. The largest gives the spectral norm ||E||_∞, the root-sum-square gives ||E||_2, and the sum gives ||E||_1.',
            traceIds: ['d24t2-spec', 'd24t2-schatten'],
          },
          {
            stepNumber: 2,
            title: 'Verify the Complete Schatten Norm Hierarchy',
            formulaLatex:
              '\\|E\\|_{\\infty} \\le \\|E\\|_2 \\le \\|E\\|_1 \\le \\sqrt{d}\\,\\|E\\|_2 \\le d\\,\\|E\\|_{\\infty}',
            explanation:
              'Because p-norms decrease monotonically as p grows, the spectral norm is always the smallest and trace norm is the largest.',
            traceIds: ['d24t2-order', 'd24t2-schatten'],
          },
          {
            stepNumber: 3,
            title: 'Bound Action on Any Normalized Quantum State |φ⟩',
            formulaLatex:
              '\\|E_m|\\phi_m\\rangle\\|_2 = \\|U_m E_{m-1} U_m^{\\dagger} U_m |\\phi_{m-1}\\rangle\\|_2 = \\|E_{m-1}|\\phi_{m-1}\\rangle\\|_2 \\le \\|E_m\\|_{\\infty}',
            explanation:
              'No normalized 2-qubit state can ever suffer a deviation larger than ||E_m||_∞, and unitary conjugation leaves both the bound and state deviation invariant.',
            traceIds: ['d24t2-spec', 'd24t2-submult'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Spectral Norm & Schatten Hierarchy Verification on a 2-Qubit Error Operator E₀',
        scenarioDescription:
          'Analyze a 4×4 two-qubit gate error operator E₀ = diag(0.80, 0.48, 0.36, 0.00) whose exact Schatten norms are ||E₀||_∞ = 0.80, ||E₀||_2 = 1.00, and ||E₀||_1 = 1.64. Evolve both E_m = U_m E_{m-1} U_m† and a 2-qubit probe state |φ_m⟩ = U_m|φ_{m-1}⟩ (from |φ₀⟩ = 0.6|00⟩ + 0.8|11⟩) across 4 sequential 4×4 unitary layers (CNOT, I⊗X, H⊗I, S⊗Z) to verify exact Schatten invariance and the state bound ||E_m|φ_m⟩||₂ = 0.48 ≤ 0.80 = ||E_m||_∞.',
        initialStateLatex:
          'E_0 = \\operatorname{diag}(0.80, 0.48, 0.36, 0.00), \\qquad |\\phi_0\\rangle = \\begin{pmatrix} 0.6 \\\\ 0 \\\\ 0 \\\\ 0.8 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd24t2-v1',
            symbol: 'σ₁, σ₂, σ₃, σ₄',
            latex: '\\sigma(E_0) = \\{0.80, 0.48, 0.36, 0.00\\}',
            valueDisplay: '0.80, 0.48, 0.36, 0.00',
            tag: 'User-Defined',
            explanation:
              'Singular values of the error operator E₀ chosen so 0.48² + 0.36² = 0.36 and 0.80² + 0.36 = 1.00 exactly.',
          },
          {
            id: 'd24t2-v2',
            symbol: 'd = 4, 1/√2, i',
            latex: 'd = 4,\\; \\sqrt{d} = 2,\\; \\frac{1}{\\sqrt{2}},\\; i',
            valueDisplay: '2-qubit dimension d = 4 & standard gate constants',
            tag: 'Constant',
            explanation:
              'Dimension constants for 2 qubits (d = 4, √d = 2) and standard entries of CNOT, X, H, S, and Z.',
          },
          {
            id: 'd24t2-v3',
            symbol: '||E₀||_∞, ||E₀||_2, ||E₀||_1',
            latex: '\\|E_0\\|_{\\infty} = 0.80,\\; \\|E_0\\|_2 = 1.00,\\; \\|E_0\\|_1 = 1.64',
            valueDisplay: '0.80 ≤ 1.00 ≤ 1.64 ≤ 2.00 ≤ 3.20',
            tag: 'Formula-Defined',
            explanation:
              'Exact Schatten norms: σ_max = 0.80, √(0.64 + 0.2304 + 0.1296) = √1.00 = 1.00, and 0.80 + 0.48 + 0.36 = 1.64.',
          },
          {
            id: 'd24t2-v4',
            symbol: '||E₀|φ₀⟩||₂',
            latex: '\\|E_0|\\phi_0\\rangle\\|_2 = 0.80 \\times 0.6 = 0.48 \\le 0.80',
            valueDisplay: '0.4800 ≤ 0.8000',
            tag: 'Formula-Defined',
            explanation:
              'Actual Euclidean error norm experienced by the probe state |φ₀⟩, strictly bounded by the worst-case spectral norm 0.80.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Entangling Basis Conjugation E₁ = CNOT · E₀ · CNOT†',
            gateName: 'U₁ = CNOT₀→₁',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'E_1 = U_1 E_0 U_1^{\\dagger}, \\qquad |\\phi_1\\rangle = U_1|\\phi_0\\rangle, \\qquad \\|E_1|\\phi_1\\rangle\\|_2 \\le \\|E_1\\|_{\\infty}',
            substitutionStepsLatex: [
              'E_1 = \\operatorname{diag}(0.80, 0.48, 0.00, 0.36), \\qquad |\\phi_1\\rangle = \\begin{pmatrix} 0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{pmatrix}',
              'E_1|\\phi_1\\rangle = \\begin{pmatrix} 0.80(0.6) \\\\ 0 \\\\ 0.00(0.8) \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 0.48 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
            ],
            arithmeticBreakdown: [
              'CNOT swaps diagonal entries (2,2) and (3,3), placing 0.00 at |10⟩ and 0.36 at |11⟩.',
              'Probe state becomes |φ₁⟩ = 0.6|00⟩ + 0.8|10⟩ (separable after disentangling).',
              'Error vector E₁|φ₁⟩ = [0.48, 0, 0, 0]^T has norm 0.48 ≤ ||E₁||_∞ = 0.80.',
              'Schatten norms remain ||E₁||_∞ = 0.80, ||E₁||_2 = 1.00, ||E₁||_1 = 1.64.',
            ],
            outputStateLatex:
              'E_1 = \\operatorname{diag}(0.80, 0.48, 0.00, 0.36), \\qquad \\|E_1|\\phi_1\\rangle\\|_2 = 0.48',
            probabilityVerificationLatex:
              '\\|E_1\\|_{\\infty} = 0.80 \\le \\|E_1\\|_2 = 1.00 \\le \\|E_1\\|_1 = 1.64, \\quad \\||\\phi_1\\rangle\\|_2 = 1.00',
            traceTokens: [
              { tokenId: 'd24t2-spec', label: '||E₁||_∞ = 0.80', latex: '0.80', role: 'output' },
              { tokenId: 'd24t2-submult', label: '0.48 ≤ 0.80', latex: '0.48', role: 'output' },
              { tokenId: 'd24t2-order', label: 'U₁ = CNOT', latex: 'U_1', role: 'operator' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Target Bit-Flip Conjugation E₂ = (I₂ ⊗ X) E₁ (I₂ ⊗ X)',
            gateName: 'U₂ = I₂ ⊗ X',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'E_2 = U_2 E_1 U_2^{\\dagger}, \\qquad |\\phi_2\\rangle = U_2|\\phi_1\\rangle, \\qquad \\|E_2|\\phi_2\\rangle\\|_2 \\le \\|E_2\\|_{\\infty}',
            substitutionStepsLatex: [
              'E_2 = \\operatorname{diag}(0.48, 0.80, 0.36, 0.00), \\qquad |\\phi_2\\rangle = \\begin{pmatrix} 0 \\\\ 0.6 \\\\ 0 \\\\ 0.8 \\end{pmatrix}',
              'E_2|\\phi_2\\rangle = \\begin{pmatrix} 0 \\\\ 0.80(0.6) \\\\ 0 \\\\ 0.00(0.8) \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0.48 \\\\ 0 \\\\ 0 \\end{pmatrix}',
            ],
            arithmeticBreakdown: [
              'I₂⊗X swaps indices (0↔1) and (2↔3) simultaneously in E₁ and |φ₁⟩.',
              'The dominant singular value 0.80 relocates to the |01⟩ slot.',
              'Probe deviation ||E₂|φ₂⟩||₂ = |0.48| = 0.48 ≤ 0.80 = ||E₂||_∞.',
              'All three Schatten norms stay exact: 0.80, 1.00, and 1.64.',
            ],
            outputStateLatex:
              'E_2 = \\operatorname{diag}(0.48, 0.80, 0.36, 0.00), \\qquad \\|E_2|\\phi_2\\rangle\\|_2 = 0.48',
            probabilityVerificationLatex:
              '\\|E_2\\|_{\\infty} = 0.80 \\le \\|E_2\\|_2 = 1.00 \\le \\|E_2\\|_1 = 1.64',
            traceTokens: [
              { tokenId: 'd24t2-order', label: 'U₂ = I⊗X', latex: 'U_2', role: 'operator' },
              { tokenId: 'd24t2-spec', label: 'σ_max = 0.80', latex: '0.80', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Hadamard Conjugation E₃ = (H ⊗ I₂) E₂ (H ⊗ I₂) (Non-Diagonal Spectral Check)',
            gateName: 'U₃ = H ⊗ I₂',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              'E_3 = U_3 E_2 U_3^{\\dagger}, \\qquad |\\phi_3\\rangle = U_3|\\phi_2\\rangle',
            substitutionStepsLatex: [
              '\\text{Block }(0,2): \\frac{1}{2}\\begin{pmatrix}0.48+0.36 & 0.48-0.36 \\\\ 0.48-0.36 & 0.48+0.36\\end{pmatrix} = \\begin{pmatrix}0.42 & 0.06 \\\\ 0.06 & 0.42\\end{pmatrix}, \\quad \\text{Block }(1,3): \\begin{pmatrix}0.40 & 0.40 \\\\ 0.40 & 0.40\\end{pmatrix}',
              '|\\phi_3\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0 \\\\ 1.4 \\\\ 0 \\\\ -0.2 \\end{pmatrix}, \\qquad E_3|\\phi_3\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0 \\\\ 0.48 \\\\ 0 \\\\ 0.48 \\end{pmatrix}',
            ],
            arithmeticBreakdown: [
              'Block (0,2) eigenvalues are 0.42 ± 0.06 = {0.48, 0.36}; Block (1,3) eigenvalues are 0.40 ± 0.40 = {0.80, 0.00}.',
              'Frobenius check: 2(0.42² + 0.06²) + 4(0.40²) = 2(0.18) + 0.64 = 1.00 ⇒ ||E₃||_2 = 1.00.',
              'Probe amplitude computation: 0.40(1.4) + 0.40(-0.2) = 0.56 - 0.08 = 0.48 in both slots 1 and 3.',
              'Error norm: ||E₃|φ₃⟩||₂ = √((0.48² + 0.48²)/2) = 0.48 ≤ 0.80 = ||E₃||_∞.',
            ],
            outputStateLatex:
              'E_3 = \\begin{pmatrix} 0.42 & 0 & 0.06 & 0 \\\\ 0 & 0.40 & 0 & 0.40 \\\\ 0.06 & 0 & 0.42 & 0 \\\\ 0 & 0.40 & 0 & 0.40 \\end{pmatrix}, \\qquad \\|E_3|\\phi_3\\rangle\\|_2 = 0.48',
            probabilityVerificationLatex:
              '\\|E_3\\|_{\\infty} = 0.80 \\le \\|E_3\\|_2 = 1.00 \\le \\|E_3\\|_1 = 1.64',
            traceTokens: [
              { tokenId: 'd24t2-schatten', label: 'U₃ = H⊗I', latex: 'U_3', role: 'operator' },
              { tokenId: 'd24t2-spec', label: '0.40+0.40 = 0.80', latex: '0.80', role: 'output' },
              { tokenId: 'd24t2-submult', label: '||E₃|φ₃⟩|| = 0.48', latex: '0.48', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Complex Phase Conjugation E₄ = (S ⊗ Z) E₃ (S ⊗ Z)†',
            gateName: 'U₄ = S ⊗ Z',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & -i \\end{pmatrix}',
            fullFormulaLatex:
              'E_4 = U_4 E_3 U_4^{\\dagger}, \\qquad |\\phi_4\\rangle = U_4|\\phi_3\\rangle',
            substitutionStepsLatex: [
              'E_4 = \\begin{pmatrix} 0.42 & 0 & -0.06i & 0 \\\\ 0 & 0.40 & 0 & -0.40i \\\\ 0.06i & 0 & 0.42 & 0 \\\\ 0 & 0.40i & 0 & 0.40 \\end{pmatrix}, \\qquad |\\phi_4\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0 \\\\ -1.4 \\\\ 0 \\\\ 0.2i \\end{pmatrix}',
              'E_4|\\phi_4\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0 \\\\ -0.56 + 0.08 \\\\ 0 \\\\ -0.56i + 0.08i \\end{pmatrix} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0 \\\\ -0.48 \\\\ 0 \\\\ -0.48i \\end{pmatrix}',
            ],
            arithmeticBreakdown: [
              'Off-diagonal phase factors: (1)(0.06)(-i) = -0.06i and (-1)(0.40)(+i) = -0.40i; Hermitian conjugates are +0.06i and +0.40i.',
              'Row 1 of E₄|φ₄⟩: (0.40)(-1.4) + (-0.40i)(0.2i) = -0.56 - 0.08i² = -0.56 + 0.08 = -0.48 (divided by √2).',
              'Row 3 of E₄|φ₄⟩: (0.40i)(-1.4) + (0.40)(0.2i) = -0.56i + 0.08i = -0.48i (divided by √2).',
              'Final norm: ||E₄|φ₄⟩||₂ = √((0.48² + 0.48²)/2) = 0.48 ≤ ||E₄||_∞ = 0.80, with full hierarchy 0.80 ≤ 1.00 ≤ 1.64 ≤ 2.00 ≤ 3.20.',
            ],
            outputStateLatex:
              'E_4|\\phi_4\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0 \\\\ -0.48 \\\\ 0 \\\\ -0.48i \\end{pmatrix}, \\qquad \\|E_4|\\phi_4\\rangle\\|_2 = 0.48 \\le \\|E_4\\|_{\\infty} = 0.80',
            probabilityVerificationLatex:
              '0.80 = \\|E_4\\|_{\\infty} \\le \\|E_4\\|_2 = 1.00 \\le \\|E_4\\|_1 = 1.64 \\le \\sqrt{4}\\|E_4\\|_2 = 2.00 \\le 4\\|E_4\\|_{\\infty} = 3.20',
            traceTokens: [
              { tokenId: 'd24t2-schatten', label: 'U₄ = S⊗Z', latex: 'U_4', role: 'operator' },
              { tokenId: 'd24t2-order', label: '0.80 ≤ 1.00 ≤ 1.64', latex: '0.80 \\le 1.00 \\le 1.64', role: 'output' },
              { tokenId: 'd24t2-submult', label: '||E₄|φ₄⟩|| = 0.48', latex: '0.48', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\|E_4\\|_{\\infty} = 0.80 \\le \\|E_4\\|_2 = 1.00 \\le \\|E_4\\|_1 = 1.64, \\qquad \\|E_4|\\phi_4\\rangle\\|_2 = 0.48 \\le 0.80',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

E = np.diag([0.80, 0.48, 0.36, 0.00]).astype(complex)
phi = Statevector([0.6, 0.0, 0.0, 0.8])

CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)
I_X  = np.kron(np.eye(2), np.array([[0,1],[1,0]]))
H_I  = np.kron(np.array([[1,1],[1,-1]])/np.sqrt(2), np.eye(2))
S_Z  = np.kron(np.diag([1, 1j]), np.diag([1, -1]))

for idx, U in enumerate([CNOT, I_X, H_I, S_Z], start=1):
    E = U @ E @ U.conj().T
    phi = phi.evolve(Operator(U))
    sv = np.linalg.svd(E, compute_uv=False)
    n_inf, n_2, n_1 = sv[0], np.sqrt(np.sum(sv**2)), np.sum(sv)
    state_err = np.linalg.norm(E @ phi.data)
    print(f"Layer {idx}: ||E||_inf={n_inf:.2f}, ||E||_2={n_2:.2f}, ||E||_1={n_1:.2f}, ||E|phi>||={state_err:.2f}")`,
        expectedOutput: `Layer 1: ||E||_inf=0.80, ||E||_2=1.00, ||E||_1=1.64, ||E|phi>||=0.48
Layer 2: ||E||_inf=0.80, ||E||_2=1.00, ||E||_1=1.64, ||E|phi>||=0.48
Layer 3: ||E||_inf=0.80, ||E||_2=1.00, ||E||_1=1.64, ||E|phi>||=0.48
Layer 4: ||E||_inf=0.80, ||E||_2=1.00, ||E||_1=1.64, ||E|phi>||=0.48`,
      },
      useCase: {
        title: 'Circuit Depth Error Budgeting in Hamiltonian Simulation',
        libraryMapping:
          'scipy.linalg.svdvals(U_exact - U_trotter)[0] and qiskit.quantum_info.Operator spectral norm verification check Trotter step budgets.',
        algorithmicRole:
          'Guarantees that if each of L Trotter layers has spectral error ≤ ε/L, then the total L-layer circuit error on ANY input state never exceeds ε.',
        classicalAnalogy:
          'Like specifying the maximum worst-case speed bump on a highway (spectral norm) rather than the average elevation (Frobenius norm), ensuring no vehicle ever bottoms out.',
      },
      recap: [
        'Schatten p-norms unify operator norms via ||A||_p = (∑ σ_k^p)^(1/p): p = 1 (trace), p = 2 (Frobenius), p = ∞ (spectral).',
        'Operator (spectral) norm ||A||_∞ = σ_max(A) equals the tight worst-case bound max ||A|ψ⟩||₂ over all unit vectors.',
        'Every d×d matrix satisfies ||A||_∞ ≤ ||A||_2 ≤ ||A||_1 ≤ √d ||A||_2 ≤ d ||A||_∞.',
        'Submultiplicativity and unitary invariance allow total circuit error to be bounded by summing per-layer spectral errors.',
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 0.927,
        defaultPhi: 0.0,
        defaultRadius: 0.8,
        caption: 'Spectral norm σ_max = 0.80 sets the tight outer radius capping the deviation ||E|φ⟩||₂ = 0.48 ≤ 0.80 for every unit state.',
      },
    },

    // =========================================================================
    // DAY 24 - TOPIC 3
    // =========================================================================
    {
      id: 'd24-t3',
      dayNumber: 24,
      topicNumber: 3,
      title: 'Trace Distance & Uhlmann Quantum Fidelity',
      subtitle: 'Operational Distinguishability D(ρ, σ), Fidelity F(ρ, σ) & Fuchs–van de Graaf Bounds',
      definition: {
        intuition:
          'How close is the noisy quantum state σ produced by a real processor to the ideal target state ρ? Trace Distance D(ρ, σ) = ½||ρ − σ||_1 equals the maximum difference in measurement probabilities between ρ and σ under any experiment (0 = identical, 1 = perfectly distinguishable), while Uhlmann Fidelity F(ρ, σ) measures state overlap (1 = identical, 0 = orthogonal).',
        formalLatex:
          'D(\\rho, \\sigma) = \\frac{1}{2}\\|\\rho - \\sigma\\|_1 = \\frac{1}{2}\\operatorname{Tr}\\sqrt{(\\rho - \\sigma)^{\\dagger}(\\rho - \\sigma)}, \\qquad F(\\rho, \\sigma) = \\left(\\operatorname{Tr}\\sqrt{\\sqrt{\\rho}\\,\\sigma\\,\\sqrt{\\rho}}\\right)^2',
        keyTerms: [
          {
            term: 'Trace Distance D(ρ, σ)',
            traceId: 'd24t3-td',
            description:
              'A true metric in [0, 1] equal to ½ ∑|λ_k(ρ − σ)|; sets the Helstrom optimal single-shot discrimination probability P_succ = ½(1 + D).',
          },
          {
            term: 'Uhlmann Fidelity F(ρ, σ)',
            traceId: 'd24t3-fid',
            description:
              'Symmetric overlap in [0, 1] reducing to F(|ψ⟩, |φ⟩) = |⟨ψ|φ⟩|² for pure states and F(|ψ⟩, σ) = ⟨ψ|σ|ψ⟩ when one state is pure.',
          },
          {
            term: 'Fuchs–van de Graaf Inequalities',
            traceId: 'd24t3-fvg',
            description:
              'Universal two-sided bridge linking fidelity and trace distance: 1 − √F(ρ, σ) ≤ D(ρ, σ) ≤ √(1 − F(ρ, σ)).',
          },
          {
            term: 'Unitary Invariance of D and F',
            traceId: 'd24t3-inv',
            description:
              'Applying any shared unitary gate U to both states leaves D(UρU†, UσU†) = D(ρ, σ) and F(UρU†, UσU†) = F(ρ, σ) invariant.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Every quantum hardware benchmark—randomized benchmarking, cross-entropy benchmarking, quantum teleportation, and quantum error correction—reports success in terms of state fidelity F(ρ, σ) and trace distance D(ρ, σ). Because both are unitarily invariant and contract under noisy CPTP channels, they provide hardware-independent quality guarantees.',
        quantumDomains: [
          'Quantum Hardware Benchmarking & Tomography',
          'Quantum State Discrimination (Helstrom Bound)',
          'Quantum Cryptography Security Proofs (ε-Security)',
          'Quantum Error Correction Recovery Fidelity',
        ],
        coreIdentityLatex:
          '1 - \\sqrt{F(\\rho, \\sigma)} \\le D(\\rho, \\sigma) \\le \\sqrt{1 - F(\\rho, \\sigma)}; \\qquad D(|\\psi\\rangle, |\\phi\\rangle) = \\sqrt{1 - |\\langle\\psi|\\phi\\rangle|^2}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'F(U\\rho U^{\\dagger}, U\\sigma U^{\\dagger}) = F(\\rho, \\sigma), \\qquad D(U\\rho U^{\\dagger}, U\\sigma U^{\\dagger}) = D(\\rho, \\sigma)',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Overlap & Pure-State Uhlmann Fidelity',
            formulaLatex:
              'F(|\\psi\\rangle, |\\phi\\rangle) = |\\langle\\psi|\\phi\\rangle|^2 = \\operatorname{Tr}(\\rho\\sigma)',
            explanation:
              'For two pure states ρ = |ψ⟩⟨ψ| and σ = |φ⟩⟨φ|, Uhlmann’s square-root formula simplifies directly to the squared inner product |⟨ψ|φ⟩|².',
            traceIds: ['d24t3-fid', 'd24t3-inv'],
          },
          {
            stepNumber: 2,
            title: 'Compute Trace Distance From Eigenvalues of ρ − σ',
            formulaLatex:
              '\\Delta = \\rho - \\sigma \\implies D(\\rho, \\sigma) = \\frac{1}{2}\\sum_k |\\lambda_k(\\Delta)| = \\sqrt{1 - |\\langle\\psi|\\phi\\rangle|^2}',
            explanation:
              'Because ρ − σ is Hermitian and traceless, its eigenvalues sum to zero; for two pure states, its two non-zero eigenvalues are ±√(1 − |⟨ψ|φ⟩|²).',
            traceIds: ['d24t3-td', 'd24t3-fvg'],
          },
          {
            stepNumber: 3,
            title: 'Verify Fuchs–van de Graaf Bounds & Unitary Invariance',
            formulaLatex:
              '1 - \\sqrt{F} \\le D \\le \\sqrt{1 - F}, \\qquad \\langle U\\psi|U\\phi\\rangle = \\langle\\psi|U^{\\dagger}U|\\phi\\rangle = \\langle\\psi|\\phi\\rangle',
            explanation:
              'Pure states saturate the upper Fuchs–van de Graaf bound identically, and any unitary circuit preserves both F and D across every layer.',
            traceIds: ['d24t3-fvg', 'd24t3-inv'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Invariance of Trace Distance (D = 0.60) & Uhlmann Fidelity (F = 0.64) on 2 Qubits',
        scenarioDescription:
          'Compare an ideal 2-qubit state |ψ₀⟩ = |00⟩ against a miscalibrated state |φ₀⟩ = 0.8|00⟩ + 0.6|10⟩. Compute the exact difference matrix Δ₀ = ρ₀ − σ₀, verify its eigenvalues ±0.60 yield D = 0.6000 and F = 0.6400 (saturating Fuchs–van de Graaf 0.20 ≤ 0.60 ≤ 0.60), and evolve both states jointly through 4 sequential 4×4 unitary layers (CNOT, H⊗I, I⊗S, Z⊗X) to verify strict invariance of F and D.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}, \\quad |\\phi_0\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{pmatrix}, \\quad \\Delta_0 = \\rho_0 - \\sigma_0 = \\begin{pmatrix} 0.36 & 0 & -0.48 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ -0.48 & 0 & -0.36 & 0 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd24t3-v1',
            symbol: 'α, β',
            latex: '\\alpha = 0.8,\\; \\beta = 0.6',
            valueDisplay: '0.8 and 0.6',
            tag: 'User-Defined',
            explanation:
              'Amplitudes of the perturbed 2-qubit state |φ₀⟩ = 0.8|00⟩ + 0.6|10⟩ compared against ideal |ψ₀⟩ = |00⟩.',
          },
          {
            id: 'd24t3-v2',
            symbol: '1/2, 1/√2, i',
            latex: '\\frac{1}{2},\\; \\frac{1}{\\sqrt{2}},\\; i',
            valueDisplay: 'Trace distance prefactor ½ & gate constants',
            tag: 'Constant',
            explanation:
              'Standard ½ normalization in Trace Distance and exact entries of CNOT, H, S, Z, and X.',
          },
          {
            id: 'd24t3-v3',
            symbol: 'F(ρ₀, σ₀)',
            latex: 'F(\\rho_0, \\sigma_0) = |\\langle\\psi_0|\\phi_0\\rangle|^2 = 0.8^2 = 0.6400',
            valueDisplay: '0.6400 (exact)',
            tag: 'Formula-Defined',
            explanation:
              'Squared overlap between ideal |ψ₀⟩ and perturbed |φ₀⟩.',
          },
          {
            id: 'd24t3-v4',
            symbol: 'D(ρ₀, σ₀)',
            latex: 'D(\\rho_0, \\sigma_0) = \\frac{1}{2}(|+0.60| + |-0.60|) = 0.6000 = \\sqrt{1 - 0.64}',
            valueDisplay: '0.6000 (Helstrom P_succ = 0.80)',
            tag: 'Formula-Defined',
            explanation:
              'Exact trace distance from eigenvalues ±√(0.36² + 0.48²) = ±0.60 of Δ₀; Fuchs–van de Graaf gives 0.20 ≤ 0.60 ≤ 0.60.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Joint Entangling CNOT Layer (Separable vs. Entangled Comparison)',
            gateName: 'U₁ = CNOT₀→₁',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle,\\; |\\phi_1\\rangle = U_1|\\phi_0\\rangle, \\qquad F_1 = |\\langle\\psi_1|\\phi_1\\rangle|^2,\\; D_1 = \\sqrt{1 - F_1}',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}, \\qquad |\\phi_1\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{pmatrix}',
              '\\langle\\psi_1|\\phi_1\\rangle = (1)(0.8) + 0 + 0 + 0 = 0.80',
            ],
            arithmeticBreakdown: [
              'Ideal |ψ₁⟩ stays |00⟩ while perturbed |φ₁⟩ becomes the entangled state 0.8|00⟩ + 0.6|11⟩.',
              'Inner product ⟨ψ₁|φ₁⟩ = 0.80 ⇒ Fidelity F₁ = 0.80² = 0.6400.',
              'Difference matrix Δ₁ = ρ₁ − σ₁ has non-zero (0,3) block [[0.36, -0.48], [-0.48, -0.36]] with eigenvalues ±0.60.',
              'Trace distance D₁ = ½(0.60 + 0.60) = 0.6000.',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = |00\\rangle, \\quad |\\phi_1\\rangle = 0.8|00\\rangle + 0.6|11\\rangle, \\quad F_1 = 0.6400,\\; D_1 = 0.6000',
            probabilityVerificationLatex:
              '1 - \\sqrt{0.64} = 0.20 \\le D_1 = 0.60 \\le \\sqrt{1 - 0.64} = 0.60',
            traceTokens: [
              { tokenId: 'd24t3-inv', label: 'U₁ = CNOT', latex: 'U_1', role: 'operator' },
              { tokenId: 'd24t3-fid', label: 'F₁ = 0.6400', latex: '0.6400', role: 'output' },
              { tokenId: 'd24t3-td', label: 'D₁ = 0.6000', latex: '0.6000', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Joint Hadamard Layer H ⊗ I₂ (Interference Across All 4 Basis States)',
            gateName: 'U₂ = H ⊗ I₂',
            matrixLatex:
              'U_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\; |\\phi_2\\rangle = U_2|\\phi_1\\rangle, \\qquad F_2 = |\\langle\\psi_2|\\phi_2\\rangle|^2,\\; D_2 = \\frac{1}{2}\\|\\rho_2 - \\sigma_2\\|_1',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\\\ 0 \\end{pmatrix}, \\qquad |\\phi_2\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0.8 \\\\ 0.6 \\\\ 0.8 \\\\ -0.6 \\end{pmatrix}',
              '\\langle\\psi_2|\\phi_2\\rangle = \\frac{1}{2}\\big[(1)(0.8) + (0)(0.6) + (1)(0.8) + (0)(-0.6)\\big] = \\frac{1.6}{2} = 0.80',
            ],
            arithmeticBreakdown: [
              'H⊗I₂ distributes |ψ₂⟩ across |00⟩ and |10⟩, and |φ₂⟩ across all 4 basis states.',
              'Inner product sums two equal terms: (0.8 + 0.8)/2 = 0.80.',
              'Fidelity F₂ = |0.80|² = 0.6400.',
              'Trace distance D₂ = √(1 − 0.6400) = √0.3600 = 0.6000.',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}[1, 0, 1, 0]^T, \\quad |\\phi_2\\rangle = \\frac{1}{\\sqrt{2}}[0.8, 0.6, 0.8, -0.6]^T',
            probabilityVerificationLatex:
              'F_2 = 0.6400, \\qquad D_2 = 0.6000, \\qquad \\||\\phi_2\\rangle\\|_2^2 = \\frac{0.64+0.36+0.64+0.36}{2} = 1.00',
            traceTokens: [
              { tokenId: 'd24t3-inv', label: 'U₂ = H⊗I', latex: 'U_2', role: 'operator' },
              { tokenId: 'd24t3-fid', label: 'F₂ = 0.6400', latex: '0.6400', role: 'output' },
              { tokenId: 'd24t3-td', label: 'D₂ = 0.6000', latex: '0.6000', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Joint Phase Layer I₂ ⊗ S (Complex Amplitude Preservation)',
            gateName: 'U₃ = I₂ ⊗ S',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle,\\; |\\phi_3\\rangle = U_3|\\phi_2\\rangle, \\qquad F_3 = |\\langle\\psi_3|\\phi_3\\rangle|^2,\\; D_3 = \\frac{1}{2}\\|\\rho_3 - \\sigma_3\\|_1',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\\\ 0 \\end{pmatrix}, \\qquad |\\phi_3\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0.8 \\\\ 0.6i \\\\ 0.8 \\\\ -0.6i \\end{pmatrix}',
              '\\langle\\psi_3|\\phi_3\\rangle = \\frac{1}{2}(0.8 + 0 + 0.8 + 0) = 0.80',
            ],
            arithmeticBreakdown: [
              'I₂⊗S rotates the |01⟩ and |11⟩ error amplitudes into ±0.6i/√2 while leaving |00⟩ and |10⟩ untouched.',
              'Overlap ⟨ψ₃|φ₃⟩ = 0.80 remains strictly invariant.',
              'Uhlmann fidelity F₃ = 0.6400; Trace distance D₃ = 0.6000.',
              'Helstrom optimal distinguishing probability stays P_succ = ½(1 + 0.60) = 0.80.',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}[1, 0, 1, 0]^T, \\quad |\\phi_3\\rangle = \\frac{1}{\\sqrt{2}}[0.8, 0.6i, 0.8, -0.6i]^T',
            probabilityVerificationLatex:
              'F_3 = 0.6400, \\qquad D_3 = 0.6000, \\qquad P_{\\text{Helstrom}} = \\frac{1 + D_3}{2} = 0.8000',
            traceTokens: [
              { tokenId: 'd24t3-inv', label: 'U₃ = I⊗S', latex: 'U_3', role: 'operator' },
              { tokenId: 'd24t3-fvg', label: '0.20 ≤ 0.60 ≤ 0.60', latex: '0.20 \\le 0.60 \\le 0.60', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Joint Pauli Layer Z ⊗ X (Full Basis Swap & Sign Flip)',
            gateName: 'U₄ = Z ⊗ X',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ 0 & 0 & -1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\; |\\phi_4\\rangle = U_4|\\phi_3\\rangle, \\qquad F_4 = |\\langle\\psi_4|\\phi_4\\rangle|^2,\\; D_4 = \\frac{1}{2}\\|\\rho_4 - \\sigma_4\\|_1',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\\\ -1 \\end{pmatrix}, \\qquad |\\phi_4\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0.6i \\\\ 0.8 \\\\ 0.6i \\\\ -0.8 \\end{pmatrix}',
              '\\langle\\psi_4|\\phi_4\\rangle = \\frac{1}{2}\\big[(0)(0.6i) + (1)(0.8) + (0)(0.6i) + (-1)(-0.8)\\big] = \\frac{0.8 + 0.8}{2} = 0.80',
            ],
            arithmeticBreakdown: [
              'Z⊗X maps |ψ₃⟩ to [0, 1, 0, -1]^T/√2 and |φ₃⟩ to [0.6i, 0.8, 0.6i, -0.8]^T/√2.',
              'Check entry 2 of |φ₄⟩: -(-0.6i/√2) = +0.6i/√2; entry 3: -(0.8/√2) = -0.8/√2.',
              'Inner product: (1)(0.8)/2 + (-1)(-0.8)/2 = 0.40 + 0.40 = 0.80.',
              'Final metrics: F₄ = 0.6400 and D₄ = 0.6000—exact unitary invariance verified across all 4 layers.',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}[0, 1, 0, -1]^T, \\quad |\\phi_4\\rangle = \\frac{1}{\\sqrt{2}}[0.6i, 0.8, 0.6i, -0.8]^T',
            probabilityVerificationLatex:
              'F_4 = 0.6400, \\qquad D_4 = 0.6000, \\qquad 1 - \\sqrt{F_4} = 0.20 \\le D_4 = 0.60 \\le \\sqrt{1 - F_4} = 0.60',
            traceTokens: [
              { tokenId: 'd24t3-inv', label: 'U₄ = Z⊗X', latex: 'U_4', role: 'operator' },
              { tokenId: 'd24t3-fid', label: 'F₄ = 0.6400', latex: '0.6400', role: 'output' },
              { tokenId: 'd24t3-td', label: 'D₄ = 0.6000', latex: '0.6000', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\forall m \\in \\{0,1,2,3,4\\}: \\quad F(\\rho_m, \\sigma_m) = 0.6400, \\quad D(\\rho_m, \\sigma_m) = 0.6000, \\quad 0.20 \\le D_m \\le 0.60',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info.state_fidelity) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, DensityMatrix, Operator, state_fidelity

psi = Statevector([1.0, 0.0, 0.0, 0.0])
phi = Statevector([0.8, 0.0, 0.6, 0.0])

CNOT = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
H_I  = Operator(np.kron(np.array([[1,1],[1,-1]])/np.sqrt(2), np.eye(2)))
I_S  = Operator(np.diag([1, 1j, 1, 1j]))
Z_X  = Operator(np.kron(np.diag([1, -1]), np.array([[0,1],[1,0]])))

for idx, U in enumerate([CNOT, H_I, I_S, Z_X], start=1):
    psi = psi.evolve(U)
    phi = phi.evolve(U)
    rho, sig = DensityMatrix(psi), DensityMatrix(phi)
    F = state_fidelity(rho, sig)
    D = 0.5 * np.sum(np.linalg.svd(rho.data - sig.data, compute_uv=False))
    print(f"Layer {idx}: Fidelity F = {F:.4f}, Trace Distance D = {D:.4f}, FvG = [{1-np.sqrt(F):.2f}, {np.sqrt(1-F):.2f}]")`,
        expectedOutput: `Layer 1: Fidelity F = 0.6400, Trace Distance D = 0.6000, FvG = [0.20, 0.60]
Layer 2: Fidelity F = 0.6400, Trace Distance D = 0.6000, FvG = [0.20, 0.60]
Layer 3: Fidelity F = 0.6400, Trace Distance D = 0.6000, FvG = [0.20, 0.60]
Layer 4: Fidelity F = 0.6400, Trace Distance D = 0.6000, FvG = [0.20, 0.60]`,
      },
      useCase: {
        title: 'Hardware State Benchmarking & Composable Quantum Cryptography Security',
        libraryMapping:
          'qiskit.quantum_info.state_fidelity(rho, sigma) and SciPy svdvals compute exact fidelity and trace distance in tomography and QKD security audits.',
        algorithmicRole:
          'Trace distance guarantees composable ε-security: if D(ρ_real, ρ_ideal) ≤ ε, no physical attacker can tell the real protocol from an ideal secret key with advantage exceeding ε.',
        classicalAnalogy:
          'Trace distance generalizes classical Total Variation Distance ½∑|p_i − q_i| to non-commuting density matrices, while fidelity generalizes the squared Bhattacharyya overlap (∑√(p_i q_i))².',
      },
      recap: [
        'Trace Distance D(ρ, σ) = ½||ρ − σ||_1 ∈ [0, 1] measures optimal single-shot distinguishability between two quantum states.',
        'Uhlmann Fidelity F(ρ, σ) = (Tr√(√ρ σ √ρ))² ∈ [0, 1] simplifies to |⟨ψ|φ⟩|² for pure states.',
        'Fuchs–van de Graaf bounds relate them universally: 1 − √F ≤ D ≤ √(1 − F), with pure states saturating the upper bound.',
        'Both D and F are strictly invariant under joint unitary circuit evolution.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'On the Bloch sphere, two pure states separated by angle θ = 2 arccos(0.8) have Euclidean chord 2 sin(θ/2) = 1.20 = 2D (D = 0.60).',
      },
    },

    // =========================================================================
    // DAY 24 - TOPIC 4
    // =========================================================================
    {
      id: 'd24-t4',
      dayNumber: 24,
      topicNumber: 4,
      title: 'Phase 3 Consolidation: Hilbert Space, Tensor & Density Matrix Review',
      subtitle: 'End-to-End 2-Qubit Synthesis Connecting Days 17–24 (Dirac, Pauli Exp, Schmidt, Partial Trace & Fidelity)',
      definition: {
        intuition:
          'Phase 3 built the complete mathematical grammar of multi-qubit quantum mechanics: Dirac bra-ket spaces (Days 17–18), Pauli & Hermitian/Unitary operators and matrix exponentials (Days 19–20), tensor products & Bell entanglement (Day 21), SVD & Schmidt decomposition (Day 22), density matrices & partial trace (Day 23), and matrix norms, trace distance & fidelity (Day 24). This capstone unites all eight days in one seamless 4-layer 2-qubit pipeline.',
        formalLatex:
          '|\\psi\\rangle \\in \\mathcal{H}_A \\otimes \\mathcal{H}_B \\xrightarrow{e^{-i\\theta\\sigma_y/2}} \\text{CNOT} \\xrightarrow{\\text{Schmidt}} \\sum_k \\lambda_k |u_k\\rangle|v_k\\rangle \\xrightarrow{\\operatorname{Tr}_B} \\rho_A \\xrightarrow{F, D} \\text{Benchmark}',
        keyTerms: [
          {
            term: 'Pauli Exponential R_y(θ) = e^(−iθσ_y/2)',
            traceId: 'd24t4-exp',
            description:
              'Continuous SU(2) rotation generating exact amplitudes cos(θ/2) = 0.8 and sin(θ/2) = 0.6 (Days 19–20).',
          },
          {
            term: 'Schmidt Entanglement Spectrum {λ_k}',
            traceId: 'd24t4-schmidt',
            description:
              'Singular values of the reshaped 2×2 amplitude matrix; rank > 1 certifies entanglement (Days 21–22).',
          },
          {
            term: 'Reduced State ρ_A & Purity Tr(ρ_A²)',
            traceId: 'd24t4-rhoA',
            description:
              'Eigenvalues of ρ_A = Tr_B(|ψ⟩⟨ψ|) equal the squared Schmidt coefficients λ_k² (Day 23).',
          },
          {
            term: 'Bell Fidelity F & Trace Distance D',
            traceId: 'd24t4-bench',
            description:
              'Quantifies how close the synthesized entangled state lies to the maximally entangled Bell target |Φ⁺⟩ or |Ψ⁺⟩ (Day 24).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Every real quantum computing stack—from quantum chemistry VQE ansätze to quantum error correction encoders—executes this exact Phase 3 pipeline: parameterize gates via matrix exponentials, entangle subsystems in ℋ_A ⊗ ℋ_B, analyze correlations via Schmidt/partial-trace diagnostics, and certify output quality with fidelity and trace distance.',
        quantumDomains: [
          'Full-Stack Quantum Circuit Analysis',
          'Entanglement Generation & Certification',
          'Quantum State Tomography Diagnostics',
          'Bridge to Phase 4 (Probability, Born Rule & von Neumann Entropy)',
        ],
        coreIdentityLatex:
          '\\operatorname{spec}(\\rho_A) = \\{\\lambda_k^2\\}, \\qquad \\operatorname{Tr}(\\rho_A^2) = \\sum_k \\lambda_k^4, \\qquad F(|\\psi\\rangle, |\\text{Bell}\\rangle) = |\\langle\\text{Bell}|\\psi\\rangle|^2',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '|\\psi_4\\rangle = U_4 U_3 U_2 U_1 |00\\rangle, \\qquad \\rho_A = \\operatorname{Tr}_B(|\\psi_4\\rangle\\langle\\psi_4|), \\qquad D(|\\psi_4\\rangle, |\\Psi^+\\rangle) = \\sqrt{1 - F(|\\psi_4\\rangle, |\\Psi^+\\rangle)}',
        steps: [
          {
            stepNumber: 1,
            title: 'Days 17–20: Prepare Superposition via Pauli Matrix Exponential',
            formulaLatex:
              'R_y(\\theta) = e^{-i\\theta\\sigma_y/2} = \\cos\\frac{\\theta}{2} I - i\\sin\\frac{\\theta}{2}\\sigma_y = \\begin{pmatrix} 0.8 & -0.6 \\\\ 0.6 & 0.8 \\end{pmatrix}',
            explanation:
              'Using θ = 2 arccos(0.8), the matrix exponential generates exact real amplitudes 0.8 and 0.6 inside the 2-qubit Hilbert space ℂ² ⊗ ℂ².',
            traceIds: ['d24t4-exp'],
          },
          {
            stepNumber: 2,
            title: 'Days 21–22: Entangle via CNOT & Read Schmidt Coefficients',
            formulaLatex:
              '|\\psi\\rangle = 0.8|00\\rangle + 0.6|11\\rangle \\implies C = \\begin{pmatrix} 0.8 & 0 \\\\ 0 & 0.6 \\end{pmatrix}, \\quad \\lambda_1 = 0.8,\\; \\lambda_2 = 0.6',
            explanation:
              'Applying CNOT lifts the Schmidt rank from 1 (separable) to 2 (entangled) with Schmidt spectrum {0.8, 0.6}.',
            traceIds: ['d24t4-schmidt'],
          },
          {
            stepNumber: 3,
            title: 'Day 23: Extract Reduced Density Matrix ρ_A & Purity',
            formulaLatex:
              '\\rho_A = \\operatorname{Tr}_B(|\\psi\\rangle\\langle\\psi|) = \\operatorname{diag}(\\lambda_1^2, \\lambda_2^2) = \\operatorname{diag}(0.64, 0.36), \\quad \\operatorname{Tr}(\\rho_A^2) = 0.5392',
            explanation:
              'Squared Schmidt coefficients give the exact eigenvalues of ρ_A, confirming mixed local state purity 0.5392 < 1.',
            traceIds: ['d24t4-schmidt', 'd24t4-rhoA'],
          },
          {
            stepNumber: 4,
            title: 'Day 24: Certify Bell Fidelity, Trace Distance & Frobenius Norm',
            formulaLatex:
              'F(|\\psi\\rangle, |\\Psi^+\\rangle) = \\left(\\frac{0.8 + 0.6}{\\sqrt{2}}\\right)^2 = 0.9800, \\quad D = \\sqrt{1 - 0.98} = \\sqrt{0.02} \\approx 0.1414, \\quad D(\\rho_A, I_2/2) = 0.1400',
            explanation:
              'Compute exact Bell fidelity (98.00%), pure-state trace distance (0.1414), and reduced-state distance to the maximally mixed state (0.1400).',
            traceIds: ['d24t4-rhoA', 'd24t4-bench'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          'Phase 3 Capstone: 4-Layer Complete Synthesis (R_y⊗I → CNOT → Z⊗S → (I⊗X)·CS)',
        scenarioDescription:
          'Start from |ψ₀⟩ = |00⟩ ∈ ℋ_A ⊗ ℋ_B and run a 4-layer 2-qubit quantum pipeline uniting every Phase 3 concept: (1) Pauli exponential R_y(θ)⊗I, (2) entangling CNOT + Schmidt/partial-trace analysis, (3) local phase gate Z⊗S verifying reduced-state invariance, and (4) controlled-phase + target flip (I⊗X)·CS producing 0.8|01⟩ + 0.6|10⟩ with exact Bell fidelity F = 0.9800 and trace distance D(ρ_A, I/2) = 0.1400.',
        initialStateLatex:
          '|\\psi_0\\rangle = |0\\rangle \\otimes |0\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd24t4-v1',
            symbol: 'θ',
            latex: '\\theta = 2\\arccos(0.8) \\approx 1.287002\\text{ rad}',
            valueDisplay: '1.287002 rad (cos θ/2 = 0.8, sin θ/2 = 0.6)',
            tag: 'User-Defined',
            explanation:
              'Rotation angle chosen for the Pauli-Y matrix exponential R_y(θ) = exp(−iθσ_y/2).',
          },
          {
            id: 'd24t4-v2',
            symbol: '1/√2, i, −1',
            latex: '\\frac{1}{\\sqrt{2}},\\; i,\\; -1',
            valueDisplay: 'Bell normalization & Pauli/Phase constants',
            tag: 'Constant',
            explanation:
              'Standard constants defining |Φ⁺⟩, |Ψ⁺⟩, CNOT, Z, S, X, and Controlled-S gates.',
          },
          {
            id: 'd24t4-v3',
            symbol: 'λ₁, λ₂, Tr(ρ_A²)',
            latex: '\\lambda_1 = 0.8,\\; \\lambda_2 = 0.6,\\; \\operatorname{Tr}(\\rho_A^2) = 0.64^2 + 0.36^2 = 0.5392',
            valueDisplay: 'Schmidt {0.8, 0.6}, Purity 0.5392',
            tag: 'Formula-Defined',
            explanation:
              'Bipartite entanglement spectrum and local reduced purity derived via SVD and partial trace.',
          },
          {
            id: 'd24t4-v4',
            symbol: 'F_Bell, D_Bell, D_mix',
            latex: 'F(|\\psi_4\\rangle, |\\Psi^+\\rangle) = 0.9800,\\; D(|\\psi_4\\rangle, |\\Psi^+\\rangle) = 0.1414,\\; D(\\rho_A, I_2/2) = 0.1400',
            valueDisplay: 'F = 0.9800, D_Bell = 0.1414, D(ρ_A, I/2) = 0.1400',
            tag: 'Formula-Defined',
            explanation:
              'Final Phase 3 quality metrics certifying 98% Bell fidelity and proximity to maximal local mixedness.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Pauli Matrix Exponential Layer R_y(θ) ⊗ I₂ (Days 17–20)',
            gateName: 'U₁ = R_y(θ) ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = \\big(e^{-i\\theta\\sigma_y/2} \\otimes I_2\\big)|00\\rangle',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = U_1 \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{pmatrix} = (0.8|0\\rangle + 0.6|1\\rangle) \\otimes |0\\rangle',
              '\\rho_A^{(1)} = \\begin{pmatrix} 0.64 & 0.48 \\\\ 0.48 & 0.36 \\end{pmatrix}, \\qquad \\text{Schmidt Rank} = 1',
            ],
            arithmeticBreakdown: [
              'Kronecker product R_y(θ) ⊗ I₂ expands the 2×2 matrix exponential into a 4×4 block unitary.',
              'Statevector norm check: 0.8² + 0.6² = 0.64 + 0.36 = 1.0000.',
              'Amplitude matrix C₁ = [[0.8, 0], [0.6, 0]] has rank 1 (singular values {1.0, 0.0}), confirming a separable product state.',
              'Reduced state ρ_A^(1) is pure: Tr((ρ_A^(1))²) = 1.0000.',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{pmatrix}, \\qquad \\text{Schmidt} = \\{1.0, 0.0\\}, \\quad \\operatorname{Tr}\\big((\\rho_A^{(1)})^2\\big) = 1.0000',
            probabilityVerificationLatex:
              'P(00) = 0.64, \\quad P(10) = 0.36, \\quad \\sum P = 1.0000',
            traceTokens: [
              { tokenId: 'd24t4-exp', label: 'U₁ = R_y(θ)⊗I', latex: 'U_1', role: 'operator' },
              { tokenId: 'd24t4-schmidt', label: 'Rank 1 (Separable)', latex: '\\{1.0, 0\\}', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Entangling CNOT Layer & Schmidt / Partial-Trace Diagnostics (Days 21–23)',
            gateName: 'U₂ = CNOT₀→₁',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\qquad \\rho_A^{(2)} = \\operatorname{Tr}_B(|\\psi_2\\rangle\\langle\\psi_2|), \\qquad F(|\\psi_2\\rangle, |\\Phi^+\\rangle) = |\\langle\\Phi^+|\\psi_2\\rangle|^2',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{pmatrix} = 0.8|00\\rangle + 0.6|11\\rangle \\implies \\rho_A^{(2)} = \\begin{pmatrix} 0.64 & 0 \\\\ 0 & 0.36 \\end{pmatrix}',
              '\\langle\\Phi^+|\\psi_2\\rangle = \\frac{0.8 + 0.6}{\\sqrt{2}} = 0.7\\sqrt{2} \\implies F = (0.7\\sqrt{2})^2 = 0.9800, \\quad D = \\sqrt{1 - 0.98} = 0.1414',
            ],
            arithmeticBreakdown: [
              'Schmidt decomposition is already diagonal: λ₁ = 0.8, λ₂ = 0.6 (Schmidt rank 2 ⇒ entangled).',
              'Partial trace yields ρ_A^(2) = diag(0.64, 0.36) with purity Tr((ρ_A^(2))²) = 0.4096 + 0.1296 = 0.5392.',
              'Distance of ρ_A^(2) to maximally mixed I₂/2 = diag(0.50, 0.50): D(ρ_A^(2), I₂/2) = ½(|0.64−0.50| + |0.36−0.50|) = 0.1400.',
              'Fidelity with Bell state |Φ⁺⟩ is 0.9800 and trace distance to |Φ⁺⟩ is √0.02 ≈ 0.1414.',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = 0.8|00\\rangle + 0.6|11\\rangle, \\qquad \\rho_A^{(2)} = \\operatorname{diag}(0.64, 0.36), \\quad F(|\\Phi^+\\rangle) = 0.9800',
            probabilityVerificationLatex:
              '\\operatorname{Tr}\\big((\\rho_A^{(2)})^2\\big) = 0.5392, \\qquad D(\\rho_A^{(2)}, I_2/2) = 0.1400, \\qquad D(|\\psi_2\\rangle, |\\Phi^+\\rangle) = 0.1414',
            traceTokens: [
              { tokenId: 'd24t4-schmidt', label: 'λ = {0.8, 0.6}', latex: '\\{0.8, 0.6\\}', role: 'output' },
              { tokenId: 'd24t4-rhoA', label: 'ρ_A = diag(0.64,0.36)', latex: '\\rho_A^{(2)}', role: 'output' },
              { tokenId: 'd24t4-bench', label: 'F = 0.9800', latex: '0.9800', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Local Phase Gate Z ⊗ S (Local Invariance vs. Bell-Overlap Shift)',
            gateName: 'U₃ = Z ⊗ S',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\qquad \\rho_A^{(3)} = \\operatorname{Tr}_B(|\\psi_3\\rangle\\langle\\psi_3|), \\qquad F(|\\psi_3\\rangle, |\\Phi^+\\rangle) = |\\langle\\Phi^+|\\psi_3\\rangle|^2',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\operatorname{diag}(1, i, -1, -i)\\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{pmatrix} = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ -0.6i \\end{pmatrix}',
              '\\langle\\Phi^+|\\psi_3\\rangle = \\frac{0.8 - 0.6i}{\\sqrt{2}} \\implies F(|\\psi_3\\rangle, |\\Phi^+\\rangle) = \\frac{0.64 + 0.36}{2} = 0.5000',
            ],
            arithmeticBreakdown: [
              'Local unitaries Z⊗S preserve the Schmidt coefficients {0.8, 0.6} and leave ρ_A^(3) = diag(0.64, 0.36) strictly unchanged.',
              'Local purity stays 0.5392 and D(ρ_A^(3), I₂/2) stays 0.1400.',
              'However, relative phase (−i) rotates the entangled state away from |Φ⁺⟩: |⟨Φ⁺|ψ₃⟩|² = (0.8² + (−0.6)²)/2 = 1.00/2 = 0.5000.',
              'Trace distance to |Φ⁺⟩ increases to D = √(1 − 0.50) = 1/√2 ≈ 0.7071.',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = 0.8|00\\rangle - 0.6i|11\\rangle, \\qquad F(|\\psi_3\\rangle, |\\Phi^+\\rangle) = 0.5000, \\quad D = 0.7071',
            probabilityVerificationLatex:
              '\\operatorname{Tr}\\big((\\rho_A^{(3)})^2\\big) = 0.5392, \\qquad \\||\\psi_3\\rangle\\|_2^2 = 0.64 + 0.36 = 1.0000',
            traceTokens: [
              { tokenId: 'd24t4-rhoA', label: 'ρ_A Invariant', latex: '\\rho_A^{(3)}', role: 'output' },
              { tokenId: 'd24t4-bench', label: 'F(|Φ⁺⟩) = 0.5000', latex: '0.5000', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Controlled-S & Target Flip (I₂ ⊗ X)·CS (Bell-Target |Ψ⁺⟩ Synthesis & Final Audit)',
            gateName: 'U₄ = (I₂ ⊗ X)·CS',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & i \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\qquad F(|\\psi_4\\rangle, |\\Psi^+\\rangle) = |\\langle\\Psi^+|\\psi_4\\rangle|^2, \\qquad \\|\\rho_A^{(4)}\\|_F = \\sqrt{\\operatorname{Tr}\\big((\\rho_A^{(4)})^2\\big)}',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = U_4 \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ -0.6i \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0.8 \\\\ i(-0.6i) \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0.8 \\\\ 0.6 \\\\ 0 \\end{pmatrix} = 0.8|01\\rangle + 0.6|10\\rangle',
              'F(|\\psi_4\\rangle, |\\Psi^+\\rangle) = \\left|\\frac{0.8 + 0.6}{\\sqrt{2}}\\right|^2 = 0.9800, \\quad D(|\\psi_4\\rangle, |\\Psi^+\\rangle) = \\sqrt{0.02} \\approx 0.1414',
            ],
            arithmeticBreakdown: [
              'Controlled-S multiplies |11⟩ amplitude (−0.6i) by i to yield −0.6i² = +0.6, canceling the Layer-3 phase error.',
              'I₂⊗X flips qubit B so |00⟩ → |01⟩ and |11⟩ → |10⟩, producing |ψ₄⟩ = 0.8|01⟩ + 0.6|10⟩.',
              'Schmidt coefficients remain {0.8, 0.6}, reduced state ρ_A^(4) = diag(0.64, 0.36), Frobenius norm ||ρ_A^(4)||_F = √0.5392 ≈ 0.7343, and ||ρ_AB^(4)||_F = 1.0000.',
              'Final certification: 98.00% fidelity to Bell state |Ψ⁺⟩ with trace distance 0.1414 and D(ρ_A^(4), I₂/2) = 0.1400.',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = 0.8|01\\rangle + 0.6|10\\rangle, \\qquad F(|\\Psi^+\\rangle) = 0.9800, \\quad D(|\\Psi^+\\rangle) = 0.1414',
            probabilityVerificationLatex:
              '\\|\\rho_{AB}^{(4)}\\|_F = 1.0000, \\quad \\|\\rho_A^{(4)}\\|_F = 0.7343, \\quad \\operatorname{Tr}\\big((\\rho_A^{(4)})^2\\big) = 0.5392, \\quad D(\\rho_A^{(4)}, I_2/2) = 0.1400',
            traceTokens: [
              { tokenId: 'd24t4-exp', label: 'U₄ = (I⊗X)·CS', latex: 'U_4', role: 'operator' },
              { tokenId: 'd24t4-schmidt', label: 'Schmidt {0.8,0.6}', latex: '\\{0.8, 0.6\\}', role: 'output' },
              { tokenId: 'd24t4-bench', label: 'F(|Ψ⁺⟩) = 0.9800', latex: '0.9800', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|00\\rangle \\xrightarrow{\\text{4 Phase-3 Layers}} 0.8|01\\rangle + 0.6|10\\rangle: \\quad \\lambda=\\{0.8,0.6\\},\\; \\operatorname{Tr}(\\rho_A^2)=0.5392,\\; F(|\\Psi^+\\rangle)=0.9800,\\; D=0.1414',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, DensityMatrix, Operator, partial_trace, state_fidelity

theta = 2 * np.arccos(0.8)
Ry = np.array([[np.cos(theta/2), -np.sin(theta/2)], [np.sin(theta/2), np.cos(theta/2)]])

U1 = Operator(np.kron(Ry, np.eye(2)))
U2 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
U3 = Operator(np.diag([1, 1j, -1, -1j]))
U4 = Operator([[0,1,0,0],[1,0,0,0],[0,0,0,1j],[0,0,1,0]])

psi = Statevector([1.0, 0.0, 0.0, 0.0])
for U in [U1, U2, U3, U4]:
    psi = psi.evolve(U)

schmidt = np.linalg.svd(psi.data.reshape(2, 2), compute_uv=False)
rho_A = partial_trace(psi, [0])
psi_plus = Statevector([0, 1/np.sqrt(2), 1/np.sqrt(2), 0])

F_bell = state_fidelity(psi, psi_plus)
D_bell = np.sqrt(1.0 - F_bell)
D_mix  = 0.5 * np.sum(np.linalg.svd(rho_A.data - 0.5*np.eye(2), compute_uv=False))

print("Final |psi4>:", np.round(np.real(psi.data), 4))
print("Schmidt coeffs:", np.round(schmidt, 4))
print(f"Local Purity Tr(rho_A^2) = {np.real(rho_A.purity()):.4f}, ||rho_A||_F = {np.linalg.norm(rho_A.data, 'fro'):.4f}")
print(f"F(|Psi+>) = {F_bell:.4f}, D(|Psi+>) = {D_bell:.4f}, D(rho_A, I/2) = {D_mix:.4f}")`,
        expectedOutput: `Final |psi4>: [0.  0.8 0.6 0. ]
Schmidt coeffs: [0.8 0.6]
Local Purity Tr(rho_A^2) = 0.5392, ||rho_A||_F = 0.7343
F(|Psi+>) = 0.9800, D(|Psi+>) = 0.1414, D(rho_A, I/2) = 0.1400`,
      },
      useCase: {
        title: 'End-to-End Entanglement Verification & Phase 4 Readiness',
        libraryMapping:
          'Combines Qiskit Statevector, Operator, DensityMatrix, partial_trace, and state_fidelity into a single diagnostic suite used across IBM Quantum experiments.',
        algorithmicRole:
          'Provides the complete Hilbert-space and density-matrix foundation needed for Phase 4 (Probability Theory, Born Rule, POVMs, Uncertainty Relations, and von Neumann Entropy).',
        classicalAnalogy:
          'Like completing a full aerospace pre-flight inspection—verifying fuel (unit norm), control surfaces (unitary exponentials), structural coupling (Schmidt rank), subsystem telemetry (partial trace), and target lock (fidelity).',
      },
      recap: [
        'Phase 3 (Days 17–24) is now 100% complete: Dirac notation, Hilbert spaces, Pauli/Hermitian/Unitary algebra, spectral/exponential maps, tensor products, SVD/Schmidt, density matrices, partial trace, and operator norms/fidelity.',
        'Schmidt coefficients λ_k of a pure bipartite state directly determine the eigenvalues {λ_k²} and purity ∑ λ_k⁴ of its reduced density matrix ρ_A.',
        'Frobenius, Trace, and Spectral norms together with Trace Distance D and Uhlmann Fidelity F provide unitarily invariant benchmarks for quantum states and gates.',
        'With Phase 3 mastered, you are ready to enter Phase 4 (Days 25–31): Probability, Statistics, POVMs & Quantum Information Theory.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 0.28,
        caption: 'Phase 3 Complete: Reduced state ρ_A = diag(0.64, 0.36) has Bloch length r = 0.28 (purity 0.5392) while the 2-qubit state achieves 98.00% Bell fidelity.',
      },
    },
  ],
};
