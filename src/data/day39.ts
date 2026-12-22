import { DayModule } from '../types/syllabus';

export const day39Module: DayModule = {
  dayNumber: 39,
  phaseTitle: 'Phase 6: Advanced Quantum Computing Mathematics (Days 39–45)',
  dayTheme: 'Universal Gate Sets, Two-Level & Z-Y-Z Decompositions, Solovay-Kitaev & Circuit Identities',
  auditSummaryFromPrevDay:
    'Day 38 (Phase 5 Finale) verified 100% compliant: GF(4) reversible modular arithmetic, GL(2, F_2) 3-CNOT SWAP & Walsh-Hadamard, n-qubit Pauli/Clifford stabilizer conjugation, and Phase 5 Consolidation Capstone all passed with standalone 4-layer 2-qubit derivations, full value tagging, matching Qiskit Statevector outputs, and 4 recap checkpoints per topic.',
  topics: [
    {
      id: 'd39-t1',
      dayNumber: 39,
      topicNumber: 1,
      title: 'Universal Quantum Gate Sets & Two-Level Unitary Decompositions',
      subtitle: 'Factoring arbitrary d×d unitaries into Givens two-level matrices & Gray-code CNOT synthesis',
      definition: {
        intuition:
          'A gate set is universal if any n-qubit unitary matrix can be expressed (exactly or to arbitrary accuracy) as a finite circuit of gates from that set. The proof rests on two-level unitaries: every d×d unitary matrix U can be factored into at most d(d−1)/2 two-level matrices, each acting non-trivially on just two computational basis states like a single-qubit rotation embedded inside a 2^n-dimensional space.',
        formalLatex:
          'U = V_1^\\dagger V_2^\\dagger \\cdots V_K^\\dagger, \\quad K \\le \\binom{d}{2} = \\frac{d(d-1)}{2}, \\quad V_m = I_{\\setminus\\{j,k\\}} \\oplus \\tilde{U}_{2\\times 2}^{(j,k)}',
        keyTerms: [
          {
            term: 'Universal Gate Set',
            traceId: 'd39t1-universal',
            description: 'A finite or continuous set of elementary gates (e.g., {CNOT, H, T} or {CNOT, U(2)}) generating a dense or exact subgroup of U(2^n).'
          },
          {
            term: 'Two-Level Unitary V^(j,k)',
            traceId: 'd39t1-twolevel',
            description: 'A d×d unitary matrix equal to the identity on all basis states except a 2D subspace span{|j⟩, |k⟩}.'
          },
          {
            term: 'Givens Elimination',
            traceId: 'd39t1-givens',
            description: 'Systematic zeroing of off-diagonal column entries in U using 2×2 unitary rotations until U reduces to I.'
          },
          {
            term: 'Gray Code Routing',
            traceId: 'd39t1-gray',
            description: 'A sequence of bitstrings differing by 1 bit per step used to map non-adjacent states |j⟩, |k⟩ onto adjacent states via CNOTs.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Real quantum hardware executes only a handful of native 1-qubit microwave pulses and 1 native 2-qubit entangler (such as ECR, CZ, or CNOT). Two-level unitary decomposition guarantees mathematically that any theoretical 2^n×2^n quantum algorithm—from quantum chemistry unitaries to QFT—can be compiled onto that tiny native gate alphabet.',
        quantumDomains: [
          'Quantum Circuit Compilation & Unitary Synthesis',
          'Gray-Code Multi-Controlled Gate Routing',
          'Exact Universality of {CNOT, U(2)}',
          'Givens Rotation Fermionic & Optical Networks'
        ],
        coreIdentityLatex:
          'V^{(j,k)} \\begin{pmatrix} a \\\\ b \\end{pmatrix} = \\begin{pmatrix} \\sqrt{|a|^2+|b|^2} \\\\ 0 \\end{pmatrix}, \\quad V_K \\cdots V_2 V_1 U = I \\implies U = V_1^\\dagger V_2^\\dagger \\cdots V_K^\\dagger'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'U = \\prod_{m=1}^{K} V_m^{(j_m, k_m)}, \\qquad \\text{For } 2\\text{ qubits } (d=4):\\; K \\le \\binom{4}{2} = 6',
        steps: [
          {
            stepNumber: 1,
            title: 'Identify Two-Level Subspaces',
            formulaLatex:
              '\\mathcal{H}_2 = \\operatorname{span}\\{|00\\rangle,|01\\rangle,|10\\rangle,|11\\rangle\\}, \\quad \\binom{4}{2}=6\\text{ pairs}',
            explanation:
              'A 4×4 unitary has 6 distinct pairs of basis states. Each two-level unitary acts as a 2×2 unitary block on one pair {|j⟩, |k⟩} and as 1 on the remaining two diagonal entries.',
            traceIds: ['d39t1-twolevel']
          },
          {
            stepNumber: 2,
            title: 'Eliminate Column Entries via Givens Rotations',
            formulaLatex:
              '\\tilde{U}_{2\\times 2} = \\begin{pmatrix} \\frac{a^*}{r} & \\frac{b^*}{r} \\\\ \\frac{b}{r} & -\\frac{a}{r} \\end{pmatrix}, \\quad r = \\sqrt{|a|^2 + |b|^2}',
            explanation:
              'Multiplying on the left by successive two-level matrices zeroes subdiagonal entries column-by-column without disturbing previously zeroed columns, reducing U to I.',
            traceIds: ['d39t1-givens']
          },
          {
            stepNumber: 3,
            title: 'Compile Adjacent vs. Non-Adjacent Pairs with Gray Code',
            formulaLatex:
              '|00\\rangle \\xrightarrow{\\text{flip } q_1} |01\\rangle \\xrightarrow{\\text{flip } q_0} |11\\rangle',
            explanation:
              'When |j⟩ and |k⟩ differ in 1 bit (e.g., |10⟩ and |11⟩), V^(j,k) is directly a controlled-U gate. When they differ in 2 bits (|00⟩ and |11⟩), a Gray-code CNOT swaps |00⟩ to |01⟩, applies a controlled gate on {|01⟩, |11⟩}, and uncomputes.',
            traceIds: ['d39t1-gray', 'd39t1-universal']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Two-Level Unitary Synthesis of a 2-Qubit Entangled Target State',
        scenarioDescription:
          'Synthesize a 4×4 unitary U = V_4^(0,3) V_3^(2,3) V_2^(1,2) V_1^(0,1) acting on |ψ_0⟩ = |00⟩ by sequentially applying four distinct two-level unitaries—a real Givens rotation on {|00⟩,|01⟩}, a complex phase rotation on {|01⟩,|10⟩}, a controlled-Hadamard on {|10⟩,|11⟩}, and a Gray-code non-adjacent two-level mixer on {|00⟩,|11⟩}—verifying exact normalization at every layer.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd39t1-v1',
            symbol: 'θ₁',
            latex: '\\theta_1 = \\arccos(3/5)',
            valueDisplay: 'cos θ₁ = 3/5, sin θ₁ = 4/5',
            tag: 'User-Defined',
            explanation: 'Real Givens rotation angle on the {|00⟩, |01⟩} two-level subspace.'
          },
          {
            id: 'd39t1-v2',
            symbol: 'θ₂',
            latex: '\\theta_2 = \\pi/3',
            valueDisplay: 'cos(π/3) = 1/2, sin(π/3) = √3/2',
            tag: 'User-Defined',
            explanation: 'Complex two-level coupling angle on the {|01⟩, |10⟩} subspace.'
          },
          {
            id: 'd39t1-v3',
            symbol: '1/√2, i',
            latex: '\\frac{1}{\\sqrt{2}},\\; i = \\sqrt{-1}',
            valueDisplay: '0.707107, imaginary unit',
            tag: 'Constant',
            explanation: 'Standard Hadamard normalization factor and complex phase unit.'
          },
          {
            id: 'd39t1-v4',
            symbol: 'c₀₀(final)',
            latex: 'c_{00}^{(4)} = \\frac{3\\sqrt{2} + 2\\sqrt{3}}{10}',
            valueDisplay: '≈ 0.770674 (P₀₀ ≈ 0.5939)',
            tag: 'Formula-Defined',
            explanation: 'Interference amplitude of |00⟩ after the non-adjacent {|00⟩,|11⟩} two-level unitary V₄.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Real Two-Level Givens Rotation V₁^(0,1)',
            gateName: 'V₁^(0,1) on {|00⟩, |01⟩}',
            matrixLatex:
              'V_1^{(0,1)} = \\begin{pmatrix} \\frac{3}{5} & -\\frac{4}{5} & 0 & 0 \\\\ \\frac{4}{5} & \\frac{3}{5} & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = V_1^{(0,1)} |\\psi_0\\rangle = \\sum_{k=0}^{3} \\left(V_1^{(0,1)}\\right)_{jk} c_k^{(0)} |j\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(1)} = \\frac{3}{5}(1) + \\left(-\\frac{4}{5}\\right)(0) + 0 + 0 = \\frac{3}{5}',
              'c_{01}^{(1)} = \\frac{4}{5}(1) + \\frac{3}{5}(0) + 0 + 0 = \\frac{4}{5}',
              'c_{10}^{(1)} = 1(0) = 0, \\quad c_{11}^{(1)} = 1(0) = 0'
            ],
            arithmeticBreakdown: [
              'Subspace {|00⟩, |01⟩} receives the 2×2 real orthogonal block [[3/5, −4/5], [4/5, 3/5]].',
              'Subspace {|10⟩, |11⟩} is untouched because the lower-right 2×2 block is I₂.',
              'Resulting amplitudes: [3/5, 4/5, 0, 0]ᵀ = [0.6, 0.8, 0, 0]ᵀ.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{pmatrix} \\frac{3}{5} \\\\ \\frac{4}{5} \\\\ 0 \\\\ 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\sum |c_j^{(1)}|^2 = \\left(\\frac{3}{5}\\right)^2 + \\left(\\frac{4}{5}\\right)^2 = \\frac{9}{25} + \\frac{16}{25} = 1',
            traceTokens: [
              { tokenId: 'd39t1-l1-in', label: '|ψ₀⟩=|00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd39t1-l1-op', label: 'V₁^(0,1)', latex: 'V_1^{(0,1)}', role: 'operator' },
              { tokenId: 'd39t1-l1-out', label: '|ψ₁⟩', latex: '\\frac{3}{5}|00\\rangle+\\frac{4}{5}|01\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Complex Two-Level Rotation V₂^(1,2)',
            gateName: 'V₂^(1,2) on {|01⟩, |10⟩}',
            matrixLatex:
              'V_2^{(1,2)} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & \\frac{1}{2} & \\frac{i\\sqrt{3}}{2} & 0 \\\\ 0 & \\frac{i\\sqrt{3}}{2} & \\frac{1}{2} & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = V_2^{(1,2)} |\\psi_1\\rangle = \\sum_{k=0}^{3} \\left(V_2^{(1,2)}\\right)_{jk} c_k^{(1)} |j\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(2)} = 1 \\cdot \\frac{3}{5} = \\frac{3}{5}',
              'c_{01}^{(2)} = \\frac{1}{2} \\cdot \\frac{4}{5} + \\frac{i\\sqrt{3}}{2} \\cdot 0 = \\frac{2}{5}',
              'c_{10}^{(2)} = \\frac{i\\sqrt{3}}{2} \\cdot \\frac{4}{5} + \\frac{1}{2} \\cdot 0 = \\frac{2\\sqrt{3}}{5}i',
              'c_{11}^{(2)} = 1 \\cdot 0 = 0'
            ],
            arithmeticBreakdown: [
              'Verify 2×2 block unitarity: (1/2)² + |i√3/2|² = 1/4 + 3/4 = 1; off-diagonal inner product = (1/2)(−i√3/2) + (i√3/2)(1/2) = 0.',
              'Amplitude 4/5 on |01⟩ splits into (1/2)(4/5) = 2/5 on |01⟩ and (i√3/2)(4/5) = (2√3/5)i on |10⟩.',
              'Notice |01⟩ and |10⟩ differ in 2 bits (Hamming distance 2), so physically compiling V₂^(1,2) uses a Gray-code CNOT pair.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{pmatrix} \\frac{3}{5} \\\\ \\frac{2}{5} \\\\ \\frac{2\\sqrt{3}}{5}i \\\\ 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\sum |c_j^{(2)}|^2 = \\frac{9}{25} + \\frac{4}{25} + \\frac{12}{25} + 0 = \\frac{25}{25} = 1',
            traceTokens: [
              { tokenId: 'd39t1-l2-in', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd39t1-l2-op', label: 'V₂^(1,2)', latex: 'V_2^{(1,2)}', role: 'operator' },
              { tokenId: 'd39t1-l2-out', label: '|ψ₂⟩', latex: 'c_{10}^{(2)}=\\frac{2\\sqrt{3}}{5}i', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Adjacent Two-Level Controlled-Hadamard V₃^(2,3)',
            gateName: 'V₃^(2,3) = CH on {|10⟩, |11⟩}',
            matrixLatex:
              'V_3^{(2,3)} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} \\\\ 0 & 0 & \\frac{1}{\\sqrt{2}} & -\\frac{1}{\\sqrt{2}} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = V_3^{(2,3)} |\\psi_2\\rangle = \\sum_{k=0}^{3} \\left(V_3^{(2,3)}\\right)_{jk} c_k^{(2)} |j\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(3)} = \\frac{3}{5}, \\quad c_{01}^{(3)} = \\frac{2}{5}',
              'c_{10}^{(3)} = \\frac{1}{\\sqrt{2}}\\left(\\frac{2\\sqrt{3}}{5}i\\right) + \\frac{1}{\\sqrt{2}}(0) = \\frac{\\sqrt{6}}{5}i',
              'c_{11}^{(3)} = \\frac{1}{\\sqrt{2}}\\left(\\frac{2\\sqrt{3}}{5}i\\right) - \\frac{1}{\\sqrt{2}}(0) = \\frac{\\sqrt{6}}{5}i'
            ],
            arithmeticBreakdown: [
              'Compute (1/√2)·(2√3/5)i = (2/√2)·(√3/5)i = (√2·√3/5)i = (√6/5)i ≈ 0.489898i.',
              'Because |10⟩ and |11⟩ share control bit q₀ = 1 and differ only in q₁, V₃^(2,3) is natively a Controlled-Hadamard gate.',
              'Probability on |10⟩ (12/25) splits evenly into 6/25 on |10⟩ and 6/25 on |11⟩.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{pmatrix} \\frac{3}{5} \\\\ \\frac{2}{5} \\\\ \\frac{\\sqrt{6}}{5}i \\\\ \\frac{\\sqrt{6}}{5}i \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\sum |c_j^{(3)}|^2 = \\frac{9}{25} + \\frac{4}{25} + \\frac{6}{25} + \\frac{6}{25} = \\frac{25}{25} = 1',
            traceTokens: [
              { tokenId: 'd39t1-l3-in', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd39t1-l3-op', label: 'V₃^(2,3)=CH', latex: 'V_3^{(2,3)}', role: 'operator' },
              { tokenId: 'd39t1-l3-out', label: '|ψ₃⟩', latex: 'c_{11}^{(3)}=\\frac{\\sqrt{6}}{5}i', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Non-Adjacent Gray-Code Two-Level Mixer V₄^(0,3)',
            gateName: 'V₄^(0,3) on {|00⟩, |11⟩}',
            matrixLatex:
              'V_4^{(0,3)} = \\begin{pmatrix} \\frac{1}{\\sqrt{2}} & 0 & 0 & -\\frac{i}{\\sqrt{2}} \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ -\\frac{i}{\\sqrt{2}} & 0 & 0 & \\frac{1}{\\sqrt{2}} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = V_4^{(0,3)} |\\psi_3\\rangle = \\sum_{k=0}^{3} \\left(V_4^{(0,3)}\\right)_{jk} c_k^{(3)} |j\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(4)} = \\frac{1}{\\sqrt{2}}\\left(\\frac{3}{5}\\right) + \\left(-\\frac{i}{\\sqrt{2}}\\right)\\left(\\frac{\\sqrt{6}}{5}i\\right) = \\frac{3}{5\\sqrt{2}} + \\frac{\\sqrt{3}}{5} = \\frac{3\\sqrt{2} + 2\\sqrt{3}}{10}',
              'c_{01}^{(4)} = \\frac{2}{5}, \\quad c_{10}^{(4)} = \\frac{\\sqrt{6}}{5}i',
              'c_{11}^{(4)} = \\left(-\\frac{i}{\\sqrt{2}}\\right)\\left(\\frac{3}{5}\\right) + \\frac{1}{\\sqrt{2}}\\left(\\frac{\\sqrt{6}}{5}i\\right) = \\left(\\frac{\\sqrt{3}}{5} - \\frac{3}{5\\sqrt{2}}\\right)i = \\frac{2\\sqrt{3} - 3\\sqrt{2}}{10}i'
            ],
            arithmeticBreakdown: [
              'Use (−i)·(i) = +1 and √6 / √2 = √3 to simplify (−i/√2)(√6 i / 5) = +√3/5 = 2√3/10.',
              'Constructive interference on |00⟩: (3√2 + 2√3)/10 ≈ (4.242641 + 3.464102)/10 = 0.770674 ⇒ P(00) ≈ 0.593939.',
              'Destructive interference on |11⟩: (2√3 − 3√2)i/10 ≈ −0.077854i ⇒ P(11) ≈ 0.006061.',
              'Cross-term cancellation: |c₀₀|² + |c₁₁|² = (30 + 12√6 + 30 − 12√6)/100 = 60/100 = 0.60 exactly!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{pmatrix} \\frac{3\\sqrt{2}+2\\sqrt{3}}{10} \\\\ \\frac{2}{5} \\\\ \\frac{\\sqrt{6}}{5}i \\\\ \\frac{2\\sqrt{3}-3\\sqrt{2}}{10}i \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{30+12\\sqrt{6}}{100} + \\frac{16}{100} + \\frac{24}{100} + \\frac{30-12\\sqrt{6}}{100} = \\frac{100}{100} = 1',
            traceTokens: [
              { tokenId: 'd39t1-l4-in', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd39t1-l4-op', label: 'V₄^(0,3)', latex: 'V_4^{(0,3)}', role: 'operator' },
              { tokenId: 'd39t1-l4-out', label: '|ψ₄⟩', latex: 'c_{00}^{(4)}=\\frac{3\\sqrt{2}+2\\sqrt{3}}{10}', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'U = V_4^{(0,3)} V_3^{(2,3)} V_2^{(1,2)} V_1^{(0,1)} \\in U(4), \\quad P(00) \\approx 59.39\\%,\\; P(01)=16\\%,\\; P(10)=24\\%,\\; P(11) \\approx 0.61\\%'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

# Define the 4 two-level 4x4 unitaries (big-endian basis |00>, |01>, |10>, |11>)
V1 = np.array([
    [3/5, -4/5, 0, 0],
    [4/5,  3/5, 0, 0],
    [0,    0,   1, 0],
    [0,    0,   0, 1]
], dtype=complex)

V2 = np.array([
    [1, 0,            0,            0],
    [0, 0.5,          1j*np.sqrt(3)/2, 0],
    [0, 1j*np.sqrt(3)/2, 0.5,       0],
    [0, 0,            0,            1]
], dtype=complex)

V3 = np.array([
    [1, 0, 0,           0],
    [0, 1, 0,           0],
    [0, 0, 1/np.sqrt(2),  1/np.sqrt(2)],
    [0, 0, 1/np.sqrt(2), -1/np.sqrt(2)]
], dtype=complex)

V4 = np.array([
    [1/np.sqrt(2),    0, 0, -1j/np.sqrt(2)],
    [0,               1, 0,  0],
    [0,               0, 1,  0],
    [-1j/np.sqrt(2),  0, 0,  1/np.sqrt(2)]
], dtype=complex)

sv = Statevector([1, 0, 0, 0])
for idx, V in enumerate([V1, V2, V3, V4], 1):
    sv = sv.evolve(Operator(V))
    print(f"Layer {idx} state:", np.round(sv.data, 6))

probs = np.abs(sv.data) ** 2
print("Final probabilities:", np.round(probs, 6))
print("Norm sum:", np.round(np.sum(probs), 12))`,
        expectedOutput: `Layer 1 state: [0.6+0.j 0.8+0.j 0. +0.j 0. +0.j]
Layer 2 state: [0.6+0.j       0.4+0.j       0. +0.69282j  0. +0.j      ]
Layer 3 state: [0.6+0.j       0.4+0.j       0. +0.489898j 0. +0.489898j]
Layer 4 state: [0.770674+0.j       0.4     +0.j       0.      +0.489898j 0.      -0.077854j]
Final probabilities: [0.593939 0.16     0.24     0.006061]
Norm sum: 1.0`
      },
      useCase: {
        title: 'Quantum Compiler Unitary Synthesis (Qiskit & Cirq)',
        libraryMapping:
          'Qiskit qiskit.synthesis.TwoQubitBasisDecomposer / QuantumCircuit.unitary and Cirq cirq.two_qubit_matrix_to_operations decompose arbitrary 4×4 and 2^n×2^n unitaries into two-level/KAK elementary gates.',
        algorithmicRole:
          'Converts high-level matrix operators from quantum chemistry, linear solvers, and custom oracles into executable 1- and 2-qubit hardware gates.',
        classicalAnalogy:
          'Analogous to compiling an arbitrary high-level mathematical expression down to a CPU’s minimal RISC instruction set (like NAND/ADD/MOV) via elementary Givens/QR factorization.'
      },
      recap: [
        'Every d×d unitary matrix factors into at most d(d−1)/2 two-level unitaries via column-by-column Givens elimination.',
        'Each two-level unitary acts non-trivially on just two basis states {|j⟩, |k⟩} and acts as the identity on the remaining d−2 states.',
        'Gray codes map non-adjacent basis pairs (Hamming distance > 1) onto adjacent pairs using CNOT cascades so any two-level gate compiles to CNOT + single-qubit gates.',
        'Combining two-level synthesis with single-qubit universality establishes that {CNOT, H, T} is universal for all quantum computation.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.9273,
        defaultPhi: 1.0472,
        defaultRadius: 1,
        caption: 'Bloch sphere representation of the two-level Givens rotation subspace angles (θ₁ = arccos(3/5), θ₂ = π/3).'
      }
    },
    {
      id: 'd39-t2',
      dayNumber: 39,
      topicNumber: 2,
      title: 'Z-Y-Z Euler Decomposition of SU(2) & Controlled-U Constructions',
      subtitle: 'Barenco–Bennett–Cleve ABC = I factorization compiling any controlled-U from 2 CNOTs',
      definition: {
        intuition:
          'Every single-qubit gate U ∈ U(2) can be written as a global phase times three axis-aligned Bloch rotations: R_z(δ), then R_y(γ), then R_z(β). From those three Euler angles, we can factor U = e^(iα) A X B X C with A B C = I, which lets us build a controlled-U gate for ANY single-qubit unitary using only two CNOTs, three single-qubit gates, and one phase gate on the control qubit.',
        formalLatex:
          'U = e^{i\\alpha} R_z(\\beta) R_y(\\gamma) R_z(\\delta) = e^{i\\alpha} A X B X C, \\quad ABC = I',
        keyTerms: [
          {
            term: 'Z-Y-Z Euler Angles (β, γ, δ)',
            traceId: 'd39t2-euler',
            description: 'Three real rotation angles parameterizing any SU(2) element via R_z(β)R_y(γ)R_z(δ).'
          },
          {
            term: 'Global Phase Kickback α',
            traceId: 'd39t2-alpha',
            description: 'Unobservable for a standalone U, but becomes a measurable relative phase P(α)=diag(1, e^(iα)) on the control qubit inside Controlled-U.'
          },
          {
            term: 'ABC = I Factorization',
            traceId: 'd39t2-abc',
            description: 'A = R_z(β)R_y(γ/2), B = R_y(−γ/2)R_z(−(δ+β)/2), C = R_z((δ−β)/2), canceling to I when control = |0⟩.'
          },
          {
            term: 'Pauli-X Conjugation Flip',
            traceId: 'd39t2-xflip',
            description: 'X R_y(θ) X = R_y(−θ) and X R_z(φ) X = R_z(−φ), turning B into R_y(+γ/2)R_z(+(δ+β)/2) when control = |1⟩.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Quantum Phase Estimation, Shor’s algorithm, and HHL all require controlled powers C(U^(2^k)) of arbitrary unitaries. The Z-Y-Z Euler + ABC = I theorem guarantees that any 1-qubit controlled-U costs at most 2 CNOT gates—never needing a custom native hardware interaction for each new gate.',
        quantumDomains: [
          'Controlled-Unitary Circuit Synthesis (Barenco et al.)',
          'Single-Qubit Pulse Calibration (Virtual-Z + √X)',
          'Quantum Phase Estimation & Controlled-Phase Rotations',
          'Exact 2-CNOT Compilation Bounds'
        ],
        coreIdentityLatex:
          '\\text{C}(U) = \\bigl(P(\\alpha)\\otimes A\\bigr)\\cdot\\text{CNOT}\\cdot(I\\otimes B)\\cdot\\text{CNOT}\\cdot(I\\otimes C)'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'A = R_z(\\beta)R_y\\!\\left(\\tfrac{\\gamma}{2}\\right),\\; B = R_y\\!\\left(-\\tfrac{\\gamma}{2}\\right)R_z\\!\\left(-\\tfrac{\\delta+\\beta}{2}\\right),\\; C = R_z\\!\\left(\\tfrac{\\delta-\\beta}{2}\\right)',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Control = |0⟩ Branch Cancellation (ABC = I)',
            formulaLatex:
              'ABC = R_z(\\beta) R_y\\!\\left(\\tfrac{\\gamma}{2}\\right) R_y\\!\\left(-\\tfrac{\\gamma}{2}\\right) R_z\\!\\left(-\\tfrac{\\delta+\\beta}{2}\\right) R_z\\!\\left(\\tfrac{\\delta-\\beta}{2}\\right) = R_z(\\beta) R_z(-\\beta) = I',
            explanation:
              'When the control qubit is |0⟩, neither CNOT fires and P(α) applies 1, so the target experiences C then B then A, which multiplies to the identity I.',
            traceIds: ['d39t2-abc', 'd39t2-euler']
          },
          {
            stepNumber: 2,
            title: 'Verify Control = |1⟩ Branch Synthesis (e^(iα) A X B X C = U)',
            formulaLatex:
              'X B X = R_y\\!\\left(\\tfrac{\\gamma}{2}\\right) R_z\\!\\left(\\tfrac{\\delta+\\beta}{2}\\right) \\implies A X B X C = R_z(\\beta) R_y(\\gamma) R_z(\\delta)',
            explanation:
              'When the control qubit is |1⟩, both CNOTs apply X to the target, conjugating B into X B X and flipping both rotation signs so angles add to γ and δ.',
            traceIds: ['d39t2-xflip', 'd39t2-euler']
          },
          {
            stepNumber: 3,
            title: 'Restore Global Phase α on Control Qubit',
            formulaLatex:
              'P(\\alpha)|1\\rangle \\otimes (A X B X C)|\\phi\\rangle = e^{i\\alpha}|1\\rangle \\otimes (e^{-i\\alpha}U)|\\phi\\rangle = |1\\rangle \\otimes U|\\phi\\rangle',
            explanation:
              'Applying P(α) = diag(1, e^(iα)) to the control qubit attaches the missing scalar e^(iα) exclusively to the |1⟩ branch, completing exact C(U).',
            traceIds: ['d39t2-alpha']
          }
        ]
      },
      workedExample: {
        problemTitle: 'Exact 4-Layer ABC = I Synthesis of Controlled-U with Global Phase e^(iπ/4)',
        scenarioDescription:
          'Synthesize Controlled-U for target gate U = e^(iπ/4) R_z(π) R_y(π) R_z(0) = ((−1+i)/√2) X using A = R_z(π)R_y(π/2), B = R_y(−π/2)R_z(−π/2), C = R_z(−π/2), and P(π/4). Evolve |ψ₀⟩ = (3/5)|00⟩ + (4/5)|11⟩ across 4 sequential 4×4 circuit layers to verify both the |0⟩ identity branch and the |1⟩ phase-shifted target branch.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\frac{3}{5}|00\\rangle + \\frac{4}{5}|11\\rangle = \\begin{pmatrix} 3/5 \\\\ 0 \\\\ 0 \\\\ 4/5 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd39t2-v1',
            symbol: '(α, β, γ, δ)',
            latex: '\\alpha = \\frac{\\pi}{4},\\; \\beta = \\pi,\\; \\gamma = \\pi,\\; \\delta = 0',
            valueDisplay: 'Euler parameters of U = ((−1+i)/√2)X',
            tag: 'User-Defined',
            explanation: 'Chosen Z-Y-Z Euler angles and global phase defining the target single-qubit unitary U.'
          },
          {
            id: 'd39t2-v2',
            symbol: 'c₀₀, c₁₁',
            latex: 'c_{00}^{(0)} = \\frac{3}{5},\\; c_{11}^{(0)} = \\frac{4}{5}',
            valueDisplay: '0.6 and 0.8',
            tag: 'User-Defined',
            explanation: 'Initial 2-qubit entangled amplitudes testing both control=|0⟩ and control=|1⟩ simultaneously.'
          },
          {
            id: 'd39t2-v3',
            symbol: 'e^(±iπ/4)',
            latex: 'e^{\\pm i\\pi/4} = \\frac{1 \\pm i}{\\sqrt{2}}',
            valueDisplay: '0.707107 ± 0.707107i',
            tag: 'Constant',
            explanation: 'Exact unit-circle phase factors appearing in R_z(−π/2) and P(π/4).'
          },
          {
            id: 'd39t2-v4',
            symbol: 'A, B, C',
            latex: 'A=\\frac{1}{\\sqrt{2}}\\begin{pmatrix}-i&i\\\\i&i\\end{pmatrix},\\; B=\\frac{1}{2}\\begin{pmatrix}1+i&1-i\\\\-1-i&1-i\\end{pmatrix},\\; C=\\frac{1}{\\sqrt{2}}\\begin{pmatrix}1+i&0\\\\0&1-i\\end{pmatrix}',
            valueDisplay: 'ABC = I, e^(iπ/4)AXBXC = U',
            tag: 'Formula-Defined',
            explanation: 'Computed Barenco decomposition factors derived directly from (β, γ, δ).'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Target Gate C Followed by First CNOT: L₁ = CNOT(I ⊗ C)',
            gateName: 'CNOT · (I ⊗ R_z(−π/2))',
            matrixLatex:
              'L_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1+i & 0 & 0 & 0 \\\\ 0 & 1-i & 0 & 0 \\\\ 0 & 0 & 0 & 1-i \\\\ 0 & 0 & 1+i & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = \\text{CNOT}(I \\otimes C)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '(I\\otimes C)\\left(\\frac{3}{5}|00\\rangle + \\frac{4}{5}|11\\rangle\\right) = \\frac{3(1+i)}{5\\sqrt{2}}|00\\rangle + \\frac{4(1-i)}{5\\sqrt{2}}|11\\rangle',
              '\\text{CNOT}: |00\\rangle \\mapsto |00\\rangle,\\quad |11\\rangle \\mapsto |10\\rangle',
              '|\\psi_1\\rangle = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 3(1+i) \\\\ 0 \\\\ 4(1-i) \\\\ 0 \\end{pmatrix}'
            ],
            arithmeticBreakdown: [
              'C = R_z(−π/2) = diag(e^(+iπ/4), e^(−iπ/4)) = (1/√2)·diag(1+i, 1−i).',
              'On |00⟩, C multiplies by (1+i)/√2 and CNOT leaves it in |00⟩.',
              'On |11⟩, C multiplies by (1−i)/√2 and CNOT flips target 1→0, moving amplitude to |10⟩.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 3+3i \\\\ 0 \\\\ 4-4i \\\\ 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{9|1+i|^2 + 16|1-i|^2}{50} = \\frac{9(2) + 16(2)}{50} = \\frac{50}{50} = 1',
            traceTokens: [
              { tokenId: 'd39t2-l1-in', label: '|ψ₀⟩', latex: '\\frac{3}{5}|00\\rangle+\\frac{4}{5}|11\\rangle', role: 'input' },
              { tokenId: 'd39t2-l1-op', label: 'CNOT(I⊗C)', latex: 'L_1', role: 'operator' },
              { tokenId: 'd39t2-l1-out', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Apply Intermediate Target Rotation B: L₂ = I ⊗ B',
            gateName: 'I ⊗ R_y(−π/2)R_z(−π/2)',
            matrixLatex:
              'L_2 = I \\otimes B = \\frac{1}{2}\\begin{pmatrix} 1+i & 1-i & 0 & 0 \\\\ -1-i & 1-i & 0 & 0 \\\\ 0 & 0 & 1+i & 1-i \\\\ 0 & 0 & -1-i & 1-i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (I \\otimes B)|\\psi_1\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(2)} = \\frac{1+i}{2}\\cdot\\frac{3(1+i)}{5\\sqrt{2}} = \\frac{3(2i)}{10\\sqrt{2}} = \\frac{3i}{5\\sqrt{2}}, \\quad c_{01}^{(2)} = \\frac{-(1+i)}{2}\\cdot\\frac{3(1+i)}{5\\sqrt{2}} = -\\frac{3i}{5\\sqrt{2}}',
              'c_{10}^{(2)} = \\frac{1+i}{2}\\cdot\\frac{4(1-i)}{5\\sqrt{2}} = \\frac{4(2)}{10\\sqrt{2}} = \\frac{4}{5\\sqrt{2}}, \\quad c_{11}^{(2)} = \\frac{-(1+i)}{2}\\cdot\\frac{4(1-i)}{5\\sqrt{2}} = -\\frac{4}{5\\sqrt{2}}'
            ],
            arithmeticBreakdown: [
              'Key complex identities used: (1+i)² = 1 + 2i − 1 = 2i, and (1+i)(1−i) = 1 − i² = 2.',
              'Control-|0⟩ block maps (3(1+i)/(5√2), 0)ᵀ to (3i/(5√2), −3i/(5√2))ᵀ.',
              'Control-|1⟩ block maps (4(1−i)/(5√2), 0)ᵀ to (4/(5√2), −4/(5√2))ᵀ.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 3i \\\\ -3i \\\\ 4 \\\\ -4 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{|3i|^2 + |-3i|^2 + 4^2 + (-4)^2}{50} = \\frac{9 + 9 + 16 + 16}{50} = 1',
            traceTokens: [
              { tokenId: 'd39t2-l2-in', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd39t2-l2-op', label: 'I⊗B', latex: 'I\\otimes B', role: 'operator' },
              { tokenId: 'd39t2-l2-out', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Second CNOT Completing X B X Conjugation: L₃ = CNOT',
            gateName: 'CNOT_{0→1}',
            matrixLatex:
              'L_3 = \\text{CNOT}_{0\\to 1} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = \\text{CNOT}_{0\\to 1}|\\psi_2\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(3)} = c_{00}^{(2)} = \\frac{3i}{5\\sqrt{2}}, \\quad c_{01}^{(3)} = c_{01}^{(2)} = -\\frac{3i}{5\\sqrt{2}}',
              'c_{10}^{(3)} = c_{11}^{(2)} = -\\frac{4}{5\\sqrt{2}}, \\quad c_{11}^{(3)} = c_{10}^{(2)} = \\frac{4}{5\\sqrt{2}}'
            ],
            arithmeticBreakdown: [
              'Rows 0 and 1 (control = |0⟩) remain completely unchanged.',
              'Rows 2 and 3 (control = |1⟩) swap: (+4, −4)ᵀ becomes (−4, +4)ᵀ, flipping the sign of the target |−⟩ state.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 3i \\\\ -3i \\\\ -4 \\\\ 4 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{9 + 9 + 16 + 16}{50} = \\frac{50}{50} = 1',
            traceTokens: [
              { tokenId: 'd39t2-l3-in', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd39t2-l3-op', label: 'CNOT', latex: '\\text{CNOT}_{0\\to 1}', role: 'operator' },
              { tokenId: 'd39t2-l3-out', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Final Gate A and Control Phase Kickback: L₄ = P(π/4) ⊗ A',
            gateName: 'P(π/4) ⊗ R_z(π)R_y(π/2)',
            matrixLatex:
              'L_4 = P\\!\\left(\\tfrac{\\pi}{4}\\right)\\otimes A = \\begin{pmatrix} -\\frac{i}{\\sqrt{2}} & \\frac{i}{\\sqrt{2}} & 0 & 0 \\\\ \\frac{i}{\\sqrt{2}} & \\frac{i}{\\sqrt{2}} & 0 & 0 \\\\ 0 & 0 & \\frac{1-i}{2} & \\frac{-1+i}{2} \\\\ 0 & 0 & \\frac{-1+i}{2} & \\frac{-1+i}{2} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = \\left(P\\!\\left(\\tfrac{\\pi}{4}\\right) \\otimes A\\right)|\\psi_3\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(4)} = \\frac{1}{10}\\bigl[(-i)(3i) + i(-3i)\\bigr] = \\frac{3+3}{10} = \\frac{3}{5}, \\quad c_{01}^{(4)} = \\frac{1}{10}\\bigl[i(3i) + i(-3i)\\bigr] = \\frac{-3+3}{10} = 0',
              'A\\begin{pmatrix}-4/(5\\sqrt{2}) \\\\ 4/(5\\sqrt{2})\\end{pmatrix} = \\frac{1}{10}\\begin{pmatrix}(-i)(-4)+i(4) \\\\ i(-4)+i(4)\\end{pmatrix} = \\begin{pmatrix}\\frac{4i}{5} \\\\ 0\\end{pmatrix}',
              'c_{10}^{(4)} = e^{i\\pi/4}\\left(\\frac{4i}{5}\\right) = \\frac{1+i}{\\sqrt{2}}\\cdot\\frac{4i}{5} = \\frac{4(-1+i)}{5\\sqrt{2}}, \\quad c_{11}^{(4)} = 0'
            ],
            arithmeticBreakdown: [
              'Control-|0⟩ block collapses to (3/5)|00⟩ + 0|01⟩, proving ABC = I left |00⟩ untouched!',
              'Control-|1⟩ block applies U = ((−1+i)/√2)X to (4/5)|11⟩, yielding (4(−1+i)/(5√2))|10⟩ ≈ (−0.565685 + 0.565685i)|10⟩.',
              'Direct check: C(U)|ψ₀⟩ = (3/5)|00⟩ + (4/5)|1⟩⊗U|1⟩ matches |ψ₄⟩ to machine precision.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{pmatrix} \\frac{3}{5} \\\\ 0 \\\\ \\frac{4(-1+i)}{5\\sqrt{2}} \\\\ 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\left(\\frac{3}{5}\\right)^2 + \\left|\\frac{4(-1+i)}{5\\sqrt{2}}\\right|^2 = \\frac{9}{25} + \\frac{16\\cdot 2}{25\\cdot 2} = \\frac{9+16}{25} = 1',
            traceTokens: [
              { tokenId: 'd39t2-l4-in', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd39t2-l4-op', label: 'P(π/4)⊗A', latex: 'P(\\pi/4)\\otimes A', role: 'operator' },
              { tokenId: 'd39t2-l4-out', label: 'C(U)|ψ₀⟩', latex: '\\frac{3}{5}|00\\rangle+\\frac{4(-1+i)}{5\\sqrt{2}}|10\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\text{C}(U)|\\psi_0\\rangle = \\frac{3}{5}|00\\rangle + \\frac{4(-1+i)}{5\\sqrt{2}}|10\\rangle, \\quad P(00) = 0.36,\\; P(10) = 0.64'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

def Rz(theta):
    return np.array([[np.exp(-1j*theta/2), 0], [0, np.exp(1j*theta/2)]], dtype=complex)

def Ry(theta):
    return np.array([[np.cos(theta/2), -np.sin(theta/2)],
                     [np.sin(theta/2),  np.cos(theta/2)]], dtype=complex)

alpha, beta, gamma, delta = np.pi/4, np.pi, np.pi, 0.0
A = Rz(beta) @ Ry(gamma/2)
B = Ry(-gamma/2) @ Rz(-(delta+beta)/2)
C = Rz((delta-beta)/2)
P_alpha = np.diag([1.0, np.exp(1j*alpha)])
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)
I2 = np.eye(2, dtype=complex)

L1 = CNOT @ np.kron(I2, C)
L2 = np.kron(I2, B)
L3 = CNOT
L4 = np.kron(P_alpha, A)

sv = Statevector([3/5, 0, 0, 4/5])
for idx, L in enumerate([L1, L2, L3, L4], 1):
    sv = sv.evolve(Operator(L))
    print(f"Layer {idx}:", np.round(sv.data, 6))

# Compare directly with block-diagonal C(U)
U = np.exp(1j*alpha) * (Rz(beta) @ Ry(gamma) @ Rz(delta))
CU = np.block([[I2, np.zeros((2,2))], [np.zeros((2,2)), U]])
direct = Statevector([3/5, 0, 0, 4/5]).evolve(Operator(CU))
print("Max diff vs direct C(U):", np.max(np.abs(sv.data - direct.data)))`,
        expectedOutput: `Layer 1: [0.424264+0.424264j 0.      +0.j       0.565685-0.565685j 0.      +0.j      ]
Layer 2: [0.      +0.424264j 0.      -0.424264j 0.565685+0.j      -0.565685+0.j      ]
Layer 3: [0.      +0.424264j 0.      -0.424264j -0.565685+0.j       0.565685+0.j      ]
Layer 4: [ 0.6     +0.j       0.      +0.j      -0.565685+0.565685j  0.      +0.j      ]
Max diff vs direct C(U): 1.1102230246251565e-16`
      },
      useCase: {
        title: 'Controlled-Unitary Compilation in QPE & Transpilers',
        libraryMapping:
          'Qiskit qiskit.synthesis.OneQubitEulerDecomposer(basis="ZYZ") and Gate.control(1) automatically extract (α, β, γ, δ) and compile C(U) using at most 2 CNOTs.',
        algorithmicRole:
          'Provides an exact, hardware-minimal blueprint for implementing arbitrary controlled single-qubit rotations in QFT, QPE, and multi-controlled Toffoli decompositions.',
        classicalAnalogy:
          'Similar to Euler-angle gimbal decomposition in 3D aerospace control, where any 3D attitude quaternion factors into three fixed-axis actuator commands.'
      },
      recap: [
        'Every U ∈ U(2) decomposes as U = e^(iα) R_z(β) R_y(γ) R_z(δ) using three Euler angles and a global phase α.',
        'Setting A = R_z(β)R_y(γ/2), B = R_y(−γ/2)R_z(−(δ+β)/2), and C = R_z((δ−β)/2) guarantees ABC = I and AXBXC = e^(−iα)U.',
        'Global phase e^(iα) cannot be ignored inside Controlled-U; it becomes a physical phase gate P(α) on the control qubit.',
        'Any controlled single-qubit unitary requires at most 2 CNOT gates, 3 target rotations, and 1 control phase gate.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: 0.7854,
        defaultRadius: 1,
        caption: 'Z-Y-Z Euler angles and control phase α = π/4 visualized on the Bloch sphere.'
      }
    },
    {
      id: 'd39-t3',
      dayNumber: 39,
      topicNumber: 3,
      title: 'Mathematical Basis of the Solovay-Kitaev Approximation Theorem',
      subtitle: 'Polylogarithmic discrete gate synthesis via Lie-algebraic group commutators',
      definition: {
        intuition:
          'Fault-tolerant quantum computers cannot execute continuous arbitrary angles directly—they can only run a tiny discrete alphabet like {H, T, T†}. The Solovay-Kitaev theorem proves that any single-qubit unitary U ∈ SU(2) can be approximated to operator-norm precision ε using only O(log^c(1/ε)) discrete gates (not exponential 1/ε!), by recursively shrinking residual errors through balanced group commutators V W V† W†.',
        formalLatex:
          '\\exists\\, S = g_1 g_2 \\cdots g_L \\in \\langle\\mathcal{G}\\rangle : \\|U - S\\|_{\\text{op}} < \\varepsilon, \\quad L = O\\!\\left(\\log^c(1/\\varepsilon)\\right)',
        keyTerms: [
          {
            term: 'ε-Net in SU(2)',
            traceId: 'd39t3-enet',
            description: 'A finite precomputed lookup table of short gate words covering SU(2) within base error ε₀.'
          },
          {
            term: 'Balanced Group Commutator',
            traceId: 'd39t3-comm',
            description: 'Factoring a small residual Δ = U U_{n-1}† into Δ = V W V† W† where ‖V−I‖, ‖W−I‖ = O(√ε).'
          },
          {
            term: 'Quadratic Error Shrinkage',
            traceId: 'd39t3-shrink',
            description: 'Approximating V and W to error ε_k gives commutator error O(ε_k^(3/2)), driving super-exponential convergence.'
          },
          {
            term: 'Operator (Spectral) Distance',
            traceId: 'd39t3-norm',
            description: 'd(U, S) = max_{‖ψ‖=1} ‖(U − S)|ψ⟩‖, bounding worst-case measurement probability error.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Because fault-tolerant error-correcting codes like the surface code support transversal Clifford gates plus magic-state distilled T gates, every continuous rotation R_z(θ) in VQE, QFT, or Hamiltonian simulation must be compiled into Clifford+T sequences. Solovay-Kitaev guarantees this discretization incurs only polylogarithmic overhead in 1/ε.',
        quantumDomains: [
          'Fault-Tolerant Clifford+T Compilation',
          'Lie-Algebraic Error Contraction in SU(2)',
          'Magic-State T-Count Resource Estimation',
          'Complexity Class BQP Gate-Set Independence'
        ],
        coreIdentityLatex:
          'e^{tA} e^{tB} e^{-tA} e^{-tB} = \\exp\\!\\left(t^2[A, B] + O(t^3)\\right), \\qquad \\varepsilon_{n} \\le c_{\\text{SK}}\\, \\varepsilon_{n-1}^{3/2}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'U_n = \\tilde{V}_n \\tilde{W}_n \\tilde{V}_n^\\dagger \\tilde{W}_n^\\dagger U_{n-1}, \\quad L_n = 5 L_{n-1} \\implies L(\\varepsilon) = O\\!\\left(\\log^{\\frac{\\ln 5}{\\ln(3/2)}}(1/\\varepsilon)\\right)',
        steps: [
          {
            stepNumber: 1,
            title: 'Base Approximation & Residual Operator Δ',
            formulaLatex:
              '\\Delta = U U_{n-1}^\\dagger \\in SU(2), \\qquad \\|\\Delta - I\\| \\le \\varepsilon_{n-1}',
            explanation:
              'Given a level-(n−1) approximation U_{n-1} within distance ε_{n-1} of U, the residual Δ = U U_{n-1}† sits inside an ε_{n-1}-ball around the identity I.',
            traceIds: ['d39t3-enet', 'd39t3-norm']
          },
          {
            stepNumber: 2,
            title: 'Balanced Group Commutator Factorization',
            formulaLatex:
              '\\Delta = V W V^\\dagger W^\\dagger, \\quad \\|V - I\\| = O(\\sqrt{\\varepsilon_{n-1}}),\\; \\|W - I\\| = O(\\sqrt{\\varepsilon_{n-1}})',
            explanation:
              'Using the SU(2) Lie algebra [−iX/2, −iY/2] = −iZ/2, a rotation of small angle θ = O(ε_{n-1}) is written as the commutator of two rotations of angle φ = O(√ε_{n-1}).',
            traceIds: ['d39t3-comm']
          },
          {
            stepNumber: 3,
            title: 'Recursive Contraction & Gate-Count Scaling',
            formulaLatex:
              '\\|\\tilde{V}\\tilde{W}\\tilde{V}^\\dagger\\tilde{W}^\\dagger - VWV^\\dagger W^\\dagger\\| = O\\!\\left(\\varepsilon_{n-1}\\sqrt{\\varepsilon_{n-1}}\\right) = O\\!\\left(\\varepsilon_{n-1}^{3/2}\\right)',
            explanation:
              'Each recursion calls Solovay-Kitaev 5 times (for U_{n-1}, V, W, V†, W†), multiplying gate length by 5 while raising error to power 3/2, yielding c = ln(5)/ln(3/2) ≈ 3.97.',
            traceIds: ['d39t3-shrink']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Controlled Solovay-Kitaev Group Commutator Δ = V W V† W† on 2 Qubits',
        scenarioDescription:
          'Demonstrate the core Solovay-Kitaev Lie-algebraic commutator engine Δ = V W V† W† with V = R_x(π/3) and W = R_y(π/3) applied conditionally on qubit 1 (controlled by qubit 0) to initial state |ψ₀⟩ = (3/5)|00⟩ + (4/5)|10⟩. Execute all 4 sequential 4×4 controlled commutator layers C(W†) → C(V†) → C(W) → C(V) and compare the emergent Z-axis phase against the BCH commutator prediction −φ²/2.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\frac{3}{5}|00\\rangle + \\frac{4}{5}|10\\rangle = \\begin{pmatrix} 3/5 \\\\ 0 \\\\ 4/5 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd39t3-v1',
            symbol: 'φ',
            latex: '\\phi = \\frac{\\pi}{3}',
            valueDisplay: 'cos(φ/2) = √3/2, sin(φ/2) = 1/2',
            tag: 'User-Defined',
            explanation: 'Balanced rotation angle shared by V = R_x(φ) and W = R_y(φ) in the group commutator.'
          },
          {
            id: 'd39t3-v2',
            symbol: 'c₀₀, c₁₀',
            latex: 'c_{00}^{(0)} = \\frac{3}{5},\\; c_{10}^{(0)} = \\frac{4}{5}',
            valueDisplay: '0.6 and 0.8',
            tag: 'User-Defined',
            explanation: 'Initial 2-qubit amplitudes keeping |00⟩ as phase reference while |10⟩ undergoes Δ = VWV†W†.'
          },
          {
            id: 'd39t3-v3',
            symbol: '√3/2, 1/2, i',
            latex: '\\cos\\frac{\\pi}{6}=\\frac{\\sqrt{3}}{2},\\; \\sin\\frac{\\pi}{6}=\\frac{1}{2}',
            valueDisplay: '0.866025, 0.5, i',
            tag: 'Constant',
            explanation: 'Exact trigonometric constants for half-angle π/6 inside R_x(±π/3) and R_y(±π/3).'
          },
          {
            id: 'd39t3-v4',
            symbol: 'Δ|0⟩',
            latex: 'V W V^\\dagger W^\\dagger |0\\rangle = \\frac{7-3i}{8}|0\\rangle + \\frac{\\sqrt{3}(-1-i)}{8}|1\\rangle',
            valueDisplay: 'arg(7−3i) ≈ −0.4049 rad vs −φ²/2 ≈ −0.5483 rad',
            tag: 'Formula-Defined',
            explanation: 'Exact emergent commutator action generating a second-order Z-rotation from X and Y moves.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — First Commutator Factor C(W†) = C(R_y(−π/3))',
            gateName: 'Controlled-R_y(−π/3)',
            matrixLatex:
              'C(W^\\dagger) = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & \\frac{\\sqrt{3}}{2} & \\frac{1}{2} \\\\ 0 & 0 & -\\frac{1}{2} & \\frac{\\sqrt{3}}{2} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = C(W^\\dagger)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(1)} = \\frac{3}{5}, \\quad c_{01}^{(1)} = 0',
              'c_{10}^{(1)} = \\frac{\\sqrt{3}}{2}\\left(\\frac{4}{5}\\right) + \\frac{1}{2}(0) = \\frac{2\\sqrt{3}}{5}',
              'c_{11}^{(1)} = -\\frac{1}{2}\\left(\\frac{4}{5}\\right) + \\frac{\\sqrt{3}}{2}(0) = -\\frac{2}{5}'
            ],
            arithmeticBreakdown: [
              'W† = R_y(−π/3) has entries cos(π/6) = √3/2 and ±sin(π/6) = ±1/2.',
              'Control-|0⟩ branch stays (3/5, 0)ᵀ; control-|1⟩ branch rotates (4/5, 0)ᵀ into (2√3/5, −2/5)ᵀ.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{5}\\begin{pmatrix} 3 \\\\ 0 \\\\ 2\\sqrt{3} \\\\ -2 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{9 + 0 + 12 + 4}{25} = \\frac{25}{25} = 1',
            traceTokens: [
              { tokenId: 'd39t3-l1-in', label: '|ψ₀⟩', latex: '|\\psi_0\\rangle', role: 'input' },
              { tokenId: 'd39t3-l1-op', label: 'C(W†)', latex: 'C(W^\\dagger)', role: 'operator' },
              { tokenId: 'd39t3-l1-out', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Second Commutator Factor C(V†) = C(R_x(−π/3))',
            gateName: 'Controlled-R_x(−π/3)',
            matrixLatex:
              'C(V^\\dagger) = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & \\frac{\\sqrt{3}}{2} & \\frac{i}{2} \\\\ 0 & 0 & \\frac{i}{2} & \\frac{\\sqrt{3}}{2} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = C(V^\\dagger)|\\psi_1\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(2)} = \\frac{3}{5}, \\quad c_{01}^{(2)} = 0',
              'c_{10}^{(2)} = \\frac{\\sqrt{3}}{2}\\left(\\frac{2\\sqrt{3}}{5}\\right) + \\frac{i}{2}\\left(-\\frac{2}{5}\\right) = \\frac{3 - i}{5}',
              'c_{11}^{(2)} = \\frac{i}{2}\\left(\\frac{2\\sqrt{3}}{5}\\right) + \\frac{\\sqrt{3}}{2}\\left(-\\frac{2}{5}\\right) = \\frac{-\\sqrt{3} + i\\sqrt{3}}{5}'
            ],
            arithmeticBreakdown: [
              'Compute (√3/2)(2√3/5) = 3/5 and (i/2)(−2/5) = −i/5, giving c₁₀ = (3−i)/5.',
              'Compute (i/2)(2√3/5) = i√3/5 and (√3/2)(−2/5) = −√3/5, giving c₁₁ = (−√3 + i√3)/5.',
              'Squared moduli on |1⟩ branch: |3−i|²/25 + |−√3+i√3|²/25 = 10/25 + 6/25 = 16/25.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{5}\\begin{pmatrix} 3 \\\\ 0 \\\\ 3 - i \\\\ -\\sqrt{3} + i\\sqrt{3} \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{9 + 0 + (9+1) + (3+3)}{25} = \\frac{25}{25} = 1',
            traceTokens: [
              { tokenId: 'd39t3-l2-in', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd39t3-l2-op', label: 'C(V†)', latex: 'C(V^\\dagger)', role: 'operator' },
              { tokenId: 'd39t3-l2-out', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Third Commutator Factor C(W) = C(R_y(+π/3))',
            gateName: 'Controlled-R_y(π/3)',
            matrixLatex:
              'C(W) = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & \\frac{\\sqrt{3}}{2} & -\\frac{1}{2} \\\\ 0 & 0 & \\frac{1}{2} & \\frac{\\sqrt{3}}{2} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = C(W)|\\psi_2\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(3)} = \\frac{3}{5}, \\quad c_{01}^{(3)} = 0',
              'c_{10}^{(3)} = \\frac{\\sqrt{3}}{2}\\left(\\frac{3-i}{5}\\right) - \\frac{1}{2}\\left(\\frac{-\\sqrt{3}+i\\sqrt{3}}{5}\\right) = \\frac{\\sqrt{3}(4-2i)}{10} = \\frac{2\\sqrt{3} - i\\sqrt{3}}{5}',
              'c_{11}^{(3)} = \\frac{1}{2}\\left(\\frac{3-i}{5}\\right) + \\frac{\\sqrt{3}}{2}\\left(\\frac{-\\sqrt{3}+i\\sqrt{3}}{5}\\right) = \\frac{(3-i)+(-3+3i)}{10} = \\frac{i}{5}'
            ],
            arithmeticBreakdown: [
              'In c₁₀: √3(3−i) − (−√3 + i√3) = 3√3 − i√3 + √3 − i√3 = 4√3 − 2i√3; dividing by 10 gives (2√3 − i√3)/5.',
              'In c₁₁: real parts 3 and −3 cancel identically! Imaginary parts −i + 3i = 2i; dividing by 10 gives i/5.',
              'Notice the first-order Y-displacement nearly cancels out, leaving residual amplitude proportional to sin²(φ/2).'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{5}\\begin{pmatrix} 3 \\\\ 0 \\\\ 2\\sqrt{3} - i\\sqrt{3} \\\\ i \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{9 + 0 + (12+3) + 1}{25} = \\frac{25}{25} = 1',
            traceTokens: [
              { tokenId: 'd39t3-l3-in', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd39t3-l3-op', label: 'C(W)', latex: 'C(W)', role: 'operator' },
              { tokenId: 'd39t3-l3-out', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Closing Commutator Factor C(V) = C(R_x(+π/3))',
            gateName: 'Controlled-R_x(π/3)',
            matrixLatex:
              'C(V) = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & \\frac{\\sqrt{3}}{2} & -\\frac{i}{2} \\\\ 0 & 0 & -\\frac{i}{2} & \\frac{\\sqrt{3}}{2} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = C(V)|\\psi_3\\rangle = C(V W V^\\dagger W^\\dagger)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(4)} = \\frac{3}{5} = \\frac{6}{10}, \\quad c_{01}^{(4)} = 0',
              'c_{10}^{(4)} = \\frac{\\sqrt{3}}{2}\\left(\\frac{2\\sqrt{3}-i\\sqrt{3}}{5}\\right) - \\frac{i}{2}\\left(\\frac{i}{5}\\right) = \\frac{6 - 3i + 1}{10} = \\frac{7 - 3i}{10}',
              'c_{11}^{(4)} = -\\frac{i}{2}\\left(\\frac{2\\sqrt{3}-i\\sqrt{3}}{5}\\right) + \\frac{\\sqrt{3}}{2}\\left(\\frac{i}{5}\\right) = \\frac{-2i\\sqrt{3} - \\sqrt{3} + i\\sqrt{3}}{10} = \\frac{-\\sqrt{3} - i\\sqrt{3}}{10}'
            ],
            arithmeticBreakdown: [
              'Use (−i)(i) = +1 in c₁₀: (6 − 3i + 1)/10 = (7 − 3i)/10 = 0.7 − 0.3i.',
              'In c₁₁: (−i)(2√3 − i√3) = −2i√3 − √3; adding +i√3 yields (−√3 − i√3)/10 ≈ −0.173205 − 0.173205i.',
              'Relative Z-phase generated on |10⟩: arg(7−3i) = −arctan(3/7) ≈ −0.40489 rad, scaling quadratically as O(φ²) while single moves scale as O(φ).'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{10}\\begin{pmatrix} 6 \\\\ 0 \\\\ 7 - 3i \\\\ -\\sqrt{3} - i\\sqrt{3} \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{36 + 0 + (49+9) + (3+3)}{100} = \\frac{36 + 58 + 6}{100} = 1',
            traceTokens: [
              { tokenId: 'd39t3-l4-in', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd39t3-l4-op', label: 'C(V)', latex: 'C(V)', role: 'operator' },
              { tokenId: 'd39t3-l4-out', label: 'C(Δ)|ψ₀⟩', latex: '\\frac{7-3i}{10}|10\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\|V - I\\|_{\\text{op}} = 2\\sin\\frac{\\pi}{12} \\approx 0.5176,\\quad \\|\\Delta - I\\|_{\\text{op}} \\approx 0.4910,\\quad P(10) = 0.58,\\; P(11) = 0.06'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

phi = np.pi / 3
c, s = np.cos(phi / 2), np.sin(phi / 2)
V = np.array([[c, -1j*s], [-1j*s, c]], dtype=complex)
W = np.array([[c, -s], [s, c]], dtype=complex)

def ctrl(U):
    return np.block([[np.eye(2), np.zeros((2, 2))], [np.zeros((2, 2)), U]])

layers = [ctrl(W.conj().T), ctrl(V.conj().T), ctrl(W), ctrl(V)]
sv = Statevector([3/5, 0, 4/5, 0])

for idx, M in enumerate(layers, 1):
    sv = sv.evolve(Operator(M))
    print(f"Layer {idx}:", np.round(sv.data, 6))

Delta = V @ W @ V.conj().T @ W.conj().T
print("Probabilities:", np.round(np.abs(sv.data)**2, 6))
print("Emergent phase arg(c_10):", round(np.angle(sv.data[2]), 6), "rad")
print("||Delta - I||_op:", round(np.linalg.norm(Delta - np.eye(2), ord=2), 6))`,
        expectedOutput: `Layer 1: [ 0.6     +0.j  0.      +0.j  0.69282 +0.j -0.4     +0.j]
Layer 2: [ 0.6     +0.j  0.      +0.j  0.6     -0.2j -0.34641 +0.34641j]
Layer 3: [ 0.6     +0.j  0.      +0.j  0.69282 -0.34641j  0.      +0.2j]
Layer 4: [ 0.6     +0.j  0.      +0.j  0.7     -0.3j     -0.173205-0.173205j]
Probabilities: [0.36 0.   0.58 0.06]
Emergent phase arg(c_10): -0.404892 rad
||Delta - I||_op: 0.491015`
      },
      useCase: {
        title: 'Fault-Tolerant Clifford+T Compilation (Qiskit SolovayKitaev Pass)',
        libraryMapping:
          'Qiskit qiskit.transpiler.passes.SolovayKitaev and gridsynth/Ross-Selinger compilers synthesize arbitrary 1-qubit gates into discrete {H, T, T†} sequences.',
        algorithmicRole:
          'Proves that BQP does not depend on the specific universal gate alphabet and provides constructive polylogarithmic compilation for fault-tolerant circuits.',
        classicalAnalogy:
          'Like Newton–Raphson root-finding in numerical analysis, where each iteration squares (or raises to 3/2) the remaining precision error rather than taking tiny linear steps.'
      },
      recap: [
        'Solovay-Kitaev proves any gate in SU(2) can be approximated to operator-norm accuracy ε using O(log^c(1/ε)) discrete gates.',
        'The recursion factors residual error Δ = U U_{n-1}† as a balanced group commutator V W V† W† with ‖V−I‖, ‖W−I‖ = O(√ε).',
        'Approximating V and W to error ε_n produces a commutator error O(ε_n^(3/2)), yielding super-exponential error contraction.',
        'Modern number-theoretic compilers (Ross–Selinger) improve the exponent from c ≈ 3.97 down to optimal O(log(1/ε)) T-gate counts for R_z(θ).'
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 1.0472,
        defaultPhi: -0.4049,
        defaultRadius: 1,
        caption: 'Emergent second-order Solovay-Kitaev commutator phase (−0.4049 rad) generated from balanced π/3 X and Y rotations.'
      }
    },
    {
      id: 'd39-t4',
      dayNumber: 39,
      topicNumber: 4,
      title: 'Unitary Equivalence & Algebraic Circuit Identities',
      subtitle: 'Similarity conjugation B = U A U†, CNOT direction reversal & hardware transpilation',
      definition: {
        intuition:
          'Two quantum operators A and B are unitarily equivalent when B = U A U† for some unitary change-of-basis matrix U. Unitary equivalence preserves every eigenvalue, norm, and trace while enabling powerful algebraic circuit rewrite rules—such as turning X into Z via H X H = Z, or reversing the control and target of a CNOT gate by conjugating both qubits with Hadamards.',
        formalLatex:
          'B = U A U^\\dagger \\iff \\operatorname{spec}(B) = \\operatorname{spec}(A), \\qquad (H\\otimes H)\\,\\text{CNOT}_{0\\to 1}\\,(H\\otimes H) = \\text{CNOT}_{1\\to 0}',
        keyTerms: [
          {
            term: 'Unitary Equivalence',
            traceId: 'd39t4-equiv',
            description: 'Relation B = U A U† guaranteeing identical eigenvalues, singular values, trace, and determinant.'
          },
          {
            term: 'Hadamard Conjugation',
            traceId: 'd39t4-hconj',
            description: 'H X H = Z and H Z H = X, interchanging computational (Z) and phase (X) bases.'
          },
          {
            term: 'CNOT Direction Reversal',
            traceId: 'd39t4-cnotrev',
            description: 'Conjugating CNOT_{0→1} by H⊗H flips control and target to produce CNOT_{1→0}.'
          },
          {
            term: 'Circuit Transpilation Identity',
            traceId: 'd39t4-transpile',
            description: 'Exact algebraic substitution replacing unavailable hardware gates with equivalent native sequences.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Superconducting cross-resonance processors often allow native CNOTs in only one physical direction between adjacent qubits, and trapped-ion chips use native XX or ZZ entanglers instead of CNOT. Unitary equivalence identities allow compilers to flip CNOT directions, convert CZ into CNOT via (I⊗H)CZ(I⊗H), and cancel redundant gates to slash circuit depth and noise.',
        quantumDomains: [
          'Hardware-Native Gate Rewriting & Transpilation',
          'Phase-Gadget Synthesis (CNOT · (I⊗R_z) · CNOT = e^(−iθ Z⊗Z / 2))',
          'Directional CNOT Routing on Asymmetric Couplers',
          'ZX-Calculus & Stabilizer Circuit Simplification'
        ],
        coreIdentityLatex:
          '\\text{CNOT}_{0\\to 1}(I\\otimes Z)\\text{CNOT}_{0\\to 1} = Z\\otimes Z, \\qquad (I\\otimes H)\\,\\text{CZ}\\,(I\\otimes H) = \\text{CNOT}_{0\\to 1}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '(H\\otimes H)\\,\\text{CNOT}_{0\\to 1}\\,(H\\otimes H) = (H\\otimes H)\\bigl(|0\\rangle\\langle 0|\\otimes I + |1\\rangle\\langle 1|\\otimes X\\bigr)(H\\otimes H) = \\text{CNOT}_{1\\to 0}',
        steps: [
          {
            stepNumber: 1,
            title: 'Expand CNOT in Projector Form',
            formulaLatex:
              '\\text{CNOT}_{0\\to 1} = |0\\rangle\\langle 0|\\otimes I + |1\\rangle\\langle 1|\\otimes X',
            explanation:
              'Write CNOT_{0→1} as a sum of tensor products acting on the control qubit (q₀) and target qubit (q₁).',
            traceIds: ['d39t4-cnotrev']
          },
          {
            stepNumber: 2,
            title: 'Conjugate Both Qubits by H ⊗ H',
            formulaLatex:
              'H|0\\rangle\\langle 0|H = |+\\rangle\\langle +|,\\quad H|1\\rangle\\langle 1|H = |-\\rangle\\langle -|,\\quad H X H = Z = |0\\rangle\\langle 0| - |1\\rangle\\langle 1|',
            explanation:
              'Apply H on both sides of each tensor factor using H† = H and the Hadamard conjugation identity H X H = Z.',
            traceIds: ['d39t4-hconj', 'd39t4-equiv']
          },
          {
            stepNumber: 3,
            title: 'Regroup by Qubit-1 Computational Projectors',
            formulaLatex:
              '(|+\\rangle\\langle +| + |-\\rangle\\langle -|)\\otimes |0\\rangle\\langle 0| + (|+\\rangle\\langle +| - |-\\rangle\\langle -|)\\otimes |1\\rangle\\langle 1| = I\\otimes|0\\rangle\\langle 0| + X\\otimes|1\\rangle\\langle 1| = \\text{CNOT}_{1\\to 0}',
            explanation:
              'Using |+⟩⟨+| + |−⟩⟨−| = I and |+⟩⟨+| − |−⟩⟨−| = X proves that the roles of control and target have swapped identically!',
            traceIds: ['d39t4-cnotrev', 'd39t4-transpile']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Algebraic Proof of CNOT Direction Reversal on a Phase-Encoded 2-Qubit State',
        scenarioDescription:
          'Starting from non-uniform 2-qubit state |ψ₀⟩ = (1/5)(2|00⟩ + 2|01⟩ + |10⟩ + 4|11⟩), apply 4 sequential 4×4 circuit layers: (1) target phase gate I⊗S, (2) basis change H⊗H, (3) forward CNOT_{0→1}, and (4) inverse basis change H⊗H. Prove by explicit complex arithmetic that the 4-layer circuit outputs the exact same vector as reversed CNOT_{1→0}(I⊗S)|ψ₀⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\frac{1}{5}\\begin{pmatrix} 2 \\\\ 2 \\\\ 1 \\\\ 4 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd39t4-v1',
            symbol: '|ψ₀⟩',
            latex: 'c^{(0)} = \\left(\\frac{2}{5}, \\frac{2}{5}, \\frac{1}{5}, \\frac{4}{5}\\right)^T',
            valueDisplay: '[0.4, 0.4, 0.2, 0.8]ᵀ',
            tag: 'User-Defined',
            explanation: 'Non-symmetric initial 2-qubit state ensuring |01⟩ and |11⟩ have distinct amplitudes (2/5 vs 4/5).'
          },
          {
            id: 'd39t4-v2',
            symbol: 'S, H⊗H',
            latex: 'S = \\operatorname{diag}(1, i),\\quad H\\otimes H = \\frac{1}{2}\\begin{pmatrix}1&1&1&1\\\\1&-1&1&-1\\\\1&1&-1&-1\\\\1&-1&-1&1\\end{pmatrix}',
            valueDisplay: 'Standard Clifford phase & 2-qubit Hadamard',
            tag: 'Constant',
            explanation: 'Exact unitary conjugation operators transforming between Z and X bases.'
          },
          {
            id: 'd39t4-v3',
            symbol: 'CNOT_{1→0}',
            latex: '\\text{CNOT}_{1\\to 0} = (H\\otimes H)\\,\\text{CNOT}_{0\\to 1}\\,(H\\otimes H)',
            valueDisplay: 'Swaps rows |01⟩ ↔ |11⟩',
            tag: 'Formula-Defined',
            explanation: 'Reversed CNOT controlled on q₁ and targeting q₀, emerging identically from Hadamard conjugation.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Target Phase Gate I ⊗ S',
            gateName: 'I ⊗ S',
            matrixLatex:
              'L_1 = I\\otimes S = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (I \\otimes S)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(1)} = 1\\cdot\\frac{2}{5} = \\frac{2}{5}, \\quad c_{01}^{(1)} = i\\cdot\\frac{2}{5} = \\frac{2i}{5}',
              'c_{10}^{(1)} = 1\\cdot\\frac{1}{5} = \\frac{1}{5}, \\quad c_{11}^{(1)} = i\\cdot\\frac{4}{5} = \\frac{4i}{5}'
            ],
            arithmeticBreakdown: [
              'Attaches phase +i whenever qubit 1 is in |1⟩ (rows |01⟩ and |11⟩).',
              'Because the reversed CNOT_{1→0} swaps |01⟩ ↔ |11⟩, we predict Layer 4 will swap 2i/5 and 4i/5!'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{5}\\begin{pmatrix} 2 \\\\ 2i \\\\ 1 \\\\ 4i \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{2^2 + |2i|^2 + 1^2 + |4i|^2}{25} = \\frac{4 + 4 + 1 + 16}{25} = 1',
            traceTokens: [
              { tokenId: 'd39t4-l1-in', label: '|ψ₀⟩', latex: '|\\psi_0\\rangle', role: 'input' },
              { tokenId: 'd39t4-l1-op', label: 'I⊗S', latex: 'I\\otimes S', role: 'operator' },
              { tokenId: 'd39t4-l1-out', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Forward Basis Change H ⊗ H',
            gateName: 'H ⊗ H',
            matrixLatex:
              'L_2 = H\\otimes H = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (H\\otimes H)|\\psi_1\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(2)} = \\frac{1}{10}(2 + 2i + 1 + 4i) = \\frac{3 + 6i}{10}',
              'c_{01}^{(2)} = \\frac{1}{10}(2 - 2i + 1 - 4i) = \\frac{3 - 6i}{10}',
              'c_{10}^{(2)} = \\frac{1}{10}(2 + 2i - 1 - 4i) = \\frac{1 - 2i}{10}',
              'c_{11}^{(2)} = \\frac{1}{10}(2 - 2i - 1 + 4i) = \\frac{1 + 2i}{10}'
            ],
            arithmeticBreakdown: [
              'Factor (1/2)·(1/5) = 1/10 outside all 4 dot products.',
              'Row 0: (2+1) + (2+4)i = 3+6i; Row 1: (2+1) + (−2−4)i = 3−6i.',
              'Row 2: (2−1) + (2−4)i = 1−2i; Row 3: (2−1) + (−2+4)i = 1+2i.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{10}\\begin{pmatrix} 3+6i \\\\ 3-6i \\\\ 1-2i \\\\ 1+2i \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{(9+36)+(9+36)+(1+4)+(1+4)}{100} = \\frac{45+45+5+5}{100} = 1',
            traceTokens: [
              { tokenId: 'd39t4-l2-in', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd39t4-l2-op', label: 'H⊗H', latex: 'H\\otimes H', role: 'operator' },
              { tokenId: 'd39t4-l2-out', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Hardware-Native Forward CNOT_{0→1}',
            gateName: 'CNOT_{0→1}',
            matrixLatex:
              'L_3 = \\text{CNOT}_{0\\to 1} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = \\text{CNOT}_{0\\to 1}|\\psi_2\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(3)} = \\frac{3+6i}{10}, \\quad c_{01}^{(3)} = \\frac{3-6i}{10}',
              'c_{10}^{(3)} = c_{11}^{(2)} = \\frac{1+2i}{10}, \\quad c_{11}^{(3)} = c_{10}^{(2)} = \\frac{1-2i}{10}'
            ],
            arithmeticBreakdown: [
              'In the X-basis, CNOT_{0→1} swaps the complex-conjugate pair (1−2i)/10 ↔ (1+2i)/10 on rows |10⟩ and |11⟩.',
              'Notice this single swap flips the sign of the imaginary part on the q₀=1 subspace.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{10}\\begin{pmatrix} 3+6i \\\\ 3-6i \\\\ 1+2i \\\\ 1-2i \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{45 + 45 + 5 + 5}{100} = 1',
            traceTokens: [
              { tokenId: 'd39t4-l3-in', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd39t4-l3-op', label: 'CNOT_{0→1}', latex: '\\text{CNOT}_{0\\to 1}', role: 'operator' },
              { tokenId: 'd39t4-l3-out', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Return Basis Change H ⊗ H Completing Reversal',
            gateName: 'H ⊗ H',
            matrixLatex:
              'L_4 = H\\otimes H = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (H\\otimes H)|\\psi_3\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(4)} = \\frac{1}{20}\\bigl[(3+6i)+(3-6i)+(1+2i)+(1-2i)\\bigr] = \\frac{8}{20} = \\frac{2}{5}',
              'c_{01}^{(4)} = \\frac{1}{20}\\bigl[(3+6i)-(3-6i)+(1+2i)-(1-2i)\\bigr] = \\frac{12i + 4i}{20} = \\frac{4i}{5}',
              'c_{10}^{(4)} = \\frac{1}{20}\\bigl[(3+6i)+(3-6i)-(1+2i)-(1-2i)\\bigr] = \\frac{6 - 2}{20} = \\frac{1}{5}',
              'c_{11}^{(4)} = \\frac{1}{20}\\bigl[(3+6i)-(3-6i)-(1+2i)+(1-2i)\\bigr] = \\frac{12i - 4i}{20} = \\frac{2i}{5}'
            ],
            arithmeticBreakdown: [
              'Row 0 sums to 8/20 = 2/5 (unchanged from |ψ₁⟩).',
              'Row 1 becomes 16i/20 = 4i/5 (which was row 3 of |ψ₁⟩!).',
              'Row 2 sums to 4/20 = 1/5 (unchanged from |ψ₁⟩).',
              'Row 3 becomes 8i/20 = 2i/5 (which was row 1 of |ψ₁⟩!). Exact match with CNOT_{1→0}|ψ₁⟩!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{5}\\begin{pmatrix} 2 \\\\ 4i \\\\ 1 \\\\ 2i \\end{pmatrix} = \\text{CNOT}_{1\\to 0}|\\psi_1\\rangle',
            probabilityVerificationLatex:
              '\\frac{2^2 + |4i|^2 + 1^2 + |2i|^2}{25} = \\frac{4 + 16 + 1 + 4}{25} = 1',
            traceTokens: [
              { tokenId: 'd39t4-l4-in', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd39t4-l4-op', label: 'H⊗H', latex: 'H\\otimes H', role: 'operator' },
              { tokenId: 'd39t4-l4-out', label: 'CNOT_{1→0}|ψ₁⟩', latex: '\\frac{1}{5}(2,4i,1,2i)^T', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '(H\\otimes H)\\,\\text{CNOT}_{0\\to 1}\\,(H\\otimes H)(I\\otimes S)|\\psi_0\\rangle = \\text{CNOT}_{1\\to 0}(I\\otimes S)|\\psi_0\\rangle,\\; P = (0.16, 0.64, 0.04, 0.16)'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
S = np.diag([1.0, 1j])
HH = np.kron(H, H)
IS = np.kron(np.eye(2), S)
CNOT_01 = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)
CNOT_10 = np.array([[1,0,0,0],[0,0,0,1],[0,0,1,0],[0,1,0,0]], dtype=complex)

sv = Statevector([2/5, 2/5, 1/5, 4/5])
for idx, op in enumerate([IS, HH, CNOT_01, HH], 1):
    sv = sv.evolve(Operator(op))
    print(f"Layer {idx}:", np.round(sv.data, 6))

direct = Statevector([2/5, 2/5, 1/5, 4/5]).evolve(Operator(CNOT_10 @ IS))
print("Max diff vs CNOT_10 (I x S):", np.max(np.abs(sv.data - direct.data)))
print("Probabilities:", np.round(np.abs(sv.data)**2, 6))`,
        expectedOutput: `Layer 1: [0.4+0.j  0. +0.4j 0.2+0.j  0. +0.8j]
Layer 2: [0.3+0.6j 0.3-0.6j 0.1-0.2j 0.1+0.2j]
Layer 3: [0.3+0.6j 0.3-0.6j 0.1+0.2j 0.1-0.2j]
Layer 4: [0.4+0.j  0. +0.8j 0.2+0.j  0. +0.4j]
Max diff vs CNOT_10 (I x S): 2.220446049250313e-16
Probabilities: [0.16 0.64 0.04 0.16]`
      },
      useCase: {
        title: 'Hardware Transpilation & Peephole Circuit Optimization',
        libraryMapping:
          'Qiskit transpile(optimization_level=3) (CommutativeCancellation, InverseCancellation, BasisTranslator) and PennyLane qml.transforms.cancel_inverses.',
        algorithmicRole:
          'Eliminates direction mismatches on asymmetric superconducting couplers and reduces 2-qubit gate counts without altering the logical unitary.',
        classicalAnalogy:
          'Analogous to compiler strength reduction and algebraic peephole optimization (e.g., replacing multiply-by-2 with bit-shift) that preserves program semantics.'
      },
      recap: [
        'Unitary equivalence B = U A U† preserves eigenvalues, trace, determinant, and operator norms.',
        'Hadamard conjugation maps H X H = Z and H Z H = X, swapping phase-flip and bit-flip actions.',
        'Conjugating CNOT_{0→1} by H⊗H reverses control and target to yield exact CNOT_{1→0}.',
        'Algebraic circuit identities power modern transpilers, enabling native gate translation and gate cancellation.'
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 1.5708,
        defaultPhi: 1.1071,
        defaultRadius: 0.6708,
        caption: 'Complex-plane Hadamard-basis amplitudes (3±6i)/10 and (1±2i)/10 undergoing CNOT conjugation.'
      }
    }
  ]
};
