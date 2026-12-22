import { DayModule } from '../types/syllabus';

export const day42Module: DayModule = {
  dayNumber: 42,
  phaseTitle: 'Phase 6: Advanced Quantum Computing Mathematics (Days 39–45)',
  dayTheme: 'Lindblad Master Equation, Lie-Trotter-Suzuki Simulation, LCU Block Encoding & QSVT',
  auditSummaryFromPrevDay:
    'Day 41 verified 100% compliant: CPTP axioms & partial-transpose non-CP breakdown, 2-qubit Kraus operator-sum calculus & Hadamard unitary freedom, Stinespring controlled-R_y dilation & Choi-Jamiołkowski spectral certification, and 4-layer canonical noise pipeline (dephasing → amplitude damping → depolarizing) all passed with matching Qiskit Statevector outputs and 4 recap bullets per topic.',
  topics: [
    {
      id: 'd42-t1',
      dayNumber: 42,
      topicNumber: 1,
      title: 'Open Quantum Systems & the Lindblad Master Equation',
      subtitle: 'Continuous-time Markovian CPTP semigroups, coherent commutators & jump dissipators',
      definition: {
        intuition:
          'While closed quantum systems obey the unitary von Neumann equation dρ/dt = −i[H, ρ], open qubits continuously exchange energy and phase with a memoryless (Markovian) thermal bath. The Gorini–Kossakowski–Sudarshan–Lindblad (GKSL) master equation is the unique differential generator whose solution ρ(t) = e^(tℒ)(ρ(0)) remains a valid CPTP quantum channel for every t ≥ 0, balancing coherent Hamiltonian rotation against irreversible jump-operator dissipation.',
        formalLatex:
          '\\frac{d\\rho}{dt} = \\mathcal{L}(\\rho) = -i[H, \\rho] + \\sum_{k} \\gamma_k \\left(L_k \\rho L_k^\\dagger - \\frac{1}{2}\\{L_k^\\dagger L_k, \\rho\\}\\right)',
        keyTerms: [
          {
            term: 'Liouvillian Superoperator ℒ',
            traceId: 'd42t1-liouvillian',
            description: 'Time-independent generator of a 1-parameter CPTP dynamical semigroup Φ_t = e^(tℒ).'
          },
          {
            term: 'Jump (Lindblad) Operators L_k',
            traceId: 'd42t1-jump',
            description: 'Operators modeling bath-induced transitions (e.g., σ_− for spontaneous emission, Z for pure dephasing) at rates γ_k ≥ 0.'
          },
          {
            term: 'Anti-Commutator Norm Counterterm',
            traceId: 'd42t1-anticomm',
            description: 'The −(1/2){L_k† L_k, ρ} term cancels the trace of L_k ρ L_k† so Tr(dρ/dt) = 0 identically.'
          },
          {
            term: 'Non-Equilibrium Steady State (NESS)',
            traceId: 'd42t1-steady',
            description: 'Fixed-point density matrix ρ_∞ satisfying ℒ(ρ_∞) = 0 approached as t → ∞.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Every real superconducting, trapped-ion, or neutral-atom pulse simulator solves the Lindblad master equation to compute gate fidelities under finite pulse duration, cross-talk Hamiltonians, and simultaneous T₁/T₂ decay—and engineered dissipation uses Lindblad steady states to stabilize entangled qubits autonomously.',
        quantumDomains: [
          'Pulse-Level Quantum Control & Gate Error Modeling',
          'Markovian Decoherence & Decoherence-Free Subspaces',
          'Dissipative State Engineering & Autonomous QEC',
          'Quantum Optical Cavity-QED Dynamics'
        ],
        coreIdentityLatex:
          '\\operatorname{Tr}\\!\\left(\\mathcal{L}(\\rho)\\right) = -i\\operatorname{Tr}(H\\rho - \\rho H) + \\sum_k \\gamma_k \\operatorname{Tr}\\!\\left(L_k^\\dagger L_k \\rho - L_k^\\dagger L_k \\rho\\right) = 0'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\frac{d\\rho}{dt} = -i(H\\rho - \\rho H) + \\sum_k \\gamma_k \\left(L_k \\rho L_k^\\dagger - \\frac{1}{2}L_k^\\dagger L_k \\rho - \\frac{1}{2}\\rho L_k^\\dagger L_k\\right)',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Trace Preservation & Hermiticity of ℒ(ρ)',
            formulaLatex:
              '\\bigl(\\mathcal{L}(\\rho)\\bigr)^\\dagger = +i[\\rho, H] + \\sum_k \\gamma_k\\!\\left(L_k\\rho L_k^\\dagger - \\frac{1}{2}\\{L_k^\\dagger L_k, \\rho\\}\\right) = \\mathcal{L}(\\rho)',
            explanation:
              'Because H = H†, ρ = ρ†, and γ_k ≥ 0, both −i[H, ρ] and the Lindblad dissipator are Hermitian and traceless, keeping ρ(t) Hermitian with unit trace.',
            traceIds: ['d42t1-liouvillian', 'd42t1-anticomm']
          },
          {
            stepNumber: 2,
            title: 'Connect Infinitesimal Lindblad Step to Kraus Operators',
            formulaLatex:
              'K_0 = I - \\left(iH + \\frac{1}{2}\\sum_k \\gamma_k L_k^\\dagger L_k\\right)dt, \\qquad K_k = \\sqrt{\\gamma_k\\,dt}\\,L_k',
            explanation:
              'Expanding K₀ρK₀† + ∑_k K_k ρ K_k† to first order in dt reproduces ρ + dt·ℒ(ρ), proving that every small time step is a CPTP Kraus map.',
            traceIds: ['d42t1-jump']
          },
          {
            stepNumber: 3,
            title: 'Integrate Commuting Hamiltonian + Dephasing Dynamics Exactly',
            formulaLatex:
              '[H, L] = 0 \\implies \\rho_{ab}(t) = \\rho_{ab}(0)\\,\\exp\\!\\Bigl(-i(E_a - E_b)t + \\gamma(\\ell_a\\ell_b - 1)t\\Bigr)',
            explanation:
              'When H and Hermitian unitary L share an eigenbasis, every density-matrix entry evolves independently as an exact damped oscillation.',
            traceIds: ['d42t1-steady']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer 2-Qubit Lindblad Evolution Under Ising Coupling H = (1/2)Z⊗Z & Local Dephasing L = Z⊗I',
        scenarioDescription:
          'Evolve the 2-qubit product superposition |ψ(0)⟩ = |+⟩|+⟩ (ρ(0) = (1/4)1_{4×4}) under Hamiltonian H = (1/2)(Z⊗Z) and local dephasing jump operator L = Z⊗I at rate γ = 1/2. Execute 4 sequential 4×4 matrix layers: (1) coherent commutator −i[H, ρ(0)], (2) Lindblad dissipator 𝒟_L(ρ(0)), (3) combined generator ℒ(ρ(0)) & Euler step at Δt = 0.2, and (4) exact semigroup integration ρ(t) = e^(tℒ)(ρ(0)) at t = π/2 revealing partial decoherence-free coherence.',
        initialStateLatex:
          '|\\psi(0)\\rangle = |+\\rangle|+\\rangle = \\frac{1}{2}\\begin{pmatrix}1\\\\1\\\\1\\\\1\\end{pmatrix} \\implies \\rho(0) = \\frac{1}{4}\\begin{pmatrix}1&1&1&1\\\\1&1&1&1\\\\1&1&1&1\\\\1&1&1&1\\end{pmatrix}',
        taggedValues: [
          {
            id: 'd42t1-v1',
            symbol: 'H, L, γ',
            latex: 'H = \\frac{1}{2}(Z\\otimes Z),\\quad L = Z\\otimes I,\\quad \\gamma = \\frac{1}{2}',
            valueDisplay: 'Ising coupling ω=1, dephasing rate γ=0.5',
            tag: 'User-Defined',
            explanation: 'Coherent 2-qubit Ising interaction and single-qubit dephasing Lindblad jump operator.'
          },
          {
            id: 'd42t1-v2',
            symbol: 'E_a, ℓ_a, t',
            latex: 'E = \\left(\\tfrac{1}{2}, -\\tfrac{1}{2}, -\\tfrac{1}{2}, \\tfrac{1}{2}\\right),\\; \\ell = (1, 1, -1, -1),\\; t = \\frac{\\pi}{2}',
            valueDisplay: 'Exact eigenenergies, jump eigenvalues & evaluation time π/2',
            tag: 'Constant',
            explanation: 'Eigenvalues of H and L yielding exact closed-form damped phases e^(−iπ/2) = −i.'
          },
          {
            id: 'd42t1-v3',
            symbol: 'Purity(π/2)',
            latex: '\\operatorname{Tr}\\!\\left(\\rho(\\pi/2)^2\\right) = \\frac{1 + e^{-\\pi}}{2} \\approx 0.521607',
            valueDisplay: 'Decays from 1.00 toward 0.50 (never 0.25!)',
            tag: 'Formula-Defined',
            explanation: 'Exact analytical purity showing q₁ coherence survives inside each q₀ block.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Coherent Von Neumann Commutator −i[H, ρ(0)]',
            gateName: '−i[(1/2)Z⊗Z, ρ(0)]',
            matrixLatex:
              '-i[H, \\rho(0)] = \\frac{1}{4}\\begin{pmatrix} 0 & -i & -i & 0 \\\\ i & 0 & 0 & i \\\\ i & 0 & 0 & i \\\\ 0 & -i & -i & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '(-i[H, \\rho(0)])_{ab} = -i(E_a - E_b)\\,\\rho_{ab}(0)',
            substitutionStepsLatex: [
              'E_{00} - E_{01} = \\frac{1}{2} - \\left(-\\frac{1}{2}\\right) = +1 \\implies (-i[H,\\rho])_{01} = -\\frac{i}{4}',
              'E_{00} - E_{11} = \\frac{1}{2} - \\frac{1}{2} = 0 \\implies (-i[H,\\rho])_{03} = 0',
              'E_{10} - E_{11} = -\\frac{1}{2} - \\frac{1}{2} = -1 \\implies (-i[H,\\rho])_{23} = +\\frac{i}{4}'
            ],
            arithmeticBreakdown: [
              'Notice the commutator vanishes on all diagonals and between degenerate pairs (00,11) and (01,10).',
              'It is purely Hermitian (since (−i)* = +i) and traceless (Tr = 0).'
            ],
            outputStateLatex:
              '-i[H,\\rho(0)] = \\frac{1}{4}\\begin{pmatrix}0&-i&-i&0\\\\i&0&0&i\\\\i&0&0&i\\\\0&-i&-i&0\\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}\\bigl(-i[H,\\rho(0)]\\bigr) = 0 + 0 + 0 + 0 = 0',
            traceTokens: [
              { tokenId: 'd42t1-l1-in', label: 'ρ(0)', latex: '\\rho(0)', role: 'input' },
              { tokenId: 'd42t1-l1-op', label: '−i[H,·]', latex: '-i[H,\\cdot]', role: 'operator' },
              { tokenId: 'd42t1-l1-out', label: 'Coherent Rate', latex: '-i[H,\\rho(0)]', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Lindblad Dissipator 𝒟_L(ρ(0)) for L = Z ⊗ I, γ = 1/2',
            gateName: 'γ(LρL† − (1/2){L†L, ρ})',
            matrixLatex:
              '\\mathcal{D}_L(\\rho(0)) = \\frac{1}{4}\\begin{pmatrix} 0 & 0 & -1 & -1 \\\\ 0 & 0 & -1 & -1 \\\\ -1 & -1 & 0 & 0 \\\\ -1 & -1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '\\mathcal{D}_L(\\rho) = \\frac{1}{2}\\left(L\\rho L^\\dagger - \\frac{1}{2}\\{I_4, \\rho\\}\\right) = \\frac{1}{2}(L\\rho L - \\rho)',
            substitutionStepsLatex: [
              '\\text{Same } q_0 \\text{ block } (\\ell_a\\ell_b = +1):\\; \\frac{1}{2}\\left(\\frac{1}{4} - \\frac{1}{4}\\right) = 0',
              '\\text{Opposite } q_0 \\text{ block } (\\ell_a\\ell_b = -1):\\; \\frac{1}{2}\\left(-\\frac{1}{4} - \\frac{1}{4}\\right) = -\\frac{1}{4}'
            ],
            arithmeticBreakdown: [
              'Because L†L = (Z⊗I)² = I₄, the anti-commutator simplifies to −ρ.',
              'Only coherences bridging q₀ = 0 and q₀ = 1 decay (rate −1/4); coherences inside q₀=0 ({00,01}) and q₀=1 ({10,11}) have zero dissipation!'
            ],
            outputStateLatex:
              '\\mathcal{D}_L(\\rho(0)) = \\frac{1}{4}\\begin{pmatrix}0&0&-1&-1\\\\0&0&-1&-1\\\\-1&-1&0&0\\\\-1&-1&0&0\\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}\\bigl(\\mathcal{D}_L(\\rho(0))\\bigr) = 0',
            traceTokens: [
              { tokenId: 'd42t1-l2-in', label: 'ρ(0)', latex: '\\rho(0)', role: 'input' },
              { tokenId: 'd42t1-l2-op', label: '𝒟_{Z⊗I}', latex: '\\mathcal{D}_L', role: 'operator' },
              { tokenId: 'd42t1-l2-out', label: 'Decay Rate', latex: '\\mathcal{D}_L(\\rho(0))', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Full GKSL Generator ℒ(ρ(0)) & Short-Time Euler Update (Δt = 0.2)',
            gateName: 'ρ(0) + Δt · ℒ(ρ(0))',
            matrixLatex:
              '\\mathcal{L}(\\rho(0)) = \\frac{1}{4}\\begin{pmatrix} 0 & -i & -1-i & -1 \\\\ i & 0 & -1 & -1+i \\\\ -1+i & -1 & 0 & i \\\\ -1 & -1-i & -i & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '\\rho(\\Delta t) \\approx \\rho(0) + \\Delta t\\,\\mathcal{L}(\\rho(0)), \\qquad \\Delta t = 0.2',
            substitutionStepsLatex: [
              '\\rho_{01}(0.2) \\approx 0.25 + 0.2(-0.25i) = 0.25 - 0.05i',
              '\\rho_{02}(0.2) \\approx 0.25 + 0.2(-0.25 - 0.25i) = 0.20 - 0.05i',
              '\\rho_{03}(0.2) \\approx 0.25 + 0.2(-0.25) = 0.20'
            ],
            arithmeticBreakdown: [
              'Summing Layer 1 + Layer 2 yields a Hermitian traceless derivative ℒ(ρ(0)).',
              'At Δt = 0.2, |ρ₀₂| shrinks from 0.25 toward 0.206 while acquiring coherent Ising phase −0.245 rad.'
            ],
            outputStateLatex:
              '\\rho_{\\text{Euler}}(0.2) = \\begin{pmatrix} 0.25 & 0.25-0.05i & 0.20-0.05i & 0.20 \\\\ 0.25+0.05i & 0.25 & 0.20 & 0.20+0.05i \\\\ 0.20+0.05i & 0.20 & 0.25 & 0.25+0.05i \\\\ 0.20 & 0.20-0.05i & 0.25-0.05i & 0.25 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_{\\text{Euler}}(0.2)) = 4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd42t1-l3-in', label: '−i[H,ρ] + 𝒟_L(ρ)', latex: '\\mathcal{L}(\\rho(0))', role: 'input' },
              { tokenId: 'd42t1-l3-op', label: 'Euler Δt=0.2', latex: 'I + 0.2\\mathcal{L}', role: 'operator' },
              { tokenId: 'd42t1-l3-out', label: 'ρ(0.2)', latex: '\\rho_{\\text{Euler}}(0.2)', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Exact Analytical CPTP Semigroup Solution ρ(π/2) = e^((π/2)ℒ)(ρ(0))',
            gateName: 'Exact e^(tℒ) at t = π/2',
            matrixLatex:
              '\\rho\\!\\left(\\frac{\\pi}{2}\\right) = \\frac{1}{4}\\begin{pmatrix} 1 & -i & -ie^{-\\pi/2} & e^{-\\pi/2} \\\\ i & 1 & e^{-\\pi/2} & ie^{-\\pi/2} \\\\ ie^{-\\pi/2} & e^{-\\pi/2} & 1 & i \\\\ e^{-\\pi/2} & -ie^{-\\pi/2} & -i & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '\\rho_{ab}(t) = \\frac{1}{4}\\exp\\!\\Bigl(-i(E_a - E_b)t + \\frac{1}{2}(\\ell_a\\ell_b - 1)t\\Bigr), \\qquad t = \\frac{\\pi}{2}',
            substitutionStepsLatex: [
              'e^{-i\\pi/2} = -i,\\qquad e^{+i\\pi/2} = +i,\\qquad e^{-\\pi/2} \\approx 0.207880',
              '\\rho_{01}(\\pi/2) = -0.25i,\\quad \\rho_{02}(\\pi/2) = -0.25i\\,e^{-\\pi/2} \\approx -0.051970i,\\quad \\rho_{03}(\\pi/2) = 0.25\\,e^{-\\pi/2} \\approx 0.051970',
              '\\operatorname{Tr}\\!\\left(\\rho(\\pi/2)^2\\right) = 4(0.25^2) + 4(0.25^2) + 8(0.25^2 e^{-\\pi}) = \\frac{1 + e^{-\\pi}}{2} \\approx 0.521607'
            ],
            arithmeticBreakdown: [
              'At t = π/2, cross-q₀ coherences have decayed by e^(−π/2) ≈ 20.79%, while within-q₀ coherences (0,1) and (2,3) rotated cleanly to ∓0.25i with ZERO amplitude loss!',
              'In the long-time limit t → ∞, e^(−t) → 0, leaving two decoupled coherent blocks with purity 0.50 (not maximally mixed 0.25!).'
            ],
            outputStateLatex:
              '\\rho(\\pi/2) \\approx \\begin{pmatrix} 0.25 & -0.25i & -0.0520i & 0.0520 \\\\ 0.25i & 0.25 & 0.0520 & 0.0520i \\\\ 0.0520i & 0.0520 & 0.25 & 0.25i \\\\ 0.0520 & -0.0520i & -0.25i & 0.25 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho(\\pi/2)) = 1.00, \\qquad \\operatorname{Tr}(\\rho(\\pi/2)^2) = \\frac{1+e^{-\\pi}}{2} \\approx 0.521607',
            traceTokens: [
              { tokenId: 'd42t1-l4-in', label: 'ℒ', latex: '\\mathcal{L}', role: 'input' },
              { tokenId: 'd42t1-l4-op', label: 'e^((π/2)ℒ)', latex: 'e^{(\\pi/2)\\mathcal{L}}', role: 'operator' },
              { tokenId: 'd42t1-l4-out', label: 'Purity = 0.5216', latex: '\\operatorname{Tr}(\\rho^2)\\approx 0.5216', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\rho(\\pi/2) = e^{(\\pi/2)\\mathcal{L}}(\\rho(0)),\\quad \\operatorname{Tr}(\\rho(\\pi/2)) = 1,\\quad \\operatorname{Tr}(\\rho(\\pi/2)^2) = \\frac{1+e^{-\\pi}}{2} \\approx 0.5216'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, DensityMatrix) + SciPy (expm) + NumPy',
        code: `import numpy as np
from scipy.linalg import expm
from qiskit.quantum_info import Statevector, DensityMatrix

Z = np.array([[1, 0], [0, -1]], dtype=complex)
I2 = np.eye(2, dtype=complex)
I4 = np.eye(4, dtype=complex)

# Initial state |+>|+> via Qiskit Statevector
sv0 = Statevector([0.5, 0.5, 0.5, 0.5])
rho0 = DensityMatrix(sv0).data

H = 0.5 * np.kron(Z, Z)
L = np.kron(Z, I2)
gamma = 0.5

# Layers 1-3: Commutator, Dissipator, and GKSL derivative
comm = -1j * (H @ rho0 - rho0 @ H)
diss = gamma * (L @ rho0 @ L.conj().T - 0.5 * (L.conj().T @ L @ rho0 + rho0 @ L.conj().T @ L))
L_rho0 = comm + diss
print("Layer 3 Tr(L(rho0)):", np.round(np.trace(L_rho0), 12))

# Layer 4: Exact 16x16 vectorized Liouvillian superoperator expm(t * SuperL)
SuperL = (
    -1j * (np.kron(H, I4) - np.kron(I4, H.T))
    + gamma * (np.kron(L, L.conj()) - 0.5 * np.kron(L.conj().T @ L, I4) - 0.5 * np.kron(I4, (L.conj().T @ L).T))
)
t = np.pi / 2
rho_t = (expm(t * SuperL) @ rho0.reshape(16)).reshape(4, 4)

print("Layer 4 rho(pi/2) row 0:", np.round(rho_t[0], 6))
print("Trace:", round(np.trace(rho_t).real, 6))
print("Purity:", round(np.trace(rho_t @ rho_t).real, 6), "Exact (1+e^-pi)/2:", round(0.5 * (1 + np.exp(-np.pi)), 6))`,
        expectedOutput: `Layer 3 Tr(L(rho0)): 0j
Layer 4 rho(pi/2) row 0: [ 0.25    +0.j        0.      -0.25j      0.      -0.05197j   0.05197 +0.j      ]
Trace: 1.0
Purity: 0.521607 Exact (1+e^-pi)/2: 0.521607`
      },
      useCase: {
        title: 'Pulse-Level Open-System Simulation (QuTiP & Qiskit Dynamics)',
        libraryMapping:
          'Qiskit Dynamics Solver(static_hamiltonian, static_dissipators) and QuTiP mesolve() integrate the GKSL master equation for realistic superconducting and ion-trap hardware.',
        algorithmicRole:
          'Predicts continuous decoherence, crosstalk, and steady-state lifetimes directly from microscopic physical Hamiltonians and bath coupling rates.',
        classicalAnalogy:
          'Quantum generalization of the Fokker–Planck / master equation for continuous-time classical Markov chains, adding unitary wave interference −i[H, ρ].'
      },
      recap: [
        'The GKSL Lindblad master equation dρ/dt = −i[H, ρ] + ∑ γ_k(L_k ρ L_k† − (1/2){L_k† L_k, ρ}) is the most general generator of Markovian CPTP evolution.',
        'The anti-commutator term −(1/2){L_k† L_k, ρ} guarantees Tr(dρ/dt) = 0 and Hermiticity at every instant.',
        'Every infinitesimal Lindblad step dt corresponds directly to a valid set of Kraus operators K₀ = I − (iH + (1/2)∑ γ_k L_k†L_k)dt and K_k = √(γ_k dt)L_k.',
        'Vectorizing ρ into a d²-dimensional column vector turns ℒ into a d²×d² superoperator matrix solved exactly by matrix exponentiation e^(tℒ).'
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 1.5708,
        defaultPhi: -1.5708,
        defaultRadius: 0.5216,
        caption: 'Simultaneous coherent phase precession (e^(−iπ/2) = −i) and exponential Lindblad damping (e^(−π/2) ≈ 0.2079).'
      }
    },
    {
      id: 'd42-t2',
      dayNumber: 42,
      topicNumber: 2,
      title: 'Lie-Trotter-Suzuki Product Formulas for Hamiltonian Simulation',
      subtitle: 'Non-commuting exponentials e^(−i(A+B)t), 1st vs. 2nd-order symmetric error cancellation O(t³/r²)',
      definition: {
        intuition:
          'Simulating quantum materials and chemistry requires implementing U(t) = e^(−iHt) where H = A + B is a sum of local Pauli terms that do NOT commute ([A, B] ≠ 0), so e^(−i(A+B)t) ≠ e^(−iAt)e^(−iBt). Lie-Trotter-Suzuki product formulas slice time t into r small steps Δt = t/r and interleave fast single-term evolutions: the 1st-order product incurs O(t²/r) error, while the symmetric 2nd-order Suzuki sandwich S₂(Δt) = e^(−iAΔt/2)e^(−iBΔt)e^(−iAΔt/2) cancels all O(Δt²) commutator error automatically to reach O(t³/r²)!',
        formalLatex:
          'S_1(t) = e^{-iAt}e^{-iBt} = e^{-i(A+B)t} + O(t^2), \\qquad S_2(t) = e^{-iAt/2}e^{-iBt}e^{-iAt/2} = e^{-i(A+B)t} + O(t^3)',
        keyTerms: [
          {
            term: 'Lie-Trotter 1st-Order Formula S₁',
            traceId: 'd42t2-s1',
            description: 'Asymmetric product (e^(−iAt/r) e^(−iBt/r))^r with total error O(‖[A,B]‖ t² / r).'
          },
          {
            term: '2nd-Order Suzuki Sandwich S₂',
            traceId: 'd42t2-s2',
            description: 'Time-symmetric product e^(−iAt/2)e^(−iBt)e^(−iAt/2) canceling every even-order BCH error term.'
          },
          {
            term: 'Commutator Scaling Bounds',
            traceId: 'd42t2-comm',
            description: 'Trotter error depends strictly on nested commutators ‖[A,B]‖ (for S₁) and ‖[A,[A,B]]‖, ‖[B,[A,B]]‖ (for S₂)—vanishing when terms commute.'
          },
          {
            term: 'Higher-Order Suzuki Recursion S_{2k}',
            traceId: 'd42t2-higher',
            description: 'Recursive fractal composition S_{2k}(t) = S_{2k−2}(p_k t)² S_{2k−2}((1−4p_k)t) S_{2k−2}(p_k t)² with error O(t^(2k+1)/r^(2k)).'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Simulating interacting fermions, spin chains, and molecular Hamiltonians (like FeMo-co nitrogenase) is the flagship application of quantum computers originally envisioned by Feynman. Product formulas require ZERO ancilla qubits, exploit sparse commutator structure, and dominate both NISQ and early fault-tolerant quantum simulation.',
        quantumDomains: [
          'Quantum Chemistry & Condensed-Matter Time Evolution',
          'Transverse-Field Ising & Hubbard Model Simulation',
          'QAOA & Adiabatic Quantum Evolution Digitization',
          'BCH Commutator Error Analysis & Gate-Count Bounds'
        ],
        coreIdentityLatex:
          '\\left\\| S_1(t/r)^r - e^{-i(A+B)t} \\right\\| \\le \\frac{t^2}{2r}\\|[A,B]\\|, \\qquad \\left\\| S_2(t/r)^r - e^{-i(A+B)t} \\right\\| = O\\!\\left(\\frac{t^3}{r^2}\\right)'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'e^{-iA\\Delta t/2} e^{-iB\\Delta t} e^{-iA\\Delta t/2} = \\exp\\!\\left(-i(A+B)\\Delta t - \\frac{i\\Delta t^3}{24}\\bigl([A,[A,B]] + 2[B,[B,A]]\\bigr) + O(\\Delta t^5)\\right)',
        steps: [
          {
            stepNumber: 1,
            title: 'Identify First-Order BCH Commutator Error in S₁',
            formulaLatex:
              'e^{-iA\\Delta t}e^{-iB\\Delta t} = \\exp\\!\\left(-i(A+B)\\Delta t - \\frac{\\Delta t^2}{2}[A,B] + O(\\Delta t^3)\\right)',
            explanation:
              'Applying Baker–Campbell–Hausdorff directly shows the leading O(Δt²) discrepancy is proportional to the commutator [A, B].',
            traceIds: ['d42t2-s1', 'd42t2-comm']
          },
          {
            stepNumber: 2,
            title: 'Cancel O(Δt²) Error via Time-Reversal Symmetry S₂(−t) = S₂(t)⁻¹',
            formulaLatex:
              'S_2(\\Delta t)S_2(-\\Delta t) = I \\implies \\log S_2(\\Delta t) = -\\log S_2(-\\Delta t)\\text{ contains ONLY odd powers of }\\Delta t',
            explanation:
              'Because the symmetric sandwich satisfies S₂(−Δt) = S₂(Δt)⁻¹, EVERY even power Δt², Δt⁴, … vanishes identically in the exponent!',
            traceIds: ['d42t2-s2']
          },
          {
            stepNumber: 3,
            title: 'Bound Multi-Step Error Across r Trotter Slices',
            formulaLatex:
              '\\|S_2(t/r)^r - e^{-iHt}\\| \\le r \\cdot \\|S_2(t/r) - e^{-iHt/r}\\| = r \\cdot O\\!\\left((t/r)^3\\right) = O\\!\\left(\\frac{t^3}{r^2}\\right)',
            explanation:
              'By sub-additivity of unitary operator-norm error (telescoping sum), r steps accumulate error r·O((t/r)³) = O(t³/r²), reducing required steps to r = O(t^(3/2)/√ε).',
            traceIds: ['d42t2-s2', 'd42t2-higher']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer 2nd-Order Trotter-Suzuki Simulation of the Non-Commuting 2-Qubit Ising Model H = X⊗I + (1/2)Z⊗Z',
        scenarioDescription:
          'Simulate time evolution e^(−iHt) at t = π/2 for the non-commuting 2-qubit transverse-field Ising Hamiltonian H = A + B with A = X⊗I and B = (1/2)Z⊗Z ([A, B] = −i Y⊗Z ≠ 0) acting on |ψ₀⟩ = (3/5)|00⟩ + (4/5)|01⟩. Execute the 3 exact 4×4 unitary layers of 2nd-order Suzuki S₂(π/2) = e^(−iAπ/4)e^(−iBπ/2)e^(−iAπ/4), then in Layer 4 compare its exact statevector error and fidelity directly against 1st-order S₁(π/2) and the exact analytical solution e^(−iHπ/2)|ψ₀⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\frac{3}{5}|00\\rangle + \\frac{4}{5}|01\\rangle = \\begin{pmatrix} 3/5 \\\\ 4/5 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd42t2-v1',
            symbol: 'A, B, t',
            latex: 'A = X\\otimes I,\\; B = \\frac{1}{2}(Z\\otimes Z),\\; t = \\frac{\\pi}{2}',
            valueDisplay: 'Transverse field + Ising coupling, [A,B] = −i Y⊗Z ≠ 0',
            tag: 'User-Defined',
            explanation: 'Non-commuting 2-qubit Hamiltonian splitting and simulation evolution time.'
          },
          {
            id: 'd42t2-v2',
            symbol: 'R_x(π/2), e^(±iπ/4)',
            latex: 'R_x\\!\\left(\\tfrac{\\pi}{2}\\right) = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1&-i\\\\-i&1\\end{pmatrix},\\; e^{\\pm i\\pi/4}=\\frac{1\\pm i}{\\sqrt{2}}',
            valueDisplay: 'Exact 1/√2 half-step and full-step unitary factors',
            tag: 'Constant',
            explanation: 'Trigonometric constants appearing in e^(−iAπ/4) and e^(−iBπ/2).'
          },
          {
            id: 'd42t2-v3',
            symbol: 'Err(S₂) vs Err(S₁)',
            latex: '\\|S_2|\\psi_0\\rangle - U|\\psi_0\\rangle\\|_2 \\approx 0.3676\\; (F=87.1\\%) \\;\\text{ vs }\\; \\|S_1|\\psi_0\\rangle - U|\\psi_0\\rangle\\|_2 \\approx 0.8699\\; (F=41.7\\%)',
            valueDisplay: '2.37× smaller error & >2× higher fidelity in 1 step',
            tag: 'Formula-Defined',
            explanation: 'Quantitative proof of 2nd-order symmetric error cancellation over 1st-order Lie-Trotter.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — First Symmetric Half-Step e^(−iA t/2) = R_x(π/2) ⊗ I',
            gateName: 'e^(−i(π/4) X ⊗ I)',
            matrixLatex:
              'L_1 = R_x\\!\\left(\\tfrac{\\pi}{2}\\right)\\otimes I = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & -i & 0 \\\\ 0 & 1 & 0 & -i \\\\ -i & 0 & 1 & 0 \\\\ 0 & -i & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = e^{-iA t/2}|\\psi_0\\rangle = \\bigl(R_x(\\pi/2)\\otimes I\\bigr)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(1)} = \\frac{3}{5\\sqrt{2}},\\quad c_{01}^{(1)} = \\frac{4}{5\\sqrt{2}},\\quad c_{10}^{(1)} = -\\frac{3i}{5\\sqrt{2}},\\quad c_{11}^{(1)} = -\\frac{4i}{5\\sqrt{2}}'
            ],
            arithmeticBreakdown: [
              'Transverse field X⊗I flips q₀ into a 50/50 complex superposition while leaving q₁ amplitudes (3/5, 4/5) factored.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 3 \\\\ 4 \\\\ -3i \\\\ -4i \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{9 + 16 + 9 + 16}{50} = 1',
            traceTokens: [
              { tokenId: 'd42t2-l1-in', label: '|ψ₀⟩', latex: '|\\psi_0\\rangle', role: 'input' },
              { tokenId: 'd42t2-l1-op', label: 'e^(−iAt/2)', latex: 'e^{-iAt/2}', role: 'operator' },
              { tokenId: 'd42t2-l1-out', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Full Two-Qubit Ising Interaction Step e^(−iBt) = e^(−i(π/4)Z⊗Z)',
            gateName: 'e^(−i(π/4) Z ⊗ Z)',
            matrixLatex:
              'L_2 = \\operatorname{diag}\\!\\left(\\frac{1-i}{\\sqrt{2}},\\; \\frac{1+i}{\\sqrt{2}},\\; \\frac{1+i}{\\sqrt{2}},\\; \\frac{1-i}{\\sqrt{2}}\\right)',
            fullFormulaLatex:
              '|\\psi_2\\rangle = e^{-iBt}|\\psi_1\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(2)} = \\frac{1-i}{\\sqrt{2}}\\cdot\\frac{3}{5\\sqrt{2}} = \\frac{3(1-i)}{10}, \\qquad c_{01}^{(2)} = \\frac{1+i}{\\sqrt{2}}\\cdot\\frac{4}{5\\sqrt{2}} = \\frac{4(1+i)}{10}',
              'c_{10}^{(2)} = \\frac{1+i}{\\sqrt{2}}\\cdot\\frac{-3i}{5\\sqrt{2}} = \\frac{3(1-i)}{10}, \\qquad c_{11}^{(2)} = \\frac{1-i}{\\sqrt{2}}\\cdot\\frac{-4i}{5\\sqrt{2}} = \\frac{4(-1-i)}{10}'
            ],
            arithmeticBreakdown: [
              'Use (1+i)(−i) = 1−i on row |10⟩ and (1−i)(−i) = −1−i on row |11⟩.',
              'Notice (√2)(√2) = 2 simplifies every denominator cleanly to 10!'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{10}\\begin{pmatrix} 3-3i \\\\ 4+4i \\\\ 3-3i \\\\ -4-4i \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{18 + 32 + 18 + 32}{100} = \\frac{100}{100} = 1',
            traceTokens: [
              { tokenId: 'd42t2-l2-in', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd42t2-l2-op', label: 'e^(−iBt)', latex: 'e^{-iBt}', role: 'operator' },
              { tokenId: 'd42t2-l2-out', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Closing Symmetric Half-Step e^(−iA t/2) Completing S₂(π/2)',
            gateName: 'e^(−i(π/4) X ⊗ I)',
            matrixLatex:
              'L_3 = R_x\\!\\left(\\tfrac{\\pi}{2}\\right)\\otimes I = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & -i & 0 \\\\ 0 & 1 & 0 & -i \\\\ -i & 0 & 1 & 0 \\\\ 0 & -i & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_{S_2}\\rangle = e^{-iAt/2}|\\psi_2\\rangle = S_2(\\pi/2)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(3)} = \\frac{3}{10\\sqrt{2}}\\bigl[(1-i) - i(1-i)\\bigr] = \\frac{3}{10\\sqrt{2}}(-2i) = -\\frac{3\\sqrt{2}}{10}i',
              'c_{10}^{(3)} = \\frac{3}{10\\sqrt{2}}\\bigl[-i(1-i) + (1-i)\\bigr] = -\\frac{3\\sqrt{2}}{10}i',
              'c_{01}^{(3)} = \\frac{4}{10\\sqrt{2}}\\bigl[(1+i) - i(-1-i)\\bigr] = \\frac{4}{10\\sqrt{2}}(+2i) = +\\frac{4\\sqrt{2}}{10}i',
              'c_{11}^{(3)} = \\frac{4}{10\\sqrt{2}}\\bigl[-i(1+i) + (-1-i)\\bigr] = \\frac{4}{10\\sqrt{2}}(-2i) = -\\frac{4\\sqrt{2}}{10}i'
            ],
            arithmeticBreakdown: [
              'Real parts cancel cleanly in every row: (1−i) + (−1−i) = −2i, (1+i) + (−1+i) = +2i, (1−i) + (−1−i) = −2i!',
              'Final S₂(π/2) amplitudes: (−0.424264i, +0.565685i, −0.424264i, −0.565685i)ᵀ.'
            ],
            outputStateLatex:
              '|\\psi_{S_2}\\rangle = \\frac{\\sqrt{2}i}{10}\\begin{pmatrix} -3 \\\\ 4 \\\\ -3 \\\\ -4 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{18 + 32 + 18 + 32}{100} = 1',
            traceTokens: [
              { tokenId: 'd42t2-l3-in', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd42t2-l3-op', label: 'e^(−iAt/2)', latex: 'e^{-iAt/2}', role: 'operator' },
              { tokenId: 'd42t2-l3-out', label: 'S₂(π/2)|ψ₀⟩', latex: '|\\psi_{S_2}\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Exact Analytical Benchmark e^(−iHt)|ψ₀⟩ vs. S₁ & S₂ Error Audit',
            gateName: 'Exact U(π/2) = e^(−i(X⊗I + (1/2)Z⊗Z)π/2)',
            matrixLatex:
              'e^{-i(X\\pm\\frac{1}{2}Z)t} = \\cos\\!\\left(\\tfrac{\\sqrt{5}}{2}t\\right)I_2 - \\frac{i\\sin(\\frac{\\sqrt{5}}{2}t)}{\\sqrt{5}}(2X \\pm Z)',
            fullFormulaLatex:
              '\\varepsilon_{S_k} = \\bigl\\| S_k(\\pi/2)|\\psi_0\\rangle - U(\\pi/2)|\\psi_0\\rangle \\bigr\\|_2, \\qquad F_{S_k} = \\bigl|\\langle\\psi_{\\text{exact}}|\\psi_{S_k}\\rangle\\bigr|^2',
            substitutionStepsLatex: [
              '\\theta = \\frac{\\sqrt{5}\\pi}{4} \\approx 1.756204\\text{ rad} \\implies \\cos\\theta \\approx -0.184323,\\; \\frac{\\sin\\theta}{\\sqrt{5}} \\approx 0.439551',
              '|\\psi_{\\text{exact}}\\rangle \\approx (-0.1106-0.2637i,\\; -0.1475+0.3516i,\\; -0.5275i,\\; -0.7033i)^T',
              '|\\psi_{S_1}\\rangle = e^{-iA\\pi/2}e^{-iB\\pi/2}|\\psi_0\\rangle = (0,\\; 0,\\; -0.4243-0.4243i,\\; 0.5657-0.5657i)^T',
              '\\varepsilon_{S_2} \\approx 0.3676\\; (F_{S_2} \\approx 87.08\\%) \\quad\\text{vs.}\\quad \\varepsilon_{S_1} \\approx 0.8699\\; (F_{S_1} \\approx 41.67\\%)'
            ],
            arithmeticBreakdown: [
              'Even at a single coarse step (r = 1, t = π/2), 1st-order S₁ wipes out rows 0 and 1 completely, collapsing fidelity to 41.67%.',
              '2nd-order symmetric S₂ cancels the entire O(t²) commutator error, cutting L2 error by 2.37× and boosting fidelity to 87.08% (and splitting into r = 4 steps drives S₂ fidelity above 99.94%!).'
            ],
            outputStateLatex:
              '\\varepsilon_{S_2} = 0.367620 \\ll \\varepsilon_{S_1} = 0.869921, \\qquad F_{S_2} = 0.8708 > F_{S_1} = 0.4167',
            probabilityVerificationLatex:
              '\\|\\psi_{\\text{exact}}\\|_2^2 = 1.000000, \\quad \\|\\psi_{S_2}\\|_2^2 = 1.000000, \\quad \\|\\psi_{S_1}\\|_2^2 = 1.000000',
            traceTokens: [
              { tokenId: 'd42t2-l4-in', label: 'S₂ vs S₁', latex: 'S_2, S_1', role: 'input' },
              { tokenId: 'd42t2-l4-op', label: 'Exact expm(−iHt)', latex: 'e^{-iHt}', role: 'operator' },
              { tokenId: 'd42t2-l4-out', label: 'F(S₂)=87.1% vs 41.7%', latex: 'F_{S_2}=0.8708', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'S_2(\\pi/2) = e^{-iA\\pi/4}e^{-iB\\pi/2}e^{-iA\\pi/4} \\implies \\text{Error } 0.3676\\text{ (vs }0.8699\\text{ for }S_1\\text{)},\\; O(t^3/r^2)\\text{ scaling}'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + SciPy (expm) + NumPy',
        code: `import numpy as np
from scipy.linalg import expm
from qiskit.quantum_info import Statevector, Operator

X = np.array([[0, 1], [1, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)
I2 = np.eye(2, dtype=complex)

A = np.kron(X, I2)
B = 0.5 * np.kron(Z, Z)
t = np.pi / 2

sv0 = Statevector([3/5, 4/5, 0, 0])

# Layers 1-3: 2nd-order symmetric Trotter-Suzuki S2(t)
U_A_half = expm(-1j * A * (t / 2))
U_B_full = expm(-1j * B * t)
sv_s2 = sv0
for idx, op in enumerate([U_A_half, U_B_full, U_A_half], 1):
    sv_s2 = sv_s2.evolve(Operator(op))
    print(f"Layer {idx}:", np.round(sv_s2.data, 6))

# Layer 4: Compare against 1st-order S1(t) and exact expm(-i(A+B)t)
sv_s1 = sv0.evolve(Operator(expm(-1j * A * t) @ U_B_full))
sv_exact = sv0.evolve(Operator(expm(-1j * (A + B) * t)))

err_s1 = np.linalg.norm(sv_s1.data - sv_exact.data)
err_s2 = np.linalg.norm(sv_s2.data - sv_exact.data)
fid_s1 = np.abs(np.vdot(sv_exact.data, sv_s1.data)) ** 2
fid_s2 = np.abs(np.vdot(sv_exact.data, sv_s2.data)) ** 2
print(f"S1 error: {err_s1:.6f}, Fidelity: {fid_s1:.6f}")
print(f"S2 error: {err_s2:.6f}, Fidelity: {fid_s2:.6f}")`,
        expectedOutput: `Layer 1: [0.424264+0.j       0.565685+0.j       0.      -0.424264j 0.      -0.565685j]
Layer 2: [ 0.3-0.3j  0.4+0.4j  0.3-0.3j -0.4-0.4j]
Layer 3: [0.-0.424264j 0.+0.565685j 0.-0.424264j 0.-0.565685j]
S1 error: 0.869921, Fidelity: 0.416704
S2 error: 0.367620, Fidelity: 0.870756`
      },
      useCase: {
        title: 'Digital Quantum Chemistry & Spin-Lattice Simulation',
        libraryMapping:
          'Qiskit qiskit.synthesis.SuzukiTrotter(order=2, reps=r) and PennyLane qml.TrotterProduct compile Pauli-sum Hamiltonians into native CNOT + R_z + R_x circuits.',
        algorithmicRole:
          'Enables ancilla-free polynomial-depth quantum simulation of arbitrary local physical Hamiltonians with tightly bounded commutator error.',
        classicalAnalogy:
          'Identical to the leapfrog / Verlet symplectic integrator in classical molecular dynamics, whose time-symmetric half-step kick cancels O(Δt²) energy drift.'
      },
      recap: [
        'When [A, B] ≠ 0, e^(−i(A+B)t) ≠ e^(−iAt)e^(−iBt); product formulas approximate time evolution by slicing t into r steps of Δt = t/r.',
        '1st-order Lie-Trotter S₁(t/r)^r has error O(‖[A,B]‖ t²/r), scaling linearly in 1/r.',
        '2nd-order symmetric Suzuki S₂(Δt) = e^(−iAΔt/2)e^(−iBΔt)e^(−iAΔt/2) cancels all even BCH powers by time-reversal symmetry, improving error to O(t³/r²).',
        'Even at r = 1 on the 2-qubit transverse-field Ising model, S₂ slashes state error from 0.8699 down to 0.3676 and more than doubles simulation fidelity.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: -1.5708,
        defaultRadius: 0.933,
        caption: 'Symmetric 2nd-order Trotter-Suzuki trajectory achieving 87.1% single-step fidelity vs. 41.7% for 1st-order Trotter.'
      }
    },
    {
      id: 'd42-t3',
      dayNumber: 42,
      topicNumber: 3,
      title: 'Linear Combination of Unitaries (LCU) & Block Encoding',
      subtitle: 'PREPARE–SELECT–PREPARE† embedding non-unitary operators A/α into unitary circuits',
      definition: {
        intuition:
          'Quantum circuits can only execute unitary gates, yet many algorithms need to apply a NON-UNITARY matrix A = ∑_j α_j U_j (such as a Hamiltonian H, a filter operator, or an inverse A⁻¹). The Linear Combination of Unitaries (LCU) lemma embeds A/α (where α = ∑_j α_j is the 1-norm) into the top-left corner of a larger unitary matrix U_A = (PREP†⊗I)·SELECT·(PREP⊗I) using ancilla qubits—applying A/α to any input |ψ⟩ whenever the ancilla is measured in |0⟩!',
        formalLatex:
          'U_A = (\\text{PREP}^\\dagger \\otimes I)\\cdot\\text{SELECT}\\cdot(\\text{PREP}\\otimes I) = \\begin{pmatrix} A/\\alpha & * \\\\ * & * \\end{pmatrix}, \\qquad \\alpha = \\sum_j |\\alpha_j|',
        keyTerms: [
          {
            term: 'Block Encoding U_A',
            traceId: 'd42t3-block',
            description: 'A larger unitary U_A satisfying (⟨0|_a ⊗ I) U_A (|0⟩_a ⊗ I) = A/α for subnormalization factor α ≥ ‖A‖.'
          },
          {
            term: 'PREPARE Oracle (PREP)',
            traceId: 'd42t3-prep',
            description: 'Ancilla unitary mapping |0⟩_a ↦ ∑_j √(α_j/α)|j⟩_a to load positive linear weights as quantum amplitudes.'
          },
          {
            term: 'SELECT Oracle',
            traceId: 'd42t3-select',
            description: 'Multiplexed controlled unitary ∑_j |j⟩⟨j|_a ⊗ U_j applying term U_j conditionally on ancilla index |j⟩.'
          },
          {
            term: 'Subnormalization & Post-Selection Probability',
            traceId: 'd42t3-subnorm',
            description: 'Ancilla |0⟩_a succeeds with probability P(0_a) = ‖(A/α)|ψ⟩‖², boostable via Oblivious Amplitude Amplification.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'LCU and block encoding are the input interface for every post-Trotter quantum algorithm—including Qubitization, Quantum Walks, Quantum Linear Systems, and QSVT—achieving optimal logarithmic precision scaling O(log(1/ε)) instead of polynomial Trotter scaling.',
        quantumDomains: [
          'Qubitization & Optimal Hamiltonian Simulation',
          'Non-Unitary Linear Operators & Imaginary-Time Evolution',
          'Input Oracles for Quantum Singular Value Transformation (QSVT)',
          'Oblivious Amplitude Amplification (OAA)'
        ],
        coreIdentityLatex:
          'U_A(|0\\rangle_a\\otimes |\\psi\\rangle_s) = |0\\rangle_a\\otimes \\left(\\frac{A}{\\alpha}|\\psi\\rangle_s\\right) + |\\perp\\rangle, \\qquad P(0_a) = \\left\\|\\frac{A}{\\alpha}|\\psi\\rangle_s\\right\\|^2'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '(\\langle 0|_a\\otimes I)(\\text{PREP}^\\dagger\\otimes I)\\left(\\sum_j |j\\rangle\\langle j|\\otimes U_j\\right)(\\text{PREP}\\otimes I)(|0\\rangle_a\\otimes I) = \\sum_j \\frac{\\alpha_j}{\\alpha}U_j = \\frac{A}{\\alpha}',
        steps: [
          {
            stepNumber: 1,
            title: 'Load Coefficient Square Roots via PREPARE',
            formulaLatex:
              '(\\text{PREP}\\otimes I)(|0\\rangle_a|\\psi\\rangle_s) = \\sum_{j=0}^{m-1} \\sqrt{\\frac{\\alpha_j}{\\alpha}}\\,|j\\rangle_a\\otimes |\\psi\\rangle_s',
            explanation:
              'Using √(α_j/α) (instead of α_j/α) guarantees unit norm ∑ (√(α_j/α))² = 1 and ensures PREP† multiplies by another √(α_j/α) to recover linear weights α_j/α!',
            traceIds: ['d42t3-prep']
          },
          {
            stepNumber: 2,
            title: 'Apply Multiplexed Term Unitaries via SELECT',
            formulaLatex:
              '\\text{SELECT}\\!\\left(\\sum_j \\sqrt{\\frac{\\alpha_j}{\\alpha}}|j\\rangle_a|\\psi\\rangle_s\\right) = \\sum_j \\sqrt{\\frac{\\alpha_j}{\\alpha}}\\,|j\\rangle_a\\otimes U_j|\\psi\\rangle_s',
            explanation:
              'SELECT entangles each ancilla index |j⟩ with the corresponding unitary term U_j applied to the system register.',
            traceIds: ['d42t3-select']
          },
          {
            stepNumber: 3,
            title: 'Uncompute Ancilla via PREP† & Project onto |0⟩_a',
            formulaLatex:
              '\\langle 0|_a \\text{PREP}^\\dagger |j\\rangle_a = \\sqrt{\\frac{\\alpha_j}{\\alpha}} \\implies \\text{amplitude on }|0\\rangle_a = \\sum_j \\frac{\\alpha_j}{\\alpha} U_j|\\psi\\rangle_s = \\frac{A}{\\alpha}|\\psi\\rangle_s',
            explanation:
              'Because ⟨0|PREP†|j⟩ = (⟨j|PREP|0⟩)* = √(α_j/α), every branch interferes constructively on |0⟩_a with exact coefficient α_j/α.',
            traceIds: ['d42t3-block', 'd42t3-subnorm']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer 2-Qubit LCU Block Encoding of Non-Unitary Operator A = 9X + 16Z (α = 25)',
        scenarioDescription:
          'Block-encode the non-unitary Hermitian operator A = 9X + 16Z (1-norm α = 9 + 16 = 25, so A/α = (9/25)X + (16/25)Z with singular values √337/25 ≈ 0.7343 ≠ 1) on 2 qubits (1 ancilla a + 1 system s) acting on |+i⟩_s. Starting from |00⟩, execute 4 sequential 4×4 unitary layers: (1) system state prep I⊗(SH), (2) PREP⊗I loading (3/5, 4/5), (3) SELECT = |0⟩⟨0|⊗X + |1⟩⟨1|⊗Z, and (4) PREP†⊗I extracting exact (A/α)|+i⟩ in the |0⟩_a subspace.',
        initialStateLatex:
          '|\\Psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd42t3-v1',
            symbol: 'α₀, α₁, α',
            latex: '\\alpha_0 = 9,\\; \\alpha_1 = 16 \\implies \\alpha = 25,\\; \\sqrt{\\frac{\\alpha_0}{\\alpha}}=\\frac{3}{5},\\; \\sqrt{\\frac{\\alpha_1}{\\alpha}}=\\frac{4}{5}',
            valueDisplay: 'A/α = (9/25)X + (16/25)Z (non-unitary!)',
            tag: 'User-Defined',
            explanation: 'Positive linear weights chosen as perfect squares (9, 16) so PREP amplitudes are exact rationals (3/5, 4/5).'
          },
          {
            id: 'd42t3-v2',
            symbol: 'X, Z, S, H',
            latex: 'U_0 = X,\\; U_1 = Z,\\; |+i\\rangle = SH|0\\rangle = \\frac{|0\\rangle + i|1\\rangle}{\\sqrt{2}}',
            valueDisplay: 'Standard Pauli terms and complex probe state |+i⟩',
            tag: 'Constant',
            explanation: 'Unitary Pauli basis terms inside SELECT and complex input state verifying phase fidelity.'
          },
          {
            id: 'd42t3-v3',
            symbol: 'P(a = 0)',
            latex: 'P(a=0) = \\left\\|\\frac{A}{\\alpha}|+i\\rangle\\right\\|^2 = \\frac{337}{625} = 0.5392',
            valueDisplay: '53.92% post-selection success probability',
            tag: 'Formula-Defined',
            explanation: 'Exact probability of measuring ancilla |0⟩_a and obtaining normalized (A/α)|+i⟩.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Prepare System Probe State |+i⟩_s via I ⊗ (S H)',
            gateName: 'I ⊗ (S H)',
            matrixLatex:
              'L_1 = I\\otimes (SH) = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 & 0 & 0 \\\\ i & -i & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & i & -i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\Psi_1\\rangle = \\bigl(I\\otimes(SH)\\bigr)|00\\rangle = |0\\rangle_a\\otimes |+i\\rangle_s',
            substitutionStepsLatex: [
              'SH|0\\rangle = S\\left(\\frac{|0\\rangle+|1\\rangle}{\\sqrt{2}}\\right) = \\frac{|0\\rangle + i|1\\rangle}{\\sqrt{2}}',
              '|\\Psi_1\\rangle = \\frac{1}{\\sqrt{2}}(1,\\; i,\\; 0,\\; 0)^T'
            ],
            arithmeticBreakdown: [
              'Ancilla starts cleanly in |0⟩_a while system holds complex target input |+i⟩_s.'
            ],
            outputStateLatex:
              '|\\Psi_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ i \\\\ 0 \\\\ 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{1^2 + |i|^2}{2} = 1',
            traceTokens: [
              { tokenId: 'd42t3-l1-in', label: '|00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd42t3-l1-op', label: 'I⊗(SH)', latex: 'I\\otimes(SH)', role: 'operator' },
              { tokenId: 'd42t3-l1-out', label: '|0⟩_a|+i⟩_s', latex: '|0\\rangle_a|+i\\rangle_s', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Ancilla Weight Loading PREP ⊗ I',
            gateName: 'PREP ⊗ I',
            matrixLatex:
              'L_2 = \\text{PREP}\\otimes I = \\begin{pmatrix} \\frac{3}{5} & 0 & -\\frac{4}{5} & 0 \\\\ 0 & \\frac{3}{5} & 0 & -\\frac{4}{5} \\\\ \\frac{4}{5} & 0 & \\frac{3}{5} & 0 \\\\ 0 & \\frac{4}{5} & 0 & \\frac{3}{5} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\Psi_2\\rangle = (\\text{PREP}\\otimes I)|\\Psi_1\\rangle = \\left(\\frac{3}{5}|0\\rangle_a + \\frac{4}{5}|1\\rangle_a\\right)\\otimes |+i\\rangle_s',
            substitutionStepsLatex: [
              'c_{00}^{(2)} = \\frac{3}{5\\sqrt{2}},\\quad c_{01}^{(2)} = \\frac{3i}{5\\sqrt{2}},\\quad c_{10}^{(2)} = \\frac{4}{5\\sqrt{2}},\\quad c_{11}^{(2)} = \\frac{4i}{5\\sqrt{2}}'
            ],
            arithmeticBreakdown: [
              'PREP encodes √(9/25) = 3/5 on |0⟩_a (weight for X) and √(16/25) = 4/5 on |1⟩_a (weight for Z).'
            ],
            outputStateLatex:
              '|\\Psi_2\\rangle = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 3 \\\\ 3i \\\\ 4 \\\\ 4i \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{9 + 9 + 16 + 16}{50} = 1',
            traceTokens: [
              { tokenId: 'd42t3-l2-in', label: '|Ψ₁⟩', latex: '|\\Psi_1\\rangle', role: 'input' },
              { tokenId: 'd42t3-l2-op', label: 'PREP⊗I', latex: '\\text{PREP}\\otimes I', role: 'operator' },
              { tokenId: 'd42t3-l2-out', label: '|Ψ₂⟩', latex: '|\\Psi_2\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Multiplexed Pauli Application SELECT = |0⟩⟨0|⊗X + |1⟩⟨1|⊗Z',
            gateName: 'SELECT(X, Z)',
            matrixLatex:
              'L_3 = \\text{SELECT} = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\Psi_3\\rangle = \\text{SELECT}|\\Psi_2\\rangle = \\frac{3}{5}|0\\rangle_a\\otimes X|+i\\rangle_s + \\frac{4}{5}|1\\rangle_a\\otimes Z|+i\\rangle_s',
            substitutionStepsLatex: [
              'X|+i\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} i \\\\ 1 \\end{pmatrix} \\implies (c_{00}^{(3)}, c_{01}^{(3)}) = \\frac{1}{5\\sqrt{2}}(3i,\\; 3)',
              'Z|+i\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ -i \\end{pmatrix} \\implies (c_{10}^{(3)}, c_{11}^{(3)}) = \\frac{1}{5\\sqrt{2}}(4,\\; -4i)'
            ],
            arithmeticBreakdown: [
              'Ancilla |0⟩_a branch swaps (3, 3i) → (3i, 3) via Pauli-X.',
              'Ancilla |1⟩_a branch negates |1⟩_s amplitude (4, 4i) → (4, −4i) via Pauli-Z.'
            ],
            outputStateLatex:
              '|\\Psi_3\\rangle = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 3i \\\\ 3 \\\\ 4 \\\\ -4i \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{9 + 9 + 16 + 16}{50} = 1',
            traceTokens: [
              { tokenId: 'd42t3-l3-in', label: '|Ψ₂⟩', latex: '|\\Psi_2\\rangle', role: 'input' },
              { tokenId: 'd42t3-l3-op', label: 'SELECT', latex: '\\text{SELECT}', role: 'operator' },
              { tokenId: 'd42t3-l3-out', label: '|Ψ₃⟩', latex: '|\\Psi_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Ancilla Uncomputation PREP† ⊗ I Completing Block Encoding U_A',
            gateName: 'PREP† ⊗ I',
            matrixLatex:
              'L_4 = \\text{PREP}^\\dagger\\otimes I = \\begin{pmatrix} \\frac{3}{5} & 0 & \\frac{4}{5} & 0 \\\\ 0 & \\frac{3}{5} & 0 & \\frac{4}{5} \\\\ -\\frac{4}{5} & 0 & \\frac{3}{5} & 0 \\\\ 0 & -\\frac{4}{5} & 0 & \\frac{3}{5} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\Psi_4\\rangle = (\\text{PREP}^\\dagger\\otimes I)|\\Psi_3\\rangle = |0\\rangle_a\\otimes \\left(\\frac{9X+16Z}{25}|+i\\rangle\\right) + |1\\rangle_a\\otimes|\\text{junk}\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(4)} = \\frac{3(3i) + 4(4)}{25\\sqrt{2}} = \\frac{16 + 9i}{25\\sqrt{2}}, \\qquad c_{01}^{(4)} = \\frac{3(3) + 4(-4i)}{25\\sqrt{2}} = \\frac{9 - 16i}{25\\sqrt{2}}',
              'c_{10}^{(4)} = \\frac{-4(3i) + 3(4)}{25\\sqrt{2}} = \\frac{12 - 12i}{25\\sqrt{2}}, \\qquad c_{11}^{(4)} = \\frac{-4(3) + 3(-4i)}{25\\sqrt{2}} = \\frac{-12 - 12i}{25\\sqrt{2}}'
            ],
            arithmeticBreakdown: [
              'Direct check of non-unitary action: ((9X+16Z)/25)|+i⟩ = (1/(25√2))[[16,9],[9,−16]](1,i)ᵀ = (1/(25√2))(16+9i, 9−16i)ᵀ — IDENTICAL to rows 0 & 1!',
              'Post-selection probability P(a=0) = (|16+9i|² + |9−16i|²)/1250 = (337 + 337)/1250 = 337/625 = 0.5392.',
              'Orthogonal failure branch P(a=1) = (288 + 288)/1250 = 288/625 = 0.4608; total 0.5392 + 0.4608 = 1.0000!'
            ],
            outputStateLatex:
              '|\\Psi_4\\rangle = \\frac{1}{25\\sqrt{2}}\\begin{pmatrix} 16+9i \\\\ 9-16i \\\\ 12-12i \\\\ -12-12i \\end{pmatrix}',
            probabilityVerificationLatex:
              'P(a=0) + P(a=1) = \\frac{337}{625} + \\frac{288}{625} = \\frac{625}{625} = 1',
            traceTokens: [
              { tokenId: 'd42t3-l4-in', label: '|Ψ₃⟩', latex: '|\\Psi_3\\rangle', role: 'input' },
              { tokenId: 'd42t3-l4-op', label: 'PREP†⊗I', latex: '\\text{PREP}^\\dagger\\otimes I', role: 'operator' },
              { tokenId: 'd42t3-l4-out', label: '(A/α)|+i⟩ (53.92%)', latex: '\\frac{A}{\\alpha}|+i\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'U_A = \\begin{pmatrix} (9X+16Z)/25 & * \\\\ * & * \\end{pmatrix}, \\qquad P(a=0) = \\frac{337}{625} = 53.92\\%'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

X = np.array([[0, 1], [1, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
S = np.diag([1.0, 1j])
I2 = np.eye(2, dtype=complex)

PREP = np.array([[3/5, -4/5], [4/5, 3/5]], dtype=complex)
SELECT = np.block([[X, np.zeros((2,2))], [np.zeros((2,2)), Z]])

L1 = np.kron(I2, S @ H)
L2 = np.kron(PREP, I2)
L3 = SELECT
L4 = np.kron(PREP.conj().T, I2)

sv = Statevector([1, 0, 0, 0])
for idx, op in enumerate([L1, L2, L3, L4], 1):
    sv = sv.evolve(Operator(op))
    print(f"Layer {idx}:", np.round(sv.data, 6))

# Verify |0>_a block equals (A / alpha) |+i>
A_scaled = (9 * X + 16 * Z) / 25.0
direct_block = A_scaled @ (S @ H @ np.array([1, 0]))
print("Max diff vs (A/25)|+i>:", np.max(np.abs(sv.data[:2] - direct_block)))
print("Post-selection P(a=0):", round(float(np.sum(np.abs(sv.data[:2])**2)), 6))`,
        expectedOutput: `Layer 1: [0.707107+0.j       0.      +0.707107j 0.      +0.j       0.      +0.j      ]
Layer 2: [0.424264+0.j       0.      +0.424264j 0.565685+0.j       0.      +0.565685j]
Layer 3: [0.      +0.424264j 0.424264+0.j       0.565685+0.j       0.      -0.565685j]
Layer 4: [ 0.452548+0.254558j  0.254558-0.452548j  0.339411-0.339411j -0.339411-0.339411j]
Max diff vs (A/25)|+i>: 5.551115123125783e-17
Post-selection P(a=0): 0.5392`
      },
      useCase: {
        title: 'Qubitization & Optimal Fault-Tolerant Hamiltonian Simulation',
        libraryMapping:
          'PennyLane qml.PrepSelPrep / qml.BlockEncode and Qualtran PrepareUniformSuperposition + SelectPauliLCU implement LCU block encodings for quantum chemistry Hamiltonians.',
        algorithmicRole:
          'Converts arbitrary linear combinations of Pauli strings into exact unitary block encodings with minimal subnormalization α = ∑|α_j|.',
        classicalAnalogy:
          'Like embedding a lossy/non-reversible matrix filter inside a larger lossless unitary scattering network where unused energy exits into an auxiliary dump port (|1⟩_a).'
      },
      recap: [
        'LCU embeds any non-unitary operator A = ∑ α_j U_j into the top-left block A/α of a unitary U_A = (PREP†⊗I)·SELECT·(PREP⊗I).',
        'PREP loads square-root weights √(α_j/α) onto ancilla qubits so applying PREP and PREP† recovers exact linear weights α_j/α.',
        'Measuring ancilla |0⟩_a collapses the system into normalized (A/α)|ψ⟩ with probability P(0_a) = ‖(A/α)|ψ⟩‖².',
        'Minimizing the 1-norm subnormalization α = ∑|α_j| directly maximizes success probability and determines fault-tolerant T-gate cost.'
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 1.5708,
        defaultPhi: 0.5124,
        defaultRadius: 0.7343,
        caption: 'Sub-unitary block-encoded amplitude (16+9i)/(25√2) inside the |0⟩_a ancilla subspace (success probability 53.92%).'
      }
    },
    {
      id: 'd42-t4',
      dayNumber: 42,
      topicNumber: 4,
      title: 'Quantum Singular Value Transformation (QSVT) (Polynomial Matrix Transforms)',
      subtitle: 'Alternating phase modulation U_A & Π_φ applying Chebyshev polynomials P_d(σ) to every singular value',
      definition: {
        intuition:
          'Quantum Singular Value Transformation (QSVT) is the grand unification of modern quantum algorithms. Given ANY block-encoding unitary U_A with top-left block A = W Σ V†, alternating U_A and U_A† with simple ancilla projector phase gates Π_φ = e^(iφ(2Π−I)) applies a chosen degree-d polynomial P_d(σ) simultaneously to EVERY singular value of A—turning one compact circuit template into Grover search (sign polynomial), Hamiltonian simulation (Jacobi-Anger e^(−iσt)), or matrix inversion (1/σ)!',
        formalLatex:
          'U_{\\vec{\\Phi}} = \\begin{pmatrix} P_d^{(SV)}(A) & * \\\\ * & * \\end{pmatrix}, \\qquad P_d^{(SV)}(A) = W\\,P_d(\\Sigma)\\,V^\\dagger, \\qquad |P_d(x)| \\le 1\\;\\forall\\, x\\in[-1,1]',
        keyTerms: [
          {
            term: 'Projector-Controlled Phase Π_φ',
            traceId: 'd42t4-phase',
            description: 'Diagonal ancilla reflection e^(iφ(2Π−I)) (e.g., Z⊗I for φ = π/2) steering interference between signal and orthogonal subspaces.'
          },
          {
            term: 'Jordan’s Lemma 2D Invariant Blocks',
            traceId: 'd42t4-jordan',
            description: 'Decomposes U_A into independent 2×2 SU(2) blocks, one per singular value σ_j, lifting single-qubit QSP to arbitrary matrices.'
          },
          {
            term: 'QSP / QSVT Parity & Boundedness Conditions',
            traceId: 'd42t4-cond',
            description: 'A real polynomial P_d(x) is achievable iff deg(P_d) ≤ d, P_d has parity d mod 2, and |P_d(x)| ≤ 1 on [−1, 1].'
          },
          {
            term: 'Chebyshev Polynomial Transform T_d(A)',
            traceId: 'd42t4-cheb',
            description: 'Alternating reflections U_A†(Z⊗I)U_A directly synthesize Chebyshev polynomials T₂(σ) = 2σ² − 1, T_d(cos θ) = cos(dθ).'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'QSVT unified nearly every major quantum algorithm under one algebraic roof (Gilyén–Su–Low–Wiebe, 2019): amplitude amplification, Hamiltonian simulation, linear systems (HHL), quantum walks, and Gibbs sampling all reduce to choosing phase angles Φ = (φ₁, …, φ_d) for the right polynomial approximation P_d(σ).',
        quantumDomains: [
          'Unified Framework: Grover, QPE, HHL & Hamiltonian Simulation',
          'Polynomial Eigenvalue Filtering & Ground-State Preparation',
          'Matrix Inversion (P(σ) ≈ c/σ) & Principal Component Analysis',
          'Quantum Signal Processing (QSP) Phase-Angle Synthesis'
        ],
        coreIdentityLatex:
          'U_A^\\dagger (Z\\otimes I) U_A = \\begin{pmatrix} 2A^2 - I & -2A\\sqrt{I-A^2} \\\\ -2A\\sqrt{I-A^2} & -(2A^2 - I) \\end{pmatrix} = \\begin{pmatrix} T_2(A) & * \\\\ * & * \\end{pmatrix}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\text{For } R(\\sigma) = \\begin{pmatrix}\\sigma & -\\sqrt{1-\\sigma^2} \\\\ \\sqrt{1-\\sigma^2} & \\sigma\\end{pmatrix}: \\quad R(\\sigma)^\\dagger Z R(\\sigma) = \\begin{pmatrix} 2\\sigma^2 - 1 & -2\\sigma\\sqrt{1-\\sigma^2} \\\\ -2\\sigma\\sqrt{1-\\sigma^2} & -(2\\sigma^2 - 1) \\end{pmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Decompose Block Encoding U_A Into 2×2 Singular-Value Jordan Blocks',
            formulaLatex:
              'U_A = \\bigoplus_{j} \\begin{pmatrix} \\sigma_j & -\\sqrt{1-\\sigma_j^2} \\\\ \\sqrt{1-\\sigma_j^2} & \\sigma_j \\end{pmatrix}',
            explanation:
              'In the singular vector basis, U_A decouples into independent 2×2 rotations of angle θ_j = arccos(σ_j), so every singular value evolves in parallel.',
            traceIds: ['d42t4-jordan']
          },
          {
            stepNumber: 2,
            title: 'Interleave with Ancilla Phase Reflection Π_{π/2} = Z ⊗ I',
            formulaLatex:
              '\\Pi_{\\pi/2} = (2|0\\rangle\\langle 0|_a - I)\\otimes I_s = Z\\otimes I_s',
            explanation:
              'Applying Z⊗I flips the sign of the orthogonal ancilla block |1⟩_a while preserving the signal block |0⟩_a, creating constructive/destructive polynomial interference.',
            traceIds: ['d42t4-phase']
          },
          {
            stepNumber: 3,
            title: 'Extract Transformed Singular Values T₂(σ_j) = 2σ_j² − 1',
            formulaLatex:
              '(R(\\sigma)^\\dagger Z R(\\sigma))_{00} = \\sigma^2 - (1 - \\sigma^2) = 2\\sigma^2 - 1 = T_2(\\sigma)',
            explanation:
              'In just 2 calls to U_A/U_A† and 1 ancilla Z gate, every singular value σ_j transforms to the even degree-2 Chebyshev polynomial T₂(σ_j) satisfying |T₂(x)| ≤ 1!',
            traceIds: ['d42t4-cheb', 'd42t4-cond']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Degree-2 QSVT Chebyshev Singular-Value Sign Filter T₂(A) = 2A² − I on 2 Qubits',
        scenarioDescription:
          'Block-encode the singular-value matrix A = diag(3/5, 4/5) on 2 qubits (1 ancilla a + 1 system s) and apply the degree-2 QSVT sequence U_A†(Z⊗I)U_A to evaluate T₂(A) = 2A² − I = diag(−7/25, +7/25)—a singular-value sign filter that flips σ₀ = 0.6 < 1/√2 to −0.28 while keeping σ₁ = 0.8 > 1/√2 positive at +0.28! Evolve |00⟩ across 4 sequential 4×4 unitary layers (I⊗H, U_A, Z⊗I, U_A†) and verify the exact Pythagorean (7, 24, 25) output state transforming |+⟩_s → −(7/25)|−⟩_s.',
        initialStateLatex:
          '|\\Psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd42t4-v1',
            symbol: 'σ₀, σ₁',
            latex: '\\sigma_0 = \\frac{3}{5} = 0.6,\\qquad \\sigma_1 = \\frac{4}{5} = 0.8',
            valueDisplay: 'A = diag(0.6, 0.8) straddling threshold 1/√2 ≈ 0.7071',
            tag: 'User-Defined',
            explanation: 'Singular values of A chosen below and above 1/√2 so T₂(σ) flips one sign and preserves the other.'
          },
          {
            id: 'd42t4-v2',
            symbol: 'H, Z⊗I',
            latex: 'H = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix},\\quad Z\\otimes I = \\operatorname{diag}(1,1,-1,-1)',
            valueDisplay: 'System prep Hadamard & QSVT projector reflection',
            tag: 'Constant',
            explanation: 'Fixed signal-processing phase gate Z⊗I implementing φ = π/2 reflection.'
          },
          {
            id: 'd42t4-v3',
            symbol: 'T₂(σ₀), T₂(σ₁)',
            latex: 'T_2\\!\\left(\\tfrac{3}{5}\\right) = -\\frac{7}{25},\\quad T_2\\!\\left(\\tfrac{4}{5}\\right) = +\\frac{7}{25},\\quad P(0_a) = \\frac{49}{625} = 0.0784',
            valueDisplay: 'Exact ±7/25 Chebyshev transform mapping |+⟩_s ↦ −|−⟩_s',
            tag: 'Formula-Defined',
            explanation: 'Exact degree-2 Chebyshev polynomial values emerging inside the |0⟩_a block.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Prepare Equal Singular-Vector Input |+⟩_s via I ⊗ H',
            gateName: 'I ⊗ H',
            matrixLatex:
              'L_1 = I\\otimes H = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\Psi_1\\rangle = (I\\otimes H)|00\\rangle = |0\\rangle_a\\otimes |+\\rangle_s',
            substitutionStepsLatex: [
              '|\\Psi_1\\rangle = \\frac{1}{\\sqrt{2}}(1,\\; 1,\\; 0,\\; 0)^T'
            ],
            arithmeticBreakdown: [
              'Loads equal amplitude 1/√2 onto both singular vectors |0⟩_s (σ₀=0.6) and |1⟩_s (σ₁=0.8) with ancilla in |0⟩_a.'
            ],
            outputStateLatex:
              '|\\Psi_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{1}{2} + \\frac{1}{2} = 1',
            traceTokens: [
              { tokenId: 'd42t4-l1-in', label: '|00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd42t4-l1-op', label: 'I⊗H', latex: 'I\\otimes H', role: 'operator' },
              { tokenId: 'd42t4-l1-out', label: '|0⟩_a|+⟩_s', latex: '|0\\rangle_a|+\\rangle_s', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — First Block Encoding U_A (Degree-1 Polynomial P₁(A) = A)',
            gateName: 'U_A = [[A, −√(I−A²)], [√(I−A²), A]]',
            matrixLatex:
              'U_A = \\begin{pmatrix} \\frac{3}{5} & 0 & -\\frac{4}{5} & 0 \\\\ 0 & \\frac{4}{5} & 0 & -\\frac{3}{5} \\\\ \\frac{4}{5} & 0 & \\frac{3}{5} & 0 \\\\ 0 & \\frac{3}{5} & 0 & \\frac{4}{5} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\Psi_2\\rangle = U_A|\\Psi_1\\rangle = |0\\rangle_a\\otimes A|+\\rangle_s + |1\\rangle_a\\otimes \\sqrt{I-A^2}|+\\rangle_s',
            substitutionStepsLatex: [
              'c_{00}^{(2)} = \\frac{3}{5\\sqrt{2}},\\quad c_{01}^{(2)} = \\frac{4}{5\\sqrt{2}},\\quad c_{10}^{(2)} = \\frac{4}{5\\sqrt{2}},\\quad c_{11}^{(2)} = \\frac{3}{5\\sqrt{2}}'
            ],
            arithmeticBreakdown: [
              'The |0⟩_a block stores A|+⟩ = (1/√2)((3/5)|0⟩ + (4/5)|1⟩); the |1⟩_a block stores complementary amplitudes √(1−σ²) = (4/5, 3/5).'
            ],
            outputStateLatex:
              '|\\Psi_2\\rangle = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 3 \\\\ 4 \\\\ 4 \\\\ 3 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{9 + 16 + 16 + 9}{50} = 1',
            traceTokens: [
              { tokenId: 'd42t4-l2-in', label: '|Ψ₁⟩', latex: '|\\Psi_1\\rangle', role: 'input' },
              { tokenId: 'd42t4-l2-op', label: 'U_A', latex: 'U_A', role: 'operator' },
              { tokenId: 'd42t4-l2-out', label: '|Ψ₂⟩ (deg 1)', latex: '|\\Psi_2\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — QSVT Ancilla Signal-Processing Reflection Π_{π/2} = Z ⊗ I',
            gateName: 'Z ⊗ I',
            matrixLatex:
              'L_3 = Z\\otimes I = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\Psi_3\\rangle = (Z\\otimes I)|\\Psi_2\\rangle',
            substitutionStepsLatex: [
              '(c_{00}^{(3)}, c_{01}^{(3)}) = \\frac{1}{5\\sqrt{2}}(3,\\; 4), \\qquad (c_{10}^{(3)}, c_{11}^{(3)}) = \\frac{1}{5\\sqrt{2}}(-4,\\; -3)'
            ],
            arithmeticBreakdown: [
              'Negates only the orthogonal |1⟩_a subspace, flipping the sign of √(I−A²) so U_A† produces σ² − (1−σ²) = 2σ² − 1 instead of canceling back to I!'
            ],
            outputStateLatex:
              '|\\Psi_3\\rangle = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 3 \\\\ 4 \\\\ -4 \\\\ -3 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{9 + 16 + 16 + 9}{50} = 1',
            traceTokens: [
              { tokenId: 'd42t4-l3-in', label: '|Ψ₂⟩', latex: '|\\Psi_2\\rangle', role: 'input' },
              { tokenId: 'd42t4-l3-op', label: 'Z⊗I', latex: 'Z\\otimes I', role: 'operator' },
              { tokenId: 'd42t4-l3-out', label: '|Ψ₃⟩', latex: '|\\Psi_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Adjoint Block Encoding U_A† Synthesizing Exact T₂(A) = 2A² − I',
            gateName: 'U_A†',
            matrixLatex:
              'U_A^\\dagger = \\begin{pmatrix} \\frac{3}{5} & 0 & \\frac{4}{5} & 0 \\\\ 0 & \\frac{4}{5} & 0 & \\frac{3}{5} \\\\ -\\frac{4}{5} & 0 & \\frac{3}{5} & 0 \\\\ 0 & -\\frac{3}{5} & 0 & \\frac{4}{5} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\Psi_4\\rangle = U_A^\\dagger|\\Psi_3\\rangle = |0\\rangle_a\\otimes T_2(A)|+\\rangle_s + |1\\rangle_a\\otimes(-2A\\sqrt{I-A^2})|+\\rangle_s',
            substitutionStepsLatex: [
              'c_{00}^{(4)} = \\frac{3(3) + 4(-4)}{25\\sqrt{2}} = \\frac{9 - 16}{25\\sqrt{2}} = -\\frac{7}{25\\sqrt{2}}, \\qquad c_{01}^{(4)} = \\frac{4(4) + 3(-3)}{25\\sqrt{2}} = \\frac{16 - 9}{25\\sqrt{2}} = +\\frac{7}{25\\sqrt{2}}',
              'c_{10}^{(4)} = \\frac{-4(3) + 3(-4)}{25\\sqrt{2}} = -\\frac{24}{25\\sqrt{2}}, \\qquad c_{11}^{(4)} = \\frac{-3(4) + 4(-3)}{25\\sqrt{2}} = -\\frac{24}{25\\sqrt{2}}'
            ],
            arithmeticBreakdown: [
              'In the |0⟩_a block: (−7/(25√2), +7/(25√2))ᵀ = (−7/25)|−⟩_s, verifying T₂(3/5) = −7/25 and T₂(4/5) = +7/25!',
              'In the |1⟩_a block: −2σ√(1−σ²) = −2(3/5)(4/5) = −24/25 for both singular values, forming an exact double (7, 24, 25) Pythagorean triple!',
              'Post-selection probability P(0_a) = (49+49)/1250 = 49/625 = 0.0784, collapsing the system orthogonally from |+⟩_s to −|−⟩_s.'
            ],
            outputStateLatex:
              '|\\Psi_4\\rangle = \\frac{1}{25\\sqrt{2}}\\begin{pmatrix} -7 \\\\ 7 \\\\ -24 \\\\ -24 \\end{pmatrix} = -\\frac{7}{25}|0\\rangle_a|-\\rangle_s - \\frac{24}{25}|1\\rangle_a|+\\rangle_s',
            probabilityVerificationLatex:
              '\\frac{49 + 49 + 576 + 576}{1250} = \\frac{1250}{1250} = 1 \\quad \\bigl(7^2 + 24^2 = 25^2\\bigr)',
            traceTokens: [
              { tokenId: 'd42t4-l4-in', label: '|Ψ₃⟩', latex: '|\\Psi_3\\rangle', role: 'input' },
              { tokenId: 'd42t4-l4-op', label: 'U_A†', latex: 'U_A^\\dagger', role: 'operator' },
              { tokenId: 'd42t4-l4-out', label: 'T₂(A)|+⟩ = −(7/25)|−⟩', latex: '-\\frac{7}{25}|-\\rangle_s', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'U_A^\\dagger(Z\\otimes I)U_A(|0\\rangle_a|+\\rangle_s) = -\\frac{7}{25}|0\\rangle_a|-\\rangle_s - \\frac{24}{25}|1\\rangle_a|+\\rangle_s, \\quad T_2(\\tfrac{3}{5})=-\\tfrac{7}{25},\\; T_2(\\tfrac{4}{5})=+\\tfrac{7}{25}'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
Z = np.array([[1, 0], [0, -1]], dtype=complex)
I2 = np.eye(2, dtype=complex)

# Block encoding of A = diag(3/5, 4/5)
A = np.diag([3/5, 4/5])
B = np.diag([4/5, 3/5])  # sqrt(I - A^2)
U_A = np.block([[A, -B], [B, A]]).astype(complex)

layers = [np.kron(I2, H), U_A, np.kron(Z, I2), U_A.conj().T]
sv = Statevector([1, 0, 0, 0])

for idx, op in enumerate(layers, 1):
    sv = sv.evolve(Operator(op))
    print(f"Layer {idx}:", np.round(sv.data, 6))

# Verify |0>_a block equals T_2(A)|+> = (2 A^2 - I)|+>
T2_A = 2 * (A @ A) - np.eye(2)
expected_top = T2_A @ np.array([1/np.sqrt(2), 1/np.sqrt(2)])
print("Max diff vs T_2(A)|+>:", np.max(np.abs(sv.data[:2] - expected_top)))
print("P(a=0):", round(float(np.sum(np.abs(sv.data[:2])**2)), 6))`,
        expectedOutput: `Layer 1: [0.707107+0.j 0.707107+0.j 0.      +0.j 0.      +0.j]
Layer 2: [0.424264+0.j 0.565685+0.j 0.565685+0.j 0.424264+0.j]
Layer 3: [ 0.424264+0.j  0.565685+0.j -0.565685+0.j -0.424264+0.j]
Layer 4: [-0.19799 +0.j  0.19799 +0.j -0.678823+0.j -0.678823+0.j]
Max diff vs T_2(A)|+>: 0.0
P(a=0): 0.0784`
      },
      useCase: {
        title: 'Grand Unification of Fault-Tolerant Quantum Algorithms (QSVT)',
        libraryMapping:
          'PennyLane qml.QSVT / qml.qsvt() and pyqsp compute QSP phase angles Φ to implement optimal matrix inversion, ground-state filtering, and Hamiltonian simulation.',
        algorithmicRole:
          'Unifies Grover search, QPE, HHL linear solvers, and optimal Hamiltonian simulation as special cases of polynomial singular-value transformations.',
        classicalAnalogy:
          'Like a programmable digital FIR polynomial filter applied directly to every singular value of a massive matrix simultaneously without ever computing its classical SVD!'
      },
      recap: [
        'QSVT alternates a block-encoding U_A (and U_A†) with ancilla projector phase gates Π_φ to apply a degree-d polynomial P_d(σ) to every singular value of A.',
        'By Jordan’s lemma, the entire multi-qubit Hilbert space decouples into independent 2×2 SU(2) blocks—one per singular value σ_j.',
        'A real polynomial P_d(x) is realizable by degree-d QSVT iff it has parity d mod 2 and satisfies |P_d(x)| ≤ 1 on [−1, 1].',
        'Two queries U_A†(Z⊗I)U_A implement exact Chebyshev T₂(A) = 2A² − I, transforming singular values (3/5, 4/5) to (−7/25, +7/25) in one step.'
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 0.9273,
        defaultPhi: 1.8546,
        defaultRadius: 1,
        caption: 'Chebyshev angle doubling θ = arccos(3/5) → 2θ = arccos(−7/25) generated by degree-2 QSVT reflection.'
      }
    }
  ]
};
