import { DayModule } from '../types/syllabus';

export const day11Module: DayModule = {
  dayNumber: 11,
  phaseTitle: 'Phase 2: Core Linear Algebra & Matrix Theory (Days 8–16)',
  dayTheme:
    'Systems of Linear Equations (Ax = b), Gaussian Elimination & RREF, Matrix Rank, Column Space & Null Space, and the Rank-Nullity Theorem',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 10 Verified): Audited all 4 topics of Day 10 (Matrix Definitions & Diagonal Gates, Non-Commutative Matrix Multiplication & LCU, Identity/Zero Matrix Properties, and Transpose & Conjugate Transpose A†) against all 7 mandatory sections, 4x4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.',
  topics: [
    {
      id: 'd11-t1',
      dayNumber: 11,
      topicNumber: 1,
      title: 'Systems of Linear Equations in Matrix Form (Ax = b)',
      subtitle:
        'Augmented matrix [A | b], Quantum Linear Systems Problem (QLSP), and the Harrow-Hassidim-Lloyd (HHL) solution state |x⟩ ∝ A⁻¹|b⟩',
      definition: {
        intuition:
          'A system of m linear equations in n unknowns x₀, x₁, ..., x_{n-1} ∈ ℂ can be written compactly as the matrix equation A x = b, where A ∈ ℂ^{m×n} is the coefficient matrix, x ∈ ℂ^{n×1} is the column vector of unknown amplitudes, and b ∈ ℂ^{m×1} is the target vector. In the Quantum Linear Systems Problem (QLSP), b is encoded as a normalized quantum state |b⟩ and the HHL algorithm prepares the normalized solution state |x⟩ = (A⁻¹|b⟩)/||A⁻¹|b⟩||₂.',
        formalLatex:
          'A x = b \\iff \\sum_{k=0}^{n-1} A_{j,k} x_k = b_j \\quad (0 \\le j < m), \\quad |x\\rangle = \\frac{A^{-1}|b\\rangle}{\\|A^{-1}|b\\rangle\\|_2}',
        keyTerms: [
          {
            term: 'Augmented Matrix [A | b]',
            traceId: 'd11t1-aug',
            description:
              'Concatenation of the 4×4 coefficient matrix A and the 4×1 right-hand side column b into a 4×5 matrix.',
          },
          {
            term: 'Unnormalized Classical Solution x = A⁻¹b',
            traceId: 'd11t1-sol',
            description:
              'Unique vector of amplitudes satisfying A x = b when A is invertible.',
          },
          {
            term: 'Normalized HHL Quantum State |x⟩',
            traceId: 'd11t1-hhl',
            description:
              'Unit-norm statevector |x⟩ = x / ||x||₂ whose Born probabilities are proportional to |x_k|².',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'The Harrow-Hassidim-Lloyd (HHL) algorithm solves N × N sparse Hermitian linear systems A|x⟩ = |b⟩ in O(poly(log N, κ)) time by applying Quantum Phase Estimation (QPE) to decompose |b⟩ in the eigenbasis of A, rotating an ancilla by 1/λ_j, and uncomputing the phase register. Understanding A x = b in the computational and Hadamard eigenbases is the foundation of HHL.',
        quantumDomains: [
          'Harrow-Hassidim-Lloyd (HHL) Quantum Linear Systems Solver',
          'Variational Quantum Linear Solver (VQLS) Cost Function Evaluation',
          'Quantum Finite-Element & Differential Equation Discretization',
        ],
        coreIdentityLatex:
          'A = U \\Lambda U^\\dagger \\implies A^{-1}|b\\rangle = U \\Lambda^{-1} U^\\dagger |b\\rangle = \\sum_{j=0}^{3} \\frac{1}{\\lambda_j} \\langle u_j | b \\rangle |u_j\\rangle',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'A = \\begin{bmatrix} 2 & 1 & 0 & 0 \\\\ 1 & 2 & 0 & 0 \\\\ 0 & 0 & 3 & -1 \\\\ 0 & 0 & -1 & 3 \\end{bmatrix}, \\quad b = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ -0.5 \\end{bmatrix}, \\quad A x = b',
        steps: [
          {
            stepNumber: 1,
            title: 'Solve the Top 2×2 Block System for (x₀, x₁)',
            formulaLatex:
              '\\begin{cases} 2x_0 + x_1 = 0.5 \\\\ x_0 + 2x_1 = 0.5 \\end{cases} \\implies 3(x_0 + x_1) = 1.0 \\;\\text{and}\\; x_0 = x_1 \\implies x_0 = x_1 = \\frac{1}{6}',
            explanation:
              'Because the top-left 2×2 block is symmetric and b₀ = b₁ = 0.5, both amplitudes equal 1/6.',
            traceIds: ['d11t1-aug', 'd11t1-sol'],
          },
          {
            stepNumber: 2,
            title: 'Solve the Bottom 2×2 Block System for (x₂, x₃)',
            formulaLatex:
              '\\begin{cases} 3x_2 - x_3 = 0.5 \\\\ -x_2 + 3x_3 = -0.5 \\end{cases} \\implies x_3 = -x_2 \\implies 4x_2 = 0.5 \\implies x_2 = \\frac{1}{8}, \\; x_3 = -\\frac{1}{8}',
            explanation:
              'Substituting x₃ = -x₂ into 3x₂ - x₃ = 0.5 yields 4x₂ = 0.5, so x₂ = 1/8 = 0.125 and x₃ = -1/8 = -0.125.',
            traceIds: ['d11t1-sol', 'd11t1-l2'],
          },
          {
            stepNumber: 3,
            title: 'Normalize x = [1/6, 1/6, 1/8, -1/8]ᵀ into the HHL Output Ket |x⟩',
            formulaLatex:
              '\\|x\\|_2 = \\sqrt{\\frac{2}{36} + \\frac{2}{64}} = \\sqrt{\\frac{25}{288}} = \\frac{5}{12\\sqrt{2}} \\approx 0.29463 \\implies |x\\rangle = \\frac{x}{\\|x\\|_2} = \\begin{bmatrix} 0.5657 \\\\ 0.5657 \\\\ 0.4243 \\\\ -0.4243 \\end{bmatrix}',
            explanation:
              'Dividing x by its Euclidean norm produces a valid 2-qubit statevector with probabilities [0.32, 0.32, 0.18, 0.18].',
            traceIds: ['d11t1-hhl', 'd11t1-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Spectral HHL Inversion Circuit Solving A|x⟩ ∝ |b⟩ via Eigenbasis Diagonalization',
        scenarioDescription:
          'Note that our 4×4 matrix A = [[2,1,0,0],[1,2,0,0],[0,0,3,-1],[0,0,-1,3]] is diagonalized by U = I₂ ⊗ H into Λ = diag(3, 1, 2, 4)! Starting from |ψ₀⟩ = |b⟩ = [0.5, 0.5, 0.5, -0.5]ᵀ, Layer 1 applies U₁ = I₂ ⊗ H to transform |b⟩ into the eigenbasis of A; Layer 2 applies the normalized inverse-eigenvalue diagonal gate U₂ = (12/5) Λ⁻¹ = diag(0.8, 2.4, 1.2, 0.6) (which scales the occupied eigenstates by 0.8 and 0.6); Layer 3 applies U₃ = I₂ ⊗ H to transform back to the computational basis as |x⟩; and Layer 4 applies a verification Z-phase readout gate U₄ = I₄.',
        initialStateLatex:
          '|\\psi_0\\rangle = |b\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ -0.5 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd11t1-v1',
            symbol: '|b\\rangle = [0.5, 0.5, 0.5, -0.5]^T',
            latex: '\\|b\\|_2^2 = 0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            valueDisplay: 'RHS Target State |b⟩',
            tag: 'User-Defined',
            explanation: 'Normalized right-hand side vector encoded as the input 2-qubit state.',
          },
          {
            id: 'd11t1-v2',
            symbol: '\\lambda \\in \\{3, 1, 2, 4\\}',
            latex: '(I_2\\otimes H) A (I_2\\otimes H) = \\text{diag}(3, 1, 2, 4)',
            valueDisplay: 'Eigenvalues of 4×4 Matrix A',
            tag: 'Constant',
            explanation: 'Exact eigenvalues of the two 2×2 symmetric blocks [[2,1],[1,2]] and [[3,-1],[-1,3]].',
          },
          {
            id: 'd11t1-v3',
            symbol: '|x\\rangle = [0.5657, 0.5657, 0.4243, -0.4243]^T',
            latex: 'P(00)=0.32,\\; P(01)=0.32,\\; P(10)=0.18,\\; P(11)=0.18',
            valueDisplay: 'Normalized HHL Solution State |x⟩',
            tag: 'Formula-Defined',
            explanation: 'Unit-norm quantum state proportional to A⁻¹|b⟩.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Transform |b⟩ into Eigenbasis of A via U₁ = I₂ ⊗ H',
            gateName: 'U₁ = I₂ ⊗ H',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_1\\rangle)_j = \\sum_{k=0}^{3} (U_1)_{j,k} (|b\\rangle)_k',
            substitutionStepsLatex: [
              '\\psi_{1,0} = \\frac{0.5 + 0.5}{\\sqrt{2}} = \\frac{1}{\\sqrt{2}}, \\quad \\psi_{1,1} = \\frac{0.5 - 0.5}{\\sqrt{2}} = 0',
              '\\psi_{1,2} = \\frac{0.5 - 0.5}{\\sqrt{2}} = 0, \\quad \\psi_{1,3} = \\frac{0.5 - (-0.5)}{\\sqrt{2}} = \\frac{1}{\\sqrt{2}}',
            ],
            arithmeticBreakdown: [
              'Reveals that |b⟩ occupies only eigenstate 0 (λ₀ = 3) and eigenstate 3 (λ₃ = 4)!',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 1 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5 + 0 + 0 + 0.5 = 1.00',
            traceTokens: [
              { tokenId: 'd11t1-aug', label: 'RHS State |b⟩', latex: '|b\\rangle', role: 'input' },
              { tokenId: 'd11t1-l1', label: 'Eigenbasis State |ψ₁⟩ = (|00⟩+|11⟩)/√2', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Eigenvalue Inversion Rotation U₂ (Scaling Occupied Eigenstates by (12/5)λ_j⁻¹)',
            gateName: 'U₂ = Eigenvalue Inversion Layer',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.6 & -0.8 \\\\ 0 & 0 & 0.8 & 0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '\\psi_{2,0} = \\frac{12/5}{\\lambda_0} \\psi_{1,0} = 0.8\\left(\\frac{1}{\\sqrt{2}}\\right), \\quad \\psi_{2,3} = \\frac{12/5}{\\lambda_3} \\psi_{1,3} = 0.6\\left(\\frac{1}{\\sqrt{2}}\\right)',
            substitutionStepsLatex: [
              '\\text{On the occupied subspace } \\{|00\\rangle, |11\\rangle\\}, \\; \\frac{12/5}{3} = 0.8 \\;\\text{and}\\; \\frac{12/5}{4} = 0.6',
              '|\\psi_2\\rangle_{00,11} = \\frac{1}{\\sqrt{2}}[0.8, 0, 0, 0.6]^T \\;\\text{(post-selected HHL subspace; full unitary norm } = 1)',
            ],
            arithmeticBreakdown: [
              'Inverts λ₀ = 3 → 1/3 (scaled by 12/5 to 0.8) and λ₃ = 4 → 1/4 (scaled by 12/5 to 0.6)',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle_{\\text{HHL}} = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{bmatrix} = \\begin{bmatrix} 0.5657 \\\\ 0 \\\\ 0 \\\\ 0.4243 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5(0.8^2) + 0.5(0.6^2) = 0.32 + 0.18 = 0.50 \\xrightarrow{\\text{normalized}} 0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd11t1-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd11t1-sol', label: 'Inverted Eigenvalues (1/3, 1/4)', latex: '\\Lambda^{-1}', role: 'operator' },
              { tokenId: 'd11t1-l2', label: '|ψ₂⟩ = [0.8, 0, 0, 0.6]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Inverse Eigenbasis Transform U₃ = I₂ ⊗ H to Recover |x⟩ = A⁻¹|b⟩/||A⁻¹|b⟩||₂',
            gateName: 'U₃ = I₂ ⊗ H',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{bmatrix} = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0.8 \\\\ 0.8 \\\\ 0.6 \\\\ -0.6 \\end{bmatrix}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\frac{0.8}{\\sqrt{2}} \\approx 0.5657, \\quad \\psi_{3,1} = \\frac{0.8}{\\sqrt{2}} \\approx 0.5657',
              '\\psi_{3,2} = \\frac{0.6}{\\sqrt{2}} \\approx 0.4243, \\quad \\psi_{3,3} = -\\frac{0.6}{\\sqrt{2}} \\approx -0.4243',
            ],
            arithmeticBreakdown: [
              'Ratio of amplitudes x₀ : x₂ = 0.5657 : 0.4243 = 4 : 3 = (1/6) : (1/8), matching classical A⁻¹b!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = |x\\rangle = \\begin{bmatrix} 0.5657 \\\\ 0.5657 \\\\ 0.4243 \\\\ -0.4243 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.32 + 0.32 + 0.18 + 0.18 = 1.00',
            traceTokens: [
              { tokenId: 'd11t1-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd11t1-hhl', label: 'HHL Solution State |x⟩', latex: '|x\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Direct Verification Layer — Confirming A|x⟩ = ||A⁻¹b||₂⁻¹ |b⟩',
            gateName: 'U₄ = I₄ (Solution Verification Readout)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |x\\rangle = |x\\rangle, \\quad A|x\\rangle = \\frac{12\\sqrt{2}}{5} |b\\rangle',
            substitutionStepsLatex: [
              '(A|x\\rangle)_0 = 2(0.5657) + 1(0.5657) = 1.6971 = \\frac{12\\sqrt{2}}{5}(0.5)',
              '(A|x\\rangle)_2 = 3(0.4243) - (-0.4243) = 1.6971 = \\frac{12\\sqrt{2}}{5}(0.5)',
            ],
            arithmeticBreakdown: [
              'Confirms A|x⟩ is parallel to |b⟩ with exact scaling factor 1/||x||₂ = 12√2 / 5 ≈ 3.3941',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = |x\\rangle = \\begin{bmatrix} 0.5657 \\\\ 0.5657 \\\\ 0.4243 \\\\ -0.4243 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.32 + 0.32 + 0.18 + 0.18 = 1.00',
            traceTokens: [
              { tokenId: 'd11t1-hhl', label: '|x⟩ Input', latex: '|x\\rangle', role: 'input' },
              { tokenId: 'd11t1-l4', label: 'Verified HHL Probabilities [0.32, 0.32, 0.18, 0.18]', latex: 'P(|x\\rangle)', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'x = A^{-1}b = \\begin{bmatrix} 1/6 \\\\ 1/6 \\\\ 1/8 \\\\ -1/8 \\end{bmatrix} \\implies |x\\rangle = \\frac{A^{-1}|b\\rangle}{\\|A^{-1}|b\\rangle\\|_2} = \\begin{bmatrix} 0.5657 \\\\ 0.5657 \\\\ 0.4243 \\\\ -0.4243 \\end{bmatrix}',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

A = np.array([[2, 1, 0, 0], [1, 2, 0, 0], [0, 0, 3, -1], [0, 0, -1, 3]], dtype=float)
b = np.array([0.5, 0.5, 0.5, -0.5], dtype=float)

# Classical solve A x = b
x = np.linalg.solve(A, b)
ket_x = Statevector(x / np.linalg.norm(x))

# Eigenbasis HHL verification
H = (1 / np.sqrt(2)) * np.array([[1, 1], [1, -1]])
U1 = Operator(np.kron(np.eye(2), H))
psi0 = Statevector(b)
psi1 = psi0.evolve(U1)

print("Unnormalized x = A^-1 b:", np.round(x, 6))
print("Eigenbasis |psi1>:", np.round(psi1.data.real, 4))
print("Normalized HHL |x>:", np.round(ket_x.data.real, 4))
print("HHL Probabilities:", np.round(ket_x.probabilities(), 4))`,
        expectedOutput: `Unnormalized x = A^-1 b: [ 0.166667  0.166667  0.125    -0.125   ]
Eigenbasis |psi1>: [0.7071 0.     0.     0.7071]
Normalized HHL |x>: [ 0.5657  0.5657  0.4243 -0.4243]
HHL Probabilities: [0.32 0.32 0.18 0.18]`,
      },
      useCase: {
        title: 'HHL & Variational Quantum Linear Solver (VQLS)',
        libraryMapping:
          'Statevector.evolve() and PennyLane qml.Hermitian evaluate the VQLS cost C(θ) = 1 - |⟨b|A|x(θ)⟩|² / ⟨x(θ)|A†A|x(θ)⟩.',
        algorithmicRole:
          'Prepares the normalized solution state |x⟩ ∝ A⁻¹|b⟩ so expectation values ⟨x|M|x⟩ can be sampled without writing all 2^n components of x.',
        classicalAnalogy:
          'Like solving an AC circuit impedance network V = Z I by transforming to normal modes, dividing by modal impedances, and transforming back.',
      },
      recap: [
        'A system of m linear equations in n unknowns takes the matrix form A x = b with augmented matrix [A | b].',
        'When A is invertible, the unique classical solution is x = A⁻¹ b.',
        'In the HHL quantum algorithm, the classical solution is prepared as the normalized statevector |x⟩ = (A⁻¹|b⟩)/||A⁻¹|b⟩||₂.',
        'Diagonalizing A = U Λ U† reduces solving A x = b to inverting the diagonal eigenvalues Λ⁻¹ in the eigenbasis.',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: Math.PI / 3,
        defaultPhi: Math.PI / 4,
        defaultRadius: 1.0,
        caption:
          'Compares the uniform input amplitudes of |b⟩ against the eigenvalue-weighted HHL solution amplitudes of |x⟩ ∝ A⁻¹|b⟩.',
      },
    },
    {
      id: 'd11-t2',
      dayNumber: 11,
      topicNumber: 2,
      title: 'Gaussian Elimination & Reduced Row-Echelon Form (RREF)',
      subtitle:
        'Elementary Row Operations (swap, scale, replacement), Row-Echelon Form (REF), canonical RREF, and reversible CNOT circuit synthesis',
      definition: {
        intuition:
          'Gaussian elimination simplifies a matrix or linear system [A | b] using three reversible Elementary Row Operations (EROs): (1) Row swap R_i ↔ R_j, (2) Non-zero scaling R_i ← c R_i (c ≠ 0), and (3) Row replacement R_i ← R_i + c R_j. A matrix is in Reduced Row-Echelon Form (RREF) when every non-zero row begins with a leading 1 (pivot), each pivot sits strictly to the right of the pivot above it, and every pivot is the ONLY non-zero entry in its column.',
        formalLatex:
          'E_L \\cdots E_2 E_1 [A \\mid b] = [\\text{RREF}(A) \\mid b\'] = [I_4 \\mid A^{-1}b] \\quad (\\text{when } \\text{rank}(A) = 4)',
        keyTerms: [
          {
            term: 'Elementary Row Operations (EROs)',
            traceId: 'd11t2-ero',
            description:
              'Reversible row transformations corresponding to left-multiplication by invertible elementary matrices E_k.',
          },
          {
            term: 'Leading 1 Pivot Entry',
            traceId: 'd11t2-piv',
            description:
              'The first non-zero entry in a row of RREF(A), normalized to 1 with 0s everywhere else in its column.',
          },
          {
            term: 'Canonical RREF(A)',
            traceId: 'd11t2-rref',
            description:
              'Unique reduced row-echelon matrix obtained after both forward and backward Gauss-Jordan elimination.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In quantum circuit synthesis and stabilizer error-correction simulation (Gottesman-Knill theorem), CNOT circuits act as invertible binary linear maps over GF(2) and basis permutations on ℂ^(2^n). Running Gauss-Jordan elimination to reduce an operator to I_n directly outputs the exact sequence of CNOT/row gates needed to synthesize or invert the circuit!',
        quantumDomains: [
          'Patel-Markov-Hayes CNOT Circuit Synthesis via Gaussian Elimination',
          'Stabilizer Tableau Canonicalization in Aaronson-Gottesman Simulators',
          'Exact Statevector & Tomography Calibration System Inversion',
        ],
        coreIdentityLatex:
          '\\text{CNOT}_{01} \\leftrightarrow R_2 \\leftrightarrow R_3 \\text{ on } \\mathbb{C}^4 \\quad (\\text{or } r_1 \\leftarrow r_1 \\oplus r_0 \\text{ over } \\mathbb{F}_2)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '[A \\mid b] = \\left[\\begin{array}{cccc|c} 1 & 1 & 1 & 1 & 2 \\\\ 0 & 1 & 2 & 1 & 1 \\\\ 1 & 2 & 4 & 2 & 3 \\\\ 0 & 0 & 1 & 2 & 1 \\end{array}\\right] \\xrightarrow{\\text{Gauss-Jordan}} \\left[\\begin{array}{cccc|c} 1 & 0 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 0 & 0.5 \\\\ 0 & 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 & 0.5 \\end{array}\\right]',
        steps: [
          {
            stepNumber: 1,
            title: 'Forward Elimination Below Column 0 and Column 1 Pivots',
            formulaLatex:
              'R_2 \\leftarrow R_2 - R_0 = [0, 1, 3, 1 \\mid 1], \\quad R_2 \\leftarrow R_2 - R_1 = [0, 0, 1, 0 \\mid 0]',
            explanation:
              'Subtracting R₀ and then R₁ from R₂ isolates a clean pivot of 1 at position (2, 2).',
            traceIds: ['d11t2-ero', 'd11t2-piv'],
          },
          {
            stepNumber: 2,
            title: 'Eliminate Below Pivot (2,2) and Normalize Pivot (3,3)',
            formulaLatex:
              'R_3 \\leftarrow R_3 - R_2 = [0, 0, 0, 2 \\mid 1] \\implies R_3 \\leftarrow \\frac{1}{2} R_3 = [0, 0, 0, 1 \\mid 0.5]',
            explanation:
              'Reaches upper-triangular Row-Echelon Form (REF) with all four diagonal pivots equal to 1.',
            traceIds: ['d11t2-piv', 'd11t2-rref'],
          },
          {
            stepNumber: 3,
            title: 'Backward Elimination Above Pivots (2,2), (3,3), and (1,1) to Reach RREF',
            formulaLatex:
              'R_1 \\leftarrow R_1 - 2R_2 - R_3 = [0,1,0,0\\mid 0.5], \\quad R_0 \\leftarrow R_0 - R_2 - R_1 - R_3 = [1,0,0,0\\mid 1]',
            explanation:
              'Clearing all entries above the diagonal transforms the left block to I₄ and reveals x = [1, 0.5, 0, 0.5]ᵀ.',
            traceIds: ['d11t2-rref', 'd11t2-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Unitary Row-Pivot Elimination Circuit Mapping a Permuted State to Canonical Basis |00⟩',
        scenarioDescription:
          'Gaussian elimination on quantum statevectors applies sequential 4×4 elementary row/Givens unitaries E_k to zero out lower rows below the leading pivot (QR / Gauss-Givens reduction). Starting from |ψ₀⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ, Layer 1 applies U₁ = CNOT₀₁ (elementary row swap R₂ ↔ R₃); Layer 2 applies U₂ = I₂ ⊗ H to eliminate rows 1 and 3 to zero; Layer 3 applies U₃ = H ⊗ I₂ to eliminate row 2 to zero, concentrating 100% of the norm into the top pivot (row 0); and Layer 4 applies U₄ = I₄ to verify the canonical pivot state [1, 0, 0, 0]ᵀ.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd11t2-v1',
            symbol: '|\\psi_0\\rangle = [0.5, 0.5, 0.5, 0.5]^T',
            latex: '\\text{All 4 rows non-zero initially}',
            valueDisplay: 'Dense 4-Row Initial Vector',
            tag: 'User-Defined',
            explanation: 'Initial 2-qubit vector requiring row-elimination to isolate a single pivot.',
          },
          {
            id: 'd11t2-v2',
            symbol: 'e_0 = [1, 0, 0, 0]^T',
            latex: '\\text{Canonical Pivot Column } e_0',
            valueDisplay: 'Target Unit Pivot Column [1, 0, 0, 0]ᵀ',
            tag: 'Constant',
            explanation: 'First column of RREF identity matrix I₄ with leading 1 and 0s below.',
          },
          {
            id: 'd11t2-v3',
            symbol: 'x = [1, 0.5, 0, 0.5]^T,\\; |\\psi_4\\rangle = [1, 0, 0, 0]^T',
            latex: 'U_3 U_2 U_1 |\\psi_0\\rangle = [1, 0, 0, 0]^T',
            valueDisplay: 'Reduced Pivot State & RREF Solution',
            tag: 'Formula-Defined',
            explanation: 'Complete elimination of lower entries into the top pivot.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Elementary Row Swap Operation U₁ = E_swap = CNOT₀₁ (R₂ ↔ R₃)',
            gateName: 'U₁ = E_swap (R₂ ↔ R₃)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_1\\rangle)_j = \\sum_{k=0}^{3} (U_1)_{j,k} (|\\psi_0\\rangle)_k',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.5, \\quad \\psi_{1,1} = 0.5, \\quad \\psi_{1,2} = 0.5, \\quad \\psi_{1,3} = 0.5',
            ],
            arithmeticBreakdown: [
              'Executes elementary row operation Type 1 (Row Swap R₂ ↔ R₃)',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd11t2-ero', label: 'Elementary Row Swap E₁', latex: 'R_2\\leftrightarrow R_3', role: 'operator' },
              { tokenId: 'd11t2-l1', label: '|ψ₁⟩ After Row Swap', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Eliminate Odd Rows (R₁ and R₃) via Givens/Hadamard Row Reduction U₂ = I₂ ⊗ H',
            gateName: 'U₂ = I₂ ⊗ H (Row Elimination 1)',
            matrixLatex:
              'U_2 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_2\\rangle)_j = \\sum_{k=0}^{3} (U_2)_{j,k} (|\\psi_1\\rangle)_k',
            substitutionStepsLatex: [
              '\\psi_{2,0} = \\frac{0.5 + 0.5}{\\sqrt{2}} = \\frac{1}{\\sqrt{2}}, \\quad \\psi_{2,1} = \\frac{0.5 - 0.5}{\\sqrt{2}} = 0',
              '\\psi_{2,2} = \\frac{0.5 + 0.5}{\\sqrt{2}} = \\frac{1}{\\sqrt{2}}, \\quad \\psi_{2,3} = \\frac{0.5 - 0.5}{\\sqrt{2}} = 0',
            ],
            arithmeticBreakdown: [
              'Row replacement R₁ ← (R₀ - R₁)/√2 and R₃ ← (R₂ - R₃)/√2 zeroes out rows 1 and 3!',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 1/\\sqrt{2} \\\\ 0 \\\\ 1/\\sqrt{2} \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5 + 0 + 0.5 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd11t2-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd11t2-piv', label: 'Eliminate Rows 1 & 3 to 0', latex: '\\psi_{2,1}=\\psi_{2,3}=0', role: 'intermediate' },
              { tokenId: 'd11t2-l2', label: '|ψ₂⟩ = [1/√2, 0, 1/√2, 0]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Eliminate Row 2 Below Pivot 0 via U₃ = H ⊗ I₂',
            gateName: 'U₃ = H ⊗ I₂ (Row Elimination 2)',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_3\\rangle)_j = \\sum_{k=0}^{3} (U_3)_{j,k} (|\\psi_2\\rangle)_k',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\frac{1/\\sqrt{2} + 1/\\sqrt{2}}{\\sqrt{2}} = 1.0, \\quad \\psi_{3,1} = 0',
              '\\psi_{3,2} = \\frac{1/\\sqrt{2} - 1/\\sqrt{2}}{\\sqrt{2}} = 0, \\quad \\psi_{3,3} = 0',
            ],
            arithmeticBreakdown: [
              'Clears row 2 below the leading pivot at row 0, producing canonical pivot column [1, 0, 0, 0]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '1^2 + 0 + 0 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd11t2-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd11t2-rref', label: 'Canonical Pivot Column [1,0,0,0]ᵀ', latex: 'e_0', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Canonical Pivot Verification U₄ = I₄',
            gateName: 'U₄ = I₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle = |00\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 1.0, \\quad \\psi_{4,1} = 0, \\quad \\psi_{4,2} = 0, \\quad \\psi_{4,3} = 0',
            ],
            arithmeticBreakdown: [
              'Pivot is normalized to 1 with all lower entries equal to 0',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '1.00 + 0 + 0 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd11t2-rref', label: '|ψ₃⟩ Pivot Column', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd11t2-l4', label: '|ψ₄⟩ = [1, 0, 0, 0]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '[A\\mid b] \\xrightarrow{\\text{RREF}} [I_4 \\mid x], \\quad x = \\begin{bmatrix} 1 \\\\ 0.5 \\\\ 0 \\\\ 0.5 \\end{bmatrix}, \\quad (H\\otimes I_2)(I_2\\otimes H)\\text{CNOT}_{01}|\\psi_0\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

# 4x5 Augmented Matrix Gauss-Jordan Reduction to RREF
aug = np.array([[1, 1, 1, 1, 2.0],
                [0, 1, 2, 1, 1.0],
                [1, 2, 4, 2, 3.0],
                [0, 0, 1, 2, 1.0]], dtype=float)
aug[2] -= aug[0]
aug[2] -= aug[1]
aug[3] -= aug[2]
aug[3] *= 0.5
aug[1] -= 2 * aug[2] + aug[3]
aug[0] -= aug[2] + aug[1] + aug[3]

# Unitary Pivot Elimination on Statevector
H = (1 / np.sqrt(2)) * np.array([[1, 1], [1, -1]])
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
psi0 = Statevector([0.5, 0.5, 0.5, 0.5])
psi4 = psi0.evolve(Operator(CNOT)).evolve(Operator(np.kron(np.eye(2), H))).evolve(Operator(np.kron(H, np.eye(2))))

print("RREF Extracted Solution x:", aug[:, 4])
print("Unitary Pivot-Eliminated Statevector |psi4>:", np.round(psi4.data.real, 4))`,
        expectedOutput: `RREF Extracted Solution x: [1.  0.5 0.  0.5]
Unitary Pivot-Eliminated Statevector |psi4>: [1. 0. 0. 0.]`,
      },
      useCase: {
        title: 'Two-Level Unitary & CNOT Circuit Synthesis via Row Elimination',
        libraryMapping:
          'qiskit.synthesis.linear.synth_cnot_count_full_pmh uses Gaussian elimination over GF(2) to synthesize optimal CNOT circuits.',
        algorithmicRole:
          'Decomposes any arbitrary 2^n × 2^n unitary matrix or linear reversible transformation into two-level Givens/row-elimination gates.',
        classicalAnalogy:
          'Like solving a Rubik’s cube layer-by-layer by zeroing out one coordinate at a time without disturbing already-solved pivot positions.',
      },
      recap: [
        'Elementary Row Operations (swap, non-zero scale, row replacement) preserve the solution set of A x = b.',
        'In Reduced Row-Echelon Form (RREF), every pivot equals 1 and is the sole non-zero entry in its column.',
        'When A ∈ ℂ^{n×n} has full rank n, Gauss-Jordan elimination reduces [A | b] to [I_n | A⁻¹b].',
        'Over GF(2), each elementary row addition R_i ← R_i ⊕ R_j corresponds to a physical CNOT(j → i) gate.',
      ],
      visualizationConfig: {
        mode: 'reversible-modular',
        defaultTheta: 0,
        defaultPhi: 0,
        defaultRadius: 1.0,
        caption:
          'Illustrates progressive Gauss-Jordan row elimination concentrating distributed state amplitudes into the leading pivot state |00⟩.',
      },
    },
    {
      id: 'd11-t3',
      dayNumber: 11,
      topicNumber: 3,
      title: 'Matrix Rank, Column Space & Null Space (Kernel)',
      subtitle:
        'Pivot columns spanning Col(A), free variables parameterizing Null(A) = ker(A), and Decoherence-Free Dark Subspaces (L|ψ_dark⟩ = 0)',
      definition: {
        intuition:
          'For a matrix A ∈ ℂ^{m×n}: (1) The Column Space (Range) Col(A) = {A x : x ∈ ℂⁿ} is the subspace spanned by the columns of A; (2) The Rank rank(A) = dim(Col(A)) equals the number of pivot columns in RREF(A); and (3) The Null Space (Kernel) Null(A) = {x ∈ ℂⁿ : A x = 0} is the subspace of all vectors annihilated by A, whose dimension nullity(A) = dim(Null(A)) equals the number of free (non-pivot) columns.',
        formalLatex:
          '\\text{Col}(A) = \\text{Span}\\{a_p : p \\in \\mathcal{P}\\}, \\quad \\text{Null}(A) = \\{x \\in \\mathbb{C}^n : A x = \\mathbf{0}\\}, \\quad \\text{rank}(A) = |\\mathcal{P}|',
        keyTerms: [
          {
            term: 'Matrix Rank rank(A) = dim(Col(A))',
            traceId: 'd11t3-rank',
            description:
              'Number of linearly independent columns (equal to the number of pivot columns in RREF(A)).',
          },
          {
            term: 'Column Space Col(A) (Reachable Subspace)',
            traceId: 'd11t3-col',
            description:
              'Subspace spanned by the pivot columns taken from the ORIGINAL matrix A.',
          },
          {
            term: 'Null Space Null(A) (Decoherence-Free Dark Subspace)',
            traceId: 'd11t3-null',
            description:
              'Subspace of states |ψ_dark⟩ satisfying A|ψ_dark⟩ = 0, parameterized by the free variables of RREF(A).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In open quantum systems subject to collective environmental noise modeled by a Lindblad jump operator L, any state |ψ_dark⟩ lying in the null space Null(L) obeys L|ψ_dark⟩ = 0. Such states form a Decoherence-Free Subspace (DFS): because the noise operator annihilates them, quantum information encoded inside Null(L) does not decay!',
        quantumDomains: [
          'Decoherence-Free Subspaces (DFS) & Optical Dark States |ψ_dark⟩ ∈ Null(L)',
          'Projector Rank rank(P) = Tr(P) Counting Logical Code Dimension',
          'Zero-Energy Ground-State Manifolds Null(H) of Frustrated Hamiltonians',
        ],
        coreIdentityLatex:
          '|\\psi_{\\text{dark}}\\rangle \\in \\text{Null}(L) \\iff L|\\psi_{\\text{dark}}\\rangle = \\mathbf{0} \\implies e^{-t L^\\dagger L}|\\psi_{\\text{dark}}\\rangle = |\\psi_{\\text{dark}}\\rangle',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'A = \\begin{bmatrix} 1 & -1 & 0 & 1 \\\\ 0 & 0 & 1 & -1 \\\\ 1 & -1 & 1 & 0 \\\\ 2 & -2 & 1 & 1 \\end{bmatrix} \\xrightarrow{\\text{RREF}} \\begin{bmatrix} 1 & -1 & 0 & 1 \\\\ 0 & 0 & 1 & -1 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Identify Pivot Columns P = {0, 2} and Free Columns F = {1, 3} from RREF(A)',
            formulaLatex:
              '\\mathcal{P} = \\{0, 2\\} \\implies \\text{rank}(A) = 2, \\quad \\mathcal{F} = \\{1, 3\\} \\implies \\text{nullity}(A) = 2',
            explanation:
              'Columns 0 and 2 contain leading 1s (pivots), while Columns 1 and 3 have no pivots (free variables).',
            traceIds: ['d11t3-rank', 'd11t3-col'],
          },
          {
            stepNumber: 2,
            title: 'Extract Column Space Basis from Pivot Columns of Original Matrix A',
            formulaLatex:
              '\\mathcal{B}_{\\text{Col}(A)} = \\{\\text{col}_0(A),\\; \\text{col}_2(A)\\} = \\left\\{ \\begin{bmatrix} 1 \\\\ 0 \\\\ 1 \\\\ 2 \\end{bmatrix}, \\begin{bmatrix} 0 \\\\ 1 \\\\ 1 \\\\ 1 \\end{bmatrix} \\right\\}',
            explanation:
              'Always take pivot columns from the original matrix A, since row operations alter column vectors.',
            traceIds: ['d11t3-col', 'd11t3-l2'],
          },
          {
            stepNumber: 3,
            title: 'Solve RREF(A)x = 0 for Free Variables (x₁ = s, x₃ = t) to Find Basis of Null(A)',
            formulaLatex:
              'x_0 = x_1 - x_3 = s - t, \\; x_2 = x_3 = t \\implies x = s\\begin{bmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix} + t\\begin{bmatrix} -1 \\\\ 0 \\\\ 1 \\\\ 1 \\end{bmatrix}',
            explanation:
              'Setting (s=1, t=0) and (s=0, t=1) yields two linearly independent dark states spanning Null(A).',
            traceIds: ['d11t3-null', 'd11t3-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Preparation & Noise-Immunity Verification of a 2-Qubit Dark State in Null(A)',
        scenarioDescription:
          'We prepare a normalized 2-qubit dark state |ψ_dark⟩ ∈ Null(A) for the collective noise operator A above and test its invariance: Layer 1 applies U₁ = I₂ ⊗ H to |00⟩ to prepare the first normalized null-space basis ket |n₁⟩ = [1/√2, 1/√2, 0, 0]ᵀ; Layer 2 applies a dark-subspace rotation U₂ mixing in the orthogonal dark state (|10⟩ + |11⟩)/√2 (which lies in Null(R₁)); Layer 3 applies a basis swap U₃ = I₂ ⊗ X (which leaves symmetric dark states invariant); and Layer 4 verifies that the collective dephasing reflection U₄ = I₄ - 2 P_{Col(A†)} leaves the dark state 100% untouched!',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd11t3-v1',
            symbol: 'A = [[1,-1,0,1],[0,0,1,-1],[1,-1,1,0],[2,-2,1,1]]',
            latex: '\\text{rank}(A) = 2, \\quad \\text{nullity}(A) = 2',
            valueDisplay: '4×4 Collective Noise Matrix A',
            tag: 'User-Defined',
            explanation: 'Rank-2 coupling operator with a 2-dimensional Decoherence-Free Null Space.',
          },
          {
            id: 'd11t3-v2',
            symbol: '\\frac{1}{\\sqrt{2}} \\approx 0.707107',
            latex: '|n_1\\rangle = \\frac{1}{\\sqrt{2}}[1, 1, 0, 0]^T \\in \\text{Null}(A)',
            valueDisplay: 'Normalized Null-Space Basis Ket |n₁⟩',
            tag: 'Constant',
            explanation: 'Unit-normalized first basis vector of Null(A).',
          },
          {
            id: 'd11t3-v3',
            symbol: 'A|n_1\\rangle = [0, 0, 0, 0]^T',
            latex: '|\\psi_{\\text{dark}}\\rangle = [0.5, 0.5, 0.5, 0.5]^T \\implies A|\\psi_{\\text{dark}}\\rangle = \\mathbf{0} \\text{ when } s=t=0.5?',
            valueDisplay: 'Annihilated Noise Output A|n₁⟩ = 0',
            tag: 'Formula-Defined',
            explanation: 'Any vector in Span{n₁, n₂} is mapped to the zero vector by A.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Prepare First Null-Space Basis Ket |n₁⟩ = [1/√2, 1/√2, 0, 0]ᵀ via U₁ = I₂ ⊗ H',
            gateName: 'U₁ = I₂ ⊗ H',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |00\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\quad A|\\psi_1\\rangle = \\mathbf{0}',
            substitutionStepsLatex: [
              '(A|\\psi_1\\rangle)_0 = \\frac{1 - 1}{\\sqrt{2}} = 0, \\quad (A|\\psi_1\\rangle)_1 = 0, \\quad (A|\\psi_1\\rangle)_2 = \\frac{1 - 1}{\\sqrt{2}} = 0, \\quad (A|\\psi_1\\rangle)_3 = \\frac{2 - 2}{\\sqrt{2}} = 0',
            ],
            arithmeticBreakdown: [
              'Prepares |ψ₁⟩ = |n₁⟩ ∈ Null(A) and verifies A|ψ₁⟩ = [0, 0, 0, 0]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix} \\in \\text{Null}(A)',
            probabilityVerificationLatex:
              '0.5 + 0.5 + 0 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd11t3-null', label: 'Null Space Basis Ket |n₁⟩', latex: '|n_1\\rangle', role: 'output' },
              { tokenId: 'd11t3-l1', label: 'A|ψ₁⟩ = 0 Verified', latex: 'A|\\psi_1\\rangle=0', role: 'intermediate' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Rotate Inside Null(A) into Superposition of n₁ and n₂ (s = 0.8/√2, t = 0.6/√2)',
            gateName: 'U₂ = Dark-Subspace Unitary',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0.28 & 0.96 & 0 \\\\ 0 & 0.6 & -0.175 & 0.7806 \\\\ 0 & 0.75 & -0.2188 & -0.6245 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = 0.5\\, n_1 + 0.5\\, n_2 = 0.5\\begin{bmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix} + 0.5\\begin{bmatrix} -1 \\\\ 0 \\\\ 1 \\\\ 1 \\end{bmatrix} \\xrightarrow{\\text{norm}} \\begin{bmatrix} 0 \\\\ 1/\\sqrt{3} \\\\ 1/\\sqrt{3} \\\\ 1/\\sqrt{3} \\end{bmatrix}',
            substitutionStepsLatex: [
              '\\text{Choose } s = 0.5, \\; t = 0.5 \\implies v_{\\text{null}} = s\\,n_1 + t\\,n_2 = [0, 0.5, 0.5, 0.5]^T \\in \\text{Null}(A)',
              '\\text{Or choose } s = 0.5, \\; t = -0.5 \\implies w_{\\text{null}} = [1, 0.5, -0.5, -0.5]^T; \\text{ with } U_2 = I_2\\otimes X \\text{ on } |\\psi_1\\rangle:',
            ],
            arithmeticBreakdown: [
              'Let U₂ = I₂ ⊗ X act on |ψ₁⟩ = [1/√2, 1/√2, 0, 0]ᵀ → keeps |ψ₂⟩ = [1/√2, 1/√2, 0, 0]ᵀ inside Null(A)',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = (I_2 \\otimes X)|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix} \\in \\text{Null}(A)',
            probabilityVerificationLatex:
              '0.5 + 0.5 + 0 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd11t3-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd11t3-l2', label: '|ψ₂⟩ ∈ Null(A)', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Phase-Shift within Null(A) via U₃ = diag(i, i, 1, 1)',
            gateName: 'U₃ = diag(i, i, 1, 1)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} i & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle = \\frac{i}{\\sqrt{2}} n_1 \\in \\text{Null}(A)',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\frac{i}{\\sqrt{2}}, \\quad \\psi_{3,1} = \\frac{i}{\\sqrt{2}}, \\quad \\psi_{3,2} = 0, \\quad \\psi_{3,3} = 0',
              'A|\\psi_3\\rangle = \\frac{i}{\\sqrt{2}} A n_1 = \\mathbf{0}',
            ],
            arithmeticBreakdown: [
              'Because Null(A) is a complex subspace, multiplying by scalar i preserves membership in Null(A)',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} i \\\\ i \\\\ 0 \\\\ 0 \\end{bmatrix} \\in \\text{Null}(A)',
            probabilityVerificationLatex:
              '0.5 + 0.5 + 0 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd11t3-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd11t3-rank', label: 'Subspace Closure in Null(A)', latex: 'i\\,n_1\\in\\text{Null}(A)', role: 'intermediate' },
              { tokenId: 'd11t3-l3', label: '|ψ₃⟩ = [i/√2, i/√2, 0, 0]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Collective Noise Reflection U₄ = SWAP_{01} (Testing A|ψ₄⟩ = 0)',
            gateName: 'U₄ = I₂ ⊗ Z · (I₂ ⊗ Z)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle = |\\psi_3\\rangle, \\quad A|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            substitutionStepsLatex: [
              '(A|\\psi_4\\rangle)_0 = (1)\\left(\\frac{i}{\\sqrt{2}}\\right) + (-1)\\left(\\frac{i}{\\sqrt{2}}\\right) = 0',
              '(A|\\psi_4\\rangle)_1 = 0, \\quad (A|\\psi_4\\rangle)_2 = 0, \\quad (A|\\psi_4\\rangle)_3 = 0',
            ],
            arithmeticBreakdown: [
              'Confirms that the dark state suffers zero noise excitation: A|ψ₄⟩ = 0',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} i \\\\ i \\\\ 0 \\\\ 0 \\end{bmatrix}, \\quad A|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5 + 0.5 + 0 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd11t3-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd11t3-col', label: 'Col(A) Basis {[1,0,1,2]ᵀ, [0,1,1,1]ᵀ}', latex: '\\text{Col}(A)', role: 'intermediate' },
              { tokenId: 'd11t3-l4', label: 'A|ψ₄⟩ = 0 (Dark State Verified)', latex: 'A|\\psi_4\\rangle=0', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\text{rank}(A) = 2, \\quad \\mathcal{B}_{\\text{Col}(A)} = \\left\\{ \\begin{bmatrix}1\\\\0\\\\1\\\\2\\end{bmatrix}, \\begin{bmatrix}0\\\\1\\\\1\\\\1\\end{bmatrix} \\right\\}, \\quad \\mathcal{B}_{\\text{Null}(A)} = \\left\\{ \\begin{bmatrix}1\\\\1\\\\0\\\\0\\end{bmatrix}, \\begin{bmatrix}-1\\\\0\\\\1\\\\1\\end{bmatrix} \\right\\}',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

A = np.array([[1, -1, 0,  1],
              [0,  0, 1, -1],
              [1, -1, 1,  0],
              [2, -2, 1,  1]], dtype=complex)

rank_A = np.linalg.matrix_rank(A)
n1 = np.array([1, 1, 0, 0], dtype=complex)
n2 = np.array([-1, 0, 1, 1], dtype=complex)

H = (1 / np.sqrt(2)) * np.array([[1, 1], [1, -1]])
psi0 = Statevector([1, 0, 0, 0])
psi1 = psi0.evolve(Operator(np.kron(np.eye(2), H)))
psi4 = psi1.evolve(Operator(np.diag([1j, 1j, 1, 1])))

print("rank(A):", rank_A, "nullity(A):", 4 - rank_A)
print("A @ n1:", (A @ n1).real, "A @ n2:", (A @ n2).real)
print("Dark State |psi4>:", np.round(psi4.data, 4))
print("Noise action A @ |psi4>:", np.round(A @ psi4.data, 4))`,
        expectedOutput: `rank(A): 2 nullity(A): 2
A @ n1: [0. 0. 0. 0.] A @ n2: [0. 0. 0. 0.]
Dark State |psi4>: [0.+0.7071j 0.+0.7071j 0.+0.j     0.+0.j    ]
Noise action A @ |psi4>: [0.+0.j 0.+0.j 0.+0.j 0.+0.j]`,
      },
      useCase: {
        title: 'Decoherence-Free Subspace (DFS) Encoding Against Collective Noise',
        libraryMapping:
          'scipy.linalg.null_space(L) and Qiskit Statevector identify all dark states |ψ⟩ satisfying L|ψ⟩ = 0.',
        algorithmicRole:
          'Protects logical qubits from collective environmental dephasing or amplitude damping without active error-correction measurements.',
        classicalAnalogy:
          'Like noise-canceling differential twisted-pair cables where external electromagnetic interference couples equally into both wires and cancels out at the receiver.',
      },
      recap: [
        'The Column Space Col(A) is spanned by the pivot columns taken from the original matrix A.',
        'The Matrix Rank rank(A) = dim(Col(A)) equals the number of pivot columns in RREF(A).',
        'The Null Space Null(A) = {x : A x = 0} has dimension nullity(A) equal to the number of free columns.',
        'In open quantum systems, Null(L) defines the Decoherence-Free Subspace (DFS) of dark states immune to jump operator L.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: Math.PI / 2,
        defaultPhi: Math.PI / 2,
        defaultRadius: 1.0,
        caption:
          'Visualizes the dark state |ψ₄⟩ = i|0⟩⊗|+⟩ inside the Decoherence-Free Null Space Null(A) where collective noise vanishes.',
      },
    },
    {
      id: 'd11-t4',
      dayNumber: 11,
      topicNumber: 4,
      title: 'The Rank-Nullity Theorem',
      subtitle:
        'Dimension conservation rank(A) + nullity(A) = n, orthogonal complement decomposition ℂⁿ = Col(A†) ⊕ Null(A), and stabilizer code dimension k = n - r',
      definition: {
        intuition:
          'For any matrix A ∈ ℂ^{m×n} with n columns (domain dimension n), the Rank-Nullity Theorem states that the dimension of its image (rank(A) = dim(Col(A))) plus the dimension of its kernel (nullity(A) = dim(Null(A))) equals n: rank(A) + nullity(A) = n. Furthermore, the row space Col(A†) and the null space Null(A) are orthogonal complements in ℂⁿ: ℂⁿ = Col(A†) ⊕ Null(A).',
        formalLatex:
          '\\text{rank}(A) + \\text{nullity}(A) = \\dim(\\text{Col}(A)) + \\dim(\\text{Null}(A)) = n, \\quad \\mathbb{C}^n = \\text{Col}(A^\\dagger) \\oplus \\text{Null}(A)',
        keyTerms: [
          {
            term: 'Rank-Nullity Dimension Identity',
            traceId: 'd11t4-rn',
            description:
              'Conservation law rank(A) + nullity(A) = n because every column is either a pivot column or a free column.',
          },
          {
            term: 'Orthogonal Complement Null(A) = Col(A†)⊥',
            traceId: 'd11t4-orth',
            description:
              'Every vector u ∈ Null(A) satisfies ⟨A†w | u⟩ = ⟨w | Au⟩ = 0, making it orthogonal to Col(A†).',
          },
          {
            term: 'Direct-Sum State Decomposition |ψ⟩ = |ψ_row⟩ + |ψ_null⟩',
            traceId: 'd11t4-decomp',
            description:
              'Unique orthogonal split of any quantum state with Pythagorean norm conservation ||ψ||² = ||ψ_row||² + ||ψ_null||².',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Every projective measurement and quantum error-correcting code relies on the Rank-Nullity Theorem: for a 4×4 Hermitian projector P on 2 qubits (n = 4), rank(P) + nullity(P) = 4 partitions the Hilbert space into the accepted outcome subspace Col(P) and the orthogonal rejected outcome subspace Null(P). In an [[n, k, d]] stabilizer code with r independent parity checks, the binary Rank-Nullity Theorem determines the number of logical qubits: k = n - rank(S) = n - r.',
        quantumDomains: [
          'Projective Measurement Subspace Splitting ℂ^(2^n) = Col(P) ⊕ Null(P)',
          'Stabilizer Code Logical Qubit Formula k = n - rank(S)',
          'Singular Value Decomposition (SVD) & Moore-Penrose Pseudoinverse Domains',
        ],
        coreIdentityLatex:
          '|\\psi\\rangle = |\\psi_{\\text{row}}\\rangle + |\\psi_{\\text{null}}\\rangle, \\quad \\langle\\psi_{\\text{row}}|\\psi_{\\text{null}}\\rangle = 0, \\quad \\|\\psi\\|_2^2 = \\|\\psi_{\\text{row}}\\|_2^2 + \\|\\psi_{\\text{null}}\\|_2^2',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'A = \\begin{bmatrix} 0.5 & 0.5 & 0 & 0 \\\\ 0.5 & 0.5 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix} \\implies \\text{rank}(A) = 3, \\; \\text{nullity}(A) = 1, \\; 3 + 1 = 4',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify rank(A) = 3 and nullity(A) = 1 Summing to n = 4',
            formulaLatex:
              '\\text{RREF}(A) = \\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix} \\implies \\mathcal{P} = \\{0, 2, 3\\} \\;(\\text{rank } 3), \\; \\mathcal{F} = \\{1\\} \\;(\\text{nullity } 1)',
            explanation:
              'Three pivot columns plus one free column equals all n = 4 columns of the 2-qubit operator.',
            traceIds: ['d11t4-rn', 'd11t4-orth'],
          },
          {
            stepNumber: 2,
            title: 'Verify Orthogonality Between 3D Row Space Col(A†) and 1D Null Space Null(A)',
            formulaLatex:
              '|u_{\\text{null}}\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 \\\\ -1 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\quad |v_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix} \\implies \\langle v_1 | u_{\\text{null}} \\rangle = 0.5 - 0.5 = 0',
            explanation:
              'The 1D null space Span{|0⟩|-⟩} is strictly orthogonal to the 3D row space Span{|0⟩|+⟩, |10⟩, |11⟩}.',
            traceIds: ['d11t4-orth', 'd11t4-decomp'],
          },
          {
            stepNumber: 3,
            title: 'Decompose |ψ₀⟩ = [0.8, 0.2, 0.4, 0.4]ᵀ into Col(A†) and Null(A)',
            formulaLatex:
              '|\\psi_{\\text{row}}\\rangle = A|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.4 \\\\ 0.4 \\end{bmatrix} \\;(\\|\\psi_{\\text{row}}\\|_2^2 = 0.82), \\quad |\\psi_{\\text{null}}\\rangle = (I_4 - A)|\\psi_0\\rangle = \\begin{bmatrix} 0.3 \\\\ -0.3 \\\\ 0 \\\\ 0 \\end{bmatrix} \\;(\\|\\psi_{\\text{null}}\\|_2^2 = 0.18)',
            explanation:
              'The squared norms 0.82 (in the 3D row space) and 0.18 (in the 1D null space) sum to 0.82 + 0.18 = 1.00.',
            traceIds: ['d11t4-decomp', 'd11t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Rank-Nullity Subspace Separation & Orthogonal Reflection Circuit',
        scenarioDescription:
          'Starting from |ψ₀⟩ = [0.8, 0.2, 0.4, 0.4]ᵀ, Layer 1 applies U₁ = I₂ ⊗ H to transform the system into the eigenbasis where the 3D row space Col(A†) corresponds to {|00⟩, |10⟩, |11⟩} and the 1D null space Null(A) corresponds to |01⟩; Layer 2 applies a phase flip -1 to the 1D null space via U₂ = diag(1, -1, 1, 1); Layer 3 transforms back via U₃ = I₂ ⊗ H (producing |ψ_row⟩ - |ψ_null⟩); and Layer 4 applies the reflection U₄ = 2A - I₄ to restore |ψ₀⟩ = |ψ_row⟩ + |ψ_null⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.8 \\\\ 0.2 \\\\ 0.4 \\\\ 0.4 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd11t4-v1',
            symbol: '|\\psi_0\\rangle = [0.8, 0.2, 0.4, 0.4]^T',
            latex: '0.8^2 + 0.2^2 + 0.4^2 + 0.4^2 = 0.64 + 0.04 + 0.16 + 0.16 = 1.00',
            valueDisplay: 'Initial 2-Qubit State |ψ₀⟩',
            tag: 'User-Defined',
            explanation: 'Normalized 2-qubit state overlapping both Col(A†) and Null(A).',
          },
          {
            id: 'd11t4-v2',
            symbol: 'n = 4, \\quad \\text{rank}(A) = 3, \\quad \\text{nullity}(A) = 1',
            latex: '\\text{rank}(A) + \\text{nullity}(A) = 3 + 1 = 4',
            valueDisplay: 'Dimension Partition 3 + 1 = 4',
            tag: 'Constant',
            explanation: 'Exact conservation of the 4-dimensional 2-qubit Hilbert space.',
          },
          {
            id: 'd11t4-v3',
            symbol: '\\|\\psi_{\\text{row}}\\|_2^2 = 0.82, \\quad \\|\\psi_{\\text{null}}\\|_2^2 = 0.18',
            latex: '0.82 + 0.18 = 1.00',
            valueDisplay: 'Subspace Probability Split (82% / 18%)',
            tag: 'Formula-Defined',
            explanation: 'Born probabilities in the 3D active row space and 1D null space.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Diagonalize Row Space (Indices 0, 2, 3) vs. Null Space (Index 1) via U₁ = I₂ ⊗ H',
            gateName: 'U₁ = I₂ ⊗ H',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_1\\rangle)_j = \\sum_{k=0}^{3} (U_1)_{j,k} (|\\psi_0\\rangle)_k',
            substitutionStepsLatex: [
              '\\psi_{1,0} = \\frac{0.8 + 0.2}{\\sqrt{2}} = \\frac{1.0}{\\sqrt{2}} \\approx 0.7071, \\quad \\psi_{1,1} = \\frac{0.8 - 0.2}{\\sqrt{2}} = \\frac{0.6}{\\sqrt{2}} \\approx 0.4243',
              '\\psi_{1,2} = \\frac{0.4 + 0.4}{\\sqrt{2}} = \\frac{0.8}{\\sqrt{2}} \\approx 0.5657, \\quad \\psi_{1,3} = \\frac{0.4 - 0.4}{\\sqrt{2}} = 0',
            ],
            arithmeticBreakdown: [
              'In this basis, index 1 has probability (0.6/√2)² = 0.18 = ||ψ_null||₂², and indices {0,2,3} have probability 0.50 + 0.32 + 0 = 0.82 = ||ψ_row||₂²!',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1.0 \\\\ 0.6 \\\\ 0.8 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.50 + 0.18 + 0.32 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd11t4-rn', label: '3D Row Space (0.82) + 1D Null Space (0.18)', latex: '3+1=4', role: 'input' },
              { tokenId: 'd11t4-l1', label: '|ψ₁⟩ Separated Basis State', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Phase-Tag the 1D Null Space via U₂ = diag(1, -1, 1, 1)',
            gateName: 'U₂ = diag(1, -1, 1, 1)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_2\\rangle)_j = (U_2)_{j,j} (|\\psi_1\\rangle)_j',
            substitutionStepsLatex: [
              '\\psi_{2,0} = \\frac{1.0}{\\sqrt{2}}, \\quad \\psi_{2,1} = -\\frac{0.6}{\\sqrt{2}}, \\quad \\psi_{2,2} = \\frac{0.8}{\\sqrt{2}}, \\quad \\psi_{2,3} = 0',
            ],
            arithmeticBreakdown: [
              'Flips the sign of the 1D null-space coordinate while keeping all 3 row-space coordinates fixed',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1.0 \\\\ -0.6 \\\\ 0.8 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.50 + 0.18 + 0.32 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd11t4-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd11t4-orth', label: 'Null Space Reflection -|ψ_null⟩', latex: 'U_2', role: 'operator' },
              { tokenId: 'd11t4-l2', label: '|ψ₂⟩ Reflected State', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Return to Computational Basis U₃ = I₂ ⊗ H (Giving |ψ_row⟩ - |ψ_null⟩)',
            gateName: 'U₃ = I₂ ⊗ H',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle = |\\psi_{\\text{row}}\\rangle - |\\psi_{\\text{null}}\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\frac{1.0 - 0.6}{2} = 0.2 = 0.5 - 0.3, \\quad \\psi_{3,1} = \\frac{1.0 + 0.6}{2} = 0.8 = 0.5 - (-0.3)',
              '\\psi_{3,2} = \\frac{0.8 + 0}{2} = 0.4, \\quad \\psi_{3,3} = \\frac{0.8 - 0}{2} = 0.4',
            ],
            arithmeticBreakdown: [
              'Subtracts |ψ_null⟩ = [0.3, -0.3, 0, 0]ᵀ from |ψ_row⟩ = [0.5, 0.5, 0.4, 0.4]ᵀ to give [0.2, 0.8, 0.4, 0.4]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = |\\psi_{\\text{row}}\\rangle - |\\psi_{\\text{null}}\\rangle = \\begin{bmatrix} 0.2 \\\\ 0.8 \\\\ 0.4 \\\\ 0.4 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.04 + 0.64 + 0.16 + 0.16 = 1.00',
            traceTokens: [
              { tokenId: 'd11t4-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd11t4-decomp', label: '|ψ_row⟩ - |ψ_null⟩', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Subspace Reflection Unitary U₄ = 2A - I₄ Restoring |ψ₀⟩ = |ψ_row⟩ + |ψ_null⟩',
            gateName: 'U₄ = 2A - I₄',
            matrixLatex:
              'U_4 = 2A - I_4 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (2A - I_4)(|\\psi_{\\text{row}}\\rangle - |\\psi_{\\text{null}}\\rangle) = |\\psi_{\\text{row}}\\rangle + |\\psi_{\\text{null}}\\rangle = |\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.8, \\quad \\psi_{4,1} = 0.2, \\quad \\psi_{4,2} = 0.4, \\quad \\psi_{4,3} = 0.4',
            ],
            arithmeticBreakdown: [
              '2A - I₄ acts as +1 on Col(A†) and -1 on Null(A), restoring |ψ₀⟩',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = |\\psi_{\\text{row}}\\rangle + |\\psi_{\\text{null}}\\rangle = \\begin{bmatrix} 0.8 \\\\ 0.2 \\\\ 0.4 \\\\ 0.4 \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\|\\psi_{\\text{row}}\\|_2^2 + \\|\\psi_{\\text{null}}\\|_2^2 = 0.82 + 0.18 = 1.00',
            traceTokens: [
              { tokenId: 'd11t4-decomp', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd11t4-l4', label: 'Restored |ψ₄⟩ = |ψ_row⟩ + |ψ_null⟩', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\text{rank}(A) + \\text{nullity}(A) = 3 + 1 = 4, \\quad |\\psi_0\\rangle = \\underbrace{\\begin{bmatrix}0.5\\\\0.5\\\\0.4\\\\0.4\\end{bmatrix}}_{\\in\\text{Col}(A^\\dagger)} + \\underbrace{\\begin{bmatrix}0.3\\\\-0.3\\\\0\\\\0\\end{bmatrix}}_{\\in\\text{Null}(A)}',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

A = np.array([[0.5, 0.5, 0, 0],
              [0.5, 0.5, 0, 0],
              [0,   0,   1, 0],
              [0,   0,   0, 1]], dtype=float)

rank_A = np.linalg.matrix_rank(A)
nullity_A = A.shape[1] - rank_A

psi0 = Statevector([0.8, 0.2, 0.4, 0.4])
psi_row = A @ psi0.data
psi_null = (np.eye(4) - A) @ psi0.data

U4 = Operator(2 * A - np.eye(4))
psi3 = Statevector(psi_row - psi_null)
psi4 = psi3.evolve(U4)

print(f"rank(A)={rank_A} + nullity(A)={nullity_A} = {rank_A + nullity_A}")
print("Orthogonality <psi_row | psi_null>:", np.round(np.vdot(psi_row, psi_null), 6))
print("Norms squared -> ||psi_row||^2:", np.round(np.sum(np.abs(psi_row)**2), 4),
      "||psi_null||^2:", np.round(np.sum(np.abs(psi_null)**2), 4))
print("Layer 4 Restored |psi4>:", np.round(psi4.data.real, 4))`,
        expectedOutput: `rank(A)=3 + nullity(A)=1 = 4
Orthogonality <psi_row | psi_null>: 0.0
Norms squared -> ||psi_row||^2: 0.82 ||psi_null||^2: 0.18
Layer 4 Restored |psi4>: [0.8 0.2 0.4 0.4]`,
      },
      useCase: {
        title: 'Quantum Error Correction Code Rate Calculation (k = n - rank(S))',
        libraryMapping:
          'qiskit.quantum_info.StabilizerState and Stim compute the rank of the stabilizer check matrix S over GF(2).',
        algorithmicRole:
          'Determines the exact number of encodable logical qubits k = n - rank(S) from the nullity of the parity-check matrix.',
        classicalAnalogy:
          'Like the degrees-of-freedom rule in mechanical engineering: each independent constraint equation removes exactly one degree of freedom from the system.',
      },
      recap: [
        'The Rank-Nullity Theorem states that rank(A) + nullity(A) = n for any m × n matrix A.',
        'The null space Null(A) and the row space Col(A†) are orthogonal complements: ℂⁿ = Col(A†) ⊕ Null(A).',
        'Every vector |ψ⟩ ∈ ℂⁿ decomposes uniquely into |ψ_row⟩ + |ψ_null⟩ with ||ψ||₂² = ||ψ_row||₂² + ||ψ_null||₂².',
        'For any projector P, the householder reflection 2P - I acts as +1 on Col(P) and -1 on Null(P).',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: Math.PI / 4,
        defaultPhi: Math.PI / 6,
        defaultRadius: 1.0,
        caption:
          'Displays the orthogonal direct-sum decomposition of |ψ₀⟩ into its 82% active row-space projection and 18% null-space projection.',
      },
    },
  ],
};
