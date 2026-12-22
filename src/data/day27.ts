import { DayModule } from '../types/syllabus';

export const day27Module: DayModule = {
  dayNumber: 27,
  phaseTitle: 'Phase 4: Probability, Statistics & Information Theory (Days 25–31)',
  dayTheme: 'Bernoulli, Binomial, Poisson, Geometric, Normal Distributions & Limit Theorems (LLN / CLT)',
  auditSummaryFromPrevDay:
    'Day 26 Audit Passed (100% Compliant): All 4 random variable & moment topics (Discrete/Continuous RVs, PMF/PDF/CDF, Expectation & Variance, Covariance & Correlation) verified against Page 5 of the syllabus with exact 4-layer 4×4 arithmetic, complete [User-Defined]/[Constant]/[Formula-Defined] value tags, clickable trace connectors, and verified Qiskit Statevector outputs.',
  topics: [
    {
      id: 'd27-t1',
      dayNumber: 27,
      topicNumber: 1,
      title: 'Bernoulli & Binomial Probability Distributions',
      subtitle: 'Modeling single-qubit Z-basis readouts and n-qubit i.i.d. Hamming-weight shot statistics',
      definition: {
        intuition:
          'A Bernoulli random variable models a single binary quantum measurement (0 or 1) with excitation probability p. When you prepare n independent, identically distributed (i.i.d.) qubits—or repeat a single-qubit circuit for n shots—the total count of 1 outcomes follows the Binomial distribution.',
        formalLatex:
          'X_j \\sim \\text{Bernoulli}(p):\\; P(X_j=x)=p^x(1-p)^{1-x}, \\quad W = \\sum_{j=1}^n X_j \\sim \\text{Binomial}(n,p):\\; P(W=k)=\\binom{n}{k}p^k(1-p)^{n-k}',
        keyTerms: [
          {
            term: 'Bernoulli Trial',
            traceId: 'd27-t1-bernoulli',
            description: 'A binary random variable X ∈ {0, 1} with E[X] = p and Var(X) = p(1 - p), matching a single-qubit computational-basis measurement.'
          },
          {
            term: 'Binomial PMF',
            traceId: 'd27-t1-binomial',
            description: 'The exact probability of observing k ones across n independent Bernoulli(p) trials, weighted by the binomial coefficient C(n, k).'
          },
          {
            term: 'Product-State Independence',
            traceId: 'd27-t1-product',
            description: 'A separable tensor-product state |φ⟩ ⊗ |φ⟩ ensures the two qubits behave as statistically independent Bernoulli(p) trials.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Every projective Z-basis measurement on a qubit is a Bernoulli(p) trial where p = |β|². When a quantum processor executes N repeated shots of the same circuit or measures an n-qubit separable register, the bitstring Hamming weight and total click counts obey the Binomial(n, p) law—establishing the baseline shot noise against which entanglement correlations are detected.',
        quantumDomains: [
          'Quantum Shot-Noise Modeling',
          'Hamming-Weight Measurement Statistics',
          'Separable Register Benchmarking',
          'Quantum Error Rate Estimation'
        ],
        coreIdentityLatex:
          '|\\psi\\rangle = (\\alpha|0\\rangle + \\beta|1\\rangle)^{\\otimes n} \\implies P(\\text{weight } k) = \\binom{n}{k} (|\\beta|^2)^k (|\\alpha|^2)^{n-k}, \\quad \\mathbb{E}[W]=np,\\; \\text{Var}(W)=np(1-p)'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'P(W = k) = \\binom{n}{k} p^k (1-p)^{n-k}, \\qquad \\mathbb{E}[W] = np, \\qquad \\text{Var}(W) = np(1-p)',
        steps: [
          {
            stepNumber: 1,
            title: 'Extract Single-Qubit Bernoulli Parameter p',
            formulaLatex:
              '|\\phi\\rangle = \\alpha|0\\rangle + \\beta|1\\rangle \\implies p = |\\beta|^2, \\quad 1 - p = |\\alpha|^2',
            explanation:
              'For any normalized single-qubit state, the probability of outcome 1 is the squared modulus p = |β|².',
            traceIds: ['d27-t1-bernoulli']
          },
          {
            stepNumber: 2,
            title: 'Form n-Qubit Product State (n = 2)',
            formulaLatex:
              '|\\psi\\rangle = |\\phi\\rangle \\otimes |\\phi\\rangle = \\alpha^2|00\\rangle + \\alpha\\beta|01\\rangle + \\beta\\alpha|10\\rangle + \\beta^2|11\\rangle',
            explanation:
              'Applying identical single-qubit gates U ⊗ U preserves independence between qubits q_A and q_B.',
            traceIds: ['d27-t1-product']
          },
          {
            stepNumber: 3,
            title: 'Sum Probabilities by Hamming Weight W = q_A + q_B',
            formulaLatex:
              'P(W=0) = P(00) = (1-p)^2, \\quad P(W=1) = P(01)+P(10) = 2p(1-p), \\quad P(W=2) = P(11) = p^2',
            explanation:
              'Grouping the four computational basis states by their number of 1 bits recovers the exact Binomial(2, p) PMF.',
            traceIds: ['d27-t1-binomial', 'd27-t1-product']
          },
          {
            stepNumber: 4,
            title: 'Compute Binomial Mean and Variance',
            formulaLatex:
              '\\mathbb{E}[W] = 2p, \\qquad \\text{Var}(W) = 2p(1-p)',
            explanation:
              'By independence, means and variances add linearly across qubits, peaking at p = 0.50 where Var(W) = 0.50.',
            traceIds: ['d27-t1-binomial']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Independent 2-Qubit Register: Tracking Binomial(2, p) Hamming-Weight Statistics',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, we apply four symmetric 4×4 tensor-product unitary layers U₁ = R_y(θ₁) ⊗ R_y(θ₁), U₂ = X ⊗ X, U₃ = H ⊗ H, and U₄ = (HS) ⊗ (HS), where cos(θ₁/2) = 0.6 and sin(θ₁/2) = 0.8. At every layer, we compute all four amplitudes, verify exact Binomial(2, p) probabilities P(W=0,1,2), and compute E[W] and Var(W).',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd27-t1-val-theta',
            symbol: 'θ₁',
            latex: '\\theta_1 = 2\\arccos(0.6) \\approx 1.854590\\text{ rad}',
            valueDisplay: 'cos(θ₁/2) = 0.6, sin(θ₁/2) = 0.8',
            tag: 'User-Defined',
            explanation: 'Initial symmetric Y-rotation angle chosen so both qubits start in exact Bernoulli(0.64) states.'
          },
          {
            id: 'd27-t1-val-c2',
            symbol: 'C(2, k)',
            latex: '\\binom{2}{0}=1,\\; \\binom{2}{1}=2,\\; \\binom{2}{2}=1',
            valueDisplay: '{1, 2, 1}',
            tag: 'Constant',
            explanation: 'Binomial multiplicity constants counting 2-qubit bitstrings of Hamming weights 0, 1, and 2.'
          },
          {
            id: 'd27-t1-val-i',
            symbol: 'i, 1/√2',
            latex: 'i^2 = -1, \\quad \\frac{1}{\\sqrt{2}} \\approx 0.707107',
            valueDisplay: 'Imaginary unit & Hadamard norm',
            tag: 'Constant',
            explanation: 'Standard complex phase and normalization constants used in the S and H quantum gates.'
          },
          {
            id: 'd27-t1-val-p',
            symbol: 'p_m',
            latex: 'p_1 = 0.64 \\to p_2 = 0.36 \\to p_3 = 0.02 \\to p_4 = 0.50',
            valueDisplay: '0.64 → 0.36 → 0.02 → 0.50',
            tag: 'Formula-Defined',
            explanation: 'Exact single-qubit Bernoulli excitation probability calculated at each of the four circuit layers.'
          },
          {
            id: 'd27-t1-val-var',
            symbol: 'Var(W_m)',
            latex: '0.4608 \\to 0.4608 \\to 0.0392 \\to 0.5000',
            valueDisplay: '0.4608 → 0.4608 → 0.0392 → 0.5000',
            tag: 'Formula-Defined',
            explanation: 'Exact Binomial(2, p_m) variance 2p_m(1 - p_m) derived from the layer probabilities.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Symmetric R_y(θ₁) ⊗ R_y(θ₁) Prepares Binomial(2, 0.64)',
            gateName: 'U₁ = R_y(θ₁) ⊗ R_y(θ₁)',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 0.36 & -0.48 & -0.48 & 0.64 \\\\ 0.48 & 0.36 & -0.64 & -0.48 \\\\ 0.48 & -0.64 & 0.36 & -0.48 \\\\ 0.64 & 0.48 & 0.48 & 0.36 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\quad P(W=k)=\\binom{2}{k}p_1^k(1-p_1)^{2-k}, \\quad \\mathbb{E}[W]=2p_1,\\; \\text{Var}(W)=2p_1(1-p_1)',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [0.36,\\; 0.48,\\; 0.48,\\; 0.64]^T',
              'p_1 = |0.8|^2 = 0.64, \\quad 1-p_1 = |0.6|^2 = 0.36',
              'P(W=0) = 0.36^2 = 0.1296,\\quad P(W=1) = 0.48^2+0.48^2 = 0.4608,\\quad P(W=2) = 0.64^2 = 0.4096'
            ],
            arithmeticBreakdown: [
              'Multiply 4×4 matrix U₁ by [1, 0, 0, 0]ᵀ to extract column 1: [0.36, 0.48, 0.48, 0.64]ᵀ.',
              'Squared moduli: P(00) = 0.1296, P(01) = 0.2304, P(10) = 0.2304, P(11) = 0.4096 (sum = 1.0000).',
              'Binomial formula check: C(2,1)(0.64)(0.36) = 2 × 0.2304 = 0.4608 = P(01) + P(10).',
              'Moments: E[W₁] = 2(0.64) = 1.2800; Var(W₁) = 2(0.64)(0.36) = 0.4608.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{pmatrix} 0.36 \\\\ 0.48 \\\\ 0.48 \\\\ 0.64 \\end{pmatrix}, \\quad W_1 \\sim \\text{Binomial}(2, 0.64)',
            probabilityVerificationLatex:
              '0.1296 + 0.4608 + 0.4096 = 1.0000, \\quad \\mathbb{E}[W_1]=1.2800,\\; \\text{Var}(W_1)=0.4608',
            traceTokens: [
              { tokenId: 'd27-t1-bernoulli', label: 'p₁ = 0.64', latex: 'p_1 = 0.64', role: 'intermediate' },
              { tokenId: 'd27-t1-binomial', label: 'Binomial(2, 0.64)', latex: 'P(W=1)=0.4608', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Simultaneous Bit-Flip X ⊗ X Inverts p → 1 − p = 0.36',
            gateName: 'U₂ = X ⊗ X',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\quad P(W=k)=\\binom{2}{k}p_2^k(1-p_2)^{2-k}, \\quad \\mathbb{E}[W]=2p_2,\\; \\text{Var}(W)=2p_2(1-p_2)',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = [0.64,\\; 0.48,\\; 0.48,\\; 0.36]^T',
              'p_2 = 1 - p_1 = 0.36, \\quad 1-p_2 = 0.64',
              'P(W=0) = 0.4096,\\quad P(W=1) = 0.4608,\\quad P(W=2) = 0.1296'
            ],
            arithmeticBreakdown: [
              'U₂ reverses the four basis amplitudes: 0.36 ↔ 0.64 and 0.48 ↔ 0.48.',
              'Squared moduli: P(00) = 0.4096, P(01) = 0.2304, P(10) = 0.2304, P(11) = 0.1296 (sum = 1.0000).',
              'Mean shifts to E[W₂] = 2(0.36) = 0.7200 = 2 − E[W₁].',
              'Variance remains identical: Var(W₂) = 2(0.36)(0.64) = 0.4608 due to p(1 − p) symmetry.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{pmatrix} 0.64 \\\\ 0.48 \\\\ 0.48 \\\\ 0.36 \\end{pmatrix}, \\quad W_2 \\sim \\text{Binomial}(2, 0.36)',
            probabilityVerificationLatex:
              '0.4096 + 0.4608 + 0.1296 = 1.0000, \\quad \\mathbb{E}[W_2]=0.7200,\\; \\text{Var}(W_2)=0.4608',
            traceTokens: [
              { tokenId: 'd27-t1-bernoulli', label: 'p₂ = 0.36', latex: 'p_2 = 0.36', role: 'intermediate' },
              { tokenId: 'd27-t1-binomial', label: 'Var Invariant', latex: '\\text{Var}(W_2)=0.4608', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Hadamard Interference H ⊗ H Compresses Excitation to Rare-Event p₃ = 0.02',
            gateName: 'U₃ = H ⊗ H',
            matrixLatex:
              'U_3 = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\quad P(W=k)=\\binom{2}{k}p_3^k(1-p_3)^{2-k}, \\quad \\mathbb{E}[W]=2p_3,\\; \\text{Var}(W)=2p_3(1-p_3)',
            substitutionStepsLatex: [
              '\\psi_{3,00} = \\frac{1}{2}(0.64+0.48+0.48+0.36) = 0.98, \\quad \\psi_{3,01}=\\psi_{3,10} = \\frac{1}{2}(0.28) = 0.14',
              '\\psi_{3,11} = \\frac{1}{2}(0.64-0.48-0.48+0.36) = 0.02 \\implies p_3 = 0.02',
              'P(W=0) = 0.98^2 = 0.9604,\\quad P(W=1) = 2(0.02)(0.98) = 0.0392,\\quad P(W=2) = 0.02^2 = 0.0004'
            ],
            arithmeticBreakdown: [
              'Row 0: (0.64 + 0.48 + 0.48 + 0.36)/2 = 1.96/2 = 0.98.',
              'Rows 1 & 2: (0.64 − 0.48 + 0.48 − 0.36)/2 = 0.28/2 = 0.14.',
              'Row 3: (0.64 − 0.48 − 0.48 + 0.36)/2 = 0.04/2 = 0.02.',
              'Probabilities: 0.9604 + 0.0196 + 0.0196 + 0.0004 = 1.0000; E[W₃] = 2(0.02) = 0.0400; Var(W₃) = 2(0.02)(0.98) = 0.0392.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{pmatrix} 0.98 \\\\ 0.14 \\\\ 0.14 \\\\ 0.02 \\end{pmatrix}, \\quad W_3 \\sim \\text{Binomial}(2, 0.02)',
            probabilityVerificationLatex:
              '0.9604 + 0.0392 + 0.0004 = 1.0000, \\quad \\mathbb{E}[W_3]=0.0400,\\; \\text{Var}(W_3)=0.0392',
            traceTokens: [
              { tokenId: 'd27-t1-product', label: 'H ⊗ H Interference', latex: '|\\psi_3\\rangle=[0.98,0.14,0.14,0.02]^T', role: 'operator' },
              { tokenId: 'd27-t1-binomial', label: 'p₃ = 0.02', latex: '\\text{Var}(W_3)=0.0392', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Complex Phase-Hadamard Layer (HS) ⊗ (HS) Reaches Fair Binomial(2, 0.50)',
            gateName: 'U₄ = (HS) ⊗ (HS)',
            matrixLatex:
              'U_4 = \\frac{1}{2}\\begin{pmatrix} 1 & i & i & -1 \\\\ 1 & -i & i & 1 \\\\ 1 & i & -i & 1 \\\\ 1 & -i & -i & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\quad P(W=k)=\\binom{2}{k}p_4^k(1-p_4)^{2-k}, \\quad \\mathbb{E}[W]=2p_4,\\; \\text{Var}(W)=2p_4(1-p_4)',
            substitutionStepsLatex: [
              '\\psi_{4,00} = \\frac{1}{2}(0.98 + 0.14i + 0.14i - 0.02) = 0.48 + 0.14i',
              '\\psi_{4,01} = \\psi_{4,10} = \\frac{1}{2}(0.98 + 0.02) = 0.50, \\quad \\psi_{4,11} = 0.48 - 0.14i',
              '|0.48 \\pm 0.14i|^2 = 0.2304 + 0.0196 = 0.2500 \\implies p_4 = 0.50'
            ],
            arithmeticBreakdown: [
              'Row 0: (0.98 − 0.02 + 0.28i)/2 = 0.48 + 0.14i; modulus squared = 0.48² + 0.14² = 0.2304 + 0.0196 = 0.2500.',
              'Rows 1 & 2: imaginary parts cancel (−0.14i + 0.14i = 0), giving (0.98 + 0.02)/2 = 0.50; squared = 0.2500.',
              'Row 3: (0.98 − 0.02 − 0.28i)/2 = 0.48 − 0.14i; modulus squared = 0.2500.',
              'Fair Binomial(2, 0.50): P(W=0) = 0.25, P(W=1) = 0.50, P(W=2) = 0.25; E[W₄] = 1.0000; Var(W₄) = 0.5000 (maximum variance).'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{pmatrix} 0.48 + 0.14i \\\\ 0.50 \\\\ 0.50 \\\\ 0.48 - 0.14i \\end{pmatrix}, \\quad W_4 \\sim \\text{Binomial}(2, 0.50)',
            probabilityVerificationLatex:
              '0.2500 + 0.5000 + 0.2500 = 1.0000, \\quad \\mathbb{E}[W_4]=1.0000,\\; \\text{Var}(W_4)=0.5000',
            traceTokens: [
              { tokenId: 'd27-t1-product', label: 'Complex Phase Uniformity', latex: '|0.48\\pm 0.14i|^2=0.25', role: 'intermediate' },
              { tokenId: 'd27-t1-binomial', label: 'Max Variance 0.50', latex: 'W_4 \\sim \\text{Binomial}(2, 0.50)', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'p_m: 0.64 \\xrightarrow{X\\otimes X} 0.36 \\xrightarrow{H\\otimes H} 0.02 \\xrightarrow{(HS)^{\\otimes 2}} 0.50, \\quad \\text{Var}(W_m): 0.4608 \\to 0.4608 \\to 0.0392 \\to 0.5000'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

theta1 = 2 * np.arccos(0.6)
Ry1 = np.array([[np.cos(theta1/2), -np.sin(theta1/2)],
                [np.sin(theta1/2),  np.cos(theta1/2)]])
X = np.array([[0, 1], [1, 0]], dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
S = np.array([[1, 0], [0, 1j]], dtype=complex)

layers = [
    ("Layer 1 (Ry⊗Ry)", np.kron(Ry1, Ry1)),
    ("Layer 2 (X⊗X)",   np.kron(X, X)),
    ("Layer 3 (H⊗H)",   np.kron(H, H)),
    ("Layer 4 (HS⊗HS)", np.kron(H @ S, H @ S)),
]

psi = Statevector([1, 0, 0, 0])
for name, U in layers:
    psi = psi.evolve(U)
    probs = psi.probabilities()  # [P(00), P(01), P(10), P(11)]
    p_w0, p_w1, p_w2 = probs[0], probs[1] + probs[2], probs[3]
    p_single = probs[2] + probs[3]
    mean_w = 2 * p_single
    var_w = 2 * p_single * (1 - p_single)
    print(f"{name}: p={p_single:.2f}, P(W=0,1,2)=[{p_w0:.4f}, {p_w1:.4f}, {p_w2:.4f}], E[W]={mean_w:.4f}, Var={var_w:.4f}")`,
        expectedOutput: `Layer 1 (Ry⊗Ry): p=0.64, P(W=0,1,2)=[0.1296, 0.4608, 0.4096], E[W]=1.2800, Var=0.4608
Layer 2 (X⊗X): p=0.36, P(W=0,1,2)=[0.4096, 0.4608, 0.1296], E[W]=0.7200, Var=0.4608
Layer 3 (H⊗H): p=0.02, P(W=0,1,2)=[0.9604, 0.0392, 0.0004], E[W]=0.0400, Var=0.0392
Layer 4 (HS⊗HS): p=0.50, P(W=0,1,2)=[0.2500, 0.5000, 0.2500], E[W]=1.0000, Var=0.5000`
      },
      useCase: {
        title: 'Shot-Noise Baseline & Crosstalk Detection in Multi-Qubit Calibration',
        libraryMapping: 'qiskit.quantum_info.Statevector & qiskit_experiments.library.characterization',
        algorithmicRole:
          'When executing parallel single-qubit gates on hardware, deviations of observed Hamming-weight frequencies from the exact Binomial(n, p) prediction immediately reveal unwanted ZZ crosstalk or correlated readout errors.',
        classicalAnalogy:
          'Identical to flipping n identically biased coins simultaneously and counting the total number of heads.'
      },
      recap: [
        'Each single-qubit Z measurement is a Bernoulli(p) trial with p = |β|² and variance p(1 − p).',
        'For n independent identically prepared qubits, total excitation count W follows Binomial(n, p).',
        'Bit-flipping (X ⊗ X) maps p → 1 − p, shifting the mean to n − E[W] while leaving Var(W) unchanged.',
        'Phase gates before Hadamards (HS ⊗ HS) balance amplitudes to p = 0.50, maximizing Binomial variance at n/4.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 0.0,
        defaultRadius: 1,
        caption: 'Single-qubit polar angle θ determines the Bernoulli excitation probability p = sin²(θ/2) governing Binomial(n, p) shot counts.'
      }
    },
    {
      id: 'd27-t2',
      dayNumber: 27,
      topicNumber: 2,
      title: 'Poisson & Geometric Distributions',
      subtitle: 'Repeat-Until-Success (RUS) trial counts and rare quantum fault arrival rates',
      definition: {
        intuition:
          'The Geometric distribution counts how many independent quantum circuit attempts are needed until the first heralded success occurs. The Poisson distribution models the count of rare, independent quantum faults (such as T₁ decay clicks or ancilla flag failures) occurring across a large batch of N cycles with constant mean rate λ = Nq.',
        formalLatex:
          'K \\sim \\text{Geom}(p):\\; P(K=k)=(1-p)^{k-1}p,\\; \\mathbb{E}[K]=\\frac{1}{p}; \\qquad M \\sim \\text{Pois}(\\lambda):\\; P(M=m)=\\frac{e^{-\\lambda}\\lambda^m}{m!},\\; \\mathbb{E}[M]=\\text{Var}(M)=\\lambda',
        keyTerms: [
          {
            term: 'Geometric Waiting Time',
            traceId: 'd27-t2-geom',
            description: 'Discrete memoryless distribution for the number of attempts K ∈ {1, 2, ...} until the first heralded success with probability p.'
          },
          {
            term: 'Poisson Rare-Event Limit',
            traceId: 'd27-t2-pois',
            description: 'Limit of Binomial(N, q) as N → ∞ and q → 0 with λ = Nq fixed; models rare gate failure counts per circuit batch.'
          },
          {
            term: 'Memoryless Property',
            traceId: 'd27-t2-mem',
            description: 'P(K > s + t | K > s) = P(K > t): failed Repeat-Until-Success attempts do not alter the success probability of future trials.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Fault-tolerant gate synthesis (Repeat-Until-Success circuits) and linear-optical quantum gates succeed probabilistically, conditioned on an ancilla measurement q_A = 1; their runtime overhead is governed by Geometric(p). Meanwhile, in quantum error correction and superconducting readout, rare physical error arrivals across N gate cycles with per-cycle failure rate q ≪ 1 obey Poisson(λ = Nq).',
        quantumDomains: [
          'Repeat-Until-Success (RUS) Gate Synthesis',
          'Magic-State Distillation Overhead',
          'Rare Hardware Error & Photon-Counting Statistics',
          'Quantum Error Correction Cycle Budgets'
        ],
        coreIdentityLatex:
          '\\mathbb{E}[K_{\\text{RUS}}] = \\frac{1}{p}, \\quad \\text{Var}(K_{\\text{RUS}}) = \\frac{1-p}{p^2}, \\qquad P_{\\text{Pois}}(M=0) = e^{-Nq}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'P(K=k)=(1-p)^{k-1}p, \\quad \\mathbb{E}[K]=\\frac{1}{p}, \\quad \\text{Var}(K)=\\frac{1-p}{p^2}, \\quad P(M=m)=e^{-\\lambda}\\frac{\\lambda^m}{m!}',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Ancilla Heralding Probability p and Failure Rate q',
            formulaLatex:
              'p = P(q_A = 1) = |\\psi_{10}|^2 + |\\psi_{11}|^2, \\qquad q = 1 - p = P(q_A = 0)',
            explanation:
              'Summing the squared amplitudes of the two basis states where ancilla q_A = 1 gives the per-attempt RUS success probability p.',
            traceIds: ['d27-t2-geom']
          },
          {
            stepNumber: 2,
            title: 'Evaluate Geometric Mean Attempts and Variance',
            formulaLatex:
              '\\mathbb{E}[K] = \\frac{1}{p}, \\qquad \\text{Var}(K) = \\frac{1 - p}{p^2}',
            explanation:
              'Higher heralding probability p rapidly drives both average retries and runtime jitter downward.',
            traceIds: ['d27-t2-geom', 'd27-t2-mem']
          },
          {
            stepNumber: 3,
            title: 'Map Rare Failure Probability q to Poisson Rate λ = Nq',
            formulaLatex:
              '\\lambda = N q, \\qquad P(M = 0) = e^{-\\lambda}, \\qquad P(M = 1) = \\lambda e^{-\\lambda}',
            explanation:
              'When q is small across N = 50 circuit cycles, the probability of zero faults in the batch is accurately given by e^(−λ).',
            traceIds: ['d27-t2-pois']
          },
          {
            stepNumber: 4,
            title: 'Compare Exact Binomial Zero-Failure Probability vs. Poisson Limit',
            formulaLatex:
              '(1 - q)^N \\approx e^{-Nq} \\quad \\text{for } q \\ll 1',
            explanation:
              'As q shrinks toward 0.02, (1 − q)^N converges tightly to the Poisson zero-fault prediction e^(−λ).',
            traceIds: ['d27-t2-pois']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Repeat-Until-Success Ancilla Circuit: Geometric Retries & Poisson Rare-Fault Regimes',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ (q_A = heralding ancilla, q_B = target qubit), we evolve through four 4×4 unitary layers: U₁ = R_y(θ_a) ⊗ I₂ (cos(θ_a/2)=0.8, sin(θ_a/2)=0.6), U₂ = X ⊗ H, U₃ = (XH) ⊗ H, and U₄ = CNOT₀→₁ · ((HS) ⊗ I₂). At each layer we compute p = P(q_A = 1), failure rate q = 1 − p, Geometric(p) runtime moments E[K], Var(K), and the Poisson(λ = 50q) fault distribution.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd27-t2-val-theta',
            symbol: 'θ_a',
            latex: '\\theta_a = 2\\arcsin(0.6) \\approx 1.287002\\text{ rad}',
            valueDisplay: 'cos(θ_a/2)=0.8, sin(θ_a/2)=0.6',
            tag: 'User-Defined',
            explanation: 'Ancilla rotation angle defining the baseline heralding success amplitude 0.6.'
          },
          {
            id: 'd27-t2-val-N',
            symbol: 'N',
            latex: 'N = 50\\text{ cycles}',
            valueDisplay: '50 cycles',
            tag: 'User-Defined',
            explanation: 'Batch size of repeated quantum gate cycles used to evaluate the Poisson rare-failure rate λ = Nq.'
          },
          {
            id: 'd27-t2-val-e',
            symbol: 'e',
            latex: 'e \\approx 2.718282, \\quad e^{-1} \\approx 0.367879',
            valueDisplay: '2.718282',
            tag: 'Constant',
            explanation: 'Euler’s number governing the exponential decay e^(−λ) of the Poisson PMF.'
          },
          {
            id: 'd27-t2-val-ek',
            symbol: 'E[K_m]',
            latex: '2.7778 \\to 1.5625 \\to 1.0204 \\to 2.0000',
            valueDisplay: '2.7778 → 1.5625 → 1.0204 → 2.0000',
            tag: 'Formula-Defined',
            explanation: 'Expected Geometric(p_m) number of attempts until first ancilla-heralded success at each layer.'
          },
          {
            id: 'd27-t2-val-lam',
            symbol: 'λ₃',
            latex: '\\lambda_3 = 50 \\times 0.02 = 1.0000',
            valueDisplay: '1.0000 faults / 50 cycles',
            tag: 'Formula-Defined',
            explanation: 'Rare-event Poisson mean fault count at Layer 3 where heralding failure drops to q₃ = 0.02.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Ancilla Rotation R_y(θ_a) ⊗ I₂ Yields p₁ = 0.36 (E[K] = 2.7778)',
            gateName: 'U₁ = R_y(θ_a) ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\quad p_1 = P(q_A=1), \\quad \\mathbb{E}[K_1]=\\frac{1}{p_1}, \\quad \\text{Var}(K_1)=\\frac{1-p_1}{p_1^2}',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [0.8,\\; 0,\\; 0.6,\\; 0]^T \\implies P(00)=0.64,\\; P(10)=0.36',
              'p_1 = 0.36,\\; q_1 = 0.64 \\implies \\mathbb{E}[K_1] = \\frac{1}{0.36} = 2.7778',
              '\\text{Var}(K_1) = \\frac{0.64}{0.36^2} = \\frac{0.64}{0.1296} = 4.9383'
            ],
            arithmeticBreakdown: [
              'Multiply U₁ by [1, 0, 0, 0]ᵀ to obtain [0.8, 0, 0.6, 0]ᵀ.',
              'Heralded success probability: p₁ = |0.6|² + 0 = 0.36; failure probability q₁ = 0.64.',
              'Geometric(0.36): P(K=1) = 0.36, P(K=2) = 0.64 × 0.36 = 0.2304, E[K₁] = 25/9 ≈ 2.7778 attempts.',
              'Runtime variance: Var(K₁) = 0.64 / 0.1296 = 400/81 ≈ 4.9383.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{pmatrix}, \\quad \\mathbb{E}[K_1]=2.7778',
            probabilityVerificationLatex:
              '0.64 + 0.36 = 1.0000, \\quad K_1 \\sim \\text{Geom}(0.36)',
            traceTokens: [
              { tokenId: 'd27-t2-geom', label: 'E[K₁] = 2.7778', latex: '\\mathbb{E}[K_1]=2.7778', role: 'output' },
              { tokenId: 'd27-t2-mem', label: 'P(K=2) = 0.2304', latex: 'q_1 p_1 = 0.2304', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Ancilla Flip & Target Superposition X ⊗ H Boosts p₂ = 0.64',
            gateName: 'U₂ = X ⊗ H',
            matrixLatex:
              'U_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\\\ 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\quad p_2 = P(q_A=1), \\quad \\mathbb{E}[K_2]=\\frac{1}{p_2}, \\quad \\text{Var}(K_2)=\\frac{1-p_2}{p_2^2}',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = [0.3\\sqrt{2},\\; 0.3\\sqrt{2},\\; 0.4\\sqrt{2},\\; 0.4\\sqrt{2}]^T',
              'P(00)=P(01)=0.18,\\quad P(10)=P(11)=0.32 \\implies p_2 = 0.64,\\; q_2 = 0.36',
              '\\mathbb{E}[K_2] = \\frac{1}{0.64} = 1.5625, \\quad \\text{Var}(K_2) = \\frac{0.36}{0.4096} = 0.8789'
            ],
            arithmeticBreakdown: [
              'Rows 0 & 1: 0.6 / √2 = 0.3√2; squared = 0.18 each (total q₂ = 0.36).',
              'Rows 2 & 3: 0.8 / √2 = 0.4√2; squared = 0.32 each (total p₂ = 0.64).',
              'Expected RUS retries drop sharply from 2.7778 to 1/0.64 = 1.5625.',
              'Variance drops by over 5× from 4.9383 to 0.36 / 0.4096 = 0.8789.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{pmatrix} 0.3\\sqrt{2} \\\\ 0.3\\sqrt{2} \\\\ 0.4\\sqrt{2} \\\\ 0.4\\sqrt{2} \\end{pmatrix}, \\quad \\mathbb{E}[K_2]=1.5625',
            probabilityVerificationLatex:
              '0.18 + 0.18 + 0.32 + 0.32 = 1.0000, \\quad K_2 \\sim \\text{Geom}(0.64)',
            traceTokens: [
              { tokenId: 'd27-t2-geom', label: 'E[K₂] = 1.5625', latex: '\\mathbb{E}[K_2]=1.5625', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Constructive Interference (XH) ⊗ H Enters Poisson Rare-Fault Regime (q₃ = 0.02, λ₃ = 1.00)',
            gateName: 'U₃ = (XH) ⊗ H',
            matrixLatex:
              'U_3 = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\\\ 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\quad \\lambda_3 = N q_3, \\quad P_{\\text{Pois}}(M=m) = e^{-\\lambda_3}\\frac{\\lambda_3^m}{m!}',
            substitutionStepsLatex: [
              '\\psi_{3,00} = \\frac{1}{2}(0.6\\sqrt{2}-0.8\\sqrt{2}) = -0.1\\sqrt{2}, \\quad \\psi_{3,10} = \\frac{1}{2}(0.6\\sqrt{2}+0.8\\sqrt{2}) = 0.7\\sqrt{2}',
              'p_3 = (0.7\\sqrt{2})^2 = 0.98,\\quad q_3 = (-0.1\\sqrt{2})^2 = 0.02',
              '\\mathbb{E}[K_3] = \\frac{1}{0.98} = 1.0204; \\quad \\lambda_3 = 50(0.02) = 1.0000 \\implies P_{\\text{Pois}}(M=0) = e^{-1} = 0.3679'
            ],
            arithmeticBreakdown: [
              'Row 0: (0.3√2 + 0.3√2 − 0.4√2 − 0.4√2)/2 = −0.2√2 / 2 = −0.1√2; squared = 0.02.',
              'Row 1 & Row 3: exact destructive cancellation yields 0.',
              'Row 2: (0.3√2 + 0.3√2 + 0.4√2 + 0.4√2)/2 = 1.4√2 / 2 = 0.7√2; squared = 0.98.',
              'Geometric(0.98): E[K₃] = 1.0204, Var(K₃) = 0.02 / 0.9604 = 0.0208.',
              'Poisson(λ₃ = 1.00): P(M=0) = e⁻¹ = 0.3679, P(M=1) = 0.3679, P(M=2) = 0.1839 (matches exact Binomial (0.98)⁵⁰ = 0.3642 within 0.0037!).'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{pmatrix} -0.1\\sqrt{2} \\\\ 0 \\\\ 0.7\\sqrt{2} \\\\ 0 \\end{pmatrix}, \\quad \\lambda_3 = 1.0000',
            probabilityVerificationLatex:
              '0.0200 + 0.9800 = 1.0000, \\quad P_{\\text{Pois}}(M=0)=0.3679 \\approx (0.98)^{50}=0.3642',
            traceTokens: [
              { tokenId: 'd27-t2-geom', label: 'E[K₃] = 1.0204 (p₃ = 0.98)', latex: '\\mathbb{E}[K_3] = 1/0.98 = 1.0204', role: 'intermediate' },
              { tokenId: 'd27-t2-pois', label: 'λ₃ = 1.00, P(M=0) = 0.3679', latex: '\\lambda_3 = 1,\\; e^{-1} = 0.3679', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Entangling Phase-Controlled Layer CNOT₀→₁ · (HS ⊗ I₂) Balances RUS Rate to p₄ = 0.50',
            gateName: 'U₄ = CNOT₀→₁ · (HS ⊗ I₂)',
            matrixLatex:
              'U_4 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & i & 0 \\\\ 0 & 1 & 0 & i \\\\ 0 & 1 & 0 & -i \\\\ 1 & 0 & -i & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\quad p_4 = P(q_A=1), \\quad \\mathbb{E}[K_4]=\\frac{1}{p_4}, \\quad \\text{Var}(K_4)=\\frac{1-p_4}{p_4^2}',
            substitutionStepsLatex: [
              '\\psi_{4,00} = \\frac{1}{\\sqrt{2}}(-0.1\\sqrt{2} + 0.7\\sqrt{2}i) = -0.1 + 0.7i',
              '\\psi_{4,11} = \\frac{1}{\\sqrt{2}}(-0.1\\sqrt{2} - 0.7\\sqrt{2}i) = -0.1 - 0.7i',
              'p_4 = |-0.1 - 0.7i|^2 = 0.01 + 0.49 = 0.50 \\implies \\mathbb{E}[K_4] = 2.0000,\\; \\text{Var}(K_4) = 2.0000'
            ],
            arithmeticBreakdown: [
              'Row 0: (−0.1√2 + i·0.7√2) / √2 = −0.1 + 0.7i; probability P(00) = 0.01 + 0.49 = 0.50.',
              'Rows 1 & 2: zero because ψ₃,₀₁ = ψ₃,₁₁ = 0.',
              'Row 3 (CNOT swaps |10⟩ to |11⟩): (−0.1√2 − i·0.7√2) / √2 = −0.1 − 0.7i; probability P(11) = 0.50.',
              'Geometric(0.50): E[K₄] = 1/0.50 = 2.0000 attempts; Var(K₄) = 0.50 / 0.25 = 2.0000.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{pmatrix} -0.1 + 0.7i \\\\ 0 \\\\ 0 \\\\ -0.1 - 0.7i \\end{pmatrix}, \\quad \\mathbb{E}[K_4]=2.0000',
            probabilityVerificationLatex:
              '0.5000 + 0.5000 = 1.0000, \\quad K_4 \\sim \\text{Geom}(0.50),\\; \\mathbb{E}[K_4]=\\text{Var}(K_4)=2.0000',
            traceTokens: [
              { tokenId: 'd27-t2-geom', label: 'E[K₄] = 2.0000', latex: '\\mathbb{E}[K_4]=2.0000', role: 'output' },
              { tokenId: 'd27-t2-mem', label: 'Memoryless Fair Coin', latex: '\\text{Var}(K_4)=2.0000', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'p_m: 0.36 \\to 0.64 \\to 0.98 \\to 0.50, \\quad \\mathbb{E}[K_m]: 2.7778 \\to 1.5625 \\to 1.0204 \\to 2.0000, \\quad \\text{Pois}(\\lambda_3=1): P(0)=0.3679'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

theta_a = 2 * np.arcsin(0.6)
Ry = np.array([[np.cos(theta_a/2), -np.sin(theta_a/2)],
               [np.sin(theta_a/2),  np.cos(theta_a/2)]])
I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
S = np.array([[1, 0], [0, 1j]], dtype=complex)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

layers = [
    ("Layer 1", np.kron(Ry, I2)),
    ("Layer 2", np.kron(X, H)),
    ("Layer 3", np.kron(X @ H, H)),
    ("Layer 4", CNOT @ np.kron(H @ S, I2)),
]

psi = Statevector([1, 0, 0, 0])
for name, U in layers:
    psi = psi.evolve(U)
    probs = psi.probabilities()
    p = probs[2] + probs[3]
    q = 1.0 - p
    mean_k, var_k = 1.0 / p, q / (p ** 2)
    lam = 50 * q
    print(f"{name}: p={p:.2f}, q={q:.2f}, E[K]={mean_k:.4f}, Var(K)={var_k:.4f}, Pois(50q) P(0)={np.exp(-lam):.4f}")`,
        expectedOutput: `Layer 1: p=0.36, q=0.64, E[K]=2.7778, Var(K)=4.9383, Pois(50q) P(0)=0.0000
Layer 2: p=0.64, q=0.36, E[K]=1.5625, Var(K)=0.8789, Pois(50q) P(0)=0.0000
Layer 3: p=0.98, q=0.02, E[K]=1.0204, Var(K)=0.0208, Pois(50q) P(0)=0.3679
Layer 4: p=0.50, q=0.50, E[K]=2.0000, Var(K)=2.0000, Pois(50q) P(0)=0.0000`
      },
      useCase: {
        title: 'Repeat-Until-Success (RUS) Circuit Depth & Rare-Fault Budget Planning',
        libraryMapping: 'qiskit.circuit.IfElseOp (dynamic mid-circuit measurement loops) & scipy.stats.geom/poisson',
        algorithmicRole:
          'Dynamic circuits with mid-circuit measurement reset and retry until q_A = 1; Geometric(p) bounds latency while Poisson(Nq) predicts logical failure counts over long fault-tolerant blocks.',
        classicalAnalogy:
          'Geometric counts how many key turns it takes to start a balky engine; Poisson counts how many rare lightning strikes hit a tower in a month.'
      },
      recap: [
        'Geometric(p) models the number of attempts K until the first heralded success, with E[K] = 1/p and Var(K) = (1−p)/p².',
        'Geometric trials are strictly memoryless: prior failed attempts never improve or degrade the next trial.',
        'Poisson(λ = Nq) approximates Binomial(N, q) when N is large and fault probability q is small, with E[M] = Var(M) = λ.',
        'At q₃ = 0.02 over N = 50 cycles (λ = 1), Poisson P(M=0) = 0.3679 matches exact Binomial (0.98)⁵⁰ = 0.3642 closely.'
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 1.287,
        defaultPhi: 0.7854,
        defaultRadius: 1,
        caption: 'Ancilla phase and rotation angles control heralding success probability p and rare-event Poisson failure rate λ = N(1−p).'
      }
    },
    {
      id: 'd27-t3',
      dayNumber: 27,
      topicNumber: 3,
      title: 'Normal (Gaussian) Distribution & Standard Scores',
      subtitle: 'Standardizing finite-shot quantum frequencies into z-scores and confidence intervals',
      definition: {
        intuition:
          'The Normal (Gaussian) distribution is the symmetric bell curve completely determined by its mean μ and standard deviation σ. Converting any measurement estimate into a standard score (z-score) measures how many standard deviations an experimental quantum readout deviates from theoretical Born-rule expectation.',
        formalLatex:
          'f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\!\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right), \\qquad Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1), \\qquad \\phi(z) = \\frac{1}{\\sqrt{2\\pi}}e^{-z^2/2}',
        keyTerms: [
          {
            term: 'Gaussian PDF',
            traceId: 'd27-t3-pdf',
            description: 'Continuous bell-shaped density parameterized by location μ and scale σ, with 68.27% within ±1σ and 95.45% within ±2σ.'
          },
          {
            term: 'Standard Score (z-score)',
            traceId: 'd27-t3-zscore',
            description: 'Dimensionless signed deviation Z = (p̂ − p) / σ_p̂ placing any shot experiment onto the universal standard normal N(0,1) scale.'
          },
          {
            term: '95% Confidence Interval',
            traceId: 'd27-t3-ci',
            description: 'The acceptance band |Z| ≤ 1.96 used in quantum hardware verification to flag statistically significant calibration drift.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Because quantum processors estimate Born probabilities p from finite shot counts N (yielding empirical frequency p̂ = K/N), hardware verification and variational optimizers treat p̂ as approximately Normal N(p, p(1−p)/N). Standard z-scores immediately distinguish benign statistical shot fluctuations (|Z| ≤ 1.96) from genuine gate-angle drift or decoherence anomalies (|Z| ≥ 2).',
        quantumDomains: [
          'Quantum Hardware Calibration Drift Tests',
          'Confidence Intervals for VQE/QAOA Readouts',
          'Continuous-Variable (CV) Gaussian Quantum States',
          'Homodyne Quadrature Measurement Noise'
        ],
        coreIdentityLatex:
          '\\hat{p} \\approx \\mathcal{N}\\!\\left(p,\\; \\sigma_{\\hat{p}}^2\\right), \\quad \\sigma_{\\hat{p}} = \\sqrt{\\frac{p(1-p)}{N}}, \\quad Z = \\frac{\\hat{p}-p}{\\sigma_{\\hat{p}}}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\sigma_{\\hat{p}} = \\sqrt{\\frac{p(1-p)}{N}}, \\qquad Z = \\frac{\\hat{p} - p}{\\sigma_{\\hat{p}}}, \\qquad \\phi(z) = \\frac{1}{\\sqrt{2\\pi}} e^{-z^2/2}',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Theoretical Born Probability p from Statevector',
            formulaLatex:
              'p = P(q_A = 1) = |\\psi_{10}|^2 + |\\psi_{11}|^2',
            explanation:
              'Exact linear algebra gives the true theoretical mean μ = p of the sample frequency p̂.',
            traceIds: ['d27-t3-zscore']
          },
          {
            stepNumber: 2,
            title: 'Compute Sampling Standard Error σ_p̂ for N = 100 Shots',
            formulaLatex:
              '\\sigma_{\\hat{p}} = \\sqrt{\\frac{p(1-p)}{100}} = \\frac{\\sqrt{p(1-p)}}{10}',
            explanation:
              'Dividing the single-shot standard deviation by √100 = 10 yields the Gaussian width of p̂.',
            traceIds: ['d27-t3-pdf', 'd27-t3-zscore']
          },
          {
            stepNumber: 3,
            title: 'Standardize Observed Frequency p̂_obs into z-Score',
            formulaLatex:
              'Z = \\frac{\\hat{p}_{\\text{obs}} - p}{\\sigma_{\\hat{p}}}',
            explanation:
              'Subtracting the mean and dividing by σ_p̂ converts raw shot discrepancy into standard-deviation units.',
            traceIds: ['d27-t3-zscore', 'd27-t3-ci']
          },
          {
            stepNumber: 4,
            title: 'Evaluate Standard Gaussian Density φ(Z) and 95% Gate Audit',
            formulaLatex:
              '\\phi(Z) = \\frac{1}{\\sqrt{2\\pi}}e^{-Z^2/2}, \\qquad \\text{Pass 95\\% Audit} \\iff |Z| \\le 1.96',
            explanation:
              'Any observation with |Z| > 1.96 lies in the 5% outer tails and triggers hardware recalibration.',
            traceIds: ['d27-t3-pdf', 'd27-t3-ci']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Quantum Hardware Calibration Audit via Exact Gaussian Standard Scores (N = 100 Shots)',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, we apply four 4×4 layers: U₁ = R_y(θ₁) ⊗ I₂ (cos(θ₁/2)=2/√5, sin(θ₁/2)=1/√5), U₂ = X ⊗ H, U₃ = (HS) ⊗ I₂, and U₄ = R_x(π/2) ⊗ H. This yields exact excitation probabilities p ∈ {0.20, 0.80, 0.50, 0.90} with exact 3-decimal standard errors σ_p̂ ∈ {0.040, 0.040, 0.050, 0.030} at N = 100 shots. We standardize observed shot counts {28, 76, 50, 81} to diagnose hardware drift.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd27-t3-val-theta',
            symbol: 'θ₁',
            latex: '\\theta_1 = 2\\arctan(0.5) \\approx 0.927295\\text{ rad}',
            valueDisplay: 'cos(θ₁/2)=2/√5, sin(θ₁/2)=1/√5',
            tag: 'User-Defined',
            explanation: 'Initial Y-rotation angle preparing exact excitation probability p₁ = (1/√5)² = 0.20.'
          },
          {
            id: 'd27-t3-val-shots',
            symbol: 'N, K_obs',
            latex: 'N = 100,\\; K_{\\text{obs}} \\in \\{28, 76, 50, 81\\}',
            valueDisplay: 'N = 100; obs = 28, 76, 50, 81',
            tag: 'User-Defined',
            explanation: 'Shot budget and simulated experimental counts of q_A = 1 recorded at each calibration layer.'
          },
          {
            id: 'd27-t3-val-sqrt2pi',
            symbol: '1/√(2π)',
            latex: '\\frac{1}{\\sqrt{2\\pi}} \\approx 0.398942, \\quad z_{0.975} = 1.96',
            valueDisplay: '0.398942 & 1.96',
            tag: 'Constant',
            explanation: 'Peak density of the standard Normal distribution and the two-sided 95% confidence critical score.'
          },
          {
            id: 'd27-t3-val-se',
            symbol: 'σ_p̂',
            latex: '0.040 \\to 0.040 \\to 0.050 \\to 0.030',
            valueDisplay: '0.040 → 0.040 → 0.050 → 0.030',
            tag: 'Formula-Defined',
            explanation: 'Exact Gaussian standard error √(p(1 − p)/100) computed from the Born probabilities at each layer.'
          },
          {
            id: 'd27-t3-val-z',
            symbol: 'Z_m',
            latex: '+2.00 \\to -1.00 \\to 0.00 \\to -3.00',
            valueDisplay: '+2.00 → −1.00 → 0.00 → −3.00',
            tag: 'Formula-Defined',
            explanation: 'Standardized Gaussian z-scores revealing drift at Layer 1 (+2σ) and severe readout drop at Layer 4 (−3σ).'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 Prepares p₁ = 0.20 (σ = 0.040) → +2.00σ Drift Alert',
            gateName: 'U₁ = R_y(θ₁) ⊗ I₂',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{5}}\\begin{pmatrix} 2 & 0 & -1 & 0 \\\\ 0 & 2 & 0 & -1 \\\\ 1 & 0 & 2 & 0 \\\\ 0 & 1 & 0 & 2 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\quad \\sigma_{\\hat{p},1} = \\sqrt{\\frac{p_1(1-p_1)}{100}}, \\quad Z_1 = \\frac{\\hat{p}_1 - p_1}{\\sigma_{\\hat{p},1}}',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\left[\\frac{2}{\\sqrt{5}},\\; 0,\\; \\frac{1}{\\sqrt{5}},\\; 0\\right]^T \\implies p_1 = \\frac{1}{5} = 0.20',
              '\\sigma_{\\hat{p},1} = \\sqrt{\\frac{0.20 \\times 0.80}{100}} = \\sqrt{0.0016} = 0.040',
              'Z_1 = \\frac{0.28 - 0.20}{0.040} = +2.00, \\quad \\phi(+2.00) = 0.398942 \\cdot e^{-2} = 0.0540'
            ],
            arithmeticBreakdown: [
              'Multiply U₁ by [1, 0, 0, 0]ᵀ: ψ₁,₀₀ = 2/√5 (prob 4/5 = 0.80), ψ₁,₁₀ = 1/√5 (prob 1/5 = 0.20).',
              'Sampling variance: p₁(1 − p₁)/100 = 0.16 / 100 = 0.0016; square root gives exact σ = 0.040.',
              'Observed frequency 28/100 = 0.28 deviates by +0.08 = +2.00σ.',
              'Because |+2.00| > 1.96, Layer 1 fails the 95% Gaussian audit (density φ(2) = 0.0540).'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{5}}\\begin{pmatrix} 2 \\\\ 0 \\\\ 1 \\\\ 0 \\end{pmatrix}, \\quad Z_1 = +2.00',
            probabilityVerificationLatex:
              '0.80 + 0.20 = 1.0000, \\quad |Z_1| = 2.00 > 1.96\\; (\\text{Drift Flag})',
            traceTokens: [
              { tokenId: 'd27-t3-zscore', label: 'Z₁ = +2.00', latex: 'Z_1 = +2.00', role: 'output' },
              { tokenId: 'd27-t3-ci', label: 'Outside 95% CI', latex: '|Z_1|>1.96', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 (X ⊗ H) Maps p₂ = 0.80 (σ = 0.040) → −1.00σ Nominal Pass',
            gateName: 'U₂ = X ⊗ H',
            matrixLatex:
              'U_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\\\ 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\quad \\sigma_{\\hat{p},2} = \\sqrt{\\frac{p_2(1-p_2)}{100}}, \\quad Z_2 = \\frac{\\hat{p}_2 - p_2}{\\sigma_{\\hat{p},2}}',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{10}}[1,\\; 1,\\; 2,\\; 2]^T \\implies P=[0.10, 0.10, 0.40, 0.40]',
              'p_2 = 0.40 + 0.40 = 0.80, \\quad \\sigma_{\\hat{p},2} = \\sqrt{\\frac{0.80 \\times 0.20}{100}} = 0.040',
              'Z_2 = \\frac{0.76 - 0.80}{0.040} = -1.00, \\quad \\phi(-1.00) = 0.398942 \\cdot e^{-0.5} = 0.2420'
            ],
            arithmeticBreakdown: [
              'Rows 0 & 1: (1/√5)/√2 = 1/√10 (prob 0.10 each).',
              'Rows 2 & 3: (2/√5)/√2 = 2/√10 (prob 0.40 each; p₂ = 0.80).',
              'Standard error: √(0.80 × 0.20 / 100) = 0.040.',
              'Observed 76/100 = 0.76 yields Z₂ = −0.04 / 0.040 = −1.00 (inside 68% CI; φ(−1) = 0.2420).'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{10}}\\begin{pmatrix} 1 \\\\ 1 \\\\ 2 \\\\ 2 \\end{pmatrix}, \\quad Z_2 = -1.00',
            probabilityVerificationLatex:
              '0.10 + 0.10 + 0.40 + 0.40 = 1.0000, \\quad |Z_2| = 1.00 \\le 1.96\\; (\\text{Pass})',
            traceTokens: [
              { tokenId: 'd27-t3-zscore', label: 'Z₂ = −1.00', latex: 'Z_2 = -1.00', role: 'output' },
              { tokenId: 'd27-t3-pdf', label: 'φ(−1) = 0.2420', latex: '\\phi(-1)=0.2420', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 ((HS) ⊗ I₂) Balances p₃ = 0.50 (σ = 0.050) → Exact Mean Z₃ = 0.00',
            gateName: 'U₃ = (HS) ⊗ I₂',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & i & 0 \\\\ 0 & 1 & 0 & i \\\\ 1 & 0 & -i & 0 \\\\ 0 & 1 & 0 & -i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\quad \\sigma_{\\hat{p},3} = \\sqrt{\\frac{p_3(1-p_3)}{100}}, \\quad Z_3 = \\frac{\\hat{p}_3 - p_3}{\\sigma_{\\hat{p},3}}',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{20}}[1+2i,\\; 1+2i,\\; 1-2i,\\; 1-2i]^T',
              'P(00)=P(01)=P(10)=P(11) = \\frac{1^2+2^2}{20} = 0.25 \\implies p_3 = 0.50',
              '\\sigma_{\\hat{p},3} = \\sqrt{\\frac{0.25}{100}} = 0.050, \\quad Z_3 = \\frac{0.50 - 0.50}{0.050} = 0.00,\\; \\phi(0) = 0.3989'
            ],
            arithmeticBreakdown: [
              'Rows 0 & 1: (1 + 2i)/(√10·√2) = (1 + 2i)/√20; squared modulus = (1 + 4)/20 = 0.25.',
              'Rows 2 & 3: (1 − 2i)/√20; squared modulus = (1 + 4)/20 = 0.25.',
              'Maximum shot noise occurs at p₃ = 0.50: σ = √(0.25/100) = 0.050.',
              'Observed 50/100 = 0.50 gives Z₃ = 0.00 at the exact peak of the standard Normal bell curve φ(0) = 0.3989.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{20}}\\begin{pmatrix} 1+2i \\\\ 1+2i \\\\ 1-2i \\\\ 1-2i \\end{pmatrix}, \\quad Z_3 = 0.00',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000, \\quad Z_3 = 0.00\\; (\\text{Peak } \\phi(0)=0.3989)',
            traceTokens: [
              { tokenId: 'd27-t3-pdf', label: 'Peak φ(0) = 0.3989', latex: '\\phi(0)=0.3989', role: 'output' },
              { tokenId: 'd27-t3-zscore', label: 'Z₃ = 0.00', latex: 'Z_3 = 0.00', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 (R_x(π/2) ⊗ H) Concentrates p₄ = 0.90 (σ = 0.030) → −3.00σ Fault Alert',
            gateName: 'U₄ = R_x(π/2) ⊗ H',
            matrixLatex:
              'U_4 = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & -i & -i \\\\ 1 & -1 & -i & i \\\\ -i & -i & 1 & 1 \\\\ -i & i & 1 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\quad \\sigma_{\\hat{p},4} = \\sqrt{\\frac{p_4(1-p_4)}{100}}, \\quad Z_4 = \\frac{\\hat{p}_4 - p_4}{\\sigma_{\\hat{p},4}}',
            substitutionStepsLatex: [
              '\\psi_{4,00} = \\frac{1}{2\\sqrt{20}}[2(1+2i) - 2i(1-2i)] = \\frac{-1+i}{\\sqrt{20}} \\implies P(00)=\\frac{2}{20}=0.10',
              '\\psi_{4,10} = \\frac{1}{2\\sqrt{20}}[-2i(1+2i) + 2(1-2i)] = \\frac{3-3i}{\\sqrt{20}} \\implies P(10)=\\frac{18}{20}=0.90',
              '\\sigma_{\\hat{p},4} = \\sqrt{\\frac{0.90 \\times 0.10}{100}} = 0.030, \\quad Z_4 = \\frac{0.81 - 0.90}{0.030} = -3.00,\\; \\phi(-3) = 0.0044'
            ],
            arithmeticBreakdown: [
              'Row 0: [(1+2i) + (1+2i) − i(1−2i) − i(1−2i)] / (2√20) = (2 + 4i − 2i − 4)/(2√20) = (−1 + i)/√20; |ψ₄,₀₀|² = 2/20 = 0.10.',
              'Rows 1 & 3: symmetric subtraction cancels identically to 0 (since H|+⟩ = |0⟩).',
              'Row 2: [−2i(1+2i) + 2(1−2i)]/(2√20) = (4 − 2i + 2 − 4i)/(2√20) = (3 − 3i)/√20; |ψ₄,₁₀|² = 18/20 = 0.90.',
              'Exact standard error σ = √(0.09/100) = 0.030. Observed 81/100 = 0.81 yields Z₄ = −0.09 / 0.030 = −3.00 (a 3σ anomaly with φ(−3) = 0.0044!).'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{20}}\\begin{pmatrix} -1+i \\\\ 0 \\\\ 3-3i \\\\ 0 \\end{pmatrix}, \\quad Z_4 = -3.00',
            probabilityVerificationLatex:
              '0.10 + 0.90 = 1.0000, \\quad |Z_4| = 3.00 > 1.96\\; (\\text{3}\\sigma\\text{ Anomaly})',
            traceTokens: [
              { tokenId: 'd27-t3-zscore', label: 'Z₄ = −3.00', latex: 'Z_4 = -3.00', role: 'output' },
              { tokenId: 'd27-t3-pdf', label: 'φ(−3) = 0.0044', latex: '\\phi(-3)=0.0044', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'p_m: 0.20 \\to 0.80 \\to 0.50 \\to 0.90, \\quad \\sigma_{\\hat{p}}: 0.040 \\to 0.040 \\to 0.050 \\to 0.030, \\quad Z_m: +2.00 \\to -1.00 \\to 0.00 \\to -3.00'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

theta1 = 2 * np.arctan(0.5)
Ry1 = np.array([[np.cos(theta1/2), -np.sin(theta1/2)],
                [np.sin(theta1/2),  np.cos(theta1/2)]], dtype=complex)
I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
S = np.array([[1, 0], [0, 1j]], dtype=complex)
Rx90 = np.array([[1, -1j], [-1j, 1]], dtype=complex) / np.sqrt(2)

layers = [
    ("Layer 1", np.kron(Ry1, I2), 0.28),
    ("Layer 2", np.kron(X, H),    0.76),
    ("Layer 3", np.kron(H @ S, I2), 0.50),
    ("Layer 4", np.kron(Rx90, H), 0.81),
]

psi = Statevector([1, 0, 0, 0])
N = 100
for name, U, p_obs in layers:
    psi = psi.evolve(U)
    probs = psi.probabilities()
    p = probs[2] + probs[3]
    se = np.sqrt(p * (1 - p) / N)
    z = (p_obs - p) / se
    phi_z = np.exp(-0.5 * z**2) / np.sqrt(2 * np.pi)
    print(f"{name}: p={p:.2f}, SE={se:.3f}, Z={z:+.2f}, phi(Z)={phi_z:.4f}")`,
        expectedOutput: `Layer 1: p=0.20, SE=0.040, Z=+2.00, phi(Z)=0.0540
Layer 2: p=0.80, SE=0.040, Z=-1.00, phi(Z)=0.2420
Layer 3: p=0.50, SE=0.050, Z=+0.00, phi(Z)=0.3989
Layer 4: p=0.90, SE=0.030, Z=-3.00, phi(Z)=0.0044`
      },
      useCase: {
        title: 'Automated Quantum Backend Telemetry & Gate Calibration Diagnostics',
        libraryMapping: 'qiskit_ibm_runtime.SamplerV2 & scipy.stats.norm',
        algorithmicRole:
          'Cloud quantum providers continuously run reference circuits and compute z-scores of observed probabilities against ideal Born predictions to trigger automatic microwave pulse recalibration.',
        classicalAnalogy:
          'Identical to statistical process control (Six Sigma) in semiconductor manufacturing, flagging any batch more than 2–3 standard errors from specification.'
      },
      recap: [
        'The standard Normal distribution N(0,1) has mean 0, variance 1, and peak density φ(0) = 1/√(2π) ≈ 0.3989.',
        'Standardizing p̂ via Z = (p̂ − p) / √(p(1−p)/N) puts every quantum shot test on a universal dimensionless scale.',
        'Sampling standard error is widest at p = 0.50 (σ = 0.050 for N = 100) and tightens near p = 0 or 1 (σ = 0.030 at p = 0.90).',
        'Scores with |Z| > 1.96 lie outside the 95% confidence interval and signal statistically significant hardware drift.'
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 0.9273,
        defaultPhi: 1.5708,
        defaultRadius: 1,
        caption: 'Complex amplitudes (1±2i)/√20 and (3−3i)/√20 determine exact Born probabilities and Gaussian z-score confidence intervals.'
      }
    },
    {
      id: 'd27-t4',
      dayNumber: 27,
      topicNumber: 4,
      title: 'Law of Large Numbers (LLN) & Central Limit Theorem (CLT)',
      subtitle: 'Convergence of VQE energy sample means and the universal O(1/√N) shot-scaling law',
      definition: {
        intuition:
          'The Law of Large Numbers (LLN) guarantees that averaging more independent quantum measurement shots pulls the empirical observable estimate arbitrarily close to the true expectation value ⟨H⟩. The Central Limit Theorem (CLT) reveals the exact rate and shape of that convergence: regardless of the discrete eigenvalues of H, the sample mean becomes Gaussian with standard error σ_H / √N.',
        formalLatex:
          '\\text{LLN: } \\bar{H}_N = \\frac{1}{N}\\sum_{r=1}^N h_r \\xrightarrow{P} \\langle H \\rangle; \\qquad \\text{CLT: } \\frac{\\bar{H}_N - \\langle H \\rangle}{\\sigma_H / \\sqrt{N}} \\xrightarrow{d} \\mathcal{N}(0, 1)',
        keyTerms: [
          {
            term: 'Weak Law of Large Numbers',
            traceId: 'd27-t4-lln',
            description: 'For any ε > 0, lim_{N→∞} P(|H̄_N − ⟨H⟩| > ε) = 0; ensures unbiased convergence of quantum estimators.'
          },
          {
            term: 'Central Limit Theorem',
            traceId: 'd27-t4-clt',
            description: 'States that the standardized sum of N i.i.d. finite-variance measurement outcomes converges in distribution to N(0, 1).'
          },
          {
            term: 'Standard Quantum Shot Scaling',
            traceId: 'd27-t4-scaling',
            description: 'Error scales as σ_H / √N, meaning reducing estimation uncertainty by 10× requires 100× more quantum circuit shots.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'In Variational Quantum Eigensolvers (VQE) and QAOA, hardware never outputs the continuous expectation value ⟨ψ|H|ψ⟩ directly—it samples discrete eigenvalues h_r. The LLN ensures the sample average converges to the true energy, while the CLT sets the shot-complexity budget N = O(σ_H² / ε²) and explains why variance reduction (entanglement grouping or approaching an eigenstate) dramatically reduces required shots.',
        quantumDomains: [
          'VQE Hamiltonian Energy Estimation',
          'QAOA Cost Function Shot Budgeting',
          'Quantum Monte Carlo vs. Amplitude Estimation (1/√N vs. 1/N)',
          'Observable Variance Reduction Strategies'
        ],
        coreIdentityLatex:
          '\\sigma_H = \\sqrt{\\langle H^2 \\rangle - \\langle H \\rangle^2}, \\qquad \\text{SE}_N(\\bar{H}_N) = \\frac{\\sigma_H}{\\sqrt{N}} \\implies N \\approx \\left(\\frac{z_{\\alpha/2}\\,\\sigma_H}{\\varepsilon}\\right)^2'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\mu = \\langle\\psi|H|\\psi\\rangle, \\qquad \\sigma_H = \\sqrt{\\langle\\psi|H^2|\\psi\\rangle - \\mu^2}, \\qquad \\text{SE}_N = \\frac{\\sigma_H}{\\sqrt{N}}',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluate Diagonal Ising Hamiltonian Spectrum H = Z₀ + Z₁',
            formulaLatex:
              'H = Z \\otimes I_2 + I_2 \\otimes Z = \\text{diag}(+2,\\; 0,\\; 0,\\; -2), \\qquad H^2 = \\text{diag}(4,\\; 0,\\; 0,\\; 4)',
            explanation:
              'Single-shot Z-basis measurements return one of three discrete eigenvalues h ∈ {+2, 0, −2}.',
            traceIds: ['d27-t4-lln']
          },
          {
            stepNumber: 2,
            title: 'Compute Exact Expectation μ and Single-Shot Standard Deviation σ_H',
            formulaLatex:
              '\\mu = 2P(00) - 2P(11), \\qquad \\sigma_H = \\sqrt{4[P(00)+P(11)] - \\mu^2}',
            explanation:
              'The single-shot spread σ_H depends strongly on entanglement and how tightly |ψ⟩ concentrates on a single eigenspace.',
            traceIds: ['d27-t4-clt']
          },
          {
            stepNumber: 3,
            title: 'Apply CLT Standard Error Formula SE_N = σ_H / √N',
            formulaLatex:
              '\\bar{H}_N \\approx \\mathcal{N}\\!\\left(\\mu,\\; \\frac{\\sigma_H^2}{N}\\right), \\qquad \\text{SE}_N = \\frac{\\sigma_H}{\\sqrt{N}}',
            explanation:
              'Even though single shots are discrete {+2, 0, −2}, averaging N ≥ 100 shots produces a smooth Gaussian estimator.',
            traceIds: ['d27-t4-clt', 'd27-t4-scaling']
          },
          {
            stepNumber: 4,
            title: 'Verify Joint Effect of Variance Reduction and Shot Scaling',
            formulaLatex:
              '\\text{CI}_{95\\%} = \\mu \\pm 1.96\\,\\text{SE}_N',
            explanation:
              'Shrinking σ_H via circuit optimization and increasing N jointly collapse the 95% confidence band around ⟨H⟩.',
            traceIds: ['d27-t4-lln', 'd27-t4-scaling']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer VQE Ising Hamiltonian H = Z₀ + Z₁: Exact LLN Convergence & CLT Standard Error Scaling',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, we measure H = Z₀ + Z₁ = diag(+2, 0, 0, −2) across four 4×4 unitary layers with increasing shot budgets N ∈ {100, 400, 1600, 10000}: U₁ = H ⊗ I₂, U₂ = CNOT₀→₁, U₃ = I₂ ⊗ R_y(θ_c), and U₄ = I₂ ⊗ R_y(θ_c), where cos(θ_c/2) = 0.6 and sin(θ_c/2) = 0.8. Every single σ_H and CLT standard error SE_N evaluates to an exact finite decimal.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd27-t4-val-theta',
            symbol: 'θ_c',
            latex: '\\theta_c = 2\\arccos(0.6) \\approx 1.854590\\text{ rad}',
            valueDisplay: 'cos(θ_c/2)=0.6, sin(θ_c/2)=0.8',
            tag: 'User-Defined',
            explanation: 'Variational rotation angle on qubit q_B steering the Bell state toward the zero-energy subspace {|01⟩, |10⟩}.'
          },
          {
            id: 'd27-t4-val-N',
            symbol: 'N_m',
            latex: 'N \\in \\{100,\\; 400,\\; 1600,\\; 10000\\}',
            valueDisplay: '√N = {10, 20, 40, 100}',
            tag: 'User-Defined',
            explanation: 'Escalating shot budgets chosen as perfect squares to illustrate exact 1/√N CLT scaling.'
          },
          {
            id: 'd27-t4-val-H',
            symbol: 'H',
            latex: 'H = Z_0 + Z_1 = \\text{diag}(+2, 0, 0, -2)',
            valueDisplay: 'Eigenvalues {+2, 0, 0, −2}',
            tag: 'Constant',
            explanation: 'Standard 2-qubit Pauli-Z Ising Hamiltonian whose eigenvalues govern every single-shot measurement.'
          },
          {
            id: 'd27-t4-val-sig',
            symbol: 'σ_H,m',
            latex: '1.0000 \\to 2.0000 \\to 1.2000 \\to 0.5600',
            valueDisplay: '1.00 → 2.00 → 1.20 → 0.56',
            tag: 'Formula-Defined',
            explanation: 'Exact single-shot observable standard deviation √(⟨H²⟩ − ⟨H⟩²) at each circuit layer.'
          },
          {
            id: 'd27-t4-val-se',
            symbol: 'SE_m',
            latex: '0.1000 \\to 0.1000 \\to 0.0300 \\to 0.0056',
            valueDisplay: '0.1000 → 0.1000 → 0.0300 → 0.0056',
            tag: 'Formula-Defined',
            explanation: 'Exact CLT standard error σ_H / √N demonstrating nearly 18× error suppression by Layer 4.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Product Superposition H ⊗ I₂ at N₁ = 100 Shots (σ₁ = 1.00, SE₁ = 0.1000)',
            gateName: 'U₁ = H ⊗ I₂',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\quad \\mu_1 = \\langle H \\rangle, \\quad \\sigma_1 = \\sqrt{\\langle H^2\\rangle - \\mu_1^2}, \\quad \\text{SE}_1 = \\frac{\\sigma_1}{\\sqrt{N_1}}',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [1/\\sqrt{2},\\; 0,\\; 1/\\sqrt{2},\\; 0]^T \\implies P(00)=0.50,\\; P(10)=0.50',
              '\\mu_1 = 0.50(+2) + 0.50(0) = 1.0000, \\quad \\langle H^2\\rangle_1 = 0.50(4) + 0.50(0) = 2.0000',
              '\\sigma_1 = \\sqrt{2.0000 - 1.0000^2} = 1.0000, \\quad \\text{SE}_1 = \\frac{1.0000}{\\sqrt{100}} = 0.1000'
            ],
            arithmeticBreakdown: [
              'U₁|00⟩ puts q_A in |+⟩ and leaves q_B in |0⟩: probabilities P(00) = 0.50 (h=+2) and P(10) = 0.50 (h=0).',
              'Mean energy: μ₁ = 0.5(2) + 0.5(0) = 1.0000; second moment: 0.5(4) + 0.5(0) = 2.0000.',
              'Variance: 2.00 − 1.00² = 1.00 → exact standard deviation σ₁ = 1.0000.',
              'At N₁ = 100 shots (√N₁ = 10), CLT standard error is 1.0000 / 10 = 0.1000 (95% half-width ±0.1960).'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\\\ 0 \\end{pmatrix}, \\quad \\bar{H}_{100} \\approx \\mathcal{N}(1.00,\\; 0.1000^2)',
            probabilityVerificationLatex:
              '0.50 + 0.50 = 1.0000, \\quad \\sigma_1 = 1.0000,\\; \\text{SE}_1 = 0.1000',
            traceTokens: [
              { tokenId: 'd27-t4-lln', label: 'μ₁ = 1.0000', latex: '\\langle H\\rangle_1 = 1.00', role: 'intermediate' },
              { tokenId: 'd27-t4-scaling', label: 'SE₁ = 0.1000', latex: '\\text{SE}_1 = 0.1000', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Bell Entangler CNOT₀→₁ at N₂ = 400 Shots Doubles σ₂ = 2.00 (SE₂ = 0.1000)',
            gateName: 'U₂ = CNOT₀→₁',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\quad \\mu_2 = \\langle H \\rangle, \\quad \\sigma_2 = \\sqrt{\\langle H^2\\rangle - \\mu_2^2}, \\quad \\text{SE}_2 = \\frac{\\sigma_2}{\\sqrt{N_2}}',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = [1/\\sqrt{2},\\; 0,\\; 0,\\; 1/\\sqrt{2}]^T \\implies P(00)=0.50,\\; P(11)=0.50',
              '\\mu_2 = 0.50(+2) + 0.50(-2) = 0.0000, \\quad \\langle H^2\\rangle_2 = 0.50(4) + 0.50(4) = 4.0000',
              '\\sigma_2 = \\sqrt{4.0000 - 0^2} = 2.0000, \\quad \\text{SE}_2 = \\frac{2.0000}{\\sqrt{400}} = \\frac{2.0000}{20} = 0.1000'
            ],
            arithmeticBreakdown: [
              'CNOT maps |10⟩ → |11⟩, creating the Bell state |Φ⁺⟩ with extreme eigenvalues +2 and −2.',
              'Expectation drops to μ₂ = 0.5(+2) + 0.5(−2) = 0.0000.',
              'Variance quadruples to σ₂² = 4.0000 (σ₂ = 2.0000) because outcomes sit at opposite extremes.',
              'Quadrupling shots from 100 to 400 (√400 = 20) exactly offsets doubling σ_H, holding SE₂ = 0.1000!'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 1 \\end{pmatrix}, \\quad \\bar{H}_{400} \\approx \\mathcal{N}(0.00,\\; 0.1000^2)',
            probabilityVerificationLatex:
              '0.50 + 0.50 = 1.0000, \\quad \\sigma_2 = 2.0000,\\; \\text{SE}_2 = 0.1000',
            traceTokens: [
              { tokenId: 'd27-t4-clt', label: 'σ₂ = 2.0000', latex: '\\sigma_2 = 2.00', role: 'intermediate' },
              { tokenId: 'd27-t4-scaling', label: '4× Shots Offsets 2× σ', latex: '\\text{SE}_2 = 0.1000', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Variational Rotation I₂ ⊗ R_y(θ_c) at N₃ = 1600 Shots Cuts σ₃ = 1.20 (SE₃ = 0.0300)',
            gateName: 'U₃ = I₂ ⊗ R_y(θ_c)',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 0.6 & -0.8 & 0 & 0 \\\\ 0.8 & 0.6 & 0 & 0 \\\\ 0 & 0 & 0.6 & -0.8 \\\\ 0 & 0 & 0.8 & 0.6 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\quad \\mu_3 = \\langle H \\rangle, \\quad \\sigma_3 = \\sqrt{\\langle H^2\\rangle - \\mu_3^2}, \\quad \\text{SE}_3 = \\frac{\\sigma_3}{\\sqrt{N_3}}',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}[0.6,\\; 0.8,\\; -0.8,\\; 0.6]^T \\implies P=[0.18, 0.32, 0.32, 0.18]',
              '\\mu_3 = 0.18(+2) + 0.18(-2) = 0.0000, \\quad \\langle H^2\\rangle_3 = 0.18(4) + 0.18(4) = 1.4400',
              '\\sigma_3 = \\sqrt{1.4400} = 1.2000, \\quad \\text{SE}_3 = \\frac{1.2000}{\\sqrt{1600}} = \\frac{1.2000}{40} = 0.0300'
            ],
            arithmeticBreakdown: [
              'Multiply block-diagonal U₃ by (1/√2)[1, 0, 0, 1]ᵀ: top block yields [0.6, 0.8]/√2; bottom block yields [−0.8, 0.6]/√2.',
              'Probabilities: P(00) = 0.36/2 = 0.18, P(01) = 0.64/2 = 0.32, P(10) = 0.32, P(11) = 0.18 (sum = 1.00).',
              '64% of probability now sits in the h = 0 subspace, cutting ⟨H²⟩ to 1.4400 and exact σ₃ = √1.44 = 1.2000.',
              'With N₃ = 1600 shots (√1600 = 40), CLT standard error drops cleanly to 1.2000 / 40 = 0.0300.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0.6 \\\\ 0.8 \\\\ -0.8 \\\\ 0.6 \\end{pmatrix}, \\quad \\bar{H}_{1600} \\approx \\mathcal{N}(0.00,\\; 0.0300^2)',
            probabilityVerificationLatex:
              '0.18 + 0.32 + 0.32 + 0.18 = 1.0000, \\quad \\sigma_3 = 1.2000,\\; \\text{SE}_3 = 0.0300',
            traceTokens: [
              { tokenId: 'd27-t4-clt', label: 'σ₃ = 1.2000', latex: '\\sigma_3 = 1.20', role: 'intermediate' },
              { tokenId: 'd27-t4-scaling', label: 'SE₃ = 0.0300', latex: '\\text{SE}_3 = 0.0300', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Second Rotation I₂ ⊗ R_y(θ_c) at N₄ = 10000 Shots Achieves σ₄ = 0.56 (SE₄ = 0.0056)',
            gateName: 'U₄ = I₂ ⊗ R_y(θ_c)',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 0.6 & -0.8 & 0 & 0 \\\\ 0.8 & 0.6 & 0 & 0 \\\\ 0 & 0 & 0.6 & -0.8 \\\\ 0 & 0 & 0.8 & 0.6 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\quad \\mu_4 = \\langle H \\rangle, \\quad \\sigma_4 = \\sqrt{\\langle H^2\\rangle - \\mu_4^2}, \\quad \\text{SE}_4 = \\frac{\\sigma_4}{\\sqrt{N_4}}',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}[-0.28,\\; 0.96,\\; -0.96,\\; -0.28]^T',
              'P(00)=P(11)=\\frac{0.28^2}{2}=0.0392, \\quad P(01)=P(10)=\\frac{0.96^2}{2}=0.4608',
              '\\langle H^2\\rangle_4 = 8(0.0392) = 0.3136 \\implies \\sigma_4 = 0.5600, \\quad \\text{SE}_4 = \\frac{0.5600}{\\sqrt{10000}} = 0.0056'
            ],
            arithmeticBreakdown: [
              'Top block: 0.6(0.6) − 0.8(0.8) = 0.36 − 0.64 = −0.28; 0.8(0.6) + 0.6(0.8) = 0.96.',
              'Bottom block: 0.6(−0.8) − 0.8(0.6) = −0.96; 0.8(−0.8) + 0.6(0.6) = −0.28.',
              'Probabilities: 0.0392 + 0.4608 + 0.4608 + 0.0392 = 1.0000; 92.16% now sits in the h = 0 eigenspace.',
              'Variance σ₄² = 0.3136 → exact σ₄ = 0.5600; at N₄ = 10000 shots (√N₄ = 100), SE₄ = 0.0056 (95% band ±0.0110).'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} -0.28 \\\\ 0.96 \\\\ -0.96 \\\\ -0.28 \\end{pmatrix}, \\quad \\bar{H}_{10000} \\approx \\mathcal{N}(0.00,\\; 0.0056^2)',
            probabilityVerificationLatex:
              '0.0392 + 0.4608 + 0.4608 + 0.0392 = 1.0000, \\quad \\sigma_4 = 0.5600,\\; \\text{SE}_4 = 0.0056',
            traceTokens: [
              { tokenId: 'd27-t4-lln', label: '92.16% Eigenspace', latex: '\\sigma_4 = 0.5600', role: 'intermediate' },
              { tokenId: 'd27-t4-scaling', label: 'SE₄ = 0.0056', latex: '\\text{SE}_4 = 0.0056', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\sigma_H: 1.00 \\to 2.00 \\to 1.20 \\to 0.56, \\qquad \\text{SE}_N = \\sigma_H/\\sqrt{N}: 0.1000 \\to 0.1000 \\to 0.0300 \\to 0.0056'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

H_gate = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
I2 = np.eye(2, dtype=complex)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)
theta_c = 2 * np.arccos(0.6)
Ry_c = np.array([[np.cos(theta_c/2), -np.sin(theta_c/2)],
                 [np.sin(theta_c/2),  np.cos(theta_c/2)]], dtype=complex)

eigs = np.array([2.0, 0.0, 0.0, -2.0])
layers = [
    ("Layer 1 (N=100)",   np.kron(H_gate, I2), 100),
    ("Layer 2 (N=400)",   CNOT,                400),
    ("Layer 3 (N=1600)",  np.kron(I2, Ry_c),   1600),
    ("Layer 4 (N=10000)", np.kron(I2, Ry_c),   10000),
]

psi = Statevector([1, 0, 0, 0])
for name, U, N in layers:
    psi = psi.evolve(U)
    probs = psi.probabilities()
    mu = float(np.dot(probs, eigs))
    var_h = float(np.dot(probs, eigs**2) - mu**2)
    sigma_h = np.sqrt(var_h)
    se = sigma_h / np.sqrt(N)
    print(f"{name}: mu={mu:.4f}, sigma_H={sigma_h:.4f}, SE={se:.4f}")`,
        expectedOutput: `Layer 1 (N=100): mu=1.0000, sigma_H=1.0000, SE=0.1000
Layer 2 (N=400): mu=0.0000, sigma_H=2.0000, SE=0.1000
Layer 3 (N=1600): mu=0.0000, sigma_H=1.2000, SE=0.0300
Layer 4 (N=10000): mu=0.0000, sigma_H=0.5600, SE=0.0056`
      },
      useCase: {
        title: 'Shot Allocation & Chemical Accuracy Targeting in VQE Chemistry',
        libraryMapping: 'qiskit_algorithms.VQE & qiskit_ibm_runtime.EstimatorV2',
        algorithmicRole:
          'To reach chemical accuracy (ε = 1.6 mHa), VQE optimizers rely directly on the CLT formula N = (σ_H / ε)² to allocate more shots to high-variance Pauli groups and fewer shots to near-eigenstate terms.',
        classicalAnalogy:
          'Polling 10,000 voters instead of 100 shrinks the margin of error by a factor of √(10000/100) = 10.'
      },
      recap: [
        'The Law of Large Numbers guarantees empirical quantum averages H̄_N converge in probability to ⟨ψ|H|ψ⟩.',
        'The Central Limit Theorem establishes that H̄_N is asymptotically Normal with standard error σ_H / √N.',
        'Entanglement can increase observable variance (σ_H: 1.00 → 2.00), requiring 4× as many shots to hold SE fixed.',
        'Rotating a state toward an eigenspace of H cuts σ_H directly (2.00 → 0.56), multiplying the efficiency of every shot.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 0.0,
        defaultRadius: 1,
        caption: 'Rotating qubit q_B by θ_c shifts probability into the zero-energy eigenspace, shrinking σ_H and CLT shot error SE_N.'
      }
    }
  ]
};
