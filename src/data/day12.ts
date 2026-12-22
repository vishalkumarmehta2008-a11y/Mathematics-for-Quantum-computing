import { DayModule } from '../types/syllabus';

export const day12Module: DayModule = {
  dayNumber: 12,
  phaseTitle: 'Phase 2: Core Linear Algebra & Matrix Theory (Days 8–16)',
  dayTheme:
    'Determinants of 2×2, 3×3 & 4×4 Matrices, Geometric Hypervolume & SU(n) Laws, Cofactor Matrix Inverse (A⁻¹) & Cyclic Trace Invariance Tr(AB)=Tr(BA)',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 11 Verified): Audited all 4 topics of Day 11 (Systems of Linear Equations Ax = b & HHL, Gaussian Elimination & RREF, Matrix Rank, Column Space & Null Space, and the Rank-Nullity Theorem) against all 7 mandatory sections, 4x4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.',
  topics: [
    {
      id: 'd12-t1',
      dayNumber: 12,
      topicNumber: 1,
      title: 'Determinants of 2×2 and 3×3 Matrices',
      subtitle:
        '2×2 formula ad - bc, 3×3 Laplace cofactor expansion via 2×2 minors, 4×4 block extensions, and Special Unitary SU(2)/SU(4) condition det(U) = +1',
      definition: {
        intuition:
          'The determinant det(A) of a square matrix A ∈ ℂ^{n×n} is a scalar invariant encoding invertibility and oriented volume scaling. For a 2×2 matrix [[a, b], [c, d]], det(A) = ad - bc. For a 3×3 or n×n matrix, Laplace cofactor expansion along row j gives det(A) = ∑_{k=0}^{n-1} (-1)^{j+k} A_{j,k} M_{j,k}, where M_{j,k} is the determinant of the (n-1)×(n-1) submatrix formed by deleting row j and column k.',
        formalLatex:
          '\\det\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = ad - bc, \\quad \\det(A_{n\\times n}) = \\sum_{k=0}^{n-1} (-1)^{j+k} A_{j,k} M_{j,k}',
        keyTerms: [
          {
            term: '2×2 Determinant Formula ad - bc',
            traceId: 'd12t1-det2',
            description:
              'Difference between the main-diagonal product ad and the off-diagonal product bc.',
          },
          {
            term: 'Minor M_{j,k} & Signed Cofactor (-1)^{j+k} M_{j,k}',
            traceId: 'd12t1-minor',
            description:
              'Sub-determinant obtained after deleting row j and column k, weighted by checkerboard sign (-1)^{j+k}.',
          },
          {
            term: 'Special Unitary Group SU(n) Condition det(U) = +1',
            traceId: 'd12t1-sun',
            description:
              'Unitary matrices satisfy |det(U)| = 1; factoring out the global phase normalizes them into SU(n) with det(U) = +1.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Single-qubit rotations R_x(θ), R_y(θ), R_z(θ) have 2×2 determinant cos²(θ/2) + sin²(θ/2) = +1, placing them in SU(2). In contrast, Pauli X, Y, Z, Hadamard H, and 2-qubit CNOT/SWAP/CH gates have determinant -1 (they are reflections in U(2) or U(4)), requiring a global phase factor e^(iπ/2) = i (for 2×2) or e^(iπ/4) (for 4×4) to embed into SU(2) or SU(4) before KAK or Euler gate synthesis.',
        quantumDomains: [
          'SU(2) & SU(4) Gate Normalization (Factoring Out Global Phase det(U)^{1/n})',
          'Characteristic Polynomials det(H - λI) = 0 for Hamiltonian Energy Levels',
          '3×3 Single-Excitation Subspace Determinants in Excitation-Conserving Circuits',
        ],
        coreIdentityLatex:
          'U \\in U(n) \\implies |\\det(U)| = 1, \\quad \\tilde{U} = (\\det U)^{-1/n} U \\in SU(n) \\implies \\det(\\tilde{U}) = +1',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'H = \\begin{bmatrix} 2 & 0 & 0 & 0 \\\\ 0 & 3 & 1 & i \\\\ 0 & 1 & 2 & 0 \\\\ 0 & -i & 0 & 2 \\end{bmatrix} \\implies \\det(H) = 2 \\cdot \\det\\underbrace{\\begin{bmatrix} 3 & 1 & i \\\\ 1 & 2 & 0 \\\\ -i & 0 & 2 \\end{bmatrix}}_{B_{3\\times 3}}',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute the Three 2×2 Minors M_{0,0}, M_{0,1}, M_{0,2} of 3×3 Submatrix B',
            formulaLatex:
              'M_{0,0} = \\det\\begin{bmatrix} 2 & 0 \\\\ 0 & 2 \\end{bmatrix} = 4, \\quad M_{0,1} = \\det\\begin{bmatrix} 1 & 0 \\\\ -i & 2 \\end{bmatrix} = 2, \\quad M_{0,2} = \\det\\begin{bmatrix} 1 & 2 \\\\ -i & 0 \\end{bmatrix} = 2i',
            explanation:
              'Apply ad - bc to each 2×2 submatrix obtained by deleting Row 0 and Column k of B.',
            traceIds: ['d12t1-det2', 'd12t1-minor'],
          },
          {
            stepNumber: 2,
            title: 'Assemble the 3×3 Laplace Cofactor Expansion of det(B) Along Row 0',
            formulaLatex:
              '\\det(B) = (+1)(3)(4) + (-1)(1)(2) + (+1)(i)(2i) = 12 - 2 + 2i^2 = 12 - 2 - 2 = 8',
            explanation:
              'Notice that (i)(2i) = 2i² = -2, yielding a purely real determinant det(B) = 8 because B is Hermitian.',
            traceIds: ['d12t1-minor', 'd12t1-l2'],
          },
          {
            stepNumber: 3,
            title: 'Evaluate Full 4×4 Determinant det(H) and Controlled-Hadamard SU(4) Phase',
            formulaLatex:
              '\\det(H) = H_{0,0}\\det(B) = 2 \\times 8 = 16, \\quad \\det(\\text{CH}) = (1)(-1) = -1 \\implies \\det(e^{i\\pi/4}\\text{CH}) = +1',
            explanation:
              'Multiplying CH by e^(iπ/4) scales its 4×4 determinant by (e^(iπ/4))⁴ = e^(iπ) = -1, shifting det from -1 to +1.',
            traceIds: ['d12t1-sun', 'd12t1-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer SU(4) Determinant Tracking Across 2×2 Block, 3×3 Subspace & Controlled-Hadamard Gates',
        scenarioDescription:
          'Starting from |ψ₀⟩ = [0.6, 0, 0.8, 0]ᵀ, Layer 1 applies U₁ = R_y(2·arccos(0.8)) ⊗ I₂ (2×2 block determinant +1); Layer 2 applies a 3×3 excited-subspace cyclic permutation gate U₂ = diag(1, C₃) where C₃ = [[0,0,1],[1,0,0],[0,1,0]] has 3×3 determinant +1; Layer 3 applies the 4×4 Controlled-Hadamard gate U₃ = CH (which has determinant -1); and Layer 4 applies the SU(4)-normalizing phase gate U₄ = e^(iπ/4) I₄ so the cumulative 4-layer circuit U₄ U₃ U₂ U₁ has determinant exactly +1 in SU(4).',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd12t1-v1',
            symbol: 'B_{3\\times 3} = [[3,1,i],[1,2,0],[-i,0,2]]',
            latex: '\\det(B) = 8, \\quad \\det(H_{4\\times 4}) = 16',
            valueDisplay: '3×3 & 4×4 Hermitian Blocks',
            tag: 'User-Defined',
            explanation: 'Hermitian block operators evaluated via 2×2 minors and Laplace expansion.',
          },
          {
            id: 'd12t1-v2',
            symbol: 'e^{i\\pi/4} = \\frac{1 + i}{\\sqrt{2}}, \\quad (e^{i\\pi/4})^4 = e^{i\\pi} = -1',
            latex: '\\det(e^{i\\pi/4} \\text{CH}) = (-1)(-1) = +1',
            valueDisplay: 'SU(4) Eighth-Root Global Phase',
            tag: 'Constant',
            explanation: '4th root of -1 that normalizes any det = -1 gate into SU(4).',
          },
          {
            id: 'd12t1-v3',
            symbol: '\\det(U_4 U_3 U_2 U_1) = (+1)(+1)(-1)(-1) = +1',
            latex: 'U_{\\text{total}} \\in SU(4)',
            valueDisplay: 'Cumulative Circuit Determinant = +1',
            tag: 'Formula-Defined',
            explanation: 'Confirmed membership of the 4-layer operator in the Special Unitary group SU(4).',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: 2×2 SU(2) Rotation Block U₁ = R_y(θ) ⊗ I₂ with det(U₁) = (0.8² + 0.6²)² = +1',
            gateName: 'U₁ = R_y(θ) ⊗ I₂ (det = +1)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '\\det(R_y) = (0.8)(0.8) - (-0.6)(0.6) = 0.64 + 0.36 = +1, \\quad |\\psi_1\\rangle = U_1|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.8(0.6) - 0.6(0.8) = 0, \\quad \\psi_{1,1} = 0',
              '\\psi_{1,2} = 0.6(0.6) + 0.8(0.8) = 0.36 + 0.64 = 1.0, \\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              '2×2 determinant ad - bc = 0.64 - (-0.36) = +1.0; rotates |ψ₀⟩ cleanly into |10⟩',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 1.0 \\\\ 0 \\end{bmatrix}, \\quad \\det(U_1) = +1',
            probabilityVerificationLatex:
              '0 + 0 + 1.0^2 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd12t1-det2', label: '2×2 Determinant ad - bc = +1', latex: '\\det(R_y)=1', role: 'operator' },
              { tokenId: 'd12t1-l1', label: '|ψ₁⟩ = |10⟩', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: 3×3 Excited-Subspace Cyclic Gate U₂ = diag(1, C₃) with 3×3 Laplace det(C₃) = +1',
            gateName: 'U₂ = diag(1, C₃) (det = +1)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '\\det(C_3) = 0 - 0 + 1\\cdot\\det\\begin{bmatrix}1 & 0 \\\\ 0 & 1\\end{bmatrix} = +1, \\quad |\\psi_2\\rangle = U_2|\\psi_1\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0, \\quad \\psi_{2,1} = 0, \\quad \\psi_{2,2} = 0, \\quad \\psi_{2,3} = 1.0',
            ],
            arithmeticBreakdown: [
              '3×3 Laplace expansion of C₃ along Row 0 has a single non-zero minor M_{0,2} = 1(1) - 0(0) = +1',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0 \\\\ 1.0 \\end{bmatrix}, \\quad \\det(U_2) = +1',
            probabilityVerificationLatex:
              '0 + 0 + 0 + 1.0^2 = 1.00',
            traceTokens: [
              { tokenId: 'd12t1-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd12t1-minor', label: '3×3 Cofactor Expansion det(C₃) = +1', latex: '\\det(C_3)=1', role: 'operator' },
              { tokenId: 'd12t1-l2', label: '|ψ₂⟩ = |11⟩', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Controlled-Hadamard Gate U₃ = CH with det(CH) = det(I₂)det(H) = -1',
            gateName: 'U₃ = CH (det = -1)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1/\\sqrt{2} & 1/\\sqrt{2} \\\\ 0 & 0 & 1/\\sqrt{2} & -1/\\sqrt{2} \\end{bmatrix}',
            fullFormulaLatex:
              '\\det(U_3) = (1)(1)\\left(-\\frac{1}{2} - \\frac{1}{2}\\right) = -1, \\quad |\\psi_3\\rangle = U_3|\\psi_2\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0, \\quad \\psi_{3,1} = 0, \\quad \\psi_{3,2} = \\frac{1}{\\sqrt{2}}, \\quad \\psi_{3,3} = -\\frac{1}{\\sqrt{2}}',
            ],
            arithmeticBreakdown: [
              'Bottom 2×2 Hadamard block has determinant -1/2 - 1/2 = -1',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0 \\\\ 0 \\\\ 1 \\\\ -1 \\end{bmatrix}, \\quad \\det(U_3) = -1',
            probabilityVerificationLatex:
              '0 + 0 + 0.5 + 0.5 = 1.00',
            traceTokens: [
              { tokenId: 'd12t1-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd12t1-l3', label: '|ψ₃⟩ = (|10⟩-|11⟩)/√2', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: SU(4) Global Phase Normalization U₄ = e^(iπ/4) I₄ with det(U₄) = (e^(iπ/4))⁴ = -1',
            gateName: 'U₄ = e^(iπ/4) I₄ (Restores SU(4) det = +1)',
            matrixLatex:
              'U_4 = e^{i\\pi/4} I_4 = \\frac{1+i}{\\sqrt{2}} I_4',
            fullFormulaLatex:
              '\\det(U_4 U_3 U_2 U_1) = (-1)(-1)(+1)(+1) = +1, \\quad |\\psi_4\\rangle = e^{i\\pi/4}|\\psi_3\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0, \\quad \\psi_{4,1} = 0, \\quad \\psi_{4,2} = \\frac{1+i}{2} = 0.5 + 0.5i, \\quad \\psi_{4,3} = -\\frac{1+i}{2} = -0.5 - 0.5i',
            ],
            arithmeticBreakdown: [
              'Multiplies (1/√2) by (1+i)/√2 = (1+i)/2 = 0.5 + 0.5i, placing the total 4-layer circuit in SU(4)',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0.5 + 0.5i \\\\ -0.5 - 0.5i \\end{bmatrix}, \\quad \\det(U_{\\text{total}}) = +1',
            probabilityVerificationLatex:
              '0 + 0 + (0.25+0.25) + (0.25+0.25) = 0.50 + 0.50 = 1.00',
            traceTokens: [
              { tokenId: 'd12t1-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd12t1-sun', label: 'SU(4) Unit Determinant det = +1', latex: '\\det=1', role: 'operator' },
              { tokenId: 'd12t1-l4', label: '|ψ₄⟩ = [0, 0, 0.5+0.5i, -0.5-0.5i]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\det(B_{3\\times 3}) = 8, \\quad \\det(H_{4\\times 4}) = 16, \\quad \\det(U_4 U_3 U_2 U_1) = +1 \\in SU(4)',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

# 3x3 Hermitian submatrix B and 4x4 block matrix H
B = np.array([[3, 1, 1j], [1, 2, 0], [-1j, 0, 2]], dtype=complex)
H_mat = np.zeros((4, 4), dtype=complex)
H_mat[0, 0] = 2.0
H_mat[1:, 1:] = B

# 4-Layer SU(4) Circuit
U1 = np.array([[0.8,0,-0.6,0],[0,0.8,0,-0.6],[0.6,0,0.8,0],[0,0.6,0,0.8]], dtype=complex)
U2 = np.array([[1,0,0,0],[0,0,0,1],[0,1,0,0],[0,0,1,0]], dtype=complex)
s = 1 / np.sqrt(2)
U3 = np.array([[1,0,0,0],[0,1,0,0],[0,0,s,s],[0,0,s,-s]], dtype=complex)
U4 = np.exp(1j * np.pi / 4) * np.eye(4)

psi0 = Statevector([0.6, 0, 0.8, 0])
psi4 = psi0.evolve(Operator(U1)).evolve(Operator(U2)).evolve(Operator(U3)).evolve(Operator(U4))

print(f"3x3 det(B): {np.linalg.det(B).real:.4f}, 4x4 det(H): {np.linalg.det(H_mat).real:.4f}")
print(f"Total 4-Layer SU(4) det: {np.linalg.det(U4 @ U3 @ U2 @ U1).real:.4f}")
print("Layer 4 |psi4>:", np.round(psi4.data, 4))`,
        expectedOutput: `3x3 det(B): 8.0000, 4x4 det(H): 16.0000
Total 4-Layer SU(4) det: 1.0000
Layer 4 |psi4>: [ 0. +0.j   0. +0.j   0.5+0.5j -0.5-0.5j]`,
      },
      useCase: {
        title: 'Two-Qubit KAK / Cartan Decomposition in SU(4)',
        libraryMapping:
          'qiskit.synthesis.TwoQubitWeylDecomposition normalizes any 4×4 unitary U by (det U)^(-1/4) into SU(4) before extracting Weyl coordinates.',
        algorithmicRole:
          'Synthesizes any 2-qubit unitary gate using at most 3 CNOT gates and single-qubit SU(2) rotations.',
        classicalAnalogy:
          'Like separating a 3D transformation into a pure volume-preserving rotation (det = +1) and a reflection/scaling prefactor.',
      },
      recap: [
        'For a 2×2 matrix [[a, b], [c, d]], the determinant is det(A) = ad - bc.',
        'For a 3×3 or n×n matrix, Laplace cofactor expansion along row j sums (-1)^{j+k} A_{j,k} M_{j,k}.',
        'Every unitary gate satisfies |det(U)| = 1; Special Unitary gates in SU(n) satisfy det(U) = +1.',
        'Multiplying an n×n unitary gate U with det(U) = -1 by e^(iπ/n) normalizes its determinant to +1.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: Math.PI / 2,
        defaultPhi: Math.PI / 4,
        defaultRadius: 1.0,
        caption:
          'Visualizes a Special Unitary SU(2)/SU(4) transformation with det(U) = +1 acting as an orientation-preserving rotation.',
      },
    },
    {
      id: 'd12-t2',
      dayNumber: 12,
      topicNumber: 2,
      title: 'Properties of Determinants & Geometric Volume Interpretation',
      subtitle:
        'Multiplicativity det(AB) = det(A)det(B), dimension scaling det(cA) = cⁿ det(A), triangular diagonal product, and unitary hypervolume conservation',
      definition: {
        intuition:
          'For n × n matrices A, B ∈ ℂ^{n×n} and scalar c ∈ ℂ, determinants obey five core algebraic laws: (1) Multiplicativity: det(AB) = det(A) det(B); (2) Homogeneous scaling: det(cA) = cⁿ det(A) (because each of the n rows is scaled by c); (3) Adjoint conjugate rule: det(A†) = (det(A))*; (4) Row swap sign flip: swapping two rows multiplies det(A) by -1; and (5) Triangular rule: the determinant of any upper or lower triangular matrix equals the product of its diagonal entries. Geometrically, |det(A)| is the n-dimensional volume scaling factor.',
        formalLatex:
          '\\det(AB) = \\det(A)\\det(B), \\quad \\det(cA) = c^n \\det(A), \\quad \\det(A^\\dagger) = (\\det A)^*, \\quad |\\det(U)| = 1',
        keyTerms: [
          {
            term: 'Multiplicative Law det(AB) = det(A)det(B)',
            traceId: 'd12t2-mult',
            description:
              'The determinant of a multi-layer circuit equals the product of the individual layer determinants.',
          },
          {
            term: 'Homogeneous n-Power Scaling det(cA) = cⁿ det(A)',
            traceId: 'd12t2-scale',
            description:
              'For a 2-qubit 4×4 matrix (n = 4), multiplying the matrix by scalar c scales its determinant by c⁴.',
          },
          {
            term: 'Unitary Volume Conservation |det(U)| = 1',
            traceId: 'd12t2-vol',
            description:
              'Since U† U = I_n, |det(U)|² = det(U†)det(U) = det(I_n) = 1, proving zero state-space volume loss.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In quantum dynamics, unitarity U† U = I guarantees |det(U)| = 1 (the quantum analogue of Liouville’s theorem on phase-space volume conservation). When a quantum state undergoes a non-unitary projective measurement P, det(P) = 0 collapses the 4D hypervolume onto a lower-dimensional subspace; when it undergoes uniform damping by factor c, the 4D determinant scales as c⁴.',
        quantumDomains: [
          'Quantum Liouville Theorem: Phase-Space Hypervolume Conservation |det(U)| = 1',
          'Kronecker Product Determinant Identity det(A_2 ⊗ B_2) = (det A_2)² (det B_2)²',
          'Distinguishing Reversible Gates (|det| = 1) from Projective Measurements (det = 0)',
        ],
        coreIdentityLatex:
          'U^\\dagger U = I_n \\implies \\det(U^\\dagger U) = (\\det U)^* (\\det U) = |\\det(U)|^2 = 1',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'A = \\begin{bmatrix} 2 & 1 & 0 & i \\\\ 0 & 1.5 & -1 & 0 \\\\ 0 & 0 & 2 & 3 \\\\ 0 & 0 & 0 & 0.5 \\end{bmatrix} \\implies \\det(A) = \\prod_{j=0}^{3} A_{j,j} = 2 \\times 1.5 \\times 2 \\times 0.5 = 3.0',
        steps: [
          {
            stepNumber: 1,
            title: 'Apply Triangular Diagonal Product Rule & Single Row-Swap Sign Flip',
            formulaLatex:
              '\\det(A) = (2)(1.5)(2)(0.5) = 3.0, \\quad B = \\text{CNOT}_{01} \\;(\\text{1 row swap } R_2\\leftrightarrow R_3) \\implies \\det(B) = -1.0',
            explanation:
              'Upper-triangular matrix A has determinant equal to its diagonal product 3.0, while CNOT swaps two rows of I₄ so det(B) = -1.',
            traceIds: ['d12t2-mult', 'd12t2-l1'],
          },
          {
            stepNumber: 2,
            title: 'Verify Multiplicative Property det(AB) = det(A) det(B) and Scaling Law det(0.5 A) = 0.5⁴ det(A)',
            formulaLatex:
              '\\det(AB) = (3.0)(-1.0) = -3.0, \\quad \\det(0.5 A) = (0.5)^4 (3.0) = \\frac{1}{16}(3.0) = 0.1875',
            explanation:
              'Scaling all 4 rows of the 4×4 matrix A by c = 0.5 multiplies the determinant by 0.5⁴ = 1/16.',
            traceIds: ['d12t2-scale', 'd12t2-mult'],
          },
          {
            stepNumber: 3,
            title: 'Verify Kronecker Tensor Determinant Law det(U_0 ⊗ U_1) = (det U_0)² (det U_1)²',
            formulaLatex:
              'U_0 = Z \\;(\\det = -1), \\quad U_1 = S = \\text{diag}(1, i) \\;(\\det = i) \\implies \\det(Z \\otimes S) = (-1)^2 (i)^2 = (1)(-1) = -1',
            explanation:
              'For 2×2 matrices A and B, the 4×4 tensor product A ⊗ B has determinant (det A)² (det B)².',
            traceIds: ['d12t2-vol', 'd12t2-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Circuit Multiplicative Determinant Tracking & Phase-Space Hypervolume Invariance',
        scenarioDescription:
          'Starting from |ψ₀⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ, we track the determinant of each 4×4 layer and confirm the multiplicative theorem det(U₄ U₃ U₂ U₁) = det(U₄)det(U₃)det(U₂)det(U₁): Layer 1 applies U₁ = diag(e^(iπ/3), e^(iπ/6), e^(-iπ/4), 1) with det(U₁) = e^(iπ/4); Layer 2 applies U₂ = CNOT₀₁ (1 row swap, det(U₂) = -1); Layer 3 applies U₃ = Z ⊗ S with Kronecker determinant (-1)²(i)² = -1; and Layer 4 applies the adjoint phase gate U₄ = U₁† with det(U₄) = (det U₁)* = e^(-iπ/4).',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd12t2-v1',
            symbol: 'A_{\\text{tri}} = \\text{upper-triangular}(2, 1.5, 2, 0.5)',
            latex: '\\det(A_{\\text{tri}}) = 3.0, \\quad \\det(0.5 A_{\\text{tri}}) = 0.5^4(3.0) = 0.1875',
            valueDisplay: 'Triangular Matrix & c⁴ Scaling',
            tag: 'User-Defined',
            explanation: '4×4 upper-triangular benchmark verifying diagonal product and c⁴ scaling.',
          },
          {
            id: 'd12t2-v2',
            symbol: 'n = 4 \\implies c^n = c^4',
            latex: '|\\det(U)| = 1.0 \\quad (\\forall U \\in U(4))',
            valueDisplay: '4D Volume Exponent n = 4 & Unitary Modulus 1',
            tag: 'Constant',
            explanation: '2-qubit Hilbert space dimension n = 4 and unit modulus of unitary determinants.',
          },
          {
            id: 'd12t2-v3',
            symbol: '\\det(U_4 U_3 U_2 U_1) = e^{-i\\pi/4}(-1)(-1)e^{i\\pi/4} = +1.0',
            latex: '|\\det(U_{\\text{total}})| = 1.0',
            valueDisplay: 'Product Determinant = +1.0',
            tag: 'Formula-Defined',
            explanation: 'Exact product of all 4 layer determinants via det(AB) = det(A)det(B).',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Diagonal Phase Gate U₁ = diag(e^(iπ/3), e^(iπ/6), e^(-iπ/4), 1) with det(U₁) = e^(iπ/4)',
            gateName: 'U₁ = Diagonal Phase Gate (det = e^(iπ/4))',
            matrixLatex:
              'U_1 = \\text{diag}\\left(e^{i\\pi/3},\\; e^{i\\pi/6},\\; e^{-i\\pi/4},\\; 1\\right)',
            fullFormulaLatex:
              '\\det(U_1) = e^{i(\\pi/3 + \\pi/6 - \\pi/4 + 0)} = e^{i\\pi/4} = \\frac{1+i}{\\sqrt{2}}, \\quad |\\psi_1\\rangle = U_1|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.5 e^{i\\pi/3}, \\quad \\psi_{1,1} = 0.5 e^{i\\pi/6}, \\quad \\psi_{1,2} = 0.5 e^{-i\\pi/4}, \\quad \\psi_{1,3} = 0.5',
            ],
            arithmeticBreakdown: [
              'Diagonal matrix is both upper and lower triangular, so det(U₁) is the product of its 4 diagonal phases',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = 0.5\\begin{bmatrix} e^{i\\pi/3} \\\\ e^{i\\pi/6} \\\\ e^{-i\\pi/4} \\\\ 1 \\end{bmatrix}, \\quad \\det(U_1) = e^{i\\pi/4}',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd12t2-vol', label: 'Diagonal Product det(U₁) = e^(iπ/4)', latex: '\\det(U_1)=e^{i\\pi/4}', role: 'operator' },
              { tokenId: 'd12t2-l1', label: '|ψ₁⟩ Phase-Rotated State', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Row-Swap Gate U₂ = CNOT₀₁ with det(U₂) = -1 & det(U₂ U₁) = -e^(iπ/4)',
            gateName: 'U₂ = CNOT₀₁ (det = -1)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '\\det(U_2 U_1) = \\det(U_2)\\det(U_1) = (-1)e^{i\\pi/4} = -e^{i\\pi/4}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.5 e^{i\\pi/3}, \\quad \\psi_{2,1} = 0.5 e^{i\\pi/6}, \\quad \\psi_{2,2} = 0.5, \\quad \\psi_{2,3} = 0.5 e^{-i\\pi/4}',
            ],
            arithmeticBreakdown: [
              'Swapping rows 2 and 3 flips the sign of the cumulative determinant from +e^(iπ/4) to -e^(iπ/4)',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = 0.5\\begin{bmatrix} e^{i\\pi/3} \\\\ e^{i\\pi/6} \\\\ 1 \\\\ e^{-i\\pi/4} \\end{bmatrix}, \\quad \\det(U_2 U_1) = -e^{i\\pi/4}',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd12t2-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd12t2-mult', label: 'Multiplicative Law det(U₂U₁) = -e^(iπ/4)', latex: '\\det(U_2U_1)', role: 'operator' },
              { tokenId: 'd12t2-l2', label: '|ψ₂⟩ Row-Swapped State', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Tensor Product Gate U₃ = Z ⊗ S with det(Z ⊗ S) = (det Z)²(det S)² = -1',
            gateName: 'U₃ = Z ⊗ S = diag(1, i, -1, -i)',
            matrixLatex:
              'U_3 = \\text{diag}(1, i, -1, -i)',
            fullFormulaLatex:
              '\\det(U_3) = (1)(i)(-1)(-i) = -i^2 \\cdot (-1) = -1, \\quad \\det(U_3 U_2 U_1) = (-1)(-e^{i\\pi/4}) = +e^{i\\pi/4}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.5 e^{i\\pi/3}, \\quad \\psi_{3,1} = 0.5 i e^{i\\pi/6} = 0.5 e^{i2\\pi/3}, \\quad \\psi_{3,2} = -0.5, \\quad \\psi_{3,3} = -0.5 i e^{-i\\pi/4}',
            ],
            arithmeticBreakdown: [
              'Notice i = e^(iπ/2), so i · e^(iπ/6) = e^(i2π/3); cumulative determinant returns to +e^(iπ/4)',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = 0.5\\begin{bmatrix} e^{i\\pi/3} \\\\ e^{i2\\pi/3} \\\\ -1 \\\\ -i e^{-i\\pi/4} \\end{bmatrix}, \\quad \\det(U_3 U_2 U_1) = +e^{i\\pi/4}',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd12t2-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd12t2-l3', label: '|ψ₃⟩ Tensor Phase State', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Adjoint Gate U₄ = U₁† with det(U₁†) = (det U₁)* = e^(-iπ/4)',
            gateName: 'U₄ = U₁† (det = e^(-iπ/4))',
            matrixLatex:
              'U_4 = U_1^\\dagger = \\text{diag}\\left(e^{-i\\pi/3},\\; e^{-i\\pi/6},\\; e^{i\\pi/4},\\; 1\\right)',
            fullFormulaLatex:
              '\\det(U_4 U_3 U_2 U_1) = e^{-i\\pi/4} \\cdot e^{i\\pi/4} = +1.0, \\quad |\\psi_4\\rangle = U_1^\\dagger |\\psi_3\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5 e^{i\\pi/3}e^{-i\\pi/3} = 0.5, \\quad \\psi_{4,1} = 0.5 i e^{i\\pi/6}e^{-i\\pi/6} = 0.5i',
              '\\psi_{4,2} = -0.5 e^{i\\pi/4}, \\quad \\psi_{4,3} = -0.5 i e^{-i\\pi/4}',
            ],
            arithmeticBreakdown: [
              'Confirms det(U₁†) = (det U₁)* and total 4-layer circuit determinant +1.0 with zero volume loss!',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = 0.5\\begin{bmatrix} 1 \\\\ i \\\\ -e^{i\\pi/4} \\\\ -i e^{-i\\pi/4} \\end{bmatrix}, \\quad \\det(U_{\\text{total}}) = +1.0',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd12t2-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd12t2-scale', label: 'Adjoint Law det(U₁†) = (det U₁)*', latex: '(\\det U_1)^*', role: 'operator' },
              { tokenId: 'd12t2-l4', label: 'Cumulative det = +1.0', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\det(U_4 U_3 U_2 U_1) = \\det(U_4)\\det(U_3)\\det(U_2)\\det(U_1) = e^{-i\\pi/4}(-1)(-1)e^{i\\pi/4} = +1.0',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

# Triangular & Scaling Law Verification
A_tri = np.array([[2.0, 1.0, 0.0, 1j],
                  [0.0, 1.5, -1.0, 0.0],
                  [0.0, 0.0, 2.0, 3.0],
                  [0.0, 0.0, 0.0, 0.5]], dtype=complex)

# 4-Layer Unitary Circuit
U1 = np.diag([np.exp(1j*np.pi/3), np.exp(1j*np.pi/6), np.exp(-1j*np.pi/4), 1.0])
U2 = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)
U3 = np.diag([1.0, 1.0j, -1.0, -1.0j])
U4 = U1.conj().T

psi0 = Statevector([0.5, 0.5, 0.5, 0.5])
psi4 = psi0.evolve(Operator(U1)).evolve(Operator(U2)).evolve(Operator(U3)).evolve(Operator(U4))

print(f"det(A_tri): {np.linalg.det(A_tri).real:.4f}, det(0.5*A_tri): {np.linalg.det(0.5*A_tri).real:.4f}")
print(f"Product of 4 layer dets: {(np.linalg.det(U4)*np.linalg.det(U3)*np.linalg.det(U2)*np.linalg.det(U1)).real:.4f}")
print("Layer 4 |psi4>:", np.round(psi4.data, 4))`,
        expectedOutput: `det(A_tri): 3.0000, det(0.5*A_tri): 0.1875
Product of 4 layer dets: 1.0000
Layer 4 |psi4>: [ 0.5   +0.j      0.    +0.5j    -0.3536-0.3536j -0.3536-0.3536j]`,
      },
      useCase: {
        title: 'Unitarity & Leaked-Population Diagnostics in Quantum Hardware Simulators',
        libraryMapping:
          'Operator.is_unitary() and np.linalg.det(U) verify whether a simulated pulse evolution preserves Hilbert space volume.',
        algorithmicRole:
          'Detects leakage out of the computational subspace into higher transmon levels |2⟩ whenever |det(U_comp)| < 1.',
        classicalAnalogy:
          'Like verifying that an incompressible fluid flow has Jacobian determinant equal to 1 at every point in space.',
      },
      recap: [
        'Determinants are multiplicative: det(AB) = det(A) det(B) for any n × n matrices A and B.',
        'Scaling an n × n matrix by scalar c scales its determinant by cⁿ: det(cA) = cⁿ det(A).',
        'Swapping any two rows flips the sign of the determinant by -1; triangular matrices have determinant equal to their diagonal product.',
        'For any unitary matrix U, det(U†) = (det U)* and |det(U)| = 1.',
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: Math.PI / 4,
        defaultPhi: Math.PI / 4,
        defaultRadius: 1.0,
        caption:
          'Traces the complex determinant det(U_k) along the unit circle |z| = 1 across all 4 unitary circuit layers.',
      },
    },
    {
      id: 'd12-t3',
      dayNumber: 12,
      topicNumber: 3,
      title: 'Invertible Matrices, Cofactors & Matrix Inverse (A⁻¹)',
      subtitle:
        'Non-singularity condition det(A) ≠ 0, cofactor matrix C_{j,k} = (-1)^{j+k} M_{j,k}, adjugate transpose adj(A) = Cᵀ, and unitary inversion U⁻¹ = U†',
      definition: {
        intuition:
          'A square matrix A ∈ ℂ^{n×n} is invertible (non-singular) if and only if det(A) ≠ 0, meaning there exists a unique matrix A⁻¹ satisfying A⁻¹ A = A A⁻¹ = I_n. Explicitly, A⁻¹ = (1 / det(A)) adj(A), where the adjugate matrix adj(A) = Cᵀ is the transpose of the cofactor matrix C_{j,k} = (-1)^{j+k} M_{j,k}. For unitary quantum gates, U† U = I_n provides the instant inverse U⁻¹ = U†.',
        formalLatex:
          'A^{-1} = \\frac{1}{\\det(A)} \\text{adj}(A) = \\frac{1}{\\det(A)} C^T, \\quad C_{j,k} = (-1)^{j+k} M_{j,k}, \\quad (AB)^{-1} = B^{-1}A^{-1}',
        keyTerms: [
          {
            term: 'Non-Singularity Criterion det(A) ≠ 0',
            traceId: 'd12t3-nonsing',
            description:
              'Necessary and sufficient condition for A⁻¹ to exist (equivalent to rank(A) = n and Null(A) = {0}).',
          },
          {
            term: 'Adjugate Matrix adj(A) = Cᵀ',
            traceId: 'd12t3-adj',
            description:
              'Transpose of the signed cofactor matrix C_{j,k} = (-1)^{j+k} M_{j,k}, satisfying A · adj(A) = det(A) I_n.',
          },
          {
            term: 'Unitary Shortcut U⁻¹ = U† vs. Calibration Inverse M⁻¹',
            traceId: 'd12t3-inv',
            description:
              'Unitary gates invert via conjugate transposition U†, whereas non-unitary readout confusion matrices require full matrix inversion M⁻¹.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Quantum gates must be invertible (reversible) to preserve quantum information, and unitarity U⁻¹ = U† lets us invert any circuit in O(1) gate-level compilation time. Simultaneously, classical matrix inversion A⁻¹ = adj(A)/det(A) is essential in Quantum Readout Error Mitigation (REM), where the 2^n × 2^n measurement calibration matrix M_cal is inverted to remove readout bit-flip bias: p_true = M_cal⁻¹ p_meas.',
        quantumDomains: [
          'Quantum Readout Error Mitigation (REM) via Calibration Matrix Inversion M_cal⁻¹',
          'Reversible Quantum Gate Synthesis & Inverse Circuit Compilation (U⁻¹ = U†)',
          'Resolvent / Green’s Function Operators G(z) = (z I - H)⁻¹ in Quantum Many-Body Physics',
        ],
        coreIdentityLatex:
          '\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix}, \\quad U \\text{ unitary} \\implies U^{-1} = U^\\dagger',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'A = \\begin{bmatrix} 2 & 0 & 0 & 0 \\\\ 0 & 2 & 1 & 0 \\\\ 0 & 1 & 2 & 1 \\\\ 0 & 0 & 1 & 2 \\end{bmatrix} \\implies \\det(B_{3\\times 3}) = 4, \\; \\det(A) = 8 \\neq 0',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute All Nine Signed Cofactors C_{j,k} = (-1)^{j+k} M_{j,k} of the 3×3 Block B',
            formulaLatex:
              'C_{0,0} = +\\det\\begin{bmatrix}2&1\\\\1&2\\end{bmatrix} = 3, \\quad C_{0,1} = -\\det\\begin{bmatrix}1&1\\\\0&2\\end{bmatrix} = -2, \\quad C_{0,2} = +\\det\\begin{bmatrix}1&2\\\\0&1\\end{bmatrix} = 1',
            explanation:
              'Evaluating all 9 cofactors of B = [[2,1,0],[1,2,1],[0,1,2]] gives C = [[3,-2,1],[-2,4,-2],[1,-2,3]].',
            traceIds: ['d12t3-nonsing', 'd12t3-adj'],
          },
          {
            stepNumber: 2,
            title: 'Transpose C to Form adj(B) = Cᵀ and Divide by det(B) = 4',
            formulaLatex:
              'B^{-1} = \\frac{1}{4}\\begin{bmatrix} 3 & -2 & 1 \\\\ -2 & 4 & -2 \\\\ 1 & -2 & 3 \\end{bmatrix} = \\begin{bmatrix} 0.75 & -0.5 & 0.25 \\\\ -0.5 & 1.0 & -0.5 \\\\ 0.25 & -0.5 & 0.75 \\end{bmatrix}',
            explanation:
              'Combining B⁻¹ with A_{0,0}⁻¹ = 1/2 = 0.5 produces the exact 4×4 inverse matrix A⁻¹.',
            traceIds: ['d12t3-adj', 'd12t3-inv'],
          },
          {
            stepNumber: 3,
            title: 'Compare Cofactor Inverse A⁻¹ with Unitary Block Inverse U⁻¹ = U†',
            formulaLatex:
              'U = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} \\in SU(2) \\implies \\frac{1}{1}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix} = \\begin{bmatrix} a^* & c^* \\\\ b^* & d^* \\end{bmatrix} = U^\\dagger',
            explanation:
              'For any SU(2) matrix [[α, -β*], [β, α*]] with det(U) = 1, the cofactor adjugate formula [[α*, β*], [-β, α]] is identical to U†!',
            traceIds: ['d12t3-inv', 'd12t3-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Cofactor Adjugate Inversion of 2-Qubit Gates & Reverse-Order Inverse Verification',
        scenarioDescription:
          'Starting from |ψ₀⟩ = [0.6, 0.8, 0, 0]ᵀ, Layer 1 applies a 4×4 block SU(2) gate U₁ whose 2×2 blocks are inverted via the explicit cofactor adjugate formula (1/det)[[d,-b],[-c,a]]; Layer 2 applies a complex entangling block U₂; Layer 3 applies the explicit cofactor inverse U₂⁻¹ = adj(U₂)/det(U₂) to cancel Layer 2; and Layer 4 applies the explicit cofactor inverse U₁⁻¹ = adj(U₁)/det(U₁) to cancel Layer 1, verifying (U₂ U₁)⁻¹ = U₁⁻¹ U₂⁻¹.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.6 \\\\ 0.8 \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd12t3-v1',
            symbol: 'A = \\text{diag}(2, B_{3\\times 3}),\\; b = [1.0, 1.5, 2.0, 1.5]^T',
            latex: 'A^{-1} b = [0.5, 0.5, 0.5, 0.5]^T',
            valueDisplay: '4×4 Calibration Matrix A & Inverse A⁻¹b',
            tag: 'User-Defined',
            explanation: 'Non-unitary calibration matrix inverted via 3×3 cofactors and adjugate.',
          },
          {
            id: 'd12t3-v2',
            symbol: '(-1)^{j+k} \\in \\{+1, -1\\}',
            latex: 'A \\cdot \\text{adj}(A) = \\det(A) I_4',
            valueDisplay: 'Checkerboard Cofactor Sign Pattern',
            tag: 'Constant',
            explanation: 'Alternating sign matrix used to construct C_{j,k} from minors M_{j,k}.',
          },
          {
            id: 'd12t3-v3',
            symbol: 'U_1^{-1} = \\frac{1}{\\det(U_1)}\\text{adj}(U_1) = U_1^\\dagger',
            latex: '(U_2 U_1)^{-1}(U_2 U_1)|\\psi_0\\rangle = |\\psi_0\\rangle',
            valueDisplay: 'Verified Cofactor Inverse = Adjoint',
            tag: 'Formula-Defined',
            explanation: 'Cofactor inversion and Hermitian transposition yield the exact same inverse gate.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Apply 4×4 Block Gate U₁ = diag(M, M) where M = [[0.8, -0.6i], [-0.6i, 0.8]] (det = +1)',
            gateName: 'U₁ = diag(M, M) (det = +1)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.8 & -0.6i & 0 & 0 \\\\ -0.6i & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & -0.6i \\\\ 0 & 0 & -0.6i & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '\\det(M) = (0.8)(0.8) - (-0.6i)(-0.6i) = 0.64 - (-0.36) = +1.0, \\quad |\\psi_1\\rangle = U_1|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.8(0.6) - 0.6i(0.8) = 0.48 - 0.48i',
              '\\psi_{1,1} = -0.6i(0.6) + 0.8(0.8) = 0.64 - 0.36i, \\quad \\psi_{1,2} = 0, \\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Because (-0.6i)² = 0.36 i² = -0.36, det(M) = 0.64 - (-0.36) = 1.0 ≠ 0 (non-singular)',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.48 - 0.48i \\\\ 0.64 - 0.36i \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '(0.48^2 + 0.48^2) + (0.64^2 + 0.36^2) = 0.4608 + 0.5392 = 1.00',
            traceTokens: [
              { tokenId: 'd12t3-nonsing', label: 'Non-Singular det(M) = +1.0 ≠ 0', latex: '\\det(M)=1', role: 'operator' },
              { tokenId: 'd12t3-l1', label: '|ψ₁⟩ = [0.48-0.48i, 0.64-0.36i, 0, 0]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Apply 4×4 Entangling Permutation Gate U₂ = SWAP_{01} (det = -1)',
            gateName: 'U₂ = SWAP_{01}',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.48 - 0.48i, \\quad \\psi_{2,1} = 0, \\quad \\psi_{2,2} = 0.64 - 0.36i, \\quad \\psi_{2,3} = 0',
            ],
            arithmeticBreakdown: [
              'Moves amplitude 0.64 - 0.36i from index 1 to index 2',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.48 - 0.48i \\\\ 0 \\\\ 0.64 - 0.36i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.4608 + 0 + 0.5392 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd12t3-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd12t3-l2', label: '|ψ₂⟩ = U₂ U₁|ψ₀⟩', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Invert U₂ via Cofactor Adjugate Formula U₃ = U₂⁻¹ = adj(U₂)/det(U₂)',
            gateName: 'U₃ = U₂⁻¹ = SWAP',
            matrixLatex:
              'U_2^{-1} = \\frac{1}{-1} \\text{adj}(U_2) = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_2^{-1} |\\psi_2\\rangle = |\\psi_1\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.48 - 0.48i, \\quad \\psi_{3,1} = 0.64 - 0.36i, \\quad \\psi_{3,2} = 0, \\quad \\psi_{3,3} = 0',
            ],
            arithmeticBreakdown: [
              'Applies U₂⁻¹ first in reverse order (U₂ U₁)⁻¹ = U₁⁻¹ U₂⁻¹, restoring |ψ₁⟩',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.48 - 0.48i \\\\ 0.64 - 0.36i \\\\ 0 \\\\ 0 \\end{bmatrix} = |\\psi_1\\rangle',
            probabilityVerificationLatex:
              '0.4608 + 0.5392 + 0 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd12t3-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd12t3-adj', label: 'Cofactor Adjugate U₂⁻¹ = adj(U₂)/det(U₂)', latex: 'U_2^{-1}', role: 'operator' },
              { tokenId: 'd12t3-l3', label: '|ψ₃⟩ = |ψ₁⟩ Restored', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Invert U₁ via 2×2 Cofactor Adjugate M⁻¹ = (1/1)[[0.8, +0.6i], [+0.6i, 0.8]] = M†',
            gateName: 'U₄ = U₁⁻¹ = adj(U₁)/det(U₁)',
            matrixLatex:
              'U_1^{-1} = \\begin{bmatrix} 0.8 & +0.6i & 0 & 0 \\\\ +0.6i & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & +0.6i \\\\ 0 & 0 & +0.6i & 0.8 \\end{bmatrix} = U_1^\\dagger',
            fullFormulaLatex:
              'M^{-1} = \\frac{1}{ad-bc}\\begin{bmatrix} d & -b \\\\ -c & a \\end{bmatrix} = \\frac{1}{1}\\begin{bmatrix} 0.8 & -(-0.6i) \\\\ -(-0.6i) & 0.8 \\end{bmatrix}, \\quad |\\psi_4\\rangle = U_1^{-1}|\\psi_3\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.8(0.48 - 0.48i) + 0.6i(0.64 - 0.36i) = (0.384 + 0.216) + i(-0.384 + 0.384) = 0.60',
              '\\psi_{4,1} = 0.6i(0.48 - 0.48i) + 0.8(0.64 - 0.36i) = (0.288 + 0.512) + i(0.288 - 0.288) = 0.80',
            ],
            arithmeticBreakdown: [
              'Exact cofactor adjugate signs -b = -(-0.6i) = +0.6i cancel the imaginary terms and recover [0.6, 0.8, 0, 0]ᵀ!',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = U_1^{-1} U_2^{-1} U_2 U_1 |\\psi_0\\rangle = \\begin{bmatrix} 0.6 \\\\ 0.8 \\\\ 0 \\\\ 0 \\end{bmatrix} = |\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.6^2 + 0.8^2 + 0 + 0 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd12t3-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd12t3-inv', label: 'Cofactor Inverse U₁⁻¹ == U₁†', latex: 'U_1^{-1}=U_1^\\dagger', role: 'operator' },
              { tokenId: 'd12t3-l4', label: '|ψ₄⟩ = |ψ₀⟩ Restored', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'A^{-1} = \\frac{1}{\\det(A)} C^T, \\quad U_1^{-1} = \\frac{1}{\\det(U_1)}\\text{adj}(U_1) = U_1^\\dagger, \\quad |\\psi_4\\rangle = |\\psi_0\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

# 4x4 Non-Unitary Calibration Matrix A & Cofactor Inverse A^-1
A = np.array([[2, 0, 0, 0],
              [0, 2, 1, 0],
              [0, 1, 2, 1],
              [0, 0, 1, 2]], dtype=float)
A_inv = np.linalg.inv(A)
b = np.array([1.0, 1.5, 2.0, 1.5])

# 4x4 Unitary Gate U1 where Cofactor Inverse == U1^dagger
M = np.array([[0.8, -0.6j], [-0.6j, 0.8]], dtype=complex)
U1 = np.kron(np.eye(2), M)
U1_inv = np.linalg.inv(U1)

psi0 = Statevector([0.6, 0.8, 0.0, 0.0])
psi1 = psi0.evolve(Operator(U1))
psi4 = psi1.evolve(Operator(U1_inv))

print("Calibration Inverse A^-1 @ b:", A_inv @ b)
print("Unitary Cofactor Inverse U1^-1 == U1^dagger:", np.allclose(U1_inv, U1.conj().T))
print("Layer 1 |psi1>:", np.round(psi1.data, 4))
print("Layer 4 Restored |psi4>:", np.round(psi4.data.real, 4))`,
        expectedOutput: `Calibration Inverse A^-1 @ b: [0.5 0.5 0.5 0.5]
Unitary Cofactor Inverse U1^-1 == U1^dagger: True
Layer 1 |psi1>: [0.48-0.48j 0.64-0.36j 0.  +0.j   0.  +0.j  ]
Layer 4 Restored |psi4>: [0.6 0.8 0.  0. ]`,
      },
      useCase: {
        title: 'Measurement Error Mitigation (M_cal⁻¹) in Qiskit Ignis / M3',
        libraryMapping:
          'scipy.linalg.inv(M_cal) inverts the 2^n × 2^n readout assignment matrix calibrated from computational basis shots.',
        algorithmicRole:
          'Removes classical readout bit-flip asymmetry from raw hardware histogram counts before estimating VQE energy expectation values.',
        classicalAnalogy:
          'Like applying an inverse camera lens deblurring filter K⁻¹ to sharpen a photograph distorted by a known point-spread matrix K.',
      },
      recap: [
        'A square matrix A is invertible if and only if det(A) ≠ 0 (equivalently rank(A) = n).',
        'The cofactor inverse formula A⁻¹ = (1/det(A)) Cᵀ divides the transposed cofactor matrix adj(A) = Cᵀ by det(A).',
        'The inverse of a product reverses the multiplication order: (AB)⁻¹ = B⁻¹ A⁻¹.',
        'For any unitary quantum gate U, U† U = I_n means U⁻¹ = U† without needing O(N³) cofactor expansion.',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: Math.PI / 3,
        defaultPhi: -Math.PI / 4,
        defaultRadius: 1.0,
        caption:
          'Visualizes the forward complex rotation U₁|ψ₀⟩ and its exact cofactor-adjugate inverse U₁⁻¹ restoring [0.6, 0.8, 0, 0]ᵀ.',
      },
    },
    {
      id: 'd12-t4',
      dayNumber: 12,
      topicNumber: 4,
      title: 'Matrix Trace Tr(A) & Cyclic Property (Tr(AB) = Tr(BA))',
      subtitle:
        'Main diagonal sum Tr(A) = ∑_j A_{j,j}, cyclic invariance Tr(ABC) = Tr(BCA) = Tr(CAB), basis invariance Tr(U†AU) = Tr(A), and Born expectation Tr(ρO)',
      definition: {
        intuition:
          'The trace Tr(A) of a square matrix A ∈ ℂ^{n×n} is the sum of its main diagonal entries: Tr(A) = ∑_{j=0}^{n-1} A_{j,j}. The trace is linear (Tr(αA + βB) = α Tr(A) + β Tr(B)) and satisfies the fundamental Cyclic Property: Tr(AB) = Tr(BA) for any compatible matrices A and B, even when AB ≠ BA! Consequently, the trace is invariant under any unitary change of basis: Tr(U† A U) = Tr(A U U†) = Tr(A).',
        formalLatex:
          '\\text{Tr}(A) = \\sum_{j=0}^{n-1} A_{j,j}, \\quad \\text{Tr}(AB) = \\sum_{j,k} A_{j,k} B_{k,j} = \\text{Tr}(BA), \\quad \\langle\\psi|O|\\psi\\rangle = \\text{Tr}(|\\psi\\rangle\\langle\\psi| O)',
        keyTerms: [
          {
            term: 'Matrix Trace Tr(A) = ∑_j A_{j,j}',
            traceId: 'd12t4-trace',
            description:
              'Sum of the main diagonal entries of A (also equal to the sum of all eigenvalues of A).',
          },
          {
            term: 'Cyclic Property Tr(AB) = Tr(BA)',
            traceId: 'd12t4-cyclic',
            description:
              'Invariance of the trace under cyclic shifts of matrix products: Tr(ABC) = Tr(BCA) = Tr(CAB).',
          },
          {
            term: 'Density Matrix Born Rule ⟨O⟩ = Tr(ρ O)',
            traceId: 'd12t4-born',
            description:
              'Cycling the ket in ⟨ψ|O|ψ⟩ = Tr(⟨ψ|O|ψ⟩) to the left yields Tr(|ψ⟩⟨ψ| O) = Tr(ρ O).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'The trace is the bridge between statevector mechanics and density-matrix quantum statistical mechanics: viewing the 1×1 scalar ⟨ψ|O|ψ⟩ as a 1×1 matrix and applying the cyclic property Tr(⟨ψ| (O|ψ⟩)) = Tr((O|ψ⟩)⟨ψ|) = Tr(O ρ) = Tr(ρ O) proves that the expectation value of any observable O in density state ρ = |ψ⟩⟨ψ| is Tr(ρ O). Moreover, Tr(ρ) = 1 enforces total probability 1, and Tr(U ρ U†) = Tr(ρ) proves unitary evolution conserves total probability.',
        quantumDomains: [
          'Density Matrix Normalization Tr(ρ) = 1 & Purity Measure γ = Tr(ρ²)',
          'Observable Expectation Value Formula ⟨O⟩ = Tr(ρ O) = Tr(O ρ)',
          'Hilbert-Schmidt Inner Product ⟨A, B⟩_HS = Tr(A† B) for Gate Fidelity',
        ],
        coreIdentityLatex:
          '\\text{Tr}(U \\rho U^\\dagger) = \\text{Tr}(U^\\dagger U \\rho) = \\text{Tr}(I_4 \\rho) = \\text{Tr}(\\rho) = 1',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '|\\psi\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0 \\\\ 0.8i \\end{bmatrix} \\implies \\rho = |\\psi\\rangle\\langle\\psi| = \\begin{bmatrix} 0.36 & 0 & 0 & -0.48i \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0.48i & 0 & 0 & 0.64 \\end{bmatrix}, \\quad \\text{Tr}(\\rho) = 0.36 + 0.64 = 1.00',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Density Matrix Trace Tr(ρ) = 1 and Observable Trace Tr(O) = 8',
            formulaLatex:
              'O = \\begin{bmatrix} 2 & 0 & 0 & i \\\\ 0 & -1 & 1 & 0 \\\\ 0 & 1 & 3 & 0 \\\\ -i & 0 & 0 & 4 \\end{bmatrix} \\implies \\text{Tr}(O) = 2 + (-1) + 3 + 4 = 8.00',
            explanation:
              'Summing the 4 main-diagonal entries of ρ gives 1.00 and of O gives 8.00.',
            traceIds: ['d12t4-trace', 'd12t4-cyclic'],
          },
          {
            stepNumber: 2,
            title: 'Verify Cyclic Identity Tr(ρ O) = Tr(O ρ) = ⟨ψ|O|ψ⟩ = 2.32 (Even Though ρO ≠ Oρ)',
            formulaLatex:
              '(\\rho O)_{0,0} = (0.36)(2) + (-0.48i)(-i) = 0.72 - 0.48 = 0.24, \\quad (\\rho O)_{3,3} = (0.48i)(i) + (0.64)(4) = 2.08 \\implies \\text{Tr}(\\rho O) = 2.32',
            explanation:
              'The diagonal entries of O ρ are also 0.24, 0, 0, 2.08, so Tr(O ρ) = Tr(ρ O) = 2.32 = ⟨ψ|O|ψ⟩.',
            traceIds: ['d12t4-cyclic', 'd12t4-born'],
          },
          {
            stepNumber: 3,
            title: 'Verify Unitary Basis Invariance Tr(U† O U) = Tr(O) = 8.00',
            formulaLatex:
              'U = \\text{CNOT}_{01} \\implies \\text{diag}(U^\\dagger O U) = (2, -1, 4, 3) \\implies \\text{Tr}(U^\\dagger O U) = 2 - 1 + 4 + 3 = 8.00 = \\text{Tr}(O)',
            explanation:
              'Conjugating O by CNOT swaps diagonal entries (2,2) and (3,3), leaving their sum Tr(O) = 8.00 invariant.',
            traceIds: ['d12t4-born', 'd12t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Unitary Conjugation of Density Matrix ρ & Cyclic Trace Invariance Verification',
        scenarioDescription:
          'Starting from |ψ₀⟩ = [0.6, 0, 0, 0.8i]ᵀ with density matrix ρ₀ = |ψ₀⟩⟨ψ₀| (where Tr(ρ₀) = 1.00 and ⟨O⟩ = Tr(ρ₀ O) = 2.32), we evolve the state across 4 unitary layers U_k and verify both Tr(ρ_k) = 1.00 and the Heisenberg-Schrödinger cyclic identity Tr((U_k ρ_{k-1} U_k†) O) = Tr(ρ_{k-1} (U_k† O U_k)): Layer 1 applies U₁ = CNOT₀₁; Layer 2 applies U₂ = diag(1, 1, -i, -i); Layer 3 applies U₃ = I₂ ⊗ H; and Layer 4 applies the inverse sequence to verify cyclic expectation conservation.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0 \\\\ 0.8i \\end{bmatrix}, \\quad \\text{Tr}(\\rho_0) = 0.36 + 0 + 0 + 0.64 = 1.00',
        taggedValues: [
          {
            id: 'd12t4-v1',
            symbol: 'O = [[2,0,0,i],[0,-1,1,0],[0,1,3,0],[-i,0,0,4]]',
            latex: '\\text{Tr}(O) = 2 - 1 + 3 + 4 = 8.00',
            valueDisplay: '4×4 Hermitian Observable O',
            tag: 'User-Defined',
            explanation: '2-qubit observable with trace 8.00 and off-diagonal coherence coupling ±i.',
          },
          {
            id: 'd12t4-v2',
            symbol: '\\text{Tr}(I_4) = 4, \\quad \\text{Tr}(\\rho) = 1.00',
            latex: '\\sum_{j=0}^{3} \\rho_{j,j} = \\sum_{j=0}^{3} |\\psi_j|^2 = 1.00',
            valueDisplay: 'Unit Trace of Density Matrix Tr(ρ) = 1',
            tag: 'Constant',
            explanation: 'Fundamental trace normalization axiom of every valid quantum density matrix.',
          },
          {
            id: 'd12t4-v3',
            symbol: '\\text{Tr}(\\rho_0 O) = \\text{Tr}(O \\rho_0) = \\langle\\psi_0|O|\\psi_0\\rangle = 2.32',
            latex: '(\\rho_0 O)_{0,0} + (\\rho_0 O)_{3,3} = 0.24 + 2.08 = 2.32',
            valueDisplay: 'Cyclic Expectation Value ⟨O⟩ = 2.32',
            tag: 'Formula-Defined',
            explanation: 'Observable expectation value computed identically via Tr(ρO), Tr(Oρ), and ⟨ψ|O|ψ⟩.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Evolve State by U₁ = CNOT₀₁ & Verify Tr(U₁ ρ₀ U₁†) = Tr(ρ₀) = 1.00',
            gateName: 'U₁ = CNOT₀₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\rho_1 = U_1 \\rho_0 U_1^\\dagger \\implies \\text{Tr}(\\rho_1) = \\text{Tr}(U_1^\\dagger U_1 \\rho_0) = \\text{Tr}(\\rho_0) = 1.00',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.6, \\quad \\psi_{1,1} = 0, \\quad \\psi_{1,2} = 0.8i, \\quad \\psi_{1,3} = 0',
              '\\text{diag}(\\rho_1) = (0.36, 0, 0.64, 0) \\implies \\text{Tr}(\\rho_1) = 0.36 + 0 + 0.64 + 0 = 1.00',
            ],
            arithmeticBreakdown: [
              'Diagonal entries of ρ₁ permute from (0.36, 0, 0, 0.64) to (0.36, 0, 0.64, 0), preserving Tr(ρ₁) = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8i \\\\ 0 \\end{bmatrix}, \\quad \\text{Tr}(\\rho_1) = 1.00',
            probabilityVerificationLatex:
              '\\text{Tr}(\\rho_1) = 0.36 + 0 + 0.64 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd12t4-trace', label: 'Diagonal Trace Sum Tr(ρ₁) = 1.00', latex: '\\text{Tr}(\\rho_1)=1', role: 'operator' },
              { tokenId: 'd12t4-l1', label: '|ψ₁⟩ = [0.6, 0, 0.8i, 0]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Phase Alignment U₂ = diag(1, 1, -i, -i) & Purity Trace Check Tr(ρ₂²) = 1.00',
            gateName: 'U₂ = diag(1, 1, -i, -i)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -i & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\text{Tr}(\\rho_2^2) = \\text{Tr}(|\\psi_2\\rangle\\langle\\psi_2|\\psi_2\\rangle\\langle\\psi_2|) = (\\langle\\psi_2|\\psi_2\\rangle)^2 = 1.00',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.6, \\quad \\psi_{2,1} = 0, \\quad \\psi_{2,2} = (-i)(0.8i) = 0.8, \\quad \\psi_{2,3} = 0',
            ],
            arithmeticBreakdown: [
              'Using the cyclic property on Tr(|ψ₂⟩⟨ψ₂|ψ₂⟩⟨ψ₂|) moves ⟨ψ₂| to the front, proving pure states have Tr(ρ²) = 1',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{bmatrix}, \\quad \\text{Tr}(\\rho_2) = \\text{Tr}(\\rho_2^2) = 1.00',
            probabilityVerificationLatex:
              '0.36 + 0 + 0.64 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd12t4-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd12t4-cyclic', label: 'Cyclic Purity Identity Tr(ρ²) = 1', latex: '\\text{Tr}(\\rho_2^2)=1', role: 'intermediate' },
              { tokenId: 'd12t4-l2', label: '|ψ₂⟩ = [0.6, 0, 0.8, 0]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Return to Entangled Basis via U₃ = U₂† = diag(1, 1, i, i)',
            gateName: 'U₃ = diag(1, 1, i, i)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle = |\\psi_1\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.6, \\quad \\psi_{3,1} = 0, \\quad \\psi_{3,2} = 0.8i, \\quad \\psi_{3,3} = 0',
            ],
            arithmeticBreakdown: [
              'Restores the relative phase i on index 2',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.36 + 0 + 0.64 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd12t4-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd12t4-l3', label: '|ψ₃⟩ = [0.6, 0, 0.8i, 0]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Apply U₄ = CNOT₀₁ & Evaluate Born Expectation ⟨O⟩ = Tr(ρ₄ O) = Tr(O ρ₄) = 2.32',
            gateName: 'U₄ = CNOT₀₁ (Born Trace Readout)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle = |\\psi_0\\rangle, \\quad \\langle O \\rangle = \\text{Tr}(\\rho_4 O) = (\\rho_4 O)_{0,0} + (\\rho_4 O)_{3,3} = 0.24 + 2.08 = 2.32',
            substitutionStepsLatex: [
              '(\\rho_4 O)_{0,0} = (0.36)(2) + (-0.48i)(-i) = 0.72 - 0.48 = 0.24',
              '(\\rho_4 O)_{3,3} = (0.48i)(i) + (0.64)(4) = -0.48 + 2.56 = 2.08 \\implies \\text{Tr}(\\rho_4 O) = 2.32',
            ],
            arithmeticBreakdown: [
              'Verifies exact agreement between Tr(ρ₄ O) = 2.32, Tr(O ρ₄) = 2.32, and ⟨ψ₄|O|ψ₄⟩ = 2.32',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0 \\\\ 0.8i \\end{bmatrix}, \\quad \\langle O \\rangle = \\text{Tr}(\\rho_4 O) = \\text{Tr}(O \\rho_4) = 2.32',
            probabilityVerificationLatex:
              '\\text{Tr}(\\rho_4) = 0.36 + 0 + 0 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd12t4-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd12t4-born', label: 'Born Trace ⟨O⟩ = Tr(ρO) = 2.32', latex: '\\text{Tr}(\\rho O)=2.32', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\text{Tr}(\\rho) = 1.00, \\quad \\text{Tr}(O) = \\text{Tr}(U^\\dagger O U) = 8.00, \\quad \\langle O \\rangle = \\text{Tr}(\\rho O) = \\text{Tr}(O \\rho) = \\langle\\psi|O|\\psi\\rangle = 2.32',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, DensityMatrix, Operator

psi0 = Statevector([0.6, 0.0, 0.0, 0.8j])
rho0 = DensityMatrix(psi0).data

O = np.array([[ 2,  0, 0, 1j],
              [ 0, -1, 1,  0],
              [ 0,  1, 3,  0],
              [-1j, 0, 0,  4]], dtype=complex)
U = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

print(f"Tr(rho0): {np.trace(rho0).real:.4f}, Purity Tr(rho0^2): {np.trace(rho0 @ rho0).real:.4f}")
print("rho0 @ O == O @ rho0?:", np.allclose(rho0 @ O, O @ rho0))
print(f"Tr(rho0 @ O): {np.trace(rho0 @ O).real:.4f} == Tr(O @ rho0): {np.trace(O @ rho0).real:.4f}")
print(f"Ket Expectation <psi0|O|psi0>: {psi0.expectation_value(Operator(O)).real:.4f}")
print(f"Basis Invariance Tr(U^dag O U): {np.trace(U.conj().T @ O @ U).real:.4f} == Tr(O): {np.trace(O).real:.4f}")`,
        expectedOutput: `Tr(rho0): 1.0000, Purity Tr(rho0^2): 1.0000
rho0 @ O == O @ rho0?: False
Tr(rho0 @ O): 2.3200 == Tr(O @ rho0): 2.3200
Ket Expectation <psi0|O|psi0>: 2.3200
Basis Invariance Tr(U^dag O U): 8.0000 == Tr(O): 8.0000`,
      },
      useCase: {
        title: 'Mixed-State Expectation Values & Gate Fidelity F = |Tr(U_target† U_impl)|² / d²',
        libraryMapping:
          'qiskit.quantum_info.DensityMatrix.expectation_value(O) and process_fidelity() compute Tr(ρ O) and |Tr(U† V)|²/4^n.',
        algorithmicRole:
          'Evaluates observable averages on noisy mixed density states and benchmarks hardware gate fidelity via the Hilbert-Schmidt trace inner product.',
        classicalAnalogy:
          'Like computing the expected payout of a probability distribution by taking the dot product of probabilities and rewards, independent of how the states are ordered.',
      },
      recap: [
        'The trace Tr(A) = ∑_{j=0}^{n-1} A_{j,j} is the sum of the main diagonal entries of A.',
        'The trace is linear and satisfies the cyclic property Tr(AB) = Tr(BA) and Tr(ABC) = Tr(BCA) = Tr(CAB), even when AB ≠ BA.',
        'Unitary similarity transformations preserve the trace: Tr(U† A U) = Tr(A U U†) = Tr(A).',
        'For any quantum state ρ = |ψ⟩⟨ψ| and observable O, Tr(ρ) = 1 and ⟨O⟩ = ⟨ψ|O|ψ⟩ = Tr(ρ O) = Tr(O ρ).',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.85,
        defaultPhi: Math.PI / 2,
        defaultRadius: 1.0,
        caption:
          'Visualizes unitary basis rotations leaving the trace Tr(ρ) = 1.00 and observable trace Tr(O) = 8.00 strictly invariant.',
      },
    },
  ],
};
