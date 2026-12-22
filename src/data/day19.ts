import { DayModule } from '../types/syllabus';

export const day19Module: DayModule = {
  dayNumber: 19,
  phaseTitle: 'Phase 3: Advanced Linear Algebra & Hilbert Spaces (Days 17–24)',
  dayTheme:
    'Pauli Matrices & Algebraic Identities, Commutators & Anti-Commutators, Real Eigenvalues of Hermitian Operators & Unitary Norm/Angle Preservation',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 18 Verified): Audited all 4 topics of Day 18 (Formal Definition of a Hilbert Space ℋ, Cauchy Sequences & Metric Completeness, Dual Space & Riesz Representation Theorem, and Single-Qubit State Space & Bloch Sphere Geometry) against all 7 mandatory sections, 4×4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.',
  topics: [
    {
      id: 'd19-t1',
      dayNumber: 19,
      topicNumber: 1,
      title: 'Pauli Matrices (σₓ, σᵧ, σ_z) & Their Algebraic Identities',
      subtitle:
        'Simultaneously Hermitian, unitary, involutory (σⱼ² = I), and traceless matrices; cyclic multiplication σₓσᵧ = iσ_z; and Pauli basis expansion of ℂ^(2×2)',
      definition: {
        intuition:
          'The three Pauli matrices σₓ (X), σᵧ (Y), and σ_z (Z) are the fundamental building blocks of quantum computing. Every Pauli matrix is simultaneously Hermitian (σⱼ† = σⱼ), Unitary (σⱼ†σⱼ = I₂), Involutory (σⱼ² = I₂, so it is its own inverse), Traceless (Tr(σⱼ) = 0), and has determinant −1 with eigenvalues +1 and −1. Together with I₂, the 4 Pauli matrices form an orthogonal basis for ALL 2×2 complex matrices, and their n-fold tensor products (Pauli strings) span all 2ⁿ×2ⁿ quantum operators!',
        formalLatex:
          '\\sigma_x = \\begin{bmatrix}0 & 1\\\\1 & 0\\end{bmatrix},\\; \\sigma_y = \\begin{bmatrix}0 & -i\\\\i & 0\\end{bmatrix},\\; \\sigma_z = \\begin{bmatrix}1 & 0\\\\0 & -1\\end{bmatrix},\\quad \\sigma_j\\sigma_k = \\delta_{jk}I_2 + i\\sum_{l}\\varepsilon_{jkl}\\sigma_l',
        keyTerms: [
          {
            term: 'Involution & Eigenvalues σⱼ² = I₂ (λ = ±1)',
            traceId: 'd19t1-inv',
            description:
              'Applying any Pauli gate twice returns the identity I₂, making every Pauli gate both a valid unitary gate and a binary ±1 observable.',
          },
          {
            term: 'Cyclic Multiplication σₓσᵧ = iσ_z (Levi-Civita ε_{jkl})',
            traceId: 'd19t1-cyc',
            description:
              'Forward cyclic products give +i times the third Pauli (XY = iZ, YZ = iX, ZX = iY); reversing the order flips the sign (YX = −iZ).',
          },
          {
            term: 'Two-Qubit Pauli String Composition (σₐ⊗σ_b)(σ_c⊗σ_d)',
            traceId: 'd19t1-str',
            description:
              'Tensor-product Pauli strings multiply slot-by-slot: (σₐσ_c) ⊗ (σ_bσ_d), accumulating scalar phases ∈ {±1, ±i}.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Pauli matrices underpin almost every layer of quantum computing: X is the quantum bit-flip, Z is the phase-flip, Y = iXZ combines both, every VQE molecular Hamiltonian is decomposed as a weighted sum of Pauli strings H = ∑ cₖ Pₖ (Qiskit SparsePauliOp), and Quantum Error Correction (stabilizer codes) detects and corrects arbitrary continuous noise by projecting it into discrete X, Y, Z Pauli errors!',
        quantumDomains: [
          'Pauli String Decomposition of Molecular Hamiltonians H = ∑ cₖ Pₖ in VQE',
          'Stabilizer Quantum Error Correction (Discretizing Continuous Noise into X, Y, Z Errors)',
          'Basis for SU(2) Infinitesimal Rotations & Single-Qubit Gate Synthesis',
        ],
        coreIdentityLatex:
          '(\\sigma_y \\otimes \\sigma_z)(\\sigma_x \\otimes \\sigma_y) = (\\sigma_y\\sigma_x) \\otimes (\\sigma_z\\sigma_y) = (-i\\sigma_z) \\otimes (-i\\sigma_x) = -(\\sigma_z \\otimes \\sigma_x)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\sigma_a\\sigma_b = \\delta_{ab}I_2 + i\\varepsilon_{abc}\\sigma_c, \\qquad \\operatorname{Tr}(\\sigma_a\\sigma_b) = 2\\delta_{ab}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Anti-Cyclic Products σᵧσₓ = −iσ_z and σ_zσᵧ = −iσₓ',
            formulaLatex:
              '\\sigma_y\\sigma_x = \\begin{bmatrix}0 & -i\\\\i & 0\\end{bmatrix}\\begin{bmatrix}0 & 1\\\\1 & 0\\end{bmatrix} = \\begin{bmatrix}-i & 0\\\\0 & i\\end{bmatrix} = -i\\sigma_z',
            explanation:
              'Because ε_{yxz} = −1, reversing the cyclic order flips the imaginary phase from +i to −i.',
            traceIds: ['d19t1-cyc'],
          },
          {
            stepNumber: 2,
            title: 'Collapse Tensor-Product Pauli Strings via Mixed-Product Identity',
            formulaLatex:
              '(\\sigma_y \\otimes \\sigma_z)(\\sigma_x \\otimes \\sigma_y) = (-i\\sigma_z)\\otimes(-i\\sigma_x) = (-i)^2(\\sigma_z\\otimes\\sigma_x) = -(\\sigma_z\\otimes\\sigma_x)',
            explanation:
              'Two factors of (−i) multiply to (−i)² = −1, converting two complex Pauli strings into a purely real negated string!',
            traceIds: ['d19t1-str', 'd19t1-l2'],
          },
          {
            stepNumber: 3,
            title: 'Apply Involution (σ_z ⊗ σₓ)² = I₄ to Verify Global Sign Flip',
            formulaLatex:
              '(\\sigma_z\\otimes\\sigma_x)\\bigl[-(\\sigma_z\\otimes\\sigma_x)\\bigr] = -(\\sigma_z^2 \\otimes \\sigma_x^2) = -(I_2 \\otimes I_2) = -I_4',
            explanation:
              'Multiplying by Layer 3 U₃ = σ_z ⊗ σₓ collapses the 3-layer product exactly to −I₄, returning −|ψ₀⟩!',
            traceIds: ['d19t1-inv', 'd19t1-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Two-Qubit Pauli String Cascade: Verifying Cyclic Phase Collapse and Involution on |ψ₀⟩ = [0.28, 0.96, 0, 0]ᵀ',
        scenarioDescription:
          'Initialize a 2-qubit state |ψ₀⟩ = 0.28|00⟩ + 0.96|01⟩ (exact 7-24-25 Pythagorean amplitudes: 0.28² + 0.96² = 1.0000) and apply four sequential 4×4 Pauli string operators: Layer 1 U₁ = σₓ ⊗ σᵧ; Layer 2 U₂ = σᵧ ⊗ σ_z (demonstrating (−i)(−i) = −1 phase collapse); Layer 3 U₃ = σ_z ⊗ σₓ (collapsing U₃U₂U₁ = −I₄ to recover −|ψ₀⟩); and Layer 4 U₄ = −(σₓ ⊗ σ_z), flipping into {|10⟩, |11⟩}.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.28 \\\\ 0.96 \\\\ 0 \\\\ 0 \\end{bmatrix} = 0.28|00\\rangle + 0.96|01\\rangle',
        taggedValues: [
          {
            id: 'd19t1-v1',
            symbol: '\\alpha_0 = 0.28,\\; \\alpha_1 = 0.96',
            latex: '0.28^2 + 0.96^2 = 0.0784 + 0.9216 = 1.0000',
            valueDisplay: 'Initial 7-24-25 Amplitudes',
            tag: 'User-Defined',
            explanation: 'Exact rational Pythagorean pair ensuring zero rounding error across all 4 Pauli layers.',
          },
          {
            id: 'd19t1-v2',
            symbol: '\\sigma_x,\\; \\sigma_y,\\; \\sigma_z \\in SU(2) \\text{ (up to } i)',
            latex: '\\sigma_x^2 = \\sigma_y^2 = \\sigma_z^2 = I_2,\\quad \\sigma_y\\sigma_x = -i\\sigma_z,\\quad \\sigma_z\\sigma_y = -i\\sigma_x',
            valueDisplay: 'Fundamental Pauli Algebra Constants',
            tag: 'Constant',
            explanation: 'Exact algebraic multiplication table governing all multi-qubit Pauli strings.',
          },
          {
            id: 'd19t1-v3',
            symbol: '|\\psi_3\\rangle = -|\\psi_0\\rangle,\\; |\\psi_4\\rangle = [0, 0, 0.28, -0.96]^T',
            latex: 'P_4(10) = 0.0784,\\quad P_4(11) = 0.9216',
            valueDisplay: 'Exact 3-Layer Involution & Layer-4 State',
            tag: 'Formula-Defined',
            explanation: 'Confirms U₃U₂U₁ = −I₄ identically and exact probability transfer to {|10⟩, |11⟩}.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Pauli String U₁ = σₓ ⊗ σᵧ (Bit-Flip × Complex Y-Flip)',
            gateName: 'Pauli String X ⊗ Y',
            matrixLatex:
              'U_1 = \\sigma_x \\otimes \\sigma_y = \\begin{bmatrix} 0 & 0 & 0 & -i \\\\ 0 & 0 & i & 0 \\\\ 0 & -i & 0 & 0 \\\\ i & 0 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (\\sigma_x\\otimes\\sigma_y)|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\sum_{k=0}^{3}(U_1)_{j,k}\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (-i)(0) = 0,\\quad \\psi_{1,1} = (i)(0) = 0',
              '\\psi_{1,2} = (-i)(0.96) = -0.96i,\\quad \\psi_{1,3} = (i)(0.28) = +0.28i',
            ],
            arithmeticBreakdown: [
              'Maps |00⟩ → i|11⟩ and |01⟩ → −i|10⟩, shifting all probability to Qubit A = |1⟩ with imaginary phases',
              'Unit norm verified: |−0.96i|² + |0.28i|² = 0.9216 + 0.0784 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ -0.96i \\\\ 0.28i \\end{bmatrix}',
            probabilityVerificationLatex: '|-0.96i|^2 + |0.28i|^2 = 0.9216 + 0.0784 = 1.0000',
            traceTokens: [
              { tokenId: 'd19t1-str', label: 'U₁ = X ⊗ Y', latex: '\\sigma_x\\otimes\\sigma_y', role: 'operator' },
              { tokenId: 'd19t1-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0, 0, -0.96i, 0.28i]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Pauli String U₂ = σᵧ ⊗ σ_z (Algebraic Product = −(σ_z ⊗ σₓ))',
            gateName: 'Pauli String Y ⊗ Z',
            matrixLatex:
              'U_2 = \\sigma_y \\otimes \\sigma_z = \\begin{bmatrix} 0 & 0 & -i & 0 \\\\ 0 & 0 & 0 & i \\\\ i & 0 & 0 & 0 \\\\ 0 & -i & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (\\sigma_y\\otimes\\sigma_z)|\\psi_1\\rangle,\\quad \\psi_{2,j} = \\sum_{k=0}^{3}(U_2)_{j,k}\\psi_{1,k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (-i)(-0.96i) = +0.96i^2 = -0.96,\\quad \\psi_{2,1} = (i)(0.28i) = +0.28i^2 = -0.28',
              '\\psi_{2,2} = 0,\\quad \\psi_{2,3} = 0',
            ],
            arithmeticBreakdown: [
              'Imaginary phases multiply via i² = −1 to produce purely real state [−0.96, −0.28, 0, 0]ᵀ',
              'Matches algebraic shortcut −(σ_z ⊗ σₓ)|ψ₀⟩ = −[0.96, 0.28, 0, 0]ᵀ identically!',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} -0.96 \\\\ -0.28 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex: '(-0.96)^2 + (-0.28)^2 = 0.9216 + 0.0784 = 1.0000',
            traceTokens: [
              { tokenId: 'd19t1-cyc', label: '(Y⊗Z)(X⊗Y) = −(Z⊗X)', latex: '(-i)^2 = -1', role: 'intermediate' },
              { tokenId: 'd19t1-l2', label: 'Layer 2 |ψ₂⟩', latex: '[-0.96, -0.28, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Pauli String U₃ = σ_z ⊗ σₓ (Involution Collapse U₃U₂U₁ = −I₄)',
            gateName: 'Pauli String Z ⊗ X',
            matrixLatex:
              'U_3 = \\sigma_z \\otimes \\sigma_x = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ 0 & 0 & -1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (\\sigma_z\\otimes\\sigma_x)|\\psi_2\\rangle,\\quad \\psi_{3,j} = \\sum_{k=0}^{3}(U_3)_{j,k}\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (1)(-0.28) = -0.28,\\quad \\psi_{3,1} = (1)(-0.96) = -0.96',
              '\\psi_{3,2} = 0,\\quad \\psi_{3,3} = 0',
            ],
            arithmeticBreakdown: [
              'Because (Z⊗X)·(−Z⊗X) = −I₄, Layer 3 returns exact global-phase-flipped initial state −|ψ₀⟩!',
              'Born probabilities return to P(00) = 0.0784, P(01) = 0.9216',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} -0.28 \\\\ -0.96 \\\\ 0 \\\\ 0 \\end{bmatrix} = -|\\psi_0\\rangle',
            probabilityVerificationLatex: '(-0.28)^2 + (-0.96)^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd19t1-inv', label: 'Involution (Z⊗X)² = I₄', latex: 'U_3 U_2 U_1 = -I_4', role: 'operator' },
              { tokenId: 'd19t1-l3', label: 'Layer 3 −|ψ₀⟩', latex: '[-0.28, -0.96, 0, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Signed Pauli String U₄ = −(σₓ ⊗ σ_z) Transferring to {|10⟩, |11⟩}',
            gateName: 'Signed String −(X ⊗ Z)',
            matrixLatex:
              'U_4 = -(\\sigma_x \\otimes \\sigma_z) = \\begin{bmatrix} 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ -1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = -(\\sigma_x\\otimes\\sigma_z)|\\psi_3\\rangle,\\quad \\psi_{4,j} = \\sum_{k=0}^{3}(U_4)_{j,k}\\psi_{3,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0,\\quad \\psi_{4,1} = 0',
              '\\psi_{4,2} = (-1)(-0.28) = +0.28,\\quad \\psi_{4,3} = (1)(-0.96) = -0.96',
            ],
            arithmeticBreakdown: [
              'Net 4-layer operator equals U₄(−I₄) = +(σₓ ⊗ σ_z), flipping Qubit A and adding a relative minus sign to |11⟩',
              'Final Born probabilities: P(10) = 0.0784, P(11) = 0.9216, total = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0.28 \\\\ -0.96 \\end{bmatrix}',
            probabilityVerificationLatex: '0 + 0 + 0.28^2 + (-0.96)^2 = 0.0784 + 0.9216 = 1.0000',
            traceTokens: [
              { tokenId: 'd19t1-l3', label: 'Input −|ψ₀⟩', latex: '[-0.28, -0.96, 0, 0]^T', role: 'input' },
              { tokenId: 'd19t1-l4', label: 'Layer 4 |ψ₄⟩', latex: '[0, 0, 0.28, -0.96]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'U_3 U_2 U_1 = (Z\\otimes X)(Y\\otimes Z)(X\\otimes Y) = -I_4, \\qquad |\\psi_4\\rangle = 0.28|10\\rangle - 0.96|11\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Pauli, Operator

psi0 = Statevector([0.28, 0.96, 0.0, 0.0])

U1 = Operator(Pauli('XY'))
U2 = Operator(Pauli('YZ'))
U3 = Operator(Pauli('ZX'))
U4 = Operator(-Pauli('XZ').to_matrix())

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("U3 @ U2 @ U1 == -I4:", np.allclose((U3 @ U2 @ U1).data, -np.eye(4)))
print("Layer 1:", np.round(psi1.data, 4))
print("Layer 2:", np.round(psi2.data.real, 4))
print("Layer 3:", np.round(psi3.data.real, 4))
print("Layer 4:", np.round(psi4.data.real, 4))
print("Layer 4 Probs:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `U3 @ U2 @ U1 == -I4: True
Layer 1: [0.+0.j   0.+0.j   0.-0.96j 0.+0.28j]
Layer 2: [-0.96 -0.28  0.    0.  ]
Layer 3: [-0.28 -0.96  0.    0.  ]
Layer 4: [ 0.    0.    0.28 -0.96]
Layer 4 Probs: [0.     0.     0.0784 0.9216]`,
      },
      useCase: {
        title: 'Pauli String Algebra & Stabilizer Synthesis in Qiskit SparsePauliOp',
        libraryMapping:
          'Qiskit’s `Pauli("XY")` and `SparsePauliOp` encode n-qubit Pauli strings using just 2n classical symplectic bits plus a 2-bit phase, letting transpilers simplify multi-layer Pauli cascades in O(n) time instead of 2ⁿ×2ⁿ matrix multiplication.',
        algorithmicRole:
          'Forms the algebraic backbone of Pauli frame tracking in fault-tolerant surface codes and Hamiltonian grouping in Variational Quantum Eigensolvers (VQE).',
        classicalAnalogy:
          'Analogous to Walsh-Hadamard orthogonal basis functions used to decompose digital signals into binary frequency components.',
      },
      recap: [
        'Pauli matrices σₓ, σᵧ, σ_z are Hermitian, unitary, involutory (σⱼ² = I₂), and traceless (Tr = 0).',
        'Multiplication follows the compact identity σⱼσₖ = δⱼₖI₂ + i∑εⱼₖₗσₗ.',
        'Two-qubit Pauli strings multiply qubit-by-qubit: (A⊗B)(C⊗D) = (AC)⊗(BD).',
        'Every 2ⁿ×2ⁿ Hermitian Hamiltonian expands uniquely in the 4ⁿ orthogonal Pauli-string basis.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 2.5736,
        defaultPhi: 3.1416,
        defaultRadius: 1.0,
        caption: 'Pauli String Involution Cascade Producing Relative Phase π Between |10⟩ and |11⟩',
      },
    },
    {
      id: 'd19-t2',
      dayNumber: 19,
      topicNumber: 2,
      title: 'Commutators [A, B] & Anti-Commutators {A, B}',
      subtitle:
        'Operator order dependence [A, B] = AB − BA, anti-commutation {A, B} = AB + BA, simultaneous diagonalizability, and Heisenberg uncertainty lower bounds',
      definition: {
        intuition:
          'In quantum mechanics, the order in which you apply gates or measure observables matters profoundly. The Commutator [A, B] = AB − BA measures how strongly two operators fail to commute: when [A, B] = 0, A and B share a simultaneous eigenbasis and can be measured together with zero mutual disturbance. The Anti-Commutator {A, B} = AB + BA measures sign-flipping symmetry: when {A, B} = 0 (like any two distinct Paulis {σₓ, σ_z} = 0), swapping their order negates the state (AB = −BA)!',
        formalLatex:
          '[A, B] = AB - BA, \\qquad \\{A, B\\} = AB + BA, \\qquad AB = \\frac{1}{2}[A, B] + \\frac{1}{2}\\{A, B\\}',
        keyTerms: [
          {
            term: 'Commutator [A, B] = AB − BA (Lie Bracket)',
            traceId: 'd19t2-comm',
            description:
              'Vanishes iff AB = BA; powers the Heisenberg uncertainty relation ΔA·ΔB ≥ ½|⟨[A,B]⟩| and Trotter error bounds.',
          },
          {
            term: 'Anti-Commutator {A, B} = AB + BA',
            traceId: 'd19t2-anti',
            description:
              'Vanishes iff AB = −BA; governs Pauli sign flips and fermionic Jordan-Wigner creation/annihilation algebras.',
          },
          {
            term: 'Qubit-Wise Commuting Strings [Z⊗I, I⊗X] = 0',
            traceId: 'd19t2-qwc',
            description:
              'Operators acting on disjoint qubits always commute identically, enabling parallel gate execution and simultaneous readout.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Commutators and anti-commutators dictate what is physically simultaneous in quantum hardware. In VQE, thousands of Hamiltonian Pauli terms are partitioned into mutually commuting cliques ([Pᵢ, Pⱼ] = 0) so an entire clique is measured in a SINGLE circuit shot! Meanwhile, anti-commutation ({A, B} = 0) explains phase kickback, error-syndrome flips (an X error anti-commutes with a Z stabilizer, flipping the syndrome from +1 to −1!), and fermionic Pauli exclusion.',
        quantumDomains: [
          'Simultaneous Measurement Grouping of Commuting Pauli Strings in VQE',
          'Stabilizer Error Detection: Errors Anti-Commute ({E, S} = 0) With Violated Check Operators',
          'Robertson-Heisenberg Uncertainty Bound ΔA·ΔB ≥ ½|⟨[A, B]⟩|',
        ],
        coreIdentityLatex:
          '[X\\otimes Z,\\; Z\\otimes Z] = -2i(Y\\otimes I_2) \\neq 0,\\quad \\{X\\otimes Z,\\; Z\\otimes Z\\} = 0; \\qquad [Z\\otimes I_2,\\; I_2\\otimes X] = 0',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '(X\\otimes Z)(Z\\otimes Z) = (-iY)\\otimes I_2 = - (Z\\otimes Z)(X\\otimes Z) \\implies \\{A,B\\} = 0,\\; [A,B] = -2i(Y\\otimes I_2)',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute AB and BA for Anti-Commuting Pair A = X⊗Z and B = Z⊗Z',
            formulaLatex:
              'AB = (XZ)\\otimes(Z^2) = -i(Y\\otimes I_2), \\qquad BA = (ZX)\\otimes(Z^2) = +i(Y\\otimes I_2)',
            explanation:
              'Notice the two operators anti-commute on Qubit 0 ({X, Z} = 0) and commute on Qubit 1 ([Z, Z] = 0)—an ODD number (1) of anti-commuting qubit slots makes the 2-qubit strings anti-commute!',
            traceIds: ['d19t2-anti', 'd19t2-comm'],
          },
          {
            stepNumber: 2,
            title: 'Verify Exact Anti-Commutation Sign Flip AB|ψ₀⟩ = −BA|ψ₀⟩',
            formulaLatex:
              'AB|\\psi_0\\rangle = [-0.48, -0.64, 0.36, 0.48]^T = -BA|\\psi_0\\rangle',
            explanation:
              'Swapping the order of Layers 1 and 2 multiplies the entire 2-qubit statevector by −1.',
            traceIds: ['d19t2-anti', 'd19t2-l2'],
          },
          {
            stepNumber: 3,
            title: 'Verify Exact Commutation [Z⊗I, I⊗X] = 0 Across Layers 3 and 4',
            formulaLatex:
              '(Z\\otimes I_2)(I_2\\otimes X) = Z\\otimes X = (I_2\\otimes X)(Z\\otimes I_2) \\implies [U_4, U_3] = 0',
            explanation:
              'Layers 3 and 4 act on separate qubits and commute identically—producing the exact same state |ψ₄⟩ in either order!',
            traceIds: ['d19t2-qwc', 'd19t2-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Commutation vs. Anti-Commutation Audit on Separable Product State |ψ₀⟩ = [0.36, 0.48, 0.48, 0.64]ᵀ',
        scenarioDescription:
          'Begin with product state |ψ₀⟩ = (0.6|0⟩ + 0.8|1⟩) ⊗ (0.6|0⟩ + 0.8|1⟩) = [0.36, 0.48, 0.48, 0.64]ᵀ. Layers 1 and 2 apply the anti-commuting pair U₁ = B = Z⊗Z followed by U₂ = A = X⊗Z (explicitly contrasting AB|ψ₀⟩ against −BA|ψ₀⟩ and evaluating [A, B]|ψ₀⟩ = 2AB|ψ₀⟩). Layers 3 and 4 then apply the commuting disjoint pair U₃ = I₂⊗X and U₄ = Z⊗I₂, verifying U₄U₃|ψ₂⟩ = U₃U₄|ψ₂⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.36 \\\\ 0.48 \\\\ 0.48 \\\\ 0.64 \\end{bmatrix} = (0.6|0\\rangle + 0.8|1\\rangle)^{\\otimes 2}',
        taggedValues: [
          {
            id: 'd19t2-v1',
            symbol: '|\\psi_0\\rangle = [0.36, 0.48, 0.48, 0.64]^T',
            latex: '0.36^2 + 0.48^2 + 0.48^2 + 0.64^2 = 0.1296 + 0.2304 + 0.2304 + 0.4096 = 1.0000',
            valueDisplay: 'Exact 2-Qubit Product State',
            tag: 'User-Defined',
            explanation: 'Non-trivial amplitudes on all 4 basis states reveal every sign flip from [A, B] and {A, B}.',
          },
          {
            id: 'd19t2-v2',
            symbol: '\\{X\\otimes Z, Z\\otimes Z\\} = 0,\\quad [Z\\otimes I, I\\otimes X] = 0',
            latex: '[A, B] = -2i(Y\\otimes I_2),\\qquad [U_4, U_3] = 0_4',
            valueDisplay: 'Exact Commutator & Anti-Commutator Constants',
            tag: 'Constant',
            explanation: 'Contrasts maximal non-commutation (odd anti-commuting slots) against full commutation.',
          },
          {
            id: 'd19t2-v3',
            symbol: '|\\psi_2\\rangle = [-0.48, -0.64, 0.36, 0.48]^T,\\; |\\psi_4\\rangle = [-0.64, -0.48, -0.48, -0.36]^T',
            latex: 'P_4 = [0.4096,\\, 0.2304,\\, 0.2304,\\, 0.1296]',
            valueDisplay: 'Order-Sensitive vs. Order-Invariant Outputs',
            tag: 'Formula-Defined',
            explanation: 'Exact 4-layer state evolution verified against reversed gate orders.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Parity Phase Operator U₁ = B = Z ⊗ Z',
            gateName: 'Operator B = Z ⊗ Z',
            matrixLatex:
              'U_1 = Z \\otimes Z = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = B|\\psi_0\\rangle,\\quad \\psi_{1,j} = \\sum_{k=0}^{3}(U_1)_{j,k}\\psi_{0,k}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (1)(0.36) = 0.36,\\quad \\psi_{1,1} = (-1)(0.48) = -0.48',
              '\\psi_{1,2} = (-1)(0.48) = -0.48,\\quad \\psi_{1,3} = (1)(0.64) = 0.64',
            ],
            arithmeticBreakdown: [
              'Negates odd-parity basis states |01⟩ and |10⟩ while leaving even-parity |00⟩, |11⟩ unchanged',
              'Norm check: 0.1296 + 0.2304 + 0.2304 + 0.4096 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.36 \\\\ -0.48 \\\\ -0.48 \\\\ 0.64 \\end{bmatrix}',
            probabilityVerificationLatex: '0.1296 + 0.2304 + 0.2304 + 0.4096 = 1.0000',
            traceTokens: [
              { tokenId: 'd19t2-anti', label: 'First Gate B = Z⊗Z', latex: 'U_1 = Z\\otimes Z', role: 'operator' },
              { tokenId: 'd19t2-l1', label: 'Layer 1 |ψ₁⟩', latex: '[0.36, -0.48, -0.48, 0.64]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Anti-Commuting Gate U₂ = A = X ⊗ Z (Contrasting AB vs. BA)',
            gateName: 'Operator A = X ⊗ Z',
            matrixLatex:
              'U_2 = X \\otimes Z = \\begin{bmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = AB|\\psi_0\\rangle,\\quad [A, B]|\\psi_0\\rangle = AB|\\psi_0\\rangle - BA|\\psi_0\\rangle = 2|\\psi_2\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (1)(-0.48) = -0.48,\\quad \\psi_{2,1} = (-1)(0.64) = -0.64',
              '\\psi_{2,2} = (1)(0.36) = +0.36,\\quad \\psi_{2,3} = (-1)(-0.48) = +0.48',
            ],
            arithmeticBreakdown: [
              'Reversed order gives BA|ψ₀⟩ = [+0.48, +0.64, −0.36, −0.48]ᵀ = −|ψ₂⟩, confirming {A, B}|ψ₀⟩ = 0',
              'Commutator action [A, B]|ψ₀⟩ = 2|ψ₂⟩ = [−0.96, −1.28, +0.72, +0.96]ᵀ with norm 2.0000!',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} -0.48 \\\\ -0.64 \\\\ 0.36 \\\\ 0.48 \\end{bmatrix}',
            probabilityVerificationLatex: '0.2304 + 0.4096 + 0.1296 + 0.2304 = 1.0000',
            traceTokens: [
              { tokenId: 'd19t2-comm', label: '[A, B] = −2i(Y⊗I)', latex: 'AB|\\psi_0\\rangle = -BA|\\psi_0\\rangle', role: 'intermediate' },
              { tokenId: 'd19t2-l2', label: 'Layer 2 AB|ψ₀⟩', latex: '[-0.48, -0.64, 0.36, 0.48]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — First Commuting Disjoint Gate U₃ = I₂ ⊗ X',
            gateName: 'Disjoint X on Qubit 1',
            matrixLatex:
              'U_3 = I_2 \\otimes X = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (I_2\\otimes X)|\\psi_2\\rangle,\\quad \\psi_{3,j} = \\sum_{k=0}^{3}(U_3)_{j,k}\\psi_{2,k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = -0.64,\\quad \\psi_{3,1} = -0.48,\\quad \\psi_{3,2} = +0.48,\\quad \\psi_{3,3} = +0.36',
            ],
            arithmeticBreakdown: [
              'Swaps amplitudes within each Qubit-0 block: (|00⟩ ↔ |01⟩) and (|10⟩ ↔ |11⟩)',
              'Norm check: 0.4096 + 0.2304 + 0.2304 + 0.1296 = 1.0000',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} -0.64 \\\\ -0.48 \\\\ 0.48 \\\\ 0.36 \\end{bmatrix}',
            probabilityVerificationLatex: '0.4096 + 0.2304 + 0.2304 + 0.1296 = 1.0000',
            traceTokens: [
              { tokenId: 'd19t2-l2', label: 'Input |ψ₂⟩', latex: '[-0.48, -0.64, 0.36, 0.48]^T', role: 'input' },
              { tokenId: 'd19t2-l3', label: 'Layer 3 |ψ₃⟩', latex: '[-0.64, -0.48, 0.48, 0.36]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Commuting Partner U₄ = Z ⊗ I₂ (Verifying [U₄, U₃] = 0)',
            gateName: 'Disjoint Z on Qubit 0',
            matrixLatex:
              'U_4 = Z \\otimes I_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (Z\\otimes I_2)|\\psi_3\\rangle = (I_2\\otimes X)(Z\\otimes I_2)|\\psi_2\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = -0.64,\\quad \\psi_{4,1} = -0.48,\\quad \\psi_{4,2} = (-1)(0.48) = -0.48,\\quad \\psi_{4,3} = (-1)(0.36) = -0.36',
            ],
            arithmeticBreakdown: [
              'Applying U₄ before U₃ gives U₄|ψ₂⟩ = [−0.48, −0.64, −0.36, −0.48]ᵀ, then U₃ → [−0.64, −0.48, −0.48, −0.36]ᵀ (identical!)',
              'Confirms [U₄, U₃] = 0 so both gates execute simultaneously in a single hardware clock cycle',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} -0.64 \\\\ -0.48 \\\\ -0.48 \\\\ -0.36 \\end{bmatrix}',
            probabilityVerificationLatex: '0.4096 + 0.2304 + 0.2304 + 0.1296 = 1.0000',
            traceTokens: [
              { tokenId: 'd19t2-qwc', label: '[Z⊗I, I⊗X] = 0', latex: 'U_4 U_3 = U_3 U_4', role: 'operator' },
              { tokenId: 'd19t2-l4', label: 'Layer 4 |ψ₄⟩', latex: '[-0.64, -0.48, -0.48, -0.36]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\{X\\otimes Z, Z\\otimes Z\\} = 0 \\implies AB|\\psi_0\\rangle = -BA|\\psi_0\\rangle, \\qquad [Z\\otimes I_2, I_2\\otimes X] = 0 \\implies U_4 U_3|\\psi_2\\rangle = U_3 U_4|\\psi_2\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Pauli, Operator

psi0 = Statevector([0.36, 0.48, 0.48, 0.64])
B = Pauli('ZZ').to_matrix()
A = Pauli('XZ').to_matrix()
U3 = Pauli('IX').to_matrix()
U4 = Pauli('ZI').to_matrix()

comm_AB = A @ B - B @ A
anti_AB = A @ B + B @ A
comm_43 = U4 @ U3 - U3 @ U4

print("|| {A, B} || =", np.linalg.norm(anti_AB))
print("[A, B] == -2i(Y x I):", np.allclose(comm_AB, -2j * Pauli('YI').to_matrix()))
print("|| [U4, U3] || =", np.linalg.norm(comm_43))

psi2_AB = psi0.evolve(Operator(B)).evolve(Operator(A))
psi2_BA = psi0.evolve(Operator(A)).evolve(Operator(B))
psi4 = psi2_AB.evolve(Operator(U3)).evolve(Operator(U4))
psi4_swapped = psi2_AB.evolve(Operator(U4)).evolve(Operator(U3))

print("AB|psi0> == -BA|psi0>:", np.allclose(psi2_AB.data, -psi2_BA.data))
print("U4 U3|psi2> == U3 U4|psi2>:", np.allclose(psi4.data, psi4_swapped.data))
print("Layer 4 State:", np.round(psi4.data.real, 4))`,
        expectedOutput: `|| {A, B} || = 0.0
[A, B] == -2i(Y x I): True
|| [U4, U3] || = 0.0
AB|psi0> == -BA|psi0>: True
U4 U3|psi2> == U3 U4|psi2>: True
Layer 4 State: [-0.64 -0.48 -0.48 -0.36]`,
      },
      useCase: {
        title: 'Commuting Clique Partitioning & Stabilizer Syndrome Flip Detection in Qiskit',
        libraryMapping:
          'Qiskit `SparsePauliOp.group_commuting()` uses fast symplectic commutator tests `[P_i, P_j] = 0` to cut VQE measurement shots by 5×–20×, while `Pauli.anticommutes()` determines which surface-code stabilizers flip when an error hits.',
        algorithmicRole:
          'Enables parallel gate scheduling in quantum compilers and guarantees that commuting observables share simultaneous eigenstates without Heisenberg measurement back-action.',
        classicalAnalogy:
          'Similar to instruction-level parallelism in classical CPUs, where independent instructions with zero read/write hazards can be reordered or executed simultaneously.',
      },
      recap: [
        'Commutator [A, B] = AB − BA = 0 iff A and B commute and share a simultaneous eigenbasis.',
        'Anti-commutator {A, B} = AB + BA = 0 iff AB = −BA (swapping order introduces a −1 phase).',
        'Two multi-qubit Pauli strings commute iff they anti-commute on an EVEN number of qubit positions.',
        'Non-zero commutators directly lower-bound joint measurement uncertainty via ΔA·ΔB ≥ ½|⟨[A, B]⟩|.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 3.1416,
        defaultRadius: 1.0,
        caption: 'Commuting vs. Anti-Commuting Gate Cascades Tracking Relative Sign Inversion',
      },
    },
    {
      id: 'd19-t3',
      dayNumber: 19,
      topicNumber: 3,
      title: 'Real Eigenvalues & Orthogonal Eigenvectors of Hermitian Operators',
      subtitle:
        'Proof that A = A† forces λ ∈ ℝ and ⟨vᵢ|vⱼ⟩ = 0 for λᵢ ≠ λⱼ, complete orthonormal eigenbases for physical observables, and 4-eigenstate Hamiltonian traversal',
      definition: {
        intuition:
          'Every measurable physical quantity (energy Hamiltonian H, spin, parity) is represented by a Hermitian operator H = H†. Two miraculous theorems follow immediately from H = H†: (1) EVERY eigenvalue λ is strictly REAL (λ = λ* ∈ ℝ), guaranteeing physical lab instruments never output imaginary energies; and (2) eigenvectors belonging to distinct eigenvalues (λᵢ ≠ λⱼ) are AUTOMATICALLY ORTHOGONAL (⟨vᵢ|vⱼ⟩ = 0), guaranteeing distinct measurement outcomes are 100% mutually exclusive!',
        formalLatex:
          'H = H^\\dagger,\\; H|v_j\\rangle = \\lambda_j|v_j\\rangle \\implies \\lambda_j = \\lambda_j^* \\in \\mathbb{R} \\quad \\text{and} \\quad \\lambda_i \\neq \\lambda_j \\implies \\langle v_i|v_j\\rangle = 0',
        keyTerms: [
          {
            term: 'Real Spectrum Proof λ = λ* ∈ ℝ',
            traceId: 'd19t3-real',
            description:
              'Taking ⟨v|H|v⟩ = λ⟨v|v⟩ and its conjugate ⟨v|H†|v⟩ = λ*⟨v|v⟩ forces (λ − λ*)‖v‖² = 0 ⟹ λ ∈ ℝ.',
          },
          {
            term: 'Distinct-Eigenvalue Orthogonality ⟨vᵢ|vⱼ⟩ = 0',
            traceId: 'd19t3-orth',
            description:
              'Comparing ⟨vᵢ|H|vⱼ⟩ = λⱼ⟨vᵢ|vⱼ⟩ with ⟨H†vᵢ|vⱼ⟩ = λᵢ⟨vᵢ|vⱼ⟩ gives (λⱼ − λᵢ)⟨vᵢ|vⱼ⟩ = 0 ⟹ ⟨vᵢ|vⱼ⟩ = 0.',
          },
          {
            term: '2-Qubit Non-Diagonal Hamiltonian H = (7Z + 24X)⊗I₂ + 10(I₂⊗Z)',
            traceId: 'd19t3-ham',
            description:
              'Exact 4×4 Hermitian observable with 4 distinct real eigenvalues {+35, +15, −15, −35} and exact rational orthonormal eigenstates.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Postulate 3 (Quantum Measurement) rests completely on these two Hermitian theorems: when you measure observable H on state |ψ⟩ = ∑ cⱼ|eⱼ⟩, the readout ALWAYS returns one of the real eigenvalues λⱼ with Born probability P(λⱼ) = |⟨eⱼ|ψ⟩|², and collapses the system into the mutually orthogonal eigenstate |eⱼ⟩ with exact energy expectation ⟨H⟩ = ∑ λⱼ|cⱼ|²!',
        quantumDomains: [
          'Molecular Ground-State Energy λ_min in Variational Quantum Eigensolver (VQE)',
          'Quantum Phase Estimation (QPE) Reading Real Eigenvalues λⱼ of H via e^(2πiH)',
          'Projective Measurement Collapse Into Orthogonal Eigenspaces of Observable H',
        ],
        coreIdentityLatex:
          'H = (7Z + 24X)\\otimes I_2 + 10(I_2\\otimes Z), \\qquad \\operatorname{Spec}(H) = \\{+35,\\; +15,\\; -15,\\; -35\\} \\subset \\mathbb{R}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'H = \\begin{bmatrix}17 & 0 & 24 & 0\\\\0 & -3 & 0 & 24\\\\24 & 0 & 3 & 0\\\\0 & 24 & 0 & -17\\end{bmatrix},\\quad |v_+\\rangle = \\begin{bmatrix}0.8\\\\0.6\\end{bmatrix},\\; |v_-\\rangle = \\begin{bmatrix}-0.6\\\\0.8\\end{bmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Real Eigenvalues ±25 of Single-Qubit Block H₁ = 7Z + 24X',
            formulaLatex:
              'H_1|v_+\\rangle = \\begin{bmatrix}7 & 24\\\\24 & -7\\end{bmatrix}\\begin{bmatrix}0.8\\\\0.6\\end{bmatrix} = \\begin{bmatrix}5.6+14.4\\\\19.2-4.2\\end{bmatrix} = \\begin{bmatrix}20\\\\15\\end{bmatrix} = +25|v_+\\rangle',
            explanation:
              'Similarly H₁|v₋⟩ = [15, −20]ᵀ = −25|v₋⟩, because √(7² + 24²) = √625 = 25!',
            traceIds: ['d19t3-real', 'd19t3-ham'],
          },
          {
            stepNumber: 2,
            title: 'Verify Exact Orthogonality ⟨eᵢ|eⱼ⟩ = δᵢⱼ of All Four 4×1 Eigenstates',
            formulaLatex:
              '|e_0\\rangle = |v_+\\rangle|0\\rangle\\;(+35),\\; |e_1\\rangle = |v_+\\rangle|1\\rangle\\;(+15),\\; |e_2\\rangle = |v_-\\rangle|0\\rangle\\;(-15),\\; |e_3\\rangle = |v_-\\rangle|1\\rangle\\;(-35)',
            explanation:
              'Check ⟨v₊|v₋⟩ = (0.8)(−0.6) + (0.6)(0.8) = 0 and ⟨0|1⟩ = 0, so all 4 eigenstates are pairwise orthogonal.',
            traceIds: ['d19t3-orth'],
          },
          {
            stepNumber: 3,
            title: 'Verify Exact Eigenvalue Energy Expectation ⟨eₖ|H|eₖ⟩ = λₖ Across All 4 Layers',
            formulaLatex:
              '\\langle H\\rangle_0 = 17 \\xrightarrow{U_1} +35 \\xrightarrow{U_2} +15 \\xrightarrow{U_3} -35 \\xrightarrow{U_4} -15',
            explanation:
              'Each sequential layer visits a distinct orthogonal eigenstate of H with zero energy variance ΔH = 0.',
            traceIds: ['d19t3-ham', 'd19t3-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Exact Eigenstate Traversal of Non-Diagonal 4×4 Hermitian Hamiltonian H = (7Z + 24X)⊗I₂ + 10(I₂⊗Z)',
        scenarioDescription:
          'Given the real symmetric (Hermitian) 4×4 Hamiltonian H = [[17,0,24,0],[0,-3,0,24],[24,0,3,0],[0,24,0,-17]] with distinct real eigenvalues {+35, +15, −15, −35}, start from |ψ₀⟩ = |00⟩ (initial expectation ⟨H⟩₀ = 17.0, NOT an eigenstate) and steer the 2-qubit state sequentially onto ALL FOUR mutually orthogonal eigenstates: Layer 1 prepares highest-energy eigenstate |e₀⟩ (λ = +35); Layer 2 flips Qubit B to |e₁⟩ (λ = +15); Layer 3 rotates Qubit A via (iY)⊗I₂ into the true ground state |e₃⟩ (λ_min = −35); and Layer 4 flips Qubit B to |e₂⟩ (λ = −15).',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\qquad \\langle\\psi_0|H|\\psi_0\\rangle = +17.0',
        taggedValues: [
          {
            id: 'd19t3-v1',
            symbol: 'H = (7Z + 24X)\\otimes I_2 + 10(I_2\\otimes Z)',
            latex: 'H = H^\\dagger,\\quad \\operatorname{Tr}(H) = 17 - 3 + 3 - 17 = 0',
            valueDisplay: 'Non-Diagonal 4×4 Hermitian Hamiltonian',
            tag: 'User-Defined',
            explanation: 'Combines a 7-24-25 Pauli coupling on Qubit A with a ±10 Zeeman splitting on Qubit B.',
          },
          {
            id: 'd19t3-v2',
            symbol: '\\lambda_k \\in \\mathbb{R},\\quad \\langle e_i|e_j\\rangle = \\delta_{ij}',
            latex: '\\Delta H(|e_k\\rangle) = \\sqrt{\\langle H^2\\rangle - \\langle H\\rangle^2} = 0',
            valueDisplay: 'Hermitian Spectral & Orthogonality Theorem',
            tag: 'Constant',
            explanation: 'Guarantees real energy readouts and zero-variance orthogonal eigenstates.',
          },
          {
            id: 'd19t3-v3',
            symbol: '\\langle H\\rangle: +35 \\to +15 \\to -35 \\to -15',
            latex: 'H|e_3\\rangle = -35|e_3\\rangle \\quad (\\text{Exact Ground State } |e_3\\rangle = [0, -0.6, 0, 0.8]^T)',
            valueDisplay: 'All 4 Orthogonal Real Eigenvalues',
            tag: 'Formula-Defined',
            explanation: 'Every single layer hits an exact eigenstate with zero variance and mutual orthogonality.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Basis Rotation U₁ = V₁ ⊗ I₂ Preparing Highest Eigenstate |e₀⟩ (λ₀ = +35)',
            gateName: 'Eigenbasis Rotation V₁ ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle,\\quad H|\\psi_1\\rangle = \\lambda_0|\\psi_1\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.8,\\; \\psi_{1,1} = 0,\\; \\psi_{1,2} = 0.6,\\; \\psi_{1,3} = 0',
              '(H|\\psi_1\\rangle)_0 = 17(0.8) + 24(0.6) = 13.6 + 14.4 = 28.0 = 35(0.8)',
              '(H|\\psi_1\\rangle)_2 = 24(0.8) + 3(0.6) = 19.2 + 1.8 = 21.0 = 35(0.6)',
            ],
            arithmeticBreakdown: [
              'Exact eigenvalue equation H|ψ₁⟩ = +35|ψ₁⟩ verified component-by-component!',
              'Norm check: 0.64 + 0.36 = 1.00; energy expectation ⟨H⟩₁ = +35.0',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = |e_0\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix}, \\quad \\lambda_0 = +35',
            probabilityVerificationLatex: '0.8^2 + 0.6^2 = 1.00',
            traceTokens: [
              { tokenId: 'd19t3-real', label: 'Real Eigenvalue +35', latex: 'H|e_0\\rangle = +35|e_0\\rangle', role: 'intermediate' },
              { tokenId: 'd19t3-l1', label: 'Eigenstate |e₀⟩', latex: '[0.8, 0, 0.6, 0]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Qubit-B Flip U₂ = I₂ ⊗ X Entering Orthogonal Eigenstate |e₁⟩ (λ₁ = +15)',
            gateName: 'Spin Flip I₂ ⊗ X',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle,\\quad H|\\psi_2\\rangle = \\lambda_1|\\psi_2\\rangle,\\quad \\langle e_0|e_1\\rangle = 0',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0,\\; \\psi_{2,1} = 0.8,\\; \\psi_{2,2} = 0,\\; \\psi_{2,3} = 0.6',
              '(H|\\psi_2\\rangle)_1 = (-3)(0.8) + 24(0.6) = -2.4 + 14.4 = 12.0 = 15(0.8)',
              '(H|\\psi_2\\rangle)_3 = 24(0.8) + (-17)(0.6) = 19.2 - 10.2 = 9.0 = 15(0.6)',
            ],
            arithmeticBreakdown: [
              'Exact eigenvalue equation H|e₁⟩ = +15|e₁⟩ verified; orthogonality ⟨e₀|e₁⟩ = 0 confirmed!',
              'Norm check: 0.64 + 0.36 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = |e_1\\rangle = \\begin{bmatrix} 0 \\\\ 0.8 \\\\ 0 \\\\ 0.6 \\end{bmatrix}, \\quad \\lambda_1 = +15',
            probabilityVerificationLatex: '0.8^2 + 0.6^2 = 1.00',
            traceTokens: [
              { tokenId: 'd19t3-orth', label: '⟨e₀|e₁⟩ = 0', latex: '\\lambda_0 \\neq \\lambda_1 \\implies \\langle e_0|e_1\\rangle = 0', role: 'intermediate' },
              { tokenId: 'd19t3-l2', label: 'Eigenstate |e₁⟩', latex: '[0, 0.8, 0, 0.6]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Orthogonal Quarter-Turn U₃ = (iY) ⊗ I₂ Reaching Ground State |e₃⟩ (λ₃ = −35)',
            gateName: 'Quarter-Turn (iY) ⊗ I₂',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle,\\quad H|\\psi_3\\rangle = \\lambda_3|\\psi_3\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,1} = (-1)(0.6) = -0.6,\\quad \\psi_{3,3} = (1)(0.8) = +0.8',
              '(H|\\psi_3\\rangle)_1 = (-3)(-0.6) + 24(0.8) = 1.8 + 19.2 = 21.0 = (-35)(-0.6)',
              '(H|\\psi_3\\rangle)_3 = 24(-0.6) + (-17)(0.8) = -14.4 - 13.6 = -28.0 = (-35)(0.8)',
            ],
            arithmeticBreakdown: [
              'Hits the true minimum-energy ground state |e₃⟩ with exact eigenvalue λ_min = −35.0!',
              'Orthogonal to both prior eigenstates: ⟨e₁|e₃⟩ = (0.8)(−0.6) + (0.6)(0.8) = −0.48 + 0.48 = 0',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = |e_3\\rangle = \\begin{bmatrix} 0 \\\\ -0.6 \\\\ 0 \\\\ 0.8 \\end{bmatrix}, \\quad \\lambda_3 = -35',
            probabilityVerificationLatex: '(-0.6)^2 + 0.8^2 = 1.00',
            traceTokens: [
              { tokenId: 'd19t3-ham', label: 'Ground Energy λ_min = −35', latex: 'H|e_3\\rangle = -35|e_3\\rangle', role: 'intermediate' },
              { tokenId: 'd19t3-l3', label: 'Ground State |e₃⟩', latex: '[0, -0.6, 0, 0.8]^T', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Qubit-B Flip U₄ = I₂ ⊗ X Reaching Fourth Eigenstate |e₂⟩ (λ₂ = −15)',
            gateName: 'Spin Flip I₂ ⊗ X',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle,\\quad H|\\psi_4\\rangle = \\lambda_2|\\psi_4\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = -0.6,\\; \\psi_{4,1} = 0,\\; \\psi_{4,2} = 0.8,\\; \\psi_{4,3} = 0',
              '(H|\\psi_4\\rangle)_0 = 17(-0.6) + 24(0.8) = -10.2 + 19.2 = +9.0 = (-15)(-0.6)',
              '(H|\\psi_4\\rangle)_2 = 24(-0.6) + 3(0.8) = -14.4 + 2.4 = -12.0 = (-15)(0.8)',
            ],
            arithmeticBreakdown: [
              'Completes traversal of all 4 pairwise-orthogonal real eigenstates {+35, +15, −35, −15}',
              'Eigenvalue sum equals Tr(H): 35 + 15 − 35 − 15 = 0!',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = |e_2\\rangle = \\begin{bmatrix} -0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{bmatrix}, \\quad \\lambda_2 = -15',
            probabilityVerificationLatex: '(-0.6)^2 + 0.8^2 = 1.00',
            traceTokens: [
              { tokenId: 'd19t3-orth', label: 'Complete Orthonormal Basis', latex: '\\langle e_i|e_j\\rangle = \\delta_{ij}', role: 'intermediate' },
              { tokenId: 'd19t3-l4', label: 'Eigenstate |e₂⟩', latex: '[-0.6, 0, 0.8, 0]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\operatorname{Spec}(H) = \\{+35, +15, -15, -35\\} \\subset \\mathbb{R}, \\qquad \\langle e_i|e_j\\rangle = \\delta_{ij}',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H = np.array([
    [17,  0, 24,  0],
    [ 0, -3,  0, 24],
    [24,  0,  3,  0],
    [ 0, 24,  0,-17]
], dtype=complex)
H_op = Operator(H)

psi0 = Statevector([1, 0, 0, 0])
U1 = Operator([[0.8,0,-0.6,0],[0,0.8,0,-0.6],[0.6,0,0.8,0],[0,0.6,0,0.8]])
U2 = Operator([[0,1,0,0],[1,0,0,0],[0,0,0,1],[0,0,1,0]])
U3 = Operator([[0,0,-1,0],[0,0,0,-1],[1,0,0,0],[0,1,0,0]])
U4 = U2

e0 = psi0.evolve(U1)
e1 = e0.evolve(U2)
e3 = e1.evolve(U3)
e2 = e3.evolve(U4)

eigstates = [e0, e1, e3, e2]
energies = [round(s.expectation_value(H_op).real, 4) for s in eigstates]
gram = np.round([[a.inner(b).real for b in eigstates] for a in eigstates], 4)

print("Exact Eigenvalues:", energies)
print("All Real & Hermitian:", np.allclose(H, H.conj().T))
print("Gram Matrix <e_i|e_j> == I4:", np.allclose(gram, np.eye(4)))
print("Layer 4 |e2>:", np.round(e2.data.real, 4))`,
        expectedOutput: `Exact Eigenvalues: [35.0, 15.0, -35.0, -15.0]
All Real & Hermitian: True
Gram Matrix <e_i|e_j> == I4: True
Layer 4 |e2>: [-0.6  0.   0.8  0. ]`,
      },
      useCase: {
        title: 'Molecular Ground-State Diagonalization & VQE Energy Validation in Qiskit Nature',
        libraryMapping:
          'Qiskit’s `NumPyMinimumEigensolver` calls `numpy.linalg.eigh(H)`—a specialized Hermitian eigensolver exploiting H = H† to guarantee strictly real eigenvalues and orthonormal eigenvectors twice as fast as general `eig`.',
        algorithmicRole:
          'Provides exact benchmark ground-state energies λ_min and orthogonal excited-state spectra for quantum chemistry (H₂, LiH) and QAOA Max-Cut cost Hamiltonians.',
        classicalAnalogy:
          'Directly parallels Principal Component Analysis (PCA), where real symmetric covariance matrices Σ = Σᵀ always yield non-negative real variances along orthogonal principal axes.',
      },
      recap: [
        'Every eigenvalue λ of a Hermitian operator H = H† is guaranteed strictly real (λ ∈ ℝ).',
        'Eigenvectors of H with distinct eigenvalues are automatically orthogonal: ⟨vᵢ|vⱼ⟩ = 0.',
        'Every eigenstate has zero measurement variance ΔH = 0 around its real eigenvalue λ.',
        'The trace of H equals the sum of its real eigenvalues: Tr(H) = ∑ λₖ.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 3.1416,
        defaultRadius: 1.0,
        caption: 'Orthonormal Real Eigenbasis of Non-Diagonal 4×4 Hermitian Hamiltonian H',
      },
    },
    {
      id: 'd19-t4',
      dayNumber: 19,
      topicNumber: 4,
      title: 'Norm & Angle Preservation by Unitary Operators',
      subtitle:
        'Unitary isometry ⟨Uu|Uv⟩ = ⟨u|v⟩, total probability conservation ‖Uψ‖₂ = ‖ψ‖₂, Hilbert angle invariance θ = arccos(|⟨u|v⟩|), and quantum state distinguishability',
      definition: {
        intuition:
          'A Unitary Operator U satisfies U†U = UU† = I, which means it preserves ALL inner products between ANY two quantum states: ⟨Uu|Uv⟩ = ⟨u|U†U|v⟩ = ⟨u|v⟩! Two critical physical consequences immediately follow: (1) setting u = v proves NORM PRESERVATION ‖U|ψ⟩‖ = ‖|ψ⟩‖ = 1 (total Born probability always stays 100%); and (2) for distinct states |u⟩ and |v⟩, both their overlap magnitude |⟨u|v⟩| and Hilbert angle θ = arccos(|⟨u|v⟩|) remain rigidly frozen across every unitary circuit layer!',
        formalLatex:
          'U^\\dagger U = I \\iff \\langle Uu|Uv\\rangle = \\langle u|U^\\dagger U|v\\rangle = \\langle u|v\\rangle \\implies \\|U|\\psi\\rangle\\|_2 = \\||\\psi\\rangle\\|_2 \\;\\text{ and }\\; \\theta(Uu, Uv) = \\theta(u, v)',
        keyTerms: [
          {
            term: 'Inner Product Invariance ⟨Uu|Uv⟩ = ⟨u|v⟩',
            traceId: 'd19t4-invar',
            description:
              'Preserves not only the real magnitude |⟨u|v⟩| but also the exact complex phase of the overlap between any pair of states.',
          },
          {
            term: 'Probability Conservation ‖U|ψ⟩‖² = 1',
            traceId: 'd19t4-norm',
            description:
              'No closed quantum circuit can create or destroy total probability; every unitary column has norm 1.',
          },
          {
            term: 'No-Cloning & Distinguishability Consequence',
            traceId: 'd19t4-clone',
            description:
              'Because non-orthogonal states (⟨u|v⟩ = 0.70) stay at angle 45.57° forever under unitaries, no unitary can clone arbitrary states or make non-orthogonal states orthogonal!',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Unitary inner-product preservation is the single shortest proof of the famous **No-Cloning Theorem**! If a cloner U mapped |u⟩|0⟩ → |u⟩|u⟩ and |v⟩|0⟩ → |v⟩|v⟩, inner-product preservation would force ⟨u|v⟩ = ⟨u|v⟩², which is ONLY possible if ⟨u|v⟩ = 0 (orthogonal) or 1 (identical)! Thus unitary angle preservation guarantees quantum cryptographic security (BB84) and dictates that quantum state discrimination is fundamentally bounded by the initial overlap |⟨u|v⟩|.',
        quantumDomains: [
          'Rigorous 2-Line Proof of the Quantum No-Cloning Theorem via ⟨Uu|Uv⟩ = ⟨u|v⟩',
          'Helstrom Bound for Minimum-Error Quantum State Discrimination P_err = ½(1 − √(1 − |⟨u|v⟩|²))',
          'Fidelity Conservation in Unitary Quantum Circuits & Swap Test Verification',
        ],
        coreIdentityLatex:
          '\\langle u_0|v_0\\rangle = \\langle u_1|v_1\\rangle = \\langle u_2|v_2\\rangle = \\langle u_3|v_3\\rangle = \\langle u_4|v_4\\rangle = +0.7000 \\implies \\theta = \\arccos(0.70) \\approx 45.57^\\circ',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\langle u_m|v_m\\rangle = \\sum_{k=0}^{3} u_{m,k}^* v_{m,k} = 0.7000, \\qquad \\theta = \\arccos\\!\\left(\\frac{|\\langle u_m|v_m\\rangle|}{\\|u_m\\|\\|v_m\\|}\\right) = 45.57^\\circ',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Initial Norms and Exact Overlap ⟨u₀|v₀⟩ = 0.70',
            formulaLatex:
              '|u_0\\rangle = [0.5, 0.5i, 0.5, -0.5i]^T,\\; |v_0\\rangle = [0.8, 0, 0.6, 0]^T \\implies \\langle u_0|v_0\\rangle = (0.5)(0.8) + (0.5)(0.6) = 0.70',
            explanation:
              'Both states have unit norm 1.0000 and sit at exact Hilbert angle arccos(0.70) ≈ 45.57°.',
            traceIds: ['d19t4-invar', 'd19t4-norm'],
          },
          {
            stepNumber: 2,
            title: 'Apply Phase Gate U₁ and Entangling CNOT U₂ to Both States Simultaneously',
            formulaLatex:
              '\\langle u_1|v_1\\rangle = (0.5)(0.8) + (-0.5)(-0.6) = 0.70; \\qquad \\langle u_2|v_2\\rangle = (0.5)(0.8) + (-0.5)(-0.6) = 0.70',
            explanation:
              'Even though CNOT entangles |v₂⟩ = 0.8|00⟩ − 0.6|11⟩, the inner product against |u₂⟩ never budges from 0.7000!',
            traceIds: ['d19t4-invar', 'd19t4-l2'],
          },
          {
            stepNumber: 3,
            title: 'Verify Non-Trivial 4-Component Cancellation Under Reflection U₃ and SWAP U₄',
            formulaLatex:
              '\\langle u_3|v_3\\rangle = (-0.10)(0.48) + (-0.70)(-0.48) + (0.70)(0.64) + (-0.10)(0.36) = -0.048 + 0.336 + 0.448 - 0.036 = 0.7000',
            explanation:
              'All four components mix dramatically, yet their inner-product sum miraculously locks onto exact 0.7000!',
            traceIds: ['d19t4-clone', 'd19t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Simultaneous Pair Evolution: Proving Rigid Conservation of Norms (1.0) and Hilbert Angle (45.57°) Across Phase, CNOT, Mixing & SWAP',
        scenarioDescription:
          'Track two distinct normalized 2-qubit states |u₀⟩ = [0.5, 0.5i, 0.5, −0.5i]ᵀ and |v₀⟩ = [0.8, 0, 0.6, 0]ᵀ (initial overlap ⟨u₀|v₀⟩ = 0.70, angle θ = 45.57°) through 4 sequential 4×4 unitary gates: Layer 1 U₁ = diag(1, i, −1, −i); Layer 2 U₂ = CNOT₀→₁ (creating entanglement); Layer 3 U₃ = W ⊗ I₂ (non-trivial 3-4-5 mixing reflection); and Layer 4 U₄ = SWAP. Verify ‖u_m‖ = ‖v_m‖ = 1 and ⟨u_m|v_m⟩ = 0.7000 at every single layer!',
        initialStateLatex:
          '|u_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5i \\\\ 0.5 \\\\ -0.5i \\end{bmatrix}, \\qquad |v_0\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix}, \\qquad \\langle u_0|v_0\\rangle = 0.7000',
        taggedValues: [
          {
            id: 'd19t4-v1',
            symbol: '|u_0\\rangle,\\; |v_0\\rangle \\in \\mathbb{C}^4',
            latex: '\\langle u_0|v_0\\rangle = 0.40 + 0.30 = 0.7000,\\quad \\theta = 45.57^\\circ',
            valueDisplay: 'Initial Non-Orthogonal State Pair',
            tag: 'User-Defined',
            explanation: 'Non-zero overlap tests full angle & phase preservation under entangling unitaries.',
          },
          {
            id: 'd19t4-v2',
            symbol: 'U_m^\\dagger U_m = I_4 \\implies \\langle U_m u|U_m v\\rangle = \\langle u|v\\rangle',
            latex: '\\text{No-Cloning: } \\langle u|v\\rangle = \\langle u|v\\rangle^2 \\implies 0.70 \\neq 0.49',
            valueDisplay: 'Unitary Isometry & No-Cloning Inequality',
            tag: 'Constant',
            explanation: 'Proves instantaneously why |u₀⟩ and |v₀⟩ cannot be jointly cloned by any unitary machine.',
          },
          {
            id: 'd19t4-v3',
            symbol: '|u_4\\rangle = [-0.1, 0.7, -0.7, -0.1]^T,\\; |v_4\\rangle = [0.48, 0.64, -0.48, 0.36]^T',
            latex: '\\langle u_4|v_4\\rangle = 0.7000,\\quad \\|u_4\\| = \\|v_4\\| = 1.0000',
            valueDisplay: 'Exact Preserved Overlap After 4 Layers',
            tag: 'Formula-Defined',
            explanation: 'Every single layer preserves both unit norm and 45.57° Hilbert angle to 100% precision.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Complex Phase Gate U₁ = diag(1, i, −1, −i)',
            gateName: 'Phase Gate U₁',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|u_1\\rangle = U_1|u_0\\rangle,\\; |v_1\\rangle = U_1|v_0\\rangle,\\quad \\langle u_1|v_1\\rangle = \\sum_{k=0}^{3} u_{1,k}^* v_{1,k}',
            substitutionStepsLatex: [
              '|u_1\\rangle = [0.5,\\, (i)(0.5i),\\, -0.5,\\, (-i)(-0.5i)]^T = [0.5, -0.5, -0.5, -0.5]^T',
              '|v_1\\rangle = [0.8,\\, 0,\\, -0.6,\\, 0]^T',
              '\\langle u_1|v_1\\rangle = (0.5)(0.8) + (-0.5)(0) + (-0.5)(-0.6) + (-0.5)(0) = 0.40 + 0.30 = 0.7000',
            ],
            arithmeticBreakdown: [
              'Removes all imaginary units from |u₀⟩ while keeping exact overlap 0.7000',
              'Both unit norms preserved: ‖u₁‖² = 4(0.25) = 1.00, ‖v₁‖² = 0.64 + 0.36 = 1.00',
            ],
            outputStateLatex:
              '|u_1\\rangle = [0.5, -0.5, -0.5, -0.5]^T,\\; |v_1\\rangle = [0.8, 0, -0.6, 0]^T,\\; \\langle u_1|v_1\\rangle = 0.7000',
            probabilityVerificationLatex: '\\|u_1\\|^2 = 1.00,\\quad \\|v_1\\|^2 = 1.00,\\quad \\theta_1 = 45.57^\\circ',
            traceTokens: [
              { tokenId: 'd19t4-norm', label: 'Norms = 1.00', latex: '\\|u_1\\|=\\|v_1\\|=1', role: 'intermediate' },
              { tokenId: 'd19t4-l1', label: 'Layer 1 Pair', latex: '\\langle u_1|v_1\\rangle = 0.70', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Entangling CNOT₀→₁ Gate Preserving Overlap Despite Entanglement',
            gateName: 'CNOT₀→₁ Gate U₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|u_2\\rangle = U_2|u_1\\rangle,\\; |v_2\\rangle = U_2|v_1\\rangle,\\quad \\langle u_2|v_2\\rangle = \\sum_{k=0}^{3} u_{2,k}^* v_{2,k}',
            substitutionStepsLatex: [
              '|u_2\\rangle = [0.5, -0.5, -0.5, -0.5]^T,\\quad |v_2\\rangle = [0.8, 0, 0, -0.6]^T',
              '\\langle u_2|v_2\\rangle = (0.5)(0.8) + (-0.5)(0) + (-0.5)(0) + (-0.5)(-0.6) = 0.40 + 0.30 = 0.7000',
            ],
            arithmeticBreakdown: [
              '|v₂⟩ = 0.8|00⟩ − 0.6|11⟩ is now maximally correlated/entangled while |u₂⟩ stays unchanged',
              'Inner product remains strictly invariant at +0.7000 (angle 45.57°)',
            ],
            outputStateLatex:
              '|u_2\\rangle = [0.5, -0.5, -0.5, -0.5]^T,\\; |v_2\\rangle = [0.8, 0, 0, -0.6]^T,\\; \\langle u_2|v_2\\rangle = 0.7000',
            probabilityVerificationLatex: '\\|u_2\\|^2 = 1.00,\\quad \\|v_2\\|^2 = 1.00,\\quad \\theta_2 = 45.57^\\circ',
            traceTokens: [
              { tokenId: 'd19t4-invar', label: 'Entangled Overlap 0.70', latex: '\\langle u_2|v_2\\rangle = 0.70', role: 'intermediate' },
              { tokenId: 'd19t4-l2', label: 'Layer 2 Pair', latex: '|v_2\\rangle = 0.8|00\\rangle - 0.6|11\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — 3-4-5 Mixing Reflection U₃ = W ⊗ I₂ Distributing Amplitudes Across All 4 Slots',
            gateName: 'Mixing Gate W ⊗ I₂',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\\\ 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\end{bmatrix}',
            fullFormulaLatex:
              '|u_3\\rangle = U_3|u_2\\rangle,\\; |v_3\\rangle = U_3|v_2\\rangle,\\quad \\langle u_3|v_3\\rangle = \\sum_{k=0}^{3} u_{3,k}^* v_{3,k}',
            substitutionStepsLatex: [
              '|u_3\\rangle = [0.3-0.4,\\; -0.3-0.4,\\; 0.4+0.3,\\; -0.4+0.3]^T = [-0.10, -0.70, +0.70, -0.10]^T',
              '|v_3\\rangle = [0.48,\\; -0.48,\\; 0.64,\\; 0.36]^T',
              '\\langle u_3|v_3\\rangle = (-0.10)(0.48) + (-0.70)(-0.48) + (0.70)(0.64) + (-0.10)(0.36) = -0.048 + 0.336 + 0.448 - 0.036 = 0.7000',
            ],
            arithmeticBreakdown: [
              'Norm checks: ‖u₃‖² = 0.01 + 0.49 + 0.49 + 0.01 = 1.0000; ‖v₃‖² = 0.2304 + 0.2304 + 0.4096 + 0.1296 = 1.0000',
              'All four components are non-zero, yet their dot product sums identically to 0.7000!',
            ],
            outputStateLatex:
              '|u_3\\rangle = [-0.10, -0.70, 0.70, -0.10]^T,\\; |v_3\\rangle = [0.48, -0.48, 0.64, 0.36]^T',
            probabilityVerificationLatex: '\\|u_3\\|^2 = 1.00,\\quad \\|v_3\\|^2 = 1.00,\\quad \\langle u_3|v_3\\rangle = 0.7000',
            traceTokens: [
              { tokenId: 'd19t4-l2', label: 'Input Pair |u₂⟩,|v₂⟩', latex: '\\langle u_2|v_2\\rangle = 0.70', role: 'input' },
              { tokenId: 'd19t4-l3', label: 'Mixed Pair |u₃⟩,|v₃⟩', latex: '\\langle u_3|v_3\\rangle = 0.7000', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Two-Qubit SWAP Gate U₄ Completing Rigid Hilbert Isometry',
            gateName: 'SWAP Gate U₄',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|u_4\\rangle = U_4|u_3\\rangle,\\; |v_4\\rangle = U_4|v_3\\rangle,\\quad \\theta_4 = \\arccos(|\\langle u_4|v_4\\rangle|)',
            substitutionStepsLatex: [
              '|u_4\\rangle = [-0.10, +0.70, -0.70, -0.10]^T,\\quad |v_4\\rangle = [0.48, 0.64, -0.48, 0.36]^T',
              '\\langle u_4|v_4\\rangle = (-0.10)(0.48) + (0.70)(0.64) + (-0.70)(-0.48) + (-0.10)(0.36) = 0.7000',
            ],
            arithmeticBreakdown: [
              'Swapping registers permutes indices 1 ↔ 2 identically for both vectors',
              'Final Hilbert angle arccos(0.7000) = 45.57° matches initial angle to infinite precision!',
            ],
            outputStateLatex:
              '|u_4\\rangle = [-0.10, 0.70, -0.70, -0.10]^T,\\; |v_4\\rangle = [0.48, 0.64, -0.48, 0.36]^T,\\; \\theta_4 = 45.57^\\circ',
            probabilityVerificationLatex: '\\|u_4\\|^2 = 1.0000,\\quad \\|v_4\\|^2 = 1.0000,\\quad \\langle u_4|v_4\\rangle = 0.7000',
            traceTokens: [
              { tokenId: 'd19t4-clone', label: 'Angle 45.57° Frozen', latex: '\\theta_0 = \\theta_4 = 45.57^\\circ', role: 'intermediate' },
              { tokenId: 'd19t4-l4', label: 'Layer 4 Pair', latex: '\\langle u_4|v_4\\rangle = 0.7000', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\langle u_m|v_m\\rangle = 0.7000,\\quad \\|u_m\\|_2 = \\|v_m\\|_2 = 1.0000,\\quad \\theta_m = 45.57^\\circ \\;\\; \\forall m \\in \\{0,1,2,3,4\\}',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

u = Statevector([0.5, 0.5j, 0.5, -0.5j])
v = Statevector([0.8, 0.0, 0.6, 0.0])

gates = [
    Operator(np.diag([1, 1j, -1, -1j])),
    Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]]),
    Operator([[0.6,0,0.8,0],[0,0.6,0,0.8],[0.8,0,-0.6,0],[0,0.8,0,-0.6]]),
    Operator([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]]),
]

overlaps = [round(u.inner(v).real, 4)]
for U in gates:
    u = u.evolve(U)
    v = v.evolve(U)
    overlaps.append(round(u.inner(v).real, 4))

angle_deg = round(np.degrees(np.arccos(abs(u.inner(v)))), 2)
print("Overlaps <u_m|v_m>:", overlaps)
print("Final Angle (deg):", angle_deg)
print("Layer 4 |u4>:", np.round(u.data.real, 4))
print("Layer 4 |v4>:", np.round(v.data.real, 4))`,
        expectedOutput: `Overlaps <u_m|v_m>: [0.7, 0.7, 0.7, 0.7, 0.7]
Final Angle (deg): 45.57
Layer 4 |u4>: [-0.1  0.7 -0.7 -0.1]
Layer 4 |v4>: [ 0.48  0.64 -0.48  0.36]`,
      },
      useCase: {
        title: 'Quantum No-Cloning Security & Swap-Test Fidelity Invariance in Qiskit / PennyLane',
        libraryMapping:
          'Qiskit’s `state_fidelity(u, v)` computes `|⟨u|v⟩|²`, which remains strictly invariant under any unitary ansatz `U(θ)`—used to verify circuit equivalence and bound minimum error in Quantum Key Distribution (BB84).',
        algorithmicRole:
          'Guarantees physical reversibility and unit probability conservation in every quantum algorithm, and proves non-orthogonal quantum states cannot be cloned or perfectly distinguished.',
        classicalAnalogy:
          'Equivalent to 3D rigid rotations and reflections (orthogonal group O(3)) in computer graphics, which move objects without stretching lengths or distorting angles between vertices.',
      },
      recap: [
        'Unitary operators U†U = I preserve all complex inner products: ⟨Uu|Uv⟩ = ⟨u|v⟩.',
        'Setting u = v proves total probability (norm) conservation: ‖U|ψ⟩‖₂ = ‖|ψ⟩‖₂ = 1.',
        'The Hilbert angle θ = arccos(|⟨u|v⟩|) between any two quantum states is rigidly preserved.',
        'Inner-product invariance gives an immediate proof of the Quantum No-Cloning Theorem.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.7954,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Rigidly Preserved 45.57° Hilbert Angle (⟨u|v⟩ = 0.70) Across 4 Unitary Circuit Layers',
      },
    },
  ],
};
