import { DayModule } from '../types/syllabus';

export const day7Module: DayModule = {
  dayNumber: 7,
  phaseTitle: 'Phase 1: Foundational Mathematics & Complex Numbers (Days 1–7)',
  dayTheme:
    "Combinatorial State Counting, Binomial Dicke Superpositions, Sigma/Product Tensor Index Algebra & Phase 1 Master Consolidation",
  auditSummaryFromPrevDay:
    "Previous Day Audit (Day 6 Verified): Audited all 4 topics of Day 6 (Euclidean GCD, Modular Inverses & Fermat's Little Theorem, Euler's Totient φ(n) Periodicity, and Continued Fractions for Shor's Algorithm) against all 7 mandatory sections, 4x4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.",
  topics: [
    {
      id: 'd7-t1',
      dayNumber: 7,
      topicNumber: 1,
      title: 'Counting Principles, Permutations & Combinations',
      subtitle:
        'Multiplication rule 2^n, permutation unitary matrices P_π ∈ U(2^n), and combinations C(n, k) for fixed-Hamming-weight Dicke states |D_k^n⟩',
      definition: {
        intuition:
          'The Fundamental Counting Principle states that n independent binary choices yield 2^n basis bitstrings. A permutation P(n, r) = n!/(n-r)! counts ordered arrangements (which map directly to reversible permutation gate matrices), while a combination C(n, k) = n!/(k!(n-k)!) counts unordered subsets of size k—defining the exact number of n-qubit computational basis states with Hamming weight k (exactly k qubits in state |1⟩).',
        formalLatex:
          'P(n, k) = \\frac{n!}{(n-k)!}, \\quad \\binom{n}{k} = \\frac{n!}{k!(n-k)!}, \\quad |D_k^n\\rangle = \\frac{1}{\\sqrt{\\binom{n}{k}}} \\sum_{|x|=k} |x\\rangle',
        keyTerms: [
          {
            term: 'Combinatorial Binomial Coefficient C(n, k)',
            traceId: 'd7t1-comb',
            description: 'Counts the exact number of n-qubit bitstrings with Hamming weight |x| = k.',
          },
          {
            term: 'Symmetric Dicke State |D_k^n⟩',
            traceId: 'd7t1-dicke',
            description: 'Equal-amplitude quantum superposition over all C(n, k) basis states having k excitations.',
          },
          {
            term: 'Permutation Matrix Unitary P_π',
            traceId: 'd7t1-perm',
            description: 'A 2^n × 2^n matrix with exactly one 1 per row and column representing a bijective basis permutation π ∈ S_{2^n}.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In quantum chemistry (UCCSD ansatz) and QAOA with particle-number conservation, the system is restricted to the fixed-excitation subspace spanned by C(n, k) basis states where k electrons occupy n spin-orbitals. Furthermore, every reversible classical circuit (CNOT, SWAP, Toffoli) is a permutation matrix belonging to the symmetric group S_{2^n}.',
        quantumDomains: [
          'Particle-Conserving Quantum Chemistry Subspaces of Dimension C(n, k)',
          'Symmetric Dicke States |D_k^n⟩ for Quantum Metrology & Multipartite Entanglement',
          'Reversible Basis Permutation Unitaries P_π ∈ S_{2^n}',
        ],
        coreIdentityLatex:
          '\\dim(\\mathcal{H}_{n, k}) = \\binom{n}{k}, \\quad \\sum_{k=0}^n \\binom{n}{k} = 2^n = \\dim(\\mathcal{H}_n)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\binom{n}{k} = \\frac{n!}{k!(n-k)!} \\implies \\text{Normalization Factor } N_{n,k} = \\frac{1}{\\sqrt{\\binom{n}{k}}}',
        steps: [
          {
            stepNumber: 1,
            title: 'Partition the 2-Qubit Basis (2² = 4 States) by Hamming Weight k ∈ {0, 1, 2}',
            formulaLatex:
              '\\binom{2}{0} = \\frac{2!}{0!2!} = 1 \\;(|00\\rangle), \\quad \\binom{2}{1} = \\frac{2!}{1!1!} = 2 \\;(|01\\rangle, |10\\rangle), \\quad \\binom{2}{2} = \\frac{2!}{2!0!} = 1 \\;(|11\\rangle)',
            explanation:
              'Summing the combination counts across all possible excitation numbers k = 0, 1, 2 recovers 1 + 2 + 1 = 4 = 2² total basis states.',
            traceIds: ['d7t1-comb', 'd7t1-dicke'],
          },
          {
            stepNumber: 2,
            title: 'Construct the Normalized 2-Qubit Single-Excitation Dicke State |D_1^2⟩',
            formulaLatex:
              '|D_1^2\\rangle = \\frac{1}{\\sqrt{\\binom{2}{1}}} \\sum_{|x|=1} |x\\rangle = \\frac{1}{\\sqrt{2}}\\left(|01\\rangle + |10\\rangle\\right) = |\\Psi^+\\rangle',
            explanation:
              'Because there are C(2, 1) = 2 states with one excitation, each receives amplitude 1/√2.',
            traceIds: ['d7t1-dicke', 'd7t1-l2'],
          },
          {
            stepNumber: 3,
            title: 'Count Reversible 2-Qubit Permutation Gates in S_4',
            formulaLatex:
              '|S_{2^2}| = (2^2)! = 4! = 4 \\times 3 \\times 2 \\times 1 = 24 \\text{ distinct } 4\\times 4 \\text{ permutation unitaries}',
            explanation:
              'Every bijective rearrangement of the 4 basis states {|00⟩, |01⟩, |10⟩, |11⟩} forms a valid unitary permutation matrix.',
            traceIds: ['d7t1-perm', 'd7t1-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Excitation-Conserving Dicke Subspace Preparation & Permutation Routing',
        scenarioDescription:
          'We initialize a 2-qubit quantum chemistry register in the 1-particle state |ψ₀⟩ = |01⟩ = [0, 1, 0, 0]ᵀ (Hamming weight k = 1, subspace size C(2, 1) = 2) and evolve it across 4 sequential 4×4 unitary layers: Layer 1 applies an excitation-conserving √iSWAP-like rotation θ = 2·arccos(0.8) mixing |01⟩ and |10⟩; Layer 2 applies a SWAP permutation gate P_{(01↔10)}; Layer 3 applies a basis cycle permutation P_{(00→01→10→11→00)}; and Layer 4 applies a relative phase diag(1, i, -1, -i).',
        initialStateLatex:
          '|\\psi_0\\rangle = |01\\rangle = \\begin{bmatrix} 0 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\quad k = 1, \\quad \\binom{2}{1} = 2',
        taggedValues: [
          {
            id: 'd7t1-v1',
            symbol: 'n = 2,\\; k = 1',
            latex: 'n = 2 \\text{ qubits}, \\quad k = 1 \\text{ excitation}, \\quad \\cos(\\theta/2) = 0.8,\\; \\sin(\\theta/2) = 0.6',
            valueDisplay: 'n=2, k=1, cos=0.8, sin=0.6',
            tag: 'User-Defined',
            explanation: 'Register size, particle number k, and excitation-hopping angle parameters.',
          },
          {
            id: 'd7t1-v2',
            symbol: '\\binom{2}{1} = 2,\\; |S_4| = 24',
            latex: '\\binom{2}{1} = \\frac{2!}{1!1!} = 2, \\quad 4! = 24',
            valueDisplay: 'C(2,1) = 2, 4! = 24',
            tag: 'Constant',
            explanation: 'Combinatorial dimension of the k=1 Dicke subspace and total 2-qubit permutation count.',
          },
          {
            id: 'd7t1-v3',
            symbol: 'P(|x|=1) = 0.8^2 + 0.6^2 = 1.00',
            latex: 'P(|01\\rangle) + P(|10\\rangle) = 0.64 + 0.36 = 1.00',
            valueDisplay: 'Subspace Probability = 1.00',
            tag: 'Formula-Defined',
            explanation: 'Total probability conserved inside the C(2,1)=2 single-excitation subspace during Layers 1–2.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Particle-Conserving Hopping Gate U₁ inside the C(2, 1) = 2 Subspace',
            gateName: 'U₁ = Excitation-Hopping Rotation (0.8, 0.6)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0.8 & -0.6 & 0 \\\\ 0 & 0.6 & 0.8 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\psi_{1,r} = \\sum_{c=0}^{3} (U_1)_{r,c} \\psi_{0,c}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 1(0) + 0(1) + 0(0) + 0(0) = 0',
              '\\psi_{1,1} = 0(0) + 0.8(1) + (-0.6)(0) + 0(0) = 0.8',
              '\\psi_{1,2} = 0(0) + 0.6(1) + 0.8(0) + 0(0) = 0.6',
              '\\psi_{1,3} = 0(0) + 0(1) + 0(0) + 1(0) = 0',
            ],
            arithmeticBreakdown: [
              'Only the C(2, 1) = 2 basis states |01⟩ and |10⟩ are populated: 0.8|01⟩ + 0.6|10⟩',
              'k=0 state |00⟩ (C(2,0)=1) and k=2 state |11⟩ (C(2,2)=1) remain at amplitude 0',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0 \\\\ 0.8 \\\\ 0.6 \\\\ 0 \\end{bmatrix} = 0.8|01\\rangle + 0.6|10\\rangle',
            probabilityVerificationLatex:
              '0^2 + 0.8^2 + 0.6^2 + 0^2 = 0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd7t1-comb', label: 'C(2,1)=2 Subspace Hopping', latex: '\\binom{2}{1}=2', role: 'input' },
              { tokenId: 'd7t1-l1', label: '|ψ₁⟩ = [0, 0.8, 0.6, 0]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: 2-Qubit SWAP Permutation Matrix U₂ = P_{(01↔10)} ∈ S_4',
            gateName: 'U₂ = SWAP Permutation Matrix',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 1(0) = 0',
              '\\psi_{2,1} = 0(0) + 0(0.8) + 1(0.6) + 0(0) = 0.6',
              '\\psi_{2,2} = 0(0) + 1(0.8) + 0(0.6) + 0(0) = 0.8',
              '\\psi_{2,3} = 1(0) = 0',
            ],
            arithmeticBreakdown: [
              'Permutation transposes the C(2, 1) = 2 single-excitation amplitudes: 0.8 ↔ 0.6',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0 \\\\ 0.6 \\\\ 0.8 \\\\ 0 \\end{bmatrix} = 0.6|01\\rangle + 0.8|10\\rangle',
            probabilityVerificationLatex:
              '0.6^2 + 0.8^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd7t1-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd7t1-dicke', label: 'Permuted k=1 Dicke Subspace', latex: '|\\psi_2\\rangle', role: 'intermediate' },
              { tokenId: 'd7t1-l2', label: '|ψ₂⟩ = [0, 0.6, 0.8, 0]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Full 4-Cycle Basis Permutation Matrix U₃ ∈ S_4 (|k⟩ → |(k+1) mod 4⟩)',
            gateName: 'U₃ = 4-Cycle Shift Permutation',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_3)_{r,c} \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\psi_{2,3} = 0',
              '\\psi_{3,1} = \\psi_{2,0} = 0',
              '\\psi_{3,2} = \\psi_{2,1} = 0.6',
              '\\psi_{3,3} = \\psi_{2,2} = 0.8',
            ],
            arithmeticBreakdown: [
              'Shifts amplitudes cyclically down by 1 index: |01⟩ (0.6) → |10⟩ and |10⟩ (0.8) → |11⟩',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0.6 \\\\ 0.8 \\end{bmatrix} = 0.6|10\\rangle + 0.8|11\\rangle',
            probabilityVerificationLatex:
              '0^2 + 0^2 + 0.6^2 + 0.8^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd7t1-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd7t1-perm', label: '4-Cycle Permutation P_π ∈ S_4', latex: 'U_3', role: 'intermediate' },
              { tokenId: 'd7t1-l3', label: '|ψ₃⟩ = [0, 0, 0.6, 0.8]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Combinatorial Index Phase Tagging U₄ = diag(1, i, -1, -i)',
            gateName: 'U₄ = diag(1, i, -1, -i)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad \\psi_{4,r} = (U_4)_{r,r} \\psi_{3,r}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 1(0) = 0',
              '\\psi_{4,1} = i(0) = 0',
              '\\psi_{4,2} = (-1)(0.6) = -0.6',
              '\\psi_{4,3} = (-i)(0.8) = -0.8i',
            ],
            arithmeticBreakdown: [
              'Multiplies index 2 (|10⟩) by i² = -1 and index 3 (|11⟩) by i³ = -i',
              'Born probabilities remain |-0.6|² = 0.36 and |-0.8i|² = 0.64',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ -0.6 \\\\ -0.8i \\end{bmatrix} = -0.6|10\\rangle - 0.8i|11\\rangle',
            probabilityVerificationLatex:
              '|-0.6|^2 + |-0.8i|^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd7t1-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd7t1-l4', label: '|ψ₄⟩ = [0, 0, -0.6, -0.8i]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = U_4 U_3 U_2 U_1 |01\\rangle = -0.6|10\\rangle - 0.8i|11\\rangle, \\quad \\sum_{k=0}^2 \\binom{2}{k} = 4',
      },
      pythonImplementation: {
        library: 'Qiskit & SciPy Combinatorics',
        code: `import numpy as np
from math import comb, factorial
from qiskit.quantum_info import Statevector, Operator

# Combinatorial basis partition for n = 2 qubits
print("Subspace sizes C(2,k):", [comb(2, k) for k in range(3)], "Total:", sum(comb(2, k) for k in range(3)))
print("Total 2-qubit permutation matrices |S_4| =", factorial(4))

psi0 = Statevector([0, 1, 0, 0])
U1 = Operator([[1, 0, 0, 0], [0, 0.8, -0.6, 0], [0, 0.6, 0.8, 0], [0, 0, 0, 1]])
U2 = Operator([[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]])
U3 = Operator([[0, 0, 0, 1], [1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0]])
U4 = Operator(np.diag([1, 1j, -1, -1j]))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1:", np.round(psi1.data, 4))
print("Layer 2:", np.round(psi2.data, 4))
print("Layer 3:", np.round(psi3.data, 4))
print("Layer 4:", np.round(psi4.data, 4))`,
        expectedOutput: `Subspace sizes C(2,k): [1, 2, 1] Total: 4
Total 2-qubit permutation matrices |S_4| = 24
Layer 1: [0. +0.j 0.8+0.j 0.6+0.j 0. +0.j]
Layer 2: [0. +0.j 0.6+0.j 0.8+0.j 0. +0.j]
Layer 3: [0. +0.j 0. +0.j 0.6+0.j 0.8+0.j]
Layer 4: [ 0. +0.j   0. +0.j  -0.6+0.j   0. -0.8j]`,
      },
      useCase: {
        title: 'Particle-Number Conserving Subspaces in VQE Quantum Chemistry & XY-Mixer QAOA',
        libraryMapping:
          'Qiskit Nature (`ActiveSpaceTransformer`) and PennyLane (`qml.qchem.excitations`) use `math.comb(n_orbitals, n_electrons)` to restrict statevector simulations to the exact Hartree-Fock excitation sector.',
        algorithmicRole:
          'Reduces memory and circuit parameter counts from 2^n down to C(n, k), enabling simulation of molecular ground states without leaking into unphysical charge sectors.',
        classicalAnalogy:
          'Equivalent to one-hot or k-hot sparse combinatorial feature masks in graph neural networks.',
      },
      recap: [
        'An n-qubit register has 2^n basis states partitioned into Hamming-weight sectors of size C(n, k) = n!/(k!(n-k)!).',
        'A symmetric Dicke state |D_k^n⟩ assigns equal amplitude 1/√C(n, k) to every basis bitstring with k ones.',
        'There are (2^n)! reversible basis permutation matrices on n qubits (24 on 2 qubits).',
        'Particle-conserving quantum gates act as block-diagonal unitaries preserving each C(n, k) sector.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 4.7124,
        defaultRadius: 1.0,
        caption:
          '3D Bloch Projection of the Single-Excitation Dicke Subspace (|01⟩, |10⟩) & Combinatorial Phase Vector',
      },
    },
    {
      id: 'd7-t2',
      dayNumber: 7,
      topicNumber: 2,
      title: "Binomial Theorem & Pascal's Triangle",
      subtitle:
        'Expanding (a + b)^n = ∑ C(n, k) a^(n-k) b^k, tensor powers (cos(θ/2)|0⟩ + sin(θ/2)|1⟩)^⊗n, and operator series (I + εA)^n',
      definition: {
        intuition:
          "The Binomial Theorem expands any power of a two-term sum (a + b)^n into a weighted sum of n + 1 terms using Pascal's Triangle coefficients C(n, k). In quantum computing, taking the n-fold tensor product of an identical single-qubit state (α|0⟩ + β|1⟩)^⊗n automatically distributes amplitudes according to the binomial expansion: every basis state |x⟩ with Hamming weight k receives the amplitude α^(n-k) β^k, and there are exactly C(n, k) such states!",
        formalLatex:
          '(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k, \\quad (\\alpha|0\\rangle + \\beta|1\\rangle)^{\\otimes n} = \\sum_{k=0}^{n} \\sqrt{\\binom{n}{k}}\\, \\alpha^{n-k} \\beta^k |D_k^n\\rangle',
        keyTerms: [
          {
            term: 'Binomial Expansion Coefficients',
            traceId: 'd7t2-binom',
            description: "Pascal's Triangle row n gives the exact multiplicities C(n, k) of k-excitation bitstrings.",
          },
          {
            term: 'Binomial Quantum Probability Distribution',
            traceId: 'd7t2-prob',
            description: 'Total probability of measuring Hamming weight k in (α|0⟩+β|1⟩)^⊗n is C(n,k) |α|^(2(n-k)) |β|^(2k).',
          },
          {
            term: "Pascal's Recurrence Identity",
            traceId: 'd7t2-pascal',
            description: 'C(n, k) = C(n-1, k-1) + C(n-1, k), governing recursive qubit tensor-product branching.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'When n qubits are prepared in an identical superposition via parallel R_y(θ) gates, the probability of observing k ones upon measurement obeys the exact Binomial Theorem expansion (p_0 + p_1)^n = ∑ C(n, k) p_0^(n-k) p_1^k = 1. Moreover, commuting matrix operators satisfy the Binomial operator expansion (I + A)^n = ∑ C(n, k) A^k, which underlies Taylor-Trotter error bounds and randomized compiling.',
        quantumDomains: [
          'Tensor-Power State Expansion (α|0⟩ + β|1⟩)^⊗n across Hamming-Weight Sectors',
          'Binomial Shot-Noise Statistics in Quantum Readout Sampling',
          'Binomial Matrix Expansion (I + εH)^n in Trotterized Hamiltonian Simulation',
        ],
        coreIdentityLatex:
          '\\sum_{k=0}^{n} P(\\text{Hamming weight } = k) = \\sum_{k=0}^{n} \\binom{n}{k} (|\\alpha|^2)^{n-k} (|\\beta|^2)^k = (|\\alpha|^2 + |\\beta|^2)^n = 1^n = 1',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '(\\alpha|0\\rangle + \\beta|1\\rangle)^{\\otimes 2} = \\alpha^2|00\\rangle + \\alpha\\beta(|01\\rangle + |10\\rangle) + \\beta^2|11\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: "Verify Pascal's Triangle Row n = 2 (1, 2, 1) on a 2-Qubit Tensor Product",
            formulaLatex:
              '(\\alpha + \\beta)^2 = \\binom{2}{0}\\alpha^2 + \\binom{2}{1}\\alpha\\beta + \\binom{2}{2}\\beta^2 = 1\\alpha^2 + 2\\alpha\\beta + 1\\beta^2',
            explanation:
              'The middle coefficient C(2, 1) = 2 reflects the two distinct 1-excitation bitstrings |01⟩ and |10⟩.',
            traceIds: ['d7t2-binom', 'd7t2-pascal'],
          },
          {
            stepNumber: 2,
            title: 'Verify Binomial Probability Conservation for α = 0.8, β = 0.6 (p₀ = 0.64, p₁ = 0.36)',
            formulaLatex:
              '(0.64 + 0.36)^2 = 1(0.64)^2 + 2(0.64)(0.36) + 1(0.36)^2 = 0.4096 + 2(0.2304) + 0.1296 = 0.4096 + 0.4608 + 0.1296 = 1.0000',
            explanation:
              'Each Hamming weight k ∈ {0, 1, 2} has probability P(k=0) = 0.4096, P(k=1) = 0.4608, and P(k=2) = 0.1296.',
            traceIds: ['d7t2-prob', 'd7t2-l2'],
          },
          {
            stepNumber: 3,
            title: 'Expand Commuting Projector Binomial Power (I - 2P)² Using P² = P',
            formulaLatex:
              '(I - 2P)^2 = \\binom{2}{0}I^2 - \\binom{2}{1}(2P) + \\binom{2}{2}(4P^2) = I - 4P + 4P = I',
            explanation:
              'Proves via the Binomial Theorem that any reflection operator R = I - 2P (such as the Grover diffuser) is an involution (R² = I).',
            traceIds: ['d7t2-binom', 'd7t2-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Binomial Tensor-Power State Preparation & Grover Reflection Involution',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ = [1, 0, 0, 0]ᵀ, we build a 2-qubit binomial superposition (0.8|0⟩ + 0.6|1⟩)^⊗2 across 4 sequential 4×4 unitary layers: Layer 1 applies R_y(θ) ⊗ I (with cos(θ/2)=0.8, sin(θ/2)=0.6) on Qubit 1; Layer 2 applies I ⊗ R_y(θ) on Qubit 0 to complete the binomial tensor expansion; Layer 3 applies a CNOT gate to group Hamming-weight parities; and Layer 4 applies a binomial reflection unitary U₄ = I - 2|11⟩⟨11| = CZ.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd7t2-v1',
            symbol: '\\alpha = 0.8,\\; \\beta = 0.6',
            latex: '\\alpha = \\cos(\\theta/2) = 0.8, \\quad \\beta = \\sin(\\theta/2) = 0.6',
            valueDisplay: 'α = 0.8, β = 0.6',
            tag: 'User-Defined',
            explanation: 'Single-qubit amplitudes whose squares p₀ = 0.64, p₁ = 0.36 sum to 1.',
          },
          {
            id: 'd7t2-v2',
            symbol: '\\binom{2}{0}=1,\\; \\binom{2}{1}=2,\\; \\binom{2}{2}=1',
            latex: '\\text{Pascal Row } n=2: \\; (1, 2, 1)',
            valueDisplay: 'Pascal Row (1, 2, 1)',
            tag: 'Constant',
            explanation: 'Fixed binomial coefficients for n = 2 qubits.',
          },
          {
            id: 'd7t2-v3',
            symbol: '(\\alpha^2, \\alpha\\beta, \\alpha\\beta, \\beta^2)',
            latex: '(0.64,\\; 0.48,\\; 0.48,\\; 0.36)',
            valueDisplay: '[0.64, 0.48, 0.48, 0.36]ᵀ',
            tag: 'Formula-Defined',
            explanation: '2-qubit binomial amplitudes from (0.8|0⟩ + 0.6|1⟩)^⊗2.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: First Binomial Factor U₁ = R_y(θ) ⊗ I on Qubit 1',
            gateName: 'U₁ = R_y(θ) ⊗ I',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle = (\\alpha|0\\rangle + \\beta|1\\rangle) \\otimes |0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.8(1) = 0.8',
              '\\psi_{1,1} = 0.8(0) = 0',
              '\\psi_{1,2} = 0.6(1) = 0.6',
              '\\psi_{1,3} = 0.6(0) = 0',
            ],
            arithmeticBreakdown: [
              'Creates n = 1 binomial row (C(1,0)=1, C(1,1)=1) on Qubit 1: 0.8|00⟩ + 0.6|10⟩',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.8^2 + 0 + 0.6^2 + 0 = 0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd7t2-pascal', label: 'n=1 Binomial Step (1, 1)', latex: '|\\psi_1\\rangle', role: 'intermediate' },
              { tokenId: 'd7t2-l1', label: '|ψ₁⟩ = [0.8, 0, 0.6, 0]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Second Binomial Factor U₂ = I ⊗ R_y(θ) Completing (α|0⟩ + β|1⟩)^⊗2',
            gateName: 'U₂ = I ⊗ R_y(θ)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & -0.6 \\\\ 0 & 0 & 0.6 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle = \\alpha^2|00\\rangle + \\alpha\\beta(|01\\rangle + |10\\rangle) + \\beta^2|11\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.8(0.8) = 0.64 = \\alpha^2',
              '\\psi_{2,1} = 0.6(0.8) = 0.48 = \\alpha\\beta',
              '\\psi_{2,2} = 0.8(0.6) = 0.48 = \\alpha\\beta',
              '\\psi_{2,3} = 0.6(0.6) = 0.36 = \\beta^2',
            ],
            arithmeticBreakdown: [
              'k=0 term: C(2,0) = 1 state |00⟩ with amplitude α² = 0.64 and probability 0.4096',
              'k=1 terms: C(2,1) = 2 states {|01⟩, |10⟩} each with amplitude αβ = 0.48 and combined probability 2(0.2304) = 0.4608',
              'k=2 term: C(2,2) = 1 state |11⟩ with amplitude β² = 0.36 and probability 0.1296',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.64 \\\\ 0.48 \\\\ 0.48 \\\\ 0.36 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.64^2 + 0.48^2 + 0.48^2 + 0.36^2 = 0.4096 + 0.2304 + 0.2304 + 0.1296 = 1.0000',
            traceTokens: [
              { tokenId: 'd7t2-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd7t2-prob', label: 'Binomial Probabilities (0.4096, 0.4608, 0.1296)', latex: '(p_0+p_1)^2=1', role: 'intermediate' },
              { tokenId: 'd7t2-l2', label: '|ψ₂⟩ = [0.64, 0.48, 0.48, 0.36]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Parity-Grouping CNOT Gate U₃ = CNOT_{1→0}',
            gateName: 'U₃ = CNOT',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_3)_{r,c} \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.64, \\quad \\psi_{3,1} = 0.48, \\quad \\psi_{3,2} = \\psi_{2,3} = 0.36, \\quad \\psi_{3,3} = \\psi_{2,2} = 0.48',
            ],
            arithmeticBreakdown: [
              'Target Qubit 0 now stores the XOR parity b₁ ⊕ b₀: Qubit 0 is |0⟩ for even Hamming weights (k=0,2) with probability 0.4096 + 0.1296 = 0.5392, and |1⟩ for odd Hamming weight (k=1) with probability 2(0.2304) = 0.4608!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.64 \\\\ 0.48 \\\\ 0.36 \\\\ 0.48 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.4096 + 0.2304 + 0.1296 + 0.2304 = 1.0000',
            traceTokens: [
              { tokenId: 'd7t2-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd7t2-l3', label: '|ψ₃⟩ = [0.64, 0.48, 0.36, 0.48]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Binomial Reflection Operator U₄ = I - 2|11⟩⟨11| = CZ',
            gateName: 'U₄ = I - 2P_{11} (CZ)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (I - 2|11\\rangle\\langle 11|)|\\psi_3\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.64, \\quad \\psi_{4,1} = 0.48, \\quad \\psi_{4,2} = 0.36, \\quad \\psi_{4,3} = (-1)(0.48) = -0.48',
            ],
            arithmeticBreakdown: [
              'Inverts the phase of |11⟩ from +0.48 to -0.48 while keeping all Born probabilities invariant',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.64 \\\\ 0.48 \\\\ 0.36 \\\\ -0.48 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.64^2 + 0.48^2 + 0.36^2 + (-0.48)^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd7t2-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd7t2-binom', label: 'Involution (I - 2P)² = I', latex: 'I-2P', role: 'intermediate' },
              { tokenId: 'd7t2-l4', label: '|ψ₄⟩ = [0.64, 0.48, 0.36, -0.48]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = U_4 U_3 (R_y(\\theta)\\otimes R_y(\\theta))|00\\rangle = 0.64|00\\rangle + 0.48|01\\rangle + 0.36|10\\rangle - 0.48|11\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from math import comb
from qiskit.quantum_info import Statevector, Operator

alpha, beta = 0.8, 0.6
Ry = np.array([[alpha, -beta], [beta, alpha]])
U1 = Operator(np.kron(Ry, np.eye(2)))
U2 = Operator(np.kron(np.eye(2), Ry))
U3 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
U4 = Operator(np.diag([1, 1, 1, -1]))

psi0 = Statevector([1, 0, 0, 0])
psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 2 Binomial State:", np.round(psi2.data, 4))
p0, p1 = alpha**2, beta**2
binom_probs = [comb(2, k) * (p0**(2-k)) * (p1**k) for k in range(3)]
print("Binomial Sector Probs k=0,1,2:", np.round(binom_probs, 4), "Sum:", sum(binom_probs))
print("Layer 4 Final State:", np.round(psi4.data, 4))`,
        expectedOutput: `Layer 2 Binomial State: [0.64+0.j 0.48+0.j 0.48+0.j 0.36+0.j]
Binomial Sector Probs k=0,1,2: [0.4096 0.4608 0.1296] Sum: 1.0
Layer 4 Final State: [ 0.64+0.j  0.48+0.j  0.36+0.j -0.48+0.j]`,
      },
      useCase: {
        title: 'Binomial Shot-Noise Calibration & Homodyne Coherent State Approximation',
        libraryMapping:
          'Qiskit Experiments (`ReadoutMitigator`) models independent n-qubit bit-flip readout errors via the binomial distribution `scipy.stats.binom(n, p_error)`.',
        algorithmicRole:
          'Determines the exact number of circuit shots S required to bound expectation value variance Var = 4p(1-p)/S via binomial statistics.',
        classicalAnalogy:
          'Identical to binomial dropout mask distributions and ensemble voting probabilities in machine learning.',
      },
      recap: [
        "The n-fold tensor power (α|0⟩ + β|1⟩)^⊗n expands via Pascal's Triangle into C(n, k) bitstrings of amplitude α^(n-k) β^k.",
        'Total probability in Hamming-weight sector k is P(k) = C(n, k) |α|^(2(n-k)) |β|^(2k), summing to (|α|² + |β|²)^n = 1.',
        'Any idempotent projector P² = P satisfies the binomial identity (I - 2P)² = I - 4P + 4P² = I.',
        'A CNOT gate separates even-weight binomial terms C(2,0)+C(2,2) from odd-weight terms C(2,1).',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption:
          '3D Bloch State of the Binomial Factor (0.8|0⟩ + 0.6|1⟩) & 2D Pascal Amplitude Projection',
      },
    },
    {
      id: 'd7-t3',
      dayNumber: 7,
      topicNumber: 3,
      title: 'Summation (∑) & Product (∏) Notation Manipulation',
      subtitle:
        'Index shifting, double sums ∑_j ∑_k for matrix multiplication, Kronecker delta δ_{jk}, and product-to-sum Walsh-Hadamard expansions ∏_{m} (|0⟩ + (-1)^{x_m}|1⟩) = ∑_y (-1)^{x·y}|y⟩',
      definition: {
        intuition:
          'Sigma (∑) notation compactly represents linear superpositions and matrix contractions, while Pi (∏) notation represents multi-qubit tensor products and sequential circuit gate cascades. The single most important algebraic manipulation in quantum algorithms is converting a tensor product of n single-qubit superpositions (a ∏ over n qubits) into a global superposition over 2^n basis bitstrings (a ∑ over 2^n states).',
        formalLatex:
          'H^{\\otimes n}|x\\rangle = \\bigotimes_{m=0}^{n-1} \\frac{|0\\rangle + (-1)^{x_m}|1\\rangle}{\\sqrt{2}} = \\frac{1}{\\sqrt{2^n}} \\sum_{y \\in \\{0,1\\}^n} (-1)^{x \\cdot y} |y\\rangle, \\quad x \\cdot y = \\sum_{m=0}^{n-1} x_m y_m',
        keyTerms: [
          {
            term: 'Product-to-Sum Walsh-Hadamard Identity',
            traceId: 'd7t3-walsh',
            description: 'Converts an n-fold tensor product ∏ into a 2^n-term exponential sum ∑ with phase (-1)^(x·y).',
          },
          {
            term: 'Double Summation Matrix Contraction',
            traceId: 'd7t3-doublesum',
            description: '(AB)_{jk} = ∑_m A_{jm} B_{mk}, and expectation value ⟨ψ|A|ψ⟩ = ∑_j ∑_k ψ_j^* A_{jk} ψ_k.',
          },
          {
            term: 'Kronecker Delta Sifting Property',
            traceId: 'd7t3-delta',
            description: '∑_k c_k δ_{j,k} = c_j, collapsing a full sum to a single matching basis index.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Every quantum algorithm proof—from Deutsch-Jozsa and Bernstein-Vazirani to Simon’s and Shor’s algorithms—hinges on swapping the order of double summations ∑_x ∑_y and invoking the geometric/orthogonality sum ∑_{x ∈ {0,1}^n} (-1)^{(y ⊕ s)·x} = 2^n δ_{y, s}. Mastering ∑ and ∏ index manipulation allows you to collapse 2^n interfering paths into a deterministic 100% measurement outcome.',
        quantumDomains: [
          'Bernstein-Vazirani & Deutsch-Jozsa Double-Sum Interference Collapse',
          'Tensor Product (∏) to Superposition (∑) Conversion in Multi-Qubit Hadamard Layers',
          'Matrix Chain Contraction ∑_m U^{(2)}_{rm} U^{(1)}_{mc} ψ_c',
        ],
        coreIdentityLatex:
          '\\frac{1}{2^n} \\sum_{x \\in \\{0,1\\}^n} (-1)^{(y \\oplus s)\\cdot x} = \\prod_{m=0}^{n-1} \\left(\\frac{1 + (-1)^{y_m \\oplus s_m}}{2}\\right) = \\delta_{y, s}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '|\\psi_{\\text{BV}}\\rangle = \\frac{1}{2^n} \\sum_{y \\in \\{0,1\\}^n} \\left[ \\sum_{x \\in \\{0,1\\}^n} (-1)^{(s \\oplus y)\\cdot x} \\right] |y\\rangle = \\sum_{y \\in \\{0,1\\}^n} \\delta_{y, s}|y\\rangle = |s\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Expand a 2-Qubit Tensor Product (∏_{m=0}^1) into a 4-Term Summation (∑_{x=0}^3)',
            formulaLatex:
              '\\bigotimes_{m=0}^{1} \\frac{|0\\rangle + |1\\rangle}{\\sqrt{2}} = \\frac{1}{2}\\sum_{x_1=0}^{1}\\sum_{x_0=0}^{1} |x_1 x_0\\rangle = \\frac{1}{2}\\sum_{x=0}^{3} |x\\rangle',
            explanation:
              'Distributing the product of two 2-term sums produces a double sum with 2 × 2 = 4 terms.',
            traceIds: ['d7t3-walsh', 'd7t3-l1'],
          },
          {
            stepNumber: 2,
            title: 'Apply Linear Phase Oracle (-1)^{s·x} Inside the Summation for Hidden String s = 11₂',
            formulaLatex:
              'U_s \\left(\\frac{1}{2}\\sum_{x \\in \\{0,1\\}^2} |x\\rangle\\right) = \\frac{1}{2}\\sum_{x \\in \\{0,1\\}^2} (-1)^{s_1 x_1 + s_0 x_0} |x\\rangle = \\frac{1}{2}\\left(|00\\rangle - |01\\rangle - |10\\rangle + |11\\rangle\\right)',
            explanation:
              'For s = 11₂ (s₁=1, s₀=1), the dot product s·x = x₁ + x₀ is odd for x ∈ {01, 10} (giving -1) and even for x ∈ {00, 11} (giving +1).',
            traceIds: ['d7t3-doublesum', 'd7t3-l2'],
          },
          {
            stepNumber: 3,
            title: 'Swap Double Summations ∑_x ∑_y → ∑_y ∑_x and Collapse via Kronecker Delta δ_{y, s}',
            formulaLatex:
              'H^{\\otimes 2}|\\psi_2\\rangle = \\frac{1}{4}\\sum_{y \\in \\{0,1\\}^2} \\left(\\sum_{x \\in \\{0,1\\}^2} (-1)^{(s \\oplus y)\\cdot x}\\right)|y\\rangle = \\sum_{y \\in \\{0,1\\}^2} \\delta_{y, 11}|y\\rangle = |11\\rangle',
            explanation:
              'Only y = s = 11₂ makes (s ⊕ y)·x = 0 for all x, summing 1 + 1 + 1 + 1 = 4 (4/4 = 1); every other y has two +1 and two -1 terms summing to 0!',
            traceIds: ['d7t3-delta', 'd7t3-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Bernstein-Vazirani Double-Summation Collapse & Expectation Contraction',
        scenarioDescription:
          'We solve the 2-qubit Bernstein-Vazirani algorithm for hidden bitstring s = 11₂ from |ψ₀⟩ = |00⟩ = [1, 0, 0, 0]ᵀ using explicit ∑ and ∏ index notation across 4 sequential 4×4 unitary layers: Layer 1 applies H^⊗2 (converting ∏ to ∑_x); Layer 2 applies the secret-string phase oracle U_s = diag(1, -1, -1, 1); Layer 3 applies H^⊗2 (swapping ∑_x ∑_y and collapsing via δ_{y, 11} to |11⟩); and Layer 4 applies a verification rotation U₄ to evaluate the quadratic double-sum expectation ⟨ψ₄|Z⊗Z|ψ₄⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}, \\quad s = 11_2',
        taggedValues: [
          {
            id: 'd7t3-v1',
            symbol: 's = 11_2 = (1, 1)',
            latex: 's = (s_1, s_0) = (1, 1), \\quad s \\cdot x = x_1 + x_0 \\pmod 2',
            valueDisplay: 'Hidden Bitstring s = 11₂',
            tag: 'User-Defined',
            explanation: 'Secret 2-bit string encoded inside the linear phase oracle.',
          },
          {
            id: 'd7t3-v2',
            symbol: '\\frac{1}{2^n} = \\frac{1}{4} = 0.25',
            latex: '\\frac{1}{2^2} \\sum_{x=0}^{3} (-1)^{0} = \\frac{4}{4} = 1',
            valueDisplay: '1/2² = 0.25 Normalization',
            tag: 'Constant',
            explanation: 'Double-Hadamard normalization factor 1/2^n for n = 2 qubits.',
          },
          {
            id: 'd7t3-v3',
            symbol: '\\delta_{y, 11} = 1 \\iff y = 11_2',
            latex: '|\\psi_3\\rangle = \\sum_{y \\in \\{0,1\\}^2} \\delta_{y, 11}|y\\rangle = |11\\rangle',
            valueDisplay: 'P(|11⟩) = 1.00 (100%)',
            tag: 'Formula-Defined',
            explanation: 'Exact Kronecker delta collapse recovering s = 11₂ in a single oracle query.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Product-to-Sum Expansion U₁ = H ⊗ H on |00⟩',
            gateName: 'U₁ = H^⊗2',
            matrixLatex:
              'U_1 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = \\bigotimes_{m=0}^{1} H|0\\rangle = \\frac{1}{2}\\sum_{x \\in \\{0,1\\}^2} (-1)^{0 \\cdot x}|x\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,x} = \\frac{1}{2}(-1)^{0} = 0.5 \\quad \\forall x \\in \\{00, 01, 10, 11\\}',
            ],
            arithmeticBreakdown: [
              'Converts the 2-factor tensor product (∏_{m=0}^1) into a 4-term uniform summation (∑_{x=0}^3)',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\sum_{x=0}^{3} |0.5|^2 = 4(0.25) = 1.00',
            traceTokens: [
              { tokenId: 'd7t3-walsh', label: '∏ H|0⟩ → (1/2) ∑ |x⟩', latex: 'H^{\\otimes 2}|00\\rangle', role: 'input' },
              { tokenId: 'd7t3-l1', label: '|ψ₁⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Inner-Product Phase Oracle U₂ = diag((-1)^{s·x}) for s = 11₂',
            gateName: 'U₂ = U_s (s = 11₂)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle = \\frac{1}{2}\\sum_{x \\in \\{0,1\\}^2} (-1)^{s_1 x_1 + s_0 x_0} |x\\rangle',
            substitutionStepsLatex: [
              'x=00: (-1)^{1(0)+1(0)}(0.5) = (+1)(0.5) = 0.5',
              'x=01: (-1)^{1(0)+1(1)}(0.5) = (-1)(0.5) = -0.5',
              'x=10: (-1)^{1(1)+1(0)}(0.5) = (-1)(0.5) = -0.5',
              'x=11: (-1)^{1(1)+1(1)}(0.5) = (-1)^2(0.5) = +0.5',
            ],
            arithmeticBreakdown: [
              'Each summation term acquires the phase factor (-1)^{s·x}',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.5 \\\\ -0.5 \\\\ -0.5 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd7t3-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd7t3-doublesum', label: 'Oracle Sum ∑ (-1)^{s·x}|x⟩', latex: '|\\psi_2\\rangle', role: 'intermediate' },
              { tokenId: 'd7t3-l2', label: '|ψ₂⟩ = [0.5, -0.5, -0.5, 0.5]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Double-Summation Exchange & Kronecker Delta Collapse U₃ = H ⊗ H',
            gateName: 'U₃ = H^⊗2',
            matrixLatex:
              'U_3 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '\\psi_{3,y} = \\frac{1}{4}\\sum_{x \\in \\{0,1\\}^2} (-1)^{(s \\oplus y)\\cdot x} = \\delta_{y, 11}',
            substitutionStepsLatex: [
              'y=00: \\frac{1}{4}(1 - 1 - 1 + 1) = 0 = \\delta_{00, 11}',
              'y=01: \\frac{1}{4}(1 + 1 - 1 - 1) = 0 = \\delta_{01, 11}',
              'y=10: \\frac{1}{4}(1 - 1 + 1 - 1) = 0 = \\delta_{10, 11}',
              'y=11: \\frac{1}{4}(1 + 1 + 1 + 1) = \\frac{4}{4} = 1.0 = \\delta_{11, 11}',
            ],
            arithmeticBreakdown: [
              'All 3 non-matching bitstrings y ≠ 11 cancel to 0; y = 11 constructively interferes to amplitude 1.0!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0 \\\\ 1.0 \\end{bmatrix} = |11\\rangle',
            probabilityVerificationLatex:
              '0^2 + 0^2 + 0^2 + 1.0^2 = 1.00',
            traceTokens: [
              { tokenId: 'd7t3-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd7t3-delta', label: 'Kronecker Delta Collapse δ_{y, 11} = 1', latex: '\\delta_{y,11}', role: 'intermediate' },
              { tokenId: 'd7t3-l3', label: '|ψ₃⟩ = |11⟩', latex: '|11\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Partial Mixing U₄ = I ⊗ R_y(2·arccos(0.8)) & Double-Sum Observable Contraction',
            gateName: 'U₄ = I ⊗ R_y(θ)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & -0.6 \\\\ 0 & 0 & 0.6 & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad \\langle Z \\otimes Z \\rangle = \\sum_{j=0}^{3}\\sum_{k=0}^{3} \\psi_{4,j}^* (Z\\otimes Z)_{jk} \\psi_{4,k}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0, \\quad \\psi_{4,1} = 0, \\quad \\psi_{4,2} = -0.6(1.0) = -0.6, \\quad \\psi_{4,3} = 0.8(1.0) = 0.8',
              '\\langle Z \\otimes Z \\rangle = (+1)|0|^2 + (-1)|0|^2 + (-1)|-0.6|^2 + (+1)|0.8|^2 = -0.36 + 0.64 = +0.28',
            ],
            arithmeticBreakdown: [
              'Demonstrates double-sum contraction ⟨ψ₄|A|ψ₄⟩ = ∑_j ∑_k ψ_j^* A_{jk} ψ_k yielding expectation +0.28',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ -0.6 \\\\ 0.8 \\end{bmatrix}',
            probabilityVerificationLatex:
              '(-0.6)^2 + 0.8^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd7t3-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd7t3-l4', label: '|ψ₄⟩ = [0, 0, -0.6, 0.8]ᵀ (⟨Z⊗Z⟩=0.28)', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_3\\rangle = H^{\\otimes 2} U_s H^{\\otimes 2}|00\\rangle = \\sum_{y} \\delta_{y, 11}|y\\rangle = |11\\rangle, \\quad \\langle\\psi_4|Z\\otimes Z|\\psi_4\\rangle = 0.28',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy Einsten Summation (np.einsum)',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H = (1 / np.sqrt(2)) * np.array([[1, 1], [1, -1]])
U1 = Operator(np.kron(H, H))
U2 = Operator(np.diag([1, -1, -1, 1])) # s = '11'
U3 = U1
Ry = np.array([[0.8, -0.6], [0.6, 0.8]])
U4 = Operator(np.kron(np.eye(2), Ry))

psi0 = Statevector([1, 0, 0, 0])
psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

ZZ = np.diag([1, -1, -1, 1])
exp_val = np.einsum('j,jk,k->', np.conj(psi4.data), ZZ, psi4.data).real

print("Layer 2 Oracle State:", np.round(psi2.data, 4))
print("Layer 3 BV Collapsed State:", np.round(psi3.data, 4))
print("Layer 4 State:", np.round(psi4.data, 4))
print("Double-Sum Expectation <Z x Z>:", np.round(exp_val, 4))`,
        expectedOutput: `Layer 2 Oracle State: [ 0.5+0.j -0.5+0.j -0.5+0.j  0.5+0.j]
Layer 3 BV Collapsed State: [0.+0.j 0.+0.j 0.+0.j 1.+0.j]
Layer 4 State: [ 0. +0.j  0. +0.j -0.6+0.j  0.8+0.j]
Double-Sum Expectation <Z x Z>: 0.28`,
      },
      useCase: {
        title: 'Tensor Network Contraction (`np.einsum`) & Walsh-Hadamard Oracle Proofs',
        libraryMapping:
          'Used directly in `numpy.einsum`, `cotengra`, and Qiskit’s `TensorNetwork` simulator to contract multi-index gate sums ∑_{i,j,k} without building full 2^n matrices.',
        algorithmicRole:
          'Forms the mathematical backbone of Bernstein-Vazirani, Deutsch-Jozsa, Simon’s Algorithm, and Pauli shadow tomography.',
        classicalAnalogy:
          'Identical to Einstein summation (`torch.einsum`) in multi-head self-attention layers.',
      },
      recap: [
        'The product-to-sum identity expands ∏_{m=0}^{n-1} (|0⟩ + (-1)^{x_m}|1⟩)/√2 into (1/√2^n) ∑_y (-1)^{x·y}|y⟩.',
        'Swapping ∑_x ∑_y → ∑_y ∑_x lets inner phase sums collapse via (1/2^n) ∑_x (-1)^{(s ⊕ y)·x} = δ_{y, s}.',
        'Matrix multiplication and expectation values are index contractions ∑_m A_{jm} B_{mk} and ∑_{j,k} ψ_j^* A_{jk} ψ_k.',
        'Kronecker delta sifting ∑_y c_y δ_{y, s} = c_s isolates the exact secret bitstring s with 100% probability.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 3.1416,
        defaultRadius: 1.0,
        caption:
          '3D Bloch State After Bernstein-Vazirani Kronecker Delta Collapse & 2D Phase Interference Sum',
      },
    },
    {
      id: 'd7-t4',
      dayNumber: 7,
      topicNumber: 4,
      title: 'Phase 1 Consolidation: Complex Arithmetic & Modular Practice Set',
      subtitle:
        'End-to-end integration of complex division, Euler polar phases e^(iθ), Boolean reversible logic, and modular order-finding in a unified 2-qubit 4-layer pipeline',
      definition: {
        intuition:
          'Phase 1 Consolidation synthesizes all six foundational pillars from Days 1–7 into a single end-to-end quantum workflow: (1) Complex amplitude normalization and conjugation in ℂ; (2) Trigonometric/Polar parameterization (r, θ); (3) Euler exponential phase rotations e^(iφ); (4) Reversible Boolean CNOT/SWAP logic; and (5) Modular exponentiation periodicity a^x mod N with roots of unity ω_r = e^(2πi/r).',
        formalLatex:
          '|\\psi_{\\text{Phase1}}\\rangle = \\frac{1}{\\sqrt{r}} \\sum_{k=0}^{r-1} e^{i\\theta_k} |a^k \\bmod N\\rangle, \\quad \\omega_r = e^{2\\pi i / r}, \\quad \\sum_{k=0}^{r-1} |c_k|^2 = 1',
        keyTerms: [
          {
            term: 'Complex Polar-Euler Bridge',
            traceId: 'd7t4-euler',
            description: 'a + bi = r(cos θ + i sin θ) = r e^(iθ) with |z|² = z z* = a² + b² = r².',
          },
          {
            term: 'Reversible Modular Unitary U_{×a mod N}',
            traceId: 'd7t4-mod',
            description: 'Permutation matrix generated by coprime multiplication gcd(a, N) = 1 with period r | φ(N).',
          },
          {
            term: 'QFT Roots-of-Unity Interference',
            traceId: 'd7t4-qft',
            description: 'F_4(j, k) = (1/2) e^(2πi j k / 4) = (1/2) i^(jk) converts modular period cycles into frequency peaks.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Real quantum algorithms do not use algebra, trigonometry, complex numbers, Boolean logic, and number theory in isolation—they combine all five in every circuit execution. For example, Shor’s period-finding circuit prepares a trigonometric/complex superposition, applies reversible Boolean-modular arithmetic gates U_{×a mod N}, and interferes the resulting states using Euler roots of unity ω_N = e^(2πi/N) inside the Quantum Fourier Transform.',
        quantumDomains: [
          'End-to-End Integration of Complex Amplitudes, Euler Phases & Modular Oracles',
          'Reversible Boolean-Modular Gate Synthesis Coupled with QFT Interference',
          'Full Verification of Born Rule Conservation Across All Phase 1 Transformations',
        ],
        coreIdentityLatex:
          'F_4 \\left(\\frac{|00\\rangle + |10\\rangle}{\\sqrt{2}}\\right) = \\frac{1}{\\sqrt{2}}\\left(|00\\rangle + |10\\rangle\\right), \\quad r = 2 \\implies k \\in \\{0, 2\\}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'z = a + bi = r e^{i\\theta}, \\quad \\frac{z_1}{z_2} = \\frac{z_1 z_2^*}{|z_2|^2}, \\quad U_{\\times a \\bmod N}|y\\rangle = |(ay)\\bmod N\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Consolidate Complex Normalization & Polar Conversion on z₁ = 1.2 + 1.6i, z₂ = 1.5 - 2.0i',
            formulaLatex:
              '|z_1| = \\sqrt{1.2^2 + 1.6^2} = \\sqrt{4.0} = 2.0, \\quad |z_2| = \\sqrt{1.5^2 + (-2.0)^2} = \\sqrt{6.25} = 2.5, \\quad N_0 = \\sqrt{2.0^2 + 2.5^2} = \\sqrt{10.25}',
            explanation:
              'Alternatively, scaling raw state [0.36 + 0.48i, 0, 0.64 - 0.48i, 0]ᵀ gives |c₀| = 0.6 and |c₂| = 0.8 with |c₀|² + |c₂|² = 0.36 + 0.64 = 1.00!',
            traceIds: ['d7t4-euler', 'd7t4-l1'],
          },
          {
            stepNumber: 2,
            title: 'Cancel Relative Complex Phases via Euler Conjugate Multiplication',
            formulaLatex:
              '(0.36 + 0.48i)\\left(\\frac{0.6 - 0.8i}{1.0}\\right) = 0.216 - 0.288i + 0.288i + 0.384 = 0.600',
            explanation:
              'Multiplying z = r e^(iθ) by e^(-iθ) = (a - bi)/r strips the phase and recovers the pure real modulus r = 0.600.',
            traceIds: ['d7t4-euler', 'd7t4-l1'],
          },
          {
            stepNumber: 3,
            title: 'Couple Period-2 Modular Multiplication (a = 4 mod 15, r = 2) with 4×4 QFT₄ Roots of Unity',
            formulaLatex:
              '4^0 \\equiv 1, \\; 4^1 \\equiv 4, \\; 4^2 \\equiv 1 \\pmod{15} \\implies r = 2 \\implies \\text{QFT}_4 \\text{ peaks at } k \\in \\{0, 2\\}',
            explanation:
              'A period r = 2 state transformed by the 4-point QFT interferes constructively at multiples of 4/r = 2.',
            traceIds: ['d7t4-mod', 'd7t4-qft'],
          },
        ],
      },
      workedExample: {
        problemTitle: 'Phase 1 Capstone: 4-Layer Complex-Polar-Modular-QFT Integrated 2-Qubit Pipeline',
        scenarioDescription:
          'We begin with a complex unphased 2-qubit state |ψ₀⟩ = (0.36 + 0.48i)|00⟩ + (0.64 - 0.48i)|10⟩ (where |0.36+0.48i| = 0.6 and |0.64-0.48i| = 0.8) and execute a 4-layer Phase 1 capstone circuit: Layer 1 applies an Euler conjugate phase-rectifier U₁ = diag(0.6 - 0.8i, 1, 0.8 + 0.6i, 1) to align both amplitudes onto the positive real axis; Layer 2 applies a period-2 modular permutation gate U₂ (swapping |00⟩↔|01⟩ and |10⟩↔|11⟩); Layer 3 applies a reversible CNOT gate U₃; and Layer 4 applies the 4×4 Quantum Fourier Transform U₄ = QFT₄ with 4th roots of unity ω₄ = i.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.36 + 0.48i \\\\ 0 \\\\ 0.64 - 0.48i \\\\ 0 \\end{bmatrix}, \\quad |0.36+0.48i|^2 + |0.64-0.48i|^2 = 0.36 + 0.64 = 1.00',
        taggedValues: [
          {
            id: 'd7t4-v1',
            symbol: 'c_0 = 0.36 + 0.48i,\\; c_2 = 0.64 - 0.48i',
            latex: '|c_0| = \\sqrt{0.36^2 + 0.48^2} = 0.6, \\quad |c_2| = \\sqrt{0.64^2 + (-0.48)^2} = 0.8',
            valueDisplay: '|c₀| = 0.6, |c₂| = 0.8',
            tag: 'User-Defined',
            explanation: 'Initial complex statevector amplitudes with 3-4-5 right-triangle moduli.',
          },
          {
            id: 'd7t4-v2',
            symbol: '\\omega_4 = e^{2\\pi i/4} = i',
            latex: '\\omega_4^0 = 1,\\; \\omega_4^1 = i,\\; \\omega_4^2 = -1,\\; \\omega_4^3 = -i',
            valueDisplay: '4th Roots {1, i, -1, -i}',
            tag: 'Constant',
            explanation: 'Exact 4th roots of unity populating the 4×4 QFT₄ matrix.',
          },
          {
            id: 'd7t4-v3',
            symbol: '|\\psi_1\\rangle = 0.6|00\\rangle + 0.8|10\\rangle',
            latex: 'c_0 e^{-i\\theta_0} = 0.6, \\quad c_2 e^{-i\\theta_2} = 0.8',
            valueDisplay: 'Phase-Rectified Real State',
            tag: 'Formula-Defined',
            explanation: 'Real statevector after Euler conjugate phase cancellation in Layer 1.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Euler Conjugate Phase Rectification U₁ = diag(0.6 - 0.8i, 1, 0.8 + 0.6i, 1)',
            gateName: 'U₁ = Euler Phase Rectifier',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.6 - 0.8i & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0.8 + 0.6i & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\psi_{1,r} = (U_1)_{r,r} \\psi_{0,r}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (0.6 - 0.8i)(0.36 + 0.48i) = 0.216 + 0.288i - 0.288i - 0.384i^2 = 0.216 + 0.384 = 0.60',
              '\\psi_{1,1} = 1(0) = 0',
              '\\psi_{1,2} = (0.8 + 0.6i)(0.64 - 0.48i) = 0.512 - 0.384i + 0.384i - 0.288i^2 = 0.512 + 0.288 = 0.80',
              '\\psi_{1,3} = 1(0) = 0',
            ],
            arithmeticBreakdown: [
              'Uses z · (z*/|z|) = |z|²/|z| = |z| to eliminate imaginary components completely!',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.6^2 + 0 + 0.8^2 + 0 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd7t4-euler', label: 'z·e^(-iθ) = |z| Phase Cancellation', latex: 'z e^{-i\\theta}=|z|', role: 'input' },
              { tokenId: 'd7t4-l1', label: '|ψ₁⟩ = [0.6, 0, 0.8, 0]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Period-2 Modular Shift Gate U₂ = I ⊗ X (Mod-2 Involution)',
            gateName: 'U₂ = I ⊗ X',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0, \\quad \\psi_{2,1} = 0.6, \\quad \\psi_{2,2} = 0, \\quad \\psi_{2,3} = 0.8',
            ],
            arithmeticBreakdown: [
              'Maps |00⟩ → |01⟩ (0.6) and |10⟩ → |11⟩ (0.8)',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0 \\\\ 0.6 \\\\ 0 \\\\ 0.8 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.6^2 + 0.8^2 = 1.00',
            traceTokens: [
              { tokenId: 'd7t4-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd7t4-mod', label: 'Period-2 Modular Shift', latex: 'U_2', role: 'intermediate' },
              { tokenId: 'd7t4-l2', label: '|ψ₂⟩ = [0, 0.6, 0, 0.8]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Reversible Boolean CNOT Gate U₃ = CNOT_{1→0}',
            gateName: 'U₃ = CNOT',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad |b_1, b_0\\rangle \\mapsto |b_1, b_0 \\oplus b_1\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0, \\quad \\psi_{3,1} = 0.6, \\quad \\psi_{3,2} = \\psi_{2,3} = 0.8, \\quad \\psi_{3,3} = \\psi_{2,2} = 0',
            ],
            arithmeticBreakdown: [
              'Transforms |01⟩ (0.6) + |11⟩ (0.8) into the single-excitation superposition 0.6|01⟩ + 0.8|10⟩',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ 0.6 \\\\ 0.8 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd7t4-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd7t4-l3', label: '|ψ₃⟩ = [0, 0.6, 0.8, 0]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: 4×4 Quantum Fourier Transform U₄ = QFT₄ (Roots of Unity ω₄ = i)',
            gateName: 'U₄ = QFT₄',
            matrixLatex:
              'U_4 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & i & -1 & -i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & -i & -1 & i \\end{bmatrix}',
            fullFormulaLatex:
              '\\psi_{4,j} = \\frac{1}{2}\\sum_{k=0}^{3} i^{jk} \\psi_{3,k} = \\frac{1}{2}\\left(i^{j}\\cdot 0.6 + i^{2j}\\cdot 0.8\\right)',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5(1(0.6) + 1(0.8)) = 0.5(1.4) = 0.70',
              '\\psi_{4,1} = 0.5(i(0.6) + (-1)(0.8)) = -0.40 + 0.30i',
              '\\psi_{4,2} = 0.5((-1)(0.6) + (1)(0.8)) = 0.5(0.2) = 0.10',
              '\\psi_{4,3} = 0.5((-i)(0.6) + (-1)(0.8)) = -0.40 - 0.30i',
            ],
            arithmeticBreakdown: [
              'P(|00⟩) = 0.70² = 0.49',
              'P(|01⟩) = |-0.40 + 0.30i|² = (-0.40)² + 0.30² = 0.16 + 0.09 = 0.25',
              'P(|10⟩) = 0.10² = 0.01',
              'P(|11⟩) = |-0.40 - 0.30i|² = (-0.40)² + (-0.30)² = 0.16 + 0.09 = 0.25',
              'Total Born probability = 0.49 + 0.25 + 0.01 + 0.25 = 1.00!',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.70 \\\\ -0.40 + 0.30i \\\\ 0.10 \\\\ -0.40 - 0.30i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.70^2 + (0.40^2+0.30^2) + 0.10^2 + (0.40^2+0.30^2) = 0.49 + 0.25 + 0.01 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd7t4-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd7t4-qft', label: 'QFT₄ Roots of Unity Interference', latex: 'U_4', role: 'intermediate' },
              { tokenId: 'd7t4-l4', label: '|ψ₄⟩ = [0.7, -0.4+0.3i, 0.1, -0.4-0.3i]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = \\text{QFT}_4 \\cdot \\text{CNOT} \\cdot (I\\otimes X) \\cdot U_{\\text{rect}} |\\psi_0\\rangle = 0.70|00\\rangle + (-0.40+0.30i)|01\\rangle + 0.10|10\\rangle + (-0.40-0.30i)|11\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy (Phase 1 Capstone Verification)',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector([0.36 + 0.48j, 0, 0.64 - 0.48j, 0])
U1 = Operator(np.diag([0.6 - 0.8j, 1.0, 0.8 + 0.6j, 1.0]))
U2 = Operator([[0,1,0,0],[1,0,0,0],[0,0,0,1],[0,0,1,0]])
U3 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
U4 = Operator(0.5 * np.array([
    [1, 1, 1, 1],
    [1, 1j, -1, -1j],
    [1, -1, 1, -1],
    [1, -1j, -1, 1j]
]))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1 (Phase-Rectified):", np.round(psi1.data, 4))
print("Layer 2 (Modular Shift):", np.round(psi2.data, 4))
print("Layer 3 (CNOT):", np.round(psi3.data, 4))
print("Layer 4 (QFT_4):", np.round(psi4.data, 4))
print("Layer 4 Born Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Layer 1 (Phase-Rectified): [0.6+0.j 0. +0.j 0.8+0.j 0. +0.j]
Layer 2 (Modular Shift): [0. +0.j 0.6+0.j 0. +0.j 0.8+0.j]
Layer 3 (CNOT): [0. +0.j 0.6+0.j 0.8+0.j 0. +0.j]
Layer 4 (QFT_4): [ 0.7+0.j  -0.4+0.3j  0.1+0.j  -0.4-0.3j]
Layer 4 Born Probabilities: [0.49 0.25 0.01 0.25]`,
      },
      useCase: {
        title: 'Full-Stack Quantum Compiler Verification (From Complex State Prep to QFT Readout)',
        libraryMapping:
          'Qiskit (`transpile` + `Statevector.from_instruction`) combines complex state preparation (`Initialize`), reversible arithmetic (`Permutation`), and `QFT` into a single verified unitary pipeline.',
        algorithmicRole:
          'Validates that complex phase rectification, reversible Boolean logic, and roots-of-unity Fourier transforms compose without numerical drift or unitarity loss.',
        classicalAnalogy:
          'Analogous to an end-to-end DSP pipeline combining complex IQ demodulation, bit-interleaving, and an FFT.',
      },
      recap: [
        'Multiplying any complex amplitude z = r e^(iθ) by its normalized conjugate z*/|z| = e^(-iθ) rectifies it to a real positive amplitude r.',
        'Reversible Boolean gates (X, CNOT, SWAP) permute complex amplitudes without altering their moduli.',
        'The 4×4 QFT₄ matrix uses powers of ω₄ = e^(2πi/4) = i to convert basis superpositions into conjugate-symmetric frequency spectra.',
        'Across all 4 Phase-1 layers, the sum of squared moduli ∑_k |ψ_k|² remains identically 1.00.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 2.4981,
        defaultRadius: 1.0,
        caption:
          'Phase 1 Capstone: 3D Bloch State & 2D Conjugate-Symmetric QFT₄ Complex Amplitude Spectrum',
      },
    },
  ],
};
