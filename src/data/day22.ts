import { DayModule } from '../types/syllabus';

export const day22Module: DayModule = {
  dayNumber: 22,
  phaseTitle: 'Phase 3: Advanced Linear Algebra & Hilbert Spaces (Days 17–24)',
  dayTheme:
    'Positive Semi-Definite Operators & Operator Square Roots, Polar Decomposition (A = UJ), Singular Value Decomposition (SVD) & Schmidt Decomposition for Entanglement',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 21 Verified): Audited all 4 topics of Day 21 (Tensor Product of Vectors, Kronecker Product of Matrices, Composite Quantum Systems ℋ_A ⊗ ℋ_B, and Separable vs. Entangled States / Bell States) against all 7 mandatory sections, 4×4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.',
  topics: [
    {
      id: 'd22-t1',
      dayNumber: 22,
      topicNumber: 1,
      title: 'Positive Semi-Definite Operators (A ≥ 0 and Square Root of Operators)',
      subtitle:
        'Quadratic positivity ⟨ψ|A|ψ⟩ ≥ 0 ∀|ψ⟩, non-negative real spectrum λⱼ ≥ 0, Gram factorization A = M†M, and unique positive square root √A = ∑ √λⱼ |vⱼ⟩⟨vⱼ|',
      definition: {
        intuition:
          'A Hermitian operator A is Positive Semi-Definite (written A ≥ 0) if its expectation value ⟨ψ|A|ψ⟩ is ALWAYS ≥ 0 for every state |ψ⟩ ∈ ℋ! Equivalently: (1) all eigenvalues of A are non-negative real numbers (λⱼ ≥ 0), (2) A can be factored as A = M†M for some matrix M, and (3) A possesses a UNIQUE positive semi-definite square root √A = ∑ √λⱼ |vⱼ⟩⟨vⱼ| satisfying (√A)² = A and √A ≥ 0! (If strictly λⱼ > 0, A is Positive Definite, A > 0.)',
        formalLatex:
          'A \\ge 0 \\iff A = A^\\dagger \\;\\text{ and }\\; \\langle\\psi|A|\\psi\\rangle \\ge 0 \\;\\forall|\\psi\\rangle \\iff \\lambda_j(A) \\ge 0 \\iff A = (\\sqrt{A})^\\dagger(\\sqrt{A})',
        keyTerms: [
          {
            term: 'Quadratic Positivity ⟨ψ|A|ψ⟩ ≥ 0 (Non-Negative Probabilities)',
            traceId: 'd22t1-psd',
            description:
              'Ensures density matrices ρ ≥ 0 and POVM measurement effects E_k ≥ 0 NEVER yield negative probabilities!',
          },
          {
            term: 'Unique Positive Square Root √A = ∑ √λⱼ |vⱼ⟩⟨vⱼ|',
            traceId: 'd22t1-sqrt',
            description:
              'Uniquely defined by taking the positive scalar square root of every non-negative eigenvalue λⱼ ≥ 0.',
          },
          {
            term: 'Semi-Definite Boundary Eigenvalue λ = 0',
            traceId: 'd22t1-zero',
            description:
              'Unlike strictly positive definite matrices (λ > 0), PSD operators allow zero eigenvalues (rank-deficient pure density matrices ρ = |ψ⟩⟨ψ|!).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Positive Semi-Definite (PSD) operators are the mathematical guardians of physical validity in quantum information: EVERY density matrix ρ must satisfy ρ ≥ 0 (so Born probabilities ⟨ψ|ρ|ψ⟩ ≥ 0); EVERY generalized POVM measurement operator E_k must satisfy E_k ≥ 0 (with Kraus operator M_k = √E_k!); and EVERY Choi matrix J(ℰ) of a physical noise channel must satisfy J(ℰ) ≥ 0 (Complete Positivity)!',
        quantumDomains: [
          'Density Matrix Positivity Axiom ρ ≥ 0 Guaranteeing Non-Negative Born Probabilities',
          'POVM Measurement Operators E_k = M_k†M_k ≥ 0 & Unique Square-Root Measurement √E_k',
          'Choi-Jamiołkowski Complete Positivity Verification J(ℰ) ≥ 0 for Quantum Noise Channels',
        ],
        coreIdentityLatex:
          'A = (W\\otimes I_2)\\operatorname{diag}(9, 4, 1, 0)(W\\otimes I_2) \\ge 0 \\implies \\sqrt{A} = (W\\otimes I_2)\\operatorname{diag}(3, 2, 1, 0)(W\\otimes I_2)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'A = \\begin{bmatrix}3.88 & 0 & 3.84 & 0\\\\0 & 1.44 & 0 & 1.92\\\\3.84 & 0 & 6.12 & 0\\\\0 & 1.92 & 0 & 2.56\\end{bmatrix}, \\qquad \\sqrt{A} = \\begin{bmatrix}1.72 & 0 & 0.96 & 0\\\\0 & 0.72 & 0 & 0.96\\\\0.96 & 0 & 2.28 & 0\\\\0 & 0.96 & 0 & 1.28\\end{bmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Exact Matrix Square (√A)² = A Across Both Sub-Blocks',
            formulaLatex:
              '\\text{Even block: } \\begin{bmatrix}1.72&0.96\\\\0.96&2.28\\end{bmatrix}^2 = \\begin{bmatrix}3.88&3.84\\\\3.84&6.12\\end{bmatrix}; \\quad \\text{Odd block: } \\begin{bmatrix}0.72&0.96\\\\0.96&1.28\\end{bmatrix}^2 = \\begin{bmatrix}1.44&1.92\\\\1.92&2.56\\end{bmatrix}',
            explanation:
              'Check 1.72² + 0.96² = 2.9584 + 0.9216 = 3.88 and 0.96² + 2.28² = 0.9216 + 5.1984 = 6.12—exact identity!',
            traceIds: ['d22t1-sqrt'],
          },
          {
            stepNumber: 2,
            title: 'Verify Exact Non-Negative Spectrum Spec(A) = {9, 4, 1, 0} and Spec(√A) = {3, 2, 1, 0}',
            formulaLatex:
              '\\operatorname{Tr}(A) = 3.88+1.44+6.12+2.56 = 14 = 9+4+1+0, \\qquad \\det(A) = 9\\cdot 4\\cdot 1\\cdot 0 = 0',
            explanation:
              'Presence of λ₃ = 0 makes A strictly Positive Semi-Definite (rank 3, singular yet ≥ 0 everywhere).',
            traceIds: ['d22t1-psd', 'd22t1-zero'],
          },
          {
            stepNumber: 3,
            title: 'Audit Expectation Values ⟨ψ_m|A|ψ_m⟩ = ‖√A|ψ_m⟩‖² ≥ 0 Across All 4 Eigenspaces',
            formulaLatex:
              '\\langle A\\rangle_0 = 3.88 \\xrightarrow{U_1} 9.00 \\xrightarrow{U_2} 4.00 \\xrightarrow{U_3} 0.00 \\xrightarrow{U_4} 1.00',
            explanation:
              'Every expectation equals the squared norm ‖√A|ψ_m⟩‖² ≥ 0, hitting the exact zero lower bound at Layer 3!',
            traceIds: ['d22t1-psd', 'd22t1-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer PSD Spectrum & Square-Root Audit: Verifying ⟨ψ_m|A|ψ_m⟩ = ‖√A|ψ_m⟩‖² ∈ {9, 4, 0, 1} on Rank-3 Positive Semi-Definite Operator A',
        scenarioDescription:
          'Given the rank-3 Positive Semi-Definite 4×4 operator A = (W⊗I₂)diag(9, 4, 1, 0)(W⊗I₂) (W = [[0.6,0.8],[0.8,−0.6]]) with unique PSD square root √A = (W⊗I₂)diag(3, 2, 1, 0)(W⊗I₂), start from |ψ₀⟩ = |00⟩ (⟨A⟩₀ = 3.88 ≥ 0) and steer through all 4 eigenstates across 4 unitary layers: Layer 1 U₁ = W⊗I₂ hits λ = 9; Layer 2 U₂ = I₂⊗X hits λ = 4; Layer 3 U₃ = (iY)⊗I₂ hits the PSD kernel λ = 0 (√A|ψ₃⟩ = 0); and Layer 4 U₄ = I₂⊗X hits λ = 1!',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad \\langle\\psi_0|A|\\psi_0\\rangle = \\|\\sqrt{A}|\\psi_0\\rangle\\|_2^2 = 1.72^2 + 0.96^2 = 3.88 \\ge 0',
        taggedValues: [
          {
            id: 'd22t1-v1',
            symbol: 'A = (W\\otimes I_2)\\operatorname{diag}(9,4,1,0)(W\\otimes I_2)',
            latex: '\\sqrt{A} = (W\\otimes I_2)\\operatorname{diag}(3,2,1,0)(W\\otimes I_2)',
            valueDisplay: 'Rank-3 4×4 PSD Operator & Unique Square Root',
            tag: 'User-Defined',
            explanation: 'Non-diagonal PSD matrix with exact integer eigenvalues {9, 4, 1, 0} and rational √A.',
          },
          {
            id: 'd22t1-v2',
            symbol: '\\langle\\psi|A|\\psi\\rangle = \\|\\sqrt{A}|\\psi\\rangle\\|_2^2 \\ge 0',
            latex: 'A \\ge 0 \\iff \\lambda_j(A) \\ge 0 \\;\\forall j',
            valueDisplay: 'PSD Quadratic Positivity & Norm-Square Identity',
            tag: 'Constant',
            explanation: 'Proves instantaneously why every PSD expectation value is non-negative.',
          },
          {
            id: 'd22t1-v3',
            symbol: '\\langle A\\rangle_m : 3.88 \\to 9.00 \\to 4.00 \\to 0.00 \\to 1.00',
            latex: '\\|\\sqrt{A}|\\psi_m\\rangle\\|_2 : 1.9698 \\to 3.00 \\to 2.00 \\to 0.00 \\to 1.00',
            valueDisplay: 'Exact Non-Negative Spectrum & Square-Root Norms',
            tag: 'Formula-Defined',
            explanation: 'Every layer confirms exact equality between ⟨ψ|A|ψ⟩ and ‖√A|ψ⟩‖².',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Eigenbasis Transform U₁ = W ⊗ I₂ Reaching Maximum Eigenvalue λ = 9',
            gateName: 'W ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\\\ 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle,\\quad \\langle\\psi_1|A|\\psi_1\\rangle = \\|\\sqrt{A}|\\psi_1\\rangle\\|_2^2',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [0.6, 0, 0.8, 0]^T,\\quad (\\sqrt{A}|\\psi_1\\rangle)_0 = 1.72(0.6)+0.96(0.8) = 1.80 = 3(0.6)',
              '(\\sqrt{A}|\\psi_1\\rangle)_2 = 0.96(0.6)+2.28(0.8) = 2.40 = 3(0.8) \\implies \\|\\sqrt{A}|\\psi_1\\rangle\\|_2^2 = 1.8^2+2.4^2 = 9.00',
            ],
            arithmeticBreakdown: [
              'Exact square-root eigen-equation √A|ψ₁⟩ = 3|ψ₁⟩ yields ⟨ψ₁|A|ψ₁⟩ = 3² = 9.00 ≥ 0',
              'Unit state norm verified: 0.36 + 0.64 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{bmatrix}, \\quad \\langle A\\rangle_1 = 9.00,\\; \\|\\sqrt{A}|\\psi_1\\rangle\\| = 3.00',
            probabilityVerificationLatex: '0.6^2 + 0.8^2 = 1.00',
            traceTokens: [
              { tokenId: 'd22t1-sqrt', label: '√A|ψ₁⟩ = 3|ψ₁⟩', latex: '\\|\\sqrt{A}|\\psi_1\\rangle\\|^2 = 9', role: 'intermediate' },
              { tokenId: 'd22t1-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0.6, 0, 0.8, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Register Flip U₂ = I₂ ⊗ X Entering λ = 4 Eigenspace (√4 = 2)',
            gateName: 'I₂ ⊗ X',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad \\langle\\psi_2|A|\\psi_2\\rangle = \\|\\sqrt{A}|\\psi_2\\rangle\\|_2^2',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = [0, 0.6, 0, 0.8]^T,\\quad (\\sqrt{A}|\\psi_2\\rangle)_1 = 0.72(0.6)+0.96(0.8) = 1.20 = 2(0.6)',
              '(\\sqrt{A}|\\psi_2\\rangle)_3 = 0.96(0.6)+1.28(0.8) = 1.60 = 2(0.8) \\implies \\langle A\\rangle_2 = 1.2^2+1.6^2 = 4.00',
            ],
            arithmeticBreakdown: [
              '√A scales |ψ₂⟩ by exact factor 2.00, giving PSD expectation 2² = 4.00',
              'Unit norm verified: 0.36 + 0.64 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0 \\\\ 0.6 \\\\ 0 \\\\ 0.8 \\end{bmatrix}, \\quad \\langle A\\rangle_2 = 4.00,\\; \\|\\sqrt{A}|\\psi_2\\rangle\\| = 2.00',
            probabilityVerificationLatex: '0.6^2 + 0.8^2 = 1.00',
            traceTokens: [
              { tokenId: 'd22t1-l1', label: 'Input |ψ₁⟩', latex: '[0.6, 0, 0.8, 0]^T', role: 'input' },
              { tokenId: 'd22t1-l2', label: 'Layer 2 |ψ₂⟩', latex: '[0, 0.6, 0, 0.8]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Orthogonal Turn U₃ = (iY) ⊗ I₂ Entering Exact PSD Kernel λ = 0',
            gateName: '(iY) ⊗ I₂',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle,\\quad \\sqrt{A}|\\psi_3\\rangle = \\mathbf{0} \\implies \\langle\\psi_3|A|\\psi_3\\rangle = 0',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = [0, -0.8, 0, 0.6]^T',
              '(\\sqrt{A}|\\psi_3\\rangle)_1 = 0.72(-0.8)+0.96(0.6) = -0.576+0.576 = 0,\\quad (\\sqrt{A}|\\psi_3\\rangle)_3 = 0.96(-0.8)+1.28(0.6) = 0',
            ],
            arithmeticBreakdown: [
              'Annihilated completely by both √A and A, confirming A is Positive Semi-Definite (minimum = 0, never negative!)',
              'Unit norm verified: (−0.8)² + 0.6² = 1.00',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ -0.8 \\\\ 0 \\\\ 0.6 \\end{bmatrix}, \\quad \\langle A\\rangle_3 = 0.00 \\text{ (PSD Kernel)}',
            probabilityVerificationLatex: '(-0.8)^2 + 0.6^2 = 1.00',
            traceTokens: [
              { tokenId: 'd22t1-zero', label: 'PSD Kernel λ = 0', latex: '\\sqrt{A}|\\psi_3\\rangle = 0', role: 'intermediate' },
              { tokenId: 'd22t1-l3', label: 'Layer 3 |ψ₃⟩', latex: '[0, -0.8, 0, 0.6]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Register Flip U₄ = I₂ ⊗ X Entering Fourth Eigenspace λ = 1 (√1 = 1)',
            gateName: 'I₂ ⊗ X',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\quad \\sqrt{A}|\\psi_4\\rangle = 1\\cdot|\\psi_4\\rangle',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = [-0.8, 0, 0.6, 0]^T',
              '(\\sqrt{A}|\\psi_4\\rangle)_0 = 1.72(-0.8)+0.96(0.6) = -1.376+0.576 = -0.8,\\quad (\\sqrt{A}|\\psi_4\\rangle)_2 = 0.96(-0.8)+2.28(0.6) = +0.6',
            ],
            arithmeticBreakdown: [
              'Exact fixed point of √A with ⟨A⟩₄ = 1.00, completing all four eigenvalues {9, 4, 0, 1} ≥ 0',
              'Unit norm verified: (−0.8)² + 0.6² = 1.00',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} -0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix}, \\quad \\langle A\\rangle_4 = 1.00,\\; \\|\\sqrt{A}|\\psi_4\\rangle\\| = 1.00',
            probabilityVerificationLatex: '(-0.8)^2 + 0.6^2 = 1.00',
            traceTokens: [
              { tokenId: 'd22t1-psd', label: 'All ⟨A⟩_m ∈ {9,4,0,1} ≥ 0', latex: 'A \\ge 0', role: 'intermediate' },
              { tokenId: 'd22t1-l4', label: 'Layer 4 |ψ₄⟩', latex: '[-0.8, 0, 0.6, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'A = (\\sqrt{A})^2 \\ge 0,\\quad \\operatorname{Spec}(A) = \\{9, 4, 1, 0\\},\\quad \\operatorname{Spec}(\\sqrt{A}) = \\{3, 2, 1, 0\\}',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

W = np.array([[0.6, 0.8], [0.8, -0.6]])
WI = np.kron(W, np.eye(2))
A = WI @ np.diag([9, 4, 1, 0]) @ WI
sqrt_A = WI @ np.diag([3, 2, 1, 0]) @ WI

print("A >= 0 (min eig >= 0):", np.min(np.linalg.eigvalsh(A)) >= -1e-12)
print("(sqrt_A)^2 == A:", np.allclose(sqrt_A @ sqrt_A, A))

psi0 = Statevector([1, 0, 0, 0])
U1 = Operator(WI)
U2 = Operator(np.kron(np.eye(2), [[0,1],[1,0]]))
U3 = Operator(np.kron([[0,-1],[1,0]], np.eye(2)))
U4 = U2

states = [psi0]
for U in [U1, U2, U3, U4]:
    states.append(states[-1].evolve(U))

exp_A = [round(s.expectation_value(Operator(A)).real, 4) for s in states]
norm_sqA = [round(np.linalg.norm(sqrt_A @ s.data)**2, 4) for s in states]
print("<psi_m|A|psi_m>:", exp_A)
print("||sqrt(A)|psi_m>||^2:", norm_sqA)`,
        expectedOutput: `A >= 0 (min eig >= 0): True
(sqrt_A)^2 == A: True
<psi_m|A|psi_m>: [3.88, 9.0, 4.0, 0.0, 1.0]
||sqrt(A)|psi_m>||^2: [3.88, 9.0, 4.0, 0.0, 1.0]`,
      },
      useCase: {
        title: 'POVM Square-Root Measurements & Density Matrix Validity Checks in Qiskit',
        libraryMapping:
          'Qiskit’s `DensityMatrix.is_valid()` verifies `ρ = ρ†`, `Tr(ρ) = 1`, and `min(eigvalsh(ρ)) ≥ 0` (PSD condition), while `POVM` implementations construct Kraus measurement operators via `M_k = √E_k`.',
        algorithmicRole:
          'Enforces physical non-negativity of quantum probabilities, enables Uhlmann fidelity `Tr√(√ρ σ √ρ)`, and defines Semi-Definite Programs (SDPs) for entanglement witnesses.',
        classicalAnalogy:
          'Directly corresponds to positive semi-definite covariance and kernel (Gram) matrices K_{ij} = ⟨φ(xᵢ), φ(xⱼ)⟩ in Support Vector Machines and Gaussian Processes.',
      },
      recap: [
        'A Hermitian matrix A is Positive Semi-Definite (A ≥ 0) iff ⟨ψ|A|ψ⟩ ≥ 0 for all |ψ⟩ iff all λⱼ ≥ 0.',
        'Every PSD operator has a unique PSD square root √A = ∑ √λⱼ |vⱼ⟩⟨vⱼ| satisfying (√A)² = A.',
        'For any matrix M, M†M ≥ 0 is ALWAYS positive semi-definite with ⟨ψ|M†M|ψ⟩ = ‖M|ψ⟩‖² ≥ 0.',
        'Density matrices, POVM effects, and physical Choi matrices are all strictly PSD operators.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 3.1416,
        defaultRadius: 1.0,
        caption: 'PSD Operator Spectrum {9, 4, 1, 0} Verified via Exact Square-Root Norms ‖√A|ψ⟩‖²',
      },
    },
    {
      id: 'd22-t2',
      dayNumber: 22,
      topicNumber: 2,
      title: 'Polar Decomposition (A = UJ)',
      subtitle:
        'Matrix generalization of z = e^(iθ) r: separating any operator A into a unique PSD stretch J = √(A†A) followed by a unitary rotation U, and Kraus-operator quantum measurements',
      definition: {
        intuition:
          'Every complex number z splits into a pure rotation times a non-negative stretch: z = e^(iθ) · |z|. Polar Decomposition generalizes this exact geometry to ANY square matrix A ∈ ℂ^(d×d): A = U J, where J = √(A†A) ≥ 0 is a unique Positive Semi-Definite "stretch" matrix (stretching along orthogonal axes with zero rotation) and U is a Unitary "rotation" matrix (rotating rigidly with zero stretching)! (Similarly, right polar decomposition writes A = K U with K = √(AA†).)',
        formalLatex:
          'A = U J \\quad (\\text{Left Polar}), \\qquad J = \\sqrt{A^\\dagger A} \\ge 0, \\qquad U^\\dagger U = I_d, \\qquad \\|A|\\psi\\rangle\\|_2 = \\|J|\\psi\\rangle\\|_2',
        keyTerms: [
          {
            term: 'Unique PSD Stretch Factor J = √(A†A) ≥ 0',
            traceId: 'd22t2-j',
            description:
              'Uniquely determined for every matrix A; carries 100% of the norm scaling (‖Aψ‖ = ‖Jψ‖) and all measurement probabilities.',
          },
          {
            term: 'Unitary Rotation Factor U (U†U = I)',
            traceId: 'd22t2-u',
            description:
              'Unique whenever A is invertible; captures pure coherent feedback/post-measurement rotation after the POVM stretch J.',
          },
          {
            term: 'Physical Kraus Measurement Split M_k = U_k √E_k',
            traceId: 'd22t2-kraus',
            description:
              'Every general quantum measurement Kraus operator M_k decomposes via Polar Decomposition into minimal-disturbance measurement √E_k followed by unitary feedback U_k!',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Polar Decomposition is fundamental to Quantum Measurement Theory and Quantum Error Correction! Every POVM outcome E_k = M_k†M_k defines the unique minimally disturbing measurement operator J_k = √E_k; any real laboratory detector M_k differs from √E_k ONLY by a unitary post-measurement feedback gate U_k (M_k = U_k √E_k)! Polar decomposition also proves Uhlmann’s Theorem for quantum fidelity (F(ρ, σ) = max_U |Tr(U√ρ√σ)| = Tr√(√ρ σ √ρ))!',
        quantumDomains: [
          'Decomposing General Kraus Measurement Operators M_k = U_k √E_k (POVM + Feedback)',
          'Proof of Uhlmann’s Fidelity Theorem & Optimal Unitary State Alignment',
          'Nearest-Unitary Projection (Löwdin Symmetric Orthogonalization) in Quantum Chemistry',
        ],
        coreIdentityLatex:
          'A = U_{\\text{pol}} J, \\qquad J = \\begin{bmatrix}3.56 & 1.92\\\\1.92 & 2.44\\end{bmatrix} \\otimes I_2,\\quad U_{\\text{pol}} = (S\\otimes X)\\,\\text{CNOT}_{0\\to 1}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'A^\\dagger A = J^\\dagger U_{\\text{pol}}^\\dagger U_{\\text{pol}} J = J^2 \\implies J = \\sqrt{A^\\dagger A}, \\qquad U_{\\text{pol}} = A J^{-1}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify PSD Stretch Eigenvalues {5, 1} of J = J_A ⊗ I₂',
            formulaLatex:
              'J_A = \\begin{bmatrix}3.56 & 1.92\\\\1.92 & 2.44\\end{bmatrix} = Q\\operatorname{diag}(5, 1)Q^T \\implies J_A\\begin{bmatrix}0.8\\\\0.6\\end{bmatrix} = \\begin{bmatrix}4.0\\\\3.0\\end{bmatrix} = 5\\begin{bmatrix}0.8\\\\0.6\\end{bmatrix}',
            explanation:
              'On input |ψ₀⟩ = [0.8, 0, 0.6, 0]ᵀ, the PSD stretch J multiplies length by exact factor 5.0 with zero rotation!',
            traceIds: ['d22t2-j'],
          },
          {
            stepNumber: 2,
            title: 'Factor Unitary Rotation U_pol = (S⊗I₂)(I₂⊗X)CNOT₀→₁ Across Layers 1–3',
            formulaLatex:
              'U_{\\text{pol}}|0.8, 0, 0.6, 0\\rangle = [0,\\, 0.8,\\, 0.6i,\\, 0]^T \\implies A|\\psi_0\\rangle = U_{\\text{pol}}(5|\\psi_0\\rangle) = [0,\\, 4.0,\\, 3.0i,\\, 0]^T',
            explanation:
              'Notice ‖A|ψ₀⟩‖₂ = √(4.0² + 3.0²) = 5.0 = ‖J|ψ₀⟩‖₂: the unitary factor U_pol preserves the exact stretched norm!',
            traceIds: ['d22t2-u', 'd22t2-l3'],
          },
          {
            stepNumber: 3,
            title: 'Apply Post-Polar Parity Feedback Layer U₄ = Z ⊗ Z',
            formulaLatex:
              '|\\psi_4\\rangle = (Z\\otimes Z)|\\psi_3\\rangle = [0, -0.8, -0.6i, 0]^T',
            explanation:
              'Adding any unitary gate U₄ on the left only updates the polar unitary factor (U_pol ↦ U₄U_pol) while leaving J = √(A†A) 100% unchanged!',
            traceIds: ['d22t2-kraus', 'd22t2-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Polar Decomposition Synthesis: Executing Stretch J = √(A†A) & Unitary Rotation U_pol = (S⊗X)CNOT₀→₁ on |ψ₀⟩ = [0.8, 0, 0.6, 0]ᵀ',
        scenarioDescription:
          'Consider the non-normal, invertible 4×4 matrix A = U_pol J whose unique PSD stretch factor is J = [[3.56, 1.92], [1.92, 2.44]] ⊗ I₂ (eigenvalues {5, 5, 1, 1}) and whose unitary polar factor is U_pol = (S⊗I₂)(I₂⊗X)CNOT₀→₁. Acting on stretch eigenstate |ψ₀⟩ = [0.8, 0, 0.6, 0]ᵀ (where J|ψ₀⟩ = 5|ψ₀⟩), trace the unitary rotation factor through Layers 1–3 (U₁ = CNOT₀→₁, U₂ = I₂⊗X, U₃ = S⊗I₂ to recover A|ψ₀⟩/5 = [0, 0.8, 0.6i, 0]ᵀ) and apply a post-polar unitary gauge Layer 4 U₄ = Z⊗Z showing J = √((U₄A)†(U₄A)) stays invariant!',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix}, \\qquad J|\\psi_0\\rangle = 5|\\psi_0\\rangle = \\begin{bmatrix} 4.0 \\\\ 0 \\\\ 3.0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd22t2-v1',
            symbol: 'J = [[3.56, 1.92], [1.92, 2.44]] \\otimes I_2',
            latex: '\\operatorname{Spec}(J) = \\{5, 5, 1, 1\\} > 0',
            valueDisplay: 'Unique Positive Definite Stretch Matrix J',
            tag: 'User-Defined',
            explanation: 'Non-diagonal real symmetric stretch matrix with exact integer eigenvalues 5 and 1.',
          },
          {
            id: 'd22t2-v2',
            symbol: 'A = U_{\\text{pol}} J \\iff J = \\sqrt{A^\\dagger A},\\; U_{\\text{pol}} = A J^{-1}',
            latex: '\\|A|\\psi\\rangle\\|_2 = \\|J|\\psi\\rangle\\|_2',
            valueDisplay: 'Left Polar Decomposition & Norm Invariance Theorem',
            tag: 'Constant',
            explanation: 'Separates every invertible operator uniquely into pure stretch followed by pure unitary rotation.',
          },
          {
            id: 'd22t2-v3',
            symbol: 'A|\\psi_0\\rangle = [0,\\, 4.0,\\, 3.0i,\\, 0]^T,\\quad |\\psi_4\\rangle = [0,\\, -0.8,\\, -0.6i,\\, 0]^T',
            latex: '\\|A|\\psi_0\\rangle\\|_2 = 5.0000,\\quad P_4(01) = 0.64,\\; P_4(10) = 0.36',
            valueDisplay: 'Exact Polar Action & Normalized Statevector',
            tag: 'Formula-Defined',
            explanation: 'Matches SciPy `scipy.linalg.polar(A)` to 15 decimal places.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — First Polar Rotation Sub-Gate U₁ = CNOT₀→₁',
            gateName: 'CNOT₀→₁ Gate U₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle,\\quad U_1(J|\\psi_0\\rangle) = 5|\\psi_1\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.8,\\quad \\psi_{1,1} = 0,\\quad \\psi_{1,2} = 0,\\quad \\psi_{1,3} = 0.6',
              'U_1 J|\\psi_0\\rangle = [4.0, 0, 0, 3.0]^T \\implies \\|U_1 J|\\psi_0\\rangle\\|_2 = 5.00',
            ],
            arithmeticBreakdown: [
              'Entangles the stretched vector while preserving exact length 5.00 (unit state norm 1.00)',
              'Born check: 0.64 + 0.36 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{bmatrix}',
            probabilityVerificationLatex: '0.8^2 + 0.6^2 = 1.00',
            traceTokens: [
              { tokenId: 'd22t2-j', label: 'Stretch ‖J|ψ₀⟩‖ = 5', latex: 'J|\\psi_0\\rangle = 5|\\psi_0\\rangle', role: 'intermediate' },
              { tokenId: 'd22t2-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0.8, 0, 0, 0.6]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Second Polar Rotation Sub-Gate U₂ = I₂ ⊗ X',
            gateName: 'I₂ ⊗ X Gate U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (I_2\\otimes X)|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3}(U_2)_{j,k}\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0,\\quad \\psi_{2,1} = 0.8,\\quad \\psi_{2,2} = 0.6,\\quad \\psi_{2,3} = 0',
            ],
            arithmeticBreakdown: [
              'Moves amplitudes from even-parity {|00⟩, |11⟩} into odd-parity {|01⟩, |10⟩}',
              'Norm check: 0.64 + 0.36 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0 \\\\ 0.8 \\\\ 0.6 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0 + 0.64 + 0.36 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd22t2-l1', label: 'Input |ψ₁⟩', latex: '[0.8, 0, 0, 0.6]^T', role: 'input' },
              { tokenId: 'd22t2-l2', label: 'Layer 2 |ψ₂⟩', latex: '[0, 0.8, 0.6, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Final Polar Rotation Factor U₃ = S ⊗ I₂ Completing A|ψ₀⟩ = U_pol J|ψ₀⟩',
            gateName: 'S ⊗ I₂ Gate U₃',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_{\\text{pol}}|\\psi_0\\rangle = \\frac{A|\\psi_0\\rangle}{\\|A|\\psi_0\\rangle\\|_2}',
            substitutionStepsLatex: [
              '\\psi_{3,1} = 0.8,\\quad \\psi_{3,2} = (i)(0.6) = 0.6i',
              'A|\\psi_0\\rangle = 5|\\psi_3\\rangle = [0,\\, 4.0,\\, 3.0i,\\, 0]^T,\\quad \\|A|\\psi_0\\rangle\\|_2 = \\sqrt{16+9} = 5.00',
            ],
            arithmeticBreakdown: [
              'Completes the exact polar unitary factor U_pol = U₃U₂U₁ so A = U_pol J identically!',
              'Unit norm verified: 0.64 + |0.6i|² = 1.00',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ 0.8 \\\\ 0.6i \\\\ 0 \\end{bmatrix}, \\quad A|\\psi_0\\rangle = \\begin{bmatrix} 0 \\\\ 4.0 \\\\ 3.0i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0 + 0.8^2 + |0.6i|^2 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd22t2-u', label: 'U_pol = U₃U₂U₁', latex: 'A = U_{\\text{pol}} J', role: 'operator' },
              { tokenId: 'd22t2-l3', label: 'Layer 3 |ψ₃⟩', latex: '[0, 0.8, 0.6i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Post-Polar Unitary Feedback U₄ = Z ⊗ Z Preserving J = √(A†A)',
            gateName: 'Feedback Z ⊗ Z',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\quad (U_4 A)^\\dagger(U_4 A) = A^\\dagger U_4^\\dagger U_4 A = A^\\dagger A = J^2',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0,\\quad \\psi_{4,1} = -0.8,\\quad \\psi_{4,2} = -0.6i,\\quad \\psi_{4,3} = 0',
            ],
            arithmeticBreakdown: [
              'Demonstrates polar freedom: multiplying A on the left by any unitary U₄ rotates the output without altering J = √(A†A)!',
              'Final Born probabilities: P(01) = 0.64, P(10) = 0.36, total = 1.00',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ -0.8 \\\\ -0.6i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0 + (-0.8)^2 + |-0.6i|^2 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd22t2-kraus', label: 'J Invariant Under U₄', latex: '\\sqrt{(U_4A)^\\dagger(U_4A)} = J', role: 'intermediate' },
              { tokenId: 'd22t2-l4', label: 'Layer 4 |ψ₄⟩', latex: '[0, -0.8, -0.6i, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'A = U_{\\text{pol}} J \\implies J = \\sqrt{A^\\dagger A},\\quad A|\\psi_0\\rangle = [0,\\, 4.0,\\, 3.0i,\\, 0]^T,\\quad |\\psi_4\\rangle = -0.8|01\\rangle - 0.6i|10\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & SciPy',
        code: `import numpy as np
from scipy.linalg import polar
from qiskit.quantum_info import Statevector, Operator

J = np.kron([[3.56, 1.92], [1.92, 2.44]], np.eye(2))
U1 = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
U2 = np.kron(np.eye(2), [[0,1],[1,0]])
U3 = np.kron(np.diag([1, 1j]), np.eye(2))
U4 = np.diag([1, -1, -1, 1])

U_pol = U3 @ U2 @ U1
A = U_pol @ J

# Recover polar factors automatically via SciPy
U_rec, J_rec = polar(A)
print("Polar U recovered exactly:", np.allclose(U_rec, U_pol))
print("Polar J recovered exactly:", np.allclose(J_rec, J))

psi0 = Statevector([0.8, 0.0, 0.6, 0.0])
psi3 = psi0.evolve(Operator(U1)).evolve(Operator(U2)).evolve(Operator(U3))
psi4 = psi3.evolve(Operator(U4))
print("A|psi0>:", np.round(A @ psi0.data, 4))
print("Layer 4 |psi4>:", np.round(psi4.data, 4))`,
        expectedOutput: `Polar U recovered exactly: True
Polar J recovered exactly: True
A|psi0>: [0.+0.j 4.+0.j 0.+3.j 0.+0.j]
Layer 4 |psi4>: [ 0. +0.j  -0.8+0.j   0. -0.6j  0. +0.j ]`,
      },
      useCase: {
        title: 'Quantum Measurement Kraus Decomposition & Nearest-Unitary Gate Projection in SciPy / Qiskit',
        libraryMapping:
          'SciPy’s `scipy.linalg.polar(A)` decomposes noisy experimental gate tomography estimates `A` into the nearest valid unitary gate `U` (`min_U ‖A − U‖_F`) plus a distortion stretch matrix `J` measuring hardware calibration error.',
        algorithmicRole:
          'Separates every quantum measurement Kraus operator M_k into an irreversible information-gathering POVM stretch √E_k and a reversible unitary post-processing gate U_k.',
        classicalAnalogy:
          'Directly mirrors continuum mechanics deformation gradients F = R U, splitting any material deformation into pure elastic stretch U followed by rigid body rotation R.',
      },
      recap: [
        'Polar Decomposition factors ANY square matrix as A = UJ (left) or A = KU (right), with U unitary and J = √(A†A) ≥ 0.',
        'J is always unique; U is unique whenever A is invertible (U = AJ⁻¹).',
        'A acts on norms identically to J: ‖A|ψ⟩‖₂ = ‖J|ψ⟩‖₂ for every quantum state |ψ⟩.',
        'Every physical Kraus measurement operator splits into minimal disturbance √E_k followed by unitary feedback U_k.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption: 'Polar Decomposition A = U_pol J Separating 5× PSD Stretch From Unitary Rotation',
      },
    },
    {
      id: 'd22-t3',
      dayNumber: 22,
      topicNumber: 3,
      title: 'Singular Value Decomposition (SVD)',
      subtitle:
        'Universal factorization A = U Σ V† = ∑ σₖ |uₖ⟩⟨vₖ| for ANY rectangular or non-normal matrix, singular values σₖ = √λₖ(A†A) ≥ 0, and Quantum Singular Value Transformation (QSVT)',
      definition: {
        intuition:
          'Spectral Decomposition (A = UΛU†) ONLY works for square NORMAL matrices—what if A is non-normal, non-diagonalizable, or even rectangular (m × n)? Singular Value Decomposition (SVD) works for EVERY matrix in existence! Any m × n complex matrix A factors as A = U Σ V† = ∑ σₖ |uₖ⟩⟨vₖ|, where V† rotates input vectors into orthonormal right singular vectors {|vₖ⟩}, Σ stretches each axis by non-negative real Singular Values σ₀ ≥ σ₁ ≥ ⋯ ≥ 0, and U rotates into orthonormal left singular vectors {|uₖ⟩}!',
        formalLatex:
          'A = U \\Sigma V^\\dagger = \\sum_{k=0}^{r-1} \\sigma_k |u_k\\rangle\\langle v_k|, \\qquad A|v_k\\rangle = \\sigma_k |u_k\\rangle, \\qquad \\sigma_k = \\sqrt{\\lambda_k(A^\\dagger A)} \\ge 0',
        keyTerms: [
          {
            term: 'Right & Left Orthonormal Singular Bases {|vₖ⟩}, {|uₖ⟩}',
            traceId: 'd22t3-bases',
            description:
              'Unlike eigendecomposition (which uses the same basis on input and output), SVD permits two distinct orthonormal bases U and V.',
          },
          {
            term: 'Non-Negative Singular Values σₖ = √λₖ(A†A)',
            traceId: 'd22t3-sv',
            description:
              'Determine exact rank (number of σₖ > 0), operator norm (σ_max), trace norm (∑ σₖ), and Frobenius norm (√∑ σₖ²)!',
          },
          {
            term: 'Grand Unification: QSVT (Quantum Singular Value Transformation)',
            traceId: 'd22t3-qsvt',
            description:
              'Unifies Grover search, HHL linear solving, QPE, and Hamiltonian simulation by applying polynomial transforms P(σₖ) directly to singular values!',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'SVD is the Swiss Army knife of quantum computing: (1) reshaping a bipartite pure state |ψ_AB⟩ into a matrix and taking its SVD yields the **Schmidt Decomposition** for entanglement; (2) truncating small singular values compresses exponential quantum states into **Matrix Product States (MPS)**; and (3) **QSVT**—widely regarded as the grand unifying framework of modern quantum algorithms—transforms non-Hermitian block-encoded matrices by acting directly on their singular values σₖ!',
        quantumDomains: [
          'Schmidt Decomposition & Entanglement Entropy Extraction via Reshaped-State SVD',
          'Matrix Product State (MPS) & Tensor Network Truncation Dropping Small σₖ < ε',
          'Quantum Singular Value Transformation (QSVT) Unifying Search, HHL & Simulation',
        ],
        coreIdentityLatex:
          'A = U\\Sigma V^\\dagger,\\quad \\Sigma = \\operatorname{diag}(4, 3, 2, 1) \\implies A|v_2\\rangle = \\sigma_2|u_2\\rangle = 2\\begin{bmatrix}0\\\\0\\\\0.6\\\\0.8\\end{bmatrix} = \\begin{bmatrix}0\\\\0\\\\1.2\\\\1.6\\end{bmatrix}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'V = R_y(\\theta)\\otimes I_2,\\qquad U = \\text{CNOT}_{0\\to 1}(I_2\\otimes R_y(\\theta)),\\qquad \\Sigma = \\operatorname{diag}(4, 3, 2, 1)',
        steps: [
          {
            stepNumber: 1,
            title: 'Project Input Right Singular Vector |v₂⟩ = [−0.6, 0, 0.8, 0]ᵀ via Layer 1 (V†)',
            formulaLatex:
              'V^\\dagger|v_2\\rangle = (R_y(-\\theta)\\otimes I_2)\\begin{bmatrix}-0.6\\\\0\\\\0.8\\\\0\\end{bmatrix} = \\begin{bmatrix}0\\\\0\\\\1\\\\0\\end{bmatrix} = |10\\rangle',
            explanation:
              'V† isolates the exact 3rd singular channel |10⟩, pairing cleanly with singular value σ₂ = 2!',
            traceIds: ['d22t3-bases', 'd22t3-l1'],
          },
          {
            stepNumber: 2,
            title: 'Map Canonical Channel |10⟩ Into Left Singular Vector |u₂⟩ via Layers 2–3 (U = CNOT·(I⊗R_y))',
            formulaLatex:
              '|10\\rangle \\xrightarrow{I_2\\otimes R_y(\\theta)} [0, 0, 0.8, 0.6]^T \\xrightarrow{\\text{CNOT}_{0\\to 1}} [0, 0, 0.6, 0.8]^T = |u_2\\rangle',
            explanation:
              'Confirms the fundamental SVD action A|v₂⟩ = σ₂|u₂⟩ = 2[0, 0, 0.6, 0.8]ᵀ = [0, 0, 1.2, 1.6]ᵀ (‖A|v₂⟩‖₂ = 2.0)!',
            traceIds: ['d22t3-sv', 'd22t3-l3'],
          },
          {
            stepNumber: 3,
            title: 'Verify Singular-Value Norm Identities on A',
            formulaLatex:
              '\\|A\\|_{\\text{op}} = \\sigma_0 = 4, \\qquad \\|A\\|_1 = 4+3+2+1 = 10, \\qquad \\|A\\|_F = \\sqrt{16+9+4+1} = \\sqrt{30} \\approx 5.4772',
            explanation:
              'All matrix norms read straight off the singular values σ = (4, 3, 2, 1) without needing eigenvalues!',
            traceIds: ['d22t3-qsvt'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer SVD Channel Mapping: Tracing Right Singular Vector |v₂⟩ Through V† → (I₂⊗R_y) → CNOT₀→₁ → (S⊗Z) With σ₂ = 2 Verification',
        scenarioDescription:
          'Construct the non-normal, full-rank 4×4 matrix A = U Σ V† with exact singular values Σ = diag(4, 3, 2, 1), V = R_y(θ) ⊗ I₂ (cos=0.8, sin=0.6), and U = CNOT₀→₁(I₂ ⊗ R_y(θ)). Starting on the 3rd right singular vector |ψ₀⟩ = |v₂⟩ = [−0.6, 0, 0.8, 0]ᵀ: Layer 1 applies U₁ = V† to isolate canonical singular slot |10⟩ (picking out σ₂ = 2); Layer 2 applies U₂ = I₂ ⊗ R_y(θ); Layer 3 applies U₃ = CNOT₀→₁ to arrive at the exact 3rd left singular vector |u₂⟩ = [0, 0, 0.6, 0.8]ᵀ (verifying A|v₂⟩ = 2|u₂⟩); and Layer 4 applies QSVT phase processing U₄ = S ⊗ Z.',
        initialStateLatex:
          '|\\psi_0\\rangle = |v_2\\rangle = \\begin{bmatrix} -0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{bmatrix}, \\qquad \\Sigma = \\operatorname{diag}(4, 3, 2, 1)',
        taggedValues: [
          {
            id: 'd22t3-v1',
            symbol: '\\Sigma = \\operatorname{diag}(4, 3, 2, 1),\\; |v_2\\rangle = [-0.6, 0, 0.8, 0]^T',
            latex: 'V = R_y(\\theta)\\otimes I_2,\\quad U = \\text{CNOT}_{0\\to 1}(I_2\\otimes R_y(\\theta))',
            valueDisplay: 'Exact 4×4 Non-Normal SVD Construction',
            tag: 'User-Defined',
            explanation: 'Non-normal 4×4 operator with distinct integer singular values {4, 3, 2, 1}.',
          },
          {
            id: 'd22t3-v2',
            symbol: 'A = U\\Sigma V^\\dagger \\iff A|v_k\\rangle = \\sigma_k|u_k\\rangle',
            latex: '\\|A|v_k\\rangle\\|_2 = \\sigma_k,\\quad U^\\dagger U = V^\\dagger V = I_4',
            valueDisplay: 'Universal Singular Value Decomposition Law',
            tag: 'Constant',
            explanation: 'Valid for every complex matrix regardless of symmetry, normality, or rectangular shape.',
          },
          {
            id: 'd22t3-v3',
            symbol: 'A|v_2\\rangle = [0, 0, 1.2, 1.6]^T,\\quad |\\psi_4\\rangle = [0, 0, 0.6i, -0.8i]^T',
            latex: '\\|A|v_2\\rangle\\|_2 = 2.0000 = \\sigma_2,\\quad P_4(10)=0.36,\\; P_4(11)=0.64',
            valueDisplay: 'Exact Left Singular Vector & Phase-Processed Output',
            tag: 'Formula-Defined',
            explanation: 'Matches NumPy `np.linalg.svd(A)` singular values `[4, 3, 2, 1]` identically.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Right Singular Unitary U₁ = V† = R_y(−θ) ⊗ I₂ Isolating Channel |10⟩',
            gateName: 'V† = R_y(−θ) ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.8 & 0 & 0.6 & 0 \\\\ 0 & 0.8 & 0 & 0.6 \\\\ -0.6 & 0 & 0.8 & 0 \\\\ 0 & -0.6 & 0 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = V^\\dagger|v_2\\rangle,\\quad \\Sigma|\\psi_1\\rangle = \\sigma_2|10\\rangle = 2|10\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (0.8)(-0.6) + (0.6)(0.8) = -0.48 + 0.48 = 0',
              '\\psi_{1,2} = (-0.6)(-0.6) + (0.8)(0.8) = 0.36 + 0.64 = 1.00',
            ],
            arithmeticBreakdown: [
              'Maps right singular vector |v₂⟩ cleanly onto canonical basis state |10⟩ (selecting σ₂ = 2)',
              'Unit norm verified: |1.0|² = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 1 \\\\ 0 \\end{bmatrix} = |10\\rangle \\quad (\\sigma_2 = 2)',
            probabilityVerificationLatex: '|1.0|^2 = 1.00',
            traceTokens: [
              { tokenId: 'd22t3-bases', label: 'V†|v₂⟩ = |10⟩', latex: '\\sigma_2 = 2', role: 'operator' },
              { tokenId: 'd22t3-l1', label: 'Canonical |10⟩', latex: '[0, 0, 1, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — First Left-Singular Sub-Gate U₂ = I₂ ⊗ R_y(θ)',
            gateName: 'I₂ ⊗ R_y(θ)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & -0.6 \\\\ 0 & 0 & 0.6 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (I_2\\otimes R_y(\\theta))|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3}(U_2)_{j,k}\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0,\\quad \\psi_{2,1} = 0,\\quad \\psi_{2,2} = (0.8)(1) = 0.8,\\quad \\psi_{2,3} = (0.6)(1) = 0.6',
            ],
            arithmeticBreakdown: [
              'Rotates Qubit B inside the Qubit A = |1⟩ subspace into 0.8|10⟩ + 0.6|11⟩',
              'Unit norm verified: 0.64 + 0.36 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0.8 \\\\ 0.6 \\end{bmatrix}',
            probabilityVerificationLatex: '0.8^2 + 0.6^2 = 1.00',
            traceTokens: [
              { tokenId: 'd22t3-l1', label: 'Input |10⟩', latex: '[0, 0, 1, 0]^T', role: 'input' },
              { tokenId: 'd22t3-l2', label: 'Layer 2 |ψ₂⟩', latex: '[0, 0, 0.8, 0.6]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Left-Singular Entangler U₃ = CNOT₀→₁ Completing Left Singular Vector |u₂⟩',
            gateName: 'CNOT₀→₁ Gate U₃',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U|10\\rangle = |u_2\\rangle, \\qquad A|v_2\\rangle = \\sigma_2|u_2\\rangle = 2|\\psi_3\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,2} = 0.6,\\quad \\psi_{3,3} = 0.8 \\implies |u_2\\rangle = [0, 0, 0.6, 0.8]^T',
              'A|v_2\\rangle = 2[0, 0, 0.6, 0.8]^T = [0, 0, 1.2, 1.6]^T,\\quad \\|A|v_2\\rangle\\|_2 = \\sqrt{1.44+2.56} = 2.00 = \\sigma_2',
            ],
            arithmeticBreakdown: [
              'Completes U = U₃U₂, verifying exact SVD mapping A|v₂⟩ = σ₂|u₂⟩!',
              'Notice |u₂⟩ ≠ |v₂⟩ because A is non-normal—SVD succeeds where eigendecomposition fails!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = |u_2\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0.6 \\\\ 0.8 \\end{bmatrix}, \\quad A|v_2\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 1.2 \\\\ 1.6 \\end{bmatrix}',
            probabilityVerificationLatex: '0.6^2 + 0.8^2 = 1.00',
            traceTokens: [
              { tokenId: 'd22t3-sv', label: 'A|v₂⟩ = 2|u₂⟩ (σ₂=2)', latex: '\\|A|v_2\\rangle\\| = \\sigma_2 = 2', role: 'intermediate' },
              { tokenId: 'd22t3-l3', label: 'Left Singular |u₂⟩', latex: '[0, 0, 0.6, 0.8]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — QSVT Phase Modulation U₄ = S ⊗ Z on the Left Singular Subspace',
            gateName: 'S ⊗ Z Gate U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (S\\otimes Z)|u_2\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3}(U_4)_{j,k}\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0,\\quad \\psi_{4,1} = 0,\\quad \\psi_{4,2} = (i)(0.6) = +0.6i,\\quad \\psi_{4,3} = (-i)(0.8) = -0.8i',
            ],
            arithmeticBreakdown: [
              'Applies opposite ±i phases to |10⟩ and |11⟩ while leaving singular values {4, 3, 2, 1} unchanged (since U₄U is still unitary!)',
              'Final Born probabilities: P(10) = 0.36, P(11) = 0.64, total = 1.00',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0.6i \\\\ -0.8i \\end{bmatrix}',
            probabilityVerificationLatex: '|0.6i|^2 + |-0.8i|^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd22t3-qsvt', label: 'Singular Values {4,3,2,1}', latex: '\\operatorname{svd}(U_4 A) = \\{4,3,2,1\\}', role: 'intermediate' },
              { tokenId: 'd22t3-l4', label: 'Layer 4 |ψ₄⟩', latex: '[0, 0, 0.6i, -0.8i]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'A = U\\operatorname{diag}(4,3,2,1)V^\\dagger,\\qquad A|v_2\\rangle = 2|u_2\\rangle = [0, 0, 1.2, 1.6]^T,\\qquad |\\psi_4\\rangle = 0.6i|10\\rangle - 0.8i|11\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

Ry = np.array([[0.8, -0.6], [0.6, 0.8]])
I2 = np.eye(2)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])

V = np.kron(Ry, I2)
U = CNOT @ np.kron(I2, Ry)
Sigma = np.diag([4.0, 3.0, 2.0, 1.0])
A = U @ Sigma @ V.T

_, svals, _ = np.linalg.svd(A)
print("Exact Singular Values:", np.round(svals, 4))

v2 = Statevector([-0.6, 0.0, 0.8, 0.0])
U1 = Operator(V.T)
U2 = Operator(np.kron(I2, Ry))
U3 = Operator(CNOT)
U4 = Operator(np.diag([1, -1, 1j, -1j]))

u2 = v2.evolve(U1).evolve(U2).evolve(U3)
psi4 = u2.evolve(U4)
print("A|v2> == 2|u2>:", np.allclose(A @ v2.data, 2.0 * u2.data))
print("A|v2>:", np.round((A @ v2.data).real, 4))
print("Layer 4 |psi4>:", np.round(psi4.data, 4))`,
        expectedOutput: `Exact Singular Values: [4. 3. 2. 1.]
A|v2> == 2|u2>: True
A|v2>: [0.  0.  1.2 1.6]
Layer 4 |psi4>: [0.+0.j  0.+0.j  0.+0.6j 0.-0.8j]`,
      },
      useCase: {
        title: 'Matrix Product State (MPS) Compression & QSVT in Qiskit Aer / Quimb',
        libraryMapping:
          'Qiskit Aer’s `matrix_product_state` simulator performs fast local SVDs (`np.linalg.svd`) after every 2-qubit gate, discarding singular values below `matrix_product_state_truncation_threshold` to simulate 50+ weakly entangled qubits on a laptop.',
        algorithmicRole:
          'Powers Schmidt entanglement analysis, low-rank tensor network simulation, and Quantum Singular Value Transformation (QSVT) algorithms.',
        classicalAnalogy:
          'Identical to SVD low-rank image compression, Latent Semantic Analysis (LSA), and LoRA low-rank adapter matrices in modern large language models.',
      },
      recap: [
        'Every complex m × n matrix A admits a Singular Value Decomposition A = U Σ V† with unitary U, V and real σₖ ≥ 0.',
        'Singular values σₖ = √λₖ(A†A) satisfy A|vₖ⟩ = σₖ|uₖ⟩ and immediately give rank, operator, trace, and Frobenius norms.',
        'SVD generalizes Spectral Decomposition to non-normal and rectangular matrices using two distinct orthonormal bases.',
        'SVD directly powers bipartite Schmidt decomposition, MPS tensor-network simulation, and QSVT.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 3.1416,
        defaultRadius: 1.0,
        caption: 'Non-Normal SVD Mapping Right Singular Vector |v₂⟩ to Left Singular Vector |u₂⟩ (σ₂ = 2)',
      },
    },
    {
      id: 'd22-t4',
      dayNumber: 22,
      topicNumber: 4,
      title: 'Schmidt Decomposition & Schmidt Rank for Bipartite Entanglement',
      subtitle:
        'Reshaping |ψ_AB⟩ → C and applying SVD to obtain |ψ_AB⟩ = ∑ s_k |u_k⟩_A ⊗ |v_k⟩_B, Schmidt Rank r (r=1 separable vs. r≥2 entangled), and entanglement entropy S = −∑ s_k² log₂(s_k²)',
      definition: {
        intuition:
          'Any arbitrary-looking pure bipartite state |ψ_AB⟩ = ∑ c_{ij}|i⟩_A|j⟩_B can appear hopelessly tangled across all 4 basis states—yet the Schmidt Decomposition theorem proves you can ALWAYS find tailored local orthonormal bases {|u_k⟩_A} and {|v_k⟩_B} that compress |ψ_AB⟩ into a SINGLE diagonal sum |ψ_AB⟩ = ∑_{k=1}^{r} s_k |u_k⟩_A ⊗ |v_k⟩_B with real positive Schmidt coefficients s_k > 0 (∑ s_k² = 1)! Simply reshape the amplitudes into a matrix C and take its SVD: the singular values ARE the Schmidt coefficients, and the number of non-zero s_k is the Schmidt Rank r (r = 1 ⟺ separable; r ≥ 2 ⟺ entangled)!',
        formalLatex:
          '|\\psi_{AB}\\rangle = \\sum_{k=0}^{r-1} s_k |u_k\\rangle_A \\otimes |v_k\\rangle_B, \\qquad s_k > 0,\\quad \\sum_{k=0}^{r-1} s_k^2 = 1, \\qquad S(\\rho_A) = -\\sum_{k=0}^{r-1} s_k^2 \\log_2(s_k^2)',
        keyTerms: [
          {
            term: 'Schmidt Coefficients s_k = σ_k(C) (Singular Values of Reshaped Matrix)',
            traceId: 'd22t4-coeff',
            description:
              'Complete local-unitary invariants of bipartite entanglement: two pure states are locally equivalent iff they have the exact same s_k!',
          },
          {
            term: 'Schmidt Rank r (r = 1 Separable, r ≥ 2 Entangled)',
            traceId: 'd22t4-rank',
            description:
              'Equals rank(C) = rank(ρ_A) = rank(ρ_B); instantly classifies entanglement for ANY bipartite dimension d_A × d_B!',
          },
          {
            term: 'Exact Unentangling Circuit (U_A† ⊗ V_B†) + CNOT',
            traceId: 'd22t4-dis',
            description:
              'Applying the SVD unitaries U_A† ⊗ V_B† strips away local rotations to expose s₀|00⟩ + s₁|11⟩, which one CNOT disentangles to |00⟩!',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Schmidt Decomposition is the master theorem of bipartite entanglement! Not only does it give the exact Von Neumann Entanglement Entropy S = −∑ s_k² log₂(s_k²) immediately (because the reduced density matrices ρ_A and ρ_B BOTH share the exact same eigenvalues {s_k²}!), it also proves **Quantum State Purification** (any mixed state ρ_A = ∑ p_k |u_k⟩⟨u_k| is the marginal of pure state ∑ √p_k |u_k⟩_A|k⟩_B) and guides circuit compilation to prepare arbitrary 2-qubit states with at most 1 CNOT!',
        quantumDomains: [
          'Exact Entanglement Entropy S(ρ_A) = S(ρ_B) = −∑ s_k² log₂(s_k²) From Schmidt Values',
          'Minimal-CNOT State Preparation Compiling Arbitrary 2-Qubit States With 1 CNOT Gate',
          'Bond Dimension χ = Schmidt Rank Across Cuts in Matrix Product States (MPS)',
        ],
        coreIdentityLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix}0.096\\\\0.672\\\\0.728\\\\0.096\\end{bmatrix} \\xrightarrow{U_A^\\dagger \\otimes V_B^\\dagger} 0.80|00\\rangle + 0.60|11\\rangle \\quad (r = 2,\\; s_0=0.8,\\; s_1=0.6)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'C = \\begin{bmatrix}0.096 & 0.672\\\\0.728 & 0.096\\end{bmatrix} = U_A \\begin{bmatrix}0.8 & 0\\\\0 & 0.6\\end{bmatrix} V_B^T, \\qquad S = -0.64\\log_2(0.64) - 0.36\\log_2(0.36) \\approx 0.9427\\text{ bits}',
        steps: [
          {
            stepNumber: 1,
            title: 'Reshape Dense 4-Component State |ψ₀⟩ Into 2×2 Matrix C and Compute Exact Norm',
            formulaLatex:
              '|\\psi_0\\rangle = [0.096, 0.672, 0.728, 0.096]^T \\implies \\|\\psi_0\\|_2^2 = 0.009216 + 0.451584 + 0.529984 + 0.009216 = 1.000000',
            explanation:
              'Check det(C) = (0.096)² − (0.672)(0.728) = 0.009216 − 0.489216 = −0.4800 ≠ 0 ⟹ Schmidt Rank r = 2 (entangled)!',
            traceIds: ['d22t4-rank'],
          },
          {
            stepNumber: 2,
            title: 'Strip Local Bases via Layers 1–2 (U_A† ⊗ I₂ then I₂ ⊗ V_B†) to Reveal Canonical Schmidt Form',
            formulaLatex:
              '(U_A^\\dagger \\otimes V_B^\\dagger)|\\psi_0\\rangle = [0.80, 0, 0, 0.60]^T = 0.80|00\\rangle + 0.60|11\\rangle',
            explanation:
              'Two local rotations expose exact Schmidt coefficients s₀ = 0.80, s₁ = 0.60 (0.80² + 0.60² = 1.00) with zero off-diagonal terms!',
            traceIds: ['d22t4-coeff', 'd22t4-l2'],
          },
          {
            stepNumber: 3,
            title: 'Unentangle Canonical Schmidt State Back to |00⟩ via Layers 3–4 (CNOT₀→₁ then V_B† ⊗ I₂)',
            formulaLatex:
              '0.80|00\\rangle + 0.60|11\\rangle \\xrightarrow{\\text{CNOT}_{0\\to 1}} (0.80|0\\rangle + 0.60|1\\rangle)\\otimes|0\\rangle \\xrightarrow{V_B^\\dagger\\otimes I_2} |00\\rangle',
            explanation:
              'Reversing Layers 4 → 3 → 2 → 1 prepares the dense entangled target state [0.096, 0.672, 0.728, 0.096]ᵀ using just ONE CNOT gate!',
            traceIds: ['d22t4-dis', 'd22t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Schmidt Extraction & Exact Disentanglement: Compressing [0.096, 0.672, 0.728, 0.096]ᵀ → 0.8|00⟩ + 0.6|11⟩ → |00⟩',
        scenarioDescription:
          'Start with the dense entangled 2-qubit state |ψ₀⟩ = [0.096, 0.672, 0.728, 0.096]ᵀ whose reshaped matrix C = U_A diag(0.8, 0.6) V_Bᵀ hides Schmidt rank r = 2 (s₀ = 0.8, s₁ = 0.6, entanglement entropy 0.9427 bits). Apply 4 sequential 4×4 unitary layers to extract its Schmidt decomposition and uncompute it cleanly to |00⟩: Layer 1 U₁ = U_A† ⊗ I₂ (strips Qubit A’s Schmidt basis); Layer 2 U₂ = I₂ ⊗ V_B† (exposes exact canonical Schmidt form 0.8|00⟩ + 0.6|11⟩); Layer 3 U₃ = CNOT₀→₁ (collapses Schmidt rank r = 2 → r = 1); and Layer 4 U₄ = V_B† ⊗ I₂ (resets cleanly to |00⟩)!',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.096 \\\\ 0.672 \\\\ 0.728 \\\\ 0.096 \\end{bmatrix} \\iff C = \\begin{bmatrix} 0.096 & 0.672 \\\\ 0.728 & 0.096 \\end{bmatrix}, \\qquad r = 2',
        taggedValues: [
          {
            id: 'd22t4-v1',
            symbol: 'U_A = [[0.6, 0.8], [0.8, -0.6]],\\; V_B = [[0.8, -0.6], [0.6, 0.8]]',
            latex: 's_0 = 0.80,\\quad s_1 = 0.60,\\quad s_0^2 + s_1^2 = 0.64 + 0.36 = 1.00',
            valueDisplay: 'Exact Local Schmidt Bases & Coefficients',
            tag: 'User-Defined',
            explanation: 'Yields exact 3-decimal initial amplitudes [0.096, 0.672, 0.728, 0.096]ᵀ with zero rounding error.',
          },
          {
            id: 'd22t4-v2',
            symbol: '|\\psi_{AB}\\rangle = \\sum_{k=0}^{r-1} s_k |u_k\\rangle_A\\otimes|v_k\\rangle_B',
            latex: 'r = \\operatorname{rank}(C) = 2,\\quad S(\\rho_A) = -0.64\\log_2(0.64) - 0.36\\log_2(0.36) = 0.9427\\text{ bits}',
            valueDisplay: 'Schmidt Decomposition & Entanglement Entropy Law',
            tag: 'Constant',
            explanation: 'Directly connects SVD singular values to bipartite entanglement entropy.',
          },
          {
            id: 'd22t4-v3',
            symbol: '|\\psi_2\\rangle = [0.8, 0, 0, 0.6]^T,\\quad |\\psi_4\\rangle = [1, 0, 0, 0]^T = |00\\rangle',
            latex: '\\text{Schmidt Rank: } r_0=2 \\to r_1=2 \\to r_2=2 \\to r_3=1 \\to r_4=1',
            valueDisplay: 'Canonical Schmidt Form & Exact Reset Verification',
            tag: 'Formula-Defined',
            explanation: 'Proves arbitrary 2-qubit states can be prepared or uncomputed with exactly 1 CNOT!',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Local Subsystem-A Unwinding U₁ = U_A† ⊗ I₂ (r = 2 Preserved)',
            gateName: 'U_A† ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\\\ 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (U_A^\\dagger\\otimes I_2)|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\sum_{k=0}^{3}(U_1)_{j,k}\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.6(0.096) + 0.8(0.728) = 0.0576 + 0.5824 = 0.64',
              '\\psi_{1,1} = 0.6(0.672) + 0.8(0.096) = 0.4032 + 0.0768 = 0.48',
              '\\psi_{1,2} = 0.8(0.096) - 0.6(0.728) = 0.0768 - 0.4368 = -0.36',
              '\\psi_{1,3} = 0.8(0.672) - 0.6(0.096) = 0.5376 - 0.0576 = +0.48',
            ],
            arithmeticBreakdown: [
              'Half-unwound Schmidt matrix C₁ = diag(0.8, 0.6) V_Bᵀ = [[0.64, 0.48], [−0.36, 0.48]]',
              'Unit norm verified: 0.4096 + 0.2304 + 0.1296 + 0.2304 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.64 \\\\ 0.48 \\\\ -0.36 \\\\ 0.48 \\end{bmatrix}',
            probabilityVerificationLatex: '0.4096 + 0.2304 + 0.1296 + 0.2304 = 1.0000',
            traceTokens: [
              { tokenId: 'd22t4-rank', label: 'Schmidt Rank r = 2', latex: 's_0=0.8,\\; s_1=0.6', role: 'intermediate' },
              { tokenId: 'd22t4-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0.64, 0.48, -0.36, 0.48]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Local Subsystem-B Unwinding U₂ = I₂ ⊗ V_B† Exposing Canonical 0.8|00⟩ + 0.6|11⟩',
            gateName: 'I₂ ⊗ V_B†',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.8 & 0.6 & 0 & 0 \\\\ -0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & 0.6 \\\\ 0 & 0 & -0.6 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (I_2\\otimes V_B^\\dagger)|\\psi_1\\rangle = s_0|00\\rangle + s_1|11\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.8(0.64) + 0.6(0.48) = 0.512 + 0.288 = 0.80,\\quad \\psi_{2,1} = -0.6(0.64) + 0.8(0.48) = 0.00',
              '\\psi_{2,2} = 0.8(-0.36) + 0.6(0.48) = 0.00,\\quad \\psi_{2,3} = -0.6(-0.36) + 0.8(0.48) = 0.216 + 0.384 = 0.60',
            ],
            arithmeticBreakdown: [
              'Off-diagonal slots |01⟩ and |10⟩ cancel to exact 0.00, exposing pure diagonal Schmidt coefficients s₀ = 0.80, s₁ = 0.60!',
              'Norm check: 0.64 + 0.36 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.80 \\\\ 0 \\\\ 0 \\\\ 0.60 \\end{bmatrix} = 0.80|00\\rangle + 0.60|11\\rangle',
            probabilityVerificationLatex: '0.80^2 + 0 + 0 + 0.60^2 = 1.00',
            traceTokens: [
              { tokenId: 'd22t4-coeff', label: 'Canonical s₀=0.8, s₁=0.6', latex: '0.80|00\\rangle + 0.60|11\\rangle', role: 'output' },
              { tokenId: 'd22t4-l2', label: 'Layer 2 |ψ₂⟩', latex: '[0.8, 0, 0, 0.6]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Single Non-Local Disentangler U₃ = CNOT₀→₁ Dropping Schmidt Rank r = 2 → 1',
            gateName: 'CNOT₀→₁ Gate U₃',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = \\text{CNOT}_{0\\to 1}(s_0|00\\rangle + s_1|11\\rangle) = (s_0|0\\rangle + s_1|1\\rangle)\\otimes|0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.80,\\quad \\psi_{3,1} = 0,\\quad \\psi_{3,2} = 0.60,\\quad \\psi_{3,3} = 0',
            ],
            arithmeticBreakdown: [
              'Schmidt rank collapses from r = 2 (entangled, S = 0.9427 bits) to r = 1 (separable, S = 0.0000 bits)!',
              'Norm check: 0.64 + 0.36 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.80 \\\\ 0 \\\\ 0.60 \\\\ 0 \\end{bmatrix} = (0.80|0\\rangle + 0.60|1\\rangle)\\otimes|0\\rangle \\quad (r = 1)',
            probabilityVerificationLatex: '0.80^2 + 0.60^2 = 1.00',
            traceTokens: [
              { tokenId: 'd22t4-dis', label: 'Rank Collapse r: 2 → 1', latex: 'S(\\rho_A) = 0', role: 'intermediate' },
              { tokenId: 'd22t4-l3', label: 'Layer 3 |ψ₃⟩', latex: '[0.8, 0, 0.6, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Final Single-Qubit Reset U₄ = V_B† ⊗ I₂ Returning Cleanly to |00⟩',
            gateName: 'Reset V_B† ⊗ I₂',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0.8 & 0 & 0.6 & 0 \\\\ 0 & 0.8 & 0 & 0.6 \\\\ -0.6 & 0 & 0.8 & 0 \\\\ 0 & -0.6 & 0 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (V_B^\\dagger\\otimes I_2)|\\psi_3\\rangle = |00\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (0.8)(0.8) + (0.6)(0.6) = 0.64 + 0.36 = 1.00',
              '\\psi_{4,2} = (-0.6)(0.8) + (0.8)(0.6) = -0.48 + 0.48 = 0.00',
            ],
            arithmeticBreakdown: [
              'Completes exact Schmidt inversion: inverting these 4 layers prepares [0.096, 0.672, 0.728, 0.096]ᵀ from |00⟩ with just ONE CNOT!',
              'Final Born probability: P(00) = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 1.0 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix} = |00\\rangle',
            probabilityVerificationLatex: '|1.0|^2 = 1.00',
            traceTokens: [
              { tokenId: 'd22t4-dis', label: '1-CNOT Synthesis Verified', latex: 'U_4 U_3 U_2 U_1|\\psi_0\\rangle = |00\\rangle', role: 'operator' },
              { tokenId: 'd22t4-l4', label: 'Reset |00⟩', latex: '[1, 0, 0, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_0\\rangle = [0.096, 0.672, 0.728, 0.096]^T \\xrightarrow{U_A^\\dagger\\otimes V_B^\\dagger} 0.8|00\\rangle + 0.6|11\\rangle \\xrightarrow{\\text{CNOT}} (0.8|0\\rangle+0.6|1\\rangle)|0\\rangle \\to |00\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator, partial_trace, entropy

psi0 = Statevector([0.096, 0.672, 0.728, 0.096])
C = psi0.data.reshape(2, 2)
U_A, schmidt_s, Vt_B = np.linalg.svd(C)
print("Schmidt Coefficients s_k:", np.round(schmidt_s, 4))
print("Schmidt Rank r:", np.sum(schmidt_s > 1e-9))

S_ent = entropy(partial_trace(psi0, [1]), base=2)
print("Entanglement Entropy (bits):", round(S_ent, 4))

UA_exact = np.array([[0.6, 0.8], [0.8, -0.6]])
VB_exact = np.array([[0.8, -0.6], [0.6, 0.8]])
I2 = np.eye(2)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])

psi2 = psi0.evolve(Operator(np.kron(UA_exact.T, I2))).evolve(Operator(np.kron(I2, VB_exact.T)))
psi4 = psi2.evolve(Operator(CNOT)).evolve(Operator(np.kron(VB_exact.T, I2)))

print("Layer 2 Canonical Schmidt:", np.round(psi2.data.real, 4))
print("Layer 4 Reset State:", np.round(psi4.data.real, 4))`,
        expectedOutput: `Schmidt Coefficients s_k: [0.8 0.6]
Schmidt Rank r: 2
Entanglement Entropy (bits): 0.9427
Layer 2 Canonical Schmidt: [0.8 0.  0.  0.6]
Layer 4 Reset State: [1. 0. 0. 0.]`,
      },
      useCase: {
        title: 'Minimal-CNOT State Preparation & Entanglement Spectrum in Qiskit / PennyLane',
        libraryMapping:
          'Qiskit’s `StatePreparation` compiler uses Schmidt Decomposition (`np.linalg.svd(psi.reshape(2,2))`) to synthesize any arbitrary 2-qubit quantum state using at most 1 CNOT gate and 4 single-qubit rotations.',
        algorithmicRole:
          'Provides the exact entanglement spectrum {s_k²}, von Neumann entanglement entropy S(ρ_A), and bond dimension χ governing whether a many-body quantum system is classically simulable.',
        classicalAnalogy:
          'Analogous to Canonical Correlation Analysis (CCA) in statistics, finding orthogonal coordinate projections for two random vectors that maximally correlate their components.',
      },
      recap: [
        'Every bipartite pure state |ψ_AB⟩ has a Schmidt Decomposition ∑ s_k |u_k⟩_A ⊗ |v_k⟩_B obtained directly from the SVD of its reshaped amplitude matrix C.',
        'Schmidt Rank r (number of non-zero s_k) equals 1 iff the state is separable, and r ≥ 2 iff entangled.',
        'Both subsystems share the exact same reduced spectrum {s_k²} and entanglement entropy S = −∑ s_k² log₂(s_k²).',
        'Schmidt decomposition immediately gives an optimal 1-CNOT circuit to prepare or disentangle any 2-qubit pure state.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.0,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Schmidt Decomposition Extracting Canonical Coefficients (0.8, 0.6) and Resetting to |00⟩',
      },
    },
  ],
};
