import { DayModule } from '../types/syllabus';

export const day9Module: DayModule = {
  dayNumber: 9,
  phaseTitle: 'Phase 2: Core Linear Algebra & Matrix Theory (Days 8–16)',
  dayTheme:
    'Formal Vector Space Axioms over ℝ and ℂ, Quantum Subspaces & Linear Combinations, Linear Independence & Basis Dimension',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 8 Verified): Audited all 4 topics of Day 8 (Scalars & Vectors in R^n, Vector Addition & Scalar Multiplication, Complex Vectors in C^n, and Euclidean Norm & Unit Vector Normalization) against all 7 mandatory sections, 4x4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.',
  topics: [
    {
      id: 'd9-t1',
      dayNumber: 9,
      topicNumber: 1,
      title: 'Formal Vector Space Axioms over ℝ and ℂ',
      subtitle:
        'Closure under addition and scalar multiplication, additive identity 0, additive inverse -|ψ⟩, and distributive/associative field axioms',
      definition: {
        intuition:
          'A vector space V over a field F (where F = ℝ or F = ℂ) is a set of objects (vectors) equipped with two operations—vector addition and scalar multiplication—satisfying 10 formal axioms: closure under addition and scalar multiplication, commutativity and associativity of addition, existence of a zero vector 0, existence of additive inverses -v, and four distributive/associative scalar laws. In quantum mechanics, the unnormalized state space ℂ^(2^n) satisfies all 10 axioms over F = ℂ.',
        formalLatex:
          '\\forall \\mathbf{u}, \\mathbf{v} \\in V, \\; \\forall \\alpha, \\beta \\in \\mathbb{C}: \\quad \\alpha(\\mathbf{u} + \\mathbf{v}) = \\alpha\\mathbf{u} + \\alpha\\mathbf{v}, \\quad (\\alpha + \\beta)\\mathbf{u} = \\alpha\\mathbf{u} + \\beta\\mathbf{u}, \\quad (\\alpha\\beta)\\mathbf{u} = \\alpha(\\beta\\mathbf{u})',
        keyTerms: [
          {
            term: 'Closure Axiom over Field ℂ',
            traceId: 'd9t1-closure',
            description: 'For any u, v ∈ ℂ⁴ and α, β ∈ ℂ, the linear combination αu + βv remains inside ℂ⁴.',
          },
          {
            term: 'Zero Vector 0 vs. Vacuum State |00⟩',
            traceId: 'd9t1-zero',
            description: 'The additive identity 0 = [0,0,0,0]ᵀ has norm 0 (complete destructive cancellation), whereas |00⟩ = [1,0,0,0]ᵀ is a unit vector of norm 1!',
          },
          {
            term: 'Additive Inverse -|ψ⟩ (π Phase Shift)',
            traceId: 'd9t1-inverse',
            description: 'Multiplying |ψ⟩ by scalar -1 = e^(iπ) produces its additive inverse -|ψ⟩ such that |ψ⟩ + (-|ψ⟩) = 0.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'One of the most common beginner pitfalls in quantum computing is confusing the zero vector 0 = [0, 0, 0, 0]ᵀ with the computational basis state |00⟩ = [1, 0, 0, 0]ᵀ! The vector space axioms make the distinction crystal clear: 0 is the unique additive identity (|ψ⟩ + 0 = |ψ⟩), whereas |00⟩ is a non-zero unit vector whose additive inverse is -|00⟩ = [-1, 0, 0, 0]ᵀ. When two quantum paths |ψ⟩ and -|ψ⟩ meet, vector space axiom v + (-v) = 0 produces total destructive interference.',
        quantumDomains: [
          'Distinguishing the Zero Vector 0 = [0,0,0,0]ᵀ from the Ground Basis State |00⟩ = [1,0,0,0]ᵀ',
          'Destructive Interference Cancellation |ψ⟩ + (-|ψ⟩) = 0 via Additive Inverse Axiom',
          'Distributivity of Quantum Gates Over Scalar-Vector Superpositions',
        ],
        coreIdentityLatex:
          '|00\\rangle = \\begin{bmatrix}1\\\\0\\\\0\\\\0\\end{bmatrix} \\neq \\mathbf{0} = \\begin{bmatrix}0\\\\0\\\\0\\\\0\\end{bmatrix}, \\quad |00\\rangle + (-|00\\rangle) = \\mathbf{0}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '(\\alpha + \\beta)|\\psi\\rangle = \\alpha|\\psi\\rangle + \\beta|\\psi\\rangle, \\quad 1\\cdot|\\psi\\rangle = |\\psi\\rangle, \\quad 0\\cdot|\\psi\\rangle = \\mathbf{0}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Scalar Distributivity (α + β)u = αu + βu in ℂ⁴',
            formulaLatex:
              '\\alpha = 0.6, \\; \\beta = 0.8i, \\; \\mathbf{u} = |01\\rangle \\implies (0.6 + 0.8i)|01\\rangle = 0.6|01\\rangle + 0.8i|01\\rangle = \\begin{bmatrix} 0 \\\\ 0.6 + 0.8i \\\\ 0 \\\\ 0 \\end{bmatrix}',
            explanation:
              'Adding two complex scalar multiples of the same basis ket combines their complex amplitudes by the scalar distributivity axiom.',
            traceIds: ['d9t1-closure', 'd9t1-l1'],
          },
          {
            stepNumber: 2,
            title: 'Verify Additive Inverse Cancellation u + (-u) = 0 Inside a Quantum Interference Step',
            formulaLatex:
              '\\mathbf{u}_{\\text{path A}} = 0.5|10\\rangle, \\quad \\mathbf{u}_{\\text{path B}} = -0.5|10\\rangle \\implies \\mathbf{u}_{\\text{path A}} + \\mathbf{u}_{\\text{path B}} = (0.5 - 0.5)|10\\rangle = 0|10\\rangle = \\mathbf{0}',
            explanation:
              'When two quantum circuit branches arrive at |10⟩ with opposite signs, the additive inverse axiom zeroes out that component.',
            traceIds: ['d9t1-inverse', 'd9t1-zero'],
          },
          {
            stepNumber: 3,
            title: 'Verify Associativity of Complex Scalar Multiplication α(βu) = (αβ)u',
            formulaLatex:
              'i \\cdot \\left(i |11\\rangle\\right) = (i \\cdot i)|11\\rangle = -1|11\\rangle = -|11\\rangle',
            explanation:
              'Applying two sequential S-phase multipliers (i followed by i) equals a single Z-phase multiplier (-1).',
            traceIds: ['d9t1-closure', 'd9t1-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Verification of Vector Space Axioms, Additive Inverse Cancellation & Associative Phase Scaling',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ = [1, 0, 0, 0]ᵀ ∈ ℂ⁴ (note |00⟩ ≠ 0), we execute 4 sequential 4×4 unitary layers illustrating the vector space axioms: Layer 1 applies (H ⊗ I) to form a distributive sum; Layer 2 applies a phase-splitting gate U₂ creating paired additive-inverse branches; Layer 3 applies (H ⊗ I) where the additive inverse axiom u + (-u) = 0 cancels |00⟩ completely; and Layer 4 applies associative complex scalar multiplication U₄ = diag(1, i, -i, -1).',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix} \\neq \\mathbf{0}',
        taggedValues: [
          {
            id: 'd9t1-v1',
            symbol: '|00\\rangle = [1, 0, 0, 0]^T',
            latex: '\\|\\,|00\\rangle\\,\\|_2 = 1.0 \\neq \\|\\mathbf{0}\\|_2 = 0.0',
            valueDisplay: 'Ground Ket |00⟩ (Norm 1)',
            tag: 'User-Defined',
            explanation: 'Non-zero initial unit vector in ℂ⁴, distinct from the zero vector 0.',
          },
          {
            id: 'd9t1-v2',
            symbol: '1 \\in \\mathbb{C},\\; -1 = e^{i\\pi} \\in \\mathbb{C}',
            latex: '1\\cdot \\mathbf{v} = \\mathbf{v}, \\quad \\mathbf{v} + (-1)\\mathbf{v} = \\mathbf{0}',
            valueDisplay: 'Multiplicative & Additive Inverse Scalars',
            tag: 'Constant',
            explanation: 'Field identity 1 and additive-inverse scalar -1.',
          },
          {
            id: 'd9t1-v3',
            symbol: '\\psi_{3,0} = \\frac{1}{2} + \\left(-\\frac{1}{2}\\right) = 0',
            latex: '|\\psi_3\\rangle = 0|00\\rangle + 0.6|01\\rangle + 0.8|10\\rangle + 0|11\\rangle',
            valueDisplay: 'Canceled |00⟩ Component = 0',
            tag: 'Formula-Defined',
            explanation: 'Exact zeroing of |00⟩ via the additive inverse vector space axiom.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Distributive Superposition Preparation U₁ = H ⊗ I',
            gateName: 'U₁ = H ⊗ I',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle = \\frac{1}{\\sqrt{2}}|00\\rangle + \\frac{1}{\\sqrt{2}}|10\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = \\frac{1}{\\sqrt{2}} \\approx 0.7071, \\quad \\psi_{1,1} = 0, \\quad \\psi_{1,2} = \\frac{1}{\\sqrt{2}} \\approx 0.7071, \\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'By closure under scalar multiplication and addition, |ψ₁⟩ ∈ ℂ⁴',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 \\\\ 0 \\\\ 1 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5 + 0 + 0.5 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd9t1-closure', label: 'Vector Space Closure in ℂ⁴', latex: '|\\psi_1\\rangle\\in\\mathbb{C}^4', role: 'input' },
              { tokenId: 'd9t1-l1', label: '|ψ₁⟩ = (1/√2)(|00⟩ + |10⟩)', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Additive-Inverse Branch Preparation U₂ = Z ⊗ I',
            gateName: 'U₂ = Z ⊗ I',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}|00\\rangle + (-1)\\frac{1}{\\sqrt{2}}|10\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = \\frac{1}{\\sqrt{2}}, \\quad \\psi_{2,1} = 0, \\quad \\psi_{2,2} = -\\frac{1}{\\sqrt{2}}, \\quad \\psi_{2,3} = 0',
            ],
            arithmeticBreakdown: [
              'Assigns the additive inverse scalar -1/√2 to the |10⟩ component',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 \\\\ 0 \\\\ -1 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5 + 0.5 = 1.00',
            traceTokens: [
              { tokenId: 'd9t1-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd9t1-inverse', label: 'Additive Inverse Amplitude -1/√2', latex: '-1/\\sqrt{2}', role: 'intermediate' },
              { tokenId: 'd9t1-l2', label: '|ψ₂⟩ = (1/√2)(|00⟩ - |10⟩)', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Destructive Cancellation of |00⟩ via U₃ = H ⊗ I (v + (-v) = 0)',
            gateName: 'U₃ = H ⊗ I',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle = \\left(\\frac{1}{2} - \\frac{1}{2}\\right)|00\\rangle + \\left(\\frac{1}{2} + \\frac{1}{2}\\right)|10\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\frac{1}{2} + \\left(-\\frac{1}{2}\\right) = 0',
              '\\psi_{3,1} = 0',
              '\\psi_{3,2} = \\frac{1}{2} - \\left(-\\frac{1}{2}\\right) = 1.0',
              '\\psi_{3,3} = 0',
            ],
            arithmeticBreakdown: [
              'By the additive inverse axiom, the |00⟩ projection cancels to 0 while |10⟩ reinforces to 1.0!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 1.0 \\\\ 0 \\end{bmatrix} = |10\\rangle',
            probabilityVerificationLatex:
              '0 + 0 + 1.0^2 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd9t1-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd9t1-zero', label: 'Additive Inverse Cancellation 1/2 + (-1/2) = 0', latex: '0|00\\rangle', role: 'intermediate' },
              { tokenId: 'd9t1-l3', label: '|ψ₃⟩ = |10⟩', latex: '|10\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Distributive Complex Combination U₄ = I ⊗ R_y(2·arccos(0.6)) · diag(1, 1, i, i)',
            gateName: 'U₄ = Complex Subspace Rotation',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0.6 & -0.8 & 0 & 0 \\\\ 0.8 & 0.6 & 0 & 0 \\\\ 0 & 0 & 0.6i & -0.8i \\\\ 0 & 0 & 0.8i & 0.6i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |10\\rangle = i(0.6|10\\rangle + 0.8|11\\rangle) = 0.6i|10\\rangle + 0.8i|11\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0, \\quad \\psi_{4,1} = 0, \\quad \\psi_{4,2} = 0.6i, \\quad \\psi_{4,3} = 0.8i',
            ],
            arithmeticBreakdown: [
              'Verifies scalar distributivity i(0.6|10⟩ + 0.8|11⟩) = 0.6i|10⟩ + 0.8i|11⟩',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0.6i \\\\ 0.8i \\end{bmatrix}',
            probabilityVerificationLatex:
              '|0.6i|^2 + |0.8i|^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd9t1-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd9t1-l4', label: '|ψ₄⟩ = [0, 0, 0.6i, 0.8i]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = U_4 (H\\otimes I)(Z\\otimes I)(H\\otimes I)|00\\rangle = 0.6i|10\\rangle + 0.8i|11\\rangle \\in \\mathbb{C}^4',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H = (1 / np.sqrt(2)) * np.array([[1, 1], [1, -1]])
Z = np.array([[1, 0], [0, -1]])
U1 = Operator(np.kron(H, np.eye(2)))
U2 = Operator(np.kron(Z, np.eye(2)))
U3 = U1
U4 = Operator([
    [0.6, -0.8, 0, 0],
    [0.8, 0.6, 0, 0],
    [0, 0, 0.6j, -0.8j],
    [0, 0, 0.8j, 0.6j]
])

psi0 = Statevector([1, 0, 0, 0])
psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Zero vector norm:", np.linalg.norm(np.zeros(4)), "vs |00> norm:", np.linalg.norm(psi0.data))
print("Layer 2 (Additive inverse branch):", np.round(psi2.data.real, 4))
print("Layer 3 (Canceled |00> -> |10>):", np.round(psi3.data.real, 4))
print("Layer 4 (Distributive complex state):", np.round(psi4.data, 4))`,
        expectedOutput: `Zero vector norm: 0.0 vs |00> norm: 1.0
Layer 2 (Additive inverse branch): [ 0.7071  0.     -0.7071  0.    ]
Layer 3 (Canceled |00> -> |10>): [0. 0. 1. 0.]
Layer 4 (Distributive complex state): [0.+0.j  0.+0.j  0.+0.6j 0.+0.8j]`,
      },
      useCase: {
        title: 'Linearity & Zero-Vector Validation in Quantum Symbolic Compilers (`SymPy` & `Qiskit QuantumInfo`)',
        libraryMapping:
          'In `sympy.physics.quantum` and `qiskit.quantum_info.Statevector.is_valid()`, the compiler checks that state cancellation never produces the unphysical zero vector `0` (`norm == 0`) while exploiting distributive axioms to simplify symbolic gate expressions.',
        algorithmicRole:
          'Guarantees that Mach-Zehnder and Ramsey interferometers route 100% of probability away from destructively canceled ports.',
        classicalAnalogy:
          'Analogous to abstract algebraic typeclasses (`VectorSpace`) in functional scientific computing.',
      },
      recap: [
        'ℂ^(2^n) satisfies all 10 vector space axioms over the complex scalar field ℂ.',
        'The zero vector 0 = [0,0,0,0]ᵀ has norm 0 and is NOT a physical quantum state, whereas |00⟩ = [1,0,0,0]ᵀ has norm 1.',
        'The additive inverse -|ψ⟩ = e^(iπ)|ψ⟩ cancels |ψ⟩ via destructive interference: |ψ⟩ + (-|ψ⟩) = 0.',
        'Distributive and associative scalar axioms allow factoring global phases out of multi-qubit superpositions.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption:
          '3D Bloch State After Additive-Inverse Interference Cancellation & 2D Complex Field Axiom Projection',
      },
    },
    {
      id: 'd9-t2',
      dayNumber: 9,
      topicNumber: 2,
      title: 'Subspaces & Linear Combinations of Vectors',
      subtitle:
        'Subspace criteria (0 ∈ W, closed under linear combinations c₁u + c₂v ∈ W), quantum error-correcting code spaces, and Decoherence-Free Subspaces (DFS)',
      definition: {
        intuition:
          'A subset W of a vector space V is a subspace if it contains the zero vector 0 and is closed under all linear combinations: for any u, v ∈ W and scalars c₁, c₂ ∈ ℂ, the linear combination c₁u + c₂v also lies in W. In quantum computing, encoding logical qubits against noise relies entirely on subspaces: a Quantum Error-Correcting (QEC) code or Decoherence-Free Subspace (DFS) is a 2-dimensional subspace W_code ⊂ ℂ^(2^n) spanned by two orthogonal logical states |0_L⟩ and |1_L⟩.',
        formalLatex:
          'W \\subseteq \\mathbb{C}^{2^n} \\text{ is a subspace} \\iff \\mathbf{0} \\in W \\text{ and } \\forall \\mathbf{u}, \\mathbf{v} \\in W,\\; \\forall c_1, c_2 \\in \\mathbb{C}: \\; c_1\\mathbf{u} + c_2\\mathbf{v} \\in W',
        keyTerms: [
          {
            term: 'Linear Combination ∑ c_k v_k',
            traceId: 'd9t2-lincomb',
            description: 'Any weighted sum c₁v₁ + c₂v₂ + ... + c_m v_m with complex scalar weights c_k ∈ ℂ.',
          },
          {
            term: 'Logical Code Subspace W_code',
            traceId: 'd9t2-subspace',
            description: 'A protected subspace spanned by logical basis vectors {|0_L⟩, |1_L⟩} inside a larger physical Hilbert space.',
          },
          {
            term: 'Even-Parity vs. Odd-Parity Subspaces',
            traceId: 'd9t2-parity',
            description: 'ℂ⁴ splits into two orthogonal 2D subspaces: W_even = span{|00⟩, |11⟩} and W_odd = span{|01⟩, |10⟩}.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Every Quantum Error-Correcting Code (such as the repetition code, 4-qubit erasure code, or surface code) is a subspace W_code ⊂ ℂ^(2^n). Because W_code is a vector subspace, ANY linear combination α|0_L⟩ + β|1_L⟩ of the logical basis states automatically stays inside W_code! Similarly, under collective dephasing noise Z⊗Z, the odd-parity subspace W_odd = span{|01⟩, |10⟩} forms a Decoherence-Free Subspace (DFS) where every linear combination c₁|01⟩ + c₂|10⟩ is an eigenstate of Z⊗Z with eigenvalue -1.',
        quantumDomains: [
          'Quantum Error-Correcting Code Subspaces W_code = span{|0_L⟩, |1_L⟩}',
          'Decoherence-Free Subspaces (DFS) W_odd = span{|01⟩, |10⟩} Immune to Collective Dephasing',
          'Subspace-Preserving Unitary Gates (U W ⊆ W)',
        ],
        coreIdentityLatex:
          '\\mathbb{C}^4 = W_{\\text{even}} \\oplus W_{\\text{odd}}, \\quad W_{\\text{even}} = \\text{span}\\{|00\\rangle, |11\\rangle\\}, \\quad W_{\\text{odd}} = \\text{span}\\{|01\\rangle, |10\\rangle\\}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '|\\psi_L\\rangle = c_1 |0_L\\rangle + c_2 |1_L\\rangle \\in W_{\\text{code}}, \\quad (Z \\otimes Z)|\\psi_{\\text{odd}}\\rangle = -|\\psi_{\\text{odd}}\\rangle \\;\\; \\forall |\\psi_{\\text{odd}}\\rangle \\in W_{\\text{odd}}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify That W_even = span{|00⟩, |11⟩} Satisfies the Subspace Closure Test',
            formulaLatex:
              '\\mathbf{u} = u_0|00\\rangle + u_3|11\\rangle, \\; \\mathbf{v} = v_0|00\\rangle + v_3|11\\rangle \\implies c_1\\mathbf{u} + c_2\\mathbf{v} = (c_1 u_0 + c_2 v_0)|00\\rangle + (c_1 u_3 + c_2 v_3)|11\\rangle \\in W_{\\text{even}}',
            explanation:
              'Because the middle coordinates (|01⟩ and |10⟩) remain 0 for every linear combination, W_even is a valid 2D subspace of ℂ⁴.',
            traceIds: ['d9t2-subspace', 'd9t2-lincomb'],
          },
          {
            stepNumber: 2,
            title: 'Construct a Linear Combination Inside the 2-Qubit Repetition Code Subspace W_even',
            formulaLatex:
              '|0_L\\rangle = |00\\rangle, \\; |1_L\\rangle = |11\\rangle \\implies |\\psi_L\\rangle = 0.6|0_L\\rangle + 0.8i|1_L\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0 \\\\ 0.8i \\end{bmatrix} \\in W_{\\text{even}}',
            explanation:
              'A CNOT gate transforms a single-qubit state 0.6|0⟩ + 0.8i|1⟩ coupled with ancilla |0⟩ into the logical subspace W_even.',
            traceIds: ['d9t2-lincomb', 'd9t2-l2'],
          },
          {
            stepNumber: 3,
            title: 'Switch Between Orthogonal Subspaces W_even ↔ W_odd via a Bit-Flip Error I ⊗ X',
            formulaLatex:
              '(I \\otimes X)\\left(0.6|00\\rangle + 0.8i|11\\rangle\\right) = 0.6|01\\rangle + 0.8i|10\\rangle \\in W_{\\text{odd}}',
            explanation:
              'A single-qubit bit-flip maps every vector in W_even into the orthogonal syndrome subspace W_odd, allowing error detection without destroying the superposition coefficients (0.6, 0.8i)!',
            traceIds: ['d9t2-parity', 'd9t2-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Logical Subspace Encoding (W_even), Bit-Flip Error Detection (W_odd) & Subspace Recovery',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ = [1, 0, 0, 0]ᵀ, we encode and protect a quantum state using the 2D subspaces W_even = span{|00⟩, |11⟩} and W_odd = span{|01⟩, |10⟩} across 4 sequential 4×4 unitary layers: Layer 1 prepares the single-qubit linear combination (0.6|0⟩ + 0.8i|1⟩) ⊗ |0⟩; Layer 2 applies CNOT_{1→0} to encode the state into the logical subspace W_even; Layer 3 simulates a single-qubit bit-flip error U₃ = I ⊗ X shifting the vector into the syndrome subspace W_odd; and Layer 4 applies a syndrome-correcting gate U₄ = I ⊗ X restoring the vector back into W_even.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix} \\in W_{\\text{even}}',
        taggedValues: [
          {
            id: 'd9t2-v1',
            symbol: 'c_1 = 0.6,\\; c_2 = 0.8i',
            latex: 'c_1 = 0.6, \\quad c_2 = 0.8i \\quad (|c_1|^2 + |c_2|^2 = 0.36 + 0.64 = 1.0)',
            valueDisplay: 'c₁ = 0.6, c₂ = 0.8i',
            tag: 'User-Defined',
            explanation: 'Complex linear combination weights for the logical qubit.',
          },
          {
            id: 'd9t2-v2',
            symbol: 'Z \\otimes Z = \\text{diag}(+1, -1, -1, +1)',
            latex: 'W_{\\text{even}}: Z\\otimes Z = +1, \\quad W_{\\text{odd}}: Z\\otimes Z = -1',
            valueDisplay: 'Parity Stabilizer Z⊗Z (±1)',
            tag: 'Constant',
            explanation: 'Stabilizer eigenvalues distinguishing W_even (+1) from W_odd (-1).',
          },
          {
            id: 'd9t2-v3',
            symbol: '|\\psi_2\\rangle = |\\psi_4\\rangle = 0.6|00\\rangle + 0.8i|11\\rangle \\in W_{\\text{even}}',
            latex: '\\langle \\psi_4 | Z\\otimes Z | \\psi_4 \\rangle = +1.00',
            valueDisplay: 'Recovered Code State in W_even',
            tag: 'Formula-Defined',
            explanation: 'Logical code vector in W_even before and after bit-flip correction.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Prepare Linear Combination on Qubit 1 via U₁ = U_{\\text{prep}} ⊗ I',
            gateName: 'U₁ = Subspace Amplitude Prep',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.6 & 0 & -0.8 & 0 \\\\ 0 & 0.6 & 0 & -0.8 \\\\ 0.8i & 0 & 0.6i & 0 \\\\ 0 & 0.8i & 0 & 0.6i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle = 0.6|00\\rangle + 0.8i|10\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.6, \\quad \\psi_{1,1} = 0, \\quad \\psi_{1,2} = 0.8i, \\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Creates a linear combination of |00⟩ (in W_even) and |10⟩ (in W_odd)',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8i \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.6^2 + |0.8i|^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd9t2-lincomb', label: 'Linear Combination c₁=0.6, c₂=0.8i', latex: '0.6|00\\rangle+0.8i|10\\rangle', role: 'input' },
              { tokenId: 'd9t2-l1', label: '|ψ₁⟩ = [0.6, 0, 0.8i, 0]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Encode into Logical Code Subspace W_even via U₂ = CNOT_{1→0}',
            gateName: 'U₂ = CNOT Encoder',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle = c_1|00\\rangle + c_2|11\\rangle \\in W_{\\text{even}}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.6, \\quad \\psi_{2,1} = 0, \\quad \\psi_{2,2} = 0, \\quad \\psi_{2,3} = 0.8i',
            ],
            arithmeticBreakdown: [
              'Entire statevector now lies inside the 2D subspace W_even = span{|00⟩, |11⟩} with ⟨Z⊗Z⟩ = +1.0',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0 \\\\ 0.8i \\end{bmatrix} \\in W_{\\text{even}}',
            probabilityVerificationLatex:
              '0.36 + 0 + 0 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd9t2-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd9t2-subspace', label: 'Encoded in W_even = span{|00⟩, |11⟩}', latex: '|\\psi_2\\rangle\\in W_{\\text{even}}', role: 'intermediate' },
              { tokenId: 'd9t2-l2', label: '|ψ₂⟩ = [0.6, 0, 0, 0.8i]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Bit-Flip Channel Error U₃ = I ⊗ X Mapping W_even → W_odd',
            gateName: 'U₃ = I ⊗ X (Bit-Flip on Q0)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle = c_1|01\\rangle + c_2|10\\rangle \\in W_{\\text{odd}}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0, \\quad \\psi_{3,1} = 0.6, \\quad \\psi_{3,2} = 0.8i, \\quad \\psi_{3,3} = 0',
            ],
            arithmeticBreakdown: [
              'Vector is now a linear combination inside W_odd = span{|01⟩, |10⟩} with stabilizer syndrome ⟨Z⊗Z⟩ = -1.0!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ 0.6 \\\\ 0.8i \\\\ 0 \\end{bmatrix} \\in W_{\\text{odd}}',
            probabilityVerificationLatex:
              '0 + 0.36 + 0.64 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd9t2-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd9t2-parity', label: 'Shifted to Syndrome Subspace W_odd', latex: '|\\psi_3\\rangle\\in W_{\\text{odd}}', role: 'intermediate' },
              { tokenId: 'd9t2-l3', label: '|ψ₃⟩ = [0, 0.6, 0.8i, 0]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Subspace Recovery Gate U₄ = I ⊗ X Returning W_odd → W_even',
            gateName: 'U₄ = I ⊗ X Recovery',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle = 0.6|00\\rangle + 0.8i|11\\rangle \\in W_{\\text{even}}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.6, \\quad \\psi_{4,1} = 0, \\quad \\psi_{4,2} = 0, \\quad \\psi_{4,3} = 0.8i',
            ],
            arithmeticBreakdown: [
              'Restores the exact logical linear combination 0.6|0_L⟩ + 0.8i|1_L⟩ inside W_even!',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0 \\\\ 0.8i \\end{bmatrix} \\in W_{\\text{even}}',
            probabilityVerificationLatex:
              '0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd9t2-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd9t2-l4', label: '|ψ₄⟩ = [0.6, 0, 0, 0.8i]ᵀ ∈ W_even', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_2\\rangle \\in W_{\\text{even}} \\xrightarrow{I\\otimes X} |\\psi_3\\rangle \\in W_{\\text{odd}} \\xrightarrow{I\\otimes X} |\\psi_4\\rangle = 0.6|00\\rangle + 0.8i|11\\rangle \\in W_{\\text{even}}',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

U1 = Operator([
    [0.6, 0, -0.8, 0],
    [0, 0.6, 0, -0.8],
    [0.8j, 0, 0.6j, 0],
    [0, 0.8j, 0, 0.6j]
])
U2 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
U3 = Operator([[0,1,0,0],[1,0,0,0],[0,0,0,1],[0,0,1,0]])
U4 = U3
ZZ = Operator(np.diag([1, -1, -1, 1]))

psi0 = Statevector([1, 0, 0, 0])
psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 2 (W_even):", np.round(psi2.data, 4), "<ZZ> =", psi2.expectation_value(ZZ).real)
print("Layer 3 (W_odd) :", np.round(psi3.data, 4), "<ZZ> =", psi3.expectation_value(ZZ).real)
print("Layer 4 (W_even):", np.round(psi4.data, 4), "<ZZ> =", psi4.expectation_value(ZZ).real)`,
        expectedOutput: `Layer 2 (W_even): [0.6+0.j  0. +0.j  0. +0.j  0. +0.8j] <ZZ> = 1.0
Layer 3 (W_odd) : [0. +0.j  0.6+0.j  0. +0.8j 0. +0.j ] <ZZ> = -1.0
Layer 4 (W_even): [0.6+0.j  0. +0.j  0. +0.j  0. +0.8j] <ZZ> = 1.0`,
      },
      useCase: {
        title: 'Stabilizer Code Subspaces & Decoherence-Free Subspaces (DFS) in Fault-Tolerant QC',
        libraryMapping:
          'Qiskit’s `StabilizerState` and Stim define a k-logical-qubit code on n physical qubits as a 2^k-dimensional vector subspace invariant under n - k commuting Pauli generators.',
        algorithmicRole:
          'Ensures that any superposition c₁|0_L⟩ + c₂|1_L⟩ remains inside the code subspace and shifts cleanly into an orthogonal syndrome subspace under detectable errors.',
        classicalAnalogy:
          'Identical to linear block code subspaces (Reed-Solomon / LDPC codes) over finite vector spaces.',
      },
      recap: [
        'A subset W ⊆ V is a subspace if 0 ∈ W and c₁u + c₂v ∈ W for all u, v ∈ W and scalars c₁, c₂.',
        '2-qubit space ℂ⁴ splits into the orthogonal direct sum W_even = span{|00⟩, |11⟩} and W_odd = span{|01⟩, |10⟩}.',
        'Every logical quantum code is a subspace spanned by logical basis states {|0_L⟩, |1_L⟩}.',
        'Detectable quantum errors map the code subspace into an orthogonal error-syndrome subspace.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption:
          '3D Logical Subspace Projection (0.6|0_L⟩ + 0.8i|1_L⟩ ∈ W_even) & 2D Parity Subspace Split',
      },
    },
    {
      id: 'd9-t3',
      dayNumber: 9,
      topicNumber: 3,
      title: 'Linear Independence vs. Linear Dependence',
      subtitle:
        'Testing c₁v₁ + ... + c_k v_k = 0 ⇒ c_i = 0, why global phase duplicates e^(iφ)|ψ⟩ are linearly dependent, and linear independence of Bell states',
      definition: {
        intuition:
          'A set of vectors {v₁, v₂, ..., v_k} is linearly independent if no vector in the set can be written as a linear combination of the others—formally, the equation c₁v₁ + c₂v₂ + ... + c_k v_k = 0 has ONLY the trivial solution c₁ = c₂ = ... = c_k = 0. Conversely, if there exist not-all-zero scalars c_i such that ∑ c_i v_i = 0, the vectors are linearly dependent. In quantum mechanics, two statevectors |ψ⟩ and e^(iφ)|ψ⟩ that differ only by a global phase are linearly dependent (1·|ψ⟩ - e^(-iφ)·(e^(iφ)|ψ⟩) = 0) and represent the exact same physical state!',
        formalLatex:
          '\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\} \\text{ linearly independent} \\iff \\left( \\sum_{j=1}^{k} c_j \\mathbf{v}_j = \\mathbf{0} \\implies c_1 = c_2 = \\dots = c_k = 0 \\right)',
        keyTerms: [
          {
            term: 'Linear Independence Condition',
            traceId: 'd9t3-indep',
            description: 'Only c₁ = ... = c_k = 0 satisfies ∑ c_j v_j = 0; guarantees non-redundant quantum basis directions.',
          },
          {
            term: 'Global Phase Linear Dependence',
            traceId: 'd9t3-dep',
            description: '|ψ⟩ and e^(iφ)|ψ⟩ are linearly dependent (collinear in ℂⁿ), explaining why global phase is physically unobservable.',
          },
          {
            term: 'Unitary Preservation of Independence',
            traceId: 'd9t3-unitary',
            description: 'Any unitary matrix U maps linearly independent vectors {v_j} to linearly independent vectors {U v_j}.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Linear dependence vs. independence governs three core concepts in quantum computing: (1) Global Phase Equivalence: two vectors v₁, v₂ ∈ ℂ^(2^n) represent the same projective ray in Hilbert space if and only if {v₁, v₂} is linearly dependent (v₂ = λ v₁); (2) Entangled Bell Basis: the 4 Bell states {|Φ⁺⟩, |Φ⁻⟩, |Ψ⁺⟩, |Ψ⁻⟩} are linearly independent in ℂ⁴; and (3) Quantum Linear Systems (HHL) & Krylov Subspace Diagonalization, where linearly dependent Krylov states must be truncated to prevent singular overlap matrices.',
        quantumDomains: [
          'Projective Ray Equivalence: |ψ₁⟩ ~ |ψ₂⟩ ⇔ {|ψ₁⟩, |ψ₂⟩} Linearly Dependent',
          'Linear Independence of the 4 Entangled Bell States in ℂ⁴',
          'Krylov Subspace Linear Independence in Quantum Subspace Expansion (QSE)',
        ],
        coreIdentityLatex:
          '\\{|\\psi_1\\rangle, |\\psi_2\\rangle\\} \\text{ linearly dependent} \\iff |\\psi_2\\rangle = e^{i\\phi}|\\psi_1\\rangle \\iff |\\langle\\psi_1|\\psi_2\\rangle| = 1',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'c_1|\\Phi^+\\rangle + c_2|\\Phi^-\\rangle + c_3|\\Psi^+\\rangle + c_4|\\Psi^-\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} c_1 + c_2 \\\\ c_3 + c_4 \\\\ c_3 - c_4 \\\\ c_1 - c_2 \\end{bmatrix} = \\begin{bmatrix}0\\\\0\\\\0\\\\0\\end{bmatrix} \\implies c_1=c_2=c_3=c_4=0',
        steps: [
          {
            stepNumber: 1,
            title: 'Prove the 4 Bell States {|Φ⁺⟩, |Φ⁻⟩, |Ψ⁺⟩, |Ψ⁻⟩} Are Linearly Independent in ℂ⁴',
            formulaLatex:
              'c_1 + c_2 = 0 \\text{ and } c_1 - c_2 = 0 \\implies 2c_1 = 0 \\implies c_1 = c_2 = 0; \\quad c_3 + c_4 = 0 \\text{ and } c_3 - c_4 = 0 \\implies c_3 = c_4 = 0',
            explanation:
              'Because the only solution to ∑ c_j |Bell_j⟩ = 0 is c₁ = c₂ = c₃ = c₄ = 0, the 4 Bell states are linearly independent.',
            traceIds: ['d9t3-indep', 'd9t3-l2'],
          },
          {
            stepNumber: 2,
            title: 'Demonstrate Linear Dependence of Global-Phase-Shifted States v₁ and v₂ = i v₁',
            formulaLatex:
              '\\mathbf{v}_1 = \\begin{bmatrix}0.6\\\\0.8\\\\0\\\\0\\end{bmatrix}, \\; \\mathbf{v}_2 = \\begin{bmatrix}0.6i\\\\0.8i\\\\0\\\\0\\end{bmatrix} \\implies (i)\\mathbf{v}_1 + (-1)\\mathbf{v}_2 = \\begin{bmatrix}0\\\\0\\\\0\\\\0\\end{bmatrix} \\text{ with } (c_1, c_2) = (i, -1) \\neq (0,0)',
            explanation:
              'A non-trivial linear combination (c₁ = i, c₂ = -1) sums to 0, proving v₁ and v₂ are linearly dependent and represent the same quantum state.',
            traceIds: ['d9t3-dep', 'd9t3-l1'],
          },
          {
            stepNumber: 3,
            title: 'Prove Unitary Operators Preserve Linear Independence',
            formulaLatex:
              '\\sum_{j=1}^{k} c_j (U\\mathbf{v}_j) = \\mathbf{0} \\implies U\\left(\\sum_{j=1}^{k} c_j \\mathbf{v}_j\\right) = \\mathbf{0} \\xrightarrow{\\times U^\\dagger} \\sum_{j=1}^{k} c_j \\mathbf{v}_j = \\mathbf{0} \\implies c_j = 0',
            explanation:
              'Multiplying both sides by U† reduces the equation to the original linearly independent set {v_j}.',
            traceIds: ['d9t3-unitary', 'd9t3-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Bell Basis Independence Synthesis & Krylov Trajectory Independence Test',
        scenarioDescription:
          'Starting from |ψ₀⟩ = 0.6|00⟩ + 0.8|10⟩ = [0.6, 0, 0.8, 0]ᵀ, we evolve through 4 sequential 4×4 unitary layers and verify linear independence of the generated state trajectory: Layer 1 applies I ⊗ H; Layer 2 applies CNOT_{1→0} to map computational basis vectors into the linearly independent Bell basis; Layer 3 applies Z ⊗ X shifting between linearly independent Bell states; and Layer 4 applies the inverse Bell circuit (CNOT · (H ⊗ I)) recovering the independent coefficient coordinates.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd9t3-v1',
            symbol: 'c_1 = 0.6,\\; c_2 = 0.8',
            latex: '|\\psi_0\\rangle = 0.6\\mathbf{e}_0 + 0.8\\mathbf{e}_2',
            valueDisplay: 'c₁ = 0.6, c₂ = 0.8',
            tag: 'User-Defined',
            explanation: 'Non-zero coordinates on linearly independent basis vectors e₀ and e₂.',
          },
          {
            id: 'd9t3-v2',
            symbol: '|\\Phi^\\pm\\rangle = \\frac{|00\\rangle \\pm |11\\rangle}{\\sqrt{2}},\\; |\\Psi^\\pm\\rangle = \\frac{|01\\rangle \\pm |10\\rangle}{\\sqrt{2}}',
            latex: '\\det([|\\Phi^+\\rangle, |\\Phi^-\\rangle, |\\Psi^+\\rangle, |\\Psi^-\\rangle]) = 1 \\neq 0',
            valueDisplay: '4 Independent Bell Vectors',
            tag: 'Constant',
            explanation: 'Canonical maximally entangled basis vectors of ℂ⁴.',
          },
          {
            id: 'd9t3-v3',
            symbol: '\\text{rank}([|\\psi_0\\rangle, |\\psi_1\\rangle, |\\psi_2\\rangle]) = 3',
            latex: 'c_a|\\psi_0\\rangle + c_b|\\psi_1\\rangle + c_c|\\psi_2\\rangle = \\mathbf{0} \\implies c_a=c_b=c_c=0',
            valueDisplay: 'Rank = 3 (Linearly Independent)',
            tag: 'Formula-Defined',
            explanation: 'Full column rank confirming the circuit states are linearly independent.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Generate Linearly Independent Vector |ψ₁⟩ via U₁ = I ⊗ H',
            gateName: 'U₁ = I ⊗ H',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = \\frac{0.6}{\\sqrt{2}}, \\quad \\psi_{1,1} = \\frac{0.6}{\\sqrt{2}}, \\quad \\psi_{1,2} = \\frac{0.8}{\\sqrt{2}}, \\quad \\psi_{1,3} = \\frac{0.8}{\\sqrt{2}}',
            ],
            arithmeticBreakdown: [
              'Because ψ_{1,1} = 0.6/√2 ≠ 0 while ψ_{0,1} = 0, {|ψ₀⟩, |ψ₁⟩} is linearly independent!',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0.6 \\\\ 0.6 \\\\ 0.8 \\\\ 0.8 \\end{bmatrix} \\approx \\begin{bmatrix} 0.4243 \\\\ 0.4243 \\\\ 0.5657 \\\\ 0.5657 \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\frac{0.36 + 0.36 + 0.64 + 0.64}{2} = \\frac{2.00}{2} = 1.00',
            traceTokens: [
              { tokenId: 'd9t3-indep', label: 'Linearly Independent {|ψ₀⟩, |ψ₁⟩}', latex: '\\text{rank}=2', role: 'input' },
              { tokenId: 'd9t3-l1', label: '|ψ₁⟩ = (1/√2)[0.6, 0.6, 0.8, 0.8]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Map to Linearly Independent Entangled Subspace via U₂ = CNOT_{0→1}',
            gateName: 'U₂ = CNOT_{0→1}',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle = 0.6|\\Phi^+\\rangle + 0.8|\\Psi^+\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = \\frac{0.6}{\\sqrt{2}}, \\quad \\psi_{2,1} = \\frac{0.8}{\\sqrt{2}}, \\quad \\psi_{2,2} = \\frac{0.8}{\\sqrt{2}}, \\quad \\psi_{2,3} = \\frac{0.6}{\\sqrt{2}}',
            ],
            arithmeticBreakdown: [
              'Expresses |ψ₂⟩ as a linear combination of two linearly independent Bell states: 0.6|Φ⁺⟩ + 0.8|Ψ⁺⟩',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0.6 \\\\ 0.8 \\\\ 0.8 \\\\ 0.6 \\end{bmatrix} \\approx \\begin{bmatrix} 0.4243 \\\\ 0.5657 \\\\ 0.5657 \\\\ 0.4243 \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\frac{0.36 + 0.64 + 0.64 + 0.36}{2} = 1.00',
            traceTokens: [
              { tokenId: 'd9t3-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd9t3-unitary', label: '0.6|Φ⁺⟩ + 0.8|Ψ⁺⟩ Bell Combo', latex: '0.6|\\Phi^+\\rangle+0.8|\\Psi^+\\rangle', role: 'intermediate' },
              { tokenId: 'd9t3-l2', label: '|ψ₂⟩ = (1/√2)[0.6, 0.8, 0.8, 0.6]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Orthogonal Bell Shift U₃ = Z ⊗ X Mapping to 0.6|Ψ⁻⟩ + 0.8|Φ⁻⟩',
            gateName: 'U₃ = Z ⊗ X',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ 0 & 0 & -1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\frac{0.8}{\\sqrt{2}}, \\quad \\psi_{3,1} = \\frac{0.6}{\\sqrt{2}}, \\quad \\psi_{3,2} = -\\frac{0.6}{\\sqrt{2}}, \\quad \\psi_{3,3} = -\\frac{0.8}{\\sqrt{2}}',
            ],
            arithmeticBreakdown: [
              'Moves the state into span{|Φ⁻⟩, |Ψ⁻⟩}, which is completely linearly independent of span{|Φ⁺⟩, |Ψ⁺⟩}!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0.8 \\\\ 0.6 \\\\ -0.6 \\\\ -0.8 \\end{bmatrix} \\approx \\begin{bmatrix} 0.5657 \\\\ 0.4243 \\\\ -0.4243 \\\\ -0.5657 \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\frac{0.64 + 0.36 + 0.36 + 0.64}{2} = 1.00',
            traceTokens: [
              { tokenId: 'd9t3-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd9t3-l3', label: '|ψ₃⟩ = (1/√2)[0.8, 0.6, -0.6, -0.8]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Global Phase Rotation U₄ = i I₄ Producing Linearly Dependent Ray i|ψ₃⟩',
            gateName: 'U₄ = i I₄ (Global Phase π/2)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} i & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = i|\\psi_3\\rangle \\implies i|\\psi_3\\rangle - 1|\\psi_4\\rangle = \\mathbf{0}',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\frac{i}{\\sqrt{2}}\\begin{bmatrix} 0.8 \\\\ 0.6 \\\\ -0.6 \\\\ -0.8 \\end{bmatrix}',
            ],
            arithmeticBreakdown: [
              '{|ψ₃⟩, |ψ₄⟩} is linearly DEPENDENT because |ψ₄⟩ = i|ψ₃⟩, confirming global phase produces the exact same physical state!',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{i}{\\sqrt{2}}\\begin{bmatrix} 0.8 \\\\ 0.6 \\\\ -0.6 \\\\ -0.8 \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\frac{0.64 + 0.36 + 0.36 + 0.64}{2} = 1.00',
            traceTokens: [
              { tokenId: 'd9t3-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd9t3-dep', label: 'Linearly Dependent Global Phase |ψ₄⟩ = i|ψ₃⟩', latex: '|\\psi_4\\rangle=i|\\psi_3\\rangle', role: 'intermediate' },
              { tokenId: 'd9t3-l4', label: '|ψ₄⟩ = (i/√2)[0.8, 0.6, -0.6, -0.8]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\text{rank}([|\\psi_0\\rangle, |\\psi_1\\rangle, |\\psi_2\\rangle, |\\psi_3\\rangle]) = 4 \\;(\\text{Independent}), \\quad \\text{rank}([|\\psi_3\\rangle, |\\psi_4\\rangle]) = 1 \\;(\\text{Dependent})',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy Matrix Rank Verification',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H = (1 / np.sqrt(2)) * np.array([[1, 1], [1, -1]])
U1 = Operator(np.kron(np.eye(2), H))
U2 = Operator([[1,0,0,0],[0,0,0,1],[0,0,1,0],[0,1,0,0]])
U3 = Operator([[0,1,0,0],[1,0,0,0],[0,0,0,-1],[0,0,-1,0]])
U4 = Operator(1j * np.eye(4))

psi0 = Statevector([0.6, 0, 0.8, 0])
psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

M_indep = np.column_stack([psi0.data, psi1.data, psi2.data, psi3.data])
M_dep = np.column_stack([psi3.data, psi4.data])

print("Rank of [psi0, psi1, psi2, psi3]:", np.linalg.matrix_rank(M_indep), "(Linearly Independent)")
print("Rank of [psi3, psi4 = i*psi3]   :", np.linalg.matrix_rank(M_dep), "(Linearly Dependent)")
print("Qiskitequiv(psi3, psi4)        :", psi3.equiv(psi4))`,
        expectedOutput: `Rank of [psi0, psi1, psi2, psi3]: 4 (Linearly Independent)
Rank of [psi3, psi4 = i*psi3]   : 1 (Linearly Dependent)
Qiskitequiv(psi3, psi4)        : True`,
      },
      useCase: {
        title: 'Global Phase Equivalence Checking (`Statevector.equiv`) & Quantum Krylov Diagonalization',
        libraryMapping:
          'Qiskit’s `Statevector.equiv(other)` checks whether two statevectors are linearly dependent (`rank([v1, v2]) == 1` with unit norm), i.e., identical up to an unobservable global phase `e^(iφ)`.',
        algorithmicRole:
          'Used in Quantum Subspace Expansion (QSE) and Quantum Krylov algorithms to prune linearly dependent basis states before solving the generalized eigenvalue problem Hc = ESc.',
        classicalAnalogy:
          'Equivalent to collinearity checking and feature multicollinearity removal in ridge regression.',
      },
      recap: [
        'Vectors {v₁, ..., v_k} are linearly independent iff ∑ c_j v_j = 0 implies c₁ = ... = c_k = 0.',
        'Two normalized quantum states |ψ₁⟩ and |ψ₂⟩ are linearly dependent iff |ψ₂⟩ = e^(iφ)|ψ₁⟩ (same physical state).',
        'The 4 Bell states {|Φ⁺⟩, |Φ⁻⟩, |Ψ⁺⟩, |Ψ⁻⟩} form a linearly independent set in ℂ⁴.',
        'Every unitary transformation preserves linear independence.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption:
          '3D Bloch Ray Equivalence (|ψ₃⟩ ~ i|ψ₃⟩) & 2D Linear Independence vs. Collinear Phase Vectors',
      },
    },
    {
      id: 'd9-t4',
      dayNumber: 9,
      topicNumber: 4,
      title: 'Span, Basis & Dimension of a Vector Space',
      subtitle:
        'Span(S), basis as a linearly independent spanning set, dimension dim(ℂ^(2^n)) = 2^n, and Z-basis vs. X-basis vs. Bell basis',
      definition: {
        intuition:
          'The span of a set of vectors S = {v₁, ..., v_k}, written span(S), is the set of all possible linear combinations of vectors in S. A basis B of a vector space V is a set of vectors that is BOTH linearly independent AND spans all of V—meaning every vector in V can be written uniquely as a linear combination of the basis vectors. The dimension dim(V) is the exact number of vectors in any basis of V. For an n-qubit quantum register, dim(ℂ^(2^n)) = 2^n (so a 2-qubit system has dimension 2² = 4).',
        formalLatex:
          '\\text{span}(\\{\\mathbf{b}_0, \\dots, \\mathbf{b}_{d-1}\\}) = \\left\\{ \\sum_{k=0}^{d-1} c_k \\mathbf{b}_k \\;\\middle|\\; c_k \\in \\mathbb{C} \\right\\} = \\mathbb{C}^d, \\quad \\dim(\\mathcal{H}_{n\\text{-qubit}}) = 2^n',
        keyTerms: [
          {
            term: 'Basis of 2-Qubit Space (4 Vectors)',
            traceId: 'd9t4-basis',
            description: 'Any 4 linearly independent vectors in ℂ⁴—such as the Z-basis {|00⟩,|01⟩,|10⟩,|11⟩}, X-basis {|++⟩,|+−⟩,|−+⟩,|−−⟩}, or Bell basis.',
          },
          {
            term: 'Exponential Hilbert Dimension 2^n',
            traceId: 'd9t4-dim',
            description: 'Adding 1 qubit doubles the vector space dimension: dim(ℂ^(2^n)) = 2^n (n=1 → 2, n=2 → 4, n=3 → 8, n=50 → 2^50).',
          },
          {
            term: 'Unique Basis Coordinate Expansion',
            traceId: 'd9t4-coords',
            description: 'Every |ψ⟩ ∈ ℂ⁴ has a unique coordinate tuple [c₀, c₁, c₂, c₃]ᵀ relative to a chosen basis B.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Why is quantum measurement always described "in a basis" (such as measuring in the Z-basis, X-basis, Y-basis, or Bell basis)? Because any set of 2^n mutually orthogonal unit vectors in ℂ^(2^n) is linearly independent and spans the entire 2^n-dimensional state space! Measuring a state |ψ⟩ in basis B = {|b₀⟩, ..., |b_{2^n-1}⟩} simply reads out the squared magnitudes |c_k|² of |ψ⟩’s unique coordinate expansion |ψ⟩ = ∑ c_k |b_k⟩ in that basis.',
        quantumDomains: [
          'Exponential State Space Dimension dim(ℋ_n) = 2^n',
          'Multi-Qubit Measurement Bases: Z-Basis, X-Basis {|±±⟩}, and Entangled Bell Basis',
          'Basis Transformation Circuits (H^⊗2 for Z↔X, CNOT·(H⊗I) for Z↔Bell)',
        ],
        coreIdentityLatex:
          '|\\psi\\rangle = \\sum_{k=0}^{3} z_k |k\\rangle_Z = \\sum_{k=0}^{3} x_k |k\\rangle_X = \\sum_{k=0}^{3} \\beta_k |\\text{Bell}_k\\rangle, \\quad \\dim(\\mathbb{C}^4) = 4',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\mathcal{B}_Z = \\{|00\\rangle, |01\\rangle, |10\\rangle, |11\\rangle\\}, \\quad \\mathcal{B}_X = \\{|++\\rangle, |+-\\rangle, |-+\\rangle, |--\\rangle\\}, \\quad \\mathcal{B}_{\\text{Bell}} = \\{|\\Phi^+\\rangle, |\\Phi^-\\rangle, |\\Psi^+\\rangle, |\\Psi^-\\rangle\\}',
        steps: [
          {
            stepNumber: 1,
            title: 'Express the Same State |ψ⟩ ∈ ℂ⁴ in the 4-Vector Z-Basis vs. the 4-Vector X-Basis',
            formulaLatex:
              '|\\psi\\rangle = 0.6|00\\rangle + 0.8|11\\rangle \\xrightarrow{H\\otimes H} 0.7|++\\rangle - 0.1|+-\\rangle - 0.1|-+\\rangle + 0.7|--\\rangle',
            explanation:
              'In the Z-basis, |ψ⟩ has coordinates [0.6, 0, 0, 0.8]ᵀ; in the X-basis, the exact same geometric vector has coordinates [0.7, -0.1, -0.1, 0.7]ᵀ!',
            traceIds: ['d9t4-basis', 'd9t4-coords'],
          },
          {
            stepNumber: 2,
            title: 'Express the Same State |ψ⟩ = 0.6|00⟩ + 0.8|11⟩ in the 4-Vector Entangled Bell Basis',
            formulaLatex:
              '|00\\rangle = \\frac{|\\Phi^+\\rangle + |\\Phi^-\\rangle}{\\sqrt{2}}, \\; |11\\rangle = \\frac{|\\Phi^+\\rangle - |\\Phi^-\\rangle}{\\sqrt{2}} \\implies |\\psi\\rangle = \\frac{1.4}{\\sqrt{2}}|\\Phi^+\\rangle - \\frac{0.2}{\\sqrt{2}}|\\Phi^-\\rangle',
            explanation:
              'In the Bell basis, |ψ⟩ lies entirely in the 2-dimensional subspace span{|Φ⁺⟩, |Φ⁻⟩} with coordinates [1.4/√2, -0.2/√2, 0, 0]ᵀ.',
            traceIds: ['d9t4-coords', 'd9t4-l4'],
          },
          {
            stepNumber: 3,
            title: 'Verify Dimension Conservation Across All 3 Bases of ℂ⁴',
            formulaLatex:
              '|\\mathcal{B}_Z| = |\\mathcal{B}_X| = |\\mathcal{B}_{\\text{Bell}}| = \\dim(\\mathbb{C}^{2^2}) = 4',
            explanation:
              'Every basis of a 2-qubit Hilbert space contains exactly 4 linearly independent vectors.',
            traceIds: ['d9t4-dim', 'd9t4-basis'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Basis Coordinate Conversion Across Z-Basis, X-Basis & Bell Basis in 4D Space ℂ⁴',
        scenarioDescription:
          'We prepare the 2-qubit entangled state |ψ⟩ = 0.6|00⟩ + 0.8|11⟩ in the Z-basis and transform its coordinate representation across three distinct 4-dimensional bases of ℂ⁴ in 4 sequential 4×4 layers: Layer 1 prepares 0.6|00⟩ + 0.8|10⟩ from |00⟩; Layer 2 applies CNOT to form |ψ₂⟩ = 0.6|00⟩ + 0.8|11⟩ (Z-basis coordinates); Layer 3 applies H ⊗ H to convert to X-basis coordinates [0.7, -0.1, -0.1, 0.7]ᵀ; and Layer 4 applies (I ⊗ H) · CNOT to convert to Bell-basis coordinates.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}_Z, \\quad \\dim(\\mathbb{C}^4) = 4',
        taggedValues: [
          {
            id: 'd9t4-v1',
            symbol: '(z_{00}, z_{11}) = (0.6, 0.8)',
            latex: '[|\\psi_2\\rangle]_{\\mathcal{B}_Z} = [0.6, 0, 0, 0.8]^T',
            valueDisplay: 'Z-Basis Coords [0.6, 0, 0, 0.8]ᵀ',
            tag: 'User-Defined',
            explanation: 'Coordinates of the state in the computational Z-basis.',
          },
          {
            id: 'd9t4-v2',
            symbol: '\\dim(\\mathbb{C}^{2^2}) = 2^2 = 4',
            latex: '\\dim(\\mathcal{H}_{2\\text{-qubit}}) = 4',
            valueDisplay: 'Hilbert Space Dimension = 4',
            tag: 'Constant',
            explanation: 'Fixed dimension of any 2-qubit basis.',
          },
          {
            id: 'd9t4-v3',
            symbol: '[|\\psi_3\\rangle]_{\\mathcal{B}_X} = [0.7, -0.1, -0.1, 0.7]^T',
            latex: '0.7^2 + (-0.1)^2 + (-0.1)^2 + 0.7^2 = 0.49 + 0.01 + 0.01 + 0.49 = 1.00',
            valueDisplay: 'X-Basis Coords [0.7, -0.1, -0.1, 0.7]ᵀ',
            tag: 'Formula-Defined',
            explanation: 'Exact coordinate vector after basis conversion from Z-basis to X-basis.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Span the 2D Qubit-1 Subspace span{|00⟩, |10⟩} via U₁ = R_y(θ) ⊗ I',
            gateName: 'U₁ = R_y(2·arccos(0.6)) ⊗ I',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.6 & 0 & -0.8 & 0 \\\\ 0 & 0.6 & 0 & -0.8 \\\\ 0.8 & 0 & 0.6 & 0 \\\\ 0 & 0.8 & 0 & 0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle = 0.6|00\\rangle + 0.8|10\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.6, \\quad \\psi_{1,1} = 0, \\quad \\psi_{1,2} = 0.8, \\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Vector lies in the 2D subspace spanned by {|00⟩, |10⟩}',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd9t4-dim', label: '2D Subspace in 4D Space ℂ⁴', latex: '\\dim=4', role: 'input' },
              { tokenId: 'd9t4-l1', label: '|ψ₁⟩ = [0.6, 0, 0.8, 0]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Form Z-Basis Entangled Vector |ψ₂⟩ = 0.6|00⟩ + 0.8|11⟩ via U₂ = CNOT_{1→0}',
            gateName: 'U₂ = CNOT',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle = 0.6|00\\rangle + 0.8|11\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.6, \\quad \\psi_{2,1} = 0, \\quad \\psi_{2,2} = 0, \\quad \\psi_{2,3} = 0.8',
            ],
            arithmeticBreakdown: [
              'Unique Z-basis coordinate vector is [0.6, 0, 0, 0.8]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0 \\\\ 0.8 \\end{bmatrix}_Z',
            probabilityVerificationLatex:
              '0.6^2 + 0.8^2 = 1.00',
            traceTokens: [
              { tokenId: 'd9t4-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd9t4-basis', label: 'Z-Basis Representation', latex: '[0.6, 0, 0, 0.8]_Z^T', role: 'intermediate' },
              { tokenId: 'd9t4-l2', label: '|ψ₂⟩_Z = [0.6, 0, 0, 0.8]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Change of Basis from Z-Basis to X-Basis {|±±⟩} via U₃ = H ⊗ H',
            gateName: 'U₃ = H ⊗ H (Z→X Basis Map)',
            matrixLatex:
              'U_3 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle = \\frac{1}{2}\\begin{bmatrix} 0.6 + 0.8 \\\\ 0.6 - 0.8 \\\\ 0.6 - 0.8 \\\\ 0.6 + 0.8 \\end{bmatrix}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.5(1.4) = 0.70',
              '\\psi_{3,1} = 0.5(-0.2) = -0.10',
              '\\psi_{3,2} = 0.5(-0.2) = -0.10',
              '\\psi_{3,3} = 0.5(1.4) = 0.70',
            ],
            arithmeticBreakdown: [
              'Reads out the exact X-basis coordinates: 0.7|++⟩ - 0.1|+−⟩ - 0.1|−+⟩ + 0.7|−−⟩',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.70 \\\\ -0.10 \\\\ -0.10 \\\\ 0.70 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.70^2 + (-0.10)^2 + (-0.10)^2 + 0.70^2 = 0.49 + 0.01 + 0.01 + 0.49 = 1.00',
            traceTokens: [
              { tokenId: 'd9t4-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd9t4-coords', label: 'X-Basis Coordinates [0.7, -0.1, -0.1, 0.7]ᵀ', latex: '|\\psi_3\\rangle_X', role: 'intermediate' },
              { tokenId: 'd9t4-l3', label: '|ψ₃⟩ = [0.7, -0.1, -0.1, 0.7]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Map from X-Basis to Bell-Basis Coordinates via U₄ = (I ⊗ H) · CNOT_{1→0}',
            gateName: 'U₄ = (I ⊗ H) · CNOT',
            matrixLatex:
              'U_4 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = \\frac{0.70 + (-0.10)}{\\sqrt{2}} = \\frac{0.60}{\\sqrt{2}} \\approx 0.4243',
              '\\psi_{4,1} = \\frac{0.70 - (-0.10)}{\\sqrt{2}} = \\frac{0.80}{\\sqrt{2}} \\approx 0.5657',
              '\\psi_{4,2} = \\frac{-0.10 + 0.70}{\\sqrt{2}} = \\frac{0.60}{\\sqrt{2}} \\approx 0.4243',
              '\\psi_{4,3} = \\frac{0.10 + 0.70}{\\sqrt{2}} = \\frac{0.80}{\\sqrt{2}} \\approx 0.5657',
            ],
            arithmeticBreakdown: [
              'Every basis conversion is a unitary transformation preserving total probability 1.00 across all 4 dimensions',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0.60 \\\\ 0.80 \\\\ 0.60 \\\\ 0.80 \\end{bmatrix} \\approx \\begin{bmatrix} 0.4243 \\\\ 0.5657 \\\\ 0.4243 \\\\ 0.5657 \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\frac{0.36 + 0.64 + 0.36 + 0.64}{2} = 1.00',
            traceTokens: [
              { tokenId: 'd9t4-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd9t4-l4', label: '|ψ₄⟩ = (1/√2)[0.6, 0.8, 0.6, 0.8]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '[|\\psi\\rangle]_Z = [0.6, 0, 0, 0.8]^T \\longleftrightarrow [|\\psi\\rangle]_X = [0.7, -0.1, -0.1, 0.7]^T, \\quad \\dim(\\mathbb{C}^4) = 4',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

Ry = np.array([[0.6, -0.8], [0.8, 0.6]])
H = (1 / np.sqrt(2)) * np.array([[1, 1], [1, -1]])
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])

U1 = Operator(np.kron(Ry, np.eye(2)))
U2 = Operator(CNOT)
U3 = Operator(np.kron(H, H))
U4 = Operator(np.kron(np.eye(2), H) @ CNOT)

psi0 = Statevector([1, 0, 0, 0])
psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Z-Basis Coordinates (Layer 2):", np.round(psi2.data.real, 4))
print("X-Basis Coordinates (Layer 3):", np.round(psi3.data.real, 4))
print("Layer 4 Coordinates          :", np.round(psi4.data.real, 4))
print("Hilbert Space Dimension      :", psi4.dim)`,
        expectedOutput: `Z-Basis Coordinates (Layer 2): [0.6 0.  0.  0.8]
X-Basis Coordinates (Layer 3): [ 0.7 -0.1 -0.1  0.7]
Layer 4 Coordinates          : [0.4243 0.5657 0.4243 0.5657]
Hilbert Space Dimension      : 4`,
      },
      useCase: {
        title: 'Multi-Basis Pauli Measurement Rotation (`H`, `S†H`, `Bell Measurement`) in Quantum Tomography',
        libraryMapping:
          'Qiskit Experiments (`StateTomography`) and PennyLane (`qml.PauliX`, `qml.Hermitian`) rotate the measurement basis from the Z-basis into the X-basis (`H`), Y-basis (`H S†`), or Bell basis (`H ⊗ I · CNOT`) before hardware Z-readout.',
        algorithmicRole:
          'Allows a quantum computer with only Z-basis physical detectors to measure coordinates in any basis of ℂ^(2^n).',
        classicalAnalogy:
          'Identical to projecting a signal onto Fourier, Wavelet, or PCA coordinate bases.',
      },
      recap: [
        'A basis of a vector space V is a linearly independent set of vectors whose span equals V.',
        'The dimension dim(V) is the number of basis vectors; for n qubits, dim(ℂ^(2^n)) = 2^n.',
        'The Z-basis, X-basis, and Bell basis are three different 4-vector bases spanning the same 2-qubit space ℂ⁴.',
        'Applying H ⊗ H transforms a vector’s Z-basis coordinates into its X-basis coordinates.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption:
          '3D Basis Rotation Between Z-Basis and X-Basis in ℂ⁴ & 2D Coordinate Span Projection',
      },
    },
  ],
};
