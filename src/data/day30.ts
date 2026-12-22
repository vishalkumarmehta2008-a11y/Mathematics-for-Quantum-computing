import { DayModule } from '../types/syllabus';

export const day30Module: DayModule = {
  dayNumber: 30,
  phaseTitle: 'Phase 4: Probability, Statistics & Information Theory (Days 25–31)',
  dayTheme: 'Born Rule, Projective (von Neumann) Measurements, POVMs, Quantum Expectation & Robertson-Schrödinger Uncertainty',
  auditSummaryFromPrevDay:
    'Day 29 Audit Passed (100% Compliant): All 4 classical information theory topics (Shannon Entropy, Joint & Conditional Entropy, Mutual Information & KL Divergence, Source Coding & Noisy Channel Capacity) verified against Page 5 of the syllabus with exact 4-layer 4×4 arithmetic, complete value tags, clickable trace tokens, and verified Qiskit Statevector code.',
  topics: [
    {
      id: 'd30-t1',
      dayNumber: 30,
      topicNumber: 1,
      title: 'The Born Rule & Projective (von Neumann) Measurements',
      subtitle: 'Orthogonal parity projectors Π_k, Born probabilities ⟨ψ|Π_k|ψ⟩, and Lüders subspace collapse',
      definition: {
        intuition:
          'A projective (von Neumann) measurement partitions Hilbert space into mutually orthogonal subspaces using projection operators Π_k. The Born Rule states that outcome k occurs with probability p_k = ⟨ψ|Π_k|ψ⟩ = ‖Π_k|ψ⟩‖², and Lüders’ rule updates the state by projecting |ψ⟩ into subspace k and renormalizing—preserving quantum coherence inside degenerate subspaces.',
        formalLatex:
          '\\Pi_k = \\Pi_k^\\dagger = \\Pi_k^2,\\; \\sum_k \\Pi_k = I, \\qquad p_k = \\langle\\psi|\\Pi_k|\\psi\\rangle, \\qquad |\\psi_k\\rangle = \\frac{\\Pi_k|\\psi\\rangle}{\\sqrt{p_k}}',
        keyTerms: [
          {
            term: 'Orthogonal Projectors Π_k',
            traceId: 'd30-t1-proj',
            description: 'Hermitian idempotent operators (Π_k² = Π_k) obeying orthogonality Π_j Π_k = δ_{jk} Π_k and completeness ∑ Π_k = I.'
          },
          {
            term: 'Born Probability Rule',
            traceId: 'd30-t1-born',
            description: 'Fundamental postulate linking Hilbert-space geometry to measurement frequencies: p_k = ⟨ψ|Π_k|ψ⟩ = ‖Π_k|ψ⟩‖².'
          },
          {
            term: 'Lüders Subspace Collapse',
            traceId: 'd30-t1-luders',
            description: 'For rank-2 projectors like parity Π_even = |00⟩⟨00| + |11⟩⟨11|, measurement projects without destroying superposition between |00⟩ and |11⟩—enabling measurement-based entanglement!'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Projective parity measurements Π_even = (I + Z₀Z₁)/2 and Π_odd = (I − Z₀Z₁)/2 are the exact engine behind stabilizer syndrome extraction in Quantum Error Correction (surface codes) and measurement-based entanglement generation. Because each parity projector has rank 2, measuring Z₀Z₁ extracts 1 bit of error syndrome while keeping logical superpositions intact.',
        quantumDomains: [
          'Quantum Error Correction Stabilizer Syndrome Measurement',
          'Measurement-Based Entanglement Generation',
          'Quantum Zeno Effect & Repeated Projective Collapse',
          'Quantum State Tomography in Pauli Bases'
        ],
        coreIdentityLatex:
          '\\Pi_{\\text{even}} = |00\\rangle\\langle 00| + |11\\rangle\\langle 11| = \\frac{I_4 + Z_0 Z_1}{2}, \\qquad \\Pi_{\\text{odd}} = |01\\rangle\\langle 01| + |10\\rangle\\langle 10| = \\frac{I_4 - Z_0 Z_1}{2}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'p_{\\text{even}} = \\langle\\psi|\\Pi_{\\text{even}}|\\psi\\rangle, \\qquad |\\psi_{\\text{even}}\\rangle = \\frac{\\Pi_{\\text{even}}|\\psi\\rangle}{\\sqrt{p_{\\text{even}}}}, \\qquad p_{\\text{even}} + p_{\\text{odd}} = 1',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Completeness and Idempotence of Rank-2 Parity Projectors',
            formulaLatex:
              '\\Pi_{\\text{even}}^2 = \\Pi_{\\text{even}}, \\quad \\Pi_{\\text{odd}}^2 = \\Pi_{\\text{odd}}, \\quad \\Pi_{\\text{even}}\\Pi_{\\text{odd}} = 0, \\quad \\Pi_{\\text{even}} + \\Pi_{\\text{odd}} = I_4',
            explanation:
              'These four algebraic checks certify {Π_even, Π_odd} as a valid projective von Neumann measurement on ℂ⁴.',
            traceIds: ['d30-t1-proj']
          },
          {
            stepNumber: 2,
            title: 'Apply Π_even to Extract the Projected Unnormalized Vector',
            formulaLatex:
              '\\Pi_{\\text{even}}|\\psi\\rangle = [\\psi_{00},\\; 0,\\; 0,\\; \\psi_{11}]^T',
            explanation:
              'Zeroes out odd-parity amplitudes while preserving the relative amplitude and phase between |00⟩ and |11⟩.',
            traceIds: ['d30-t1-proj', 'd30-t1-luders']
          },
          {
            stepNumber: 3,
            title: 'Evaluate Born Rule Probabilities p_even and p_odd',
            formulaLatex:
              'p_{\\text{even}} = |\\psi_{00}|^2 + |\\psi_{11}|^2, \\qquad p_{\\text{odd}} = |\\psi_{01}|^2 + |\\psi_{10}|^2 = 1 - p_{\\text{even}}',
            explanation:
              'Completeness ∑ Π_k = I₄ guarantees p_even + p_odd = ⟨ψ|I₄|ψ⟩ = 1 for every normalized state.',
            traceIds: ['d30-t1-born']
          },
          {
            stepNumber: 4,
            title: 'Normalize via Lüders’ Rule to Find Post-Measurement State |ψ_even⟩',
            formulaLatex:
              '|\\psi_{\\text{even}}\\rangle = \\frac{\\psi_{00}|00\\rangle + \\psi_{11}|11\\rangle}{\\sqrt{|\\psi_{00}|^2 + |\\psi_{11}|^2}}',
            explanation:
              'When |ψ₀₀| = |ψ₁₁| > 0, projecting a separable product state onto Π_even immediately distills a maximally entangled Bell state!',
            traceIds: ['d30-t1-luders']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Parity Projector Audit: Born Probabilities & Entangling Lüders Collapse',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, we apply four 4×4 unitary layers: U₁ = R_y(θ₁) ⊗ R_y(θ₂) (cos(θ₁/2)=0.8, sin(θ₁/2)=0.6; cos(θ₂/2)=0.6, sin(θ₂/2)=0.8), U₂ = CZ, U₃ = H ⊗ H, and U₄ = CNOT₀→₁. At every layer we evaluate exact Born probabilities p_even, p_odd under the rank-2 parity projectors {Π_even, Π_odd} and compute the exact Lüders post-measurement state |ψ_even⟩—watching separable states collapse into Bell states |Φ⁺⟩ and |Φ⁻⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd30-t1-val-angles',
            symbol: 'θ₁, θ₂',
            latex: '\\theta_1 = 2\\arcsin(0.6), \\quad \\theta_2 = 2\\arccos(0.6)',
            valueDisplay: '(0.8, 0.6) ⊗ (0.6, 0.8)',
            tag: 'User-Defined',
            explanation: 'Complementary single-qubit Y-rotation angles chosen so |ψ₁,₀₀| = |ψ₁,₁₁| = 0.48 exactly.'
          },
          {
            id: 'd30-t1-val-pi',
            symbol: 'Π_even, Π_odd',
            latex: '\\Pi_{\\text{even}}=\\text{diag}(1,0,0,1), \\quad \\Pi_{\\text{odd}}=\\text{diag}(0,1,1,0)',
            valueDisplay: 'Rank-2 parity projectors',
            tag: 'Constant',
            explanation: 'Orthogonal stabilizer projectors onto the +1 and −1 eigenspaces of Z₀Z₁.'
          },
          {
            id: 'd30-t1-val-peven',
            symbol: 'p_even',
            latex: '0.4608 \\to 0.4608 \\to 0.5000 \\to 0.6344',
            valueDisplay: '0.4608 → 0.4608 → 0.5000 → 0.6344',
            tag: 'Formula-Defined',
            explanation: 'Exact Born probability ⟨ψ_m|Π_even|ψ_m⟩ of observing even parity at each layer.'
          },
          {
            id: 'd30-t1-val-collapse',
            symbol: '|ψ_even⟩',
            latex: '|\\Phi^+\\rangle \\to |\\Phi^-\\rangle \\to |\\Phi^-\\rangle \\to 0.6278|00\\rangle+0.7784|11\\rangle',
            valueDisplay: '|Φ⁺⟩ → |Φ⁻⟩ → |Φ⁻⟩ → biased Bell',
            tag: 'Formula-Defined',
            explanation: 'Normalized Lüders post-measurement state conditioned on observing even parity.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Separable Product State R_y(θ₁) ⊗ R_y(θ₂): Even-Parity Projection Creates Bell State |Φ⁺⟩!',
            gateName: 'U₁ = R_y(θ₁) ⊗ R_y(θ₂)',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 0.48 & -0.64 & -0.36 & 0.48 \\\\ 0.64 & 0.48 & -0.48 & -0.36 \\\\ 0.36 & -0.48 & 0.48 & -0.64 \\\\ 0.48 & 0.36 & 0.64 & 0.48 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\quad p_{\\text{even}} = \\langle\\psi_1|\\Pi_{\\text{even}}|\\psi_1\\rangle, \\quad |\\psi_{1,\\text{even}}\\rangle = \\frac{\\Pi_{\\text{even}}|\\psi_1\\rangle}{\\sqrt{p_{\\text{even}}}}',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [0.48,\\; 0.64,\\; 0.36,\\; 0.48]^T \\implies \\Pi_{\\text{even}}|\\psi_1\\rangle = [0.48,\\; 0,\\; 0,\\; 0.48]^T',
              'p_{\\text{even},1} = 0.48^2 + 0.48^2 = 0.2304 + 0.2304 = 0.4608, \\quad p_{\\text{odd},1} = 0.5392',
              '|\\psi_{1,\\text{even}}\\rangle = \\frac{[0.48, 0, 0, 0.48]^T}{0.48\\sqrt{2}} = \\frac{1}{\\sqrt{2}}(|00\\rangle + |11\\rangle) = |\\Phi^+\\rangle'
            ],
            arithmeticBreakdown: [
              'Multiply U₁ by |00⟩: [0.48, 0.64, 0.36, 0.48]ᵀ (check norm: 0.2304 + 0.4096 + 0.1296 + 0.2304 = 1.0000).',
              'Born probability of even parity: p_even = 0.4608; odd parity: 0.4096 + 0.1296 = 0.5392.',
              'Dividing [0.48, 0, 0, 0.48]ᵀ by √0.4608 = 0.48√2 cancels 0.48 identically, distilling the maximally entangled Bell state |Φ⁺⟩ from an unentangled product state!'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.48, 0.64, 0.36, 0.48]^T, \\quad |\\psi_{1,\\text{even}}\\rangle = |\\Phi^+\\rangle',
            probabilityVerificationLatex:
              '0.4608 + 0.5392 = 1.0000, \\quad \\|\\Pi_{\\text{even}}|\\psi_1\\rangle\\|^2 = 0.4608',
            traceTokens: [
              { tokenId: 'd30-t1-born', label: 'p_even = 0.4608', latex: 'p_{\\text{even}} = 0.4608', role: 'intermediate' },
              { tokenId: 'd30-t1-luders', label: 'Collapse → |Φ⁺⟩', latex: '|\\psi_{1,\\text{even}}\\rangle = |\\Phi^+\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Controlled-Z Gate CZ Preserves Born Probabilities While Flipping Collapse State to |Φ⁻⟩',
            gateName: 'U₂ = CZ',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\quad p_{\\text{even}} = \\langle\\psi_2|\\Pi_{\\text{even}}|\\psi_2\\rangle, \\quad |\\psi_{2,\\text{even}}\\rangle = \\frac{\\Pi_{\\text{even}}|\\psi_2\\rangle}{\\sqrt{p_{\\text{even}}}}',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = [0.48,\\; 0.64,\\; 0.36,\\; -0.48]^T \\implies \\Pi_{\\text{even}}|\\psi_2\\rangle = [0.48,\\; 0,\\; 0,\\; -0.48]^T',
              'p_{\\text{even},2} = 0.48^2 + (-0.48)^2 = 0.4608, \\quad p_{\\text{odd},2} = 0.5392',
              '|\\psi_{2,\\text{even}}\\rangle = \\frac{[0.48, 0, 0, -0.48]^T}{0.48\\sqrt{2}} = \\frac{1}{\\sqrt{2}}(|00\\rangle - |11\\rangle) = |\\Phi^-\\rangle'
            ],
            arithmeticBreakdown: [
              'CZ flips only the sign of |11⟩, leaving all four Born probabilities unchanged (p_even = 0.4608, p_odd = 0.5392).',
              'However, Lüders collapse preserves the internal relative phase, yielding |Φ⁻⟩ (strictly orthogonal to Layer 1’s |Φ⁺⟩!).'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.48, 0.64, 0.36, -0.48]^T, \\quad |\\psi_{2,\\text{even}}\\rangle = |\\Phi^-\\rangle',
            probabilityVerificationLatex:
              '0.4608 + 0.5392 = 1.0000, \\quad \\langle\\Phi^+|\\Phi^-\\rangle = 0',
            traceTokens: [
              { tokenId: 'd30-t1-luders', label: 'Phase-Sensitive |Φ⁻⟩', latex: '|\\psi_{2,\\text{even}}\\rangle = |\\Phi^-\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Hadamard Layer H ⊗ H Balances Parity Exactly (p_even = 0.5000, p_odd = 0.5000)',
            gateName: 'U₃ = H ⊗ H',
            matrixLatex:
              'U_3 = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\quad p_{\\text{even}} = \\langle\\psi_3|\\Pi_{\\text{even}}|\\psi_3\\rangle, \\quad |\\psi_{3,\\text{even}}\\rangle = \\frac{\\Pi_{\\text{even}}|\\psi_3\\rangle}{\\sqrt{p_{\\text{even}}}}',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\frac{1}{2}[1.00,\\; 0.68,\\; 1.24,\\; -1.00]^T = [0.50,\\; 0.34,\\; 0.62,\\; -0.50]^T',
              'p_{\\text{even},3} = 0.50^2 + (-0.50)^2 = 0.5000, \\quad p_{\\text{odd},3} = 0.34^2 + 0.62^2 = 0.1156 + 0.3844 = 0.5000',
              '|\\psi_{3,\\text{even}}\\rangle = \\frac{[0.50, 0, 0, -0.50]^T}{\\sqrt{0.50}} = \\frac{1}{\\sqrt{2}}(|00\\rangle - |11\\rangle) = |\\Phi^-\\rangle'
            ],
            arithmeticBreakdown: [
              'Row 0: (0.48 + 0.64 + 0.36 − 0.48)/2 = 0.50; Row 1: (0.48 − 0.64 + 0.36 + 0.48)/2 = 0.34.',
              'Row 2: (0.48 + 0.64 − 0.36 + 0.48)/2 = 0.62; Row 3: (0.48 − 0.64 − 0.36 − 0.48)/2 = −0.50.',
              'Check probabilities: 0.2500 + 0.1156 + 0.3844 + 0.2500 = 1.0000; exact 50/50 split between even and odd parity!',
              'Even projection still yields exact Bell state |Φ⁻⟩.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.50, 0.34, 0.62, -0.50]^T, \\quad p_{\\text{even}}=0.5000,\\; |\\psi_{3,\\text{even}}\\rangle=|\\Phi^-\\rangle',
            probabilityVerificationLatex:
              '0.5000 + 0.5000 = 1.0000',
            traceTokens: [
              { tokenId: 'd30-t1-born', label: 'Exact 50/50 Parity', latex: 'p_{\\text{even}}=p_{\\text{odd}}=0.50', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Entangler CNOT₀→₁ Shifts Parity Bias to p_even = 0.6344 & Biased Bell Collapse',
            gateName: 'U₄ = CNOT₀→₁',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\quad p_{\\text{even}} = \\langle\\psi_4|\\Pi_{\\text{even}}|\\psi_4\\rangle, \\quad |\\psi_{4,\\text{even}}\\rangle = \\frac{\\Pi_{\\text{even}}|\\psi_4\\rangle}{\\sqrt{p_{\\text{even}}}}',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = [0.50,\\; 0.34,\\; -0.50,\\; 0.62]^T \\implies \\Pi_{\\text{even}}|\\psi_4\\rangle = [0.50,\\; 0,\\; 0,\\; 0.62]^T',
              'p_{\\text{even},4} = 0.2500 + 0.3844 = 0.6344, \\quad p_{\\text{odd},4} = 0.1156 + 0.2500 = 0.3656',
              '|\\psi_{4,\\text{even}}\\rangle = \\frac{[0.50, 0, 0, 0.62]^T}{\\sqrt{0.6344}} = [0.6278,\\; 0,\\; 0,\\; 0.7784]^T'
            ],
            arithmeticBreakdown: [
              'CNOT swaps |10⟩ (0.62) and |11⟩ (−0.50), moving the larger 0.62 amplitude into the even-parity subspace.',
              'Born probabilities update to p_even = 0.6344 and p_odd = 0.3656 (sum = 1.0000).',
              'Normalization factor √0.6344 ≈ 0.796492 gives |ψ₄,even⟩ = 0.6278|00⟩ + 0.7784|11⟩ (check: 0.6278² + 0.7784² = 1.0000).'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.50, 0.34, -0.50, 0.62]^T, \\quad |\\psi_{4,\\text{even}}\\rangle = 0.6278|00\\rangle + 0.7784|11\\rangle',
            probabilityVerificationLatex:
              '0.6344 + 0.3656 = 1.0000, \\quad 0.6278^2 + 0.7784^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd30-t1-born', label: 'p_even = 0.6344', latex: 'p_{\\text{even}} = 0.6344', role: 'output' },
              { tokenId: 'd30-t1-luders', label: 'Biased Entangled State', latex: '0.6278|00\\rangle+0.7784|11\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'p_{\\text{even}}: 0.4608 \\to 0.4608 \\to 0.5000 \\to 0.6344; \\qquad |\\psi_{\\text{even}}\\rangle: |\\Phi^+\\rangle \\to |\\Phi^-\\rangle \\to |\\Phi^-\\rangle \\to 0.6278|00\\rangle+0.7784|11\\rangle'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

Ry = lambda t: np.array([[np.cos(t/2), -np.sin(t/2)], [np.sin(t/2), np.cos(t/2)]], dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CZ = np.diag([1, 1, 1, -1]).astype(complex)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

Pi_even = np.diag([1, 0, 0, 1]).astype(complex)
Pi_odd  = np.diag([0, 1, 1, 0]).astype(complex)

t1, t2 = 2 * np.arcsin(0.6), 2 * np.arccos(0.6)
layers = [
    ("Layer 1 (Ry⊗Ry)", np.kron(Ry(t1), Ry(t2))),
    ("Layer 2 (CZ)",    CZ),
    ("Layer 3 (H⊗H)",   np.kron(H, H)),
    ("Layer 4 (CNOT)",  CNOT),
]

psi = Statevector([1, 0, 0, 0])
for name, U in layers:
    psi = psi.evolve(U)
    v = psi.data
    proj = Pi_even @ v
    p_even = float(np.real(np.vdot(v, proj)))
    p_odd  = float(np.real(np.vdot(v, Pi_odd @ v)))
    post = proj / np.sqrt(p_even)
    print(f"{name}: p_even={p_even:.4f}, p_odd={p_odd:.4f}, |psi_even>={np.round(post.real, 4)}")`,
        expectedOutput: `Layer 1 (Ry⊗Ry): p_even=0.4608, p_odd=0.5392, |psi_even>=[0.7071 0.     0.     0.7071]
Layer 2 (CZ): p_even=0.4608, p_odd=0.5392, |psi_even>=[ 0.7071  0.      0.     -0.7071]
Layer 3 (H⊗H): p_even=0.5000, p_odd=0.5000, |psi_even>=[ 0.7071  0.      0.     -0.7071]
Layer 4 (CNOT): p_even=0.6344, p_odd=0.3656, |psi_even>=[0.6278 0.     0.     0.7784]`
      },
      useCase: {
        title: 'Stabilizer Parity Measurement in Surface-Code Quantum Error Correction',
        libraryMapping: 'qiskit.circuit.QuantumCircuit.measure & stim.Circuit',
        algorithmicRole:
          'Measuring Z₀Z₁ via an ancilla implements {Π_even, Π_odd} directly, detecting single-qubit bit-flip errors while keeping logical encoded superpositions alive via Lüders’ rule.',
        classicalAnalogy:
          'Checking whether the sum of two hidden dice is even or odd reveals 1 bit of parity without peeking at the individual faces.'
      },
      recap: [
        'Projective measurements satisfy Π_k = Π_k† = Π_k², Π_j Π_k = δ_{jk} Π_k, and completeness ∑ Π_k = I.',
        'The Born Rule gives exact outcome probabilities p_k = ⟨ψ|Π_k|ψ⟩ = ‖Π_k|ψ⟩‖².',
        'Lüders’ rule |ψ_k⟩ = Π_k|ψ⟩ / √p_k preserves internal superpositions and phases inside degenerate eigenspaces.',
        'Measuring rank-2 parity on a separable product state can projectively create maximally entangled Bell states |Φ±⟩.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 1,
        caption: 'Projective parity measurements collapse multi-qubit amplitudes onto orthogonal subspaces while preserving relative phase.'
      }
    },
    {
      id: 'd30-t2',
      dayNumber: 30,
      topicNumber: 2,
      title: 'Positive Operator-Valued Measures (POVM) Formalism',
      subtitle: 'Generalized non-projective measurements {E_m ≥ 0, ∑ E_m = I} and the symmetric trine POVM',
      definition: {
        intuition:
          'Projective measurements on a single qubit can have at most 2 orthogonal outcomes. Positive Operator-Valued Measures (POVMs) generalize quantum measurement to ANY set of positive semi-definite operators {E_m} summing to the identity—allowing more outcomes than the Hilbert-space dimension (such as 3 symmetric trine outcomes on 1 qubit) and enabling optimal discrimination of non-orthogonal quantum states.',
        formalLatex:
          'E_m \\succeq 0,\\quad \\sum_{m=1}^M E_m = I, \\qquad P(m) = \\langle\\psi|E_m|\\psi\\rangle = \\text{Tr}(\\rho E_m), \\qquad E_m^2 \\neq E_m \\text{ (in general)}',
        keyTerms: [
          {
            term: 'POVM Effect Operators E_m',
            traceId: 'd30-t2-effect',
            description: 'Positive semi-definite Hermitian matrices (E_m = M_m† M_m ≥ 0) satisfying completeness ∑ E_m = I; need not be orthogonal or idempotent.'
          },
          {
            term: 'Symmetric Trine POVM',
            traceId: 'd30-t2-trine',
            description: 'Three non-projective qubit effects F_m = (2/3)|φ_m⟩⟨φ_m| spaced 120° apart in the XZ plane, obeying F_m² = (2/3)F_m ≠ F_m and F₁+F₂+F₃ = I₂.'
          },
          {
            term: 'Naimark Dilation Theorem',
            traceId: 'd30-t2-naimark',
            description: 'Every M-outcome POVM on system A can be physically implemented as a standard projective measurement on A coupled to an ancilla register B.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Because non-orthogonal states (like |0⟩ and |+⟩ in BB84) cannot be perfectly separated by any projective measurement, POVMs are mathematically required for Unambiguous State Discrimination (USD), minimum-error Helstrom detection, informationally complete quantum tomography (SIC-POVMs), and classical shadow protocols.',
        quantumDomains: [
          'Unambiguous State Discrimination (Ivanovic–Dieks–Peres)',
          'Informationally Complete Tomography (SIC-POVMs)',
          'Quantum Cryptography Eavesdropping & Key Bounds',
          'Naimark Ancilla-Assisted Generalized Measurements'
        ],
        coreIdentityLatex:
          'E_m = F_m \\otimes I_2 = \\frac{2}{3}|\\phi_m\\rangle\\langle\\phi_m| \\otimes I_2, \\qquad E_1 + E_2 + E_3 = I_4, \\qquad E_m^2 = \\frac{2}{3} E_m \\neq E_m'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'P(m) = \\langle\\psi|E_m|\\psi\\rangle = \\text{Tr}(\\rho_A F_m), \\qquad \\sum_{m=1}^3 P(m) = 1',
        steps: [
          {
            stepNumber: 1,
            title: 'Define the Three 120° Symmetric Trine States |φ_m⟩',
            formulaLatex:
              '|\\phi_1\\rangle = |0\\rangle, \\qquad |\\phi_2\\rangle = -\\frac{1}{2}|0\\rangle + \\frac{\\sqrt{3}}{2}|1\\rangle, \\qquad |\\phi_3\\rangle = -\\frac{1}{2}|0\\rangle - \\frac{\\sqrt{3}}{2}|1\\rangle',
            explanation:
              'These three unit vectors form an equilateral triangle on the XZ great circle of the Bloch sphere.',
            traceIds: ['d30-t2-trine']
          },
          {
            stepNumber: 2,
            title: 'Verify POVM Axioms (Positivity, Completeness, Non-Projectivity)',
            formulaLatex:
              'F_m = \\frac{2}{3}|\\phi_m\\rangle\\langle\\phi_m| \\succeq 0, \\quad F_1 + F_2 + F_3 = I_2, \\quad F_m^2 = \\frac{2}{3}F_m \\neq F_m',
            explanation:
              'Lifting to 2 qubits via E_m = F_m ⊗ I₂ produces three 4×4 positive semi-definite operators summing to I₄.',
            traceIds: ['d30-t2-effect', 'd30-t2-trine']
          },
          {
            stepNumber: 3,
            title: 'Compute Generalized Born Probabilities P(m) = ⟨ψ|E_m|ψ⟩',
            formulaLatex:
              'P(m) = \\langle\\psi|(F_m \\otimes I_2)|\\psi\\rangle = \\text{Tr}(\\rho_A F_m)',
            explanation:
              'When q_A aligns with |φ_m⟩, outcome m peaks at 2/3 = 0.6667 while the other two share 1/6 = 0.1667 each.',
            traceIds: ['d30-t2-effect']
          },
          {
            stepNumber: 4,
            title: 'Observe Entanglement Flattening P(m) to Exact Uniform [1/3, 1/3, 1/3]',
            formulaLatex:
              '\\rho_A = \\frac{1}{2}I_2 \\implies P(m) = \\frac{1}{2}\\text{Tr}(F_m) = \\frac{1}{3} \\quad (m = 1, 2, 3)',
            explanation:
              'Maximally entangling q_A with q_B renders all three trine outcomes equally likely—realizable via Naimark dilation.',
            traceIds: ['d30-t2-naimark']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer 2-Qubit Symmetric Trine POVM: Steering the 3-Outcome Peak & Entanglement Uniformity',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, we probe the 2-qubit register with the 3-outcome non-projective 4×4 trine POVM {E₁, E₂, E₃} = {F_m ⊗ I₂} across four unitary layers: U₁ = I₂ ⊗ H, U₂ = R_y(2π/3) ⊗ I₂, U₃ = Z ⊗ I₂, and U₄ = CZ · CNOT₁→₀. We watch the 2/3 probability peak rotate cleanly across outcomes m = 1 → 3 → 2 before maximal entanglement drives P(1) = P(2) = P(3) = 1/3.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd30-t2-val-rot',
            symbol: '2π/3',
            latex: '\\theta = \\frac{2\\pi}{3}\\text{ rad} \\implies \\cos\\frac{\\pi}{3}=\\frac{1}{2},\\; \\sin\\frac{\\pi}{3}=\\frac{\\sqrt{3}}{2}',
            valueDisplay: '120° Y-rotation',
            tag: 'User-Defined',
            explanation: 'Rotation angle aligning qubit q_A directly with the trine state −|φ₃⟩.'
          },
          {
            id: 'd30-t2-val-weight',
            symbol: '2/3',
            latex: 'F_m = \\frac{2}{3}|\\phi_m\\rangle\\langle\\phi_m|, \\qquad \\text{Tr}(F_m) = \\frac{2}{3}',
            valueDisplay: 'Trine weight 2/3',
            tag: 'Constant',
            explanation: 'Normalization constant ensuring the 3 symmetric rank-1 qubit effects sum to I₂.'
          },
          {
            id: 'd30-t2-val-pm',
            symbol: '[P(1), P(2), P(3)]',
            latex: '[\\tfrac{2}{3},\\tfrac{1}{6},\\tfrac{1}{6}] \\to [\\tfrac{1}{6},\\tfrac{1}{6},\\tfrac{2}{3}] \\to [\\tfrac{1}{6},\\tfrac{2}{3},\\tfrac{1}{6}] \\to [\\tfrac{1}{3},\\tfrac{1}{3},\\tfrac{1}{3}]',
            valueDisplay: 'Peak 1 → Peak 3 → Peak 2 → Uniform 1/3',
            tag: 'Formula-Defined',
            explanation: 'Exact 3-outcome POVM probability vectors computed at each layer via ⟨ψ|E_m|ψ⟩.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'State |0+⟩ Aligns with Trine Arm 1: P = [0.6667, 0.1667, 0.1667]',
            gateName: 'U₁ = I₂ ⊗ H',
            matrixLatex:
              'E_1 = F_1 \\otimes I_2 = \\frac{2}{3}\\text{diag}(1, 1, 0, 0), \\qquad U_1 = I_2 \\otimes H',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\qquad P(m) = \\langle\\psi_1|E_m|\\psi_1\\rangle, \\qquad \\sum_{m=1}^3 P(m) = 1',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [1/\\sqrt{2},\\; 1/\\sqrt{2},\\; 0,\\; 0]^T \\implies \\rho_{A,1} = |0\\rangle\\langle 0|',
              'P(1) = \\frac{2}{3}|\\langle 0|0\\rangle|^2 = \\frac{2}{3} = 0.6667',
              'P(2) = P(3) = \\frac{2}{3}\\left|-\\frac{1}{2}\\right|^2 = \\frac{1}{6} = 0.1667'
            ],
            arithmeticBreakdown: [
              '⟨ψ₁|E₁|ψ₁⟩ = (2/3)(0.5 + 0.5) = 2/3 ≈ 0.6667.',
              '⟨ψ₁|E₂|ψ₁⟩ = (1/6)(0.5 + 0.5) = 1/6 ≈ 0.1667; identically P(3) = 1/6.',
              'Total probability: 2/3 + 1/6 + 1/6 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = |0+\\rangle, \\quad P = [0.6667,\\; 0.1667,\\; 0.1667]',
            probabilityVerificationLatex:
              '\\frac{2}{3} + \\frac{1}{6} + \\frac{1}{6} = 1.0000',
            traceTokens: [
              { tokenId: 'd30-t2-trine', label: 'Peak m = 1 (2/3)', latex: 'P(1) = 0.6667', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: '120° Rotation R_y(2π/3) ⊗ I₂ Aligns with Trine Arm 3: P = [0.1667, 0.1667, 0.6667]',
            gateName: 'U₂ = R_y(2π/3) ⊗ I₂',
            matrixLatex:
              'U_2 = \\frac{1}{2}\\begin{pmatrix} 1 & 0 & -\\sqrt{3} & 0 \\\\ 0 & 1 & 0 & -\\sqrt{3} \\\\ \\sqrt{3} & 0 & 1 & 0 \\\\ 0 & \\sqrt{3} & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\qquad P(m) = \\langle\\psi_2|E_m|\\psi_2\\rangle',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\frac{1}{2\\sqrt{2}}[1,\\; 1,\\; \\sqrt{3},\\; \\sqrt{3}]^T = (-|\\phi_3\\rangle) \\otimes |+\\rangle',
              'P(1) = \\frac{2}{3}(1/4) = \\frac{1}{6}, \\quad P(2) = \\frac{2}{3}(-1/4 + 3/4)^2 = \\frac{1}{6}',
              'P(3) = \\frac{2}{3}(-1/4 - 3/4)^2 = \\frac{2}{3}(-1)^2 = \\frac{2}{3} = 0.6667'
            ],
            arithmeticBreakdown: [
              'q_A rotates to (1/2)|0⟩ + (√3/2)|1⟩ = −|φ₃⟩ (exact global-phase match with trine arm 3!).',
              'Overlap squared with |φ₃⟩ is 1, giving P(3) = 2/3 = 0.6667.',
              'Overlaps squared with |φ₁⟩ and |φ₂⟩ are both 1/4, giving P(1) = P(2) = 1/6 = 0.1667.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = (-|\\phi_3\\rangle)\\otimes |+\\rangle, \\quad P = [0.1667,\\; 0.1667,\\; 0.6667]',
            probabilityVerificationLatex:
              '\\frac{1}{6} + \\frac{1}{6} + \\frac{2}{3} = 1.0000',
            traceTokens: [
              { tokenId: 'd30-t2-trine', label: 'Peak m = 3 (2/3)', latex: 'P(3) = 0.6667', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Phase Reflection Z ⊗ I₂ Aligns with Trine Arm 2: P = [0.1667, 0.6667, 0.1667]',
            gateName: 'U₃ = Z ⊗ I₂',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\qquad P(m) = \\langle\\psi_3|E_m|\\psi_3\\rangle',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\frac{1}{2\\sqrt{2}}[1,\\; 1,\\; -\\sqrt{3},\\; -\\sqrt{3}]^T = (-|\\phi_2\\rangle) \\otimes |+\\rangle',
              'P(1) = \\frac{1}{6} = 0.1667, \\quad P(2) = \\frac{2}{3} = 0.6667, \\quad P(3) = \\frac{1}{6} = 0.1667'
            ],
            arithmeticBreakdown: [
              'Z flips the sign of |1⟩, mapping (1/2)|0⟩ + (√3/2)|1⟩ → (1/2)|0⟩ − (√3/2)|1⟩ = −|φ₂⟩.',
              'Outcome m = 2 now peaks at P(2) = 2/3 = 0.6667, while m = 1 and m = 3 take 1/6 each.',
              'Sum = 1/6 + 2/3 + 1/6 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = (-|\\phi_2\\rangle)\\otimes |+\\rangle, \\quad P = [0.1667,\\; 0.6667,\\; 0.1667]',
            probabilityVerificationLatex:
              '\\frac{1}{6} + \\frac{2}{3} + \\frac{1}{6} = 1.0000',
            traceTokens: [
              { tokenId: 'd30-t2-trine', label: 'Peak m = 2 (2/3)', latex: 'P(2) = 0.6667', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Entangling Layer CZ·CNOT₁→₀ Maximally Mixes ρ_A = ½ I₂ → Exact Uniform POVM [1/3, 1/3, 1/3]',
            gateName: 'U₄ = CZ · CNOT₁→₀',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & -1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\qquad \\rho_{A,4} = \\text{Tr}_B(|\\psi_4\\rangle\\langle\\psi_4|) = \\frac{1}{2}I_2, \\qquad P(m) = \\text{Tr}(\\rho_{A,4} F_m)',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\frac{1}{2\\sqrt{2}}[1,\\; -\\sqrt{3},\\; -\\sqrt{3},\\; -1]^T',
              '\\rho_{A,00} = \\frac{1+3}{8} = \\frac{1}{2}, \\quad \\rho_{A,11} = \\frac{3+1}{8} = \\frac{1}{2}, \\quad \\rho_{A,01} = \\frac{-\\sqrt{3}+\\sqrt{3}}{8} = 0',
              'P(1) = P(2) = P(3) = \\frac{1}{2}\\text{Tr}(F_m) = \\frac{1}{2}\\cdot\\frac{2}{3} = \\frac{1}{3} = 0.3333'
            ],
            arithmeticBreakdown: [
              'Multiply U₄ by (1/(2√2))[1, 1, −√3, −√3]ᵀ: Row 0 = 1, Row 1 = −√3, Row 2 = −√3, Row 3 = −1 (all over 2√2).',
              'Partial trace over q_B cancels off-diagonal coherence (−√3/8 + √3/8 = 0), yielding maximally mixed ρ_A = ½ I₂.',
              'Evaluating ⟨ψ₄|E_m|ψ₄⟩ gives exact 1/3 = 0.3333 for all three non-orthogonal trine outcomes (sum = 1.0000).'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{2\\sqrt{2}}[1, -\\sqrt{3}, -\\sqrt{3}, -1]^T, \\quad P = [0.3333,\\; 0.3333,\\; 0.3333]',
            probabilityVerificationLatex:
              '\\frac{1}{3} + \\frac{1}{3} + \\frac{1}{3} = 1.0000, \\quad E_m^2 = \\frac{2}{3}E_m \\neq E_m',
            traceTokens: [
              { tokenId: 'd30-t2-effect', label: 'Uniform [1/3, 1/3, 1/3]', latex: 'P(m)=1/3', role: 'output' },
              { tokenId: 'd30-t2-naimark', label: 'ρ_A = ½ I₂', latex: '\\rho_{A,4} = \\frac{1}{2}I_2', role: 'intermediate' }
            ]
          }
        ],
        finalSummaryLatex:
          'P_{\\text{trine}}: [\\tfrac{2}{3},\\tfrac{1}{6},\\tfrac{1}{6}] \\to [\\tfrac{1}{6},\\tfrac{1}{6},\\tfrac{2}{3}] \\to [\\tfrac{1}{6},\\tfrac{2}{3},\\tfrac{1}{6}] \\to [\\tfrac{1}{3},\\tfrac{1}{3},\\tfrac{1}{3}]'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

I2 = np.eye(2, dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
Z = np.array([[1, 0], [0, -1]], dtype=complex)
Ry = lambda t: np.array([[np.cos(t/2), -np.sin(t/2)], [np.sin(t/2), np.cos(t/2)]], dtype=complex)
CZ_CNOT10 = np.array([[1,0,0,0],[0,0,0,1],[0,0,1,0],[0,-1,0,0]], dtype=complex)

# Symmetric Trine POVM on q_A lifted to 2 qubits (E_m = F_m ⊗ I2)
phis = [
    np.array([1.0, 0.0]),
    np.array([-0.5,  np.sqrt(3)/2]),
    np.array([-0.5, -np.sqrt(3)/2]),
]
E_povm = [(2/3) * np.kron(np.outer(p, p.conj()), I2) for p in phis]
assert np.allclose(sum(E_povm), np.eye(4))  # Completeness check

layers = [
    ("Layer 1 (I⊗H)",        np.kron(I2, H)),
    ("Layer 2 (Ry(2pi/3)⊗I)", np.kron(Ry(2*np.pi/3), I2)),
    ("Layer 3 (Z⊗I)",        np.kron(Z, I2)),
    ("Layer 4 (CZ·CNOT1→0)", CZ_CNOT10),
]

psi = Statevector([1, 0, 0, 0])
for name, U in layers:
    psi = psi.evolve(U)
    v = psi.data
    probs = [float(np.real(np.vdot(v, E @ v))) for E in E_povm]
    print(f"{name}: Trine POVM P = [{probs[0]:.4f}, {probs[1]:.4f}, {probs[2]:.4f}] (sum={sum(probs):.4f})")`,
        expectedOutput: `Layer 1 (I⊗H): Trine POVM P = [0.6667, 0.1667, 0.1667] (sum=1.0000)
Layer 2 (Ry(2pi/3)⊗I): Trine POVM P = [0.1667, 0.1667, 0.6667] (sum=1.0000)
Layer 3 (Z⊗I): Trine POVM P = [0.1667, 0.6667, 0.1667] (sum=1.0000)
Layer 4 (CZ·CNOT1→0): Trine POVM P = [0.3333, 0.3333, 0.3333] (sum=1.0000)`
      },
      useCase: {
        title: 'Optimal Non-Orthogonal State Discrimination & Informationally Complete Tomography',
        libraryMapping: 'qiskit_addon_utils / povm_toolbox (Qiskit POVM Sampler)',
        algorithmicRole:
          'Modern quantum chemistry and hardware tomography use randomized or symmetric informationally complete POVMs (SIC-POVMs) implemented via Naimark ancillas to estimate many non-commuting observables from a single measurement setting.',
        classicalAnalogy:
          'Using three color-tinted camera filters spaced 120° apart on the color wheel (RGB) instead of just two black-and-white filters to identify any color in a single snapshot.'
      },
      recap: [
        'A POVM is any collection of positive semi-definite operators {E_m ≥ 0} summing to the identity ∑ E_m = I.',
        'Unlike projective measurements, POVM elements need not satisfy E_m² = E_m or orthogonality E_j E_k = 0.',
        'The symmetric trine POVM yields 3 outcomes on a 2-level qubit, peaking at 2/3 when aligned with arm |φ_m⟩ and flattening to [1/3, 1/3, 1/3] when maximally entangled.',
        'By Naimark’s dilation theorem, every POVM can be realized physically via a unitary coupling to an ancilla followed by a standard projective measurement.'
      ],
      visualizationConfig: {
        mode: 'euler-roots',
        defaultTheta: 2.0944,
        defaultPhi: 0.0,
        defaultRadius: 1,
        caption: 'The three trine POVM states form a 120° symmetric equilateral triad (cube roots of unity geometry) in the Bloch XZ plane.'
      }
    },
    {
      id: 'd30-t3',
      dayNumber: 30,
      topicNumber: 3,
      title: 'Quantum Expectation ⟨ψ|A|ψ⟩ & Observable Standard Deviation ΔA',
      subtitle: 'Evaluating non-diagonal Hermitian observables A = X⊗X + Z⊗Z and zero-variance eigenstates',
      definition: {
        intuition:
          'For any Hermitian observable A, the quantum expectation value ⟨A⟩ = ⟨ψ|A|ψ⟩ is the weighted average of its eigenvalues over infinitely many measurements. The observable standard deviation ΔA = √(⟨A²⟩ − ⟨A⟩²) quantifies intrinsic quantum indeterminacy—vanishing (ΔA = 0) if and only if |ψ⟩ is an exact eigenstate of A.',
        formalLatex:
          '\\langle A \\rangle = \\langle\\psi|A|\\psi\\rangle = \\sum_k \\lambda_k |\\langle a_k|\\psi\\rangle|^2, \\qquad \\Delta A = \\sqrt{\\langle\\psi|A^2|\\psi\\rangle - \\langle\\psi|A|\\psi\\rangle^2} = \\|(A - \\langle A\\rangle I)|\\psi\\rangle\\|',
        keyTerms: [
          {
            term: 'Quantum Expectation ⟨ψ|A|ψ⟩',
            traceId: 'd30-t3-exp',
            description: 'Always real for Hermitian A = A†; equals the Rayleigh quotient of A in normalized state |ψ⟩.'
          },
          {
            term: 'Observable Standard Deviation ΔA',
            traceId: 'd30-t3-std',
            description: 'Intrinsic quantum spread √(⟨A²⟩ − ⟨A⟩²); equals the Euclidean norm of the centered vector (A − ⟨A⟩I)|ψ⟩.'
          },
          {
            term: 'Zero-Uncertainty Eigenstate Criterion',
            traceId: 'd30-t3-eig',
            description: 'ΔA = 0 if and only if A|ψ⟩ = λ|ψ⟩; every measurement then returns the exact eigenvalue λ deterministically.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Molecular Hamiltonians and spin-lattice models are sums of non-diagonal Pauli terms like A = X⊗X + Z⊗Z. Computing ⟨ψ|A|ψ⟩ defines the variational energy surface of VQE, while ΔA measures how close a trial ansatz is to a true physical eigenstate—driving variance-VQE algorithms that minimize ΔA² toward 0.',
        quantumDomains: [
          'VQE Energy Expectation & Variance Minimization',
          'Bell-State Stabilizer Witnessing (X⊗X + Z⊗Z)',
          'Quantum Metrology & Fisher Information Bounds',
          'Eigenstate Verification Without Full Tomography'
        ],
        coreIdentityLatex:
          'A = X\\otimes X + Z\\otimes Z \\implies A^2 = 2(I_4 - Y\\otimes Y), \\qquad A|\\Phi^+\\rangle = +2|\\Phi^+\\rangle \\iff \\Delta A = 0'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\langle A \\rangle = \\langle\\psi|A|\\psi\\rangle, \\qquad \\langle A^2 \\rangle = \\|A|\\psi\\rangle\\|^2, \\qquad \\Delta A = \\sqrt{\\langle A^2 \\rangle - \\langle A \\rangle^2}',
        steps: [
          {
            stepNumber: 1,
            title: 'Assemble Non-Diagonal Hermitian Matrix A = X ⊗ X + Z ⊗ Z',
            formulaLatex:
              'A = \\begin{pmatrix} 1 & 0 & 0 & 1 \\\\ 0 & -1 & 1 & 0 \\\\ 0 & 1 & -1 & 0 \\\\ 1 & 0 & 0 & 1 \\end{pmatrix}, \\qquad \\text{Spec}(A) = \\{+2, 0, 0, -2\\}',
            explanation:
              'Notice A is non-diagonal in the computational basis because X ⊗ X couples |00⟩ ↔ |11⟩ and |01⟩ ↔ |10⟩.',
            traceIds: ['d30-t3-exp']
          },
          {
            stepNumber: 2,
            title: 'Compute Action Vector |φ⟩ = A|ψ⟩ Directly',
            formulaLatex:
              '|\\phi\\rangle = A|\\psi\\rangle = [\\psi_{00}+\\psi_{11},\\; -\\psi_{01}+\\psi_{10},\\; \\psi_{01}-\\psi_{10},\\; \\psi_{00}+\\psi_{11}]^T',
            explanation:
              'One matrix-vector multiply yields both ⟨A⟩ = ⟨ψ|φ⟩ and ⟨A²⟩ = ⟨φ|φ⟩ = ‖|φ⟩‖² cleanly (since A† = A)!',
            traceIds: ['d30-t3-exp', 'd30-t3-std']
          },
          {
            stepNumber: 3,
            title: 'Compute Quantum Standard Deviation ΔA = √(‖A|ψ⟩‖² − ⟨A⟩²)',
            formulaLatex:
              '\\Delta A = \\sqrt{\\langle\\phi|\\phi\\rangle - (\\langle\\psi|\\phi\\rangle)^2}',
            explanation:
              'By Cauchy-Schwarz, ⟨φ|φ⟩ ≥ |⟨ψ|φ⟩|², guaranteeing ΔA ≥ 0 with equality iff |φ⟩ is a scalar multiple of |ψ⟩.',
            traceIds: ['d30-t3-std', 'd30-t3-eig']
          },
          {
            stepNumber: 4,
            title: 'Verify Eigenstate Collapse ΔA = 0 at Bell State |Φ⁺⟩',
            formulaLatex:
              'A|\\Phi^+\\rangle = +2|\\Phi^+\\rangle \\implies \\langle A\\rangle = +2,\\; \\langle A^2\\rangle = 4,\\; \\Delta A = \\sqrt{4-4} = 0',
            explanation:
              'Even though |Φ⁺⟩ is maximally entangled in the Z basis, it has ZERO uncertainty with respect to A = X⊗X + Z⊗Z.',
            traceIds: ['d30-t3-eig']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Non-Diagonal Observable A = X⊗X + Z⊗Z: Tracking ⟨A⟩, ⟨A²⟩ & Exact ΔA Through an Eigenstate',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, we evaluate the non-diagonal Hermitian observable A = X⊗X + Z⊗Z across four 4×4 unitary layers: U₁ = H ⊗ I₂, U₂ = CNOT₀→₁, U₃ = R_y(θ₁) ⊗ I₂ (cos=0.8, sin=0.6), and U₄ = S ⊗ I₂. We compute |φ_m⟩ = A|ψ_m⟩, ⟨A⟩, ⟨A²⟩, and ΔA at every layer—hitting the exact zero-variance eigenstate |Φ⁺⟩ (ΔA = 0) at Layer 2 and exact ΔA = 1.9200 at Layer 3.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd30-t3-val-theta',
            symbol: 'θ₁',
            latex: '\\theta_1 = 2\\arcsin(0.6) \\approx 1.287002\\text{ rad}',
            valueDisplay: 'cos(θ₁/2)=0.8, sin(θ₁/2)=0.6',
            tag: 'User-Defined',
            explanation: 'Rotation angle perturbing the Bell eigenstate |Φ⁺⟩ into a state with exact rational standard deviation ΔA₃ = 1.9200.'
          },
          {
            id: 'd30-t3-val-A',
            symbol: 'A',
            latex: 'A = X\\otimes X + Z\\otimes Z',
            valueDisplay: 'Eigenvalues {+2, 0, 0, −2}',
            tag: 'Constant',
            explanation: 'Non-diagonal 2-qubit Bell-stabilizer observable whose +2 eigenstate is |Φ⁺⟩.'
          },
          {
            id: 'd30-t3-val-exp',
            symbol: '⟨A⟩_m',
            latex: '0.0000 \\to +2.0000 \\to +0.5600 \\to +0.2800',
            valueDisplay: '0.00 → +2.00 → +0.56 → +0.28',
            tag: 'Formula-Defined',
            explanation: 'Exact real expectation value ⟨ψ_m|A|ψ_m⟩ at each of the four circuit layers.'
          },
          {
            id: 'd30-t3-val-std',
            symbol: 'ΔA_m',
            latex: '1.4142 \\to 0.0000 \\to 1.9200 \\to 1.3862',
            valueDisplay: '1.4142 → 0.0000 → 1.9200 → 1.3862',
            tag: 'Formula-Defined',
            explanation: 'Exact observable standard deviation √(⟨A²⟩ − ⟨A⟩²) verifying ΔA = 0 at the Layer 2 eigenstate.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Superposition H ⊗ I₂ Yields Zero Mean ⟨A⟩₁ = 0 and Spread ΔA₁ = √2 ≈ 1.4142',
            gateName: 'U₁ = H ⊗ I₂',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\quad \\langle A\\rangle_1 = \\langle\\psi_1|A|\\psi_1\\rangle, \\quad \\Delta A_1 = \\sqrt{\\|A|\\psi_1\\rangle\\|^2 - \\langle A\\rangle_1^2}',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}[1,\\; 0,\\; 1,\\; 0]^T \\implies A|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}[1,\\; 1,\\; -1,\\; 1]^T',
              '\\langle A\\rangle_1 = \\frac{1}{2}(1\\cdot 1 + 0 + 1\\cdot(-1) + 0) = 0.0000',
              '\\langle A^2\\rangle_1 = \\frac{1}{2}(1+1+1+1) = 2.0000 \\implies \\Delta A_1 = \\sqrt{2.0000} = 1.4142'
            ],
            arithmeticBreakdown: [
              'Multiply A by (1/√2)[1, 0, 1, 0]ᵀ: Row 0 = 1/√2, Row 1 = 1/√2, Row 2 = −1/√2, Row 3 = 1/√2.',
              'Inner product ⟨ψ₁|A|ψ₁⟩ = (1/2)(1 − 1) = 0.0000.',
              'Squared norm ‖A|ψ₁⟩‖² = (1/2)(1 + 1 + 1 + 1) = 2.0000 → ΔA₁ = √2 ≈ 1.4142.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = |+0\\rangle, \\quad \\langle A\\rangle_1 = 0.0000,\\; \\Delta A_1 = 1.4142',
            probabilityVerificationLatex:
              '\\langle A^2\\rangle_1 - \\langle A\\rangle_1^2 = 2.0000 - 0 = 2.0000',
            traceTokens: [
              { tokenId: 'd30-t3-exp', label: '⟨A⟩₁ = 0.0000', latex: '\\langle A\\rangle_1=0', role: 'intermediate' },
              { tokenId: 'd30-t3-std', label: 'ΔA₁ = 1.4142', latex: '\\Delta A_1 = \\sqrt{2}', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Bell Entangler CNOT₀→₁ Enters Exact Eigenstate |Φ⁺⟩ (⟨A⟩₂ = +2.0000, ΔA₂ = 0.0000!)',
            gateName: 'U₂ = CNOT₀→₁',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\quad \\langle A\\rangle_2 = \\langle\\psi_2|A|\\psi_2\\rangle, \\quad \\Delta A_2 = \\sqrt{\\|A|\\psi_2\\rangle\\|^2 - \\langle A\\rangle_2^2}',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}[1,\\; 0,\\; 0,\\; 1]^T \\implies A|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}[2,\\; 0,\\; 0,\\; 2]^T = +2|\\psi_2\\rangle',
              '\\langle A\\rangle_2 = +2.0000, \\qquad \\langle A^2\\rangle_2 = \\frac{1}{2}(4 + 4) = 4.0000',
              '\\Delta A_2 = \\sqrt{4.0000 - 2.0000^2} = 0.0000\\; (\\text{Exact Eigenstate!})'
            ],
            arithmeticBreakdown: [
              'A|Φ⁺⟩ = (X⊗X)|Φ⁺⟩ + (Z⊗Z)|Φ⁺⟩ = |Φ⁺⟩ + |Φ⁺⟩ = +2|Φ⁺⟩.',
              'Expectation hits the maximum eigenvalue +2.0000 and ⟨A²⟩ = 4.0000.',
              'Variance 4.0000 − 4.0000 = 0 → exact ΔA₂ = 0.0000 (zero quantum uncertainty!).'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = |\\Phi^+\\rangle, \\quad \\langle A\\rangle_2 = +2.0000,\\; \\Delta A_2 = 0.0000',
            probabilityVerificationLatex:
              '\\langle A^2\\rangle_2 - \\langle A\\rangle_2^2 = 4.0000 - 4.0000 = 0.0000',
            traceTokens: [
              { tokenId: 'd30-t3-eig', label: 'Eigenstate ΔA₂ = 0', latex: '\\Delta A_2 = 0.0000', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Local Perturbation R_y(θ₁) ⊗ I₂ Mixes |Φ⁺⟩ and |Ψ⁻⟩ → Exact ΔA₃ = 1.9200!',
            gateName: 'U₃ = R_y(θ₁) ⊗ I₂',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\quad \\langle A\\rangle_3 = \\langle\\psi_3|A|\\psi_3\\rangle, \\quad \\Delta A_3 = \\sqrt{\\|A|\\psi_3\\rangle\\|^2 - \\langle A\\rangle_3^2}',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}[0.8,\\; -0.6,\\; 0.6,\\; 0.8]^T \\implies A|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}[1.6,\\; 1.2,\\; -1.2,\\; 1.6]^T',
              '\\langle A\\rangle_3 = \\frac{1}{2}(1.28 - 0.72 - 0.72 + 1.28) = \\frac{1.12}{2} = +0.5600',
              '\\langle A^2\\rangle_3 = \\frac{1}{2}(2.56 + 1.44 + 1.44 + 2.56) = 4.0000 \\implies \\Delta A_3 = \\sqrt{4.0000 - 0.3136} = \\sqrt{3.6864} = 1.9200'
            ],
            arithmeticBreakdown: [
              'Multiply U₃ by (1/√2)[1, 0, 0, 1]ᵀ: [0.8, −0.6, 0.6, 0.8]ᵀ / √2 = 0.8|Φ⁺⟩ − 0.6|Ψ⁻⟩!',
              'Notice |ψ₃⟩ is a superposition of the +2 eigenstate (prob 0.64) and −2 eigenstate (prob 0.36): ⟨A⟩ = 0.64(+2) + 0.36(−2) = +0.5600!',
              'Second moment ⟨A²⟩ = 0.64(4) + 0.36(4) = 4.0000; variance = 4.0000 − 0.56² = 3.6864.',
              'Exact square root: √3.6864 = 1.9200 (since 1.92² = 3.6864)!'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = 0.8|\\Phi^+\\rangle - 0.6|\\Psi^-\\rangle, \\quad \\langle A\\rangle_3 = +0.5600,\\; \\Delta A_3 = 1.9200',
            probabilityVerificationLatex:
              '0.64 + 0.36 = 1.0000, \\quad \\Delta A_3 = \\sqrt{3.6864} = 1.9200',
            traceTokens: [
              { tokenId: 'd30-t3-exp', label: '⟨A⟩₃ = +0.5600', latex: '\\langle A\\rangle_3=+0.56', role: 'intermediate' },
              { tokenId: 'd30-t3-std', label: 'Exact ΔA₃ = 1.9200', latex: '\\Delta A_3 = 1.9200', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Complex Phase Gate S ⊗ I₂ Halves Expectation to +0.2800 & Spread to ΔA₄ = 1.3862',
            gateName: 'U₄ = S ⊗ I₂',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\quad \\langle A\\rangle_4 = \\langle\\psi_4|A|\\psi_4\\rangle, \\quad \\Delta A_4 = \\sqrt{\\|A|\\psi_4\\rangle\\|^2 - \\langle A\\rangle_4^2}',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}[0.8,\\; -0.6,\\; 0.6i,\\; 0.8i]^T \\implies A|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}[0.8+0.8i,\\; 0.6+0.6i,\\; -0.6-0.6i,\\; 0.8+0.8i]^T',
              '\\langle A\\rangle_4 = \\frac{1}{2}[0.64 - 0.36 - 0.36 + 0.64 + (0.64-0.36+0.36-0.64)i] = +0.2800',
              '\\langle A^2\\rangle_4 = \\frac{1}{2}(1.28 + 0.72 + 0.72 + 1.28) = 2.0000 \\implies \\Delta A_4 = \\sqrt{2.0000 - 0.0784} = \\sqrt{1.9216} = 1.3862'
            ],
            arithmeticBreakdown: [
              'S ⊗ I₂ multiplies rows 2 & 3 by i; imaginary parts cancel identically in ⟨ψ₄|A|ψ₄⟩, confirming ⟨A⟩ is strictly real (+0.2800).',
              'Because S maps X → Y, ⟨X⊗X⟩ vanishes while ⟨Z⊗Z⟩ = +0.2800 survives, halving ⟨A⟩ from +0.56 to +0.28.',
              'Second moment drops from 4.0000 to 2.0000; ΔA₄ = √(2.0000 − 0.0784) = √1.9216 ≈ 1.3862.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}[0.8, -0.6, 0.6i, 0.8i]^T, \\quad \\langle A\\rangle_4 = +0.2800,\\; \\Delta A_4 = 1.3862',
            probabilityVerificationLatex:
              '\\text{Im}(\\langle A\\rangle_4) = 0, \\quad \\Delta A_4 = \\sqrt{1.9216} = 1.3862',
            traceTokens: [
              { tokenId: 'd30-t3-exp', label: 'Real ⟨A⟩₄ = +0.28', latex: '\\langle A\\rangle_4 = +0.2800', role: 'output' },
              { tokenId: 'd30-t3-std', label: 'ΔA₄ = 1.3862', latex: '\\Delta A_4 = 1.3862', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\langle A\\rangle: 0.00 \\to +2.00 \\to +0.56 \\to +0.28; \\qquad \\Delta A: 1.4142 \\to 0.0000\\text{ (Eigenstate)} \\to 1.9200 \\to 1.3862'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
S = np.array([[1, 0], [0, 1j]], dtype=complex)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)
t1 = 2 * np.arcsin(0.6)
Ry1 = np.array([[np.cos(t1/2), -np.sin(t1/2)], [np.sin(t1/2), np.cos(t1/2)]], dtype=complex)

A = np.kron(X, X) + np.kron(Z, Z)
layers = [
    ("Layer 1 (H⊗I)",   np.kron(H, I2)),
    ("Layer 2 (CNOT)",  CNOT),
    ("Layer 3 (Ry⊗I)",  np.kron(Ry1, I2)),
    ("Layer 4 (S⊗I)",   np.kron(S, I2)),
]

psi = Statevector([1, 0, 0, 0])
for name, U in layers:
    psi = psi.evolve(U)
    v = psi.data
    Av = A @ v
    exp_a = float(np.real(np.vdot(v, Av)))
    exp_a2 = float(np.real(np.vdot(Av, Av)))
    delta_a = np.sqrt(max(0.0, exp_a2 - exp_a**2))
    print(f"{name}: <A>={exp_a:+.4f}, <A^2>={exp_a2:.4f}, DeltaA={delta_a:.4f}")`,
        expectedOutput: `Layer 1 (H⊗I): <A>=+0.0000, <A^2>=2.0000, DeltaA=1.4142
Layer 2 (CNOT): <A>=+2.0000, <A^2>=4.0000, DeltaA=0.0000
Layer 3 (Ry⊗I): <A>=+0.5600, <A^2>=4.0000, DeltaA=1.9200
Layer 4 (S⊗I): <A>=+0.2800, <A^2>=2.0000, DeltaA=1.3862`
      },
      useCase: {
        title: 'Eigenstate Certification & Variance-Minimization VQE (Var-VQE)',
        libraryMapping: 'qiskit.quantum_info.SparsePauliOp & qiskit_ibm_runtime.EstimatorV2',
        algorithmicRole:
          'Measuring ⟨H²⟩ − ⟨H⟩² certifies whether a variational quantum circuit has converged to a true molecular eigenstate (ΔH → 0) without knowing the exact ground-state energy beforehand.',
        classicalAnalogy:
          'Expectation value is the bullseye center of an archer’s arrows; standard deviation ΔA is the tightest radius of the arrow cluster, shrinking to 0 only for an exact eigenstate.'
      },
      recap: [
        'For any Hermitian observable A = A†, ⟨ψ|A|ψ⟩ is strictly real even when |ψ⟩ contains complex phases.',
        'Computing |φ⟩ = A|ψ⟩ directly gives both ⟨A⟩ = ⟨ψ|φ⟩ and ⟨A²⟩ = ‖|φ⟩‖² in one matrix multiply.',
        'Observable standard deviation ΔA = √(⟨A²⟩ − ⟨A⟩²) vanishes if and only if |ψ⟩ is an eigenstate of A.',
        'Entangled Bell state |Φ⁺⟩ is an exact +2 eigenstate of A = X⊗X + Z⊗Z with ΔA = 0.0000.'
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 1.287,
        defaultPhi: 1.5708,
        defaultRadius: 1,
        caption: 'Applying S ⊗ I₂ introduces complex i-phases that cancel in ⟨A⟩ yet halve ⟨A²⟩ from 4.0 to 2.0.'
      }
    },
    {
      id: 'd30-t4',
      dayNumber: 30,
      topicNumber: 4,
      title: 'Robertson-Schrödinger Generalized Uncertainty Relation',
      subtitle: 'Tightening Heisenberg-Robertson with quantum covariance and proving saturation on pure vs. entangled states',
      definition: {
        intuition:
          'The famous Heisenberg-Robertson relation ΔA·ΔB ≥ ½|⟨[A, B]⟩| only captures the non-commuting commutator term, so it can be strictly loose whenever two observables also have quantum covariance. The stronger Robertson-Schrödinger uncertainty relation adds the symmetrized anticommutator covariance term—achieving exact equality on every pure single-qubit state while remaining strictly loose on entangled subsystems.',
        formalLatex:
          '(\\Delta A)^2 (\\Delta B)^2 \\ge \\underbrace{\\left(\\frac{1}{2}\\langle\\{A,B\\}\\rangle - \\langle A\\rangle\\langle B\\rangle\\right)^2}_{\\text{Quantum Covariance}^2} + \\underbrace{\\left(\\frac{1}{2i}\\langle[A,B]\\rangle\\right)^2}_{\\text{Heisenberg-Robertson Term}}',
        keyTerms: [
          {
            term: 'Heisenberg-Robertson Bound',
            traceId: 'd30-t4-rob',
            description: 'Lower bound (½|⟨[A, B]⟩|)² driven purely by operator non-commutativity [A, B] ≠ 0.'
          },
          {
            term: 'Schrödinger Covariance Term',
            traceId: 'd30-t4-cov',
            description: 'Symmetrized quantum covariance ½⟨{A, B}⟩ − ⟨A⟩⟨B⟩ squared; closes the gap when ⟨A⟩ ≠ 0 and ⟨B⟩ ≠ 0 simultaneously.'
          },
          {
            term: 'Bloch-Ball Purity Equivalence',
            traceId: 'd30-t4-bloch',
            description: 'For A = X⊗I₂ and B = Y⊗I₂, Robertson-Schrödinger simplifies algebraically to ⟨X₀⟩² + ⟨Y₀⟩² + ⟨Z₀⟩² ≤ 1—exact equality iff q_A is pure!'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'The Robertson-Schrödinger inequality is the geometric foundation of squeezed quantum states, quantum metrology (Cramér-Rao sensitivity limits), continuous-variable entanglement criteria (Simon–Duan separability), and quantum cryptography security proofs where an eavesdropper’s knowledge of X forces unavoidable disturbance in Y and Z.',
        quantumDomains: [
          'Squeezed Light & Quantum Metrology (LIGO)',
          'Entanglement Detection via Uncertainty Violation',
          'QKD Security & Complementarity Trade-offs',
          'Exact Bloch-Sphere Purity Geometry'
        ],
        coreIdentityLatex:
          'A = X\\otimes I_2,\\; B = Y\\otimes I_2 \\implies [A,B]=2i(Z\\otimes I_2),\\; \\{A,B\\}=0 \\implies (1-\\langle X_0\\rangle^2)(1-\\langle Y_0\\rangle^2) \\ge \\langle X_0\\rangle^2\\langle Y_0\\rangle^2 + \\langle Z_0\\rangle^2'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '(\\Delta X_0)^2(\\Delta Y_0)^2 \\ge (-\\langle X_0\\rangle\\langle Y_0\\rangle)^2 + \\langle Z_0\\rangle^2 \\iff \\langle X_0\\rangle^2 + \\langle Y_0\\rangle^2 + \\langle Z_0\\rangle^2 \\le 1',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluate Commutator [A, B] and Anticommutator {A, B}',
            formulaLatex:
              '[X\\otimes I_2,\\; Y\\otimes I_2] = 2i(Z\\otimes I_2), \\qquad \\{X\\otimes I_2,\\; Y\\otimes I_2\\} = 0',
            explanation:
              'Because Pauli X and Y anticommute, ½⟨{A, B}⟩ = 0 identically and (1/(2i))⟨[A, B]⟩ = ⟨Z₀⟩.',
            traceIds: ['d30-t4-rob', 'd30-t4-cov']
          },
          {
            stepNumber: 2,
            title: 'Compute Variances (ΔA)² and (ΔB)² Using A² = B² = I₄',
            formulaLatex:
              '(\\Delta A)^2 = 1 - \\langle X_0\\rangle^2, \\qquad (\\Delta B)^2 = 1 - \\langle Y_0\\rangle^2',
            explanation:
              'Every involutory Pauli observable has unit second moment, making variance algebra immediate.',
            traceIds: ['d30-t4-bloch']
          },
          {
            stepNumber: 3,
            title: 'Compare Robertson-Only Bound vs. Full Robertson-Schrödinger Bound',
            formulaLatex:
              '\\text{Rob} = \\langle Z_0\\rangle^2, \\qquad \\text{RS} = \\langle X_0\\rangle^2\\langle Y_0\\rangle^2 + \\langle Z_0\\rangle^2',
            explanation:
              'When an azimuthal phase gate R_z(φ₂) makes both ⟨X₀⟩ and ⟨Y₀⟩ nonzero, Robertson alone misses the +⟨X₀⟩²⟨Y₀⟩² term, whereas Robertson-Schrödinger achieves exact equality!',
            traceIds: ['d30-t4-rob', 'd30-t4-cov']
          },
          {
            stepNumber: 4,
            title: 'Verify Strict Inequality Under Entanglement (‖r_A‖² < 1)',
            formulaLatex:
              '\\text{LHS} - \\text{RS} = 1 - (\\langle X_0\\rangle^2 + \\langle Y_0\\rangle^2 + \\langle Z_0\\rangle^2) = 1 - \\|\\vec{r}_A\\|^2 = 2(1 - \\text{Tr}(\\rho_A^2)) \\ge 0',
            explanation:
              'The exact Robertson-Schrödinger slack equals 2(1 − purity): zero for pure separable states, strictly positive for entangled states!',
            traceIds: ['d30-t4-bloch']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Robertson-Schrödinger Audit for A = X⊗I₂, B = Y⊗I₂: Exact Saturation vs. Entanglement Slack',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, we test both Heisenberg-Robertson and full Robertson-Schrödinger inequalities for A = X⊗I₂ and B = Y⊗I₂ across four 4×4 unitary layers: U₁ = R_y(θ₁) ⊗ I₂ (cos=0.8, sin=0.6), U₂ = R_z(φ₂) ⊗ I₂ (e^(±iφ₂/2) = (2±i)/√5, cos φ₂ = 0.6, sin φ₂ = 0.8), U₃ = CNOT₀→₁, and U₄ = H ⊗ I₂. Every single term is computed to exact precision, demonstrating (1) dual saturation, (2) Schrödinger tightness where Robertson fails to saturate, (3) entanglement slack, and (4) nonzero uncertainty even at ⟨[A,B]⟩ = 0.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd30-t4-val-angles',
            symbol: 'θ₁, φ₂',
            latex: '\\theta_1 = 2\\arcsin(0.6), \\qquad \\phi_2 = \\arccos(0.6) \\implies e^{\\pm i\\phi_2/2} = \\frac{2 \\pm i}{\\sqrt{5}}',
            valueDisplay: 'θ₁ = 1.2870 rad, φ₂ = 0.9273 rad',
            tag: 'User-Defined',
            explanation: 'Polar and azimuthal angles chosen from the (3,4,5) Pythagorean triple so all Bloch coordinates (0.576, 0.768, 0.280) are exact terminating decimals.'
          },
          {
            id: 'd30-t4-val-comm',
            symbol: '[A, B], {A, B}',
            latex: '[X_0, Y_0] = 2i Z_0, \\qquad \\{X_0, Y_0\\} = 0',
            valueDisplay: '2iZ₀ & 0',
            tag: 'Constant',
            explanation: 'Canonical Pauli algebra identities linking uncertainty directly to the Bloch vector of qubit q_A.'
          },
          {
            id: 'd30-t4-val-lhs',
            symbol: '(ΔA)²(ΔB)²',
            latex: '0.0784 \\to 0.2741 \\to 1.0000 \\to 0.9216',
            valueDisplay: '0.0784 → 0.2741 → 1.0000 → 0.9216',
            tag: 'Formula-Defined',
            explanation: 'Exact variance product LHS across the four layers.'
          },
          {
            id: 'd30-t4-val-rs',
            symbol: 'RS Bound',
            latex: '0.0784\\text{ (tight)} \\to 0.2741\\text{ (tight)} \\to 0.0784\\text{ (slack)} \\to 0.0000\\text{ (slack)}',
            valueDisplay: '0.0784 → 0.2741 → 0.0784 → 0.0000',
            tag: 'Formula-Defined',
            explanation: 'Full Robertson-Schrödinger RHS = ⟨X₀⟩²⟨Y₀⟩² + ⟨Z₀⟩², revealing exact saturation on pure states and positive slack on entangled states.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Real XZ State R_y(θ₁) ⊗ I₂: Both Robertson & Schrödinger Saturate (0.0784 = 0.0784)',
            gateName: 'U₁ = R_y(θ₁) ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              '(\\Delta A)^2(\\Delta B)^2 \\ge \\langle X_0\\rangle^2\\langle Y_0\\rangle^2 + \\langle Z_0\\rangle^2',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [0.8, 0, 0.6, 0]^T \\implies \\langle X_0\\rangle = 0.96,\\; \\langle Y_0\\rangle = 0,\\; \\langle Z_0\\rangle = 0.28',
              '(\\Delta A)^2 = 1 - 0.96^2 = 0.0784, \\quad (\\Delta B)^2 = 1 - 0 = 1.0000 \\implies \\text{LHS} = 0.0784',
              '\\text{Cov}^2 = 0, \\quad \\text{Rob} = 0.28^2 = 0.0784 \\implies \\text{LHS } 0.0784 = \\text{RS } 0.0784\\; (\\text{Exact!})'
            ],
            arithmeticBreakdown: [
              'Real amplitudes give ⟨X₀⟩ = 2(0.8)(0.6) = 0.96, ⟨Y₀⟩ = 0, ⟨Z₀⟩ = 0.64 − 0.36 = 0.28.',
              'LHS = (1 − 0.9216)(1) = 0.0784; Robertson term = 0.28² = 0.0784; Cov² = 0.',
              'Because ⟨Y₀⟩ = 0, both Heisenberg-Robertson and Robertson-Schrödinger saturate identically at 0.0784.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.8, 0, 0.6, 0]^T, \\quad 0.0784 = 0 + 0.0784',
            probabilityVerificationLatex:
              '0.96^2 + 0^2 + 0.28^2 = 1.0000, \\quad \\text{Slack} = 0.0000',
            traceTokens: [
              { tokenId: 'd30-t4-rob', label: 'Rob = 0.0784 (Tight)', latex: '\\langle Z_0\\rangle^2 = 0.0784', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Azimuthal Phase R_z(φ₂) ⊗ I₂: Schrödinger Cov² (+0.1957) Closes the Gap Where Robertson Is Loose!',
            gateName: 'U₂ = R_z(φ₂) ⊗ I₂',
            matrixLatex:
              'U_2 = \\frac{1}{\\sqrt{5}}\\text{diag}(2-i,\\; 2-i,\\; 2+i,\\; 2+i)',
            fullFormulaLatex:
              '(\\Delta A)^2(\\Delta B)^2 \\ge \\langle X_0\\rangle^2\\langle Y_0\\rangle^2 + \\langle Z_0\\rangle^2',
            substitutionStepsLatex: [
              '\\langle X_0\\rangle = 0.96(0.6) = 0.576, \\quad \\langle Y_0\\rangle = 0.96(0.8) = 0.768, \\quad \\langle Z_0\\rangle = 0.280',
              '(\\Delta A)^2(\\Delta B)^2 = (1 - 0.576^2)(1 - 0.768^2) = 0.668224 \\times 0.410176 = 0.274089',
              '\\text{Rob} = 0.078400\\text{ (Loose!)}; \\quad \\text{Cov}^2 = (0.576\\times 0.768)^2 = 0.195689 \\implies \\text{RS} = 0.274089 = \\text{LHS!}'
            ],
            arithmeticBreakdown: [
              'Relative phase e^(iφ₂) = (2+i)²/5 = 0.6 + 0.8i rotates the XY Bloch projection to (0.576, 0.768).',
              'LHS variance product rises to 0.668224 × 0.410176 = 0.274089.',
              'Heisenberg-Robertson alone predicts only ≥ 0.0784 (missing 71% of the variance product!).',
              'Adding Schrödinger covariance squared (0.442368)² = 0.195689 yields 0.195689 + 0.078400 = 0.274089—EXACT equality!'
            ],
            outputStateLatex:
              '\\vec{r}_A = (0.576, 0.768, 0.280), \\quad \\text{LHS } 0.2741 = \\text{Cov}^2\\; 0.1957 + \\text{Rob } 0.0784',
            probabilityVerificationLatex:
              '0.576^2 + 0.768^2 + 0.280^2 = 1.0000, \\quad \\text{RS Slack} = 0.0000',
            traceTokens: [
              { tokenId: 'd30-t4-cov', label: 'Cov² = +0.1957 Closes Gap', latex: '(\\langle X_0\\rangle\\langle Y_0\\rangle)^2 = 0.1957', role: 'output' },
              { tokenId: 'd30-t4-bloch', label: 'Exact RS Equality', latex: '0.2741 = 0.2741', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Entangler CNOT₀→₁ Creates Positive Slack (LHS 1.0000 > RS 0.0784) via Subsystem Mixedness',
            gateName: 'U₃ = CNOT₀→₁',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '(\\Delta A)^2(\\Delta B)^2 - \\text{RS} = 1 - \\|\\vec{r}_A\\|^2 = 2(1 - \\text{Tr}(\\rho_A^2)) > 0',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\left[\\frac{0.8(2-i)}{\\sqrt{5}},\\; 0,\\; 0,\\; \\frac{0.6(2+i)}{\\sqrt{5}}\\right]^T \\implies \\rho_A = \\text{diag}(0.64, 0.36)',
              '\\langle X_0\\rangle = 0,\\; \\langle Y_0\\rangle = 0,\\; \\langle Z_0\\rangle = 0.28 \\implies (\\Delta A)^2 = 1,\\; (\\Delta B)^2 = 1',
              '\\text{LHS} = 1.0000 > \\text{RS} = 0 + 0.0784 = 0.0784 \\quad (\\text{Slack} = 1 - 0.28^2 = 0.9216)'
            ],
            arithmeticBreakdown: [
              'Entangling q_A with q_B wipes out local X₀ and Y₀ coherences: Bloch vector shrinks inside the sphere to (0, 0, 0.28).',
              'Both ΔA = 1 and ΔB = 1 hit their maximum values, giving LHS = 1.0000 while RS = 0.0784.',
              'Check purity identity: Tr(ρ_A²) = 0.64² + 0.36² = 0.5392, so 2(1 − 0.5392) = 0.9216 = exact slack 1.0000 − 0.0784!'
            ],
            outputStateLatex:
              '\\rho_A = \\text{diag}(0.64, 0.36), \\quad \\text{LHS } 1.0000 > \\text{RS } 0.0784\\; (\\text{Slack } 0.9216)',
            probabilityVerificationLatex:
              '0.64 + 0.36 = 1.0000, \\quad \\text{Slack} = 2(1 - 0.5392) = 0.9216',
            traceTokens: [
              { tokenId: 'd30-t4-bloch', label: 'Entanglement Slack 0.9216', latex: '1 - \\|\\vec{r}_A\\|^2 = 0.9216', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Local Hadamard H ⊗ I₂ Vanishes Commutator ⟨[A, B]⟩ = 0 While Preserving Strict Slack 0.9216',
            gateName: 'U₄ = H ⊗ I₂',
            matrixLatex:
              'U_4 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '(\\Delta A)^2(\\Delta B)^2 \\ge \\langle X_0\\rangle^2\\langle Y_0\\rangle^2 + \\langle Z_0\\rangle^2',
            substitutionStepsLatex: [
              'H:\\; (0, 0, 0.28) \\mapsto \\vec{r}_A = (0.28,\\; 0,\\; 0) \\implies \\langle X_0\\rangle = 0.28,\\; \\langle Y_0\\rangle = \\langle Z_0\\rangle = 0',
              '(\\Delta A)^2 = 1 - 0.28^2 = 0.9216, \\quad (\\Delta B)^2 = 1.0000 \\implies \\text{LHS} = 0.9216',
              '\\text{Cov}^2 = 0, \\quad \\text{Rob} = \\langle Z_0\\rangle^2 = 0 \\implies \\text{LHS } 0.9216 > \\text{RS } 0.0000'
            ],
            arithmeticBreakdown: [
              'Local unitary H ⊗ I₂ preserves entanglement purity (Tr(ρ_A²) = 0.5392) and rotates the Bloch vector onto the X-axis: (0.28, 0, 0).',
              'Because ⟨Z₀⟩ = 0, the commutator expectation ⟨[A, B]⟩ = 2i⟨Z₀⟩ vanishes completely, giving RS = 0.0000.',
              'Yet entanglement keeps both uncertainties high (ΔA = 0.96, ΔB = 1.00, LHS = 0.9216)—with invariant slack 0.9216!'
            ],
            outputStateLatex:
              '\\vec{r}_A = (0.28, 0, 0), \\quad \\text{LHS } 0.9216 > \\text{RS } 0.0000\\; (\\text{Invariant Slack } 0.9216)',
            probabilityVerificationLatex:
              '(\\Delta A)^2(\\Delta B)^2 - \\text{RS} = 0.9216 - 0 = 0.9216',
            traceTokens: [
              { tokenId: 'd30-t4-rob', label: '⟨[A,B]⟩ = 0 Yet ΔA·ΔB = 0.96', latex: '0.9216 > 0', role: 'output' },
              { tokenId: 'd30-t4-bloch', label: 'Invariant Slack 0.9216', latex: '2(1-\\text{Tr}\\rho_A^2)=0.9216', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\text{LHS}: 0.0784 \\to 0.2741 \\to 1.0000 \\to 0.9216; \\quad \\text{RS}: 0.0784 \\to 0.2741 \\to 0.0784 \\to 0.0000; \\quad \\text{Slack}: 0 \\to 0 \\to 0.9216 \\to 0.9216'
      },
      pythonImplementation: {
        library: 'Qiskit + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector

I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

t1 = 2 * np.arcsin(0.6)
Ry1 = np.array([[np.cos(t1/2), -np.sin(t1/2)], [np.sin(t1/2), np.cos(t1/2)]], dtype=complex)
Rz2 = np.diag([(2 - 1j)/np.sqrt(5), (2 + 1j)/np.sqrt(5)])

A, B = np.kron(X, I2), np.kron(Y, I2)
comm = A @ B - B @ A
anti = A @ B + B @ A

layers = [
    ("Layer 1 (Ry⊗I)",  np.kron(Ry1, I2)),
    ("Layer 2 (Rz⊗I)",  np.kron(Rz2, I2)),
    ("Layer 3 (CNOT)",  CNOT),
    ("Layer 4 (H⊗I)",   np.kron(H, I2)),
]

psi = Statevector([1, 0, 0, 0])
for name, U in layers:
    psi = psi.evolve(U)
    v = psi.data
    ea = float(np.real(np.vdot(v, A @ v)))
    eb = float(np.real(np.vdot(v, B @ v)))
    va, vb = 1.0 - ea**2, 1.0 - eb**2
    lhs = va * vb
    cov2 = (0.5 * float(np.real(np.vdot(v, anti @ v))) - ea * eb) ** 2
    rob = (float(np.real(np.vdot(v, comm @ v) / (2j)))) ** 2
    rs = cov2 + rob
    print(f"{name}: LHS={lhs:.4f}, Rob={rob:.4f}, Cov^2={cov2:.4f}, RS={rs:.4f}, Slack={lhs-rs:.4f}")`,
        expectedOutput: `Layer 1 (Ry⊗I): LHS=0.0784, Rob=0.0784, Cov^2=0.0000, RS=0.0784, Slack=0.0000
Layer 2 (Rz⊗I): LHS=0.2741, Rob=0.0784, Cov^2=0.1957, RS=0.2741, Slack=0.0000
Layer 3 (CNOT): LHS=1.0000, Rob=0.0784, Cov^2=0.0000, RS=0.0784, Slack=0.9216
Layer 4 (H⊗I): LHS=0.9216, Rob=0.0000, Cov^2=0.0000, RS=0.0000, Slack=0.9216`
      },
      useCase: {
        title: 'Squeezed-State Quantum Metrology & Entanglement Certification',
        libraryMapping: 'qiskit.quantum_info.SparsePauliOp & strawberryfields (CV squeezed states)',
        algorithmicRole:
          'Optical interferometers like LIGO prepare minimum-uncertainty states saturating the Robertson-Schrödinger bound to squeeze phase noise below the standard quantum limit while absorbing the excess variance in the conjugate amplitude quadrature.',
        classicalAnalogy:
          'Like squeezing a water balloon of fixed volume: tightening uncertainty along X forces the bulge to expand along Y—and entangling the qubit with an environment inflates the entire balloon.'
      },
      recap: [
        'Robertson-Schrödinger strengthens Heisenberg-Robertson by adding the squared quantum covariance (½⟨{A, B}⟩ − ⟨A⟩⟨B⟩)².',
        'For A = X⊗I₂ and B = Y⊗I₂, the inequality is algebraically equivalent to the Bloch-ball condition ⟨X₀⟩² + ⟨Y₀⟩² + ⟨Z₀⟩² ≤ 1.',
        'In Layer 2 (R_z phase), Heisenberg-Robertson alone is loose (0.2741 > 0.0784) while Robertson-Schrödinger achieves exact equality (0.2741 = 0.2741).',
        'Entangling q_A with q_B produces a local-unitary-invariant slack equal to 2(1 − Tr(ρ_A²)) = 0.9216.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0.9273,
        defaultRadius: 1,
        caption: 'On the Bloch sphere surface (‖r‖ = 1) Robertson-Schrödinger saturates identically; entanglement pulls r inside the ball creating positive slack 1 − ‖r‖².'
      }
    }
  ]
};
