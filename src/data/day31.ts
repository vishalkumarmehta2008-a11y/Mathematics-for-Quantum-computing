import { DayModule } from '../types/syllabus';

export const day31Module: DayModule = {
  dayNumber: 31,
  phaseTitle: 'Phase 4: Probability, Statistics & Information Theory (Days 25–31)',
  dayTheme: 'Von Neumann Entropy, Quantum Relative Entropy, Subadditivity, Holevo’s Bound & Phase 4 Consolidation',
  auditSummaryFromPrevDay:
    'Day 30 Audit Passed (100% Compliant): All 4 quantum measurement & uncertainty topics (Born Rule & Projective Measurements, Symmetric Trine POVM, Quantum Expectation & ΔA, Robertson-Schrödinger Uncertainty) verified against Page 5 of the syllabus with exact 4-layer 4×4 arithmetic, unique traceIds, complete value tags, and verified Qiskit Statevector code.',
  topics: [
    {
      id: 'd31-t1',
      dayNumber: 31,
      topicNumber: 1,
      title: 'Von Neumann Entropy S(ρ) & Entanglement Entropy',
      subtitle: 'Spectral entropy S(ρ) = −Tr(ρ log₂ ρ) and bipartite entanglement measurement via S(ρ_A)',
      definition: {
        intuition:
          'Von Neumann entropy extends Shannon entropy from classical probability vectors to quantum density matrices ρ by evaluating the Shannon entropy of ρ’s eigenvalue spectrum. For a pure bipartite state |ψ⟩_AB, global entropy S(ρ_AB) is zero, while reduced entropy S(ρ_A) = S(ρ_B) is the exact Entanglement Entropy—zero for product states and 1 bit for maximally entangled Bell states.',
        formalLatex:
          'S(\\rho) = -\\text{Tr}(\\rho \\log_2 \\rho) = -\\sum_j \\lambda_j \\log_2 \\lambda_j, \\qquad E(|\\psi\\rangle_{AB}) = S(\\rho_A) = S(\\text{Tr}_B(|\\psi\\rangle\\langle\\psi|))',
        keyTerms: [
          {
            term: 'Von Neumann Entropy S(ρ)',
            traceId: 'd31-t1-vn',
            description: 'Basis-independent quantum uncertainty equal to −∑ λ_j log₂ λ_j over the eigenvalues of ρ; vanishes if and only if ρ is pure.'
          },
          {
            term: 'Entanglement Entropy S(ρ_A)',
            traceId: 'd31-t1-ent',
            description: 'Von Neumann entropy of the reduced density matrix ρ_A = Tr_B(ρ_AB) of a pure bipartite state; equals 0 for product states and log₂ d for maximally entangled states.'
          },
          {
            term: 'Local Unitary Invariance',
            traceId: 'd31-t1-inv',
            description: 'Applying U_A ⊗ U_B transforms ρ_A → U_A ρ_A U_A†, leaving eigenvalues and S(ρ_A) strictly unchanged.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Von Neumann entropy governs quantum data compression (Schumacher’s theorem: n copies of ρ compress to n S(ρ) qubits), quantifies bipartite entanglement in condensed-matter Area Laws and tensor networks (MPS bond dimension χ ≥ 2^{S(ρ_A)}), and diagnoses thermalization and decoherence in noisy quantum processors.',
        quantumDomains: [
          'Schumacher Quantum Data Compression',
          'Bipartite Entanglement Quantification & Area Laws',
          'Tensor Network / MPS Bond-Dimension Budgeting',
          'Open Quantum System Decoherence Diagnostics'
        ],
        coreIdentityLatex:
          '0 \\le S(\\rho_A) \\le \\log_2 d_A, \\qquad S(U \\rho U^\\dagger) = S(\\rho), \\qquad |\\psi\\rangle_{AB}\\text{ pure} \\implies S(\\rho_A) = S(\\rho_B)'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\rho_A = \\text{Tr}_B(|\\psi\\rangle\\langle\\psi|), \\qquad \\det(\\rho_A - \\lambda I_2) = 0, \\qquad S(\\rho_A) = -\\lambda_1\\log_2\\lambda_1 - \\lambda_2\\log_2\\lambda_2',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute the 2×2 Reduced Density Matrix ρ_A via Partial Trace',
            formulaLatex:
              '(\\rho_A)_{ab} = \\sum_{c \\in \\{0,1\\}} \\psi_{ac}\\psi_{bc}^*, \\qquad \\rho_A = \\begin{pmatrix} |\\psi_{00}|^2+|\\psi_{01}|^2 & \\psi_{00}\\psi_{10}^*+\\psi_{01}\\psi_{11}^* \\\\ \\psi_{10}\\psi_{00}^*+\\psi_{11}\\psi_{01}^* & |\\psi_{10}|^2+|\\psi_{11}|^2 \\end{pmatrix}',
            explanation:
              'Tracing out qubit B averages over its computational basis {|0⟩, |1⟩}, producing the Hermitian positive-semidefinite operator ρ_A.',
            traceIds: ['d31-t1-ent']
          },
          {
            stepNumber: 2,
            title: 'Diagonalize ρ_A to Extract Schmidt Squared Singular Values λ₁, λ₂',
            formulaLatex:
              '\\lambda_{1,2} = \\frac{1 \\pm \\sqrt{1 - 4\\det(\\rho_A)}}{2}, \\qquad \\lambda_1 + \\lambda_2 = \\text{Tr}(\\rho_A) = 1',
            explanation:
              'Because Tr(ρ_A) = 1, the eigenvalues of a single-qubit reduced density matrix are completely determined by det(ρ_A).',
            traceIds: ['d31-t1-vn']
          },
          {
            stepNumber: 3,
            title: 'Evaluate Binary Spectral Entropy S(ρ_A) in Bits',
            formulaLatex:
              'S(\\rho_A) = -\\lambda_1 \\log_2(\\lambda_1) - \\lambda_2 \\log_2(\\lambda_2) \\quad (\\text{with } 0\\log_2 0 := 0)',
            explanation:
              'A pure product state gives {1, 0} → 0 bits; a maximally entangled state gives {0.5, 0.5} → 1.0000 bit.',
            traceIds: ['d31-t1-vn', 'd31-t1-ent']
          },
          {
            stepNumber: 4,
            title: 'Verify Local Unitary Invariance Under U_A ⊗ U_B',
            formulaLatex:
              '\\rho_A\' = U_A \\rho_A U_A^\\dagger \\implies \\text{spec}(\\rho_A\') = \\text{spec}(\\rho_A) \\implies S(\\rho_A\') = S(\\rho_A)',
            explanation:
              'Local gates rotate the eigenbasis of ρ_A without creating or destroying entanglement; only two-qubit entangling gates change S(ρ_A).',
            traceIds: ['d31-t1-inv']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Entanglement Entropy Trajectory: From 0 Bits to 0.9427 Bits, Local Invariance & 1-Bit Saturation',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, we apply four 4×4 layers: U₁ = R_y(θ₁) ⊗ I₂ (cos(θ₁/2)=0.8, sin(θ₁/2)=0.6), U₂ = CNOT₀→₁, U₃ = H ⊗ I₂ (local unitary), and U₄ = CNOT₀→₁. At every layer we explicitly compute ρ_A = Tr_B(|ψ⟩⟨ψ|), its eigenvalues {λ₁, λ₂}, and the exact von Neumann entanglement entropy S(ρ_A)—observing 0 → 0.9427 → 0.9427 (invariant!) → 1.0000 bit.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}, \\qquad S(\\rho_{A,0}) = 0',
        taggedValues: [
          {
            id: 'd31-t1-val-theta',
            symbol: 'θ₁',
            latex: '\\theta_1 = 2\\arcsin(0.6) \\approx 1.2870\\text{ rad}',
            valueDisplay: 'cos(θ₁/2)=0.8, sin(θ₁/2)=0.6',
            tag: 'User-Defined',
            explanation: 'Initial Y-rotation setting exact rational probabilities 0.64 and 0.36 on qubit A.'
          },
          {
            id: 'd31-t1-val-max',
            symbol: 'log₂ d_A',
            latex: '\\log_2(2) = 1.0000\\text{ bit}',
            valueDisplay: '1.0000 bit ceiling',
            tag: 'Constant',
            explanation: 'Maximum possible von Neumann entropy for a single-qubit reduced state ρ_A ∈ ℂ^{2×2}.'
          },
          {
            id: 'd31-t1-val-s2',
            symbol: 'S(ρ_A)',
            latex: '0 \\to 0.9427 \\to 0.9427 \\to 1.0000\\text{ bits}',
            valueDisplay: '0 → 0.9427 → 0.9427 → 1.0000 bits',
            tag: 'Formula-Defined',
            explanation: 'Exact von Neumann entanglement entropy trajectory across the 4 circuit layers.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Local Preparation U₁ = R_y(θ₁) ⊗ I₂ Produces Pure Product State (S = 0)',
            gateName: 'U₁ = R_y(θ₁) ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\quad \\rho_{A,1} = \\text{Tr}_B(|\\psi_1\\rangle\\langle\\psi_1|), \\quad S(\\rho_{A,1}) = -\\sum_j \\lambda_j \\log_2 \\lambda_j',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [0.8,\\; 0,\\; 0.6,\\; 0]^T = (0.8|0\\rangle + 0.6|1\\rangle)\\otimes|0\\rangle',
              '\\rho_{A,1} = \\begin{pmatrix} 0.64 & 0.48 \\\\ 0.48 & 0.36 \\end{pmatrix} \\implies \\det(\\rho_{A,1}) = 0.2304 - 0.2304 = 0',
              '\\lambda_{1,2} = \\{1.0000,\\; 0.0000\\} \\implies S(\\rho_{A,1}) = -1\\log_2(1) - 0 = 0.0000\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'Multiply U₁ by |00⟩: [0.8, 0, 0.6, 0]ᵀ (norm² = 0.64 + 0.36 = 1.0000).',
              'Partial trace over B: ρ_A,00 = 0.8²+0² = 0.64; ρ_A,11 = 0.6²+0² = 0.36; ρ_A,01 = 0.8(0.6) = 0.48.',
              'Zero determinant confirms rank 1 (pure reduced state), so entanglement entropy is identically 0 bits.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.8, 0, 0.6, 0]^T, \\quad S(\\rho_{A,1}) = 0.0000\\text{ bits}',
            probabilityVerificationLatex:
              '\\lambda_1 + \\lambda_2 = 1 + 0 = 1.0000, \\quad S(\\rho_{AB,1}) = S(\\rho_{A,1}) = 0',
            traceTokens: [
              { tokenId: 'd31-t1-ent', label: 'S(ρ_A,1) = 0.0000', latex: 'S(\\rho_{A,1}) = 0', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Entangling Gate CNOT₀→₁ Creates Partial Entanglement S(ρ_A) = 0.9427 Bits',
            gateName: 'U₂ = CNOT₀→₁',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\quad \\rho_{A,2} = \\text{Tr}_B(|\\psi_2\\rangle\\langle\\psi_2|), \\quad S(\\rho_{A,2}) = -\\lambda_1\\log_2\\lambda_1 - \\lambda_2\\log_2\\lambda_2',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = [0.8,\\; 0,\\; 0,\\; 0.6]^T = 0.8|00\\rangle + 0.6|11\\rangle',
              '\\rho_{A,2} = \\begin{pmatrix} 0.64 & 0 \\\\ 0 & 0.36 \\end{pmatrix} \\implies \\lambda_1 = 0.64,\\; \\lambda_2 = 0.36',
              'S(\\rho_{A,2}) = -0.64\\log_2(0.64) - 0.36\\log_2(0.36) = 0.4121 + 0.5306 = 0.9427\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'CNOT swaps |10⟩ and |11⟩, yielding Schmidt form 0.8|00⟩ + 0.6|11⟩.',
              'Off-diagonal coherence vanishes: ρ_A,01 = (0.8)(0) + (0)(0.6) = 0; diagonal entries are 0.64 and 0.36.',
              'log₂(0.64) = −0.643856 → −0.64(−0.643856) = 0.412068; log₂(0.36) = −1.473931 → −0.36(−1.473931) = 0.530615; sum = 0.942683 bits.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.8, 0, 0, 0.6]^T, \\quad S(\\rho_{A,2}) = 0.9427\\text{ bits}',
            probabilityVerificationLatex:
              '0.64 + 0.36 = 1.0000, \\quad S(\\rho_{AB,2}) = 0 < S(\\rho_{A,2}) = 0.9427',
            traceTokens: [
              { tokenId: 'd31-t1-vn', label: 'λ = {0.64, 0.36}', latex: '\\lambda = \\{0.64, 0.36\\}', role: 'intermediate' },
              { tokenId: 'd31-t1-ent', label: 'S(ρ_A,2) = 0.9427', latex: 'S(\\rho_{A,2}) = 0.9427', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Local Hadamard U₃ = H ⊗ I₂ Rotates ρ_A While Preserving S(ρ_A) = 0.9427 Bits',
            gateName: 'U₃ = H ⊗ I₂',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\quad \\rho_{A,3} = H\\rho_{A,2}H^\\dagger, \\quad S(\\rho_{A,3}) = S(\\rho_{A,2})',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}[0.8,\\; 0.6,\\; 0.8,\\; -0.6]^T',
              '\\rho_{A,3} = \\begin{pmatrix} 0.50 & 0.14 \\\\ 0.14 & 0.50 \\end{pmatrix} \\implies \\lambda_{1,2} = 0.50 \\pm 0.14 = \\{0.64,\\; 0.36\\}',
              'S(\\rho_{A,3}) = -0.64\\log_2(0.64) - 0.36\\log_2(0.36) = 0.9427\\text{ bits (strictly invariant!)}'
            ],
            arithmeticBreakdown: [
              'H⊗I₂ maps 0.8|00⟩ → 0.8(|00⟩+|10⟩)/√2 and 0.6|11⟩ → 0.6(|01⟩−|11⟩)/√2.',
              'Partial trace: ρ_A,00 = (0.64+0.36)/2 = 0.50; ρ_A,11 = (0.64+0.36)/2 = 0.50; ρ_A,01 = (0.64−0.36)/2 = 0.14.',
              'Eigenvalues of symmetric 2×2 [[0.50, 0.14], [0.14, 0.50]] are 0.50 ± 0.14 = {0.64, 0.36} — identical spectrum, proving local unitary invariance!'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}[0.8, 0.6, 0.8, -0.6]^T, \\quad S(\\rho_{A,3}) = 0.9427\\text{ bits}',
            probabilityVerificationLatex:
              '\\text{Tr}(\\rho_{A,3}) = 0.50 + 0.50 = 1.0000, \\quad \\det(\\rho_{A,3}) = 0.25 - 0.0196 = 0.2304 = 0.64(0.36)',
            traceTokens: [
              { tokenId: 'd31-t1-inv', label: 'Invariant S = 0.9427', latex: 'S(H\\rho_A H^\\dagger) = 0.9427', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Second Entangler U₄ = CNOT₀→₁ Cancels Off-Diagonal Coherence & Saturates S(ρ_A) = 1.0000 Bit',
            gateName: 'U₄ = CNOT₀→₁',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\quad \\rho_{A,4} = \\text{Tr}_B(|\\psi_4\\rangle\\langle\\psi_4|), \\quad S(\\rho_{A,4}) = -\\sum_j \\lambda_j\\log_2\\lambda_j',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}[0.8,\\; 0.6,\\; -0.6,\\; 0.8]^T',
              '\\rho_{A,4,01} = \\frac{1}{2}\\big((0.8)(-0.6) + (0.6)(0.8)\\big) = \\frac{1}{2}(-0.48 + 0.48) = 0 \\implies \\rho_{A,4} = \\begin{pmatrix} 0.5 & 0 \\\\ 0 & 0.5 \\end{pmatrix}',
              '\\lambda_{1,2} = \\{0.5,\\; 0.5\\} \\implies S(\\rho_{A,4}) = -0.5\\log_2(0.5) - 0.5\\log_2(0.5) = 1.0000\\text{ bit}'
            ],
            arithmeticBreakdown: [
              'Swapping |10⟩ and |11⟩ produces [0.8, 0.6, −0.6, 0.8]ᵀ / √2 (norm² = (0.64+0.36+0.36+0.64)/2 = 1.0000).',
              'The two rows of the 2×2 amplitude matrix [[0.8, 0.6], [−0.6, 0.8]]/√2 are orthogonal vectors of equal length!',
              'Therefore ρ_A,4 = I₂/2 (maximally mixed reduced state) and entanglement entropy saturates its 1.0000-bit ceiling!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}[0.8, 0.6, -0.6, 0.8]^T, \\quad \\rho_{A,4} = \\frac{I_2}{2}, \\quad S(\\rho_{A,4}) = 1.0000\\text{ bit}',
            probabilityVerificationLatex:
              '0.32 + 0.18 + 0.18 + 0.32 = 1.0000, \\quad S(\\rho_{A,4}) = \\log_2(2) = 1.0000\\text{ bit}',
            traceTokens: [
              { tokenId: 'd31-t1-vn', label: 'ρ_A,4 = I₂/2', latex: '\\rho_{A,4} = I_2/2', role: 'intermediate' },
              { tokenId: 'd31-t1-ent', label: 'Max S = 1.0000 bit', latex: 'S(\\rho_{A,4}) = 1.0000', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'S(\\rho_A):\\; 0.0000 \\xrightarrow{\\text{CNOT}} 0.9427 \\xrightarrow{H\\otimes I} 0.9427 \\xrightarrow{\\text{CNOT}} 1.0000\\text{ bit}'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator, partial_trace, entropy) & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator, partial_trace, entropy

# [User-Defined] cos(theta1/2)=0.8, sin(theta1/2)=0.6
Ry = np.array([[0.8, -0.6], [0.6, 0.8]], dtype=complex)
I2 = np.eye(2, dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)

U1 = Operator(np.kron(Ry, I2))
U2 = Operator(np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex))
U3 = Operator(np.kron(H, I2))
U4 = U2

psi = Statevector([1, 0, 0, 0])
for idx, U in enumerate([U1, U2, U3, U4], start=1):
    psi = psi.evolve(U)
    rho_A = partial_trace(psi, [0])
    eigs = np.sort(np.real(np.linalg.eigvalsh(rho_A.data)))[::-1]
    S_A = entropy(rho_A, base=2)
    print(f"Layer {idx}: eig(rho_A)={np.round(eigs, 4)}, S(rho_A)={S_A:.4f} bits")`,
        expectedOutput: `Layer 1: eig(rho_A)=[1. 0.], S(rho_A)=0.0000 bits
Layer 2: eig(rho_A)=[0.64 0.36], S(rho_A)=0.9427 bits
Layer 3: eig(rho_A)=[0.64 0.36], S(rho_A)=0.9427 bits
Layer 4: eig(rho_A)=[0.5 0.5], S(rho_A)=1.0000 bits`
      },
      useCase: {
        title: 'Entanglement Budgeting in Matrix Product States (MPS) & Quantum Chemistry',
        libraryMapping:
          'Qiskit computes von Neumann entropy via `qiskit.quantum_info.entropy(partial_trace(state, traced_qubits), base=2)` using `scipy.linalg.eigvalsh`; PennyLane exposes `qml.vn_entropy(wires=[0])`.',
        algorithmicRole:
          'Entanglement entropy S(ρ_A) across a bipartition directly sets the minimum classical MPS bond dimension χ ≥ 2^{S(ρ_A)} needed to simulate a quantum circuit without truncation error.',
        classicalAnalogy:
          'Analogous to the Shannon entropy of singular-value weights in SVD/PCA dimensionality reduction: low entropy means a low-rank approximation captures nearly 100% of the state.'
      },
      recap: [
        'S(ρ) = −Tr(ρ log₂ ρ) = −∑ λ_j log₂ λ_j vanishes iff ρ is a pure state.',
        'For any pure bipartite state |ψ⟩_AB, entanglement entropy satisfies S(ρ_A) = S(ρ_B) ∈ [0, log₂ d_A].',
        'Local unitaries U_A ⊗ U_B preserve the eigenvalue spectrum of ρ_A and leave S(ρ_A) invariant.',
        'Maximal entanglement occurs when ρ_A = I_d / d, saturating S(ρ_A) = log₂ d.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0,
        defaultRadius: 0.28,
        caption: 'As entanglement grows, the reduced Bloch vector shrinks from ||r|| = 1 (pure, S = 0) to ||r|| = 0 (center of sphere, S = 1 bit).'
      }
    },
    {
      id: 'd31-t2',
      dayNumber: 31,
      topicNumber: 2,
      title: 'Quantum Relative Entropy & Subadditivity Inequalities',
      subtitle: 'Klein’s inequality S(ρ‖σ) ≥ 0, subadditivity S(ρ_AB) ≤ S(ρ_A) + S(ρ_B), and quantum mutual information I(A:B)',
      definition: {
        intuition:
          'Quantum relative entropy S(ρ‖σ) = Tr(ρ(log₂ ρ − log₂ σ)) generalizes classical KL divergence to non-commuting density matrices, measuring the asymmetric statistical distinguishability of ρ from σ. Applying Klein’s inequality S(ρ‖σ) ≥ 0 to σ = ρ_A ⊗ ρ_B immediately proves Subadditivity S(ρ_AB) ≤ S(ρ_A) + S(ρ_B) and shows that Quantum Mutual Information I(A:B) can reach 2 bits for two qubits—double the classical 1-bit limit!',
        formalLatex:
          'S(\\rho \\| \\sigma) = \\text{Tr}\\big(\\rho(\\log_2\\rho - \\log_2\\sigma)\\big) \\ge 0, \\qquad I(A:B) = S(\\rho_A) + S(\\rho_B) - S(\\rho_{AB}) = S(\\rho_{AB}\\|\\rho_A\\otimes\\rho_B)',
        keyTerms: [
          {
            term: 'Quantum Relative Entropy S(ρ‖σ)',
            traceId: 'd31-t2-qre',
            description: 'Non-negative (Klein’s inequality) quantum divergence S(ρ‖σ) ≥ 0 with equality iff ρ = σ; infinite if supp(ρ) ⊄ supp(σ).'
          },
          {
            term: 'Subadditivity & Araki–Lieb',
            traceId: 'd31-t2-sub',
            description: 'Bounds joint entropy from both sides: |S(ρ_A) − S(ρ_B)| ≤ S(ρ_AB) ≤ S(ρ_A) + S(ρ_B).'
          },
          {
            term: 'Quantum Mutual Information I(A:B)',
            traceId: 'd31-t2-qmi',
            description: 'Total classical + quantum correlations I(A:B) = S(ρ_A) + S(ρ_B) − S(ρ_AB), reaching 2 log₂ d for maximally entangled pure states.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Quantum relative entropy is the parent quantity of quantum information theory: its monotonicity under CPTP channels (Data Processing Inequality S(ℰ(ρ)‖ℰ(σ)) ≤ S(ρ‖σ)) implies Strong Subadditivity, Quantum Stein’s Lemma for hypothesis testing, and the thermodynamics of Landauer erasure.',
        quantumDomains: [
          'Quantum Hypothesis Testing & Quantum Stein’s Lemma',
          'Strong Subadditivity & Quantum Markov Chains',
          'Quantum Thermodynamics & Free Energy Bounds',
          'Entanglement Witnessing via I(A:B) > log₂ d'
        ],
        coreIdentityLatex:
          'S(\\rho_A \\| I_2/2) = 1 - S(\\rho_A) \\ge 0, \\qquad |S(\\rho_A) - S(\\rho_B)| \\le S(\\rho_{AB}) \\le S(\\rho_A) + S(\\rho_B)'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'S(\\rho\\|\\sigma) = \\sum_i \\lambda_i\\log_2\\lambda_i - \\sum_{i,j} \\lambda_i |\\langle e_i|f_j\\rangle|^2 \\log_2\\mu_j',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Reduced States ρ_A, ρ_B and Verify Subadditivity',
            formulaLatex:
              'S(\\rho_{AB}) \\le S(\\rho_A) + S(\\rho_B) \\iff I(A:B) = S(\\rho_A) + S(\\rho_B) - S(\\rho_{AB}) \\ge 0',
            explanation:
              'For a pure 2-qubit state S(ρ_AB) = 0, so I(A:B) = 2 S(ρ_A) ∈ [0, 2] bits.',
            traceIds: ['d31-t2-sub', 'd31-t2-qmi']
          },
          {
            stepNumber: 2,
            title: 'Evaluate Relative Entropy Against Maximally Mixed State I₂/2',
            formulaLatex:
              'S(\\rho_A \\| I_2/2) = \\text{Tr}(\\rho_A\\log_2\\rho_A) - \\text{Tr}(\\rho_A(-I_2)) = 1 - S(\\rho_A)',
            explanation:
              'Because log₂(I₂/2) = −I₂ and Tr(ρ_A) = 1, relative entropy to the maximally mixed state equals the exact purity gap 1 − S(ρ_A).',
            traceIds: ['d31-t2-qre']
          },
          {
            stepNumber: 3,
            title: 'Evaluate Non-Commuting Relative Entropy S(ρ_A ‖ ρ_B)',
            formulaLatex:
              'S(\\rho_A \\| \\rho_B) = -S(\\rho_A) - \\text{Tr}(\\rho_A \\log_2 \\rho_B)',
            explanation:
              'When [ρ_A, ρ_B] ≠ 0, we compute log₂ ρ_B in ρ_B’s eigenbasis before taking the trace with ρ_A—capturing basis-mismatch divergence even when both states share identical eigenvalues!',
            traceIds: ['d31-t2-qre']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Subadditivity, Quantum Mutual Information & Non-Commuting Klein’s Inequality Audit',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, we apply U₁ = R_y(π/3) ⊗ I₂, U₂ = CNOT₀→₁, U₃ = H ⊗ I₂, and U₄ = CNOT₀→₁. Across all 4 layers we track I(A:B) = S(ρ_AB ‖ ρ_A ⊗ ρ_B), S(ρ_A ‖ I₂/2), and at Layer 3 compute the non-commuting relative entropy S(ρ_A,3 ‖ ρ_B,3) = 0.3962 bits > 0 even though ρ_A,3 and ρ_B,3 have identical eigenvalues {0.75, 0.25}.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd31-t2-val-phi',
            symbol: 'φ₁',
            latex: '\\phi_1 = \\frac{\\pi}{3} \\implies \\cos(\\phi_1/2)=\\frac{\\sqrt{3}}{2},\\; \\sin(\\phi_1/2)=\\frac{1}{2}',
            valueDisplay: 'π/3 (75% / 25% split)',
            tag: 'User-Defined',
            explanation: 'Rotation angle chosen so Schmidt probabilities are exact dyadic fractions 3/4 and 1/4.'
          },
          {
            id: 'd31-t2-val-sigma',
            symbol: 'σ = I₂/2',
            latex: '\\sigma = \\frac{I_2}{2} = \\text{diag}(0.5, 0.5)',
            valueDisplay: 'Maximally mixed reference state',
            tag: 'Constant',
            explanation: 'Reference state with log₂(σ) = −I₂ used to measure informational distance from thermal equilibrium.'
          },
          {
            id: 'd31-t2-val-qmi',
            symbol: 'I(A:B)',
            latex: '0.0000 \\to 1.6226 \\to 1.6226 \\to 2.0000\\text{ bits}',
            valueDisplay: '0 → 1.6226 → 1.6226 → 2.0000 bits',
            tag: 'Formula-Defined',
            explanation: 'Quantum mutual information S(ρ_A) + S(ρ_B) − S(ρ_AB) exceeding the classical 1-bit ceiling once entangled.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Separable State U₁ = R_y(π/3) ⊗ I₂: I(A:B) = 0, Maximal Relative Entropy S(ρ_A ‖ I₂/2) = 1 Bit',
            gateName: 'U₁ = R_y(π/3) ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{pmatrix} \\frac{\\sqrt{3}}{2} & 0 & -\\frac{1}{2} & 0 \\\\ 0 & \\frac{\\sqrt{3}}{2} & 0 & -\\frac{1}{2} \\\\ \\frac{1}{2} & 0 & \\frac{\\sqrt{3}}{2} & 0 \\\\ 0 & \\frac{1}{2} & 0 & \\frac{\\sqrt{3}}{2} \\end{pmatrix}',
            fullFormulaLatex:
              'I(A:B) = S(\\rho_A) + S(\\rho_B) - S(\\rho_{AB}), \\quad S(\\rho_A \\| I_2/2) = 1 - S(\\rho_A)',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\left[\\frac{\\sqrt{3}}{2},\\; 0,\\; \\frac{1}{2},\\; 0\\right]^T \\implies S(\\rho_{A,1}) = S(\\rho_{B,1}) = S(\\rho_{AB,1}) = 0',
              'I_1(A:B) = 0 + 0 - 0 = 0.0000\\text{ bits}, \\qquad S(\\rho_{A,1}\\|I_2/2) = 1 - 0 = 1.0000\\text{ bit}'
            ],
            arithmeticBreakdown: [
              'Probabilities: P(00) = 3/4 = 0.75, P(10) = 1/4 = 0.25; product state gives zero entanglement.',
              'Subadditivity saturates trivially: 0 ≤ 0 + 0; quantum mutual information I(A:B) = 0.',
              'Pure state ρ_A,1 is maximally distinguishable from I₂/2 with relative entropy 1.0000 bit.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\left[\\frac{\\sqrt{3}}{2}, 0, \\frac{1}{2}, 0\\right]^T, \\quad I_1(A:B)=0, \\quad S(\\rho_{A,1}\\|I_2/2)=1.0000',
            probabilityVerificationLatex:
              '0.75 + 0.25 = 1.0000, \\quad S(\\rho_{AB}) = 0 \\le S(\\rho_A)+S(\\rho_B) = 0',
            traceTokens: [
              { tokenId: 'd31-t2-qmi', label: 'I₁(A:B) = 0.0000', latex: 'I_1(A:B) = 0', role: 'intermediate' },
              { tokenId: 'd31-t2-qre', label: 'S(ρ_A‖I/2) = 1.0000', latex: 'S(\\rho_{A,1}\\|I_2/2) = 1', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'CNOT₀→₁ Drives Quantum Mutual Information to 1.6226 Bits (> Classical 1-Bit Limit)',
            gateName: 'U₂ = CNOT₀→₁',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'I(A:B) = S(\\rho_A) + S(\\rho_B) - S(\\rho_{AB}), \\quad S(\\rho_A \\| I_2/2) = 1 - S(\\rho_A)',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\left[\\frac{\\sqrt{3}}{2},\\; 0,\\; 0,\\; \\frac{1}{2}\\right]^T \\implies \\rho_{A,2} = \\rho_{B,2} = \\text{diag}(0.75,\\; 0.25)',
              'S(\\rho_{A,2}) = -0.75\\log_2(0.75) - 0.25\\log_2(0.25) = 0.3113 + 0.5000 = 0.8113\\text{ bits}',
              'I_2(A:B) = 0.8113 + 0.8113 - 0 = 1.6226\\text{ bits}, \\qquad S(\\rho_{A,2}\\|I_2/2) = 1 - 0.8113 = 0.1887\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'log₂(0.75) = log₂(3) − 2 = 1.584963 − 2 = −0.415038; −0.75(−0.415038) = 0.311278.',
              'log₂(0.25) = −2; −0.25(−2) = 0.500000. Total S(ρ_A,2) = S(ρ_B,2) = 0.811278 bits.',
              'Quantum mutual information I(A:B) = 2(0.811278) = 1.622556 bits strictly exceeds the classical upper bound min(S_A, S_B) ≤ 1 bit!'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\left[\\frac{\\sqrt{3}}{2}, 0, 0, \\frac{1}{2}\\right]^T, \\quad I_2(A:B) = 1.6226\\text{ bits}',
            probabilityVerificationLatex:
              '0 = S(\\rho_{AB}) \\le 0.8113 + 0.8113 = 1.6226, \\quad S(\\rho_{A,2}\\|\\rho_{B,2}) = 0',
            traceTokens: [
              { tokenId: 'd31-t2-sub', label: 'Subadditivity 0 ≤ 1.6226', latex: '0 \\le 1.6226', role: 'intermediate' },
              { tokenId: 'd31-t2-qmi', label: 'I₂(A:B) = 1.6226', latex: 'I_2(A:B) = 1.6226', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Local Hadamard H ⊗ I₂ Breaks Commutativity [ρ_A, ρ_B] ≠ 0: S(ρ_A ‖ ρ_B) = 0.3962 Bits > 0',
            gateName: 'U₃ = H ⊗ I₂',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              'S(\\rho_{A,3}\\|\\rho_{B,3}) = -S(\\rho_{A,3}) - \\text{Tr}(\\rho_{A,3}\\log_2\\rho_{B,3})',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}\\left[\\frac{\\sqrt{3}}{2},\\; \\frac{1}{2},\\; \\frac{\\sqrt{3}}{2},\\; -\\frac{1}{2}\\right]^T \\implies \\rho_{A,3} = \\begin{pmatrix} 0.50 & 0.25 \\\\ 0.25 & 0.50 \\end{pmatrix},\\; \\rho_{B,3} = \\begin{pmatrix} 0.75 & 0 \\\\ 0 & 0.25 \\end{pmatrix}',
              '\\text{Tr}(\\rho_{A,3}\\log_2\\rho_{B,3}) = 0.50\\log_2(0.75) + 0.50\\log_2(0.25) = -0.2075 - 1.0000 = -1.2075',
              'S(\\rho_{A,3}\\|\\rho_{B,3}) = -0.8113 - (-1.2075) = 0.3962\\text{ bits} > 0, \\quad I_3(A:B) = 1.6226\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'Even though ρ_A,3 and ρ_B,3 have identical eigenvalues {0.75, 0.25}, their eigenbases are rotated by 45° (X-basis vs Z-basis).',
              'log₂(ρ_B,3) = diag(−0.415038, −2.000000); multiplying by diagonal of ρ_A,3 (0.50, 0.50) gives −1.207519.',
              'Klein’s inequality holds strictly: S(ρ_A,3 ‖ ρ_B,3) = −0.811278 + 1.207519 = 0.396241 bits > 0!'
            ],
            outputStateLatex:
              '\\rho_{A,3} = \\begin{pmatrix} 0.50 & 0.25 \\\\ 0.25 & 0.50 \\end{pmatrix}, \\quad S(\\rho_{A,3}\\|\\rho_{B,3}) = 0.3962\\text{ bits}',
            probabilityVerificationLatex:
              'S(\\rho_{A,3}\\|\\rho_{B,3}) = 0.3962 > 0, \\quad I_3(A:B) = 1.6226\\text{ bits}',
            traceTokens: [
              { tokenId: 'd31-t2-qre', label: 'S(ρ_A‖ρ_B) = 0.3962', latex: 'S(\\rho_{A,3}\\|\\rho_{B,3}) = 0.3962', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Second CNOT₀→₁ Drives ρ_A = ρ_B = I₂/2: I(A:B) Saturates 2.0000 Bits & S(ρ_A ‖ I₂/2) = 0',
            gateName: 'U₄ = CNOT₀→₁',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'I_4(A:B) = S(\\rho_{A,4}) + S(\\rho_{B,4}) - S(\\rho_{AB,4}), \\quad S(\\rho_{A,4}\\|I_2/2) = 1 - S(\\rho_{A,4})',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}\\left[\\frac{\\sqrt{3}}{2},\\; \\frac{1}{2},\\; -\\frac{1}{2},\\; \\frac{\\sqrt{3}}{2}\\right]^T \\implies \\rho_{A,4} = \\rho_{B,4} = \\frac{I_2}{2}',
              'S(\\rho_{A,4}) = S(\\rho_{B,4}) = 1.0000\\text{ bit} \\implies I_4(A:B) = 1 + 1 - 0 = 2.0000\\text{ bits}',
              'S(\\rho_{A,4}\\|I_2/2) = 1 - 1 = 0.0000\\text{ bits}, \\quad S(\\rho_{A,4}\\|\\rho_{B,4}) = 0.0000\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'Off-diagonal term of ρ_A,4: (1/2)[(√3/2)(−1/2) + (1/2)(√3/2)] = 0; diagonal entries are both (3/4+1/4)/2 = 0.50.',
              'Maximally entangled state attains the theoretical 2-qubit maximum I(A:B) = 2.0000 bits.',
              'Relative entropy to I₂/2 drops to 0.0000 bits (equality in Klein’s inequality iff ρ = σ).'
            ],
            outputStateLatex:
              '\\rho_{A,4} = \\rho_{B,4} = \\frac{I_2}{2}, \\quad I_4(A:B) = 2.0000\\text{ bits}, \\quad S(\\rho_{A,4}\\|I_2/2) = 0',
            probabilityVerificationLatex:
              '0.375 + 0.125 + 0.125 + 0.375 = 1.0000, \\quad I_4(A:B) = 2.0000\\text{ bits}',
            traceTokens: [
              { tokenId: 'd31-t2-qmi', label: 'Max I(A:B) = 2.0000', latex: 'I_4(A:B) = 2.0000', role: 'intermediate' },
              { tokenId: 'd31-t2-qre', label: 'S(ρ_A‖I/2) = 0.0000', latex: 'S(\\rho_{A,4}\\|I_2/2) = 0', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'I(A:B):\\; 0 \\to 1.6226 \\to 1.6226 \\to 2.0000\\text{ bits}, \\qquad S(\\rho_{A,3}\\|\\rho_{B,3}) = 0.3962 > 0'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator, partial_trace, entropy) & SciPy',
        code: `import numpy as np
from scipy.linalg import logm
from qiskit.quantum_info import Statevector, Operator, partial_trace, entropy

def q_rel_entropy(rho, sigma):
    return float(np.real(np.trace(rho @ (logm(rho) - logm(sigma)))) / np.log(2))

Ry = np.array([[np.sqrt(3)/2, -0.5], [0.5, np.sqrt(3)/2]], dtype=complex)
I2 = np.eye(2, dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

ops = [Operator(np.kron(Ry, I2)), Operator(CNOT), Operator(np.kron(H, I2)), Operator(CNOT)]
psi = Statevector([1, 0, 0, 0])
for idx, U in enumerate(ops, start=1):
    psi = psi.evolve(U)
    rho_A = partial_trace(psi, [0])
    rho_B = partial_trace(psi, [1])
    S_A, S_B = entropy(rho_A, base=2), entropy(rho_B, base=2)
    I_AB = S_A + S_B
    S_to_mix = 1.0 - S_A
    extra = f", S(rho_A||rho_B)={q_rel_entropy(rho_A.data, rho_B.data):.4f}" if idx == 3 else ""
    print(f"Layer {idx}: I(A:B)={I_AB:.4f} bits, S(rho_A||I/2)={S_to_mix:.4f}{extra}")`,
        expectedOutput: `Layer 1: I(A:B)=0.0000 bits, S(rho_A||I/2)=1.0000
Layer 2: I(A:B)=1.6226 bits, S(rho_A||I/2)=0.1887
Layer 3: I(A:B)=1.6226 bits, S(rho_A||I/2)=0.1887, S(rho_A||rho_B)=0.3962
Layer 4: I(A:B)=2.0000 bits, S(rho_A||I/2)=0.0000`
      },
      useCase: {
        title: 'Entanglement Certification & Quantum Channel Distinguishability Benchmarks',
        libraryMapping:
          'Qiskit computes `qiskit.quantum_info.mutual_information(DensityMatrix(psi), base=2)` directly for bipartite registers, while `scipy.linalg.logm` evaluates matrix logarithms for general S(ρ‖σ).',
        algorithmicRole:
          'Any bipartite state with I(A:B) > log₂ d is provably entangled (impossible classically), and quantum relative entropy governs the asymptotic error exponent in discriminating candidate quantum devices.',
        classicalAnalogy:
          'Directly generalizes Kullback-Leibler divergence D_KL(P‖Q) and classical mutual information I(X;Y), upgrading scalar ratios to matrix logarithms over non-commuting operators.'
      },
      recap: [
        'Klein’s inequality guarantees S(ρ‖σ) = Tr(ρ(log₂ ρ − log₂ σ)) ≥ 0 with equality iff ρ = σ.',
        'Subadditivity S(ρ_AB) ≤ S(ρ_A) + S(ρ_B) follows directly from S(ρ_AB ‖ ρ_A ⊗ ρ_B) ≥ 0.',
        'Quantum mutual information I(A:B) reaches 2 log₂ d for maximally entangled pure states (twice the classical bound).',
        'Two density matrices with identical eigenvalues still have S(ρ‖σ) > 0 whenever their eigenbases do not align.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.0472,
        defaultPhi: 0,
        defaultRadius: 0.5,
        caption: 'Non-commuting reduced states ρ_A,3 (along X) and ρ_B,3 (along Z) share equal radius 0.5 yet yield positive relative entropy 0.3962 bits.'
      }
    },
    {
      id: 'd31-t3',
      dayNumber: 31,
      topicNumber: 3,
      title: 'Holevo’s Bound on Accessible Classical Information',
      subtitle: 'Upper-bounding extractable classical mutual information I(X:Y) ≤ χ(ℰ) = S(ρ̄) − ∑ p_x S(ρ_x) ≤ log₂ d',
      definition: {
        intuition:
          'Even though a single qubit lives in a continuous ℂ² space requiring infinitely many real digits to specify its amplitudes, Holevo’s Theorem proves that no quantum measurement (even the optimal POVM!) can extract more than χ(ℰ) ≤ 1 classical bit per transmitted qubit without pre-shared entanglement.',
        formalLatex:
          'I_{\\text{acc}}(\\mathcal{E}) = \\max_{\\{E_y\\}} I(X:Y) \\le \\chi(\\mathcal{E}) \\equiv S\\!\\left(\\sum_x p_x \\rho_x\\right) - \\sum_x p_x S(\\rho_x) \\le \\log_2 d',
        keyTerms: [
          {
            term: 'Holevo Quantity χ(ℰ)',
            traceId: 'd31-t3-chi',
            description: 'Concavity gap S(ρ̄) − ∑ p_x S(ρ_x) of an ensemble ℰ = {p_x, ρ_x}; equals S(ρ̄) when all signal states ρ_x = |φ_x⟩⟨φ_x| are pure.'
          },
          {
            term: 'Accessible Information I_acc',
            traceId: 'd31-t3-acc',
            description: 'Maximum classical mutual information I(X:Y) achievable over all valid POVMs {E_y}; strictly bounded above by χ(ℰ).'
          },
          {
            term: 'Non-Orthogonal Bottleneck',
            traceId: 'd31-t3-b92',
            description: 'When signal states overlap (⟨φ₀|φ₁⟩ ≠ 0), χ(ℰ) < H(X) strictly—quantifying why B92 quantum key distribution protects against eavesdropping.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Holevo’s bound is the fundamental bridge between quantum state spaces and classical communication capacity: it proves n qubits cannot carry more than n bits of classical data (barring superdense coding with pre-shared entanglement), sets the HSW classical capacity of noisy quantum channels, and underpins security proofs in QKD.',
        quantumDomains: [
          'Classical Capacity of Quantum Channels (HSW Theorem)',
          'Quantum Key Distribution Security (BB84 / B92)',
          'Quantum Random Access Codes (QRAC) Bounds',
          'Query Complexity & Communication Complexity Lower Bounds'
        ],
        coreIdentityLatex:
          '\\text{Pure signals } \\{|\\phi_0\\rangle,|\\phi_1\\rangle\\}\\; (p_0=p_1=\\tfrac{1}{2}):\\quad \\chi = H_2\\!\\left(\\frac{1 + |\\langle\\phi_0|\\phi_1\\rangle|}{2}\\right)'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\bar{\\rho}_B = \\sum_{x=0}^1 p_x |\\phi_x\\rangle\\langle\\phi_x|, \\qquad \\chi(\\mathcal{E}) = S(\\bar{\\rho}_B) - \\sum_{x=0}^1 p_x S(|\\phi_x\\rangle\\langle\\phi_x|) = S(\\bar{\\rho}_B)',
        steps: [
          {
            stepNumber: 1,
            title: 'Represent the Classical-Quantum Encoding as a 2-Qubit Register',
            formulaLatex:
              '|\\psi\\rangle_{AB} = \\sqrt{p_0}|0\\rangle_A|\\phi_0\\rangle_B + \\sqrt{p_1}|1\\rangle_A|\\phi_1\\rangle_B',
            explanation:
              'Qubit A records Alice’s classical message X ∈ {0, 1}, while qubit B is transmitted to Bob carrying signal state |φ_x⟩.',
            traceIds: ['d31-t3-chi']
          },
          {
            stepNumber: 2,
            title: 'Trace Out Qubit A to Form Bob’s Average Signal State ρ̄_B',
            formulaLatex:
              '\\bar{\\rho}_B = \\text{Tr}_A(|\\psi\\rangle\\langle\\psi|) = p_0 |\\phi_0\\rangle\\langle\\phi_0| + p_1 |\\phi_1\\rangle\\langle\\phi_1|',
            explanation:
              'Bob does not know X in advance, so his received qubit is described by the ensemble average density matrix ρ̄_B.',
            traceIds: ['d31-t3-chi', 'd31-t3-b92']
          },
          {
            stepNumber: 3,
            title: 'Diagonalize ρ̄_B to Evaluate χ(ℰ) = S(ρ̄_B)',
            formulaLatex:
              '\\lambda_{\\pm} = \\frac{1 \\pm |\\langle\\phi_0|\\phi_1\\rangle|}{2}\\quad (p_0=p_1=\\tfrac{1}{2}), \\qquad \\chi = -\\lambda_+\\log_2\\lambda_+ - \\lambda_-\\log_2\\lambda_-',
            explanation:
              'Since each individual signal |φ_x⟩ is pure (S(|φ_x⟩⟨φ_x|) = 0), Holevo’s χ equals the von Neumann entropy of ρ̄_B directly.',
            traceIds: ['d31-t3-chi', 'd31-t3-acc']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Holevo Capacity Audit: Identical (0 bits) → B92 Non-Orthogonal (0.6009 bits) → Orthogonal (1.0000 bit)',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, Alice prepares a uniform message bit X ∈ {0,1} on qubit A and encodes signal states |φ_x⟩ onto qubit B via four 4×4 unitary layers: U₁ = H ⊗ I₂ (trivial encoding |0⟩, |0⟩), U₂ = CR_y(π/2)₀→₁ (B92 non-orthogonal encoding {|0⟩, |+⟩}), U₃ = CR_y(π/2)₀→₁ (orthogonal encoding {|0⟩, |1⟩}), and U₄ = I₂ ⊗ H (basis rotation to {|+⟩, |−⟩}). We compute ρ̄_B and exact χ(ℰ) at every layer.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd31-t3-val-angle',
            symbol: 'θ_enc',
            latex: '\\theta_{\\text{enc}} = \\frac{\\pi}{2} \\implies \\cos(\\theta_{\\text{enc}}/2) = \\sin(\\theta_{\\text{enc}}/2) = \\frac{1}{\\sqrt{2}}',
            valueDisplay: 'Controlled-R_y(π/2) encoder',
            tag: 'User-Defined',
            explanation: 'Each controlled-R_y(π/2) rotates |φ₁⟩ by 90° on the Bloch sphere away from |φ₀⟩ = |0⟩.'
          },
          {
            id: 'd31-t3-val-ceil',
            symbol: 'log₂ 2',
            latex: '\\chi(\\mathcal{E}) \\le \\log_2(2) = 1.0000\\text{ bit}',
            valueDisplay: '1.0000 bit single-qubit Holevo ceiling',
            tag: 'Constant',
            explanation: 'Fundamental maximum classical information transmissible by one qubit without pre-shared entanglement.'
          },
          {
            id: 'd31-t3-val-chi',
            symbol: 'χ(ℰ)',
            latex: '0.0000 \\to 0.6009 \\to 1.0000 \\to 1.0000\\text{ bits}',
            valueDisplay: '0 → 0.6009 → 1.0000 → 1.0000 bits',
            tag: 'Formula-Defined',
            explanation: 'Exact Holevo upper bound S(ρ̄_B) evaluated across all 4 encoding layers.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Uniform Message Preparation H ⊗ I₂ (Unmodulated Carrier: χ₁ = 0 Bits)',
            gateName: 'U₁ = H ⊗ I₂',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\quad \\bar{\\rho}_{B,1} = \\frac{1}{2}|\\phi_0\\rangle\\langle\\phi_0| + \\frac{1}{2}|\\phi_1\\rangle\\langle\\phi_1|, \\quad \\chi_1 = S(\\bar{\\rho}_{B,1})',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}|0\\rangle_A|0\\rangle_B + \\frac{1}{\\sqrt{2}}|1\\rangle_A|0\\rangle_B = \\left[\\frac{1}{\\sqrt{2}},\\; 0,\\; \\frac{1}{\\sqrt{2}},\\; 0\\right]^T',
              '\\bar{\\rho}_{B,1} = \\frac{1}{2}|0\\rangle\\langle 0| + \\frac{1}{2}|0\\rangle\\langle 0| = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix} \\implies \\chi_1 = S(\\bar{\\rho}_{B,1}) = 0.0000\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'Both message bits X = 0 and X = 1 map to the exact same signal state |φ₀⟩ = |φ₁⟩ = |0⟩.',
              'Overlap |⟨φ₀|φ₁⟩| = 1 → eigenvalues of ρ̄_B,1 are {1, 0}, so χ₁ = 0 bits and Bob learns nothing.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}[1, 0, 1, 0]^T, \\quad \\chi_1 = 0.0000\\text{ bits}',
            probabilityVerificationLatex:
              '0.5 + 0.5 = 1.0000, \\quad I(X:Y) \\le \\chi_1 = 0',
            traceTokens: [
              { tokenId: 'd31-t3-chi', label: 'χ₁ = 0.0000 bits', latex: '\\chi_1 = 0', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'First Controlled-R_y(π/2) Encodes Non-Orthogonal B92 Ensemble {|0⟩, |+⟩}: χ₂ = 0.6009 Bits',
            gateName: 'U₂ = CR_y(π/2)₀→₁',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & \\frac{1}{\\sqrt{2}} & -\\frac{1}{\\sqrt{2}} \\\\ 0 & 0 & \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} \\end{pmatrix}',
            fullFormulaLatex:
              '\\bar{\\rho}_{B,2} = \\frac{1}{2}|0\\rangle\\langle 0| + \\frac{1}{2}|+\\rangle\\langle +|, \\quad \\lambda_{\\pm} = \\frac{1 \\pm |\\langle 0|+\\rangle|}{2}, \\quad \\chi_2 = H_2(\\lambda_+)',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\left[\\frac{1}{\\sqrt{2}},\\; 0,\\; \\frac{1}{2},\\; \\frac{1}{2}\\right]^T = \\frac{1}{\\sqrt{2}}|0\\rangle_A|0\\rangle_B + \\frac{1}{\\sqrt{2}}|1\\rangle_A|+\\rangle_B',
              '\\bar{\\rho}_{B,2} = \\begin{pmatrix} 0.75 & 0.25 \\\\ 0.25 & 0.25 \\end{pmatrix} \\implies \\lambda_{\\pm} = \\frac{2 \\pm \\sqrt{2}}{4} = \\{0.8536,\\; 0.1464\\}',
              '\\chi_2 = -0.8536\\log_2(0.8536) - 0.1464\\log_2(0.1464) = 0.1950 + 0.4059 = 0.6009\\text{ bits}'
            ],
            arithmeticBreakdown: [
              'Signal overlap |⟨0|+⟩| = 1/√2 = 0.7071 prevents perfect single-shot discrimination.',
              'Eigenvalues: (1 + 0.707107)/2 = 0.853553 and (1 − 0.707107)/2 = 0.146447 (check det = 0.75×0.25 − 0.0625 = 0.125 = 0.853553×0.146447).',
              'Holevo bound χ₂ = 0.600876 bits strictly caps Bob’s mutual information below 1 bit (while collective entangled measurements asymptotically approach χ₂ = 0.6009 bits!).'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\left[\\frac{1}{\\sqrt{2}}, 0, \\frac{1}{2}, \\frac{1}{2}\\right]^T, \\quad \\chi_2 = 0.6009\\text{ bits}',
            probabilityVerificationLatex:
              '0.5 + 0.25 + 0.25 = 1.0000, \\quad I(X:Y) \\le \\chi_2 = 0.6009 < 1',
            traceTokens: [
              { tokenId: 'd31-t3-b92', label: '|⟨0|+⟩| = 1/√2', latex: '|\\langle 0|+\\rangle| = 1/\\sqrt{2}', role: 'intermediate' },
              { tokenId: 'd31-t3-chi', label: 'χ₂ = 0.6009 bits', latex: '\\chi_2 = 0.6009', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Second Controlled-R_y(π/2) Orthogonalizes Signals to {|0⟩, |1⟩}: χ₃ = 1.0000 Bit',
            gateName: 'U₃ = CR_y(π/2)₀→₁',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & \\frac{1}{\\sqrt{2}} & -\\frac{1}{\\sqrt{2}} \\\\ 0 & 0 & \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\quad \\bar{\\rho}_{B,3} = \\frac{1}{2}|0\\rangle\\langle 0| + \\frac{1}{2}|1\\rangle\\langle 1|, \\quad \\chi_3 = S(\\bar{\\rho}_{B,3})',
            substitutionStepsLatex: [
              'R_y(\\pi/2)|+\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}\\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix} = |1\\rangle',
              '|\\psi_3\\rangle = \\left[\\frac{1}{\\sqrt{2}},\\; 0,\\; 0,\\; \\frac{1}{\\sqrt{2}}\\right]^T \\implies \\bar{\\rho}_{B,3} = \\text{diag}(0.5,\\; 0.5)',
              '\\chi_3 = -0.5\\log_2(0.5) - 0.5\\log_2(0.5) = 1.0000\\text{ bit (saturates Holevo bound!)}'
            ],
            arithmeticBreakdown: [
              'Two sequential R_y(π/2) rotations compose to R_y(π), mapping |0⟩ → |1⟩ cleanly.',
              'Signal states |0⟩ and |1⟩ are now orthogonal (⟨0|1⟩ = 0), so Z-basis measurement achieves I(X:Y) = χ₃ = 1.0000 bit.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}[1, 0, 0, 1]^T, \\quad \\chi_3 = 1.0000\\text{ bit}',
            probabilityVerificationLatex:
              '0.5 + 0.5 = 1.0000, \\quad I_{\\text{acc}} = \\chi_3 = \\log_2(2) = 1.0000',
            traceTokens: [
              { tokenId: 'd31-t3-acc', label: 'I_acc = χ₃ = 1.0000', latex: 'I_{\\text{acc}} = \\chi_3 = 1', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Channel Unitary I₂ ⊗ H Rotates Codebook to {|+⟩, |−⟩}: Capacity χ₄ = 1.0000 Bit Preserved',
            gateName: 'U₄ = I₂ ⊗ H',
            matrixLatex:
              'U_4 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\quad \\bar{\\rho}_{B,4} = H\\bar{\\rho}_{B,3}H^\\dagger = \\frac{I_2}{2}, \\quad \\chi_4 = S(\\bar{\\rho}_{B,4})',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\frac{1}{2}[1,\\; 1,\\; 1,\\; -1]^T = \\frac{1}{\\sqrt{2}}|0\\rangle_A|+\\rangle_B + \\frac{1}{\\sqrt{2}}|1\\rangle_A|-\\rangle_B',
              '\\bar{\\rho}_{B,4} = \\frac{1}{2}|+\\rangle\\langle +| + \\frac{1}{2}|-\\rangle\\langle -| = \\begin{pmatrix} 0.5 & 0 \\\\ 0 & 0.5 \\end{pmatrix} \\implies \\chi_4 = 1.0000\\text{ bit}'
            ],
            arithmeticBreakdown: [
              'Check norm: 4 × (1/2)² = 1.0000.',
              'Bob rotates his measurement basis to X ({|+⟩, |−⟩}) to recover X with 0% error and I(X:Y) = χ₄ = 1.0000 bit.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{2}[1, 1, 1, -1]^T, \\quad \\chi_4 = 1.0000\\text{ bit}',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000, \\quad \\chi_4 = \\chi_3 = 1.0000\\text{ bit}',
            traceTokens: [
              { tokenId: 'd31-t3-chi', label: 'χ₄ = 1.0000 bit', latex: '\\chi_4 = 1.0000', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\chi(\\mathcal{E}):\\; 0.0000 \\xrightarrow{\\text{B92}} 0.6009 \\xrightarrow{\\{|0\\rangle,|1\\rangle\\}} 1.0000 \\xrightarrow{I\\otimes H} 1.0000\\text{ bit}'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator, partial_trace, entropy) & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator, partial_trace, entropy

H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
I2 = np.eye(2, dtype=complex)
CRy90 = np.array([
    [1, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 1/np.sqrt(2), -1/np.sqrt(2)],
    [0, 0, 1/np.sqrt(2),  1/np.sqrt(2)]
], dtype=complex)

ops = [Operator(np.kron(H, I2)), Operator(CRy90), Operator(CRy90), Operator(np.kron(I2, H))]
psi = Statevector([1, 0, 0, 0])
for idx, U in enumerate(ops, start=1):
    psi = psi.evolve(U)
    rho_B = partial_trace(psi, [1])
    chi = entropy(rho_B, base=2)
    print(f"Layer {idx}: Holevo chi = {chi:.4f} bits, diag(rho_B)={np.round(np.real(np.diag(rho_B.data)), 4)}")`,
        expectedOutput: `Layer 1: Holevo chi = 0.0000 bits, diag(rho_B)=[1. 0.]
Layer 2: Holevo chi = 0.6009 bits, diag(rho_B)=[0.75 0.25]
Layer 3: Holevo chi = 1.0000 bits, diag(rho_B)=[0.5 0.5]
Layer 4: Holevo chi = 1.0000 bits, diag(rho_B)=[0.5 0.5]`
      },
      useCase: {
        title: 'Quantum Key Distribution (B92) & Classical Capacity of Optical Quantum Links',
        libraryMapping:
          'Qiskit’s `partial_trace` and `entropy` compute Holevo χ for arbitrary pure-state or noisy-channel ensembles; Holevo–Schumacher–Westmoreland (HSW) optimization maximizes χ over input distributions {p_x}.',
        algorithmicRole:
          'Guarantees an eavesdropper intercepting non-orthogonal B92 states {|0⟩, |+⟩} can extract at most 0.6009 bits per photon while inevitably disturbing the signal.',
        classicalAnalogy:
          'Analogous to Shannon’s channel capacity C = max I(X;Y), upgraded to respect quantum non-orthogonality and collective entangled decoders.'
      },
      recap: [
        'Holevo’s theorem states I(X:Y) ≤ χ(ℰ) = S(∑ p_x ρ_x) − ∑ p_x S(ρ_x) ≤ log₂ d for every possible POVM.',
        'For equiprobable pure states |φ₀⟩, |φ₁⟩, χ = H₂((1 + |⟨φ₀|φ₁⟩|)/2).',
        'Non-orthogonal B92 states {|0⟩, |+⟩} yield χ = 0.6009 bits < 1 bit.',
        'One qubit can carry at most 1 classical bit of accessible information unless entanglement is pre-shared.'
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 1.5708,
        defaultPhi: 0,
        defaultRadius: 1,
        caption: 'Rotating |φ₁⟩ from |0⟩ (0°, χ = 0) to |+⟩ (90°, χ = 0.6009) to |1⟩ (180°, χ = 1.0000 bit) maximizes Holevo capacity.'
      }
    },
    {
      id: 'd31-t4',
      dayNumber: 31,
      topicNumber: 4,
      title: 'Phase 4 Consolidation: Probability & Entropy Problem Set',
      subtitle: 'End-to-end audit combining Born PMF, Shannon entropy H(X), von Neumann entropy S(ρ_A), observable variance Δ(Z₀Z₁), and Hoeffding shot budgets',
      definition: {
        intuition:
          'Phase 4 unified classical probability, statistical concentration, Shannon information, and quantum measurement/entropy. A crucial insight highlighted by this consolidation problem set is that classical measurement entropy H(X) depends on the chosen basis and can stay large (1.9427 bits) even when a phase gate (CZ) disentangles a state and drops its von Neumann entanglement entropy S(ρ_A) all the way from 0.9427 bits down to 0!',
        formalLatex:
          'H(X) = -\\sum_{k=0}^3 p_k\\log_2 p_k, \\quad S(\\rho_A) = -\\text{Tr}(\\rho_A\\log_2\\rho_A), \\quad \\Delta O = \\sqrt{\\langle O^2\\rangle - \\langle O\\rangle^2}, \\quad N \\ge \\frac{2\\ln(2/\\delta)}{\\varepsilon^2}',
        keyTerms: [
          {
            term: 'Shannon vs. Von Neumann Gap',
            traceId: 'd31-t4-gap',
            description: 'Classical computational-basis entropy H(X) measures outcome randomness in the Z-basis, whereas S(ρ_A) measures basis-independent entanglement.'
          },
          {
            term: 'Parity Variance Δ(Z₀Z₁)',
            traceId: 'd31-t4-var',
            description: 'Observable standard deviation √(1 − ⟨Z₀Z₁⟩²) governing shot noise per measurement repetition.'
          },
          {
            term: 'Hoeffding Shot Budget N',
            traceId: 'd31-t4-hoeff',
            description: 'Distribution-free sample count N ≥ 2 ln(2/δ)/ε² guaranteeing |Ô_N − ⟨O⟩| ≤ ε with probability ≥ 1 − δ for O ∈ [−1, +1].'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Every real VQE, QAOA, or benchmarking run combines these exact four calculations: verifying Born normalization, distinguishing true quantum entanglement S(ρ_A) from mere superposition entropy H(X), measuring observable variance ΔO, and provisioning enough hardware shots N via Hoeffding/Chebyshev bounds.',
        quantumDomains: [
          'End-to-End VQE Shot-Budget & Variance Engineering',
          'Entanglement vs. Classical Randomness Diagnostics',
          'Quantum Circuit Benchmarking & Tomography',
          'Phase 4 Mastery Synthesis (Days 25–31)'
        ],
        coreIdentityLatex:
          'S(\\rho_A) \\le H(X_{\\text{local}}), \\qquad \\text{Var}(Z_0 Z_1) = 1 - \\langle Z_0 Z_1\\rangle^2, \\qquad N_{\\text{Hoeffding}}(\\varepsilon=0.05,\\delta=0.05) = 2952'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'p_k = |\\psi_k|^2, \\quad H(X) = -\\sum p_k\\log_2 p_k, \\quad S(\\rho_A) = -\\sum \\lambda_j\\log_2\\lambda_j, \\quad \\langle Z_0 Z_1\\rangle = p_{00}-p_{01}-p_{10}+p_{11}',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluate Computational-Basis Born PMF and Shannon Entropy H(X)',
            formulaLatex:
              'p = [|\\psi_{00}|^2,\\; |\\psi_{01}|^2,\\; |\\psi_{10}|^2,\\; |\\psi_{11}|^2], \\qquad H(X) = -\\sum_{k=0}^3 p_k\\log_2 p_k',
            explanation:
              'Measures the average number of bits needed to compress raw computational-basis measurement outcomes.',
            traceIds: ['d31-t4-gap']
          },
          {
            stepNumber: 2,
            title: 'Trace Out Qubit B to Compare Von Neumann Entropy S(ρ_A) Against H(X)',
            formulaLatex:
              '\\rho_A = \\text{Tr}_B(|\\psi\\rangle\\langle\\psi|), \\qquad S(\\rho_A) = -\\text{Tr}(\\rho_A\\log_2\\rho_A)',
            explanation:
              'Separates basis-dependent superposition randomness from basis-independent quantum entanglement.',
            traceIds: ['d31-t4-gap']
          },
          {
            stepNumber: 3,
            title: 'Compute Parity Expectation ⟨Z₀Z₁⟩, Standard Deviation Δ(Z₀Z₁), and Hoeffding Shots',
            formulaLatex:
              '\\Delta(Z_0 Z_1) = \\sqrt{1 - \\langle Z_0 Z_1\\rangle^2}, \\qquad N \\ge \\left\\lceil \\frac{2\\ln(2/\\delta)}{\\varepsilon^2} \\right\\rceil',
            explanation:
              'Because Z₀Z₁ has eigenvalues ±1 (range b − a = 2), Hoeffding’s inequality gives N ≥ (b−a)² ln(2/δ)/(2ε²) = 2 ln(2/δ)/ε².',
            traceIds: ['d31-t4-var', 'd31-t4-hoeff']
          }
        ]
      },
      workedExample: {
        problemTitle: 'Phase 4 Capstone 4-Layer Circuit: Entangle, Broaden H(X), Then Disentangle via CZ While H(X) Stays 1.9427 Bits',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, we apply U₁ = R_y(θ_a) ⊗ I₂ (cos(θ_a/2)=0.8, sin(θ_a/2)=0.6), U₂ = CNOT₀→₁, U₃ = I₂ ⊗ H, and U₄ = CZ. At every layer we compute exact Born PMF, Shannon entropy H(X), von Neumann entanglement entropy S(ρ_A), parity expectation ⟨Z₀Z₁⟩, standard deviation Δ(Z₀Z₁), and the Hoeffding shot budget for (ε=0.05, δ=0.05).',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd31-t4-val-eps',
            symbol: 'ε, δ',
            latex: '\\varepsilon = 0.05,\\quad \\delta = 0.05\\; (95\\%\\text{ confidence})',
            valueDisplay: 'ε = 0.05, δ = 0.05',
            tag: 'User-Defined',
            explanation: 'Target additive accuracy and failure probability for estimating ⟨Z₀Z₁⟩ on quantum hardware.'
          },
          {
            id: 'd31-t4-val-range',
            symbol: 'b − a',
            latex: '\\lambda_{\\max}(Z_0Z_1) - \\lambda_{\\min}(Z_0Z_1) = (+1) - (-1) = 2',
            valueDisplay: 'Range b − a = 2',
            tag: 'Constant',
            explanation: 'Spectral width of the Pauli parity observable Z₀Z₁ entering Hoeffding’s bound.'
          },
          {
            id: 'd31-t4-val-shots',
            symbol: 'N_Hoeffding',
            latex: 'N \\ge \\left\\lceil \\frac{2\\ln(40)}{0.05^2} \\right\\rceil = \\lceil 2951.10 \\rceil = 2952\\text{ shots}',
            valueDisplay: '2,952 hardware shots',
            tag: 'Formula-Defined',
            explanation: 'Guaranteed shot count for |Ẑ₀Ẑ₁ − ⟨Z₀Z₁⟩| ≤ 0.05 at 95% confidence regardless of layer state.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'U₁ = R_y(θ_a) ⊗ I₂: Superposition H(X) = 0.9427 Bits, Zero Entanglement S(ρ_A) = 0',
            gateName: 'U₁ = R_y(θ_a) ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\\\ 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              'H(X) = -\\sum p_k\\log_2 p_k, \\quad S(\\rho_A) = -\\text{Tr}(\\rho_A\\log_2\\rho_A), \\quad \\Delta(Z_0Z_1) = \\sqrt{1 - \\langle Z_0Z_1\\rangle^2}',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [0.8,\\; 0,\\; 0.6,\\; 0]^T \\implies p_1 = [0.64,\\; 0,\\; 0.36,\\; 0]',
              'H(X_1) = H_2(0.64) = 0.9427\\text{ bits}, \\qquad S(\\rho_{A,1}) = 0.0000\\text{ bits}',
              '\\langle Z_0Z_1\\rangle_1 = 0.64 - 0.36 = 0.2800 \\implies \\Delta(Z_0Z_1)_1 = \\sqrt{1 - 0.0784} = \\sqrt{0.9216} = 0.9600'
            ],
            arithmeticBreakdown: [
              'Product state has classical Z-basis entropy 0.9427 bits but zero entanglement entropy.',
              'Parity expectation ⟨Z₀Z₁⟩ = 0.28 and exact rational standard deviation Δ = √0.9216 = 0.9600.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.8, 0, 0.6, 0]^T, \\quad H=0.9427,\\; S=0,\\; \\Delta=0.9600',
            probabilityVerificationLatex:
              '0.64 + 0.36 = 1.0000, \\quad 0.28^2 + 0.96^2 = 0.0784 + 0.9216 = 1.0000',
            traceTokens: [
              { tokenId: 'd31-t4-gap', label: 'H=0.9427, S=0', latex: 'H=0.9427,\\; S=0', role: 'intermediate' },
              { tokenId: 'd31-t4-var', label: 'Δ(Z₀Z₁) = 0.9600', latex: '\\Delta = 0.9600', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'U₂ = CNOT₀→₁: Entanglement S(ρ_A) Jumps to 0.9427 Bits & Parity Variance Collapses to 0',
            gateName: 'U₂ = CNOT₀→₁',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'H(X_2) = -\\sum p_k\\log_2 p_k, \\quad S(\\rho_{A,2}) = -\\text{Tr}(\\rho_{A,2}\\log_2\\rho_{A,2}), \\quad \\Delta(Z_0Z_1)_2 = \\sqrt{1 - \\langle Z_0Z_1\\rangle_2^2}',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = [0.8,\\; 0,\\; 0,\\; 0.6]^T \\implies p_2 = [0.64,\\; 0,\\; 0,\\; 0.36]',
              'H(X_2) = 0.9427\\text{ bits}, \\qquad S(\\rho_{A,2}) = 0.9427\\text{ bits}',
              '\\langle Z_0Z_1\\rangle_2 = 0.64 + 0.36 = 1.0000 \\implies \\Delta(Z_0Z_1)_2 = \\sqrt{1 - 1} = 0.0000'
            ],
            arithmeticBreakdown: [
              'Both non-zero basis states |00⟩ and |11⟩ have even parity (+1), making |ψ₂⟩ an exact eigenstate of Z₀Z₁ with zero variance!',
              'Von Neumann entanglement entropy equals H(X₂) = 0.9427 bits because |ψ₂⟩ is already in its Schmidt basis.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.8, 0, 0, 0.6]^T, \\quad H=0.9427,\\; S=0.9427,\\; \\Delta=0',
            probabilityVerificationLatex:
              '0.64 + 0.36 = 1.0000, \\quad \\text{Var}(Z_0Z_1) = 0',
            traceTokens: [
              { tokenId: 'd31-t4-gap', label: 'H = S = 0.9427', latex: 'H = S = 0.9427', role: 'intermediate' },
              { tokenId: 'd31-t4-var', label: 'Δ(Z₀Z₁) = 0.0000', latex: '\\Delta = 0', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'U₃ = I₂ ⊗ H: Shannon Entropy Jumps by +1 Bit to 1.9427 Bits While S(ρ_A) Stays 0.9427 Bits',
            gateName: 'U₃ = I₂ ⊗ H',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              'H(X_3) = -\\sum p_k\\log_2 p_k, \\quad S(\\rho_{A,3}) = S(\\rho_{A,2}), \\quad \\Delta(Z_0Z_1)_3 = \\sqrt{1 - \\langle Z_0Z_1\\rangle_3^2}',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}[0.8,\\; 0.8,\\; 0.6,\\; -0.6]^T \\implies p_3 = [0.32,\\; 0.32,\\; 0.18,\\; 0.18]',
              'H(X_3) = 1 + H_2(0.64) = 1.9427\\text{ bits}, \\qquad S(\\rho_{A,3}) = 0.9427\\text{ bits (local invariant!)}',
              '\\langle Z_0Z_1\\rangle_3 = 0.32 - 0.32 - 0.18 + 0.18 = 0.0000 \\implies \\Delta(Z_0Z_1)_3 = 1.0000'
            ],
            arithmeticBreakdown: [
              'Check Shannon entropy: −2(0.32)log₂(0.32) − 2(0.18)log₂(0.18) = −0.64(−1.643856) − 0.36(−2.473931) = 1.052068 + 0.890615 = 1.942683 bits.',
              'Local Hadamard on qubit B cannot alter ρ_A = diag(0.64, 0.36), so S(ρ_A,3) remains 0.9427 bits.',
              'Parity variance reaches maximum Δ(Z₀Z₁) = 1.0000 (worst-case shot noise).'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}[0.8, 0.8, 0.6, -0.6]^T, \\quad H=1.9427,\\; S=0.9427,\\; \\Delta=1.0000',
            probabilityVerificationLatex:
              '0.32 + 0.32 + 0.18 + 0.18 = 1.0000, \\quad \\Delta(Z_0Z_1) = 1.0000',
            traceTokens: [
              { tokenId: 'd31-t4-gap', label: 'H=1.9427 > S=0.9427', latex: 'H=1.9427 > S=0.9427', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'U₄ = CZ Disentangles State to S(ρ_A) = 0 While Leaving H(X) = 1.9427 Bits & Hoeffding N = 2,952 Identical!',
            gateName: 'U₄ = CZ',
            matrixLatex:
              'U_4 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\quad S(\\rho_{A,4}) = -\\text{Tr}(\\rho_{A,4}\\log_2\\rho_{A,4}), \\quad N \\ge \\left\\lceil \\frac{2\\ln(2/\\delta)}{\\varepsilon^2} \\right\\rceil',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}[0.8,\\; 0.8,\\; 0.6,\\; 0.6]^T = (0.8|0\\rangle + 0.6|1\\rangle)\\otimes|+\\rangle',
              'p_4 = [0.32,\\; 0.32,\\; 0.18,\\; 0.18] \\implies H(X_4) = 1.9427\\text{ bits}, \\quad \\text{YET } S(\\rho_{A,4}) = 0.0000\\text{ bits!}',
              '\\langle Z_0Z_1\\rangle_4 = 0, \\; \\Delta = 1.0000, \\qquad N_{\\text{Hoeffding}} = \\left\\lceil \\frac{2\\ln(40)}{0.0025} \\right\\rceil = \\lceil 2951.10 \\rceil = 2952\\text{ shots}'
            ],
            arithmeticBreakdown: [
              'Flipping the single sign of |11⟩ from −0.6/√2 to +0.6/√2 factors |ψ₄⟩ cleanly into (0.8|0⟩ + 0.6|1⟩) ⊗ |+⟩!',
              'Computational-basis probabilities p₄ and Shannon entropy H(X₄) = 1.9427 bits are 100% blind to this phase flip, yet von Neumann entanglement entropy drops from 0.9427 → 0.0000 bits!',
              'Hoeffding’s bound: ln(2/0.05) = ln(40) = 3.688879; 2 × 3.688879 / 0.0025 = 2951.10 → 2,952 shots.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = (0.8|0\\rangle+0.6|1\\rangle)\\otimes|+\\rangle, \\quad H=1.9427,\\; S=0,\\; N=2952',
            probabilityVerificationLatex:
              '0.32 + 0.32 + 0.18 + 0.18 = 1.0000, \\quad S(\\rho_{A,4}) = 0',
            traceTokens: [
              { tokenId: 'd31-t4-gap', label: 'H=1.9427, S=0!', latex: 'H=1.9427,\\; S=0', role: 'intermediate' },
              { tokenId: 'd31-t4-hoeff', label: 'N_Hoeff = 2952 shots', latex: 'N \\ge 2952', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'H(X): 0.9427 \\to 0.9427 \\to 1.9427 \\to 1.9427, \\qquad S(\\rho_A): 0 \\to 0.9427 \\to 0.9427 \\to 0, \\qquad N_{\\text{Hoeff}} = 2952'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator, partial_trace, entropy) & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator, partial_trace, entropy

Ry = np.array([[0.8, -0.6], [0.6, 0.8]], dtype=complex)
I2 = np.eye(2, dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)
CZ = np.diag([1, 1, 1, -1]).astype(complex)
ZZ = Operator(np.diag([1, -1, -1, 1]))

ops = [Operator(np.kron(Ry, I2)), Operator(CNOT), Operator(np.kron(I2, H)), Operator(CZ)]
psi = Statevector([1, 0, 0, 0])
for idx, U in enumerate(ops, start=1):
    psi = psi.evolve(U)
    probs = psi.probabilities()
    H_X = -sum(p * np.log2(p) for p in probs if p > 1e-12)
    S_A = entropy(partial_trace(psi, [0]), base=2)
    exp_zz = np.real(psi.expectation_value(ZZ))
    std_zz = np.sqrt(max(0.0, 1.0 - exp_zz**2))
    print(f"Layer {idx}: H(X)={H_X:.4f}, S(rho_A)={S_A:.4f}, <ZZ>={exp_zz:.4f}, std={std_zz:.4f}")

N_hoeff = int(np.ceil(2 * np.log(2 / 0.05) / (0.05**2)))
print(f"Hoeffding shots (eps=0.05, delta=0.05): {N_hoeff}")`,
        expectedOutput: `Layer 1: H(X)=0.9427, S(rho_A)=0.0000, <ZZ>=0.2800, std=0.9600
Layer 2: H(X)=0.9427, S(rho_A)=0.9427, <ZZ>=1.0000, std=0.0000
Layer 3: H(X)=1.9427, S(rho_A)=0.9427, <ZZ>=0.0000, std=1.0000
Layer 4: H(X)=1.9427, S(rho_A)=0.0000, <ZZ>=0.0000, std=1.0000
Hoeffding shots (eps=0.05, delta=0.05): 2952`
      },
      useCase: {
        title: 'Production Quantum Experiment Diagnostics: Separating Entanglement from Shot Noise',
        libraryMapping:
          'Combines Qiskit `Statevector.probabilities()`, `expectation_value()`, `partial_trace()`, and `entropy()` to audit hardware shot requirements and certify true entanglement before running expensive VQE loops.',
        algorithmicRole:
          'Demonstrates why Z-basis histograms alone cannot certify entanglement (Layers 3 and 4 have identical Z-basis distributions yet opposite entanglement states); multi-basis tomography or Bell-inequality checks are essential.',
        classicalAnalogy:
          'Like comparing marginal pixel histograms (blind to phase) against spectral phase coherence in Fourier optics.'
      },
      recap: [
        'Computational-basis Shannon entropy H(X) depends on measurement basis and ignores relative phases.',
        'A single phase gate (CZ) can collapse S(ρ_A) from 0.9427 → 0 bits without changing any Z-basis probability!',
        'Eigenstates of an observable O have ΔO = 0 (zero shot variance), while balanced superpositions maximize ΔO = 1.',
        'Hoeffding’s bound N ≥ 2 ln(2/δ)/ε² gives 2,952 shots for ±0.05 accuracy at 95% confidence on any ±1 Pauli observable.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0,
        defaultRadius: 1,
        caption: 'Phase 4 Capstone: CZ flips the |11⟩ phase, restoring qubit A from inside the Bloch sphere (entangled) back to the pure surface (||r|| = 1).'
      }
    }
  ]
};
