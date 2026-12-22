import { DayModule } from '../types/syllabus';

export const day10Module: DayModule = {
  dayNumber: 10,
  phaseTitle: 'Phase 2: Core Linear Algebra & Matrix Theory (Days 8–16)',
  dayTheme:
    'Matrix Definitions & Types, Non-Commutative Matrix Multiplication [A,B] ≠ 0, Identity/Zero Projectors & Hermitian Adjoint (A†)',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 9 Verified): Audited all 4 topics of Day 9 (Formal Vector Space Axioms, Subspaces & Linear Combinations, Linear Independence vs. Dependence, and Span, Basis & Dimension) against all 7 mandatory sections, 4x4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.',
  topics: [
    {
      id: 'd10-t1',
      dayNumber: 10,
      topicNumber: 1,
      title: 'Matrix Definitions & Types (Row, Column, Square & Diagonal Matrices)',
      subtitle:
        'Dirac kets as 2^n × 1 column matrices, dual bras as 1 × 2^n row matrices, 2^n × 2^n square operators, and diagonal phase gates',
      definition: {
        intuition:
          'An m × n matrix A over ℂ is a rectangular array of m rows and n columns with entries A_{j,k} ∈ ℂ. In quantum mechanics, every physical object has a canonical matrix shape: an n-qubit ket |ψ⟩ is a 2^n × 1 column matrix, its dual bra ⟨φ| is a 1 × 2^n row matrix, a quantum gate or observable is a 2^n × 2^n square matrix, and a diagonal matrix D = diag(d_0, ..., d_{N-1}) has non-zero entries only on the main diagonal (j = k), scaling each computational basis state independently without mixing.',
        formalLatex:
          '|\\psi\\rangle \\in \\mathbb{C}^{2^n \\times 1}, \\quad \\langle\\phi| \\in \\mathbb{C}^{1 \\times 2^n}, \\quad D = \\text{diag}(d_0, d_1, d_2, d_3) = \\sum_{k=0}^{3} d_k |k\\rangle\\langle k| \\in \\mathbb{C}^{4\\times 4}',
        keyTerms: [
          {
            term: 'Column Ket Matrix (4×1) & Row Bra Matrix (1×4)',
            traceId: 'd10t1-shape',
            description:
              'A 2-qubit state |ψ⟩ has shape (4, 1), while its conjugate-transpose bra ⟨ψ| has shape (1, 4).',
          },
          {
            term: 'Diagonal Phase Operator D = diag(d_0, d_1, d_2, d_3)',
            traceId: 'd10t1-diag',
            description:
              'A 4×4 square matrix with D_{j,k} = 0 for j ≠ k that multiplies basis amplitude ψ_j by d_j in O(2^n) time.',
          },
          {
            term: 'Inner Product (1×1) vs. Outer Product (4×4)',
            traceId: 'd10t1-outer',
            description:
              'Row × Column ⟨φ|ψ⟩ yields a 1×1 complex scalar, whereas Column × Row |ψ⟩⟨φ| yields a 4×4 rank-1 square operator.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In quantum algorithms such as Grover search, QAOA cost layers exp(-i γ H_C), and Controlled-Z phase gates, the operator is a 2^n × 2^n diagonal matrix in the computational basis. Because off-diagonal entries vanish, multiplying two diagonal matrices commutes (D_2 D_1 = D_1 D_2) and statevector simulators store only the 2^n diagonal entries rather than all 4^n matrix elements.',
        quantumDomains: [
          'Diagonal Phase Oracles U_f = diag((-1)^{f(x)}) in Grover & Deutsch-Jozsa',
          'Ising ZZ Cost Hamiltonians H_C = diag(E_0, ..., E_{N-1}) in QAOA',
          'Outer-Product Projectors P_k = |k⟩⟨k| and Density Matrices ρ = |ψ⟩⟨ψ|',
        ],
        coreIdentityLatex:
          '(D|\\psi\\rangle)_j = d_j \\psi_j, \\quad \\langle\\phi|\\psi\\rangle \\in \\mathbb{C}^{1\\times 1}, \\quad |\\psi\\rangle\\langle\\phi| \\in \\mathbb{C}^{2^n \\times 2^n}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'D = \\begin{bmatrix} d_0 & 0 & 0 & 0 \\\\ 0 & d_1 & 0 & 0 \\\\ 0 & 0 & d_2 & 0 \\\\ 0 & 0 & 0 & d_3 \\end{bmatrix}, \\quad D|\\psi\\rangle = \\begin{bmatrix} d_0 \\psi_0 \\\\ d_1 \\psi_1 \\\\ d_2 \\psi_2 \\\\ d_3 \\psi_3 \\end{bmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Matrix Shape Compatibility for Multiplication (m × p)(p × n) = (m × n)',
            formulaLatex:
              '\\text{shape}(D) = (4, 4), \\; \\text{shape}(|\\psi\\rangle) = (4, 1) \\implies \\text{shape}(D|\\psi\\rangle) = (4, 1)',
            explanation:
              'The inner dimensions (4 and 4) match, producing a 4×1 column ket.',
            traceIds: ['d10t1-shape', 'd10t1-l1'],
          },
          {
            stepNumber: 2,
            title: 'Evaluate Diagonal Matrix Multiplication Element-by-Element',
            formulaLatex:
              '\\text{diag}(1, i, -1, -i) \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5i \\\\ -0.5i \\end{bmatrix} = \\begin{bmatrix} 1(0.5) \\\\ i(0.5) \\\\ (-1)(0.5i) \\\\ (-i)(-0.5i) \\end{bmatrix} = \\begin{bmatrix} 0.5 \\\\ 0.5i \\\\ -0.5i \\\\ -0.5 \\end{bmatrix}',
            explanation:
              'Each row j of the column vector is scaled directly by the diagonal entry d_j.',
            traceIds: ['d10t1-diag', 'd10t1-l2'],
          },
          {
            stepNumber: 3,
            title: 'Compare (1×4)(4×1) Scalar Inner Product vs. (4×1)(1×4) Square Outer Product',
            formulaLatex:
              '\\langle\\phi|\\psi\\rangle = \\sum_{k=0}^3 \\phi_k^* \\psi_k \\in \\mathbb{C}^{1\\times 1}, \\quad (|\\psi\\rangle\\langle\\phi|)_{j,k} = \\psi_j \\phi_k^* \\in \\mathbb{C}^{4\\times 4}',
            explanation:
              'Reversing the multiplication order of a row bra and column ket switches the result from a 1×1 overlap amplitude to a 4×4 square matrix.',
            traceIds: ['d10t1-outer', 'd10t1-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer 2-Qubit Diagonal Phase Evolution & Square Projector Decomposition',
        scenarioDescription:
          'Starting from the 4×1 column ket |ψ₀⟩ = [0.5, 0.5, 0.5i, -0.5i]ᵀ, Layer 1 applies the 4×4 diagonal phase gate U₁ = diag(1, i, -1, -i); Layer 2 applies a second 4×4 diagonal gate U₂ = diag(1, -i, -1, 1); Layer 3 applies the 4×4 square Hadamard-block operator U₃ = I₂ ⊗ H; and Layer 4 applies the 4×4 diagonal Controlled-Z gate U₄ = diag(1, 1, 1, -1).',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5i \\\\ -0.5i \\end{bmatrix} \\in \\mathbb{C}^{4\\times 1}',
        taggedValues: [
          {
            id: 'd10t1-v1',
            symbol: '|\\psi_0\\rangle = [0.5, 0.5, 0.5i, -0.5i]^T',
            latex: '\\text{shape}(|\\psi_0\\rangle) = 4 \\times 1',
            valueDisplay: 'Initial 4×1 Column Ket',
            tag: 'User-Defined',
            explanation: 'Initial 2-qubit column vector with uniform component magnitudes 0.5.',
          },
          {
            id: 'd10t1-v2',
            symbol: 'i^2 = -1, \\quad (-i)(-i) = -1',
            latex: 'U_4 = \\text{CZ} = \\text{diag}(1, 1, 1, -1)',
            valueDisplay: 'Diagonal CZ Entries (1, 1, 1, -1)',
            tag: 'Constant',
            explanation: 'Standard 4×4 diagonal Controlled-Z entries and imaginary unit rules.',
          },
          {
            id: 'd10t1-v3',
            symbol: '|\\psi_2\\rangle = [0.5, 0.5, 0.5i, -0.5]^T',
            latex: 'D_2 D_1 = \\text{diag}(1, 1, 1, -i)',
            valueDisplay: 'Combined Diagonal Product State',
            tag: 'Formula-Defined',
            explanation: 'Statevector after sequential diagonal matrix multiplications.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: First 4×4 Diagonal Phase Gate U₁ = diag(1, i, -1, -i)',
            gateName: 'U₁ = diag(1, i, -1, -i)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_1\\rangle)_j = \\sum_{k=0}^{3} (U_1)_{j,k} (|\\psi_0\\rangle)_k = (U_1)_{j,j} (|\\psi_0\\rangle)_j',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (1)(0.5) = 0.5, \\quad \\psi_{1,1} = (i)(0.5) = 0.5i',
              '\\psi_{1,2} = (-1)(0.5i) = -0.5i, \\quad \\psi_{1,3} = (-i)(-0.5i) = 0.5i^2 = -0.5',
            ],
            arithmeticBreakdown: [
              'Off-diagonal entries are zero, so each row j multiplies only by (U₁)_{j,j}',
              'In row 3, (-i)(-0.5i) = +0.5 i² = -0.5',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5i \\\\ -0.5i \\\\ -0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '|0.5|^2 + |0.5i|^2 + |-0.5i|^2 + |-0.5|^2 = 0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd10t1-shape', label: '(4×4)(4×1) → (4×1) Ket', latex: 'U_1|\\psi_0\\rangle', role: 'input' },
              { tokenId: 'd10t1-diag', label: 'Diagonal Gate U₁', latex: '\\text{diag}(1,i,-1,-i)', role: 'operator' },
              { tokenId: 'd10t1-l1', label: '|ψ₁⟩ = [0.5, 0.5i, -0.5i, -0.5]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Second 4×4 Diagonal Phase Gate U₂ = diag(1, -i, -1, 1)',
            gateName: 'U₂ = diag(1, -i, -1, 1)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_2\\rangle)_j = \\sum_{k=0}^{3} (U_2)_{j,k} (|\\psi_1\\rangle)_k = (U_2)_{j,j} (|\\psi_1\\rangle)_j',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (1)(0.5) = 0.5, \\quad \\psi_{2,1} = (-i)(0.5i) = -0.5i^2 = 0.5',
              '\\psi_{2,2} = (-1)(-0.5i) = 0.5i, \\quad \\psi_{2,3} = (1)(-0.5) = -0.5',
            ],
            arithmeticBreakdown: [
              'Diagonal product U₂ U₁ = diag(1, 1, 1, -i) aligns amplitudes 0 and 1 to +0.5',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5i \\\\ -0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd10t1-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd10t1-l2', label: '|ψ₂⟩ = [0.5, 0.5, 0.5i, -0.5]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Block-Square Interference Gate U₃ = I₂ ⊗ H',
            gateName: 'U₃ = I₂ ⊗ H',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_3\\rangle)_j = \\sum_{k=0}^{3} (U_3)_{j,k} (|\\psi_2\\rangle)_k',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\frac{0.5 + 0.5}{\\sqrt{2}} = \\frac{1}{\\sqrt{2}} \\approx 0.7071, \\quad \\psi_{3,1} = \\frac{0.5 - 0.5}{\\sqrt{2}} = 0',
              '\\psi_{3,2} = \\frac{-0.5 + 0.5i}{\\sqrt{2}}, \\quad \\psi_{3,3} = \\frac{0.5 + 0.5i}{\\sqrt{2}}',
            ],
            arithmeticBreakdown: [
              'Top 2×2 block interferes [0.5, 0.5]ᵀ into [1/√2, 0]ᵀ',
              'Bottom 2×2 block maps [0.5i, -0.5]ᵀ into [(-0.5+0.5i)/√2, (0.5+0.5i)/√2]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 \\\\ 0 \\\\ -0.5 + 0.5i \\\\ 0.5 + 0.5i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5 + 0 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd10t1-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd10t1-l3', label: '|ψ₃⟩ Interfered State', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: 4×4 Diagonal Controlled-Z Gate U₄ = diag(1, 1, 1, -1)',
            gateName: 'U₄ = CZ = diag(1, 1, 1, -1)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_4\\rangle)_j = (U_4)_{j,j} (|\\psi_3\\rangle)_j',
            substitutionStepsLatex: [
              '\\psi_{4,0} = \\frac{1}{\\sqrt{2}}, \\quad \\psi_{4,1} = 0, \\quad \\psi_{4,2} = \\frac{-0.5 + 0.5i}{\\sqrt{2}}, \\quad \\psi_{4,3} = -\\frac{0.5 + 0.5i}{\\sqrt{2}}',
            ],
            arithmeticBreakdown: [
              'Flips the sign of the |11⟩ component while leaving |00⟩, |01⟩, |10⟩ invariant',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 \\\\ 0 \\\\ -0.5 + 0.5i \\\\ -0.5 - 0.5i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5 + 0 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd10t1-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd10t1-outer', label: 'Outer Product ρ₄ = |ψ₄⟩⟨ψ₄| (4×4)', latex: '|\\psi_4\\rangle\\langle\\psi_4|', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = \\text{CZ}(I_2\\otimes H)D_2 D_1 |\\psi_0\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 \\\\ 0 \\\\ -0.5 + 0.5i \\\\ -0.5 - 0.5i \\end{bmatrix}',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector([0.5, 0.5, 0.5j, -0.5j])
U1 = Operator(np.diag([1.0, 1.0j, -1.0, -1.0j]))
U2 = Operator(np.diag([1.0, -1.0j, -1.0, 1.0]))
H = (1 / np.sqrt(2)) * np.array([[1, 1], [1, -1]])
U3 = Operator(np.kron(np.eye(2), H))
U4 = Operator(np.diag([1.0, 1.0, 1.0, -1.0]))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1 |psi1>:", np.round(psi1.data, 4))
print("Layer 2 |psi2>:", np.round(psi2.data, 4))
print("Layer 4 |psi4>:", np.round(psi4.data, 4))
print("Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Layer 1 |psi1>: [ 0.5+0.j   0. +0.5j -0. -0.5j -0.5+0.j ]
Layer 2 |psi2>: [ 0.5+0.j  0.5+0.j  0. +0.5j -0.5+0.j]
Layer 4 |psi4>: [ 0.7071+0.j      0.    +0.j     -0.3536+0.3536j -0.3536-0.3536j]
Probabilities: [0.5  0.   0.25 0.25]`,
      },
      useCase: {
        title: 'Diagonal Operator Compression in Qiskit Aer & PennyLane Lightning',
        libraryMapping:
          'qiskit.circuit.library.Diagonal(diag_entries) and qml.DiagonalQubitUnitary(D, wires=[0,1]) compile diagonal 2^n × 2^n operators.',
        algorithmicRole:
          'Applies phase oracles and Ising cost layers in O(2^n) memory by storing a 1D vector of diagonal phases instead of a dense 2^n × 2^n matrix.',
        classicalAnalogy:
          'Like applying a point-wise audio equalizer mask in the frequency domain instead of computing a full dense matrix convolution.',
      },
      recap: [
        'Kets |ψ⟩ are 2^n × 1 column matrices; bras ⟨φ| are 1 × 2^n row matrices; quantum gates are 2^n × 2^n square matrices.',
        'A diagonal matrix D = diag(d_0, ..., d_{N-1}) multiplies each basis amplitude independently: (D|ψ⟩)_j = d_j ψ_j.',
        'Inner products ⟨φ|ψ⟩ multiply (1×N)(N×1) → 1×1 scalar; outer products |ψ⟩⟨φ| multiply (N×1)(1×N) → N×N square matrix.',
        'Any two diagonal matrices of the same size commute: D_1 D_2 = D_2 D_1.',
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: Math.PI / 2,
        defaultPhi: Math.PI / 4,
        defaultRadius: 1.0,
        caption:
          'Visualizes diagonal phase rotations d_k = e^(iθ_k) rotating basis amplitudes around the unit circle without altering their radial magnitudes.',
      },
    },
    {
      id: 'd10-t2',
      dayNumber: 10,
      topicNumber: 2,
      title: 'Matrix Addition, Scalar Multiplication & Non-Commutative Multiplication',
      subtitle:
        'Linear Combinations of Unitaries (LCU), row-by-column matrix products, and the non-zero commutator [A, B] = AB - BA ≠ 0',
      definition: {
        intuition:
          'Matrices of identical shape add entry-by-entry: (αA + βB)_{j,k} = αA_{j,k} + βB_{j,k}. Matrix multiplication (AB)_{j,k} = ∑_r A_{j,r} B_{r,k} pairs row j of A with column k of B. Unlike scalar multiplication, square matrix multiplication is non-commutative: in general AB ≠ BA. The discrepancy [A, B] = AB - BA is the commutator.',
        formalLatex:
          '(\\alpha A + \\beta B)_{j,k} = \\alpha A_{j,k} + \\beta B_{j,k}, \\quad (AB)_{j,k} = \\sum_{r=0}^{n-1} A_{j,r} B_{r,k}, \\quad [A, B] = AB - BA \\neq 0',
        keyTerms: [
          {
            term: 'Linear Combination of Unitaries (LCU)',
            traceId: 'd10t2-lcu',
            description:
              'Weighted matrix sum H = ∑_m α_m U_m expressing any Hamiltonian as a linear combination of unitary Pauli matrices.',
          },
          {
            term: 'Row-by-Column Product (AB)_{j,k}',
            traceId: 'd10t2-prod',
            description:
              'Dot product of row j of left operator A with column k of right operator B (where B acts on the ket first).',
          },
          {
            term: 'Commutator [A, B] = AB - BA',
            traceId: 'd10t2-comm',
            description:
              'Measures gate-order dependence and observable incompatibility; [A, B] = 0 iff A and B commute.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In a quantum circuit diagram read left-to-right (first gate B, then gate A), the combined matrix is the right-to-left product AB|ψ⟩ = A(B|ψ⟩). Because [A, B] ≠ 0 for non-commuting gates such as X⊗I and CNOT, reversing their order in a circuit produces a completely different quantum state!',
        quantumDomains: [
          'Circuit Time-Ordering Convention: Gate B followed by Gate A equals Matrix Product AB',
          'Heisenberg Uncertainty Relation ΔA ΔB ≥ ½|⟨[A, B]⟩| from Non-Commuting Observables',
          'Linear Combination of Unitaries (LCU) Block-Encoding in Fault-Tolerant Algorithms',
        ],
        coreIdentityLatex:
          '\\text{CNOT}_{01}(X \\otimes I_2) = (X \\otimes X)\\text{CNOT}_{01} \\neq (X \\otimes I_2)\\text{CNOT}_{01}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '(AB)_{j,k} = \\sum_{r=0}^{3} A_{j,r} B_{r,k}, \\quad [A, B]|\\psi\\rangle = (AB)|\\psi\\rangle - (BA)|\\psi\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Forward 4×4 Product AB where A = X ⊗ I₂ and B = CNOT₀₁',
            formulaLatex:
              'AB = \\begin{bmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix} \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}',
            explanation:
              'Applying CNOT₀₁ first and X⊗I₂ second maps |00⟩ → |00⟩ → |10⟩.',
            traceIds: ['d10t2-prod', 'd10t2-l1'],
          },
          {
            stepNumber: 2,
            title: 'Compute Reverse 4×4 Product BA (Apply X ⊗ I₂ First, Then CNOT₀₁)',
            formulaLatex:
              'BA = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix} \\begin{bmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix} = \\begin{bmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\end{bmatrix} \\neq AB',
            explanation:
              'Applying X⊗I₂ first and CNOT₀₁ second maps |00⟩ → |10⟩ → |11⟩, propagating the bit-flip to the target qubit!',
            traceIds: ['d10t2-prod', 'd10t2-comm'],
          },
          {
            stepNumber: 3,
            title: 'Form Unitary LCU Superposition U_LCU = 0.6 A + 0.8i (Z ⊗ X)',
            formulaLatex:
              'U_{\\text{LCU}} = 0.6(X \\otimes I_2) + 0.8i(Z \\otimes X) \\implies U_{\\text{LCU}}^\\dagger U_{\\text{LCU}} = (0.36 + 0.64)I_4 = I_4',
            explanation:
              'Because X⊗I₂ and Z⊗X anticommute, their weighted combination with 0.6² + 0.8² = 1 is an exact 4×4 unitary operator.',
            traceIds: ['d10t2-lcu', 'd10t2-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Non-Commutative Gate Ordering & Linear Combination of Unitaries (LCU) Circuit',
        scenarioDescription:
          'Starting from |ψ₀⟩ = [0.8, 0, 0.6, 0]ᵀ, Layer 1 applies B = CNOT₀₁; Layer 2 applies A = X ⊗ I₂ (forming the product AB|ψ₀⟩); Layer 3 applies B = CNOT₀₁ again (yielding BAB|ψ₀⟩); and Layer 4 applies the Linear Combination of Unitaries gate U₄ = 0.6(X ⊗ I₂) + 0.8i(Z ⊗ X).',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd10t2-v1',
            symbol: '|\\psi_0\\rangle = 0.8|00\\rangle + 0.6|10\\rangle',
            latex: '\\|\\psi_0\\|_2^2 = 0.64 + 0.36 = 1.00',
            valueDisplay: 'Initial State [0.8, 0, 0.6, 0]ᵀ',
            tag: 'User-Defined',
            explanation: 'Initial 2-qubit superposition on control-qubit states |00⟩ and |10⟩.',
          },
          {
            id: 'd10t2-v2',
            symbol: '\\alpha = 0.6, \\; \\beta = 0.8i',
            latex: '|\\alpha|^2 + |\\beta|^2 = 0.36 + 0.64 = 1.00',
            valueDisplay: 'LCU Combination Weights (0.6, 0.8i)',
            tag: 'Constant',
            explanation: 'Pythagorean complex weights ensuring LCU unitarity.',
          },
          {
            id: 'd10t2-v3',
            symbol: '[A, B]|00\\rangle = |10\\rangle - |11\\rangle \\neq \\mathbf{0}',
            latex: 'AB|\\psi_0\\rangle = [0, 0.6, 0.8, 0]^T \\neq BA|\\psi_0\\rangle = [0.6, 0, 0, 0.8]^T',
            valueDisplay: 'Non-Commutative State Divergence',
            tag: 'Formula-Defined',
            explanation: 'Explicit proof that gate order AB vs. BA produces orthogonal output states.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Apply Right Operator B = CNOT₀₁ First',
            gateName: 'U₁ = B = CNOT₀₁',
            matrixLatex:
              'B = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_1\\rangle)_j = \\sum_{k=0}^{3} B_{j,k} (|\\psi_0\\rangle)_k',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.8, \\quad \\psi_{1,1} = 0, \\quad \\psi_{1,2} = 0, \\quad \\psi_{1,3} = 0.6',
            ],
            arithmeticBreakdown: [
              'CNOT₀₁ swaps amplitudes of |10⟩ (index 2) and |11⟩ (index 3)',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = B|\\psi_0\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.8^2 + 0 + 0 + 0.6^2 = 0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd10t2-prod', label: 'First Gate B = CNOT₀₁', latex: 'B|\\psi_0\\rangle', role: 'operator' },
              { tokenId: 'd10t2-l1', label: '|ψ₁⟩ = [0.8, 0, 0, 0.6]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Apply Left Operator A = X ⊗ I₂ (Completing Product AB|ψ₀⟩)',
            gateName: 'U₂ = A = X ⊗ I₂',
            matrixLatex:
              'A = \\begin{bmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_2\\rangle)_j = \\sum_{k=0}^{3} A_{j,k} (|\\psi_1\\rangle)_k = (AB|\\psi_0\\rangle)_j',
            substitutionStepsLatex: [
              '\\psi_{2,0} = \\psi_{1,2} = 0, \\quad \\psi_{2,1} = \\psi_{1,3} = 0.6, \\quad \\psi_{2,2} = \\psi_{1,0} = 0.8, \\quad \\psi_{2,3} = \\psi_{1,1} = 0',
            ],
            arithmeticBreakdown: [
              'Notice AB|ψ₀⟩ = [0, 0.6, 0.8, 0]ᵀ, whereas reverse order BA|ψ₀⟩ would be [0.6, 0, 0, 0.8]ᵀ!',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = AB|\\psi_0\\rangle = \\begin{bmatrix} 0 \\\\ 0.6 \\\\ 0.8 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0 + 0.36 + 0.64 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd10t2-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd10t2-comm', label: 'Non-Commutative Product AB ≠ BA', latex: '[A,B]\\neq 0', role: 'intermediate' },
              { tokenId: 'd10t2-l2', label: '|ψ₂⟩ = [0, 0.6, 0.8, 0]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Conjugate conjugation B(AB)|ψ₀⟩ = (X ⊗ X)|ψ₀⟩',
            gateName: 'U₃ = B = CNOT₀₁',
            matrixLatex:
              'B = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_3\\rangle)_j = \\sum_{k=0}^{3} B_{j,k} (|\\psi_2\\rangle)_k',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0, \\quad \\psi_{3,1} = 0.6, \\quad \\psi_{3,2} = 0, \\quad \\psi_{3,3} = 0.8',
            ],
            arithmeticBreakdown: [
              'Swaps indices 2 and 3 again, demonstrating the conjugation identity B A B = X ⊗ X',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ 0.6 \\\\ 0 \\\\ 0.8 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0 + 0.36 + 0 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd10t2-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd10t2-l3', label: '|ψ₃⟩ = [0, 0.6, 0, 0.8]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Linear Combination of Unitaries U₄ = 0.6(X ⊗ I₂) + 0.8i(Z ⊗ X)',
            gateName: 'U₄ = 0.6 A + 0.8i (Z ⊗ X)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0 & 0.8i & 0.6 & 0 \\\\ 0.8i & 0 & 0 & 0.6 \\\\ 0.6 & 0 & 0 & -0.8i \\\\ 0 & 0.6 & -0.8i & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = 0.6(X\\otimes I_2)|\\psi_3\\rangle + 0.8i(Z\\otimes X)|\\psi_3\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (0.8i)(0.6) = 0.48i, \\quad \\psi_{4,1} = (0.6)(0.8) = 0.48',
              '\\psi_{4,2} = (-0.8i)(0.8) = -0.64i, \\quad \\psi_{4,3} = (0.6)(0.6) = 0.36',
            ],
            arithmeticBreakdown: [
              'Combines scalar multiplication and matrix addition into a single 4×4 unitary evolution',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.48i \\\\ 0.48 \\\\ -0.64i \\\\ 0.36 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.48^2 + 0.48^2 + 0.64^2 + 0.36^2 = 0.2304 + 0.2304 + 0.4096 + 0.1296 = 1.00',
            traceTokens: [
              { tokenId: 'd10t2-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd10t2-lcu', label: 'LCU Matrix Sum 0.6A + 0.8i(Z⊗X)', latex: 'U_4', role: 'operator' },
              { tokenId: 'd10t2-l4', label: '|ψ₄⟩ = [0.48i, 0.48, -0.64i, 0.36]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = U_4 B A B |\\psi_0\\rangle = \\begin{bmatrix} 0.48i \\\\ 0.48 \\\\ -0.64i \\\\ 0.36 \\end{bmatrix}, \\quad [A, B] = AB - BA \\neq 0',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

A = np.array([[0, 0, 1, 0], [0, 0, 0, 1], [1, 0, 0, 0], [0, 1, 0, 0]], dtype=complex)
B = np.array([[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]], dtype=complex)
ZX = np.array([[0, 1, 0, 0], [1, 0, 0, 0], [0, 0, 0, -1], [0, 0, -1, 0]], dtype=complex)
U4_mat = 0.6 * A + 0.8j * ZX

psi0 = Statevector([0.8, 0.0, 0.6, 0.0])
psi1 = psi0.evolve(Operator(B))
psi2 = psi1.evolve(Operator(A))
psi3 = psi2.evolve(Operator(B))
psi4 = psi3.evolve(Operator(U4_mat))

print("AB|psi0>:", psi2.data.real)
print("BA|psi0>:", (B @ A @ psi0.data).real)
print("Commutator norm ||AB - BA||:", np.round(np.linalg.norm(A @ B - B @ A), 4))
print("Layer 4 |psi4>:", np.round(psi4.data, 4))`,
        expectedOutput: `AB|psi0>: [0.  0.6 0.8 0. ]
BA|psi0>: [0.6 0.  0.  0.8]
Commutator norm ||AB - BA||: 2.8284
Layer 4 |psi4>: [0.  +0.48j 0.48+0.j   0.  -0.64j 0.36+0.j  ]`,
      },
      useCase: {
        title: 'Gate Commutation Checks in Quantum Circuit Compilers',
        libraryMapping:
          'qiskit.transpiler.passes.CommutationAnalysis checks whether [U_1, U_2] = 0 before reordering gates.',
        algorithmicRole:
          'Allows compilers to slide commuting gates past one another to cancel adjacent inverses and reduce 2-qubit CNOT circuit depth.',
        classicalAnalogy:
          'Like instruction out-of-order execution in a CPU pipeline, which is only legal when two instructions do not have read-after-write hazards.',
      },
      recap: [
        'Matrix addition and scalar multiplication work entry-by-entry and require identical matrix dimensions.',
        'Matrix multiplication (AB)_{j,k} = ∑_r A_{j,r} B_{r,k} is associative (A(BC) = (AB)C) but non-commutative (AB ≠ BA).',
        'In a quantum circuit where gate B acts first and gate A acts second, the combined matrix operator is AB (right-to-left).',
        'The commutator [A, B] = AB - BA vanishes if and only if A and B commute.',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: Math.PI / 3,
        defaultPhi: Math.PI / 2,
        defaultRadius: 1.0,
        caption:
          'Compares the complex amplitude trajectories of non-commuting gate paths AB|ψ₀⟩ versus BA|ψ₀⟩ and LCU superposition weights.',
      },
    },
    {
      id: 'd10-t3',
      dayNumber: 10,
      topicNumber: 3,
      title: 'Identity Matrix (I) & Zero Matrix Properties',
      subtitle:
        'Kronecker delta δ_{j,k}, involutory quantum gates (U² = I₄), resolution of the identity (P_+ + P_- = I₄), and zero-divisor projectors (P_+ P_- = 0₄)',
      definition: {
        intuition:
          'The n × n identity matrix I_n has 1s on the main diagonal ((I_n)_{j,k} = δ_{j,k}) and 0s elsewhere, leaving every vector and matrix unchanged: I_n A = A I_n = A. The zero matrix 0_n has all entries equal to 0. Unlike scalar algebra (where ab = 0 implies a = 0 or b = 0), two non-zero matrices P_+ ≠ 0 and P_- ≠ 0 can multiply to the zero matrix: P_+ P_- = 0_n.',
        formalLatex:
          '(I_n)_{j,k} = \\delta_{j,k} = \\begin{cases} 1 & j=k \\\\ 0 & j\\neq k \\end{cases}, \\quad U^2 = I_4 \\implies P_{\\pm} = \\frac{1}{2}(I_4 \\pm U), \\quad P_+ + P_- = I_4, \\quad P_+ P_- = 0_4',
        keyTerms: [
          {
            term: '4×4 Identity Matrix I₄ = I₂ ⊗ I₂',
            traceId: 'd10t3-id',
            description:
              'Multiplicative identity operator representing two idle quantum wires over one clock cycle.',
          },
          {
            term: 'Involution Gate Property U² = I₄',
            traceId: 'd10t3-inv',
            description:
              'Self-inverse quantum gates (X, Y, Z, H, CNOT, SWAP, CZ) whose square equals the identity matrix I₄.',
          },
          {
            term: 'Zero-Matrix Projector Annihilation P_+ P_- = 0₄',
            traceId: 'd10t3-zero',
            description:
              'Orthogonal eigenspace projectors that sum to I₄ while annihilating each other to the 4×4 zero matrix 0₄.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'When a single-qubit gate acts on qubit 0 in a 2-qubit register while qubit 1 sits idle, the full 4×4 operator is U ⊗ I₂. Furthermore, every involutory gate U (satisfying U² = I₄) generates two complementary measurement projectors P_+ = ½(I₄ + U) and P_- = ½(I₄ - U) used in syndrome extraction and the SWAP test.',
        quantumDomains: [
          'Idle Qubit Padding via Kronecker Tensor Products with I₂',
          'Gate Cancellation Optimization (CNOT · CNOT = I₄, H · H = I₂)',
          'Complementary Projective Measurements P_+ + P_- = I₄ and P_+ P_- = 0₄',
        ],
        coreIdentityLatex:
          'P_+ P_- = \\frac{1}{4}(I_4 + U)(I_4 - U) = \\frac{1}{4}(I_4^2 - U^2) = \\frac{1}{4}(I_4 - I_4) = 0_4',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'U = \\text{SWAP}, \\quad U^2 = I_4, \\quad P_+ = \\frac{1}{2}(I_4 + \\text{SWAP}), \\quad P_- = \\frac{1}{2}(I_4 - \\text{SWAP})',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Involution Identity SWAP² = I₄',
            formulaLatex:
              '\\text{SWAP}^2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix} \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix} = I_4',
            explanation:
              'Swapping two qubits twice returns every basis state to its original position.',
            traceIds: ['d10t3-inv', 'd10t3-id'],
          },
          {
            stepNumber: 2,
            title: 'Construct Symmetric (P_+) and Antisymmetric (P_-) Projectors Summing to I₄',
            formulaLatex:
              'P_+ = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0.5 & 0.5 & 0 \\\\ 0 & 0.5 & 0.5 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}, \\quad P_- = \\begin{bmatrix} 0 & 0 & 0 & 0 \\\\ 0 & 0.5 & -0.5 & 0 \\\\ 0 & -0.5 & 0.5 & 0 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}, \\quad P_+ + P_- = I_4',
            explanation:
              'Adding P_+ and P_- cancels the off-diagonal ±0.5 terms and restores I₄.',
            traceIds: ['d10t3-id', 'd10t3-l3'],
          },
          {
            stepNumber: 3,
            title: 'Verify Mutual Annihilation to the 4×4 Zero Matrix P_+ P_- = 0₄',
            formulaLatex:
              '(P_+ P_-)_{1,1} = (0.5)(0.5) + (0.5)(-0.5) = 0.25 - 0.25 = 0 \\implies P_+ P_- = 0_4',
            explanation:
              'Even though P_+ ≠ 0₄ and P_- ≠ 0₄, their product is identically the 4×4 zero matrix.',
            traceIds: ['d10t3-zero', 'd10t3-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer SWAP Involution Cancellation & Symmetric/Antisymmetric Identity Resolution',
        scenarioDescription:
          'Starting from |ψ₀⟩ = [0.5, 0.7, -0.1, 0.5]ᵀ, Layer 1 applies U₁ = SWAP; Layer 2 applies U₂ = SWAP again, verifying U₂ U₁ = I₄ and recovering |ψ₂⟩ = |ψ₀⟩; Layer 3 decomposes |ψ₂⟩ via P_+ and P_- and applies the reflection unitary U₃ = P_+ - P_-; and Layer 4 applies the identity resolution U₄ = P_+ + P_- = I₄.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.7 \\\\ -0.1 \\\\ 0.5 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd10t3-v1',
            symbol: '|\\psi_0\\rangle = [0.5, 0.7, -0.1, 0.5]^T',
            latex: '0.5^2 + 0.7^2 + (-0.1)^2 + 0.5^2 = 0.25 + 0.49 + 0.01 + 0.25 = 1.00',
            valueDisplay: 'Initial Normalized State |ψ₀⟩',
            tag: 'User-Defined',
            explanation: 'Asymmetric 2-qubit state containing both triplet and singlet components.',
          },
          {
            id: 'd10t3-v2',
            symbol: 'I_4 = \\text{diag}(1,1,1,1), \\quad 0_4 = [0]_{4\\times 4}',
            latex: 'I_4 |\\psi\\rangle = |\\psi\\rangle, \\quad 0_4 |\\psi\\rangle = \\mathbf{0}',
            valueDisplay: '4×4 Identity I₄ & Zero Matrix 0₄',
            tag: 'Constant',
            explanation: 'Canonical multiplicative identity and additive zero operators on ℂ⁴.',
          },
          {
            id: 'd10t3-v3',
            symbol: 'P_+ |\\psi_0\\rangle = [0.5, 0.3, 0.3, 0.5]^T, \\; P_- |\\psi_0\\rangle = [0, 0.4, -0.4, 0]^T',
            latex: 'P_+ |\\psi_0\\rangle + P_- |\\psi_0\\rangle = I_4 |\\psi_0\\rangle = |\\psi_0\\rangle',
            valueDisplay: 'Orthogonal Subspace Components',
            tag: 'Formula-Defined',
            explanation: 'Exact decomposition of |ψ₀⟩ into symmetric and antisymmetric components.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: First 2-Qubit SWAP Gate U₁ = SWAP',
            gateName: 'U₁ = SWAP',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_1\\rangle)_j = \\sum_{k=0}^{3} (U_1)_{j,k} (|\\psi_0\\rangle)_k',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.5, \\quad \\psi_{1,1} = -0.1, \\quad \\psi_{1,2} = 0.7, \\quad \\psi_{1,3} = 0.5',
            ],
            arithmeticBreakdown: [
              'Exchanges amplitudes of |01⟩ (0.7) and |10⟩ (-0.1)',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.5 \\\\ -0.1 \\\\ 0.7 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + 0.01 + 0.49 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd10t3-inv', label: 'Involutory SWAP Gate', latex: '\\text{SWAP}', role: 'operator' },
              { tokenId: 'd10t3-l1', label: '|ψ₁⟩ = [0.5, -0.1, 0.7, 0.5]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Second SWAP Gate U₂ = SWAP (Involution Cancellation U₂ U₁ = I₄)',
            gateName: 'U₂ = SWAP',
            matrixLatex:
              'U_2 U_1 = \\text{SWAP}^2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix} = I_4',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle = (U_2 U_1)|\\psi_0\\rangle = I_4 |\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.5, \\quad \\psi_{2,1} = 0.7, \\quad \\psi_{2,2} = -0.1, \\quad \\psi_{2,3} = 0.5',
            ],
            arithmeticBreakdown: [
              'Because SWAP² = I₄, the second SWAP gate cancels the first and restores |ψ₀⟩',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = I_4 |\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.7 \\\\ -0.1 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + 0.49 + 0.01 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd10t3-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd10t3-id', label: 'Identity Matrix I₄ = SWAP²', latex: 'I_4', role: 'operator' },
              { tokenId: 'd10t3-l2', label: '|ψ₂⟩ = |ψ₀⟩ Restored', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Projector Decomposition P_+|ψ₂⟩ = [0.5,0.3,0.3,0.5]ᵀ & P_-|ψ₂⟩ = [0,0.4,-0.4,0]ᵀ',
            gateName: 'U₃ = P_+ - i P_- (Subspace Phase Gate)',
            matrixLatex:
              'U_3 = P_+ - i P_- = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0.5-0.5i & 0.5+0.5i & 0 \\\\ 0 & 0.5+0.5i & 0.5-0.5i & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (P_+ - i P_-)|\\psi_2\\rangle = P_+|\\psi_2\\rangle - i P_-|\\psi_2\\rangle',
            substitutionStepsLatex: [
              'P_+|\\psi_2\\rangle = [0.5, 0.3, 0.3, 0.5]^T, \\quad P_-|\\psi_2\\rangle = [0, 0.4, -0.4, 0]^T',
              '|\\psi_3\\rangle = [0.5, 0.3 - 0.4i, 0.3 + 0.4i, 0.5]^T',
            ],
            arithmeticBreakdown: [
              'Because P_+ P_- = 0₄, the two subspaces evolve independently without cross-terms!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.3 - 0.4i \\\\ 0.3 + 0.4i \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + (0.09+0.16) + (0.09+0.16) + 0.25 = 0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd10t3-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd10t3-zero', label: 'Orthogonal Projectors P_+ P_- = 0₄', latex: 'P_+ P_- = 0_4', role: 'intermediate' },
              { tokenId: 'd10t3-l3', label: '|ψ₃⟩ = [0.5, 0.3-0.4i, 0.3+0.4i, 0.5]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Completeness Resolution of the Identity U₄ = P_+ + P_- = I₄',
            gateName: 'U₄ = P_+ + P_- = I₄',
            matrixLatex:
              'U_4 = P_+ + P_- = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix} = I_4',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (P_+ + P_-)|\\psi_3\\rangle = I_4 |\\psi_3\\rangle = |\\psi_3\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5, \\quad \\psi_{4,1} = 0.3 - 0.4i, \\quad \\psi_{4,2} = 0.3 + 0.4i, \\quad \\psi_{4,3} = 0.5',
            ],
            arithmeticBreakdown: [
              'Summing the complementary projectors recovers the 4×4 identity matrix I₄',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.3 - 0.4i \\\\ 0.3 + 0.4i \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd10t3-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd10t3-l4', label: '|ψ₄⟩ = I₄|ψ₃⟩', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'P_+ + P_- = I_4, \\quad P_+ P_- = 0_4, \\quad |\\psi_4\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.3 - 0.4i \\\\ 0.3 + 0.4i \\\\ 0.5 \\end{bmatrix}',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

I4 = np.eye(4)
SWAP = np.array([[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]], dtype=complex)
P_plus = 0.5 * (I4 + SWAP)
P_minus = 0.5 * (I4 - SWAP)

psi0 = Statevector([0.5, 0.7, -0.1, 0.5])
psi1 = psi0.evolve(Operator(SWAP))
psi2 = psi1.evolve(Operator(SWAP))
psi3 = psi2.evolve(Operator(P_plus - 1j * P_minus))
psi4 = psi3.evolve(Operator(P_plus + P_minus))

print("SWAP^2 == I4:", np.allclose(SWAP @ SWAP, I4))
print("Max entry of P_plus @ P_minus (0_4):", np.max(np.abs(P_plus @ P_minus)))
print("Layer 2 |psi2> == |psi0>:", np.allclose(psi2.data, psi0.data))
print("Layer 4 |psi4>:", np.round(psi4.data, 4))`,
        expectedOutput: `SWAP^2 == I4: True
Max entry of P_plus @ P_minus (0_4): 0.0
Layer 2 |psi2> == |psi0>: True
Layer 4 |psi4>: [0.5+0.j  0.3-0.4j 0.3+0.4j 0.5+0.j ]`,
      },
      useCase: {
        title: 'Quantum SWAP Test & Symmetric/Antisymmetric Subspace Filtering',
        libraryMapping:
          'qiskit.circuit.QuantumCircuit.cswap(0, 1, 2) flanked by Hadamards implements the projectors P_± = ½(I ± SWAP).',
        algorithmicRole:
          'Separates symmetric triplet states from antisymmetric singlet states and estimates state overlap |⟨φ|ψ⟩|² without full state tomography.',
        classicalAnalogy:
          'Like splitting an electrical signal into common-mode (symmetric) and differential-mode (antisymmetric) channels that never cross-talk (P_+ P_- = 0).',
      },
      recap: [
        'The identity matrix I_n has 1s on the main diagonal and 0s elsewhere, satisfying I_n A = A I_n = A.',
        'Involutory quantum gates (X, Y, Z, H, CNOT, SWAP) satisfy U² = I_n, so applying the same gate twice cancels out.',
        'Orthogonal projectors P_+ = ½(I + U) and P_- = ½(I - U) satisfy completeness P_+ + P_- = I_n.',
        'Unlike non-zero scalars, non-zero orthogonal projectors multiply to the zero matrix: P_+ P_- = 0_n.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: Math.PI / 3,
        defaultPhi: Math.PI / 6,
        defaultRadius: 1.0,
        caption:
          'Illustrates the decomposition of a 2-qubit state into orthogonal symmetric (P_+) and antisymmetric (P_-) subspaces summing to I₄.',
      },
    },
    {
      id: 'd10-t4',
      dayNumber: 10,
      topicNumber: 4,
      title: 'Transpose (Aᵀ) & Conjugate Transpose / Adjoint (A†)',
      subtitle:
        'Row-column reflection Aᵀ, Hermitian adjoint A† = (Aᵀ)*, reverse-order product law (AB)† = B†A†, and unitary uncomputation',
      definition: {
        intuition:
          'For an m × n matrix A, the transpose Aᵀ ∈ ℂ^{n×m} swaps rows and columns: (Aᵀ)_{j,k} = A_{k,j}. The conjugate transpose (Hermitian adjoint) A† ∈ ℂ^{n×m} both transposes the matrix AND takes the complex conjugate of every entry: (A†)_{j,k} = (A_{k,j})*. When taking the adjoint of a product of two matrices, the order of multiplication reverses: (AB)† = B† A†.',
        formalLatex:
          '(A^T)_{j,k} = A_{k,j}, \\quad (A^\\dagger)_{j,k} = (A_{k,j})^*, \\quad (AB)^\\dagger = B^\\dagger A^\\dagger, \\quad (A|\\psi\\rangle)^\\dagger = \\langle\\psi|A^\\dagger',
        keyTerms: [
          {
            term: 'Hermitian Adjoint / Dagger (A†)',
            traceId: 'd10t4-adj',
            description:
              'Combined transpose and complex conjugation (A†)_{j,k} = A_{k,j}*; maps kets |ψ⟩ to dual bras ⟨ψ| = (|ψ⟩)†.',
          },
          {
            term: 'Reverse-Order Adjoint Product Rule (AB)† = B†A†',
            traceId: 'd10t4-rev',
            description:
              'Inverting or taking the adjoint of a multi-layer quantum circuit reverses the sequence of gates.',
          },
          {
            term: 'Unitary Adjoint Inversion U† U = I₄',
            traceId: 'd10t4-uncomp',
            description:
              'Every quantum gate U has its inverse given directly by its conjugate transpose U⁻¹ = U†.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In quantum algorithms, temporary ancilla qubits must be returned to |0⟩ via Bennett’s uncomputation trick so they disentangle from the result register. If a forward subroutine applies U_fwd = U_2 U_1, the exact uncomputation circuit is U_fwd† = (U_2 U_1)† = U_1† U_2†—applying each gate’s conjugate transpose in reverse order!',
        quantumDomains: [
          'Bennett Uncomputation Circuits (U_L ⋯ U_1)† = U_1† ⋯ U_L†',
          'Bra-Ket Dual Correspondence (U|ψ⟩)† = ⟨ψ|U†',
          'Hermitian Observables (H† = H) and Unitary Evolutions (U† U = I)',
        ],
        coreIdentityLatex:
          '(U_2 U_1)^\\dagger (U_2 U_1) = U_1^\\dagger (U_2^\\dagger U_2) U_1 = U_1^\\dagger I_4 U_1 = I_4',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '((AB)^\\dagger)_{j,k} = (AB)_{k,j}^* = \\sum_{r=0}^{3} A_{k,r}^* B_{r,j}^* = \\sum_{r=0}^{3} (B^\\dagger)_{j,r} (A^\\dagger)_{r,k} = (B^\\dagger A^\\dagger)_{j,k}',
        steps: [
          {
            stepNumber: 1,
            title: 'Contrast Plain Transpose Bᵀ vs. Conjugate Transpose B† on Complex Gates',
            formulaLatex:
              'B = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix} \\implies B^T = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix} \\neq B^\\dagger = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & -i & 0 & 0 \\\\ 0 & 0 & 0 & i \\end{bmatrix}',
            explanation:
              'In B†, row and column indices swap AND i conjugates to -i (and -i conjugates to +i).',
            traceIds: ['d10t4-adj', 'd10t4-l1'],
          },
          {
            stepNumber: 2,
            title: 'Verify the Reverse-Order Law (B A)† = A† B†',
            formulaLatex:
              'A = \\text{diag}(1, 1, 1, i), \\; A^\\dagger = \\text{diag}(1, 1, 1, -i) \\implies (BA)^\\dagger = A^\\dagger B^\\dagger',
            explanation:
              'Applying A first and B second gives forward operator M = BA; its adjoint applies B† first and A† second.',
            traceIds: ['d10t4-rev', 'd10t4-l3'],
          },
          {
            stepNumber: 3,
            title: 'Verify Full 4-Layer Circuit Uncomputation A† B† B A = I₄',
            formulaLatex:
              'A^\\dagger B^\\dagger B A |\\psi_0\\rangle = A^\\dagger (I_4) A |\\psi_0\\rangle = (A^\\dagger A)|\\psi_0\\rangle = I_4 |\\psi_0\\rangle = |\\psi_0\\rangle',
            explanation:
              'Executing B† followed by A† uncomputes BA back to the exact initial quantum state |ψ₀⟩.',
            traceIds: ['d10t4-uncomp', 'd10t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Forward Entangling Subroutine (B A) & Reverse-Order Adjoint Uncomputation (A† B†)',
        scenarioDescription:
          'Starting from |ψ₀⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ, Layer 1 applies the Controlled-S gate U₁ = A = diag(1, 1, 1, i); Layer 2 applies the complex exchange gate U₂ = B (completing the forward subroutine M = BA); Layer 3 begins reverse-order uncomputation by applying U₃ = B†; and Layer 4 completes uncomputation by applying U₄ = A† = diag(1, 1, 1, -i), recovering |ψ₄⟩ = |ψ₀⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd10t4-v1',
            symbol: '|\\psi_0\\rangle = [0.5, 0.5, 0.5, 0.5]^T',
            latex: '|\\psi_0\\rangle = |++\\rangle',
            valueDisplay: 'Uniform 2-Qubit Superposition',
            tag: 'User-Defined',
            explanation: 'Initial equal-amplitude state before subroutine execution.',
          },
          {
            id: 'd10t4-v2',
            symbol: '(i)^* = -i, \\quad (-i)^* = +i',
            latex: '(A^\\dagger)_{j,k} = (A_{k,j})^*',
            valueDisplay: 'Complex Conjugation Involution',
            tag: 'Constant',
            explanation: 'Fundamental complex conjugation identity flipping the sign of imaginary parts.',
          },
          {
            id: 'd10t4-v3',
            symbol: 'M^\\dagger = (BA)^\\dagger = A^\\dagger B^\\dagger',
            latex: '|\\psi_4\\rangle = A^\\dagger B^\\dagger B A |\\psi_0\\rangle = |\\psi_0\\rangle',
            valueDisplay: 'Uncomputed State |ψ₄⟩ = |ψ₀⟩',
            tag: 'Formula-Defined',
            explanation: 'Exact state restoration via reverse-order adjoint uncomputation.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Forward Gate 1 — Controlled-S Gate U₁ = A = diag(1, 1, 1, i)',
            gateName: 'U₁ = A = CS',
            matrixLatex:
              'A = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & i \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_1\\rangle)_j = (A)_{j,j} (|\\psi_0\\rangle)_j',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.5, \\quad \\psi_{1,1} = 0.5, \\quad \\psi_{1,2} = 0.5, \\quad \\psi_{1,3} = 0.5i',
            ],
            arithmeticBreakdown: [
              'Applies phase factor i to the |11⟩ component',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = A|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + |0.5i|^2 = 1.00',
            traceTokens: [
              { tokenId: 'd10t4-adj', label: 'Forward Gate A = diag(1,1,1,i)', latex: 'A', role: 'operator' },
              { tokenId: 'd10t4-l1', label: '|ψ₁⟩ = [0.5, 0.5, 0.5, 0.5i]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Forward Gate 2 — Complex Coupling Gate U₂ = B',
            gateName: 'U₂ = B',
            matrixLatex:
              'B = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_2\\rangle)_j = \\sum_{k=0}^{3} B_{j,k} (|\\psi_1\\rangle)_k = (BA|\\psi_0\\rangle)_j',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.5, \\quad \\psi_{2,1} = i(0.5) = 0.5i, \\quad \\psi_{2,2} = 1(0.5) = 0.5, \\quad \\psi_{2,3} = (-i)(0.5i) = 0.5',
            ],
            arithmeticBreakdown: [
              'Row 1 multiplies ψ_{1,2} by i → 0.5i; Row 3 multiplies ψ_{1,3} = 0.5i by -i → 0.5',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = BA|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5i \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd10t4-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd10t4-l2', label: '|ψ₂⟩ = BA|ψ₀⟩', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Reverse-Order Adjoint Uncomputation Step 1 — Apply U₃ = B† First',
            gateName: 'U₃ = B† = (Bᵀ)*',
            matrixLatex:
              'B^\\dagger = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & -i & 0 & 0 \\\\ 0 & 0 & 0 & i \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_3\\rangle)_j = \\sum_{k=0}^{3} (B^\\dagger)_{j,k} (|\\psi_2\\rangle)_k = (B^\\dagger B A|\\psi_0\\rangle)_j',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.5, \\quad \\psi_{3,1} = 1(0.5) = 0.5, \\quad \\psi_{3,2} = (-i)(0.5i) = 0.5, \\quad \\psi_{3,3} = i(0.5) = 0.5i',
            ],
            arithmeticBreakdown: [
              'Because (BA)† = A† B†, B† must act BEFORE A†, reversing Layer 2 and restoring |ψ₁⟩!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = B^\\dagger |\\psi_2\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5i \\end{bmatrix} = |\\psi_1\\rangle',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd10t4-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd10t4-rev', label: 'Reverse-Order Rule (BA)† = A†B†', latex: 'B^\\dagger', role: 'operator' },
              { tokenId: 'd10t4-l3', label: '|ψ₃⟩ = |ψ₁⟩ Restored', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Reverse-Order Adjoint Uncomputation Step 2 — Apply U₄ = A† = diag(1, 1, 1, -i)',
            gateName: 'U₄ = A† = CS†',
            matrixLatex:
              'A^\\dagger = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '(|\\psi_4\\rangle)_j = (A^\\dagger)_{j,j} (|\\psi_3\\rangle)_j = (A^\\dagger B^\\dagger B A |\\psi_0\\rangle)_j',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5, \\quad \\psi_{4,1} = 0.5, \\quad \\psi_{4,2} = 0.5, \\quad \\psi_{4,3} = (-i)(0.5i) = 0.5',
            ],
            arithmeticBreakdown: [
              'Multiplies ψ_{3,3} = 0.5i by -i → 0.5, completing full circuit uncomputation back to |ψ₀⟩',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = A^\\dagger B^\\dagger B A |\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix} = |\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd10t4-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd10t4-uncomp', label: 'Full Uncomputation (BA)†(BA) = I₄', latex: '|\\psi_4\\rangle = |\\psi_0\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '(BA)^\\dagger = A^\\dagger B^\\dagger, \\quad |\\psi_4\\rangle = A^\\dagger B^\\dagger B A |\\psi_0\\rangle = |\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

A = np.diag([1.0, 1.0, 1.0, 1.0j])
B = np.array([[1, 0, 0, 0], [0, 0, 1j, 0], [0, 1, 0, 0], [0, 0, 0, -1j]], dtype=complex)
B_dag = B.conj().T
A_dag = A.conj().T

psi0 = Statevector([0.5, 0.5, 0.5, 0.5])
psi1 = psi0.evolve(Operator(A))
psi2 = psi1.evolve(Operator(B))
psi3 = psi2.evolve(Operator(B_dag))
psi4 = psi3.evolve(Operator(A_dag))

print("B^T == B^dagger?:", np.allclose(B.T, B_dag))
print("(BA)^dag == A^dag @ B^dag:", np.allclose((B @ A).conj().T, A_dag @ B_dag))
print("Layer 2 |psi2>:", psi2.data)
print("Layer 4 Uncomputed |psi4> == |psi0>:", np.allclose(psi4.data, psi0.data))`,
        expectedOutput: `B^T == B^dagger?: False
(BA)^dag == A^dag @ B^dag: True
Layer 2 |psi2>: [0.5+0.j  0. +0.5j 0.5+0.j  0.5+0.j ]
Layer 4 Uncomputed |psi4> == |psi0>: True`,
      },
      useCase: {
        title: 'Automatic Adjoint Circuit Generation (.inverse()) in Qiskit & PennyLane',
        libraryMapping:
          'QuantumCircuit.inverse() in Qiskit and qml.adjoint(circuit) in PennyLane apply (U_L ⋯ U_1)† = U_1† ⋯ U_L† automatically.',
        algorithmicRole:
          'Used in Quantum Phase Estimation (inverse QFT†), amplitude amplification (U_prep†), and ancilla garbage uncomputation.',
        classicalAnalogy:
          'Like popping stack frames in Last-In-First-Out (LIFO) order during a recursive function unwind.',
      },
      recap: [
        'The transpose Aᵀ swaps rows and columns: (Aᵀ)_{j,k} = A_{k,j}.',
        'The conjugate transpose (Hermitian adjoint) A† both transposes and conjugates every entry: (A†)_{j,k} = (A_{k,j})*.',
        'The adjoint of a product reverses the multiplication order: (AB)† = B† A† and (A|ψ⟩)† = ⟨ψ|A†.',
        'For any sequence of unitary gates M = U_L ⋯ U_1, its inverse is M† = U_1† ⋯ U_L†.',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: Math.PI / 4,
        defaultPhi: -Math.PI / 4,
        defaultRadius: 1.0,
        caption:
          'Visualizes complex conjugation z → z* reflecting off-diagonal matrix entries across the real axis during the adjoint operation A → A†.',
      },
    },
  ],
};
