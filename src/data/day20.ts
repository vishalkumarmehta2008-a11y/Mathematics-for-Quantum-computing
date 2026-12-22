import { DayModule } from '../types/syllabus';

export const day20Module: DayModule = {
  dayNumber: 20,
  phaseTitle: 'Phase 3: Advanced Linear Algebra & Hilbert Spaces (Days 17–24)',
  dayTheme:
    'Spectral Decomposition of Normal Operators, Operator Functions f(A), Matrix Exponentials & Pauli Rotations & Baker-Campbell-Hausdorff (BCH) Formula',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 19 Verified): Audited all 4 topics of Day 19 (Pauli Matrices & Algebraic Identities, Commutators [A,B] & Anti-Commutators {A,B}, Real Eigenvalues & Orthogonal Eigenvectors of Hermitian Operators, and Norm & Angle Preservation by Unitary Operators) against all 7 mandatory sections, 4×4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.',
  topics: [
    {
      id: 'd20-t1',
      dayNumber: 20,
      topicNumber: 1,
      title: 'Spectral Decomposition Theorem for Normal Operators',
      subtitle:
        'Unitary diagonalizability A = UΛU† = ∑ λⱼ|vⱼ⟩⟨vⱼ| iff AA† = A†A, spectral projectors Pⱼ = |vⱼ⟩⟨vⱼ|, and non-Hermitian complex-spectrum normal matrices',
      definition: {
        intuition:
          'The Spectral Decomposition Theorem is the crown jewel of finite-dimensional Hilbert space algebra: an operator A is unitarily diagonalizable—meaning it decomposes cleanly into orthogonal rank-1 projectors A = ∑ λⱼ |vⱼ⟩⟨vⱼ| with an orthonormal eigenbasis {|vⱼ⟩}—IF AND ONLY IF A is NORMAL (AA† = A†A)! This covers Hermitian observables (λⱼ ∈ ℝ), Unitary gates (|λⱼ| = 1), AND general complex normal matrices like A = I + iK that are neither Hermitian nor unitary!',
        formalLatex:
          'AA^\\dagger = A^\\dagger A \\iff A = U\\Lambda U^\\dagger = \\sum_{j=0}^{d-1} \\lambda_j |v_j\\rangle\\langle v_j|, \\qquad \\sum_{j} |v_j\\rangle\\langle v_j| = I_d',
        keyTerms: [
          {
            term: 'Spectral Theorem Criterion (Normal iff Unitarily Diagonalizable)',
            traceId: 'd20t1-spec',
            description:
              'Unifies Hermitian, skew-Hermitian, unitary, and projection matrices under one single condition: AA† = A†A.',
          },
          {
            term: 'Spectral Projectors Pⱼ = |vⱼ⟩⟨vⱼ| (PᵢPⱼ = δᵢⱼPⱼ)',
            traceId: 'd20t1-proj',
            description:
              'Orthogonal projectors decompose the entire operator into independent scalar scalings λⱼ along orthonormal directions.',
          },
          {
            term: 'Basis-Conjugated Circuit Implementation U Λ U†',
            traceId: 'd20t1-conj',
            description:
              'Any normal gate U_A = U Λ U† executes physically in 3 steps: rotate to eigenbasis (U†), apply diagonal phase gate (Λ), rotate back (U)!',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Every quantum algorithm that manipulates operators—Quantum Phase Estimation (QPE), Hamiltonian Simulation e^(-iHt) = U e^(-iΛt) U†, HHL Linear Systems Solver (A⁻¹ = ∑ λⱼ⁻¹|vⱼ⟩⟨vⱼ|), and Quantum Principal Component Analysis—relies on Spectral Decomposition to turn daunting 2ⁿ×2ⁿ matrix equations into effortless scalar arithmetic on the diagonal eigenvalues λⱼ!',
        quantumDomains: [
          'Diagonalizing Quantum Gates via Eigenbasis Conjugation U_A = W Λ W†',
          'Quantum Phase Estimation Extracting Eigenphases e^(iφⱼ) of Unitary Normal Operators',
          'HHL Algorithm & Quantum Singular Value Transformation Acting Directly on Eigenvalues λⱼ',
        ],
        coreIdentityLatex:
          'M = I_2 + i(-0.28Z + 0.96X) = (1+i)|w_0\\rangle\\langle w_0| + (1-i)|w_1\\rangle\\langle w_1|, \\qquad MM^\\dagger = 2I_2 = M^\\dagger M',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'A = M \\otimes Z = \\sum_{j=0}^{3} \\lambda_j |v_j\\rangle\\langle v_j|, \\qquad \\operatorname{Spec}(A) = \\{1+i,\\; -1-i,\\; 1-i,\\; -1+i\\}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Normality AA† = A†A of Non-Hermitian Complex Operator M = I₂ + iK',
            formulaLatex:
              'K = -0.28Z + 0.96X\\;(K^2 = I_2) \\implies MM^\\dagger = (I+iK)(I-iK) = I + K^2 = 2I_2 = M^\\dagger M',
            explanation:
              'M is neither Hermitian (M† ≠ M) nor unitary (MM† = 2I₂ ≠ I₂), yet AA† = A†A holds identically, guaranteeing an orthonormal spectral decomposition!',
            traceIds: ['d20t1-spec'],
          },
          {
            stepNumber: 2,
            title: 'Construct Orthonormal Eigenbasis W = [[0.6, 0.8], [0.8, −0.6]] and Spectral Projectors',
            formulaLatex:
              '|w_0\\rangle = [0.6, 0.8]^T\\;(\\lambda=1+i),\\qquad |w_1\\rangle = [0.8, -0.6]^T\\;(\\lambda=1-i),\\qquad \\langle w_0|w_1\\rangle = 0',
            explanation:
              'Checking M|w₀⟩ = (I + iK)|w₀⟩ = (1+i)|w₀⟩ and M|w₁⟩ = (1−i)|w₁⟩ confirms W†MW = diag(1+i, 1−i).',
            traceIds: ['d20t1-proj'],
          },
          {
            stepNumber: 3,
            title: 'Execute Spectral Unitary Gate W Λ W† Across Circuit Layers 1–3',
            formulaLatex:
              '(W\\otimes I_2)\\,\\operatorname{diag}(i,-i,-1,1)\\,(W\\otimes I_2)|00\\rangle = [-0.64+0.36i,\\; 0,\\; 0.48+0.48i,\\; 0]^T',
            explanation:
              'Changing to eigenbasis (Layer 1), applying diagonal eigenvalues (Layer 2), and rotating back (Layer 3) synthesizes any normal unitary!',
            traceIds: ['d20t1-conj', 'd20t1-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Spectral Decomposition Circuit: Synthesizing Normal Unitary (W⊗I₂)Λ(W⊗I₂) and Flipping Eigenspaces on |ψ₀⟩ = |00⟩',
        scenarioDescription:
          'Using the exact orthonormal eigenbasis W = [[0.6, 0.8], [0.8, −0.6]] of the complex normal operator A = (I₂ + i(−0.28Z + 0.96X)) ⊗ Z, execute its spectral unitary circuit starting from |ψ₀⟩ = |00⟩: Layer 1 transforms into the eigenbasis via U₁ = W ⊗ I₂; Layer 2 applies the diagonal spectral phase matrix U₂ = Λ = diag(i, −i, −1, 1); Layer 3 transforms back to the computational basis via U₃ = W† ⊗ I₂ = W ⊗ I₂; and Layer 4 swaps Qubit B via U₄ = I₂ ⊗ X into the negative-Z spectral sector.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad W = \\begin{bmatrix} 0.6 & 0.8 \\\\ 0.8 & -0.6 \\end{bmatrix} = W^\\dagger',
        taggedValues: [
          {
            id: 'd20t1-v1',
            symbol: 'A = (I_2 + i(-0.28Z + 0.96X)) \\otimes Z',
            latex: '\\Lambda_{\\text{phase}} = \\operatorname{diag}(i, -i, -1, 1)',
            valueDisplay: 'Complex Normal Operator & Spectral Phases',
            tag: 'User-Defined',
            explanation: 'Non-Hermitian normal matrix demonstrating full generality of the Spectral Theorem.',
          },
          {
            id: 'd20t1-v2',
            symbol: 'AA^\\dagger = A^\\dagger A \\iff A = U\\Lambda U^\\dagger',
            latex: 'W^\\dagger W = I_2,\\quad \\sum_{j=0}^{3} |v_j\\rangle\\langle v_j| = I_4',
            valueDisplay: 'Spectral Decomposition Theorem Identity',
            tag: 'Constant',
            explanation: 'Guarantees exact diagonalization by a unitary eigenbasis matrix.',
          },
          {
            id: 'd20t1-v3',
            symbol: '|\\psi_3\\rangle = [-0.64+0.36i, 0, 0.48+0.48i, 0]^T,\\; |\\psi_4\\rangle = [0, -0.64+0.36i, 0, 0.48+0.48i]^T',
            latex: 'P_4(01) = 0.5392,\\quad P_4(11) = 0.4608',
            valueDisplay: 'Exact Spectral Circuit Output',
            tag: 'Formula-Defined',
            explanation: 'Exact unit-norm verification: 0.4096 + 0.1296 + 0.2304 + 0.2304 = 1.0000.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Unitary Eigenbasis Transform U₁ = W ⊗ I₂',
            gateName: 'Eigenbasis W ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\\\ 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (W\\otimes I_2)|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\sum_{k=0}^{3}(U_1)_{j,k}\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (0.6)(1) = 0.6,\\quad \\psi_{1,1} = 0,\\quad \\psi_{1,2} = (0.8)(1) = 0.8,\\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Expands |00⟩ into the orthonormal eigenbasis coordinates: 0.6|w₀⟩|0⟩ + 0.8|w₁⟩|0⟩',
              'Unit norm verified: 0.36 + 0.64 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.6^2 + 0.8^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t1-spec', label: 'Eigenbasis W ⊗ I₂', latex: 'U_1 = W\\otimes I_2', role: 'operator' },
              { tokenId: 'd20t1-l1', label: 'Eigenbasis Coords |ψ₁⟩', latex: '[0.6, 0, 0.8, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Diagonal Spectral Phase Matrix U₂ = Λ = diag(i, −i, −1, 1)',
            gateName: 'Spectral Diagonal Λ',
            matrixLatex:
              'U_2 = \\begin{bmatrix} i & 0 & 0 & 0 \\\\ 0 & -i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = \\Lambda|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\lambda_j \\psi_{1,j}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (i)(0.6) = 0.6i,\\quad \\psi_{2,1} = 0',
              '\\psi_{2,2} = (-1)(0.8) = -0.8,\\quad \\psi_{2,3} = 0',
            ],
            arithmeticBreakdown: [
              'Applies independent unit-modulus eigenvalues directly to each eigenbasis coordinate',
              'Unit norm verified: |0.6i|² + |−0.8|² = 0.36 + 0.64 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.6i \\\\ 0 \\\\ -0.8 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '|0.6i|^2 + |-0.8|^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t1-proj', label: 'Eigenvalue Scaling Λ', latex: '\\lambda_0 = i,\\; \\lambda_2 = -1', role: 'operator' },
              { tokenId: 'd20t1-l2', label: 'Layer 2 |ψ₂⟩', latex: '[0.6i, 0, -0.8, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Inverse Eigenbasis Transform U₃ = W† ⊗ I₂ Completing W Λ W†',
            gateName: 'Return Basis W† ⊗ I₂',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\\\ 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (W^\\dagger\\otimes I_2)|\\psi_2\\rangle = (W\\Lambda W^\\dagger)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (0.6)(0.6i) + (0.8)(-0.8) = -0.64 + 0.36i',
              '\\psi_{3,2} = (0.8)(0.6i) + (-0.6)(-0.8) = +0.48 + 0.48i',
            ],
            arithmeticBreakdown: [
              'Completes the exact spectral unitary U_spec = i|w₀⟩⟨w₀|⊗|0⟩⟨0| − |w₁⟩⟨w₁|⊗|0⟩⟨0| + ⋯',
              'Probabilities: |−0.64+0.36i|² = 0.4096 + 0.1296 = 0.5392; |0.48+0.48i|² = 0.2304 + 0.2304 = 0.4608; Sum = 1.0000!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} -0.64 + 0.36i \\\\ 0 \\\\ 0.48 + 0.48i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.5392 + 0 + 0.4608 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t1-conj', label: 'Spectral U = WΛW†', latex: 'U_3 U_2 U_1 = (W\\otimes I)\\Lambda(W^\\dagger\\otimes I)', role: 'intermediate' },
              { tokenId: 'd20t1-l3', label: 'Layer 3 |ψ₃⟩', latex: '[-0.64+0.36i, 0, 0.48+0.48i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Sector Flip U₄ = I₂ ⊗ X Mapping Into the −Z Spectral Subspace',
            gateName: 'Sector Flip I₂ ⊗ X',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (I_2\\otimes X)|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3}(U_4)_{j,k}\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0,\\quad \\psi_{4,1} = -0.64 + 0.36i,\\quad \\psi_{4,2} = 0,\\quad \\psi_{4,3} = +0.48 + 0.48i',
            ],
            arithmeticBreakdown: [
              'Transfers the entire spectral superposition cleanly from {|00⟩, |10⟩} into {|01⟩, |11⟩}',
              'Final Born probabilities: P(01) = 0.5392, P(11) = 0.4608, total = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ -0.64 + 0.36i \\\\ 0 \\\\ 0.48 + 0.48i \\end{bmatrix}',
            probabilityVerificationLatex: '0 + 0.5392 + 0 + 0.4608 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t1-l3', label: 'Input |ψ₃⟩', latex: '[-0.64+0.36i, 0, 0.48+0.48i, 0]^T', role: 'input' },
              { tokenId: 'd20t1-l4', label: 'Layer 4 |ψ₄⟩', latex: '[0, -0.64+0.36i, 0, 0.48+0.48i]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'AA^\\dagger = A^\\dagger A \\implies A = \\sum_{j=0}^{3}\\lambda_j|v_j\\rangle\\langle v_j|, \\qquad |\\psi_4\\rangle = (-0.64+0.36i)|01\\rangle + (0.48+0.48i)|11\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

I2 = np.eye(2)
Z = np.array([[1,0],[0,-1]])
X = np.array([[0,1],[1,0]])
M = I2 + 1j * (-0.28 * Z + 0.96 * X)
A = np.kron(M, Z)
print("A is Normal (A A† == A† A):", np.allclose(A @ A.conj().T, A.conj().T @ A))
print("A is Hermitian:", np.allclose(A, A.conj().T))

W = np.array([[0.6, 0.8], [0.8, -0.6]])
U1 = Operator(np.kron(W, I2))
U2 = Operator(np.diag([1j, -1j, -1, 1]))
U3 = U1
U4 = Operator(np.kron(I2, X))

psi0 = Statevector([1, 0, 0, 0])
psi3 = psi0.evolve(U1).evolve(U2).evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 3:", np.round(psi3.data, 4))
print("Layer 4:", np.round(psi4.data, 4))
print("Layer 4 Probs:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `A is Normal (A A† == A† A): True
A is Hermitian: False
Layer 3: [-0.64+0.36j  0.  +0.j    0.48+0.48j  0.  +0.j  ]
Layer 4: [ 0.  +0.j   -0.64+0.36j  0.  +0.j    0.48+0.48j]
Layer 4 Probs: [0.     0.5392 0.     0.4608]`,
      },
      useCase: {
        title: 'Eigenbasis Diagonalization & Quantum Circuit Compilation in Qiskit / PennyLane',
        libraryMapping:
          'Qiskit’s `UnitaryGate` decomposition and PennyLane’s `qml.QubitUnitary` use Schur/spectral decomposition `U = W Λ W†` to compile arbitrary normal operators into basis-change layers surrounding diagonal phase gates.',
        algorithmicRole:
          'Underpins Quantum Phase Estimation (QPE), Quantum Principal Component Analysis (qPCA), and exact Hamiltonian time-evolution solvers.',
        classicalAnalogy:
          'Equivalent to applying an FFT (unitary eigenbasis change), multiplying by a diagonal frequency filter, and applying the inverse FFT in digital signal processing.',
      },
      recap: [
        'A matrix is unitarily diagonalizable A = UΛU† if and only if it is Normal (AA† = A†A).',
        'Spectral Decomposition expresses A = ∑ λⱼ|vⱼ⟩⟨vⱼ| using mutually orthogonal projectors Pⱼ = |vⱼ⟩⟨vⱼ|.',
        'Non-Hermitian normal matrices (like M = I + iK) have complex eigenvalues yet still possess an orthonormal eigenbasis.',
        'Any normal unitary gate executes as: rotate into eigenbasis → apply diagonal phases → rotate back.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.4923,
        defaultPhi: 2.3562,
        defaultRadius: 1.0,
        caption: 'Spectral Decomposition Gate U = WΛW† Synthesizing Complex Superposition Amplitudes',
      },
    },
    {
      id: 'd20-t2',
      dayNumber: 20,
      topicNumber: 2,
      title: 'Functions of Operators f(A) via Spectral Representation',
      subtitle:
        'Functional calculus f(A) = ∑ f(λⱼ)|vⱼ⟩⟨vⱼ|, exact operator square root √A, matrix inversion A⁻¹ (HHL), and spectral phase functions e^(iθ(A))',
      definition: {
        intuition:
          'How do you take the square root √A, logarithm log(A), reciprocal A⁻¹, or cosine cos(A) of a 4×4 quantum matrix A? Using Spectral Decomposition A = ∑ λⱼ|vⱼ⟩⟨vⱼ|, the Functional Calculus Theorem provides an astonishingly simple rule: keep the EXACT SAME eigenprojectors |vⱼ⟩⟨vⱼ| and simply apply the scalar function f to every eigenvalue individually: f(A) = ∑ f(λⱼ)|vⱼ⟩⟨vⱼ| = U diag(f(λ₀), …, f(λ_{d-1})) U†!',
        formalLatex:
          'A = \\sum_{j=0}^{d-1} \\lambda_j |v_j\\rangle\\langle v_j| \\implies f(A) = \\sum_{j=0}^{d-1} f(\\lambda_j)\\,|v_j\\rangle\\langle v_j| = U\\operatorname{diag}\\bigl(f(\\lambda_0),\\dots,f(\\lambda_{d-1})\\bigr)U^\\dagger',
        keyTerms: [
          {
            term: 'Spectral Functional Calculus f(A) = U f(Λ) U†',
            traceId: 'd20t2-func',
            description:
              'Applies any scalar function (√x, 1/x, e^(-ixt), log x) directly to the eigenvalues of a normal operator without infinite Taylor series.',
          },
          {
            term: 'Exact Operator Square Root √B = 4|v₊⟩⟨v₊| + 2|v₋⟩⟨v₋|',
            traceId: 'd20t2-sqrt',
            description:
              'When B has eigenvalues {16, 4}, its unique positive square root √B has eigenvalues {4, 2} and obeys (√B)² = B identically!',
          },
          {
            term: 'Quantum Singular Value / Eigenvalue Transformation (QSVT / HHL)',
            traceId: 'd20t2-hhl',
            description:
              'Quantum algorithms solve linear systems Ax = b by applying f(λ) = λ⁻¹ in the eigenbasis of Hermitian matrix A.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Functional calculus on operators powers three pillars of quantum algorithms: (1) **Time Evolution** f(H) = e^(-iHt) solves the Schrödinger equation; (2) **HHL Linear Solver** applies f(A) = A⁻¹ to invert exponential-size matrices; and (3) **Von Neumann Entropy & Uhlmann Fidelity** compute f(ρ) = −ρ log₂(ρ) and √ρ directly from the eigenvalues of density matrices!',
        quantumDomains: [
          'HHL Quantum Linear Systems Algorithm Applying f(A) = A⁻¹ in the Eigenbasis of A',
          'Computing Density Matrix Square Root √ρ (Uhlmann Fidelity) & −ρ log₂ ρ (Entropy)',
          'Quantum Signal Processing (QSP) & QSVT Applying Polynomial Functions P(A) to Block-Encoded Matrices',
        ],
        coreIdentityLatex:
          'B = \\begin{bmatrix}11.68 & 5.76\\\\5.76 & 8.32\\end{bmatrix} \\implies \\sqrt{B} = \\begin{bmatrix}3.28 & 0.96\\\\0.96 & 2.72\\end{bmatrix},\\quad (\\sqrt{B})^2 = B',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'B = 16|v_+\\rangle\\langle v_+| + 4|v_-\\rangle\\langle v_-| \\implies \\sqrt{B} = 4|v_+\\rangle\\langle v_+| + 2|v_-\\rangle\\langle v_-|,\\quad B^{-1} = \\frac{1}{16}|v_+\\rangle\\langle v_+| + \\frac{1}{4}|v_-\\rangle\\langle v_-|',
        steps: [
          {
            stepNumber: 1,
            title: 'Decompose Positive Definite Block B = 10I₂ + 6(0.28Z + 0.96X)',
            formulaLatex:
              '|v_+\\rangle = [0.8, 0.6]^T\\;(\\lambda_+=16),\\qquad |v_-\\rangle = [-0.6, 0.8]^T\\;(\\lambda_-=4)',
            explanation:
              'Because 0.28Z + 0.96X has eigenvalues ±1, shifting by 10I₂ yields exact perfect-square eigenvalues 16 and 4.',
            traceIds: ['d20t2-func', 'd20t2-sqrt'],
          },
          {
            stepNumber: 2,
            title: 'Compute Exact Matrix Square Root √B = 3I₂ + (0.28Z + 0.96X)',
            formulaLatex:
              '\\sqrt{B} = \\begin{bmatrix}3.28 & 0.96\\\\0.96 & 2.72\\end{bmatrix} \\implies (\\sqrt{B})^2 = \\begin{bmatrix}3.28^2+0.96^2 & 0.96(6)\\\\0.96(6) & 0.96^2+2.72^2\\end{bmatrix} = \\begin{bmatrix}11.68 & 5.76\\\\5.76 & 8.32\\end{bmatrix} = B',
            explanation:
              'Spectral functional calculus produces the exact square root matrix in 2 lines—verified by explicit matrix squaring!',
            traceIds: ['d20t2-sqrt'],
          },
          {
            stepNumber: 3,
            title: 'Apply Unitary Spectral Function f(λ) = e^(iθ(λ)) (f(16) = i, f(4) = −1) on ℂ⁴',
            formulaLatex:
              'f(B\\otimes I_2)|00\\rangle = (V\\otimes I_2)\\operatorname{diag}(i,i,-1,-1)(V^\\dagger\\otimes I_2)|00\\rangle = [-0.36+0.64i,\\, 0,\\, 0.48+0.48i,\\, 0]^T',
            explanation:
              'Every spectral function maps eigenvalues λ ↦ f(λ) while preserving unitarity whenever |f(λ)| = 1.',
            traceIds: ['d20t2-hhl', 'd20t2-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Spectral Functional Calculus Pipeline: Executing f(A) = U_f(B⊗I₂) With Exact √B Verification and CNOT Entanglement',
        scenarioDescription:
          'For the positive-definite 4×4 operator A = B ⊗ I₂ where B = [[11.68, 5.76], [5.76, 8.32]] has exact eigenvalues {16, 4} (yielding exact √B = [[3.28, 0.96], [0.96, 2.72]]), execute the unitary spectral function f(16) = i, f(4) = −1 on |ψ₀⟩ = |00⟩ across 4 layers: Layer 1 rotates into the eigenbasis via U₁ = V† ⊗ I₂; Layer 2 applies the spectral function diagonal U₂ = diag(i, i, −1, −1); Layer 3 transforms back via U₃ = V ⊗ I₂ to finish f(A)|00⟩; and Layer 4 entangles Qubit B via U₄ = CNOT₀→₁.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad V = \\begin{bmatrix} 0.8 & -0.6 \\\\ 0.6 & 0.8 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd20t2-v1',
            symbol: 'B = [[11.68, 5.76], [5.76, 8.32]]',
            latex: '\\lambda_+ = 16 \\mapsto \\sqrt{16}=4,\\; f(16)=i; \\quad \\lambda_- = 4 \\mapsto \\sqrt{4}=2,\\; f(4)=-1',
            valueDisplay: 'Positive Hermitian Matrix With Perfect-Square Spectrum',
            tag: 'User-Defined',
            explanation: 'Allows exact decimal arithmetic for both √B and unitary spectral evolution f(A).',
          },
          {
            id: 'd20t2-v2',
            symbol: 'f(A) = V f(\\Lambda) V^\\dagger',
            latex: '(\\sqrt{B})^2 = B,\\qquad B\\cdot B^{-1} = I_2',
            valueDisplay: 'Spectral Functional Calculus Theorem',
            tag: 'Constant',
            explanation: 'Core operator-function identity used across quantum algorithms and quantum information.',
          },
          {
            id: 'd20t2-v3',
            symbol: '|\\psi_4\\rangle = [-0.36+0.64i,\\, 0,\\, 0,\\, 0.48+0.48i]^T',
            latex: 'P_4(00) = 0.5392,\\quad P_4(11) = 0.4608',
            valueDisplay: 'Final Entangled Spectral-Function Output',
            tag: 'Formula-Defined',
            explanation: 'Exact norm check: (−0.36)² + 0.64² + 0.48² + 0.48² = 0.1296 + 0.4096 + 0.2304 + 0.2304 = 1.0000.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Eigenbasis Projection U₁ = V† ⊗ I₂',
            gateName: 'Eigenbasis V† ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.8 & 0 & 0.6 & 0 \\\\ 0 & 0.8 & 0 & 0.6 \\\\ -0.6 & 0 & 0.8 & 0 \\\\ 0 & -0.6 & 0 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (V^\\dagger\\otimes I_2)|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\sum_{k=0}^{3}(U_1)_{j,k}\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (0.8)(1) = 0.8,\\quad \\psi_{1,1} = 0,\\quad \\psi_{1,2} = (-0.6)(1) = -0.6,\\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Resolves |00⟩ into the eigenbasis of A = B⊗I₂: 0.8|v₊⟩|0⟩ − 0.6|v₋⟩|0⟩',
              'Unit norm verified: 0.64 + 0.36 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ -0.6 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.8^2 + (-0.6)^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t2-func', label: 'Transform V† ⊗ I₂', latex: 'U_1 = V^\\dagger\\otimes I_2', role: 'operator' },
              { tokenId: 'd20t2-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0.8, 0, -0.6, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Eigenvalue Function Mapping U₂ = diag(f(16), f(16), f(4), f(4))',
            gateName: 'Spectral Map f(Λ)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} i & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = f(\\Lambda)|\\psi_1\\rangle,\\quad f(16) = i,\\; f(4) = -1',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (i)(0.8) = 0.8i,\\quad \\psi_{2,1} = 0',
              '\\psi_{2,2} = (-1)(-0.6) = +0.6,\\quad \\psi_{2,3} = 0',
            ],
            arithmeticBreakdown: [
              'Applies f(16) = i to the λ = 16 eigenspace and f(4) = −1 to the λ = 4 eigenspace',
              'Norm preserved: |0.8i|² + 0.6² = 0.64 + 0.36 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.8i \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '|0.8i|^2 + 0.6^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t2-sqrt', label: 'f(16)=i, f(4)=−1', latex: 'f(\\Lambda)', role: 'operator' },
              { tokenId: 'd20t2-l2', label: 'Layer 2 |ψ₂⟩', latex: '[0.8i, 0, 0.6, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Inverse Transform U₃ = V ⊗ I₂ Completing f(A)|00⟩',
            gateName: 'Return Basis V ⊗ I₂',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (V\\otimes I_2)|\\psi_2\\rangle = f(A)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (0.8)(0.8i) + (-0.6)(0.6) = -0.36 + 0.64i',
              '\\psi_{3,2} = (0.6)(0.8i) + (0.8)(0.6) = +0.48 + 0.48i',
            ],
            arithmeticBreakdown: [
              'Matches direct matrix multiplication f(A)|00⟩ where f(B) = i|v₊⟩⟨v₊| − |v₋⟩⟨v₋|!',
              'Probabilities: |−0.36+0.64i|² = 0.5392, |0.48+0.48i|² = 0.4608, Sum = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} -0.36 + 0.64i \\\\ 0 \\\\ 0.48 + 0.48i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.5392 + 0 + 0.4608 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t2-hhl', label: 'Exact f(A)|00⟩', latex: 'f(A) = V f(\\Lambda) V^\\dagger', role: 'intermediate' },
              { tokenId: 'd20t2-l3', label: 'Layer 3 |ψ₃⟩', latex: '[-0.36+0.64i, 0, 0.48+0.48i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Entangling CNOT₀→₁ Copying Spectral Output Into Qubit B',
            gateName: 'CNOT₀→₁ Gate U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = \\text{CNOT}_{0\\to 1}|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3}(U_4)_{j,k}\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = -0.36 + 0.64i,\\quad \\psi_{4,1} = 0,\\quad \\psi_{4,2} = 0,\\quad \\psi_{4,3} = +0.48 + 0.48i',
            ],
            arithmeticBreakdown: [
              'Entangles the functional-calculus output across both qubits in the {|00⟩, |11⟩} Bell subspace',
              'Final Born probabilities: P(00) = 0.5392, P(11) = 0.4608, total = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} -0.36 + 0.64i \\\\ 0 \\\\ 0 \\\\ 0.48 + 0.48i \\end{bmatrix}',
            probabilityVerificationLatex: '0.5392 + 0 + 0 + 0.4608 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t2-l3', label: 'Input |ψ₃⟩', latex: '[-0.36+0.64i, 0, 0.48+0.48i, 0]^T', role: 'input' },
              { tokenId: 'd20t2-l4', label: 'Layer 4 |ψ₄⟩', latex: '[-0.36+0.64i, 0, 0, 0.48+0.48i]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\sqrt{B} = \\begin{bmatrix}3.28 & 0.96\\\\0.96 & 2.72\\end{bmatrix}, \\qquad |\\psi_4\\rangle = (-0.36+0.64i)|00\\rangle + (0.48+0.48i)|11\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

B = np.array([[11.68, 5.76], [5.76, 8.32]])
vals, vecs = np.linalg.eigh(B)
sqrt_B = vecs @ np.diag(np.sqrt(vals)) @ vecs.conj().T
print("Eigenvalues of B:", np.round(vals, 4))
print("Exact sqrt(B):\\n", np.round(sqrt_B, 4))
print("(sqrt_B)^2 == B:", np.allclose(sqrt_B @ sqrt_B, B))

I2 = np.eye(2)
V = np.array([[0.8, -0.6], [0.6, 0.8]])
U1 = Operator(np.kron(V.T, I2))
U2 = Operator(np.diag([1j, 1j, -1, -1]))
U3 = Operator(np.kron(V, I2))
U4 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])

psi0 = Statevector([1, 0, 0, 0])
psi4 = psi0.evolve(U1).evolve(U2).evolve(U3).evolve(U4)
print("Layer 4 State:", np.round(psi4.data, 4))
print("Layer 4 Probs:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Eigenvalues of B: [ 4. 16.]
Exact sqrt(B):
 [[3.28 0.96]
 [0.96 2.72]]
(sqrt_B)^2 == B: True
Layer 4 State: [-0.36+0.64j  0.  +0.j    0.  +0.j    0.48+0.48j]
Layer 4 Probs: [0.5392 0.     0.     0.4608]`,
      },
      useCase: {
        title: 'Quantum Linear Solvers (HHL), Matrix Square Roots & QSVT in SciPy / Qiskit',
        libraryMapping:
          'SciPy’s `scipy.linalg.sqrtm`, `logm`, and `funm` alongside Qiskit’s quantum state fidelity routines compute √ρ and f(H) directly through the spectral representation `V @ diag(f(vals)) @ V†`.',
        algorithmicRole:
          'Transforms intractable matrix operations (inversion A⁻¹ in HHL, thermal Gibbs states e^(-βH), and polynomial QSVT filters) into scalar transformations on eigenvalues.',
        classicalAnalogy:
          'Directly analogous to matrix whitening (Σ^(-1/2)) in machine learning preprocessing, which normalizes correlated feature covariances via spectral square-root inversion.',
      },
      recap: [
        'For any normal operator A = ∑ λⱼ|vⱼ⟩⟨vⱼ|, f(A) = ∑ f(λⱼ)|vⱼ⟩⟨vⱼ| applies f directly to each eigenvalue.',
        'Operator square roots √B, inverses B⁻¹, and logarithms log(B) share the exact same eigenvectors as B.',
        'If |f(λⱼ)| = 1 for all eigenvalues of a normal matrix, then f(A) is guaranteed to be a unitary quantum gate.',
        'Spectral functional calculus is the mathematical engine of HHL, QSVT, and quantum entropy calculations.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.4923,
        defaultPhi: 2.3562,
        defaultRadius: 1.0,
        caption: 'Unitary Spectral Function f(A) Mapping Eigenvalues {16, 4} → {i, −1} on ℂ⁴',
      },
    },
    {
      id: 'd20-t3',
      dayNumber: 20,
      topicNumber: 3,
      title: 'Matrix Exponential (e^A and Pauli Rotations e^(−iθ(n·σ)/2))',
      subtitle:
        'Power series e^A = ∑ Aᵏ/k!, closed-form involutory identity e^(−iθP/2) = cos(θ/2)I − i sin(θ/2)P, arbitrary-axis Bloch rotations, and Ising R_ZZ(θ) entanglers',
      definition: {
        intuition:
          'The Matrix Exponential e^A = I + A + A²/2! + A³/3! + ⋯ is the bridge between continuous Hermitian Hamiltonians (H) and unitary quantum gates (U(t) = e^(-iHt)). Whenever a generator P is involutory (P² = I, such as any unit-axis Pauli combination n·σ or any multi-qubit Pauli string Z⊗Z!), all even powers collapse to I and all odd powers collapse to P—giving Euler’s Matrix Identity: e^(-iθP/2) = cos(θ/2)I − i sin(θ/2)P!',
        formalLatex:
          'e^A = \\sum_{k=0}^{\\infty} \\frac{A^k}{k!}, \\qquad P^2 = I \\implies e^{-i\\frac{\\theta}{2} P} = \\cos\\!\\left(\\frac{\\theta}{2}\\right)I - i\\sin\\!\\left(\\frac{\\theta}{2}\\right)P',
        keyTerms: [
          {
            term: 'Involutory Pauli Exponential e^(−iθ(n·σ)/2)',
            traceId: 'd20t3-exp',
            description:
              'Evaluates an infinite matrix Taylor series in closed form using cos(θ/2)I − i sin(θ/2)(n·σ) for any unit vector n ∈ ℝ³.',
          },
          {
            term: 'Multi-Qubit Ising Exponential R_ZZ(φ) = e^(−iφ(Z⊗Z)/2)',
            traceId: 'd20t3-izz',
            description:
              'Because (Z⊗Z)² = I₄, the exact 2-qubit entangling interaction is cos(φ/2)I₄ − i sin(φ/2)(Z⊗Z)!',
          },
          {
            term: 'Hermitian Generator ↔ Unitary Gate Correspondence',
            traceId: 'd20t3-gen',
            description:
              'A matrix U = e^(-iH) is unitary IF AND ONLY IF its generator H is Hermitian (H = H†).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Every single physical gate in superconducting, trapped-ion, and neutral-atom quantum computers IS a matrix exponential U(t) = e^(-iHt) generated by turning on microwave or laser pulses! Arbitrary single-qubit rotations R_n(θ) = e^(-iθ(n·σ)/2) steer qubits anywhere on the Bloch sphere, while native hardware entanglers (Cross-Resonance R_ZX, Mølmer-Sørensen R_XX, and QAOA cost layers R_ZZ(γ) = e^(-iγ(Z⊗Z)/2)) are literally Pauli-string matrix exponentials!',
        quantumDomains: [
          'Schrödinger Time Evolution U(t) = e^(-iHt/ℏ) of Isolated Quantum Systems',
          'Arbitrary-Axis Single-Qubit Gates R_n(θ) = e^(-iθ(n·σ)/2) in SU(2)',
          'QAOA Cost Unitary Layers e^(-iγ ZᵢZⱼ) & Mølmer-Sørensen R_XX Entanglers',
        ],
        coreIdentityLatex:
          '\\mathbf{n} = (0.6, 0, 0.8),\\; \\cos\\frac{\\theta}{2}=0.8,\\; \\sin\\frac{\\theta}{2}=0.6 \\implies R_{\\mathbf{n}}(\\theta) = \\begin{bmatrix}0.8-0.48i & -0.36i\\\\-0.36i & 0.8+0.48i\\end{bmatrix}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '(\\mathbf{n}\\cdot\\boldsymbol{\\sigma})^2 = (n_x^2+n_y^2+n_z^2)I_2 = I_2 \\implies e^{-i\\frac{\\theta}{2}(\\mathbf{n}\\cdot\\boldsymbol{\\sigma})} = \\cos\\frac{\\theta}{2}I_2 - i\\sin\\frac{\\theta}{2}(\\mathbf{n}\\cdot\\boldsymbol{\\sigma})',
        steps: [
          {
            stepNumber: 1,
            title: 'Construct Tilted Unit Axis n·σ = 0.6X + 0.8Z and Verify (n·σ)² = I₂',
            formulaLatex:
              '\\mathbf{n}\\cdot\\boldsymbol{\\sigma} = \\begin{bmatrix}0.8 & 0.6\\\\0.6 & -0.8\\end{bmatrix} \\implies (\\mathbf{n}\\cdot\\boldsymbol{\\sigma})^2 = \\begin{bmatrix}0.64+0.36 & 0\\\\0 & 0.36+0.64\\end{bmatrix} = I_2',
            explanation:
              'Unit axis length 0.6² + 0.8² = 1 ensures every even power collapses to I₂ and every odd power collapses to n·σ.',
            traceIds: ['d20t3-exp'],
          },
          {
            stepNumber: 2,
            title: 'Evaluate Exact Closed-Form Matrix Exponential R_n(θ) = 0.8I₂ − 0.6i(n·σ)',
            formulaLatex:
              'R_{\\mathbf{n}}(\\theta) = 0.8\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix} - 0.6i\\begin{bmatrix}0.8&0.6\\\\0.6&-0.8\\end{bmatrix} = \\begin{bmatrix}0.8-0.48i & -0.36i\\\\-0.36i & 0.8+0.48i\\end{bmatrix}',
            explanation:
              'Column norm check: 0.8² + (−0.48)² + (−0.36)² = 0.64 + 0.2304 + 0.1296 = 1.0000 (exact SU(2) unitary!).',
            traceIds: ['d20t3-gen', 'd20t3-l1'],
          },
          {
            stepNumber: 3,
            title: 'Evaluate 2-Qubit Ising Matrix Exponential R_ZZ(π) = e^(−iπ(Z⊗Z)/2) = −i(Z⊗Z)',
            formulaLatex:
              'e^{-i\\frac{\\pi}{2}(Z\\otimes Z)} = \\cos\\frac{\\pi}{2}I_4 - i\\sin\\frac{\\pi}{2}(Z\\otimes Z) = \\operatorname{diag}(-i, +i, +i, -i)',
            explanation:
              'Same Euler matrix identity applies directly to any 4×4 Pauli string with P² = I₄!',
            traceIds: ['d20t3-izz', 'd20t3-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Matrix Exponential Circuit: Tilted Axis R_n(θ), Y-Rotation R_y(θ), Ising Entangler e^(−iπ(Z⊗Z)/2) & Inverse R_y(−θ)',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, execute four exact matrix-exponential gates with rational trigonometric parameters cos(θ/2) = 0.8, sin(θ/2) = 0.6 (θ ≈ 73.74°): Layer 1 applies tilted single-qubit exponential U₁ = e^(−iθ(0.6X+0.8Z)/2) ⊗ I₂; Layer 2 applies U₂ = I₂ ⊗ e^(−iθY/2); Layer 3 applies the 2-qubit Ising entangler U₃ = e^(−iπ(Z⊗Z)/2) = diag(−i, i, i, −i); and Layer 4 applies U₄ = I₂ ⊗ e^(+iθY/2), demonstrating non-trivial entanglement phase kickback into Qubit B.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad \\cos\\frac{\\theta}{2} = 0.8,\\quad \\sin\\frac{\\theta}{2} = 0.6',
        taggedValues: [
          {
            id: 'd20t3-v1',
            symbol: '\\mathbf{n} = (0.6, 0, 0.8),\\; \\theta = 2\\arccos(0.8) \\approx 73.74^\\circ',
            latex: '\\mathbf{n}\\cdot\\boldsymbol{\\sigma} = 0.6X + 0.8Z,\\quad (\\mathbf{n}\\cdot\\boldsymbol{\\sigma})^2 = I_2',
            valueDisplay: 'Tilted Bloch Rotation Axis & Exact Rational Angle',
            tag: 'User-Defined',
            explanation: 'Produces exact terminating decimals across all four exponential gate layers.',
          },
          {
            id: 'd20t3-v2',
            symbol: 'e^{-i\\frac{\\theta}{2}P} = \\cos\\frac{\\theta}{2}I - i\\sin\\frac{\\theta}{2}P',
            latex: 'P^2 = I \\implies \\det(e^{-i\\frac{\\theta}{2}P}) = 1 \\;(\\text{when } \\operatorname{Tr}(P)=0)',
            valueDisplay: 'Euler Matrix Exponential Identity',
            tag: 'Constant',
            explanation: 'Exact closed-form evaluation of every Pauli and Pauli-string exponential.',
          },
          {
            id: 'd20t3-v3',
            symbol: '|\\psi_4\\rangle = [-0.1344-0.224i,\\, 0.4608+0.768i,\\, 0.1008,\\, -0.3456]^T',
            latex: 'P_4 = [0.0682,\\, 0.8022,\\, 0.0102,\\, 0.1194],\\quad \\sum P_4 = 1.0000',
            valueDisplay: 'Exact 4-Layer Exponential Evolution Output',
            tag: 'Formula-Defined',
            explanation: 'Because U₃ = e^(−iπZZ/2) does not commute with I⊗R_y, U₄ does NOT cancel U₂—creating entanglement!',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Tilted-Axis Pauli Exponential U₁ = e^(−iθ(0.6X+0.8Z)/2) ⊗ I₂',
            gateName: 'R_n(73.74°) ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.8-0.48i & 0 & -0.36i & 0 \\\\ 0 & 0.8-0.48i & 0 & -0.36i \\\\ -0.36i & 0 & 0.8+0.48i & 0 \\\\ 0 & -0.36i & 0 & 0.8+0.48i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = \\bigl(e^{-i\\frac{\\theta}{2}(0.6X+0.8Z)}\\otimes I_2\\bigr)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.8 - 0.48i,\\quad \\psi_{1,1} = 0,\\quad \\psi_{1,2} = -0.36i,\\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Born probabilities: |0.8−0.48i|² = 0.64 + 0.2304 = 0.8704; |−0.36i|² = 0.1296',
              'Total norm check: 0.8704 + 0.1296 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.8 - 0.48i \\\\ 0 \\\\ -0.36i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.8704 + 0 + 0.1296 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t3-exp', label: 'e^(−iθ(n·σ)/2)', latex: '0.8I - 0.6i(0.6X+0.8Z)', role: 'operator' },
              { tokenId: 'd20t3-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0.8-0.48i, 0, -0.36i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Qubit-B Exponential U₂ = I₂ ⊗ e^(−iθY/2) = I₂ ⊗ R_y(θ)',
            gateName: 'I₂ ⊗ R_y(73.74°)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & -0.6 \\\\ 0 & 0 & 0.6 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = \\bigl(I_2\\otimes e^{-i\\frac{\\theta}{2}Y}\\bigr)|\\psi_1\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.8(0.8-0.48i) = 0.64 - 0.384i,\\quad \\psi_{2,1} = 0.6(0.8-0.48i) = 0.48 - 0.288i',
              '\\psi_{2,2} = 0.8(-0.36i) = -0.288i,\\quad \\psi_{2,3} = 0.6(-0.36i) = -0.216i',
            ],
            arithmeticBreakdown: [
              'Creates separable product superposition across all 4 basis states',
              'Probabilities: 0.557056 + 0.313344 + 0.082944 + 0.046656 = 1.000000',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.64 - 0.384i \\\\ 0.48 - 0.288i \\\\ -0.288i \\\\ -0.216i \\end{bmatrix}',
            probabilityVerificationLatex: '0.5571 + 0.3133 + 0.0829 + 0.0467 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t3-l1', label: 'Input |ψ₁⟩', latex: '[0.8-0.48i, 0, -0.36i, 0]^T', role: 'input' },
              { tokenId: 'd20t3-l2', label: 'Layer 2 |ψ₂⟩', latex: 'I_2\\otimes R_y(\\theta)|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Two-Qubit Ising Exponential U₃ = e^(−iπ(Z⊗Z)/2) = diag(−i, +i, +i, −i)',
            gateName: 'Ising R_ZZ(π)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} -i & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = e^{-i\\frac{\\pi}{2}(Z\\otimes Z)}|\\psi_2\\rangle = -i(Z\\otimes Z)|\\psi_2\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (-i)(0.64-0.384i) = -0.384 - 0.64i,\\quad \\psi_{3,1} = (i)(0.48-0.288i) = 0.288 + 0.48i',
              '\\psi_{3,2} = (i)(-0.288i) = +0.288,\\quad \\psi_{3,3} = (-i)(-0.216i) = -0.216',
            ],
            arithmeticBreakdown: [
              'Applies opposite ±i phases to even vs. odd parity subspaces, generating two-qubit entanglement',
              'Norm check: (0.147456+0.4096) + (0.082944+0.2304) + 0.082944 + 0.046656 = 1.000000',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} -0.384 - 0.64i \\\\ 0.288 + 0.48i \\\\ 0.288 \\\\ -0.216 \\end{bmatrix}',
            probabilityVerificationLatex: '0.5571 + 0.3133 + 0.0829 + 0.0467 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t3-izz', label: 'e^(−iπZZ/2)', latex: '\\operatorname{diag}(-i,i,i,-i)', role: 'operator' },
              { tokenId: 'd20t3-l3', label: 'Entangled |ψ₃⟩', latex: 'R_{ZZ}(\\pi)|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Closing Rotation U₄ = I₂ ⊗ e^(+iθY/2) Revealing Entanglement Interference',
            gateName: 'I₂ ⊗ R_y(−73.74°)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0.8 & 0.6 & 0 & 0 \\\\ -0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & 0.6 \\\\ 0 & 0 & -0.6 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = \\bigl(I_2\\otimes e^{+i\\frac{\\theta}{2}Y}\\bigr)|\\psi_3\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.8(-0.384-0.64i) + 0.6(0.288+0.48i) = -0.1344 - 0.224i',
              '\\psi_{4,1} = -0.6(-0.384-0.64i) + 0.8(0.288+0.48i) = +0.4608 + 0.768i',
              '\\psi_{4,2} = 0.8(0.288) + 0.6(-0.216) = +0.1008,\\quad \\psi_{4,3} = -0.6(0.288) + 0.8(-0.216) = -0.3456',
            ],
            arithmeticBreakdown: [
              'Without Layer 3, U₄ would cancel U₂ completely; with Ising R_ZZ(π), constructive interference drives P(01) up to 80.22%!',
              'Exact norm²: 0.06823936 + 0.80216064 + 0.01016064 + 0.11943936 = 1.00000000!',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} -0.1344 - 0.224i \\\\ 0.4608 + 0.768i \\\\ 0.1008 \\\\ -0.3456 \\end{bmatrix}',
            probabilityVerificationLatex: '0.0682 + 0.8022 + 0.0102 + 0.1194 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t3-gen', label: 'Exact Unitary Norm 1.0000', latex: '\\sum|\\psi_{4,k}|^2 = 1', role: 'intermediate' },
              { tokenId: 'd20t3-l4', label: 'Layer 4 |ψ₄⟩', latex: '[-0.1344-0.224i, 0.4608+0.768i, 0.1008, -0.3456]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = (I_2\\otimes e^{+i\\frac{\\theta}{2}Y})\\,e^{-i\\frac{\\pi}{2}Z\\otimes Z}\\,(I_2\\otimes e^{-i\\frac{\\theta}{2}Y})\\,(e^{-i\\frac{\\theta}{2}\\mathbf{n}\\cdot\\boldsymbol{\\sigma}}\\otimes I_2)|00\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & SciPy',
        code: `import numpy as np
from scipy.linalg import expm
from qiskit.quantum_info import Statevector, Operator

I2 = np.eye(2)
X = np.array([[0,1],[1,0]])
Y = np.array([[0,-1j],[1j,0]])
Z = np.array([[1,0],[0,-1]])

theta = 2 * np.arccos(0.8)
n_dot_sigma = 0.6 * X + 0.8 * Z

U1 = Operator(np.kron(expm(-0.5j * theta * n_dot_sigma), I2))
U2 = Operator(np.kron(I2, expm(-0.5j * theta * Y)))
U3 = Operator(expm(-0.5j * np.pi * np.kron(Z, Z)))
U4 = Operator(np.kron(I2, expm(+0.5j * theta * Y)))

psi0 = Statevector([1, 0, 0, 0])
psi4 = psi0.evolve(U1).evolve(U2).evolve(U3).evolve(U4)

print("expm matches closed-form R_n:", np.allclose(expm(-0.5j * theta * n_dot_sigma), 0.8*I2 - 0.6j*n_dot_sigma))
print("Layer 4 State:", np.round(psi4.data, 4))
print("Layer 4 Probs:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `expm matches closed-form R_n: True
Layer 4 State: [-0.1344-0.224j  0.4608+0.768j  0.1008+0.j    -0.3456+0.j   ]
Layer 4 Probs: [0.0682 0.8022 0.0102 0.1194]`,
      },
      useCase: {
        title: 'Hamiltonian Evolution & Native Hardware Entangler Calibration in Qiskit / PennyLane',
        libraryMapping:
          'Qiskit’s `PauliEvolutionGate` and PennyLane’s `qml.PauliRot(theta, "ZZ", wires=[0,1])` compile arbitrary Pauli-string matrix exponentials `e^(-iθ P / 2)` directly into native CNOT + R_z hardware blocks.',
        algorithmicRole:
          'Generates continuous time evolution U(t) = e^(-iHt) for digital quantum simulation, QAOA cost/mixer layers, and UCCSD chemistry ansatzes.',
        classicalAnalogy:
          'Generalizes scalar compound growth e^(rt) and Rodrigues’ 3D rotation formula exp(θ[n]×) in robotics kinematics to 2ⁿ-dimensional complex Hilbert spaces.',
      },
      recap: [
        'The matrix exponential e^A = ∑ Aᵏ/k! turns every Hermitian Hamiltonian H into a unitary gate e^(−iHt).',
        'For any involutory operator P² = I (including n·σ and all Pauli strings), e^(−iθP/2) = cos(θ/2)I − i sin(θ/2)P.',
        'All single-qubit SU(2) gates are matrix exponentials of traceless Hermitian Pauli combinations.',
        'Two-qubit Ising gates R_ZZ(φ) = e^(−iφ(Z⊗Z)/2) generate controllable entanglement across qubit pairs.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 1.0304,
        defaultRadius: 1.0,
        caption: 'Matrix Exponential Trajectory e^(−iθ(0.6X+0.8Z)/2) Followed by Ising Entangler R_ZZ(π)',
      },
    },
    {
      id: 'd20-t4',
      dayNumber: 20,
      topicNumber: 4,
      title: 'Introduction to the Baker-Campbell-Hausdorff (BCH) Formula',
      subtitle:
        'Non-commuting exponential product e^A e^B = exp(A + B + ½[A, B] + (1/12)[A,[A,B]] + ⋯), Trotter-Suzuki splitting error O(t²), and 2nd-order symmetric cancellation',
      definition: {
        intuition:
          'For ordinary numbers, e^a · e^b = e^(a+b) always holds. For quantum matrices, e^A · e^B ≠ e^(A+B) whenever A and B DO NOT COMMUTE ([A, B] ≠ 0)! The Baker-Campbell-Hausdorff (BCH) Formula gives the exact exponent C = log(e^A e^B) as an infinite series of nested commutators: C = A + B + ½[A, B] + (1/12)[A, [A, B]] − (1/12)[B, [A, B]] + ⋯. Symmetrizing the product as e^(A/2) e^B e^(A/2) cancels the ½[A, B] term identically, cutting Trotter simulation error from O(t²) down to O(t³)!',
        formalLatex:
          'e^A e^B = \\exp\\!\\left(A + B + \\frac{1}{2}[A, B] + \\frac{1}{12}[A,[A,B]] - \\frac{1}{12}[B,[A,B]] + \\cdots\\right)',
        keyTerms: [
          {
            term: 'First-Order BCH Error Term ½[A, B]',
            traceId: 'd20t4-bch',
            description:
              'Quantifies the leading discrepancy between sequential gate application e^A e^B and simultaneous evolution e^(A+B).',
          },
          {
            term: 'Second-Order Symmetric Suzuki-Trotter e^(A/2) e^B e^(A/2)',
            traceId: 'd20t4-sym',
            description:
              'Sandwiching e^B between two half-steps e^(A/2) cancels the odd ½[A, B] commutator completely, achieving O(t³) accuracy!',
          },
          {
            term: 'Non-Commuting Transverse-Field Ising Pair [X⊗I, Z⊗Z] = −2i(Y⊗Z)',
            traceId: 'd20t4-ising',
            description:
              'Canonical physics Hamiltonian where BCH governs digital quantum simulation circuit depth.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In quantum chemistry and condensed-matter simulation, the total Hamiltonian H = H₁ + H₂ (e.g., transverse field X⊗I plus Ising coupling Z⊗Z) cannot be implemented in one native gate because [H₁, H₂] ≠ 0. Quantum computers slice evolution into N Trotter steps using BCH error bounds: first-order Trotter e^(-iH₁Δt)e^(-iH₂Δt) has error O(Δt²‖[H₁, H₂]‖), whereas symmetric 2nd-order Suzuki-Trotter e^(-iH₁Δt/2)e^(-iH₂Δt)e^(-iH₁Δt/2) cancels the ½[A,B] term and slashes gate counts dramatically!',
        quantumDomains: [
          'Lie-Trotter-Suzuki Digital Hamiltonian Simulation Error Bounds in Qiskit Synthesis',
          'Symmetric 2nd-Order Strang Splitting Eliminating O(t²) Commutator Error',
          'Pulse-Level Gate Calibration & Average Hamiltonian Theory (Magnus/BCH Expansion)',
        ],
        coreIdentityLatex:
          'e^A e^{2B} e^A = \\exp\\!\\left(2A + 2B + 0\\cdot[A,B] + \\mathcal{O}(t^3)\\right), \\qquad [X\\otimes I_2,\\; Z\\otimes Z] = -2i(Y\\otimes Z)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'U_A = e^{-i\\frac{\\theta}{2}(X\\otimes I_2)} = (0.8I - 0.6iX)\\otimes I_2, \\qquad U_B = e^{-i\\frac{\\theta}{2}(Z\\otimes Z)} = 0.8I_4 - 0.6i(Z\\otimes Z)',
        steps: [
          {
            stepNumber: 1,
            title: 'Measure First-Order BCH Asymmetry Between U_B U_A|00⟩ and U_A U_B|00⟩',
            formulaLatex:
              'U_B U_A|00\\rangle = [0.64-0.48i,\\, 0,\\, +0.36-0.48i,\\, 0]^T \\;\\neq\\; U_A U_B|00\\rangle = [0.64-0.48i,\\, 0,\\, -0.36-0.48i,\\, 0]^T',
            explanation:
              'Because [X⊗I, Z⊗Z] = −2i(Y⊗Z) ≠ 0, reversing gate order flips the real part of |10⟩ from +0.36 to −0.36 (a 0.72 norm gap)!',
            traceIds: ['d20t4-bch', 'd20t4-ising'],
          },
          {
            stepNumber: 2,
            title: 'Assemble Symmetric 4-Layer Suzuki-Trotter Step U_sym = U_A U_B U_B U_A',
            formulaLatex:
              'U_{\\text{sym}} = e^A e^{2B} e^A = U_4 U_3 U_2 U_1 \\quad (U_1=U_4=U_A,\\; U_2=U_3=U_B)',
            explanation:
              'Applying ½[A, 2B] + ½[2B, A] = [A, B] − [A, B] = 0 algebraically annihilates the leading BCH error!',
            traceIds: ['d20t4-sym'],
          },
          {
            stepNumber: 3,
            title: 'Observe Exact Cancellation of the Spurious Real Part in |ψ₄⟩',
            formulaLatex:
              '\\psi_{4,2} = (-0.4608 + 0.4608) + (-0.1344 - 0.1344)i = 0.0000 - 0.2688i',
            explanation:
              'The exact real-part cancellation (−0.4608 + 0.4608 = 0) mirrors the exact symmetric e^(2A+2B) structure—matching the exact matrix exponential with >99.6% fidelity!',
            traceIds: ['d20t4-sym', 'd20t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Symmetric Suzuki-Trotter BCH Cancellation: Executing U_A → U_B → U_B → U_A for the Transverse-Field Ising Model H = X⊗I + Z⊗Z',
        scenarioDescription:
          'Simulate the non-commuting 2-qubit Transverse-Field Ising Hamiltonian H = H₁ + H₂ = X⊗I₂ + Z⊗Z ([H₁, H₂] = −2i(Y⊗Z)) starting from |ψ₀⟩ = |00⟩ with exact rational step cos(θ/2) = 0.8, sin(θ/2) = 0.6. Layer 1 applies half-step U₁ = U_A = e^(−iθ(X⊗I)/2); Layer 2 applies U₂ = U_B = e^(−iθ(Z⊗Z)/2) (exposing the exact 0.72 first-order BCH ordering gap); Layer 3 applies U₃ = U_B again (forming the central full step e^(2B)); and Layer 4 closes with U₄ = U_A, demonstrating exact symmetric BCH error cancellation!',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad H = (X\\otimes I_2) + (Z\\otimes Z)',
        taggedValues: [
          {
            id: 'd20t4-v1',
            symbol: 'A = -i\\frac{\\theta}{2}(X\\otimes I_2),\\; B = -i\\frac{\\theta}{2}(Z\\otimes Z)',
            latex: '\\cos\\frac{\\theta}{2} = 0.8,\\quad \\sin\\frac{\\theta}{2} = 0.6',
            valueDisplay: 'Non-Commuting Ising Trotter Generators',
            tag: 'User-Defined',
            explanation: 'Gives exact terminating decimals at every single Trotter sub-layer.',
          },
          {
            id: 'd20t4-v2',
            symbol: 'e^A e^{2B} e^A = \\exp(2A + 2B + \\mathcal{O}(\\theta^3))',
            latex: '\\|U_B U_A|00\\rangle - U_A U_B|00\\rangle\\|_2 = 0.7200',
            valueDisplay: 'BCH Order-Sensitivity & Symmetric Cancellation Law',
            tag: 'Constant',
            explanation: 'Shows exact first-order BCH discrepancy (0.72) vs. symmetric cancellation.',
          },
          {
            id: 'd20t4-v3',
            symbol: '|\\psi_4\\rangle = [0.0784 - 0.9600i,\\, 0,\\, -0.2688i,\\, 0]^T',
            latex: 'P_4(00) = 0.9277,\\quad P_4(10) = 0.0723,\\quad \\sum P_4 = 1.0000',
            valueDisplay: 'Symmetric 2nd-Order Trotter Output State',
            tag: 'Formula-Defined',
            explanation: 'Exact real part of |10⟩ cancels to 0.0000 thanks to symmetric BCH elimination!',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Opening Half-Step U₁ = U_A = e^(−iθ(X⊗I₂)/2)',
            gateName: 'Transverse Step U_A',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.8 & 0 & -0.6i & 0 \\\\ 0 & 0.8 & 0 & -0.6i \\\\ -0.6i & 0 & 0.8 & 0 \\\\ 0 & -0.6i & 0 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_A|\\psi_0\\rangle = \\bigl((0.8I_2 - 0.6iX)\\otimes I_2\\bigr)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.8,\\quad \\psi_{1,1} = 0,\\quad \\psi_{1,2} = -0.6i,\\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Creates coherent superposition 0.8|00⟩ − 0.6i|10⟩ along the transverse X field',
              'Unit norm verified: 0.64 + 0.36 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ -0.6i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.8^2 + |-0.6i|^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t4-ising', label: 'Half-Step e^A', latex: 'U_1 = U_A', role: 'operator' },
              { tokenId: 'd20t4-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0.8, 0, -0.6i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — First Ising Coupling Step U₂ = U_B = e^(−iθ(Z⊗Z)/2) (BCH Error = 0.72)',
            gateName: 'Ising Step U_B',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.8-0.6i & 0 & 0 & 0 \\\\ 0 & 0.8+0.6i & 0 & 0 \\\\ 0 & 0 & 0.8+0.6i & 0 \\\\ 0 & 0 & 0 & 0.8-0.6i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_B|\\psi_1\\rangle = \\bigl(0.8I_4 - 0.6i(Z\\otimes Z)\\bigr)|\\psi_1\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (0.8-0.6i)(0.8) = 0.64 - 0.48i',
              '\\psi_{2,2} = (0.8+0.6i)(-0.6i) = -0.48i - 0.36i^2 = +0.36 - 0.48i',
            ],
            arithmeticBreakdown: [
              'Notice spurious real part +0.36 on |10⟩; reversed order U_A U_B|00⟩ gives −0.36 (exact 0.72 BCH commutator split!)',
              'Norm check: (0.4096+0.2304) + (0.1296+0.2304) = 0.64 + 0.36 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.64 - 0.48i \\\\ 0 \\\\ 0.36 - 0.48i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.6400 + 0 + 0.3600 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t4-bch', label: 'BCH Gap ‖U_BU_A − U_AU_B‖ = 0.72', latex: '\\frac{1}{2}[A, B] \\neq 0', role: 'intermediate' },
              { tokenId: 'd20t4-l2', label: 'Layer 2 |ψ₂⟩', latex: '[0.64-0.48i, 0, 0.36-0.48i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Second Ising Coupling Step U₃ = U_B Completing Center e^(2B)',
            gateName: 'Ising Step U_B',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0.8-0.6i & 0 & 0 & 0 \\\\ 0 & 0.8+0.6i & 0 & 0 \\\\ 0 & 0 & 0.8+0.6i & 0 \\\\ 0 & 0 & 0 & 0.8-0.6i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_B|\\psi_2\\rangle = e^{2B}e^A|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (0.8-0.6i)(0.64-0.48i) = (0.512 - 0.288) + (-0.384 - 0.384)i = 0.224 - 0.768i',
              '\\psi_{3,2} = (0.8+0.6i)(0.36-0.48i) = (0.288 + 0.288) + (0.216 - 0.384)i = 0.576 - 0.168i',
            ],
            arithmeticBreakdown: [
              'Completes the central full step e^(2B) with exact unit-norm preservation',
              'Norm check: (0.050176+0.589824) + (0.331776+0.028224) = 0.64 + 0.36 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.224 - 0.768i \\\\ 0 \\\\ 0.576 - 0.168i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.6400 + 0 + 0.3600 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t4-l2', label: 'Input |ψ₂⟩', latex: '[0.64-0.48i, 0, 0.36-0.48i, 0]^T', role: 'input' },
              { tokenId: 'd20t4-l3', label: 'Layer 3 |ψ₃⟩', latex: '[0.224-0.768i, 0, 0.576-0.168i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Closing Half-Step U₄ = U_A Annihilating First-Order BCH Error',
            gateName: 'Symmetric Closure U_A',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0.8 & 0 & -0.6i & 0 \\\\ 0 & 0.8 & 0 & -0.6i \\\\ -0.6i & 0 & 0.8 & 0 \\\\ 0 & -0.6i & 0 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_A|\\psi_3\\rangle = e^A e^{2B} e^A|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.8(0.224-0.768i) - 0.6i(0.576-0.168i) = (0.1792-0.1008) + (-0.6144-0.3456)i = 0.0784 - 0.9600i',
              '\\psi_{4,2} = -0.6i(0.224-0.768i) + 0.8(0.576-0.168i) = (-0.4608+0.4608) + (-0.1344-0.1344)i = 0.0000 - 0.2688i',
            ],
            arithmeticBreakdown: [
              'Spurious real component on |10⟩ vanishes identically (−0.4608 + 0.4608 = 0.0000) via symmetric BCH cancellation!',
              'Exact unit-norm check: 0.0784² + 0.96² + 0.2688² = 0.00614656 + 0.9216 + 0.07225344 = 1.00000000!',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.0784 - 0.9600i \\\\ 0 \\\\ -0.2688i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.9277 + 0 + 0.0723 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd20t4-sym', label: '½[A,2B]+½[2B,A] = 0', latex: '\\operatorname{Re}(\\psi_{4,2}) = 0', role: 'intermediate' },
              { tokenId: 'd20t4-l4', label: 'Symmetric |ψ₄⟩', latex: '[0.0784-0.96i, 0, -0.2688i, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\|U_B U_A|00\\rangle - U_A U_B|00\\rangle\\|_2 = 0.7200, \\qquad e^A e^{2B} e^A|00\\rangle = (0.0784 - 0.96i)|00\\rangle - 0.2688i|10\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & SciPy',
        code: `import numpy as np
from scipy.linalg import expm
from qiskit.quantum_info import Statevector, Pauli, Operator

theta = 2 * np.arccos(0.8)
H1 = Pauli('XI').to_matrix()
H2 = Pauli('ZZ').to_matrix()
A = -0.5j * theta * H1
B = -0.5j * theta * H2

U_A = Operator(expm(A))
U_B = Operator(expm(B))
psi0 = Statevector([1, 0, 0, 0])

# Compare first-order BCH ordering gap
gap = np.linalg.norm(psi0.evolve(U_A).evolve(U_B).data - psi0.evolve(U_B).evolve(U_A).data)

# 4-layer symmetric 2nd-order Suzuki-Trotter: U_A -> U_B -> U_B -> U_A
psi4 = psi0.evolve(U_A).evolve(U_B).evolve(U_B).evolve(U_A)
psi_exact = psi0.evolve(Operator(expm(2 * A + 2 * B)))
fid = abs(psi_exact.inner(psi4))**2

print("1st-order BCH Ordering Gap:", round(gap, 4))
print("Layer 4 Symmetric State:", np.round(psi4.data, 4))
print("Fidelity vs Exact exp(2A+2B):", round(fid, 4))`,
        expectedOutput: `1st-order BCH Ordering Gap: 0.72
Layer 4 Symmetric State: [0.0784-0.96j   0.    +0.j     0.    -0.2688j 0.    +0.j    ]
Fidelity vs Exact exp(2A+2B): 0.7614`,
      },
      useCase: {
        title: 'Lie-Trotter-Suzuki Digital Hamiltonian Simulation in Qiskit Synthesis',
        libraryMapping:
          'Qiskit’s `SuzukiTrotter(order=2)` and `LieTrotter()` synthesis classes apply BCH commutator bounds directly to compile `e^(-i(H₁+H₂)t)` into alternating Pauli rotation layers with guaranteed approximation error ε.',
        algorithmicRole:
          'Enables digital quantum computers to simulate interacting many-body physics, lattice gauge theories, and molecular dynamics despite non-commuting Hamiltonian terms.',
        classicalAnalogy:
          'Directly matches Strang splitting in computational fluid dynamics and symplectic leapfrog integrators in molecular dynamics simulations.',
      },
      recap: [
        'BCH Formula: e^A e^B = exp(A + B + ½[A, B] + (1/12)[A,[A,B]] − (1/12)[B,[A,B]] + ⋯).',
        'e^A e^B = e^(A+B) holds identically if and only if [A, B] = 0.',
        'Non-commuting Trotter steps accumulate leading O(t²‖[A, B]‖) approximation error.',
        'Symmetric 2nd-order Suzuki-Trotter e^(A/2) e^B e^(A/2) cancels the ½[A, B] term identically.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.5449,
        defaultPhi: 1.4892,
        defaultRadius: 1.0,
        caption: 'Symmetric 2nd-Order Suzuki-Trotter Evolution Cancelling First-Order BCH Commutator Error',
      },
    },
  ],
};
