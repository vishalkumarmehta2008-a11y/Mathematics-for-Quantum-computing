import { DayModule } from '../types/syllabus';

export const day18Module: DayModule = {
  dayNumber: 18,
  phaseTitle: 'Phase 3: Advanced Linear Algebra & Hilbert Spaces (Days 17–24)',
  dayTheme:
    'Formal Hilbert Space ℋ Axioms & Parallelogram Law, Cauchy Sequences & Completeness, Dual Space & Riesz Representation & Bloch Sphere Geometry',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 17 Verified): Audited all 4 topics of Day 17 (Dirac Bra-Ket Notation, Inner Product & State Normalization, Outer Product Rank-1 Operators, and Completeness Relation ∑|i⟩⟨i|=I) against all 7 mandatory sections, 4×4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.',
  topics: [
    {
      id: 'd18-t1',
      dayNumber: 18,
      topicNumber: 1,
      title: 'Formal Definition of a Hilbert Space ℋ',
      subtitle:
        'Complete complex inner-product space (ℋ, ⟨·|·⟩), induced metric d(u,v) = ‖u−v‖, Parallelogram Law ‖u+v‖² + ‖u−v‖² = 2‖u‖² + 2‖v‖², and Polarization Identity',
      definition: {
        intuition:
          'A Hilbert Space ℋ is a complex vector space equipped with a sesquilinear inner product ⟨·|·⟩ that is metrically complete—meaning every Cauchy sequence converges to a limit inside ℋ. What distinguishes a Hilbert space from a general normed Banach space is the Parallelogram Law: ‖u + v‖² + ‖u − v‖² = 2‖u‖² + 2‖v‖². Remarkably, Jordan and von Neumann proved that a norm comes from an inner product IF AND ONLY IF it obeys the Parallelogram Law, allowing recovery of ⟨u|v⟩ via the Polarization Identity.',
        formalLatex:
          '\\|u + v\\|^2 + \\|u - v\\|^2 = 2\\|u\\|^2 + 2\\|v\\|^2, \\qquad \\langle u|v\\rangle = \\frac{1}{4}\\sum_{m=0}^{3} (-i)^m \\|u + i^m v\\|^2',
        keyTerms: [
          {
            term: 'Three Pillars of Hilbert Space ℋ',
            traceId: 'd18t1-hilb',
            description:
              '(1) Complex vector space over ℂ, (2) sesquilinear inner product ⟨·|·⟩, and (3) metric completeness under d(u,v) = ‖u−v‖.',
          },
          {
            term: 'Parallelogram Law ‖u+v‖² + ‖u−v‖² = 2‖u‖² + 2‖v‖²',
            traceId: 'd18t1-para',
            description:
              'Geometric signature of inner-product spaces (holds for L²/ℂⁿ, fails for L¹ and L∞ norms!).',
          },
          {
            term: 'Complex Polarization Identity',
            traceId: 'd18t1-pol',
            description:
              'Reconstructs complex inner products ⟨u|v⟩ purely from four Euclidean norm measurements ‖u ± v‖² and ‖u ± iv‖².',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Postulate 1 of Quantum Mechanics asserts that every isolated physical system is associated with a separable complex Hilbert space ℋ: an n-qubit discrete register lives in ℋ = (ℂ²)⊗ⁿ ≅ ℂ^(2^n) (automatically complete because it is finite-dimensional), while continuous-variable photonic/harmonic-oscillator qubits live in the infinite-dimensional Hilbert space L²(ℝ) of square-integrable wavefunctions.',
        quantumDomains: [
          'Postulate 1: Discrete n-Qubit Hilbert Space ℋ = ℂ^(2^n) & Continuous-Variable L²(ℝ)',
          'Measuring Complex Inner Products ⟨u|v⟩ Experimentally via the Polarization Identity (Hadamard Test)',
          'Unitary Isometries Preserving Hilbert Space Metric d(Uψ, Uφ) = d(ψ, φ)',
        ],
        coreIdentityLatex:
          '\\mathcal{H}_n = (\\mathbb{C}^2)^{\\otimes n} \\cong \\mathbb{C}^{2^n}, \\qquad d(U|\\psi\\rangle, U|\\phi\\rangle) = \\|U(|\\psi\\rangle - |\\phi\\rangle)\\|_2 = d(|\\psi\\rangle, |\\phi\\rangle)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'u = [0.6, 0.8i, 0, 0]^T,\\; v = [0.8, 0.6i, 0, 0]^T \\implies \\|u+v\\|^2 + \\|u-v\\|^2 = 3.92 + 0.08 = 4.00 = 2(1) + 2(1)',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify the Parallelogram Law Explicitly on Two Complex States in ℋ = ℂ⁴',
            formulaLatex:
              'u+v = [1.4, 1.4i, 0, 0]^T \\;(\\|u+v\\|^2 = 3.92); \\quad u-v = [-0.2, 0.2i, 0, 0]^T \\;(\\|u-v\\|^2 = 0.08)',
            explanation:
              'Summing 3.92 + 0.08 = 4.00 = 2‖u‖² + 2‖v‖² proves ℂ⁴ with the Euclidean norm is a true Hilbert space.',
            traceIds: ['d18t1-para', 'd18t1-hilb'],
          },
          {
            stepNumber: 2,
            title: 'Recover ⟨u|v⟩ = 0.96 Using Only Norms via the Complex Polarization Identity',
            formulaLatex:
              '\\operatorname{Re}\\langle u|v\\rangle = \\frac{\\|u+v\\|^2 - \\|u-v\\|^2}{4} = \\frac{3.92 - 0.08}{4} = \\frac{3.84}{4} = 0.96',
            explanation:
              'Direct check: (0.6)(0.8) + (-0.8i)(0.6i) = 0.48 + 0.48 = 0.96—exact match without computing any dot product!',
            traceIds: ['d18t1-pol'],
          },
          {
            stepNumber: 3,
            title: 'Verify Unitary Distance Invariance d(U|ψ⟩, U|φ⟩) = d(|ψ⟩, |φ⟩) Across 4 Circuit Layers',
            formulaLatex:
              'd(u, v) = \\sqrt{0.08} \\approx 0.2828 = d(U_4 U_3 U_2 U_1 u,\\; U_4 U_3 U_2 U_1 v)',
            explanation:
              'Hilbert space geometry is rigidly preserved by all unitary quantum circuit layers.',
            traceIds: ['d18t1-hilb', 'd18t1-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Hilbert Space Geometry Audit: Parallelogram Law, Phase Alignment, Reset, Rotation & CNOT Entanglement',
        scenarioDescription:
          'Starting from |ψ₀⟩ = u = [0.6, 0.8i, 0, 0]ᵀ inside ℋ = ℂ⁴ (paired with neighbor |v⟩ = [0.8, 0.6i, 0, 0]ᵀ at Hilbert distance √0.08 ≈ 0.2828), Layer 1 removes the complex phase via U₁ = diag(1, -i, 1, 1); Layer 2 resets to |00⟩ via Householder reflection U₂; Layer 3 creates a superposition in {|00⟩, |10⟩} via Givens rotation U₃; and Layer 4 entangles the register via U₄ = CNOT₀→₁, confirming exact Hilbert-space norm and metric preservation at every layer.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.6 \\\\ 0.8i \\\\ 0 \\\\ 0 \\end{bmatrix} \\in \\mathcal{H} = \\mathbb{C}^4',
        taggedValues: [
          {
            id: 'd18t1-v1',
            symbol: 'u = [0.6, 0.8i, 0, 0]^T,\\; v = [0.8, 0.6i, 0, 0]^T',
            latex: '\\|u+v\\|^2 = 3.92,\\quad \\|u-v\\|^2 = 0.08',
            valueDisplay: 'Complex Hilbert Space Pair (u, v)',
            tag: 'User-Defined',
            explanation: 'Demonstrates both the Parallelogram Law (3.92+0.08=4) and Polarization Identity (0.96).',
          },
          {
            id: 'd18t1-v2',
            symbol: 'd(U u, U v) = d(u, v) = \\sqrt{0.08}',
            latex: 'U^\\dagger U = I_4 \\implies \\text{Isometry on } \\mathcal{H}',
            valueDisplay: 'Hilbert Isometry Metric Constant',
            tag: 'Constant',
            explanation: 'Every unitary gate preserves distances, angles, and parallelogram areas in ℋ.',
          },
          {
            id: 'd18t1-v3',
            symbol: '|\\psi_4\\rangle = [0.8, 0, 0, 0.6]^T',
            latex: 'P(00) = 0.64,\\quad P(11) = 0.36',
            valueDisplay: 'Final Entangled State in ℋ = ℂ⁴',
            tag: 'Formula-Defined',
            explanation: 'Exact 4-layer state evolution with unit Hilbert norm verified at each layer.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Complex Phase Removal U₁ = diag(1, -i, 1, 1)',
            gateName: 'Phase Gate U₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\sum_{k=0}^{3} (U_1)_{j,k}\\,\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (1)(0.6) = 0.6,\\quad \\psi_{1,1} = (-i)(0.8i) = -0.8 i^2 = +0.8',
              '\\psi_{1,2} = 0,\\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Maps u → [0.6, 0.8, 0, 0]ᵀ and v → [0.8, 0.6, 0, 0]ᵀ; distance remains √((-0.2)²+(0.2)²) = √0.08',
              'Hilbert norm verified: 0.36 + 0.64 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.6 \\\\ 0.8 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.6^2 + 0.8^2 = 1.00',
            traceTokens: [
              { tokenId: 'd18t1-para', label: 'Parallelogram 3.92+0.08=4', latex: '\\|u+v\\|^2+\\|u-v\\|^2=4', role: 'intermediate' },
              { tokenId: 'd18t1-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0.6, 0.8, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Orthogonal Reset Reflection U₂ Onto |00⟩',
            gateName: 'Reset Reflector U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.6 & 0.8 & 0 & 0 \\\\ 0.8 & -0.6 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3} (U_2)_{j,k}\\,\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (0.6)(0.6) + (0.8)(0.8) = 0.36 + 0.64 = 1.0',
              '\\psi_{2,1} = (0.8)(0.6) + (-0.6)(0.8) = 0.48 - 0.48 = 0',
            ],
            arithmeticBreakdown: [
              'Collapses |ψ₁⟩ cleanly onto basis ket |00⟩ while mapping U₂U₁v → [0.96, 0.28, 0, 0]ᵀ (distance still √0.08!)',
              'Norm check: |1.0|² = 1.00',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 1.0 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix} = |00\\rangle',
            probabilityVerificationLatex: '|1.0|^2 = 1.00',
            traceTokens: [
              { tokenId: 'd18t1-l1', label: 'Input |ψ₁⟩', latex: '[0.6, 0.8, 0, 0]^T', role: 'input' },
              { tokenId: 'd18t1-l2', label: 'Reset |00⟩', latex: '[1, 0, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Subspace Givens Rotation U₃ Into {|00⟩, |10⟩}',
            gateName: 'Givens Rotation U₃',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle,\\quad \\psi_{3,j} = \\sum_{k=0}^{3} (U_3)_{j,k}\\,\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (0.8)(1) = 0.8,\\quad \\psi_{3,1} = 0,\\quad \\psi_{3,2} = (0.6)(1) = 0.6,\\quad \\psi_{3,3} = 0',
            ],
            arithmeticBreakdown: [
              'Prepares product state (0.8|0⟩ + 0.6|1⟩) ⊗ |0⟩ in ℋ = ℂ² ⊗ ℂ²',
              'Norm check: 0.64 + 0.36 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '0.8^2 + 0.6^2 = 1.00',
            traceTokens: [
              { tokenId: 'd18t1-l2', label: 'Input |00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd18t1-l3', label: 'Product |ψ₃⟩', latex: '[0.8, 0, 0.6, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Entangling CNOT₀→₁ Isometry on ℋ = ℂ⁴',
            gateName: 'CNOT₀→₁ Gate U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = \\text{CNOT}_{0\\to 1}|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3} (U_4)_{j,k}\\,\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.8,\\quad \\psi_{4,1} = 0,\\quad \\psi_{4,2} = 0,\\quad \\psi_{4,3} = 0.6',
            ],
            arithmeticBreakdown: [
              'Creates entangled state 0.8|00⟩ + 0.6|11⟩ while preserving exact pairwise distance d = √0.08 ≈ 0.2828 to evolved neighbor v',
              'Final Born distribution: P(00) = 0.64, P(11) = 0.36',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{bmatrix}',
            probabilityVerificationLatex: '0.8^2 + 0 + 0 + 0.6^2 = 1.00',
            traceTokens: [
              { tokenId: 'd18t1-hilb', label: 'Isometry d = √0.08', latex: 'd(U_4\\psi_3, U_4 v_3) = \\sqrt{0.08}', role: 'intermediate' },
              { tokenId: 'd18t1-l4', label: 'Entangled |ψ₄⟩', latex: '[0.8, 0, 0, 0.6]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\|u+v\\|^2 + \\|u-v\\|^2 = 3.92 + 0.08 = 4.00, \\qquad |\\psi_4\\rangle = 0.8|00\\rangle + 0.6|11\\rangle \\in \\mathcal{H}',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

u = Statevector([0.6, 0.8j, 0.0, 0.0])
v = Statevector([0.8, 0.6j, 0.0, 0.0])

# Verify Parallelogram Law & Polarization Identity
lhs = np.linalg.norm(u.data + v.data)**2 + np.linalg.norm(u.data - v.data)**2
rhs = 2 * np.linalg.norm(u.data)**2 + 2 * np.linalg.norm(v.data)**2
print("Parallelogram LHS == RHS:", round(lhs, 4), "==", round(rhs, 4))

U1 = Operator(np.diag([1, -1j, 1, 1]))
U2 = Operator([[0.6,0.8,0,0],[0.8,-0.6,0,0],[0,0,1,0],[0,0,0,1]])
U3 = Operator([[0.8,0,-0.6,0],[0,1,0,0],[0.6,0,0.8,0],[0,0,0,1]])
U4 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])

u4 = u.evolve(U1).evolve(U2).evolve(U3).evolve(U4)
v4 = v.evolve(U1).evolve(U2).evolve(U3).evolve(U4)

print("Initial d(u,v):", round(np.linalg.norm(u.data - v.data), 4))
print("Final d(u4,v4):", round(np.linalg.norm(u4.data - v4.data), 4))
print("Layer 4 |psi4>:", np.round(u4.data.real, 4))`,
        expectedOutput: `Parallelogram LHS == RHS: 4.0 == 4.0
Initial d(u,v): 0.2828
Final d(u4,v4): 0.2828
Layer 4 |psi4>: [0.8 0.  0.  0.6]`,
      },
      useCase: {
        title: 'Hilbert-Space State Representation & Isometry Validation in Qiskit / PennyLane',
        libraryMapping:
          'Qiskit `Statevector` enforces Hilbert-space structure in ℂ^(2^n), while the Hadamard Test circuit physically implements the Polarization Identity to measure Re⟨u|v⟩ and Im⟨u|v⟩ on quantum hardware.',
        algorithmicRole:
          'Provides the formal mathematical arena for all of quantum mechanics—guaranteeing orthonormal bases, orthogonal projections, and spectral decompositions exist.',
        classicalAnalogy:
          'Generalizes finite-dimensional Euclidean geometry ℝ³ to complex and infinite-dimensional function spaces (Fourier series in L²).',
      },
      recap: [
        'A Hilbert space ℋ is a complete complex inner-product space.',
        'The Parallelogram Law ‖u+v‖² + ‖u−v‖² = 2‖u‖² + 2‖v‖² uniquely characterizes inner-product norms.',
        'The Polarization Identity recovers ⟨u|v⟩ solely from Euclidean norm measurements.',
        'Unitary quantum circuits act as distance-preserving isometries on ℋ: d(Uu, Uv) = d(u, v).',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Hilbert Space Isometry Preservation & Final Entangled State 0.8|00⟩ + 0.6|11⟩',
      },
    },
    {
      id: 'd18-t2',
      dayNumber: 18,
      topicNumber: 2,
      title: 'Cauchy Sequences & Metric Completeness',
      subtitle:
        'Cauchy criterion ‖ψ^(m) − ψ^(n)‖ → 0, completeness (no missing limit holes), Solovay-Kitaev gate convergence, and iterative variational state convergence',
      definition: {
        intuition:
          'A sequence of vectors {|ψ^(n)⟩} in a metric space is called a Cauchy sequence if its terms eventually get arbitrarily close to EACH OTHER: for every ε > 0 there exists N such that ‖|ψ^(m)⟩ − |ψ^(n)⟩‖ < ε for all m, n ≥ N. A space is Metrically Complete if every Cauchy sequence actually converges to a limit vector INSIDE the space (for example, ℚ is incomplete because rational approximations to √2 leave a "hole", whereas ℝ, ℂⁿ, and Hilbert space L²(ℝ) have zero holes).',
        formalLatex:
          '\\forall \\varepsilon > 0,\\; \\exists N \\text{ s.t. } m, n \\ge N \\implies \\||\\psi^{(m)}\\rangle - |\\psi^{(n)}\\rangle\\|_2 < \\varepsilon \\implies \\exists |\\psi^*\\rangle \\in \\mathcal{H}: \\lim_{n\\to\\infty} |\\psi^{(n)}\\rangle = |\\psi^*\\rangle',
        keyTerms: [
          {
            term: 'Cauchy Sequence Criterion ‖ψ^(m) − ψ^(n)‖ < ε',
            traceId: 'd18t2-cauchy',
            description:
              'Tests convergence purely internally using pairwise step distances—crucial when the exact ground state |ψ*⟩ is unknown in advance!',
          },
          {
            term: 'Metric Completeness (No Missing Limit Points)',
            traceId: 'd18t2-comp',
            description:
              'Guarantees that infinite Fourier/Fock expansions ∑_{k=0}^∞ c_k |k⟩ and iterative VQE / Solovay-Kitaev sequences converge to valid quantum states in ℋ.',
          },
          {
            term: 'Monotonic Contraction Distance d_k = ‖ψ_k − ψ*‖₂',
            traceId: 'd18t2-dist',
            description:
              'Tracks shrinking Hilbert distance toward the target state across sequential unitary refinement layers.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Why does completeness matter for practical quantum computing? First, discrete gate sets like {H, T, CNOT} approximate arbitrary unitaries via a Cauchy sequence of finite gate products (the Solovay-Kitaev Theorem)—completeness guarantees the limit is a valid unitary in U(2ⁿ)! Second, VQE/QAOA optimizers cannot measure distance to the unknown ground state |ψ*⟩ directly, so they stop when consecutive iterates satisfy the Cauchy criterion ‖|ψ^(k)⟩ − |ψ^(k-1)⟩‖ < ε. Third, photonic bosonic modes require completeness of ℓ²(ℕ) so coherent states |α⟩ = e^(-|α|²/2)∑ (αⁿ/√n!)|n⟩ exist!',
        quantumDomains: [
          'Solovay-Kitaev Gate Synthesis Approximating Continuous Unitaries by Discrete {H, T} Sequences',
          'VQE & Quantum Imaginary-Time Evolution (QITE) Stopping Criteria via Cauchy Step Norm',
          'Coherent Optical States |α⟩ ∈ ℓ²(ℕ) in Continuous-Variable Bosonic Quantum Computing',
        ],
        coreIdentityLatex:
          'd(|\\psi_0\\rangle, |00\\rangle) = 1.4142 \\to 0.6325 \\to 0.3578 \\to 0.0759 \\to 0.0000',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\||\\psi_k\\rangle - |00\\rangle\\|_2 = \\sqrt{(1 - \\psi_{k,0})^2 + \\psi_{k,1}^2} = \\sqrt{2(1 - \\psi_{k,0})}',
        steps: [
          {
            stepNumber: 1,
            title: 'Measure Initial Hilbert Distance d₀ = ‖|01⟩ − |00⟩‖₂ = √2 ≈ 1.4142',
            formulaLatex:
              '|\\psi_0\\rangle = [0, 1, 0, 0]^T \\implies \\||\\psi_0\\rangle - |00\\rangle\\|_2 = \\sqrt{(-1)^2 + 1^2} = \\sqrt{2} \\approx 1.4142',
            explanation:
              'Orthogonal unit states sit at distance √2 in Hilbert space.',
            traceIds: ['d18t2-dist'],
          },
          {
            stepNumber: 2,
            title: 'Apply Exact Rational Pythagorean Contraction Layers U₁ (3-4-5) and U₂, U₃ (7-24-25)',
            formulaLatex:
              '|\\psi_1\\rangle = [0.8, 0.6, 0, 0]^T \\xrightarrow{U_2} [0.936, 0.352, 0, 0]^T \\xrightarrow{U_3} [0.99712, 0.07584, 0, 0]^T',
            explanation:
              'Each unitary layer strictly shrinks both the Cauchy step size and the residual distance to |00⟩ while staying 100% normalized.',
            traceIds: ['d18t2-cauchy', 'd18t2-l3'],
          },
          {
            stepNumber: 3,
            title: 'Verify Exact Completeness Limit |ψ₄⟩ = |00⟩ ∈ ℋ with Distance d₄ = 0.0000',
            formulaLatex:
              '\\||\\psi_3\\rangle - |00\\rangle\\|_2 = \\sqrt{2(1-0.99712)} = 0.0759 \\xrightarrow{U_4} \\||\\psi_4\\rangle - |00\\rangle\\|_2 = 0.0000',
            explanation:
              'The sequence converges cleanly to the unit-norm limit ket |00⟩ inside ℋ = ℂ⁴.',
            traceIds: ['d18t2-comp', 'd18t2-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Cauchy Contraction Sequence on the Unit Hypersphere Converging From |01⟩ to |00⟩',
        scenarioDescription:
          'Start at |ψ₀⟩ = |01⟩ = [0, 1, 0, 0]ᵀ (distance √2 ≈ 1.4142 from limit |00⟩) and apply 4 exact rational Givens-rotation refinement layers: Layer 1 uses the (3,4,5) rotation U₁ (d₁ = 0.6325); Layer 2 uses the (7,24,25) rotation U₂ (d₂ = 0.3578); Layer 3 applies the same (7,24,25) refinement U₃ = U₂ (d₃ = 0.0759, P(00) = 99.42%); and Layer 4 applies the exact residual closing rotation U₄ to hit the limit |ψ₄⟩ = |00⟩ (d₄ = 0.0000).',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad |\\psi^*\\rangle = |00\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd18t2-v1',
            symbol: '(0.6, 0.8)\\text{ and }(0.96, 0.28)\\text{ Givens Steps}',
            latex: '0.6^2+0.8^2=1,\\quad 0.96^2+0.28^2=1',
            valueDisplay: 'Exact Rational Contraction Steps',
            tag: 'User-Defined',
            explanation: 'Pythagorean rotations (3-4-5 and 7-24-25) yield exact decimal Cauchy iterates.',
          },
          {
            id: 'd18t2-v2',
            symbol: 'd(|\\psi_k\\rangle, |00\\rangle) = \\sqrt{2(1 - \\psi_{k,0})}',
            latex: '\\||\\psi_k\\rangle - |\\psi_{k-1}\\rangle\\|_2 \\to 0',
            valueDisplay: 'Hilbert Metric & Cauchy Step Formula',
            tag: 'Constant',
            explanation: 'Relates Euclidean chord distance directly to the inner product with |00⟩.',
          },
          {
            id: 'd18t2-v3',
            symbol: 'd_k: 1.4142 \\to 0.6325 \\to 0.3578 \\to 0.0759 \\to 0.0000',
            latex: '|\\psi_3\\rangle = [0.99712, 0.07584, 0, 0]^T,\\quad |\\psi_4\\rangle = |00\\rangle',
            valueDisplay: 'Monotonic Convergence Sequence',
            tag: 'Formula-Defined',
            explanation: 'Every intermediate state satisfies exact unit norm to 10 decimal places.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Coarse 3-4-5 Contraction Gate U₁ (d: 1.4142 → 0.6325)',
            gateName: 'Coarse Step U₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.6 & 0.8 & 0 & 0 \\\\ -0.8 & 0.6 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle,\\quad d_1 = \\||\\psi_1\\rangle - |00\\rangle\\|_2',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (0.8)(1) = 0.8,\\quad \\psi_{1,1} = (0.6)(1) = 0.6',
              'd_1 = \\sqrt{(0.8-1)^2 + 0.6^2} = \\sqrt{0.04 + 0.36} = \\sqrt{0.40} \\approx 0.6325',
            ],
            arithmeticBreakdown: [
              'Cauchy step distance ‖ψ₁ − ψ₀‖₂ = √(0.64 + 0.16) = 0.8944',
              'Distance to target |00⟩ cut by more than half: 1.4142 → 0.6325',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.8 \\\\ 0.6 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\quad d_1 = 0.6325',
            probabilityVerificationLatex: '0.8^2 + 0.6^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd18t2-dist', label: 'Distance d₁ = 0.6325', latex: 'd_1 = \\sqrt{0.40}', role: 'intermediate' },
              { tokenId: 'd18t2-l1', label: 'Iterate |ψ₁⟩', latex: '[0.8, 0.6, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Fine 7-24-25 Contraction Gate U₂ (d: 0.6325 → 0.3578)',
            gateName: 'Refinement Step U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.96 & 0.28 & 0 & 0 \\\\ -0.28 & 0.96 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad d_2 = \\||\\psi_2\\rangle - |00\\rangle\\|_2',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (0.96)(0.8) + (0.28)(0.6) = 0.768 + 0.168 = 0.936',
              '\\psi_{2,1} = (-0.28)(0.8) + (0.96)(0.6) = -0.224 + 0.576 = 0.352',
              'd_2 = \\sqrt{2(1 - 0.936)} = \\sqrt{0.128} \\approx 0.3578',
            ],
            arithmeticBreakdown: [
              'Cauchy step shrinks dramatically: ‖ψ₂ − ψ₁‖₂ = √(0.136² + (-0.248)²) = √0.08 ≈ 0.2828',
              'P(00) rises from 64.00% to 87.61% (0.936² = 0.876096)',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.936 \\\\ 0.352 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\quad d_2 = 0.3578',
            probabilityVerificationLatex: '0.936^2 + 0.352^2 = 0.8761 + 0.1239 = 1.0000',
            traceTokens: [
              { tokenId: 'd18t2-l1', label: 'Iterate |ψ₁⟩', latex: '[0.8, 0.6, 0, 0]^T', role: 'input' },
              { tokenId: 'd18t2-l2', label: 'Iterate |ψ₂⟩', latex: '[0.936, 0.352, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Second 7-24-25 Refinement U₃ = U₂ (d: 0.3578 → 0.0759)',
            gateName: 'Refinement Step U₃',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0.96 & 0.28 & 0 & 0 \\\\ -0.28 & 0.96 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle,\\quad d_3 = \\||\\psi_3\\rangle - |00\\rangle\\|_2',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (0.96)(0.936) + (0.28)(0.352) = 0.89856 + 0.09856 = 0.99712',
              '\\psi_{3,1} = (-0.28)(0.936) + (0.96)(0.352) = -0.26208 + 0.33792 = 0.07584',
              'd_3 = \\sqrt{2(1 - 0.99712)} = \\sqrt{0.00576} \\approx 0.0759',
            ],
            arithmeticBreakdown: [
              'Exact unit-norm sum: 0.99712² + 0.07584² = 0.9942482944 + 0.0057517056 = 1.0000000000!',
              'Fidelity with |00⟩ reaches 99.42% (distance d₃ = 0.0759)',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.99712 \\\\ 0.07584 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\quad d_3 = 0.0759',
            probabilityVerificationLatex: '0.99712^2 + 0.07584^2 = 0.9942 + 0.0058 = 1.0000',
            traceTokens: [
              { tokenId: 'd18t2-cauchy', label: 'Shrinking Residual d₃=0.0759', latex: 'd_3 = 0.0759', role: 'intermediate' },
              { tokenId: 'd18t2-l3', label: 'Iterate |ψ₃⟩', latex: '[0.99712, 0.07584, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Exact Limit-Closing Rotation U₄ Achieving |ψ₄⟩ = |00⟩ (d₄ = 0)',
            gateName: 'Limit Closure U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0.99712 & 0.07584 & 0 & 0 \\\\ -0.07584 & 0.99712 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\quad d_4 = \\||\\psi_4\\rangle - |00\\rangle\\|_2',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.99712^2 + 0.07584^2 = 1.0000',
              '\\psi_{4,1} = (-0.07584)(0.99712) + (0.99712)(0.07584) = 0',
              'd_4 = \\||\\psi_4\\rangle - |00\\rangle\\|_2 = 0.0000',
            ],
            arithmeticBreakdown: [
              'Final Cauchy step norm ‖ψ₄ − ψ₃‖₂ = 0.0759 → exact arrival at limit state |00⟩ ∈ ℋ',
              'Complete distance trace: 1.4142 → 0.6325 → 0.3578 → 0.0759 → 0.0000',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 1.0 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix} = |00\\rangle, \\quad d_4 = 0.0000',
            probabilityVerificationLatex: '|1.0|^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd18t2-comp', label: 'Limit State |00⟩ ∈ ℋ', latex: 'd_4 = 0', role: 'operator' },
              { tokenId: 'd18t2-l4', label: 'Converged |00⟩', latex: '[1, 0, 0, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'd(|\\psi_k\\rangle, |00\\rangle): 1.4142 \\to 0.6325 \\to 0.3578 \\to 0.0759 \\to 0.0000 \\implies |\\psi_k\\rangle \\to |00\\rangle \\in \\mathcal{H}',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

target = np.array([1.0, 0.0, 0.0, 0.0])
psi0 = Statevector([0.0, 1.0, 0.0, 0.0])

U1 = Operator([[0.6,0.8,0,0],[-0.8,0.6,0,0],[0,0,1,0],[0,0,0,1]])
U2 = Operator([[0.96,0.28,0,0],[-0.28,0.96,0,0],[0,0,1,0],[0,0,0,1]])
U4 = Operator([[0.99712,0.07584,0,0],[-0.07584,0.99712,0,0],[0,0,1,0],[0,0,0,1]])

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U2)
psi4 = psi3.evolve(U4)

states = [psi0, psi1, psi2, psi3, psi4]
dists = [round(np.linalg.norm(s.data - target), 4) for s in states]
steps = [round(np.linalg.norm(states[i].data - states[i-1].data), 4) for i in range(1, 5)]
print("Distances to |00>:", dists)
print("Cauchy step norms:", steps)
print("Layer 3:", np.round(psi3.data.real, 5))
print("Layer 4:", np.round(psi4.data.real, 4))`,
        expectedOutput: `Distances to |00>: [1.4142, 0.6325, 0.3578, 0.0759, 0.0]
Cauchy step norms: [0.8944, 0.2828, 0.2828, 0.0759]
Layer 3: [0.99712 0.07584 0.      0.     ]
Layer 4: [1. 0. 0. 0.]`,
      },
      useCase: {
        title: 'Solovay-Kitaev Gate Approximation & VQE Convergence Tol Check in Qiskit / SciPy',
        libraryMapping:
          'Qiskit’s `SolovayKitaev` transpiler pass and SciPy’s VQE optimizer (`tol=1e-6`) terminate precisely when consecutive Cauchy steps ‖U_(k) − U_(k-1)‖ drop below threshold.',
        algorithmicRole:
          'Guarantees mathematically that infinite series expansions (Trotter limits, Taylor matrix exponentials e^(-iHt) = ∑ (-iHt)ⁿ/n!, and photonic Fock states) exist as well-defined elements of Hilbert space.',
        classicalAnalogy:
          'Identical to gradient-descent convergence criteria ‖θ_(k) − θ_(k-1)‖ < ε in neural network training inside complete Euclidean parameter space ℝ^d.',
      },
      recap: [
        'A Cauchy sequence has pairwise distances ‖ψ^(m) − ψ^(n)‖ → 0 without referencing any external limit.',
        'Metric completeness guarantees every Cauchy sequence converges to a valid vector inside ℋ.',
        'Finite-dimensional ℂ^(2^n) is always complete; infinite-dimensional L²(ℝ) requires completeness by definition.',
        'Solovay-Kitaev gate synthesis and VQE optimization rely directly on Cauchy completeness.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.0,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Monotonic Cauchy Convergence Sequence Approaching North Pole |00⟩ (d → 0)',
      },
    },
    {
      id: 'd18-t3',
      dayNumber: 18,
      topicNumber: 3,
      title: 'Dual Space & the Riesz Representation Theorem',
      subtitle:
        'Bounded linear functionals f ∈ ℋ*, the Riesz Representation Theorem f(|ψ⟩) = ⟨φ_f|ψ⟩, anti-linear isomorphism ℋ ≅ ℋ*, and why Dirac bras exist',
      definition: {
        intuition:
          'The Dual Space ℋ* of a Hilbert space ℋ is the set of all continuous linear functionals f: ℋ → ℂ that eat a quantum state vector |ψ⟩ and output a complex scalar f(|ψ⟩). The Riesz Representation Theorem proves an extraordinary one-to-one correspondence: EVERY continuous linear functional f ∈ ℋ* is uniquely represented as an inner product against a single fixed ket |φ_f⟩ ∈ ℋ such that f(|ψ⟩) = ⟨φ_f|ψ⟩ for all |ψ⟩, with operator norm ‖f‖_op = ‖|φ_f⟩‖₂!',
        formalLatex:
          '\\forall f \\in \\mathcal{H}^*,\\; \\exists!\\,|\\phi_f\\rangle \\in \\mathcal{H} \\text{ s.t. } f(|\\psi\\rangle) = \\langle\\phi_f|\\psi\\rangle \\;\\forall |\\psi\\rangle \\in \\mathcal{H}, \\quad \\|f\\|_{\\text{op}} = \\||\\phi_f\\rangle\\|_2',
        keyTerms: [
          {
            term: 'Dual Space ℋ* (Linear Functionals f: ℋ → ℂ)',
            traceId: 'd18t3-dual',
            description:
              'Vector space of all linear scalar-valued maps on ℋ—literally the rigorous home of Dirac Bras ⟨φ|.',
          },
          {
            term: 'Unique Riesz Representer Ket |φ_f⟩ ∈ ℋ',
            traceId: 'd18t3-riesz',
            description:
              'Unique ket whose conjugate entries match the coefficients of f; notice f(ψ) = aψ₀ + bψ₁ ⟹ |φ_f⟩ = [a*, b*]ᵀ!',
          },
          {
            term: 'Operator Norm Isometry ‖f‖_op = ‖|φ_f⟩‖₂',
            traceId: 'd18t3-opn',
            description:
              'By Cauchy-Schwarz, max_{‖ψ‖=1} |f(ψ)| = ‖|φ_f⟩‖₂, attained uniquely along |ψ⟩ = |φ_f⟩/‖|φ_f⟩‖₂.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'The Riesz Representation Theorem IS the rigorous foundation of Dirac Bra-Ket Notation! Without Riesz, bras ⟨φ| (linear functionals in ℋ*) and kets |φ⟩ (state vectors in ℋ) would live in completely unrelated spaces. Riesz establishes the canonical anti-linear isomorphism |φ⟩ ↔ ⟨φ|, guaranteeing that every measurement amplitude functional f(|ψ⟩) corresponds to a unique physical state |φ_f⟩, and proves that every bounded operator A has a unique Hermitian adjoint A†!',
        quantumDomains: [
          'Rigorous Existence & Uniqueness of Dirac Bras ⟨φ| ∈ ℋ* Matching Kets |φ⟩ ∈ ℋ',
          'Proof of Existence of the Hermitian Adjoint Operator A† via Riesz Representation',
          'Linear Readout Functionals & Measurement Effects E = |φ_f⟩⟨φ_f| in Quantum Detection',
        ],
        coreIdentityLatex:
          'f(|\\psi\\rangle) = 0.6\\psi_0 - 0.8i\\psi_1 \\iff |\\phi_f\\rangle = \\begin{bmatrix}0.6\\\\+0.8i\\\\0\\\\0\\end{bmatrix}, \\qquad \\|f\\|_{\\text{op}} = \\sqrt{0.6^2 + |0.8i|^2} = 1.0',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'f(|\\psi\\rangle) = \\sum_{k=0}^{3} c_k \\psi_k = \\langle\\phi_f|\\psi\\rangle \\implies (|\\phi_f\\rangle)_k = c_k^*',
        steps: [
          {
            stepNumber: 1,
            title: 'Extract Unique Riesz Representer Ket |φ_f⟩ by Conjugating Functional Coefficients',
            formulaLatex:
              'f(|\\psi\\rangle) = 0.6\\psi_0 - 0.8i\\psi_1 \\implies |\\phi_f\\rangle = [(0.6)^*, (-0.8i)^*, 0, 0]^T = [0.6, +0.8i, 0, 0]^T',
            explanation:
              'Complex-conjugating -0.8i to +0.8i is the crucial anti-linear step of the Riesz isomorphism ℋ* → ℋ.',
            traceIds: ['d18t3-dual', 'd18t3-riesz'],
          },
          {
            stepNumber: 2,
            title: 'Compute Operator Norm ‖f‖_op = ‖|φ_f⟩‖₂ and Evaluate f(|ψ₀⟩)',
            formulaLatex:
              '\\|f\\|_{\\text{op}} = \\sqrt{0.6^2 + 0.8^2} = 1.0; \\quad f([0.8, 0.6i, 0, 0]^T) = (0.6)(0.8) - (0.8i)(0.6i) = 0.48 + 0.48 = 0.96',
            explanation:
              'Confirms |f(|ψ₀⟩)| = 0.96 ≤ ‖f‖_op ‖ψ₀‖ = 1.00.',
            traceIds: ['d18t3-opn'],
          },
          {
            stepNumber: 3,
            title: 'Identify Kernel Vector |ψ₁⟩ ∈ Ker(f) Where f(|ψ₁⟩) = 0',
            formulaLatex:
              'f([0.8, -0.6i, 0, 0]^T) = (0.6)(0.8) - (0.8i)(-0.6i) = 0.48 - 0.48 = 0 \\implies |\\psi_1\\rangle \\perp |\\phi_f\\rangle',
            explanation:
              'By Riesz, the kernel (null space) of a linear functional is ALWAYS the orthogonal complement of its representer ket |φ_f⟩!',
            traceIds: ['d18t3-riesz', 'd18t3-l1'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Riesz Functional Evaluation: Tracking f(|ψ_m⟩) = 0.6ψ_0 − 0.8iψ_1 = ⟨φ_f|ψ_m⟩ Through Kernel & Phase Recovery',
        scenarioDescription:
          'Define the dual functional f(|ψ⟩) = 0.6ψ₀ − 0.8iψ₁ ∈ ℋ* with unique Riesz ket |φ_f⟩ = [0.6, +0.8i, 0, 0]ᵀ and operator norm ‖f‖_op = 1. Starting from |ψ₀⟩ = [0.8, 0.6i, 0, 0]ᵀ (f(|ψ₀⟩) = 0.96), Layer 1 flips the phase of |01⟩ via U₁ = diag(1, -1, 1, 1) to drive the state directly into Ker(f) (f(|ψ₁⟩) = 0); Layer 2 rotates |01⟩ onto the real axis via U₂ = diag(1, i, 1, 1); Layer 3 reflects in {|00⟩, |01⟩} via U₃; and Layer 4 applies U₄ = diag(1, i, 1, 1), evaluating f(|ψ₄⟩) = 0.8000 exactly.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.8 \\\\ 0.6i \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad \\langle\\phi_f| = \\begin{bmatrix} 0.6 & -0.8i & 0 & 0 \\end{bmatrix} \\iff |\\phi_f\\rangle = \\begin{bmatrix} 0.6 \\\\ +0.8i \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd18t3-v1',
            symbol: 'f(|\\psi\\rangle) = 0.6\\psi_0 - 0.8i\\psi_1',
            latex: '|\\phi_f\\rangle = [0.6, +0.8i, 0, 0]^T,\\quad \\|f\\|_{\\text{op}} = 1.0',
            valueDisplay: 'Linear Functional & Unique Riesz Ket',
            tag: 'User-Defined',
            explanation: 'Demonstrates anti-linear conjugation between dual functional coefficients and ket amplitudes.',
          },
          {
            id: 'd18t3-v2',
            symbol: 'f(|\\psi\\rangle) = \\langle\\phi_f|\\psi\\rangle,\\quad |f(|\\psi\\rangle)| \\le \\|f\\|_{\\text{op}}\\|\\psi\\|_2',
            latex: '\\operatorname{Ker}(f) = |\\phi_f\\rangle^\\perp',
            valueDisplay: 'Riesz Representation & Kernel Orthogonality',
            tag: 'Constant',
            explanation: 'Fundamental Hilbert-space duality laws.',
          },
          {
            id: 'd18t3-v3',
            symbol: 'f(|\\psi_1\\rangle) = 0,\\; f(|\\psi_4\\rangle) = 0.8000',
            latex: '|\\psi_4\\rangle = [0.96, 0.28i, 0, 0]^T,\\quad 0.576 + 0.224 = 0.8000',
            valueDisplay: 'Exact Functional Trajectory Across 4 Layers',
            tag: 'Formula-Defined',
            explanation: 'Verified identical between explicit linear functional f(ψ) and Riesz bracket ⟨φ_f|ψ⟩.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Kernel Entry Gate U₁ = diag(1, -1, 1, 1) Driving f(|ψ₁⟩) = 0',
            gateName: 'Phase Flip U₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle,\\quad f(|\\psi_1\\rangle) = \\langle\\phi_f|\\psi_1\\rangle = 0.6\\psi_{1,0} - 0.8i\\psi_{1,1}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.8,\\quad \\psi_{1,1} = -0.6i',
              'f(|\\psi_1\\rangle) = (0.6)(0.8) - (0.8i)(-0.6i) = 0.48 + 0.48i^2 = 0.48 - 0.48 = 0',
            ],
            arithmeticBreakdown: [
              'Zero output proves |ψ₁⟩ lies in Ker(f), i.e., strictly orthogonal to the Riesz ket |φ_f⟩!',
              'Unit norm preserved: 0.64 + 0.36 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.8 \\\\ -0.6i \\\\ 0 \\\\ 0 \\end{bmatrix}, \\quad f(|\\psi_1\\rangle) = 0',
            probabilityVerificationLatex: '0.8^2 + |-0.6i|^2 = 1.00',
            traceTokens: [
              { tokenId: 'd18t3-riesz', label: 'Ker(f) = |φ_f⟩⊥', latex: 'f(|\\psi_1\\rangle) = 0', role: 'intermediate' },
              { tokenId: 'd18t3-l1', label: 'Kernel Ket |ψ₁⟩', latex: '[0.8, -0.6i, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Phase Rotation U₂ = diag(1, i, 1, 1) Leaving Kernel',
            gateName: 'Phase Gate U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad f(|\\psi_2\\rangle) = 0.6\\psi_{2,0} - 0.8i\\psi_{2,1}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.8,\\quad \\psi_{2,1} = (i)(-0.6i) = +0.6',
              'f(|\\psi_2\\rangle) = (0.6)(0.8) - (0.8i)(0.6) = 0.48 - 0.48i',
            ],
            arithmeticBreakdown: [
              'Magnitude |f(|ψ₂⟩)| = √(0.48² + 0.48²) = √0.4608 ≈ 0.6788 ≤ ‖f‖_op = 1.00',
              'Norm check: 0.64 + 0.36 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.8 \\\\ 0.6 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\quad f(|\\psi_2\\rangle) = 0.48 - 0.48i',
            probabilityVerificationLatex: '0.8^2 + 0.6^2 = 1.00',
            traceTokens: [
              { tokenId: 'd18t3-l1', label: 'Input |ψ₁⟩', latex: '[0.8, -0.6i, 0, 0]^T', role: 'input' },
              { tokenId: 'd18t3-l2', label: 'Real |ψ₂⟩', latex: '[0.8, 0.6, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Subspace Reflection U₃ Concentrating Amplitude Into |00⟩',
            gateName: 'Subspace Reflector U₃',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0.6 & 0.8 & 0 & 0 \\\\ 0.8 & -0.6 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle,\\quad f(|\\psi_3\\rangle) = 0.6\\psi_{3,0} - 0.8i\\psi_{3,1}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (0.6)(0.8) + (0.8)(0.6) = 0.96,\\quad \\psi_{3,1} = (0.8)(0.8) + (-0.6)(0.6) = 0.28',
              'f(|\\psi_3\\rangle) = (0.6)(0.96) - (0.8i)(0.28) = 0.576 - 0.224i',
            ],
            arithmeticBreakdown: [
              'Norm check: 0.96² + 0.28² = 0.9216 + 0.0784 = 1.0000',
              '|f(|ψ₃⟩)| = √(0.576² + 0.224²) = √(0.331776 + 0.050176) = √0.381952 ≈ 0.6180 ≤ 1.00',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.96 \\\\ 0.28 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\quad f(|\\psi_3\\rangle) = 0.576 - 0.224i',
            probabilityVerificationLatex: '0.9216 + 0.0784 = 1.0000',
            traceTokens: [
              { tokenId: 'd18t3-l2', label: 'Input |ψ₂⟩', latex: '[0.8, 0.6, 0, 0]^T', role: 'input' },
              { tokenId: 'd18t3-l3', label: 'Reflected |ψ₃⟩', latex: '[0.96, 0.28, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Riesz Phase Alignment U₄ = diag(1, i, 1, 1) Giving Purely Real f(|ψ₄⟩) = 0.80',
            gateName: 'Riesz Aligner U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\quad f(|\\psi_4\\rangle) = \\langle\\phi_f|\\psi_4\\rangle = 0.6\\psi_{4,0} - 0.8i\\psi_{4,1}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.96,\\quad \\psi_{4,1} = (i)(0.28) = 0.28i',
              'f(|\\psi_4\\rangle) = (0.6)(0.96) - (0.8i)(0.28i) = 0.576 + 0.224 = 0.8000',
            ],
            arithmeticBreakdown: [
              'Phase alignment turns -0.224i into +0.224, summing cleanly to exact 0.8000!',
              'Confirms Riesz Representation: explicit formula f(|ψ₄⟩) == inner product ⟨φ_f|ψ₄⟩ == 0.8000',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.96 \\\\ 0.28i \\\\ 0 \\\\ 0 \\end{bmatrix}, \\quad f(|\\psi_4\\rangle) = 0.8000',
            probabilityVerificationLatex: '0.96^2 + |0.28i|^2 = 0.9216 + 0.0784 = 1.0000',
            traceTokens: [
              { tokenId: 'd18t3-opn', label: 'f(|ψ₄⟩) = 0.80 ≤ ‖f‖=1', latex: '\\langle\\phi_f|\\psi_4\\rangle = 0.80', role: 'intermediate' },
              { tokenId: 'd18t3-l4', label: 'Final |ψ₄⟩', latex: '[0.96, 0.28i, 0, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'f(|\\psi\\rangle) = 0.6\\psi_0 - 0.8i\\psi_1 \\equiv \\langle\\phi_f|\\psi\\rangle: \\quad 0.96 \\to 0 \\to 0.48-0.48i \\to 0.576-0.224i \\to 0.8000',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

# Linear functional f(psi) = 0.6*psi[0] - 0.8j*psi[1] and its unique Riesz ket |phi_f>
def f_functional(sv):
    return 0.6 * sv.data[0] - 0.8j * sv.data[1]

phi_f = Statevector([0.6, 0.8j, 0.0, 0.0])  # Conjugated coefficients!
psi0 = Statevector([0.8, 0.6j, 0.0, 0.0])

U1 = Operator(np.diag([1, -1, 1, 1]))
U2 = Operator(np.diag([1, 1j, 1, 1]))
U3 = Operator([[0.6,0.8,0,0],[0.8,-0.6,0,0],[0,0,1,0],[0,0,0,1]])
U4 = Operator(np.diag([1, 1j, 1, 1]))

states = [psi0]
for U in [U1, U2, U3, U4]:
    states.append(states[-1].evolve(U))

f_vals = [np.round(f_functional(s), 4) for s in states]
riesz_vals = [np.round(phi_f.inner(s), 4) for s in states]
print("f(|psi_m>):     ", f_vals)
print("<phi_f|psi_m>:  ", riesz_vals)
print("Exact Riesz Match:", np.allclose(f_vals, riesz_vals))`,
        expectedOutput: `f(|psi_m>):      [(0.96+0j), 0j, (0.48-0.48j), (0.576-0.224j), (0.8+0j)]
<phi_f|psi_m>:   [(0.96+0j), 0j, (0.48-0.48j), (0.576-0.224j), (0.8+0j)]
Exact Riesz Match: True`,
      },
      useCase: {
        title: 'Linear Readout Functionals & Adjoint Differentiation in PennyLane / Qiskit',
        libraryMapping:
          'Every scalar measurement readout functional in PennyLane/Qiskit maps via the Riesz Representation Theorem to a dual bra `⟨φ_f|`, which enables reverse-mode adjoint differentiation (`diff_method="adjoint"`) in O(1) memory.',
        algorithmicRole:
          'Provides the theoretical guarantee that Dirac bras ⟨φ| exhaust all continuous linear functionals on ℋ and that every quantum operator A possesses a unique adjoint A†.',
        classicalAnalogy:
          'Mirrors how every linear neuron layer y = wᵀx in machine learning is uniquely parameterized by a single weight vector w of the same dimension as input x.',
      },
      recap: [
        'The Dual Space ℋ* consists of all continuous linear functionals f: ℋ → ℂ.',
        'Riesz Representation Theorem: every f ∈ ℋ* has a unique ket |φ_f⟩ ∈ ℋ such that f(|ψ⟩) = ⟨φ_f|ψ⟩.',
        'The mapping ℋ → ℋ* is anti-linear (conjugates coefficients), rigorously defining Dirac bras ⟨φ|.',
        'The kernel Ker(f) = {ψ : f(ψ) = 0} is always the orthogonal complement |φ_f⟩⊥.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.5679,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption: 'Riesz Functional Representer Ket |φ_f⟩ vs. Aligned State [0.96, 0.28i]ᵀ on the Bloch Sphere',
      },
    },
    {
      id: 'd18-t4',
      dayNumber: 18,
      topicNumber: 4,
      title: 'Single-Qubit State Space & Bloch Sphere Geometry',
      subtitle:
        'Projective state space ℂℙ¹ ≅ S², Bloch parameterization |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩, Pauli coordinates r = (⟨X⟩, ⟨Y⟩, ⟨Z⟩), and antipodal orthogonality',
      definition: {
        intuition:
          'A normalized single-qubit state |ψ⟩ = α|0⟩ + β|1⟩ ∈ ℂ² has 4 real numbers minus 1 normalization constraint (|α|²+|β|²=1) minus 1 unobservable global phase e^(iγ), leaving exactly 2 real degrees of freedom: polar angle θ ∈ [0, π] and azimuthal angle φ ∈ [0, 2π)! Writing |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩ maps every physical single-qubit pure state bijectively onto a unique unit vector r = (sin θ cos φ, sin θ sin φ, cos θ) = (⟨X⟩, ⟨Y⟩, ⟨Z⟩) on the 3D Bloch Sphere S²!',
        formalLatex:
          '|\\psi(\\theta,\\phi)\\rangle = \\cos\\!\\left(\\frac{\\theta}{2}\\right)|0\\rangle + e^{i\\phi}\\sin\\!\\left(\\frac{\\theta}{2}\\right)|1\\rangle \\longleftrightarrow \\mathbf{r} = \\begin{bmatrix}\\langle X\\rangle \\\\ \\langle Y\\rangle \\\\ \\langle Z\\rangle\\end{bmatrix} = \\begin{bmatrix}\\sin\\theta\\cos\\phi \\\\ \\sin\\theta\\sin\\phi \\\\ \\cos\\theta\\end{bmatrix}',
        keyTerms: [
          {
            term: 'Half-Angle Polar Parameter θ/2 (Antipodal Orthogonality)',
            traceId: 'd18t4-half',
            description:
              'Orthogonal states |0⟩ (θ=0, North Pole) and |1⟩ (θ=π, South Pole) sit 180° apart on the Bloch sphere instead of 90°!',
          },
          {
            term: 'Pauli Expectation Vector r = (⟨X⟩, ⟨Y⟩, ⟨Z⟩)',
            traceId: 'd18t4-pauli',
            description:
              'Directly extracts the 3D Bloch coordinates (x, y, z) from any state |ψ⟩—automatically invariant under global phase e^(iγ).',
          },
          {
            term: 'SU(2) Gates as 3D Bloch Sphere Rotations',
            traceId: 'd18t4-rot',
            description:
              'S rotates +90° around Z, Z rotates 180° around Z, and X rotates 180° around X on the 3D Bloch sphere.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'The Bloch Sphere transforms abstract 2D complex Hilbert space ℂ² into tangible 3D Euclidean geometry! Every single-qubit gate (H, X, Y, Z, S, T, R_x, R_y, R_z) becomes an immediate visual 3D rotation of the unit arrow r on the sphere surface, while noisy decoherence (dephasing, amplitude damping) shrinks the arrow smoothly into the interior ball (‖r‖ < 1, mixed states)!',
        quantumDomains: [
          'Visualizing Single-Qubit Gates (H, X, Y, Z, S, T) as Exact 3D Axis Rotations on S²',
          'Quantum State Tomography Reconstructing r = (⟨X⟩, ⟨Y⟩, ⟨Z⟩) from 3 Measurement Bases',
          'Distinguishing Pure States (Surface ‖r‖ = 1) from Noisy Mixed States (Interior ‖r‖ < 1)',
        ],
        coreIdentityLatex:
          '\\mathbf{r} = (0,0,1) \\xrightarrow{R_y(\\theta_1)} (0.96,0,0.28) \\xrightarrow{S} (0,0.96,0.28) \\xrightarrow{Z} (0,-0.96,0.28) \\xrightarrow{X} (0,0.96,-0.28)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'x = 2\\operatorname{Re}(\\alpha^*\\beta), \\qquad y = 2\\operatorname{Im}(\\alpha^*\\beta), \\qquad z = |\\alpha|^2 - |\\beta|^2, \\qquad x^2 + y^2 + z^2 = 1',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Half-Angle Double-Angle Trig Link Between Amplitudes and Bloch Coordinates',
            formulaLatex:
              '\\alpha = 0.8 = \\cos(\\theta/2),\\; \\beta = 0.6 = \\sin(\\theta/2) \\implies x = 2(0.8)(0.6) = 0.96 = \\sin\\theta,\\quad z = 0.8^2 - 0.6^2 = 0.28 = \\cos\\theta',
            explanation:
              'Double-angle identities sin(θ) = 2sin(θ/2)cos(θ/2) and cos(θ) = cos²(θ/2) − sin²(θ/2) explain why the sphere uses θ while the ket uses θ/2!',
            traceIds: ['d18t4-half', 'd18t4-l1'],
          },
          {
            stepNumber: 2,
            title: 'Track 90° and 180° Azimuthal Rotations Under S ⊗ I₂ and Z ⊗ I₂',
            formulaLatex:
              'S: (0.96, 0, 0.28) \\mapsto (0, 0.96, 0.28); \\qquad Z: (0, 0.96, 0.28) \\mapsto (0, -0.96, 0.28)',
            explanation:
              'Multiplying β by i adds +π/2 to azimuthal phase φ (x → y); multiplying by -1 adds +π (y → -y).',
            traceIds: ['d18t4-rot', 'd18t4-l2', 'd18t4-l3'],
          },
          {
            stepNumber: 3,
            title: 'Verify Global-Phase Invariance of r = (⟨X⟩, ⟨Y⟩, ⟨Z⟩) After X ⊗ I₂',
            formulaLatex:
              '|q_A\\rangle = -0.6i|0\\rangle + 0.8|1\\rangle \\implies x = 0,\\; y = 2\\operatorname{Im}((+0.6i)(0.8)) = +0.96,\\; z = 0.36 - 0.64 = -0.28',
            explanation:
              'Even though α = -0.6i carries a global phase, Pauli expectations yield the exact 180° X-rotated Bloch vector (0, +0.96, -0.28)!',
            traceIds: ['d18t4-pauli', 'd18t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer 3D Bloch Sphere Trajectory in 2-Qubit Register (Qubit A ⊗ |0⟩): R_y → S → Z → X Exact Pauli Tracking',
        scenarioDescription:
          'Embed Qubit A inside a 2-qubit 4×4 register |ψ₀⟩ = |0⟩_A ⊗ |0⟩_B = [1, 0, 0, 0]ᵀ (North Pole r₀ = (0, 0, +1)) and evolve through 4 sequential 4×4 local operators U_m = G_m ⊗ I₂ while computing both the exact 4×1 complex statevector and Qubit A’s exact 3D Bloch vector r_A = (⟨X⊗I⟩, ⟨Y⊗I⟩, ⟨Z⊗I⟩): Layer 1 applies R_y(θ₁) ⊗ I₂ (cos(θ₁/2)=0.8, sin(θ₁/2)=0.6); Layer 2 applies S ⊗ I₂ (+90° around Z); Layer 3 applies Z ⊗ I₂ (180° around Z); and Layer 4 applies X ⊗ I₂ (180° around X).',
        initialStateLatex:
          '|\\psi_0\\rangle = |0\\rangle_A \\otimes |0\\rangle_B = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad \\mathbf{r}_0 = (0,\\, 0,\\, +1)',
        taggedValues: [
          {
            id: 'd18t4-v1',
            symbol: '\\cos(\\theta_1/2) = 0.8,\\; \\sin(\\theta_1/2) = 0.6',
            latex: '\\theta_1 = 2\\arccos(0.8) \\approx 73.74^\\circ,\\quad \\sin\\theta_1 = 0.96,\\; \\cos\\theta_1 = 0.28',
            valueDisplay: 'Exact Rational Bloch Polar Angle θ₁',
            tag: 'User-Defined',
            explanation: 'Yields exact 2-decimal 3D Bloch coordinates (0.96, 0, 0.28) with 0.96² + 0.28² = 1.',
          },
          {
            id: 'd18t4-v2',
            symbol: 'X \\otimes I_2,\\; Y \\otimes I_2,\\; Z \\otimes I_2',
            latex: '\\mathbf{r}_A = (\\langle X\\otimes I_2\\rangle,\\; \\langle Y\\otimes I_2\\rangle,\\; \\langle Z\\otimes I_2\\rangle)',
            valueDisplay: 'Pauli Coordinate Observables',
            tag: 'Constant',
            explanation: 'Canonical Hermitian observables extracting 3D Bloch sphere coordinates.',
          },
          {
            id: 'd18t4-v3',
            symbol: '\\mathbf{r}_4 = (0,\\, +0.96,\\, -0.28),\\quad \\|\\mathbf{r}_4\\|_2 = 1.0000',
            latex: '|\\psi_4\\rangle = [-0.6i,\\, 0,\\, 0.8,\\, 0]^T,\\quad P(00) = 0.36,\\; P(10) = 0.64',
            valueDisplay: 'Final Southern-Hemisphere Bloch Vector',
            tag: 'Formula-Defined',
            explanation: 'Exact 180° X-axis rotation of (0, -0.96, +0.28) → (0, +0.96, -0.28).',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Polar Tilt U₁ = R_y(θ₁) ⊗ I₂ From North Pole to (0.96, 0, 0.28)',
            gateName: 'R_y(73.74°) ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle,\\quad \\mathbf{r}_1 = (2\\operatorname{Re}(\\alpha^*\\beta),\\, 2\\operatorname{Im}(\\alpha^*\\beta),\\, |\\alpha|^2-|\\beta|^2)',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.8,\\; \\psi_{1,2} = 0.6 \\implies |q_A\\rangle = 0.8|0\\rangle + 0.6|1\\rangle',
              'x_1 = 2(0.8)(0.6) = 0.96,\\quad y_1 = 0,\\quad z_1 = 0.64 - 0.36 = 0.28',
            ],
            arithmeticBreakdown: [
              'Tilts Bloch arrow by 73.74° from +Z toward +X in the XZ meridian plane',
              'Bloch radius check: 0.96² + 0² + 0.28² = 0.9216 + 0.0784 = 1.0000 (pure state on surface S²)',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix}, \\quad \\mathbf{r}_1 = (0.96,\\, 0,\\, 0.28)',
            probabilityVerificationLatex: '0.8^2 + 0.6^2 = 1.0000,\\quad \\|\\mathbf{r}_1\\|^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd18t4-half', label: 'Half-Angle θ₁/2 → θ₁', latex: '\\mathbf{r}_1 = (0.96,0,0.28)', role: 'intermediate' },
              { tokenId: 'd18t4-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0.8, 0, 0.6, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Azimuthal +90° Z-Rotation U₂ = S ⊗ I₂ → (0, +0.96, 0.28)',
            gateName: 'S-Gate S ⊗ I₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (S\\otimes I_2)|\\psi_1\\rangle,\\quad \\mathbf{r}_2 = R_z(+90^\\circ)\\mathbf{r}_1',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.8,\\quad \\psi_{2,2} = 0.6i',
              '\\alpha^*\\beta = (0.8)(0.6i) = 0.48i \\implies x_2 = 0,\\quad y_2 = 2(0.48) = +0.96,\\quad z_2 = 0.28',
            ],
            arithmeticBreakdown: [
              'Rotates Bloch vector +90° counter-clockwise around the Z-axis from +X into +Y',
              'Latitude z = 0.28 and Born probabilities [0.64, 0.36] remain completely unchanged!',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6i \\\\ 0 \\end{bmatrix}, \\quad \\mathbf{r}_2 = (0,\\, +0.96,\\, 0.28)',
            probabilityVerificationLatex: '|0.8|^2 + |0.6i|^2 = 1.0000,\\quad \\|\\mathbf{r}_2\\|^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd18t4-rot', label: 'S = R_z(+90°)', latex: '\\mathbf{r}_2 = (0, 0.96, 0.28)', role: 'operator' },
              { tokenId: 'd18t4-l2', label: 'Layer 2 |ψ₂⟩', latex: '[0.8, 0, 0.6i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Azimuthal 180° Z-Rotation U₃ = Z ⊗ I₂ → (0, -0.96, 0.28)',
            gateName: 'Pauli-Z Z ⊗ I₂',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (Z\\otimes I_2)|\\psi_2\\rangle,\\quad \\mathbf{r}_3 = R_z(180^\\circ)\\mathbf{r}_2',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.8,\\quad \\psi_{3,2} = (-1)(0.6i) = -0.6i',
              '\\alpha^*\\beta = (0.8)(-0.6i) = -0.48i \\implies x_3 = 0,\\quad y_3 = -0.96,\\quad z_3 = +0.28',
            ],
            arithmeticBreakdown: [
              'Rotates 180° around the Z-axis, swinging the arrow from +Y to -Y at constant latitude z = +0.28',
              'Bloch radius check: 0² + (-0.96)² + 0.28² = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ -0.6i \\\\ 0 \\end{bmatrix}, \\quad \\mathbf{r}_3 = (0,\\, -0.96,\\, 0.28)',
            probabilityVerificationLatex: '|0.8|^2 + |-0.6i|^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd18t4-l2', label: 'Input |ψ₂⟩', latex: '[0.8, 0, 0.6i, 0]^T', role: 'input' },
              { tokenId: 'd18t4-l3', label: 'Layer 3 |ψ₃⟩', latex: '[0.8, 0, -0.6i, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Bit-Flip 180° X-Rotation U₄ = X ⊗ I₂ → (0, +0.96, -0.28)',
            gateName: 'Pauli-X X ⊗ I₂',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (X\\otimes I_2)|\\psi_3\\rangle,\\quad \\mathbf{r}_4 = R_x(180^\\circ)\\mathbf{r}_3',
            substitutionStepsLatex: [
              '\\psi_{4,0} = -0.6i,\\quad \\psi_{4,2} = 0.8',
              '\\alpha^*\\beta = (+0.6i)(0.8) = +0.48i \\implies x_4 = 0,\\quad y_4 = +0.96,\\quad z_4 = 0.36 - 0.64 = -0.28',
            ],
            arithmeticBreakdown: [
              '180° rotation around X keeps x fixed and negates both y (-0.96 → +0.96) and z (+0.28 → -0.28)!',
              'Final Southern-Hemisphere state has P(00) = 0.36, P(10) = 0.64 and exact unit Bloch norm ‖r₄‖ = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} -0.6i \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{bmatrix}, \\quad \\mathbf{r}_4 = (0,\\, +0.96,\\, -0.28)',
            probabilityVerificationLatex: '|-0.6i|^2 + 0.8^2 = 0.36 + 0.64 = 1.0000,\\quad \\|\\mathbf{r}_4\\|^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd18t4-pauli', label: 'Pauli r₄ = (0, 0.96, -0.28)', latex: '(\\langle X\\rangle,\\langle Y\\rangle,\\langle Z\\rangle)', role: 'intermediate' },
              { tokenId: 'd18t4-l4', label: 'Final |ψ₄⟩', latex: '[-0.6i, 0, 0.8, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\mathbf{r}_0=(0,0,1) \\xrightarrow{R_y} (0.96,0,0.28) \\xrightarrow{S} (0,0.96,0.28) \\xrightarrow{Z} (0,-0.96,0.28) \\xrightarrow{X} (0,0.96,-0.28)',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

I2 = np.eye(2)
X = np.array([[0,1],[1,0]])
Y = np.array([[0,-1j],[1j,0]])
Z = np.array([[1,0],[0,-1]])
S = np.diag([1, 1j])
Ry = np.array([[0.8, -0.6], [0.6, 0.8]])

XI, YI, ZI = Operator(np.kron(X, I2)), Operator(np.kron(Y, I2)), Operator(np.kron(Z, I2))
def bloch_A(sv):
    return [round(sv.expectation_value(P).real, 4) for P in (XI, YI, ZI)]

psi0 = Statevector([1, 0, 0, 0])
psi1 = psi0.evolve(Operator(np.kron(Ry, I2)))
psi2 = psi1.evolve(Operator(np.kron(S, I2)))
psi3 = psi2.evolve(Operator(np.kron(Z, I2)))
psi4 = psi3.evolve(Operator(np.kron(X, I2)))

for idx, s in enumerate([psi0, psi1, psi2, psi3, psi4]):
    print(f"Layer {idx} Bloch r_A:", bloch_A(s))
print("Layer 4 Statevector:", np.round(psi4.data, 4))`,
        expectedOutput: `Layer 0 Bloch r_A: [0.0, 0.0, 1.0]
Layer 1 Bloch r_A: [0.96, 0.0, 0.28]
Layer 2 Bloch r_A: [0.0, 0.96, 0.28]
Layer 3 Bloch r_A: [0.0, -0.96, 0.28]
Layer 4 Bloch r_A: [0.0, 0.96, -0.28]
Layer 4 Statevector: [0. -0.6j 0. +0.j  0.8+0.j  0. +0.j ]`,
      },
      useCase: {
        title: '3D Bloch Sphere Visualization & Single-Qubit Pulse Calibration in Qiskit Visualization',
        libraryMapping:
          'Qiskit `plot_bloch_multivector(psi)` computes the exact Pauli expectation triples `(⟨X⟩, ⟨Y⟩, ⟨Z⟩)` on each qubit to render the 3D Bloch sphere trajectory—the exact same math powering the interactive 3D Bloch Sphere right above!',
        algorithmicRole:
          'Provides complete geometric intuition for single-qubit compilation (Euler Z-Y-Z decomposition), Ramsey interferometry, and T₁/T₂ hardware decoherence calibration.',
        classicalAnalogy:
          'Directly corresponds to the Poincaré Sphere used in optical engineering to represent light polarization states (horizontal, vertical, diagonal, and circular).',
      },
      recap: [
        'Any pure single-qubit state maps bijectively onto the 3D Bloch sphere S² via |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩.',
        'Bloch coordinates r = (⟨X⟩, ⟨Y⟩, ⟨Z⟩) = (sin θ cos φ, sin θ sin φ, cos θ) are invariant under global phase.',
        'Orthogonal states sit at antipodal (180° opposite) poles on the Bloch sphere because of the half-angle θ/2.',
        'All single-qubit SU(2) gates enact rigid 3D rotations of the Bloch vector; pure states satisfy ‖r‖ = 1.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption: 'Final 3D Bloch Sphere Vector r₄ = (0, +0.96, -0.28) (θ = 106.26°, φ = 90°) After R_y → S → Z → X',
      },
    },
  ],
};
