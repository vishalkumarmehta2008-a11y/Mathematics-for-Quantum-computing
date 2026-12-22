import { DayModule } from '../types/syllabus';

export const day23Module: DayModule = {
  dayNumber: 23,
  phaseTitle: 'Phase 3: Advanced Linear Algebra & Hilbert Spaces (Days 17–24)',
  dayTheme: 'Density Matrices, Operator Axioms, Partial Trace & Purification',
  auditSummaryFromPrevDay:
    'Day 22 Audited & Verified (100% Compliant): Positive semi-definite operators, Polar Decomposition (A = UJ), Singular Value Decomposition (SVD), and Schmidt Decomposition for bipartite entanglement all passed audit with verified 4×4 arithmetic, complete value tagging, 4-layer derivations, and Qiskit/SciPy output alignment.',
  topics: [
    // =========================================================================
    // DAY 23 - TOPIC 1
    // =========================================================================
    {
      id: 'd23-t1',
      dayNumber: 23,
      topicNumber: 1,
      title: 'Density Matrix Formalism (ρ: Pure vs. Statistical Mixed States)',
      subtitle: 'Coherent Rank-1 Projectors vs. Incoherent Classical Ensembles',
      definition: {
        intuition:
          'When a quantum processor is perfectly isolated, its state is a single ket |ψ⟩ and its density matrix is the rank-1 projector ρ = |ψ⟩⟨ψ|. When classical uncertainty or hardware decoherence mixes several candidate states |ψ_k⟩ with probabilities p_k, no single ket can describe the system; instead, we form the statistical mixture ρ = ∑ p_k |ψ_k⟩⟨ψ_k|, where diagonal entries record populations and off-diagonal entries record quantum coherence.',
        formalLatex:
          '\\rho_{\\text{pure}} = |\\psi\\rangle\\langle\\psi|, \\qquad \\rho_{\\text{mixed}} = \\sum_{k} p_k |\\psi_k\\rangle\\langle\\psi_k|, \\quad p_k \\ge 0,\\; \\sum_k p_k = 1',
        keyTerms: [
          {
            term: 'Density Operator ρ',
            traceId: 'd23t1-rho',
            description:
              'A d×d matrix representation of a quantum state that unifies pure superpositions and classical probabilistic ensembles.',
          },
          {
            term: 'Diagonal Populations (ρ_ii)',
            traceId: 'd23t1-pop',
            description:
              'The real diagonal entries ⟨i|ρ|i⟩ equal to the Born measurement probabilities P(i) in the computational basis.',
          },
          {
            term: 'Off-Diagonal Coherences (ρ_ij)',
            traceId: 'd23t1-coh',
            description:
              'Complex entries for i ≠ j encoding relative phase interference between basis states; they vanish under complete dephasing.',
          },
          {
            term: 'Unitary Conjugation (UρU†)',
            traceId: 'd23t1-evolve',
            description:
              'The law governing closed-system evolution of density matrices under a quantum circuit layer U.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Real quantum hardware experiences thermal noise, gate calibration drift, and unwanted entanglement with the environment. The density matrix formalism generalizes ket vectors so quantum simulators (like Qiskit Aer DensityMatrix) can model decoherence, compute exact expectation values ⟨A⟩ = Tr(ρA), and distinguish true quantum superposition from classical ignorance.',
        quantumDomains: [
          'Open Quantum Systems & Decoherence',
          'Noisy Quantum Circuit Simulation',
          'Quantum State Tomography',
          'Quantum Statistical Mechanics',
        ],
        coreIdentityLatex:
          '\\langle A \\rangle = \\operatorname{Tr}(\\rho A), \\qquad P(i) = \\operatorname{Tr}(\\rho |i\\rangle\\langle i|) = \\rho_{ii}, \\qquad \\rho^{\\prime} = U \\rho U^{\\dagger}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\rho_{\\text{pure}} = |\\psi\\rangle\\langle\\psi| \\implies \\rho^2 = \\rho,\\; \\operatorname{Tr}(\\rho^2) = 1; \\qquad \\rho_{\\text{mixed}} \\implies \\operatorname{Tr}(\\rho^2) < 1',
        steps: [
          {
            stepNumber: 1,
            title: 'Construct Pure-State Outer Product',
            formulaLatex:
              '\\rho = |\\psi\\rangle\\langle\\psi| = \\begin{pmatrix} c_0 \\\\ c_1 \\\\ \\vdots \\end{pmatrix}\\begin{pmatrix} c_0^* & c_1^* & \\cdots \\end{pmatrix}, \\quad \\rho_{ij} = c_i c_j^*',
            explanation:
              'Multiply the column ket |ψ⟩ by its conjugate transpose row bra ⟨ψ|. Diagonal entries are |c_i|² and off-diagonal entries are c_i c_j*.',
            traceIds: ['d23t1-rho', 'd23t1-pop', 'd23t1-coh'],
          },
          {
            stepNumber: 2,
            title: 'Contrast With Incoherent Statistical Mixture',
            formulaLatex:
              '\\rho_{\\text{mix}} = \\sum_i |c_i|^2 |i\\rangle\\langle i| = \\operatorname{diag}(|c_0|^2, |c_1|^2, \\dots)',
            explanation:
              'If all relative phases are erased by dephasing, every off-diagonal coherence c_i c_j* collapses to zero while diagonal populations stay identical.',
            traceIds: ['d23t1-pop', 'd23t1-coh'],
          },
          {
            stepNumber: 3,
            title: 'Test Pure vs. Mixed via Idempotence Tr(ρ²)',
            formulaLatex:
              '\\operatorname{Tr}(\\rho^2) = \\sum_{i,j} |\\rho_{ij}|^2 = \\begin{cases} 1 & \\text{(pure state)} \\\\ < 1 & \\text{(mixed state)} \\end{cases}',
            explanation:
              'Squaring a pure density matrix leaves it unchanged (ρ² = ρ) so Tr(ρ²) = 1. Removing off-diagonal terms strictly reduces ∑|ρ_ij|² below 1.',
            traceIds: ['d23t1-rho', 'd23t1-coh'],
          },
          {
            stepNumber: 4,
            title: 'Evolve Density Matrix Under Unitary Gate Layer',
            formulaLatex:
              '\\rho_m = U_m \\rho_{m-1} U_m^{\\dagger} = (U_m|\\psi_{m-1}\\rangle)(\\langle\\psi_{m-1}|U_m^{\\dagger})',
            explanation:
              'Closed-system gates act by unitary conjugation on both sides of ρ, preserving Tr(ρ) = 1 and Tr(ρ²) across every layer of a circuit.',
            traceIds: ['d23t1-rho', 'd23t1-evolve'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer 2-Qubit Density Matrix Evolution: Coherent Pure State vs. Dephased Mixture',
        scenarioDescription:
          'Prepare a 2-qubit coherent state |ψ₀⟩ = 0.28|00⟩ + 0.96|10⟩ and form its 4×4 density matrix ρ₀ = |ψ₀⟩⟨ψ₀|. Contrast ρ₀ against the classical mixture ρ_mix = 0.0784|00⟩⟨00| + 0.9216|10⟩⟨10|, then evolve ρ₀ across 4 sequential 4×4 unitary circuit layers (CNOT, S⊗I, I⊗X, Z⊗S†) tracking both diagonal populations and complex off-diagonal coherences.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{pmatrix} 0.28 \\\\ 0 \\\\ 0.96 \\\\ 0 \\end{pmatrix}, \\quad \\rho_0 = |\\psi_0\\rangle\\langle\\psi_0| = \\begin{pmatrix} 0.0784 & 0 & 0.2688 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0.2688 & 0 & 0.9216 & 0 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd23t1-v1',
            symbol: 'c₀, c₂',
            latex: 'c_0 = 0.28,\\; c_2 = 0.96',
            valueDisplay: '0.28 and 0.96',
            tag: 'User-Defined',
            explanation:
              'Exact 7-24-25 Pythagorean amplitudes chosen for the initial 2-qubit superposition 0.28|00⟩ + 0.96|10⟩.',
          },
          {
            id: 'd23t1-v2',
            symbol: 'i, 1, 0',
            latex: 'i = \\sqrt{-1},\\; S = \\operatorname{diag}(1, i)',
            valueDisplay: 'Standard Pauli/Phase gate entries',
            tag: 'Constant',
            explanation:
              'Fixed mathematical constants defining the CNOT, S, X, and Z quantum gate matrices.',
          },
          {
            id: 'd23t1-v3',
            symbol: 'ρ₀₀, ρ₂₂, ρ₀₂',
            latex: '\\rho_{00} = 0.0784,\\; \\rho_{22} = 0.9216,\\; \\rho_{02} = 0.2688',
            valueDisplay: 'Populations 0.0784, 0.9216; Coherence 0.2688',
            tag: 'Formula-Defined',
            explanation:
              'Computed directly from c_0² = 0.28² = 0.0784, c_2² = 0.96² = 0.9216, and c_0 c_2* = 0.28 × 0.96 = 0.2688.',
          },
          {
            id: 'd23t1-v4',
            symbol: 'Tr(ρ²_mix)',
            latex: '\\operatorname{Tr}(\\rho_{\\text{mix}}^2) = 0.0784^2 + 0.9216^2 = 0.8555',
            valueDisplay: '0.8555 < 1.0000',
            tag: 'Formula-Defined',
            explanation:
              'Purity of the dephased classical ensemble lacking the ±0.2688 off-diagonal coherence terms.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Entangling CNOT Layer (Coherence Migration to |00⟩⟨11|)',
            gateName: 'U₁ = CNOT₀→₁',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '\\rho_1 = U_1 \\rho_0 U_1^{\\dagger}, \\qquad |\\psi_1\\rangle = U_1 |\\psi_0\\rangle',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = U_1 \\begin{pmatrix} 0.28 \\\\ 0 \\\\ 0.96 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 0.28 \\\\ 0 \\\\ 0 \\\\ 0.96 \\end{pmatrix}',
              '\\rho_1 = \\begin{pmatrix} 1&0&0&0\\\\0&1&0&0\\\\0&0&0&1\\\\0&0&1&0 \\end{pmatrix} \\begin{pmatrix} 0.0784&0&0.2688&0\\\\0&0&0&0\\\\0.2688&0&0.9216&0\\\\0&0&0&0 \\end{pmatrix} \\begin{pmatrix} 1&0&0&0\\\\0&1&0&0\\\\0&0&0&1\\\\0&0&1&0 \\end{pmatrix}',
            ],
            arithmeticBreakdown: [
              'Left multiplication by U₁ swaps Row 2 and Row 3 of ρ₀; right multiplication by U₁† swaps Column 2 and Column 3.',
              'Diagonal populations move to ρ₁[0,0] = 0.28² = 0.0784 and ρ₁[3,3] = 0.96² = 0.9216.',
              'Off-diagonal coherences move to ρ₁[0,3] = ρ₁[3,0] = 0.28 × 0.96 = 0.2688.',
              'Purity check: Tr(ρ₁²) = 0.0784² + 0.9216² + 2(0.2688²) = 0.00614656 + 0.84934656 + 0.14450688 = 1.0000.',
            ],
            outputStateLatex:
              '\\rho_1 = \\begin{pmatrix} 0.0784 & 0 & 0 & 0.2688 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0.2688 & 0 & 0 & 0.9216 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_1) = 0.0784 + 0.9216 = 1.0000, \\quad \\operatorname{Tr}(\\rho_1^2) = 1.0000',
            traceTokens: [
              { tokenId: 'd23t1-rho', label: 'ρ₀', latex: '\\rho_0', role: 'input' },
              { tokenId: 'd23t1-evolve', label: 'U₁ = CNOT', latex: 'U_1', role: 'operator' },
              { tokenId: 'd23t1-coh', label: 'ρ₁[0,3] = 0.2688', latex: '0.2688', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Phase Rotation S ⊗ I₂ (Complex Imaginary Coherence)',
            gateName: 'U₂ = S ⊗ I₂',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & i \\end{pmatrix}',
            fullFormulaLatex:
              '\\rho_2 = U_2 \\rho_1 U_2^{\\dagger}, \\qquad |\\psi_2\\rangle = U_2 |\\psi_1\\rangle',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\operatorname{diag}(1, 1, i, i)\\begin{pmatrix} 0.28 \\\\ 0 \\\\ 0 \\\\ 0.96 \\end{pmatrix} = \\begin{pmatrix} 0.28 \\\\ 0 \\\\ 0 \\\\ 0.96i \\end{pmatrix}',
              '\\rho_2[0,3] = (1)(0.2688)(i)^* = -0.2688i, \\quad \\rho_2[3,0] = (i)(0.2688)(1)^* = +0.2688i',
            ],
            arithmeticBreakdown: [
              'Diagonal entry ρ₂[0,0] = (1)(0.0784)(1) = 0.0784; ρ₂[3,3] = (i)(0.9216)(-i) = (-i²)(0.9216) = 0.9216.',
              'Off-diagonal coherence ρ₂[0,3] acquires phase factor 1 · (-i) = -i, yielding -0.2688i.',
              'Conjugate transpose entry ρ₂[3,0] = (+0.2688i) satisfies Hermiticity (-0.2688i)* = +0.2688i.',
              'Notice that the classical mixture ρ_mix is completely blind to S ⊗ I₂ because diagonal phases cancel (i)(-i) = 1.',
            ],
            outputStateLatex:
              '\\rho_2 = \\begin{pmatrix} 0.0784 & 0 & 0 & -0.2688i \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0.2688i & 0 & 0 & 0.9216 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_2) = 0.0784 + 0.9216 = 1.0000, \\quad \\operatorname{Tr}(\\rho_2^2) = 1.0000',
            traceTokens: [
              { tokenId: 'd23t1-evolve', label: 'U₂ = S⊗I', latex: 'U_2', role: 'operator' },
              { tokenId: 'd23t1-coh', label: '−0.2688i', latex: '-0.2688i', role: 'output' },
              { tokenId: 'd23t1-pop', label: 'Diag Invariant', latex: '0.0784, 0.9216', role: 'intermediate' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Target Bit-Flip I₂ ⊗ X (Inner Block Permutation)',
            gateName: 'U₃ = I₂ ⊗ X',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '\\rho_3 = U_3 \\rho_2 U_3^{\\dagger}, \\qquad |\\psi_3\\rangle = U_3 |\\psi_2\\rangle',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = U_3 \\begin{pmatrix} 0.28 \\\\ 0 \\\\ 0 \\\\ 0.96i \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0.28 \\\\ 0.96i \\\\ 0 \\end{pmatrix}',
              '\\rho_3[1,2] = c_1 c_2^* = (0.28)(0.96i)^* = -0.2688i, \\quad \\rho_3[2,1] = (0.96i)(0.28) = +0.2688i',
            ],
            arithmeticBreakdown: [
              'U₃ swaps basis states |00⟩ ↔ |01⟩ (indices 0 ↔ 1) and |10⟩ ↔ |11⟩ (indices 2 ↔ 3).',
              'Populations relocate to the interior diagonal positions ρ₃[1,1] = 0.0784 and ρ₃[2,2] = 0.9216.',
              'Complex coherences relocate cleanly to ρ₃[1,2] = -0.2688i and ρ₃[2,1] = +0.2688i.',
              'Purity check: 0.0784² + 0.9216² + |-0.2688i|² + |0.2688i|² = 1.0000.',
            ],
            outputStateLatex:
              '\\rho_3 = \\begin{pmatrix} 0 & 0 & 0 & 0 \\\\ 0 & 0.0784 & -0.2688i & 0 \\\\ 0 & 0.2688i & 0.9216 & 0 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_3) = 0.0784 + 0.9216 = 1.0000, \\quad \\operatorname{Tr}(\\rho_3^2) = 1.0000',
            traceTokens: [
              { tokenId: 'd23t1-evolve', label: 'U₃ = I⊗X', latex: 'U_3', role: 'operator' },
              { tokenId: 'd23t1-pop', label: 'ρ₃[1,1], ρ₃[2,2]', latex: '0.0784, 0.9216', role: 'output' },
              { tokenId: 'd23t1-coh', label: 'ρ₃[1,2] = −0.2688i', latex: '-0.2688i', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Joint Phase Gate Z ⊗ S† (Restoring Real Positive Coherence)',
            gateName: 'U₄ = Z ⊗ S†',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & i \\end{pmatrix}',
            fullFormulaLatex:
              '\\rho_4 = U_4 \\rho_3 U_4^{\\dagger}, \\qquad |\\psi_4\\rangle = U_4 |\\psi_3\\rangle',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\operatorname{diag}(1, -i, -1, i)\\begin{pmatrix} 0 \\\\ 0.28 \\\\ 0.96i \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ -0.28i \\\\ -0.96i \\\\ 0 \\end{pmatrix}',
              '\\rho_4[1,2] = (-i)(-0.2688i)(-1)^* = (-i)^2(0.2688)(-1) = (-1)(0.2688)(-1) = +0.2688',
            ],
            arithmeticBreakdown: [
              'Multiply amplitude c₁ = 0.28 by (-i) to get -0.28i; multiply c₂ = 0.96i by (-1) to get -0.96i.',
              'Both amplitudes now share the common global phase (-i), so their relative phase becomes 0.',
              'Outer product check: ρ₄[1,2] = (-0.28i)(-0.96i)* = (-0.28i)(+0.96i) = -0.2688i² = +0.2688.',
              'Final contrast: pure state has Tr(ρ₄²) = 1.0000 with coherence +0.2688, whereas dephased ρ_mix,4 = diag(0, 0.0784, 0.9216, 0) has Tr(ρ_mix,4²) = 0.8555.',
            ],
            outputStateLatex:
              '\\rho_4 = \\begin{pmatrix} 0 & 0 & 0 & 0 \\\\ 0 & 0.0784 & 0.2688 & 0 \\\\ 0 & 0.2688 & 0.9216 & 0 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_4) = 1.0000, \\quad \\operatorname{Tr}(\\rho_4^2) = 1.0000 > \\operatorname{Tr}(\\rho_{\\text{mix},4}^2) = 0.8555',
            traceTokens: [
              { tokenId: 'd23t1-evolve', label: 'U₄ = Z⊗S†', latex: 'U_4', role: 'operator' },
              { tokenId: 'd23t1-coh', label: 'ρ₄[1,2] = +0.2688', latex: '+0.2688', role: 'output' },
              { tokenId: 'd23t1-rho', label: 'Tr(ρ₄²) = 1.0000', latex: '1.0000', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\rho_4 = U_4 U_3 U_2 U_1 \\rho_0 U_1^{\\dagger} U_2^{\\dagger} U_3^{\\dagger} U_4^{\\dagger}, \\quad \\operatorname{Tr}(\\rho_4^2)=1.0000 \\neq \\operatorname{Tr}(\\rho_{\\text{mix},4}^2)=0.8555',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, DensityMatrix, Operator

# Initial pure state |psi0> = 0.28|00> + 0.96|10>
psi0 = Statevector([0.28, 0.0, 0.96, 0.0])
rho0 = DensityMatrix(psi0)
rho_mix = DensityMatrix(np.diag([0.28**2, 0.0, 0.96**2, 0.0]))

U1 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])        # CNOT
U2 = Operator(np.diag([1, 1, 1j, 1j]))                         # S x I
U3 = Operator([[0,1,0,0],[1,0,0,0],[0,0,0,1],[0,0,1,0]])        # I x X
U4 = Operator(np.diag([1, -1j, -1, 1j]))                       # Z x S^dag

rho = rho0
for idx, U in enumerate([U1, U2, U3, U4], start=1):
    rho = rho.evolve(U)
    print(f"Layer {idx}: Tr(rho)={np.real(rho.trace()):.4f}, Tr(rho^2)={np.real(rho.purity()):.4f}")

print("Final pure rho4[1:3, 1:3]:\\n", np.round(rho.data[1:3, 1:3], 4))
print(f"Dephased mixture purity Tr(rho_mix^2) = {np.real(rho_mix.purity()):.4f}")`,
        expectedOutput: `Layer 1: Tr(rho)=1.0000, Tr(rho^2)=1.0000
Layer 2: Tr(rho)=1.0000, Tr(rho^2)=1.0000
Layer 3: Tr(rho)=1.0000, Tr(rho^2)=1.0000
Layer 4: Tr(rho)=1.0000, Tr(rho^2)=1.0000
Final pure rho4[1:3, 1:3]:
 [[0.0784+0.j 0.2688+0.j]
 [0.2688+0.j 0.9216+0.j]]
Dephased mixture purity Tr(rho_mix^2) = 0.8555`,
      },
      useCase: {
        title: 'Hardware T₂ Dephasing Characterization & Ramsey Interferometry',
        libraryMapping:
          'Qiskit AerSimulator(method="density_matrix") and qiskit.quantum_info.DensityMatrix track off-diagonal decay ρ_ij(t) = ρ_ij(0) e^(−t/T₂).',
        algorithmicRole:
          'Separates coherent phase errors (which are reversible via unitary Z/S calibration) from irreversible stochastic dephasing (which shrinks off-diagonal coherences and reduces circuit fidelity).',
        classicalAnalogy:
          'Like distinguishing a synchronized choir singing in phase (coherent interference peaks) from independent voices of the same volume (identical diagonal energy, zero constructive interference).',
      },
      recap: [
        'A pure state has rank-1 density matrix ρ = |ψ⟩⟨ψ| satisfying ρ² = ρ and Tr(ρ²) = 1.',
        'A statistical mixture ρ = ∑ p_k |ψ_k⟩⟨ψ_k| captures classical uncertainty or environmental noise and satisfies Tr(ρ²) < 1.',
        'Diagonal entries ρ_ii give measurement probabilities, while off-diagonal entries ρ_ij encode quantum coherence.',
        'Closed-system gates evolve density operators by unitary conjugation ρ → UρU†, conserving both trace and purity.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 2.57,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Pure states sit on the Bloch surface (r = 1); dephased statistical mixtures shrink toward the interior (r < 1).',
      },
    },

    // =========================================================================
    // DAY 23 - TOPIC 2
    // =========================================================================
    {
      id: 'd23-t2',
      dayNumber: 23,
      topicNumber: 2,
      title: 'Density Operator Axioms (Tr(ρ) = 1, ρ = ρ†, ρ ≥ 0)',
      subtitle: 'The Three Necessary and Sufficient Conditions for Valid Physical Quantum States',
      definition: {
        intuition:
          'Not every complex matrix can represent a physical quantum system. A d×d matrix ρ is a valid density operator if and only if its probabilities sum to 1 (unit trace), all measurable expectation values are real (Hermiticity), and no measurement outcome ever produces a negative probability (positive semi-definiteness).',
        formalLatex:
          '\\text{(1) } \\operatorname{Tr}(\\rho) = 1, \\qquad \\text{(2) } \\rho = \\rho^{\\dagger}, \\qquad \\text{(3) } \\langle\\phi|\\rho|\\phi\\rangle \\ge 0 \\;\\forall |\\phi\\rangle \\in \\mathcal{H}',
        keyTerms: [
          {
            term: 'Unit Trace Axiom (Tr(ρ) = 1)',
            traceId: 'd23t2-trace',
            description:
              'Guarantees total probability conservation ∑ λ_k = ∑ ρ_ii = 1 across any orthonormal measurement basis.',
          },
          {
            term: 'Hermiticity Axiom (ρ = ρ†)',
            traceId: 'd23t2-herm',
            description:
              'Ensures all eigenvalues λ_k of ρ are real numbers and ρ admits an orthogonal spectral decomposition.',
          },
          {
            term: 'Positive Semi-Definite Axiom (ρ ≥ 0)',
            traceId: 'd23t2-psd',
            description:
              'Ensures every eigenvalue satisfies λ_k ≥ 0 so every Born probability ⟨φ|ρ|φ⟩ lies in [0, 1].',
          },
          {
            term: 'Spectral Invariance Under U',
            traceId: 'd23t2-spec',
            description:
              'Unitary evolution ρ → UρU† preserves eigenvalues {λ_k}, trace, Hermiticity, and positivity identically.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In quantum state tomography, noisy experimental measurements frequently reconstruct raw matrices with slight negative eigenvalues. Enforcing the three density operator axioms via convex semidefinite programming (projection onto the spectrahedron) guarantees physically valid density matrices before computing entanglement or fidelity.',
        quantumDomains: [
          'Maximum-Likelihood Quantum State Tomography',
          'Convex Optimization & Semidefinite Programming',
          'CPTP Channel Verification',
          'Quantum Error Mitigation Sanity Checks',
        ],
        coreIdentityLatex:
          '\\rho = \\sum_{k=1}^{d} \\lambda_k |u_k\\rangle\\langle u_k|, \\qquad \\lambda_k \\in [0, 1], \\quad \\sum_{k=1}^{d} \\lambda_k = 1',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\rho \\in \\mathcal{D}(\\mathcal{H}) \\iff \\rho = \\rho^{\\dagger},\\; \\lambda_{\\min}(\\rho) \\ge 0,\\; \\operatorname{Tr}(\\rho) = 1',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Unit Trace Conservation',
            formulaLatex:
              '\\operatorname{Tr}(U\\rho U^{\\dagger}) = \\operatorname{Tr}(U^{\\dagger} U \\rho) = \\operatorname{Tr}(I\\rho) = \\operatorname{Tr}(\\rho) = 1',
            explanation:
              'Using the cyclic property of trace and unitarity U†U = I, total probability remains identically 1 after every gate.',
            traceIds: ['d23t2-trace', 'd23t2-spec'],
          },
          {
            stepNumber: 2,
            title: 'Verify Hermiticity Preservation',
            formulaLatex:
              '(U\\rho U^{\\dagger})^{\\dagger} = (U^{\\dagger})^{\\dagger} \\rho^{\\dagger} U^{\\dagger} = U \\rho U^{\\dagger}',
            explanation:
              'Taking the conjugate transpose reverses product order; since ρ† = ρ, the evolved matrix remains strictly Hermitian.',
            traceIds: ['d23t2-herm', 'd23t2-spec'],
          },
          {
            stepNumber: 3,
            title: 'Verify Positive Semi-Definiteness & Non-Negative Spectrum',
            formulaLatex:
              '\\langle\\phi|U\\rho U^{\\dagger}|\\phi\\rangle = \\langle\\chi|\\rho|\\chi\\rangle \\ge 0 \\quad \\text{where } |\\chi\\rangle = U^{\\dagger}|\\phi\\rangle',
            explanation:
              'For every vector |φ⟩, substituting |χ⟩ = U†|φ⟩ shows quadratic forms remain non-negative and the eigenvalue spectrum {λ_k} is invariant.',
            traceIds: ['d23t2-psd', 'd23t2-spec'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Axiom Audit of a 2-Qubit Bell-Mixture Density Operator ρ₀',
        scenarioDescription:
          'Start with a 2-qubit statistical mixture of two orthogonal Bell states: ρ₀ = 0.64|Φ⁺⟩⟨Φ⁺| + 0.36|Ψ⁺⟩⟨Ψ⁺|. Verify all three density operator axioms (Tr = 1, ρ = ρ†, eigenvalues {0.64, 0.36, 0, 0} ≥ 0) and track exact axiom invariance across 4 sequential 4×4 unitary circuit layers: CNOT, H⊗I, I⊗H, and X⊗S.',
        initialStateLatex:
          '\\rho_0 = 0.64|\\Phi^+\\rangle\\langle\\Phi^+| + 0.36|\\Psi^+\\rangle\\langle\\Psi^+| = \\begin{pmatrix} 0.32 & 0 & 0 & 0.32 \\\\ 0 & 0.18 & 0.18 & 0 \\\\ 0 & 0.18 & 0.18 & 0 \\\\ 0.32 & 0 & 0 & 0.32 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd23t2-v1',
            symbol: 'p_a, p_b',
            latex: 'p_a = 0.64,\\; p_b = 0.36',
            valueDisplay: '0.64 and 0.36',
            tag: 'User-Defined',
            explanation:
              'Classical ensemble probabilities mixing the orthogonal Bell states |Φ⁺⟩ and |Ψ⁺⟩.',
          },
          {
            id: 'd23t2-v2',
            symbol: '1/√2, i',
            latex: '\\frac{1}{\\sqrt{2}},\\; i = \\sqrt{-1}',
            valueDisplay: 'Standard Bell / Hadamard / Phase constants',
            tag: 'Constant',
            explanation:
              'Normalization constants in Bell basis states and the H, S, X, and CNOT unitary matrices.',
          },
          {
            id: 'd23t2-v3',
            symbol: 'spec(ρ₀)',
            latex: '\\operatorname{spec}(\\rho_0) = \\{0.64, 0.36, 0, 0\\}',
            valueDisplay: 'Eigenvalues 0.64, 0.36, 0, 0',
            tag: 'Formula-Defined',
            explanation:
              'Exact eigenvalues from the two decoupled 2×2 rank-1 blocks of ρ₀, confirming ρ₀ ≥ 0 and Tr(ρ₀) = 1.00.',
          },
          {
            id: 'd23t2-v4',
            symbol: 'Tr(ρ₀²)',
            latex: '\\operatorname{Tr}(\\rho_0^2) = 0.64^2 + 0.36^2 = 0.5392',
            valueDisplay: '0.5392',
            tag: 'Formula-Defined',
            explanation:
              'Sum of squared eigenvalues confirming the ensemble is a genuine rank-2 mixed state.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Disentangling CNOT Layer (Block Re-Indexing)',
            gateName: 'U₁ = CNOT₀→₁',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex: '\\rho_1 = U_1 \\rho_0 U_1^{\\dagger}',
            substitutionStepsLatex: [
              'U_1|\\Phi^+\\rangle = |+0\\rangle = \\frac{1}{\\sqrt{2}}(|00\\rangle + |10\\rangle), \\quad U_1|\\Psi^+\\rangle = |+1\\rangle = \\frac{1}{\\sqrt{2}}(|01\\rangle + |11\\rangle)',
              '\\rho_1 = 0.64|+0\\rangle\\langle +0| + 0.36|+1\\rangle\\langle +1|',
            ],
            arithmeticBreakdown: [
              'Swapping Rows 2↔3 and Columns 2↔3 moves the 0.32 coherence from (0,3) to (0,2) and the 0.18 coherence from (1,2) to (1,3).',
              'Axiom 1 (Trace): Tr(ρ₁) = 0.32 + 0.18 + 0.32 + 0.18 = 1.00.',
              'Axiom 2 (Hermitian): All entries are real and symmetric (ρ₁[i,j] = ρ₁[j,i]).',
              'Axiom 3 (PSD): Decoupled (0,2) and (1,3) blocks have eigenvalues {0.64, 0} and {0.36, 0}, all ≥ 0.',
            ],
            outputStateLatex:
              '\\rho_1 = \\begin{pmatrix} 0.32 & 0 & 0.32 & 0 \\\\ 0 & 0.18 & 0 & 0.18 \\\\ 0.32 & 0 & 0.32 & 0 \\\\ 0 & 0.18 & 0 & 0.18 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_1) = 1.00, \\quad \\rho_1 = \\rho_1^{\\dagger}, \\quad \\operatorname{spec}(\\rho_1) = \\{0.64, 0.36, 0, 0\\} \\ge 0',
            traceTokens: [
              { tokenId: 'd23t2-trace', label: 'Tr(ρ₁) = 1.00', latex: '1.00', role: 'output' },
              { tokenId: 'd23t2-spec', label: 'U₁ = CNOT', latex: 'U_1', role: 'operator' },
              { tokenId: 'd23t2-psd', label: 'λ ≥ 0', latex: '\\{0.64,0.36,0,0\\}', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Hadamard Diagonalization Layer H ⊗ I₂',
            gateName: 'U₂ = H ⊗ I₂',
            matrixLatex:
              'U_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex: '\\rho_2 = U_2 \\rho_1 U_2^{\\dagger}',
            substitutionStepsLatex: [
              'U_2|+0\\rangle = |00\\rangle, \\qquad U_2|+1\\rangle = |01\\rangle',
              '\\rho_2 = 0.64|00\\rangle\\langle 00| + 0.36|01\\rangle\\langle 01| = \\operatorname{diag}(0.64, 0.36, 0, 0)',
            ],
            arithmeticBreakdown: [
              'On the (0,2) block: (1/2)[[1,1],[1,-1]] · [[0.32,0.32],[0.32,0.32]] · [[1,1],[1,-1]] = [[0.64,0],[0,0]].',
              'On the (1,3) block: (1/2)[[1,1],[1,-1]] · [[0.18,0.18],[0.18,0.18]] · [[1,1],[1,-1]] = [[0.36,0],[0,0]].',
              'Axioms verified directly by inspection: diagonal entries are 0.64, 0.36, 0, 0 (real, non-negative, sum = 1.00).',
              'This layer reveals the exact spectral decomposition of the original Bell mixture.',
            ],
            outputStateLatex:
              '\\rho_2 = \\begin{pmatrix} 0.64 & 0 & 0 & 0 \\\\ 0 & 0.36 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_2) = 0.64 + 0.36 = 1.00, \\quad \\rho_2 = \\rho_2^{\\dagger}, \\quad \\lambda_k \\in \\{0.64, 0.36, 0, 0\\}',
            traceTokens: [
              { tokenId: 'd23t2-spec', label: 'U₂ = H⊗I', latex: 'U_2', role: 'operator' },
              { tokenId: 'd23t2-psd', label: 'diag(0.64,0.36,0,0)', latex: '\\rho_2', role: 'output' },
              { tokenId: 'd23t2-trace', label: 'Tr = 1.00', latex: '1.00', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Target Hadamard Layer I₂ ⊗ H (Coherence Generation in Mixed Subspace)',
            gateName: 'U₃ = I₂ ⊗ H',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{pmatrix}',
            fullFormulaLatex: '\\rho_3 = U_3 \\rho_2 U_3^{\\dagger}',
            substitutionStepsLatex: [
              'H \\begin{pmatrix} 0.64 & 0 \\\\ 0 & 0.36 \\end{pmatrix} H = \\frac{1}{2}\\begin{pmatrix} 0.64+0.36 & 0.64-0.36 \\\\ 0.64-0.36 & 0.64+0.36 \\end{pmatrix} = \\begin{pmatrix} 0.50 & 0.14 \\\\ 0.14 & 0.50 \\end{pmatrix}',
            ],
            arithmeticBreakdown: [
              'Top-left diagonal entries: (0.64 + 0.36)/2 = 1.00/2 = 0.50 each.',
              'Top-left off-diagonal entries: (0.64 - 0.36)/2 = 0.28/2 = 0.14 each.',
              'Axiom 1 & 2: Tr(ρ₃) = 0.50 + 0.50 = 1.00, and ρ₃ is real symmetric (ρ₃ = ρ₃†).',
              'Axiom 3 (PSD): Eigenvalues of [[0.50, 0.14],[0.14, 0.50]] are 0.50 ± 0.14 = {0.64, 0.36} ≥ 0; determinant = 0.25 - 0.0196 = 0.2304 > 0.',
            ],
            outputStateLatex:
              '\\rho_3 = \\begin{pmatrix} 0.50 & 0.14 & 0 & 0 \\\\ 0.14 & 0.50 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_3) = 1.00, \\quad \\rho_3 = \\rho_3^{\\dagger}, \\quad \\operatorname{spec}(\\rho_3) = \\{0.64, 0.36, 0, 0\\}',
            traceTokens: [
              { tokenId: 'd23t2-spec', label: 'U₃ = I⊗H', latex: 'U_3', role: 'operator' },
              { tokenId: 'd23t2-herm', label: 'ρ₃[0,1]=0.14', latex: '0.14', role: 'output' },
              { tokenId: 'd23t2-psd', label: '0.50±0.14', latex: '0.64, 0.36', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Joint Bit-Flip & Phase Layer X ⊗ S (Complex Hermitian Verification)',
            gateName: 'U₄ = X ⊗ S',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & i \\\\ 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex: '\\rho_4 = U_4 \\rho_3 U_4^{\\dagger}',
            substitutionStepsLatex: [
              'S \\begin{pmatrix} 0.50 & 0.14 \\\\ 0.14 & 0.50 \\end{pmatrix} S^{\\dagger} = \\begin{pmatrix} 1 & 0 \\\\ 0 & i \\end{pmatrix}\\begin{pmatrix} 0.50 & 0.14 \\\\ 0.14 & 0.50 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & -i \\end{pmatrix} = \\begin{pmatrix} 0.50 & -0.14i \\\\ 0.14i & 0.50 \\end{pmatrix}',
            ],
            arithmeticBreakdown: [
              'X on qubit A shifts the active 2×2 block from indices (0,1) to (2,3).',
              'S on qubit B transforms off-diagonal entries: ρ₄[2,3] = (1)(0.14)(-i) = -0.14i and ρ₄[3,2] = (i)(0.14)(1) = +0.14i.',
              'Axiom 2 (Complex Hermiticity): ρ₄[2,3]* = (-0.14i)* = +0.14i = ρ₄[3,2].',
              'Axiom 3 (Characteristic equation): (0.50 − λ)² − (-0.14i)(+0.14i) = (0.50 − λ)² − 0.0196 = 0 ⇒ λ = 0.50 ± 0.14 = {0.64, 0.36} ≥ 0.',
            ],
            outputStateLatex:
              '\\rho_4 = \\begin{pmatrix} 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0.50 & -0.14i \\\\ 0 & 0 & 0.14i & 0.50 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_4) = 1.00, \\quad \\rho_4 = \\rho_4^{\\dagger}, \\quad \\operatorname{spec}(\\rho_4) = \\{0.64, 0.36, 0, 0\\}, \\quad \\operatorname{Tr}(\\rho_4^2)=0.5392',
            traceTokens: [
              { tokenId: 'd23t2-spec', label: 'U₄ = X⊗S', latex: 'U_4', role: 'operator' },
              { tokenId: 'd23t2-herm', label: '∓0.14i Hermitian', latex: '\\mp 0.14i', role: 'output' },
              { tokenId: 'd23t2-psd', label: 'All 3 Axioms Hold', latex: '\\rho_4 \\ge 0', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\forall m \\in \\{0,1,2,3,4\\}: \\quad \\operatorname{Tr}(\\rho_m) = 1.00,\\; \\rho_m = \\rho_m^{\\dagger},\\; \\operatorname{spec}(\\rho_m) = \\{0.64, 0.36, 0, 0\\} \\ge 0',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, DensityMatrix, Operator

# Build orthogonal Bell states |Phi+> and |Psi+>
phi_plus = Statevector([1/np.sqrt(2), 0, 0, 1/np.sqrt(2)])
psi_plus = Statevector([0, 1/np.sqrt(2), 1/np.sqrt(2), 0])

rho = DensityMatrix(0.64 * DensityMatrix(phi_plus).data + 0.36 * DensityMatrix(psi_plus).data)

H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)
I2 = np.eye(2)
X = np.array([[0, 1], [1, 0]])
S = np.diag([1, 1j])

layers = [
    Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]]),  # CNOT
    Operator(np.kron(H, I2)),                             # H x I
    Operator(np.kron(I2, H)),                             # I x H
    Operator(np.kron(X, S)),                              # X x S
]

for idx, U in enumerate(layers, start=1):
    rho = rho.evolve(U)
    eigs = np.sort(np.real(np.linalg.eigvalsh(rho.data)))[::-1]
    is_herm = np.allclose(rho.data, rho.data.conj().T)
    print(f"Layer {idx}: Tr={np.real(rho.trace()):.2f}, Herm={is_herm}, PSD={np.all(eigs >= -1e-12)}, eigs={np.round(eigs, 2)}")

print("Final active 2x2 block rho4[2:, 2:]:\\n", np.round(rho.data[2:, 2:], 2))`,
        expectedOutput: `Layer 1: Tr=1.00, Herm=True, PSD=True, eigs=[0.64 0.36 0.   0.  ]
Layer 2: Tr=1.00, Herm=True, PSD=True, eigs=[0.64 0.36 0.   0.  ]
Layer 3: Tr=1.00, Herm=True, PSD=True, eigs=[0.64 0.36 0.   0.  ]
Layer 4: Tr=1.00, Herm=True, PSD=True, eigs=[0.64 0.36 0.   0.  ]
Final active 2x2 block rho4[2:, 2:]:
 [[0.5 +0.j   0.  -0.14j]
 [0.  +0.14j 0.5 +0.j  ]]`,
      },
      useCase: {
        title: 'Physicality Projection in Quantum State Tomography',
        libraryMapping:
          'qiskit_experiments.library.tomography.StateTomography uses cvxpy / Smolin-Gambetta-Smith projection to enforce Tr(ρ) = 1, ρ = ρ†, ρ ≥ 0 on noisy hardware counts.',
        algorithmicRole:
          'Prevents unphysical negative eigenvalues induced by finite-shot sampling noise from producing undefined complex logarithms in von Neumann entropy or fidelity.',
        classicalAnalogy:
          'Like normalizing a probability histogram and clipping negative floating-point rounding artifacts to zero so every bin is a valid probability in [0, 1].',
      },
      recap: [
        'A matrix ρ is a valid density operator if and only if Tr(ρ) = 1, ρ = ρ†, and ρ ≥ 0.',
        'Hermiticity guarantees real eigenvalues; positive semi-definiteness guarantees all eigenvalues λ_k ≥ 0; unit trace guarantees ∑ λ_k = 1.',
        'Closed-system unitary gates UρU† strictly preserve all three axioms and leave the eigenvalue spectrum unchanged.',
        'The set of all valid density operators is convex: any probability-weighted average ∑ p_k ρ_k of valid density matrices is again valid.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.57,
        defaultPhi: 1.57,
        defaultRadius: 0.28,
        caption: 'Valid single-qubit density matrices occupy the closed Bloch ball r ≤ 1 (here r = |0.64 − 0.36| = 0.28 inside the ball).',
      },
    },

    // =========================================================================
    // DAY 23 - TOPIC 3
    // =========================================================================
    {
      id: 'd23-t3',
      dayNumber: 23,
      topicNumber: 3,
      title: 'Partial Trace Tr_B(ρ_AB) & Reduced Density Matrices',
      subtitle: 'Extracting Local Subsystem Statistics & Proving the No-Signaling Principle',
      definition: {
        intuition:
          'When two qubits A and B are entangled, neither qubit possesses an individual ket state—yet Alice can still measure qubit A locally. The partial trace Tr_B(ρ_AB) averages out (traces over) all degrees of freedom of subsystem B, producing the unique reduced density matrix ρ_A that predicts every possible local measurement on A.',
        formalLatex:
          '\\rho_A = \\operatorname{Tr}_B(\\rho_{AB}) = \\sum_{j} (I_A \\otimes \\langle j|_B)\\,\\rho_{AB}\\,(I_A \\otimes |j\\rangle_B)',
        keyTerms: [
          {
            term: 'Partial Trace Tr_B',
            traceId: 'd23t3-ptrace',
            description:
              'Linear map taking a composite operator on ℋ_A ⊗ ℋ_B to a reduced operator on ℋ_A by taking the trace of each 2×2 sub-block.',
          },
          {
            term: 'Reduced Density Matrix ρ_A',
            traceId: 'd23t3-rhoA',
            description:
              'The local state of subsystem A satisfying Tr(ρ_A M_A) = Tr(ρ_AB (M_A ⊗ I_B)) for every local observable M_A.',
          },
          {
            term: 'Block-Trace Rule',
            traceId: 'd23t3-block',
            description:
              'Partitioning a 4×4 matrix ρ_AB into four 2×2 blocks B_ij yields (ρ_A)_ij = Tr(B_ij).',
          },
          {
            term: 'No-Signaling Invariance',
            traceId: 'd23t3-nosig',
            description:
              'Any local unitary I_A ⊗ U_B on subsystem B leaves ρ_A = Tr_B((I_A ⊗ U_B)ρ_AB(I_A ⊗ U_B†)) completely unchanged.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'The partial trace is the mathematical engine behind entanglement quantification, decoherence modeling, and quantum thermodynamics. Even when the global system + environment state |ψ_AB⟩ is pure, tracing out the unmeasured environment B turns ρ_A into a mixed state—explaining why entanglement with an environment causes local decoherence.',
        quantumDomains: [
          'Entanglement Entropy & Reduced States',
          'Open Quantum System Noise Channels',
          'No-Signaling Theorem in Quantum Communication',
          'Tensor Network Contractions (MPS / DMRG)',
        ],
        coreIdentityLatex:
          '\\rho_{AB} = \\begin{pmatrix} B_{00} & B_{01} \\\\ B_{10} & B_{11} \\end{pmatrix} \\implies \\rho_A = \\operatorname{Tr}_B(\\rho_{AB}) = \\begin{pmatrix} \\operatorname{Tr}(B_{00}) & \\operatorname{Tr}(B_{01}) \\\\ \\operatorname{Tr}(B_{10}) & \\operatorname{Tr}(B_{11}) \\end{pmatrix}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\operatorname{Tr}_B(|a_1\\rangle\\langle a_2| \\otimes |b_1\\rangle\\langle b_2|) = |a_1\\rangle\\langle a_2| \\cdot \\operatorname{Tr}(|b_1\\rangle\\langle b_2|) = \\langle b_2|b_1\\rangle\\,|a_1\\rangle\\langle a_2|',
        steps: [
          {
            stepNumber: 1,
            title: 'Partition the 4×4 Composite Density Matrix into 2×2 Blocks',
            formulaLatex:
              '\\rho_{AB} = \\begin{pmatrix} \\rho_{00,00} & \\rho_{00,01} & \\rho_{00,10} & \\rho_{00,11} \\\\ \\rho_{01,00} & \\rho_{01,01} & \\rho_{01,10} & \\rho_{01,11} \\\\ \\rho_{10,00} & \\rho_{10,01} & \\rho_{10,10} & \\rho_{10,11} \\\\ \\rho_{11,00} & \\rho_{11,01} & \\rho_{11,10} & \\rho_{11,11} \\end{pmatrix} = \\begin{pmatrix} B_{00} & B_{01} \\\\ B_{10} & B_{11} \\end{pmatrix}',
            explanation:
              'Each 2×2 block B_ab corresponds to fixed subsystem-A indices (a, b) and all subsystem-B indices (0, 1).',
            traceIds: ['d23t3-ptrace', 'd23t3-block'],
          },
          {
            stepNumber: 2,
            title: 'Take the Trace of Every 2×2 Block',
            formulaLatex:
              '(\\rho_A)_{ab} = \\operatorname{Tr}(B_{ab}) = \\rho_{a0, b0} + \\rho_{a1, b1}',
            explanation:
              'Sum the two diagonal elements inside each 2×2 block B_ab to collapse the 4×4 matrix into the 2×2 reduced density matrix ρ_A.',
            traceIds: ['d23t3-block', 'd23t3-rhoA'],
          },
          {
            stepNumber: 3,
            title: 'Prove Invariance Under Local Operations on B',
            formulaLatex:
              '\\operatorname{Tr}_B\\big((I_A \\otimes U_B)\\rho_{AB}(I_A \\otimes U_B^{\\dagger})\\big) = \\begin{pmatrix} \\operatorname{Tr}(U_B B_{00} U_B^{\\dagger}) & \\operatorname{Tr}(U_B B_{01} U_B^{\\dagger}) \\\\ \\operatorname{Tr}(U_B B_{10} U_B^{\\dagger}) & \\operatorname{Tr}(U_B B_{11} U_B^{\\dagger}) \\end{pmatrix} = \\rho_A',
            explanation:
              'Because trace is cyclically invariant (Tr(U_B B U_B†) = Tr(B)), nothing Bob does locally to qubit B can ever change Alice’s reduced matrix ρ_A.',
            traceIds: ['d23t3-ptrace', 'd23t3-nosig'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Partial Trace Dynamics: Separable → Entangled → No-Signaling → Disentangled',
        scenarioDescription:
          'Start with the separable 2-qubit state |ψ₀⟩ = (0.8|0⟩ + 0.6|1⟩) ⊗ |0⟩ whose reduced state ρ_A^(0) is pure (Tr((ρ_A^(0))²) = 1). Apply 4 sequential 4×4 unitary layers (CNOT, I⊗S, Z⊗I, CNOT) and compute the exact 2×2 reduced density matrix ρ_A = Tr_B(|ψ⟩⟨ψ|) at every layer to witness local decoherence from entanglement, no-signaling under Bob’s S gate, and full coherence restoration upon disentanglement.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{pmatrix}, \\qquad \\rho_A^{(0)} = \\operatorname{Tr}_B(|\\psi_0\\rangle\\langle\\psi_0|) = \\begin{pmatrix} 0.64 & 0.48 \\\\ 0.48 & 0.36 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd23t3-v1',
            symbol: 'α, β',
            latex: '\\alpha = 0.8,\\; \\beta = 0.6',
            valueDisplay: '0.8 and 0.6',
            tag: 'User-Defined',
            explanation:
              'Initial real amplitudes of Alice’s qubit A before entangling with ancilla qubit B initialized in |0⟩.',
          },
          {
            id: 'd23t3-v2',
            symbol: 'i, −1, 1',
            latex: 'S = \\operatorname{diag}(1, i),\\; Z = \\operatorname{diag}(1, -1)',
            valueDisplay: 'Exact gate constants',
            tag: 'Constant',
            explanation:
              'Standard entries of the CNOT, S, and Z operators across the 4-layer circuit.',
          },
          {
            id: 'd23t3-v3',
            symbol: 'ρ_A^(1)',
            latex: '\\rho_A^{(1)} = \\operatorname{diag}(0.64, 0.36)',
            valueDisplay: 'diag(0.64, 0.36)',
            tag: 'Formula-Defined',
            explanation:
              'Reduced density matrix after CNOT entanglement: off-diagonal coherence 0.48 vanishes locally because B₀₁ and B₁₀ become off-diagonal blocks with trace 0.',
          },
          {
            id: 'd23t3-v4',
            symbol: 'Tr((ρ_A^(1))²)',
            latex: '0.64^2 + 0.36^2 = 0.4096 + 0.1296 = 0.5392',
            valueDisplay: '0.5392',
            tag: 'Formula-Defined',
            explanation:
              'Mixed local purity of Alice’s qubit while entangled with qubit B (strictly less than 1.0000).',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Entangling CNOT Layer (Local Coherence Collapses to Zero)',
            gateName: 'U₁ = CNOT₀→₁',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\qquad \\rho_A^{(1)} = \\operatorname{Tr}_B(|\\psi_1\\rangle\\langle\\psi_1|) = \\begin{pmatrix} \\operatorname{Tr}(B_{00}) & \\operatorname{Tr}(B_{01}) \\\\ \\operatorname{Tr}(B_{10}) & \\operatorname{Tr}(B_{11}) \\end{pmatrix}',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{pmatrix}, \\quad \\rho_{AB}^{(1)} = \\begin{pmatrix} 0.64 & 0 & 0 & 0.48 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0.48 & 0 & 0 & 0.36 \\end{pmatrix}',
              '\\operatorname{Tr}(B_{00}) = 0.64 + 0 = 0.64,\\; \\operatorname{Tr}(B_{01}) = 0 + 0 = 0,\\; \\operatorname{Tr}(B_{10}) = 0 + 0 = 0,\\; \\operatorname{Tr}(B_{11}) = 0 + 0.36 = 0.36',
            ],
            arithmeticBreakdown: [
              'Block B₀₀ = [[0.64, 0], [0, 0]] has trace 0.64 + 0 = 0.64.',
              'Block B₀₁ = [[0, 0.48], [0, 0]] has 0.48 off its diagonal, so Tr(B₀₁) = 0 + 0 = 0.',
              'Block B₁₀ = [[0, 0], [0.48, 0]] also has Tr(B₁₀) = 0 + 0 = 0.',
              'Block B₁₁ = [[0, 0], [0, 0.36]] has Tr(B₁₁) = 0.36. Local purity drops from 1.0000 to 0.64² + 0.36² = 0.5392.',
            ],
            outputStateLatex:
              '\\rho_A^{(1)} = \\begin{pmatrix} 0.64 & 0 \\\\ 0 & 0.36 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_A^{(1)}) = 0.64 + 0.36 = 1.0000, \\quad \\operatorname{Tr}\\big((\\rho_A^{(1)})^2\\big) = 0.5392 < 1',
            traceTokens: [
              { tokenId: 'd23t3-ptrace', label: 'Tr_B(ρ₁)', latex: '\\operatorname{Tr}_B', role: 'operator' },
              { tokenId: 'd23t3-block', label: 'Tr(B₀₁) = 0', latex: '0', role: 'intermediate' },
              { tokenId: 'd23t3-rhoA', label: 'diag(0.64, 0.36)', latex: '\\rho_A^{(1)}', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Local Phase Gate on Bob I₂ ⊗ S (No-Signaling Verification)',
            gateName: 'U₂ = I₂ ⊗ S',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\qquad \\rho_A^{(2)} = \\operatorname{Tr}_B(|\\psi_2\\rangle\\langle\\psi_2|)',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6i \\end{pmatrix}, \\quad \\rho_{AB}^{(2)} = \\begin{pmatrix} 0.64 & 0 & 0 & -0.48i \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0.48i & 0 & 0 & 0.36 \\end{pmatrix}',
              '\\operatorname{Tr}(B_{00}) = 0.64,\\; \\operatorname{Tr}(B_{01}) = 0,\\; \\operatorname{Tr}(B_{10}) = 0,\\; \\operatorname{Tr}(B_{11}) = 0.36',
            ],
            arithmeticBreakdown: [
              'Bob applies S to qubit B, changing the global off-diagonal coherence from 0.48 to -0.48i.',
              'However, -0.48i sits at position (0,1) inside B₀₁, contributing 0 to Tr(B₀₁) = 0 + 0 = 0.',
              'Therefore ρ_A^(2) = diag(0.64, 0.36) = ρ_A^(1) identically.',
              'Alice cannot detect whether Bob applied S or not from any measurement on qubit A alone (No-Signaling).',
            ],
            outputStateLatex:
              '\\rho_A^{(2)} = \\begin{pmatrix} 0.64 & 0 \\\\ 0 & 0.36 \\end{pmatrix} = \\rho_A^{(1)}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_A^{(2)}) = 1.0000, \\quad \\operatorname{Tr}\\big((\\rho_A^{(2)})^2\\big) = 0.5392',
            traceTokens: [
              { tokenId: 'd23t3-nosig', label: 'I₂ ⊗ S on B', latex: 'U_2', role: 'operator' },
              { tokenId: 'd23t3-rhoA', label: 'ρ_A Unchanged', latex: '\\rho_A^{(2)} = \\rho_A^{(1)}', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Local Phase Flip on Alice Z ⊗ I₂ (Diagonal Commutation)',
            gateName: 'U₃ = Z ⊗ I₂',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\qquad \\rho_A^{(3)} = \\operatorname{Tr}_B(|\\psi_3\\rangle\\langle\\psi_3|) = Z \\rho_A^{(2)} Z^{\\dagger}',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ -0.6i \\end{pmatrix}, \\quad \\rho_{AB}^{(3)} = \\begin{pmatrix} 0.64 & 0 & 0 & 0.48i \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ -0.48i & 0 & 0 & 0.36 \\end{pmatrix}',
              '\\rho_A^{(3)} = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}\\begin{pmatrix} 0.64 & 0 \\\\ 0 & 0.36 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix} = \\begin{pmatrix} 0.64 & 0 \\\\ 0 & 0.36 \\end{pmatrix}',
            ],
            arithmeticBreakdown: [
              'Local Z on qubit A flips the global amplitude of |11⟩ from +0.6i to -0.6i.',
              'The global coherence ρ_AB[0,3] flips sign from -0.48i to +0.48i.',
              'Because ρ_A^(2) is diagonal in the Z basis, Z ρ_A^(2) Z† leaves ρ_A^(3) = diag(0.64, 0.36) with purity 0.5392.',
              'Crucially, the relative phase (-i) is stored globally in the entangled correlations between A and B.',
            ],
            outputStateLatex:
              '\\rho_A^{(3)} = \\begin{pmatrix} 0.64 & 0 \\\\ 0 & 0.36 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_A^{(3)}) = 1.0000, \\quad \\operatorname{Tr}\\big((\\rho_A^{(3)})^2\\big) = 0.5392',
            traceTokens: [
              { tokenId: 'd23t3-ptrace', label: 'Z ⊗ I₂', latex: 'U_3', role: 'operator' },
              { tokenId: 'd23t3-rhoA', label: 'ρ_A^(3) = diag(0.64,0.36)', latex: '\\rho_A^{(3)}', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Disentangling CNOT Layer (Full Local Coherence Restoration)',
            gateName: 'U₄ = CNOT₀→₁',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\qquad \\rho_A^{(4)} = \\operatorname{Tr}_B(|\\psi_4\\rangle\\langle\\psi_4|)',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ -0.6i \\\\ 0 \\end{pmatrix} = (0.8|0\\rangle - 0.6i|1\\rangle) \\otimes |0\\rangle',
              'B_{00}=\\begin{pmatrix}0.64&0\\\\0&0\\end{pmatrix},\\; B_{01}=\\begin{pmatrix}0.48i&0\\\\0&0\\end{pmatrix},\\; B_{10}=\\begin{pmatrix}-0.48i&0\\\\0&0\\end{pmatrix},\\; B_{11}=\\begin{pmatrix}0.36&0\\\\0&0\\end{pmatrix}',
            ],
            arithmeticBreakdown: [
              'Swapping |10⟩ ↔ |11⟩ disentangles the qubits back into a product state with qubit B in |0⟩.',
              'The hidden global phase +0.48i moves onto the (0,0) diagonal entry of block B₀₁, so Tr(B₀₁) = 0.48i + 0 = +0.48i.',
              'Similarly Tr(B₁₀) = -0.48i + 0 = -0.48i, restoring full off-diagonal coherence in ρ_A^(4).',
              'Purity returns to Tr((ρ_A^(4))²) = 0.64² + 0.36² + |0.48i|² + |-0.48i|² = 0.4096 + 0.1296 + 0.2304 + 0.2304 = 1.0000.',
            ],
            outputStateLatex:
              '\\rho_A^{(4)} = \\begin{pmatrix} 0.64 & 0.48i \\\\ -0.48i & 0.36 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_A^{(4)}) = 1.0000, \\quad \\operatorname{Tr}\\big((\\rho_A^{(4)})^2\\big) = 1.0000 \\;(\\text{pure again!})',
            traceTokens: [
              { tokenId: 'd23t3-ptrace', label: 'U₄ = CNOT', latex: 'U_4', role: 'operator' },
              { tokenId: 'd23t3-block', label: 'Tr(B₀₁) = +0.48i', latex: '+0.48i', role: 'intermediate' },
              { tokenId: 'd23t3-rhoA', label: 'Pure ρ_A^(4)', latex: '\\rho_A^{(4)}', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\operatorname{Tr}\\big((\\rho_A^{(m)})^2\\big): \\quad 1.0000 \\xrightarrow{\\text{CNOT}} 0.5392 \\xrightarrow{I\\otimes S} 0.5392 \\xrightarrow{Z\\otimes I} 0.5392 \\xrightarrow{\\text{CNOT}} 1.0000',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info.partial_trace) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator, partial_trace

# Initial separable state |psi0> = (0.8|0> + 0.6|1>) x |0>
# In Qiskit bit order |q1 q0>, q1 = Alice (A), q0 = Bob (B) -> trace out [0]
psi = Statevector([0.8, 0.0, 0.6, 0.0])

CNOT = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
I_S  = Operator(np.diag([1, 1j, 1, 1j]))
Z_I  = Operator(np.diag([1, 1, -1, -1]))

for idx, U in enumerate([CNOT, I_S, Z_I, CNOT], start=1):
    psi = psi.evolve(U)
    rho_A = partial_trace(psi, [0])
    print(f"Layer {idx}: Tr(rho_A^2)={np.real(rho_A.purity()):.4f}, rho_A[0,1]={rho_A.data[0,1]:.2f}")

print("Final reduced matrix rho_A^(4):\\n", np.round(partial_trace(psi, [0]).data, 4))`,
        expectedOutput: `Layer 1: Tr(rho_A^2)=0.5392, rho_A[0,1]=0.00+0.00j
Layer 2: Tr(rho_A^2)=0.5392, rho_A[0,1]=0.00+0.00j
Layer 3: Tr(rho_A^2)=0.5392, rho_A[0,1]=0.00+0.00j
Layer 4: Tr(rho_A^2)=1.0000, rho_A[0,1]=0.00+0.48j
Final reduced matrix rho_A^(4):
 [[0.64+0.j   0.  +0.48j]
 [0.  -0.48j 0.36+0.j  ]]`,
      },
      useCase: {
        title: 'Computing Local Observables & Entanglement Entropy in Multi-Qubit Circuits',
        libraryMapping:
          'qiskit.quantum_info.partial_trace(state, qargs) and pennylane.density_matrix(wires=[0]) compute reduced density matrices for arbitrary qubit subsets.',
        algorithmicRole:
          'Allows algorithms like VQE, QAOA, and quantum error correction decoders to inspect single-qubit Bloch vectors, check subsystem purity, and measure bipartite entanglement without measuring the entire register.',
        classicalAnalogy:
          'Like computing the marginal probability distribution P(X) = ∑_y P(X, Y) by summing over a hidden variable Y, generalized to preserve quantum coherence blocks.',
      },
      recap: [
        'Partial trace Tr_B(ρ_AB) collapses a 4×4 two-qubit density matrix into a 2×2 reduced matrix ρ_A by taking the trace of each 2×2 sub-block.',
        'Entangling a pure qubit with a second qubit reduces its local purity Tr(ρ_A²) below 1 even though the global state remains pure.',
        'Local unitaries I_A ⊗ U_B on subsystem B leave ρ_A strictly invariant, mathematically guaranteeing the No-Signaling Theorem.',
        'Reversing entanglement via CNOT restores hidden global phase correlations back into local off-diagonal coherences of ρ_A.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption: 'After Layer 4 disentanglement, Alice’s reduced state returns to the Bloch surface (θ = 2 arccos(0.8), φ = −π/2, r = 1).',
      },
    },

    // =========================================================================
    // DAY 23 - TOPIC 4
    // =========================================================================
    {
      id: 'd23-t4',
      dayNumber: 23,
      topicNumber: 4,
      title: 'State Purity Tr(ρ²) & Quantum State Purification',
      subtitle: 'Embedding Any Mixed State ρ_A Into a Pure Composite State |Ψ_AB⟩',
      definition: {
        intuition:
          'Purity γ(ρ) = Tr(ρ²) measures how close a quantum state is to being pure, ranging from 1/d (maximally mixed) to 1 (pure). Remarkably, the Purification Theorem proves that every mixed state ρ_A on a d-dimensional system can be viewed as the partial trace of a pure entangled state |Ψ_AB⟩ on a larger system with an ancilla B, and all purifications are linked by local unitaries on B.',
        formalLatex:
          '\\frac{1}{d} \\le \\gamma(\\rho) = \\operatorname{Tr}(\\rho^2) \\le 1; \\qquad \\rho_A = \\sum_k \\lambda_k |u_k\\rangle\\langle u_k| \\implies |\\Psi_{AB}\\rangle = \\sum_k \\sqrt{\\lambda_k}\\,|u_k\\rangle_A \\otimes |v_k\\rangle_B',
        keyTerms: [
          {
            term: 'State Purity γ(ρ) = Tr(ρ²)',
            traceId: 'd23t4-purity',
            description:
              'Basis-invariant scalar in [1/d, 1] equal to ∑ λ_k²; for a single qubit, γ(ρ) = (1 + r²)/2 where r is the Bloch vector length.',
          },
          {
            term: 'Canonical Purification |Ψ_AB⟩',
            traceId: 'd23t4-purif',
            description:
              'A pure bipartite vector whose partial trace over ancilla B recovers ρ_A exactly: Tr_B(|Ψ_AB⟩⟨Ψ_AB|) = ρ_A.',
          },
          {
            term: 'Bloch Ball Radius r',
            traceId: 'd23t4-bloch',
            description:
              'Euclidean norm ||r⃗|| of the Bloch vector in ρ = (I + r⃗·σ⃗)/2; r = 1 for pure states and r = 0 for I/2.',
          },
          {
            term: 'Ancilla Unitary Freedom (I_A ⊗ V_B)',
            traceId: 'd23t4-freedom',
            description:
              'Hughston-Jozsa-Wootters equivalence: any two purifications of the same ρ_A differ strictly by a local unitary V_B on the ancilla.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Purification ("Church of the Larger Hilbert Space") turns every noisy mixed state and every noisy quantum channel into pure-state linear algebra on a larger register. It is the foundation of Uhlmann’s fidelity theorem, Stinespring dilation of noise channels, and thermofield double states in quantum simulation.',
        quantumDomains: [
          'Uhlmann Fidelity & Quantum Hypothesis Testing',
          'Stinespring Dilation of CPTP Channels',
          'Thermofield Double States in Quantum Simulation',
          'Quantum Cryptography & Eavesdropper Modeling',
        ],
        coreIdentityLatex:
          '\\operatorname{Tr}_B\\big((I_A \\otimes V_B)|\\Psi_{AB}\\rangle\\langle\\Psi_{AB}|(I_A \\otimes V_B^{\\dagger})\\big) = \\rho_A \\quad \\forall\\, V_B \\in U(d_B)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\rho_A = \\frac{1}{2}(I_2 + \\vec{r}\\cdot\\vec{\\sigma}) \\implies \\lambda_{\\pm} = \\frac{1 \\pm r}{2}, \\quad \\gamma(\\rho_A) = \\frac{1 + r^2}{2}, \\quad |\\Psi_{AB}\\rangle = \\sqrt{\\lambda_+}|u_+\\rangle|0\\rangle + \\sqrt{\\lambda_-}|u_-\\rangle|1\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Purity & Eigen-Decomposition of Mixed State ρ_A',
            formulaLatex:
              '\\rho_A = \\sum_{k=0}^{d-1} \\lambda_k |u_k\\rangle\\langle u_k|, \\qquad \\gamma(\\rho_A) = \\operatorname{Tr}(\\rho_A^2) = \\sum_{k=0}^{d-1} \\lambda_k^2',
            explanation:
              'Diagonalize ρ_A into non-negative eigenvalues λ_k and orthonormal eigenvectors |u_k⟩; sum the squared eigenvalues to quantify mixedness.',
            traceIds: ['d23t4-purity', 'd23t4-bloch'],
          },
          {
            stepNumber: 2,
            title: 'Construct the Pure 2-Qubit Purification |Ψ_AB⟩',
            formulaLatex:
              '|\\Psi_{AB}\\rangle = \\sum_{k=0}^{d-1} \\sqrt{\\lambda_k}\\,|u_k\\rangle_A \\otimes |k\\rangle_B',
            explanation:
              'Attach an orthonormal ancilla basis |k⟩_B weighted by the square roots √λ_k so that ⟨Ψ_AB|Ψ_AB⟩ = ∑ λ_k = 1.',
            traceIds: ['d23t4-purif', 'd23t4-purity'],
          },
          {
            stepNumber: 3,
            title: 'Verify Partial Trace Recovery & Ancilla Unitary Equivalence',
            formulaLatex:
              '|\\Psi_{AB}^{\\prime}\\rangle = (I_A \\otimes V_B)|\\Psi_{AB}\\rangle \\implies \\operatorname{Tr}_B(|\\Psi_{AB}^{\\prime}\\rangle\\langle\\Psi_{AB}^{\\prime}|) = \\rho_A',
            explanation:
              'Applying any unitary gate V_B exclusively to ancilla B generates infinitely many distinct pure 2-qubit states that all trace down to the exact same ρ_A.',
            traceIds: ['d23t4-purif', 'd23t4-freedom'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          'Purifying a Non-Diagonal Mixed Qubit ρ_A & 4-Layer Ancilla Freedom Verification',
        scenarioDescription:
          'Given the non-diagonal mixed single-qubit state ρ_A = [[0.82, 0.24], [0.24, 0.18]] (Bloch vector r⃗ = (0.48, 0, 0.64), radius r = 0.80, purity γ = 0.8200), compute its exact spectral decomposition, build its pure 2-qubit purification |Ψ_AB^(0)⟩ = [0.9, 0.1, 0.3, −0.3]^T, and evolve across 4 sequential ancilla-only 4×4 unitary layers (I⊗X, I⊗Z, I⊗S, I⊗H) verifying that Tr_B(|Ψ_AB^(m)⟩⟨Ψ_AB^(m)|) = ρ_A and global purity = 1.0000 at every layer.',
        initialStateLatex:
          '\\rho_A = \\begin{pmatrix} 0.82 & 0.24 \\\\ 0.24 & 0.18 \\end{pmatrix}, \\quad \\lambda_0 = 0.90,\\; \\lambda_1 = 0.10, \\quad |\\Psi_{AB}^{(0)}\\rangle = \\begin{pmatrix} 0.9 \\\\ 0.1 \\\\ 0.3 \\\\ -0.3 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd23t4-v1',
            symbol: 'r_x, r_z',
            latex: 'r_x = 0.48,\\; r_z = 0.64',
            valueDisplay: 'Bloch coordinates (0.48, 0, 0.64)',
            tag: 'User-Defined',
            explanation:
              'Mixed single-qubit Bloch coordinates specifying ρ_A = ½(I + 0.48X + 0.64Z) = [[0.82, 0.24],[0.24, 0.18]].',
          },
          {
            id: 'd23t4-v2',
            symbol: '1/√2, i, 1/2',
            latex: '\\frac{1}{2},\\; \\frac{1}{\\sqrt{2}},\\; i',
            valueDisplay: 'Standard Pauli, Hadamard & Phase constants',
            tag: 'Constant',
            explanation:
              'Fixed constants used in Bloch expansion and the ancilla gates X, Z, S, and H.',
          },
          {
            id: 'd23t4-v3',
            symbol: 'r, λ₀, λ₁, γ(ρ_A)',
            latex: 'r = 0.80,\\; \\lambda_0 = 0.90,\\; \\lambda_1 = 0.10,\\; \\gamma(\\rho_A) = 0.8200',
            valueDisplay: 'r = 0.80, eigenvalues 0.90 & 0.10, purity 0.8200',
            tag: 'Formula-Defined',
            explanation:
              'Computed via r = √(0.48² + 0.64²) = √0.64 = 0.80, λ_± = (1 ± 0.80)/2, and γ = (1 + 0.80²)/2 = 0.8200.',
          },
          {
            id: 'd23t4-v4',
            symbol: '|Ψ_AB^(0)⟩',
            latex: '\\sqrt{0.9}|u_0\\rangle|0\\rangle + \\sqrt{0.1}|u_1\\rangle|1\\rangle = [0.9, 0.1, 0.3, -0.3]^T',
            valueDisplay: '[0.9, 0.1, 0.3, −0.3]^T (exact!)',
            tag: 'Formula-Defined',
            explanation:
              'Because √0.9 = 3/√10 and |u₀⟩ = [3, 1]^T/√10, the √10 denominators multiply to 10, yielding exact 1-decimal amplitudes.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Ancilla Bit-Flip Purification I₂ ⊗ X',
            gateName: 'U₁ = I₂ ⊗ X',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\Psi_{AB}^{(1)}\\rangle = U_1|\\Psi_{AB}^{(0)}\\rangle, \\qquad \\rho_A^{(1)} = \\operatorname{Tr}_B(|\\Psi_{AB}^{(1)}\\rangle\\langle\\Psi_{AB}^{(1)}|)',
            substitutionStepsLatex: [
              '|\\Psi_{AB}^{(1)}\\rangle = U_1 \\begin{pmatrix} 0.9 \\\\ 0.1 \\\\ 0.3 \\\\ -0.3 \\end{pmatrix} = \\begin{pmatrix} 0.1 \\\\ 0.9 \\\\ -0.3 \\\\ 0.3 \\end{pmatrix}',
              '(\\rho_A^{(1)})_{00} = 0.1^2 + 0.9^2 = 0.82,\\quad (\\rho_A^{(1)})_{01} = (0.1)(-0.3) + (0.9)(0.3) = 0.24,\\quad (\\rho_A^{(1)})_{11} = (-0.3)^2 + 0.3^2 = 0.18',
            ],
            arithmeticBreakdown: [
              'Norm check of |Ψ_AB^(1)⟩: 0.1² + 0.9² + (-0.3)² + 0.3² = 0.01 + 0.81 + 0.09 + 0.09 = 1.0000 (pure global state).',
              'Partial trace entry (0,0): 0.01 + 0.81 = 0.82.',
              'Partial trace entry (0,1): -0.03 + 0.27 = 0.24; entry (1,0) = 0.24.',
              'Partial trace entry (1,1): 0.09 + 0.09 = 0.18. Exact match to ρ_A with purity 0.8200.',
            ],
            outputStateLatex:
              '|\\Psi_{AB}^{(1)}\\rangle = \\begin{pmatrix} 0.1 \\\\ 0.9 \\\\ -0.3 \\\\ 0.3 \\end{pmatrix}, \\qquad \\rho_A^{(1)} = \\begin{pmatrix} 0.82 & 0.24 \\\\ 0.24 & 0.18 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}\\big((\\rho_{AB}^{(1)})^2\\big) = 1.0000, \\qquad \\operatorname{Tr}\\big((\\rho_A^{(1)})^2\\big) = 0.8200',
            traceTokens: [
              { tokenId: 'd23t4-purif', label: '|Ψ_AB^(0)⟩', latex: '|\\Psi_{AB}^{(0)}\\rangle', role: 'input' },
              { tokenId: 'd23t4-freedom', label: 'U₁ = I⊗X', latex: 'U_1', role: 'operator' },
              { tokenId: 'd23t4-purity', label: 'γ(ρ_A) = 0.8200', latex: '0.8200', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Ancilla Phase-Flip Purification I₂ ⊗ Z',
            gateName: 'U₂ = I₂ ⊗ Z',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\Psi_{AB}^{(2)}\\rangle = U_2|\\Psi_{AB}^{(1)}\\rangle, \\qquad \\rho_A^{(2)} = \\operatorname{Tr}_B(|\\Psi_{AB}^{(2)}\\rangle\\langle\\Psi_{AB}^{(2)}|)',
            substitutionStepsLatex: [
              '|\\Psi_{AB}^{(2)}\\rangle = \\operatorname{diag}(1, -1, 1, -1)\\begin{pmatrix} 0.1 \\\\ 0.9 \\\\ -0.3 \\\\ 0.3 \\end{pmatrix} = \\begin{pmatrix} 0.1 \\\\ -0.9 \\\\ -0.3 \\\\ -0.3 \\end{pmatrix}',
              '(\\rho_A^{(2)})_{01} = (0.1)(-0.3) + (-0.9)(-0.3) = -0.03 + 0.27 = 0.24',
            ],
            arithmeticBreakdown: [
              'Ancilla Z flips signs of |01⟩ and |11⟩, yielding [0.1, -0.9, -0.3, -0.3]^T.',
              'Both terms in the inner product for (0,1) keep exact sum -0.03 + 0.27 = +0.24.',
              'Diagonal entries remain 0.1² + (-0.9)² = 0.82 and (-0.3)² + (-0.3)² = 0.18.',
              'Global purity = 1.0000; local purity = 0.82² + 0.18² + 2(0.24²) = 0.6724 + 0.0324 + 0.1152 = 0.8200.',
            ],
            outputStateLatex:
              '|\\Psi_{AB}^{(2)}\\rangle = \\begin{pmatrix} 0.1 \\\\ -0.9 \\\\ -0.3 \\\\ -0.3 \\end{pmatrix}, \\qquad \\rho_A^{(2)} = \\begin{pmatrix} 0.82 & 0.24 \\\\ 0.24 & 0.18 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}\\big((\\rho_{AB}^{(2)})^2\\big) = 1.0000, \\qquad \\operatorname{Tr}\\big((\\rho_A^{(2)})^2\\big) = 0.8200',
            traceTokens: [
              { tokenId: 'd23t4-freedom', label: 'U₂ = I⊗Z', latex: 'U_2', role: 'operator' },
              { tokenId: 'd23t4-purif', label: '|Ψ_AB^(2)⟩', latex: '|\\Psi_{AB}^{(2)}\\rangle', role: 'output' },
              { tokenId: 'd23t4-purity', label: 'ρ_A Invariant', latex: '\\rho_A', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Complex Ancilla Phase Purification I₂ ⊗ S',
            gateName: 'U₃ = I₂ ⊗ S',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\Psi_{AB}^{(3)}\\rangle = U_3|\\Psi_{AB}^{(2)}\\rangle, \\qquad \\rho_A^{(3)} = \\operatorname{Tr}_B(|\\Psi_{AB}^{(3)}\\rangle\\langle\\Psi_{AB}^{(3)}|)',
            substitutionStepsLatex: [
              '|\\Psi_{AB}^{(3)}\\rangle = \\operatorname{diag}(1, i, 1, i)\\begin{pmatrix} 0.1 \\\\ -0.9 \\\\ -0.3 \\\\ -0.3 \\end{pmatrix} = \\begin{pmatrix} 0.1 \\\\ -0.9i \\\\ -0.3 \\\\ -0.3i \\end{pmatrix}',
              '(\\rho_A^{(3)})_{01} = (0.1)(-0.3)^* + (-0.9i)(-0.3i)^* = -0.03 + (-0.9i)(+0.3i) = -0.03 + 0.27 = 0.24',
            ],
            arithmeticBreakdown: [
              'Multiplying ancilla |1⟩ by i introduces complex entries -0.9i and -0.3i in the global ket.',
              'In the partial trace, the conjugate cancels the phase: (-0.9i)(+0.3i) = -0.27i² = +0.27.',
              'Hence (ρ_A^(3))₀₁ = -0.03 + 0.27 = 0.24 (still purely real).',
              'Diagonal entries |0.1|² + |-0.9i|² = 0.82 and |-0.3|² + |-0.3i|² = 0.18 remain exact.',
            ],
            outputStateLatex:
              '|\\Psi_{AB}^{(3)}\\rangle = \\begin{pmatrix} 0.1 \\\\ -0.9i \\\\ -0.3 \\\\ -0.3i \\end{pmatrix}, \\qquad \\rho_A^{(3)} = \\begin{pmatrix} 0.82 & 0.24 \\\\ 0.24 & 0.18 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}\\big((\\rho_{AB}^{(3)})^2\\big) = 1.0000, \\qquad \\operatorname{Tr}\\big((\\rho_A^{(3)})^2\\big) = 0.8200',
            traceTokens: [
              { tokenId: 'd23t4-freedom', label: 'U₃ = I⊗S', latex: 'U_3', role: 'operator' },
              { tokenId: 'd23t4-purif', label: 'Complex |Ψ_AB^(3)⟩', latex: '|\\Psi_{AB}^{(3)}\\rangle', role: 'output' },
              { tokenId: 'd23t4-bloch', label: 'r = 0.80', latex: 'r = 0.80', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Ancilla Hadamard Basis Change I₂ ⊗ H (Non-Orthogonal Decomposition)',
            gateName: 'U₄ = I₂ ⊗ H',
            matrixLatex:
              'U_4 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\Psi_{AB}^{(4)}\\rangle = U_4|\\Psi_{AB}^{(3)}\\rangle, \\qquad \\rho_A^{(4)} = \\operatorname{Tr}_B(|\\Psi_{AB}^{(4)}\\rangle\\langle\\Psi_{AB}^{(4)}|)',
            substitutionStepsLatex: [
              '|\\Psi_{AB}^{(4)}\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0.1 - 0.9i \\\\ 0.1 + 0.9i \\\\ -0.3 - 0.3i \\\\ -0.3 + 0.3i \\end{pmatrix}',
              '(\\rho_A^{(4)})_{01} = \\frac{1}{2}\\big[(0.1-0.9i)(-0.3+0.3i) + (0.1+0.9i)(-0.3-0.3i)\\big] = \\frac{1}{2}\\big[(0.24+0.30i)+(0.24-0.30i)\\big] = 0.24',
            ],
            arithmeticBreakdown: [
              'First product: (0.1 - 0.9i)(-0.3 + 0.3i) = -0.03 + 0.03i + 0.27i - 0.27i² = 0.24 + 0.30i.',
              'Second product: (0.1 + 0.9i)(-0.3 - 0.3i) = -0.03 - 0.03i - 0.27i - 0.27i² = 0.24 - 0.30i.',
              'Imaginary parts +0.30i and -0.30i cancel identically; half their sum is (0.48)/2 = 0.24.',
              'Diagonal entries: (0.01 + 0.81)/2 + (0.01 + 0.81)/2 = 0.82 and (0.09 + 0.09)/2 + (0.09 + 0.09)/2 = 0.18.',
            ],
            outputStateLatex:
              '|\\Psi_{AB}^{(4)}\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0.1 - 0.9i \\\\ 0.1 + 0.9i \\\\ -0.3 - 0.3i \\\\ -0.3 + 0.3i \\end{pmatrix}, \\qquad \\rho_A^{(4)} = \\begin{pmatrix} 0.82 & 0.24 \\\\ 0.24 & 0.18 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}\\big((\\rho_{AB}^{(4)})^2\\big) = 1.0000, \\qquad \\operatorname{Tr}\\big((\\rho_A^{(4)})^2\\big) = 0.8200',
            traceTokens: [
              { tokenId: 'd23t4-freedom', label: 'U₄ = I⊗H', latex: 'U_4', role: 'operator' },
              { tokenId: 'd23t4-purif', label: 'Exact ρ_A Recovery', latex: '\\rho_A^{(4)} = \\rho_A', role: 'output' },
              { tokenId: 'd23t4-purity', label: 'Global 1.00 / Local 0.82', latex: '1.00 / 0.82', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\forall m \\in \\{0,1,2,3,4\\}: \\quad \\operatorname{Tr}_B(|\\Psi_{AB}^{(m)}\\rangle\\langle\\Psi_{AB}^{(m)}|) = \\begin{pmatrix} 0.82 & 0.24 \\\\ 0.24 & 0.18 \\end{pmatrix}, \\quad \\gamma(\\rho_A) = 0.8200,\\; \\gamma(\\rho_{AB}^{(m)}) = 1.0000',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, DensityMatrix, Operator, partial_trace

# Target mixed qubit state rho_A with Bloch vector r = (0.48, 0, 0.64), r_norm = 0.80
rho_A_target = np.array([[0.82, 0.24], [0.24, 0.18]])
print(f"Target purity Tr(rho_A^2) = {np.trace(rho_A_target @ rho_A_target):.4f}")

# Canonical purification |Psi_AB^(0)> = [0.9, 0.1, 0.3, -0.3]
psi = Statevector([0.9, 0.1, 0.3, -0.3])

I2 = np.eye(2)
X = np.array([[0, 1], [1, 0]])
Z = np.diag([1, -1])
S = np.diag([1, 1j])
H = np.array([[1, 1], [1, -1]]) / np.sqrt(2)

for idx, V in enumerate([X, Z, S, H], start=1):
    psi = psi.evolve(Operator(np.kron(I2, V)))
    rho_A = partial_trace(psi, [0])
    global_purity = np.real(DensityMatrix(psi).purity())
    local_purity = np.real(rho_A.purity())
    matches = np.allclose(rho_A.data, rho_A_target)
    print(f"Layer {idx}: GlobalPurity={global_purity:.4f}, LocalPurity={local_purity:.4f}, MatchesTarget={matches}")`,
        expectedOutput: `Target purity Tr(rho_A^2) = 0.8200
Layer 1: GlobalPurity=1.0000, LocalPurity=0.8200, MatchesTarget=True
Layer 2: GlobalPurity=1.0000, LocalPurity=0.8200, MatchesTarget=True
Layer 3: GlobalPurity=1.0000, LocalPurity=0.8200, MatchesTarget=True
Layer 4: GlobalPurity=1.0000, LocalPurity=0.8200, MatchesTarget=True`,
      },
      useCase: {
        title: 'Thermal State Preparation via Thermofield Double Purification',
        libraryMapping:
          'Variational Quantum Thermalizer (VQT) and Qiskit QuantumCircuit ancilla registers prepare purified thermal states |TFD⟩ whose partial trace yields Gibbs state e^(−βH)/Z.',
        algorithmicRole:
          'Enables unitary quantum computers (which natively run pure-state gates) to simulate finite-temperature condensed-matter and high-energy physics mixed states.',
        classicalAnalogy:
          'Like embedding a noisy 2D shadow into a crisp 3D object: different rotations of the hidden dimension project onto the exact same 2D shadow.',
      },
      recap: [
        'State purity γ(ρ) = Tr(ρ²) lies in [1/d, 1] and equals (1 + r²)/2 for a single qubit with Bloch radius r.',
        'Every mixed state ρ_A = ∑ λ_k |u_k⟩⟨u_k| admits a pure purification |Ψ_AB⟩ = ∑ √λ_k |u_k⟩|k⟩ on a composite Hilbert space.',
        'Tracing out the ancilla recovers ρ_A exactly: Tr_B(|Ψ_AB⟩⟨Ψ_AB|) = ρ_A.',
        'All purifications of the same ρ_A are connected by local ancilla unitaries I_A ⊗ V_B without changing ρ_A or its purity.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.6435,
        defaultPhi: 0.0,
        defaultRadius: 0.8,
        caption: 'Mixed state ρ_A sits inside the Bloch ball at r = 0.80 (r_x = 0.48, r_z = 0.64) while its 2-qubit purification is globally pure.',
      },
    },
  ],
};
