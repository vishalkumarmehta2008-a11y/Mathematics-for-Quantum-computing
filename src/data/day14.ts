import { DayModule } from '../types/syllabus';

export const day14Module: DayModule = {
  dayNumber: 14,
  phaseTitle: 'Phase 2: Core Linear Algebra & Matrix Theory (Days 8–16)',
  dayTheme:
    'Characteristic Polynomials & Eigenvalues det(A−λI)=0, Eigenspace Nullspaces, Matrix Diagonalization A=PDP⁻¹ & Fast Matrix Powers Aᵏ',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 13 Verified): Audited all 4 topics of Day 13 (Linear Transformations & Matrix Representations, 2D/3D Rotations & Reflections, Change-of-Basis Matrices, and Similar Matrices & Basis Invariants) against all 7 mandatory sections, 4×4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.',
  topics: [
    {
      id: 'd14-t1',
      dayNumber: 14,
      topicNumber: 1,
      title: 'Characteristic Polynomial & Eigenvalues (det(A − λI) = 0)',
      subtitle:
        'Solving the degree-n characteristic equation p_A(λ) = det(A − λI) = 0, algebraic multiplicity, and real/unit-circle quantum spectra',
      definition: {
        intuition:
          'An eigenvalue λ ∈ ℂ of an n×n square matrix A is a scalar for which there exists a non-zero vector v ≠ 0 satisfying Av = λv. Rewriting this as (A − λI)v = 0 shows that (A − λI) must have a non-trivial null space, which occurs if and only if it is singular: det(A − λI) = 0. Expanding det(A − λI) produces the degree-n characteristic polynomial p_A(λ), whose roots are precisely the eigenvalues of A.',
        formalLatex:
          'A|\\lambda\\rangle = \\lambda|\\lambda\\rangle \\iff (A - \\lambda I)|\\lambda\\rangle = 0 \\iff p_A(\\lambda) = \\det(A - \\lambda I) = 0',
        keyTerms: [
          {
            term: 'Characteristic Polynomial p_A(λ) = det(A − λI)',
            traceId: 'd14t1-char',
            description:
              'Degree-n polynomial whose roots give the complete spectrum σ(A) = {λ₁, …, λₙ} of matrix A.',
          },
          {
            term: 'Trace-Sum & Determinant-Product Identities',
            traceId: 'd14t1-vieta',
            description:
              'By Vieta’s formulas, ∑λ_k = Tr(A) and ∏λ_k = det(A)—an instant sanity check for every eigenvalue solve.',
          },
          {
            term: 'Algebraic Multiplicity (Degeneracy)',
            traceId: 'd14t1-deg',
            description:
              'Number of times an eigenvalue λ repeats as a root of p_A(λ) = 0; repeated eigenvalues correspond to degenerate energy levels.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'The Measurement Postulate of Quantum Mechanics states that the ONLY possible numerical outcomes when measuring a physical observable A (such as energy Hamiltonian H or spin Z⊗Z) are the eigenvalues λ_k solving det(A − λI) = 0! For Hermitian observables, every root λ_k is guaranteed real (λ_k ∈ ℝ); for Unitary quantum gates U, every root lies on the unit circle (|λ_k| = 1, i.e. λ_k = e^(iφ_k)), which Quantum Phase Estimation (QPE) directly estimates.',
        quantumDomains: [
          'Molecular Ground-State & Excited-State Energy Levels via det(H − EI) = 0 in VQE',
          'Quantum Phase Estimation (QPE) Extracting Eigenphases φ_k from U|u⟩ = e^(2πiφ_k)|u⟩',
          'Stabilizer Syndrome Eigenvalues (+1 No Error, -1 Error Detected) in QEC',
        ],
        coreIdentityLatex:
          '\\sum_{k=1}^{n} \\lambda_k = \\operatorname{Tr}(A), \\qquad \\prod_{k=1}^{n} \\lambda_k = \\det(A)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'H = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix} \\implies p_H(\\lambda) = \\det(H - \\lambda I_4) = (1-\\lambda)(\\lambda^2 - 1)(-1-\\lambda) = (\\lambda - 1)^2(\\lambda + 1)^2',
        steps: [
          {
            stepNumber: 1,
            title: 'Form the Shifted Matrix (H − λI₄) by Subtracting λ Along the Main Diagonal',
            formulaLatex:
              'H - \\lambda I_4 = \\begin{bmatrix} 1-\\lambda & 0 & 0 & 0 \\\\ 0 & -\\lambda & 1 & 0 \\\\ 0 & 1 & -\\lambda & 0 \\\\ 0 & 0 & 0 & -1-\\lambda \\end{bmatrix}',
            explanation:
              'Block-diagonal structure splits the 4×4 determinant into two 1×1 factors and one 2×2 center block.',
            traceIds: ['d14t1-char'],
          },
          {
            stepNumber: 2,
            title: 'Factor the Characteristic Polynomial and Extract All 4 Eigenvalues',
            formulaLatex:
              'p_H(\\lambda) = (1-\\lambda)((-\\lambda)(-\\lambda) - 1)(-1-\\lambda) = (\\lambda-1)^2(\\lambda+1)^2 = 0 \\implies \\lambda \\in \\{+1, +1, -1, -1\\}',
            explanation:
              'Both λ = +1 and λ = -1 have algebraic multiplicity 2 (doubly degenerate energy levels).',
            traceIds: ['d14t1-char', 'd14t1-deg'],
          },
          {
            stepNumber: 3,
            title: 'Verify via Trace and Determinant Identities',
            formulaLatex:
              '\\sum \\lambda_k = 1 + 1 - 1 - 1 = 0 = \\operatorname{Tr}(H), \\quad \\prod \\lambda_k = (1)(1)(-1)(-1) = +1 = \\det(H)',
            explanation:
              'Confirms zero missing roots and validates both unitarity (|λ_k| = 1) and Hermiticity (λ_k ∈ ℝ).',
            traceIds: ['d14t1-vieta', 'd14t1-l1'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Eigenvalue Spectrum Evolution: Involutory Block Operator H, Pauli-Z Splitting, Complex Eigenphases & Rotation',
        scenarioDescription:
          'Take |ψ₀⟩ = 0.6|00⟩ + 0.8|01⟩ = [0.6, 0.8, 0, 0]ᵀ. Layer 1 applies the Hermitian-Unitary operator U₁ = H whose characteristic polynomial is (λ−1)²(λ+1)² = 0; Layer 2 applies U₂ = Z ⊗ I₂ (characteristic polynomial (λ−1)²(λ+1)² = 0); Layer 3 applies the diagonal eigenphase gate U₃ = diag(1, i, -i, -1) (eigenvalues on the unit circle {1, i, -i, -1}); and Layer 4 rotates the {|00⟩, |10⟩} subspace via an SO(2) Givens block U₄ (complex conjugate eigenvalues e^(±i arccos(0.8))).',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.6 \\\\ 0.8 \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd14t1-v1',
            symbol: '|\\psi_0\\rangle = [0.6, 0.8, 0, 0]^T',
            latex: '\\psi_{0,0} = 0.6,\\quad \\psi_{0,1} = 0.8',
            valueDisplay: 'Initial Normalized 2-Qubit State',
            tag: 'User-Defined',
            explanation: 'Non-eigenstate input on |01⟩ combined with |00⟩ eigenstate (λ = +1).',
          },
          {
            id: 'd14t1-v2',
            symbol: '\\sigma(U_1) = \\{+1,+1,-1,-1\\},\\; \\sigma(U_3) = \\{1, i, -i, -1\\}',
            latex: '|\\lambda_k| = 1 \\;\\forall \\lambda_k \\in \\sigma(U_m)',
            valueDisplay: 'Unit-Circle Unitary Eigenvalue Spectra',
            tag: 'Constant',
            explanation: 'Every unitary gate in Layers 1–4 has all eigenvalues of exact modulus 1.',
          },
          {
            id: 'd14t1-v3',
            symbol: '|\\psi_4\\rangle = [0.48 - 0.48i,\\, 0,\\, 0.36 + 0.64i,\\, 0]^T',
            latex: 'P(00) = 0.4608,\\quad P(10) = 0.5392',
            valueDisplay: 'Final Complex Interference Probabilities',
            tag: 'Formula-Defined',
            explanation: 'Exact Born distribution verified to 4 decimals: 0.4608 + 0.5392 = 1.0000.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Hermitian-Unitary Block Gate U₁ (p(λ) = (λ−1)²(λ+1)²)',
            gateName: 'Involutory Gate U₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\sum_{k=0}^{3} (U_1)_{j,k}\\,\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (1)(0.6) + 0 + 0 + 0 = 0.6',
              '\\psi_{1,1} = 0 + (0)(0.8) + (1)(0) + 0 = 0',
              '\\psi_{1,2} = 0 + (1)(0.8) + (0)(0) + 0 = 0.8',
              '\\psi_{1,3} = 0 + 0 + 0 + (-1)(0) = 0',
            ],
            arithmeticBreakdown: [
              '|00⟩ is an eigenstate with λ = +1 so 0.6|00⟩ stays fixed; |01⟩ swaps to |10⟩',
              'Norm check: 0.6² + 0.8² = 0.36 + 0.64 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.6^2 + 0 + 0.8^2 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd14t1-vieta', label: 'Spectrum {+1,+1,-1,-1}', latex: '\\det(U_1-\\lambda I)=0', role: 'operator' },
              { tokenId: 'd14t1-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0.6, 0, 0.8, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Pauli Z ⊗ I₂ Eigenvalue Sign Splitting U₂',
            gateName: 'Pauli Gate Z⊗I₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3} (U_2)_{j,k}\\,\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (1)(0.6) = 0.6',
              '\\psi_{2,1} = (1)(0) = 0',
              '\\psi_{2,2} = (-1)(0.8) = -0.8',
              '\\psi_{2,3} = (-1)(0) = 0',
            ],
            arithmeticBreakdown: [
              '|00⟩ lies in the λ = +1 eigenspace; |10⟩ lies in the λ = -1 eigenspace and picks up a minus sign',
              'Norm preserved: 0.6² + (-0.8)² = 1.00',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ -0.8 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.6^2 + 0 + (-0.8)^2 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd14t1-l1', label: 'Input |ψ₁⟩', latex: '[0.6, 0, 0.8, 0]^T', role: 'input' },
              { tokenId: 'd14t1-l2', label: 'Split |ψ₂⟩', latex: '[0.6, 0, -0.8, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Complex Unit-Circle Eigenphase Gate U₃ = diag(1, i, -i, -1)',
            gateName: 'Eigenphase Gate U₃',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & -i & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle,\\quad \\psi_{3,j} = \\sum_{k=0}^{3} (U_3)_{j,k}\\,\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (1)(0.6) = 0.6',
              '\\psi_{3,1} = (i)(0) = 0',
              '\\psi_{3,2} = (-i)(-0.8) = 0.8i',
              '\\psi_{3,3} = (-1)(0) = 0',
            ],
            arithmeticBreakdown: [
              'Characteristic polynomial p(λ) = (λ-1)(λ-i)(λ+i)(λ+1) = λ⁴ - 1 = 0 (the 4th roots of unity!)',
              '(-i)(-0.8) = +0.8i maps |10⟩ onto the positive imaginary axis',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '|0.6|^2 + 0 + |0.8i|^2 + 0 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd14t1-l2', label: 'Input |ψ₂⟩', latex: '[0.6, 0, -0.8, 0]^T', role: 'input' },
              { tokenId: 'd14t1-l3', label: 'Complex |ψ₃⟩', latex: '[0.6, 0, 0.8i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Complex-Eigenvalue Givens Rotation U₄ in {|00⟩, |10⟩}',
            gateName: 'Givens Rotation U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3} (U_4)_{j,k}\\,\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (0.8)(0.6) + (-0.6)(0.8i) = 0.48 - 0.48i',
              '\\psi_{4,1} = (1)(0) = 0',
              '\\psi_{4,2} = (0.6)(0.6) + (0.8)(0.8i) = 0.36 + 0.64i',
              '\\psi_{4,3} = (1)(0) = 0',
            ],
            arithmeticBreakdown: [
              'Real 2×2 block [[0.8,-0.6],[0.6,0.8]] has complex conjugate eigenvalues λ = 0.8 ± 0.6i (|λ| = 1)',
              'Born check: (0.48² + 0.48²) + (0.36² + 0.64²) = (0.2304 + 0.2304) + (0.1296 + 0.4096) = 0.4608 + 0.5392 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.48 - 0.48i \\\\ 0 \\\\ 0.36 + 0.64i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '|0.48 - 0.48i|^2 + |0.36 + 0.64i|^2 = 0.4608 + 0.5392 = 1.0000',
            traceTokens: [
              { tokenId: 'd14t1-l3', label: 'Input |ψ₃⟩', latex: '[0.6, 0, 0.8i, 0]^T', role: 'input' },
              { tokenId: 'd14t1-l4', label: 'Final |ψ₄⟩', latex: '[0.48-0.48i, 0, 0.36+0.64i, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'p_{U_1}(\\lambda) = (\\lambda-1)^2(\\lambda+1)^2 = 0, \\quad |\\psi_4\\rangle = (0.48-0.48i)|00\\rangle + (0.36+0.64i)|10\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector([0.6, 0.8, 0.0, 0.0])
U1 = Operator([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,-1]])
U2 = Operator(np.diag([1, 1, -1, -1]))
U3 = Operator(np.diag([1, 1j, -1j, -1]))
U4 = Operator([[0.8,0,-0.6,0],[0,1,0,0],[0.6,0,0.8,0],[0,0,0,1]])

print("Eigenvalues of U1:", np.sort(np.linalg.eigvals(U1.data).real))
print("Eigenvalues of U4:", np.round(np.linalg.eigvals(U4.data), 4))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 4 Statevector:", np.round(psi4.data, 4))
print("Layer 4 Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Eigenvalues of U1: [-1. -1.  1.  1.]
Eigenvalues of U4: [0.8+0.6j 0.8-0.6j 1. +0.j  1. +0.j ]
Layer 4 Statevector: [0.48-0.48j 0.  +0.j   0.36+0.64j 0.  +0.j  ]
Layer 4 Probabilities: [0.4608 0.     0.5392 0.    ]`,
      },
      useCase: {
        title: 'Molecular Ground-State Spectrum Validation via numpy.linalg.eigvalsh & Qiskit VQE',
        libraryMapping:
          'Before running a VQE or QPE circuit on quantum hardware, researchers benchmark small molecular Hamiltonians using `scipy.linalg.eigh` / `numpy.linalg.eigvalsh`, which solve det(H − λI) = 0 exploiting Hermitian symmetry.',
        algorithmicRole:
          'Eigenvalues directly define the energy gap Δ = E₁ − E₀ that dictates the runtime O(1/Δ²) of Adiabatic Quantum Computing and QAOA annealing schedules.',
        classicalAnalogy:
          'Directly mirrors Principal Component Analysis (PCA), where eigenvalues of the covariance matrix quantify the variance captured along each orthogonal principal axis.',
      },
      recap: [
        'Eigenvalues solve the characteristic polynomial equation p_A(λ) = det(A − λI) = 0.',
        'The sum of eigenvalues equals Tr(A) and their product equals det(A).',
        'Hermitian quantum observables always have real eigenvalues; unitary gates always have |λ_k| = 1.',
        'Real rotation matrices can have complex conjugate eigenvalues e^(±iθ) over ℂ even when all matrix entries are real.',
      ],
      visualizationConfig: {
        mode: 'euler-roots',
        defaultTheta: 1.6494,
        defaultPhi: 1.0517,
        defaultRadius: 1.0,
        caption: 'Unit-Circle Unitary Eigenvalues {1, i, -i, -1} & Complex Conjugate Spectrum 0.8 ± 0.6i',
      },
    },
    {
      id: 'd14-t2',
      dayNumber: 14,
      topicNumber: 2,
      title: 'Eigenvectors & Eigenspace Computation',
      subtitle:
        'Solving the homogeneous null-space system (A − λI)v = 0, geometric multiplicity dim(E_λ), and symmetric vs. antisymmetric SWAP eigenspaces',
      definition: {
        intuition:
          'Once an eigenvalue λ is found from det(A − λI) = 0, its corresponding eigenvectors are all non-zero vectors v satisfying the homogeneous linear system (A − λI)v = 0. Together with the zero vector, they form a closed subspace called the eigenspace E_λ = Null(A − λI). The dimension of E_λ is the geometric multiplicity of λ, which always satisfies 1 ≤ dim(E_λ) ≤ algebraic multiplicity.',
        formalLatex:
          'E_\\lambda = \\operatorname{Null}(A - \\lambda I) = \\{ v \\in \\mathbb{C}^n : (A - \\lambda I)v = 0 \\}, \\quad 1 \\le \\dim(E_\\lambda) \\le \\mu_{\\text{alg}}(\\lambda)',
        keyTerms: [
          {
            term: 'Eigenspace E_λ = Null(A − λI)',
            traceId: 'd14t2-esp',
            description:
              'Vector subspace of all eigenvectors sharing eigenvalue λ, computed by row-reducing (A − λI) to RREF.',
          },
          {
            term: 'Triplet (λ = +1) vs. Singlet (λ = -1) Eigenspaces of SWAP',
            traceId: 'd14t2-swap',
            description:
              'SWAP splits ℂ⁴ into a 3D symmetric eigenspace (|00⟩, |Ψ⁺⟩, |11⟩) and a 1D antisymmetric singlet eigenspace (|Ψ⁻⟩).',
          },
          {
            term: 'Orthogonal Eigenstate Decomposition',
            traceId: 'd14t2-decomp',
            description:
              'Any 2-qubit state splits uniquely into components inside each eigenspace, and each component simply scales by its eigenvalue λ.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In quantum physics, the eigenstates of the Hamiltonian H are the stationary states whose measurement probabilities never change over time (evolving only by global phase e^(-iEt/ℏ)). Moreover, the SWAP Test—a cornerstone quantum machine-learning subroutine for computing state overlap |⟨φ|ψ⟩|²—works by projecting two states onto the λ = +1 symmetric eigenspace vs. the λ = -1 antisymmetric eigenspace of the SWAP gate!',
        quantumDomains: [
          'The Quantum SWAP Test for Inner Product & Fidelity Estimation in QML',
          'Degenerate Code Subspaces (λ = +1 Simultaneous Eigenspace of Stabilizer Generators)',
          'Stationary Energy Eigenstates in Time-Independent Schrödinger Equation H|ψ_n⟩ = E_n|ψ_n⟩',
        ],
        coreIdentityLatex:
          'E_{+1}(\\text{SWAP}) = \\operatorname{span}\\!\\left\\{|00\\rangle, \\frac{|01\\rangle+|10\\rangle}{\\sqrt{2}}, |11\\rangle\\right\\}, \\quad E_{-1}(\\text{SWAP}) = \\operatorname{span}\\!\\left\\{\\frac{|01\\rangle-|10\\rangle}{\\sqrt{2}}\\right\\}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '(\\text{SWAP} - (-1)I_4)v = \\begin{bmatrix}2&0&0&0\\\\0&1&1&0\\\\0&1&1&0\\\\0&0&0&2\\end{bmatrix}v = 0 \\implies v_0 = 0,\\; v_1 + v_2 = 0,\\; v_3 = 0 \\implies |\\Psi^-\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix}0\\\\1\\\\-1\\\\0\\end{bmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Solve (SWAP − I₄)v = 0 for the 3-Dimensional Symmetric Eigenspace E_{+1}',
            formulaLatex:
              '\\begin{bmatrix}0&0&0&0\\\\0&-1&1&0\\\\0&1&-1&0\\\\0&0&0&0\\end{bmatrix}v = 0 \\implies v_1 = v_2,\\; v_0, v_3 \\text{ free} \\implies \\dim(E_{+1}) = 3',
            explanation:
              'Three free variables yield 3 orthonormal basis eigenvectors: |00⟩, (|01⟩+|10⟩)/√2, and |11⟩.',
            traceIds: ['d14t2-esp', 'd14t2-swap'],
          },
          {
            stepNumber: 2,
            title: 'Solve (SWAP + I₄)v = 0 for the 1-Dimensional Antisymmetric Eigenspace E_{-1}',
            formulaLatex:
              'v_0 = 0,\\; v_2 = -v_1,\\; v_3 = 0 \\implies \\dim(E_{-1}) = 1,\\quad |\\Psi^-\\rangle = \\tfrac{1}{\\sqrt{2}}(|01\\rangle - |10\\rangle)',
            explanation:
              'The singlet Bell state |Ψ⁻⟩ is the unique normalized eigenvector with eigenvalue -1.',
            traceIds: ['d14t2-swap'],
          },
          {
            stepNumber: 3,
            title: 'Decompose Any State Into Eigenspace Projections Before Applying SWAP',
            formulaLatex:
              '|\\psi_0\\rangle = [0, 0.6, 0.8, 0]^T = \\underbrace{[0, 0.7, 0.7, 0]^T}_{\\in E_{+1}} + \\underbrace{[0, -0.1, 0.1, 0]^T}_{\\in E_{-1}}',
            explanation:
              'Applying SWAP leaves the E_{+1} part invariant (+1) and negates the E_{-1} part (-1): [0, 0.7+0.1, 0.7-0.1, 0]ᵀ = [0, 0.8, 0.6, 0]ᵀ!',
            traceIds: ['d14t2-decomp', 'd14t2-l1'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Eigenspace Projection & Purification: From Mixed Symmetric/Antisymmetric Input to Pure Triplet Eigenstate |11⟩',
        scenarioDescription:
          'Begin with |ψ₀⟩ = [0, 0.6, 0.8, 0]ᵀ, which holds 98% probability in SWAP’s λ = +1 symmetric eigenspace (0.7² + 0.7² = 0.98) and 2% in the λ = -1 singlet eigenspace ((-0.1)² + 0.1² = 0.02). Layer 1 applies U₁ = SWAP (scaling E_{+1} by +1 and E_{-1} by -1); Layer 2 applies a symmetric block phase U₂ = diag(1, i, i, 1); Layer 3 collapses the middle subspace onto |01⟩ via orthogonal reflection U₃; and Layer 4 maps |01⟩ into the pure λ = +1 SWAP eigenstate |11⟩ via U₄.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0 \\\\ 0.6 \\\\ 0.8 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 0.7 \\\\ 0.7 \\\\ 0 \\end{bmatrix}_{E_{+1}} + \\begin{bmatrix} 0 \\\\ -0.1 \\\\ 0.1 \\\\ 0 \\end{bmatrix}_{E_{-1}}',
        taggedValues: [
          {
            id: 'd14t2-v1',
            symbol: '|\\psi_0\\rangle = [0, 0.6, 0.8, 0]^T',
            latex: 'P(E_{+1}) = 0.98,\\quad P(E_{-1}) = 0.02',
            valueDisplay: 'Initial Mixed-Eigenspace Vector',
            tag: 'User-Defined',
            explanation: 'Superposition across both SWAP eigenspaces with exact rational components.',
          },
          {
            id: 'd14t2-v2',
            symbol: '\\dim(E_{+1}) = 3,\\; \\dim(E_{-1}) = 1',
            latex: '\\dim(E_{+1}) + \\dim(E_{-1}) = 3 + 1 = 4 = \\dim(\\mathbb{C}^4)',
            valueDisplay: 'Complete Orthogonal Eigenspace Split',
            tag: 'Constant',
            explanation: 'Because SWAP is Hermitian, its eigenspaces are mutually orthogonal and span all of ℂ⁴.',
          },
          {
            id: 'd14t2-v3',
            symbol: '|\\psi_4\\rangle = [0, 0, 0, 1]^T = |11\\rangle \\in E_{+1}',
            latex: '\\text{SWAP}|\\psi_4\\rangle = (+1)|\\psi_4\\rangle',
            valueDisplay: 'Pure Symmetric Eigenstate Output',
            tag: 'Formula-Defined',
            explanation: 'After 4 layers, 100% probability resides inside the λ = +1 symmetric eigenspace.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — SWAP Gate Action on Symmetric & Antisymmetric Eigenspaces',
            gateName: 'SWAP Gate U₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = \\text{SWAP}|\\psi_0\\rangle = (+1)|\\psi_{+1}\\rangle + (-1)|\\psi_{-1}\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (1)(0) = 0',
              '\\psi_{1,1} = (1)(0.8) = 0.8 = 0.7 - (-0.1)',
              '\\psi_{1,2} = (1)(0.6) = 0.6 = 0.7 - (+0.1)',
              '\\psi_{1,3} = (1)(0) = 0',
            ],
            arithmeticBreakdown: [
              'Verifies eigenspace decomposition: (+1)[0,0.7,0.7,0]ᵀ + (-1)[0,-0.1,0.1,0]ᵀ = [0, 0.8, 0.6, 0]ᵀ',
              'Unit norm preserved: 0.8² + 0.6² = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0 \\\\ 0.8 \\\\ 0.6 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0 + 0.8^2 + 0.6^2 + 0 = 0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd14t2-decomp', label: 'Eigenspace Split', latex: 'E_{+1} \\oplus E_{-1}', role: 'operator' },
              { tokenId: 'd14t2-l1', label: 'Swapped |ψ₁⟩', latex: '[0, 0.8, 0.6, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Symmetric-Block Imaginary Phase Gate U₂ = diag(1, i, i, 1)',
            gateName: 'Symmetric Phase U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3} (U_2)_{j,k}\\,\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (1)(0) = 0',
              '\\psi_{2,1} = (i)(0.8) = 0.8i',
              '\\psi_{2,2} = (i)(0.6) = 0.6i',
              '\\psi_{2,3} = (1)(0) = 0',
            ],
            arithmeticBreakdown: [
              'Because U₂ commutes with SWAP, it leaves both E_{+1} and E_{-1} invariant as subspaces',
              'Norm check: |0.8i|² + |0.6i|² = 0.64 + 0.36 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0 \\\\ 0.8i \\\\ 0.6i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '|0.8i|^2 + |0.6i|^2 = 0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd14t2-l1', label: 'Input |ψ₁⟩', latex: '[0, 0.8, 0.6, 0]^T', role: 'input' },
              { tokenId: 'd14t2-l2', label: 'Phased |ψ₂⟩', latex: '[0, 0.8i, 0.6i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Middle-Block Orthogonal Focusing Reflection U₃',
            gateName: 'Focusing Reflector U₃',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0.8 & 0.6 & 0 \\\\ 0 & 0.6 & -0.8 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle,\\quad \\psi_{3,j} = \\sum_{k=0}^{3} (U_3)_{j,k}\\,\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (1)(0) = 0',
              '\\psi_{3,1} = (0.8)(0.8i) + (0.6)(0.6i) = 0.64i + 0.36i = i',
              '\\psi_{3,2} = (0.6)(0.8i) + (-0.8)(0.6i) = 0.48i - 0.48i = 0',
              '\\psi_{3,3} = (1)(0) = 0',
            ],
            arithmeticBreakdown: [
              'Concentrates 100% of the middle-block amplitude onto |01⟩ with phase +i',
              'Destructive cancellation in row 2 eliminates |10⟩ completely',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ i \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0 + |i|^2 + 0 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd14t2-l2', label: 'Input |ψ₂⟩', latex: '[0, 0.8i, 0.6i, 0]^T', role: 'input' },
              { tokenId: 'd14t2-l3', label: 'Focused |ψ₃⟩', latex: '[0, i, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Target Triplet Eigenspace Injection U₄',
            gateName: 'Controlled Phase-Swap U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & -i \\\\ 0 & 0 & 1 & 0 \\\\ 0 & -i & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3} (U_4)_{j,k}\\,\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (1)(0) = 0',
              '\\psi_{4,1} = (-i)(0) = 0',
              '\\psi_{4,2} = (1)(0) = 0',
              '\\psi_{4,3} = (-i)(i) = -i^2 = +1.0',
            ],
            arithmeticBreakdown: [
              'Maps i|01⟩ directly to (-i)(i)|11⟩ = +1.0|11⟩',
              'Final state |11⟩ satisfies SWAP|11⟩ = (+1)|11⟩: 100% pure eigenstate in E_{+1}!',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0 \\\\ 1.0 \\end{bmatrix} = |11\\rangle \\in E_{+1}(\\text{SWAP})',
            probabilityVerificationLatex: '0 + 0 + 0 + |1.0|^2 = 1.00',
            traceTokens: [
              { tokenId: 'd14t2-l3', label: 'Input |ψ₃⟩', latex: '[0, i, 0, 0]^T', role: 'input' },
              { tokenId: 'd14t2-l4', label: 'Pure Eigenstate |11⟩', latex: '|11\\rangle \\in E_{+1}', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = |11\\rangle \\in E_{+1}(\\text{SWAP}), \\qquad \\operatorname{SWAP}|\\psi_4\\rangle = (+1)|\\psi_4\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector([0.0, 0.6, 0.8, 0.0])
U1 = Operator([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]])  # SWAP
U2 = Operator(np.diag([1, 1j, 1j, 1]))
U3 = Operator([[1,0,0,0],[0,0.8,0.6,0],[0,0.6,-0.8,0],[0,0,0,1]])
U4 = Operator([[1,0,0,0],[0,0,0,-1j],[0,0,1,0],[0,-1j,0,0]])

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1 (SWAP):", np.round(psi1.data, 4))
print("Layer 2:", np.round(psi2.data, 4))
print("Layer 3:", np.round(psi3.data, 4))
print("Layer 4:", np.round(psi4.data, 4))
print("SWAP|psi4> == |psi4>:", np.allclose(U1.data @ psi4.data, psi4.data))`,
        expectedOutput: `Layer 1 (SWAP): [0. +0.j 0.8+0.j 0.6+0.j 0. +0.j]
Layer 2: [0.+0.j  0.+0.8j 0.+0.6j 0.+0.j ]
Layer 3: [0.+0.j 0.+1.j 0.+0.j 0.+0.j]
Layer 4: [0.+0.j 0.+0.j 0.+0.j 1.+0.j]
SWAP|psi4> == |psi4>: True`,
      },
      useCase: {
        title: 'Quantum SWAP Test & Stabilizer Code Eigenspaces in PennyLane / Qiskit',
        libraryMapping:
          'In Qiskit and PennyLane, applying `H` on an ancilla, `CSWAP` on two state registers, and `H` again measures the ancilla probability P(0) = (1 + |⟨φ|ψ⟩|²)/2 directly from the projection onto SWAP’s symmetric E_{+1} eigenspace.',
        algorithmicRole:
          'Defines every Quantum Error Correction code (Surface Code, Steane Code) as the common λ = +1 eigenspace of commuting Pauli stabilizer matrices.',
        classicalAnalogy:
          'Similar to finding invariant steady-state distributions (eigenvectors with λ = 1) of Google PageRank Markov transition matrices.',
      },
      recap: [
        'For each eigenvalue λ, eigenvectors are the non-zero solutions of (A − λI)v = 0.',
        'The eigenspace E_λ = Null(A − λI) is a closed subspace whose dimension is the geometric multiplicity.',
        'SWAP decomposes ℂ⁴ orthogonally into a 3D symmetric triplet space (λ = +1) and 1D singlet space (λ = -1).',
        'Every vector splits uniquely across eigenspaces, where the operator acts as pure scalar multiplication by λ.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: Math.PI,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Pure Triplet Eigenstate |11⟩ (South Pole) & Symmetric/Antisymmetric SWAP Subspaces',
      },
    },
    {
      id: 'd14-t3',
      dayNumber: 14,
      topicNumber: 3,
      title: 'Matrix Diagonalization (A = PDP⁻¹)',
      subtitle:
        'Factoring an operator into its eigenvector basis P and diagonal eigenvalue matrix D, unitary diagonalization A = UDU†, and decoupled evolution',
      definition: {
        intuition:
          'An n×n matrix A is diagonalizable if it has n linearly independent eigenvectors forming the columns of an invertible matrix P. Writing AP = PD and right-multiplying by P⁻¹ yields the factorization A = PDP⁻¹, where D = diag(λ₁, …, λₙ) contains the eigenvalues in the exact same order as the eigenvector columns of P. For Hermitian and Unitary quantum matrices, P can always be chosen unitary (P⁻¹ = P†).',
        formalLatex:
          'A = P D P^{-1}, \\quad D = \\operatorname{diag}(\\lambda_1, \\lambda_2, \\dots, \\lambda_n), \\quad P = \\begin{bmatrix} v_1 & v_2 & \\cdots & v_n \\end{bmatrix}',
        keyTerms: [
          {
            term: 'Eigenbasis Matrix P & Diagonal Matrix D',
            traceId: 'd14t3-pdp',
            description:
              'Column k of P is the eigenvector v_k corresponding strictly to the k-th diagonal entry λ_k of D.',
          },
          {
            term: 'Unitary Diagonalization A = U D U†',
            traceId: 'd14t3-udu',
            description:
              'Every Hermitian, Unitary, and Normal matrix in quantum mechanics is unitarily diagonalizable with orthonormal columns in U.',
          },
          {
            term: 'Decoupled Eigenbasis Execution',
            traceId: 'd14t3-decouple',
            description:
              'Applying A = P D P† transforms to the eigenbasis (P†), scales each mode independently (D), and transforms back (P).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Matrix diagonalization is the engine behind Hamiltonian simulation and quantum circuit compilation: a dense, coupled multi-qubit Hamiltonian H becomes completely uncoupled once rotated into its eigenbasis H = U D U†! In that basis, time evolution e^(-iHt) = U e^(-iDt) U† reduces to applying simple independent single-component phase factors e^(-iλ_k t).',
        quantumDomains: [
          'Exact Hamiltonian Time Evolution e^(-iHt) = U diag(e^(-iE_k t)) U†',
          'Exact Diagonalization (ED) Benchmarks for Quantum Many-Body Spin Chains',
          'Diagonalizing Density Matrices ρ = ∑ p_k |ψ_k⟩⟨ψ_k| to Compute Von Neumann Entropy',
        ],
        coreIdentityLatex:
          'A = P D P^T \\implies A\\,|\\psi\\rangle = P\\!\\left(D\\,(P^T|\\psi\\rangle)\\right)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'A = \\begin{bmatrix}0.28 & 0.96 & 0 & 0 \\\\ 0.96 & -0.28 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1\\end{bmatrix} = \\underbrace{\\begin{bmatrix}0.8&-0.6&0&0\\\\0.6&0.8&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}}_{P} \\underbrace{\\begin{bmatrix}1&0&0&0\\\\0&-1&0&0\\\\0&0&1&0\\\\0&0&0&-1\\end{bmatrix}}_{D} \\underbrace{\\begin{bmatrix}0.8&0.6&0&0\\\\-0.6&0.8&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}}_{P^T}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Eigenvalues λ ∈ {+1, -1, +1, -1} and Orthonormal Eigenvector Columns of P',
            formulaLatex:
              'v_0 = [0.8, 0.6, 0, 0]^T\\;(\\lambda_0=+1), \\quad v_1 = [-0.6, 0.8, 0, 0]^T\\;(\\lambda_1=-1)',
            explanation:
              'Check orthogonality: v₀·v₁ = (0.8)(-0.6) + (0.6)(0.8) = 0, and unit norm: 0.8² + 0.6² = 1.',
            traceIds: ['d14t3-pdp', 'd14t3-udu'],
          },
          {
            stepNumber: 2,
            title: 'Verify Reconstruction of Top-Left 2×2 Block of A = P D Pᵀ Explicitly',
            formulaLatex:
              'A_{00} = 0.8^2(1) + (-0.6)^2(-1) = 0.28, \\quad A_{01} = (0.8)(0.6)(1) + (-0.6)(0.8)(-1) = 0.96, \\quad A_{11} = 0.6^2 - 0.8^2 = -0.28',
            explanation:
              'Exact rational reconstruction confirms A = P D Pᵀ with zero rounding error.',
            traceIds: ['d14t3-pdp'],
          },
          {
            stepNumber: 3,
            title: 'Execute A|ψ₀⟩ via the 3-Stage Diagonalization Pipeline P · D · Pᵀ',
            formulaLatex:
              '|\\psi_1\\rangle = P^T|\\psi_0\\rangle \\xrightarrow{D} |\\psi_2\\rangle = D|\\psi_1\\rangle \\xrightarrow{P} |\\psi_3\\rangle = P|\\psi_2\\rangle = A|\\psi_0\\rangle',
            explanation:
              'Decouples coupled off-diagonal 0.96 mixing into a trivial diagonal sign flip in the eigenbasis.',
            traceIds: ['d14t3-decouple', 'd14t3-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Unitary Diagonalization Pipeline: Executing Dense Operator A = P D Pᵀ on |ψ₀⟩ = [0.6, 0.8, 0, 0]ᵀ',
        scenarioDescription:
          'Given the coupled 2-qubit Hermitian-Unitary operator A = [[0.28, 0.96, 0, 0], [0.96, -0.28, 0, 0], [0, 0, 1, 0], [0, 0, 0, -1]] and input state |ψ₀⟩ = [0.6, 0.8, 0, 0]ᵀ, Layer 1 transforms into the eigenbasis via U₁ = Pᵀ; Layer 2 applies the diagonal eigenvalue matrix U₂ = D = diag(1, -1, 1, -1); Layer 3 transforms back via U₃ = P, exactly matching A|ψ₀⟩ = [0.936, 0.352, 0, 0]ᵀ; and Layer 4 applies a relative phase gate U₄ = diag(1, i, 1, 1).',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.6 \\\\ 0.8 \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd14t3-v1',
            symbol: 'A_{00} = 0.28,\\; A_{01} = 0.96,\\; A_{11} = -0.28',
            latex: 'A = P D P^T,\\quad |\\psi_0\\rangle = [0.6, 0.8, 0, 0]^T',
            valueDisplay: 'Coupled Hermitian-Unitary Operator & Input',
            tag: 'User-Defined',
            explanation: 'Non-diagonal 4×4 matrix with exact rational eigenvectors from the 3-4-5 triangle.',
          },
          {
            id: 'd14t3-v2',
            symbol: 'D = \\operatorname{diag}(1, -1, 1, -1),\\; P^T P = I_4',
            latex: 'P^{-1} = P^T = \\begin{bmatrix}0.8&0.6&0&0\\\\-0.6&0.8&0&0\\\\0&0&1&0\\\\0&0&0&1\\end{bmatrix}',
            valueDisplay: 'Orthonormal Eigenbasis & Diagonal Spectrum',
            tag: 'Constant',
            explanation: 'Orthogonal transition matrix ensuring P⁻¹ = Pᵀ.',
          },
          {
            id: 'd14t3-v3',
            symbol: '|\\psi_3\\rangle = A|\\psi_0\\rangle = [0.936, 0.352, 0, 0]^T',
            latex: '|\\psi_4\\rangle = [0.936, 0.352i, 0, 0]^T,\\quad 0.936^2 + 0.352^2 = 1.0000',
            valueDisplay: 'Exact Diagonalized Output Vector',
            tag: 'Formula-Defined',
            explanation: 'Verified identical to direct matrix multiplication A|ψ₀⟩ to 6 decimal places.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Transform Into Eigenbasis via U₁ = Pᵀ',
            gateName: 'Eigenbasis Map Pᵀ',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.8 & 0.6 & 0 & 0 \\\\ -0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = P^T|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\sum_{k=0}^{3} (U_1)_{j,k}\\,\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (0.8)(0.6) + (0.6)(0.8) = 0.48 + 0.48 = 0.96',
              '\\psi_{1,1} = (-0.6)(0.6) + (0.8)(0.8) = -0.36 + 0.64 = 0.28',
              '\\psi_{1,2} = 0,\\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Projects |ψ₀⟩ onto eigenvector v₀ (weight 0.96) and eigenvector v₁ (weight 0.28)',
              'Norm check: 0.96² + 0.28² = 0.9216 + 0.0784 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.96 \\\\ 0.28 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.96^2 + 0.28^2 = 0.9216 + 0.0784 = 1.0000',
            traceTokens: [
              { tokenId: 'd14t3-udu', label: 'Inverse Eigenbasis Pᵀ', latex: 'P^T', role: 'operator' },
              { tokenId: 'd14t3-l1', label: 'Eigenbasis Coords |ψ₁⟩', latex: '[0.96, 0.28, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Apply Diagonal Eigenvalue Matrix U₂ = D = diag(1, -1, 1, -1)',
            gateName: 'Diagonal Spectrum D',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = D|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\lambda_j\\,\\psi_{1,j}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (+1)(0.96) = 0.96',
              '\\psi_{2,1} = (-1)(0.28) = -0.28',
              '\\psi_{2,2} = (+1)(0) = 0,\\quad \\psi_{2,3} = (-1)(0) = 0',
            ],
            arithmeticBreakdown: [
              'Zero cross-terms! Each eigenmode simply multiplies by its scalar eigenvalue λ_k',
              'Norm remains 0.9216 + 0.0784 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.96 \\\\ -0.28 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.96^2 + (-0.28)^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd14t3-l1', label: 'Eigenbasis Input', latex: '[0.96, 0.28, 0, 0]^T', role: 'input' },
              { tokenId: 'd14t3-l2', label: 'Scaled Modes D|ψ₁⟩', latex: '[0.96, -0.28, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Return to Computational Basis via U₃ = P (Completing A = P D Pᵀ)',
            gateName: 'Eigenbasis Inverse P',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = P|\\psi_2\\rangle = (P D P^T)|\\psi_0\\rangle = A|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (0.8)(0.96) + (-0.6)(-0.28) = 0.768 + 0.168 = 0.936',
              '\\psi_{3,1} = (0.6)(0.96) + (0.8)(-0.28) = 0.576 - 0.224 = 0.352',
              '\\psi_{3,2} = 0,\\quad \\psi_{3,3} = 0',
            ],
            arithmeticBreakdown: [
              'Direct check with A|ψ₀⟩: 0.28(0.6) + 0.96(0.8) = 0.168 + 0.768 = 0.936; 0.96(0.6) − 0.28(0.8) = 0.576 − 0.224 = 0.352!',
              'Norm² check: 0.936² + 0.352² = 0.876096 + 0.123904 = 1.000000',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.936 \\\\ 0.352 \\\\ 0 \\\\ 0 \\end{bmatrix} = A|\\psi_0\\rangle',
            probabilityVerificationLatex: '0.936^2 + 0.352^2 = 0.876096 + 0.123904 = 1.000000',
            traceTokens: [
              { tokenId: 'd14t3-decouple', label: 'Recombined P D Pᵀ', latex: 'A|\\psi_0\\rangle', role: 'operator' },
              { tokenId: 'd14t3-l3', label: 'Exact Output |ψ₃⟩', latex: '[0.936, 0.352, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Relative Phase Gate U₄ = diag(1, i, 1, 1)',
            gateName: 'Phase Gate U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3} (U_4)_{j,k}\\,\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (1)(0.936) = 0.936',
              '\\psi_{4,1} = (i)(0.352) = 0.352i',
              '\\psi_{4,2} = 0,\\quad \\psi_{4,3} = 0',
            ],
            arithmeticBreakdown: [
              'Imparts a +90° relative phase to |01⟩ while preserving Born probabilities [0.8761, 0.1239, 0, 0]',
              'Full 4-layer norm strictly preserved at 1.000000',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.936 \\\\ 0.352i \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '|0.936|^2 + |0.352i|^2 = 0.8761 + 0.1239 = 1.0000',
            traceTokens: [
              { tokenId: 'd14t3-l3', label: 'Input |ψ₃⟩', latex: '[0.936, 0.352, 0, 0]^T', role: 'input' },
              { tokenId: 'd14t3-l4', label: 'Final |ψ₄⟩', latex: '[0.936, 0.352i, 0, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'A = P D P^T, \\quad |\\psi_4\\rangle = U_4 P D P^T |\\psi_0\\rangle = 0.936|00\\rangle + 0.352i|01\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector([0.6, 0.8, 0.0, 0.0])
P = Operator([[0.8,-0.6,0,0],[0.6,0.8,0,0],[0,0,1,0],[0,0,0,1]])
D = Operator(np.diag([1, -1, 1, -1]))
U4 = Operator(np.diag([1, 1j, 1, 1]))

A_reconstructed = P.data @ D.data @ P.data.T
print("A top-left 2x2:\\n", np.round(A_reconstructed[:2, :2].real, 4))

psi1 = psi0.evolve(P.adjoint())
psi2 = psi1.evolve(D)
psi3 = psi2.evolve(P)
psi4 = psi3.evolve(U4)

print("Layer 1 (P^T):", np.round(psi1.data.real, 4))
print("Layer 2 (D):", np.round(psi2.data.real, 4))
print("Layer 3 (P):", np.round(psi3.data.real, 4))
print("Layer 4 (U4):", np.round(psi4.data, 4))
print("Matches direct A|psi0>:", np.allclose(psi3.data, A_reconstructed @ psi0.data))`,
        expectedOutput: `A top-left 2x2:
 [[ 0.28  0.96]
 [ 0.96 -0.28]]
Layer 1 (P^T): [0.96 0.28 0.   0.  ]
Layer 2 (D): [ 0.96 -0.28  0.    0.  ]
Layer 3 (P): [0.936 0.352 0.    0.   ]
Layer 4 (U4): [0.936+0.j    0.   +0.352j 0.   +0.j    0.   +0.j   ]
Matches direct A|psi0>: True`,
      },
      useCase: {
        title: 'Diagonalizing Quantum Hamiltonians & Density Matrices via scipy.linalg.eigh',
        libraryMapping:
          'Using `vals, vecs = np.linalg.eigh(H)`, the columns of `vecs` form P and `np.diag(vals)` forms D so `vecs @ np.diag(vals) @ vecs.conj().T == H`, enabling instant computation of `expm(-1j * H * t)`.',
        algorithmicRole:
          'Turns coupled multi-qubit spin Hamiltonians (Heisenberg, Ising) into diagonal phase circuits once the diagonalizing unitary U (e.g., QFT or Bogoliubov transform) is known.',
        classicalAnalogy:
          'Identical to decoupling a system of coupled springs into independent normal modes of vibration in classical mechanics.',
      },
      recap: [
        'A = PDP⁻¹ factors an operator into its eigenvector columns P and diagonal eigenvalues D.',
        'All Hermitian and Unitary quantum operators are unitarily diagonalizable: A = UDU†.',
        'Applying A via P · D · P† decouples off-diagonal mixing into independent scalar eigenvalue multiplications.',
        'Unitary diagonalization is the mathematical basis for exact time evolution e^(-iHt) = Ue^(-iDt)U†.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.7202,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption: 'Diagonalized Quantum State [0.936, 0.352i]ᵀ on the 3D Bloch Sphere',
      },
    },
    {
      id: 'd14-t4',
      dayNumber: 14,
      topicNumber: 4,
      title: 'Computing Matrix Powers (Aᵏ) via Diagonalization',
      subtitle:
        'Rapid exponentiation Aᵏ = P Dᵏ P⁻¹ (telescoping P⁻¹P = I), fractional gate roots √U = P D^(1/2) P†, and QPE controlled-U^(2^j) powers',
      definition: {
        intuition:
          'Multiplying an n×n matrix A by itself k times naively requires k − 1 full matrix multiplications. Once A is diagonalized as A = PDP⁻¹, every interior pair P⁻¹P cancels to the identity matrix I, collapsing the entire k-fold product into Aᵏ = P Dᵏ P⁻¹! Because D is diagonal, raising D to any integer, negative, or even fractional power k simply raises each scalar eigenvalue λ_j to the power k: Dᵏ = diag(λ₁ᵏ, …, λₙᵏ).',
        formalLatex:
          'A^k = (P D P^{-1})^k = P D (P^{-1}P) D \\cdots (P^{-1}P) D P^{-1} = P D^k P^{-1}, \\quad D^k = \\operatorname{diag}(\\lambda_1^k, \\dots, \\lambda_n^k)',
        keyTerms: [
          {
            term: 'Interior Telescoping Identity P⁻¹P = I',
            traceId: 'd14t4-tele',
            description:
              'Adjacent P⁻¹ and P factors cancel across k copies of A, leaving only one outer P and one outer P⁻¹.',
          },
          {
            term: 'Fractional Quantum Gate Powers U^t = P D^t P†',
            traceId: 'd14t4-frac',
            description:
              'Defines fractional gates like √X, √SWAP, and T = Z^(1/4) by taking fractional powers of the diagonal eigenvalues.',
          },
          {
            term: 'Cyclic Periodicity D^r = I ⟹ A^r = I',
            traceId: 'd14t4-period',
            description:
              'When all eigenvalues are r-th roots of unity (λ_j^r = 1), the entire matrix returns to the identity on the r-th power.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Quantum Phase Estimation (QPE) and Shor’s Algorithm require applying exponentially large unitary powers U^(2^0), U^(2^1), U^(2^2), …, U^(2^(m-1)). Similarly, continuous-time quantum simulation U(t) = e^(-iHt) and fractional entangling gates such as √SWAP (native to spin-qubit quantum dot processors) are defined and computed directly via diagonalization U^t = P diag(e^(i t φ_j)) P†.',
        quantumDomains: [
          'Controlled-U^(2^j) Modular Exponentiation Powers in QPE & Shor’s Algorithm',
          'Fractional Native Hardware Gates (√X, √SWAP, √iSWAP) via P D^(1/2) P†',
          'Discrete-Time Quantum Walks U^t = P D^t P† over Large Step Counts t',
        ],
        coreIdentityLatex:
          'U^k = P\\,\\operatorname{diag}(e^{ik\\phi_0}, e^{ik\\phi_1}, e^{ik\\phi_2}, e^{ik\\phi_3})\\,P^\\dagger',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'A = P\\,\\operatorname{diag}(1, i, -1, -i)\\,P^T \\implies A^3 = P\\,\\operatorname{diag}(1, -i, -1, i)\\,P^T, \\quad A^4 = P\\,I_4\\,P^T = I_4',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Diagonal Powers D¹, D², D³, and D⁴ Element-by-Element',
            formulaLatex:
              'D = \\operatorname{diag}(1, i, -1, -i) \\implies D^2 = \\operatorname{diag}(1, -1, 1, -1),\\; D^3 = \\operatorname{diag}(1, -i, -1, i),\\; D^4 = I_4',
            explanation:
              'Using i³ = -i and (-i)³ = +i evaluates D³ instantaneously without any matrix multiplications.',
            traceIds: ['d14t4-tele', 'd14t4-period'],
          },
          {
            stepNumber: 2,
            title: 'Evaluate A³|ψ₀⟩ Using P D³ Pᵀ in Three Elementary Steps',
            formulaLatex:
              'A^3|\\psi_0\\rangle = P\\!\\left(D^3 (P^T|\\psi_0\\rangle)\\right) = [0.64 - 0.36i,\\, 0.48 + 0.48i,\\, 0,\\, 0]^T',
            explanation:
              'Saves repeating dense complex matrix multiplications while remaining 100% exact.',
            traceIds: ['d14t4-tele', 'd14t4-l3'],
          },
          {
            stepNumber: 3,
            title: 'Verify Period-4 Closure A · A³|ψ₀⟩ = A⁴|ψ₀⟩ = |ψ₀⟩',
            formulaLatex:
              'A_{00}=0.64+0.36i,\\; A_{01}=A_{10}=0.48-0.48i,\\; A_{11}=0.36+0.64i \\implies A(A^3|\\psi_0\\rangle) = |\\psi_0\\rangle',
            explanation:
              'Because D⁴ = I₄, applying one final factor of A cancels all complex interference back to [1, 0, 0, 0]ᵀ!',
            traceIds: ['d14t4-period', 'd14t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Fast Matrix Power & Period-4 Closure: Computing A³|00⟩ via P D³ Pᵀ and Verifying A·A³|00⟩ = I₄|00⟩',
        scenarioDescription:
          'Define the complex 2-qubit unitary A = P D Pᵀ with P = [[0.8,-0.6,0,0],[0.6,0.8,0,0],[0,0,1,0],[0,0,0,1]] and D = diag(1, i, -1, -i). Starting from |ψ₀⟩ = |00⟩ = [1, 0, 0, 0]ᵀ, Layers 1–3 compute the 3rd matrix power A³|00⟩ via diagonalization: Layer 1 applies Pᵀ, Layer 2 applies D³ = diag(1, -i, -1, i), and Layer 3 applies P to obtain A³|00⟩ = [0.64 − 0.36i, 0.48 + 0.48i, 0, 0]ᵀ. Layer 4 then multiplies directly by the dense complex matrix A = P D Pᵀ, verifying exact period-4 return A⁴|00⟩ = |00⟩!',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd14t4-v1',
            symbol: 'k = 3,\\quad P_{00} = 0.8,\\; P_{10} = 0.6',
            latex: 'D = \\operatorname{diag}(1, i, -1, -i),\\quad |\\psi_0\\rangle = |00\\rangle',
            valueDisplay: 'Target Power k = 3 & Eigenbasis P',
            tag: 'User-Defined',
            explanation: 'Chosen to demonstrate rapid 3rd-power evaluation and exact period-4 identity closure.',
          },
          {
            id: 'd14t4-v2',
            symbol: 'i^3 = -i,\\; (-i)^3 = +i,\\; i^4 = 1',
            latex: 'D^3 = \\operatorname{diag}(1, -i, -1, i),\\quad D^4 = I_4',
            valueDisplay: '4th Roots of Unity Power Table',
            tag: 'Constant',
            explanation: 'Cyclic powers of the imaginary unit i give exact diagonal powers.',
          },
          {
            id: 'd14t4-v3',
            symbol: 'A^3|00\\rangle = [0.64-0.36i,\\, 0.48+0.48i,\\, 0,\\, 0]^T',
            latex: 'A(A^3|00\\rangle) = A^4|00\\rangle = [1, 0, 0, 0]^T',
            valueDisplay: '3rd Power & Exact Identity Closure',
            tag: 'Formula-Defined',
            explanation: 'Demonstrates 0.5392 + 0.4608 = 1.0000 in Layer 3 and exact cancellation in Layer 4.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Change to Eigenbasis via U₁ = Pᵀ',
            gateName: 'Eigenbasis Map Pᵀ',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.8 & 0.6 & 0 & 0 \\\\ -0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = P^T|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\sum_{k=0}^{3} (U_1)_{j,k}\\,\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (0.8)(1) = 0.8',
              '\\psi_{1,1} = (-0.6)(1) = -0.6',
              '\\psi_{1,2} = 0,\\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Extracts Column 0 of Pᵀ: [0.8, -0.6, 0, 0]ᵀ',
              'Norm check: 0.8² + (-0.6)² = 0.64 + 0.36 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.8 \\\\ -0.6 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.8^2 + (-0.6)^2 = 1.00',
            traceTokens: [
              { tokenId: 'd14t4-tele', label: 'Outer Inverse Pᵀ', latex: 'P^T', role: 'operator' },
              { tokenId: 'd14t4-l1', label: 'Eigenbasis |ψ₁⟩', latex: '[0.8, -0.6, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Apply Cubed Diagonal Matrix U₂ = D³ = diag(1, -i, -1, i)',
            gateName: 'Cubed Eigenvalues D³',
            matrixLatex:
              'U_2 = D^3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = D^3|\\psi_1\\rangle,\\quad \\psi_{2,j} = (\\lambda_j)^3\\,\\psi_{1,j}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (1)^3(0.8) = 0.8',
              '\\psi_{2,1} = (i)^3(-0.6) = (-i)(-0.6) = 0.6i',
              '\\psi_{2,2} = (-1)^3(0) = 0,\\quad \\psi_{2,3} = (-i)^3(0) = 0',
            ],
            arithmeticBreakdown: [
              'Computes 3rd power of D in a single scalar multiplication per component',
              '(-i)(-0.6) = +0.6i preserves unit norm 0.64 + 0.36 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.8 \\\\ 0.6i \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '|0.8|^2 + |0.6i|^2 = 0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd14t4-l1', label: 'Input |ψ₁⟩', latex: '[0.8, -0.6, 0, 0]^T', role: 'input' },
              { tokenId: 'd14t4-l2', label: 'Cubed Modes D³|ψ₁⟩', latex: '[0.8, 0.6i, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Return to Standard Basis via U₃ = P (Yielding Exact A³|00⟩)',
            gateName: 'Eigenbasis P',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = P|\\psi_2\\rangle = (P D^3 P^T)|\\psi_0\\rangle = A^3|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (0.8)(0.8) + (-0.6)(0.6i) = 0.64 - 0.36i',
              '\\psi_{3,1} = (0.6)(0.8) + (0.8)(0.6i) = 0.48 + 0.48i',
              '\\psi_{3,2} = 0,\\quad \\psi_{3,3} = 0',
            ],
            arithmeticBreakdown: [
              'P(00) = 0.64² + (-0.36)² = 0.4096 + 0.1296 = 0.5392',
              'P(01) = 0.48² + 0.48² = 0.2304 + 0.2304 = 0.4608 → total = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.64 - 0.36i \\\\ 0.48 + 0.48i \\\\ 0 \\\\ 0 \\end{bmatrix} = A^3|00\\rangle',
            probabilityVerificationLatex: '0.5392 + 0.4608 = 1.0000',
            traceTokens: [
              { tokenId: 'd14t4-l2', label: 'Input D³|ψ₁⟩', latex: '[0.8, 0.6i, 0, 0]^T', role: 'input' },
              { tokenId: 'd14t4-l3', label: 'Exact A³|00⟩', latex: '[0.64-0.36i, 0.48+0.48i, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Multiply by Dense Complex Matrix U₄ = A = P D Pᵀ (Period-4 Closure)',
            gateName: 'Dense Operator A',
            matrixLatex:
              'U_4 = A = \\begin{bmatrix} 0.64+0.36i & 0.48-0.48i & 0 & 0 \\\\ 0.48-0.48i & 0.36+0.64i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = A|\\psi_3\\rangle = A^4|\\psi_0\\rangle = (P D^4 P^T)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (0.64+0.36i)(0.64-0.36i) + (0.48-0.48i)(0.48+0.48i) = 0.5392 + 0.4608 = 1.0000',
              '\\psi_{4,1} = (0.48-0.48i)(0.64-0.36i) + (0.36+0.64i)(0.48+0.48i) = (0.1344-0.48i) + (-0.1344+0.48i) = 0',
              '\\psi_{4,2} = 0,\\quad \\psi_{4,3} = 0',
            ],
            arithmeticBreakdown: [
              'Row 0 uses conjugate products z·z* = |z|² to recover exactly 0.5392 + 0.4608 = 1.0000',
              'Row 1 cancels both real (0.1344 − 0.1344 = 0) and imaginary (-0.48i + 0.48i = 0) parts identically → A⁴ = I₄!',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 1.0 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix} = |00\\rangle = A^4|00\\rangle',
            probabilityVerificationLatex: '|1.0|^2 + 0 + 0 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd14t4-period', label: 'Period-4 Closure A⁴=I', latex: 'D^4 = I_4', role: 'operator' },
              { tokenId: 'd14t4-l4', label: 'Restored |00⟩', latex: '[1, 0, 0, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'A^3|00\\rangle = P D^3 P^T |00\\rangle = [0.64-0.36i,\\, 0.48+0.48i,\\, 0,\\, 0]^T, \\qquad A^4|00\\rangle = |00\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector([1.0, 0.0, 0.0, 0.0])
P = Operator([[0.8,-0.6,0,0],[0.6,0.8,0,0],[0,0,1,0],[0,0,0,1]])
D = Operator(np.diag([1, 1j, -1, -1j]))
D3 = Operator(np.diag([1, -1j, -1, 1j]))
A = Operator(P.data @ D.data @ P.data.T)

psi1 = psi0.evolve(P.adjoint())
psi2 = psi1.evolve(D3)
psi3 = psi2.evolve(P)
psi4 = psi3.evolve(A)

A3_direct = np.linalg.matrix_power(A.data, 3) @ psi0.data
print("Layer 3 (P D^3 P^T):", np.round(psi3.data, 4))
print("Matches A^3 direct:", np.allclose(psi3.data, A3_direct))
print("Layer 4 (A^4|00>):", np.round(psi4.data, 4))`,
        expectedOutput: `Layer 3 (P D^3 P^T): [0.64-0.36j 0.48+0.48j 0.  +0.j   0.  +0.j  ]
Matches A^3 direct: True
Layer 4 (A^4|00>): [1.+0.j 0.+0.j 0.+0.j 0.+0.j]`,
      },
      useCase: {
        title: 'Fractional Quantum Gates (√SWAP, U^t) & QPE Unitary Powers in Qiskit / SciPy',
        libraryMapping:
          'Qiskit `UnitaryGate(U).power(t)` and `scipy.linalg.fractional_matrix_power(U, t)` diagonalize U = P D P† and raise the diagonal eigenvalues to power t to synthesize fractional entangling gates and QPE controlled-U^(2^j) blocks.',
        algorithmicRole:
          'Enables exponential speedup in Quantum Phase Estimation by jumping directly to high powers U^(2^k) without iterating U sequentially 2^k times.',
        classicalAnalogy:
          'Analogous to computing the k-th Fibonacci number in O(1) via diagonalizing the 2×2 Fibonacci recurrence matrix instead of running a k-step loop.',
      },
      recap: [
        'Diagonalization turns k-fold matrix multiplication into Aᵏ = P Dᵏ P⁻¹ via interior P⁻¹P cancellation.',
        'Raising a diagonal matrix to power k simply raises each eigenvalue λ_j to power k.',
        'Fractional quantum gates like √X and √SWAP are defined via U^(1/2) = P D^(1/2) P†.',
        'If all eigenvalues satisfy λ_j^r = 1, then A^r = I identically.',
      ],
      visualizationConfig: {
        mode: 'euler-roots',
        defaultTheta: 0.0,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Period-4 Cyclic Eigenvalue Orbit (D → D² → D³ → D⁴ = I) Returning to |00⟩',
      },
    },
  ],
};
