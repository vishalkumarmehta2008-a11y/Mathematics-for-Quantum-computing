import { DayModule } from '../types/syllabus';

export const day21Module: DayModule = {
  dayNumber: 21,
  phaseTitle: 'Phase 3: Advanced Linear Algebra & Hilbert Spaces (Days 17–24)',
  dayTheme:
    'Tensor Products of Vectors, Kronecker Block Matrices, Composite Multi-Qubit Hilbert Spaces ℋ_A ⊗ ℋ_B & Separable vs. Entangled Bell States',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 20 Verified): Audited all 4 topics of Day 20 (Spectral Decomposition Theorem for Normal Operators, Functions of Operators f(A), Matrix Exponential e^A & Pauli Rotations, and Baker-Campbell-Hausdorff Formula) against all 7 mandatory sections, 4×4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit/SciPy output match. 100% compliant.',
  topics: [
    {
      id: 'd21-t1',
      dayNumber: 21,
      topicNumber: 1,
      title: 'Tensor Product (⊗) of Vectors & Vector Spaces',
      subtitle:
        'Bilinear construction |a⟩ ⊗ |b⟩ ∈ ℂ² ⊗ ℂ² ≅ ℂ⁴, exponential dimension scaling dim(V⊗W) = dim(V)·dim(W), and inner-product factorization ⟨a₁⊗b₁|a₂⊗b₂⟩ = ⟨a₁|a₂⟩⟨b₁|b₂⟩',
      definition: {
        intuition:
          'When two independent classical computers combine, their state counts add—or rather their bit-strings concatenate; in quantum mechanics, combining two Hilbert spaces ℋ_A (dimension d_A) and ℋ_B (dimension d_B) forms their Tensor Product ℋ_A ⊗ ℋ_B of dimension d_A × d_B! For two single-qubit kets |a⟩ = [a₀, a₁]ᵀ and |b⟩ = [b₀, b₁]ᵀ, the tensor product |a⟩ ⊗ |b⟩ = [a₀b₀, a₀b₁, a₁b₀, a₁b₁]ᵀ stacks scaled copies of |b⟩ into a 4-dimensional column vector—and adding n qubits multiplies the dimension exponentially to 2ⁿ!',
        formalLatex:
          '|a\\rangle \\otimes |b\\rangle = \\begin{bmatrix}a_0\\\\a_1\\end{bmatrix} \\otimes \\begin{bmatrix}b_0\\\\b_1\\end{bmatrix} = \\begin{bmatrix}a_0 b_0 \\\\ a_0 b_1 \\\\ a_1 b_0 \\\\ a_1 b_1\\end{bmatrix} \\in \\mathbb{C}^4, \\qquad \\langle a_1\\otimes b_1 | a_2\\otimes b_2\\rangle = \\langle a_1|a_2\\rangle\\langle b_1|b_2\\rangle',
        keyTerms: [
          {
            term: 'Exponential Dimension Scaling dim((ℂ²)⊗ⁿ) = 2ⁿ',
            traceId: 'd21t1-dim',
            description:
              'Each new qubit doubles the statevector size: 10 qubits → 1,024 amplitudes, 50 qubits → 1.12 × 10¹⁵ complex amplitudes!',
          },
          {
            term: 'Bilinearity & Scalar Floating (c|a⟩)⊗|b⟩ = |a⟩⊗(c|b⟩) = c(|a⟩⊗|b⟩)',
            traceId: 'd21t1-bilin',
            description:
              'Complex phases and scalar factors slide freely across the ⊗ symbol—why global phase belongs to the composite system.',
          },
          {
            term: 'Factorable Inner Product & Norm ‖a⊗b‖ = ‖a‖·‖b‖',
            traceId: 'd21t1-norm',
            description:
              'The tensor product of two unit-norm qubit states automatically has unit norm 1 × 1 = 1 in ℂ⁴!',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Postulate 4 of Quantum Mechanics states that the state space of a composite system is the tensor product ℋ_AB = ℋ_A ⊗ ℋ_B of its subsystems. Tensor products explain BOTH why quantum computers possess exponential Hilbert-space capacity (2ⁿ dimensions with just n physical qubits) AND why local gates (U_A ⊗ U_B) always keep product states separable—meaning genuine multi-qubit entanglement requires non-factorizable gates like CNOT or CZ!',
        quantumDomains: [
          'Postulate 4: Composite Register Initialization |q₀⟩ ⊗ |q₁⟩ ⊗ ⋯ ⊗ |q_{n-1}⟩',
          'Tensor Network & Matrix Product State (MPS) Compression of Weakly Entangled States',
          'Local Unitary Evolution Preserving Product Structure (U_A⊗U_B)(|a⟩⊗|b⟩) = (U_A|a⟩)⊗(U_B|b⟩)',
        ],
        coreIdentityLatex:
          '\\begin{bmatrix}0.6\\\\0.8i\\end{bmatrix} \\otimes \\begin{bmatrix}0.8\\\\-0.6\\end{bmatrix} = \\begin{bmatrix}0.48\\\\-0.36\\\\0.64i\\\\-0.48i\\end{bmatrix}, \\qquad \\det\\!\\begin{bmatrix}0.48 & -0.36\\\\0.64i & -0.48i\\end{bmatrix} = 0',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '(U_A \\otimes U_B)(|a\\rangle \\otimes |b\\rangle) = (U_A|a\\rangle) \\otimes (U_B|b\\rangle)',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Tensor Product |ψ₀⟩ = [0.6, 0.8i]ᵀ ⊗ [0.8, −0.6]ᵀ Entry-by-Entry',
            formulaLatex:
              '\\psi_{0,0} = (0.6)(0.8)=0.48,\\; \\psi_{0,1}=(0.6)(-0.6)=-0.36,\\; \\psi_{0,2}=(0.8i)(0.8)=0.64i,\\; \\psi_{0,3}=(0.8i)(-0.6)=-0.48i',
            explanation:
              'Check norm factorization: ‖a‖² = 0.36+0.64 = 1, ‖b‖² = 0.64+0.36 = 1, and ‖a⊗b‖² = 0.2304+0.1296+0.4096+0.2304 = 1.0000!',
            traceIds: ['d21t1-dim', 'd21t1-norm'],
          },
          {
            stepNumber: 2,
            title: 'Apply Local Phase & Reset Gates Separately on Each Tensor Factor',
            formulaLatex:
              '(S^\\dagger \\otimes R_y(\\theta))(|a\\rangle \\otimes |b\\rangle) = (S^\\dagger|a\\rangle) \\otimes (R_y(\\theta)|b\\rangle) = \\begin{bmatrix}0.6\\\\0.8\\end{bmatrix} \\otimes \\begin{bmatrix}1\\\\0\\end{bmatrix}',
            explanation:
              'Layers 1 and 2 independently strip the complex phase from Qubit A and rotate Qubit B cleanly onto |0⟩.',
            traceIds: ['d21t1-bilin', 'd21t1-l2'],
          },
          {
            stepNumber: 3,
            title: 'Verify Product Invariance Across All 4 Local Layers via 2×2 Determinant Zero',
            formulaLatex:
              '|\\psi_4\\rangle = (0.96|0\\rangle + 0.28|1\\rangle) \\otimes |1\\rangle = [0, 0.96, 0, 0.28]^T \\implies c_{00}c_{11} - c_{01}c_{10} = 0',
            explanation:
              'Every product-gate layer preserves exact tensor-product factorization |a_m⟩ ⊗ |b_m⟩.',
            traceIds: ['d21t1-norm', 'd21t1-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Tensor-Product State Evolution: Tracking Factorized Local Gates on |ψ₀⟩ = [0.6, 0.8i]ᵀ ⊗ [0.8, −0.6]ᵀ',
        scenarioDescription:
          'Start with the explicit tensor product |ψ₀⟩ = |a₀⟩ ⊗ |b₀⟩ = [0.6, 0.8i]ᵀ ⊗ [0.8, −0.6]ᵀ = [0.48, −0.36, 0.64i, −0.48i]ᵀ. Apply four sequential local tensor-product gates: Layer 1 U₁ = S† ⊗ I₂ (strips imaginary phase from Qubit A); Layer 2 U₂ = I₂ ⊗ R_y(θ) (resets Qubit B to |0⟩); Layer 3 U₃ = I₂ ⊗ X (flips Qubit B to |1⟩); and Layer 4 U₄ = R_y(−θ) ⊗ I₂ (rotates Qubit A to 0.96|0⟩ + 0.28|1⟩), verifying the factorized identity (U_A⊗U_B)(|a⟩⊗|b⟩) = (U_A|a⟩)⊗(U_B|b⟩) at every layer.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix}0.6\\\\0.8i\\end{bmatrix} \\otimes \\begin{bmatrix}0.8\\\\-0.6\\end{bmatrix} = \\begin{bmatrix} 0.48 \\\\ -0.36 \\\\ 0.64i \\\\ -0.48i \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd21t1-v1',
            symbol: '|a_0\\rangle = [0.6, 0.8i]^T,\\; |b_0\\rangle = [0.8, -0.6]^T',
            latex: '\\||a_0\\rangle\\|_2 = 1.0,\\quad \\||b_0\\rangle\\|_2 = 1.0',
            valueDisplay: 'Initial Single-Qubit Factor States',
            tag: 'User-Defined',
            explanation: 'Complex Qubit A combined with real Qubit B yields a 4-component composite vector.',
          },
          {
            id: 'd21t1-v2',
            symbol: '(U_A\\otimes U_B)(|a\\rangle\\otimes|b\\rangle) = (U_A|a\\rangle)\\otimes(U_B|b\\rangle)',
            latex: '\\|a\\otimes b\\|_2 = \\|a\\|_2 \\cdot \\|b\\|_2',
            valueDisplay: 'Tensor Bilinearity & Factorization Law',
            tag: 'Constant',
            explanation: 'Allows 2×2 subsystem calculations to predict the exact 4×1 composite output.',
          },
          {
            id: 'd21t1-v3',
            symbol: '|\\psi_4\\rangle = [0,\\, 0.96,\\, 0,\\, 0.28]^T = (0.96|0\\rangle + 0.28|1\\rangle)\\otimes|1\\rangle',
            latex: 'P_4(01) = 0.9216,\\quad P_4(11) = 0.0784',
            valueDisplay: 'Final Factorized Composite State',
            tag: 'Formula-Defined',
            explanation: 'Exact unit-norm tensor product verified both by 4×4 matrix algebra and 2×2 factor algebra.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Local Phase Unwind U₁ = S† ⊗ I₂ Removing Imaginary Unit From Factor A',
            gateName: 'S† ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -i & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (S^\\dagger\\otimes I_2)(|a_0\\rangle\\otimes|b_0\\rangle) = (S^\\dagger|a_0\\rangle)\\otimes|b_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.48,\\quad \\psi_{1,1} = -0.36,\\quad \\psi_{1,2} = (-i)(0.64i) = +0.64,\\quad \\psi_{1,3} = (-i)(-0.48i) = -0.48',
              '\\text{Factor check: } [0.6, 0.8]^T \\otimes [0.8, -0.6]^T = [0.48, -0.36, 0.64, -0.48]^T',
            ],
            arithmeticBreakdown: [
              'Both 4×4 multiplication and 2×2 factor product agree identically to every digit!',
              'Norm check: 0.2304 + 0.1296 + 0.4096 + 0.2304 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.48 \\\\ -0.36 \\\\ 0.64 \\\\ -0.48 \\end{bmatrix} = \\begin{bmatrix}0.6\\\\0.8\\end{bmatrix}\\otimes\\begin{bmatrix}0.8\\\\-0.6\\end{bmatrix}',
            probabilityVerificationLatex: '0.2304 + 0.1296 + 0.4096 + 0.2304 = 1.0000',
            traceTokens: [
              { tokenId: 'd21t1-bilin', label: '(S†|a₀⟩) ⊗ |b₀⟩', latex: '[0.6,0.8]^T\\otimes[0.8,-0.6]^T', role: 'intermediate' },
              { tokenId: 'd21t1-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0.48, -0.36, 0.64, -0.48]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Local Qubit-B Reset U₂ = I₂ ⊗ R_y(θ) Collapsing Factor B Onto |0⟩',
            gateName: 'I₂ ⊗ R_y(73.74°)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & -0.6 \\\\ 0 & 0 & 0.6 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (I_2\\otimes R_y(\\theta))|\\psi_1\\rangle = |a_1\\rangle \\otimes (R_y(\\theta)|b_0\\rangle)',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.8(0.48) - 0.6(-0.36) = 0.384 + 0.216 = 0.60,\\quad \\psi_{2,1} = 0.6(0.48) + 0.8(-0.36) = 0',
              '\\psi_{2,2} = 0.8(0.64) - 0.6(-0.48) = 0.512 + 0.288 = 0.80,\\quad \\psi_{2,3} = 0.6(0.64) + 0.8(-0.48) = 0',
            ],
            arithmeticBreakdown: [
              'Factor B resets cleanly: R_y[0.8, −0.6]ᵀ = [1, 0]ᵀ = |0⟩, leaving Qubit A completely untouched!',
              'Norm check: 0.36 + 0.64 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{bmatrix} = \\begin{bmatrix}0.6\\\\0.8\\end{bmatrix}\\otimes|0\\rangle',
            probabilityVerificationLatex: '0.6^2 + 0 + 0.8^2 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd21t1-l1', label: 'Input |ψ₁⟩', latex: '[0.48,-0.36,0.64,-0.48]^T', role: 'input' },
              { tokenId: 'd21t1-l2', label: 'Layer 2 |ψ₂⟩', latex: '[0.6, 0, 0.8, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Local Bit-Flip U₃ = I₂ ⊗ X Shifting Factor B From |0⟩ to |1⟩',
            gateName: 'I₂ ⊗ X',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (I_2\\otimes X)|\\psi_2\\rangle = |a_1\\rangle \\otimes (X|0\\rangle)',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0,\\quad \\psi_{3,1} = 0.6,\\quad \\psi_{3,2} = 0,\\quad \\psi_{3,3} = 0.8',
            ],
            arithmeticBreakdown: [
              'Moves all probability into the Qubit-B = |1⟩ odd-index slots (|01⟩ and |11⟩)',
              'Norm check: 0.36 + 0.64 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ 0.6 \\\\ 0 \\\\ 0.8 \\end{bmatrix} = \\begin{bmatrix}0.6\\\\0.8\\end{bmatrix}\\otimes|1\\rangle',
            probabilityVerificationLatex: '0 + 0.6^2 + 0 + 0.8^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd21t1-l2', label: 'Input |ψ₂⟩', latex: '[0.6, 0, 0.8, 0]^T', role: 'input' },
              { tokenId: 'd21t1-l3', label: 'Layer 3 |ψ₃⟩', latex: '[0, 0.6, 0, 0.8]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Local Qubit-A Rotation U₄ = R_y(−θ) ⊗ I₂ Producing Final Product State',
            gateName: 'R_y(−73.74°) ⊗ I₂',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0.8 & 0 & 0.6 & 0 \\\\ 0 & 0.8 & 0 & 0.6 \\\\ -0.6 & 0 & 0.8 & 0 \\\\ 0 & -0.6 & 0 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (R_y(-\\theta)\\otimes I_2)|\\psi_3\\rangle = (R_y(-\\theta)|a_1\\rangle)\\otimes|1\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,1} = 0.8(0.6) + 0.6(0.8) = 0.48 + 0.48 = 0.96',
              '\\psi_{4,3} = -0.6(0.6) + 0.8(0.8) = -0.36 + 0.64 = 0.28',
            ],
            arithmeticBreakdown: [
              'Factor A evolves to 0.96|0⟩ + 0.28|1⟩ while Factor B stays locked on |1⟩',
              'Final Born probabilities: P(01) = 0.9216, P(11) = 0.0784, Sum = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ 0.96 \\\\ 0 \\\\ 0.28 \\end{bmatrix} = \\begin{bmatrix}0.96\\\\0.28\\end{bmatrix}\\otimes|1\\rangle',
            probabilityVerificationLatex: '0 + 0.96^2 + 0 + 0.28^2 = 0.9216 + 0.0784 = 1.0000',
            traceTokens: [
              { tokenId: 'd21t1-norm', label: 'Factorized Norm 1×1=1', latex: '\\|a_4\\|\\|b_4\\| = 1', role: 'intermediate' },
              { tokenId: 'd21t1-l4', label: 'Layer 4 |ψ₄⟩', latex: '[0, 0.96, 0, 0.28]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_0\\rangle = [0.6, 0.8i]^T\\otimes[0.8, -0.6]^T \\xrightarrow{U_4 U_3 U_2 U_1} |\\psi_4\\rangle = [0.96, 0.28]^T\\otimes|1\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

a0 = np.array([0.6, 0.8j])
b0 = np.array([0.8, -0.6])
psi0 = Statevector(np.kron(a0, b0))

I2 = np.eye(2)
S_dag = np.diag([1, -1j])
Ry = np.array([[0.8, -0.6], [0.6, 0.8]])
X = np.array([[0, 1], [1, 0]])

U1 = Operator(np.kron(S_dag, I2))
U2 = Operator(np.kron(I2, Ry))
U3 = Operator(np.kron(I2, X))
U4 = Operator(np.kron(Ry.T, I2))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Initial |psi0>:", np.round(psi0.data, 4))
print("Layer 2 |psi2>:", np.round(psi2.data.real, 4))
print("Layer 4 |psi4>:", np.round(psi4.data.real, 4))
print("Matches factorized kron:", np.allclose(psi4.data, np.kron([0.96, 0.28], [0, 1])))`,
        expectedOutput: `Initial |psi0>: [ 0.48+0.j   -0.36+0.j    0.  +0.64j  0.  -0.48j]
Layer 2 |psi2>: [0.6 0.  0.8 0. ]
Layer 4 |psi4>: [0.   0.96 0.   0.28]
Matches factorized kron: True`,
      },
      useCase: {
        title: 'Multi-Qubit Register Initialization & Tensor Network Contraction in Qiskit / PennyLane',
        libraryMapping:
          'Qiskit `Statevector.tensor()` and NumPy `np.kron(a, b)` construct product registers directly, while tensor-network simulators (`quimb`, `cotengra`) avoid forming the 2ⁿ vector until entanglement forces contraction.',
        algorithmicRole:
          'Provides the exponential 2ⁿ state-space dimension needed by Shor’s, Grover’s, and quantum chemistry algorithms while using only n physical qubits.',
        classicalAnalogy:
          'Analogous to outer-product feature maps φ(x) ⊗ φ(y) in kernel methods and Kronecker-factored covariance approximations (K-FAC) in deep learning.',
      },
      recap: [
        'The tensor product |a⟩ ⊗ |b⟩ stacks scaled copies of |b⟩ into a vector of dimension d_A × d_B.',
        'Adding n qubits scales Hilbert-space dimension exponentially: dim((ℂ²)⊗ⁿ) = 2ⁿ.',
        'Inner products and norms factor cleanly: ⟨a₁⊗b₁|a₂⊗b₂⟩ = ⟨a₁|a₂⟩⟨b₁|b₂⟩ and ‖a⊗b‖ = ‖a‖·‖b‖.',
        'Local tensor gates (U_A ⊗ U_B) always map separable product states to separable product states.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.5679,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Factorized Local Evolution Preserving Separable Tensor Product Structure |a₄⟩ ⊗ |1⟩',
      },
    },
    {
      id: 'd21-t2',
      dayNumber: 21,
      topicNumber: 2,
      title: 'Kronecker Product of Matrices & Block Matrix Structure',
      subtitle:
        'Block expansion A ⊗ B = [a_{ij} B], mixed-product law (A⊗B)(C⊗D) = (AC)⊗(BD), trace/determinant rules Tr(A⊗B) = Tr(A)Tr(B), and parallel gate compilation',
      definition: {
        intuition:
          'The Kronecker Product A ⊗ B is the concrete matrix representation of a tensor product of operators: replace EVERY single scalar entry a_{ij} of matrix A with the entire scaled block matrix a_{ij}B! For two 2×2 single-qubit gates A and B, A ⊗ B is a 4×4 block matrix representing applying gate A to Qubit 0 and gate B to Qubit 1 IN PARALLEL! Its algebraic superpower is the Mixed-Product Property: (A⊗B)(C⊗D) = (AC)⊗(BD), allowing compilers to fuse parallel gates qubit-by-qubit!',
        formalLatex:
          'A \\otimes B = \\begin{bmatrix}a_{00}B & a_{01}B\\\\a_{10}B & a_{11}B\\end{bmatrix}, \\qquad (A\\otimes B)(C\\otimes D) = (AC)\\otimes(BD), \\qquad \\operatorname{Tr}(A\\otimes B) = \\operatorname{Tr}(A)\\operatorname{Tr}(B)',
        keyTerms: [
          {
            term: 'Block Matrix Structure A ⊗ B = [a_{ij} B]',
            traceId: 'd21t2-block',
            description:
              'Top-left 2×2 block is a₀₀B, top-right is a₀₁B, bottom-left is a₁₀B, bottom-right is a₁₁B.',
          },
          {
            term: 'Mixed-Product Law (A⊗B)(C⊗D) = (AC)⊗(BD)',
            traceId: 'd21t2-mixed',
            description:
              'Multiplies 4×4 parallel layers using tiny 2×2 matrices before ever forming a 4×4 block!',
          },
          {
            term: 'Adjoint, Trace & Determinant Laws',
            traceId: 'd21t2-inv',
            description:
              '(A⊗B)† = A†⊗B† (so tensor of unitaries is unitary!), Tr(A⊗B) = Tr(A)Tr(B), and det(A⊗B) = det(A)^n det(B)^m.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Every time a quantum circuit places single-qubit gates on parallel wires in the same time slice—for instance H on qubit 0 and S on qubit 1—the simulator computes the 4×4 layer unitary as H ⊗ S! Using the Mixed-Product Law, quantum transpilers fuse consecutive single-qubit gates on each wire (`U_2 U_1` on wire 0, `V_2 V_1` on wire 1) into a single minimal U3 pulse per qubit BEFORE executing on hardware.',
        quantumDomains: [
          'Parallel Circuit Layer Matrix Construction U_layer = G₀ ⊗ G₁ ⊗ ⋯ ⊗ G_{n-1}',
          'Single-Qubit Gate Fusion Optimization via (A⊗B)(C⊗D) = (AC)⊗(BD) in Qiskit Transpiler',
          'Computing Multi-Qubit Observable Traces & Determinants Without Expanding 2ⁿ×2ⁿ Matrices',
        ],
        coreIdentityLatex:
          '\\det(A\\otimes B) = \\det(A)^2\\det(B)^2 = (-1)^2(-1)^2 = +1, \\qquad (Z\\otimes S)(A\\otimes Y) = (ZA)\\otimes(SY)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'A = \\begin{bmatrix}0.8 & 0.6\\\\0.6 & -0.8\\end{bmatrix},\\; Y = \\begin{bmatrix}0 & -i\\\\i & 0\\end{bmatrix} \\implies A\\otimes Y = \\begin{bmatrix}0 & -0.8i & 0 & -0.6i\\\\0.8i & 0 & 0.6i & 0\\\\0 & -0.6i & 0 & 0.8i\\\\0.6i & 0 & -0.8i & 0\\end{bmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Assemble 4×4 Block Matrix U₁ = A ⊗ Y Directly From 2×2 Blocks',
            formulaLatex:
              '0.8Y = \\begin{bmatrix}0&-0.8i\\\\0.8i&0\\end{bmatrix},\\quad 0.6Y = \\begin{bmatrix}0&-0.6i\\\\0.6i&0\\end{bmatrix},\\quad -0.8Y = \\begin{bmatrix}0&0.8i\\\\-0.8i&0\\end{bmatrix}',
            explanation:
              'Each scalar of A scales an entire 2×2 copy of Pauli-Y inside the 4×4 matrix.',
            traceIds: ['d21t2-block', 'd21t2-l1'],
          },
          {
            stepNumber: 2,
            title: 'Verify Mixed-Product Gate Fusion (Z⊗S)(A⊗Y) = (ZA) ⊗ (SY)',
            formulaLatex:
              'ZA = \\begin{bmatrix}0.8&0.6\\\\-0.6&0.8\\end{bmatrix},\\quad SY = \\begin{bmatrix}0&-i\\\\-1&0\\end{bmatrix} \\implies (Z\\otimes S)(A\\otimes Y)|01\\rangle = [-0.8i, 0, +0.6i, 0]^T',
            explanation:
              'Fusing on each wire individually matches multiplying the two 4×4 block matrices entry-by-entry!',
            traceIds: ['d21t2-mixed', 'd21t2-l2'],
          },
          {
            stepNumber: 3,
            title: 'Apply Block-Off-Diagonal Gate U₃ = X ⊗ H_rat and Diagonal Gate U₄ = S ⊗ Z',
            formulaLatex:
              'U_3 = X\\otimes\\begin{bmatrix}0.6&0.8\\\\0.8&-0.6\\end{bmatrix} = \\begin{bmatrix}0_2 & H_{\\text{rat}}\\\\H_{\\text{rat}} & 0_2\\end{bmatrix},\\quad U_4 = \\operatorname{diag}(1, -1, i, -i)',
            explanation:
              'Block structure makes visual inspection effortless: X ⊗ H_rat swaps the top 2×1 and bottom 2×1 sub-vectors while rotating each by H_rat!',
            traceIds: ['d21t2-inv', 'd21t2-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Parallel Kronecker Block Circuit: Executing (A⊗Y) → (Z⊗S) → (X⊗H_rat) → (S⊗Z) on |ψ₀⟩ = |01⟩',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |01⟩ = [0, 1, 0, 0]ᵀ, construct four explicit 4×4 Kronecker block matrices and verify both full 4×4 matrix multiplication AND the Mixed-Product shortcut (A₄A₃A₂A₁) ⊗ (B₄B₃B₂B₁): Layer 1 U₁ = A ⊗ Y (with A = [[0.8,0.6],[0.6,−0.8]]); Layer 2 U₂ = Z ⊗ S; Layer 3 U₃ = X ⊗ H_rat (with H_rat = [[0.6,0.8],[0.8,−0.6]]); and Layer 4 U₄ = S ⊗ Z.',
        initialStateLatex:
          '|\\psi_0\\rangle = |01\\rangle = \\begin{bmatrix} 0 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad A = \\begin{bmatrix}0.8 & 0.6\\\\0.6 & -0.8\\end{bmatrix},\\quad H_{\\text{rat}} = \\begin{bmatrix}0.6 & 0.8\\\\0.8 & -0.6\\end{bmatrix}',
        taggedValues: [
          {
            id: 'd21t2-v1',
            symbol: 'U_1 = A\\otimes Y,\\; U_2 = Z\\otimes S,\\; U_3 = X\\otimes H_{\\text{rat}},\\; U_4 = S\\otimes Z',
            latex: '\\operatorname{Tr}(U_1) = 0\\cdot 0 = 0,\\quad \\det(U_1) = (-1)^2(-1)^2 = +1',
            valueDisplay: 'Four Parallel Kronecker Layer Operators',
            tag: 'User-Defined',
            explanation: 'Demonstrates full dense, diagonal, and block-off-diagonal Kronecker structures.',
          },
          {
            id: 'd21t2-v2',
            symbol: '\\prod_{m=4}^{1}(A_m\\otimes B_m) = (A_4 A_3 A_2 A_1)\\otimes(B_4 B_3 B_2 B_1)',
            latex: '(A\\otimes B)^\\dagger = A^\\dagger\\otimes B^\\dagger',
            valueDisplay: 'Mixed-Product & Adjoint Kronecker Theorems',
            tag: 'Constant',
            explanation: 'Allows 4-layer 4×4 parallel circuits to compress into a single 2×2⊗2×2 Kronecker product.',
          },
          {
            id: 'd21t2-v3',
            symbol: '|\\psi_4\\rangle = [0.36i,\\, -0.48i,\\, +0.48,\\, -0.64]^T',
            latex: 'P_4 = [0.1296,\\, 0.2304,\\, 0.2304,\\, 0.4096],\\quad \\sum P_4 = 1.0000',
            valueDisplay: 'Exact 4-Layer Kronecker Block Output',
            tag: 'Formula-Defined',
            explanation: 'Exact match between 4 sequential 4×4 multiplies and fused 2×2⊗2×2 product.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Dense Block Matrix U₁ = A ⊗ Y',
            gateName: 'Kronecker A ⊗ Y',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0 & -0.8i & 0 & -0.6i \\\\ 0.8i & 0 & 0.6i & 0 \\\\ 0 & -0.6i & 0 & 0.8i \\\\ 0.6i & 0 & -0.8i & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (A\\otimes Y)|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\sum_{k=0}^{3}(U_1)_{j,k}\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (-0.8i)(1) = -0.8i,\\quad \\psi_{1,1} = 0,\\quad \\psi_{1,2} = (-0.6i)(1) = -0.6i,\\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Selects column 1 of U₁ cleanly: [−0.8i, 0, −0.6i, 0]ᵀ = [0.8, 0.6]ᵀ ⊗ [−i, 0]ᵀ',
              'Unit norm verified: 0.64 + 0.36 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} -0.8i \\\\ 0 \\\\ -0.6i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '|-0.8i|^2 + |-0.6i|^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd21t2-block', label: 'Block Matrix A ⊗ Y', latex: '[a_{ij} Y]', role: 'operator' },
              { tokenId: 'd21t2-l1', label: 'Layer 1 |ψ₁⟩', latex: '[-0.8i, 0, -0.6i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Diagonal Kronecker Block U₂ = Z ⊗ S',
            gateName: 'Kronecker Z ⊗ S',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (Z\\otimes S)|\\psi_1\\rangle = ((ZA)\\otimes(SY))|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (1)(-0.8i) = -0.8i,\\quad \\psi_{2,1} = 0',
              '\\psi_{2,2} = (-1)(-0.6i) = +0.6i,\\quad \\psi_{2,3} = 0',
            ],
            arithmeticBreakdown: [
              'Top-left block is +S, bottom-right block is −S; negates the |10⟩ amplitude from −0.6i to +0.6i',
              'Norm check: 0.64 + 0.36 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} -0.8i \\\\ 0 \\\\ 0.6i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '|-0.8i|^2 + |0.6i|^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd21t2-mixed', label: '(ZA) ⊗ (SY)', latex: '(Z\\otimes S)(A\\otimes Y)', role: 'intermediate' },
              { tokenId: 'd21t2-l2', label: 'Layer 2 |ψ₂⟩', latex: '[-0.8i, 0, 0.6i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Block-Off-Diagonal Kronecker Matrix U₃ = X ⊗ H_rat',
            gateName: 'Kronecker X ⊗ H_rat',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0 & 0 & 0.6 & 0.8 \\\\ 0 & 0 & 0.8 & -0.6 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0.8 & -0.6 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (X\\otimes H_{\\text{rat}})|\\psi_2\\rangle,\\quad \\psi_{3,j} = \\sum_{k=0}^{3}(U_3)_{j,k}\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (0.6)(0.6i) = 0.36i,\\quad \\psi_{3,1} = (0.8)(0.6i) = 0.48i',
              '\\psi_{3,2} = (0.6)(-0.8i) = -0.48i,\\quad \\psi_{3,3} = (0.8)(-0.8i) = -0.64i',
            ],
            arithmeticBreakdown: [
              'Swaps top and bottom 2-component halves while expanding each into a 3-4-5 superposition',
              'Norm check: 0.1296 + 0.2304 + 0.2304 + 0.4096 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.36i \\\\ 0.48i \\\\ -0.48i \\\\ -0.64i \\end{bmatrix}',
            probabilityVerificationLatex: '0.1296 + 0.2304 + 0.2304 + 0.4096 = 1.0000',
            traceTokens: [
              { tokenId: 'd21t2-l2', label: 'Input |ψ₂⟩', latex: '[-0.8i, 0, 0.6i, 0]^T', role: 'input' },
              { tokenId: 'd21t2-l3', label: 'Layer 3 |ψ₃⟩', latex: '[0.36i, 0.48i, -0.48i, -0.64i]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Diagonal Phase-Parity Kronecker Block U₄ = S ⊗ Z',
            gateName: 'Kronecker S ⊗ Z',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (S\\otimes Z)|\\psi_3\\rangle = \\bigl((SXZA)\\otimes(Z H_{\\text{rat}} SY)\\bigr)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (1)(0.36i) = 0.36i,\\quad \\psi_{4,1} = (-1)(0.48i) = -0.48i',
              '\\psi_{4,2} = (i)(-0.48i) = +0.48,\\quad \\psi_{4,3} = (-i)(-0.64i) = -0.64',
            ],
            arithmeticBreakdown: [
              'Matches single fused 2×2 Kronecker matrix (SXZA) ⊗ (Z H_rat SY) applied to |01⟩ identically!',
              'Final Born distribution: [0.1296, 0.2304, 0.2304, 0.4096], Sum = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.36i \\\\ -0.48i \\\\ 0.48 \\\\ -0.64 \\end{bmatrix}',
            probabilityVerificationLatex: '0.1296 + 0.2304 + 0.2304 + 0.4096 = 1.0000',
            traceTokens: [
              { tokenId: 'd21t2-inv', label: 'Fused (SXZA)⊗(ZH_ratSY)', latex: '\\det = 1,\\; U^\\dagger U = I_4', role: 'intermediate' },
              { tokenId: 'd21t2-l4', label: 'Layer 4 |ψ₄⟩', latex: '[0.36i, -0.48i, 0.48, -0.64]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '(S\\otimes Z)(X\\otimes H_{\\text{rat}})(Z\\otimes S)(A\\otimes Y)|01\\rangle = [0.36i,\\, -0.48i,\\, 0.48,\\, -0.64]^T',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

A = np.array([[0.8, 0.6], [0.6, -0.8]])
H_rat = np.array([[0.6, 0.8], [0.8, -0.6]])
X = np.array([[0, 1], [1, 0]])
Y = np.array([[0, -1j], [1j, 0]])
Z = np.array([[1, 0], [0, -1]])
S = np.diag([1, 1j])

U1 = Operator(np.kron(A, Y))
U2 = Operator(np.kron(Z, S))
U3 = Operator(np.kron(X, H_rat))
U4 = Operator(np.kron(S, Z))

psi0 = Statevector([0, 1, 0, 0])
psi4 = psi0.evolve(U1).evolve(U2).evolve(U3).evolve(U4)

# Mixed-product single-wire fusion verification
U_fused = Operator(np.kron(S @ X @ Z @ A, Z @ H_rat @ S @ Y))
print("Mixed-product fusion exact match:", np.allclose(psi4.data, psi0.evolve(U_fused).data))
print("Layer 4 State:", np.round(psi4.data, 4))
print("Layer 4 Probs:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Mixed-product fusion exact match: True
Layer 4 State: [ 0.  +0.36j  0.  -0.48j  0.48+0.j   -0.64+0.j  ]
Layer 4 Probs: [0.1296 0.2304 0.2304 0.4096]`,
      },
      useCase: {
        title: 'Gate Fusion & Parallel Circuit Compilation in Qiskit Transpiler',
        libraryMapping:
          'Qiskit’s `Optimize1qGatesDecomposition` pass relies directly on the Mixed-Product Kronecker identity `(A⊗B)(C⊗D) = (AC)⊗(BD)` to collapse arbitrary chains of parallel single-qubit gates into one minimal hardware pulse per wire.',
        algorithmicRole:
          'Constructs multi-qubit operator matrices for simulators, evaluates traces of Pauli strings in O(n), and decomposes tensor-product Hamiltonians.',
        classicalAnalogy:
          'Used extensively in 2D separable image filters (2D DCT/FFT = F₁ ⊗ F₂) and Kronecker-structured weight matrices in efficient neural architectures.',
      },
      recap: [
        'Kronecker product A ⊗ B replaces every scalar entry a_{ij} of A with the full block a_{ij}B.',
        'Mixed-Product Law: (A⊗B)(C⊗D) = (AC)⊗(BD) whenever dimensions align.',
        'Key invariants: (A⊗B)† = A†⊗B†, Tr(A⊗B) = Tr(A)Tr(B), and det(A⊗B) = det(A)^n det(B)^m.',
        'Kronecker products of unitary/Hermitian operators remain unitary/Hermitian.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption: 'Parallel Kronecker Block Product Matching Single-Wire Mixed-Product Gate Fusion',
      },
    },
    {
      id: 'd21-t3',
      dayNumber: 21,
      topicNumber: 3,
      title: 'Composite Quantum Systems (ℋ_A ⊗ ℋ_B & Multi-Qubit Bases)',
      subtitle:
        'Computational basis {|00⟩, |01⟩, |10⟩, |11⟩} vs. orthonormal Bell basis {|Φ⁺⟩, |Φ⁻⟩, |Ψ⁺⟩, |Ψ⁻⟩}, big-endian vs. Qiskit little-endian ordering, and basis conversion circuits',
      definition: {
        intuition:
          'Any composite 2-qubit Hilbert space ℋ_AB = ℋ_A ⊗ ℋ_B has dimension 4, so ANY set of 4 mutually orthogonal unit vectors forms a valid complete basis! While hardware measurements natively use the separable Computational Basis {|00⟩, |01⟩, |10⟩, |11⟩}, quantum communication protocols (teleportation, superdense coding, entanglement swapping) operate in the maximally entangled Bell Basis {|Φ⁺⟩, |Φ⁻⟩, |Ψ⁺⟩, |Ψ⁻⟩}—each of which is an exact unitary image of one computational basis state!',
        formalLatex:
          '|\\Phi^\\pm\\rangle = \\frac{|00\\rangle \\pm |11\\rangle}{\\sqrt{2}}, \\qquad |\\Psi^\\pm\\rangle = \\frac{|01\\rangle \\pm |10\\rangle}{\\sqrt{2}}, \\qquad \\sum_{k=1}^{4} |B_k\\rangle\\langle B_k| = I_4',
        keyTerms: [
          {
            term: 'Computational Product Basis {|00⟩, |01⟩, |10⟩, |11⟩}',
            traceId: 'd21t3-comp',
            description:
              'Canonical basis built from |i⟩_A ⊗ |j⟩_B; directly corresponds to classical 2-bit readout strings.',
          },
          {
            term: 'Orthonormal Bell Basis {|Φ⁺⟩, |Φ⁻⟩, |Ψ⁺⟩, |Ψ⁻⟩}',
            traceId: 'd21t3-bell',
            description:
              'Complete basis of 4 mutually orthogonal maximally entangled 2-qubit states (generated by CNOT·(H⊗I)).',
          },
          {
            term: 'Basis Transformation & Singlet State |Ψ⁻⟩',
            traceId: 'd21t3-sing',
            description:
              'The antisymmetric Bell singlet |Ψ⁻⟩ = (|01⟩−|10⟩)/√2 is invariant (up to global phase) under ANY identical rotation U⊗U!',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Switching seamlessly between the separable computational basis and the entangled Bell basis is the engine of Quantum Networking: in **Superdense Coding**, Alice encodes 2 full classical bits into a SINGLE qubit by transforming |Φ⁺⟩ into one of the 4 orthogonal Bell states using only local Pauli gates {I, Z, X, iY}, and Bob decodes all 4 states with 100% certainty by reversing CNOT → H⊗I!',
        quantumDomains: [
          'Quantum Teleportation & Bell-State Measurements (BSM) in ℋ_A ⊗ ℋ_B',
          'Superdense Coding Transmitting 2 Classical Bits via 1 Qubit Using the 4 Bell Basis States',
          'Decoherence-Free Subspaces Using the Rotation-Invariant Singlet |Ψ⁻⟩',
        ],
        coreIdentityLatex:
          '|10\\rangle \\xrightarrow{H\\otimes I_2} \\frac{|00\\rangle - |10\\rangle}{\\sqrt{2}} \\xrightarrow{\\text{CNOT}} |\\Phi^-\\rangle \\xrightarrow{I_2\\otimes X} |\\Psi^-\\rangle \\xrightarrow{H\\otimes I_2} \\frac{-|00\\rangle + |01\\rangle + |10\\rangle + |11\\rangle}{2}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'U_{\\text{Bell}} = \\text{CNOT}_{0\\to 1}(H\\otimes I_2) : \\; |00\\rangle\\mapsto|\\Phi^+\\rangle,\\; |01\\rangle\\mapsto|\\Psi^+\\rangle,\\; |10\\rangle\\mapsto|\\Phi^-\\rangle,\\; |11\\rangle\\mapsto|\\Psi^-\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Mutual Orthogonality of All 4 Bell Basis States in ℋ_A ⊗ ℋ_B',
            formulaLatex:
              '\\langle\\Phi^+|\\Phi^-\\rangle = \\frac{1 - 1}{2} = 0,\\qquad \\langle\\Phi^\\pm|\\Psi^\\pm\\rangle = 0,\\qquad \\langle\\Psi^+|\\Psi^-\\rangle = \\frac{1 - 1}{2} = 0',
            explanation:
              'Because the 4 Bell states are mutually orthogonal and unit-normalized, they span ℋ_A ⊗ ℋ_B just as completely as {|00⟩, |01⟩, |10⟩, |11⟩}!',
            traceIds: ['d21t3-bell', 'd21t3-comp'],
          },
          {
            stepNumber: 2,
            title: 'Generate |Φ⁻⟩ From |10⟩ via Layers 1–2 and Convert to Singlet |Ψ⁻⟩ via Layer 3',
            formulaLatex:
              '(I_2\\otimes X)\\,\\text{CNOT}_{0\\to 1}\\,(H\\otimes I_2)|10\\rangle = (I_2\\otimes X)|\\Phi^-\\rangle = \\frac{|01\\rangle - |10\\rangle}{\\sqrt{2}} = |\\Psi^-\\rangle',
            explanation:
              'A single local X flip on Qubit B converts the even-parity Bell state |Φ⁻⟩ cleanly into the odd-parity singlet |Ψ⁻⟩.',
            traceIds: ['d21t3-sing', 'd21t3-l3'],
          },
          {
            stepNumber: 3,
            title: 'Expand Singlet |Ψ⁻⟩ Into Balanced 4-State Superposition via Layer 4 (H ⊗ I₂)',
            formulaLatex:
              '(H\\otimes I_2)\\frac{|01\\rangle - |10\\rangle}{\\sqrt{2}} = \\frac{(|0\\rangle+|1\\rangle)|1\\rangle - (|0\\rangle-|1\\rangle)|0\\rangle}{2} = \\begin{bmatrix}-0.5\\\\+0.5\\\\+0.5\\\\+0.5\\end{bmatrix}',
            explanation:
              'Every computational basis outcome occurs with exact probability 0.25, while keeping maximal entanglement!',
            traceIds: ['d21t3-bell', 'd21t3-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Composite Basis Pipeline: Transforming |10⟩ → |Φ⁻⟩ → Singlet |Ψ⁻⟩ → Balanced Entangled Superposition [−0.5, 0.5, 0.5, 0.5]ᵀ',
        scenarioDescription:
          'Beginning in computational basis state |ψ₀⟩ = |10⟩ = [0, 0, 1, 0]ᵀ inside ℋ_A ⊗ ℋ_B, evolve through four 4×4 composite basis gates: Layer 1 applies U₁ = H ⊗ I₂; Layer 2 applies U₂ = CNOT₀→₁ to synthesize Bell basis state |Φ⁻⟩ = (|00⟩−|11⟩)/√2; Layer 3 applies local superdense-coding flip U₃ = I₂ ⊗ X to transform |Φ⁻⟩ into the antisymmetric Bell singlet |Ψ⁻⟩ = (|01⟩−|10⟩)/√2; and Layer 4 applies U₄ = H ⊗ I₂ to map the singlet into the exact uniform-probability entangled state [−0.5, 0.5, 0.5, 0.5]ᵀ.',
        initialStateLatex:
          '|\\psi_0\\rangle = |10\\rangle = |1\\rangle_A \\otimes |0\\rangle_B = \\begin{bmatrix} 0 \\\\ 0 \\\\ 1 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd21t3-v1',
            symbol: '|\\psi_0\\rangle = |10\\rangle \\in \\mathcal{H}_A \\otimes \\mathcal{H}_B',
            latex: 'q_A = |1\\rangle,\\quad q_B = |0\\rangle',
            valueDisplay: 'Initial Computational Basis Ket |10⟩',
            tag: 'User-Defined',
            explanation: 'Third computational basis vector, corresponding to Bell state |Φ⁻⟩ under the Bell circuit.',
          },
          {
            id: 'd21t3-v2',
            symbol: '\\frac{1}{\\sqrt{2}} \\approx 0.7071,\\quad \\left(\\frac{1}{\\sqrt{2}}\\right)^2 = 0.5',
            latex: '\\langle\\Phi^-|\\Psi^-\\rangle = 0,\\quad \\sum_{k=1}^4 |B_k\\rangle\\langle B_k| = I_4',
            valueDisplay: 'Hadamard & Bell Basis Orthonormality Constants',
            tag: 'Constant',
            explanation: 'Guarantees exact unitarity of computational-to-Bell basis transformation.',
          },
          {
            id: 'd21t3-v3',
            symbol: '|\\psi_2\\rangle = |\\Phi^-\\rangle,\\; |\\psi_3\\rangle = |\\Psi^-\\rangle,\\; |\\psi_4\\rangle = [-0.5, 0.5, 0.5, 0.5]^T',
            latex: 'P_4 = [0.25,\\, 0.25,\\, 0.25,\\, 0.25]',
            valueDisplay: 'Exact Bell-to-Uniform Entangled Evolution',
            tag: 'Formula-Defined',
            explanation: 'All √2 factors multiply cleanly back into exact ±0.5 rational amplitudes in Layer 4!',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Superposition Gate U₁ = H ⊗ I₂ Mapping |10⟩ → |−⟩ ⊗ |0⟩',
            gateName: 'Hadamard H ⊗ I₂',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (H\\otimes I_2)|10\\rangle = |{-}\\rangle\\otimes|0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = \\frac{1}{\\sqrt{2}}(1) = +\\frac{1}{\\sqrt{2}},\\quad \\psi_{1,1} = 0,\\quad \\psi_{1,2} = \\frac{1}{\\sqrt{2}}(-1) = -\\frac{1}{\\sqrt{2}},\\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Creates equal superposition with relative minus phase on Qubit A while Qubit B remains |0⟩',
              'Norm check: (1/√2)² + (−1/√2)² = 0.5 + 0.5 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 \\\\ 0 \\\\ -1 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.50 + 0 + 0.50 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd21t3-comp', label: 'Computational |10⟩ → |−0⟩', latex: '(H\\otimes I_2)|10\\rangle', role: 'operator' },
              { tokenId: 'd21t3-l1', label: 'Layer 1 |−⟩⊗|0⟩', latex: '[0.7071, 0, -0.7071, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Entangling CNOT₀→₁ Synthesizing Bell Basis State |Φ⁻⟩',
            gateName: 'CNOT₀→₁ Gate U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = \\text{CNOT}_{0\\to 1}|\\psi_1\\rangle = \\frac{|00\\rangle - |11\\rangle}{\\sqrt{2}} = |\\Phi^-\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = +\\frac{1}{\\sqrt{2}},\\quad \\psi_{2,1} = 0,\\quad \\psi_{2,2} = 0,\\quad \\psi_{2,3} = -\\frac{1}{\\sqrt{2}}',
            ],
            arithmeticBreakdown: [
              'Swaps |10⟩ → |11⟩, creating exact orthonormal Bell basis state |Φ⁻⟩',
              'Norm check: 0.50 + 0.50 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = |\\Phi^-\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ -1 \\end{bmatrix}',
            probabilityVerificationLatex: '0.50 + 0 + 0 + 0.50 = 1.00',
            traceTokens: [
              { tokenId: 'd21t3-bell', label: 'Bell State |Φ⁻⟩', latex: '(|00\\rangle - |11\\rangle)/\\sqrt{2}', role: 'output' },
              { tokenId: 'd21t3-l2', label: 'Layer 2 |Φ⁻⟩', latex: '[0.7071, 0, 0, -0.7071]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Superdense-Coding Bit Flip U₃ = I₂ ⊗ X Creating Bell Singlet |Ψ⁻⟩',
            gateName: 'Local Flip I₂ ⊗ X',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (I_2\\otimes X)|\\Phi^-\\rangle = \\frac{|01\\rangle - |10\\rangle}{\\sqrt{2}} = |\\Psi^-\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0,\\quad \\psi_{3,1} = +\\frac{1}{\\sqrt{2}},\\quad \\psi_{3,2} = -\\frac{1}{\\sqrt{2}},\\quad \\psi_{3,3} = 0',
            ],
            arithmeticBreakdown: [
              'Maps |Φ⁻⟩ into orthogonal Bell singlet |Ψ⁻⟩ with ⟨Φ⁻|Ψ⁻⟩ = 0!',
              'Notice perfect anti-correlation: measuring Qubit A as 0 guarantees Qubit B is 1, and vice versa',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = |\\Psi^-\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0 \\\\ 1 \\\\ -1 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0 + 0.50 + 0.50 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd21t3-sing', label: 'Bell Singlet |Ψ⁻⟩', latex: '(|01\\rangle - |10\\rangle)/\\sqrt{2}', role: 'output' },
              { tokenId: 'd21t3-l3', label: 'Layer 3 |Ψ⁻⟩', latex: '[0, 0.7071, -0.7071, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Hadamard Basis Rotation U₄ = H ⊗ I₂ Producing Exact [−0.5, 0.5, 0.5, 0.5]ᵀ',
            gateName: 'Hadamard H ⊗ I₂',
            matrixLatex:
              'U_4 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (H\\otimes I_2)|\\Psi^-\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3}(U_4)_{j,k}\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = \\frac{1}{\\sqrt{2}}(0) + \\frac{1}{\\sqrt{2}}\\left(-\\frac{1}{\\sqrt{2}}\\right) = -0.5,\\quad \\psi_{4,1} = \\frac{1}{\\sqrt{2}}\\left(\\frac{1}{\\sqrt{2}}\\right) = +0.5',
              '\\psi_{4,2} = \\frac{1}{\\sqrt{2}}(0) - \\frac{1}{\\sqrt{2}}\\left(-\\frac{1}{\\sqrt{2}}\\right) = +0.5,\\quad \\psi_{4,3} = \\frac{1}{\\sqrt{2}}\\left(\\frac{1}{\\sqrt{2}}\\right) = +0.5',
            ],
            arithmeticBreakdown: [
              'Two √2 factors multiply cleanly to 1/2 = 0.50 across all four basis states',
              'Check entanglement determinant: c₀₀c₁₁ − c₀₁c₁₀ = (−0.5)(0.5) − (0.5)(0.5) = −0.50 (maximal concurrence 2|−0.50| = 1.00!)',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} -0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex: '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd21t3-bell', label: 'Maximal Entanglement Preserved', latex: '2|c_{00}c_{11}-c_{01}c_{10}| = 1', role: 'intermediate' },
              { tokenId: 'd21t3-l4', label: 'Layer 4 |ψ₄⟩', latex: '[-0.5, 0.5, 0.5, 0.5]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|10\\rangle \\xrightarrow{H\\otimes I} |{-}0\\rangle \\xrightarrow{\\text{CNOT}} |\\Phi^-\\rangle \\xrightarrow{I\\otimes X} |\\Psi^-\\rangle \\xrightarrow{H\\otimes I} [-0.5, 0.5, 0.5, 0.5]^T',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
I2 = np.eye(2)
X = np.array([[0, 1], [1, 0]])
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])

U1 = Operator(np.kron(H, I2))
U2 = Operator(CNOT)
U3 = Operator(np.kron(I2, X))
U4 = U1

psi0 = Statevector([0, 0, 1, 0])
psi2 = psi0.evolve(U1).evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 2 |Phi->:", np.round(psi2.data.real, 4))
print("Layer 3 |Psi->:", np.round(psi3.data.real, 4))
print("<Phi-|Psi->:", round(psi2.inner(psi3).real, 4))
print("Layer 4 State:", np.round(psi4.data.real, 4))
print("Layer 4 Probs:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Layer 2 |Phi->: [ 0.7071  0.      0.     -0.7071]
Layer 3 |Psi->: [ 0.      0.7071 -0.7071  0.    ]
<Phi-|Psi->: 0.0
Layer 4 State: [-0.5  0.5  0.5  0.5]
Layer 4 Probs: [0.25 0.25 0.25 0.25]`,
      },
      useCase: {
        title: 'Superdense Coding & Quantum Teleportation Bell Basis Measurements in Qiskit',
        libraryMapping:
          'Qiskit circuits perform Bell-basis measurements by appending `qc.cx(0, 1); qc.h(0); qc.measure([0, 1], [0, 1])`, mapping the 4 orthogonal Bell states `{|Φ⁺⟩, |Ψ⁺⟩, |Φ⁻⟩, |Ψ⁻⟩}` bijectively onto classical readouts `{"00", "01", "10", "11"}`.',
        algorithmicRole:
          'Provides the multi-qubit measurement basis required for quantum repeaters, teleportation, entanglement swapping, and CHSH Bell-inequality verification.',
        classicalAnalogy:
          'Analogous to orthogonal CDMA spreading codes in wireless telecommunications, where 4 orthogonal waveforms carry distinct messages over the same physical channel.',
      },
      recap: [
        'A 2-qubit composite Hilbert space ℋ_A ⊗ ℋ_B has dimension 4 and admits infinitely many orthonormal bases.',
        'The 4 Bell states {|Φ⁺⟩, |Φ⁻⟩, |Ψ⁺⟩, |Ψ⁻⟩} form a complete maximally entangled orthonormal basis.',
        'Local single-qubit Pauli flips convert any Bell state into any of the other 3 orthogonal Bell states.',
        'Remember Qiskit uses little-endian bit ordering (|q₁ q₀⟩) whereas physics textbooks write big-endian (|q₀ q₁⟩).',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: 3.1416,
        defaultRadius: 1.0,
        caption: 'Bell Basis Synthesis & Singlet Transformation Across Composite ℋ_A ⊗ ℋ_B',
      },
    },
    {
      id: 'd21-t4',
      dayNumber: 21,
      topicNumber: 4,
      title: 'Separable vs. Entangled States (Mathematical Structure of Bell States)',
      subtitle:
        'Algebraic separability criterion det(C) = c₀₀c₁₁ − c₀₁c₁₀ = 0, Concurrence 𝒞(ψ) = 2|det(C)| ∈ [0, 1], local-unitary invariance of entanglement, and entangling/disentangling gates',
      definition: {
        intuition:
          'A pure 2-qubit state |ψ⟩ = c₀₀|00⟩ + c₀₁|01⟩ + c₁₀|10⟩ + c₁₁|11⟩ is SEPARABLE if it can be factored as a single tensor product |a⟩ ⊗ |b⟩; otherwise it is ENTANGLED! How can you tell instantly without guessing? Write the 4 amplitudes as a 2×2 matrix C = [[c₀₀, c₀₁], [c₁₀, c₁₁]] and compute its determinant Δ = c₀₀c₁₁ − c₀₁c₁₀: the state is separable IF AND ONLY IF Δ = 0! Moreover, the Concurrence 𝒞(ψ) = 2|c₀₀c₁₁ − c₀₁c₁₀| ranges from 0 (separable) to 1 (maximally entangled Bell states) and CANNOT be changed by any local gates U_A ⊗ U_B!',
        formalLatex:
          '|\\psi\\rangle \\text{ separable} \\iff \\det\\!\\begin{bmatrix}c_{00} & c_{01}\\\\c_{10} & c_{11}\\end{bmatrix} = c_{00}c_{11} - c_{01}c_{10} = 0, \\qquad \\mathcal{C}(|\\psi\\rangle) = 2|c_{00}c_{11} - c_{01}c_{10}| \\in [0, 1]',
        keyTerms: [
          {
            term: 'Determinant Separability Test Δ = c₀₀c₁₁ − c₀₁c₁₀',
            traceId: 'd21t4-det',
            description:
              'If |ψ⟩ = |a⟩⊗|b⟩, then c₀₀c₁₁ − c₀₁c₁₀ = (a₀b₀)(a₁b₁) − (a₀b₁)(a₁b₀) = 0 identically!',
          },
          {
            term: 'Two-Qubit Concurrence 𝒞(ψ) = 2|Δ| ∈ [0, 1]',
            traceId: 'd21t4-conc',
            description:
              'Exact entanglement measure: 𝒞 = 0 (product state), 0 < 𝒞 < 1 (partially entangled), 𝒞 = 1 (Bell states).',
          },
          {
            term: 'Local-Unitary Invariance of Entanglement',
            traceId: 'd21t4-loc',
            description:
              'Under any local gate U_A ⊗ U_B, C ↦ U_A C U_Bᵀ so |det(C)| multiplies by |det(U_A)||det(U_B)| = 1·1 = 1—entanglement never changes!',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Entanglement is the non-classical resource that makes quantum computers impossible to simulate efficiently on classical machines: a separable n-qubit state needs only 2n complex numbers (linear), whereas an entangled state exploits correlations across all 2ⁿ amplitudes! Understanding that local operations U_A ⊗ U_B leave 𝒞(ψ) strictly invariant explains why every universal quantum computer MUST include at least one non-local 2-qubit entangling gate (CNOT, CZ, or iSWAP).',
        quantumDomains: [
          'Proving Necessity of Non-Local Two-Qubit Gates (CNOT/CZ) for Universal Quantum Computation',
          'Bell-CHSH Inequality Violation (S = 2√2 > 2) Powered by Entangled States (𝒞 > 0)',
          'Quantifying Entanglement Generation in Variational Ansatz Circuits via Concurrence 𝒞',
        ],
        coreIdentityLatex:
          '\\mathcal{C}_0 = 0 \\xrightarrow{R_y\\otimes I_2} \\mathcal{C}_1 = 0 \\xrightarrow{\\text{CNOT}_{0\\to 1}} \\mathcal{C}_2 = 0.96 \\xrightarrow{I_2\\otimes S} \\mathcal{C}_3 = 0.96 \\xrightarrow{\\text{CNOT}_{1\\to 0}} \\mathcal{C}_4 = 0',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'C = \\begin{bmatrix}c_{00} & c_{01}\\\\c_{10} & c_{11}\\end{bmatrix}, \\qquad C \\mapsto U_A C U_B^T \\implies \\mathcal{C}(U_A\\otimes U_B|\\psi\\rangle) = 2|\\det(U_A)\\det(C)\\det(U_B)| = \\mathcal{C}(|\\psi\\rangle)',
        steps: [
          {
            stepNumber: 1,
            title: 'Confirm Local Layer 1 Preserves Zero Concurrence (𝒞 = 0)',
            formulaLatex:
              '|\\psi_1\\rangle = [0.8, 0, 0.6, 0]^T \\implies \\Delta_1 = (0.8)(0) - (0)(0.6) = 0 \\implies \\mathcal{C}_1 = 0.00',
            explanation:
              'Local rotation R_y⊗I₂ creates superposition on Qubit A, yet zero entanglement between A and B.',
            traceIds: ['d21t4-det', 'd21t4-l1'],
          },
          {
            stepNumber: 2,
            title: 'Create Strong Entanglement (𝒞 = 0.96) via Non-Local Layer 2 (CNOT₀→₁)',
            formulaLatex:
              '|\\psi_2\\rangle = [0.8, 0, 0, 0.6]^T \\implies \\Delta_2 = (0.8)(0.6) - (0)(0) = 0.48 \\implies \\mathcal{C}_2 = 2|0.48| = 0.96',
            explanation:
              'Non-zero determinant Δ₂ = 0.48 proves |ψ₂⟩ CANNOT be written as |a⟩⊗|b⟩ for any single-qubit states!',
            traceIds: ['d21t4-conc', 'd21t4-l2'],
          },
          {
            stepNumber: 3,
            title: 'Contrast Local Invariance (Layer 3: 𝒞 = 0.96) vs. Non-Local Disentanglement (Layer 4: 𝒞 = 0)',
            formulaLatex:
              '|\\psi_3\\rangle = [0.8, 0, 0, 0.6i]^T\\;(\\mathcal{C}_3 = 2|0.48i| = 0.96) \\xrightarrow{\\text{CNOT}_{1\\to 0}} |\\psi_4\\rangle = [0.8, 0.6i, 0, 0]^T\\;(\\mathcal{C}_4 = 0)',
            explanation:
              'Local phase gate I⊗S leaves 𝒞 frozen at 0.96, while reversed non-local CNOT₁→₀ cleanly disentangles back to |0⟩ ⊗ (0.8|0⟩ + 0.6i|1⟩)!',
            traceIds: ['d21t4-loc', 'd21t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Entanglement Lifecycle Audit: Tracking Concurrence 𝒞 = 2|c₀₀c₁₁ − c₀₁c₁₀| Through Creation (0 → 0.96), Local Invariance (0.96) & Disentanglement (→ 0)',
        scenarioDescription:
          'Start in separable state |ψ₀⟩ = |00⟩ (𝒞₀ = 0) and track exact entanglement concurrence 𝒞 = 2|c₀₀c₁₁ − c₀₁c₁₀| through four contrasting 4×4 gates: Layer 1 applies local U₁ = R_y(θ) ⊗ I₂ (𝒞₁ = 0, proving local gates cannot create entanglement); Layer 2 applies non-local U₂ = CNOT₀→₁ (driving 𝒞₂ = 0.96); Layer 3 applies local U₃ = I₂ ⊗ S (proving local gates cannot alter entanglement: 𝒞₃ = 0.96); and Layer 4 applies reverse non-local U₄ = CNOT₁→₀, cleanly disentangling the pair back to |0⟩ ⊗ (0.8|0⟩ + 0.6i|1⟩) (𝒞₄ = 0)!',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad \\Delta_0 = 0,\\quad \\mathcal{C}_0 = 0.00',
        taggedValues: [
          {
            id: 'd21t4-v1',
            symbol: '\\cos(\\theta/2)=0.8,\\; \\sin(\\theta/2)=0.6',
            latex: 'U_1 = R_y(\\theta)\\otimes I_2,\\; U_2 = \\text{CNOT}_{0\\to 1},\\; U_3 = I_2\\otimes S,\\; U_4 = \\text{CNOT}_{1\\to 0}',
            valueDisplay: 'Alternating Local & Non-Local Gate Sequence',
            tag: 'User-Defined',
            explanation: 'Directly contrasts local invariance against non-local entanglement creation and destruction.',
          },
          {
            id: 'd21t4-v2',
            symbol: '\\mathcal{C}(|\\psi\\rangle) = 2|c_{00}c_{11} - c_{01}c_{10}|',
            latex: '\\mathcal{C} = 0 \\iff \\text{Separable},\\qquad \\mathcal{C} = 1 \\iff \\text{Bell State}',
            valueDisplay: 'Exact Two-Qubit Concurrence Formula',
            tag: 'Constant',
            explanation: 'Algebraic entanglement invariant under all local SU(2) ⊗ SU(2) operations.',
          },
          {
            id: 'd21t4-v3',
            symbol: '\\mathcal{C}: 0.00 \\to 0.00 \\to 0.96 \\to 0.96 \\to 0.00',
            latex: '|\\psi_4\\rangle = |0\\rangle \\otimes (0.8|0\\rangle + 0.6i|1\\rangle)',
            valueDisplay: 'Complete Entanglement Creation & Disentanglement Arc',
            tag: 'Formula-Defined',
            explanation: 'Confirms both exact concurrence trajectory and final separable product factorization.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Local Rotation U₁ = R_y(θ) ⊗ I₂ (Zero Entanglement Created: 𝒞₁ = 0)',
            gateName: 'Local R_y ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle,\\quad \\mathcal{C}_1 = 2|c_{00}c_{11} - c_{01}c_{10}|',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [0.8, 0, 0.6, 0]^T \\implies C_1 = \\begin{bmatrix}0.8 & 0\\\\0.6 & 0\\end{bmatrix}',
              '\\Delta_1 = (0.8)(0) - (0)(0.6) = 0 \\implies \\mathcal{C}_1 = 0.00',
            ],
            arithmeticBreakdown: [
              'Factors cleanly as (0.8|0⟩ + 0.6|1⟩) ⊗ |0⟩—zero entanglement despite superposition!',
              'Norm check: 0.64 + 0.36 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix}, \\quad \\mathcal{C}_1 = 0.00 \\text{ (Separable)}',
            probabilityVerificationLatex: '0.8^2 + 0.6^2 = 1.00',
            traceTokens: [
              { tokenId: 'd21t4-det', label: 'det(C₁) = 0 (Separable)', latex: '\\mathcal{C}_1 = 0', role: 'intermediate' },
              { tokenId: 'd21t4-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0.8, 0, 0.6, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Non-Local Entangler U₂ = CNOT₀→₁ Jumping Concurrence to 𝒞₂ = 0.96',
            gateName: 'CNOT₀→₁ Gate U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = \\text{CNOT}_{0\\to 1}|\\psi_1\\rangle,\\quad \\mathcal{C}_2 = 2|c_{00}c_{11} - c_{01}c_{10}|',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = [0.8, 0, 0, 0.6]^T \\implies C_2 = \\begin{bmatrix}0.8 & 0\\\\0 & 0.6\\end{bmatrix}',
              '\\Delta_2 = (0.8)(0.6) - (0)(0) = +0.48 \\implies \\mathcal{C}_2 = 2|0.48| = 0.96',
            ],
            arithmeticBreakdown: [
              'Non-zero determinant 0.48 proves |ψ₂⟩ = 0.8|00⟩ + 0.6|11⟩ is genuinely entangled (96% of maximal Bell concurrence!)',
              'Norm check: 0.64 + 0.36 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{bmatrix}, \\quad \\mathcal{C}_2 = 0.96 \\text{ (Entangled)}',
            probabilityVerificationLatex: '0.8^2 + 0.6^2 = 1.00',
            traceTokens: [
              { tokenId: 'd21t4-conc', label: 'Concurrence 𝒞₂ = 0.96', latex: '2|(0.8)(0.6)| = 0.96', role: 'intermediate' },
              { tokenId: 'd21t4-l2', label: 'Entangled |ψ₂⟩', latex: '[0.8, 0, 0, 0.6]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Local Phase Gate U₃ = I₂ ⊗ S Proving Strict Entanglement Invariance (𝒞₃ = 0.96)',
            gateName: 'Local Phase I₂ ⊗ S',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (I_2\\otimes S)|\\psi_2\\rangle,\\quad \\mathcal{C}_3 = 2|\\det(C_3)|',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = [0.8, 0, 0, 0.6i]^T \\implies C_3 = \\begin{bmatrix}0.8 & 0\\\\0 & 0.6i\\end{bmatrix}',
              '\\Delta_3 = (0.8)(0.6i) - 0 = 0.48i \\implies \\mathcal{C}_3 = 2|0.48i| = 0.96',
            ],
            arithmeticBreakdown: [
              'Even though the complex phase changes to +i, |det(I₂)||det(S)| = 1·|i| = 1 leaves concurrence strictly unchanged at 0.96!',
              'Norm check: 0.64 + |0.6i|² = 1.00',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6i \\end{bmatrix}, \\quad \\mathcal{C}_3 = 0.96 \\text{ (Invariant)}',
            probabilityVerificationLatex: '0.8^2 + |0.6i|^2 = 1.00',
            traceTokens: [
              { tokenId: 'd21t4-loc', label: 'Local Invariance 𝒞₃=0.96', latex: '|\\det(S)|=1 \\implies \\mathcal{C}_3=\\mathcal{C}_2', role: 'intermediate' },
              { tokenId: 'd21t4-l3', label: 'Layer 3 |ψ₃⟩', latex: '[0.8, 0, 0, 0.6i]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Reversed Non-Local Gate U₄ = CNOT₁→₀ Disentangling Completely (𝒞₄ = 0)',
            gateName: 'Reversed CNOT₁→₀',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = \\text{CNOT}_{1\\to 0}|\\psi_3\\rangle,\\quad \\mathcal{C}_4 = 2|\\det(C_4)|',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = [0.8, 0.6i, 0, 0]^T \\implies C_4 = \\begin{bmatrix}0.8 & 0.6i\\\\0 & 0\\end{bmatrix}',
              '\\Delta_4 = (0.8)(0) - (0.6i)(0) = 0 \\implies \\mathcal{C}_4 = 0.00',
            ],
            arithmeticBreakdown: [
              'Swaps |11⟩ → |01⟩, cleanly factoring into separable product |0⟩ ⊗ (0.8|0⟩ + 0.6i|1⟩)!',
              'Demonstrates exact quantum disentanglement (uncomputation) used in oracle subroutines',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.8 \\\\ 0.6i \\\\ 0 \\\\ 0 \\end{bmatrix} = |0\\rangle\\otimes(0.8|0\\rangle + 0.6i|1\\rangle), \\quad \\mathcal{C}_4 = 0.00',
            probabilityVerificationLatex: '0.8^2 + |0.6i|^2 = 1.00',
            traceTokens: [
              { tokenId: 'd21t4-det', label: 'Disentangled 𝒞₄ = 0', latex: '\\det(C_4) = 0', role: 'intermediate' },
              { tokenId: 'd21t4-l4', label: 'Separable |ψ₄⟩', latex: '|0\\rangle\\otimes[0.8, 0.6i]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\mathcal{C}(|\\psi_m\\rangle) = 2|\\det(C_m)| : \\quad 0.00 \\xrightarrow{\\text{Local}} 0.00 \\xrightarrow{\\text{CNOT}_{0\\to 1}} 0.96 \\xrightarrow{\\text{Local}} 0.96 \\xrightarrow{\\text{CNOT}_{1\\to 0}} 0.00',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator, concurrence

psi0 = Statevector([1, 0, 0, 0])
U1 = Operator([[0.8,0,-0.6,0],[0,0.8,0,-0.6],[0.6,0,0.8,0],[0,0.6,0,0.8]])
U2 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
U3 = Operator(np.diag([1, 1j, 1, 1j]))
U4 = Operator([[1,0,0,0],[0,0,0,1],[0,0,1,0],[0,1,0,0]])

states = [psi0]
for U in [U1, U2, U3, U4]:
    states.append(states[-1].evolve(U))

det_concs = [round(2 * abs(s.data[0]*s.data[3] - s.data[1]*s.data[2]), 4) for s in states]
qiskit_concs = [round(concurrence(s), 4) for s in states]

print("2|c00*c11 - c01*c10|:", det_concs)
print("Qiskit concurrence():", qiskit_concs)
print("Layer 4 Separable |psi4>:", np.round(states[-1].data, 4))`,
        expectedOutput: `2|c00*c11 - c01*c10|: [0.0, 0.0, 0.96, 0.96, 0.0]
Qiskit concurrence(): [0.0, 0.0, 0.96, 0.96, 0.0]
Layer 4 Separable |psi4>: [0.8+0.j  0. +0.6j 0. +0.j  0. +0.j ]`,
      },
      useCase: {
        title: 'Entanglement Diagnostics & Uncomputation Audits in Qiskit Quantum Info',
        libraryMapping:
          'Qiskit’s `qiskit.quantum_info.concurrence(state)` computes the exact entanglement value `2|c₀₀c₁₁ − c₀₁c₁₀|` for pure 2-qubit states, verifying both entangler fidelity in ansatzes and zero residual ancilla entanglement after uncomputation.',
        algorithmicRole:
          'Separates classically simulable product circuits from genuinely entangled quantum regimes needed for quantum teleportation, QEC, and quantum advantage.',
        classicalAnalogy:
          'Directly parallels checking whether a joint probability matrix P(X, Y) has rank 1 (statistically independent variables P(X,Y) = P(X)P(Y)) versus rank ≥ 2 (correlated variables).',
      },
      recap: [
        'A pure 2-qubit state is separable iff its reshaped 2×2 amplitude matrix C has det(C) = c₀₀c₁₁ − c₀₁c₁₀ = 0.',
        'Concurrence 𝒞 = 2|c₀₀c₁₁ − c₀₁c₁₀| ranges from 0 (separable) to 1 (maximally entangled Bell states).',
        'Local gates U_A ⊗ U_B can NEVER create, destroy, or alter entanglement (𝒞 is strictly local-unitary invariant).',
        'Non-local 2-qubit gates (CNOT, CZ) are essential for both generating entanglement and cleanly uncomputing ancillas.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption: 'Two-Qubit Entanglement Lifecycle: Concurrence 0 → 0 → 0.96 → 0.96 → 0',
      },
    },
  ],
};
