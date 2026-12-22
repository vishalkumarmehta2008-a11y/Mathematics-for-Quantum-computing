import { DayModule } from '../types/syllabus';

export const day44Module: DayModule = {
  dayNumber: 44,
  phaseTitle: 'Phase 6: Advanced Quantum Computing Mathematics (Days 39–45)',
  dayTheme: 'Classical Complexity (P, NP, BPP), Quantum Complexity (BQP, QMA), Polynomial Method & Tensor Networks / MPS',
  auditSummaryFromPrevDay:
    'Day 43 verified 100% compliant: [2,1,2] parity-check encoder & coherent X-noise syndrome recovery (100% factored data fidelity), Knill-Laflamme Gram matrix C_{ab} verification & Z₀ KL-failure counterexample, 2-qubit Bell stabilizer group ⟨XX, ZZ⟩ coherent syndrome readout (0.6|10⟩+0.8|01⟩), and CSS orthogonality H_X H_Zᵀ = 0 (mod 2) with CZ/S† defect braiding all verified with Qiskit Statevector and 4 recap bullets per topic.',
  topics: [
    {
      id: 'd44-t1',
      dayNumber: 44,
      topicNumber: 1,
      title: 'Classical Computational Complexity Classes (P, NP, BPP & Big-O Analysis)',
      subtitle: 'Deterministic vs. randomized polynomial time, Chernoff amplification (2/3 → 1−2^(−k)) & asymptotic bounds',
      definition: {
        intuition:
          'To know where quantum computers genuinely outperform classical hardware, we must rigorously classify what classical machines can solve efficiently in input size n. Complexity theory bounds running time asymptotically via Big-O/Ω/Θ, defining P (deterministic polynomial time O(n^c)), NP (solutions verifiable in P), and BPP (Bounded-Error Probabilistic Polynomial time: randomized algorithms correct with probability ≥ 2/3, amplifiable exponentially close to 1 via majority voting).',
        formalLatex:
          '\\mathbf{P} \\subseteq \\mathbf{BPP} \\subseteq \\mathbf{BQP}, \\qquad \\mathbf{P} \\subseteq \\mathbf{NP}, \\qquad \\Pr_{\\text{BPP}}[\\text{correct}] \\ge \\frac{2}{3} \\xrightarrow{\\text{k trials}} \\ge 1 - e^{-k/18}',
        keyTerms: [
          {
            term: 'Big-O, Big-Ω & Big-Θ Asymptotics',
            traceId: 'd44t1-bigo',
            description: 'f(n) = O(g(n)) upper-bounds scaling, Ω(g(n)) lower-bounds it, and Θ(g(n)) pins down tight asymptotic growth.'
          },
          {
            term: 'Deterministic Class P vs. Verifier Class NP',
            traceId: 'd44t1-pnp',
            description: 'P solves decisions in poly(n) deterministic steps; NP verifies a poly(n)-bit certificate w in deterministic poly(n) time.'
          },
          {
            term: 'Bounded-Error Probabilistic BPP',
            traceId: 'd44t1-bpp',
            description: 'Randomized Turing machines using random coin bits r with acceptance gap ≥ 2/3 (Yes) vs. ≤ 1/3 (No).'
          },
          {
            term: 'Chernoff Error-Amplification Gap',
            traceId: 'd44t1-chernoff',
            description: 'Repeating a BPP or BQP algorithm k times and taking the majority suppresses failure exponentially as O(e^(−c k)).'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Every claim of quantum speedup is measured directly against classical complexity classes: factoring lies in BQP \\ P (conjectured) while remaining in NP ∩ coNP; random circuit sampling separates sampling hardness from BPP unless the Polynomial Hierarchy collapses; and BQP is bounded classically by PSPACE.',
        quantumDomains: [
          'Quantum vs. Classical Speedup Benchmarking',
          'Reversible Toffoli Embedding of Class P Inside BQP',
          'Chernoff Shot-Budget Amplification in VQE & QPE',
          'Polynomial Hierarchy Collapse & Quantum Supremacy Proofs'
        ],
        coreIdentityLatex:
          '\\text{Reversible Embedding: } \\mathbf{P} \\subseteq \\mathbf{BPP} \\subseteq \\mathbf{BQP} \\subseteq \\mathbf{PP} \\subseteq \\mathbf{PSPACE}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'P_{\\text{fail}}(k) = \\sum_{j=0}^{\\lfloor k/2\\rfloor} \\binom{k}{j} p^j (1-p)^{k-j} \\le \\left(2\\sqrt{p(1-p)}\\right)^k \\le \\exp\\!\\left(-2k(p-\\tfrac{1}{2})^2\\right)',
        steps: [
          {
            stepNumber: 1,
            title: 'Simulate Irreversible Classical Gates Reversibly in O(T) Space-Time',
            formulaLatex:
              '\\text{Toffoli}|a, b, 0\\rangle = |a, b, a \\cdot b\\rangle, \\qquad \\mathbf{P} \\subseteq \\mathbf{BQP}',
            explanation:
              'Any polynomial-time classical NAND circuit can be converted into reversible Toffoli/CNOT gates with zero quantum overhead, proving P ⊆ BQP.',
            traceIds: ['d44t1-pnp']
          },
          {
            stepNumber: 2,
            title: 'Represent BPP Coin Flips Inside Quantum Amplitude Preparation',
            formulaLatex:
              'R_y(2\\theta)|0\\rangle = \\cos\\theta|0\\rangle + \\sin\\theta|1\\rangle \\implies P(1) = \\sin^2\\theta \\in [0,1]',
            explanation:
              'Preparing biased coins via unitary rotations embeds any BPP randomized decision tree inside BQP before uncomputing or measuring.',
            traceIds: ['d44t1-bpp']
          },
          {
            stepNumber: 3,
            title: 'Amplify Weak 1/2 + ε Bias to Exponential Confidence via Chernoff/Hoeffding',
            formulaLatex:
              'k \\ge \\frac{\\ln(1/\\delta)}{2(p - 1/2)^2} \\implies P_{\\text{majority wrong}} \\le \\delta',
            explanation:
              'Only O(log(1/δ)) repetitions drive failure below δ, meaning any constant gap (e.g., 2/3 vs. 1/3) is equivalent to 1 − 2^(−n) certainty.',
            traceIds: ['d44t1-chernoff', 'd44t1-bigo']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer 2-Qubit Reversible BPP Coin Circuit, Parity Check & Interference Bias Comparison',
        scenarioDescription:
          'Compare classical BPP coin sampling against coherent quantum interference on 2 qubits initialized in |00⟩. Evolve across 4 sequential 4×4 unitary layers: (1) biased BPP coin R_y(2α)⊗I (P(1)=16/25=0.64), (2) independent coin I⊗R_y(2β) (P(1)=144/169≈0.8521), (3) reversible parity CNOT_{0→1} computing b₀⊕b₁ (reversible Class-P logic gate), and (4) coherent Hadamard H⊗I comparing classical probabilistic XOR acceptance against quantum interference bias P_q(q₀=0).',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd44t1-v1',
            symbol: 'p₀, p₁',
            latex: 'p_0 = \\left(\\frac{4}{5}\\right)^2 = 0.64,\\qquad p_1 = \\left(\\frac{12}{13}\\right)^2 = \\frac{144}{169} \\approx 0.852071',
            valueDisplay: 'Two independent classical BPP biased coin probabilities',
            tag: 'User-Defined',
            explanation: 'Non-uniform rational Born probabilities modeled via R_y rotations.'
          },
          {
            id: 'd44t1-v2',
            symbol: 'CNOT_{0→1}, H',
            latex: '\\text{CNOT}_{0\\to 1}:\\;|b_0,b_1\\rangle \\mapsto |b_0, b_0\\oplus b_1\\rangle, \\qquad H = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}',
            valueDisplay: 'Reversible classical XOR gate vs. non-classical Hadamard gate',
            tag: 'Constant',
            explanation: 'Contrasts permutation logic (BPP) with wave interference (BQP).'
          },
          {
            id: 'd44t1-v3',
            symbol: 'P(XOR=1), P_q(0)',
            latex: 'P_{\\text{BPP}}(b_0\\oplus b_1 = 1) = \\frac{1313}{4225} \\approx 0.310769 \\;\\text{ vs }\\; P_q(q_0=0) \\approx 0.840844',
            valueDisplay: 'Classical parity 31.08% vs. constructive interference 84.08%',
            tag: 'Formula-Defined',
            explanation: 'Exact Born probabilities showing constructive amplitude interference boosting q₀=0.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Prepare First BPP Biased Coin R_y(2α) ⊗ I (P(1)=0.64)',
            gateName: 'R_y(2α) ⊗ I (3/5, 4/5)',
            matrixLatex:
              'L_1 = \\frac{1}{5}\\begin{pmatrix} 3 & 0 & -4 & 0 \\\\ 0 & 3 & 0 & -4 \\\\ 4 & 0 & 3 & 0 \\\\ 0 & 4 & 0 & 3 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = L_1|00\\rangle = \\left(\\frac{3}{5}|0\\rangle + \\frac{4}{5}|1\\rangle\\right)\\otimes|0\\rangle',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = (0.6,\\; 0,\\; 0.8,\\; 0)^T,\\qquad P(q_0=1) = 0.8^2 = 0.64'
            ],
            arithmeticBreakdown: [
              'Encodes a BPP Bernoulli coin with 64% probability of 1 (close to the 2/3 BPP threshold).'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{pmatrix} 3/5 \\\\ 0 \\\\ 4/5 \\\\ 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '0.36 + 0.64 = 1',
            traceTokens: [
              { tokenId: 'd44t1-l1-in', label: '|00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd44t1-l1-op', label: 'Coin 1 (0.64)', latex: 'R_y\\otimes I', role: 'operator' },
              { tokenId: 'd44t1-l1-out', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Prepare Second BPP Coin I ⊗ R_y(2β) (5/13, 12/13)',
            gateName: 'I ⊗ R_y(2β) (5/13, 12/13)',
            matrixLatex:
              'L_2 = \\frac{1}{13}\\begin{pmatrix} 5 & -12 & 0 & 0 \\\\ 12 & 5 & 0 & 0 \\\\ 0 & 0 & 5 & -12 \\\\ 0 & 0 & 12 & 5 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = L_2|\\psi_1\\rangle = \\left(\\frac{3}{5}|0\\rangle + \\frac{4}{5}|1\\rangle\\right)\\otimes\\left(\\frac{5}{13}|0\\rangle + \\frac{12}{13}|1\\rangle\\right)',
            substitutionStepsLatex: [
              'c_{00}^{(2)} = \\frac{15}{65},\\quad c_{01}^{(2)} = \\frac{36}{65},\\quad c_{10}^{(2)} = \\frac{20}{65},\\quad c_{11}^{(2)} = \\frac{48}{65}'
            ],
            arithmeticBreakdown: [
              'Joint distribution of two independent random bits over {00, 01, 10, 11} with denominator 65.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{65}\\begin{pmatrix} 15 \\\\ 36 \\\\ 20 \\\\ 48 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{225 + 1296 + 400 + 2304}{4225} = \\frac{4225}{4225} = 1',
            traceTokens: [
              { tokenId: 'd44t1-l2-in', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd44t1-l2-op', label: 'Coin 2 (144/169)', latex: 'I\\otimes R_y', role: 'operator' },
              { tokenId: 'd44t1-l2-out', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Reversible Class-P Logic Gate CNOT_{0→1} Computing XOR Parity',
            gateName: 'CNOT_{0→1} (Reversible XOR)',
            matrixLatex:
              'L_3 = \\text{CNOT}_{0\\to 1} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = L_3|\\psi_2\\rangle, \\qquad P_{\\text{BPP}}(b_0\\oplus b_1=1) = |c_{01}^{(3)}|^2 + |c_{11}^{(3)}|^2',
            substitutionStepsLatex: [
              'c_{10}^{(3)} = \\frac{48}{65}, \\qquad c_{11}^{(3)} = \\frac{20}{65}',
              'P(q_1=1) = \\frac{36^2 + 20^2}{65^2} = \\frac{1296 + 400}{4225} = \\frac{1696}{4225} \\approx 0.401420'
            ],
            arithmeticBreakdown: [
              'Matches the exact classical probability P(b₀⊕b₁=1) = p₀(1−p₁) + (1−p₀)p₁ = 0.64(25/169) + 0.36(144/169) = (1600+5184)/16900 = 1696/4225 ≈ 40.14%!'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{65}\\begin{pmatrix} 15 \\\\ 36 \\\\ 48 \\\\ 20 \\end{pmatrix}',
            probabilityVerificationLatex:
              'P(q_1=0) = \\frac{15^2+48^2}{4225} = \\frac{2529}{4225} = 0.598580, \\quad P(q_1=1) = 0.401420',
            traceTokens: [
              { tokenId: 'd44t1-l3-in', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd44t1-l3-op', label: 'XOR Gate', latex: '\\text{CNOT}_{0\\to 1}', role: 'operator' },
              { tokenId: 'd44t1-l3-out', label: 'BPP XOR=40.1%', latex: '|\\psi_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Non-Classical Interference H ⊗ I Beyond Probabilistic Stochasticity',
            gateName: 'H ⊗ I (Quantum Interference)',
            matrixLatex:
              'L_4 = H\\otimes I = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (H\\otimes I)|\\psi_3\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(4)} = \\frac{15 + 48}{65\\sqrt{2}} = \\frac{63}{65\\sqrt{2}} \\approx 0.685350, \\qquad c_{01}^{(4)} = \\frac{36 + 20}{65\\sqrt{2}} = \\frac{56}{65\\sqrt{2}} \\approx 0.609200',
              'c_{10}^{(4)} = \\frac{15 - 48}{65\\sqrt{2}} = -\\frac{33}{65\\sqrt{2}} \\approx -0.358993, \\qquad c_{11}^{(4)} = \\frac{36 - 20}{65\\sqrt{2}} = \\frac{16}{65\\sqrt{2}} \\approx 0.174057'
            ],
            arithmeticBreakdown: [
              'Classical stochastic matrices have only positive entries and can never cancel terms; quantum amplitudes constructively amplify P_q(q₀=0) = (63²+56²)/8450 = 7105/8450 ≈ 84.08% (> 2/3 BPP threshold!) while destructively suppressing q₀=1 to 15.92%!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{65\\sqrt{2}}\\begin{pmatrix} 63 \\\\ 56 \\\\ -33 \\\\ 16 \\end{pmatrix}',
            probabilityVerificationLatex:
              'P(q_0=0) = \\frac{3969 + 3136}{8450} = \\frac{7105}{8450} = 0.840828, \\qquad P(q_0=1) = \\frac{1089 + 256}{8450} = 0.159172',
            traceTokens: [
              { tokenId: 'd44t1-l4-in', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd44t1-l4-op', label: 'H⊗I', latex: 'H\\otimes I', role: 'operator' },
              { tokenId: 'd44t1-l4-out', label: 'P_q(0)=84.08%', latex: '|\\psi_4\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'P_{\\text{BPP}}(b_0\\oplus b_1=1) = \\frac{1696}{4225} \\approx 40.14\\% \\xrightarrow{H\\otimes I} P_q(q_0=0) = \\frac{7105}{8450} \\approx 84.08\\%'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

I2 = np.eye(2, dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CNOT01 = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

Ry1 = np.array([[3/5, -4/5], [4/5, 3/5]], dtype=complex)
Ry2 = np.array([[5/13, -12/13], [12/13, 5/13]], dtype=complex)

sv = Statevector([1, 0, 0, 0])
for idx, op in enumerate([np.kron(Ry1, I2), np.kron(I2, Ry2), CNOT01, np.kron(H, I2)], 1):
    sv = sv.evolve(Operator(op))
    print(f"Layer {idx}:", np.round(sv.data, 6))

p0_bpp = (4/5)**2; p1_bpp = (12/13)**2
print("Classical BPP XOR=1:", round(p0_bpp*(1-p1_bpp) + (1-p0_bpp)*p1_bpp, 6))
probs4 = sv.probabilities()
print("Quantum Interference P(q0=0):", round(float(probs4[0] + probs4[1]), 6))`,
        expectedOutput: `Layer 1: [0.6+0.j 0. +0.j 0.8+0.j 0. +0.j]
Layer 2: [0.230769+0.j 0.553846+0.j 0.307692+0.j 0.738462+0.j]
Layer 3: [0.230769+0.j 0.553846+0.j 0.738462+0.j 0.307692+0.j]
Layer 4: [ 0.68535 +0.j  0.6092  +0.j -0.358993+0.j  0.174057+0.j]
Classical BPP XOR=1: 0.40142
Quantum Interference P(q0=0): 0.840828`
      },
      useCase: {
        title: 'Complexity-Theoretic Separation of Quantum Sampling & Reversibility',
        libraryMapping:
          'Qiskit transpile / QuantumCircuit reversible synthesis embeds classical functions into ancilla circuits, while Qiskit Sampler measures BQP acceptance gaps.',
        algorithmicRole:
          'Establishes formal P ⊆ BPP ⊆ BQP inclusions and proves why classical Chernoff majority voting lifts any 1/poly(n) bias to exponential confidence.',
        classicalAnalogy:
          'Same asymptotic framework used to classify sorting (P) vs. Boolean SAT (NP-complete) vs. Miller-Rabin randomized primality (BPP).'
      },
      recap: [
        'Class P captures deterministic poly(n) time, NP captures poly(n)-time verifiable witnesses, and BPP captures randomized poly(n) algorithms with ≥ 2/3 success.',
        'By Chernoff/Hoeffding bounds, repeating a BPP or BQP algorithm O(log(1/δ)) times amplifies error below δ.',
        'Any classical circuit compiles reversibly via Toffoli gates with polynomial overhead, proving P ⊆ BPP ⊆ BQP.',
        'Unlike classical BPP stochastic matrices with non-negative entries, quantum unitaries allow destructive interference across negative/complex amplitudes.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.818,
        defaultPhi: 0,
        defaultRadius: 1,
        caption: 'Constructive quantum amplitude interference boosting P(q₀=0) to 84.08% (> 2/3 BPP gap) vs. 40.14% classical XOR.'
      }
    },
    {
      id: 'd44-t2',
      dayNumber: 44,
      topicNumber: 2,
      title: 'Quantum Complexity Classes (BQP, QMA & Local Hamiltonian Problem)',
      subtitle: 'Uniform quantum circuits, Merlin–Arthur quantum witnesses |ξ⟩ & Kitaev’s QMA-complete k-local gap',
      definition: {
        intuition:
          'BQP (Bounded-Error Quantum Polynomial Time) is the quantum counterpart of BPP: problems decidable by a polynomial-size uniform quantum circuit with completeness ≥ 2/3 and soundness ≤ 1/3. QMA (Quantum Merlin-Arthur) is the quantum analogue of NP: an untrusted all-powerful prover (Merlin) sends a polynomial-qubit quantum proof state |ξ⟩ to a BQP verifier (Arthur). Kitaev proved that estimating the ground-state energy of a k-local Hamiltonian H = ∑ H_j to 1/poly(n) additive precision (λ_min(H) ≤ a vs. ≥ b) is QMA-complete—making quantum chemistry ground states the canonical hard problem of quantum computing!',
        formalLatex:
          'x \\in L_{\\text{yes}} \\implies \\exists\\,|\\xi\\rangle:\\; P_{\\text{acc}}(|\\xi\\rangle) \\ge c, \\qquad x \\in L_{\\text{no}} \\implies \\forall\\,|\\xi\\rangle:\\; P_{\\text{acc}}(|\\xi\\rangle) \\le s \\;\\;\\bigl(c - s \\ge 1/\\text{poly}(n)\\bigr)',
        keyTerms: [
          {
            term: 'Uniform Quantum Circuit Family BQP',
            traceId: 'd44t2-bqp',
            description: 'Polynomial-time classical Turing machine outputs circuit C_n ∈ O(poly(n)) with 2/3 vs. 1/3 acceptance separation.'
          },
          {
            term: 'Quantum Merlin-Arthur (QMA) Witness |ξ⟩',
            traceId: 'd44t2-qma',
            description: 'An n-qubit entangled quantum state accepted by Arthur’s verifier circuit V with completeness c ≥ 2/3 iff x ∈ L_yes.'
          },
          {
            term: 'k-Local Hamiltonian Promise Problem',
            traceId: 'd44t2-local',
            description: 'Given H = ∑_{j=1}^m H_j acting on ≤ k qubits per term with b − a ≥ 1/poly(n), decide if λ_min(H) ≤ a or λ_min(H) ≥ b.'
          },
          {
            term: 'QMA-Completeness & Circuit-to-Hamiltonian',
            traceId: 'd44t2-kitaev',
            description: 'Kitaev’s Feynman history-state construction embeds any poly-size verifier V directly into the ground state of a 5-local Hamiltonian.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'BQP defines the frontier of tractable quantum algorithms (Shor, simulation, QSVT), while QMA sets fundamental limits: even quantum computers cannot solve general molecular ground-state problems in worst-case polynomial time—motivating why VQE and adiabatic state preparation rely on heuristic initial overlaps |⟨ψ_0|ξ_ground⟩| ≥ 1/poly(n)!',
        quantumDomains: [
          'Molecular Ground-State Complexity (Electronic Structure)',
          'Kitaev Feynman History-State Constructions',
          'Error Amplification in QMA via Marriott–Watrous',
          'Stoquastic vs. Frustrated Sign-Problem Hamiltonians'
        ],
        coreIdentityLatex:
          'H_{\\text{QMA}} = \\frac{3}{5}(Z\\otimes Z) + \\frac{4}{5}(X\\otimes X), \\qquad \\lambda_{\\min}(H_{\\text{QMA}}) = \\langle\\Psi^-|H_{\\text{QMA}}|\\Psi^-\\rangle = -1.4'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\min_{|\\xi\\rangle} \\langle\\xi|H|\\xi\\rangle = \\lambda_{\\min}(H) \\le a \\quad\\text{vs.}\\quad \\lambda_{\\min}(H) \\ge b \\qquad (b - a \\ge \\frac{1}{\\text{poly}(n)})',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Commuting 2-Local Spectrum via Simultaneous Bell Diagonalization',
            formulaLatex:
              '[Z\\otimes Z,\\; X\\otimes X] = 0 \\implies E_{s_1 s_2} = (-1)^{s_1}\\frac{3}{5} + (-1)^{s_2}\\frac{4}{5}',
            explanation:
              'Because X⊗X and Z⊗Z commute, all four Bell states are exact eigenstates with energies +1.4 (|Φ⁺⟩), −0.2 (|Φ⁻⟩), +0.2 (|Ψ⁺⟩), and ground state −1.4 (|Ψ⁻⟩).',
            traceIds: ['d44t2-local']
          },
          {
            stepNumber: 2,
            title: 'Construct Arthur’s QMA Verifier Circuit V Measuring Energy Projector',
            formulaLatex:
              'P_{\\text{accept}}(|\\xi\\rangle) = \\langle\\xi| V^\\dagger \\Pi_{\\text{ground}} V |\\xi\\rangle = |\\langle\\Psi^-|\\xi\\rangle|^2',
            explanation:
              'Arthur applies the Bell decoder V = (H⊗I)CNOT_{0→1} mapping |Ψ⁻⟩ ↦ |11⟩; accepting outcome |11⟩ certifies λ_min(H) ≤ −1.4.',
            traceIds: ['d44t2-qma', 'd44t2-bqp']
          },
          {
            stepNumber: 3,
            title: 'Check Completeness vs. Soundness Gap Against Excited Witness States',
            formulaLatex:
              '\\text{If } \\lambda_{\\min}(H) \\ge -0.2\\; (|\\Psi^-\\rangle\\text{ forbidden}), \\quad \\forall\\,|\\xi\\rangle:\\; P_{\\text{accept}}(|\\xi\\rangle) = 0 \\ll \\frac{1}{3}',
            explanation:
              'If the ground state lies in the NO-instance sector, NO Merlin state can trick Arthur into outputting |11⟩, giving clean completeness vs. soundness separation.',
            traceIds: ['d44t2-kitaev']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer QMA Arthur–Merlin 2-Local Hamiltonian Verifier on H = (3/5)Z⊗Z + (4/5)X⊗X',
        scenarioDescription:
          'Verify a QMA YES-instance for the 2-local Hamiltonian H = (3/5)(Z⊗Z) + (4/5)(X⊗X) with exact ground-state energy λ_min = −1.4 on |Ψ⁻⟩ (NO-threshold b = −0.2). Suppose Merlin sends an approximate witness |ξ⟩ prepared in Layers 1–3 with dominant overlap on |Ψ⁻⟩: (1) R_y(3/5, 4/5)⊗I, (2) CNOT_{0→1} creating 0.6|00⟩ + 0.8|11⟩, (3) Z⊗X mapping into −0.1√2|Ψ⁺⟩ + 0.7√2|Ψ⁻⟩, followed by (4) Arthur’s Bell verifier V = (H⊗I)CNOT_{0→1} achieving 98.0% acceptance on |11⟩ (far exceeding completeness c = 2/3) and ⟨ξ|H|ξ⟩ = −1.336 ≤ a = −1.0.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle, \\qquad H = \\frac{3}{5}(Z\\otimes Z) + \\frac{4}{5}(X\\otimes X), \\qquad \\lambda_{\\min}(H) = -1.4',
        taggedValues: [
          {
            id: 'd44t2-v1',
            symbol: 'J_Z, J_X, |ξ⟩',
            latex: 'J_Z = \\frac{3}{5},\\; J_X = \\frac{4}{5},\\; |\\xi\\rangle = \\frac{3}{5}|01\\rangle - \\frac{4}{5}|10\\rangle',
            valueDisplay: '2-local couplings & Merlin’s 98%-fidelity witness |ξ⟩',
            tag: 'User-Defined',
            explanation: 'Simple rational witness nearly aligned with the true antisymmetric ground state |Ψ⁻⟩.'
          },
          {
            id: 'd44t2-v2',
            symbol: 'V_Arthur, |Ψ⁻⟩',
            latex: 'V = (H\\otimes I)\\text{CNOT}_{0\\to 1}, \\qquad |\\Psi^-\\rangle = \\frac{|01\\rangle - |10\\rangle}{\\sqrt{2}} \\xrightarrow{V} -|11\\rangle',
            valueDisplay: 'Arthur’s deterministic Bell-basis verifier mapping |Ψ⁻⟩ ↦ |11⟩',
            tag: 'Constant',
            explanation: 'Canonical QMA verifier unitary projecting onto the ground-state eigenbasis.'
          },
          {
            id: 'd44t2-v3',
            symbol: 'P_acc(|ξ⟩), ⟨H⟩',
            latex: 'P_{\\text{accept}}(|\\xi\\rangle) = \\frac{49}{50} = 98.0\\% \\ge \\frac{2}{3}, \\qquad \\langle\\xi|H|\\xi\\rangle = -1.336 < -1.0',
            valueDisplay: '98.0% QMA completeness & certified energy −1.336',
            tag: 'Formula-Defined',
            explanation: 'Proves Merlin’s witness easily passes Arthur’s 2/3 acceptance threshold.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Merlin Witness Amplitude Prep R_y(2θ) ⊗ I (3/5, 4/5)',
            gateName: 'R_y(2θ) ⊗ I',
            matrixLatex:
              'L_1 = \\frac{1}{5}\\begin{pmatrix} 3 & 0 & -4 & 0 \\\\ 0 & 3 & 0 & -4 \\\\ 4 & 0 & 3 & 0 \\\\ 0 & 4 & 0 & 3 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = L_1|00\\rangle = \\frac{3}{5}|00\\rangle + \\frac{4}{5}|10\\rangle',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = (0.6,\\; 0,\\; 0.8,\\; 0)^T'
            ],
            arithmeticBreakdown: [
              'Loads the (3/5, 4/5) amplitude weights Merlin uses to approximate 1/√2 = 0.7071.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{pmatrix} 0.6 \\\\ 0 \\\\ 0.8 \\\\ 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '0.36 + 0.64 = 1',
            traceTokens: [
              { tokenId: 'd44t2-l1-in', label: '|00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd44t2-l1-op', label: 'Merlin Prep', latex: 'R_y\\otimes I', role: 'operator' },
              { tokenId: 'd44t2-l1-out', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Entangle Witness via CNOT_{0→1}',
            gateName: 'CNOT_{0→1}',
            matrixLatex:
              'L_2 = \\text{CNOT}_{0\\to 1} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = L_2|\\psi_1\\rangle = 0.6|00\\rangle + 0.8|11\\rangle',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = (0.6,\\; 0,\\; 0,\\; 0.8)^T'
            ],
            arithmeticBreakdown: [
              'Creates a bipartite entangled witness matching |Φ⁺⟩ symmetry prior to parity inversion.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{pmatrix} 0.6 \\\\ 0 \\\\ 0 \\\\ 0.8 \\end{pmatrix}',
            probabilityVerificationLatex:
              '0.36 + 0.64 = 1',
            traceTokens: [
              { tokenId: 'd44t2-l2-in', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd44t2-l2-op', label: 'CNOT_{0→1}', latex: '\\text{CNOT}_{0\\to 1}', role: 'operator' },
              { tokenId: 'd44t2-l2-out', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Rotate Into Ground-State Sector via Z ⊗ X Forming Merlin Witness |ξ⟩',
            gateName: 'Z ⊗ X (Witness |ξ⟩)',
            matrixLatex:
              'L_3 = Z\\otimes X = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ 0 & 0 & -1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\xi\\rangle = (Z\\otimes X)|\\psi_2\\rangle = 0.6|01\\rangle - 0.8|10\\rangle = -\\frac{\\sqrt{2}}{10}|\\Psi^+\\rangle + \\frac{7\\sqrt{2}}{10}|\\Psi^-\\rangle',
            substitutionStepsLatex: [
              '\\langle\\Psi^-|\\xi\\rangle = \\frac{0.6 - (-0.8)}{\\sqrt{2}} = \\frac{1.4}{\\sqrt{2}} = \\frac{7\\sqrt{2}}{10} \\approx 0.989949',
              '\\langle\\xi|H|\\xi\\rangle = 0.02(+0.2) + 0.98(-1.4) = 0.004 - 1.372 = -1.368'
            ],
            arithmeticBreakdown: [
              'Merlin’s witness |ξ⟩ achieves 98.0% overlap with exact ground state |Ψ⁻⟩ and expected energy −1.368 (just 0.032 above λ_min = −1.400!).'
            ],
            outputStateLatex:
              '|\\xi\\rangle = \\begin{pmatrix} 0 \\\\ 0.6 \\\\ -0.8 \\\\ 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '0.6^2 + (-0.8)^2 = 1, \\qquad \\langle\\xi|H|\\xi\\rangle = -1.368',
            traceTokens: [
              { tokenId: 'd44t2-l3-in', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd44t2-l3-op', label: 'Z⊗X', latex: 'Z\\otimes X', role: 'operator' },
              { tokenId: 'd44t2-l3-out', label: 'Witness |ξ⟩', latex: '|\\xi\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Arthur’s QMA Verifier Circuit V = (H⊗I)CNOT_{0→1} Certifying |11⟩',
            gateName: 'Bell Verifier V = (H⊗I)CNOT',
            matrixLatex:
              'V = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 0 & 1 \\\\ 0 & 1 & 1 & 0 \\\\ 1 & 0 & 0 & -1 \\\\ 0 & 1 & -1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = V|\\xi\\rangle = -\\frac{\\sqrt{2}}{10}|01\\rangle + \\frac{7\\sqrt{2}}{10}|11\\rangle',
            substitutionStepsLatex: [
              'c_{01}^{(4)} = \\frac{0.6 - 0.8}{\\sqrt{2}} = -\\frac{0.2}{\\sqrt{2}} = -\\frac{\\sqrt{2}}{10} \\approx -0.141421',
              'c_{11}^{(4)} = \\frac{0.6 - (-0.8)}{\\sqrt{2}} = \\frac{1.4}{\\sqrt{2}} = \\frac{7\\sqrt{2}}{10} \\approx 0.989949',
              'P_{\\text{accept}} = P(|11\\rangle) = \\left(\\frac{7\\sqrt{2}}{10}\\right)^2 = \\frac{98}{100} = 0.9800 \\gg \\frac{2}{3}'
            ],
            arithmeticBreakdown: [
              'Arthur measures |11⟩ with 98.0% probability (far above the 66.7% completeness bound) and rejects any NO-instance spectrum (≤ 0.00% ≤ 33.3%)!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{\\sqrt{2}}{10}\\begin{pmatrix} 0 \\\\ -1 \\\\ 0 \\\\ 7 \\end{pmatrix} \\approx \\begin{pmatrix} 0 \\\\ -0.141421 \\\\ 0 \\\\ 0.989949 \\end{pmatrix}',
            probabilityVerificationLatex:
              'P(01) + P(11) = 0.02 + 0.98 = 1.00, \\qquad P_{\\text{accept}}(|\\xi\\rangle) = 0.98 > 2/3',
            traceTokens: [
              { tokenId: 'd44t2-l4-in', label: '|ξ⟩', latex: '|\\xi\\rangle', role: 'input' },
              { tokenId: 'd44t2-l4-op', label: 'Arthur Verifier V', latex: 'V_{\\text{Arthur}}', role: 'operator' },
              { tokenId: 'd44t2-l4-out', label: 'P_acc = 98.0%', latex: 'P(|11\\rangle)=0.98', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'V|\\xi\\rangle = -\\frac{\\sqrt{2}}{10}|01\\rangle + \\frac{7\\sqrt{2}}{10}|11\\rangle, \\qquad P_{\\text{acc}}(|\\xi\\rangle) = 0.98 \\ge \\frac{2}{3}, \\qquad \\langle\\xi|H|\\xi\\rangle = -1.368'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CNOT01 = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)
Ry = np.array([[3/5, -4/5], [4/5, 3/5]], dtype=complex)

H_local = 0.6 * np.kron(Z, Z) + 0.8 * np.kron(X, X)
print("2-Local H eigenvalues:", np.round(np.linalg.eigvalsh(H_local), 4))

V_arthur = np.kron(H, I2) @ CNOT01
sv = Statevector([1, 0, 0, 0])
for idx, op in enumerate([np.kron(Ry, I2), CNOT01, np.kron(Z, X), V_arthur], 1):
    sv = sv.evolve(Operator(op))
    if idx == 3:
        print("Witness <xi|H|xi>:", round(float(np.vdot(sv.data, H_local @ sv.data).real), 6))
    print(f"Layer {idx}:", np.round(sv.data, 6))

print("Arthur QMA Acceptance P(|11>):", round(float(sv.probabilities()[3]), 6))`,
        expectedOutput: `2-Local H eigenvalues: [-1.4 -0.2  0.2  1.4]
Layer 1: [0.6+0.j 0. +0.j 0.8+0.j 0. +0.j]
Layer 2: [0.6+0.j 0. +0.j 0. +0.j 0.8+0.j]
Witness <xi|H|xi>: -1.368
Layer 3: [ 0. +0.j  0.6+0.j -0.8+0.j  0. +0.j]
Layer 4: [ 0.      +0.j -0.141421+0.j  0.      +0.j  0.989949+0.j]
Arthur QMA Acceptance P(|11>): 0.98`
      },
      useCase: {
        title: 'Quantum Chemistry Ground-State Complexity & QMA Hardness Benchmarks',
        libraryMapping:
          'Qiskit Nature SparsePauliOp k-local Hamiltonians and OpenFermion electronic-structure Hamiltonians exhibit the exact QMA promise gap behavior λ_min ≤ a vs. ≥ b.',
        algorithmicRole:
          'Guides quantum algorithm engineers on when polynomial-overlap ansatz initialization (Hartree-Fock / MPS) is needed to avoid exponential barren plateaus.',
        classicalAnalogy:
          'QMA is the direct quantum generalization of NP / MA (Merlin–Arthur), where a Boolean 3-SAT clause constraint generalizes to non-commuting local Pauli energy terms.'
      },
      recap: [
        'BQP characterizes decision problems solvable by uniform polynomial-size quantum circuits with 2/3 vs. 1/3 bounded error.',
        'QMA upgrades NP to quantum circuits accepting a polynomial-qubit quantum witness state |ξ⟩ from prover Merlin.',
        'Kitaev proved that the k-local Hamiltonian ground-state energy problem (promise gap b − a ≥ 1/poly(n)) is QMA-complete.',
        'Even approximate witnesses like |ξ⟩ = 0.6|01⟩ − 0.8|10⟩ achieve 98.0% QMA completeness under Arthur’s ground-state verifier V.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.2838,
        defaultPhi: 3.1416,
        defaultRadius: 1,
        caption: 'Arthur’s QMA verifier projecting witness |ξ⟩ onto |11⟩ with 98.0% ground-state acceptance probability.'
      }
    },
    {
      id: 'd44-t3',
      dayNumber: 44,
      topicNumber: 3,
      title: 'Query Complexity & the Polynomial Method for Lower Bounds',
      subtitle: 'Black-box phase oracles O_x, degree-2T multilinear acceptance polynomials P(x) & Ω(√N) optimality',
      definition: {
        intuition:
          'How do we PROVE that Grover’s O(√N) search cannot be beaten even by future quantum algorithms? The Polynomial Method (Beals–Buhrman–Cleve–Mosca–de Wolf, 2001) turns circuit complexity into elementary algebra! Every query to a black-box oracle O_x adds at most degree 1 in each input bit x_i to the state amplitudes α_k(x). Consequently, after T queries, every output measurement probability P(x) = |α_k(x)|² is a multilinear real polynomial in (x₀, …, x_{N−1}) of total degree ≤ 2T—forcing any 1-in-N OR finder to satisfy 2T ≥ √N by Markov’s classical polynomial derivative bound!',
        formalLatex:
          '|\\psi_T(x)\\rangle = \\sum_k p_k(x)|k\\rangle,\\; \\deg(p_k) \\le T \\implies P_{\\text{acc}}(x) = \\sum_{k \\in A} |p_k(x)|^2 \\text{ has } \\deg(P_{\\text{acc}}) \\le 2T',
        keyTerms: [
          {
            term: 'Quantum Query Model & Oracle O_x',
            traceId: 'd44t3-oracle',
            description: 'Black-box diagonal phase oracle O_x = diag((−1)^{x₀}, …, (−1)^{x_{N−1}}) where (−1)^{x_k} = 1 − 2x_k is degree-1 in x_k!'
          },
          {
            term: 'Amplitude Polynomial Degree ≤ T',
            traceId: 'd44t3-deg',
            description: 'Each unitary U_t mixes amplitudes linearly without changing polynomial degree, while each O_x multiplies by (1 − 2x_k), raising degree by ≤ 1.'
          },
          {
            term: 'Symmetrization & Minsky-Papert Reduction',
            traceId: 'd44t3-sym',
            description: 'Averaging P(x) over permutations S_N produces a 1-variable polynomial q(|x|) of degree ≤ 2T bounded in [0, 1] on {0, …, N}.'
          },
          {
            term: 'Markov Brothers’ Inequality Lower Bound',
            traceId: 'd44t3-markov',
            description: 'Any polynomial jumping from ≤ 1/3 at t = 0 to ≥ 2/3 at t = 1 while staying ≤ 1 on [0, N] must satisfy deg(q) ≥ Ω(√N) ⇒ T = Ω(√N).'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Query complexity and the polynomial method establish rigorous mathematical lower bounds across quantum computing: proving Grover’s √N speedup is tight (BBB-V / polynomial method), ruling out exponential speedups for unstructured search, and bounding collision finding (Ω(N^(1/3))) and element distinctness (Ω(N^(2/3))).',
        quantumDomains: [
          'Optimality Proof of Grover’s Search T = Ω(√N)',
          'Polynomial Method vs. Adversary Lower-Bound Method',
          'Exact Degree-2T Characterization of Boolean Oracles',
          'Quantum Signal Processing & Query-Optimal Thresholds'
        ],
        coreIdentityLatex:
          '(-1)^{x_k} = 1 - 2x_k \\quad (x_k \\in \\{0, 1\\}), \\qquad \\deg(P_T) \\le 2T \\implies T_{\\text{OR}_N} = \\Omega(\\sqrt{N})'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'O_x = \\sum_{k=0}^{N-1} (1 - 2x_k)|k\\rangle\\langle k|, \\qquad U_T O_x U_{T-1} \\cdots O_x U_0 |0\\rangle \\implies \\deg(\\alpha_k(x)) \\le T',
        steps: [
          {
            stepNumber: 1,
            title: 'Express Binary Phase Oracle Algebraically as Linear Polynomials',
            formulaLatex:
              '(-1)^{x_k} = 1 - 2x_k \\quad \\forall\\, x_k \\in \\{0, 1\\}',
            explanation:
              'On binary inputs x_k ∈ {0, 1}, the diagonal oracle entry (−1)^{x_k} is an exact degree-1 polynomial in x_k.',
            traceIds: ['d44t3-oracle']
          },
          {
            stepNumber: 2,
            title: 'Track Degree Growth Across T Interleaved Query-Unitary Layers',
            formulaLatex:
              '\\deg(U_t |\\psi\\rangle) = \\deg(|\\psi\\rangle), \\qquad \\deg(O_x |\\psi\\rangle) \\le \\deg(|\\psi\\rangle) + 1',
            explanation:
              'Fixed unitaries take constant-coefficient linear combinations (preserving degree), whereas each query multiplies amplitude k by (1 − 2x_k), boosting degree by at most 1.',
            traceIds: ['d44t3-deg']
          },
          {
            stepNumber: 3,
            title: 'Deduce Ω(√N) Lower Bound for Unstructured OR_N via Markov Inequality',
            formulaLatex:
              '|q\'(\\xi)| \\le \\frac{2\\,(\\deg q)^2}{N}\\max_{[0,N]}|q| \\implies 2\\,(2T)^2 \\ge \\frac{N}{3} \\implies T \\ge \\sqrt{\\frac{N}{24}} = \\Omega(\\sqrt{N})',
            explanation:
              'Symmetrizing P(x) to q(wt(x)) ∈ [0,1] with q(0) ≤ 1/3 and q(1) ≥ 2/3 forces a derivative ≥ 1/3 in unit step, requiring T = Ω(√N)!',
            traceIds: ['d44t3-sym', 'd44t3-markov']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer 2-Query Phase-Oracle Circuit & Exact Degree-2 Amplitude Polynomial p_00(x) = (4 + 3(−1)^{x₁} + …)/10',
        scenarioDescription:
          'Trace a 2-query (T = 2) quantum query algorithm over a 4-bit black-box database x = (x₀, x₁, x₂, x₃) ∈ {0,1}⁴ evaluated at x = (0, 1, 0, 0) (so O_x = diag(1, −1, 1, 1)). Execute 4 sequential 4×4 unitary layers: (1) biased query-addressing prep R_y(3/5,4/5)⊗H, (2) Query 1 (O_x), (3) mixing unitary H⊗H, and (4) Query 2 (O_x), proving explicitly that the final amplitude on |00⟩ is an exact degree-2 multilinear polynomial in (−1)^{x_k} = 1 − 2x_k (yielding degree ≤ 4 Born probabilities)!',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle, \\qquad x = (0, 1, 0, 0) \\implies O_x = \\operatorname{diag}(1, -1, 1, 1)',
        taggedValues: [
          {
            id: 'd44t3-v1',
            symbol: 'x, R_y',
            latex: 'x = (x_0, x_1, x_2, x_3) = (0, 1, 0, 0), \\qquad R_y\\!\\left(2\\arccos\\tfrac{3}{5}\\right) = \\frac{1}{5}\\begin{pmatrix}3&-4\\\\4&3\\end{pmatrix}',
            valueDisplay: '4-bit black-box string with marked item at index |01⟩',
            tag: 'User-Defined',
            explanation: 'Non-uniform address distribution isolating polynomial interference across T = 2 queries.'
          },
          {
            id: 'd44t3-v2',
            symbol: 'O_x, H⊗H',
            latex: 'O_x = \\operatorname{diag}(1-2x_0, 1-2x_1, 1-2x_2, 1-2x_3), \\qquad T = 2\\text{ queries}',
            valueDisplay: 'Exact degree-1 diagonal phase oracle queried T = 2 times',
            tag: 'Constant',
            explanation: 'Canonical phase query oracle bounding amplitude degree to ≤ 2.'
          },
          {
            id: 'd44t3-v3',
            symbol: 'deg(P(x)), α_k(x)',
            latex: '\\deg(\\alpha_k(x)) \\le 2, \\quad \\deg(P(x)) \\le 4; \\quad P(|00\\rangle\\text{ or }|10\\rangle) = 0.64',
            valueDisplay: 'Exact degree-2 amplitude polynomial evaluating to ±2√2/5',
            tag: 'Formula-Defined',
            explanation: 'Symbolic evaluation matching exact Statevector outputs at x = (0,1,0,0).'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Initial Query Superposition U₀ = R_y(2θ) ⊗ H (Degree 0 in x)',
            gateName: 'R_y(3/5, 4/5) ⊗ H',
            matrixLatex:
              'U_0 = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 3 & 3 & -4 & -4 \\\\ 3 & -3 & -4 & 4 \\\\ 4 & 4 & 3 & 3 \\\\ 4 & -4 & 3 & -3 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_0|00\\rangle = \\frac{1}{5\\sqrt{2}}\\bigl(3|00\\rangle + 3|01\\rangle + 4|10\\rangle + 4|11\\rangle\\bigr)',
            substitutionStepsLatex: [
              '\\alpha_{k}^{(1)}(x) = \\text{const } \\implies \\deg(\\alpha_k^{(1)}) = 0'
            ],
            arithmeticBreakdown: [
              'Before any query to O_x, amplitudes have degree 0 (constants independent of x).'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 3 \\\\ 3 \\\\ 4 \\\\ 4 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{9 + 9 + 16 + 16}{50} = 1',
            traceTokens: [
              { tokenId: 'd44t3-l1-in', label: '|00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd44t3-l1-op', label: 'U₀ (deg 0)', latex: 'U_0', role: 'operator' },
              { tokenId: 'd44t3-l1-out', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — First Oracle Query O_x at x = (0, 1, 0, 0) (Degree ≤ 1 in x)',
            gateName: 'Query 1: O_x = diag(1, −1, 1, 1)',
            matrixLatex:
              'O_x = \\begin{pmatrix} 1-2x_0 & 0 & 0 & 0 \\\\ 0 & 1-2x_1 & 0 & 0 \\\\ 0 & 0 & 1-2x_2 & 0 \\\\ 0 & 0 & 0 & 1-2x_3 \\end{pmatrix} = \\operatorname{diag}(1,-1,1,1)',
            fullFormulaLatex:
              '|\\psi_2(x)\\rangle = O_x|\\psi_1\\rangle = \\frac{1}{5\\sqrt{2}}\\bigl(3(1-2x_0)|00\\rangle + 3(1-2x_1)|01\\rangle + 4(1-2x_2)|10\\rangle + 4(1-2x_3)|11\\rangle\\bigr)',
            substitutionStepsLatex: [
              '\\text{At } x=(0,1,0,0):\\; 1-2x_1 = -1,\\quad |\\psi_2\\rangle = \\frac{1}{5\\sqrt{2}}(3,\\; -3,\\; 4,\\; 4)^T'
            ],
            arithmeticBreakdown: [
              'Each amplitude α_k^{(2)}(x) is now an exact degree-1 linear polynomial in x_k!'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 3 \\\\ -3 \\\\ 4 \\\\ 4 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{9 + 9 + 16 + 16}{50} = 1',
            traceTokens: [
              { tokenId: 'd44t3-l2-in', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd44t3-l2-op', label: 'Query 1 (deg 1)', latex: 'O_x', role: 'operator' },
              { tokenId: 'd44t3-l2-out', label: '|ψ₂(x)⟩', latex: '|\\psi_2\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Fixed Mixing Unitary U₁ = H ⊗ H Combining Degree-1 Terms (Still Degree ≤ 1)',
            gateName: 'H ⊗ H (Mixing)',
            matrixLatex:
              'U_1 = H\\otimes H = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '\\alpha_{00}^{(3)}(x) = \\frac{3(1-2x_0) + 3(1-2x_1) + 4(1-2x_2) + 4(1-2x_3)}{10\\sqrt{2}}',
            substitutionStepsLatex: [
              'c_{00}^{(3)} = \\frac{3 - 3 + 4 + 4}{10\\sqrt{2}} = \\frac{8}{10\\sqrt{2}} = \\frac{2\\sqrt{2}}{5}, \\qquad c_{01}^{(3)} = \\frac{3 + 3 + 4 - 4}{10\\sqrt{2}} = \\frac{3\\sqrt{2}}{10}',
              'c_{10}^{(3)} = \\frac{3 - 3 - 4 - 4}{10\\sqrt{2}} = -\\frac{2\\sqrt{2}}{5}, \\qquad c_{11}^{(3)} = \\frac{3 + 3 - 4 + 4}{10\\sqrt{2}} = \\frac{3\\sqrt{2}}{10}'
            ],
            arithmeticBreakdown: [
              'Even though all 4 oracle variables now interact linearly inside every amplitude, the polynomial degree remains strictly ≤ 1!'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{10\\sqrt{2}}\\begin{pmatrix} 8 \\\\ 6 \\\\ -8 \\\\ 6 \\end{pmatrix} = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 4 \\\\ 3 \\\\ -4 \\\\ 3 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{16 + 9 + 16 + 9}{50} = 1',
            traceTokens: [
              { tokenId: 'd44t3-l3-in', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd44t3-l3-op', label: 'H⊗H (Mix)', latex: 'H\\otimes H', role: 'operator' },
              { tokenId: 'd44t3-l3-out', label: 'deg ≤ 1 Mix', latex: '|\\psi_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Second Oracle Query O_x Producing Degree-2 Amplitudes & Degree-4 Probabilities',
            gateName: 'Query 2: O_x (deg ≤ 2)',
            matrixLatex:
              'O_x = \\operatorname{diag}(1-2x_0,\\; 1-2x_1,\\; 1-2x_2,\\; 1-2x_3)',
            fullFormulaLatex:
              '\\alpha_{01}^{(4)}(x) = (1-2x_1)\\cdot\\frac{3(1-2x_0) - 3(1-2x_1) + 4(1-2x_2) - 4(1-2x_3)}{10\\sqrt{2}}',
            substitutionStepsLatex: [
              '\\text{At } x=(0,1,0,0):\\; \\alpha_{01}^{(4)} = (-1)\\cdot\\frac{3\\sqrt{2}}{10} = -\\frac{3\\sqrt{2}}{10} \\approx -0.424264',
              '\\alpha_{00}^{(4)} = \\frac{2\\sqrt{2}}{5} \\approx 0.565685,\\quad \\alpha_{10}^{(4)} = -\\frac{2\\sqrt{2}}{5} \\approx -0.565685,\\quad \\alpha_{11}^{(4)} = \\frac{3\\sqrt{2}}{10} \\approx 0.424264'
            ],
            arithmeticBreakdown: [
              'Multiplying by (1 − 2x_k) elevates every amplitude polynomial to exact degree 2 in x (and probabilities |α_k|² to degree ≤ 4 = 2T)!',
              'For N = 4 items, T = 2 suffices (deg 4 ≥ 1), whereas for general N items Markov’s inequality proves T ≥ Ω(√N) queries are mandatory!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 4 \\\\ -3 \\\\ -4 \\\\ 3 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{16 + 9 + 16 + 9}{50} = 1, \\qquad \\deg(\\alpha_k^{(4)}) = 2,\\; \\deg(P_k) \\le 4',
            traceTokens: [
              { tokenId: 'd44t3-l4-in', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd44t3-l4-op', label: 'Query 2 (deg 2)', latex: 'O_x', role: 'operator' },
              { tokenId: 'd44t3-l4-out', label: 'deg(P) ≤ 2T = 4', latex: '|\\psi_4\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\alpha_k^{(2)}(x) = \\sum_{j} c_{kj}(1-2x_j) \\quad (\\deg\\le 2) \\implies P_k(x) = |\\alpha_k|^2 \\quad (\\deg\\le 2T = 4)'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
Ry = np.array([[3/5, -4/5], [4/5, 3/5]], dtype=complex)

# 4-bit database x = (0, 1, 0, 0) -> phase oracle diag(1 - 2*x_k)
x = np.array([0, 1, 0, 0])
O_x = np.diag(1 - 2 * x).astype(complex)

sv = Statevector([1, 0, 0, 0])
for idx, op in enumerate([np.kron(Ry, H), O_x, np.kron(H, H), O_x], 1):
    sv = sv.evolve(Operator(op))
    print(f"Layer {idx}:", np.round(sv.data, 6))

# Symbolic check of degree-2 amplitude formula for |01> at x=(0,1,0,0):
a01_formula = (1 - 2*x[1]) * (3*(1-2*x[0]) - 3*(1-2*x[1]) + 4*(1-2*x[2]) - 4*(1-2*x[3])) / (10*np.sqrt(2))
print("Exact degree-2 polynomial match |diff|:", abs(sv.data[1] - a01_formula))`,
        expectedOutput: `Layer 1: [0.424264+0.j 0.424264+0.j 0.565685+0.j 0.565685+0.j]
Layer 2: [ 0.424264+0.j -0.424264+0.j  0.565685+0.j  0.565685+0.j]
Layer 3: [ 0.565685+0.j  0.424264+0.j -0.565685+0.j  0.424264+0.j]
Layer 4: [ 0.565685+0.j -0.424264+0.j -0.565685+0.j  0.424264+0.j]
Exact degree-2 polynomial match |diff|: 5.551115123125783e-17`
      },
      useCase: {
        title: 'Query Lower Bounds & Optimal Oracle Complexity Certification',
        libraryMapping:
          'Used theoretically alongside Qiskit Grover / AmplitudeEstimation circuit depth counters to certify that no black-box algorithm can beat Ω(√N) search queries.',
        algorithmicRole:
          'Maps unitary query circuits to low-degree multilinear polynomials so classical approximation theory yields sharp quantum lower bounds.',
        classicalAnalogy:
          'Analogous to Fourier degree and sensitivity lower bounds for classical Boolean decision trees.'
      },
      recap: [
        'In the query model, each oracle call O_x multiplies basis amplitude k by (1 − 2x_k), increasing polynomial degree in x by at most 1.',
        'After T quantum queries, every output amplitude has multilinear degree ≤ T and every acceptance probability has degree ≤ 2T.',
        'Symmetrizing over permutations reduces P(x) to a univariate polynomial bounded in [0, 1] on {0, …, N}.',
        'By Markov Brothers’ inequality, distinguishing x = 0 from wt(x) = 1 requires polynomial degree Ω(√N), proving Grover’s O(√N) algorithm is optimal.'
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 0.7854,
        defaultPhi: 0,
        defaultRadius: 0.5657,
        caption: 'Exact degree-2 multilinear query amplitude α_k(x) evaluated after T = 2 phase-oracle layers.'
      }
    },
    {
      id: 'd44-t4',
      dayNumber: 44,
      topicNumber: 4,
      title: 'Tensor Networks & Matrix Product States (MPS) Introduction',
      subtitle: 'Factoring 2^n amplitudes via rank-3 site tensors A^[k]_{i_k}, bond dimension χ & SVD truncation',
      definition: {
        intuition:
          'Storing an arbitrary n-qubit state requires 2^n complex amplitudes—impossible classically past ~50 qubits. Yet physical ground states and shallow circuits obey the Area Law of Entanglement, meaning information across any cut fits inside a small subspace! Matrix Product States (MPS) reshape the amplitude tensor C_{i₁…i_n} via sequential Singular Value Decompositions (SVD) into a 1D chain of small matrices A^{[k]}_{i_k} of bond dimension χ, compressing exponential 2^n storage down to just O(n χ²) parameters!',
        formalLatex:
          '|\\psi\\rangle = \\sum_{i_1,\\dots,i_n\\in\\{0,1\\}} \\operatorname{Tr}\\!\\left(A^{[1]}_{i_1} A^{[2]}_{i_2} \\cdots A^{[n]}_{i_n}\\right)|i_1\\dots i_n\\rangle, \\qquad S(\\rho_A) \\le \\log_2 \\chi',
        keyTerms: [
          {
            term: 'Site Tensor A^{[k]}_{i_k} & Bond Dimension χ',
            traceId: 'd44t4-chi',
            description: 'Each physical qubit k holds 2 matrices (for i_k = 0, 1) of size χ_{k−1}×χ_k multiplying across virtual bond indices.'
          },
          {
            term: 'SVD Bond Truncation & Schmidt Rank',
            traceId: 'd44t4-svd',
            description: 'Reshaping a bipartition into matrix C = U Σ V† exposes exact Schmidt weights σ_α; keeping the top χ values minimizes ‖|ψ⟩ − |ψ_χ⟩‖₂!'
          },
          {
            term: 'Area Law & Entanglement Entropy Bound',
            traceId: 'd44t4-area',
            description: 'Because rank(ρ_A) ≤ χ, a bond-dimension-χ MPS can hold at most S(ρ_A) ≤ log₂ χ bits of bipartite entanglement entropy.'
          },
          {
            term: 'Local Tensor Update Invariance',
            traceId: 'd44t4-local',
            description: 'Single-qubit gates U^{[1]} ⊗ U^{[2]} multiply site tensors locally without changing any bond singular values σ_α!'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Tensor Networks (MPS, PEPS, MERA) are both the gold-standard classical simulator for noisy/low-entanglement quantum hardware (powering Qiskit Aer matrix_product_state and DMRG in quantum chemistry) and the benchmark boundary defining where quantum processors genuinely surpass classical computation.',
        quantumDomains: [
          'DMRG 1D Quantum Ground-State Optimization',
          'TEBD Time Evolution & Qiskit Aer MPS Simulator',
          'Classical Simulation of Noisy Sycamore / Heron Circuits',
          'Entanglement Area Law vs. Volume-Law Quantum Advantage'
        ],
        coreIdentityLatex:
          'C_{i_1, i_2} = \\sum_{\\alpha=1}^{\\chi} U_{i_1,\\alpha}\\, \\sigma_\\alpha\\, V^\\dagger_{\\alpha, i_2}, \\qquad \\epsilon_{\\text{trunc}}^2 = \\sum_{\\alpha > \\chi} \\sigma_\\alpha^2'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\rho_A = \\operatorname{Tr}_B(|\\psi\\rangle\\langle\\psi|) = C C^\\dagger = U \\Sigma^2 U^\\dagger \\implies S(\\rho_A) = -\\sum_{\\alpha=1}^\\chi \\sigma_\\alpha^2 \\log_2(\\sigma_\\alpha^2)',
        steps: [
          {
            stepNumber: 1,
            title: 'Reshape Statevector Into Bipartition Matrix C = [c_{00} c_{01}; c_{10} c_{11}]',
            formulaLatex:
              '\\psi_{i_1 i_2} = (C)_{i_1, i_2} \\implies \\rho_A = C C^\\dagger,\\qquad \\det(\\rho_A) = \\sigma_1^2 \\sigma_2^2',
            explanation:
              'Viewing the 2-qubit amplitude vector as a 2×2 matrix immediately links MPS bond rank directly to matrix rank and Schmidt singular values.',
            traceIds: ['d44t4-svd']
          },
          {
            stepNumber: 2,
            title: 'Track Bond Growth Under 2-Qubit Entangling Gates vs. Local Invariance',
            formulaLatex:
              '\\text{Local }(U_A\\otimes U_B):\\; C \\mapsto U_A C U_B^T \\implies \\sigma_\\alpha\\text{ invariant!}',
            explanation:
              'Local unitaries act on open physical legs only, leaving every virtual bond singular value σ_α untouched; only 2-qubit gates alter bond dimension χ.',
            traceIds: ['d44t4-local', 'd44t4-chi']
          },
          {
            stepNumber: 3,
            title: 'Truncate Small Singular Values with Exact Eckart-Young Error',
            formulaLatex:
              '\\left\\| |\\psi\\rangle - |\\psi_{\\chi=1}\\rangle \\right\\|_2^2 = \\sigma_2^2, \\qquad F_{\\text{trunc}} = |\\langle\\psi|\\psi_{\\chi=1}\\rangle|^2 = \\sigma_1^2',
            explanation:
              'Discarding small singular value σ₂ = √0.02 compresses χ = 2 → χ = 1 while preserving exact overlap fidelity σ₁² = 98.00%!',
            traceIds: ['d44t4-svd', 'd44t4-area']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer 2-Site MPS Construction, χ=1 → χ=2 Bond Growth, Local Invariance & χ=1 SVD Truncation',
        scenarioDescription:
          'Follow the exact MPS bond dimension χ and Schmidt spectrum across 4 sequential 4×4 unitary layers starting from |00⟩: (1) product rotations R_y(3/5,4/5)⊗R_y(5/13,12/13) forming an exact χ = 1 MPS (S(ρ_A) = 0), (2) CNOT_{0→1} lifting bond dimension to χ = 2 with Schmidt eigenvalues λ = (0.8685, 0.1315), (3) local tensor contraction H⊗S preserving the EXACT same entanglement spectrum, and (4) closing CNOT_{0→1} compressing 98.0% of the weight into σ₁² = 49/50 = 0.98 so χ = 1 truncation loses only 2%!',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle \\iff C_0 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix} \\quad (\\chi = 1)',
        taggedValues: [
          {
            id: 'd44t4-v1',
            symbol: 'R_y(α), R_y(β)',
            latex: 'A^{[1]}_0 = \\frac{3}{5},\\; A^{[1]}_1 = \\frac{4}{5}, \\qquad A^{[2]}_0 = \\frac{5}{13},\\; A^{[2]}_1 = \\frac{12}{13}',
            valueDisplay: 'Initial rank-1 MPS site tensors on sites 1 & 2',
            tag: 'User-Defined',
            explanation: 'Non-symmetric product MPS amplitudes generating rich irrational/rational Schmidt spectra.'
          },
          {
            id: 'd44t4-v2',
            symbol: 'CNOT_{0→1}, H⊗S',
            latex: '\\text{CNOT}_{0\\to 1}\\text{ (bond entangler/disentangler)}, \\qquad H\\otimes S\\text{ (local gauge check)}',
            valueDisplay: '2-site bond gate vs. local physical-leg unitary',
            tag: 'Constant',
            explanation: 'Demonstrates bond growth (χ=1→2) and local unitary invariance of σ_α.'
          },
          {
            id: 'd44t4-v3',
            symbol: 'λ(L₂), λ(L₄)',
            latex: '\\lambda(L_2)=\\lambda(L_3)\\approx(0.8685, 0.1315),\\quad \\lambda(L_4)=\\left(\\frac{49}{50}, \\frac{1}{50}\\right)=(0.98, 0.02)',
            valueDisplay: 'Exact 0.98 vs. 0.02 SVD spectrum (S = 0.1414 bits)',
            tag: 'Formula-Defined',
            explanation: 'Exact analytical Schmidt eigenvalues proving 98% rank-1 MPS compressibility at Layer 4.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Rank-1 Product MPS Tensor Contraction R_y(α) ⊗ R_y(β) (χ = 1)',
            gateName: 'R_y(3/5,4/5) ⊗ R_y(5/13,12/13)',
            matrixLatex:
              'C_1 = \\begin{pmatrix} c_{00} & c_{01} \\\\ c_{10} & c_{11} \\end{pmatrix} = \\frac{1}{65}\\begin{pmatrix} 15 & 36 \\\\ 20 & 48 \\end{pmatrix} = \\begin{pmatrix} 3/5 \\\\ 4/5 \\end{pmatrix}\\begin{pmatrix} 5/13 & 12/13 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (R_y(\\alpha)\\otimes R_y(\\beta))|00\\rangle, \\qquad \\det(C_1) = \\frac{15\\cdot 48 - 36\\cdot 20}{65^2} = 0 \\implies \\chi = 1',
            substitutionStepsLatex: [
              '\\sigma_1^2 = 1.0000,\\quad \\sigma_2^2 = 0.0000 \\implies S(\\rho_A) = 0\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'Rank-1 outer product has zero determinant and exact bond dimension χ = 1.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{65}\\begin{pmatrix} 15 \\\\ 36 \\\\ 20 \\\\ 48 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_{A,1}^2) = 1.0000, \\qquad \\chi = 1',
            traceTokens: [
              { tokenId: 'd44t4-l1-in', label: '|00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd44t4-l1-op', label: 'Rank-1 MPS', latex: 'A^{[1]}A^{[2]}', role: 'operator' },
              { tokenId: 'd44t4-l1-out', label: 'χ = 1 (S=0)', latex: '\\chi=1', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Bond-Growing Entangler CNOT_{0→1} Raising Rank to χ = 2',
            gateName: 'CNOT_{0→1} (Bond Split)',
            matrixLatex:
              'C_2 = \\frac{1}{65}\\begin{pmatrix} 15 & 36 \\\\ 48 & 20 \\end{pmatrix}, \\qquad \\det(C_2) = \\frac{300 - 1728}{4225} = -\\frac{1428}{4225} \\neq 0',
            fullFormulaLatex:
              '\\rho_{A,2} = C_2 C_2^\\dagger = \\frac{1}{4225}\\begin{pmatrix} 1521 & 1440 \\\\ 1440 & 2704 \\end{pmatrix}, \\qquad \\lambda_{1,2} = \\frac{1 \\pm \\sqrt{1 - 4\\det(\\rho_{A,2})}}{2}',
            substitutionStepsLatex: [
              '\\det(\\rho_{A,2}) = |\\det C_2|^2 = \\left(\\frac{1428}{4225}\\right)^2 \\approx 0.114237',
              '\\lambda_1 \\approx 0.868462, \\qquad \\lambda_2 \\approx 0.131538, \\qquad S(\\rho_{A,2}) \\approx 0.561642\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'Swapping bottom-row columns creates a full-rank 2×2 matrix C₂ requiring bond dimension χ = 2 across the virtual bond.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{65}\\begin{pmatrix} 15 \\\\ 36 \\\\ 48 \\\\ 20 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\lambda_1 + \\lambda_2 = 0.868462 + 0.131538 = 1.000000, \\qquad \\chi = 2',
            traceTokens: [
              { tokenId: 'd44t4-l2-in', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd44t4-l2-op', label: 'CNOT_{0→1}', latex: '\\text{CNOT}_{0\\to 1}', role: 'operator' },
              { tokenId: 'd44t4-l2-out', label: 'χ = 2 (S=0.562)', latex: 'S=0.5616', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Local Site-Tensor Contraction H ⊗ S Preserving Exact Schmidt Spectrum',
            gateName: 'H ⊗ S (Local Legs)',
            matrixLatex:
              'C_3 = H\\, C_2\\, S^T = \\frac{1}{65\\sqrt{2}}\\begin{pmatrix} 63 & 56i \\\\ -33 & 16i \\end{pmatrix}',
            fullFormulaLatex:
              '\\rho_{A,3} = H\\, \\rho_{A,2}\\, H^\\dagger \\implies \\operatorname{spec}(\\rho_{A,3}) = \\operatorname{spec}(\\rho_{A,2})',
            substitutionStepsLatex: [
              'c_{00}^{(3)} = \\frac{63}{65\\sqrt{2}},\\quad c_{01}^{(3)} = \\frac{56i}{65\\sqrt{2}},\\quad c_{10}^{(3)} = -\\frac{33}{65\\sqrt{2}},\\quad c_{11}^{(3)} = \\frac{16i}{65\\sqrt{2}}',
              '\\lambda_{1,2}(\\rho_{A,3}) = (0.868462,\\; 0.131538)\\;\\text{— IDENTICAL to Layer 2!}'
            ],
            arithmeticBreakdown: [
              'Even though all 4 complex amplitudes changed dramatically, local unitaries U_A⊗U_B preserve every Schmidt eigenvalue and entropy S = 0.561642 bits identically!'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{65\\sqrt{2}}\\begin{pmatrix} 63 \\\\ 56i \\\\ -33 \\\\ 16i \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{spec}(\\rho_{A,3}) = (0.868462,\\; 0.131538), \\qquad S = 0.561642\\text{ bits}',
            traceTokens: [
              { tokenId: 'd44t4-l3-in', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd44t4-l3-op', label: 'H⊗S (Local)', latex: 'H\\otimes S', role: 'operator' },
              { tokenId: 'd44t4-l3-out', label: 'Spectrum Invariant', latex: 'S=0.5616', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Bond Compression CNOT_{0→1} Yielding Exact λ = (0.98, 0.02) SVD Spectrum',
            gateName: 'CNOT_{0→1} (Disentangler)',
            matrixLatex:
              'C_4 = \\frac{1}{65\\sqrt{2}}\\begin{pmatrix} 63 & 56i \\\\ 16i & -33 \\end{pmatrix}, \\qquad |\\det C_4| = \\frac{|63(-33) - (56i)(16i)|}{8450} = \\frac{|-2079 + 896|}{8450} = \\frac{1183}{8450} = \\frac{7}{50}',
            fullFormulaLatex:
              '\\det(\\rho_{A,4}) = \\left(\\frac{7}{50}\\right)^2 = \\frac{49}{2500}, \\qquad \\lambda_{1,2} = \\frac{1 \\pm \\sqrt{1 - 4\\cdot\\frac{49}{2500}}}{2} = \\frac{1 \\pm \\frac{48}{50}}{2}',
            substitutionStepsLatex: [
              '1 - \\frac{196}{2500} = \\frac{2304}{2500} = \\left(\\frac{48}{50}\\right)^2 \\implies \\lambda_1 = \\frac{49}{50} = 0.98,\\quad \\lambda_2 = \\frac{1}{50} = 0.02',
              'S(\\rho_{A,4}) = -0.98\\log_2(0.98) - 0.02\\log_2(0.02) \\approx 0.141441\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'Remarkable Pythagorean cancellation: 1183/8450 reduces cleanly to 7/50, and √(1 − 4(7/50)²) = 48/50 (7-24-25 triple scaled by 2)!',
              'Truncating the virtual bond back from χ = 2 to χ = 1 drops only λ₂ = 0.02, achieving 98.00% compressed state fidelity!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{65\\sqrt{2}}\\begin{pmatrix} 63 \\\\ 56i \\\\ 16i \\\\ -33 \\end{pmatrix}, \\qquad \\lambda = (0.98,\\; 0.02)',
            probabilityVerificationLatex:
              '\\lambda_1 + \\lambda_2 = 0.98 + 0.02 = 1.00, \\qquad F_{\\chi=1\\text{ trunc}} = 98.00\\%',
            traceTokens: [
              { tokenId: 'd44t4-l4-in', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd44t4-l4-op', label: 'CNOT + SVD', latex: '\\text{SVD}(C_4)', role: 'operator' },
              { tokenId: 'd44t4-l4-out', label: 'λ=(0.98, 0.02)', latex: '\\lambda=(0.98,0.02)', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '|\\det(C_4)| = \\frac{7}{50} \\implies \\lambda_{1,2}(\\rho_{A,4}) = \\left(\\frac{49}{50},\\; \\frac{1}{50}\\right) = (0.98,\\; 0.02), \\qquad S(\\rho_{A,4}) = 0.141441\\text{ bits}'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator, partial_trace, entropy) + NumPy SVD',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator, partial_trace, entropy

H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
S = np.diag([1.0, 1j])
CNOT01 = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)
Ry1 = np.array([[3/5, -4/5], [4/5, 3/5]], dtype=complex)
Ry2 = np.array([[5/13, -12/13], [12/13, 5/13]], dtype=complex)

sv = Statevector([1, 0, 0, 0])
for idx, op in enumerate([np.kron(Ry1, Ry2), CNOT01, np.kron(H, S), CNOT01], 1):
    sv = sv.evolve(Operator(op))
    C_mat = sv.data.reshape(2, 2)
    _, sigmas, _ = np.linalg.svd(C_mat)
    lam = np.round(sigmas**2, 6)
    S_vn = round(float(entropy(partial_trace(sv, [0]), base=2)), 6)
    print(f"Layer {idx} Schmidt^2={lam}, S(rho_A)={S_vn} bits")`,
        expectedOutput: `Layer 1 Schmidt^2=[1. 0.], S(rho_A)=0.0 bits
Layer 2 Schmidt^2=[0.868462 0.131538], S(rho_A)=0.561642 bits
Layer 3 Schmidt^2=[0.868462 0.131538], S(rho_A)=0.561642 bits
Layer 4 Schmidt^2=[0.98 0.02], S(rho_A)=0.141441 bits`
      },
      useCase: {
        title: 'Large-Scale Quantum Circuit Simulation via MPS & DMRG Quantum Chemistry',
        libraryMapping:
          'Qiskit Aer AerSimulator(method="matrix_product_state", matrix_product_state_max_bond_dimension=chi) and ITensor/TeNPy contract 100+ qubit circuits when entanglement stays low.',
        algorithmicRole:
          'Provides exact polynomial classical simulation whenever bipartite entanglement obeys area-law scaling S ≤ log₂(χ), while SVD truncation error directly quantifies lost fidelity.',
        classicalAnalogy:
          'Directly analogous to low-rank SVD tensor-train (TT) compression in modern neural networks and computational fluid dynamics.'
      },
      recap: [
        'Matrix Product States decompose an exponential 2^n statevector into O(n χ²) parameters via sequential SVD factorizations.',
        'The bond dimension χ bounds bipartite entanglement entropy strictly as S(ρ_A) ≤ log₂(χ).',
        'Single-qubit unitaries transform local site tensors A^{[k]} without altering any Schmidt singular values σ_α or entanglement entropy.',
        'SVD bond truncation minimizes L2 state error identically to discarding the smallest Schmidt eigenvalues (e.g., dropping λ₂ = 0.02 preserves 98.0% fidelity).'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.2838,
        defaultPhi: 1.5708,
        defaultRadius: 0.96,
        caption: 'MPS bond compression at Layer 4: Schmidt weight λ₁ = 0.98 vs. λ₂ = 0.02 yielding S(ρ_A) = 0.1414 bits.'
      }
    }
  ]
};
