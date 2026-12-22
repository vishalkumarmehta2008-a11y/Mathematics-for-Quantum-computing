import { DayModule } from '../types/syllabus';

export const day13Module: DayModule = {
  dayNumber: 13,
  phaseTitle: 'Phase 2: Core Linear Algebra & Matrix Theory (Days 8–16)',
  dayTheme:
    'Linear Transformations & Matrix Representations, 2D/3D Rotations & Reflections, Change-of-Basis Coordinates & Similarity Invariants',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 12 Verified): Audited all 4 topics of Day 12 (Determinants of 2×2 & 3×3 Matrices, Determinant Properties & Hypervolume, Cofactor Matrix Inverse A⁻¹, and Matrix Trace Tr(A) & Cyclic Property) against all 7 mandatory sections, 4×4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.',
  topics: [
    {
      id: 'd13-t1',
      dayNumber: 13,
      topicNumber: 1,
      title: 'Linear Transformations & Their Matrix Representations',
      subtitle:
        'Superposition-preserving maps T(αu + βv) = αT(u) + βT(v), building the matrix [T] column-by-column from images of basis kets T(|k⟩)',
      definition: {
        intuition:
          'A function T: ℂⁿ → ℂᵐ is a linear transformation if it preserves vector addition T(u + v) = T(u) + T(v) and scalar multiplication T(c·u) = c·T(u) for all vectors u, v and complex scalars c ∈ ℂ. Because every vector decomposes uniquely into basis states, T is completely determined by its action on the basis vectors: the k-th column of the matrix representation [T] is simply the output vector T(|k⟩).',
        formalLatex:
          'T(\\alpha|\\psi\\rangle + \\beta|\\phi\\rangle) = \\alpha T(|\\psi\\rangle) + \\beta T(|\\phi\\rangle), \\quad [T] = \\begin{bmatrix} | & | & & | \\\\ T(|e_0\\rangle) & T(|e_1\\rangle) & \\cdots & T(|e_{n-1}\\rangle) \\\\ | & | & & | \\end{bmatrix}',
        keyTerms: [
          {
            term: 'Linearity & Superposition Preservation',
            traceId: 'd13t1-lin',
            description:
              'A quantum gate acts on every basis component of a superposition simultaneously and independently before summing the outputs.',
          },
          {
            term: 'Column Construction Rule [T]_{:,k} = T(|k⟩)',
            traceId: 'd13t1-col',
            description:
              'To build the 4×4 matrix of any 2-qubit gate, evaluate T(|00⟩), T(|01⟩), T(|10⟩), T(|11⟩) and stack them as columns 0 through 3.',
          },
          {
            term: 'Matrix-Vector Composition [S ∘ T] = [S][T]',
            traceId: 'd13t1-comp',
            description:
              'Applying transformation T followed by S corresponds strictly to left-multiplying the matrix [S] onto [T].',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'The linearity postulate of quantum mechanics states that every closed-system time evolution operator U(t) = e^(-iHt/ℏ) is a linear transformation on ℂ^(2^n). This linearity is both the source of quantum parallelism (evaluating f(x) over all basis states in one pass) and the fundamental reason for the No-Cloning Theorem (a cloning map |ψ⟩|0⟩ → |ψ⟩|ψ⟩ is quadratic in amplitudes and therefore non-linear).',
        quantumDomains: [
          'Constructing Custom 2-Qubit & Multi-Qubit Oracle Matrices from Basis Action Tables',
          'Quantum Parallelism via Linear Action on Hadamard Superpositions',
          'Proof of the No-Cloning Theorem from Linearity Violation',
        ],
        coreIdentityLatex:
          'T\\!\\left(\\sum_{k=0}^{2^n-1} c_k |k\\rangle\\right) = \\sum_{k=0}^{2^n-1} c_k T(|k\\rangle) = [T]\\,|\\psi\\rangle',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '[T]_{j,k} = \\langle j | T | k \\rangle \\implies (T|\\psi\\rangle)_j = \\sum_{k=0}^{3} [T]_{j,k}\\,\\psi_k',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Additivity and Homogeneity on Arbitrary Superpositions',
            formulaLatex:
              'T(\\alpha|00\\rangle + \\beta|11\\rangle) = \\alpha T(|00\\rangle) + \\beta T(|11\\rangle)',
            explanation:
              'Confirm T(0) = 0 and that scaling or adding input vectors scales or adds output vectors identically.',
            traceIds: ['d13t1-lin'],
          },
          {
            stepNumber: 2,
            title: 'Evaluate T on All Four 2-Qubit Basis States to Assemble Columns of [T]',
            formulaLatex:
              'T_1|00\\rangle = |01\\rangle,\\; T_1|01\\rangle = |10\\rangle,\\; T_1|10\\rangle = |11\\rangle,\\; T_1|11\\rangle = |00\\rangle \\implies [T_1] = \\begin{bmatrix}0&0&0&1\\\\1&0&0&0\\\\0&1&0&0\\\\0&0&1&0\\end{bmatrix}',
            explanation:
              'Each transformed basis ket becomes one vertical column of the 4×4 matrix representation.',
            traceIds: ['d13t1-col', 'd13t1-l1'],
          },
          {
            stepNumber: 3,
            title: 'Apply Sequential Matrix Representations Right-to-Left',
            formulaLatex:
              '|\\psi_4\\rangle = [T_4][T_3][T_2][T_1]|\\psi_0\\rangle',
            explanation:
              'Sequential circuit layers compose into matrix products while preserving norm ∑|ψ_k|² = 1 at every layer.',
            traceIds: ['d13t1-comp', 'd13t1-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer 2-Qubit Linear Representation Pipeline: Modular Shift, Block Reflection, Walsh-Hadamard & Phase Map',
        scenarioDescription:
          'Starting from the normalized 2-qubit state |ψ₀⟩ = 0.6|00⟩ + 0.8|11⟩ = [0.6, 0, 0, 0.8]ᵀ, Layer 1 applies the cyclic modular increment linear map T₁(|k⟩) = |(k+1) mod 4⟩; Layer 2 applies a linear orthogonal reflection U₂ acting on the {|00⟩, |01⟩} subspace; Layer 3 applies the 2-qubit Walsh-Hadamard linear map U₃ = H ⊗ H; and Layer 4 applies the diagonal complex linear phase map T₄(|k⟩) = iᵏ|k⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0 \\\\ 0.8 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd13t1-v1',
            symbol: '\\psi_{0,0} = 0.6,\\; \\psi_{0,3} = 0.8',
            latex: '|\\psi_0\\rangle = 0.6|00\\rangle + 0.8|11\\rangle',
            valueDisplay: 'Initial State Amplitudes',
            tag: 'User-Defined',
            explanation: 'Normalized 3-4-5 Pythagorean 2-qubit input state with 0.6² + 0.8² = 1.00.',
          },
          {
            id: 'd13t1-v2',
            symbol: 'H \\otimes H,\\; i^k \\in \\{1, i, -1, -i\\}',
            latex: 'H = \\frac{1}{\\sqrt{2}}\\begin{bmatrix}1&1\\\\1&-1\\end{bmatrix},\\quad i = \\sqrt{-1}',
            valueDisplay: 'Standard Hadamard & Imaginary Phase Constants',
            tag: 'Constant',
            explanation: 'Canonical quantum linear map entries built from 1/2 and powers of i.',
          },
          {
            id: 'd13t1-v3',
            symbol: '|\\psi_4\\rangle = [0.5,\\, 0.5i,\\, -0.5,\\, -0.5i]^T',
            latex: 'P(k) = |\\psi_{4,k}|^2 = 0.25 \\;\\forall k \\in \\{0,1,2,3\\}',
            valueDisplay: 'Uniform Final Born Distribution',
            tag: 'Formula-Defined',
            explanation: 'Derived through 4 exact sequential 4×4 matrix-vector multiplications.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Cyclic Shift Linear Transformation [T₁] (|k⟩ ↦ |(k+1) mod 4⟩)',
            gateName: 'Modular Shift U₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle = \\sum_{k=0}^{3} \\psi_{0,k}\\,T_1(|k\\rangle)',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (0)(0.6) + (0)(0) + (0)(0) + (1)(0.8) = 0.8',
              '\\psi_{1,1} = (1)(0.6) + (0)(0) + (0)(0) + (0)(0.8) = 0.6',
              '\\psi_{1,2} = (0)(0.6) + (1)(0) + (0)(0) + (0)(0.8) = 0',
              '\\psi_{1,3} = (0)(0.6) + (0)(0) + (1)(0) + (0)(0.8) = 0',
            ],
            arithmeticBreakdown: [
              'T₁(|00⟩) = |01⟩ scales by 0.6 → 0.6|01⟩; T₁(|11⟩) = |00⟩ scales by 0.8 → 0.8|00⟩',
              'Linear sum yields |ψ₁⟩ = 0.8|00⟩ + 0.6|01⟩ = [0.8, 0.6, 0, 0]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.8 \\\\ 0.6 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '|0.8|^2 + |0.6|^2 + 0^2 + 0^2 = 0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd13t1-col', label: 'Columns T₁(|k⟩)', latex: '[T_1]_{:,k}', role: 'operator' },
              { tokenId: 'd13t1-l1', label: 'Layer 1 Output |ψ₁⟩', latex: '[0.8, 0.6, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Subspace Householder Linear Reflection U₂',
            gateName: 'Block Reflection U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.8 & 0.6 & 0 & 0 \\\\ 0.6 & -0.8 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3} (U_2)_{j,k}\\,\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (0.8)(0.8) + (0.6)(0.6) + 0 + 0 = 0.64 + 0.36 = 1.0',
              '\\psi_{2,1} = (0.6)(0.8) + (-0.8)(0.6) + 0 + 0 = 0.48 - 0.48 = 0',
              '\\psi_{2,2} = 0 + 0 + (1)(0) + 0 = 0',
              '\\psi_{2,3} = 0 + 0 + 0 + (1)(0) = 0',
            ],
            arithmeticBreakdown: [
              'Constructive interference in row 0: 0.64 + 0.36 = 1.00',
              'Complete destructive cancellation in row 1: 0.48 − 0.48 = 0.00 → collapses cleanly onto |00⟩',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 1.0 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix} = |00\\rangle',
            probabilityVerificationLatex: '|1.0|^2 + 0 + 0 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd13t1-l1', label: 'Input |ψ₁⟩', latex: '[0.8, 0.6, 0, 0]^T', role: 'input' },
              { tokenId: 'd13t1-l2', label: 'Collapsed |ψ₂⟩ = |00⟩', latex: '[1, 0, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — 2-Qubit Walsh-Hadamard Linear Transform U₃ = H ⊗ H',
            gateName: 'Walsh-Hadamard H⊗H',
            matrixLatex:
              'U_3 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (H \\otimes H)|\\psi_2\\rangle,\\quad \\psi_{3,j} = \\sum_{k=0}^{3} (U_3)_{j,k}\\,\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.5(1)(1) + 0 + 0 + 0 = 0.5',
              '\\psi_{3,1} = 0.5(1)(1) + 0 + 0 + 0 = 0.5',
              '\\psi_{3,2} = 0.5(1)(1) + 0 + 0 + 0 = 0.5',
              '\\psi_{3,3} = 0.5(1)(1) + 0 + 0 + 0 = 0.5',
            ],
            arithmeticBreakdown: [
              'Multiplying [U₃] by |00⟩ extracts Column 0 directly: [0.5, 0.5, 0.5, 0.5]ᵀ',
              'Illustrates the Column Extraction Rule: [T]|00⟩ = Column 0 of [T]',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5^2 + 0.5^2 + 0.5^2 + 0.5^2 = 0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd13t1-l2', label: 'Basis Input |00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd13t1-l3', label: 'Uniform |ψ₃⟩', latex: '[0.5, 0.5, 0.5, 0.5]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Diagonal Complex Phase Linear Map U₄ = diag(1, i, -1, -i)',
            gateName: 'Linear Phase Map U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3} (U_4)_{j,k}\\,\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (1)(0.5) = 0.5',
              '\\psi_{4,1} = (i)(0.5) = 0.5i',
              '\\psi_{4,2} = (-1)(0.5) = -0.5',
              '\\psi_{4,3} = (-i)(0.5) = -0.5i',
            ],
            arithmeticBreakdown: [
              'Each basis state |k⟩ receives linear phase factor iᵏ without altering magnitudes |0.5|',
              'Final probabilities remain 0.25 each while encoding a linear phase gradient across all 4 states',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5i \\\\ -0.5 \\\\ -0.5i \\end{bmatrix}',
            probabilityVerificationLatex:
              '|0.5|^2 + |0.5i|^2 + |-0.5|^2 + |-0.5i|^2 = 0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd13t1-l3', label: 'Input |ψ₃⟩', latex: '[0.5,0.5,0.5,0.5]^T', role: 'input' },
              { tokenId: 'd13t1-l4', label: 'Final State |ψ₄⟩', latex: '[0.5, 0.5i, -0.5, -0.5i]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = U_4 U_3 U_2 U_1 |\\psi_0\\rangle = 0.5|00\\rangle + 0.5i|01\\rangle - 0.5|10\\rangle - 0.5i|11\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector([0.6, 0.0, 0.0, 0.8])
U1 = Operator([[0,0,0,1],[1,0,0,0],[0,1,0,0],[0,0,1,0]])
U2 = Operator([[0.8,0.6,0,0],[0.6,-0.8,0,0],[0,0,1,0],[0,0,0,1]])
U3 = Operator(0.5 * np.array([[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]]))
U4 = Operator(np.diag([1, 1j, -1, -1j]))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1:", np.round(psi1.data, 4))
print("Layer 2:", np.round(psi2.data, 4))
print("Layer 3:", np.round(psi3.data, 4))
print("Layer 4:", np.round(psi4.data, 4))
print("Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Layer 1: [0.8+0.j 0.6+0.j 0. +0.j 0. +0.j]
Layer 2: [1.+0.j 0.+0.j 0.+0.j 0.+0.j]
Layer 3: [0.5+0.j 0.5+0.j 0.5+0.j 0.5+0.j]
Layer 4: [ 0.5+0.j   0. +0.5j -0.5+0.j   0. -0.5j]
Probabilities: [0.25 0.25 0.25 0.25]`,
      },
      useCase: {
        title: 'Custom Oracle & Gate Synthesis via Basis Action Columns in Qiskit Operator',
        libraryMapping:
          'Qiskit `Operator(matrix)` and `UnitaryGate(matrix)` directly ingest the 2ⁿ×2ⁿ matrix representation [T] constructed from the basis action table T(|k⟩) and automatically synthesize native CNOT + U3 circuit decompositions.',
        algorithmicRole:
          'Every arithmetic oracle in Shor’s algorithm, Grover’s search, and quantum walks is first defined abstractly as a linear map on basis states T(|x⟩) = |f(x)⟩ and then converted into its matrix representation.',
        classicalAnalogy:
          'Identical to how a linear layer `nn.Linear(in_features, out_features, bias=False)` in PyTorch stores a matrix W whose columns are the images of standard one-hot basis vectors.',
      },
      recap: [
        'Linearity T(αu + βv) = αT(u) + βT(v) guarantees independent parallel evolution of quantum superpositions.',
        'Column k of the matrix [T] equals the transformed basis vector T(|k⟩).',
        'Multiplying [T] by a computational basis ket |k⟩ directly extracts column k of [T].',
        'Composition of sequential quantum circuit layers equals right-to-left matrix multiplication [U₄][U₃][U₂][U₁].',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: Math.PI / 2,
        defaultPhi: Math.PI / 2,
        defaultRadius: 1.0,
        caption: 'Linear Phase-Gradient State on the 3D Bloch Equator & 2D Complex Representation Plane',
      },
    },
    {
      id: 'd13-t2',
      dayNumber: 13,
      topicNumber: 2,
      title: '2D & 3D Rotation and Reflection Matrices',
      subtitle:
        'Orthogonal rotations R(θ) in SO(2)/SO(3) with det = +1 versus reflections F(θ) with det = -1, Householder reflectors, and Givens rotations',
      definition: {
        intuition:
          'In real Euclidean spaces ℝ² and ℝ³, orthogonal matrices (QᵀQ = I) preserve lengths and angles. They split cleanly into two geometric families determined by the determinant: proper rotations in SO(n) satisfy det(R) = +1 (smooth continuous turns connected to the identity I), while reflections satisfy det(F) = -1 (mirror flips across a hyperplane, such as Householder reflectors H_v = I - 2vvᵀ).',
        formalLatex:
          'R(\\theta) = \\begin{bmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{bmatrix}\\;(\\det = +1), \\quad F_v = I - 2vv^T\\;(\\det = -1,\\; F_v^2 = I)',
        keyTerms: [
          {
            term: '2D Rotation / Givens Gate R(θ) ∈ SO(2)',
            traceId: 'd13t2-rot',
            description:
              'Counter-clockwise rotation by angle θ in a 2-state plane with det(R(θ)) = cos²θ + sin²θ = +1.',
          },
          {
            term: 'Householder Reflection F_v = I - 2vvᵀ',
            traceId: 'd13t2-refl',
            description:
              'Involutory mirror flip across the hyperplane orthogonal to unit vector v, satisfying F_v² = I and det(F_v) = -1.',
          },
          {
            term: '3D Bloch Rotation R_n(φ) ∈ SO(3)',
            traceId: 'd13t2-so3',
            description:
              'Every single-qubit SU(2) unitary induces a 3D proper rotation matrix in SO(3) acting on the Bloch vector r = (x, y, z)ᵀ.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Grover’s Quantum Search Algorithm is literally a product of two Householder reflections (the phase oracle reflection I - 2|w⟩⟨w| and the diffusion reflection 2|s⟩⟨s| - I), whose composition produces a pure 2D rotation by angle 2θ toward the target state! Similarly, 2-qubit Givens rotations preserve particle number in quantum chemistry (VQE UCCSD ansätze), while single-qubit R_x, R_y, R_z gates enact 3D SO(3) rotations of the Bloch vector.',
        quantumDomains: [
          'Grover Diffusion Operator as a Product of Two Householder Reflections = 2D Rotation',
          'Particle-Conserving Givens Rotations in Quantum Chemistry (VQE / Fermionic Circuits)',
          '3D SO(3) Bloch Sphere Rotations Induced by SU(2) Pauli Exponential Gates',
        ],
        coreIdentityLatex:
          'F_2 F_1 = (2|s\\rangle\\langle s| - I)(I - 2|w\\rangle\\langle w|) = R(2\\theta) \\in SO(2), \\quad \\det(F_2 F_1) = (-1)(-1) = +1',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'R_y(2\\theta) = \\begin{bmatrix}\\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta\\end{bmatrix}, \\quad R_z(\\phi)_{3D} = \\begin{bmatrix}\\cos\\phi & -\\sin\\phi & 0 \\\\ \\sin\\phi & \\cos\\phi & 0 \\\\ 0 & 0 & 1\\end{bmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Orthogonality and Determinant Sign (+1 Rotation vs. -1 Reflection)',
            formulaLatex:
              'R(\\theta)^T R(\\theta) = I_2,\\; \\det(R(\\theta)) = \\cos^2\\theta + \\sin^2\\theta = +1; \\quad \\det(F) = -1',
            explanation:
              'Composing two reflections produces a proper rotation because (-1)(-1) = +1.',
            traceIds: ['d13t2-rot', 'd13t2-refl'],
          },
          {
            stepNumber: 2,
            title: 'Embed a 2D Givens Rotation into a 4×4 2-Qubit Hilbert Space',
            formulaLatex:
              'G_{0,2}(\\alpha) = \\begin{bmatrix}\\cos\\alpha & 0 & -\\sin\\alpha & 0 \\\\ 0 & 1 & 0 & 0 \\\\ \\sin\\alpha & 0 & \\cos\\alpha & 0 \\\\ 0 & 0 & 0 & 1\\end{bmatrix}',
            explanation:
              'Acts as a 2D rotation strictly inside the {|00⟩, |10⟩} plane while leaving {|01⟩, |11⟩} invariant.',
            traceIds: ['d13t2-rot', 'd13t2-l4'],
          },
          {
            stepNumber: 3,
            title: 'Apply Householder Reflection to Flip a Target Subspace Sign',
            formulaLatex:
              'U_3 = I_4 - 2|10\\rangle\\langle 10| = \\operatorname{diag}(1, 1, -1, 1)',
            explanation:
              'Negates only the |10⟩ amplitude—the exact structure of a Grover phase-marking reflection.',
            traceIds: ['d13t2-refl', 'd13t2-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer 2-Qubit Rotation-Reflection Cascade: Givens Rotation, SWAP Reflection, Householder Oracle & Plane Rotation',
        scenarioDescription:
          'Beginning in |ψ₀⟩ = |00⟩ = [1, 0, 0, 0]ᵀ, Layer 1 applies a 2D rotation U₁ = I₂ ⊗ R(θ₁) with cos θ₁ = 0.8, sin θ₁ = 0.6 (det = +1); Layer 2 applies the SWAP reflection U₂ across the {|01⟩, |10⟩} plane (det = -1); Layer 3 applies the Householder reflection U₃ = I₄ - 2|10⟩⟨10| (det = -1); and Layer 4 applies a Givens rotation U₄ in the {|00⟩, |10⟩} plane with cos θ₄ = 0.6, sin θ₄ = 0.8 (det = +1), producing an overall SO(4) proper rotation (det = (+1)(-1)(-1)(+1) = +1).',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd13t2-v1',
            symbol: '\\cos\\theta_1 = 0.8,\\; \\sin\\theta_1 = 0.6,\\; \\cos\\theta_4 = 0.6,\\; \\sin\\theta_4 = 0.8',
            latex: '\\theta_1 = \\arccos(0.8) \\approx 36.87^\\circ,\\quad \\theta_4 = \\arccos(0.6) \\approx 53.13^\\circ',
            valueDisplay: 'Complementary Givens Rotation Angles',
            tag: 'User-Defined',
            explanation: 'Chosen from the 3-4-5 right triangle so θ₁ + θ₄ = 90° and all entries are exact decimals.',
          },
          {
            id: 'd13t2-v2',
            symbol: '\\det(\\text{SWAP}) = -1,\\; \\det(I_4 - 2|10\\rangle\\langle 10|) = -1',
            latex: '\\det(U_4 U_3 U_2 U_1) = (+1)(-1)(-1)(+1) = +1',
            valueDisplay: 'SO(4) Proper Rotation Determinant Rule',
            tag: 'Constant',
            explanation: 'Two reflections combine into a proper orientation-preserving rotation.',
          },
          {
            id: 'd13t2-v3',
            symbol: '|\\psi_4\\rangle = [0.96, 0, 0.28, 0]^T',
            latex: 'P(00) = 0.96^2 = 0.9216,\\quad P(10) = 0.28^2 = 0.0784',
            valueDisplay: 'Double-Angle Amplified Output State',
            tag: 'Formula-Defined',
            explanation: 'Notice 0.96 = 2(0.8)(0.6) = sin(2θ₁) and 0.28 = 0.8² - 0.6² = cos(2θ₁), demonstrating reflection+rotation amplification.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Local 2D Rotation Gate U₁ = I₂ ⊗ R(θ₁) (det = +1)',
            gateName: 'Givens Rotation U₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & -0.6 \\\\ 0 & 0 & 0.6 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\sum_{k=0}^{3} (U_1)_{j,k}\\,\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (0.8)(1) + (-0.6)(0) + 0 + 0 = 0.8',
              '\\psi_{1,1} = (0.6)(1) + (0.8)(0) + 0 + 0 = 0.6',
              '\\psi_{1,2} = 0 + 0 + (0.8)(0) + (-0.6)(0) = 0',
              '\\psi_{1,3} = 0 + 0 + (0.6)(0) + (0.8)(0) = 0',
            ],
            arithmeticBreakdown: [
              'Rotates |00⟩ counter-clockwise by 36.87° inside the {|00⟩, |01⟩} plane',
              'Unit norm verified: 0.8² + 0.6² = 0.64 + 0.36 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.8 \\\\ 0.6 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.8^2 + 0.6^2 = 0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd13t2-rot', label: '2D Rotation R(θ₁)', latex: '\\det = +1', role: 'operator' },
              { tokenId: 'd13t2-l1', label: 'Rotated |ψ₁⟩', latex: '[0.8, 0.6, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — SWAP Mirror Reflection U₂ (det = -1)',
            gateName: 'SWAP Reflection U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3} (U_2)_{j,k}\\,\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (1)(0.8) = 0.8',
              '\\psi_{2,1} = (1)(0) = 0',
              '\\psi_{2,2} = (1)(0.6) = 0.6',
              '\\psi_{2,3} = (1)(0) = 0',
            ],
            arithmeticBreakdown: [
              'Reflects the {|01⟩, |10⟩} coordinates across the diagonal axis |01⟩ = |10⟩',
              'Transfers amplitude 0.6 from |01⟩ to |10⟩ with determinant -1',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.8^2 + 0 + 0.6^2 + 0 = 0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd13t2-l1', label: 'Input |ψ₁⟩', latex: '[0.8, 0.6, 0, 0]^T', role: 'input' },
              { tokenId: 'd13t2-l2', label: 'Reflected |ψ₂⟩', latex: '[0.8, 0, 0.6, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Householder Phase Reflection U₃ = I₄ - 2|10⟩⟨10| (det = -1)',
            gateName: 'Householder Reflector U₃',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (I_4 - 2|10\\rangle\\langle 10|)|\\psi_2\\rangle = \\sum_{k=0}^{3} (U_3)_{j,k}\\,\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (1)(0.8) = 0.8',
              '\\psi_{3,1} = (1)(0) = 0',
              '\\psi_{3,2} = (-1)(0.6) = -0.6',
              '\\psi_{3,3} = (1)(0) = 0',
            ],
            arithmeticBreakdown: [
              'Flips the sign of the |10⟩ component: 0.6 → -0.6',
              'Cumulative determinant of U₃U₂ becomes (-1)(-1) = +1 (net orientation restored)',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ -0.6 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.8^2 + 0 + (-0.6)^2 + 0 = 0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd13t2-refl', label: 'Householder Reflector', latex: 'I - 2|10\\rangle\\langle 10|', role: 'operator' },
              { tokenId: 'd13t2-l3', label: 'Phase-Flipped |ψ₃⟩', latex: '[0.8, 0, -0.6, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — 2D Plane Givens Rotation U₄ in {|00⟩, |10⟩} (det = +1)',
            gateName: 'Givens Rotation U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0.6 & 0 & -0.8 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0.8 & 0 & 0.6 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3} (U_4)_{j,k}\\,\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (0.6)(0.8) + 0 + (-0.8)(-0.6) + 0 = 0.48 + 0.48 = 0.96',
              '\\psi_{4,1} = 0 + (1)(0) + 0 + 0 = 0',
              '\\psi_{4,2} = (0.8)(0.8) + 0 + (0.6)(-0.6) + 0 = 0.64 - 0.36 = 0.28',
              '\\psi_{4,3} = 0 + 0 + 0 + (1)(0) = 0',
            ],
            arithmeticBreakdown: [
              'Because Layer 3 negated |10⟩, the term (-0.8)(-0.6) = +0.48 interferes constructively with +0.48 → 0.96',
              'Probability on |00⟩ is amplified from 64% to 92.16% (0.96² = 0.9216, 0.28² = 0.0784)',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.96 \\\\ 0 \\\\ 0.28 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.96^2 + 0 + 0.28^2 + 0 = 0.9216 + 0.0784 = 1.0000',
            traceTokens: [
              { tokenId: 'd13t2-l3', label: 'Reflected |ψ₃⟩', latex: '[0.8, 0, -0.6, 0]^T', role: 'input' },
              { tokenId: 'd13t2-l4', label: 'Amplified |ψ₄⟩', latex: '[0.96, 0, 0.28, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = U_4 U_3 U_2 U_1 |00\\rangle = 0.96|00\\rangle + 0.28|10\\rangle, \\quad \\det(U_{\\text{total}}) = +1 \\in SO(4)',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector([1.0, 0.0, 0.0, 0.0])
U1 = Operator([[0.8,-0.6,0,0],[0.6,0.8,0,0],[0,0,0.8,-0.6],[0,0,0.6,0.8]])
U2 = Operator([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]])
U3 = Operator(np.diag([1, 1, -1, 1]))
U4 = Operator([[0.6,0,-0.8,0],[0,1,0,0],[0.8,0,0.6,0],[0,0,0,1]])

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

U_tot = U4.compose(U3).compose(U2).compose(U1).data
print("det(U_total):", np.round(np.linalg.det(U_tot).real, 4))
print("Layer 1:", np.round(psi1.data.real, 4))
print("Layer 2:", np.round(psi2.data.real, 4))
print("Layer 3:", np.round(psi3.data.real, 4))
print("Layer 4:", np.round(psi4.data.real, 4))
print("Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `det(U_total): 1.0
Layer 1: [0.8 0.6 0.  0. ]
Layer 2: [0.8 0.  0.6 0. ]
Layer 3: [ 0.8  0.  -0.6  0. ]
Layer 4: [0.96 0.   0.28 0.  ]
Probabilities: [0.9216 0.     0.0784 0.    ]`,
      },
      useCase: {
        title: 'Grover Amplitude Amplification & Givens Rotations in PennyLane / Qiskit',
        libraryMapping:
          'PennyLane exposes `qml.SingleExcitation(phi, wires)` and `qml.DoubleExcitation(phi, wires)` directly as 2D Givens rotations embedded inside 2-qubit and 4-qubit subspaces, while `qml.FlipSign` implements Householder reflections.',
        algorithmicRole:
          'Drives both unstructured quantum search (Grover’s O(√N) rotation from two reflections) and particle-conserving Hartree-Fock orbital rotations in molecular ground-state simulations.',
        classicalAnalogy:
          'Directly parallels QR factorization via Householder reflections and Givens rotations in LAPACK / SciPy (`scipy.linalg.qr`) for numerically stable matrix triangulation.',
      },
      recap: [
        'Orthogonal matrices (QᵀQ = I) partition into proper rotations (det = +1) and reflections (det = -1).',
        'A Householder reflection F_v = I - 2vvᵀ is symmetric, involutory (F_v² = I), and flips the sign of v.',
        'The product of two reflections always yields a proper rotation with det = (-1)(-1) = +1.',
        '2D Givens rotations embedded in 4×4 Hilbert space mix two chosen basis states without disturbing the remaining subspace.',
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 0.5679,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Amplified 2D Plane Rotation Vector [0.96, 0.28]ᵀ & 3D Bloch Polar Projection',
      },
    },
    {
      id: 'd13-t3',
      dayNumber: 13,
      topicNumber: 3,
      title: 'Change-of-Basis Matrices & Coordinate Conversion',
      subtitle:
        'Converting coordinate vectors [v]_B = P⁻¹[v]_E between Computational (Z), Hadamard (X), and Bell bases via unitary transition matrices P',
      definition: {
        intuition:
          'A single physical quantum state |ψ⟩ is an abstract geometric arrow independent of how we label axes, but its numerical column vector of coordinates changes whenever we switch bases. If the columns of an invertible matrix P are the new basis vectors expressed in the standard basis, then [v]_standard = P[v]_new and conversely [v]_new = P⁻¹[v]_standard. In quantum mechanics, bases are orthonormal so P is unitary and P⁻¹ = P†.',
        formalLatex:
          '[|\\psi\\rangle]_{\\mathcal{B}} = P^{-1}[|\\psi\\rangle]_{Z} = P^\\dagger [|\\psi\\rangle]_{Z}, \\quad [|\\psi\\rangle]_{Z} = P\\,[|\\psi\\rangle]_{\\mathcal{B}}',
        keyTerms: [
          {
            term: 'Transition (Change-of-Basis) Matrix P',
            traceId: 'd13t3-pmat',
            description:
              'Matrix whose columns are the target basis kets {|b₀⟩, |b₁⟩, |b₂⟩, |b₃⟩} written in standard Z-basis coordinates.',
          },
          {
            term: 'Unitary Inverse Rule P⁻¹ = P†',
            traceId: 'd13t3-pinv',
            description:
              'For orthonormal quantum bases (X, Y, Bell, QFT), inverting P requires only a conjugate transpose—no Gaussian elimination.',
          },
          {
            term: 'Basis Measurement Circuit Pre-Rotation',
            traceId: 'd13t3-meas',
            description:
              'Quantum hardware physically measures only in the Z-basis; to measure in basis B, apply P† right before Z-measurement.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Physical superconducting and trapped-ion qubits natively read out only in the computational Z-basis {|0⟩, |1⟩}. Measuring observables like X ⊗ X, Y ⊗ Y, or performing Bell-state measurements in Quantum Teleportation and Superdense Coding is achieved by applying the inverse change-of-basis matrix P† (such as H ⊗ H or CNOT·(H ⊗ I)) immediately prior to readout.',
        quantumDomains: [
          'Pauli-X and Pauli-Y Observable Readout in VQE Hamiltonian Estimation',
          'Bell-Basis Measurement in Quantum Teleportation & Entanglement Swapping',
          'Fourier Basis Conversion via QFT Matrix P = F_N in Shor’s Algorithm',
        ],
        coreIdentityLatex:
          'P_{Z\\leftarrow X} = H \\otimes H = P_{Z\\leftarrow X}^{-1} \\implies |+-\\rangle_Z = [0.5,-0.5,0.5,-0.5]^T \\longleftrightarrow [0,1,0,0]^T_X',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'P = H \\otimes H = \\frac{1}{2}\\begin{bmatrix}1&1&1&1\\\\1&-1&1&-1\\\\1&1&-1&-1\\\\1&-1&-1&1\\end{bmatrix}, \\quad P^\\dagger P = I_4',
        steps: [
          {
            stepNumber: 1,
            title: 'Assemble Change-of-Basis Matrix P from New Orthonormal Basis Columns',
            formulaLatex:
              'P = \\begin{bmatrix} |++\\rangle & |+-\\rangle & |-+\\rangle & |--\\rangle \\end{bmatrix} = H \\otimes H',
            explanation:
              'Column 0 is |++⟩, Column 1 is |+-⟩, Column 2 is |-+⟩, and Column 3 is |--⟩.',
            traceIds: ['d13t3-pmat'],
          },
          {
            stepNumber: 2,
            title: 'Convert Z-Basis Coordinates into X-Basis Coordinates via P†',
            formulaLatex:
              '[|\\psi\\rangle]_X = P^\\dagger [|\\psi\\rangle]_Z = (H \\otimes H)|\\psi\\rangle_Z',
            explanation:
              'Because H ⊗ H is both real symmetric and unitary, its inverse P⁻¹ equals P itself.',
            traceIds: ['d13t3-pinv', 'd13t3-l1'],
          },
          {
            stepNumber: 3,
            title: 'Transform Back to Standard Z-Basis Coordinates via P',
            formulaLatex:
              '[|\\psi_{\\text{out}}\\rangle]_Z = P\\,[|\\psi_{\\text{out}}\\rangle]_X',
            explanation:
              'Applying P recovers exact computational-basis amplitudes for physical hardware measurement.',
            traceIds: ['d13t3-meas', 'd13t3-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Z ↔ X Basis Round-Trip: Coordinate Extraction, X-Basis Diagonal Phase, X-Subspace Mixing & Return to Z-Basis',
        scenarioDescription:
          'Start with the Z-basis vector |ψ₀⟩_Z = [0.5, -0.5, 0.5, -0.5]ᵀ (which looks dense in Z-coordinates). Layer 1 applies P⁻¹ = H ⊗ H to reveal its sparse single-component X-basis coordinate |+-⟩_X = [0, 1, 0, 0]ᵀ; Layer 2 applies a diagonal X-basis phase operator U₂ = diag(1, i, -1, -i); Layer 3 mixes the X-basis states |+-⟩_X and |-+⟩_X via a 3-4-5 orthogonal rotation U₃; and Layer 4 converts the result back into Z-basis coordinates via P = H ⊗ H.',
        initialStateLatex:
          '[|\\psi_0\\rangle]_Z = \\begin{bmatrix} 0.5 \\\\ -0.5 \\\\ 0.5 \\\\ -0.5 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd13t3-v1',
            symbol: '[|\\psi_0\\rangle]_Z = [0.5, -0.5, 0.5, -0.5]^T',
            latex: '|\\psi_0\\rangle = |+\\rangle \\otimes |-\\rangle',
            valueDisplay: 'Initial Z-Basis State Vector',
            tag: 'User-Defined',
            explanation: 'Dense 4-entry Z-coordinate representation of a single X-basis ket.',
          },
          {
            id: 'd13t3-v2',
            symbol: 'P = P^{-1} = H \\otimes H',
            latex: 'P^\\dagger P = I_4,\\quad (H \\otimes H)_{j,k} = \\frac{(-1)^{j \\cdot k}}{2}',
            valueDisplay: '2-Qubit Hadamard Transition Matrix',
            tag: 'Constant',
            explanation: 'Self-inverse orthonormal change-of-basis matrix between Z and X bases.',
          },
          {
            id: 'd13t3-v3',
            symbol: '[|\\psi_4\\rangle]_Z = [0.7i, 0.1i, -0.1i, -0.7i]^T',
            latex: 'P(00) = 0.49,\\; P(01) = 0.01,\\; P(10) = 0.01,\\; P(11) = 0.49',
            valueDisplay: 'Final Converted Z-Basis Probabilities',
            tag: 'Formula-Defined',
            explanation: 'Exact Z-basis coordinates after X-basis processing and inverse conversion.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Z-to-X Change of Basis via U₁ = P⁻¹ = H ⊗ H',
            gateName: 'Change-of-Basis P⁻¹',
            matrixLatex:
              'U_1 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '[|\\psi_1\\rangle]_X = P^{-1}[|\\psi_0\\rangle]_Z,\\quad (\\psi_1)_j = \\sum_{k=0}^{3} (U_1)_{j,k}\\,\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.5(0.5 - 0.5 + 0.5 - 0.5) = 0',
              '\\psi_{1,1} = 0.5(0.5 + 0.5 + 0.5 + 0.5) = 0.5(2.0) = 1.0',
              '\\psi_{1,2} = 0.5(0.5 - 0.5 - 0.5 + 0.5) = 0',
              '\\psi_{1,3} = 0.5(0.5 + 0.5 - 0.5 - 0.5) = 0',
            ],
            arithmeticBreakdown: [
              'All four dense Z-amplitudes constructively collapse into X-basis coordinate 1 (|+-⟩_X)',
              'Proves the same physical vector can look dense in one basis and 1-sparse in another',
            ],
            outputStateLatex:
              '[|\\psi_1\\rangle]_X = \\begin{bmatrix} 0 \\\\ 1.0 \\\\ 0 \\\\ 0 \\end{bmatrix} = |+-\\rangle_X',
            probabilityVerificationLatex: '0 + |1.0|^2 + 0 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd13t3-pmat', label: 'Transition P⁻¹ = H⊗H', latex: 'P^{-1}', role: 'operator' },
              { tokenId: 'd13t3-l1', label: 'X-Coords |ψ₁⟩_X', latex: '[0, 1, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Diagonal Phase Gate in X-Basis Coordinates U₂',
            gateName: 'X-Basis Phase U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '[|\\psi_2\\rangle]_X = U_2[|\\psi_1\\rangle]_X,\\quad (\\psi_2)_j = \\sum_{k=0}^{3} (U_2)_{j,k}\\,\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (1)(0) = 0',
              '\\psi_{2,1} = (i)(1.0) = i',
              '\\psi_{2,2} = (-1)(0) = 0',
              '\\psi_{2,3} = (-i)(0) = 0',
            ],
            arithmeticBreakdown: [
              'In the X-basis, multiplying |+-⟩_X by i is a trivial 1-entry diagonal operation',
              'Norm preserved: |i|² = 1.00',
            ],
            outputStateLatex:
              '[|\\psi_2\\rangle]_X = \\begin{bmatrix} 0 \\\\ i \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0 + |i|^2 + 0 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd13t3-l1', label: 'X-Coords Input', latex: '[0, 1, 0, 0]^T', role: 'input' },
              { tokenId: 'd13t3-l2', label: 'Phased X-Coords', latex: '[0, i, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — X-Basis Subspace Rotation U₃ Mixing |+-⟩_X and |-+⟩_X',
            gateName: 'X-Subspace Mixer U₃',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0.6 & -0.8 & 0 \\\\ 0 & 0.8 & 0.6 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '[|\\psi_3\\rangle]_X = U_3[|\\psi_2\\rangle]_X,\\quad (\\psi_3)_j = \\sum_{k=0}^{3} (U_3)_{j,k}\\,\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (1)(0) = 0',
              '\\psi_{3,1} = (0.6)(i) + (-0.8)(0) = 0.6i',
              '\\psi_{3,2} = (0.8)(i) + (0.6)(0) = 0.8i',
              '\\psi_{3,3} = (1)(0) = 0',
            ],
            arithmeticBreakdown: [
              'Creates an exact X-basis superposition 0.6i|+-⟩_X + 0.8i|-+⟩_X',
              'Norm check: |0.6i|² + |0.8i|² = 0.36 + 0.64 = 1.00',
            ],
            outputStateLatex:
              '[|\\psi_3\\rangle]_X = \\begin{bmatrix} 0 \\\\ 0.6i \\\\ 0.8i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '|0.6i|^2 + |0.8i|^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd13t3-l2', label: 'Phased X-Coords', latex: '[0, i, 0, 0]^T', role: 'input' },
              { tokenId: 'd13t3-l3', label: 'Mixed X-Coords', latex: '[0, 0.6i, 0.8i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — X-to-Z Coordinate Conversion via U₄ = P = H ⊗ H',
            gateName: 'Inverse Basis Map P',
            matrixLatex:
              'U_4 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '[|\\psi_4\\rangle]_Z = P[|\\psi_3\\rangle]_X,\\quad (\\psi_4)_j = \\sum_{k=0}^{3} (U_4)_{j,k}\\,\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5(0 + 0.6i + 0.8i + 0) = 0.5(1.4i) = 0.7i',
              '\\psi_{4,1} = 0.5(0 - 0.6i + 0.8i - 0) = 0.5(0.2i) = 0.1i',
              '\\psi_{4,2} = 0.5(0 + 0.6i - 0.8i - 0) = 0.5(-0.2i) = -0.1i',
              '\\psi_{4,3} = 0.5(0 - 0.6i - 0.8i + 0) = 0.5(-1.4i) = -0.7i',
            ],
            arithmeticBreakdown: [
              'Transforms X-basis coordinates [0, 0.6i, 0.8i, 0]ᵀ into Z-basis coordinates [0.7i, 0.1i, -0.1i, -0.7i]ᵀ',
              'Born probabilities in Z-basis: 0.49 + 0.01 + 0.01 + 0.49 = 1.00 (98% even-parity weight!)',
            ],
            outputStateLatex:
              '[|\\psi_4\\rangle]_Z = \\begin{bmatrix} 0.7i \\\\ 0.1i \\\\ -0.1i \\\\ -0.7i \\end{bmatrix}',
            probabilityVerificationLatex:
              '|0.7i|^2 + |0.1i|^2 + |-0.1i|^2 + |-0.7i|^2 = 0.49 + 0.01 + 0.01 + 0.49 = 1.00',
            traceTokens: [
              { tokenId: 'd13t3-meas', label: 'Return Map P = H⊗H', latex: 'P', role: 'operator' },
              { tokenId: 'd13t3-l4', label: 'Final Z-Coords |ψ₄⟩_Z', latex: '[0.7i, 0.1i, -0.1i, -0.7i]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '[|\\psi_4\\rangle]_Z = P\\,U_3 U_2 P^{-1}[|\\psi_0\\rangle]_Z = [0.7i,\\, 0.1i,\\, -0.1i,\\, -0.7i]^T',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0_Z = Statevector([0.5, -0.5, 0.5, -0.5])
P = Operator(0.5 * np.array([[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]]))
U2 = Operator(np.diag([1, 1j, -1, -1j]))
U3 = Operator([[1,0,0,0],[0,0.6,-0.8,0],[0,0.8,0.6,0],[0,0,0,1]])

psi1_X = psi0_Z.evolve(P.adjoint())
psi2_X = psi1_X.evolve(U2)
psi3_X = psi2_X.evolve(U3)
psi4_Z = psi3_X.evolve(P)

print("Layer 1 (X-basis):", np.round(psi1_X.data, 4))
print("Layer 2 (X-basis):", np.round(psi2_X.data, 4))
print("Layer 3 (X-basis):", np.round(psi3_X.data, 4))
print("Layer 4 (Z-basis):", np.round(psi4_Z.data, 4))
print("Z-Probabilities:", np.round(psi4_Z.probabilities(), 4))`,
        expectedOutput: `Layer 1 (X-basis): [0.+0.j 1.+0.j 0.+0.j 0.+0.j]
Layer 2 (X-basis): [0.+0.j 0.+1.j 0.+0.j 0.+0.j]
Layer 3 (X-basis): [0.+0.j  0.+0.6j 0.+0.8j 0.+0.j ]
Layer 4 (Z-basis): [0.+0.7j 0.+0.1j 0.-0.1j 0.-0.7j]
Z-Probabilities: [0.49 0.01 0.01 0.49]`,
      },
      useCase: {
        title: 'Basis Rotation Pre-Measurement Circuits in Qiskit EstimatorV2 & PennyLane',
        libraryMapping:
          'When evaluating ⟨ψ|X⊗X|ψ⟩, Qiskit `EstimatorV2` automatically appends the inverse transition matrix `P† = H ⊗ H` to the circuit before computational Z-readout so classical bitstring parities recover X-basis expectations.',
        algorithmicRole:
          'Essential for Quantum State Tomography (measuring in Z, X, and Y bases), QKD (BB84 switching between Z and X bases), and Bell-basis teleportation decoding.',
        classicalAnalogy:
          'Equivalent to transforming a time-domain signal into frequency coordinates via an orthogonal DCT/DFT matrix, applying a diagonal frequency filter, and inverting back to time coordinates.',
      },
      recap: [
        'Columns of transition matrix P are the new basis kets expressed in standard Z-coordinates.',
        'Coordinate conversion satisfies [v]_B = P⁻¹[v]_Z and [v]_Z = P[v]_B.',
        'For orthonormal quantum bases, P is unitary so P⁻¹ = P†.',
        'Measuring in any basis B is physically implemented by applying P† followed by Z-basis measurement.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption: 'Z-Basis vs. X-Basis Coordinate Representation & Hadamard Axis Interchange on the Bloch Sphere',
      },
    },
    {
      id: 'd13-t4',
      dayNumber: 13,
      topicNumber: 4,
      title: 'Similar Matrices & Basis-Invariant Quantities',
      subtitle:
        'Similarity equivalence B = P⁻¹AP, unitary conjugation U†AU, and basis-invariant physical quantities: Trace, Determinant, Rank, and Eigenvalues',
      definition: {
        intuition:
          'Two square matrices A and B are called similar (written A ~ B) if there exists an invertible matrix P such that B = P⁻¹AP. Geometrically, A and B represent the EXACT SAME linear transformation viewed from two different coordinate bases! Consequently, every intrinsic physical quantity of the operator—its trace Tr(A), determinant det(A), rank, characteristic polynomial, and eigenvalues—must be identical for A and B.',
        formalLatex:
          'B = P^{-1} A P \\implies \\operatorname{Tr}(B) = \\operatorname{Tr}(A),\\quad \\det(B) = \\det(A),\\quad \\operatorname{rank}(B) = \\operatorname{rank}(A),\\quad \\sigma(B) = \\sigma(A)',
        keyTerms: [
          {
            term: 'Similarity Conjugation B = P⁻¹AP',
            traceId: 'd13t4-sim',
            description:
              'Converts input to old basis (P), applies operator A, then converts output back to new basis (P⁻¹).',
          },
          {
            term: 'Unitary Equivalence B = U†AU',
            traceId: 'd13t4-ueq',
            description:
              'Quantum physics specialization where P = U is unitary, preserving inner products, Hermiticity, and eigenvalues.',
          },
          {
            term: 'Basis-Invariant Spectrum & Trace/Det',
            traceId: 'd13t4-inv',
            description:
              'Observable physical measurement outcomes (eigenvalues) and energy sums (trace) cannot depend on the coordinate frame.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Circuit identities in quantum compilers are powered by unitary similarity! For example, conjugating a Z gate by Hadamard gives HZH = X, conjugating Z ⊗ Z by H ⊗ H gives X ⊗ X, and conjugating CNOT by H ⊗ H reverses the control and target qubits! Because B = U†AU preserves the entire eigenvalue spectrum, any Hamiltonian H is physically equivalent to its diagonalized energy spectrum D = U†HU.',
        quantumDomains: [
          'Quantum Circuit Compilation Identities (HZH = X, (H⊗H)(Z⊗Z)(H⊗H) = X⊗X, CNOT Direction Flip)',
          'Heisenberg Picture Operator Evolution A(t) = U†(t) A(0) U(t)',
          'Clifford Group Conjugation of Pauli Stabilizers in Quantum Error Correction',
        ],
        coreIdentityLatex:
          '(H \\otimes H)(Z \\otimes Z)(H \\otimes H) = X \\otimes X \\implies \\operatorname{Tr} = 0,\\; \\det = +1,\\; \\lambda \\in \\{+1,+1,-1,-1\\}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'B = P^{-1} A P \\implies \\det(B - \\lambda I) = \\det(P^{-1}(A - \\lambda I)P) = \\det(P^{-1})\\det(A - \\lambda I)\\det(P) = \\det(A - \\lambda I)',
        steps: [
          {
            stepNumber: 1,
            title: 'Prove Trace Invariance Under Similarity via Cyclic Trace Property',
            formulaLatex:
              '\\operatorname{Tr}(P^{-1} A P) = \\operatorname{Tr}(A P P^{-1}) = \\operatorname{Tr}(A I) = \\operatorname{Tr}(A)',
            explanation:
              'Cyclic permutation moves P⁻¹ to the right of P where P P⁻¹ cancels to the identity.',
            traceIds: ['d13t4-sim', 'd13t4-inv'],
          },
          {
            stepNumber: 2,
            title: 'Prove Determinant and Characteristic Polynomial Invariance',
            formulaLatex:
              '\\det(P^{-1} A P) = \\det(P)^{-1} \\det(A) \\det(P) = \\det(A)',
            explanation:
              'Because scalar determinants commute, det(P)⁻¹ and det(P) cancel identically.',
            traceIds: ['d13t4-inv'],
          },
          {
            stepNumber: 3,
            title: 'Verify Unitary Similarity (H ⊗ H)(Z ⊗ Z)(H ⊗ H) = X ⊗ X on a Statevector',
            formulaLatex:
              '[(H \\otimes H)(Z \\otimes Z)(H \\otimes H)]|\\psi_0\\rangle = (X \\otimes X)|\\psi_0\\rangle',
            explanation:
              'Three sequential circuit layers P, A, P⁻¹ act identically to the single similar operator B = X ⊗ X.',
            traceIds: ['d13t4-ueq', 'd13t4-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Unitary Similarity Equivalence: Synthesizing X ⊗ X via (H ⊗ H)(Z ⊗ Z)(H ⊗ H) + Phase Alignment',
        scenarioDescription:
          'Starting from the complex entangled state |ψ₀⟩ = 0.6|00⟩ + 0.8i|11⟩ = [0.6, 0, 0, 0.8i]ᵀ, Layers 1, 2, and 3 execute the explicit similarity conjugation P⁻¹ A P = (H ⊗ H)(Z ⊗ Z)(H ⊗ H): Layer 1 applies P = H ⊗ H, Layer 2 applies A = Z ⊗ Z, and Layer 3 applies P⁻¹ = H ⊗ H, proving that the output identically equals (X ⊗ X)|ψ₀⟩ = [0.8i, 0, 0, 0.6]ᵀ. Layer 4 then applies U₄ = diag(-i, 1, 1, 1) to align the phase on |00⟩ cleanly onto the real axis.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0 \\\\ 0.8i \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd13t4-v1',
            symbol: '|\\psi_0\\rangle = [0.6, 0, 0, 0.8i]^T',
            latex: '\\psi_{0,0} = 0.6,\\quad \\psi_{0,3} = 0.8i',
            valueDisplay: 'Complex Entangled Input State',
            tag: 'User-Defined',
            explanation: 'Asymmetric Bell-type state with norm² = 0.36 + 0.64 = 1.00.',
          },
          {
            id: 'd13t4-v2',
            symbol: 'A = Z \\otimes Z,\\; B = X \\otimes X,\\; P = H \\otimes H',
            latex: '\\operatorname{Tr}(A) = \\operatorname{Tr}(B) = 0,\\quad \\det(A) = \\det(B) = +1',
            valueDisplay: 'Similar Pauli-Tensor Operators',
            tag: 'Constant',
            explanation: 'Canonical two-qubit Pauli observables related by Hadamard similarity.',
          },
          {
            id: 'd13t4-v3',
            symbol: '|\\psi_3\\rangle = [0.8i, 0, 0, 0.6]^T = (X \\otimes X)|\\psi_0\\rangle',
            latex: '|\\psi_4\\rangle = [0.8, 0, 0, 0.6]^T,\\quad P(00) = 0.64,\\; P(11) = 0.36',
            valueDisplay: 'Similarity-Verified Output State',
            tag: 'Formula-Defined',
            explanation: 'Confirms bit-flip swap of amplitudes 0.6 and 0.8i solely through Z⊗Z conjugated by H⊗H.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Right Similarity Factor U₁ = P = H ⊗ H',
            gateName: 'Similarity Basis P',
            matrixLatex:
              'U_1 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = P|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\sum_{k=0}^{3} (U_1)_{j,k}\\,\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.5(0.6 + 0 + 0 + 0.8i) = 0.3 + 0.4i',
              '\\psi_{1,1} = 0.5(0.6 + 0 + 0 - 0.8i) = 0.3 - 0.4i',
              '\\psi_{1,2} = 0.5(0.6 + 0 + 0 - 0.8i) = 0.3 - 0.4i',
              '\\psi_{1,3} = 0.5(0.6 + 0 + 0 + 0.8i) = 0.3 + 0.4i',
            ],
            arithmeticBreakdown: [
              'Each component has modulus² = 0.3² + (±0.4)² = 0.09 + 0.16 = 0.25',
              'Sum of probabilities = 4 × 0.25 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.3 + 0.4i \\\\ 0.3 - 0.4i \\\\ 0.3 - 0.4i \\\\ 0.3 + 0.4i \\end{bmatrix}',
            probabilityVerificationLatex: '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd13t4-sim', label: 'Right Factor P', latex: 'H \\otimes H', role: 'operator' },
              { tokenId: 'd13t4-l1', label: 'Transformed |ψ₁⟩', latex: '0.3 \\pm 0.4i', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Core Diagonal Operator U₂ = A = Z ⊗ Z',
            gateName: 'Core Operator Z⊗Z',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = A|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3} (U_2)_{j,k}\\,\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (1)(0.3 + 0.4i) = 0.3 + 0.4i',
              '\\psi_{2,1} = (-1)(0.3 - 0.4i) = -0.3 + 0.4i',
              '\\psi_{2,2} = (-1)(0.3 - 0.4i) = -0.3 + 0.4i',
              '\\psi_{2,3} = (1)(0.3 + 0.4i) = 0.3 + 0.4i',
            ],
            arithmeticBreakdown: [
              'Flips the real signs of rows 1 and 2 while aligning all four imaginary parts to +0.4i',
              'Tr(A) = 1 - 1 - 1 + 1 = 0 and det(A) = (1)(-1)(-1)(1) = +1',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.3 + 0.4i \\\\ -0.3 + 0.4i \\\\ -0.3 + 0.4i \\\\ 0.3 + 0.4i \\end{bmatrix}',
            probabilityVerificationLatex: '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd13t4-l1', label: 'Input |ψ₁⟩', latex: 'P|\\psi_0\\rangle', role: 'input' },
              { tokenId: 'd13t4-l2', label: 'Acted A|ψ₁⟩', latex: '(Z\\otimes Z)P|\\psi_0\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Left Similarity Inverse U₃ = P⁻¹ = H ⊗ H (Completing B = P⁻¹AP)',
            gateName: 'Similarity Inverse P⁻¹',
            matrixLatex:
              'U_3 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = P^{-1}|\\psi_2\\rangle = (P^{-1} A P)|\\psi_0\\rangle,\\quad \\psi_{3,j} = \\sum_{k=0}^{3} (U_3)_{j,k}\\,\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.5[(0.3+0.4i)+(-0.3+0.4i)+(-0.3+0.4i)+(0.3+0.4i)] = 0.5(1.6i) = 0.8i',
              '\\psi_{3,1} = 0.5[(0.3+0.4i)-(-0.3+0.4i)+(-0.3+0.4i)-(0.3+0.4i)] = 0.5(0) = 0',
              '\\psi_{3,2} = 0.5[(0.3+0.4i)+(-0.3+0.4i)-(-0.3+0.4i)-(0.3+0.4i)] = 0.5(0) = 0',
              '\\psi_{3,3} = 0.5[(0.3+0.4i)-(-0.3+0.4i)-(-0.3+0.4i)+(0.3+0.4i)] = 0.5(1.2) = 0.6',
            ],
            arithmeticBreakdown: [
              'Real parts cancel in row 0 while imaginary parts sum to 1.6i × 0.5 = 0.8i',
              'Imaginary parts cancel in row 3 while real parts sum to 1.2 × 0.5 = 0.6 → exact match with (X⊗X)|ψ₀⟩!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.8i \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{bmatrix} = (X \\otimes X)|\\psi_0\\rangle',
            probabilityVerificationLatex: '|0.8i|^2 + 0 + 0 + |0.6|^2 = 0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd13t4-ueq', label: 'Similarity Identity', latex: 'B = P^{-1}AP = X\\otimes X', role: 'operator' },
              { tokenId: 'd13t4-l3', label: 'Equivalent Output |ψ₃⟩', latex: '[0.8i, 0, 0, 0.6]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Relative Phase Alignment Gate U₄ = diag(-i, 1, 1, 1)',
            gateName: 'Phase Aligner U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} -i & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3} (U_4)_{j,k}\\,\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (-i)(0.8i) = -0.8 i^2 = -0.8(-1) = 0.8',
              '\\psi_{4,1} = (1)(0) = 0',
              '\\psi_{4,2} = (1)(0) = 0',
              '\\psi_{4,3} = (1)(0.6) = 0.6',
            ],
            arithmeticBreakdown: [
              'Multiplies 0.8i by -i to rotate it cleanly onto the positive real value +0.8',
              'Final probabilities: P(00) = 0.64, P(11) = 0.36 (exact swap of initial 0.36 and 0.64)',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{bmatrix}',
            probabilityVerificationLatex: '0.8^2 + 0 + 0 + 0.6^2 = 0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd13t4-l3', label: 'Input |ψ₃⟩', latex: '[0.8i, 0, 0, 0.6]^T', role: 'input' },
              { tokenId: 'd13t4-l4', label: 'Aligned |ψ₄⟩', latex: '[0.8, 0, 0, 0.6]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'B = (H\\otimes H)(Z\\otimes Z)(H\\otimes H) = X\\otimes X, \\quad \\operatorname{Tr}(B)=\\operatorname{Tr}(A)=0, \\quad \\det(B)=\\det(A)=+1',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector([0.6, 0.0, 0.0, 0.8j])
P = Operator(0.5 * np.array([[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]]))
A = Operator(np.diag([1, -1, -1, 1]))  # Z tensor Z
U4 = Operator(np.diag([-1j, 1, 1, 1]))

B_sim = P.adjoint().compose(A).compose(P).data
print("Tr(A), Tr(B):", np.trace(A.data).real, np.trace(B_sim).real)
print("det(A), det(B):", round(np.linalg.det(A.data).real, 4), round(np.linalg.det(B_sim).real, 4))

psi1 = psi0.evolve(P)
psi2 = psi1.evolve(A)
psi3 = psi2.evolve(P.adjoint())
psi4 = psi3.evolve(U4)

print("Layer 1:", np.round(psi1.data, 4))
print("Layer 2:", np.round(psi2.data, 4))
print("Layer 3:", np.round(psi3.data, 4))
print("Layer 4:", np.round(psi4.data, 4))`,
        expectedOutput: `Tr(A), Tr(B): 0.0 0.0
det(A), det(B): 1.0 1.0
Layer 1: [0.3+0.4j 0.3-0.4j 0.3-0.4j 0.3+0.4j]
Layer 2: [ 0.3+0.4j -0.3+0.4j -0.3+0.4j  0.3+0.4j]
Layer 3: [0. +0.8j 0. +0.j  0. +0.j  0.6+0.j ]
Layer 4: [0.8+0.j 0. +0.j 0. +0.j 0.6+0.j]`,
      },
      useCase: {
        title: 'Clifford Conjugation & Transpiler Gate Optimization in Qiskit / Stim',
        libraryMapping:
          'Qiskit transpiler passes (`CommutativeCancellation`, `Optimize1qGates`) and Stim’s stabilizer simulator propagate Pauli operators through Clifford gates strictly using unitary similarity P′ = C P C†.',
        algorithmicRole:
          'Allows replacing hardware-expensive X⊗X interactions with native CZ / ZZ interactions wrapped in single-qubit Hadamards without changing any physical eigenvalues.',
        classicalAnalogy:
          'Just like changing a 3D physics simulation from Cartesian to rotated principal-axis coordinates leaves total kinetic energy and determinant volume completely invariant.',
      },
      recap: [
        'Two matrices are similar (B = P⁻¹AP) iff they represent the same linear operator in different bases.',
        'Trace, determinant, rank, characteristic polynomial, and eigenvalues are strictly invariant under similarity.',
        'In quantum computing, unitary equivalence B = U†AU also preserves Hermiticity and inner products.',
        'Conjugating Z ⊗ Z by H ⊗ H produces X ⊗ X, illustrating how hardware gates are synthesized via similarity.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Unitary Conjugation Axis Swap (Z⊗Z ↔ X⊗X) & Invariant Spectral Sphere',
      },
    },
  ],
};
