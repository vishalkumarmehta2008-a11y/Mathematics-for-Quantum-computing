import { DayModule } from '../types/syllabus';

export const day40Module: DayModule = {
  dayNumber: 40,
  phaseTitle: 'Phase 6: Advanced Quantum Computing Mathematics (Days 39–45)',
  dayTheme: 'Canonical Quantum Algorithms: Deutsch-Jozsa, Bernstein-Vazirani, Grover, QPE & Shor',
  auditSummaryFromPrevDay:
    'Day 39 verified 100% compliant: Two-level Givens decomposition, Z-Y-Z Barenco ABC = I controlled-U synthesis, Solovay-Kitaev balanced group commutator Δ = VWV†W†, and H⊗H CNOT direction-reversal equivalence all passed with 4-layer 2-qubit derivations, full value tagging, matching Qiskit Statevector outputs, and 4 recap bullets per topic.',
  topics: [
    {
      id: 'd40-t1',
      dayNumber: 40,
      topicNumber: 1,
      title: 'Deutsch-Jozsa & Bernstein-Vazirani (Phase Kickback & Walsh-Hadamard Transform)',
      subtitle: 'Converting bit-flip XOR oracles into phase kickback & extracting hidden bitstrings in 1 query',
      definition: {
        intuition:
          'When a reversible Boolean oracle U_f|x⟩|y⟩ = |x⟩|y ⊕ f(x)⟩ acts on an ancilla prepared in |−⟩ = (|0⟩−|1⟩)/√2, the function output f(x) ∈ {0,1} does not alter the ancilla—instead, it kicks back as a relative sign (−1)^f(x) onto the query state |x⟩. Applying a final Walsh-Hadamard transform H^⊗n interferes all 2^n signed amplitudes simultaneously, distinguishing constant vs. balanced functions (Deutsch-Jozsa) or recovering an entire hidden bitstring s in f(x)=s·x⊕b (Bernstein-Vazirani) in exactly 1 quantum query.',
        formalLatex:
          'U_f|x\\rangle|-\\rangle = (-1)^{f(x)}|x\\rangle|-\\rangle, \\qquad H^{\\otimes n}\\!\\left(\\frac{1}{\\sqrt{2^n}}\\sum_{x\\in\\{0,1\\}^n} (-1)^{s\\cdot x}|x\\rangle\\right) = |s\\rangle',
        keyTerms: [
          {
            term: 'Phase Kickback',
            traceId: 'd40t1-kickback',
            description: 'Phenomenon where a target ancilla in eigenstate |−⟩ of X transfers (−1)^f(x) onto the control register |x⟩.'
          },
          {
            term: 'Walsh-Hadamard Transform H^⊗n',
            traceId: 'd40t1-wh',
            description: 'Fourier transform over the Boolean hypercube F_2^n with matrix entries H^⊗n_{z,x} = (−1)^(z·x)/√(2^n).'
          },
          {
            term: 'Orthogonality of Parity Characters',
            traceId: 'd40t1-orthog',
            description: 'Sum (1/2^n) ∑_x (−1)^((s⊕z)·x) = δ_{z,s}, guaranteeing 100% constructive interference only at z = s.'
          },
          {
            term: 'Query Complexity Separation',
            traceId: 'd40t1-query',
            description: '1 quantum query vs. n classical queries for Bernstein-Vazirani (and 2^(n−1)+1 deterministic queries for Deutsch-Jozsa).'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Phase kickback is the universal engine behind nearly every foundational quantum speedup: Deutsch-Jozsa, Bernstein-Vazirani, Simon’s algorithm, Grover’s oracle, and Quantum Phase Estimation all convert classical function evaluations into quantum interference phases.',
        quantumDomains: [
          'Oracle-Based Quantum Query Algorithms',
          'Boolean Fourier Analysis on F_2^n',
          'Linear Cryptanalysis & Hidden Shift Recovery',
          'Phase-Oracle Compilation from Reversible Logic'
        ],
        coreIdentityLatex:
          'P(z) = \\left|\\frac{1}{2^n}\\sum_{x\\in\\{0,1\\}^n} (-1)^{f(x) \\oplus (z\\cdot x)}\\right|^2 = \\begin{cases} 1 & \\text{if } f(x) = s\\cdot x \\oplus b \\text{ and } z = s \\\\ 0 & \\text{otherwise} \\end{cases}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\left(H^{\\otimes n}\\otimes I\\right) U_f \\left(H^{\\otimes n}\\otimes H\\right)(I^{\\otimes n}\\otimes X)|0\\rangle^{\\otimes n}|0\\rangle = (-1)^b |s\\rangle|-\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Initialize Query Register in |+⟩^⊗n and Ancilla in |−⟩',
            formulaLatex:
              '|\\psi_2\\rangle = (H^{\\otimes n}\\otimes H)|0\\rangle^{\\otimes n}|1\\rangle = \\frac{1}{\\sqrt{2^n}}\\sum_{x\\in\\{0,1\\}^n}|x\\rangle \\otimes \\frac{|0\\rangle - |1\\rangle}{\\sqrt{2}}',
            explanation:
              'Flipping the ancilla with X and applying Hadamards puts the query register in uniform superposition and the ancilla in the −1 eigenstate of Pauli-X.',
            traceIds: ['d40t1-kickback']
          },
          {
            stepNumber: 2,
            title: 'Trigger Phase Kickback via Reversible XOR Oracle U_f',
            formulaLatex:
              'U_f\\bigl(|x\\rangle(|0\\rangle-|1\\rangle)\\bigr) = |x\\rangle\\bigl(|f(x)\\rangle - |1\\oplus f(x)\\rangle\\bigr) = (-1)^{f(x)}|x\\rangle(|0\\rangle-|1\\rangle)',
            explanation:
              'If f(x)=0, |0⟩−|1⟩ stays unchanged (+1); if f(x)=1, it becomes |1⟩−|0⟩ = −(|0⟩−|1⟩). The ancilla factors out unentangled!',
            traceIds: ['d40t1-kickback']
          },
          {
            stepNumber: 3,
            title: 'Apply Walsh-Hadamard Interference H^⊗n on Query Register',
            formulaLatex:
              'H^{\\otimes n}\\!\\left(\\frac{1}{\\sqrt{2^n}}\\sum_x (-1)^{s\\cdot x \\oplus b}|x\\rangle\\right) = \\frac{(-1)^b}{2^n}\\sum_{z}\\left(\\sum_x (-1)^{(s\\oplus z)\\cdot x}\\right)|z\\rangle = (-1)^b|s\\rangle',
            explanation:
              'When z = s, every term in the inner sum equals +1 (sum = 2^n). When z ≠ s, half are +1 and half are −1 (sum = 0), yielding deterministic readout |s⟩.',
            traceIds: ['d40t1-wh', 'd40t1-orthog', 'd40t1-query']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer 2-Qubit Deutsch-Jozsa & Bernstein-Vazirani Circuit for Balanced Affine Function f(x) = x ⊕ 1',
        scenarioDescription:
          'Execute the full 2-qubit (1 query qubit q₀ + 1 phase-kickback ancilla q₁) circuit for the balanced affine function f(x) = 1·x ⊕ 1 (hidden slope s = 1, bias b = 1, so f(0)=1 and f(1)=0). Evolve |ψ₀⟩ = |00⟩ across 4 sequential 4×4 unitary layers—I⊗X, H⊗H, reversible 0-controlled-NOT oracle U_f, and H⊗I—to verify exact phase kickback and deterministic recovery of s = 1.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd40t1-v1',
            symbol: 's, b',
            latex: 's = 1,\\; b = 1 \\implies f(x) = s\\cdot x \\oplus b = x \\oplus 1',
            valueDisplay: 'f(0) = 1, f(1) = 0 (balanced)',
            tag: 'User-Defined',
            explanation: 'Hidden linear slope s=1 and affine bias b=1 defining the oracle truth table.'
          },
          {
            id: 'd40t1-v2',
            symbol: 'H, X',
            latex: 'H = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix},\\quad X = \\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}',
            valueDisplay: 'Standard 1/√2 Hadamard and Pauli-X',
            tag: 'Constant',
            explanation: 'Fixed single-qubit basis preparation and Walsh-Hadamard interference gates.'
          },
          {
            id: 'd40t1-v3',
            symbol: 'P(q₀ = s)',
            latex: 'P(q_0 = 1) = |c_{10}^{(4)}|^2 + |c_{11}^{(4)}|^2 = \\frac{1}{2} + \\frac{1}{2} = 1',
            valueDisplay: '100% deterministic recovery of s = 1',
            tag: 'Formula-Defined',
            explanation: 'Output query probability obtained from destructive interference at z=0 and constructive interference at z=1.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Ancilla Initialization I ⊗ X',
            gateName: 'I ⊗ X',
            matrixLatex:
              'L_1 = I\\otimes X = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (I \\otimes X)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '(I\\otimes X)|00\\rangle = |0\\rangle\\otimes X|0\\rangle = |01\\rangle',
              '|\\psi_1\\rangle = (0, 1, 0, 0)^T'
            ],
            arithmeticBreakdown: [
              'Row 1 has entry 1 in column 0, mapping |00⟩ directly to |01⟩.',
              'Query qubit stays in |0⟩ while ancilla prepares |1⟩ so the next Hadamard produces |−⟩.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix} = |01\\rangle',
            probabilityVerificationLatex:
              '0^2 + 1^2 + 0^2 + 0^2 = 1',
            traceTokens: [
              { tokenId: 'd40t1-l1-in', label: '|00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd40t1-l1-op', label: 'I⊗X', latex: 'I\\otimes X', role: 'operator' },
              { tokenId: 'd40t1-l1-out', label: '|01⟩', latex: '|01\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Parallel Superposition & Phase-Ancilla Preparation H ⊗ H',
            gateName: 'H ⊗ H',
            matrixLatex:
              'L_2 = H\\otimes H = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (H \\otimes H)|\\psi_1\\rangle = |+\\rangle \\otimes |-\\rangle',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\text{Column 1 of } (H\\otimes H) = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\\\ -1 \\end{pmatrix}',
              '|\\psi_2\\rangle = \\frac{|0\\rangle + |1\\rangle}{\\sqrt{2}} \\otimes \\frac{|0\\rangle - |1\\rangle}{\\sqrt{2}}'
            ],
            arithmeticBreakdown: [
              'Multiplying by |01⟩ extracts column 1 of H⊗H: (1/2, −1/2, 1/2, −1/2)ᵀ.',
              'Every computational basis input x ∈ {0,1} now carries equal amplitude +1/√2 coupled to ancilla |−⟩.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\\\ -1 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{1 + 1 + 1 + 1}{4} = 1',
            traceTokens: [
              { tokenId: 'd40t1-l2-in', label: '|01⟩', latex: '|01\\rangle', role: 'input' },
              { tokenId: 'd40t1-l2-op', label: 'H⊗H', latex: 'H\\otimes H', role: 'operator' },
              { tokenId: 'd40t1-l2-out', label: '|+−⟩', latex: '|+\\rangle|-\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Reversible Oracle U_f Triggering Phase Kickback',
            gateName: 'U_f for f(x) = x ⊕ 1',
            matrixLatex:
              'U_f = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_f|\\psi_2\\rangle, \\qquad U_f|x,y\\rangle = |x,\\; y\\oplus(x\\oplus 1)\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(3)} = c_{01}^{(2)} = -\\frac{1}{2}, \\quad c_{01}^{(3)} = c_{00}^{(2)} = +\\frac{1}{2}',
              'c_{10}^{(3)} = c_{10}^{(2)} = +\\frac{1}{2}, \\quad c_{11}^{(3)} = c_{11}^{(2)} = -\\frac{1}{2}',
              '|\\psi_3\\rangle = \\frac{-|0\\rangle + |1\\rangle}{\\sqrt{2}} \\otimes \\frac{|0\\rangle - |1\\rangle}{\\sqrt{2}} = (-1)^1 |-\\rangle|-\\rangle'
            ],
            arithmeticBreakdown: [
              'Because f(0)=1, U_f swaps |00⟩ ↔ |01⟩, turning (+1/2, −1/2) into (−1/2, +1/2) = −1 · (+1/2, −1/2).',
              'Because f(1)=0, U_f leaves |10⟩ and |11⟩ untouched (+1).',
              'Notice the ancilla |−⟩ never became entangled—it factored out cleanly while (−1)^f(x) kicked back onto q₀!'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{2}\\begin{pmatrix} -1 \\\\ 1 \\\\ 1 \\\\ -1 \\end{pmatrix} = -|-\\rangle|-\\rangle',
            probabilityVerificationLatex:
              '\\frac{(-1)^2 + 1^2 + 1^2 + (-1)^2}{4} = 1',
            traceTokens: [
              { tokenId: 'd40t1-l3-in', label: '|+−⟩', latex: '|+\\rangle|-\\rangle', role: 'input' },
              { tokenId: 'd40t1-l3-op', label: 'U_f', latex: 'U_f', role: 'operator' },
              { tokenId: 'd40t1-l3-out', label: '−|−−⟩', latex: '-|-\\rangle|-\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Walsh-Hadamard Interference H ⊗ I Extracting s = 1',
            gateName: 'H ⊗ I',
            matrixLatex:
              'L_4 = H\\otimes I = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (H\\otimes I)|\\psi_3\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(4)} = \\frac{1}{2\\sqrt{2}}(-1 + 1) = 0, \\quad c_{01}^{(4)} = \\frac{1}{2\\sqrt{2}}(1 - 1) = 0',
              'c_{10}^{(4)} = \\frac{1}{2\\sqrt{2}}(-1 - 1) = -\\frac{1}{\\sqrt{2}}, \\quad c_{11}^{(4)} = \\frac{1}{2\\sqrt{2}}(1 - (-1)) = +\\frac{1}{\\sqrt{2}}'
            ],
            arithmeticBreakdown: [
              'For z = 0 (rows |00⟩ and |01⟩), amplitudes (−1 + 1) and (1 − 1) cancel destructively to 0.',
              'For z = 1 (rows |10⟩ and |11⟩), amplitudes interfere constructively to −1/√2 and +1/√2.',
              'Measuring q₀ yields 1 (= s) with probability P(q₀=1) = |−1/√2|² + |1/√2|² = 1/2 + 1/2 = 100%.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{pmatrix} 0 \\\\ 0 \\\\ -\\frac{1}{\\sqrt{2}} \\\\ \\frac{1}{\\sqrt{2}} \\end{pmatrix} = -|1\\rangle \\otimes |-\\rangle',
            probabilityVerificationLatex:
              'P(q_0=0) = 0, \\qquad P(q_0=1) = \\left|-\\frac{1}{\\sqrt{2}}\\right|^2 + \\left|\\frac{1}{\\sqrt{2}}\\right|^2 = \\frac{1}{2} + \\frac{1}{2} = 1',
            traceTokens: [
              { tokenId: 'd40t1-l4-in', label: '−|−−⟩', latex: '-|-\\rangle|-\\rangle', role: 'input' },
              { tokenId: 'd40t1-l4-op', label: 'H⊗I', latex: 'H\\otimes I', role: 'operator' },
              { tokenId: 'd40t1-l4-out', label: '−|1⟩|−⟩', latex: '-|1\\rangle|-\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = (-1)^b |s\\rangle |-\\rangle = -|1\\rangle|-\\rangle \\implies s = 1\\text{ recovered with }100\\%\\text{ certainty in }1\\text{ query}'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)

# Balanced affine oracle U_f for f(x) = x XOR 1 (s=1, b=1)
Uf = np.array([
    [0, 1, 0, 0],
    [1, 0, 0, 0],
    [0, 0, 1, 0],
    [0, 0, 0, 1]
], dtype=complex)

layers = [np.kron(I2, X), np.kron(H, H), Uf, np.kron(H, I2)]
sv = Statevector([1, 0, 0, 0])

for idx, op in enumerate(layers, 1):
    sv = sv.evolve(Operator(op))
    print(f"Layer {idx}:", np.round(sv.data, 6))

probs = np.abs(sv.data) ** 2
p_q0_0 = probs[0] + probs[1]
p_q0_1 = probs[2] + probs[3]
print(f"P(q0=0) = {p_q0_0:.6f}, P(q0=1) = {p_q0_1:.6f} -> Recovered s = 1 (Balanced)")`,
        expectedOutput: `Layer 1: [0.+0.j 1.+0.j 0.+0.j 0.+0.j]
Layer 2: [ 0.5+0.j -0.5+0.j  0.5+0.j -0.5+0.j]
Layer 3: [-0.5+0.j  0.5+0.j  0.5+0.j -0.5+0.j]
Layer 4: [ 0.      +0.j  0.      +0.j -0.707107+0.j  0.707107+0.j]
P(q0=0) = 0.000000, P(q0=1) = 1.000000 -> Recovered s = 1 (Balanced)`
      },
      useCase: {
        title: 'Quantum Benchmarking & Hidden Linear Structure Extraction',
        libraryMapping:
          'Qiskit Tutorials / Benchmarks Bernstein-Vazirani circuits and PennyLane qml.Hadamard + multi-controlled oracle templates used to benchmark coherence and CNOT fidelity across NISQ chips.',
        algorithmicRole:
          'Establishes the cleanest oracle separation between classical deterministic/randomized queries and quantum phase-interference queries.',
        classicalAnalogy:
          'Like probing a black-box linear dot-product chip with all n unit basis vectors e₁,…,eₙ simultaneously in one parallel wave pulse rather than testing 1 bit at a time.'
      },
      recap: [
        'Preparing an ancilla in |−⟩ = (|0⟩−|1⟩)/√2 converts a bit-flip XOR oracle U_f into phase kickback (−1)^f(x)|x⟩|−⟩ without entangling the ancilla.',
        'The Walsh-Hadamard transform H^⊗n computes the discrete Fourier transform over F_2^n, concentrating all probability on |s⟩ when f(x) = s·x ⊕ b.',
        'In Deutsch-Jozsa, P(0^n) = 1 if and only if f is constant, and P(0^n) = 0 whenever f is balanced.',
        'Bernstein-Vazirani recovers an n-bit hidden string s in 1 quantum query compared to n mandatory classical queries.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: 3.1416,
        defaultRadius: 1,
        caption: 'Ancilla |−⟩ (θ = π/2, φ = π) on the Bloch equator serving as the −1 eigenstate of X for phase kickback.'
      }
    },
    {
      id: 'd40-t2',
      dayNumber: 40,
      topicNumber: 2,
      title: "Grover's Algorithm (2D Subspace Rotation & Optimal Iteration Count)",
      subtitle: 'Geometric reflections in span{|s_⊥⟩, |w⟩}, inversion about the mean & O(√N) quadratic speedup',
      definition: {
        intuition:
          'Grover’s algorithm searches an unstructured database of N = 2^n items with M marked targets in O(√(N/M)) queries instead of O(N/M). Geometrically, the entire quantum state never leaves a 2-dimensional plane spanned by the marked superposition |w⟩ and unmarked superposition |s_⊥⟩: each Grover iterate G = D O_w composes two reflections, rotating the state vector by angle 2θ = 2 arcsin(√(M/N)) directly toward |w⟩.',
        formalLatex:
          'G = D O_w = (2|s\\rangle\\langle s| - I)(I - 2|w\\rangle\\langle w|), \\qquad G^k|s\\rangle = \\sin\\!\\bigl((2k+1)\\theta\\bigr)|w\\rangle + \\cos\\!\\bigl((2k+1)\\theta\\bigr)|s_\\perp\\rangle',
        keyTerms: [
          {
            term: 'Grover 2D Invariant Plane',
            traceId: 'd40t2-plane',
            description: '2D real subspace span{|s_⊥⟩, |w⟩} closed under both the oracle O_w and diffusion operator D.'
          },
          {
            term: 'Phase Oracle O_w',
            traceId: 'd40t2-oracle',
            description: 'Reflection I − 2|w⟩⟨w| across |s_⊥⟩ that negates the amplitude of marked solutions.'
          },
          {
            term: 'Diffusion Operator (Inversion About Mean)',
            traceId: 'd40t2-diffusion',
            description: 'Reflection D = 2|s⟩⟨s| − I = H^⊗n(2|0^n⟩⟨0^n| − I)H^⊗n mapping every amplitude c_x ↦ 2μ − c_x.'
          },
          {
            term: 'Optimal Iteration Count k_opt',
            traceId: 'd40t2-kopt',
            description: 'k_opt = ⌊(π/4)√(N/M)⌋ maximizes sin²((2k+1)θ); running past k_opt causes over-rotation!'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Grover’s amplitude amplification generalizes far beyond database search: it quadratically accelerates NP-complete SAT solvers, Monte Carlo integration, collision finding, and quantum state preparation, and its O(√N) query complexity is provably optimal (BBBV lower bound).',
        quantumDomains: [
          'Unstructured Search & Amplitude Amplification',
          'Quadratic Speedup for Constraint Satisfaction (k-SAT)',
          'Quantum Amplitude Estimation & Monte Carlo Pricing',
          'Optimal Query Complexity & Over-Rotation Control'
        ],
        coreIdentityLatex:
          '\\sin\\theta = \\sqrt{\\frac{M}{N}}, \\qquad (2k_{\\text{opt}}+1)\\theta \\approx \\frac{\\pi}{2} \\implies k_{\\text{opt}} = \\left\\lfloor \\frac{\\pi}{4}\\sqrt{\\frac{N}{M}} \\right\\rfloor'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'G|_{\\text{span}\\{|s_\\perp\\rangle,|w\\rangle\\}} = \\begin{pmatrix} \\cos 2\\theta & -\\sin 2\\theta \\\\ \\sin 2\\theta & \\cos 2\\theta \\end{pmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Decompose Uniform Superposition |s⟩ in the 2D Subspace',
            formulaLatex:
              '|s\\rangle = \\frac{1}{\\sqrt{N}}\\sum_{x=0}^{N-1}|x\\rangle = \\cos\\theta\\,|s_\\perp\\rangle + \\sin\\theta\\,|w\\rangle, \\quad \\sin\\theta = \\sqrt{\\frac{M}{N}}',
            explanation:
              'Group all unmarked basis states into unit vector |s_⊥⟩ and marked states into |w⟩; |s⟩ starts at small elevation angle θ above |s_⊥⟩.',
            traceIds: ['d40t2-plane']
          },
          {
            stepNumber: 2,
            title: 'Compose Two Reflections to Produce a 2θ Rotation',
            formulaLatex:
              'O_w: \\theta \\mapsto -\\theta, \\qquad D = 2|s\\rangle\\langle s| - I: (-\\theta) \\mapsto 2\\theta - (-\\theta) = 3\\theta',
            explanation:
              'In Euclidean geometry, reflecting across line L₁ (angle 0) followed by reflecting across line L₂ (angle θ) rotates any vector by 2θ toward |w⟩.',
            traceIds: ['d40t2-oracle', 'd40t2-diffusion']
          },
          {
            stepNumber: 3,
            title: 'Solve for Optimal Iteration Count & Avoid Over-Rotation',
            formulaLatex:
              '(2k+1)\\theta = \\frac{\\pi}{2} \\implies k = \\frac{\\pi}{4\\theta} - \\frac{1}{2} \\approx \\frac{\\pi}{4}\\sqrt{\\frac{N}{M}}',
            explanation:
              'For N=4, M=1: θ = arcsin(1/2) = π/6, so k=1 gives (2(1)+1)(π/6) = π/2 and sin²(π/2) = 100% exact success!',
            traceIds: ['d40t2-kopt']
          }
        ]
      },
      workedExample: {
        problemTitle: 'Exact 4-Layer 2-Qubit Grover Search (N = 4, M = 1, Marked Target |w⟩ = |10⟩)',
        scenarioDescription:
          'Search an unstructured 4-element space (N = 4, n = 2 qubits) with single marked solution |w⟩ = |10⟩. Because θ = arcsin(1/2) = π/6, exactly k_opt = 1 Grover iterate reaches 3θ = π/2 with 100% deterministic success. Execute all 4 sequential 4×4 unitary circuit layers from |00⟩: H⊗H, phase oracle O_10, (2|00⟩⟨00|−I)(H⊗H), and closing H⊗H.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd40t2-v1',
            symbol: '|w⟩',
            latex: '|w\\rangle = |10\\rangle \\quad (N=4,\\; M=1)',
            valueDisplay: 'Target index 2 (bitstring 10)',
            tag: 'User-Defined',
            explanation: 'Unique marked solution in the 2-qubit search space.'
          },
          {
            id: 'd40t2-v2',
            symbol: 'H⊗H, P₀',
            latex: 'P_0 = 2|00\\rangle\\langle 00| - I = \\operatorname{diag}(1,-1,-1,-1)',
            valueDisplay: 'Standard Hadamard & conditional zero-phase flip',
            tag: 'Constant',
            explanation: 'Canonical reflection gates forming the Grover diffusion operator D = (H⊗H)P₀(H⊗H).'
          },
          {
            id: 'd40t2-v3',
            symbol: 'θ, μ, k_opt',
            latex: '\\theta = \\arcsin\\!\\left(\\tfrac{1}{2}\\right)=\\frac{\\pi}{6},\\; \\mu = \\frac{1}{4},\\; k_{\\text{opt}} = 1',
            valueDisplay: '3θ = π/2 ⇒ P(10) = 1.00',
            tag: 'Formula-Defined',
            explanation: 'Exact geometric angle, post-oracle mean amplitude μ = 1/4, and optimal single iteration.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Uniform Superposition Initialization H ⊗ H',
            gateName: 'H ⊗ H',
            matrixLatex:
              'L_1 = H\\otimes H = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (H\\otimes H)|00\\rangle = |s\\rangle = \\frac{\\sqrt{3}}{2}|s_\\perp\\rangle + \\frac{1}{2}|10\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(1)} = c_{01}^{(1)} = c_{10}^{(1)} = c_{11}^{(1)} = \\frac{1}{2}',
              '\\sin\\theta = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{6} = 30^\\circ'
            ],
            arithmeticBreakdown: [
              'Column 0 of H⊗H gives equal amplitude 1/2 to all 4 basis states.',
              'Initial probability of measuring marked state |10⟩ is (1/2)² = 1/4 = 25%.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\\\ 1 \\end{pmatrix}',
            probabilityVerificationLatex:
              '4 \\times \\left(\\frac{1}{2}\\right)^2 = 1',
            traceTokens: [
              { tokenId: 'd40t2-l1-in', label: '|00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd40t2-l1-op', label: 'H⊗H', latex: 'H\\otimes H', role: 'operator' },
              { tokenId: 'd40t2-l1-out', label: '|s⟩', latex: '|s\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Grover Phase Oracle Marking |10⟩',
            gateName: 'O_{10} = I − 2|10⟩⟨10|',
            matrixLatex:
              'O_{10} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = O_{10}|\\psi_1\\rangle = \\cos(-\\theta)|s_\\perp\\rangle + \\sin(-\\theta)|10\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(2)} = \\frac{1}{2},\\; c_{01}^{(2)} = \\frac{1}{2},\\; c_{10}^{(2)} = (-1)\\frac{1}{2} = -\\frac{1}{2},\\; c_{11}^{(2)} = \\frac{1}{2}',
              '\\mu = \\frac{1}{4}\\left(\\frac{1}{2} + \\frac{1}{2} - \\frac{1}{2} + \\frac{1}{2}\\right) = \\frac{1}{4}'
            ],
            arithmeticBreakdown: [
              'Only the target row |10⟩ flips sign from +1/2 to −1/2.',
              'This pulls the average amplitude down from 1/2 to μ = 1/4, setting up constructive amplification!'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ 1 \\\\ -1 \\\\ 1 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{1 + 1 + (-1)^2 + 1}{4} = 1',
            traceTokens: [
              { tokenId: 'd40t2-l2-in', label: '|s⟩', latex: '|s\\rangle', role: 'input' },
              { tokenId: 'd40t2-l2-op', label: 'O₁₀', latex: 'O_{10}', role: 'operator' },
              { tokenId: 'd40t2-l2-out', label: '|ψ₂⟩ (μ=1/4)', latex: '|\\psi_2\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Diffusion First Half: L₃ = (2|00⟩⟨00| − I)(H ⊗ H)',
            gateName: 'P₀ · (H ⊗ H)',
            matrixLatex:
              'L_3 = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ -1 & 1 & -1 & 1 \\\\ -1 & -1 & 1 & 1 \\\\ -1 & 1 & 1 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = P_0(H\\otimes H)|\\psi_2\\rangle',
            substitutionStepsLatex: [
              '(H\\otimes H)|\\psi_2\\rangle = \\frac{1}{4}\\begin{pmatrix} 1+1-1+1 \\\\ 1-1-1-1 \\\\ 1+1+1-1 \\\\ 1-1+1+1 \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\\\ 1 \\end{pmatrix}',
              'P_0 = \\operatorname{diag}(1,-1,-1,-1) \\implies |\\psi_3\\rangle = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ 1 \\\\ -1 \\\\ -1 \\end{pmatrix}'
            ],
            arithmeticBreakdown: [
              'H⊗H transforms the mean component (μ = 1/4) into row |00⟩ with amplitude √4 · μ = 1/2.',
              'P₀ = diag(1, −1, −1, −1) preserves the mean component (+1/2) and negates all orthogonal deviations (−1/2, 1/2, 1/2) → (+1/2, −1/2, −1/2).'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ 1 \\\\ -1 \\\\ -1 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{1 + 1 + 1 + 1}{4} = 1',
            traceTokens: [
              { tokenId: 'd40t2-l3-in', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd40t2-l3-op', label: 'P₀(H⊗H)', latex: 'P_0(H\\otimes H)', role: 'operator' },
              { tokenId: 'd40t2-l3-out', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Closing Hadamard H ⊗ H Completing Inversion About the Mean',
            gateName: 'H ⊗ H',
            matrixLatex:
              'L_4 = H\\otimes H = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (H\\otimes H)|\\psi_3\\rangle = D O_{10}|s\\rangle = \\sin(3\\theta)|10\\rangle + \\cos(3\\theta)|s_\\perp\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(4)} = \\frac{1}{4}(1+1-1-1) = 0, \\quad c_{01}^{(4)} = \\frac{1}{4}(1-1-1+1) = 0',
              'c_{10}^{(4)} = \\frac{1}{4}(1+1+1+1) = 1, \\quad c_{11}^{(4)} = \\frac{1}{4}(1-1+1-1) = 0'
            ],
            arithmeticBreakdown: [
              'Cross-check via inversion about mean c_x′ = 2μ − c_x with μ = 1/4:',
              'Unmarked states: 2(1/4) − 1/2 = 0 (complete destructive interference!).',
              'Marked state |10⟩: 2(1/4) − (−1/2) = 1/2 + 1/2 = 1 (100% probability in 1 query!).',
              'Geometric check: sin(3·π/6) = sin(π/2) = 1 and cos(π/2) = 0.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{pmatrix} 0 \\\\ 0 \\\\ 1 \\\\ 0 \\end{pmatrix} = |10\\rangle',
            probabilityVerificationLatex:
              'P(10) = |1|^2 = 1.00 = 100\\%, \\qquad P(00)=P(01)=P(11)=0',
            traceTokens: [
              { tokenId: 'd40t2-l4-in', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd40t2-l4-op', label: 'H⊗H', latex: 'H\\otimes H', role: 'operator' },
              { tokenId: 'd40t2-l4-out', label: '|10⟩ (100%)', latex: '|10\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'G|s\\rangle = (H\\otimes H)P_0(H\\otimes H)O_{10}|s\\rangle = |10\\rangle, \\qquad P(|10\\rangle) = \\sin^2\\!\\left(3\\cdot\\tfrac{\\pi}{6}\\right) = 1'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
HH = np.kron(H, H)
O_10 = np.diag([1.0, 1.0, -1.0, 1.0])
P_0 = np.diag([1.0, -1.0, -1.0, -1.0])

layers = [HH, O_10, P_0 @ HH, HH]
sv = Statevector([1, 0, 0, 0])

for idx, op in enumerate(layers, 1):
    sv = sv.evolve(Operator(op))
    print(f"Layer {idx}:", np.round(sv.data, 6))

probs = np.abs(sv.data) ** 2
print("Final probabilities [00, 01, 10, 11]:", np.round(probs, 6))
print("Theoretical sin^2(3*pi/6):", round(np.sin(3 * np.pi / 6) ** 2, 6))`,
        expectedOutput: `Layer 1: [0.5+0.j 0.5+0.j 0.5+0.j 0.5+0.j]
Layer 2: [ 0.5+0.j  0.5+0.j -0.5+0.j  0.5+0.j]
Layer 3: [ 0.5+0.j  0.5+0.j -0.5+0.j -0.5+0.j]
Layer 4: [0.+0.j 0.+0.j 1.+0.j 0.+0.j]
Final probabilities [00, 01, 10, 11]: [0. 0. 1. 0.]
Theoretical sin^2(3*pi/6): 1.0`
      },
      useCase: {
        title: 'Amplitude Amplification for Combinatorial Search & Monte Carlo Finance',
        libraryMapping:
          'Qiskit qiskit_algorithms.Grover / AmplificationProblem and PennyLane qml.GroverOperator implement oracle + diffusion iterates for SAT solving and quantum option pricing.',
        algorithmicRole:
          'Provides a provably optimal quadratic speedup O(√N) for any unstructured search or black-box verification problem.',
        classicalAnalogy:
          'Like tuning a resonant pendulum inside a 2D plane so each reflection pumps constructive energy into the marked target state until all amplitude peaks at k_opt.'
      },
      recap: [
        'Grover evolution stays strictly inside the 2D real plane spanned by unmarked |s_⊥⟩ and marked |w⟩.',
        'Each iterate G = D O_w composes two reflections, rotating the state by angle 2θ = 2 arcsin(√(M/N)) toward |w⟩.',
        'Optimal query count is k_opt = ⌊(π/4)√(N/M)⌋; running further rotates past |w⟩ (over-rotation).',
        'For N = 4, M = 1, θ = π/6 so a single iteration lands at 3θ = π/2 with 100% deterministic success.'
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 0.5236,
        defaultPhi: 1.5708,
        defaultRadius: 1,
        caption: '2D Grover subspace rotation from θ = π/6 (30°) to 3θ = π/2 (90°) in one iteration.'
      }
    },
    {
      id: 'd40-t3',
      dayNumber: 40,
      topicNumber: 3,
      title: 'Quantum Phase Estimation (QPE) (Error Analysis & Success Probability Bounds)',
      subtitle: 'Extracting eigenphases φ via controlled-U^(2^k) & inverse QFT, plus the 4/π² non-dyadic bound',
      definition: {
        intuition:
          'Given a unitary U and an eigenstate |u⟩ with U|u⟩ = e^(2πiφ)|u⟩, Quantum Phase Estimation encodes the binary expansion of φ ∈ [0,1) into t counting qubits via controlled powers U^(2^k), then applies the inverse Quantum Fourier Transform QFT_t†. When 2^t φ is not an exact integer, probability leaks into adjacent integers via a Dirichlet sinc² kernel—yet the nearest integer m still succeeds with probability at least 4/π² ≈ 40.53%, and adding p extra qubits drives failure probability below any ε > 0.',
        formalLatex:
          'P(m) = \\frac{1}{2^{2t}}\\left|\\sum_{k=0}^{2^t-1} e^{2\\pi i k\\left(\\varphi - \\frac{m}{2^t}\\right)}\\right|^2 = \\frac{\\sin^2(\\pi\\delta)}{2^{2t}\\sin^2(\\pi\\delta/2^t)} \\ge \\frac{4}{\\pi^2} \\approx 0.4053',
        keyTerms: [
          {
            term: 'Eigenphase φ ∈ [0,1)',
            traceId: 'd40t3-phi',
            description: 'Normalized angle defining eigenvalue λ = e^(2πiφ) of unitary U.'
          },
          {
            term: 'Dyadic Rounding Error δ',
            traceId: 'd40t3-delta',
            description: 'Residual δ = 2^t φ − m ∈ [−1/2, 1/2] measuring distance from the nearest t-bit grid point.'
          },
          {
            term: 'Dirichlet Kernel & 4/π² Bound',
            traceId: 'd40t3-bound',
            description: 'Using |sin(x)| ≥ (2/π)|x| for |x| ≤ π/2 and |sin(y)| ≤ |y| proves P(m) ≥ 4/π² even at worst-case |δ|=1/2.'
          },
          {
            term: 'Extra Precision Qubits p',
            traceId: 'd40t3-extra',
            description: 'Choosing t = n + ⌈log₂(2 + 1/(2ε))⌉ guarantees n-bit accuracy (|m/2^t − φ| ≤ 2^−n) with probability ≥ 1 − ε.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'QPE is the master subroutine of fault-tolerant quantum computing: it computes ground-state molecular energies in quantum chemistry (via U = e^(−iHt)), extracts modular periods in Shor’s algorithm, and inverts eigenvalues in the HHL linear-systems algorithm.',
        quantumDomains: [
          'Quantum Chemistry Ground-State Energy Estimation',
          'Shor’s Order-Finding Subroutine',
          'HHL Quantum Linear Systems Algorithm',
          'Spectral Error Bounds & Confidence Boosting'
        ],
        coreIdentityLatex:
          't = n + \\left\\lceil \\log_2\\!\\left(2 + \\frac{1}{2\\varepsilon}\\right) \\right\\rceil \\implies \\Pr\\!\\left(\\left|\\frac{m}{2^t} - \\varphi\\right| \\le 2^{-n}\\right) \\ge 1 - \\varepsilon'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '|\\psi_{\\text{QPE}}\\rangle = \\text{QFT}_t^\\dagger \\left(\\frac{1}{\\sqrt{2^t}}\\sum_{k=0}^{2^t-1} e^{2\\pi i \\varphi k}|k\\rangle\\right) = \\frac{1}{2^t}\\sum_{m=0}^{2^t-1}\\frac{1 - e^{2\\pi i(2^t\\varphi - m)}}{1 - e^{2\\pi i(\\varphi - m/2^t)}}|m\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Sum the Geometric Phase Series After QFT_t†',
            formulaLatex:
              'c_m = \\frac{1}{2^t}\\sum_{k=0}^{2^t-1} \\left(e^{2\\pi i(\\varphi - m/2^t)}\\right)^k = \\frac{1}{2^t}\\frac{1 - e^{2\\pi i\\delta}}{1 - e^{2\\pi i\\delta/2^t}}, \\quad \\delta = 2^t\\varphi - m',
            explanation:
              'Apply the finite geometric sum formula ∑_{k=0}^{N-1} r^k = (1−r^N)/(1−r) with N = 2^t and r = e^(2πiδ/2^t).',
            traceIds: ['d40t3-phi', 'd40t3-delta']
          },
          {
            stepNumber: 2,
            title: 'Prove the Universal 4/π² Nearest-Integer Lower Bound',
            formulaLatex:
              '|1 - e^{i\\theta}| = 2|\\sin(\\theta/2)| \\implies P(m) = \\frac{\\sin^2(\\pi\\delta)}{2^{2t}\\sin^2(\\pi\\delta/2^t)} \\ge \\frac{(2\\delta)^2}{2^{2t}(\\pi\\delta/2^t)^2} = \\frac{4}{\\pi^2}',
            explanation:
              'For |δ| ≤ 1/2, the concave sine inequality |sin(πδ)| ≥ 2|δ| bounds the numerator from below while |sin(πδ/2^t)| ≤ π|δ|/2^t bounds the denominator from above.',
            traceIds: ['d40t3-bound']
          },
          {
            stepNumber: 3,
            title: 'Tail-Sum Error Bound for Extra Precision Qubits p',
            formulaLatex:
              'P_{\\text{fail}}(|m - 2^t\\varphi| > e) \\le \\frac{1}{2(e - 1)}, \\quad e = 2^p - 1 \\implies p = \\left\\lceil \\log_2\\!\\left(2 + \\frac{1}{2\\varepsilon}\\right)\\right\\rceil',
            explanation:
              'Summing the 1/(2(ℓ−1/2))² tail probabilities over all outcomes more than e bins away yields the exact resource formula for t = n + p qubits.',
            traceIds: ['d40t3-extra']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer 2-Qubit QPE at Worst-Case Midpoint Phase φ = 3/8 (Verifying the 4/π² Bound)',
        scenarioDescription:
          'Run a 2-qubit (t = 2, N = 4 bins) Quantum Phase Estimation register for non-dyadic eigenphase φ = 3/8 = 0.375, where 2^2 φ = 1.5 sits at the worst-case midpoint δ = ±1/2 between m = 1 (0.25) and m = 2 (0.50). Evolve |00⟩ across 4 sequential 4×4 unitary layers—H⊗H, phase-kickback P(3π/2)⊗P(3π/4), inverse-QFT layer (I⊗H)·SWAP, and closing (H⊗I)·CP(−π/2)—and verify P(1) = P(2) = (2+√2)/8 ≈ 42.68% > 4/π².',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd40t3-v1',
            symbol: 'φ',
            latex: '\\varphi = \\frac{3}{8} = 0.375 \\implies 2^2\\varphi = 1.5',
            valueDisplay: 'Worst-case midpoint δ = ±0.5',
            tag: 'User-Defined',
            explanation: 'Non-dyadic eigenphase halfway between 2-bit grid points 1/4 and 2/4.'
          },
          {
            id: 'd40t3-v2',
            symbol: 'e^(i3π/4), −i',
            latex: 'e^{2\\pi i(3/8)} = \\frac{-1+i}{\\sqrt{2}},\\quad e^{2\\pi i(6/8)} = -i',
            valueDisplay: 'Controlled-U^1 and Controlled-U^2 eigenphases',
            tag: 'Constant',
            explanation: 'Exact unit-circle phase kickbacks deposited onto q₁ and q₀.'
          },
          {
            id: 'd40t3-v3',
            symbol: 'P(1), P(2)',
            latex: 'P(1) = P(2) = \\frac{2 + \\sqrt{2}}{8} \\approx 0.426777 \\ge \\frac{4}{\\pi^2} \\approx 0.405285',
            valueDisplay: '42.68% each (85.36% combined on nearest neighbors)',
            tag: 'Formula-Defined',
            explanation: 'Exact Dirichlet probability proving the 4/π² theoretical lower bound.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Counting Register Superposition H ⊗ H',
            gateName: 'H ⊗ H',
            matrixLatex:
              'L_1 = H\\otimes H = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (H\\otimes H)|00\\rangle = \\frac{1}{2}\\sum_{k=0}^{3}|k\\rangle',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\frac{1}{2}(|00\\rangle + |01\\rangle + |10\\rangle + |11\\rangle)'
            ],
            arithmeticBreakdown: [
              'Creates equal superposition over binary exponents k = 0, 1, 2, 3.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\\\ 1 \\end{pmatrix}',
            probabilityVerificationLatex:
              '4 \\cdot \\left(\\frac{1}{2}\\right)^2 = 1',
            traceTokens: [
              { tokenId: 'd40t3-l1-in', label: '|00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd40t3-l1-op', label: 'H⊗H', latex: 'H\\otimes H', role: 'operator' },
              { tokenId: 'd40t3-l1-out', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Phase Kickback from Controlled-U² (q₀) & Controlled-U¹ (q₁)',
            gateName: 'P(3π/2) ⊗ P(3π/4)',
            matrixLatex:
              'L_2 = \\operatorname{diag}\\!\\left(1,\\; \\frac{-1+i}{\\sqrt{2}},\\; -i,\\; \\frac{1+i}{\\sqrt{2}}\\right)',
            fullFormulaLatex:
              '|\\psi_2\\rangle = \\frac{1}{2}\\sum_{k=0}^{3} e^{2\\pi i k (3/8)} |k\\rangle',
            substitutionStepsLatex: [
              'k=0: e^0 = 1,\\qquad k=1: e^{i3\\pi/4} = \\frac{-1+i}{\\sqrt{2}}',
              'k=2: e^{i6\\pi/4} = e^{i3\\pi/2} = -i,\\qquad k=3: e^{i9\\pi/4} = e^{i\\pi/4} = \\frac{1+i}{\\sqrt{2}}'
            ],
            arithmeticBreakdown: [
              'Each basis state |k⟩ receives phase e^(2πi·3k/8) from controlled powers of U acting on eigenstate |u⟩.',
              'Notice k=3 wraps past 2π: 9π/4 = 2π + π/4, giving (1+i)/√2.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ \\frac{-1+i}{\\sqrt{2}} \\\\ -i \\\\ \\frac{1+i}{\\sqrt{2}} \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{1}{4}\\left(1 + 1 + 1 + 1\\right) = 1',
            traceTokens: [
              { tokenId: 'd40t3-l2-in', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd40t3-l2-op', label: 'P(3π/2)⊗P(3π/4)', latex: 'L_2', role: 'operator' },
              { tokenId: 'd40t3-l2-out', label: '|ψ₂⟩ (φ=3/8)', latex: '|\\psi_2\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Inverse QFT First Stage: (I ⊗ H) · SWAP',
            gateName: '(I ⊗ H) · SWAP',
            matrixLatex:
              'L_3 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (I\\otimes H)\\cdot\\text{SWAP}\\,|\\psi_2\\rangle',
            substitutionStepsLatex: [
              '\\text{SWAP}|\\psi_2\\rangle = \\frac{1}{2}\\left(1,\\; -i,\\; \\frac{-1+i}{\\sqrt{2}},\\; \\frac{1+i}{\\sqrt{2}}\\right)^T',
              'c_{00}^{(3)} = \\frac{1-i}{2\\sqrt{2}}, \\quad c_{01}^{(3)} = \\frac{1+i}{2\\sqrt{2}}',
              'c_{10}^{(3)} = \\frac{1}{2\\sqrt{2}}\\left(\\frac{-1+i+1+i}{\\sqrt{2}}\\right) = \\frac{i}{2}, \\quad c_{11}^{(3)} = \\frac{1}{2\\sqrt{2}}\\left(\\frac{-1+i-1-i}{\\sqrt{2}}\\right) = -\\frac{1}{2}'
            ],
            arithmeticBreakdown: [
              'SWAP exchanges rows |01⟩ and |10⟩ to reverse bit order for QFT₂† = (H⊗I)·CP(−π/2)·(I⊗H)·SWAP.',
              'Top pair (1, −i) transforms under H into ((1−i)/(2√2), (1+i)/(2√2)).',
              'Bottom pair ((-1+i)/√2, (1+i)/√2) simplifies cleanly under H to (i/2, −1/2)!'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{pmatrix} \\frac{1-i}{2\\sqrt{2}} \\\\ \\frac{1+i}{2\\sqrt{2}} \\\\ \\frac{i}{2} \\\\ -\\frac{1}{2} \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{2}{8} + \\frac{2}{8} + \\frac{1}{4} + \\frac{1}{4} = 1',
            traceTokens: [
              { tokenId: 'd40t3-l3-in', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd40t3-l3-op', label: '(I⊗H)·SWAP', latex: 'L_3', role: 'operator' },
              { tokenId: 'd40t3-l3-out', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Inverse QFT Final Stage: (H ⊗ I) · CP(−π/2)',
            gateName: '(H ⊗ I) · CP(−π/2)',
            matrixLatex:
              'L_4 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & -i \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (H\\otimes I)\\,CP(-\\pi/2)|\\psi_3\\rangle = \\text{QFT}_2^\\dagger|\\psi_2\\rangle',
            substitutionStepsLatex: [
              'CP(-\\pi/2)|\\psi_3\\rangle = \\left(\\frac{1-i}{2\\sqrt{2}},\\; \\frac{1+i}{2\\sqrt{2}},\\; \\frac{i}{2},\\; (-i)(-\\tfrac{1}{2})\\right)^T = \\left(\\frac{1-i}{2\\sqrt{2}},\\; \\frac{1+i}{2\\sqrt{2}},\\; \\frac{i}{2},\\; \\frac{i}{2}\\right)^T',
              'c_0^{(4)} = \\frac{1+(\\sqrt{2}-1)i}{4}, \\quad c_1^{(4)} = \\frac{1+(1+\\sqrt{2})i}{4}',
              'c_2^{(4)} = \\frac{1-(1+\\sqrt{2})i}{4}, \\quad c_3^{(4)} = \\frac{1+(1-\\sqrt{2})i}{4}'
            ],
            arithmeticBreakdown: [
              'In row 3, (−i)(−1/2) = +i/2; then H⊗I adds/subtracts rows (0,2) and (1,3) divided by √2.',
              'Compute |c₁|² = |c₂|² = [1 + (1+√2)²]/16 = (1 + 3 + 2√2)/16 = (2+√2)/8 ≈ 0.426777 (exceeding 4/π² ≈ 0.405285!).',
              'Compute |c₀|² = |c₃|² = [1 + (√2−1)²]/16 = (4 − 2√2)/16 = (2−√2)/8 ≈ 0.073223.',
              'Combined probability of hitting one of the two closest estimates (1/4 or 2/4) is 85.36%!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{4}\\begin{pmatrix} 1+(\\sqrt{2}-1)i \\\\ 1+(1+\\sqrt{2})i \\\\ 1-(1+\\sqrt{2})i \\\\ 1+(1-\\sqrt{2})i \\end{pmatrix}',
            probabilityVerificationLatex:
              'P(0)+P(1)+P(2)+P(3) = \\frac{2-\\sqrt{2}}{8} + \\frac{2+\\sqrt{2}}{8} + \\frac{2+\\sqrt{2}}{8} + \\frac{2-\\sqrt{2}}{8} = \\frac{8}{8} = 1',
            traceTokens: [
              { tokenId: 'd40t3-l4-in', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd40t3-l4-op', label: '(H⊗I)CP(−π/2)', latex: 'L_4', role: 'operator' },
              { tokenId: 'd40t3-l4-out', label: 'P(1)=P(2)=42.68%', latex: 'P(1)=P(2)=\\frac{2+\\sqrt{2}}{8}', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'P(m=1) = P(m=2) = \\frac{2+\\sqrt{2}}{8} \\approx 42.68\\% > \\frac{4}{\\pi^2} \\approx 40.53\\%, \\quad P(m\\in\\{1,2\\}) \\approx 85.36\\%'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
I2 = np.eye(2, dtype=complex)
SWAP = np.array([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]], dtype=complex)
CP_neg = np.diag([1.0, 1.0, 1.0, -1j])

phi = 3 / 8
L1 = np.kron(H, H)
L2 = np.diag([np.exp(2j * np.pi * k * phi) for k in range(4)])
L3 = np.kron(I2, H) @ SWAP
L4 = np.kron(H, I2) @ CP_neg

sv = Statevector([1, 0, 0, 0])
for idx, op in enumerate([L1, L2, L3, L4], 1):
    sv = sv.evolve(Operator(op))
    print(f"Layer {idx}:", np.round(sv.data, 6))

probs = np.abs(sv.data) ** 2
print("Outcome probabilities [m=0,1,2,3]:", np.round(probs, 6))
print("4/pi^2 universal bound:", round(4 / (np.pi ** 2), 6))`,
        expectedOutput: `Layer 1: [0.5+0.j 0.5+0.j 0.5+0.j 0.5+0.j]
Layer 2: [ 0.5     +0.j       -0.353553+0.353553j  0.      -0.5j       0.353553+0.353553j]
Layer 3: [ 0.353553-0.353553j  0.353553+0.353553j  0.      +0.5j      -0.5     +0.j      ]
Layer 4: [0.25+0.103553j 0.25+0.603553j 0.25-0.603553j 0.25-0.103553j]
Outcome probabilities [m=0,1,2,3]: [0.073223 0.426777 0.426777 0.073223]
4/pi^2 universal bound: 0.405285`
      },
      useCase: {
        title: 'Molecular Ground-State Energy & Eigenvalue Readout',
        libraryMapping:
          'Qiskit qiskit.circuit.library.PhaseEstimation and PennyLane qml.QuantumPhaseEstimation estimate Hamiltonian ground energies E₀ = −2πφ/t with guaranteed precision bounds.',
        algorithmicRole:
          'Provides exponential speedup for spectral estimation whenever the unitary U = e^(−iHt) can be simulated efficiently and an eigenstate overlap exists.',
        classicalAnalogy:
          'Analogous to spectral peak-finding with a finite-window FFT: when a signal frequency falls between FFT bins (spectral leakage), the sinc² kernel still puts > 40.5% of energy in the closest bin.'
      },
      recap: [
        'QPE encodes eigenphase φ via controlled-U^(2^k) kickback and decodes it via inverse QFT_t†.',
        'If 2^t φ is an exact integer m, QPE returns m with 100% probability; otherwise amplitudes follow the Dirichlet kernel sin²(πδ)/(2^(2t)sin²(πδ/2^t)).',
        'Even at the worst-case half-bin offset |δ| = 1/2, the closest integer succeeds with probability ≥ 4/π² ≈ 40.53%.',
        'Using t = n + ⌈log₂(2 + 1/(2ε))⌉ counting qubits guarantees n-bit accuracy with confidence ≥ 1 − ε.'
      ],
      visualizationConfig: {
        mode: 'euler-roots',
        defaultTheta: 2.3562,
        defaultPhi: 0.7854,
        defaultRadius: 1,
        caption: '4th roots of unity grid vs. non-dyadic phase φ = 3/8 (angle 3π/4) causing balanced Dirichlet leakage into m = 1 and m = 2.'
      }
    },
    {
      id: 'd40-t4',
      dayNumber: 40,
      topicNumber: 4,
      title: "Shor's Algorithm (Order-Finding Reduction & Continued-Fraction Proof)",
      subtitle: 'Modular eigenphases U_a|u_s⟩ = e^(2πis/r)|u_s⟩, Legendre’s continued-fraction theorem & RSA factoring',
      definition: {
        intuition:
          'Shor’s algorithm factors an n-bit composite integer N in polynomial time O(n³) by reducing factoring to modular order-finding: finding the smallest r > 0 with a^r ≡ 1 (mod N). Quantum Phase Estimation on the modular multiplier U_a|y⟩ = |ay mod N⟩ yields a binary fraction m/2^t approximating s/r within 1/(2r²); Legendre’s continued-fraction theorem then proves that the exact reduced fraction s/r MUST appear among the continued-fraction convergents of m/2^t.',
        formalLatex:
          '\\left|\\frac{m}{2^t} - \\frac{s}{r}\\right| \\le \\frac{1}{2^{t+1}} < \\frac{1}{2r^2} \\implies \\frac{s}{r} = \\frac{p_j}{q_j}\\text{ (a convergent of }\\frac{m}{2^t}\\text{)}',
        keyTerms: [
          {
            term: 'Modular Multiplication Unitary U_a',
            traceId: 'd40t4-ua',
            description: 'Reversible permutation operator U_a|y⟩ = |ay mod N⟩ (for gcd(a,N)=1) whose eigenvalues are r-th roots of unity e^(2πis/r).'
          },
          {
            term: 'Fourier Eigenstate Superposition',
            traceId: 'd40t4-eigen',
            description: 'Identity (1/√r) ∑_{s=0}^{r-1} |u_s⟩ = |1 mod N⟩ lets QPE run without knowing r or preparing |u_s⟩ in advance!'
          },
          {
            term: 'Legendre Continued-Fraction Theorem',
            traceId: 'd40t4-legendre',
            description: 'Any rational s/r satisfying |x − s/r| < 1/(2r²) is guaranteed to be a convergent p_j/q_j of x = [a₀; a₁, a₂, …].'
          },
          {
            term: 'Order-to-Factor Reduction',
            traceId: 'd40t4-factor',
            description: 'When r is even and a^(r/2) ≢ −1 (mod N), gcd(a^(r/2) ± 1, N) splits N into non-trivial factors.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Shor’s algorithm breaks RSA, Diffie-Hellman, and Elliptic Curve Cryptography in polynomial time—providing the strongest known exponential separation between BQP and classical sub-exponential factoring (GNFS) and driving the global transition to Post-Quantum Cryptography (PQC).',
        quantumDomains: [
          'Integer Factorization & Cryptanalysis of RSA',
          'Hidden Subgroup Problem over Abelian Groups',
          'Discrete Logarithm & Period Finding',
          'Continued-Fraction Classical Post-Processing'
        ],
        coreIdentityLatex:
          'a^r \\equiv 1 \\pmod N \\implies (a^{r/2} - 1)(a^{r/2} + 1) \\equiv 0 \\pmod N \\implies p,q = \\gcd(a^{r/2}\\pm 1, N)'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'U_a|u_s\\rangle = e^{2\\pi i s/r}|u_s\\rangle, \\qquad |u_s\\rangle = \\frac{1}{\\sqrt{r}}\\sum_{k=0}^{r-1} e^{-2\\pi i s k/r}|a^k \\bmod N\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Eigenvalues of Modular Multiplication U_a',
            formulaLatex:
              'U_a|u_s\\rangle = \\frac{1}{\\sqrt{r}}\\sum_{k=0}^{r-1} e^{-2\\pi i s k/r}|a^{k+1}\\bmod N\\rangle = e^{2\\pi i s/r}\\frac{1}{\\sqrt{r}}\\sum_{j=0}^{r-1} e^{-2\\pi i s j/r}|a^j\\bmod N\\rangle = e^{2\\pi i s/r}|u_s\\rangle',
            explanation:
              'Re-indexing j = k + 1 mod r (using a^r ≡ 1 mod N and e^(−2πis) = 1) pulls out the exact eigenphase e^(2πis/r).',
            traceIds: ['d40t4-ua', 'd40t4-eigen']
          },
          {
            stepNumber: 2,
            title: 'Run QPE on |1 mod N⟩ Using t > 2⌈log₂ N⌉ Precision Qubits',
            formulaLatex:
              '|1\\rangle = \\frac{1}{\\sqrt{r}}\\sum_{s=0}^{r-1}|u_s\\rangle \\xrightarrow{\\text{QPE}} \\text{measures } m \\text{ with } \\left|\\frac{m}{2^t} - \\frac{s}{r}\\right| \\le \\frac{1}{2^{t+1}} < \\frac{1}{2N^2} < \\frac{1}{2r^2}',
            explanation:
              'Because 2^t > N² > r², the QPE measurement error is strictly smaller than 1/(2r²), satisfying Legendre’s exact hypothesis.',
            traceIds: ['d40t4-legendre']
          },
          {
            stepNumber: 3,
            title: 'Extract r via Continued Fractions & Compute gcd(a^(r/2) ± 1, N)',
            formulaLatex:
              '\\frac{m}{2^t} = a_0 + \\cfrac{1}{a_1 + \\cfrac{1}{a_2 + \\ddots}} \\implies q_j = r \\implies \\gcd(a^{r/2}-1, N),\\; \\gcd(a^{r/2}+1, N)',
            explanation:
              'Euclidean division generates all convergents p_j/q_j in O(log³ N) classical time; testing a^(q_j) ≡ 1 (mod N) recovers r and factors N.',
            traceIds: ['d40t4-legendre', 'd40t4-factor']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Shor Modular Eigenphase Circuit for N = 15, a = 7 (Order r = 4) & Continued-Fraction Proof',
        scenarioDescription:
          'Factor N = 15 using coprime base a = 7, whose cyclic multiplicative orbit {7⁰, 7¹, 7², 7³} mod 15 = {1, 7, 4, 13} maps bijectively onto the 2-qubit register {|00⟩, |01⟩, |10⟩, |11⟩}. Starting from phase-index state |ψ₀⟩ = |11⟩ (s = 3), apply 4 sequential 4×4 unitary layers—QFT₂† preparing modular eigenstate |u₃⟩, modular multiplier U₇, squared multiplier U₇² = U₄, and readout QFT₂—then run Legendre’s continued-fraction algorithm on an 8-bit QPE reading 191/256 ≈ 3/4 to recover r = 4 and factors 3 × 5 = 15.',
        initialStateLatex:
          '|\\psi_0\\rangle = |11\\rangle = \\begin{pmatrix} 0 \\\\ 0 \\\\ 0 \\\\ 1 \\end{pmatrix} \\quad (\\text{Eigenphase index } s = 3)',
        taggedValues: [
          {
            id: 'd40t4-v1',
            symbol: 'N, a',
            latex: 'N = 15,\\; a = 7 \\quad (\\gcd(7,15)=1)',
            valueDisplay: 'Orbit {1, 7, 4, 13} mod 15',
            tag: 'User-Defined',
            explanation: 'Target composite integer N=15 and random coprime base a=7.'
          },
          {
            id: 'd40t4-v2',
            symbol: 'QFT₂, i',
            latex: '\\omega_4 = e^{2\\pi i/4} = i,\\quad (\\text{QFT}_2)_{jk} = \\frac{1}{2}i^{jk}',
            valueDisplay: '4th primitive root of unity i',
            tag: 'Constant',
            explanation: 'Discrete Fourier transform entries diagonalizing the cyclic 4-element orbit.'
          },
          {
            id: 'd40t4-v3',
            symbol: 'r, p, q',
            latex: 'r = 4 \\implies \\gcd(7^2 - 1, 15) = 3,\\; \\gcd(7^2 + 1, 15) = 5',
            valueDisplay: '15 = 3 × 5 (from convergent 3/4 of 191/256)',
            tag: 'Formula-Defined',
            explanation: 'Extracted period r=4 and non-trivial prime factors recovered via Euclidean GCD.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Prepare Modular Eigenstate |u₃⟩ via QFT₂†',
            gateName: 'QFT₂†',
            matrixLatex:
              '\\text{QFT}_2^\\dagger = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -i & -1 & i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & i & -1 & -i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = \\text{QFT}_2^\\dagger|11\\rangle = |u_3\\rangle = \\frac{1}{2}\\sum_{k=0}^{3} e^{-2\\pi i (3k)/4}|7^k\\bmod 15\\rangle',
            substitutionStepsLatex: [
              'k=0: \\frac{1}{2}(1)|1\\rangle,\\quad k=1: \\frac{1}{2}e^{-i3\\pi/2}|7\\rangle = \\frac{i}{2}|7\\rangle',
              'k=2: \\frac{1}{2}e^{-i3\\pi}|4\\rangle = -\\frac{1}{2}|4\\rangle,\\quad k=3: \\frac{1}{2}e^{-i9\\pi/2}|13\\rangle = -\\frac{i}{2}|13\\rangle'
            ],
            arithmeticBreakdown: [
              'Extracts column 3 of QFT₂†: (1/2, i/2, −1/2, −i/2)ᵀ.',
              'Each amplitude carries exact modular Fourier phase i^k on orbit state |7^k mod 15⟩.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = |u_3\\rangle = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ i \\\\ -1 \\\\ -i \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{|1|^2 + |i|^2 + |-1|^2 + |-i|^2}{4} = \\frac{4}{4} = 1',
            traceTokens: [
              { tokenId: 'd40t4-l1-in', label: '|11⟩ (s=3)', latex: '|11\\rangle', role: 'input' },
              { tokenId: 'd40t4-l1-op', label: 'QFT₂†', latex: '\\text{QFT}_2^\\dagger', role: 'operator' },
              { tokenId: 'd40t4-l1-out', label: '|u₃⟩', latex: '|u_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Apply Modular Multiplier U₇ (y ↦ 7y mod 15)',
            gateName: 'U₇ (Modular ×7 mod 15)',
            matrixLatex:
              'U_7 = \\begin{pmatrix} 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_7|u_3\\rangle = e^{2\\pi i (3/4)}|u_3\\rangle = (-i)|u_3\\rangle',
            substitutionStepsLatex: [
              '7\\cdot 1 \\equiv 7,\\; 7\\cdot 7 = 49 \\equiv 4,\\; 7\\cdot 4 = 28 \\equiv 13,\\; 7\\cdot 13 = 91 \\equiv 1 \\pmod{15}',
              'U_7\\cdot\\frac{1}{2}\\begin{pmatrix}1\\\\i\\\\-1\\\\-i\\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix}-i\\\\1\\\\i\\\\-1\\end{pmatrix} = (-i)\\cdot\\frac{1}{2}\\begin{pmatrix}1\\\\i\\\\-1\\\\-i\\end{pmatrix}'
            ],
            arithmeticBreakdown: [
              'Cyclic shift moves row 3 (−i/2) to row 0, row 0 (1/2) to row 1, row 1 (i/2) to row 2, and row 2 (−1/2) to row 3.',
              'Factoring out (−i): (−i)(1) = −i, (−i)(i) = +1, (−i)(−1) = +i, (−i)(−i) = −1. Exact eigenvalue λ₃ = −i = e^(2πi·3/4)!'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{2}\\begin{pmatrix} -i \\\\ 1 \\\\ i \\\\ -1 \\end{pmatrix} = -i|u_3\\rangle',
            probabilityVerificationLatex:
              '\\frac{|-i|^2 + 1^2 + |i|^2 + (-1)^2}{4} = 1',
            traceTokens: [
              { tokenId: 'd40t4-l2-in', label: '|u₃⟩', latex: '|u_3\\rangle', role: 'input' },
              { tokenId: 'd40t4-l2-op', label: 'U₇', latex: 'U_7', role: 'operator' },
              { tokenId: 'd40t4-l2-out', label: '−i|u₃⟩', latex: 'e^{2\\pi i(3/4)}|u_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Repeated Squaring U₇² = U₄ (y ↦ 4y mod 15)',
            gateName: 'U₇² = U₄',
            matrixLatex:
              'U_7^2 = U_4 = \\begin{pmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_7^2|\\psi_2\\rangle = U_7^3|u_3\\rangle = (-i)^3|u_3\\rangle = +i|u_3\\rangle',
            substitutionStepsLatex: [
              '7^2 = 49 \\equiv 4 \\pmod{15} \\implies U_7^2\\text{ swaps } (1\\leftrightarrow 4)\\text{ and }(7\\leftrightarrow 13)',
              'U_7^2\\cdot\\frac{1}{2}\\begin{pmatrix}-i\\\\1\\\\i\\\\-1\\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix}i\\\\-1\\\\-i\\\\1\\end{pmatrix} = (+i)|u_3\\rangle'
            ],
            arithmeticBreakdown: [
              'Repeated squaring computes U_a^(2^k) in O(k) modular multiplications rather than 2^k steps—essential for polynomial complexity.',
              'Eigenvalue accumulates to (−i)·(−i)² = (−i)(−1) = +i = e^(2πi(3·3/4)).'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{2}\\begin{pmatrix} i \\\\ -1 \\\\ -i \\\\ 1 \\end{pmatrix} = i|u_3\\rangle',
            probabilityVerificationLatex:
              '\\frac{|i|^2 + (-1)^2 + |-i|^2 + 1^2}{4} = 1',
            traceTokens: [
              { tokenId: 'd40t4-l3-in', label: '−i|u₃⟩', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd40t4-l3-op', label: 'U₇² = U₄', latex: 'U_7^2', role: 'operator' },
              { tokenId: 'd40t4-l3-out', label: '+i|u₃⟩', latex: 'i|u_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — QFT₂ Phase Extraction & Continued-Fraction Factoring of 15',
            gateName: 'QFT₂ + Continued Fractions',
            matrixLatex:
              '\\text{QFT}_2 = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & i & -1 & -i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & -i & -1 & i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = \\text{QFT}_2|\\psi_3\\rangle = i|11\\rangle \\implies \\frac{s}{r} = \\frac{3}{4}',
            substitutionStepsLatex: [
              'c_0^{(4)} = \\frac{1}{4}(i - 1 - i + 1) = 0,\\quad c_1^{(4)} = \\frac{1}{4}(i - i + i - i) = 0,\\quad c_2^{(4)} = \\frac{1}{4}(i + 1 - i - 1) = 0',
              'c_3^{(4)} = \\frac{1}{4}\\bigl(i + (-i)(-1) + (-1)(-i) + i(1)\\bigr) = \\frac{4i}{4} = i',
              '\\text{8-bit QPE reading } \\frac{191}{256} = [0; 1, 2, 1, 16, 2] \\xrightarrow{\\text{convergent } p_2/q_2} \\frac{3}{4} \\implies r = 4',
              '\\gcd(7^{4/2} - 1, 15) = \\gcd(48, 15) = 3, \\qquad \\gcd(7^{4/2} + 1, 15) = \\gcd(50, 15) = 5'
            ],
            arithmeticBreakdown: [
              'QFT₂ concentrates 100% of probability into |11⟩ (s = 3), giving phase s/r = 3/4.',
              'Check Legendre condition on 8-bit noisy reading 191/256: |191/256 − 3/4| = 1/256 < 1/(2·4²) = 1/32.',
              'Continued-fraction convergents of 191/256: 0/1, 1/1, 2/3, 3/4 (STOP! 7⁴ mod 15 = 1 ⇒ r = 4).',
              'Since r = 4 is even and 7² = 49 ≡ 4 ≢ −1 (mod 15), gcd(48,15)=3 and gcd(50,15)=5 factor 15 = 3 × 5!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{pmatrix} 0 \\\\ 0 \\\\ 0 \\\\ i \\end{pmatrix} = i|11\\rangle \\implies r = 4 \\implies 15 = 3 \\times 5',
            probabilityVerificationLatex:
              'P(|11\\rangle) = |i|^2 = 1, \\qquad 3 \\times 5 = 15',
            traceTokens: [
              { tokenId: 'd40t4-l4-in', label: '+i|u₃⟩', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd40t4-l4-op', label: 'QFT₂', latex: '\\text{QFT}_2', role: 'operator' },
              { tokenId: 'd40t4-l4-out', label: 'r=4 → 3×5', latex: '15 = 3\\times 5', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\text{ord}_{15}(7) = 4,\\quad \\frac{191}{256} \\xrightarrow{\\text{CF}} \\frac{3}{4},\\quad \\gcd(7^2\\pm 1, 15) = \\{3, 5\\}'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + NumPy + Fractions',
        code: `import math
from fractions import Fraction
import numpy as np
from qiskit.quantum_info import Statevector, Operator

QFT2 = np.array([
    [1,  1,  1,  1],
    [1, 1j, -1, -1j],
    [1, -1,  1, -1],
    [1, -1j, -1, 1j]
], dtype=complex) / 2.0

U7 = np.array([
    [0, 0, 0, 1],
    [1, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 1, 0]
], dtype=complex)
U7_sq = U7 @ U7

layers = [QFT2.conj().T, U7, U7_sq, QFT2]
sv = Statevector([0, 0, 0, 1])  # |11> -> s=3
for idx, op in enumerate(layers, 1):
    sv = sv.evolve(Operator(op))
    print(f"Layer {idx}:", np.round(sv.data, 6))

# Classical continued-fraction recovery from 8-bit QPE reading 191/256
frac = Fraction(191, 256).limit_denominator(15)
r = frac.denominator
p = math.gcd(pow(7, r // 2) - 1, 15)
q = math.gcd(pow(7, r // 2) + 1, 15)
print(f"Continued fraction: 191/256 -> {frac} (r = {r})")
print(f"Factors of 15: gcd(7^2-1, 15)={p}, gcd(7^2+1, 15)={q} -> {p}*{q}={p*q}")`,
        expectedOutput: `Layer 1: [ 0.5+0.j   0. +0.5j -0.5+0.j   0. -0.5j]
Layer 2: [ 0. -0.5j  0.5+0.j   0. +0.5j -0.5+0.j ]
Layer 3: [ 0. +0.5j -0.5+0.j   0. -0.5j  0.5+0.j ]
Layer 4: [0.+0.j 0.+0.j 0.+0.j 0.+1.j]
Continued fraction: 191/256 -> 3/4 (r = 4)
Factors of 15: gcd(7^2-1, 15)=3, gcd(7^2+1, 15)=5 -> 3*5=15`
      },
      useCase: {
        title: 'RSA Cryptanalysis & Post-Quantum Cryptography Motivation',
        libraryMapping:
          'Qiskit modular exponentiation + QFT order-finding circuits and Python fractions.Fraction.limit_denominator() implement end-to-end Shor factoring and resource estimation.',
        algorithmicRole:
          'Solves integer factorization and discrete logarithms in polynomial O((log N)³) time, achieving an exponential speedup over all known classical algorithms.',
        classicalAnalogy:
          'Like using a musical spectrum analyzer (QFT) to measure the fundamental frequency 1/r of a repeating modular sequence 7^k mod 15, then snapping the measured frequency to an exact fraction via continued fractions.'
      },
      recap: [
        'Shor’s algorithm reduces factoring composite N to finding the modular period r of f(x) = a^x mod N.',
        'Because |1 mod N⟩ = (1/√r)∑_s |u_s⟩, running QPE on |1 mod N⟩ samples a random phase s/r without knowing r beforehand.',
        'Choosing t > 2⌈log₂ N⌉ ensures |m/2^t − s/r| < 1/(2r²), guaranteeing via Legendre’s theorem that s/r is a continued-fraction convergent of m/2^t.',
        'For even r with a^(r/2) ≢ −1 (mod N), gcd(a^(r/2) ± 1, N) yields non-trivial prime factors with probability ≥ 1/2 per random base.'
      ],
      visualizationConfig: {
        mode: 'shor-periodicity',
        defaultTheta: 1.5708,
        defaultPhi: 4.7124,
        defaultRadius: 1,
        modBase: 7,
        modN: 15,
        caption: 'Modular exponentiation f(x) = 7^x mod 15 showing exact period r = 4 ({1, 7, 4, 13}) recovered by Shor’s algorithm.'
      }
    }
  ]
};
