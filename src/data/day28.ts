import { DayModule } from '../types/syllabus';

export const day28Module: DayModule = {
  dayNumber: 28,
  phaseTitle: 'Phase 4: Probability, Statistics & Information Theory (Days 25–31)',
  dayTheme: 'Concentration Inequalities (Markov, Chebyshev, Chernoff, Hoeffding), Markov Chains & Random Walks',
  auditSummaryFromPrevDay:
    'Day 27 Audit Passed (100% Compliant): All 4 distribution & limit-theorem topics (Bernoulli/Binomial, Poisson/Geometric, Normal/z-scores, LLN/CLT) verified against Page 5 of the syllabus with exact 4-layer 4×4 arithmetic, complete value tags, clickable trace tokens, and verified Qiskit Statevector code.',
  topics: [
    {
      id: 'd28-t1',
      dayNumber: 28,
      topicNumber: 1,
      title: 'Markov & Chebyshev Concentration Inequalities',
      subtitle: 'Distribution-free tail bounds on quantum energy observables using only first and second moments',
      definition: {
        intuition:
          'Concentration inequalities place strict mathematical ceilings on how often a random measurement can deviate far from its mean—even when you do not know the full probability distribution. Markov’s inequality needs only non-negativity and the mean E[X]; Chebyshev’s inequality uses the variance Var(X) to bound two-sided deviations.',
        formalLatex:
          '\\text{Markov } (X \\ge 0,\\; a > 0):\\; P(X \\ge a) \\le \\frac{\\mathbb{E}[X]}{a}; \\qquad \\text{Chebyshev } (\\varepsilon > 0):\\; P(|X - \\mu| \\ge \\varepsilon) \\le \\frac{\\text{Var}(X)}{\\varepsilon^2}',
        keyTerms: [
          {
            term: 'Markov Inequality',
            traceId: 'd28-t1-markov',
            description: 'Upper-bounds the right tail P(X ≥ a) of any non-negative random variable X ≥ 0 using only its expectation E[X]/a.'
          },
          {
            term: 'Chebyshev Inequality',
            traceId: 'd28-t1-chebyshev',
            description: 'Bounds two-sided deviations P(|X − μ| ≥ kσ) ≤ 1/k² using variance; proves the Weak Law of Large Numbers.'
          },
          {
            term: 'Tightness / Saturation',
            traceId: 'd28-t1-tight',
            description: 'A bound is tight when an explicit quantum state achieves equality—such as a balanced two-eigenvalue Bell state saturating Chebyshev.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'In quantum algorithms, you frequently need worst-case guarantees on measurement errors or high-energy excitations without assuming Gaussianity. Markov’s inequality bounds the probability of exceeding an energy threshold for any positive semi-definite Hamiltonian (H ≥ 0), while Chebyshev’s inequality yields distribution-free sample complexity bounds N ≥ Var(H)/(δε²) for quantum expectation estimation.',
        quantumDomains: [
          'Positive-Hamiltonian Tail Bounds',
          'Distribution-Free Quantum Shot Complexity',
          'Quantum Algorithm Amplification (BPP/BQP Error Bounds)',
          'Weak Law of Large Numbers Proof for VQE'
        ],
        coreIdentityLatex:
          'H \\ge 0 \\implies P(E \\ge a) \\le \\frac{\\langle\\psi|H|\\psi\\rangle}{a}, \\qquad P\\!\\left(|\\bar{H}_N - \\langle H \\rangle| \\ge \\varepsilon\\right) \\le \\frac{\\text{Var}(H)}{N\\varepsilon^2}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'P(E \\ge a) \\le \\frac{\\mu}{a}, \\qquad P(|E - \\mu| \\ge \\varepsilon) \\le \\frac{\\sigma^2}{\\varepsilon^2}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Non-Negativity of Observable E = diag(0, 1, 2, 4)',
            formulaLatex:
              'E = \\text{diag}(0, 1, 2, 4) \\succeq 0 \\implies e_x \\ge 0 \\;\\forall x \\in \\{00, 01, 10, 11\\}',
            explanation:
              'Every eigenvalue of E is non-negative, fulfilling the strict prerequisite for Markov’s inequality.',
            traceIds: ['d28-t1-markov']
          },
          {
            stepNumber: 2,
            title: 'Compute Exact Expectation μ and Variance σ² from Born Probabilities',
            formulaLatex:
              '\\mu = \\sum_x P(x)\\,e_x, \\qquad \\sigma^2 = \\sum_x P(x)\\,e_x^2 - \\mu^2',
            explanation:
              'Exact first and second moments supply the numerators of the Markov and Chebyshev upper bounds.',
            traceIds: ['d28-t1-markov', 'd28-t1-chebyshev']
          },
          {
            stepNumber: 3,
            title: 'Compare Actual Right-Tail Probability Against Markov Bound at a = 2',
            formulaLatex:
              'P_{\\text{actual}}(E \\ge 2) = P(10) + P(11) \\le \\frac{\\mu}{2}',
            explanation:
              'Summing Born probabilities of basis states with eigenvalue ≥ 2 verifies Markov’s ceiling directly.',
            traceIds: ['d28-t1-markov']
          },
          {
            stepNumber: 4,
            title: 'Compare Actual Two-Sided Deviation Against Chebyshev Bound at ε = 2',
            formulaLatex:
              'P_{\\text{actual}}(|E - \\mu| \\ge 2) = \\sum_{|e_x - \\mu| \\ge 2} P(x) \\le \\frac{\\sigma^2}{4}',
            explanation:
              'When probability concentrates equally on endpoints {0, 4} (Bell state), actual tail equals σ²/4 = 1.0000—proving Chebyshev cannot be sharpened in general.',
            traceIds: ['d28-t1-chebyshev', 'd28-t1-tight']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Positive-Energy Observable E = diag(0, 1, 2, 4): Testing Markov & Chebyshev Tightness',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, we apply four 4×4 unitary layers U₁ = I₂ ⊗ H, U₂ = H ⊗ I₂, U₃ = CNOT₀→₁ · (I₂ ⊗ H), and U₄ = X ⊗ I₂. At each layer we measure E = diag(0, 1, 2, 4) ≥ 0 and compare exact tail probabilities P(E ≥ 2) and P(|E − μ| ≥ 2) against Markov (μ/2) and Chebyshev (σ²/4), witnessing exact Chebyshev saturation at Layer 3.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd28-t1-val-E',
            symbol: 'E',
            latex: 'E = \\text{diag}(0, 1, 2, 4)',
            valueDisplay: 'Eigenvalues {0, 1, 2, 4}',
            tag: 'User-Defined',
            explanation: 'Non-negative 2-qubit excitation-energy observable assigning distinct weights to each computational basis state.'
          },
          {
            id: 'd28-t1-val-thresh',
            symbol: 'a, ε',
            latex: 'a = 2, \\quad \\varepsilon = 2',
            valueDisplay: 'a = 2, ε = 2',
            tag: 'User-Defined',
            explanation: 'Chosen Markov energy threshold a = 2 and Chebyshev deviation radius ε = 2.'
          },
          {
            id: 'd28-t1-val-norm',
            symbol: '1/√2',
            latex: '\\frac{1}{\\sqrt{2}} \\approx 0.707107',
            valueDisplay: '0.707107',
            tag: 'Constant',
            explanation: 'Standard Hadamard normalization factor ensuring unitary probability conservation.'
          },
          {
            id: 'd28-t1-val-markov',
            symbol: 'μ/a',
            latex: '0.2500 \\to 0.8750 \\to 1.0000 \\to 0.7500',
            valueDisplay: '0.2500 → 0.8750 → 1.0000 → 0.7500',
            tag: 'Formula-Defined',
            explanation: 'Markov upper bound μ/2 computed at each of the four layers.'
          },
          {
            id: 'd28-t1-val-cheb',
            symbol: 'σ²/ε²',
            latex: '0.0625 \\to 0.5469 \\to 1.0000 \\to 0.0625',
            valueDisplay: '0.0625 → 0.5469 → 1.0000 → 0.0625',
            tag: 'Formula-Defined',
            explanation: 'Chebyshev upper bound Var(E)/4 computed at each layer; saturated identically at Layer 3.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Low-Energy Superposition I₂ ⊗ H Satisfies Tight Small-Variance Bounds',
            gateName: 'U₁ = I₂ ⊗ H',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\quad P(E\\ge 2)\\le \\frac{\\mu_1}{2}, \\quad P(|E-\\mu_1|\\ge 2)\\le \\frac{\\sigma_1^2}{4}',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [1/\\sqrt{2},\\; 1/\\sqrt{2},\\; 0,\\; 0]^T \\implies P(00)=0.50,\\; P(01)=0.50',
              '\\mu_1 = 0.5(0)+0.5(1)=0.50, \\quad \\sigma_1^2 = 0.5(0)+0.5(1) - 0.50^2 = 0.25',
              '\\text{Markov: } 0.0000 \\le \\frac{0.50}{2} = 0.2500; \\quad \\text{Chebyshev: } 0.0000 \\le \\frac{0.25}{4} = 0.0625'
            ],
            arithmeticBreakdown: [
              'Multiply U₁ by [1,0,0,0]ᵀ: equal superposition of |00⟩ (E=0) and |01⟩ (E=1).',
              'Mean μ₁ = 0.50; second moment E[E²] = 0.50; variance σ₁² = 0.50 − 0.25 = 0.25.',
              'Actual P(E ≥ 2) = 0 ≤ Markov bound 0.2500.',
              'Actual P(|E − 0.5| ≥ 2) = 0 ≤ Chebyshev bound 0.25/4 = 0.0625.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix}, \\quad \\mu_1=0.50,\\; \\sigma_1^2=0.25',
            probabilityVerificationLatex:
              '0.50 + 0.50 = 1.0000, \\quad \\text{Markov } 0 \\le 0.2500,\\; \\text{Cheb } 0 \\le 0.0625',
            traceTokens: [
              { tokenId: 'd28-t1-markov', label: 'Markov ≤ 0.2500', latex: '\\mu_1/2 = 0.2500', role: 'output' },
              { tokenId: 'd28-t1-chebyshev', label: 'Cheb ≤ 0.0625', latex: '\\sigma_1^2/4 = 0.0625', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Uniform Superposition H ⊗ I₂ Spreads Energy Across All Four Levels',
            gateName: 'U₂ = H ⊗ I₂',
            matrixLatex:
              'U_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\quad P(E\\ge 2)\\le \\frac{\\mu_2}{2}, \\quad P(|E-\\mu_2|\\ge 2)\\le \\frac{\\sigma_2^2}{4}',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = [0.5,\\; 0.5,\\; 0.5,\\; 0.5]^T \\implies P = [0.25, 0.25, 0.25, 0.25]',
              '\\mu_2 = 0.25(0+1+2+4) = 1.75, \\quad \\sigma_2^2 = 0.25(0+1+4+16) - 1.75^2 = 5.25 - 3.0625 = 2.1875',
              '\\text{Markov: } 0.5000 \\le 0.8750; \\quad \\text{Chebyshev: } P(|E-1.75|\\ge 2) = P(11) = 0.2500 \\le 0.5469'
            ],
            arithmeticBreakdown: [
              'U₂ spreads [1/√2, 1/√2, 0, 0]ᵀ into the uniform state |++⟩ with P = 0.25 on every basis state.',
              'Mean μ₂ = 7/4 = 1.75; second moment 21/4 = 5.25; exact variance = 35/16 = 2.1875.',
              'Actual P(E ≥ 2) = P(10) + P(11) = 0.5000 ≤ Markov 1.75/2 = 0.8750.',
              'Only E = 4 satisfies |E − 1.75| = 2.25 ≥ 2, so actual tail is 0.2500 ≤ Chebyshev 2.1875/4 = 0.546875.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\\\ 1 \\end{pmatrix}, \\quad \\mu_2=1.75,\\; \\sigma_2^2=2.1875',
            probabilityVerificationLatex:
              '4(0.25) = 1.0000, \\quad \\text{Markov } 0.50 \\le 0.8750,\\; \\text{Cheb } 0.25 \\le 0.5469',
            traceTokens: [
              { tokenId: 'd28-t1-markov', label: '0.50 ≤ 0.8750', latex: '0.50 \\le 0.8750', role: 'output' },
              { tokenId: 'd28-t1-chebyshev', label: '0.25 ≤ 0.5469', latex: '0.25 \\le 0.5469', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Bell Entangler CNOT₀→₁ · (I₂ ⊗ H) Achieves Exact Chebyshev Equality (1.0000 = 1.0000)',
            gateName: 'U₃ = CNOT₀→₁ · (I₂ ⊗ H)',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & -1 \\\\ 0 & 0 & 1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\quad P(E\\ge 2)\\le \\frac{\\mu_3}{2}, \\quad P(|E-\\mu_3|\\ge 2)\\le \\frac{\\sigma_3^2}{4}',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = [1/\\sqrt{2},\\; 0,\\; 0,\\; 1/\\sqrt{2}]^T \\implies P(00)=0.50\\;(E=0),\\; P(11)=0.50\\;(E=4)',
              '\\mu_3 = 0.5(0)+0.5(4)=2.00, \\quad \\sigma_3^2 = 0.5(0)+0.5(16)-2.00^2 = 4.00',
              '\\text{Markov: } 0.5000 \\le 1.0000; \\quad \\text{Chebyshev: } P(|E-2|\\ge 2) = 1.0000 = \\frac{4.00}{4} = 1.0000'
            ],
            arithmeticBreakdown: [
              'Multiply U₃ by [0.5, 0.5, 0.5, 0.5]ᵀ: Row 0 = 1/√2, Row 1 = 0, Row 2 = 0, Row 3 = 1/√2 (Bell state |Φ⁺⟩).',
              'Expectation μ₃ = 2.00; variance σ₃² = 8.00 − 4.00 = 4.00 (standard deviation σ₃ = 2.00).',
              'Both outcomes E = 0 and E = 4 satisfy |E − 2| = 2 ≥ 2, so actual probability is 0.50 + 0.50 = 1.0000.',
              'Chebyshev gives σ₃²/ε² = 4/4 = 1.0000, demonstrating exact equality (bound tightness)!'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 1 \\end{pmatrix}, \\quad \\text{Chebyshev Saturated (1.0 = 1.0)}',
            probabilityVerificationLatex:
              '0.50 + 0.50 = 1.0000, \\quad \\text{Actual Tail } 1.0000 = \\text{Chebyshev } 1.0000',
            traceTokens: [
              { tokenId: 'd28-t1-tight', label: 'Exact Equality 1.0 = 1.0', latex: '1.0000 = \\sigma_3^2/4', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Bit-Flip X ⊗ I₂ Maps to Tightly Concentrated Bell State |Ψ⁺⟩ (σ₄² = 0.25)',
            gateName: 'U₄ = X ⊗ I₂',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\quad P(E\\ge 2)\\le \\frac{\\mu_4}{2}, \\quad P(|E-\\mu_4|\\ge 2)\\le \\frac{\\sigma_4^2}{4}',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = [0,\\; 1/\\sqrt{2},\\; 1/\\sqrt{2},\\; 0]^T \\implies P(01)=0.50\\;(E=1),\\; P(10)=0.50\\;(E=2)',
              '\\mu_4 = 0.5(1)+0.5(2)=1.50, \\quad \\sigma_4^2 = 0.5(1)+0.5(4)-1.50^2 = 2.50 - 2.25 = 0.25',
              '\\text{Markov: } 0.5000 \\le \\frac{1.50}{2} = 0.7500; \\quad \\text{Chebyshev: } 0.0000 \\le \\frac{0.25}{4} = 0.0625'
            ],
            arithmeticBreakdown: [
              'X ⊗ I₂ swaps |00⟩ ↔ |10⟩ and |01⟩ ↔ |11⟩, yielding |Ψ⁺⟩ supported on E ∈ {1, 2}.',
              'Mean μ₄ = 1.50; second moment 2.50; variance collapses 16× from 4.00 down to 0.25.',
              'Actual P(E ≥ 2) = P(10) = 0.5000 ≤ Markov 0.7500.',
              'Because both levels lie within 0.5 of μ₄, actual P(|E − 1.5| ≥ 2) = 0 ≤ Chebyshev 0.0625.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\\\ 0 \\end{pmatrix}, \\quad \\mu_4=1.50,\\; \\sigma_4^2=0.25',
            probabilityVerificationLatex:
              '0.50 + 0.50 = 1.0000, \\quad \\text{Markov } 0.50 \\le 0.7500,\\; \\text{Cheb } 0 \\le 0.0625',
            traceTokens: [
              { tokenId: 'd28-t1-markov', label: '0.50 ≤ 0.7500', latex: '0.50 \\le 0.7500', role: 'output' },
              { tokenId: 'd28-t1-chebyshev', label: 'Cheb ≤ 0.0625', latex: '0 \\le 0.0625', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\text{Markov } (\\mu/2): 0.2500 \\to 0.8750 \\to 1.0000 \\to 0.7500; \\qquad \\text{Chebyshev } (\\sigma^2/4): 0.0625 \\to 0.5469 \\to 1.0000\\text{ (tight)} \\to 0.0625'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

I2 = np.eye(2, dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
X = np.array([[0, 1], [1, 0]], dtype=complex)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

E_vals = np.array([0.0, 1.0, 2.0, 4.0])
layers = [
    ("Layer 1", np.kron(I2, H)),
    ("Layer 2", np.kron(H, I2)),
    ("Layer 3", CNOT @ np.kron(I2, H)),
    ("Layer 4", np.kron(X, I2)),
]

psi = Statevector([1, 0, 0, 0])
for name, U in layers:
    psi = psi.evolve(U)
    p = psi.probabilities()
    mu = float(np.dot(p, E_vals))
    var = float(np.dot(p, E_vals**2) - mu**2)
    p_markov_actual = float(np.sum(p[E_vals >= 2.0]))
    p_cheb_actual = float(np.sum(p[np.abs(E_vals - mu) >= 2.0]))
    print(f"{name}: mu={mu:.2f}, var={var:.4f} | Markov {p_markov_actual:.4f}<={mu/2:.4f} | Cheb {p_cheb_actual:.4f}<={var/4:.4f}")`,
        expectedOutput: `Layer 1: mu=0.50, var=0.2500 | Markov 0.0000<=0.2500 | Cheb 0.0000<=0.0625
Layer 2: mu=1.75, var=2.1875 | Markov 0.5000<=0.8750 | Cheb 0.2500<=0.5469
Layer 3: mu=2.00, var=4.0000 | Markov 0.5000<=1.0000 | Cheb 1.0000<=1.0000
Layer 4: mu=1.50, var=0.2500 | Markov 0.5000<=0.7500 | Cheb 0.0000<=0.0625`
      },
      useCase: {
        title: 'Worst-Case Energy Leakage Bounds & BQP Success Guarantees',
        libraryMapping: 'qiskit.quantum_info.SparsePauliOp & scipy.stats',
        algorithmicRole:
          'When proving theoretical bounds for quantum algorithms without knowing the exact eigenstate spectrum, Markov and Chebyshev provide unconditional polynomial tail guarantees.',
        classicalAnalogy:
          'Knowing a factory’s average defect cost is $50 guarantees via Markov that at most 25% of batches cost $200 or more, no matter how bizarre the defect distribution is.'
      },
      recap: [
        'Markov’s inequality P(X ≥ a) ≤ E[X]/a applies to every non-negative random variable X ≥ 0.',
        'Chebyshev’s inequality P(|X − μ| ≥ ε) ≤ Var(X)/ε² uses variance to tighten two-sided bounds.',
        'Chebyshev is mathematically tight: balanced two-point states like |Φ⁺⟩ on E ∈ {0, 4} achieve exact equality 1.0000 = 1.0000.',
        'Because Chebyshev decays only polynomially (1/N), high-confidence quantum sampling relies on exponential Chernoff/Hoeffding bounds next.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: 0.0,
        defaultRadius: 1,
        caption: 'Superposition and entanglement reshape the energy variance Var(E), directly controlling Markov and Chebyshev tail ceilings.'
      }
    },
    {
      id: 'd28-t2',
      dayNumber: 28,
      topicNumber: 2,
      title: 'Chernoff & Hoeffding Bounds (Used for Quantum Sampling Complexity)',
      subtitle: 'Exponentially decaying tail bounds and exact O((1/ε²) log(1/δ)) quantum shot complexity',
      definition: {
        intuition:
          'While Chebyshev’s bound shrinks slowly as 1/N, Chernoff and Hoeffding inequalities exploit independence across N bounded quantum shots to prove that estimation errors decay exponentially fast in N. This exponential decay is why boosting confidence from 95% to 99.9999% costs only a tiny logarithmic factor in shots.',
        formalLatex:
          '\\text{Hoeffding } (X_r \\in [a,b]):\\; P(|\\bar{X}_N - \\mu| \\ge \\varepsilon) \\le 2\\exp\\!\\left(-\\frac{2N\\varepsilon^2}{(b-a)^2}\\right); \\qquad \\text{Chernoff } (B_r\\in\\{0,1\\}):\\; P(S_N \\ge (1+\\gamma)\\mu_S) \\le \\exp\\!\\left(-\\frac{\\gamma^2\\mu_S}{3}\\right)',
        keyTerms: [
          {
            term: 'Hoeffding Inequality',
            traceId: 'd28-t2-hoeffding',
            description: 'Exponential two-sided bound on the mean of N independent bounded observables X_r ∈ [a, b], requiring zero knowledge of Var(X).'
          },
          {
            term: 'Multiplicative Chernoff Bound',
            traceId: 'd28-t2-chernoff',
            description: 'Bounds relative deviations of a sum of N independent Bernoulli outcomes S_N around μ_S = Np; tighter when p is small.'
          },
          {
            term: 'Quantum Sampling Complexity',
            traceId: 'd28-t2-shots',
            description: 'Inverting Hoeffding yields N ≥ (2/ε²) ln(2/δ) shots to estimate any Pauli expectation ⟨P⟩ ∈ [−1, +1] to ±ε with confidence 1 − δ.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Every Pauli string observable (such as Z₀Z₁) has eigenvalues strictly bounded in [−1, +1], giving range b − a = 2. Hoeffding’s inequality immediately provides the canonical shot complexity formula N = ⌈(2/ε²) ln(2/δ)⌉ used in shadow tomography, classical shadows, VQE, and BQP majority-vote amplification—cutting shot counts exponentially in 1/δ compared to Chebyshev.',
        quantumDomains: [
          'Pauli Observable Shot Complexity (N ∝ ε⁻² log(1/δ))',
          'Classical Shadows & Quantum State Tomography',
          'BQP Majority-Vote Error Amplification',
          'Quantum Phase Estimation Confidence Guarantees'
        ],
        coreIdentityLatex:
          'P\\!\\left(|\\bar{Z}_N - \\langle Z_0 Z_1 \\rangle| \\ge \\varepsilon\\right) \\le 2e^{-N\\varepsilon^2/2} \\le \\delta \\iff N \\ge \\frac{2}{\\varepsilon^2}\\ln\\!\\left(\\frac{2}{\\delta}\\right)'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'P_{\\text{Hoeff}} = 2\\exp\\!\\left(-\\frac{N\\varepsilon^2}{2}\\right), \\qquad N_{\\text{Hoeff}} = \\left\\lceil \\frac{2}{\\varepsilon^2}\\ln\\!\\left(\\frac{2}{\\delta}\\right) \\right\\rceil, \\qquad P_{\\text{Chern}} = \\exp\\!\\left(-\\frac{\\gamma^2 N p_{\\text{even}}}{3}\\right)',
        steps: [
          {
            stepNumber: 1,
            title: 'Identify Bounded Range of Parity Observable Z₀Z₁ ∈ [−1, +1]',
            formulaLatex:
              'Z_0 Z_1 = \\text{diag}(+1, -1, -1, +1), \\qquad b - a = (+1) - (-1) = 2',
            explanation:
              'Substituting b − a = 2 into Hoeffding’s denominator (b − a)² = 4 simplifies 2Nε²/4 to Nε²/2.',
            traceIds: ['d28-t2-hoeffding']
          },
          {
            stepNumber: 2,
            title: 'Compute Exact Hoeffding Tail & Shot Budget for ε = 0.10, δ = 0.05',
            formulaLatex:
              'N = 600:\\; 2e^{-600(0.01)/2} = 2e^{-3} = 0.0996; \\qquad N_{\\text{Hoeff}}(\\delta=0.05) = \\lceil 200\\ln(40)\\rceil = 738',
            explanation:
              'Hoeffding’s bound holds uniformly for EVERY quantum state—even before measuring the state’s variance.',
            traceIds: ['d28-t2-hoeffding', 'd28-t2-shots']
          },
          {
            stepNumber: 3,
            title: 'Map Even-Parity Indicator B = (1 + Z₀Z₁)/2 ∈ {0, 1} to Chernoff Bound',
            formulaLatex:
              'p_{\\text{even}} = P(00) + P(11), \\qquad \\mu_S = N p_{\\text{even}}, \\qquad P(S_N \\ge 1.1\\,\\mu_S) \\le \\exp\\!\\left(-\\frac{0.01\\cdot 600\\,p_{\\text{even}}}{3}\\right) = e^{-2p_{\\text{even}}}',
            explanation:
              'With N = 600 shots and relative margin γ = 0.10, the multiplicative Chernoff exponent simplifies cleanly to −2p_even.',
            traceIds: ['d28-t2-chernoff']
          },
          {
            stepNumber: 4,
            title: 'Compare Exponential Hoeffding vs. Polynomial Chebyshev Shot Costs',
            formulaLatex:
              '\\delta = 0.05,\\; \\varepsilon=0.10:\\; N_{\\text{Cheb}}(\\sigma^2=1) = 2000 \\;\\text{vs.}\\; N_{\\text{Hoeff}} = 738',
            explanation:
              'Hoeffding saves nearly 3× shots at δ = 0.05 and over 30,000× shots at high confidence δ = 10⁻⁶.',
            traceIds: ['d28-t2-shots']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Parity Observable Z₀Z₁ Sampling Complexity: Hoeffding Shot Budget & Chernoff Tails (N = 600)',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, we measure Z₀Z₁ = diag(+1, −1, −1, +1) across four 4×4 unitary layers: U₁ = R_y(θ₁) ⊗ I₂ (cos=0.8, sin=0.6), U₂ = I₂ ⊗ H, U₃ = CNOT₀→₁ · (I₂ ⊗ H), and U₄ = I₂ ⊗ R_y(θ₄) (cos=0.6, sin=0.8). At N = 600 shots (ε = 0.10, γ = 0.10), we verify ⟨Z₀Z₁⟩, even-parity mean μ_S = 600p_even, the multiplicative Chernoff bound e^(−2p_even), and the universal Hoeffding ceiling 2e^(−3) = 0.0996.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd28-t2-val-angles',
            symbol: 'θ₁, θ₄',
            latex: '\\theta_1 = 2\\arcsin(0.6), \\quad \\theta_4 = 2\\arccos(0.6)',
            valueDisplay: '(0.8, 0.6) & (0.6, 0.8)',
            tag: 'User-Defined',
            explanation: 'Rotation angles preparing exact rational even-parity probabilities across the four circuit layers.'
          },
          {
            id: 'd28-t2-val-params',
            symbol: 'N, ε, γ, δ',
            latex: 'N = 600,\\; \\varepsilon = 0.10,\\; \\gamma = 0.10,\\; \\delta = 0.05',
            valueDisplay: 'N=600, ε=0.10, γ=0.10, δ=0.05',
            tag: 'User-Defined',
            explanation: 'Sampling experiment shot count, additive/multiplicative error tolerances, and 95% confidence failure budget.'
          },
          {
            id: 'd28-t2-val-range',
            symbol: 'b − a, e',
            latex: 'b - a = 2, \\quad e^{-3} \\approx 0.049787, \\quad \\ln(40) \\approx 3.688879',
            valueDisplay: 'Range = 2, ln(40) = 3.6889',
            tag: 'Constant',
            explanation: 'Exact Pauli-eigenvalue range and transcendental constants governing Hoeffding and Chernoff exponents.'
          },
          {
            id: 'd28-t2-val-hoeff',
            symbol: 'N_Hoeff',
            latex: 'N_{\\text{Hoeff}} = \\lceil 200\\ln(40)\\rceil = 738\\text{ shots}, \\quad P_{\\text{Hoeff}}(600) = 0.0996',
            valueDisplay: '738 shots; tail ≤ 0.0996',
            tag: 'Formula-Defined',
            explanation: 'Universal distribution-free Hoeffding shot complexity and N = 600 failure ceiling for every layer.'
          },
          {
            id: 'd28-t2-val-chern',
            symbol: 'P_Chern',
            latex: '0.2780 \\to 0.3679 \\to 0.1353 \\to 0.4868',
            valueDisplay: '0.2780 → 0.3679 → 0.1353 → 0.4868',
            tag: 'Formula-Defined',
            explanation: 'State-dependent multiplicative Chernoff upper tail e^(−2p_even) across the four layers.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Biased Product State R_y(θ₁) ⊗ I₂ (p_even = 0.64, μ_S = 384)',
            gateName: 'U₁ = R_y(θ₁) ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\quad P_{\\text{Hoeff}} = 2e^{-N\\varepsilon^2/2}, \\quad P_{\\text{Chern}} = e^{-\\gamma^2 N p_{\\text{even}}/3}',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [0.8,\\; 0,\\; 0.6,\\; 0]^T \\implies p_{\\text{even},1} = 0.64,\\; \\langle Z_0 Z_1\\rangle_1 = +0.28',
              '\\mu_{S,1} = 600(0.64) = 384, \\quad P_{\\text{Chern},1} = e^{-2(0.64)} = e^{-1.28} = 0.2780',
              'P_{\\text{Hoeff}}(N=600,\\;\\varepsilon=0.10) = 2e^{-600(0.01)/2} = 2e^{-3} = 0.0996'
            ],
            arithmeticBreakdown: [
              'Multiply U₁ by |00⟩: P(00) = 0.64 (even parity +1), P(10) = 0.36 (odd parity −1).',
              'Expectation ⟨Z₀Z₁⟩₁ = 0.64 − 0.36 = +0.28; variance 1 − 0.28² = 0.9216.',
              'Chernoff exponent: (0.10² × 600 × 0.64)/3 = 1.28 → e⁻¹.²⁸ = 0.2780.',
              'Hoeffding ceiling: 2e⁻³ = 0.0996 (requiring N = 738 shots to drop below δ = 0.05).'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0.6 \\\\ 0 \\end{pmatrix}, \\quad \\langle Z_0 Z_1\\rangle_1 = +0.28',
            probabilityVerificationLatex:
              '0.64 + 0.36 = 1.0000, \\quad P_{\\text{Chern}}=0.2780,\\; P_{\\text{Hoeff}}=0.0996',
            traceTokens: [
              { tokenId: 'd28-t2-hoeffding', label: 'Hoeffding ≤ 0.0996', latex: '2e^{-3} = 0.0996', role: 'output' },
              { tokenId: 'd28-t2-chernoff', label: 'Chernoff ≤ 0.2780', latex: 'e^{-1.28} = 0.2780', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Target Superposition I₂ ⊗ H Maximizes Parity Variance (p_even = 0.50)',
            gateName: 'U₂ = I₂ ⊗ H',
            matrixLatex:
              'U_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\quad P_{\\text{Hoeff}} = 2e^{-N\\varepsilon^2/2}, \\quad P_{\\text{Chern}} = e^{-\\gamma^2 N p_{\\text{even}}/3}',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = [0.4\\sqrt{2},\\; 0.4\\sqrt{2},\\; 0.3\\sqrt{2},\\; 0.3\\sqrt{2}]^T \\implies P=[0.32, 0.32, 0.18, 0.18]',
              'p_{\\text{even},2} = 0.32 + 0.18 = 0.50,\\quad \\langle Z_0 Z_1\\rangle_2 = 0.00,\\quad \\text{Var} = 1.0000',
              '\\mu_{S,2} = 300, \\quad P_{\\text{Chern},2} = e^{-2(0.50)} = e^{-1} = 0.3679, \\quad P_{\\text{Hoeff}} = 0.0996'
            ],
            arithmeticBreakdown: [
              'Hadamard on q_B splits P(00)=0.64 into 0.32/0.32 and P(10)=0.36 into 0.18/0.18.',
              'Even parity probability p_even = 0.32 + 0.18 = 0.50 → worst-case variance Var(Z₀Z₁) = 1.0000.',
              'Chebyshev would require 1/(0.05 × 0.01) = 2000 shots here, whereas Hoeffding guarantees δ ≤ 0.05 in just 738 shots.',
              'Chernoff upper tail for 10% relative surge above μ_S = 300 is e⁻¹ = 0.3679.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{pmatrix} 0.4\\sqrt{2} \\\\ 0.4\\sqrt{2} \\\\ 0.3\\sqrt{2} \\\\ 0.3\\sqrt{2} \\end{pmatrix}, \\quad \\langle Z_0 Z_1\\rangle_2 = 0.00',
            probabilityVerificationLatex:
              '0.32 + 0.32 + 0.18 + 0.18 = 1.0000, \\quad N_{\\text{Hoeff}} = 738 \\ll N_{\\text{Cheb}} = 2000',
            traceTokens: [
              { tokenId: 'd28-t2-shots', label: '738 vs 2000 Shots', latex: 'N_{\\text{Hoeff}} = 738', role: 'output' },
              { tokenId: 'd28-t2-chernoff', label: 'Chernoff ≤ 0.3679', latex: 'e^{-1} = 0.3679', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Entangling Parity Lock CNOT₀→₁ · (I₂ ⊗ H) Enters Exact Z₀Z₁ = +1 Eigenstate',
            gateName: 'U₃ = CNOT₀→₁ · (I₂ ⊗ H)',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & -1 \\\\ 0 & 0 & 1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\quad P_{\\text{Hoeff}} = 2e^{-N\\varepsilon^2/2}, \\quad P_{\\text{Chern}} = e^{-\\gamma^2 N p_{\\text{even}}/3}',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = [0.8,\\; 0,\\; 0,\\; 0.6]^T \\implies P(00)=0.64,\\; P(11)=0.36',
              'p_{\\text{even},3} = 1.00,\\quad \\langle Z_0 Z_1\\rangle_3 = +1.00,\\quad \\text{Var} = 0.0000',
              '\\mu_{S,3} = 600, \\quad P_{\\text{Chern},3} = e^{-2(1.00)} = e^{-2} = 0.1353,\\; (\\text{Actual Error} = 0)'
            ],
            arithmeticBreakdown: [
              'I₂ ⊗ H recombines q_B back to |0⟩, and CNOT₀→₁ flips |10⟩ → |11⟩, yielding 0.8|00⟩ + 0.6|11⟩.',
              'Both surviving basis states have even parity (+1), so p_even = 1.00 and Var(Z₀Z₁) = 0.',
              'Chernoff evaluates to e⁻² = 0.1353 and Hoeffding remains 0.0996—valid upper bounds on the exact zero error!',
              'Illustrates that distribution-free bounds remain sound even when true variance vanishes.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{pmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{pmatrix}, \\quad \\langle Z_0 Z_1\\rangle_3 = +1.00',
            probabilityVerificationLatex:
              '0.64 + 0.36 = 1.0000, \\quad P_{\\text{Chern}}=0.1353,\\; P_{\\text{Hoeff}}=0.0996',
            traceTokens: [
              { tokenId: 'd28-t2-chernoff', label: 'Chernoff ≤ 0.1353', latex: 'e^{-2} = 0.1353', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Target Rotation I₂ ⊗ R_y(θ₄) Shifts to Negative Parity ⟨Z₀Z₁⟩₄ = −0.28',
            gateName: 'U₄ = I₂ ⊗ R_y(θ₄)',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 0.6 & -0.8 & 0 & 0 \\\\ 0.8 & 0.6 & 0 & 0 \\\\ 0 & 0 & 0.6 & -0.8 \\\\ 0 & 0 & 0.8 & 0.6 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\quad P_{\\text{Hoeff}} = 2e^{-N\\varepsilon^2/2}, \\quad P_{\\text{Chern}} = e^{-\\gamma^2 N p_{\\text{even}}/3}',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = [0.48,\\; 0.64,\\; -0.48,\\; 0.36]^T \\implies P=[0.2304, 0.4096, 0.2304, 0.1296]',
              'p_{\\text{even},4} = 0.2304 + 0.1296 = 0.3600, \\quad \\langle Z_0 Z_1\\rangle_4 = 0.36 - 0.64 = -0.28',
              '\\mu_{S,4} = 216, \\quad P_{\\text{Chern},4} = e^{-2(0.36)} = e^{-0.72} = 0.4868, \\quad P_{\\text{Hoeff}} = 0.0996'
            ],
            arithmeticBreakdown: [
              'Top block: [0.6(0.8), 0.8(0.8)] = [0.48, 0.64]; bottom block: [−0.8(0.6), 0.6(0.6)] = [−0.48, 0.36].',
              'Probabilities: 0.2304 + 0.4096 + 0.2304 + 0.1296 = 1.0000.',
              'Even parity drops to 0.3600 (⟨Z₀Z₁⟩ = −0.28), so μ_S = 216 and Chernoff relaxes to e⁻⁰.⁷² = 0.4868.',
              'Meanwhile Hoeffding still guarantees ±0.10 accuracy with ≥95% confidence in N = 738 shots.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{pmatrix} 0.48 \\\\ 0.64 \\\\ -0.48 \\\\ 0.36 \\end{pmatrix}, \\quad \\langle Z_0 Z_1\\rangle_4 = -0.28',
            probabilityVerificationLatex:
              '0.2304 + 0.4096 + 0.2304 + 0.1296 = 1.0000, \\quad P_{\\text{Chern}}=0.4868,\\; P_{\\text{Hoeff}}=0.0996',
            traceTokens: [
              { tokenId: 'd28-t2-hoeffding', label: 'Universal 738 Shots', latex: 'N_{\\text{Hoeff}} = 738', role: 'output' },
              { tokenId: 'd28-t2-chernoff', label: 'Chernoff ≤ 0.4868', latex: 'e^{-0.72} = 0.4868', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'p_{\\text{even}}: 0.64 \\to 0.50 \\to 1.00 \\to 0.36; \\quad P_{\\text{Chern}}: 0.2780 \\to 0.3679 \\to 0.1353 \\to 0.4868; \\quad N_{\\text{Hoeff}}(\\varepsilon=0.10,\\delta=0.05)=738'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

theta1 = 2 * np.arcsin(0.6)
theta4 = 2 * np.arccos(0.6)
Ry = lambda t: np.array([[np.cos(t/2), -np.sin(t/2)], [np.sin(t/2), np.cos(t/2)]], dtype=complex)
I2 = np.eye(2, dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

layers = [
    ("Layer 1", np.kron(Ry(theta1), I2)),
    ("Layer 2", np.kron(I2, H)),
    ("Layer 3", CNOT @ np.kron(I2, H)),
    ("Layer 4", np.kron(I2, Ry(theta4))),
]

N, eps, gamma, delta = 600, 0.10, 0.10, 0.05
p_hoeff = 2 * np.exp(-N * eps**2 / 2)
n_hoeff = int(np.ceil((2 / eps**2) * np.log(2 / delta)))

psi = Statevector([1, 0, 0, 0])
for name, U in layers:
    psi = psi.evolve(U)
    probs = psi.probabilities()
    p_even = probs[0] + probs[3]
    exp_zz = 2 * p_even - 1
    p_chern = np.exp(-gamma**2 * N * p_even / 3)
    print(f"{name}: <ZZ>={exp_zz:+.2f}, p_even={p_even:.2f}, Chernoff={p_chern:.4f}, Hoeff={p_hoeff:.4f}")
print(f"Universal Hoeffding Shot Budget (eps=0.10, delta=0.05): N = {n_hoeff}")`,
        expectedOutput: `Layer 1: <ZZ>=+0.28, p_even=0.64, Chernoff=0.2780, Hoeff=0.0996
Layer 2: <ZZ>=+0.00, p_even=0.50, Chernoff=0.3679, Hoeff=0.0996
Layer 3: <ZZ>=+1.00, p_even=1.00, Chernoff=0.1353, Hoeff=0.0996
Layer 4: <ZZ>=-0.28, p_even=0.36, Chernoff=0.4868, Hoeff=0.0996
Universal Hoeffding Shot Budget (eps=0.10, delta=0.05): N = 738`
      },
      useCase: {
        title: 'Rigorous Shot-Complexity Guarantees in Classical Shadows & BQP Amplification',
        libraryMapping: 'pennylane.shadows & qiskit.primitives.Estimator',
        algorithmicRole:
          'Classical shadow tomography predicts M observables simultaneously with only O(log(M)/ε²) measurements by combining Hoeffding’s exponential tail with the union bound.',
        classicalAnalogy:
          'Repeating a coin-flip poll a few hundred times drives the chance of a large error below 1 in a billion—far faster than Chebyshev’s 1/N guarantee.'
      },
      recap: [
        'Hoeffding’s inequality bounds finite-shot estimation error exponentially: P(|X̄_N − μ| ≥ ε) ≤ 2 exp(−2Nε²/(b−a)²).',
        'For any Pauli observable in [−1, +1], N ≥ (2/ε²) ln(2/δ) shots guarantee ±ε accuracy with probability ≥ 1 − δ.',
        'Multiplicative Chernoff bounds exp(−γ²Np/3) track relative fluctuations of binary event counts S_N.',
        'At ε = 0.10, δ = 0.05, Hoeffding requires only 738 shots compared to Chebyshev’s 2000 shots.'
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 1,
        caption: 'Parity expectation ⟨Z₀Z₁⟩ varies across circuit layers while Hoeffding’s exponential tail bound holds uniformly.'
      }
    },
    {
      id: 'd28-t3',
      dayNumber: 28,
      topicNumber: 3,
      title: 'Markov Chains & Stochastic Transition Matrices',
      subtitle: 'Contrasting column-stochastic Markov evolution against unitary quantum amplitude interference',
      definition: {
        intuition:
          'A discrete-time Markov chain models memoryless probabilistic transitions where the next probability vector p_{t+1} = M p_t depends solely on the current state p_t via a non-negative column-stochastic matrix M. Squaring the entries of any quantum unitary matrix U produces a doubly stochastic ("unistochastic") Markov matrix M_{ij} = |U_{ij}|²—revealing why quantum evolution cannot be reproduced by classical probability transitions.',
        formalLatex:
          'p_{t+1} = M p_t, \\quad M_{ij} \\ge 0,\\; \\sum_i M_{ij} = 1; \\qquad M_{ij} = |U_{ij}|^2 \\text{ (Unistochastic)}, \\qquad M\\pi = \\pi',
        keyTerms: [
          {
            term: 'Stochastic Transition Matrix',
            traceId: 'd28-t3-stoch',
            description: 'A non-negative matrix M whose columns sum to 1 (preserving total probability); doubly stochastic if rows also sum to 1.'
          },
          {
            term: 'Stationary Distribution π',
            traceId: 'd28-t3-stat',
            description: 'An eigenvector of M with eigenvalue λ = 1 (Mπ = π); every doubly stochastic N×N matrix has uniform stationary vector π = [1/N, ..., 1/N]ᵀ.'
          },
          {
            term: 'Unistochastic Divergence',
            traceId: 'd28-t3-div',
            description: 'Applying U to amplitudes allows destructive cancellation, whereas applying M = |U|∘² to probabilities irreversibly mixes toward π.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Quantum mechanics can be viewed as a complex-amplitude generalization of Markov chains where ℓ₁-norm-preserving stochastic matrices M are replaced by ℓ₂-norm-preserving unitary matrices U. Measuring in the computational basis after every gate collapses unitary evolution into its classical unistochastic Markov chain M_{ij} = |U_{ij}|², destroying interference—this is the mathematical essence of decoherence and quantum-to-classical transition.',
        quantumDomains: [
          'Decoherence & Measurement-Induced Classicality',
          'Quantum Markov Semigroups & Open Systems',
          'Unistochastic & Bistochastic Channels',
          'Total Variation Distance Benchmarking'
        ],
        coreIdentityLatex:
          '|\\psi_m\\rangle = U_m|\\psi_{m-1}\\rangle \\;\\text{(Coherent)} \\quad \\text{vs.} \\quad p_m = (|U_m|^{\\circ 2}) p_{m-1} \\;\\text{(Decohered Markov Chain)}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'q_m(x) = |\\langle x | U_m | \\psi_{m-1} \\rangle|^2, \\qquad p_m = M_m p_{m-1}, \\qquad d_{\\text{TV}}(q_m, p_m) = \\frac{1}{2}\\sum_x |q_m(x) - p_m(x)|',
        steps: [
          {
            stepNumber: 1,
            title: 'Construct Doubly Stochastic Matrix M_m = |U_m|∘² from Each 4×4 Unitary',
            formulaLatex:
              '(M_m)_{ij} = |(U_m)_{ij}|^2 \\implies \\sum_i (M_m)_{ij} = \\sum_j (M_m)_{ij} = 1',
            explanation:
              'Unitarity (U†U = UU† = I) guarantees that both columns and rows of M_m sum to 1.',
            traceIds: ['d28-t3-stoch']
          },
          {
            stepNumber: 2,
            title: 'Propagate Classical Markov Vector p_m = M_m p_{m-1}',
            formulaLatex:
              'p_m(i) = \\sum_{j=0}^3 (M_m)_{ij}\\, p_{m-1}(j)',
            explanation:
              'Because all entries of M_m are non-negative, classical probabilities can only blend together and never cancel.',
            traceIds: ['d28-t3-stoch', 'd28-t3-stat']
          },
          {
            stepNumber: 3,
            title: 'Propagate Coherent Quantum Amplitudes |ψ_m⟩ = U_m|ψ_{m-1}⟩',
            formulaLatex:
              'q_m(i) = \\left|\\sum_{j=0}^3 (U_m)_{ij}\\, \\psi_{m-1}(j)\\right|^2',
            explanation:
              'Cross-terms with opposite signs cancel destructively, allowing coherent quantum states to refocus onto a single basis state.',
            traceIds: ['d28-t3-div']
          },
          {
            stepNumber: 4,
            title: 'Quantify Quantum-Classical Divergence via Total Variation Distance',
            formulaLatex:
              'd_{\\text{TV}}(q_m, p_m) = \\frac{1}{2}\\sum_{x \\in \\{0,1\\}^2} |q_m(x) - p_m(x)|',
            explanation:
              'Total variation distance grows from 0.00 (Layer 1) to 0.50 (Layer 2) and 0.75 (Layer 4) as quantum interference beats classical thermalization.',
            traceIds: ['d28-t3-div']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Unitary vs. Unistochastic Markov Chain: Quantifying Interference Divergence',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ and identical classical distribution p₀ = [1, 0, 0, 0]ᵀ, we evolve through four 4×4 unitary layers: U₁ = H ⊗ I₂, U₂ = H ⊗ I₂, U₃ = H ⊗ H, and U₄ = CNOT₀→₁ · ((XH) ⊗ H). At each layer we construct the induced doubly stochastic Markov matrix M_m = |U_m|∘², compute both q_m = |ψ_m|² and p_m = M_m p_{m-1}, and measure d_TV(q_m, p_m).',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle, \\qquad p_0 = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd28-t3-val-p0',
            symbol: 'p₀',
            latex: 'p_0 = [1, 0, 0, 0]^T',
            valueDisplay: '[1, 0, 0, 0]ᵀ',
            tag: 'User-Defined',
            explanation: 'Deterministic initial probability distribution localized at state |00⟩.'
          },
          {
            id: 'd28-t3-val-pi',
            symbol: 'π',
            latex: '\\pi = [0.25, 0.25, 0.25, 0.25]^T',
            valueDisplay: '[0.25, 0.25, 0.25, 0.25]ᵀ',
            tag: 'Constant',
            explanation: 'Universal uniform stationary distribution of every 4×4 doubly stochastic matrix.'
          },
          {
            id: 'd28-t3-val-h2',
            symbol: '1/2, 1/4',
            latex: '|1/\\sqrt{2}|^2 = 0.50, \\quad |1/2|^2 = 0.25',
            valueDisplay: '0.50 & 0.25',
            tag: 'Constant',
            explanation: 'Squared Hadamard magnitudes forming the entries of the unistochastic Markov matrices.'
          },
          {
            id: 'd28-t3-val-dtv',
            symbol: 'd_TV',
            latex: '0.0000 \\to 0.5000 \\to 0.0000 \\to 0.7500',
            valueDisplay: '0.00 → 0.50 → 0.00 → 0.75',
            tag: 'Formula-Defined',
            explanation: 'Total variation distance separating coherent quantum probabilities q_m from classical Markov probabilities p_m.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'First Hadamard H ⊗ I₂: Quantum and Classical Markov Agree (d_TV = 0.00)',
            gateName: 'U₁ = H ⊗ I₂ (M₁ = |U₁|∘²)',
            matrixLatex:
              'M_1 = \\begin{pmatrix} 0.5 & 0 & 0.5 & 0 \\\\ 0 & 0.5 & 0 & 0.5 \\\\ 0.5 & 0 & 0.5 & 0 \\\\ 0 & 0.5 & 0 & 0.5 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\quad p_1 = M_1 p_0, \\quad d_{\\text{TV}}(q_1, p_1) = \\frac{1}{2}\\|q_1 - p_1\\|_1',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [1/\\sqrt{2},\\; 0,\\; 1/\\sqrt{2},\\; 0]^T \\implies q_1 = [0.50,\\; 0,\\; 0.50,\\; 0]^T',
              'p_1 = M_1 [1, 0, 0, 0]^T = [0.50,\\; 0,\\; 0.50,\\; 0]^T',
              'd_{\\text{TV}}(q_1, p_1) = \\frac{1}{2}(0 + 0 + 0 + 0) = 0.0000'
            ],
            arithmeticBreakdown: [
              'Starting from a single basis state |00⟩, there is only one path to each output, so no interference occurs yet.',
              'Quantum probabilities q₁ = [0.50, 0, 0.50, 0]ᵀ match classical Markov vector p₁ = [0.50, 0, 0.50, 0]ᵀ identically.',
              'Total variation distance is 0.0000.'
            ],
            outputStateLatex:
              'q_1 = p_1 = \\begin{pmatrix} 0.50 \\\\ 0 \\\\ 0.50 \\\\ 0 \\end{pmatrix}, \\quad d_{\\text{TV}} = 0.0000',
            probabilityVerificationLatex:
              '\\sum q_1 = \\sum p_1 = 1.0000, \\quad d_{\\text{TV}}(q_1, p_1) = 0.0000',
            traceTokens: [
              { tokenId: 'd28-t3-stoch', label: 'M₁ Doubly Stochastic', latex: '\\sum_i (M_1)_{ij} = 1', role: 'operator' },
              { tokenId: 'd28-t3-div', label: 'd_TV = 0.0000', latex: 'd_{\\text{TV}} = 0', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Second Hadamard H ⊗ I₂: Interference Refocuses Quantum State While Markov Stays Stuck (d_TV = 0.50)',
            gateName: 'U₂ = H ⊗ I₂ (M₂ = M₁)',
            matrixLatex:
              'U_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}, \\quad M_2 = M_1',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\quad p_2 = M_2 p_1, \\quad d_{\\text{TV}}(q_2, p_2) = \\frac{1}{2}\\|q_2 - p_2\\|_1',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\left[\\frac{1}{2}+\\frac{1}{2},\\; 0,\\; \\frac{1}{2}-\\frac{1}{2},\\; 0\\right]^T = [1, 0, 0, 0]^T \\implies q_2 = [1, 0, 0, 0]^T',
              'p_2 = M_2 [0.5, 0, 0.5, 0]^T = [0.25+0.25,\\; 0,\\; 0.25+0.25,\\; 0]^T = [0.50, 0, 0.50, 0]^T',
              'd_{\\text{TV}}(q_2, p_2) = \\frac{1}{2}(|1-0.5| + 0 + |0-0.5| + 0) = 0.5000'
            ],
            arithmeticBreakdown: [
              'Quantum amplitudes interfere destructively at |10⟩: (1/√2)(1/√2) − (1/√2)(1/√2) = 0, restoring |00⟩ with 100% probability.',
              'Classical Markov probabilities cannot subtract: M₂ p₁ = [0.50, 0, 0.50, 0]ᵀ remains trapped at a fixed point of M₂.',
              'Total variation distance jumps to d_TV = 0.5000.'
            ],
            outputStateLatex:
              'q_2 = [1,0,0,0]^T \\neq p_2 = [0.5,0,0.5,0]^T, \\quad d_{\\text{TV}} = 0.5000',
            probabilityVerificationLatex:
              '\\sum q_2 = \\sum p_2 = 1.0000, \\quad d_{\\text{TV}}(q_2, p_2) = 0.5000',
            traceTokens: [
              { tokenId: 'd28-t3-div', label: 'Interference Gap 0.50', latex: 'd_{\\text{TV}} = 0.5000', role: 'output' },
              { tokenId: 'd28-t3-stat', label: 'Subspace Fixed Point', latex: 'M_2 p_1 = p_1', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Full Mixing Layer H ⊗ H: Both Reach Uniform Stationary Vector π = [0.25, 0.25, 0.25, 0.25]ᵀ',
            gateName: 'U₃ = H ⊗ H (M₃ = ¼ J₄)',
            matrixLatex:
              'M_3 = \\begin{pmatrix} 0.25 & 0.25 & 0.25 & 0.25 \\\\ 0.25 & 0.25 & 0.25 & 0.25 \\\\ 0.25 & 0.25 & 0.25 & 0.25 \\\\ 0.25 & 0.25 & 0.25 & 0.25 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\quad p_3 = M_3 p_2, \\quad M_3 \\pi = \\pi',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = (H\\otimes H)|00\\rangle = [0.5, 0.5, 0.5, 0.5]^T \\implies q_3 = [0.25, 0.25, 0.25, 0.25]^T',
              'p_3 = M_3 [0.5, 0, 0.5, 0]^T = [0.25, 0.25, 0.25, 0.25]^T = \\pi',
              'd_{\\text{TV}}(q_3, p_3) = 0.0000 \\quad (\\text{Wait: hidden quantum phases still store coherence!})'
            ],
            arithmeticBreakdown: [
              'M₃ = (1/4)J₄ mixes every input probability vector directly into the uniform stationary distribution π = [0.25, 0.25, 0.25, 0.25]ᵀ.',
              'Quantum state |ψ₃⟩ = |++⟩ also has uniform probabilities q₃ = π, making d_TV = 0.0000 temporarily.',
              'Crucially, |ψ₃⟩ is still a pure coherent superposition, whereas p₃ has permanently lost all initial-state memory.'
            ],
            outputStateLatex:
              'q_3 = p_3 = \\pi = [0.25, 0.25, 0.25, 0.25]^T, \\quad d_{\\text{TV}} = 0.0000',
            probabilityVerificationLatex:
              '4(0.25) = 1.0000, \\quad M_3 \\pi = \\pi',
            traceTokens: [
              { tokenId: 'd28-t3-stat', label: 'Stationary π = ¼·1', latex: 'M_3 \\pi = \\pi', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Entangling Interferometer CNOT₀→₁·((XH) ⊗ H) Concentrates 100% on |11⟩ vs. Frozen Markov π (d_TV = 0.75)',
            gateName: 'U₄ = CNOT₀→₁ · ((XH) ⊗ H)',
            matrixLatex:
              'U_4 = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & 1 & 1 \\end{pmatrix}, \\quad M_4 = \\frac{1}{4}J_4',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\quad p_4 = M_4 p_3, \\quad d_{\\text{TV}}(q_4, p_4) = \\frac{1}{2}\\|q_4 - p_4\\|_1',
            substitutionStepsLatex: [
              '\\psi_{4,00}=\\psi_{4,01}=\\psi_{4,10}=0, \\quad \\psi_{4,11} = \\frac{1}{2}(0.5+0.5+0.5+0.5) = 1.00 \\implies q_4 = [0, 0, 0, 1]^T',
              'p_4 = M_4 \\pi = \\pi = [0.25,\\; 0.25,\\; 0.25,\\; 0.25]^T',
              'd_{\\text{TV}}(q_4, p_4) = \\frac{1}{2}(|0-0.25| + |0-0.25| + |0-0.25| + |1-0.25|) = \\frac{1.50}{2} = 0.7500'
            ],
            arithmeticBreakdown: [
              'Rows 0, 1, 2 of U₄ have two +1 and two −1 entries, cancelling [0.5, 0.5, 0.5, 0.5]ᵀ identically to 0.',
              'Row 3 of U₄ has four +1 entries, focusing 100% of probability onto |11⟩: q₄ = [0, 0, 0, 1]ᵀ.',
              'Classical Markov chain satisfies M₄ π = π: once uniform, no doubly stochastic matrix can ever un-mix p₄!',
              'Total variation distance reaches 0.7500—the maximum possible distance from the 4-state uniform distribution.'
            ],
            outputStateLatex:
              'q_4 = [0, 0, 0, 1]^T \\;\\text{vs.}\\; p_4 = [0.25, 0.25, 0.25, 0.25]^T, \\quad d_{\\text{TV}} = 0.7500',
            probabilityVerificationLatex:
              '\\sum q_4 = \\sum p_4 = 1.0000, \\quad d_{\\text{TV}}(q_4, p_4) = 0.7500',
            traceTokens: [
              { tokenId: 'd28-t3-div', label: 'Max Divergence 0.75', latex: 'd_{\\text{TV}} = 0.7500', role: 'output' },
              { tokenId: 'd28-t3-stat', label: 'Classical Thermal Lock', latex: 'p_4 = \\pi', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'd_{\\text{TV}}(q_m, p_m): 0.0000 \\to 0.5000 \\to 0.0000 \\to 0.7500 \\quad (\\text{Unitary coherence escapes stationary equilibrium } \\pi)'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

I2 = np.eye(2, dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
X = np.array([[0, 1], [1, 0]], dtype=complex)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

layers = [
    ("Layer 1", np.kron(H, I2)),
    ("Layer 2", np.kron(H, I2)),
    ("Layer 3", np.kron(H, H)),
    ("Layer 4", CNOT @ np.kron(X @ H, H)),
]

psi = Statevector([1, 0, 0, 0])
p_markov = np.array([1.0, 0.0, 0.0, 0.0])

for name, U in layers:
    psi = psi.evolve(U)
    q = psi.probabilities()
    M = np.abs(U) ** 2
    p_markov = M @ p_markov
    dtv = 0.5 * np.sum(np.abs(q - p_markov))
    print(f"{name}: q={np.round(q, 2)}, p_Markov={np.round(p_markov, 2)}, d_TV={dtv:.4f}")`,
        expectedOutput: `Layer 1: q=[0.5 0.  0.5 0. ], p_Markov=[0.5 0.  0.5 0. ], d_TV=0.0000
Layer 2: q=[1. 0. 0. 0.], p_Markov=[0.5 0.  0.5 0. ], d_TV=0.5000
Layer 3: q=[0.25 0.25 0.25 0.25], p_Markov=[0.25 0.25 0.25 0.25], d_TV=0.0000
Layer 4: q=[0. 0. 0. 1.], p_Markov=[0.25 0.25 0.25 0.25], d_TV=0.7500`
      },
      useCase: {
        title: 'Diagnosing Decoherence & Mid-Circuit Measurement Collapse',
        libraryMapping: 'qiskit.quantum_info.Operator & qiskit_aer.noise',
        algorithmicRole:
          'Strong dephasing noise converts coherent unitary gates U into unistochastic Markov transitions |U|∘², erasing algorithmic interference; measuring d_TV against the classical Markov prediction verifies true quantum coherence.',
        classicalAnalogy:
          'Shuffling a deck of cards twice (classical Markov chain) never un-shuffles it, whereas coherent quantum waves can reverse dispersion and refocus into a single peak.'
      },
      recap: [
        'A classical Markov chain updates probability vectors via p_{t+1} = M p_t with non-negative column-stochastic M.',
        'Squaring any unitary gate’s entries produces a doubly stochastic matrix M_{ij} = |U_{ij}|² with uniform stationary state π.',
        'Once a doubly stochastic Markov chain reaches π, entropy cannot decrease and p_t stays frozen at π forever.',
        'Coherent quantum circuits preserve phase information in |ψ_3⟩ = |++⟩, allowing Layer 4 to refocus 100% onto |11⟩ (d_TV = 0.75).'
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 1.5708,
        defaultPhi: 3.1416,
        defaultRadius: 1,
        caption: 'Signed quantum amplitudes cancel destructively to escape the uniform Markov stationary limit π = [0.25, 0.25, 0.25, 0.25]ᵀ.'
      }
    },
    {
      id: 'd28-t4',
      dayNumber: 28,
      topicNumber: 4,
      title: 'Classical Random Walks (Prerequisite for Quantum Walk Algorithms)',
      subtitle: 'Spectral gap mixing on the 4-cycle C₄ versus coherent discrete-time coined quantum walks',
      definition: {
        intuition:
          'A classical random walk moves a walker across graph vertices by flipping a random coin at every step, diffusing slowly (distance ∝ √t) until settling into the stationary distribution at a rate governed by the spectral gap Δ = 1 − |λ₂|. A discrete-time quantum walk replaces the classical coin with a unitary coin operator (such as Hadamard) plus a conditional shift—producing ballistic interference and quadratic speedups.',
        formalLatex:
          '\\text{Classical Lazy Walk on } C_4:\\; W_{\\text{cl}} = \\frac{1}{2}I_4 + \\frac{1}{4}(S_+ + S_-), \\qquad \\text{Coined Quantum Walk: } U_{\\text{QW}} = S_{\\text{cond}}(C \\otimes I)',
        keyTerms: [
          {
            term: 'Lazy Random Walk Matrix W_cl',
            traceId: 'd28-t4-walk',
            description: 'Symmetric Markov operator on C₄ that stays put with probability 1/2 and steps ±1 mod 4 with probability 1/4 each, eliminating bipartite periodicity.'
          },
          {
            term: 'Spectral Gap & Mixing Rate',
            traceId: 'd28-t4-gap',
            description: 'Δ = 1 − λ₂ = 0.50 on C₄ causes the classical distance from uniformity to decay geometrically as 2^(−(t+1)).'
          },
          {
            term: 'Coined Quantum Walk Step U_QW',
            traceId: 'd28-t4-qwalk',
            description: 'Unitary step S_cond · (H ⊗ I₂) entangling coin qubit q_A with position qubit q_B to generate non-diffusive coherent state transfer.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Classical random walks underpin randomized algorithms like 2-SAT and Markov Chain Monte Carlo (MCMC), whose hitting times scale with 1/Δ. Szegedy and Ambainis quantum walks quantize these Markov transition matrices into unitary walk operators whose phase eigenvalues scale as √Δ—delivering quadratic speedups for element distinctness, triangle finding, and spatial graph search.',
        quantumDomains: [
          'Quantum Walk Search Algorithms (Ambainis / Szegedy)',
          'Quadratic Speedup in Graph Hitting Times (1/√Δ)',
          'Universal Computation via Quantum Walks',
          'Quantum Metropolis & MCMC Acceleration'
        ],
        coreIdentityLatex:
          '\\|W_{\\text{cl}}^t p_0 - \\pi\\|_{\\text{TV}} = 2^{-(t+1)} \\;\\text{(Diffusive Mixing)} \\quad \\text{vs.} \\quad |\\psi_t\\rangle = U_{\\text{QW}}^t |00\\rangle \\;\\text{(Coherent Ballistic Transfer)}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'p_t = W_{\\text{cl}}^t p_0, \\qquad |\\psi_t\\rangle = U_{\\text{QW}}^t |00\\rangle, \\qquad U_{\\text{QW}} = \\text{CNOT}_{0\\to 1}(H \\otimes I_2)',
        steps: [
          {
            stepNumber: 1,
            title: 'Write 4×4 Classical Lazy Walk Matrix W_cl on the 4-Cycle C₄',
            formulaLatex:
              'W_{\\text{cl}} = \\begin{pmatrix} 0.50 & 0.25 & 0 & 0.25 \\\\ 0.25 & 0.50 & 0.25 & 0 \\\\ 0 & 0.25 & 0.50 & 0.25 \\\\ 0.25 & 0 & 0.25 & 0.50 \\end{pmatrix}',
            explanation:
              'Eigenvalues of this circulant matrix are {1, 0.5, 0.5, 0}, yielding spectral gap Δ = 1 − 0.5 = 0.50.',
            traceIds: ['d28-t4-walk', 'd28-t4-gap']
          },
          {
            stepNumber: 2,
            title: 'Track Classical Mixing Distance ‖p_t − π‖_TV = 2^(−(t+1))',
            formulaLatex:
              'p_t = \\left[\\frac{1}{4}+\\frac{1}{2^{t+1}},\\; \\frac{1}{4},\\; \\frac{1}{4}-\\frac{1}{2^{t+1}},\\; \\frac{1}{4}\\right]^T \\implies d_{\\text{TV}}(p_t, \\pi) = 2^{-(t+1)}',
            explanation:
              'Every classical walk step halves the total variation distance to uniform equilibrium π = [0.25, 0.25, 0.25, 0.25]ᵀ.',
            traceIds: ['d28-t4-gap']
          },
          {
            stepNumber: 3,
            title: 'Construct 4×4 Coined Quantum Walk Step U_QW = CNOT₀→₁ · (H ⊗ I₂)',
            formulaLatex:
              'U_{\\text{QW}} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 1 & 0 & -1 \\\\ 1 & 0 & -1 & 0 \\end{pmatrix}',
            explanation:
              'Qubit q_A acts as the Hadamard quantum coin; conditioned on q_A = 1, the walker shifts position qubit q_B via X.',
            traceIds: ['d28-t4-qwalk']
          },
          {
            stepNumber: 4,
            title: 'Iterate U_QW Four Times to Observe Perfect Coherent Transfer to |01⟩',
            formulaLatex:
              '|00\\rangle \\xrightarrow{U_{\\text{QW}}} |\\Phi^+\\rangle \\xrightarrow{U_{\\text{QW}}} \\frac{1}{2}(|00\\rangle+|01\\rangle-|10\\rangle+|11\\rangle) \\xrightarrow{U_{\\text{QW}}} |+1\\rangle \\xrightarrow{U_{\\text{QW}}} |01\\rangle',
            explanation:
              'Unlike the classical walk which smears out monotonically, the quantum walk coherently transfers 100% of probability to vertex q_B = 1 by Step 3 and focuses completely onto |01⟩ at Step 4.',
            traceIds: ['d28-t4-qwalk']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Step Side-by-Side Evolution: Classical Lazy Walk on C₄ vs. 2-Qubit Coined Quantum Walk',
        scenarioDescription:
          'Starting from localized state p₀ = [1, 0, 0, 0]ᵀ and |ψ₀⟩ = |00⟩, we apply 4 consecutive steps of the 4×4 classical lazy random walk W_cl on C₄ alongside 4 consecutive layers of the 4×4 coined quantum walk operator U_QW = CNOT₀→₁ · (H ⊗ I₂). At every step we verify exact probabilities, classical mixing decay d_TV(p_t, π) = 2^(−(t+1)), and quantum walker position probability P_QW(q_B = 1).',
        initialStateLatex:
          'p_0 = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}, \\qquad |\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd28-t4-val-lazy',
            symbol: 'p_stay, p_step',
            latex: 'p_{\\text{stay}} = 0.50,\\; p_{\\pm 1} = 0.25',
            valueDisplay: '0.50 stay, 0.25 left/right',
            tag: 'User-Defined',
            explanation: 'Classical lazy random walk transition weights on the 4-vertex cycle graph C₄.'
          },
          {
            id: 'd28-t4-val-coin',
            symbol: 'H',
            latex: 'C = H = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}',
            valueDisplay: 'Hadamard Quantum Coin',
            tag: 'Constant',
            explanation: 'Standard balanced unitary coin operator driving the discrete-time quantum walk.'
          },
          {
            id: 'd28-t4-val-gap',
            symbol: 'Δ',
            latex: '\\Delta = 1 - \\lambda_2 = 1 - 0.50 = 0.50',
            valueDisplay: 'Spectral Gap Δ = 0.50',
            tag: 'Formula-Defined',
            explanation: 'Eigenvalue gap of W_cl controlling the exact halving of classical mixing error at every step.'
          },
          {
            id: 'd28-t4-val-mix',
            symbol: 'd_TV(p_t, π)',
            latex: '0.2500 \\to 0.1250 \\to 0.0625 \\to 0.03125',
            valueDisplay: '0.2500 → 0.1250 → 0.0625 → 0.03125',
            tag: 'Formula-Defined',
            explanation: 'Classical total variation distance to uniform stationary distribution π across steps 1–4.'
          },
          {
            id: 'd28-t4-val-qpos',
            symbol: 'P_QW(q_B=1)',
            latex: '0.5000 \\to 0.5000 \\to 1.0000 \\to 1.0000',
            valueDisplay: '0.50 → 0.50 → 1.00 → 1.00',
            tag: 'Formula-Defined',
            explanation: 'Quantum walk probability of hitting target position vertex q_B = 1 (reaching 100% by Step 3!).'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Step 1: Classical Walk Diffuses (d_TV = 0.2500) | Quantum Walk Entangles Coin & Position',
            gateName: 'Step 1: W_cl & U_QW',
            matrixLatex:
              'U_{\\text{QW}} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 1 & 0 & -1 \\\\ 1 & 0 & -1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'p_1 = W_{\\text{cl}} p_0, \\qquad |\\psi_1\\rangle = U_{\\text{QW}} |\\psi_0\\rangle',
            substitutionStepsLatex: [
              'p_1 = [0.5000,\\; 0.2500,\\; 0.0000,\\; 0.2500]^T \\implies d_{\\text{TV}}(p_1, \\pi) = 0.2500',
              '|\\psi_1\\rangle = [1/\\sqrt{2},\\; 0,\\; 0,\\; 1/\\sqrt{2}]^T \\implies q_1 = [0.50, 0, 0, 0.50]^T',
              'P_{\\text{QW}}(q_B=1) = P(01) + P(11) = 0 + 0.50 = 0.5000'
            ],
            arithmeticBreakdown: [
              'Classical: W_cl [1, 0, 0, 0]ᵀ gives column 0 = [0.50, 0.25, 0, 0.25]ᵀ (sum = 1.0000).',
              'Classical TV distance from π = [0.25, 0.25, 0.25, 0.25]ᵀ: ½(|0.50−0.25| + 0 + |0−0.25| + 0) = 0.2500 (dropping from 0.75 at t=0).',
              'Quantum: U_QW |00⟩ = (1/√2)(|00⟩ + |11⟩), entangling coin q_A with position q_B with P_QW(q_B=1) = 0.5000.'
            ],
            outputStateLatex:
              'p_1 = [0.50, 0.25, 0, 0.25]^T\\;(d_{\\text{TV}}=0.2500); \\quad |\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}(|00\\rangle+|11\\rangle)',
            probabilityVerificationLatex:
              '\\sum p_1 = 1.0000, \\quad \\sum q_1 = 1.0000, \\quad P_{\\text{QW}}(q_B=1)=0.5000',
            traceTokens: [
              { tokenId: 'd28-t4-walk', label: 'p₁ = [0.5,0.25,0,0.25]', latex: 'd_{\\text{TV}}(p_1,\\pi)=0.2500', role: 'output' },
              { tokenId: 'd28-t4-qwalk', label: 'Coin-Pos Entangled', latex: '|\\psi_1\\rangle=|\\Phi^+\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Step 2: Classical Walk Reaches Opposite Vertex (d_TV = 0.1250) | Quantum Walk Builds Signed Phase',
            gateName: 'Step 2: W_cl & U_QW',
            matrixLatex:
              'W_{\\text{cl}} = \\begin{pmatrix} 0.50 & 0.25 & 0 & 0.25 \\\\ 0.25 & 0.50 & 0.25 & 0 \\\\ 0 & 0.25 & 0.50 & 0.25 \\\\ 0.25 & 0 & 0.25 & 0.50 \\end{pmatrix}',
            fullFormulaLatex:
              'p_2 = W_{\\text{cl}} p_1, \\qquad |\\psi_2\\rangle = U_{\\text{QW}} |\\psi_1\\rangle',
            substitutionStepsLatex: [
              'p_2 = [0.3750,\\; 0.2500,\\; 0.1250,\\; 0.2500]^T \\implies d_{\\text{TV}}(p_2, \\pi) = 0.1250',
              '|\\psi_2\\rangle = [0.50,\\; 0.50,\\; -0.50,\\; 0.50]^T \\implies q_2 = [0.25, 0.25, 0.25, 0.25]^T',
              'P_{\\text{QW}}(q_B=1) = P(01) + P(11) = 0.25 + 0.25 = 0.5000'
            ],
            arithmeticBreakdown: [
              'Classical: p₂,₀ = 0.5(0.5)+0.25(0.25)+0.25(0.25) = 0.3750; p₂,₂ = 0.25(0.25)+0.25(0.25) = 0.1250; p₂,₁ = p₂,₃ = 0.2500.',
              'Classical TV distance halves exactly: d_TV(p₂, π) = ½(|0.375−0.25| + |0.125−0.25|) = 0.1250.',
              'Quantum: U_QW (1/√2)[1,0,0,1]ᵀ = [0.5, 0.5, −0.5, 0.5]ᵀ—uniform probabilities, but the minus sign on |10⟩ primes Step 3 interference!'
            ],
            outputStateLatex:
              'p_2 = [0.375, 0.25, 0.125, 0.25]^T\\;(d_{\\text{TV}}=0.1250); \\quad |\\psi_2\\rangle = \\frac{1}{2}[1, 1, -1, 1]^T',
            probabilityVerificationLatex:
              '\\sum p_2 = 1.0000, \\quad \\sum q_2 = 1.0000, \\quad d_{\\text{TV}}(p_2,\\pi) = 0.1250',
            traceTokens: [
              { tokenId: 'd28-t4-gap', label: 'd_TV Halves → 0.1250', latex: 'd_{\\text{TV}} = 0.1250', role: 'output' },
              { tokenId: 'd28-t4-qwalk', label: 'Negative Phase on |10⟩', latex: '\\psi_{2,10} = -0.50', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Step 3: Classical Walk Nearly Mixed (d_TV = 0.0625) | Quantum Walk Hits Target q_B = 1 with 100% Certainty!',
            gateName: 'Step 3: W_cl & U_QW',
            matrixLatex:
              'U_{\\text{QW}} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 1 & 0 & -1 \\\\ 1 & 0 & -1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'p_3 = W_{\\text{cl}} p_2, \\qquad |\\psi_3\\rangle = U_{\\text{QW}} |\\psi_2\\rangle',
            substitutionStepsLatex: [
              'p_3 = [0.3125,\\; 0.2500,\\; 0.1875,\\; 0.2500]^T \\implies d_{\\text{TV}}(p_3, \\pi) = 0.0625',
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}[0.5-0.5,\\; 0.5+0.5,\\; 0.5-0.5,\\; 0.5+0.5]^T = [0,\\; 1/\\sqrt{2},\\; 0,\\; 1/\\sqrt{2}]^T',
              'P_{\\text{QW}}(q_B=1) = P(01) + P(11) = 0.50 + 0.50 = 1.0000\\; (\\text{100\\% Target Hit!})'
            ],
            arithmeticBreakdown: [
              'Classical: p₃,₀ = 0.5(0.375)+0.125 = 0.3125; p₃,₂ = 0.125 + 0.5(0.125) = 0.1875; d_TV(p₃, π) = 0.0625.',
              'Quantum: Row 0 cancels (0.5 − 0.5 = 0), Row 2 cancels (0.5 − 0.5 = 0), while Rows 1 & 3 reinforce to 1/√2 each.',
              'Every surviving basis state (|01⟩ and |11⟩) has position qubit q_B = 1: exact 100% hitting probability!'
            ],
            outputStateLatex:
              'p_3 = [0.3125, 0.25, 0.1875, 0.25]^T; \\quad |\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}(|01\\rangle+|11\\rangle)',
            probabilityVerificationLatex:
              '\\sum p_3 = 1.0000, \\quad P_{\\text{QW}}(q_B=1) = 1.0000',
            traceTokens: [
              { tokenId: 'd28-t4-qwalk', label: '100% Hit at q_B = 1', latex: 'P_{\\text{QW}}(q_B=1)=1.0000', role: 'output' },
              { tokenId: 'd28-t4-gap', label: 'd_TV = 0.0625', latex: 'd_{\\text{TV}} = 0.0625', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Step 4: Classical Walk Approaches Uniformity (d_TV = 0.03125) | Quantum Walk Focuses 100% onto |01⟩',
            gateName: 'Step 4: W_cl & U_QW',
            matrixLatex:
              'U_{\\text{QW}} = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 1 & 0 & -1 \\\\ 1 & 0 & -1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'p_4 = W_{\\text{cl}} p_3, \\qquad |\\psi_4\\rangle = U_{\\text{QW}} |\\psi_3\\rangle',
            substitutionStepsLatex: [
              'p_4 = [0.28125,\\; 0.25000,\\; 0.21875,\\; 0.25000]^T \\implies d_{\\text{TV}}(p_4, \\pi) = 0.03125',
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}\\left[0,\\; \\frac{1}{\\sqrt{2}}+\\frac{1}{\\sqrt{2}},\\; \\frac{1}{\\sqrt{2}}-\\frac{1}{\\sqrt{2}},\\; 0\\right]^T = [0,\\; 1,\\; 0,\\; 0]^T',
              'q_4 = [0, 1, 0, 0]^T \\;(\\text{Pure } |01\\rangle \\text{ State Transfer})'
            ],
            arithmeticBreakdown: [
              'Classical: p₄,₀ = 0.5(0.3125)+0.125 = 0.28125; p₄,₂ = 0.125+0.5(0.1875) = 0.21875; d_TV = 0.03125 = 0.25 × 0.5³.',
              'Quantum: Row 1 sums (1/√2 + 1/√2)/√2 = 1.0000; Row 2 cancels (1/√2 − 1/√2)/√2 = 0.',
              'In 4 unitary walk steps, |00⟩ transfers deterministically to |01⟩—demonstrating coherent transport impossible for any classical lazy random walk.'
            ],
            outputStateLatex:
              'p_4 = [0.28125, 0.25, 0.21875, 0.25]^T; \\quad |\\psi_4\\rangle = |01\\rangle',
            probabilityVerificationLatex:
              '\\sum p_4 = 1.0000, \\quad q_4 = [0, 1, 0, 0]^T,\\; P_{\\text{QW}}(01) = 1.0000',
            traceTokens: [
              { tokenId: 'd28-t4-qwalk', label: 'Deterministic |01⟩', latex: '|\\psi_4\\rangle = |01\\rangle', role: 'output' },
              { tokenId: 'd28-t4-gap', label: 'd_TV = 0.03125', latex: 'd_{\\text{TV}} = 0.03125', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\text{Classical } d_{\\text{TV}}(p_t,\\pi): 0.2500 \\to 0.1250 \\to 0.0625 \\to 0.03125; \\qquad \\text{Quantum Walk: } |00\\rangle \\xrightarrow{4\\text{ steps}} |01\\rangle\\; (P=1.0000)'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

W_cl = np.array([
    [0.50, 0.25, 0.00, 0.25],
    [0.25, 0.50, 0.25, 0.00],
    [0.00, 0.25, 0.50, 0.25],
    [0.25, 0.00, 0.25, 0.50],
])
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
I2 = np.eye(2, dtype=complex)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)
U_qw = CNOT @ np.kron(H, I2)

p = np.array([1.0, 0.0, 0.0, 0.0])
pi = np.array([0.25, 0.25, 0.25, 0.25])
psi = Statevector([1, 0, 0, 0])

for step in range(1, 5):
    p = W_cl @ p
    dtv = 0.5 * np.sum(np.abs(p - pi))
    psi = psi.evolve(U_qw)
    q = psi.probabilities()
    p_hit = q[1] + q[3]
    print(f"Step {step}: Classical p={np.round(p, 5)} (d_TV={dtv:.5f}) | QW q={np.round(q, 2)} (P_hit={p_hit:.2f})")`,
        expectedOutput: `Step 1: Classical p=[0.5  0.25 0.   0.25] (d_TV=0.25000) | QW q=[0.5 0.  0.  0.5] (P_hit=0.50)
Step 2: Classical p=[0.375 0.25  0.125 0.25 ] (d_TV=0.12500) | QW q=[0.25 0.25 0.25 0.25] (P_hit=0.50)
Step 3: Classical p=[0.3125 0.25   0.1875 0.25  ] (d_TV=0.06250) | QW q=[0.  0.5 0.  0.5] (P_hit=1.00)
Step 4: Classical p=[0.28125 0.25    0.21875 0.25   ] (d_TV=0.03125) | QW q=[0. 1. 0. 0.] (P_hit=1.00)`
      },
      useCase: {
        title: 'Quantum Walk Spatial Search & Graph Hitting-Time Acceleration',
        libraryMapping: 'qiskit.circuit.QuantumCircuit (coin + shift operators) & networkx',
        algorithmicRole:
          'Classical random walks diffuse at √t and mix in O(1/Δ) steps; coined and Szegedy quantum walks spread ballistically (∝ t) and find marked graph vertices in O(1/√Δ) steps.',
        classicalAnalogy:
          'A classical drunkard wanders randomly around a city block until equally likely to be on any corner, whereas a coherent quantum wave interferes constructively to arrive deterministically at the target corner.'
      },
      recap: [
        'A lazy classical random walk on C₄ has spectral gap Δ = 0.50, halving its TV distance to uniformity every step (0.25 → 0.125 → 0.0625 → 0.03125).',
        'Classical walks lose directional memory and irreversibly converge to stationary distribution π.',
        'A discrete-time quantum walk combines a unitary coin C with a conditional shift S_cond, evolving amplitudes coherently.',
        'Through destructive interference, U_QW = CNOT₀→₁(H ⊗ I₂) achieves 100% target-vertex transfer by Step 3 and focuses onto pure |01⟩ at Step 4.'
      ],
      visualizationConfig: {
        mode: 'euler-roots',
        defaultTheta: 1.5708,
        defaultPhi: 0.7854,
        defaultRadius: 1,
        caption: 'Circulant random-walk eigenvalues {1, 0.5, 0.5, 0} decay exponentially, while unitary quantum-walk eigenvalues lie strictly on the unit circle.'
      }
    }
  ]
};
