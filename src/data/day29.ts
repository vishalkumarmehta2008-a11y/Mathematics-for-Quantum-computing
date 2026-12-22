import { DayModule } from '../types/syllabus';

export const day29Module: DayModule = {
  dayNumber: 29,
  phaseTitle: 'Phase 4: Probability, Statistics & Information Theory (Days 25–31)',
  dayTheme: 'Shannon Entropy, Joint & Conditional Entropy, Mutual Information, KL Divergence & Channel Capacity',
  auditSummaryFromPrevDay:
    'Day 28 Audit Passed (100% Compliant): All 4 concentration & stochastic-process topics (Markov/Chebyshev Inequalities, Chernoff/Hoeffding Sampling Complexity, Markov Chains vs. Unitary Interference, Classical vs. Coined Quantum Walks) verified against Page 5 of the syllabus with exact 4-layer 4×4 arithmetic, consistent mixing bounds, complete value tags, and verified Qiskit Statevector code.',
  topics: [
    {
      id: 'd29-t1',
      dayNumber: 29,
      topicNumber: 1,
      title: 'Shannon Entropy H(X) & Information Content',
      subtitle: 'Quantifying measurement unpredictability and self-information (surprisal) in bits',
      definition: {
        intuition:
          'Information content (surprisal) measures how unexpected a specific measurement outcome x is: a certain event (p = 1) carries 0 bits of surprise, whereas a rare event carries many bits. Shannon entropy H(X) is the expected surprisal across all outcomes—quantifying the average number of yes/no bits needed to describe a quantum measurement readout.',
        formalLatex:
          'I(x) = -\\log_2 P(x), \\qquad H(X) = \\mathbb{E}[I(X)] = -\\sum_{x} P(x)\\log_2 P(x), \\qquad 0 \\le H(X) \\le \\log_2 |\\mathcal{X}|',
        keyTerms: [
          {
            term: 'Information Content (Surprisal)',
            traceId: 'd29-t1-surprisal',
            description: 'I(x) = −log₂ P(x) in bits; additive across independent outcomes because log(p₁p₂) = log p₁ + log p₂.'
          },
          {
            term: 'Shannon Entropy H(X)',
            traceId: 'd29-t1-entropy',
            description: 'Expected surprisal of a discrete probability distribution, bounded between 0 bits (deterministic) and log₂(d) bits (uniform).'
          },
          {
            term: 'Basis-Dependent Measurement Entropy',
            traceId: 'd29-t1-basis',
            description: 'Even for a pure 2-qubit state (zero quantum mixedness), unitary gates rotate computational-basis Shannon entropy freely between 0 and 2 bits.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Measuring an n-qubit state in the computational basis yields a classical bitstring distribution P(x) = |⟨x|ψ⟩|² whose Shannon entropy H(X) ∈ [0, n] bits measures readout randomness. Shannon entropy is the classical backbone of von Neumann entropy S(ρ) (Day 31), entropic uncertainty relations, quantum random number generation (QRNG), and cross-entropy benchmarking (XEB).',
        quantumDomains: [
          'Quantum Random Number Generation (QRNG) Certification',
          'Linear Cross-Entropy Benchmarking (XEB)',
          'Entropic Uncertainty Relations (Maassen–Uffink)',
          'Classical Post-Processing & Syndrome Compression'
        ],
        coreIdentityLatex:
          'P(x) = |\\langle x | \\psi \\rangle|^2 \\implies H(X) = -\\sum_{x \\in \\{0,1\\}^n} |\\langle x|\\psi\\rangle|^2 \\log_2 |\\langle x|\\psi\\rangle|^2 \\in [0, n]\\text{ bits}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'H(X) = -\\sum_{x \\in \\{00,01,10,11\\}} P(x)\\log_2 P(x) \\quad (\\text{with } 0\\log_2 0 \\equiv 0)',
        steps: [
          {
            stepNumber: 1,
            title: 'Extract Born Probabilities P(x) = |ψ_x|²',
            formulaLatex:
              'P(x) = |\\psi_x|^2, \\qquad \\sum_{x} P(x) = 1',
            explanation:
              'Each computational basis amplitude squared defines the discrete PMF of the 2-qubit readout random variable X.',
            traceIds: ['d29-t1-basis']
          },
          {
            stepNumber: 2,
            title: 'Compute Surprisal I(x) = −log₂ P(x) for Each Active Outcome',
            formulaLatex:
              'P(x)=1 \\Rightarrow I=0,\\quad P(x)=\\tfrac{1}{2} \\Rightarrow I=1,\\quad P(x)=\\tfrac{1}{4} \\Rightarrow I=2\\text{ bits}',
            explanation:
              'Dyadic probabilities (powers of 1/2) yield exact integer surprisal values in bits.',
            traceIds: ['d29-t1-surprisal']
          },
          {
            stepNumber: 3,
            title: 'Weight Surprisals by Outcome Probabilities to Form H(X)',
            formulaLatex:
              'H(X) = \\sum_{P(x)>0} P(x)\\,I(x)',
            explanation:
              'Zero-probability outcomes contribute 0 by continuity (lim_{p→0⁺} p log₂ p = 0).',
            traceIds: ['d29-t1-entropy']
          },
          {
            stepNumber: 4,
            title: 'Verify Maximum Entropy Bound H(X) ≤ log₂(4) = 2.0 Bits',
            formulaLatex:
              '0 \\le H(X) \\le \\log_2(2^2) = 2.0000\\text{ bits}',
            explanation:
              'Equality H(X) = 2.0 bits holds uniquely for the uniform 2-qubit distribution P = [0.25, 0.25, 0.25, 0.25].',
            traceIds: ['d29-t1-entropy', 'd29-t1-basis']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Exact Dyadic Entropy Staircase: Steering H(X) Through 1.0 → 1.5 → 2.0 → 0.0 Bits',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ (H = 0 bits), we apply four 4×4 unitary layers U₁ = H ⊗ I₂, U₂ = Controlled-H₀→₁ = diag(I₂, H), U₃ = Anti-Controlled-H = diag(H, I₂), and U₄ = (XH) ⊗ H. Every layer yields exact powers of 1/2 for all Born probabilities, producing exact half-integer Shannon entropies 1.0000 → 1.5000 → 2.0000 → 0.0000 bits.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}, \\quad H(X_0) = 0.0000\\text{ bits}',
        taggedValues: [
          {
            id: 'd29-t1-val-psi0',
            symbol: '|ψ₀⟩',
            latex: '|\\psi_0\\rangle = |00\\rangle',
            valueDisplay: '[1, 0, 0, 0]ᵀ',
            tag: 'User-Defined',
            explanation: 'Zero-entropy deterministic computational-basis input state.'
          },
          {
            id: 'd29-t1-val-log2',
            symbol: 'log₂(2⁻ᵏ)',
            latex: '-\\log_2(1)=0,\\; -\\log_2(\\tfrac{1}{2})=1,\\; -\\log_2(\\tfrac{1}{4})=2',
            valueDisplay: '0, 1, 2 bits',
            tag: 'Constant',
            explanation: 'Exact base-2 logarithm constants mapping dyadic probabilities to integer bit surprisals.'
          },
          {
            id: 'd29-t1-val-hmax',
            symbol: 'H_max',
            latex: 'H_{\\max} = \\log_2(4) = 2.0000\\text{ bits}',
            valueDisplay: '2.0000 bits',
            tag: 'Constant',
            explanation: 'Upper ceiling on Shannon entropy for any 2-qubit (4-outcome) projective measurement.'
          },
          {
            id: 'd29-t1-val-hx',
            symbol: 'H(X_m)',
            latex: '1.0000 \\to 1.5000 \\to 2.0000 \\to 0.0000\\text{ bits}',
            valueDisplay: '1.0 → 1.5 → 2.0 → 0.0 bits',
            tag: 'Formula-Defined',
            explanation: 'Exact Shannon entropy computed from the Born probability distribution at each circuit layer.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Single-Qubit Superposition H ⊗ I₂ Generates Exactly 1.0000 Bit of Entropy',
            gateName: 'U₁ = H ⊗ I₂',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\qquad H(X_1) = -\\sum_x P_1(x)\\log_2 P_1(x)',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [1/\\sqrt{2},\\; 0,\\; 1/\\sqrt{2},\\; 0]^T \\implies P_1 = [0.50,\\; 0,\\; 0.50,\\; 0]',
              'I(00) = -\\log_2(0.50) = 1\\text{ bit}, \\quad I(10) = -\\log_2(0.50) = 1\\text{ bit}',
              'H(X_1) = 0.50(1) + 0.50(1) = 1.0000\\text{ bit}'
            ],
            arithmeticBreakdown: [
              'U₁|00⟩ creates equal superposition of |00⟩ and |10⟩ with P(00) = 0.50 and P(10) = 0.50.',
              'Each active bitstring carries surprisal −log₂(1/2) = 1.0000 bit.',
              'Total Shannon entropy: H(X₁) = 0.50 × 1 + 0.50 × 1 = 1.0000 bit.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\\\ 0 \\end{pmatrix}, \\quad H(X_1) = 1.0000\\text{ bit}',
            probabilityVerificationLatex:
              '0.50 + 0.50 = 1.0000, \\quad H(X_1) = 1.0000\\text{ bit}',
            traceTokens: [
              { tokenId: 'd29-t1-surprisal', label: 'I = 1 bit', latex: '-\\log_2(0.5)=1', role: 'intermediate' },
              { tokenId: 'd29-t1-entropy', label: 'H = 1.0000 bit', latex: 'H(X_1)=1.0000', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Controlled-Hadamard diag(I₂, H) Splits |10⟩ to Yield Exactly 1.5000 Bits',
            gateName: 'U₂ = Controlled-H₀→₁',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & \\tfrac{1}{\\sqrt{2}} & \\tfrac{1}{\\sqrt{2}} \\\\ 0 & 0 & \\tfrac{1}{\\sqrt{2}} & -\\tfrac{1}{\\sqrt{2}} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\qquad H(X_2) = -\\sum_x P_2(x)\\log_2 P_2(x)',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = [1/\\sqrt{2},\\; 0,\\; 1/2,\\; 1/2]^T \\implies P_2 = [0.50,\\; 0,\\; 0.25,\\; 0.25]',
              'I(00) = 1\\text{ bit}, \\quad I(10) = 2\\text{ bits}, \\quad I(11) = 2\\text{ bits}',
              'H(X_2) = 0.50(1) + 0.25(2) + 0.25(2) = 0.50 + 0.50 + 0.50 = 1.5000\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'When q_A = 0, U₂ leaves (1/√2)|00⟩ unchanged (P(00) = 0.50, surprisal 1 bit).',
              'When q_A = 1, H splits (1/√2)|10⟩ into (1/2)|10⟩ + (1/2)|11⟩ (P = 0.25 each, surprisal 2 bits each).',
              'Weighted sum: 0.50(1) + 0.25(2) + 0.25(2) = 1.5000 bits exactly!'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{pmatrix} 1/\\sqrt{2} \\\\ 0 \\\\ 1/2 \\\\ 1/2 \\end{pmatrix}, \\quad H(X_2) = 1.5000\\text{ bits}',
            probabilityVerificationLatex:
              '0.50 + 0.25 + 0.25 = 1.0000, \\quad H(X_2) = 1.5000\\text{ bits}',
            traceTokens: [
              { tokenId: 'd29-t1-surprisal', label: 'I = {1, 2, 2} bits', latex: 'I(10)=I(11)=2', role: 'intermediate' },
              { tokenId: 'd29-t1-entropy', label: 'H = 1.5000 bits', latex: 'H(X_2)=1.5000', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Anti-Controlled-Hadamard diag(H, I₂) Achieves Maximum 2-Qubit Entropy (2.0000 Bits)',
            gateName: 'U₃ = diag(H, I₂)',
            matrixLatex:
              'U_3 = \\begin{pmatrix} \\tfrac{1}{\\sqrt{2}} & \\tfrac{1}{\\sqrt{2}} & 0 & 0 \\\\ \\tfrac{1}{\\sqrt{2}} & -\\tfrac{1}{\\sqrt{2}} & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\qquad H(X_3) = -\\sum_x P_3(x)\\log_2 P_3(x)',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = [1/2,\\; 1/2,\\; 1/2,\\; 1/2]^T \\implies P_3 = [0.25,\\; 0.25,\\; 0.25,\\; 0.25]',
              'I(x) = -\\log_2(0.25) = 2.0000\\text{ bits for all } x \\in \\{00,01,10,11\\}',
              'H(X_3) = 4 \\times 0.25(2.0000) = 2.0000\\text{ bits} = H_{\\max}'
            ],
            arithmeticBreakdown: [
              'Top block splits (1/√2)|00⟩ into (1/2)|00⟩ + (1/2)|01⟩ while bottom block preserves (1/2)|10⟩ + (1/2)|11⟩.',
              'All four basis outcomes occur with uniform probability 0.25 (surprisal 2 bits each).',
              'Shannon entropy saturates the 2-qubit ceiling: H(X₃) = log₂(4) = 2.0000 bits.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\\\ 1 \\end{pmatrix}, \\quad H(X_3) = 2.0000\\text{ bits (Max)}',
            probabilityVerificationLatex:
              '4(0.25) = 1.0000, \\quad H(X_3) = 2.0000\\text{ bits}',
            traceTokens: [
              { tokenId: 'd29-t1-entropy', label: 'Max Entropy 2.0 Bits', latex: 'H(X_3)=\\log_2 4=2', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Unitary Re-Interference (XH) ⊗ H Collapses Measurement Entropy Back to 0.0000 Bits',
            gateName: 'U₄ = (XH) ⊗ H',
            matrixLatex:
              'U_4 = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\\\ 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\qquad H(X_4) = -\\sum_x P_4(x)\\log_2 P_4(x)',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = [0,\\; 0,\\; 1,\\; 0]^T = |10\\rangle \\implies P_4 = [0,\\; 0,\\; 1.00,\\; 0]',
              'I(10) = -\\log_2(1.00) = 0.0000\\text{ bits}',
              'H(X_4) = 1.00(0) + 0 + 0 + 0 = 0.0000\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'Rows 0, 1, 3 of U₄ cancel [0.5, 0.5, 0.5, 0.5]ᵀ identically to 0; Row 2 reinforces to 1.00.',
              'Outcome |10⟩ occurs with certainty P(10) = 1.00, carrying 0 bits of surprise.',
              'Proves that unlike von Neumann entropy (which is unitary invariant), computational-basis Shannon entropy can be reversibly driven back to 0.0000 bits!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{pmatrix} 0 \\\\ 0 \\\\ 1 \\\\ 0 \\end{pmatrix}, \\quad H(X_4) = 0.0000\\text{ bits}',
            probabilityVerificationLatex:
              '0 + 0 + 1.00 + 0 = 1.0000, \\quad H(X_4) = 0.0000\\text{ bits}',
            traceTokens: [
              { tokenId: 'd29-t1-basis', label: 'Reversible H → 0', latex: 'H(X_4) = 0.0000', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'H(X_m): 0.0000 \\xrightarrow{H\\otimes I} 1.0000 \\xrightarrow{CH} 1.5000 \\xrightarrow{\\overline{CH}} 2.0000 \\xrightarrow{(XH)\\otimes H} 0.0000\\text{ bits}'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

I2 = np.eye(2, dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
X = np.array([[0, 1], [1, 0]], dtype=complex)

CH = np.block([[I2, np.zeros((2,2))], [np.zeros((2,2)), H]])
AntiCH = np.block([[H, np.zeros((2,2))], [np.zeros((2,2)), I2]])

layers = [
    ("Layer 1 (H⊗I)",     np.kron(H, I2)),
    ("Layer 2 (CH)",      CH),
    ("Layer 3 (Anti-CH)", AntiCH),
    ("Layer 4 (XH⊗H)",    np.kron(X @ H, H)),
]

def shannon_entropy(probs):
    p = probs[probs > 1e-12]
    return float(-np.sum(p * np.log2(p)))

psi = Statevector([1, 0, 0, 0])
for name, U in layers:
    psi = psi.evolve(U)
    probs = psi.probabilities()
    print(f"{name}: P={np.round(probs, 2)}, H(X)={shannon_entropy(probs):.4f} bits")`,
        expectedOutput: `Layer 1 (H⊗I): P=[0.5 0.  0.5 0. ], H(X)=1.0000 bits
Layer 2 (CH): P=[0.5  0.   0.25 0.25], H(X)=1.5000 bits
Layer 3 (Anti-CH): P=[0.25 0.25 0.25 0.25], H(X)=2.0000 bits
Layer 4 (XH⊗H): P=[0. 0. 1. 0.], H(X)=0.0000 bits`
      },
      useCase: {
        title: 'Quantum Random Number Generation (QRNG) & Cross-Entropy Benchmarking',
        libraryMapping: 'qiskit.quantum_info.shannon_entropy',
        algorithmicRole:
          'QRNG protocols certify full entropy extraction (H(X) = n bits for n qubits), while quantum supremacy experiments use Porter–Thomas output entropy signatures to verify circuit fidelity.',
        classicalAnalogy:
          'Shannon entropy counts the minimum average number of binary guesses needed in a game of "20 Questions" to identify which bitstring appeared.'
      },
      recap: [
        'Surprisal I(x) = −log₂ P(x) measures information gained from observing outcome x in bits.',
        'Shannon entropy H(X) = −∑ P(x) log₂ P(x) lies strictly between 0 bits (certainty) and log₂(d) bits (uniformity).',
        'Dyadic probabilities [0.5, 0, 0.25, 0.25] yield exact H(X) = 1.5000 bits.',
        'Unitary gates can freely raise or lower computational-basis Shannon entropy without changing the purity of the quantum state.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: 0.0,
        defaultRadius: 1,
        caption: 'Hadamard and controlled-Hadamard rotations continuously tune measurement randomness between 0 and 2 bits.'
      }
    },
    {
      id: 'd29-t2',
      dayNumber: 29,
      topicNumber: 2,
      title: 'Joint Entropy & Conditional Entropy',
      subtitle: 'Chain rule H(A, B) = H(A) + H(B|A) and entanglement-induced uncertainty collapse',
      definition: {
        intuition:
          'Joint entropy H(A, B) measures the total uncertainty of measuring two qubits together. Conditional entropy H(B|A) measures how much uncertainty remains in qubit B AFTER you already know the measurement outcome of qubit A. Conditioning never increases classical entropy: H(B|A) ≤ H(B), dropping all the way to 0 bits for maximally entangled Bell pairs.',
        formalLatex:
          'H(A,B) = -\\sum_{a,b} P(a,b)\\log_2 P(a,b), \\qquad H(B|A) = \\sum_a P(a)\\,H(B|A=a) = H(A,B) - H(A)',
        keyTerms: [
          {
            term: 'Joint Entropy H(A, B)',
            traceId: 'd29-t2-joint',
            description: 'Total Shannon entropy of the bivariate distribution P(a, b) across both qubits simultaneously.'
          },
          {
            term: 'Conditional Entropy H(B|A)',
            traceId: 'd29-t2-cond',
            description: 'Remaining average uncertainty in q_B given q_A; satisfies 0 ≤ H(B|A) ≤ H(B) for all classical probability distributions.'
          },
          {
            term: 'Entropy Chain Rule',
            traceId: 'd29-t2-chain',
            description: 'H(A, B) = H(A) + H(B|A) = H(B) + H(A|B), decomposing multi-qubit uncertainty sequentially across subsystems.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'In bipartite quantum systems, classical conditional entropy H(B|A) of Z-basis measurements distinguishes independent qubits (where H(B|A) = H(B)), partially correlated circuits (0 < H(B|A) < H(B)), and perfectly correlated Bell states (where H(B) = 1 bit locally yet H(B|A) = 0 bits!). Note that in full quantum information theory (Day 31), quantum conditional entropy S(B|A) can even become negative—a hallmark of entanglement.',
        quantumDomains: [
          'Bipartite Entanglement Correlation Analysis',
          'Quantum Key Distribution (BB84 Error-Correction Leakage H(A|B))',
          'Multipartite Syndrome Decoding Complexity',
          'Quantum vs. Classical Conditional Uncertainty'
        ],
        coreIdentityLatex:
          'H(A,B) = H(A) + H(B|A) \\le H(A) + H(B), \\qquad |\\Phi^+\\rangle \\implies H(A)=H(B)=1,\\; H(B|A) = 0\\text{ bits}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'H(B|A) = H(A, B) - H(A) = -\\sum_{a,b} P(a,b)\\log_2 P(b|a)',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Joint Entropy H(A, B) Over All Four Bitstrings',
            formulaLatex:
              'H(A,B) = -\\sum_{a,b \\in \\{0,1\\}} P(a,b)\\log_2 P(a,b)',
            explanation:
              'Evaluates the total randomness of the joint 2-qubit measurement outcome (q_A, q_B).',
            traceIds: ['d29-t2-joint']
          },
          {
            stepNumber: 2,
            title: 'Marginalize to Obtain H(A) and H(B)',
            formulaLatex:
              'P(a) = \\sum_b P(a,b), \\qquad P(b) = \\sum_a P(a,b)',
            explanation:
              'Marginal distributions give local single-qubit uncertainties H(A) and H(B) before seeing the partner qubit.',
            traceIds: ['d29-t2-chain']
          },
          {
            stepNumber: 3,
            title: 'Apply the Chain Rule to Extract Conditional Entropy H(B|A)',
            formulaLatex:
              'H(B|A) = H(A,B) - H(A)',
            explanation:
              'Subtracting H(A) isolates the residual uncertainty of q_B once q_A is revealed.',
            traceIds: ['d29-t2-cond', 'd29-t2-chain']
          },
          {
            stepNumber: 4,
            title: 'Verify Subadditivity and Conditioning-Reduces-Entropy',
            formulaLatex:
              '0 \\le H(B|A) \\le H(B) \\iff H(A,B) \\le H(A) + H(B)',
            explanation:
              'Equality H(B|A) = H(B) holds iff q_A and q_B are statistically independent.',
            traceIds: ['d29-t2-cond']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Bipartite Conditioning: From Independent Product (H(B|A)=1) to Entangled Bell Pair (H(B|A)=0)',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, we apply four 4×4 layers: U₁ = H ⊗ H (independent), U₂ = Controlled-H₀→₁ (partially correlated), U₃ = diag(H, I₂) (deterministic q_B), and U₄ = CNOT₀→₁ (maximally entangled Bell state |Φ⁺⟩). At each layer we compute exact H(A, B), H(A), H(B), and H(B|A) = H(A, B) − H(A).',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd29-t2-val-init',
            symbol: '|ψ₀⟩',
            latex: '|\\psi_0\\rangle = |00\\rangle',
            valueDisplay: '[1, 0, 0, 0]ᵀ',
            tag: 'User-Defined',
            explanation: 'Starting computational basis state fed into the 4-layer bipartite circuit.'
          },
          {
            id: 'd29-t2-val-h75',
            symbol: 'H₂(0.25)',
            latex: 'H_2(0.25) = 2 - \\frac{3}{4}\\log_2 3 \\approx 0.811278\\text{ bits}',
            valueDisplay: '0.8113 bits',
            tag: 'Constant',
            explanation: 'Exact binary entropy of a (0.75, 0.25) Bernoulli marginal distribution.'
          },
          {
            id: 'd29-t2-val-hab',
            symbol: 'H(A, B)',
            latex: '2.0000 \\to 1.5000 \\to 1.0000 \\to 1.0000\\text{ bits}',
            valueDisplay: '2.0 → 1.5 → 1.0 → 1.0 bits',
            tag: 'Formula-Defined',
            explanation: 'Exact joint Shannon entropy of both qubits across the four layers.'
          },
          {
            id: 'd29-t2-val-hba',
            symbol: 'H(B|A)',
            latex: '1.0000 \\to 0.5000 \\to 0.0000 \\to 0.0000\\text{ bits}',
            valueDisplay: '1.0 → 0.5 → 0.0 → 0.0 bits',
            tag: 'Formula-Defined',
            explanation: 'Exact conditional entropy H(A,B) − H(A) showing how correlations collapse residual uncertainty.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Independent Superposition H ⊗ H: H(B|A) = H(B) = 1.0000 Bit',
            gateName: 'U₁ = H ⊗ H',
            matrixLatex:
              'U_1 = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\qquad H(B|A) = H(A,B) - H(A)',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [0.5, 0.5, 0.5, 0.5]^T \\implies P_1 = [0.25, 0.25, 0.25, 0.25]',
              'H(A,B) = 2.0000, \\quad H(A) = 1.0000, \\quad H(B) = 1.0000',
              'H(B|A) = 2.0000 - 1.0000 = 1.0000 = H(B)\\; (\\text{Zero Correlation})'
            ],
            arithmeticBreakdown: [
              'All four outcomes have probability 0.25, giving H(A, B) = 2.0000 bits.',
              'Both marginals are uniform [0.50, 0.50], giving H(A) = H(B) = 1.0000 bit.',
              'Chain rule: H(B|A) = 2.0 − 1.0 = 1.0000 bit = H(B): observing q_A reveals nothing about q_B.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{2}[1,1,1,1]^T, \\quad H(A,B)=2.0,\\; H(B|A)=1.0\\text{ bit}',
            probabilityVerificationLatex:
              'H(A,B) = H(A) + H(B|A) \\iff 2.0 = 1.0 + 1.0',
            traceTokens: [
              { tokenId: 'd29-t2-joint', label: 'H(A,B) = 2.0', latex: 'H(A,B)=2.0', role: 'intermediate' },
              { tokenId: 'd29-t2-cond', label: 'H(B|A) = 1.0', latex: 'H(B|A)=1.0', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Controlled-Hadamard diag(I₂, H) Cuts Conditional Entropy to H(B|A) = 0.5000 < H(B) = 0.8113',
            gateName: 'U₂ = Controlled-H₀→₁',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & \\tfrac{1}{\\sqrt{2}} & \\tfrac{1}{\\sqrt{2}} \\\\ 0 & 0 & \\tfrac{1}{\\sqrt{2}} & -\\tfrac{1}{\\sqrt{2}} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\qquad H(B|A) = H(A,B) - H(A) = \\sum_a P(a)H(B|A=a)',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = [0.5,\\; 0.5,\\; 1/\\sqrt{2},\\; 0]^T \\implies P_2 = [0.25,\\; 0.25,\\; 0.50,\\; 0]',
              'P(A)=[0.5, 0.5] \\Rightarrow H(A)=1.0000; \\quad P(B)=[0.75, 0.25] \\Rightarrow H(B)=0.8113',
              'H(A,B) = 0.25(2)+0.25(2)+0.50(1) = 1.5000 \\implies H(B|A) = 1.5000 - 1.0000 = 0.5000\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'Bottom block rotates [0.5, 0.5]ᵀ back to [1/√2, 0]ᵀ, making q_B = 0 deterministic whenever q_A = 1!',
              'Marginal P(B=0) = 0.25 + 0.50 = 0.75 and P(B=1) = 0.25, so H(B) = 2 − (3/4)log₂(3) = 0.8113 bits.',
              'Direct conditional check: 0.5·H(B|A=0) + 0.5·H(B|A=1) = 0.5(1.0) + 0.5(0.0) = 0.5000 bits.',
              'Confirms conditioning strictly reduces uncertainty: H(B|A) = 0.5000 < H(B) = 0.8113!'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.5, 0.5, 1/\\sqrt{2}, 0]^T, \\quad H(B|A)=0.5000 < H(B)=0.8113',
            probabilityVerificationLatex:
              'H(A,B) = H(A) + H(B|A) \\iff 1.5000 = 1.0000 + 0.5000',
            traceTokens: [
              { tokenId: 'd29-t2-chain', label: '1.5 = 1.0 + 0.5', latex: 'H(B|A)=0.5000', role: 'output' },
              { tokenId: 'd29-t2-cond', label: '0.5000 < 0.8113', latex: 'H(B|A) < H(B)', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Anti-Controlled-Hadamard diag(H, I₂) Collapses q_B to Deterministic |0⟩ (H(B) = H(B|A) = 0)',
            gateName: 'U₃ = diag(H, I₂)',
            matrixLatex:
              'U_3 = \\begin{pmatrix} \\tfrac{1}{\\sqrt{2}} & \\tfrac{1}{\\sqrt{2}} & 0 & 0 \\\\ \\tfrac{1}{\\sqrt{2}} & -\\tfrac{1}{\\sqrt{2}} & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\qquad H(B|A) = H(A,B) - H(A)',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = [1/\\sqrt{2},\\; 0,\\; 1/\\sqrt{2},\\; 0]^T \\implies P_3 = [0.50,\\; 0,\\; 0.50,\\; 0]',
              'H(A,B) = 1.0000, \\quad H(A) = 1.0000, \\quad H(B) = 0.0000',
              'H(B|A) = 1.0000 - 1.0000 = 0.0000\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'Top block maps [0.5, 0.5]ᵀ → [1/√2, 0]ᵀ, factoring the state into |+⟩ ⊗ |0⟩.',
              'Qubit q_B is deterministically 0, so both H(B) = 0 and H(B|A) = 0.',
              'All 1.0000 bit of joint entropy resides exclusively in qubit q_A.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = |+0\\rangle, \\quad H(A)=1.0,\\; H(B)=0.0,\\; H(B|A)=0.0',
            probabilityVerificationLatex:
              'H(A,B) = H(A) + H(B|A) \\iff 1.0 = 1.0 + 0.0',
            traceTokens: [
              { tokenId: 'd29-t2-joint', label: 'H(A,B) = 1.0', latex: 'H(A,B)=1.0', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Bell Entangler CNOT₀→₁ Raises H(B) → 1.0 Bit While Keeping H(B|A) = 0.0000 Bits!',
            gateName: 'U₄ = CNOT₀→₁',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\qquad H(B|A) = H(A,B) - H(A)',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = [1/\\sqrt{2},\\; 0,\\; 0,\\; 1/\\sqrt{2}]^T = |\\Phi^+\\rangle \\implies P_4 = [0.50,\\; 0,\\; 0,\\; 0.50]',
              'H(A,B) = 1.0000, \\quad H(A) = 1.0000, \\quad H(B) = 1.0000',
              'H(B|A) = 1.0000 - 1.0000 = 0.0000\\text{ bits} \\ll H(B) = 1.0000\\text{ bit}'
            ],
            arithmeticBreakdown: [
              'CNOT maps |10⟩ → |11⟩, creating the maximally entangled Bell pair |Φ⁺⟩.',
              'Locally, BOTH qubits look completely random: H(A) = 1.0 bit and H(B) = 1.0 bit.',
              'Yet jointly H(A, B) = 1.0 bit (only |00⟩ and |11⟩ occur), so H(B|A) = 1.0 − 1.0 = 0.0000 bits: knowing q_A predicts q_B with 100% certainty!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = |\\Phi^+\\rangle, \\quad H(A)=H(B)=1.0,\\; H(B|A)=0.0000\\text{ bits}',
            probabilityVerificationLatex:
              'H(A,B) = 1.0 < H(A)+H(B) = 2.0, \\quad H(B|A) = 0.0000\\text{ bits}',
            traceTokens: [
              { tokenId: 'd29-t2-cond', label: 'Entangled H(B|A) = 0', latex: 'H(B|A)=0,\\; H(B)=1', role: 'output' },
              { tokenId: 'd29-t2-chain', label: '1.0 = 1.0 + 0.0', latex: 'H(A,B)=H(A)+0', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'H(B): 1.0000 \\to 0.8113 \\to 0.0000 \\to 1.0000; \\qquad H(B|A): 1.0000 \\to 0.5000 \\to 0.0000 \\to 0.0000\\text{ bits}'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

I2 = np.eye(2, dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)
CH = np.block([[I2, np.zeros((2,2))], [np.zeros((2,2)), H]])
AntiCH = np.block([[H, np.zeros((2,2))], [np.zeros((2,2)), I2]])

def H_bits(p):
    p = np.asarray(p)
    p = p[p > 1e-12]
    return float(-np.sum(p * np.log2(p)))

layers = [
    ("Layer 1 (H⊗H)",     np.kron(H, H)),
    ("Layer 2 (CH)",      CH),
    ("Layer 3 (Anti-CH)", AntiCH),
    ("Layer 4 (CNOT)",    CNOT),
]

psi = Statevector([1, 0, 0, 0])
for name, U in layers:
    psi = psi.evolve(U)
    p = psi.probabilities()
    pA = [p[0] + p[1], p[2] + p[3]]
    pB = [p[0] + p[2], p[1] + p[3]]
    hab, ha, hb = H_bits(p), H_bits(pA), H_bits(pB)
    print(f"{name}: H(A,B)={hab:.4f}, H(A)={ha:.4f}, H(B)={hb:.4f}, H(B|A)={hab - ha:.4f}")`,
        expectedOutput: `Layer 1 (H⊗H): H(A,B)=2.0000, H(A)=1.0000, H(B)=1.0000, H(B|A)=1.0000
Layer 2 (CH): H(A,B)=1.5000, H(A)=1.0000, H(B)=0.8113, H(B|A)=0.5000
Layer 3 (Anti-CH): H(A,B)=1.0000, H(A)=1.0000, H(B)=0.0000, H(B|A)=0.0000
Layer 4 (CNOT): H(A,B)=1.0000, H(A)=1.0000, H(B)=1.0000, H(B|A)=0.0000`
      },
      useCase: {
        title: 'Information Reconciliation & Privacy Amplification in BB84 Quantum Key Distribution',
        libraryMapping: 'qiskit.quantum_info.Statevector & scipy.stats.entropy',
        algorithmicRole:
          'In QKD, Alice and Bob must exchange at least H(A|B) bits of classical error-correction parity information per sifted key bit to eliminate noise discrepancies before distilling a secret key.',
        classicalAnalogy:
          'If two sealed envelopes always contain matching colors (red/red or blue/blue), each envelope looks 100% unpredictable alone (1 bit), yet opening the first drops uncertainty about the second to 0 bits.'
      },
      recap: [
        'Joint entropy H(A, B) captures total uncertainty across both qubits, obeying subadditivity H(A, B) ≤ H(A) + H(B).',
        'Conditional entropy H(B|A) = H(A, B) − H(A) quantifies uncertainty remaining in q_B once q_A is measured.',
        'Conditioning never increases classical entropy: 0 ≤ H(B|A) ≤ H(B), with equality iff A and B are independent.',
        'In Bell state |Φ⁺⟩, local entropies are maximal (1.0 bit each) while conditional entropy collapses to H(B|A) = 0.0000 bits.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: 0.7854,
        defaultRadius: 1,
        caption: 'Controlled gates shift probability out of the product manifold, driving conditional entropy H(B|A) strictly below H(B).'
      }
    },
    {
      id: 'd29-t3',
      dayNumber: 29,
      topicNumber: 3,
      title: 'Mutual Information I(X; Y) & Kullback-Leibler (KL) Divergence',
      subtitle: 'Measuring shared classical information across qubits and relative entropy from target distributions',
      definition: {
        intuition:
          'Mutual information I(A; B) measures how many bits of information observing qubit A reveals about qubit B—it equals zero for independent variables and peaks at 1 bit for maximally correlated Bell states. Kullback-Leibler (KL) divergence D_KL(P ‖ Q) measures the asymmetric information penalty (in bits) incurred when approximating true distribution P with a model distribution Q.',
        formalLatex:
          'I(A;B) = H(A)+H(B)-H(A,B) = D_{\\text{KL}}(P_{AB}\\|P_A\\otimes P_B); \\qquad D_{\\text{KL}}(P\\|Q) = \\sum_x P(x)\\log_2\\frac{P(x)}{Q(x)} \\ge 0',
        keyTerms: [
          {
            term: 'Mutual Information I(A; B)',
            traceId: 'd29-t3-mi',
            description: 'Symmetric, non-negative correlation measure equal to H(B) − H(B|A) = H(A) + H(B) − H(A, B); zero iff A and B are independent.'
          },
          {
            term: 'KL Divergence (Relative Entropy)',
            traceId: 'd29-t3-kl',
            description: 'Non-negative directed divergence D_KL(P ‖ Q) ≥ 0 (Gibbs’ inequality), vanishing iff P = Q identically.'
          },
          {
            term: 'Uniform-Reference Identity',
            traceId: 'd29-t3-unif',
            description: 'For uniform target U = [1/4, 1/4, 1/4, 1/4], D_KL(P ‖ U) = log₂(4) − H(P) = 2 − H(P) bits.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'KL divergence is the standard loss function for training Quantum Circuit Born Machines (QCBMs) and benchmarking how closely noisy hardware output distributions match ideal target distributions. Mutual information quantifies classical correlation capacity across entangled pairs, directly governing Bell-pair communication protocols and forming the classical limit of Quantum Mutual Information I(A:B) = S(A) + S(B) − S(AB).',
        quantumDomains: [
          'Quantum Circuit Born Machine (QCBM) Training Loss',
          'Hardware Output Distribution Benchmarking',
          'Bipartite Correlation & Entanglement Witnessing',
          'Quantum Channel Classical Capacity Maximization'
        ],
        coreIdentityLatex:
          'I(A;B) = D_{\\text{KL}}(P_{AB} \\| P_A \\otimes P_B) \\ge 0, \\qquad D_{\\text{KL}}(P \\| U_4) = 2.0000 - H(P)\\text{ bits}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'I(A;B) = H(A) + H(B) - H(A,B), \\qquad D_{\\text{KL}}(P \\| U) = \\sum_{x} P(x)\\log_2\\!\\left(\\frac{P(x)}{0.25}\\right) = 2 - H(P)',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Joint & Marginal Entropies H(A, B), H(A), H(B)',
            formulaLatex:
              'H(A) = H(P_A), \\quad H(B) = H(P_B), \\quad H(A,B) = H(P_{AB})',
            explanation:
              'All three entropies are extracted directly from the 2-qubit Born probability table P(a, b).',
            traceIds: ['d29-t3-mi']
          },
          {
            stepNumber: 2,
            title: 'Evaluate Mutual Information I(A; B) = H(A) + H(B) − H(A, B)',
            formulaLatex:
              'I(A;B) = \\sum_{a,b} P(a,b)\\log_2\\frac{P(a,b)}{P(a)P(b)} \\ge 0',
            explanation:
              'Captures total statistical correlation (linear AND nonlinear) between the two measured qubits.',
            traceIds: ['d29-t3-mi']
          },
          {
            stepNumber: 3,
            title: 'Evaluate KL Divergence D_KL(P ‖ U) Against Uniform Reference U = [0.25, 0.25, 0.25, 0.25]',
            formulaLatex:
              'D_{\\text{KL}}(P \\| U) = \\sum_{P(x)>0} P(x)\\left(\\log_2 P(x) - \\log_2 \\tfrac{1}{4}\\right) = 2 - H(P)',
            explanation:
              'Measures exact distance (in bits of negentropy) from the maximally random 2-qubit uniform state.',
            traceIds: ['d29-t3-kl', 'd29-t3-unif']
          },
          {
            stepNumber: 4,
            title: 'Verify Gibbs’ Inequality D_KL ≥ 0 and Non-Negativity of I(A; B)',
            formulaLatex:
              'I(A;B) \\ge 0, \\qquad D_{\\text{KL}}(P\\|U) \\ge 0',
            explanation:
              'Both quantities remain strictly non-negative across all unitary layers, rising as entanglement or state concentration increases.',
            traceIds: ['d29-t3-kl']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer QCBM & Entanglement Evolution: Tracking I(A; B) and D_KL(P ‖ U) Across Separable & Bell States',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, we apply four 4×4 unitary layers: U₁ = R_y(π/3) ⊗ H, U₂ = CNOT₀→₁ · (I₂ ⊗ H), U₃ = (R_y(π/6) ⊗ I₂) · CNOT₀→₁, and U₄ = CNOT₀→₁. At each layer we compute exact mutual information I(A; B) (jumping 0 → 0.8113 → 0 → 1.0000 bits!) and KL divergence D_KL(P ‖ U) from the uniform target U = [0.25, 0.25, 0.25, 0.25].',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd29-t3-val-angles',
            symbol: 'π/3, π/6',
            latex: '\\theta_1 = \\frac{\\pi}{3}, \\quad \\theta_3 = \\frac{\\pi}{6}',
            valueDisplay: '60° and 30° Y-rotations',
            tag: 'User-Defined',
            explanation: 'Rotation angles stepping q_A from P(1) = 0.25 (partially biased) to P(1) = 0.50 (balanced).'
          },
          {
            id: 'd29-t3-val-U',
            symbol: 'U',
            latex: 'U = [0.25,\\; 0.25,\\; 0.25,\\; 0.25]^T',
            valueDisplay: 'Uniform 2-qubit reference',
            tag: 'Constant',
            explanation: 'Uniform 4-outcome target distribution used to compute D_KL(P ‖ U) = 2 − H(P).'
          },
          {
            id: 'd29-t3-val-mi',
            symbol: 'I(A; B)',
            latex: '0.0000 \\to 0.8113 \\to 0.0000 \\to 1.0000\\text{ bits}',
            valueDisplay: '0.0000 → 0.8113 → 0.0000 → 1.0000',
            tag: 'Formula-Defined',
            explanation: 'Exact mutual information across the four layers, surging whenever CNOT creates bipartite entanglement.'
          },
          {
            id: 'd29-t3-val-kl',
            symbol: 'D_KL(P ‖ U)',
            latex: '0.1887 \\to 1.1887 \\to 1.0000 \\to 1.0000\\text{ bits}',
            valueDisplay: '0.1887 → 1.1887 → 1.0000 → 1.0000',
            tag: 'Formula-Defined',
            explanation: 'Exact Kullback-Leibler divergence from uniformity at each layer.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Biased Product State R_y(π/3) ⊗ H: Zero Mutual Information & Low KL Divergence (0.1887 Bits)',
            gateName: 'U₁ = R_y(π/3) ⊗ H',
            matrixLatex:
              'U_1 = \\frac{1}{2\\sqrt{2}}\\begin{pmatrix} \\sqrt{3} & \\sqrt{3} & -1 & -1 \\\\ \\sqrt{3} & -\\sqrt{3} & -1 & 1 \\\\ 1 & 1 & \\sqrt{3} & \\sqrt{3} \\\\ 1 & -1 & \\sqrt{3} & -\\sqrt{3} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\quad I(A;B)=H(A)+H(B)-H(A,B), \\quad D_{\\text{KL}}(P_1\\|U)=2-H(A,B)',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\frac{1}{2\\sqrt{2}}[\\sqrt{3},\\; \\sqrt{3},\\; 1,\\; 1]^T \\implies P_1 = [0.375,\\; 0.375,\\; 0.125,\\; 0.125]',
              'H(A)=0.8113,\\; H(B)=1.0000,\\; H(A,B)=1.8113 \\implies I(A;B) = 0.0000\\text{ bits}',
              'D_{\\text{KL}}(P_1 \\| U) = 2.0000 - 1.8113 = 0.1887\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'Probabilities factor exactly as P_A ⊗ P_B = [0.75, 0.25] ⊗ [0.50, 0.50] = [0.375, 0.375, 0.125, 0.125].',
              'Joint entropy: H(A, B) = H(A) + H(B) = 0.8113 + 1.0000 = 1.8113 bits → I(A; B) = 0.0000 bits.',
              'Direct KL check: 0.75 log₂(0.375/0.25) + 0.25 log₂(0.125/0.25) = 0.75 log₂(1.5) − 0.25 = 0.4387 − 0.25 = 0.1887 bits!'
            ],
            outputStateLatex:
              'P_1 = [0.375, 0.375, 0.125, 0.125], \\quad I(A;B)=0.0000,\\; D_{\\text{KL}}=0.1887',
            probabilityVerificationLatex:
              '0.375+0.375+0.125+0.125 = 1.0000, \\quad I(A;B)=0,\\; D_{\\text{KL}}=0.1887\\text{ bits}',
            traceTokens: [
              { tokenId: 'd29-t3-mi', label: 'I = 0.0000 bits', latex: 'I(A;B)=0', role: 'output' },
              { tokenId: 'd29-t3-kl', label: 'D_KL = 0.1887 bits', latex: 'D_{\\text{KL}}=0.1887', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Partial Entanglement CNOT₀→₁·(I₂ ⊗ H) Generates I(A; B) = 0.8113 Bits & Raises D_KL = 1.1887 Bits',
            gateName: 'U₂ = CNOT₀→₁ · (I₂ ⊗ H)',
            matrixLatex:
              'U_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & -1 \\\\ 0 & 0 & 1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\quad I(A;B)=H(A)+H(B)-H(A,B), \\quad D_{\\text{KL}}(P_2\\|U)=2-H(A,B)',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = [\\sqrt{3}/2,\\; 0,\\; 0,\\; 1/2]^T \\implies P_2 = [0.75,\\; 0,\\; 0,\\; 0.25]',
              'H(A)=0.8113,\\; H(B)=0.8113,\\; H(A,B)=0.8113 \\implies I(A;B) = 0.8113\\text{ bits}',
              'D_{\\text{KL}}(P_2 \\| U) = 2.0000 - 0.8113 = 1.1887\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'I₂ ⊗ H collapses q_B back to |0⟩, and CNOT flips |10⟩ → |11⟩, yielding (√3/2)|00⟩ + (1/2)|11⟩.',
              'Both marginals share H(A) = H(B) = 0.8113 bits, and H(A, B) = 0.8113 bits because q_A = q_B identically.',
              'Mutual information leaps from 0 to 0.8113 + 0.8113 − 0.8113 = 0.8113 bits.',
              'KL divergence from uniform rises by +1.0000 bit to 1.1887 bits (0.75 log₂ 3 = 1.1887).'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{\\sqrt{3}}{2}|00\\rangle + \\frac{1}{2}|11\\rangle, \\quad I(A;B)=0.8113,\\; D_{\\text{KL}}=1.1887',
            probabilityVerificationLatex:
              '0.75 + 0.25 = 1.0000, \\quad I(A;B)=0.8113,\\; D_{\\text{KL}}=1.1887\\text{ bits}',
            traceTokens: [
              { tokenId: 'd29-t3-mi', label: 'I = 0.8113 bits', latex: 'I(A;B)=0.8113', role: 'output' },
              { tokenId: 'd29-t3-unif', label: 'D_KL = 1.1887 bits', latex: '2-0.8113=1.1887', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Disentangling Rotation (R_y(π/6) ⊗ I₂)·CNOT₀→₁ Resets I(A; B) = 0 & Balances q_A',
            gateName: 'U₃ = (R_y(π/6) ⊗ I₂) · CNOT₀→₁',
            matrixLatex:
              'U_3 = \\begin{pmatrix} \\cos\\frac{\\pi}{12} & 0 & 0 & -\\sin\\frac{\\pi}{12} \\\\ 0 & \\cos\\frac{\\pi}{12} & -\\sin\\frac{\\pi}{12} & 0 \\\\ \\sin\\frac{\\pi}{12} & 0 & 0 & \\cos\\frac{\\pi}{12} \\\\ 0 & \\sin\\frac{\\pi}{12} & \\cos\\frac{\\pi}{12} & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\quad I(A;B)=H(A)+H(B)-H(A,B), \\quad D_{\\text{KL}}(P_3\\|U)=2-H(A,B)',
            substitutionStepsLatex: [
              '\\cos\\tfrac{\\pi}{12}\\cos\\tfrac{\\pi}{6} - \\sin\\tfrac{\\pi}{12}\\sin\\tfrac{\\pi}{6} = \\cos\\tfrac{\\pi}{4} = \\frac{1}{\\sqrt{2}}',
              '|\\psi_3\\rangle = [1/\\sqrt{2},\\; 0,\\; 1/\\sqrt{2},\\; 0]^T \\implies P_3 = [0.50,\\; 0,\\; 0.50,\\; 0]',
              'H(A)=1.0,\\; H(B)=0,\\; H(A,B)=1.0 \\implies I(A;B)=0.0000, \\quad D_{\\text{KL}}(P_3\\|U) = 1.0000\\text{ bit}'
            ],
            arithmeticBreakdown: [
              'CNOT first disentangles |ψ₂⟩ into R_y(π/3)|0⟩ ⊗ |0⟩; R_y(π/6) then advances the angle cleanly from π/3 to π/2.',
              'Resulting state |+0⟩ has P = [0.50, 0, 0.50, 0], so H(A) = H(A,B) = 1.0000 and H(B) = 0.',
              'Mutual information returns to 0.0000 bits; KL divergence from uniform is exactly 2 − 1 = 1.0000 bit.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = |+0\\rangle, \\quad I(A;B)=0.0000,\\; D_{\\text{KL}}=1.0000\\text{ bit}',
            probabilityVerificationLatex:
              '0.50 + 0.50 = 1.0000, \\quad I(A;B)=0,\\; D_{\\text{KL}}=1.0000\\text{ bit}',
            traceTokens: [
              { tokenId: 'd29-t3-mi', label: 'I = 0.0000 bits', latex: 'I(A;B)=0', role: 'output' },
              { tokenId: 'd29-t3-kl', label: 'D_KL = 1.0000 bit', latex: 'D_{\\text{KL}}=1.0000', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Maximal Entangler CNOT₀→₁ Saturates Bipartite Mutual Information at I(A; B) = 1.0000 Bit',
            gateName: 'U₄ = CNOT₀→₁',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\quad I(A;B)=H(A)+H(B)-H(A,B), \\quad D_{\\text{KL}}(P_4\\|U)=2-H(A,B)',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = [1/\\sqrt{2},\\; 0,\\; 0,\\; 1/\\sqrt{2}]^T = |\\Phi^+\\rangle \\implies P_4 = [0.50,\\; 0,\\; 0,\\; 0.50]',
              'H(A)=1.0000,\\; H(B)=1.0000,\\; H(A,B)=1.0000 \\implies I(A;B) = 1.0000\\text{ bit}',
              'D_{\\text{KL}}(P_4 \\| U) = 2.0000 - 1.0000 = 1.0000\\text{ bit}'
            ],
            arithmeticBreakdown: [
              'CNOT transforms |+0⟩ into Bell state |Φ⁺⟩ with P(00) = P(11) = 0.50.',
              'Mutual information reaches the maximum classical 1-qubit-per-side bound: I(A; B) = 1 + 1 − 1 = 1.0000 bit!',
              'Notice D_KL(P₄ ‖ P_A ⊗ P_B) = 0.5 log₂(0.5/0.25) + 0.5 log₂(0.5/0.25) = 1.0000 bit = I(A; B) identically!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = |\\Phi^+\\rangle, \\quad I(A;B)=1.0000\\text{ bit (Max)},\\; D_{\\text{KL}}(P_4\\|U)=1.0000\\text{ bit}',
            probabilityVerificationLatex:
              '0.50 + 0.50 = 1.0000, \\quad I(A;B) = D_{\\text{KL}}(P_{AB}\\|P_A\\otimes P_B) = 1.0000\\text{ bit}',
            traceTokens: [
              { tokenId: 'd29-t3-mi', label: 'Max I = 1.0000 bit', latex: 'I(A;B)=1.0000', role: 'output' },
              { tokenId: 'd29-t3-unif', label: 'D_KL = 1.0000 bit', latex: 'D_{\\text{KL}}=1.0000', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'I(A;B): 0.0000 \\to 0.8113 \\to 0.0000 \\to 1.0000\\text{ bits}; \\qquad D_{\\text{KL}}(P_m\\|U): 0.1887 \\to 1.1887 \\to 1.0000 \\to 1.0000\\text{ bits}'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

Ry = lambda t: np.array([[np.cos(t/2), -np.sin(t/2)], [np.sin(t/2), np.cos(t/2)]], dtype=complex)
I2 = np.eye(2, dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

def H_bits(p):
    p = np.asarray(p)
    p = p[p > 1e-12]
    return float(-np.sum(p * np.log2(p)))

layers = [
    ("Layer 1", np.kron(Ry(np.pi/3), H)),
    ("Layer 2", CNOT @ np.kron(I2, H)),
    ("Layer 3", np.kron(Ry(np.pi/6), I2) @ CNOT),
    ("Layer 4", CNOT),
]

psi = Statevector([1, 0, 0, 0])
for name, U in layers:
    psi = psi.evolve(U)
    p = psi.probabilities()
    pA = [p[0] + p[1], p[2] + p[3]]
    pB = [p[0] + p[2], p[1] + p[3]]
    hab, ha, hb = H_bits(p), H_bits(pA), H_bits(pB)
    mi = ha + hb - hab
    kl_unif = 2.0 - hab
    print(f"{name}: I(A;B)={mi:.4f} bits, D_KL(P||U)={kl_unif:.4f} bits")`,
        expectedOutput: `Layer 1: I(A;B)=0.0000 bits, D_KL(P||U)=0.1887 bits
Layer 2: I(A;B)=0.8113 bits, D_KL(P||U)=1.1887 bits
Layer 3: I(A;B)=0.0000 bits, D_KL(P||U)=1.0000 bits
Layer 4: I(A;B)=1.0000 bits, D_KL(P||U)=1.0000 bits`
      },
      useCase: {
        title: 'Training Generative Quantum Circuit Born Machines (QCBMs)',
        libraryMapping: 'pennylane.qnode & scipy.special.rel_entr',
        algorithmicRole:
          'QCBMs minimize D_KL(P_data ‖ P_circuit(θ)) via parameter-shift gradients to teach a quantum circuit to sample complex financial or molecular probability distributions.',
        classicalAnalogy:
          'KL divergence is the extra bits per message you waste if you build a Morse-code table for English frequencies but try to transmit French text.'
      },
      recap: [
        'Mutual information I(A; B) = H(A) + H(B) − H(A, B) = D_KL(P_AB ‖ P_A ⊗ P_B) is symmetric and non-negative.',
        'Separable product states have I(A; B) = 0 bits; maximally entangled Bell states achieve I(A; B) = 1.0000 bit in the Z basis.',
        'KL divergence D_KL(P ‖ Q) ≥ 0 is asymmetric and equals 0 if and only if P = Q.',
        'Relative to the 2-qubit uniform distribution U, D_KL(P ‖ U) = 2 − H(P) measures exact departure from maximum randomness.'
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 1.0472,
        defaultPhi: 0.0,
        defaultRadius: 1,
        caption: 'Advancing the control rotation from π/3 to π/2 increases CNOT-induced mutual information from 0.8113 to 1.0000 bit.'
      }
    },
    {
      id: 'd29-t4',
      dayNumber: 29,
      topicNumber: 4,
      title: 'Shannon Source Coding & Noisy Channel Capacity Theorems',
      subtitle: 'Fundamental compression limit L ≥ H(X) and Binary Symmetric Channel capacity C = 1 − H₂(p)',
      definition: {
        intuition:
          'Shannon’s two pillar theorems define the absolute physical speed limits of data compression and noisy communication. The Source Coding Theorem proves you cannot losslessly compress a source below its entropy H(X) bits/symbol. The Noisy Channel Coding Theorem proves you can send data with arbitrarily small error across a noisy channel if and only if your transmission rate R stays below channel capacity C = max I(X; Y).',
        formalLatex:
          '\\text{Source Coding: } L_{\\min} = H(X); \\qquad \\text{Noisy Channel Capacity: } C = \\max_{P_X} I(X;Y), \\qquad C_{\\text{BSC}}(p) = 1 - H_2(p)',
        keyTerms: [
          {
            term: 'Source Coding Lower Bound',
            traceId: 'd29-t4-source',
            description: 'Any lossless prefix-free code has expected length L ≥ H(X) bits/symbol; quantum analog is Schumacher compression S(ρ).'
          },
          {
            term: 'Binary Symmetric Channel BSC(p)',
            traceId: 'd29-t4-bsc',
            description: 'Flips each transmitted bit independently with probability p; models quantum bit-flip readout errors induced by an environment ancilla.'
          },
          {
            term: 'Channel Capacity C = 1 − H₂(p)',
            traceId: 'd29-t4-cap',
            description: 'Maximum reliably transmissible bits per channel use: 0 bits/use at p = 0.50 (pure noise) up to 1.0000 bit/use at p = 0.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Every physical qubit undergoes readout bit-flip noise modeled by a Binary Symmetric Channel BSC(p) coupled to an environment ancilla q_A. Shannon’s capacity C = 1 − H₂(p) sets the exact rate ceiling for classical communication over noisy quantum links, underpins Quantum Error Correction threshold theory (hashing bound R = 1 − H₂(p)), and generalizes to Holevo’s bound (Day 31) and Schumacher quantum data compression.',
        quantumDomains: [
          'Quantum Readout Error Channels & Syndrome Compression',
          'Quantum Error Correction Hashing Bound (1 − H₂(p))',
          'Schumacher Quantum Data Compression (S(ρ) Qubits)',
          'Holevo Capacity & Classical Communication Over Quantum Channels'
        ],
        coreIdentityLatex:
          'H_2(p) = -p\\log_2 p - (1-p)\\log_2(1-p), \\qquad C_{\\text{BSC}}(p) = 1 - H_2(p), \\qquad L_{\\text{syndrome}} \\ge H_2(p)'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'H_2(p) = -p\\log_2 p - (1-p)\\log_2(1-p), \\qquad C_{\\text{BSC}}(p) = 1 - H_2(p), \\qquad R < C_{\\text{BSC}}(p)',
        steps: [
          {
            stepNumber: 1,
            title: 'Extract Bit-Flip Error Probability p from Environment Ancilla q_A',
            formulaLatex:
              'p = P(\\text{error}) = P(q_A = 1)',
            explanation:
              'When ancilla q_A controls a CNOT bit-flip onto data qubit q_B, p = P(q_A = 1) is the exact BSC crossover probability.',
            traceIds: ['d29-t4-bsc']
          },
          {
            stepNumber: 2,
            title: 'Compute Binary Entropy H₂(p) (Minimum Error-Syndrome Compression Length)',
            formulaLatex:
              'H_2(p) = -p\\log_2 p - (1-p)\\log_2(1-p)',
            explanation:
              'By Shannon’s Source Coding Theorem, recording the error syndrome stream requires at least H₂(p) bits per qubit.',
            traceIds: ['d29-t4-source']
          },
          {
            stepNumber: 3,
            title: 'Evaluate Exact BSC Channel Capacity C(p) = 1 − H₂(p)',
            formulaLatex:
              'C_{\\text{BSC}}(p) = \\max_{P_X} [H(Y) - H(Y|X)] = 1 - H_2(p)',
            explanation:
              'Achieved by uniform input P(X=0)=P(X=1)=0.5 so H(Y)=1 bit and noise uncertainty H(Y|X)=H₂(p).',
            traceIds: ['d29-t4-cap']
          },
          {
            stepNumber: 4,
            title: 'Interpret Capacity Recovery Across Error Suppression Layers',
            formulaLatex:
              'p: 0.50 \\to 0.25 \\to 0.125 \\to 0.00 \\implies C: 0.0000 \\to 0.1887 \\to 0.4564 \\to 1.0000\\text{ bits/use}',
            explanation:
              'Halving the error rate shrinks syndrome entropy H₂(p) and unlocks rapid gains in reliable channel capacity.',
            traceIds: ['d29-t4-cap', 'd29-t4-source']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Quantum Bit-Flip Channel Purification: Exact Source Coding Bounds & BSC Capacity Recovery',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ (q_A = bit-flip noise ancilla, q_B = data qubit), we apply four 4×4 unitary layers that step the bit-flip error rate p through exact powers of 1/2: p ∈ {0.50, 0.25, 0.125, 0.00}, using U₁ = H ⊗ I₂, U₂ = R_y(−π/6) ⊗ I₂, U₃ = CNOT₀→₁ · (R_y(δ₃) ⊗ I₂) with δ₃ = 2 arcsin(1/√8) − π/3, and U₄ = (R_y(−θ_err) ⊗ I₂) · CNOT₀→₁. At each layer we verify exact syndrome entropy H₂(p) and BSC capacity C = 1 − H₂(p).',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd29-t4-val-angles',
            symbol: 'θ_err, δ₃',
            latex: '\\theta_{\\text{err}} = 2\\arcsin(1/\\sqrt{8}) \\approx 0.722734, \\quad \\delta_3 = \\theta_{\\text{err}} - \\frac{\\pi}{3} \\approx -0.324463\\text{ rad}',
            valueDisplay: 'θ_err = 0.7227 rad, δ₃ = −0.3245 rad',
            tag: 'User-Defined',
            explanation: 'Ancilla suppression angles tuning the bit-flip error probability cleanly from 0.25 to 0.125 and 0.00.'
          },
          {
            id: 'd29-t4-val-log7',
            symbol: 'log₂ 3, log₂ 7',
            latex: '\\log_2 3 \\approx 1.584963, \\qquad \\log_2 7 \\approx 2.807355',
            valueDisplay: '1.5850 & 2.8074',
            tag: 'Constant',
            explanation: 'Exact base-2 logarithmic constants yielding H₂(0.25) = 0.8113 and H₂(0.125) = 0.5436 bits.'
          },
          {
            id: 'd29-t4-val-h2',
            symbol: 'H₂(p_m)',
            latex: '1.0000 \\to 0.8113 \\to 0.5436 \\to 0.0000\\text{ bits}',
            valueDisplay: '1.0000 → 0.8113 → 0.5436 → 0.0000',
            tag: 'Formula-Defined',
            explanation: 'Shannon Source Coding lower bound on bits needed to compress the error-syndrome stream.'
          },
          {
            id: 'd29-t4-val-cap',
            symbol: 'C_BSC(p_m)',
            latex: '0.0000 \\to 0.1887 \\to 0.4564 \\to 1.0000\\text{ bits/use}',
            valueDisplay: '0.0000 → 0.1887 → 0.4564 → 1.0000',
            tag: 'Formula-Defined',
            explanation: 'Shannon Noisy Channel Capacity 1 − H₂(p_m) measuring maximum reliable throughput per qubit.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Maximal Bit-Flip Noise H ⊗ I₂ (p₁ = 0.50 → Zero Capacity C₁ = 0.0000 Bits/Use)',
            gateName: 'U₁ = H ⊗ I₂',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\qquad L \\ge H_2(p_1), \\qquad C_1 = 1 - H_2(p_1)',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [1/\\sqrt{2},\\; 0,\\; 1/\\sqrt{2},\\; 0]^T \\implies p_1 = P(q_A=1) = 0.5000',
              'H_2(0.50) = -0.5\\log_2(0.5) - 0.5\\log_2(0.5) = 1.0000\\text{ bit}',
              'C_{\\text{BSC}}(0.50) = 1.0000 - 1.0000 = 0.0000\\text{ bits/use}'
            ],
            arithmeticBreakdown: [
              'Environment ancilla sits in |+⟩, yielding 50/50 bit-flip probability p₁ = 0.50.',
              'Source coding bound: recording the incompressible error stream costs L ≥ 1.0000 bit/qubit.',
              'Channel capacity vanishes completely: C₁ = 0.0000 bits/use—no error-correcting code can transmit reliably.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = |+0\\rangle, \\quad p_1 = 0.50,\\; H_2 = 1.0000,\\; C_1 = 0.0000',
            probabilityVerificationLatex:
              '0.50 + 0.50 = 1.0000, \\quad C_{\\text{BSC}}(0.50) = 0.0000\\text{ bits/use}',
            traceTokens: [
              { tokenId: 'd29-t4-source', label: 'L ≥ 1.0000 bit', latex: 'H_2(0.5)=1.0000', role: 'intermediate' },
              { tokenId: 'd29-t4-cap', label: 'C₁ = 0.0000', latex: 'C_1 = 0.0000', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'First Error Suppression R_y(−π/6) ⊗ I₂ Cuts p₂ = 0.25 (C₂ = 0.1887 Bits/Use)',
            gateName: 'U₂ = R_y(−π/6) ⊗ I₂',
            matrixLatex:
              'U_2 = \\begin{pmatrix} \\cos\\frac{\\pi}{12} & 0 & \\sin\\frac{\\pi}{12} & 0 \\\\ 0 & \\cos\\frac{\\pi}{12} & 0 & \\sin\\frac{\\pi}{12} \\\\ -\\sin\\frac{\\pi}{12} & 0 & \\cos\\frac{\\pi}{12} & 0 \\\\ 0 & -\\sin\\frac{\\pi}{12} & 0 & \\cos\\frac{\\pi}{12} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\qquad L \\ge H_2(p_2), \\qquad C_2 = 1 - H_2(p_2)',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = [\\sqrt{3}/2,\\; 0,\\; 1/2,\\; 0]^T \\implies p_2 = (1/2)^2 = 0.2500',
              'H_2(0.25) = 2 - \\frac{3}{4}\\log_2 3 = 2 - 1.1887 = 0.8113\\text{ bits}',
              'C_{\\text{BSC}}(0.25) = 1.0000 - 0.8113 = 0.1887\\text{ bits/use}'
            ],
            arithmeticBreakdown: [
              'Rotating angle π/2 − π/6 = π/3 yields cos(π/6) = √3/2 and sin(π/6) = 1/2, so p₂ = 0.25.',
              'Syndrome stream can now be losslessly compressed down to 0.8113 bits/qubit (18.87% savings).',
              'Reliable communication opens up at up to C₂ = 0.1887 bits per channel use!'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [\\sqrt{3}/2, 0, 1/2, 0]^T, \\quad p_2 = 0.25,\\; C_2 = 0.1887\\text{ bits/use}',
            probabilityVerificationLatex:
              '0.75 + 0.25 = 1.0000, \\quad H_2(0.25) + C_2 = 0.8113 + 0.1887 = 1.0000',
            traceTokens: [
              { tokenId: 'd29-t4-source', label: 'H₂ = 0.8113 bits', latex: 'H_2(0.25)=0.8113', role: 'intermediate' },
              { tokenId: 'd29-t4-cap', label: 'C₂ = 0.1887', latex: 'C_2 = 0.1887', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Coupled Bit-Flip Channel CNOT₀→₁·(R_y(δ₃) ⊗ I₂) Halves p₃ = 0.125 (C₃ = 0.4564 Bits/Use)',
            gateName: 'U₃ = CNOT₀→₁ · (R_y(δ₃) ⊗ I₂)',
            matrixLatex:
              'U_3 = \\begin{pmatrix} \\cos\\frac{\\delta_3}{2} & 0 & -\\sin\\frac{\\delta_3}{2} & 0 \\\\ 0 & \\cos\\frac{\\delta_3}{2} & 0 & -\\sin\\frac{\\delta_3}{2} \\\\ 0 & \\sin\\frac{\\delta_3}{2} & 0 & \\cos\\frac{\\delta_3}{2} \\\\ \\sin\\frac{\\delta_3}{2} & 0 & \\cos\\frac{\\delta_3}{2} & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\qquad L \\ge H_2(p_3), \\qquad C_3 = 1 - H_2(p_3)',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = [\\sqrt{7/8},\\; 0,\\; 0,\\; \\sqrt{1/8}]^T \\implies p_3 = P(11) = \\frac{1}{8} = 0.1250',
              'H_2(0.125) = 3 - \\frac{7}{8}\\log_2 7 = 3 - 2.4564 = 0.5436\\text{ bits}',
              'C_{\\text{BSC}}(0.125) = 1.0000 - 0.5436 = 0.4564\\text{ bits/use}'
            ],
            arithmeticBreakdown: [
              'R_y(δ₃) shifts total angle to θ_err = 2 arcsin(1/√8), then CNOT transfers the error onto data qubit q_B as |11⟩.',
              'Check probabilities: 7/8 + 1/8 = 0.875 + 0.125 = 1.0000.',
              'Exact binary entropy: −(1/8)(−3) − (7/8)(log₂ 7 − 3) = 3 − 0.875 × 2.807355 = 0.5436 bits.',
              'Channel capacity more than doubles from 0.1887 to C₃ = 0.4564 bits/use!'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\sqrt{\\frac{7}{8}}|00\\rangle + \\sqrt{\\frac{1}{8}}|11\\rangle, \\quad p_3 = 0.125,\\; C_3 = 0.4564',
            probabilityVerificationLatex:
              '0.875 + 0.125 = 1.0000, \\quad H_2(0.125) + C_3 = 0.5436 + 0.4564 = 1.0000',
            traceTokens: [
              { tokenId: 'd29-t4-bsc', label: 'p₃ = 0.1250', latex: 'P(11)=1/8', role: 'intermediate' },
              { tokenId: 'd29-t4-cap', label: 'C₃ = 0.4564', latex: 'C_3 = 0.4564', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Coherent Error Recovery (R_y(−θ_err) ⊗ I₂)·CNOT₀→₁ Restores Noiseless Capacity C₄ = 1.0000 Bit/Use',
            gateName: 'U₄ = (R_y(−θ_err) ⊗ I₂) · CNOT₀→₁',
            matrixLatex:
              'U_4 = \\frac{1}{\\sqrt{8}}\\begin{pmatrix} \\sqrt{7} & 0 & 0 & 1 \\\\ 0 & \\sqrt{7} & 1 & 0 \\\\ -1 & 0 & 0 & \\sqrt{7} \\\\ 0 & -1 & \\sqrt{7} & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\qquad L \\ge H_2(p_4), \\qquad C_4 = 1 - H_2(p_4)',
            substitutionStepsLatex: [
              '\\psi_{4,00} = \\frac{1}{\\sqrt{8}}\\left(\\sqrt{7}\\sqrt{\\frac{7}{8}} + 1\\sqrt{\\frac{1}{8}}\\right) = \\frac{7+1}{8} = 1.0000',
              '|\\psi_4\\rangle = [1,\\; 0,\\; 0,\\; 0]^T \\implies p_4 = 0.0000',
              'H_2(0.00) = 0.0000\\text{ bits} \\implies C_{\\text{BSC}}(0.00) = 1.0000\\text{ bit/use}'
            ],
            arithmeticBreakdown: [
              'Row 0 computes (7/8) + (1/8) = 1.0000; Row 2 cancels (−√7/8) + (√7/8) = 0.0000.',
              'Both data qubit and ancilla return cleanly to |00⟩ with p₄ = 0.0000.',
              'Syndrome entropy drops to 0.0000 bits and full 1.0000 bit/use channel capacity is achieved.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = |00\\rangle, \\quad p_4 = 0.0000,\\; H_2 = 0.0000,\\; C_4 = 1.0000\\text{ bit/use}',
            probabilityVerificationLatex:
              '1.0000 + 0 = 1.0000, \\quad C_{\\text{BSC}}(0) = 1.0000\\text{ bit/use}',
            traceTokens: [
              { tokenId: 'd29-t4-cap', label: 'Full Capacity 1.0000', latex: 'C_4 = 1.0000', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'p_m: 0.50 \\to 0.25 \\to 0.125 \\to 0.00; \\quad H_2(p_m): 1.0000 \\to 0.8113 \\to 0.5436 \\to 0.0000; \\quad C_{\\text{BSC}}: 0.0000 \\to 0.1887 \\to 0.4564 \\to 1.0000'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

Ry = lambda t: np.array([[np.cos(t/2), -np.sin(t/2)], [np.sin(t/2), np.cos(t/2)]], dtype=complex)
I2 = np.eye(2, dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

theta_err = 2 * np.arcsin(1 / np.sqrt(8))
delta3 = theta_err - np.pi / 3

layers = [
    ("Layer 1", np.kron(H, I2)),
    ("Layer 2", np.kron(Ry(-np.pi/6), I2)),
    ("Layer 3", CNOT @ np.kron(Ry(delta3), I2)),
    ("Layer 4", np.kron(Ry(-theta_err), I2) @ CNOT),
]

def H2(p):
    if p <= 1e-12 or p >= 1 - 1e-12:
        return 0.0
    return float(-p * np.log2(p) - (1 - p) * np.log2(1 - p))

psi = Statevector([1, 0, 0, 0])
for name, U in layers:
    psi = psi.evolve(U)
    probs = psi.probabilities()
    p_err = probs[2] + probs[3]
    h2 = H2(p_err)
    print(f"{name}: p={p_err:.4f}, H2(p)={h2:.4f} bits, C_BSC={1 - h2:.4f} bits/use")`,
        expectedOutput: `Layer 1: p=0.5000, H2(p)=1.0000 bits, C_BSC=0.0000 bits/use
Layer 2: p=0.2500, H2(p)=0.8113 bits, C_BSC=0.1887 bits/use
Layer 3: p=0.1250, H2(p)=0.5436 bits, C_BSC=0.4564 bits/use
Layer 4: p=0.0000, H2(p)=0.0000 bits, C_BSC=1.0000 bits/use`
      },
      useCase: {
        title: 'Quantum Error Correction Code Rates & Readout Noise Limits',
        libraryMapping: 'qiskit_aer.noise.ReadoutError & stim (QEC threshold benchmarking)',
        algorithmicRole:
          'Shannon’s hashing bound R ≤ 1 − H₂(p) sets the theoretical ceiling on logical-to-physical qubit encoding rate for independent Pauli bit-flip errors of rate p.',
        classicalAnalogy:
          'Speaking across a noisy radio channel that garbles 12.5% of bits requires using 54.36% of bandwidth for redundancy, leaving at most 45.64% for actual error-free message bits.'
      },
      recap: [
        'Shannon’s Source Coding Theorem proves lossless compression cannot beat average length H(X) bits/symbol.',
        'Shannon’s Noisy Channel Coding Theorem proves zero-error communication is achievable iff rate R < C = max I(X; Y).',
        'A Binary Symmetric Channel with bit-flip rate p has exact capacity C_BSC(p) = 1 − H₂(p) bits per channel use.',
        'Suppressing bit-flip noise from 0.50 → 0.25 → 0.125 → 0.00 recovers channel capacity from 0.0000 → 0.1887 → 0.4564 → 1.0000 bits/use.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.7227,
        defaultPhi: 0.0,
        defaultRadius: 1,
        caption: 'Environment ancilla polar angle θ_err sets bit-flip error rate p = sin²(θ_err/2) and channel capacity 1 − H₂(p).'
      }
    }
  ]
};
