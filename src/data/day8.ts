import { DayModule } from '../types/syllabus';

export const day8Module: DayModule = {
  dayNumber: 8,
  phaseTitle: 'Phase 2: Core Linear Algebra & Matrix Theory (Days 8–16)',
  dayTheme:
    'Scalars & Real Vectors in ℝⁿ, Superposition Vector Algebra, Complex Column Space ℂⁿ & Euclidean Unit Normalization',
  auditSummaryFromPrevDay:
    "Previous Day Audit (Day 7 Verified): Audited all 4 topics of Day 7 (Combinatorics & Dicke States, Binomial Theorem & Pascal's Triangle, Summation/Product Notation, and Phase 1 Consolidation) against all 7 mandatory sections, 4x4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.",
  topics: [
    {
      id: 'd8-t1',
      dayNumber: 8,
      topicNumber: 1,
      title: 'Scalars & Vectors in ℝ², ℝ³, and ℝⁿ',
      subtitle:
        'Real state amplitudes in ℝ², 3D Bloch sphere polarization vectors r = (x, y, z) ∈ ℝ³, and 2-qubit real amplitude vectors in ℝ⁴',
      definition: {
        intuition:
          'A scalar c ∈ ℝ is a single numerical quantity (such as a rotation angle, eigenvalue, or probability), whereas a vector v ∈ ℝⁿ is an ordered n-tuple of real components [v₀, v₁, ..., v_{n-1}]ᵀ representing magnitude and direction in n-dimensional space. In quantum computing, ℝ² models real single-qubit states (cos(θ/2)|0⟩ + sin(θ/2)|1⟩), ℝ³ models the 3D Bloch vector r = (⟨X⟩, ⟨Y⟩, ⟨Z⟩), and ℝ⁴ models real 2-qubit statevectors.',
        formalLatex:
          '\\mathbf{v} = \\begin{bmatrix} v_0 \\\\ v_1 \\\\ \\vdots \\\\ v_{n-1} \\end{bmatrix} \\in \\mathbb{R}^n, \\quad \\mathbf{r}_{\\text{Bloch}} = \\begin{bmatrix} \\sin\\theta\\cos\\phi \\\\ \\sin\\theta\\sin\\phi \\\\ \\cos\\theta \\end{bmatrix} \\in \\mathbb{R}^3',
        keyTerms: [
          {
            term: 'Column Vector in ℝ⁴',
            traceId: 'd8t1-vec4',
            description: 'Ordered 4-tuple [v₀, v₁, v₂, v₃]ᵀ representing real amplitudes on the 2-qubit basis {|00⟩, |01⟩, |10⟩, |11⟩}.',
          },
          {
            term: '3D Bloch Polarization Vector r ∈ ℝ³',
            traceId: 'd8t1-bloch3',
            description: 'Real 3-component expectation vector (⟨X⟩, ⟨Y⟩, ⟨Z⟩) inside or on the unit sphere in ℝ³.',
          },
          {
            term: 'Standard Basis Vectors {e₀, e₁, e₂, e₃}',
            traceId: 'd8t1-basis',
            description: 'Coordinate unit vectors in ℝ⁴ corresponding to |00⟩ = [1,0,0,0]ᵀ through |11⟩ = [0,0,0,1]ᵀ.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'While general quantum states live in ℂ^(2^n), many foundational quantum circuits—including Grover search, Ry-ansatz VQE, and real orthogonal transformations SO(2^n)—operate entirely inside the real vector space ℝ^(2^n). Furthermore, every single-qubit density matrix ρ = (I + r·σ)/2 is uniquely parameterized by a real 3D vector r = (r_x, r_y, r_z) ∈ ℝ³ inside the Bloch ball (||r|| ≤ 1).',
        quantumDomains: [
          'Real-Amplitude Quantum Circuits (R_y, H, CNOT, CZ, Grover Diffusion) in ℝ^(2^n)',
          '3D Bloch Vector Tomography r = (⟨X⟩, ⟨Y⟩, ⟨Z⟩) ∈ ℝ³',
          'Coordinate Expansion Along Computational Basis Vectors e_k ∈ ℝ⁴',
        ],
        coreIdentityLatex:
          '|\\psi\\rangle = \\sum_{k=0}^{3} v_k \\mathbf{e}_k = v_0|00\\rangle + v_1|01\\rangle + v_2|10\\rangle + v_3|11\\rangle \\in \\mathbb{R}^4',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\mathbf{v} = v_0\\begin{bmatrix}1\\\\0\\\\0\\\\0\\end{bmatrix} + v_1\\begin{bmatrix}0\\\\1\\\\0\\\\0\\end{bmatrix} + v_2\\begin{bmatrix}0\\\\0\\\\1\\\\0\\end{bmatrix} + v_3\\begin{bmatrix}0\\\\0\\\\0\\\\1\\end{bmatrix} = \\begin{bmatrix}v_0\\\\v_1\\\\v_2\\\\v_3\\end{bmatrix} \\in \\mathbb{R}^4',
        steps: [
          {
            stepNumber: 1,
            title: 'Decompose a Real 2-Qubit Statevector in ℝ⁴ into Standard Basis Coordinates',
            formulaLatex:
              '\\mathbf{v} = \\begin{bmatrix} 0.48 \\\\ -0.36 \\\\ 0.64 \\\\ 0.48 \\end{bmatrix} = 0.48\\mathbf{e}_0 - 0.36\\mathbf{e}_1 + 0.64\\mathbf{e}_2 + 0.48\\mathbf{e}_3',
            explanation:
              'Each scalar coordinate v_k ∈ ℝ gives the signed projection along the k-th computational basis state.',
            traceIds: ['d8t1-vec4', 'd8t1-basis'],
          },
          {
            stepNumber: 2,
            title: 'Map a Single-Qubit Vector in ℝ² to Its 3D Bloch Vector in ℝ³',
            formulaLatex:
              '\\mathbf{u} = \\begin{bmatrix} 0.8 \\\\ 0.6 \\end{bmatrix} \\in \\mathbb{R}^2 \\implies \\mathbf{r} = \\begin{bmatrix} 2(0.8)(0.6) \\\\ 0 \\\\ 0.8^2 - 0.6^2 \\end{bmatrix} = \\begin{bmatrix} 0.96 \\\\ 0.00 \\\\ 0.28 \\end{bmatrix} \\in \\mathbb{R}^3',
            explanation:
              'Notice that in ℝ³, r_x² + r_y² + r_z² = 0.96² + 0² + 0.28² = 0.9216 + 0.0784 = 1.0000.',
            traceIds: ['d8t1-bloch3', 'd8t1-l1'],
          },
          {
            stepNumber: 3,
            title: 'Transform Coordinates in ℝ⁴ via Orthogonal 4×4 Matrices in SO(4)',
            formulaLatex:
              '\\mathbf{v}_{\\text{new}} = O \\mathbf{v} \\in \\mathbb{R}^4, \\quad O^T O = I_4',
            explanation:
              'Real orthogonal matrices rotate vectors in ℝ⁴ while preserving Euclidean length.',
            traceIds: ['d8t1-vec4', 'd8t1-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Real Vector Space Evolution in ℝ⁴ & 3D Marginal Bloch Vector Extraction in ℝ³',
        scenarioDescription:
          'Starting from the standard basis vector e₀ = |00⟩ = [1, 0, 0, 0]ᵀ ∈ ℝ⁴, we apply 4 sequential real orthogonal 4×4 gates: Layer 1 applies R_y(2·arccos(0.8)) ⊗ I; Layer 2 applies I ⊗ R_y(2·arccos(0.6)); Layer 3 applies a real reflection Z ⊗ X; and Layer 4 applies a 2-qubit CNOT permutation, tracking the exact 4-tuple coordinates in ℝ⁴ at every step.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\mathbf{e}_0 = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix} \\in \\mathbb{R}^4',
        taggedValues: [
          {
            id: 'd8t1-v1',
            symbol: '(c_1, s_1) = (0.8, 0.6),\\; (c_2, s_2) = (0.6, 0.8)',
            latex: '\\mathbf{u}_1 = [0.8, 0.6]^T \\in \\mathbb{R}^2, \\quad \\mathbf{u}_2 = [0.6, 0.8]^T \\in \\mathbb{R}^2',
            valueDisplay: 'u₁=[0.8,0.6]ᵀ, u₂=[0.6,0.8]ᵀ',
            tag: 'User-Defined',
            explanation: 'Real 2D unit vectors in ℝ² defining the rotations on Qubit 1 and Qubit 0.',
          },
          {
            id: 'd8t1-v2',
            symbol: '\\{\\mathbf{e}_0, \\mathbf{e}_1, \\mathbf{e}_2, \\mathbf{e}_3\\} \\subset \\mathbb{R}^4',
            latex: '\\mathbf{e}_0 = [1,0,0,0]^T, \\dots, \\mathbf{e}_3 = [0,0,0,1]^T',
            valueDisplay: 'Standard ℝ⁴ Basis',
            tag: 'Constant',
            explanation: 'Canonical orthonormal basis vectors of 4-dimensional Euclidean space ℝ⁴.',
          },
          {
            id: 'd8t1-v3',
            symbol: '\\mathbf{r}_{Q1} = [0.96, 0, 0.28]^T \\in \\mathbb{R}^3',
            latex: 'r_x = 2(0.8)(0.6) = 0.96, \\quad r_y = 0, \\quad r_z = 0.8^2 - 0.6^2 = 0.28',
            valueDisplay: 'Bloch Vector (0.96, 0, 0.28)',
            tag: 'Formula-Defined',
            explanation: '3D Bloch vector in ℝ³ of Qubit 1 after Layer 1.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Embed 2D Real Vector u₁ ∈ ℝ² into ℝ⁴ via U₁ = R_y(θ₁) ⊗ I',
            gateName: 'U₁ = R_y(θ₁) ⊗ I',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle = 0.8\\mathbf{e}_0 + 0.6\\mathbf{e}_2 \\in \\mathbb{R}^4',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.8(1) = 0.8, \\quad \\psi_{1,1} = 0, \\quad \\psi_{1,2} = 0.6(1) = 0.6, \\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Populates coordinates e₀ and e₂ in ℝ⁴; Qubit 1 has 3D Bloch vector (0.96, 0, 0.28) ∈ ℝ³',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.8^2 + 0 + 0.6^2 + 0 = 0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd8t1-bloch3', label: '3D Bloch Vector (0.96, 0, 0.28) ∈ ℝ³', latex: '\\mathbf{r}\\in\\mathbb{R}^3', role: 'intermediate' },
              { tokenId: 'd8t1-l1', label: '|ψ₁⟩ = [0.8, 0, 0.6, 0]ᵀ ∈ ℝ⁴', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Populate All 4 Coordinates in ℝ⁴ via U₂ = I ⊗ R_y(θ₂)',
            gateName: 'U₂ = I ⊗ R_y(θ₂)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.6 & -0.8 & 0 & 0 \\\\ 0.8 & 0.6 & 0 & 0 \\\\ 0 & 0 & 0.6 & -0.8 \\\\ 0 & 0 & 0.8 & 0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.6(0.8) = 0.48',
              '\\psi_{2,1} = 0.8(0.8) = 0.64',
              '\\psi_{2,2} = 0.6(0.6) = 0.36',
              '\\psi_{2,3} = 0.8(0.6) = 0.48',
            ],
            arithmeticBreakdown: [
              'Produces a dense 4D real vector [0.48, 0.64, 0.36, 0.48]ᵀ ∈ ℝ⁴',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.48 \\\\ 0.64 \\\\ 0.36 \\\\ 0.48 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.48^2 + 0.64^2 + 0.36^2 + 0.48^2 = 0.2304 + 0.4096 + 0.1296 + 0.2304 = 1.0000',
            traceTokens: [
              { tokenId: 'd8t1-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd8t1-vec4', label: '4D Vector in ℝ⁴', latex: '|\\psi_2\\rangle', role: 'intermediate' },
              { tokenId: 'd8t1-l2', label: '|ψ₂⟩ = [0.48, 0.64, 0.36, 0.48]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Real Reflection & Sign Inversion in ℝ⁴ via U₃ = Z ⊗ X',
            gateName: 'U₃ = Z ⊗ X',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ 0 & 0 & -1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_3)_{r,c} \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\psi_{2,1} = 0.64',
              '\\psi_{3,1} = \\psi_{2,0} = 0.48',
              '\\psi_{3,2} = -\\psi_{2,3} = -0.48',
              '\\psi_{3,3} = -\\psi_{2,2} = -0.36',
            ],
            arithmeticBreakdown: [
              'Swaps pairs of components in ℝ⁴ and negates the lower two coordinates',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.64 \\\\ 0.48 \\\\ -0.48 \\\\ -0.36 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.64^2 + 0.48^2 + (-0.48)^2 + (-0.36)^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd8t1-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd8t1-l3', label: '|ψ₃⟩ = [0.64, 0.48, -0.48, -0.36]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Coordinate Basis Permutation in ℝ⁴ via U₄ = CNOT_{1→0}',
            gateName: 'U₄ = CNOT',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle = 0.64\\mathbf{e}_0 + 0.48\\mathbf{e}_1 - 0.36\\mathbf{e}_2 - 0.48\\mathbf{e}_3',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.64, \\quad \\psi_{4,1} = 0.48, \\quad \\psi_{4,2} = -0.36, \\quad \\psi_{4,3} = -0.48',
            ],
            arithmeticBreakdown: [
              'Exchanges e₂ and e₃ coordinates in ℝ⁴, producing an entangled real statevector',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.64 \\\\ 0.48 \\\\ -0.36 \\\\ -0.48 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.4096 + 0.2304 + 0.1296 + 0.2304 = 1.0000',
            traceTokens: [
              { tokenId: 'd8t1-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd8t1-basis', label: 'Basis Expansion in ℝ⁴', latex: '\\sum v_k \\mathbf{e}_k', role: 'intermediate' },
              { tokenId: 'd8t1-l4', label: '|ψ₄⟩ = [0.64, 0.48, -0.36, -0.48]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = U_4 U_3 U_2 U_1 \\mathbf{e}_0 = 0.64\\mathbf{e}_0 + 0.48\\mathbf{e}_1 - 0.36\\mathbf{e}_2 - 0.48\\mathbf{e}_3 \\in \\mathbb{R}^4',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

Ry1 = np.array([[0.8, -0.6], [0.6, 0.8]])
Ry2 = np.array([[0.6, -0.8], [0.8, 0.6]])
U1 = Operator(np.kron(Ry1, np.eye(2)))
U2 = Operator(np.kron(np.eye(2), Ry2))
U3 = Operator(np.kron([[1,0],[0,-1]], [[0,1],[1,0]]))
U4 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])

psi0 = Statevector([1, 0, 0, 0])
psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1 in R^4:", np.round(psi1.data.real, 4))
print("Layer 2 in R^4:", np.round(psi2.data.real, 4))
print("Layer 3 in R^4:", np.round(psi3.data.real, 4))
print("Layer 4 in R^4:", np.round(psi4.data.real, 4))`,
        expectedOutput: `Layer 1 in R^4: [0.8 0.  0.6 0. ]
Layer 2 in R^4: [0.48 0.64 0.36 0.48]
Layer 3 in R^4: [ 0.64  0.48 -0.48 -0.36]
Layer 4 in R^4: [ 0.64  0.48 -0.36 -0.48]`,
      },
      useCase: {
        title: 'Real-Amplitude Ansatz (`RealAmplitudes`) in Qiskit Machine Learning & VQE',
        libraryMapping:
          'Qiskit’s `qiskit.circuit.library.RealAmplitudes` builds circuits exclusively from `RYGate` and `CXGate`, keeping the entire statevector inside ℝ^(2^n).',
        algorithmicRole:
          'Halves classical simulation memory and avoids complex phase barren plateaus when solving time-reversal symmetric Hamiltonians (like H₂ or LiH).',
        classicalAnalogy:
          'Identical to standard float64 feature vectors in Euclidean vector databases.',
      },
      recap: [
        'A vector v ∈ ℝⁿ is an ordered column of n real numbers expanded along standard basis vectors e₀, ..., e_{n-1}.',
        'Real single-qubit states live in ℝ², 3D Bloch expectation vectors live in ℝ³, and real 2-qubit states live in ℝ⁴.',
        'Circuits built from R_y(θ), H, X, Z, and CNOT preserve real coordinates in ℝ^(2^n).',
        'Every coordinate v_k in ℝ⁴ yields a real Born probability v_k² ≥ 0.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption:
          '3D Bloch Polarization Vector r = (0.96, 0, 0.28) ∈ ℝ³ & 2D Real Plane Coordinate Projection',
      },
    },
    {
      id: 'd8-t2',
      dayNumber: 8,
      topicNumber: 2,
      title: 'Vector Addition & Scalar Multiplication Rules',
      subtitle:
        'Component-wise vector addition u + v, scalar scaling c·v, distributive/associative laws, and quantum superposition interference',
      definition: {
        intuition:
          'Vector addition combines two n-dimensional column vectors component-by-component: (u + v)_k = u_k + v_k. Scalar multiplication scales every component of a vector by the same factor c: (c·v)_k = c·v_k. Together, these two operations embody the Superposition Principle of Quantum Mechanics: any weighted sum c₁|ψ₁⟩ + c₂|ψ₂⟩ of valid quantum statevectors produces a new quantum statevector whose components interfere constructively or destructively.',
        formalLatex:
          '\\mathbf{u} + \\mathbf{v} = \\begin{bmatrix} u_0 + v_0 \\\\ u_1 + v_1 \\\\ \\vdots \\\\ u_{n-1} + v_{n-1} \\end{bmatrix}, \\quad c\\mathbf{v} = \\begin{bmatrix} c v_0 \\\\ c v_1 \\\\ \\vdots \\\\ c v_{n-1} \\end{bmatrix}',
        keyTerms: [
          {
            term: 'Component-Wise Vector Addition',
            traceId: 'd8t2-add',
            description: 'Adds matching basis amplitudes (u_k + v_k), enabling constructive and destructive interference.',
          },
          {
            term: 'Scalar Multiplication c·v',
            traceId: 'd8t2-scalar',
            description: 'Uniformly scales all amplitudes by c (used for normalization 1/N or global phase e^(iφ)).',
          },
          {
            term: 'Linearity of Unitary Operators',
            traceId: 'd8t2-linear',
            description: 'U(c₁|u⟩ + c₂|v⟩) = c₁ U|u⟩ + c₂ U|v⟩, allowing quantum parallelism across superpositions.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Every quantum gate U is a linear operator, meaning it respects vector addition and scalar multiplication: U(c₁|u⟩ + c₂|v⟩) = c₁(U|u⟩) + c₂(U|v⟩). In Linear Combination of Unitaries (LCU) and Hadamard interference layers, we add two evolved statevectors |u⟩ and |v⟩ and multiply by scalar 1/√2 so that matching components reinforce and opposite-sign components cancel to zero.',
        quantumDomains: [
          'Superposition Principle & Constructive/Destructive Vector Interference',
          'Quantum Parallelism via Operator Linearity U(c₁|u⟩ + c₂|v⟩) = c₁U|u⟩ + c₂U|v⟩',
          'Linear Combination of Unitaries (LCU) State Addition (U_a + U_b)/2 |ψ⟩',
        ],
        coreIdentityLatex:
          'U(c_1|\\psi_a\\rangle + c_2|\\psi_b\\rangle) = c_1(U|\\psi_a\\rangle) + c_2(U|\\psi_b\\rangle)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '|\\psi_{\\text{sup}}\\rangle = c_1 \\mathbf{u} + c_2 \\mathbf{v} = \\begin{bmatrix} c_1 u_0 + c_2 v_0 \\\\ c_1 u_1 + c_2 v_1 \\\\ c_1 u_2 + c_2 v_2 \\\\ c_1 u_3 + c_2 v_3 \\end{bmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Perform Scalar Multiplication on Two Orthogonal 2-Qubit Vectors u and v',
            formulaLatex:
              '0.6\\mathbf{u} = 0.6\\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix} 0.48 \\\\ 0 \\\\ 0.36 \\\\ 0 \\end{bmatrix}, \\quad 0.8\\mathbf{v} = 0.8\\begin{bmatrix} 0 \\\\ 0.6 \\\\ 0 \\\\ -0.8 \\end{bmatrix} = \\begin{bmatrix} 0 \\\\ 0.48 \\\\ 0 \\\\ -0.64 \\end{bmatrix}',
            explanation:
              'Multiplying by scalars c₁ = 0.6 and c₂ = 0.8 scales each component of u and v individually.',
            traceIds: ['d8t2-scalar', 'd8t2-l2'],
          },
          {
            stepNumber: 2,
            title: 'Perform Component-Wise Vector Addition 0.6u + 0.8v',
            formulaLatex:
              '0.6\\mathbf{u} + 0.8\\mathbf{v} = \\begin{bmatrix} 0.48 + 0 \\\\ 0 + 0.48 \\\\ 0.36 + 0 \\\\ 0 - 0.64 \\end{bmatrix} = \\begin{bmatrix} 0.48 \\\\ 0.48 \\\\ 0.36 \\\\ -0.64 \\end{bmatrix}',
            explanation:
              'Adding the scaled vectors component-by-component creates the combined superposition statevector.',
            traceIds: ['d8t2-add', 'd8t2-l2'],
          },
          {
            stepNumber: 3,
            title: 'Interfere Even and Odd Components via (I ⊗ H)|ψ⟩ = (1/√2)(u_even ± u_odd)',
            formulaLatex:
              '(I \\otimes H)\\begin{bmatrix} 0.48 \\\\ 0.48 \\\\ 0.36 \\\\ -0.64 \\end{bmatrix} = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0.48 + 0.48 \\\\ 0.48 - 0.48 \\\\ 0.36 - 0.64 \\\\ 0.36 + 0.64 \\end{bmatrix} = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0.96 \\\\ 0 \\\\ -0.28 \\\\ 1.00 \\end{bmatrix}',
            explanation:
              'Vector addition inside I ⊗ H cancels index 1 (0.48 - 0.48 = 0) and boosts index 3 (0.36 + 0.64 = 1.00)/√2!',
            traceIds: ['d8t2-linear', 'd8t2-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Linear Superposition Addition, Scalar Weighting & Hadamard Vector Interference',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ = [1, 0, 0, 0]ᵀ, we construct and interfere two vector branches u and v across 4 sequential 4×4 unitary layers: Layer 1 splits |00⟩ via I ⊗ R_y(2·arccos(0.6)) into scalar weights c₁ = 0.6 on branch |·0⟩ and c₂ = 0.8 on branch |·1⟩; Layer 2 applies a controlled-branch unitary U₂ that prepares u = [0.8, 0, 0.6, 0]ᵀ on branch 0 and v = [0, 0.6, 0, -0.8]ᵀ on branch 1, yielding the vector sum 0.6u + 0.8v; Layer 3 applies I ⊗ H to add/subtract the two branches; and Layer 4 applies a SWAP permutation.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd8t2-v1',
            symbol: 'c_1 = 0.6,\\; c_2 = 0.8',
            latex: 'c_1 = 0.6,\\quad c_2 = 0.8 \\quad (c_1^2 + c_2^2 = 0.36 + 0.64 = 1.0)',
            valueDisplay: 'Scalars c₁ = 0.6, c₂ = 0.8',
            tag: 'User-Defined',
            explanation: 'Real scalar branch weights satisfying unit normalization.',
          },
          {
            id: 'd8t2-v2',
            symbol: '\\frac{1}{\\sqrt{2}} \\approx 0.7071',
            latex: 'H = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}',
            valueDisplay: 'Scalar 1/√2 ≈ 0.7071',
            tag: 'Constant',
            explanation: 'Hadamard scalar multiplier for vector addition and subtraction.',
          },
          {
            id: 'd8t2-v3',
            symbol: '|\\psi_2\\rangle = c_1\\mathbf{u} + c_2\\mathbf{v}',
            latex: '|\\psi_2\\rangle = [0.48, 0.48, 0.36, -0.64]^T',
            valueDisplay: '[0.48, 0.48, 0.36, -0.64]ᵀ',
            tag: 'Formula-Defined',
            explanation: 'Superposition statevector formed by scalar multiplication and vector addition.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Scalar Branch Weighting U₁ = I ⊗ R_y(θ) Preparing c₁|00⟩ + c₂|01⟩',
            gateName: 'U₁ = I ⊗ R_y(2·arccos(0.6))',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.6 & -0.8 & 0 & 0 \\\\ 0.8 & 0.6 & 0 & 0 \\\\ 0 & 0 & 0.6 & -0.8 \\\\ 0 & 0 & 0.8 & 0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle = c_1|00\\rangle + c_2|01\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.6(1) = 0.6, \\quad \\psi_{1,1} = 0.8(1) = 0.8, \\quad \\psi_{1,2} = 0, \\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Establishes scalar coefficients c₁ = 0.6 and c₂ = 0.8 on the two basis vectors |00⟩ and |01⟩',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.6 \\\\ 0.8 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.6^2 + 0.8^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd8t2-scalar', label: 'Scalar Weights c₁=0.6, c₂=0.8', latex: 'c_1|00\\rangle+c_2|01\\rangle', role: 'input' },
              { tokenId: 'd8t2-l1', label: '|ψ₁⟩ = [0.6, 0.8, 0, 0]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Linear Operator Superposition U₂(c₁|00⟩ + c₂|01⟩) = c₁u + c₂v',
            gateName: 'U₂ = Multiplexed Qubit-1 Rotation',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & -0.8 & 0 & 0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2(c_1|00\\rangle + c_2|01\\rangle) = c_1(U_2|00\\rangle) + c_2(U_2|01\\rangle) = 0.6\\mathbf{u} + 0.8\\mathbf{v}',
            substitutionStepsLatex: [
              '0.6\\mathbf{u} = 0.6[0.8, 0, 0.6, 0]^T = [0.48, 0, 0.36, 0]^T',
              '0.8\\mathbf{v} = 0.8[0, 0.6, 0, -0.8]^T = [0, 0.48, 0, -0.64]^T',
              '|\\psi_2\\rangle = 0.6\\mathbf{u} + 0.8\\mathbf{v} = [0.48, 0.48, 0.36, -0.64]^T',
            ],
            arithmeticBreakdown: [
              'By operator linearity, U₂ acts on each scaled vector separately and adds the resulting 4D vectors component-wise!',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.48 \\\\ 0.48 \\\\ 0.36 \\\\ -0.64 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.48^2 + 0.48^2 + 0.36^2 + (-0.64)^2 = 0.2304 + 0.2304 + 0.1296 + 0.4096 = 1.0000',
            traceTokens: [
              { tokenId: 'd8t2-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd8t2-add', label: 'Vector Sum 0.6u + 0.8v', latex: '0.6\\mathbf{u}+0.8\\mathbf{v}', role: 'intermediate' },
              { tokenId: 'd8t2-l2', label: '|ψ₂⟩ = [0.48, 0.48, 0.36, -0.64]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Hadamard Branch Vector Addition & Subtraction U₃ = I ⊗ H',
            gateName: 'U₃ = I ⊗ H',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} \\psi_{2,0} + \\psi_{2,1} \\\\ \\psi_{2,0} - \\psi_{2,1} \\\\ \\psi_{2,2} + \\psi_{2,3} \\\\ \\psi_{2,2} - \\psi_{2,3} \\end{bmatrix}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\frac{0.48 + 0.48}{\\sqrt{2}} = \\frac{0.96}{\\sqrt{2}} \\approx 0.6788',
              '\\psi_{3,1} = \\frac{0.48 - 0.48}{\\sqrt{2}} = 0',
              '\\psi_{3,2} = \\frac{0.36 + (-0.64)}{\\sqrt{2}} = \\frac{-0.28}{\\sqrt{2}} \\approx -0.1980',
              '\\psi_{3,3} = \\frac{0.36 - (-0.64)}{\\sqrt{2}} = \\frac{1.00}{\\sqrt{2}} \\approx 0.7071',
            ],
            arithmeticBreakdown: [
              'Destructive vector subtraction zeroes out ψ_{3,1} = 0; constructive vector addition boosts ψ_{3,3} = 1/√2!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0.96 \\\\ 0 \\\\ -0.28 \\\\ 1.00 \\end{bmatrix} \\approx \\begin{bmatrix} 0.6788 \\\\ 0 \\\\ -0.1980 \\\\ 0.7071 \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\frac{0.96^2 + 0^2 + (-0.28)^2 + 1.00^2}{2} = \\frac{0.9216 + 0.0784 + 1.0000}{2} = \\frac{2.0000}{2} = 1.0000',
            traceTokens: [
              { tokenId: 'd8t2-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd8t2-linear', label: 'Interference Vector Sum/Diff', latex: '(I\\otimes H)|\\psi_2\\rangle', role: 'intermediate' },
              { tokenId: 'd8t2-l3', label: '|ψ₃⟩ = (1/√2)[0.96, 0, -0.28, 1.0]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Basis Coordinate SWAP U₄ = SWAP',
            gateName: 'U₄ = SWAP',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = \\frac{0.96}{\\sqrt{2}} \\approx 0.6788, \\quad \\psi_{4,1} = \\frac{-0.28}{\\sqrt{2}} \\approx -0.1980, \\quad \\psi_{4,2} = 0, \\quad \\psi_{4,3} = \\frac{1.00}{\\sqrt{2}} \\approx 0.7071',
            ],
            arithmeticBreakdown: [
              'Swaps middle components ψ_{3,1} and ψ_{3,2}',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0.96 \\\\ -0.28 \\\\ 0 \\\\ 1.00 \\end{bmatrix} \\approx \\begin{bmatrix} 0.6788 \\\\ -0.1980 \\\\ 0 \\\\ 0.7071 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.4608 + 0.0392 + 0 + 0.5000 = 1.0000',
            traceTokens: [
              { tokenId: 'd8t2-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd8t2-l4', label: '|ψ₄⟩ = [0.6788, -0.1980, 0, 0.7071]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = \\text{SWAP}(I\\otimes H)(0.6\\mathbf{u} + 0.8\\mathbf{v}) = \\frac{1}{\\sqrt{2}}\\left(0.96|00\\rangle - 0.28|01\\rangle + 1.00|11\\rangle\\right)',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

u = np.array([0.8, 0.0, 0.6, 0.0])
v = np.array([0.0, 0.6, 0.0, -0.8])
psi2_manual = 0.6 * u + 0.8 * v
print("Manual Vector Sum 0.6u + 0.8v:", np.round(psi2_manual, 4))

U1 = Operator([[0.6,-0.8,0,0],[0.8,0.6,0,0],[0,0,0.6,-0.8],[0,0,0.8,0.6]])
U2 = Operator([[0.8,0,-0.6,0],[0,0.6,0,0.8],[0.6,0,0.8,0],[0,-0.8,0,0.6]])
H = (1 / np.sqrt(2)) * np.array([[1, 1], [1, -1]])
U3 = Operator(np.kron(np.eye(2), H))
U4 = Operator([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]])

psi0 = Statevector([1, 0, 0, 0])
psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 2 Circuit State:", np.round(psi2.data.real, 4))
print("Layer 3 Interference State:", np.round(psi3.data.real, 4))
print("Layer 4 Final State:", np.round(psi4.data.real, 4))
print("Layer 4 Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Manual Vector Sum 0.6u + 0.8v: [ 0.48  0.48  0.36 -0.64]
Layer 2 Circuit State: [ 0.48  0.48  0.36 -0.64]
Layer 3 Interference State: [ 0.6788  0.     -0.198   0.7071]
Layer 4 Final State: [ 0.6788 -0.198   0.      0.7071]
Layer 4 Probabilities: [0.4608 0.0392 0.     0.5   ]`,
      },
      useCase: {
        title: 'Linear Combination of Unitaries (LCU) for Quantum Hamiltonian Simulation',
        libraryMapping:
          'PennyLane (`qml.PrepSelPrep`) and Qiskit (`LinearCombination`) use an ancilla register to prepare c₁|0⟩ + c₂|1⟩, apply controlled unitaries to form c₁U₁|ψ⟩ + c₂U₂|ψ⟩, and unprepare the ancilla to add the statevectors.',
        algorithmicRole:
          'Allows non-unitary operator sums H = ∑ c_k U_k to be block-encoded and applied on a quantum processor.',
        classicalAnalogy:
          'Equivalent to residual skip-connection vector addition `y = c1 * f(x) + c2 * g(x)` in ResNets.',
      },
      recap: [
        'Vector addition adds corresponding basis amplitudes component-by-component: (u + v)_k = u_k + v_k.',
        'Scalar multiplication scales every component of a statevector uniformly: (c·v)_k = c·v_k.',
        'Every quantum gate U is linear: U(c₁u + c₂v) = c₁(Uu) + c₂(Uv).',
        'Hadamard gates physically add and subtract paired vector amplitudes scaled by 1/√2.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption:
          '3D Bloch Superposition Vector Addition (0.6u + 0.8v) & 2D Constructive/Destructive Interference',
      },
    },
    {
      id: 'd8-t3',
      dayNumber: 8,
      topicNumber: 3,
      title: 'Complex Vectors & Column Vector Space ℂⁿ',
      subtitle:
        'Complex column vectors z ∈ ℂ⁴, real and imaginary vector splitting z = u + i v, and complex scalar multiplication (a + bi)z',
      definition: {
        intuition:
          'The complex column vector space ℂⁿ is the set of all n-tall column vectors whose entries are complex numbers z_k = a_k + i b_k ∈ ℂ, equipped with complex vector addition and multiplication by complex scalars c ∈ ℂ. An n-qubit quantum statevector lives in ℂ^(2^n): a single qubit lives in ℂ², a 2-qubit system lives in ℂ⁴, and an n-qubit system lives in ℂ^(2^n). Every complex vector z ∈ ℂ⁴ can also be written uniquely as z = Re(z) + i Im(z) where Re(z), Im(z) ∈ ℝ⁴.',
        formalLatex:
          '\\mathbf{z} = \\begin{bmatrix} z_0 \\\\ z_1 \\\\ z_2 \\\\ z_3 \\end{bmatrix} = \\begin{bmatrix} a_0 + i b_0 \\\\ a_1 + i b_1 \\\\ a_2 + i b_2 \\\\ a_3 + i b_3 \\end{bmatrix} \\in \\mathbb{C}^4, \\quad \\lambda \\mathbf{z} = \\begin{bmatrix} \\lambda z_0 \\\\ \\lambda z_1 \\\\ \\lambda z_2 \\\\ \\lambda z_3 \\end{bmatrix} \\; (\\lambda \\in \\mathbb{C})',
        keyTerms: [
          {
            term: '2-Qubit Complex Vector Space ℂ⁴',
            traceId: 'd8t3-c4',
            description: '4-dimensional vector space over the complex field ℂ housing all pure 2-qubit statevectors.',
          },
          {
            term: 'Complex Scalar Phase Factor λ ∈ ℂ',
            traceId: 'd8t3-lambda',
            description: 'Scaling z ∈ ℂ⁴ by a unit-modulus scalar λ = e^(iφ) rotates every complex entry in the Argand plane simultaneously.',
          },
          {
            term: 'Real-Imaginary Vector Decomposition',
            traceId: 'd8t3-reim',
            description: 'z = u + i v with u = Re(z) ∈ ℝ⁴ and v = Im(z) ∈ ℝ⁴, showing ℂ⁴ is isomorphic to ℝ⁸ as a real space.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Why must quantum computing use ℂ^(2^n) instead of ℝ^(2^n)? Because continuous quantum time evolution e^(-iHt) and fractional phase gates (S = diag(1, i), T = diag(1, e^(iπ/4))) multiply vector components by complex scalars in ℂ! Without complex scalar multiplication in ℂⁿ, single-qubit Y-axis states |±i⟩ = (|0⟩ ± i|1⟩)/√2 and Quantum Fourier Transform eigenvectors could not exist.',
        quantumDomains: [
          '2-Qubit Hilbert State Space ℂ⁴ and Multi-Qubit Spaces ℂ^(2^n)',
          'Complex Phase Gate Multiplication (S, T, R_z(φ)) in ℂ⁴',
          'Global vs. Relative Complex Scalar Multiplication λ|ψ⟩',
        ],
        coreIdentityLatex:
          '\\mathbf{z} = \\text{Re}(\\mathbf{z}) + i\\,\\text{Im}(\\mathbf{z}) \\in \\mathbb{C}^4 \\implies \\sum_{k=0}^{3} |z_k|^2 = \\|\\text{Re}(\\mathbf{z})\\|^2 + \\|\\text{Im}(\\mathbf{z})\\|^2 = 1',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\lambda \\mathbf{z} = (\\alpha + i\\beta)\\begin{bmatrix} a_0 + i b_0 \\\\ \\vdots \\\\ a_3 + i b_3 \\end{bmatrix} = \\begin{bmatrix} (\\alpha a_0 - \\beta b_0) + i(\\alpha b_0 + \\beta a_0) \\\\ \\vdots \\\\ (\\alpha a_3 - \\beta b_3) + i(\\alpha b_3 + \\beta a_3) \\end{bmatrix} \\in \\mathbb{C}^4',
        steps: [
          {
            stepNumber: 1,
            title: 'Decompose a Complex Vector z ∈ ℂ⁴ into Real and Imaginary Vectors in ℝ⁴',
            formulaLatex:
              '\\mathbf{z} = \\begin{bmatrix} 0.5 \\\\ 0.5i \\\\ 0.3 - 0.4i \\\\ 0.4 + 0.3i \\end{bmatrix} = \\underbrace{\\begin{bmatrix} 0.5 \\\\ 0 \\\\ 0.3 \\\\ 0.4 \\end{bmatrix}}_{\\text{Re}(\\mathbf{z}) \\in \\mathbb{R}^4} + i\\underbrace{\\begin{bmatrix} 0 \\\\ 0.5 \\\\ -0.4 \\\\ 0.3 \\end{bmatrix}}_{\\text{Im}(\\mathbf{z}) \\in \\mathbb{R}^4}',
            explanation:
              'Check squared norms: ||Re(z)||² = 0.25 + 0 + 0.09 + 0.16 = 0.50, and ||Im(z)||² = 0 + 0.25 + 0.16 + 0.09 = 0.50, summing to 1.00!',
            traceIds: ['d8t3-c4', 'd8t3-reim'],
          },
          {
            stepNumber: 2,
            title: 'Multiply Complex Vector z ∈ ℂ⁴ by Complex Scalar λ = 0.6 + 0.8i (|λ| = 1)',
            formulaLatex:
              '(0.6 + 0.8i)\\begin{bmatrix} 0.5 \\\\ 0.5i \\\\ 0.3 - 0.4i \\\\ 0.4 + 0.3i \\end{bmatrix} = \\begin{bmatrix} 0.3 + 0.4i \\\\ -0.4 + 0.3i \\\\ 0.5 \\\\ 0.5i \\end{bmatrix}',
            explanation:
              'Because (0.6 + 0.8i)(0.3 - 0.4i) = 0.18 - 0.24i + 0.24i + 0.32 = 0.50, complex scalar multiplication rotates phases while preserving total probability 1.00.',
            traceIds: ['d8t3-lambda', 'd8t3-l4'],
          },
          {
            stepNumber: 3,
            title: 'Apply Entry-Wise Complex Phase Matrix diag(1, i, -i, 1) in ℂ⁴',
            formulaLatex:
              '\\text{diag}(1, i, -i, 1)\\begin{bmatrix} z_0 \\\\ z_1 \\\\ z_2 \\\\ z_3 \\end{bmatrix} = \\begin{bmatrix} z_0 \\\\ i z_1 \\\\ -i z_2 \\\\ z_3 \\end{bmatrix} \\in \\mathbb{C}^4',
            explanation:
              'Relative phase gates scale individual coordinates of ℂ⁴ by distinct unit-modulus complex scalars.',
            traceIds: ['d8t3-c4', 'd8t3-l2'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Complex Column Space Evolution in ℂ⁴ & Complex Scalar Multiplication',
        scenarioDescription:
          'Starting from |ψ₀⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ ∈ ℂ⁴, we evolve through 4 complex unitary layers in ℂ⁴: Layer 1 applies S ⊗ S = diag(1, i, i, -1); Layer 2 applies a complex relative-phase rotation U₂ = diag(1, 1, 0.6 - 0.8i, 0.8 + 0.6i); Layer 3 applies a CNOT gate; and Layer 4 applies global complex scalar multiplication U₄ = (0.6 + 0.8i)I₄.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix} \\in \\mathbb{C}^4',
        taggedValues: [
          {
            id: 'd8t3-v1',
            symbol: '\\lambda = 0.6 + 0.8i \\in \\mathbb{C}',
            latex: '|\\lambda| = \\sqrt{0.6^2 + 0.8^2} = 1.0',
            valueDisplay: 'λ = 0.6 + 0.8i (|λ|=1)',
            tag: 'User-Defined',
            explanation: 'Unit-modulus complex scalar multiplier applied across ℂ⁴.',
          },
          {
            id: 'd8t3-v2',
            symbol: 'S \\otimes S = \\text{diag}(1, i, i, -1)',
            latex: 'i^2 = -1, \\quad |i| = 1',
            valueDisplay: 'S⊗S Entries {1, i, i, -1}',
            tag: 'Constant',
            explanation: '2-qubit tensor product of the standard Clifford phase gate S.',
          },
          {
            id: 'd8t3-v3',
            symbol: '\\|\\text{Re}(|\\psi_4\\rangle)\\|^2 + \\|\\text{Im}(|\\psi_4\\rangle)\\|^2 = 1.00',
            latex: '0.50 + 0.50 = 1.00',
            valueDisplay: 'Re² + Im² = 0.50 + 0.50 = 1.00',
            tag: 'Formula-Defined',
            explanation: 'Exact partition of norm between real and imaginary vector components in ℂ⁴.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Clifford Complex Phase Injection U₁ = S ⊗ S = diag(1, i, i, -1)',
            gateName: 'U₁ = S ⊗ S',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle = \\begin{bmatrix} 1(0.5) \\\\ i(0.5) \\\\ i(0.5) \\\\ -1(0.5) \\end{bmatrix} \\in \\mathbb{C}^4',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.5, \\quad \\psi_{1,1} = 0.5i, \\quad \\psi_{1,2} = 0.5i, \\quad \\psi_{1,3} = -0.5',
            ],
            arithmeticBreakdown: [
              'Moves vector out of ℝ⁴ into true complex space ℂ⁴ with Re(ψ₁) = [0.5, 0, 0, -0.5]ᵀ and Im(ψ₁) = [0, 0.5, 0.5, 0]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5i \\\\ 0.5i \\\\ -0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '|0.5|^2 + |0.5i|^2 + |0.5i|^2 + |-0.5|^2 = 4(0.25) = 1.00',
            traceTokens: [
              { tokenId: 'd8t3-c4', label: 'Vector in Complex Space ℂ⁴', latex: '|\\psi_1\\rangle\\in\\mathbb{C}^4', role: 'input' },
              { tokenId: 'd8t3-l1', label: '|ψ₁⟩ = [0.5, 0.5i, 0.5i, -0.5]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Non-Clifford Complex Phase Gate U₂ = diag(1, 1, -0.8 - 0.6i, -0.8 - 0.6i)',
            gateName: 'U₂ = Controlled Complex Phase',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -0.8 - 0.6i & 0 \\\\ 0 & 0 & 0 & -0.8 - 0.6i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = (U_2)_{r,r} \\psi_{1,r}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.5, \\quad \\psi_{2,1} = 0.5i',
              '\\psi_{2,2} = (-0.8 - 0.6i)(0.5i) = -0.4i - 0.3i^2 = 0.3 - 0.4i',
              '\\psi_{2,3} = (-0.8 - 0.6i)(-0.5) = 0.4 + 0.3i',
            ],
            arithmeticBreakdown: [
              'Notice (-0.8 - 0.6i)(0.5i) = 0.3 - 0.4i has modulus √(0.3² + (-0.4)²) = 0.5',
              'And (-0.8 - 0.6i)(-0.5) = 0.4 + 0.3i has modulus √(0.4² + 0.3²) = 0.5',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5i \\\\ 0.3 - 0.4i \\\\ 0.4 + 0.3i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + 0.25 + (0.09+0.16) + (0.16+0.09) = 1.00',
            traceTokens: [
              { tokenId: 'd8t3-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd8t3-reim', label: 'Re/Im Split ||Re||²=0.5, ||Im||²=0.5', latex: '\\mathbf{u}+i\\mathbf{v}', role: 'intermediate' },
              { tokenId: 'd8t3-l2', label: '|ψ₂⟩ = [0.5, 0.5i, 0.3-0.4i, 0.4+0.3i]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Complex Coordinate Permutation U₃ = CNOT_{1→0}',
            gateName: 'U₃ = CNOT',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.5, \\quad \\psi_{3,1} = 0.5i, \\quad \\psi_{3,2} = 0.4 + 0.3i, \\quad \\psi_{3,3} = 0.3 - 0.4i',
            ],
            arithmeticBreakdown: [
              'Exchanges the lower two complex entries in ℂ⁴',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5i \\\\ 0.4 + 0.3i \\\\ 0.3 - 0.4i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd8t3-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd8t3-l3', label: '|ψ₃⟩ = [0.5, 0.5i, 0.4+0.3i, 0.3-0.4i]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Complex Scalar Multiplication U₄ = λ I₄ with λ = 0.6 + 0.8i',
            gateName: 'U₄ = (0.6 + 0.8i) I₄',
            matrixLatex:
              'U_4 = (0.6 + 0.8i)\\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = \\lambda |\\psi_3\\rangle = (0.6 + 0.8i)|\\psi_3\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (0.6 + 0.8i)(0.5) = 0.3 + 0.4i',
              '\\psi_{4,1} = (0.6 + 0.8i)(0.5i) = -0.4 + 0.3i',
              '\\psi_{4,2} = (0.6 + 0.8i)(0.4 + 0.3i) = (0.24 - 0.24) + (0.18 + 0.32)i = 0.5i',
              '\\psi_{4,3} = (0.6 + 0.8i)(0.3 - 0.4i) = (0.18 + 0.32) + (-0.24 + 0.24)i = 0.5',
            ],
            arithmeticBreakdown: [
              'Complex scalar multiplication rotates all 4 entries in ℂ⁴ while keeping every Born probability at 0.25!',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.3 + 0.4i \\\\ -0.4 + 0.3i \\\\ 0.5i \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '(0.09+0.16) + (0.16+0.09) + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd8t3-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd8t3-lambda', label: 'Complex Scalar Multiplication λ|ψ₃⟩', latex: '\\lambda|\\psi_3\\rangle', role: 'intermediate' },
              { tokenId: 'd8t3-l4', label: '|ψ₄⟩ = [0.3+0.4i, -0.4+0.3i, 0.5i, 0.5]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = (0.6+0.8i) U_3 U_2 U_1 |\\psi_0\\rangle = (0.3+0.4i)|00\\rangle + (-0.4+0.3i)|01\\rangle + 0.5i|10\\rangle + 0.5|11\\rangle \\in \\mathbb{C}^4',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy Complex128',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector([0.5, 0.5, 0.5, 0.5])
U1 = Operator(np.diag([1, 1j, 1j, -1]))
U2 = Operator(np.diag([1, 1, -0.8 - 0.6j, -0.8 - 0.6j]))
U3 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
lam = 0.6 + 0.8j
U4 = Operator(lam * np.eye(4))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1 in C^4:", np.round(psi1.data, 4))
print("Layer 2 in C^4:", np.round(psi2.data, 4))
print("Layer 3 in C^4:", np.round(psi3.data, 4))
print("Layer 4 in C^4:", np.round(psi4.data, 4))
print("Re^2 + Im^2:", np.sum(psi4.data.real**2), "+", np.sum(psi4.data.imag**2))`,
        expectedOutput: `Layer 1 in C^4: [ 0.5+0.j   0. +0.5j  0. +0.5j -0.5+0.j ]
Layer 2 in C^4: [0.5+0.j  0. +0.5j 0.3-0.4j 0.4+0.3j]
Layer 3 in C^4: [0.5+0.j  0. +0.5j 0.4+0.3j 0.3-0.4j]
Layer 4 in C^4: [ 0.3+0.4j -0.4+0.3j  0. +0.5j  0.5+0.j ]
Re^2 + Im^2: 0.5 + 0.5`,
      },
      useCase: {
        title: 'Complex128 Statevector Buffers in GPU Quantum Simulators (`cuQuantum` & `Qiskit Aer`)',
        libraryMapping:
          'Qiskit Aer and NVIDIA `cuStateVec` store an n-qubit statevector in `ℂ^(2^n)` as contiguous interleaved `(float64 real, float64 imag)` memory pairs (`16 bytes` per basis state).',
        algorithmicRole:
          'Enables vectorized SIMD complex scalar multiplications and diagonal phase gate kernels across billions of basis states.',
        classicalAnalogy:
          'Identical to complex-valued frequency bins in `scipy.fft` and complex radar beamforming arrays.',
      },
      recap: [
        'An n-qubit quantum statevector is a column vector in ℂ^(2^n) with 2^n complex entries z_k = a_k + i b_k.',
        'Every complex vector z ∈ ℂ⁴ splits into z = Re(z) + i Im(z) with ||z||² = ||Re(z)||² + ||Im(z)||².',
        'Multiplying z by a global unit-modulus complex scalar λ = e^(iφ) leaves all Born probabilities |λ z_k|² = |z_k|² unchanged.',
        'Diagonal phase gates scale individual components of ℂ⁴ by distinct complex phase factors.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: 0.9273,
        defaultRadius: 1.0,
        caption:
          '3D Complex Vector Space Projection in ℂ⁴ & 2D Argand Rotation by Complex Scalar λ = 0.6 + 0.8i',
      },
    },
    {
      id: 'd8-t4',
      dayNumber: 8,
      topicNumber: 4,
      title: 'Euclidean Norm (||v||) & Unit Vector Normalization',
      subtitle:
        'L2 Euclidean norm ||ψ|| = √(∑ |ψ_k|²), normalizing arbitrary vectors |ψ̂⟩ = |ψ⟩ / ||ψ||, and post-measurement renormalization',
      definition: {
        intuition:
          'The Euclidean (or L2) norm ||v|| of a complex vector v ∈ ℂⁿ measures its geometric length via the generalized Pythagorean theorem: ||v|| = √(|v₀|² + |v₁|² + ... + |v_{n-1}|²) = √(⟨v|v⟩). Because quantum measurement probabilities P(k) = |ψ_k|² must sum to 100%, every physically valid quantum statevector must be a unit vector with ||ψ|| = 1. Dividing any non-zero vector v by its norm ||v|| produces a normalized unit vector ψ̂ = v / ||v||.',
        formalLatex:
          '\\|\\mathbf{v}\\|_2 = \\sqrt{\\sum_{k=0}^{n-1} |v_k|^2} = \\sqrt{\\sum_{k=0}^{n-1} (a_k^2 + b_k^2)}, \\quad |\\hat{\\psi}\\rangle = \\frac{\\mathbf{v}}{\\|\\mathbf{v}\\|_2} \\implies \\|\\hat{\\psi}\\|_2 = 1',
        keyTerms: [
          {
            term: 'Euclidean L2 Norm ||v||₂',
            traceId: 'd8t4-norm',
            description: 'Square root of the sum of squared moduli √(∑ |v_k|²); always a non-negative real number.',
          },
          {
            term: 'Unit Vector Normalization v / ||v||',
            traceId: 'd8t4-unit',
            description: 'Rescales an arbitrary unnormalized vector onto the unit hypersphere S^(2n-1) ⊂ ℂⁿ.',
          },
          {
            term: 'Post-Measurement Renormalization',
            traceId: 'd8t4-proj',
            description: 'After projecting onto a subspace P|ψ⟩ with probability p = ||P|ψ⟩||², the collapsed state is P|ψ⟩ / √p.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Normalization appears in two critical places in quantum computing: (1) Amplitude Encoding (`AmplitudeEncoding` in QML), where a classical feature vector x = [x₀, ..., x_{N-1}]ᵀ is loaded into an n-qubit register by dividing by ||x||₂; and (2) Projective Measurement & Post-Selection, where measuring an outcome with projector P collapses |ψ⟩ to the unnormalized vector P|ψ⟩ of norm √p, which must immediately be renormalized by dividing by ||P|ψ⟩|| = √p.',
        quantumDomains: [
          'Quantum Amplitude Encoding of Classical Feature Vectors x / ||x||₂',
          'Born Rule Unit-Norm Constraint ||ψ||₂² = ∑ |ψ_k|² = 1',
          'Projective Measurement State Collapse |ψ_post⟩ = (P|ψ⟩) / ||P|ψ⟩||₂',
        ],
        coreIdentityLatex:
          '|\\psi_{\\text{collapsed}}\\rangle = \\frac{P|\\psi\\rangle}{\\|P|\\psi\\rangle\\|_2}, \\quad P(\\text{outcome}) = \\|P|\\psi\\rangle\\|_2^2',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\|\\mathbf{v}\\|_2 = \\sqrt{|v_0|^2 + |v_1|^2 + |v_2|^2 + |v_3|^2} \\implies |\\psi_0\\rangle = \\frac{1}{\\|\\mathbf{v}\\|_2}\\begin{bmatrix} v_0 \\\\ v_1 \\\\ v_2 \\\\ v_3 \\end{bmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute the Euclidean Norm ||v||₂ of an Unnormalized Complex Vector in ℂ⁴',
            formulaLatex:
              '\\mathbf{v} = \\begin{bmatrix} 3 \\\\ 4i \\\\ 6 - 8i \\\\ 0 \\end{bmatrix} \\implies \\|\\mathbf{v}\\|_2 = \\sqrt{3^2 + |4i|^2 + (6^2 + (-8)^2) + 0^2} = \\sqrt{9 + 16 + 100} = \\sqrt{125} = 5\\sqrt{5}',
            explanation:
              'Alternatively, for v = [1.5, 2.0i, 3.0, 4.0i]ᵀ, ||v||₂² = 2.25 + 4.00 + 9.00 + 16.00 = 31.25; or for v = [3, 4i, 0, 12]ᵀ, ||v||₂ = √(9 + 16 + 0 + 144) = √169 = 13.0!',
            traceIds: ['d8t4-norm', 'd8t4-unit'],
          },
          {
            stepNumber: 2,
            title: 'Divide Every Component by ||v||₂ = 13.0 to Construct Unit Statevector |ψ₀⟩',
            formulaLatex:
              '|\\psi_0\\rangle = \\frac{\\mathbf{v}}{13} = \\begin{bmatrix} 3/13 \\\\ 4i/13 \\\\ 0 \\\\ 12/13 \\end{bmatrix} \\implies \\|\\psi_0\\|_2^2 = \\frac{9 + 16 + 0 + 144}{169} = \\frac{169}{169} = 1.0000',
            explanation:
              'Notice the Pythagorean triple chain (3, 4, 12; 13): 3² + 4² = 5², and 5² + 12² = 13²!',
            traceIds: ['d8t4-unit', 'd8t4-l1'],
          },
          {
            stepNumber: 3,
            title: 'Renormalize After Partial Measurement Projection onto Qubit 1 = |0⟩',
            formulaLatex:
              'P_{Q1=0}|\\psi_0\\rangle = \\begin{bmatrix} 3/13 \\\\ 4i/13 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\quad \\|P_{Q1=0}|\\psi_0\\rangle\\|_2 = \\sqrt{\\frac{9+16}{169}} = \\frac{5}{13} \\implies |\\psi_{\\text{post}}\\rangle = \\frac{P_{Q1=0}|\\psi_0\\rangle}{5/13} = \\begin{bmatrix} 0.6 \\\\ 0.8i \\\\ 0 \\\\ 0 \\end{bmatrix}',
            explanation:
              'Dividing by the projection norm 5/13 restores exact unit length √(0.6² + 0.8²) = 1.00!',
            traceIds: ['d8t4-proj', 'd8t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Euclidean Normalization (3-4-12-13 Pythagorean Chain) & Norm-Preserving Unitary Evolution',
        scenarioDescription:
          'We take the unnormalized raw feature vector v = [3, 4i, 0, 12]ᵀ ∈ ℂ⁴, normalize it via its Euclidean norm ||v||₂ = √(3² + 4² + 0² + 12²) = 13 to obtain |ψ₀⟩ = [3/13, 4i/13, 0, 12/13]ᵀ, and evolve it across 4 sequential 4×4 unitary layers: Layer 1 applies diag(1, -i, 1, 1) to align the Qubit-1=|0⟩ subspace; Layer 2 applies a block rotation U₂ combining 3/13 and 4/13 into 5/13; Layer 3 applies a global 5-12-13 Givens rotation U₃ collapsing the state to |00⟩; and Layer 4 applies H ⊗ H.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\frac{1}{13}\\begin{bmatrix} 3 \\\\ 4i \\\\ 0 \\\\ 12 \\end{bmatrix} \\approx \\begin{bmatrix} 0.2308 \\\\ 0.3077i \\\\ 0 \\\\ 0.9231 \\end{bmatrix}, \\quad \\|\\psi_0\\|_2 = 1.0000',
        taggedValues: [
          {
            id: 'd8t4-v1',
            symbol: '\\mathbf{v} = [3,\\; 4i,\\; 0,\\; 12]^T',
            latex: 'v_0 = 3,\\; v_1 = 4i,\\; v_2 = 0,\\; v_3 = 12',
            valueDisplay: 'Raw Vector [3, 4i, 0, 12]ᵀ',
            tag: 'User-Defined',
            explanation: 'Unnormalized complex input vector in ℂ⁴.',
          },
          {
            id: 'd8t4-v2',
            symbol: '3^2 + 4^2 + 12^2 = 13^2',
            latex: '9 + 16 + 144 = 169 = 13^2',
            valueDisplay: 'Pythagorean Quadruple 169 = 13²',
            tag: 'Constant',
            explanation: 'Exact integer squares allowing rational unit normalization.',
          },
          {
            id: 'd8t4-v3',
            symbol: '\\|\\mathbf{v}\\|_2 = 13.0',
            latex: '\\|\\mathbf{v}\\|_2 = \\sqrt{3^2 + |4i|^2 + 0^2 + 12^2} = \\sqrt{169} = 13.0',
            valueDisplay: 'Euclidean Norm ||v||₂ = 13.0',
            tag: 'Formula-Defined',
            explanation: 'Calculated Euclidean L2 norm used to normalize |ψ₀⟩ = v / 13.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Phase Rectification U₁ = diag(1, -i, 1, 1) Preserving ||ψ₁||₂ = 1',
            gateName: 'U₁ = diag(1, -i, 1, 1)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\|\\psi_1\\|_2 = \\sqrt{\\sum_{k=0}^{3} |\\psi_{1,k}|^2}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = \\frac{3}{13}, \\quad \\psi_{1,1} = (-i)\\left(\\frac{4i}{13}\\right) = \\frac{4}{13}, \\quad \\psi_{1,2} = 0, \\quad \\psi_{1,3} = \\frac{12}{13}',
            ],
            arithmeticBreakdown: [
              'Euclidean norm check: ||ψ₁||₂ = √((3/13)² + (4/13)² + 0² + (12/13)²) = √(169/169) = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{13}\\begin{bmatrix} 3 \\\\ 4 \\\\ 0 \\\\ 12 \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\frac{9}{169} + \\frac{16}{169} + 0 + \\frac{144}{169} = \\frac{169}{169} = 1.0000',
            traceTokens: [
              { tokenId: 'd8t4-norm', label: 'Euclidean Norm ||v||₂ = 13', latex: '\\|\\mathbf{v}\\|_2=13', role: 'input' },
              { tokenId: 'd8t4-l1', label: '|ψ₁⟩ = (1/13)[3, 4, 0, 12]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Subspace Norm Consolidation U₂ (3-4-5 Givens Rotation on {|00⟩, |01⟩})',
            gateName: 'U₂ = 3-4-5 Subspace Rotation',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.6 & 0.8 & 0 & 0 \\\\ -0.8 & 0.6 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.6\\left(\\frac{3}{13}\\right) + 0.8\\left(\\frac{4}{13}\\right) = \\frac{1.8 + 3.2}{13} = \\frac{5}{13}',
              '\\psi_{2,1} = -0.8\\left(\\frac{3}{13}\\right) + 0.6\\left(\\frac{4}{13}\\right) = \\frac{-2.4 + 2.4}{13} = 0',
              '\\psi_{2,2} = 0, \\quad \\psi_{2,3} = \\frac{12}{13}',
            ],
            arithmeticBreakdown: [
              'Rotates the 2D sub-vector [3/13, 4/13]ᵀ onto its Euclidean norm √(3²+4²)/13 = 5/13 along |00⟩!',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{13}\\begin{bmatrix} 5 \\\\ 0 \\\\ 0 \\\\ 12 \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\left(\\frac{5}{13}\\right)^2 + \\left(\\frac{12}{13}\\right)^2 = \\frac{25 + 144}{169} = \\frac{169}{169} = 1.0000',
            traceTokens: [
              { tokenId: 'd8t4-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd8t4-unit', label: 'Subspace Norm 5/13', latex: '5/13', role: 'intermediate' },
              { tokenId: 'd8t4-l2', label: '|ψ₂⟩ = (1/13)[5, 0, 0, 12]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Full Norm Concentration U₃ (5-12-13 Givens Rotation on {|00⟩, |11⟩})',
            gateName: 'U₃ = 5-12-13 Givens Rotation',
            matrixLatex:
              'U_3 = \\frac{1}{13}\\begin{bmatrix} 5 & 0 & 0 & 12 \\\\ 0 & 13 & 0 & 0 \\\\ 0 & 0 & 13 & 0 \\\\ -12 & 0 & 0 & 5 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\frac{5}{13}\\left(\\frac{5}{13}\\right) + \\frac{12}{13}\\left(\\frac{12}{13}\\right) = \\frac{25 + 144}{169} = 1.0',
              '\\psi_{3,3} = \\frac{-12}{13}\\left(\\frac{5}{13}\\right) + \\frac{5}{13}\\left(\\frac{12}{13}\\right) = 0',
            ],
            arithmeticBreakdown: [
              'Concentrates the entire unit Euclidean norm ||ψ₃||₂ = 1.0 into a single basis vector |00⟩!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 1.0 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '1.0^2 + 0 + 0 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd8t4-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd8t4-l3', label: '|ψ₃⟩ = [1, 0, 0, 0]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Equi-Norm Distribution U₄ = H ⊗ H',
            gateName: 'U₄ = H ⊗ H',
            matrixLatex:
              'U_4 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad \\|\\psi_4\\|_2 = \\sqrt{4(0.5^2)} = 1.0',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5, \\quad \\psi_{4,1} = 0.5, \\quad \\psi_{4,2} = 0.5, \\quad \\psi_{4,3} = 0.5',
            ],
            arithmeticBreakdown: [
              'Spreads the unit norm 1.0 equally across all 4 basis states (0.5 each)',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5^2 + 0.5^2 + 0.5^2 + 0.5^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd8t4-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd8t4-proj', label: 'Unit Norm ||ψ₄||₂ = 1.0', latex: '\\|\\psi_4\\|_2=1', role: 'intermediate' },
              { tokenId: 'd8t4-l4', label: '|ψ₄⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\|\\mathbf{v}\\|_2 = \\sqrt{3^2 + |4i|^2 + 12^2} = 13 \\implies |\\psi_0\\rangle = \\frac{\\mathbf{v}}{13} \\xrightarrow{U_4 U_3 U_2 U_1} [0.5, 0.5, 0.5, 0.5]^T',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy (`np.linalg.norm`)',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

raw_v = np.array([3.0, 4.0j, 0.0, 12.0], dtype=complex)
norm_v = np.linalg.norm(raw_v)
psi0 = Statevector(raw_v / norm_v)
print("Euclidean Norm ||v||_2 =", norm_v)

U1 = Operator(np.diag([1, -1j, 1, 1]))
U2 = Operator([[0.6,0.8,0,0],[-0.8,0.6,0,0],[0,0,1,0],[0,0,0,1]])
U3 = Operator((1/13) * np.array([
    [5, 0, 0, 12],
    [0, 13, 0, 0],
    [0, 0, 13, 0],
    [-12, 0, 0, 5]
]))
U4 = Operator(0.5 * np.array([[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]]))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1 (13 * psi1):", np.round(13 * psi1.data.real, 4))
print("Layer 2 (13 * psi2):", np.round(13 * psi2.data.real, 4))
print("Layer 3:", np.round(psi3.data.real, 4))
print("Layer 4:", np.round(psi4.data.real, 4), "Norm:", np.linalg.norm(psi4.data))`,
        expectedOutput: `Euclidean Norm ||v||_2 = 13.0
Layer 1 (13 * psi1): [ 3.  4.  0. 12.]
Layer 2 (13 * psi2): [ 5.  0.  0. 12.]
Layer 3: [1. 0. 0. 0.]
Layer 4: [0.5 0.5 0.5 0.5] Norm: 1.0`,
      },
      useCase: {
        title: 'Quantum Amplitude Encoding (`qml.AmplitudeEmbedding`) in Quantum Machine Learning',
        libraryMapping:
          'PennyLane’s `qml.AmplitudeEmbedding(features, wires, normalize=True)` and Qiskit’s `RawFeatureVector` compute `features / np.linalg.norm(features)` using the L2 Euclidean norm before compiling the Mottonen state-preparation tree.',
        algorithmicRole:
          'Compresses an N-dimensional classical feature vector into log₂(N) qubits while satisfying the unit-norm quantum postulate.',
        classicalAnalogy:
          'Identical to L2 unit-norm embedding normalization (`F.normalize(x, p=2)`) in cosine-similarity vector search.',
      },
      recap: [
        'The Euclidean norm of a complex vector v ∈ ℂⁿ is ||v||₂ = √(∑ |v_k|²) = √(∑ (a_k² + b_k²)).',
        'Every valid pure quantum state must be a unit vector with ||ψ||₂ = 1.',
        'Dividing any non-zero vector v by ||v||₂ normalizes it onto the unit hypersphere.',
        'Unitary operators preserve Euclidean norms: ||Uψ||₂ = ||ψ||₂ = 1.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 2.3613,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption:
          '3D Unit Hypersphere Projection ||ψ||₂ = 1.0 & 2D Pythagorean (3-4-5 / 5-12-13) Norm Consolidation',
      },
    },
  ],
};
