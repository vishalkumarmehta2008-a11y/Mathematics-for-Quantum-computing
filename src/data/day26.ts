import { DayModule } from '../types/syllabus';

export const day26Module: DayModule = {
  dayNumber: 26,
  phaseTitle: 'Phase 4: Probability, Statistics & Information Theory (Days 25–31)',
  dayTheme: 'Random Variables, PMF/PDF/CDF, Expectation, Variance & Covariance',
  auditSummaryFromPrevDay:
    'Day 25 Audited & Verified (100% Compliant): Sample spaces & Kolmogorov axioms, conditional probability & statistical independence, Law of Total Probability, and Bayes’ Theorem posterior updating all passed audit with verified 4×4 arithmetic, complete value tagging, 4-layer derivations, and Qiskit/NumPy alignment.',
  topics: [
    // =========================================================================
    // DAY 26 - TOPIC 1
    // =========================================================================
    {
      id: 'd26-t1',
      dayNumber: 26,
      topicNumber: 1,
      title: 'Discrete & Continuous Random Variables',
      subtitle: 'Mapping Discrete Bitstring Outcomes (Hamming Weight) vs. Continuous Phase Readouts',
      definition: {
        intuition:
          'A random variable X is a numerical function assigning a real number to every outcome in a sample space Ω. Discrete random variables take countable values—such as the Hamming weight (number of excited |1⟩ qubits) X ∈ {0, 1, 2} of a 2-qubit register—whereas continuous random variables take values across an uncountable interval, such as a continuous phase angle Φ ∈ [0, 2π) or photonic quadrature x ∈ ℝ where any single point has probability 0.',
        formalLatex:
          'X_{\\text{disc}}: \\Omega \\to \\{x_1, x_2, \\dots\\}, \\quad \\sum_k P(X = x_k) = 1; \\qquad P(a \\le X_{\\text{cont}} \\le b) = \\int_a^b f(x)\\,dx',
        keyTerms: [
          {
            term: 'Discrete Random Variable X',
            traceId: 'd26t1-disc',
            description:
              'Function mapping bitstrings {00, 01, 10, 11} to discrete numbers such as Hamming weight W(b₁b₀) = b₁ + b₀ ∈ {0, 1, 2}.',
          },
          {
            term: 'Continuous Random Variable',
            traceId: 'd26t1-cont',
            description:
              'Real-valued observable on an interval (e.g., continuous-variable homodyne quadrature x ∈ ℝ) with P(X = x₀) = 0.',
          },
          {
            term: 'Induced Probability Distribution',
            traceId: 'd26t1-dist',
            description:
              'Event probability P(X = k) = ∑_{ω: X(ω)=k} P(ω), grouping distinct bitstrings with the same numerical score.',
          },
          {
            term: 'Symmetry Invariance Under SWAP',
            traceId: 'd26t1-swap',
            description:
              'Permuting qubits swaps |01⟩ ↔ |10⟩ but leaves the Hamming-weight random variable distribution invariant.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Quantum algorithms rarely care about raw bitstrings alone—they evaluate classical cost functions X(b) over measured bitstrings (such as Max-Cut scores in QAOA, molecular particle numbers in VQE, or excitation counts in bosonic circuits), while photonic continuous-variable (CV) quantum computers measure continuous quadrature random variables.',
        quantumDomains: [
          'QAOA Cost-Function Random Variables',
          'Particle-Number & Hamming-Weight Observables',
          'Continuous-Variable Photonic Homodyne Detection',
          'Shot-Noise Modeling & Estimator Statistics',
        ],
        coreIdentityLatex:
          'P(W = 1) = P(01) + P(10), \\qquad \\mathbb{E}[W] = 0\\cdot P(W=0) + 1\\cdot P(W=1) + 2\\cdot P(W=2)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'W(b_1 b_0) = b_1 + b_0 \\in \\{0, 1, 2\\}, \\qquad P(W = k) = \\sum_{b_1 + b_0 = k} |c_{b_1 b_0}|^2',
        steps: [
          {
            stepNumber: 1,
            title: 'Define the Discrete Mapping From Bitstrings to Real Numbers',
            formulaLatex:
              'W(00) = 0, \\quad W(01) = 1, \\quad W(10) = 1, \\quad W(11) = 2',
            explanation:
              'Assign each 2-qubit outcome its excitation count (number of 1-bits). Notice two distinct bitstrings (01 and 10) collapse onto W = 1.',
            traceIds: ['d26t1-disc', 'd26t1-dist'],
          },
          {
            stepNumber: 2,
            title: 'Aggregate Elementary Probabilities by Value k',
            formulaLatex:
              'P(W=0) = |c_{00}|^2, \\quad P(W=1) = |c_{01}|^2 + |c_{10}|^2, \\quad P(W=2) = |c_{11}|^2',
            explanation:
              'Sum Born probabilities over all bitstrings sharing the same discrete value k; the three probabilities always sum to 1.',
            traceIds: ['d26t1-dist'],
          },
          {
            stepNumber: 3,
            title: 'Contrast With Continuous Variable Integration',
            formulaLatex:
              '\\Phi \\sim \\operatorname{Uniform}[0, 2\\pi) \\implies f(\\phi) = \\frac{1}{2\\pi}, \\quad P(\\Phi = \\phi_0) = 0, \\quad P(0 \\le \\Phi \\le \\pi/2) = \\frac{1}{4}',
            explanation:
              'Unlike discrete W where P(W=1) > 0, a continuous variable has zero probability at any exact point and requires integrating a density over an interval.',
            traceIds: ['d26t1-cont', 'd26t1-swap'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Tracking of the Discrete Hamming-Weight Random Variable W(b₁b₀) = b₁ + b₀',
        scenarioDescription:
          'Initialize a 2-qubit state |ψ₀⟩ = 0.8|00⟩ + 0.6|10⟩ (P(W=0) = 0.64, P(W=1) = 0.36, P(W=2) = 0). Evolve across 4 sequential 4×4 unitary layers (I⊗R_y(θ₁), CNOT, X⊗X, SWAP) and compute the exact discrete distribution P(W=k) and mean excitation count E[W] at each layer, verifying exact reflection W → 2 − W under X⊗X and exact invariance under SWAP.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{pmatrix}, \\qquad P_0(W=0)=0.64,\\; P_0(W=1)=0.36,\\; P_0(W=2)=0.00',
        taggedValues: [
          {
            id: 'd26t1-v1',
            symbol: 'c₀, c₂, θ₁',
            latex: 'c_0 = 0.8,\\; c_2 = 0.6,\\; \\cos(\\theta_1/2)=0.6,\\; \\sin(\\theta_1/2)=0.8',
            valueDisplay: '0.8, 0.6 and rotation (0.6, 0.8)',
            tag: 'User-Defined',
            explanation:
              'Initial amplitudes and target rotation parameters activating all four bitstrings in Layer 1.',
          },
          {
            id: 'd26t1-v2',
            symbol: 'W ∈ {0, 1, 2}',
            latex: 'W(00)=0,\\; W(01)=W(10)=1,\\; W(11)=2',
            valueDisplay: 'Discrete excitation counts {0, 1, 2}',
            tag: 'Constant',
            explanation:
              'Fixed Hamming-weight map and standard entries of CNOT, X⊗X, and SWAP unitaries.',
          },
          {
            id: 'd26t1-v3',
            symbol: 'P₁(W)',
            latex: 'P_1(W=0) = 0.2304,\\; P_1(W=1) = 0.5392,\\; P_1(W=2) = 0.2304',
            valueDisplay: '[0.2304, 0.5392, 0.2304] (E[W] = 1.0000)',
            tag: 'Formula-Defined',
            explanation:
              'Symmetric discrete distribution after Layer 1 yielding exact mean excitation count 1.0000.',
          },
          {
            id: 'd26t1-v4',
            symbol: 'E₂[W], E₃[W]',
            latex: '\\mathbb{E}_2[W] = 0.8992, \\qquad \\mathbb{E}_3[W] = 2 - 0.8992 = 1.1008',
            valueDisplay: '0.8992 → 1.1008 (exact X⊗X reflection)',
            tag: 'Formula-Defined',
            explanation:
              'Double bit-flip X⊗X maps every excitation count W to 2 − W, reflecting E[W] around 1.0000.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Target Rotation I₂ ⊗ R_y(θ₁) (Symmetric Excitation Distribution)',
            gateName: 'U₁ = I₂ ⊗ R_y(θ₁)',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 0.6 & -0.8 & 0 & 0 \\\\ 0.8 & 0.6 & 0 & 0 \\\\ 0 & 0 & 0.6 & -0.8 \\\\ 0 & 0 & 0.8 & 0.6 \\end{pmatrix}',
            fullFormulaLatex:
              'P_1(W=1) = |c_{01}|^2 + |c_{10}|^2, \\qquad \\mathbb{E}_1[W] = \\sum_{k=0}^{2} k\\,P_1(W=k)',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\begin{pmatrix} 0.48 \\\\ 0.64 \\\\ 0.36 \\\\ 0.48 \\end{pmatrix} \\implies P_1 = [0.2304,\\; 0.4096,\\; 0.1296,\\; 0.2304]',
              'P_1(W=0) = 0.2304,\\; P_1(W=1) = 0.4096 + 0.1296 = 0.5392,\\; P_1(W=2) = 0.2304',
            ],
            arithmeticBreakdown: [
              'Single-excitation event {01, 10} sums two disjoint outcomes: 0.4096 + 0.1296 = 0.5392.',
              'Zero- and two-excitation events each carry 0.48² = 0.2304.',
              'Normalization check: 0.2304 + 0.5392 + 0.2304 = 1.0000.',
              'Mean excitation count: E₁[W] = 0(0.2304) + 1(0.5392) + 2(0.2304) = 0.5392 + 0.4608 = 1.0000.',
            ],
            outputStateLatex:
              'P_1(W) = [0.2304, 0.5392, 0.2304], \\qquad \\mathbb{E}_1[W] = 1.0000',
            probabilityVerificationLatex:
              '0.2304 + 0.5392 + 0.2304 = 1.0000',
            traceTokens: [
              { tokenId: 'd26t1-disc', label: 'W ∈ {0,1,2}', latex: 'W', role: 'input' },
              { tokenId: 'd26t1-dist', label: 'P₁(W=1) = 0.5392', latex: '0.5392', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Entangling CNOT Layer (Shifting Weight From W=2 Into W=1)',
            gateName: 'U₂ = CNOT₀→₁',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\qquad P_2(W=k) = \\sum_{b_1+b_0=k} |(\\psi_2)_{b_1 b_0}|^2',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\begin{pmatrix} 0.48 \\\\ 0.64 \\\\ 0.48 \\\\ 0.36 \\end{pmatrix} \\implies P_2 = [0.2304,\\; 0.4096,\\; 0.2304,\\; 0.1296]',
              'P_2(W=0) = 0.2304,\\; P_2(W=1) = 0.4096 + 0.2304 = 0.6400,\\; P_2(W=2) = 0.1296',
            ],
            arithmeticBreakdown: [
              'Swapping |10⟩ ↔ |11⟩ moves probability 0.2304 into W=1 and 0.1296 into W=2.',
              'Hence P₂(W=1) = 0.4096 + 0.2304 = 0.6400 and P₂(W=2) = 0.1296.',
              'Mean excitation drops: E₂[W] = 0(0.2304) + 1(0.6400) + 2(0.1296) = 0.6400 + 0.2592 = 0.8992.',
              'Total probability: 0.2304 + 0.6400 + 0.1296 = 1.0000.',
            ],
            outputStateLatex:
              'P_2(W) = [0.2304, 0.6400, 0.1296], \\qquad \\mathbb{E}_2[W] = 0.8992',
            probabilityVerificationLatex:
              '0.2304 + 0.6400 + 0.1296 = 1.0000',
            traceTokens: [
              { tokenId: 'd26t1-dist', label: 'P₂(W=1) = 0.6400', latex: '0.6400', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Global Bit-Flip X ⊗ X (Exact Random Variable Reflection W → 2 − W)',
            gateName: 'U₃ = X ⊗ X',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'P_3(W = k) = P_2(W = 2 - k), \\qquad \\mathbb{E}_3[W] = 2 - \\mathbb{E}_2[W]',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\begin{pmatrix} 0.36 \\\\ 0.48 \\\\ 0.64 \\\\ 0.48 \\end{pmatrix} \\implies P_3 = [0.1296,\\; 0.2304,\\; 0.4096,\\; 0.2304]',
              'P_3(W=0) = 0.1296,\\; P_3(W=1) = 0.6400,\\; P_3(W=2) = 0.2304',
            ],
            arithmeticBreakdown: [
              'X⊗X maps 00 ↔ 11 (swapping W=0 and W=2) and 01 ↔ 10 (leaving W=1 unchanged).',
              'Therefore P₃(W=0) = 0.1296, P₃(W=1) = 0.2304 + 0.4096 = 0.6400, P₃(W=2) = 0.2304.',
              'Mean excitation: E₃[W] = 0(0.1296) + 1(0.6400) + 2(0.2304) = 0.6400 + 0.4608 = 1.1008.',
              'Reflection identity verified: E₂[W] + E₃[W] = 0.8992 + 1.1008 = 2.0000.',
            ],
            outputStateLatex:
              'P_3(W) = [0.1296, 0.6400, 0.2304], \\qquad \\mathbb{E}_3[W] = 1.1008',
            probabilityVerificationLatex:
              '0.1296 + 0.6400 + 0.2304 = 1.0000',
            traceTokens: [
              { tokenId: 'd26t1-disc', label: 'W → 2 − W', latex: '2-W', role: 'operator' },
              { tokenId: 'd26t1-dist', label: 'E₃[W] = 1.1008', latex: '1.1008', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Qubit Permutation SWAP Layer (Exact Distribution Invariance)',
            gateName: 'U₄ = SWAP',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = \\text{SWAP}|\\psi_3\\rangle \\implies P_4(W = k) = P_3(W = k) \\; \\forall k \\in \\{0, 1, 2\\}',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\begin{pmatrix} 0.36 \\\\ 0.64 \\\\ 0.48 \\\\ 0.48 \\end{pmatrix} \\implies P_4 = [0.1296,\\; 0.4096,\\; 0.2304,\\; 0.2304]',
              'P_4(W=0) = 0.1296,\\; P_4(W=1) = 0.4096 + 0.2304 = 0.6400,\\; P_4(W=2) = 0.2304',
            ],
            arithmeticBreakdown: [
              'SWAP exchanges |01⟩ and |10⟩, altering the underlying bitstring distribution P(01) ↔ P(10).',
              'Because both 01 and 10 map to W = 1, the induced discrete random variable distribution P₄(W) is 100% invariant!',
              'Mean remains E₄[W] = 1.1008.',
              'Demonstrates that distinct underlying quantum states can induce identical discrete random variable distributions.',
            ],
            outputStateLatex:
              'P_4(W) = [0.1296, 0.6400, 0.2304] = P_3(W), \\qquad \\mathbb{E}_4[W] = 1.1008',
            probabilityVerificationLatex:
              '0.1296 + 0.6400 + 0.2304 = 1.0000',
            traceTokens: [
              { tokenId: 'd26t1-swap', label: 'U₄ = SWAP', latex: 'U_4', role: 'operator' },
              { tokenId: 'd26t1-dist', label: 'P₄(W) = P₃(W)', latex: 'P_4(W)', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\mathbb{E}[W]: \\quad 0.3600 \\xrightarrow{U_1} 1.0000 \\xrightarrow{\\text{CNOT}} 0.8992 \\xrightarrow{X\\otimes X} 1.1008 \\xrightarrow{\\text{SWAP}} 1.1008',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi = Statevector([0.8, 0.0, 0.6, 0.0])
Ry = np.array([[0.6, -0.8], [0.8, 0.6]])
U1 = Operator(np.kron(np.eye(2), Ry))
U2 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
U3 = Operator(np.kron(np.array([[0,1],[1,0]]), np.array([[0,1],[1,0]])))
U4 = Operator([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]])

for idx, U in enumerate([U1, U2, U3, U4], start=1):
    psi = psi.evolve(U)
    p = psi.probabilities()
    pW = np.array([p[0], p[1] + p[2], p[3]])
    ew = np.dot([0, 1, 2], pW)
    print(f"Layer {idx}: P(W=0,1,2)={np.round(pW, 4)}, E[W]={ew:.4f}")`,
        expectedOutput: `Layer 1: P(W=0,1,2)=[0.2304 0.5392 0.2304], E[W]=1.0000
Layer 2: P(W=0,1,2)=[0.2304 0.64   0.1296], E[W]=0.8992
Layer 3: P(W=0,1,2)=[0.1296 0.64   0.2304], E[W]=1.1008
Layer 4: P(W=0,1,2)=[0.1296 0.64   0.2304], E[W]=1.1008`,
      },
      useCase: {
        title: 'Particle-Number Conservation Audits in Quantum Chemistry (VQE)',
        libraryMapping:
          'Qiskit Nature Jordan-Wigner mappings define the discrete particle-number operator N̂ = ∑ (I − Z_i)/2 whose eigenvalues are the Hamming weights W(b).',
        algorithmicRole:
          'Post-selecting measurement shots on fixed discrete Hamming weight W = N_electrons detects and discards amplitude-damping errors automatically.',
        classicalAnalogy:
          'Like counting the total number of heads across two coin flips (0, 1, or 2) where HT and TH collapse to the same count 1.',
      },
      recap: [
        'A discrete random variable maps finite bitstring outcomes to countable real values; a continuous random variable takes values across an interval with zero point mass.',
        'The induced distribution sums Born probabilities over all bitstrings sharing the same value k: P(X=k) = ∑_{X(ω)=k} P(ω).',
        'Global bit-flips X⊗X reflect Hamming weight via W → 2 − W, whereas SWAP leaves the Hamming-weight distribution invariant.',
        'Particle-number and QAOA cost-function measurements are discrete random variables evaluated directly on quantum bitstring samples.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Discrete Hamming weight aggregates computational basis probabilities while continuous phase angles occupy a density on [0, 2π).',
      },
    },

    // =========================================================================
    // DAY 26 - TOPIC 2
    // =========================================================================
    {
      id: 'd26-t2',
      dayNumber: 26,
      topicNumber: 2,
      title: 'Probability Mass Function (PMF), PDF & Cumulative Distribution (CDF)',
      subtitle: 'Point Masses p(k), Stepwise CDFs F(x) = P(X ≤ x), and Interval Probability Queries',
      definition: {
        intuition:
          'The Probability Mass Function (PMF) p_X(k) = P(X = k) gives the exact height of each discrete bar, while the Cumulative Distribution Function (CDF) F_X(x) = P(X ≤ x) accumulates probability from left to right, rising monotonically from 0 to 1. For continuous variables, the Probability Density Function (PDF) f_X(x) is the derivative of F_X(x) so that areas under f_X(x) equal interval probabilities.',
        formalLatex:
          'p_X(k) = P(X = k), \\qquad F_X(x) = P(X \\le x) = \\sum_{k \\le x} p_X(k), \\qquad P(a < X \\le b) = F_X(b) - F_X(a)',
        keyTerms: [
          {
            term: 'Probability Mass Function p_X(k)',
            traceId: 'd26t2-pmf',
            description:
              'Assigns exact non-negative point probabilities to integer readout values N ∈ {0, 1, 2, 3} with ∑ p_X(k) = 1.',
          },
          {
            term: 'Cumulative Distribution Function F_X(x)',
            traceId: 'd26t2-cdf',
            description:
              'Non-decreasing right-continuous running sum F_X(k) = p_X(0) + ⋯ + p_X(k) ending at F_X(3) = 1.0000.',
          },
          {
            term: 'Interval Query F(b) − F(a)',
            traceId: 'd26t2-int',
            description:
              'Instant O(1) computation of range probabilities such as P(1 ≤ N ≤ 2) = F_N(2) − F_N(0).',
          },
          {
            term: 'Density Derivative f_X(x) = F′_X(x)',
            traceId: 'd26t2-pdf',
            description:
              'Continuous analogue of the PMF used in Quantum Finance (Value-at-Risk / VaR threshold estimation via CDF).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Quantum Finance algorithms (Quantum Amplitude Estimation for Value-at-Risk and Conditional Value-at-Risk) explicitly evaluate the CDF F_N(x) = P(Loss ≤ x) via a quantum comparator oracle that marks all basis integers N ≤ x, then binary-searches x until F_N(x) crosses the target confidence quantile (e.g., 95%).',
        quantumDomains: [
          'Quantum Finance Value-at-Risk (VaR) CDF Estimation',
          'Grover / QAE Threshold Comparator Oracles',
          'Inverse-CDF Quantum State Loading (Grover-Rudolph)',
          'Quantile & Median Readout Diagnostics',
        ],
        coreIdentityLatex:
          'F_N(k) = \\sum_{j=0}^{k} |\\langle j|\\psi\\rangle|^2, \\qquad P(a \\le N \\le b) = F_N(b) - F_N(a-1)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '0 \\le F_N(0) \\le F_N(1) \\le F_N(2) \\le F_N(3) = 1, \\qquad p_N(k) = F_N(k) - F_N(k-1)',
        steps: [
          {
            stepNumber: 1,
            title: 'Extract Discrete PMF p_N(k) on Integer Outcomes {0, 1, 2, 3}',
            formulaLatex:
              'p_N(0)=|c_{00}|^2,\\quad p_N(1)=|c_{01}|^2,\\quad p_N(2)=|c_{10}|^2,\\quad p_N(3)=|c_{11}|^2',
            explanation:
              'Map binary bitstrings to decimal integers N = 2b₁ + b₀ ∈ {0, 1, 2, 3} and square each amplitude.',
            traceIds: ['d26t2-pmf'],
          },
          {
            stepNumber: 2,
            title: 'Build the Stepwise CDF via Prefix Sums',
            formulaLatex:
              'F_N(k) = \\sum_{j=0}^{k} p_N(j) \\implies F_N(0) = p_N(0),\\; F_N(1) = F_N(0)+p_N(1),\\; \\dots,\\; F_N(3) = 1',
            explanation:
              'Compute running cumulative sums so every quantile threshold P(N ≤ k) can be read off directly.',
            traceIds: ['d26t2-cdf', 'd26t2-pmf'],
          },
          {
            stepNumber: 3,
            title: 'Evaluate Range Probabilities & Median Quantile',
            formulaLatex:
              'P(1 \\le N \\le 2) = F_N(2) - F_N(0), \\qquad \\text{Median} = \\min\\{k : F_N(k) \\ge 0.50\\}',
            explanation:
              'Subtract two CDF values for any interval probability, and locate the smallest integer k where F_N(k) crosses 0.50.',
            traceIds: ['d26t2-int', 'd26t2-cdf'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer 2-Qubit PMF & CDF Shaping (Uniform → Peaked at N=3 → Shifted to N=2 → Shifted to N=0)',
        scenarioDescription:
          'Start in the uniform superposition |ψ₀⟩ = 0.5(|00⟩ + |01⟩ + |10⟩ + |11⟩) with flat PMF [0.25, 0.25, 0.25, 0.25] and linear CDF [0.25, 0.50, 0.75, 1.00]. Evolve through 4 sequential 4×4 unitary layers (R_y(θ₁)⊗I, I⊗R_y(θ₁), CNOT, X⊗I) to concentrate 96.04% of probability mass onto a single integer bin, tracking the exact PMF p_N(k), CDF F_N(k), interval probability P(1 ≤ N ≤ 2), and median quantile at every layer.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{pmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{pmatrix}, \\quad p_0 = [0.25, 0.25, 0.25, 0.25], \\quad F_0 = [0.25, 0.50, 0.75, 1.00]',
        taggedValues: [
          {
            id: 'd26t2-v1',
            symbol: 'θ₁',
            latex: '\\cos(\\theta_1/2) = 0.8,\\; \\sin(\\theta_1/2) = 0.6',
            valueDisplay: 'θ₁ = 2 arccos(0.8) ≈ 1.2870 rad',
            tag: 'User-Defined',
            explanation:
              'Rotation angle concentrating amplitudes constructively from 0.5 toward 0.7 and 0.98.',
          },
          {
            id: 'd26t2-v2',
            symbol: 'N ∈ {0, 1, 2, 3}',
            latex: 'N = 2b_1 + b_0',
            valueDisplay: '2-qubit binary integer readout',
            tag: 'Constant',
            explanation:
              'Fixed integer encoding of the 2-qubit computational basis and standard CNOT/X matrices.',
          },
          {
            id: 'd26t2-v3',
            symbol: 'p₂, F₂',
            latex: 'p_2 = [0.0004, 0.0196, 0.0196, 0.9604], \\quad F_2 = [0.0004, 0.0200, 0.0396, 1.0000]',
            valueDisplay: '96.04% mass at N = 3 (Median = 3)',
            tag: 'Formula-Defined',
            explanation:
              'After both R_y(θ₁) layers, amplitude c₃ = 0.98 produces p₂(3) = 0.98² = 0.9604.',
          },
          {
            id: 'd26t2-v4',
            symbol: 'P₃(1 ≤ N ≤ 2)',
            latex: 'F_3(2) - F_3(0) = 0.9804 - 0.0004 = 0.9800',
            valueDisplay: '0.9800 (Layer 3 interval query)',
            tag: 'Formula-Defined',
            explanation:
              'Exact interval probability computed directly by subtracting two CDF values.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'MSB Amplitude Concentration R_y(θ₁) ⊗ I₂',
            gateName: 'U₁ = R_y(θ₁) ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              'p_1(k) = |(\\psi_1)_k|^2, \\qquad F_1(k) = \\sum_{j=0}^{k} p_1(j)',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\begin{pmatrix} 0.8(0.5)-0.6(0.5) \\\\ 0.8(0.5)-0.6(0.5) \\\\ 0.6(0.5)+0.8(0.5) \\\\ 0.6(0.5)+0.8(0.5) \\end{pmatrix} = \\begin{pmatrix} 0.1 \\\\ 0.1 \\\\ 0.7 \\\\ 0.7 \\end{pmatrix}',
              'p_1 = [0.01, 0.01, 0.49, 0.49], \\qquad F_1 = [0.01, 0.02, 0.51, 1.00]',
            ],
            arithmeticBreakdown: [
              'Destructive interference shrinks c₀ = c₁ = 0.4 − 0.3 = 0.1 (mass 0.01 each).',
              'Constructive interference lifts c₂ = c₃ = 0.3 + 0.4 = 0.7 (mass 0.49 each).',
              'CDF prefix sums: F₁(0)=0.01, F₁(1)=0.02, F₁(2)=0.51, F₁(3)=1.00.',
              'Median shifts from 1 to 2 because F₁(1) = 0.02 < 0.50 ≤ 0.51 = F₁(2).',
            ],
            outputStateLatex:
              'p_1 = [0.01, 0.01, 0.49, 0.49], \\qquad F_1 = [0.01, 0.02, 0.51, 1.00]',
            probabilityVerificationLatex:
              'F_1(3) = 0.01 + 0.01 + 0.49 + 0.49 = 1.0000',
            traceTokens: [
              { tokenId: 'd26t2-pmf', label: 'p₁ = [0.01,0.01,0.49,0.49]', latex: 'p_1', role: 'output' },
              { tokenId: 'd26t2-cdf', label: 'F₁(2) = 0.51', latex: '0.51', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'LSB Amplitude Concentration I₂ ⊗ R_y(θ₁) (96.04% Peak at N = 3)',
            gateName: 'U₂ = I₂ ⊗ R_y(θ₁)',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & -0.6 \\\\ 0 & 0 & 0.6 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              'p_2(k) = |(\\psi_2)_k|^2, \\qquad F_2(k) = \\sum_{j=0}^{k} p_2(j)',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\begin{pmatrix} 0.08 - 0.06 \\\\ 0.06 + 0.08 \\\\ 0.56 - 0.42 \\\\ 0.42 + 0.56 \\end{pmatrix} = \\begin{pmatrix} 0.02 \\\\ 0.14 \\\\ 0.14 \\\\ 0.98 \\end{pmatrix}',
              'p_2 = [0.0004, 0.0196, 0.0196, 0.9604], \\qquad F_2 = [0.0004, 0.0200, 0.0396, 1.0000]',
            ],
            arithmeticBreakdown: [
              'Squared amplitudes: 0.02² = 0.0004, 0.14² = 0.0196, 0.14² = 0.0196, 0.98² = 0.9604.',
              'CDF remains below 4% until the final jump at N = 3: F₂ = [0.0004, 0.0200, 0.0396, 1.0000].',
              '95%-VaR quantile is N = 3 since F₂(2) = 0.0396 < 0.95 ≤ 1.0000 = F₂(3).',
              'Interval probability P₂(1 ≤ N ≤ 2) = F₂(2) − F₂(0) = 0.0396 − 0.0004 = 0.0392.',
            ],
            outputStateLatex:
              'p_2 = [0.0004, 0.0196, 0.0196, 0.9604], \\qquad F_2 = [0.0004, 0.0200, 0.0396, 1.0000]',
            probabilityVerificationLatex:
              '0.0004 + 0.0196 + 0.0196 + 0.9604 = 1.0000',
            traceTokens: [
              { tokenId: 'd26t2-pmf', label: 'p₂(3) = 0.9604', latex: '0.9604', role: 'output' },
              { tokenId: 'd26t2-cdf', label: 'F₂(2) = 0.0396', latex: '0.0396', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Entangling CNOT Layer (Relocating Peak to N = 2 & Interval Query)',
            gateName: 'U₃ = CNOT₀→₁',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'P_3(1 \\le N \\le 2) = F_3(2) - F_3(0)',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\begin{pmatrix} 0.02 \\\\ 0.14 \\\\ 0.98 \\\\ 0.14 \\end{pmatrix} \\implies p_3 = [0.0004,\\; 0.0196,\\; 0.9604,\\; 0.0196]',
              'F_3 = [0.0004,\\; 0.0200,\\; 0.9804,\\; 1.0000], \\qquad P_3(1 \\le N \\le 2) = 0.9804 - 0.0004 = 0.9800',
            ],
            arithmeticBreakdown: [
              'CNOT swaps bins N = 2 and N = 3, moving the 0.9604 peak to N = 2.',
              'CDF jumps dramatically at k = 2: F₃(2) = 0.0200 + 0.9604 = 0.9804.',
              'Interval query: P₃(1 ≤ N ≤ 2) = F₃(2) − F₃(0) = 0.9804 − 0.0004 = 0.9800.',
              'Direct PMF verification: p₃(1) + p₃(2) = 0.0196 + 0.9604 = 0.9800.',
            ],
            outputStateLatex:
              'p_3 = [0.0004, 0.0196, 0.9604, 0.0196], \\qquad F_3 = [0.0004, 0.0200, 0.9804, 1.0000]',
            probabilityVerificationLatex:
              'F_3(3) = 1.0000, \\qquad P_3(1 \\le N \\le 2) = 0.9800',
            traceTokens: [
              { tokenId: 'd26t2-int', label: 'F₃(2)−F₃(0) = 0.98', latex: '0.9800', role: 'output' },
              { tokenId: 'd26t2-cdf', label: 'F₃(2) = 0.9804', latex: '0.9804', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'MSB Bit-Flip X ⊗ I₂ (Front-Loading CDF at N = 0)',
            gateName: 'U₄ = X ⊗ I₂',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'F_4(k) = \\sum_{j=0}^{k} p_4(j), \\qquad \\text{Median} = \\min\\{k : F_4(k) \\ge 0.50\\}',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\begin{pmatrix} 0.98 \\\\ 0.14 \\\\ 0.02 \\\\ 0.14 \\end{pmatrix} \\implies p_4 = [0.9604,\\; 0.0196,\\; 0.0004,\\; 0.0196]',
              'F_4 = [0.9604,\\; 0.9800,\\; 0.9804,\\; 1.0000] \\implies \\text{Median} = 0',
            ],
            arithmeticBreakdown: [
              'X⊗I₂ swaps pairs (0,1) ↔ (2,3), moving the 0.9604 peak to N = 0.',
              'CDF immediately reaches F₄(0) = 0.9604 ≥ 0.95 (so both median and 95%-quantile equal 0!).',
              'Recovering PMF from CDF differences: p₄(1) = F₄(1) − F₄(0) = 0.9800 − 0.9604 = 0.0196.',
              'Total mass conserved: F₄(3) = 1.0000.',
            ],
            outputStateLatex:
              'p_4 = [0.9604, 0.0196, 0.0004, 0.0196], \\qquad F_4 = [0.9604, 0.9800, 0.9804, 1.0000]',
            probabilityVerificationLatex:
              '0 \\le 0.9604 \\le 0.9800 \\le 0.9804 \\le 1.0000',
            traceTokens: [
              { tokenId: 'd26t2-cdf', label: 'F₄(0) = 0.9604', latex: '0.9604', role: 'output' },
              { tokenId: 'd26t2-pdf', label: 'Median = 0', latex: '0', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'F_0 = [0.25, 0.50, 0.75, 1.00] \\xrightarrow{U_1..U_4} F_4 = [0.9604, 0.9800, 0.9804, 1.0000]',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi = Statevector([0.5, 0.5, 0.5, 0.5])
Ry = np.array([[0.8, -0.6], [0.6, 0.8]])
U1 = Operator(np.kron(Ry, np.eye(2)))
U2 = Operator(np.kron(np.eye(2), Ry))
U3 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
U4 = Operator(np.kron(np.array([[0,1],[1,0]]), np.eye(2)))

for idx, U in enumerate([U1, U2, U3, U4], start=1):
    psi = psi.evolve(U)
    pmf = psi.probabilities()
    cdf = np.cumsum(pmf)
    median = int(np.searchsorted(cdf, 0.50))
    print(f"Layer {idx}: PMF={np.round(pmf, 4)}, CDF={np.round(cdf, 4)}, Median={median}")`,
        expectedOutput: `Layer 1: PMF=[0.01 0.01 0.49 0.49], CDF=[0.01 0.02 0.51 1.  ], Median=2
Layer 2: PMF=[0.0004 0.0196 0.0196 0.9604], CDF=[0.0004 0.02   0.0396 1.    ], Median=3
Layer 3: PMF=[0.0004 0.0196 0.9604 0.0196], CDF=[0.0004 0.02   0.9804 1.    ], Median=2
Layer 4: PMF=[0.9604 0.0196 0.0004 0.0196], CDF=[0.9604 0.98   0.9804 1.    ], Median=0`,
      },
      useCase: {
        title: 'Quantum Value-at-Risk (VaR) CDF Binary Search in Quantitative Finance',
        libraryMapping:
          'qiskit_finance.applications.EstimationApplication and IntegerComparator circuits evaluate F_X(x) = P(X ≤ x) quadratically faster than classical Monte Carlo.',
        algorithmicRole:
          'Finds financial tail-risk quantiles (such as 95% or 99% VaR) by querying the quantum CDF oracle in O(1/ε) instead of O(1/ε²) classical samples.',
        classicalAnalogy:
          'Like turning a histogram (PMF) into a cumulative percentile chart (CDF) so you can instantly look up the 50th percentile (median) or 95th percentile.',
      },
      recap: [
        'PMF p_X(k) = P(X = k) gives exact point masses for discrete variables; PDF f_X(x) = F′_X(x) gives probability density for continuous variables.',
        'CDF F_X(x) = P(X ≤ x) is monotonically non-decreasing from 0 to 1 and recovers interval probabilities via F_X(b) − F_X(a).',
        'For discrete variables, p_X(k) = F_X(k) − F_X(k−1).',
        'Quantum Amplitude Estimation accelerates CDF quantile estimation quadratically over classical Monte Carlo sampling.',
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 0.98,
        caption: 'Two constructive R_y(θ₁) rotations concentrate 96.04% of the PMF onto a single basis bin.',
      },
    },

    // =========================================================================
    // DAY 26 - TOPIC 3
    // =========================================================================
    {
      id: 'd26-t3',
      dayNumber: 26,
      topicNumber: 3,
      title: 'Expectation Value E[X] & Variance Var(X)',
      subtitle: 'Mean Observable Energy E[H] and Spread Var(H) = E[H²] − (E[H])² Reaching Zero at Eigenstates',
      definition: {
        intuition:
          'The expectation value E[X] = ∑ x p(x) is the probability-weighted center of mass of a random variable, while the variance Var(X) = E[(X − μ)²] = E[X²] − (E[X])² measures how widely measurements fluctuate around that mean. In quantum mechanics, E[H] = ⟨ψ|H|ψ⟩ is the average energy of a Hamiltonian, and Var(H) = 0 if and only if |ψ⟩ is an exact eigenstate of H.',
        formalLatex:
          '\\mathbb{E}[X] = \\sum_k x_k p(x_k), \\qquad \\operatorname{Var}(X) = \\mathbb{E}[X^2] - (\\mathbb{E}[X])^2, \\qquad \\sigma_X = \\sqrt{\\operatorname{Var}(X)}',
        keyTerms: [
          {
            term: 'Expectation Value E[X]',
            traceId: 'd26t3-exp',
            description:
              'Long-run average outcome ⟨H⟩ = ∑ E_k |c_k|²; strictly linear: E[aX + bY] = aE[X] + bE[Y].',
          },
          {
            term: 'Second Moment E[X²]',
            traceId: 'd26t3-m2',
            description:
              'Average squared outcome ⟨H²⟩ = ∑ E_k² |c_k|² needed to compute variance cleanly.',
          },
          {
            term: 'Variance Var(X) & Std Dev σ_X',
            traceId: 'd26t3-var',
            description:
              'Measures quantum shot-to-shot spread; directly sets the number of VQE shots N ≈ Var(H)/ε² needed for accuracy ε.',
          },
          {
            term: 'Zero-Variance Eigenstate Criterion',
            traceId: 'd26t3-eigen',
            description:
              'Var(H) = 0 ⇔ |ψ⟩ is an exact eigenstate of H, certifying convergence in Variational Quantum Eigensolver (VQE).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In VQE (Variational Quantum Eigensolver), the optimizer minimizes the expectation value E[H] = ⟨ψ(θ)|H|ψ(θ)⟩ while the estimator shot count scales directly with Var(H). Watching Var(H) drop to 0.0000 is the definitive mathematical proof that the variational circuit has locked onto an exact energy eigenstate.',
        quantumDomains: [
          'Variational Quantum Eigensolver (VQE)',
          'Quantum Shot-Budget Scaling (N ~ Var(H)/ε²)',
          'Observable Uncertainty & Eigenstate Certification',
          'Linearity of Pauli-String Energy Sums',
        ],
        coreIdentityLatex:
          '\\operatorname{Var}(H) = \\langle\\psi|H^2|\\psi\\rangle - \\langle\\psi|H|\\psi\\rangle^2 = 0 \\iff H|\\psi\\rangle = E|\\psi\\rangle',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'H = Z_0 + Z_1 = \\operatorname{diag}(+2, 0, 0, -2) \\implies \\mathbb{E}[H] = 2(P(00) - P(11)), \\quad \\mathbb{E}[H^2] = 4(P(00) + P(11))',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute First Moment E[H] From Born Probabilities',
            formulaLatex:
              '\\mathbb{E}[H] = (+2)P(00) + (0)P(01) + (0)P(10) + (-2)P(11) = 2\\big(P(00) - P(11)\\big)',
            explanation:
              'Weight each basis eigenvalue of H = Z₀ + Z₁ by its exact Born probability.',
            traceIds: ['d26t3-exp'],
          },
          {
            stepNumber: 2,
            title: 'Compute Second Moment E[H²]',
            formulaLatex:
              '\\mathbb{E}[H^2] = (+2)^2 P(00) + 0^2 P(01) + 0^2 P(10) + (-2)^2 P(11) = 4\\big(P(00) + P(11)\\big)',
            explanation:
              'Square the eigenvalues (+2)² = (-2)² = 4 before weighting by probabilities.',
            traceIds: ['d26t3-m2'],
          },
          {
            stepNumber: 3,
            title: 'Evaluate Variance & Standard Deviation σ_H',
            formulaLatex:
              '\\operatorname{Var}(H) = \\mathbb{E}[H^2] - (\\mathbb{E}[H])^2, \\qquad \\sigma_H = \\sqrt{\\operatorname{Var}(H)}',
            explanation:
              'Subtract the squared mean from the second moment; when the circuit reaches the ground state |11⟩, E[H] = −2 and σ_H collapses to 0.',
            traceIds: ['d26t3-var', 'd26t3-eigen'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer VQE Energy & Variance Convergence for H = Z₀ + Z₁ (σ_H: 1.92 → 0.96 → 0.00)',
        scenarioDescription:
          'Evaluate the 2-qubit Ising Hamiltonian H = Z₀ + Z₁ = diag(+2, 0, 0, −2) starting from entangled state |ψ₀⟩ = 0.8|00⟩ + 0.6|11⟩ (E[H] = +0.56, σ_H = 1.9200). Evolve across 4 sequential 4×4 unitary layers (CNOT, I⊗X, X⊗I, R_y(α)⊗I) driving the state all the way to the exact ground state |11⟩ with E[H] = −2.0000 and exact zero variance σ_H = 0.0000.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{pmatrix}, \\quad \\mathbb{E}_0[H] = +0.56, \\quad \\operatorname{Var}_0(H) = 3.6864, \\quad \\sigma_0 = 1.9200',
        taggedValues: [
          {
            id: 'd26t3-v1',
            symbol: 'c₀, c₃, α',
            latex: 'c_0 = 0.8,\\; c_3 = 0.6,\\; \\cos(\\alpha/2)=0.8,\\; \\sin(\\alpha/2)=0.6',
            valueDisplay: 'Initial amplitudes (0.8, 0.6) & final angle α',
            tag: 'User-Defined',
            explanation:
              'Amplitudes and variational rotation parameter designed to converge exactly onto the ground state |11⟩.',
          },
          {
            id: 'd26t3-v2',
            symbol: 'H = Z₀ + Z₁',
            latex: 'H = \\operatorname{diag}(+2, 0, 0, -2)',
            valueDisplay: 'Eigenvalues {+2, 0, 0, −2}',
            tag: 'Constant',
            explanation:
              'Exact diagonal Hamiltonian matrix for two non-interacting spins in a longitudinal Z field.',
          },
          {
            id: 'd26t3-v3',
            symbol: 'Var₀(H), σ₀',
            latex: '\\operatorname{Var}_0(H) = 4.00 - 0.56^2 = 3.6864, \\quad \\sigma_0 = \\sqrt{3.6864} = 1.9200',
            valueDisplay: 'Variance 3.6864, Std Dev 1.9200 (exact!)',
            tag: 'Formula-Defined',
            explanation:
              'Exact 2-decimal standard deviation at Layer 0 because 4(1 − 0.28²) = 4(0.96²) = 1.92².',
          },
          {
            id: 'd26t3-v4',
            symbol: 'Var₁..₃(H), Var₄(H)',
            latex: '\\sigma_1 = \\sigma_2 = \\sigma_3 = 0.9600 \\longrightarrow \\sigma_4 = 0.0000',
            valueDisplay: '0.9600 (Layers 1–3) → 0.0000 (Layer 4 ground state)',
            tag: 'Formula-Defined',
            explanation:
              'Layers 1–3 halve the standard deviation to exact 0.9600, and Layer 4 reaches the zero-variance eigenstate |11⟩.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Disentangling CNOT Layer (Halving Standard Deviation 1.92 → 0.96)',
            gateName: 'U₁ = CNOT₀→₁',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '\\mathbb{E}_1[H] = \\sum_k E_k P_1(k), \\qquad \\operatorname{Var}_1(H) = \\mathbb{E}_1[H^2] - (\\mathbb{E}_1[H])^2',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{pmatrix} \\implies P_1 = [0.64, 0, 0.36, 0]',
              '\\mathbb{E}_1[H] = 2(0.64) + 0(0.36) = +1.28, \\quad \\mathbb{E}_1[H^2] = 4(0.64) = 2.56',
            ],
            arithmeticBreakdown: [
              'Moving amplitude 0.6 from |11⟩ (E = −2) to |10⟩ (E = 0) eliminates the extreme negative-energy branch.',
              'Mean energy: E₁[H] = +1.28; second moment: E₁[H²] = 2.56.',
              'Variance: 2.56 − 1.28² = 2.56 − 1.6384 = 0.9216.',
              'Exact standard deviation: σ₁ = √0.9216 = 0.9600 (cut precisely in half!).',
            ],
            outputStateLatex:
              '\\mathbb{E}_1[H] = +1.2800, \\qquad \\operatorname{Var}_1(H) = 0.9216, \\qquad \\sigma_1 = 0.9600',
            probabilityVerificationLatex:
              'P_1(00) + P_1(10) = 0.64 + 0.36 = 1.0000',
            traceTokens: [
              { tokenId: 'd26t3-exp', label: 'E₁[H] = +1.28', latex: '+1.28', role: 'output' },
              { tokenId: 'd26t3-var', label: 'σ₁ = 0.9600', latex: '0.9600', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Target Bit-Flip I₂ ⊗ X (Lowering Energy by Exact Constant −2.00)',
            gateName: 'U₂ = I₂ ⊗ X',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '\\mathbb{E}_2[H] = \\mathbb{E}_1[H] - 2.00, \\qquad \\operatorname{Var}_2(H) = \\operatorname{Var}_1(H)',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\begin{pmatrix} 0 \\\\ 0.8 \\\\ 0 \\\\ 0.6 \\end{pmatrix} \\implies P_2 = [0, 0.64, 0, 0.36]',
              '\\mathbb{E}_2[H] = 0(0.64) + (-2)(0.36) = -0.72, \\quad \\mathbb{E}_2[H^2] = 4(0.36) = 1.44',
            ],
            arithmeticBreakdown: [
              'Flipping qubit B from |0⟩ to |1⟩ shifts both populated energies down by 2: (+2 → 0) and (0 → −2).',
              'Mean energy shifts by exactly −2.00: +1.28 − 2.00 = −0.72.',
              'Variance is shift-invariant (Var(X − c) = Var(X)): 1.44 − (−0.72)² = 1.44 − 0.5184 = 0.9216!',
              'Standard deviation stays exact: σ₂ = √0.9216 = 0.9600.',
            ],
            outputStateLatex:
              '\\mathbb{E}_2[H] = -0.7200, \\qquad \\operatorname{Var}_2(H) = 0.9216, \\qquad \\sigma_2 = 0.9600',
            probabilityVerificationLatex:
              'P_2(01) + P_2(11) = 0.64 + 0.36 = 1.0000',
            traceTokens: [
              { tokenId: 'd26t3-exp', label: 'E₂[H] = −0.72', latex: '-0.72', role: 'output' },
              { tokenId: 'd26t3-var', label: 'Shift-Invariant 0.9216', latex: '0.9216', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Control Bit-Flip X ⊗ I₂ (Shifting More Probability Into Ground State |11⟩)',
            gateName: 'U₃ = X ⊗ I₂',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '\\mathbb{E}_3[H] = (-2)P_3(11), \\qquad \\operatorname{Var}_3(H) = 4P_3(11)\\big(1 - P_3(11)\\big)',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\begin{pmatrix} 0 \\\\ 0.6 \\\\ 0 \\\\ 0.8 \\end{pmatrix} \\implies P_3 = [0, 0.36, 0, 0.64]',
              '\\mathbb{E}_3[H] = (-2)(0.64) = -1.28, \\quad \\operatorname{Var}_3(H) = 4(0.64) - (-1.28)^2 = 2.56 - 1.6384 = 0.9216',
            ],
            arithmeticBreakdown: [
              'Swapping |01⟩ and |11⟩ boosts the ground-state probability P₃(11) from 0.36 to 0.64.',
              'Mean energy drops further from −0.72 to −1.28.',
              'Because p(1−p) is symmetric under p ↔ 1−p, variance stays 4(0.64)(0.36) = 0.9216.',
              'Standard deviation stays exact: σ₃ = 0.9600.',
            ],
            outputStateLatex:
              '\\mathbb{E}_3[H] = -1.2800, \\qquad \\operatorname{Var}_3(H) = 0.9216, \\qquad \\sigma_3 = 0.9600',
            probabilityVerificationLatex:
              'P_3(01) + P_3(11) = 0.36 + 0.64 = 1.0000',
            traceTokens: [
              { tokenId: 'd26t3-exp', label: 'E₃[H] = −1.28', latex: '-1.28', role: 'output' },
              { tokenId: 'd26t3-m2', label: 'E₃[H²] = 2.56', latex: '2.56', role: 'intermediate' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Variational Rotation R_y(α) ⊗ I₂ (Zero-Variance Exact Ground State |11⟩)',
            gateName: 'U₄ = R_y(α) ⊗ I₂',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle = |11\\rangle \\implies \\mathbb{E}_4[H] = -2.0000,\\; \\operatorname{Var}_4(H) = 0.0000',
            substitutionStepsLatex: [
              'c_{01}^{(4)} = 0.8(0.6) - 0.6(0.8) = 0.48 - 0.48 = 0.00, \\qquad c_{11}^{(4)} = 0.6(0.6) + 0.8(0.8) = 0.36 + 0.64 = 1.00',
              '\\mathbb{E}_4[H] = -2.0000, \\qquad \\mathbb{E}_4[H^2] = 4.0000, \\qquad \\operatorname{Var}_4(H) = 4.0000 - (-2.0000)^2 = 0.0000',
            ],
            arithmeticBreakdown: [
              'Constructive interference drives 100% of amplitude onto |11⟩: |ψ₄⟩ = [0, 0, 0, 1]^T.',
              'Expectation value reaches the exact minimum eigenvalue E_ground = −2.0000.',
              'Variance collapses to 4.0000 − 4.0000 = 0.0000 and σ₄ = 0.0000.',
              'Zero variance certifies |ψ₄⟩ = |11⟩ is an exact eigenstate of H = Z₀ + Z₁!',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = |11\\rangle, \\qquad \\mathbb{E}_4[H] = -2.0000, \\qquad \\operatorname{Var}_4(H) = 0.0000',
            probabilityVerificationLatex:
              'P_4(11) = 1.0000, \\qquad \\sigma_4 = 0.0000 \\; (\\text{Exact Eigenstate!})',
            traceTokens: [
              { tokenId: 'd26t3-eigen', label: 'Var₄(H) = 0.0000', latex: '0.0000', role: 'output' },
              { tokenId: 'd26t3-exp', label: 'E_ground = −2.00', latex: '-2.0000', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '(\\mathbb{E}[H],\\; \\sigma_H): \\; (+0.56, 1.92) \\to (+1.28, 0.96) \\to (-0.72, 0.96) \\to (-1.28, 0.96) \\to (-2.00, 0.00)',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H_op = np.diag([2.0, 0.0, 0.0, -2.0])
psi = Statevector([0.8, 0.0, 0.0, 0.6])

CNOT = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
I_X  = Operator(np.kron(np.eye(2), np.array([[0,1],[1,0]])))
X_I  = Operator(np.kron(np.array([[0,1],[1,0]]), np.eye(2)))
Ry_I = Operator(np.kron(np.array([[0.8,-0.6],[0.6,0.8]]), np.eye(2)))

for idx, U in enumerate([CNOT, I_X, X_I, Ry_I], start=1):
    psi = psi.evolve(U)
    e1 = np.real(psi.expectation_value(Operator(H_op)))
    e2 = np.real(psi.expectation_value(Operator(H_op @ H_op)))
    var = max(0.0, e2 - e1**2)
    print(f"Layer {idx}: E[H]={e1:+.4f}, E[H^2]={e2:.4f}, Var(H)={var:.4f}, sigma={np.sqrt(var):.4f}")`,
        expectedOutput: `Layer 1: E[H]=+1.2800, E[H^2]=2.5600, Var(H)=0.9216, sigma=0.9600
Layer 2: E[H]=-0.7200, E[H^2]=1.4400, Var(H)=0.9216, sigma=0.9600
Layer 3: E[H]=-1.2800, E[H^2]=2.5600, Var(H)=0.9216, sigma=0.9600
Layer 4: E[H]=-2.0000, E[H^2]=4.0000, Var(H)=0.0000, sigma=0.0000`,
      },
      useCase: {
        title: 'VQE Ground-State Convergence & Shot-Budget Optimization',
        libraryMapping:
          'Qiskit EstimatorV2 computes E[H] = ⟨H⟩ and uses per-Pauli-group variance Var(H_g) to allocate optimal measurement shots.',
        algorithmicRole:
          'Minimizing E[H] approaches the ground-state energy by the Rayleigh-Ritz variational principle, while monitoring Var(H) → 0 confirms eigenstate convergence.',
        classicalAnalogy:
          'Like tuning a dart thrower until both the average landing spot hits the bullseye (E[H] = E_ground) and the scatter shrinks to zero (Var(H) = 0).',
      },
      recap: [
        'Expectation value E[X] = ∑ x p(x) equals ⟨ψ|H|ψ⟩ for any quantum observable H.',
        'Variance Var(X) = E[X²] − (E[X])² is shift-invariant (Var(X − c) = Var(X)) and scales quadratically (Var(aX) = a² Var(X)).',
        'Standard deviation σ_X = √Var(X) shares the same physical units as the observable.',
        'Var(H) = 0 holds if and only if the quantum state is an exact eigenstate of H.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 3.1416,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Layer 4 reaches the exact south-pole ground state |11⟩ with E[H] = −2.00 and zero variance σ_H = 0.00.',
      },
    },

    // =========================================================================
    // DAY 26 - TOPIC 4
    // =========================================================================
    {
      id: 'd26-t4',
      dayNumber: 26,
      topicNumber: 4,
      title: 'Covariance & Correlation Coefficient',
      subtitle: 'Connected Two-Qubit Spin Correlator Cov(Z₀, Z₁) and Pearson Coefficient ρ ∈ [−1, +1]',
      definition: {
        intuition:
          'Covariance Cov(X, Y) = E[XY] − E[X]E[Y] measures whether two observables move together (positive covariance), move opposite to each other (negative covariance), or have zero linear association. Dividing by their standard deviations gives the dimensionless Pearson correlation coefficient ρ_{X,Y} ∈ [−1, +1], which hits +1 for Bell state |Φ⁺⟩ and −1 for Bell state |Ψ⁺⟩.',
        formalLatex:
          '\\operatorname{Cov}(X, Y) = \\mathbb{E}[XY] - \\mathbb{E}[X]\\mathbb{E}[Y], \\qquad \\rho_{X, Y} = \\frac{\\operatorname{Cov}(X, Y)}{\\sigma_X \\sigma_Y} \\in [-1, +1]',
        keyTerms: [
          {
            term: 'Connected Correlator Cov(Z₀, Z₁)',
            traceId: 'd26t4-cov',
            description:
              'Equals ⟨Z₀ ⊗ Z₁⟩ − ⟨Z₀⟩⟨Z₁⟩; vanishes for every separable product state |ψ_A⟩ ⊗ |ψ_B⟩.',
          },
          {
            term: 'Pearson Correlation ρ_{Z₀,Z₁}',
            traceId: 'd26t4-corr',
            description:
              'Scale-free normalized correlation bounded in [−1, +1] by the Cauchy-Schwarz inequality.',
          },
          {
            term: 'Perfect Bell Correlation (±1)',
            traceId: 'd26t4-bell',
            description:
              '|Φ⁺⟩ yields ρ = +1.00 (spins always agree) while |Ψ⁺⟩ yields ρ = −1.00 (spins always oppose).',
          },
          {
            term: 'Variance of a Sum Formula',
            traceId: 'd26t4-vsum',
            description:
              'Var(Z₀ + Z₁) = Var(Z₀) + Var(Z₁) + 2 Cov(Z₀, Z₁), explaining why correlated Pauli terms change shot noise.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Connected two-point correlation functions ⟨Z_i Z_j⟩ − ⟨Z_i⟩⟨Z_j⟩ are the primary experimental probes of quantum phase transitions, quantum magnetism (Ising/Heisenberg simulators), QAOA graph-edge correlations, and shot-variance reduction when grouping commuting Pauli observables.',
        quantumDomains: [
          'Quantum Spin-Chain Correlation Functions',
          'Bell-State & CHSH Correlation Benchmarks',
          'QAOA Max-Cut Edge Correlations',
          'Pauli-Grouping Variance Reduction in VQE',
        ],
        coreIdentityLatex:
          '\\operatorname{Cov}(Z_0, Z_1) = \\langle Z_0 Z_1 \\rangle - \\langle Z_0 \\rangle \\langle Z_1 \\rangle, \\qquad \\operatorname{Var}(Z_0 + Z_1) = \\operatorname{Var}(Z_0) + \\operatorname{Var}(Z_1) + 2\\operatorname{Cov}(Z_0, Z_1)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'Z_0, Z_1 \\in \\{+1, -1\\} \\implies \\sigma_{Z_i} = \\sqrt{1 - \\langle Z_i \\rangle^2}, \\qquad \\rho_{Z_0, Z_1} = \\frac{\\langle Z_0 Z_1 \\rangle - \\langle Z_0 \\rangle\\langle Z_1 \\rangle}{\\sqrt{(1-\\langle Z_0\\rangle^2)(1-\\langle Z_1\\rangle^2)}}',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluate Single-Qubit Means & Standard Deviations',
            formulaLatex:
              '\\langle Z_0 \\rangle = (P_{00}+P_{01}) - (P_{10}+P_{11}), \\qquad \\sigma_{Z_0} = \\sqrt{1 - \\langle Z_0 \\rangle^2}',
            explanation:
              'Because Z_i² = I, the second moment E[Z_i²] is always identically 1, giving Var(Z_i) = 1 − ⟨Z_i⟩².',
            traceIds: ['d26t4-cov'],
          },
          {
            stepNumber: 2,
            title: 'Compute Joint Spin Expectation ⟨Z₀ Z₁⟩ & Covariance',
            formulaLatex:
              '\\langle Z_0 Z_1 \\rangle = (P_{00} + P_{11}) - (P_{01} + P_{10}), \\qquad \\operatorname{Cov}(Z_0, Z_1) = \\langle Z_0 Z_1 \\rangle - \\langle Z_0 \\rangle\\langle Z_1 \\rangle',
            explanation:
              'Subtract odd-parity probability from even-parity probability for ⟨Z₀Z₁⟩, then remove the disconnected product ⟨Z₀⟩⟨Z₁⟩.',
            traceIds: ['d26t4-cov', 'd26t4-vsum'],
          },
          {
            stepNumber: 3,
            title: 'Normalize to Pearson Correlation Coefficient ρ ∈ [−1, +1]',
            formulaLatex:
              '\\rho_{Z_0, Z_1} = \\frac{\\operatorname{Cov}(Z_0, Z_1)}{\\sigma_{Z_0} \\sigma_{Z_1}}',
            explanation:
              'Dividing by σ_{Z₀}σ_{Z₁} yields +1.00 for perfect alignment (|Φ⁺⟩), −1.00 for perfect anti-alignment (|Ψ⁺⟩), and 0.00 for uncorrelated states.',
            traceIds: ['d26t4-corr', 'd26t4-bell'],
          },
        ],
      },
      workedExample: {
        problemTitle:
          '4-Layer Spin Correlation Sweep: ρ = 0.00 → +0.28 → +1.00 (|Φ⁺⟩) → −1.00 (|Ψ⁺⟩) → −0.28',
        scenarioDescription:
          'Start in the uncorrelated product state |ψ₀⟩ = |+⟩ ⊗ (0.8|0⟩ + 0.6|1⟩) where Cov(Z₀, Z₁) = 0.00 and ρ = 0.00. Evolve through 4 sequential 4×4 unitary layers (CNOT, BlockDiag(R_y(−α), R_y(α)), I⊗X, I⊗R_y(α)) to sweep exact Pearson correlation across partial positive correlation (+0.28), maximal Bell correlation (+1.00), maximal anti-correlation (−1.00), and partial anti-correlation (−0.28).',
        initialStateLatex:
          '|\\psi_0\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0.8 \\\\ 0.6 \\\\ 0.8 \\\\ 0.6 \\end{pmatrix}, \\quad P_0 = [0.32, 0.18, 0.32, 0.18], \\quad \\rho_0 = 0.0000',
        taggedValues: [
          {
            id: 'd26t4-v1',
            symbol: 'α',
            latex: '\\cos(\\alpha/2) = 0.8,\\; \\sin(\\alpha/2) = 0.6',
            valueDisplay: 'α = 2 arccos(0.8) ≈ 1.2870 rad',
            tag: 'User-Defined',
            explanation:
              'Exact 3-4-5 rotation parameter controlling target-qubit bias and Bell-state alignment.',
          },
          {
            id: 'd26t4-v2',
            symbol: 'Z₀, Z₁ ∈ {+1, −1}',
            latex: 'Z_0 Z_1 = \\operatorname{diag}(+1, -1, -1, +1)',
            valueDisplay: 'Pauli-Z eigenvalues ±1 & 1/√2',
            tag: 'Constant',
            explanation:
              'Standard Pauli-Z observable eigenvalues and Hadamard normalization constant 1/√2.',
          },
          {
            id: 'd26t4-v3',
            symbol: 'ρ₁, ρ₄',
            latex: '\\rho_1 = +0.2800, \\qquad \\rho_4 = -0.2800',
            valueDisplay: '+0.2800 (Layer 1) and −0.2800 (Layer 4)',
            tag: 'Formula-Defined',
            explanation:
              'Exact partial correlations computed from 0.64 − 0.36 = +0.28 and 0.36 − 0.64 = −0.28 with unit variances.',
          },
          {
            id: 'd26t4-v4',
            symbol: 'ρ₂, ρ₃',
            latex: '\\rho_2(|\\Phi^+\\rangle) = +1.0000, \\qquad \\rho_3(|\\Psi^+\\rangle) = -1.0000',
            valueDisplay: '+1.0000 and −1.0000 (Cauchy-Schwarz extrema)',
            tag: 'Formula-Defined',
            explanation:
              'Maximal positive and negative spin correlations achieved on the two symmetric Bell states.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Entangling CNOT Layer (Generating Partial Positive Correlation +0.28)',
            gateName: 'U₁ = CNOT₀→₁',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '\\operatorname{Cov}_1(Z_0, Z_1) = \\langle Z_0 Z_1 \\rangle_1 - \\langle Z_0 \\rangle_1 \\langle Z_1 \\rangle_1, \\qquad \\rho_1 = \\frac{\\operatorname{Cov}_1}{\\sigma_{Z_0}\\sigma_{Z_1}}',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0.8 \\\\ 0.6 \\\\ 0.6 \\\\ 0.8 \\end{pmatrix} \\implies P_1 = [0.32, 0.18, 0.18, 0.32]',
              '\\langle Z_0 \\rangle_1 = 0,\\; \\langle Z_1 \\rangle_1 = 0,\\; \\langle Z_0 Z_1 \\rangle_1 = (0.32+0.32) - (0.18+0.18) = 0.64 - 0.36 = +0.2800',
            ],
            arithmeticBreakdown: [
              'Both single-qubit expectations vanish: ⟨Z₀⟩ = 0.50 − 0.50 = 0 and ⟨Z₁⟩ = 0.50 − 0.50 = 0.',
              'Both single-qubit standard deviations equal 1.0000 (Var(Z₀) = Var(Z₁) = 1).',
              'Joint correlator ⟨Z₀Z₁⟩ = 0.64 − 0.36 = +0.2800 ⇒ Cov₁(Z₀, Z₁) = +0.2800.',
              'Pearson correlation ρ₁ = +0.2800 / (1 × 1) = +0.2800; Var(Z₀ + Z₁) = 1 + 1 + 2(0.28) = 2.56.',
            ],
            outputStateLatex:
              '\\operatorname{Cov}_1(Z_0, Z_1) = +0.2800, \\qquad \\rho_1 = +0.2800',
            probabilityVerificationLatex:
              '0.32 + 0.18 + 0.18 + 0.32 = 1.0000, \\qquad \\operatorname{Var}_1(Z_0 + Z_1) = 2.5600',
            traceTokens: [
              { tokenId: 'd26t4-cov', label: 'Cov₁ = +0.2800', latex: '+0.2800', role: 'output' },
              { tokenId: 'd26t4-corr', label: 'ρ₁ = +0.2800', latex: '+0.2800', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Branch-Aligned Multiplexed Rotation → Bell State |Φ⁺⟩ (ρ = +1.0000)',
            gateName: 'U₂ = BlockDiag(R_y(−α), R_y(α))',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 0.8 & 0.6 & 0 & 0 \\\\ -0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & -0.6 \\\\ 0 & 0 & 0.6 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle = |\\Phi^+\\rangle, \\qquad \\rho_2 = \\frac{\\langle Z_0 Z_1 \\rangle_2}{1 \\cdot 1}',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0.64+0.36 \\\\ -0.48+0.48 \\\\ 0.48-0.48 \\\\ 0.36+0.64 \\end{pmatrix} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 1 \\end{pmatrix} \\implies P_2 = [0.50, 0, 0, 0.50]',
              '\\langle Z_0 Z_1 \\rangle_2 = (0.50 + 0.50) - 0 = +1.0000 \\implies \\rho_2 = +1.0000',
            ],
            arithmeticBreakdown: [
              'Both off-diagonal error amplitudes cancel identically (−0.48 + 0.48 = 0 and 0.48 − 0.48 = 0).',
              'State becomes exact Bell state |Φ⁺⟩ with ⟨Z₀⟩ = ⟨Z₁⟩ = 0 and σ_{Z₀} = σ_{Z₁} = 1.',
              'Cov₂(Z₀, Z₁) = +1.0000 and Pearson ρ₂ = +1.0000 (spins agree 100% of the time).',
              'Sum variance reaches maximum: Var(Z₀ + Z₁) = 1 + 1 + 2(+1) = 4.0000.',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = |\\Phi^+\\rangle, \\qquad \\operatorname{Cov}_2 = +1.0000, \\qquad \\rho_2 = +1.0000',
            probabilityVerificationLatex:
              '0.50 + 0.50 = 1.0000, \\qquad \\operatorname{Var}_2(Z_0 + Z_1) = 4.0000',
            traceTokens: [
              { tokenId: 'd26t4-bell', label: 'ρ₂(|Φ⁺⟩) = +1.00', latex: '+1.0000', role: 'output' },
              { tokenId: 'd26t4-vsum', label: 'Var(Z₀+Z₁) = 4.00', latex: '4.0000', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Target Bit-Flip I₂ ⊗ X → Bell State |Ψ⁺⟩ (Perfect Anti-Correlation ρ = −1.0000)',
            gateName: 'U₃ = I₂ ⊗ X',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle = |\\Psi^+\\rangle, \\qquad \\rho_3 = -\\rho_2 = -1.0000',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\\\ 0 \\end{pmatrix} \\implies P_3 = [0, 0.50, 0.50, 0]',
              '\\langle Z_0 Z_1 \\rangle_3 = 0 - (0.50 + 0.50) = -1.0000 \\implies \\rho_3 = -1.0000',
            ],
            arithmeticBreakdown: [
              'Bit-flip on qubit B maps Z₁ → −Z₁, negating covariance from +1.0000 to −1.0000.',
              'Means remain ⟨Z₀⟩ = ⟨Z₁⟩ = 0 with unit standard deviations.',
              'Pearson correlation hits the exact lower bound ρ₃ = −1.0000 (spins always oppose).',
              'Sum variance collapses to zero: Var(Z₀ + Z₁) = 1 + 1 + 2(−1) = 0.0000 (exact zero-energy eigenstate of Z₀ + Z₁!).',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = |\\Psi^+\\rangle, \\qquad \\operatorname{Cov}_3 = -1.0000, \\qquad \\rho_3 = -1.0000',
            probabilityVerificationLatex:
              '0.50 + 0.50 = 1.0000, \\qquad \\operatorname{Var}_3(Z_0 + Z_1) = 0.0000',
            traceTokens: [
              { tokenId: 'd26t4-bell', label: 'ρ₃(|Ψ⁺⟩) = −1.00', latex: '-1.0000', role: 'output' },
              { tokenId: 'd26t4-vsum', label: 'Var(Z₀+Z₁) = 0.00', latex: '0.0000', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Local Basis Tilt I₂ ⊗ R_y(α) (Partial Anti-Correlation ρ = −0.2800)',
            gateName: 'U₄ = I₂ ⊗ R_y(α)',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 0.8 & -0.6 & 0 & 0 \\\\ 0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & -0.6 \\\\ 0 & 0 & 0.6 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              '\\operatorname{Cov}_4(Z_0, Z_1) = \\langle Z_0 Z_1 \\rangle_4 - \\langle Z_0 \\rangle_4\\langle Z_1 \\rangle_4',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} -0.6 \\\\ 0.8 \\\\ 0.8 \\\\ 0.6 \\end{pmatrix} \\implies P_4 = [0.18, 0.32, 0.32, 0.18]',
              '\\langle Z_0 \\rangle_4 = 0,\\; \\langle Z_1 \\rangle_4 = 0,\\; \\langle Z_0 Z_1 \\rangle_4 = (0.18+0.18) - (0.32+0.32) = 0.36 - 0.64 = -0.2800',
            ],
            arithmeticBreakdown: [
              'Tilting qubit B’s measurement axis by angle α multiplies the Z-basis correlation by cos(α) = 0.8² − 0.6² = 0.28!',
              'Check: (−1.0000) × cos(α) = (−1)(0.28) = −0.2800 (matching Malus’s law / Bell cosine correlation!).',
              'Means stay 0 and variances stay 1 ⇒ Cov₄ = −0.2800 and ρ₄ = −0.2800.',
              'Sum variance: Var(Z₀ + Z₁) = 1 + 1 + 2(−0.28) = 1.4400 (σ = 1.2000 exact!).',
            ],
            outputStateLatex:
              '\\operatorname{Cov}_4(Z_0, Z_1) = -0.2800, \\qquad \\rho_4 = -0.2800',
            probabilityVerificationLatex:
              '0.18 + 0.32 + 0.32 + 0.18 = 1.0000, \\qquad \\operatorname{Var}_4(Z_0 + Z_1) = 1.4400',
            traceTokens: [
              { tokenId: 'd26t4-corr', label: 'ρ₄ = −0.2800', latex: '-0.2800', role: 'output' },
              { tokenId: 'd26t4-vsum', label: 'Var(Z₀+Z₁) = 1.44', latex: '1.4400', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\rho_{Z_0, Z_1}: \\quad 0.0000 \\xrightarrow{\\text{CNOT}} +0.2800 \\xrightarrow{U_2} +1.0000 \\xrightarrow{I\\otimes X} -1.0000 \\xrightarrow{I\\otimes R_y(\\alpha)} -0.2800',
      },
      pythonImplementation: {
        library: 'Qiskit (quantum_info) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

Z = np.diag([1.0, -1.0])
I2 = np.eye(2)
Z0, Z1, Z0Z1 = Operator(np.kron(Z, I2)), Operator(np.kron(I2, Z)), Operator(np.kron(Z, Z))

psi = Statevector(np.array([0.8, 0.6, 0.8, 0.6]) / np.sqrt(2))
U1 = Operator([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])
U2 = Operator([[0.8,0.6,0,0],[-0.6,0.8,0,0],[0,0,0.8,-0.6],[0,0,0.6,0.8]])
U3 = Operator(np.kron(I2, np.array([[0,1],[1,0]])))
U4 = Operator(np.kron(I2, np.array([[0.8,-0.6],[0.6,0.8]])))

for idx, U in enumerate([U1, U2, U3, U4], start=1):
    psi = psi.evolve(U)
    e0 = np.real(psi.expectation_value(Z0))
    e1 = np.real(psi.expectation_value(Z1))
    e01 = np.real(psi.expectation_value(Z0Z1))
    cov = e01 - e0 * e1
    rho = cov / (np.sqrt(1 - e0**2) * np.sqrt(1 - e1**2))
    print(f"Layer {idx}: <Z0Z1>={e01:+.4f}, Cov={cov:+.4f}, Pearson rho={rho:+.4f}")`,
        expectedOutput: `Layer 1: <Z0Z1>=+0.2800, Cov=+0.2800, Pearson rho=+0.2800
Layer 2: <Z0Z1>=+1.0000, Cov=+1.0000, Pearson rho=+1.0000
Layer 3: <Z0Z1>=-1.0000, Cov=-1.0000, Pearson rho=-1.0000
Layer 4: <Z0Z1>=-0.2800, Cov=-0.2800, Pearson rho=-0.2800`,
      },
      useCase: {
        title: 'Pauli-String Covariance Grouping & CHSH Bell Correlation Verification',
        libraryMapping:
          'Qiskit SparsePauliOp covariance analysis groups negatively correlated commuting Pauli terms (Cov < 0) to minimize Var(∑ H_k) and cut VQE shot counts.',
        algorithmicRole:
          'Quantifies both non-local Bell correlations (CHSH inequality S = |E(a,b) − E(a,b′) + E(a′,b) + E(a′,b′)| ≤ 2√2) and statistical variance savings when measuring commuting observables simultaneously.',
        classicalAnalogy:
          'Like hedging two negatively correlated stocks in a portfolio: when ρ = −1, their fluctuations cancel completely so the combined portfolio variance drops to zero.',
      },
      recap: [
        'Covariance Cov(Z₀, Z₁) = ⟨Z₀Z₁⟩ − ⟨Z₀⟩⟨Z₁⟩ vanishes for every separable product state.',
        'Pearson correlation ρ = Cov / (σ_X σ_Y) is bounded in [−1, +1] by Cauchy-Schwarz.',
        'Bell states achieve the exact correlation extrema ρ(|Φ⁺⟩) = +1 and ρ(|Ψ⁺⟩) = −1, while local rotations scale correlation by cos(α).',
        'Var(X + Y) = Var(X) + Var(Y) + 2 Cov(X, Y) explains why negative covariance cancels total observable variance.',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 1.0,
        caption: 'Rotating qubit B by α = 2 arccos(0.8) modulates the Bell correlation by cos(α) = 0.28.',
      },
    },
  ],
};
