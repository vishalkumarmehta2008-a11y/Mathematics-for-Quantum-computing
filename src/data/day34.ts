import { DayModule } from '../types/syllabus';

export const day34Module: DayModule = {
  dayNumber: 34,
  phaseTitle: 'Phase 5: Calculus, Differential Equations, Fourier & Group Theory (Days 32–38)',
  dayTheme: 'First-Order ODEs, Second-Order Harmonic Oscillators, Matrix Exponentials dx/dt = Ax & Schrödinger Equation',
  auditSummaryFromPrevDay:
    'Day 33 Audit Passed (100% Compliant): All 4 multivariable calculus & VQE topics (Partial Derivatives & Gradients, Directional Derivatives & Jacobians, Hessian Critical-Point Classification, Parameter-Shift Gradient Descent) verified against Page 6 of the syllabus with exact 4-layer 4×4 arithmetic, unique traceIds, complete value tags, and verified Qiskit Statevector code.',
  topics: [
    {
      id: 'd34-t1',
      dayNumber: 34,
      topicNumber: 1,
      title: 'First-Order Ordinary Differential Equations (ODEs)',
      subtitle: 'Separable & integrating-factor solutions for T₁/T₂ relaxation dy/dt = −γy and unitary phase precession dc/dt = −iωc',
      definition: {
        intuition:
          'A first-order ODE relates an unknown function y(t) to its first derivative dy/dt. In quantum computing, the two canonical first-order ODEs govern opposite physics: real exponential decay dy/dt = −γy models irreversible T₁/T₂ decoherence (shrinking Bloch radius), whereas purely imaginary first-order ODEs dc/dt = −iωc model reversible unitary phase rotation (preserving |c(t)| = |c(0)| for all time).',
        formalLatex:
          '\\frac{dy}{dt} = -\\gamma y \\implies y(t) = y_0 e^{-\\gamma t}, \\qquad \\frac{dc_k}{dt} = -i\\omega_k c_k \\implies c_k(t) = c_k(0)\\,e^{-i\\omega_k t}',
        keyTerms: [
          {
            term: 'Separable ODE & Exponential Decay',
            traceId: 'd34-t1-sep',
            description: 'Separating dy/y = −γ dt and integrating gives T₁/T₂ relaxation y(t) = y₀ e^{-γt}, halving every t_{1/2} = ln(2)/γ.'
          },
          {
            term: 'Unitary Phase Precession ODE',
            traceId: 'd34-t1-prec',
            description: 'Purely imaginary rate −iω_k turns exponential growth/decay into norm-preserving circular precession e^{-iω_k t} on the Argand plane.'
          },
          {
            term: 'Integrating Factor Method',
            traceId: 'd34-t1-if',
            description: 'Solves inhomogeneous linear ODEs dy/dt + P(t)y = Q(t) (such as thermal relaxation to equilibrium p_eq) via μ(t) = exp(∫ P(t)dt).'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Every eigenstate amplitude of a diagonal Hamiltonian H = diag(ω₀, ω₁, ω₂, ω₃) evolves via an independent first-order ODE dc_k/dt = −iω_k c_k, while open-system Bloch relaxation equations d⟨Z⟩/dt = −(⟨Z⟩ − 1)/T₁ and d⟨X⟩/dt = −⟨X⟩/T₂ are inhomogeneous and homogeneous first-order linear ODEs.',
        quantumDomains: [
          'Larmor Phase Precession & Diagonal Hamiltonian Evolution',
          'Superconducting Qubit T₁ Energy Relaxation & T₂ Dephasing',
          'Ramsey Interferometry Fringe Decay',
          'Thermalization to Gibbs Equilibrium via Integrating Factors'
        ],
        coreIdentityLatex:
          '\\frac{dp}{dt} + \\gamma p = 0 \\;(\\gamma = \\ln 2) \\implies p(t) = p_0 \\cdot 2^{-t}, \\qquad \\frac{d|\\psi\\rangle}{dt} = -i\\,\\text{diag}(0,1,2,3)|\\psi\\rangle'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'c_k(t) = c_k(0)e^{-i k t}, \\qquad |\\psi(t + \\Delta t)\\rangle = e^{-i H \\Delta t}|\\psi(t)\\rangle, \\qquad p_{\\text{coh}}(t) = e^{-(\\ln 2)t} = 2^{-t}',
        steps: [
          {
            stepNumber: 1,
            title: 'Separate Variables for Both Real Decay and Imaginary Precession',
            formulaLatex:
              '\\int\\frac{dc_k}{c_k} = -i\\omega_k\\int dt \\implies \\ln\\!\\left(\\frac{c_k(t)}{c_k(0)}\\right) = -i\\omega_k t \\implies c_k(t) = c_k(0)e^{-i\\omega_k t}',
            explanation:
              'Applies identical calculus separation to complex amplitudes and real decoherence envelopes.',
            traceIds: ['d34-t1-sep', 'd34-t1-prec']
          },
          {
            stepNumber: 2,
            title: 'Verify Norm Conservation for Imaginary Rates vs. Decay for Real Rates',
            formulaLatex:
              '|c_k(t)|^2 = |c_k(0)|^2 |e^{-i\\omega_k t}|^2 = |c_k(0)|^2, \\qquad |p_{\\text{coh}}(t)| = 2^{-t} \\to 0',
            explanation:
              'Purely imaginary eigenvalues lie on the imaginary axis (unitary); negative real eigenvalues lie in the left half-plane (dissipative).',
            traceIds: ['d34-t1-prec', 'd34-t1-sep']
          },
          {
            stepNumber: 3,
            title: 'Solve Inhomogeneous Thermal Relaxation via Integrating Factor μ(t) = e^{γt}',
            formulaLatex:
              '\\frac{d}{dt}(e^{\\gamma t} y) = \\gamma p_{\\text{eq}} e^{\\gamma t} \\implies y(t) = p_{\\text{eq}} + (y_0 - p_{\\text{eq}})e^{-\\gamma t}',
            explanation:
              'Shows how an excited qubit relaxes exponentially toward ground-state equilibrium p_eq = 1.',
            traceIds: ['d34-t1-if']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Step Larmor Phase ODE dc_k/dt = −i k c_k (Δt = π/4) Paired With Half-Life Decoherence dy/dt = −(ln 2)y',
        scenarioDescription:
          'Starting from uniform 2-qubit superposition |ψ(0)⟩ = |+⟩⊗|+⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ under diagonal Hamiltonian H = diag(0, 1, 2, 3), we step through 4 sequential unitary ODE propagator layers U(Δt) = exp(−iH·π/4) = diag(1, e^{-iπ/4}, −i, e^{-3iπ/4}) at t = π/4, π/2, 3π/4, π—alongside exact coherence envelope y(m) = 2^{-m} solving dy/dm = −(ln 2)y with y(0) = 1.',
        initialStateLatex:
          '|\\psi(0)\\rangle = \\frac{1}{2}[1, 1, 1, 1]^T, \\qquad H = \\text{diag}(0, 1, 2, 3), \\qquad y(0) = 1',
        taggedValues: [
          {
            id: 'd34-t1-val-dt',
            symbol: 'Δt, γ',
            latex: '\\Delta t = \\frac{\\pi}{4}, \\qquad \\gamma = \\ln 2 \\approx 0.6931',
            valueDisplay: 'Δt = π/4, γ = ln 2',
            tag: 'User-Defined',
            explanation: 'Uniform phase-evolution time step and exact half-life decay rate.'
          },
          {
            id: 'd34-t1-val-h',
            symbol: 'H = diag(0,1,2,3)',
            latex: 'H = \\frac{3}{2}I_4 - Z_0 - \\frac{1}{2}Z_1 = \\text{diag}(0, 1, 2, 3)',
            valueDisplay: 'Harmonic ladder {0, 1, 2, 3}',
            tag: 'Constant',
            explanation: '2-qubit binary-weighted energy ladder producing QFT-like phase progressions.'
          },
          {
            id: 'd34-t1-val-env',
            symbol: 'y(1..4)',
            latex: '0.5000 \\to 0.2500 \\to 0.1250 \\to 0.0625',
            valueDisplay: '0.5 → 0.25 → 0.125 → 0.0625',
            tag: 'Formula-Defined',
            explanation: 'Exact first-order exponential decay envelope 2^{-m} contrasting with norm-preserving unitary evolution.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Time Slice t₁ = π/4: Phase Ladder [1, e^{-iπ/4}, −i, e^{-3iπ/4}]/2 & Decay y(1) = 0.5000',
            gateName: 'U(π/4) = exp(−iHπ/4)',
            matrixLatex:
              'U(\\pi/4) = \\text{diag}\\!\\left(1,\\; \\frac{1-i}{\\sqrt{2}},\\; -i,\\; \\frac{-1-i}{\\sqrt{2}}\\right)',
            fullFormulaLatex:
              '|\\psi(\\pi/4)\\rangle = U(\\pi/4)|\\psi(0)\\rangle, \\qquad y(1) = e^{-\\ln 2} = 0.5000',
            substitutionStepsLatex: [
              'c_1(\\pi/4) = 0.5\\left(\\frac{1-i}{\\sqrt{2}}\\right) = 0.3536 - 0.3536i, \\qquad c_3(\\pi/4) = -0.3536 - 0.3536i',
              '|\\psi(\\pi/4)\\rangle = [0.5,\\; 0.3536-0.3536i,\\; -0.5i,\\; -0.3536-0.3536i]^T'
            ],
            arithmeticBreakdown: [
              'Each amplitude satisfies dc_k/dt = −i k c_k while keeping |c_k|² = 0.25 unchanged.',
              'Meanwhile real decay ODE dy/dm = −(ln 2)y drops amplitude to y(1) = 0.5000.'
            ],
            outputStateLatex:
              '|\\psi(\\pi/4)\\rangle = [0.5,\\; 0.3536-0.3536i,\\; -0.5i,\\; -0.3536-0.3536i]^T, \\quad y(1)=0.5000',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd34-t1-prec', label: 't₁=π/4 Phase Ladder', latex: 'e^{-ik\\pi/4}', role: 'intermediate' },
              { tokenId: 'd34-t1-sep', label: 'y(1) = 0.5000', latex: 'y(1)=0.5', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Time Slice t₂ = π/2: Exact 4th Roots of Unity [1, −i, −1, +i]/2 & Decay y(2) = 0.2500',
            gateName: 'U(π/4) → Total t₂ = π/2',
            matrixLatex:
              'U(\\pi/2) = \\text{diag}(1,\\; -i,\\; -1,\\; +i)',
            fullFormulaLatex:
              '|\\psi(\\pi/2)\\rangle = U(\\pi/4)|\\psi(\\pi/4)\\rangle = \\frac{1}{2}[1,\\; -i,\\; -1,\\; +i]^T, \\qquad y(2) = 2^{-2} = 0.2500',
            substitutionStepsLatex: [
              'e^{-i(1)(\\pi/2)} = -i,\\quad e^{-i(2)(\\pi/2)} = -1,\\quad e^{-i(3)(\\pi/2)} = +i',
              '|\\psi(\\pi/2)\\rangle = [0.5,\\; -0.5i,\\; -0.5,\\; +0.5i]^T = |-\\rangle \\otimes |-i\\rangle'
            ],
            arithmeticBreakdown: [
              'Because H = (3/2)I − Z₀ − (1/2)Z₁ has no ZZ interaction, |ψ(π/2)⟩ factors cleanly as |−⟩ ⊗ |−i⟩!',
              'Check: (|0⟩−|1⟩)/√2 ⊗ (|0⟩−i|1⟩)/√2 = [1, −i, −1, +i]ᵀ/2.'
            ],
            outputStateLatex:
              '|\\psi(\\pi/2)\\rangle = [0.5,\\; -0.5i,\\; -0.5,\\; +0.5i]^T, \\quad y(2)=0.2500',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd34-t1-prec', label: '|−⟩ ⊗ |−i⟩', latex: '|-\\rangle\\otimes|-i\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Time Slice t₃ = 3π/4: Conjugate Phase Progression & Decay y(3) = 0.1250',
            gateName: 'U(π/4) → Total t₃ = 3π/4',
            matrixLatex:
              'U(3\\pi/4) = \\text{diag}\\!\\left(1,\\; \\frac{-1-i}{\\sqrt{2}},\\; +i,\\; \\frac{1-i}{\\sqrt{2}}\\right)',
            fullFormulaLatex:
              '|\\psi(3\\pi/4)\\rangle = U(\\pi/4)|\\psi(\\pi/2)\\rangle, \\qquad y(3) = 2^{-3} = 0.1250',
            substitutionStepsLatex: [
              'c_1(3\\pi/4) = 0.5\\left(\\frac{-1-i}{\\sqrt{2}}\\right) = -0.3536 - 0.3536i, \\qquad c_2(3\\pi/4) = +0.5i',
              'c_3(3\\pi/4) = 0.5\\left(\\frac{1-i}{\\sqrt{2}}\\right) = 0.3536 - 0.3536i'
            ],
            arithmeticBreakdown: [
              'e^{-i(3)(3π/4)} = e^{-9iπ/4} = e^{-iπ/4} = (1 − i)/√2.',
              'Exponential coherence envelope shrinks to 1/8 = 0.1250 while unitary norm stays 1.0000.'
            ],
            outputStateLatex:
              '|\\psi(3\\pi/4)\\rangle = [0.5,\\; -0.3536-0.3536i,\\; +0.5i,\\; 0.3536-0.3536i]^T, \\quad y(3)=0.1250',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd34-t1-sep', label: 'y(3) = 0.1250', latex: 'y(3)=0.125', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Time Slice t₄ = π: Exact Product State |+⟩ ⊗ |−⟩ & Thermal Relaxation Check y(4) = 0.0625',
            gateName: 'U(π/4) → Total t₄ = π',
            matrixLatex:
              'U(\\pi) = \\text{diag}(1,\\; -1,\\; +1,\\; -1) = I_2 \\otimes Z',
            fullFormulaLatex:
              '|\\psi(\\pi)\\rangle = U(\\pi/4)|\\psi(3\\pi/4)\\rangle = |+\\rangle\\otimes|-\\rangle, \\qquad y_{\\text{therm}}(4) = 1 - (1 - 0)2^{-4} = 0.9375',
            substitutionStepsLatex: [
              'e^{-i(0)\\pi}=1,\\; e^{-i(1)\\pi}=-1,\\; e^{-i(2)\\pi}=1,\\; e^{-i(3)\\pi}=-1 \\implies |\\psi(\\pi)\\rangle = [0.5,\\; -0.5,\\; 0.5,\\; -0.5]^T',
              'y(4) = 2^{-4} = 0.0625, \\qquad p_{\\text{ground}}(4) = 1 - 0.0625 = 0.9375\\; (\\text{integrating factor solution!})'
            ],
            arithmeticBreakdown: [
              'At t = π, qubit 0 completes one full 2π revolution (back to |+⟩) while qubit 1 completes half a revolution (|+⟩ → |−⟩)!',
              'Integrating-factor solution for dy/dm + (ln 2)y = ln 2 from y(0)=0 reaches 1 − 2⁻⁴ = 0.9375 ground-state population.'
            ],
            outputStateLatex:
              '|\\psi(\\pi)\\rangle = [0.5, -0.5, 0.5, -0.5]^T = |+\\rangle\\otimes|-\\rangle, \\quad y(4)=0.0625',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd34-t1-prec', label: '|ψ(π)⟩ = |+⟩⊗|−⟩', latex: '|+\\rangle\\otimes|-\\rangle', role: 'intermediate' },
              { tokenId: 'd34-t1-if', label: 'p_ground(4) = 0.9375', latex: '1 - 2^{-4} = 0.9375', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '|\\psi(t)\\rangle = \\frac{1}{2}[1, e^{-it}, e^{-2it}, e^{-3it}]^T, \\qquad y(m) = 2^{-m}:\\; 0.5 \\to 0.25 \\to 0.125 \\to 0.0625'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

dt = np.pi / 4
U_step = Operator(np.diag([np.exp(-1j * k * dt) for k in range(4)]))
psi = Statevector([0.5, 0.5, 0.5, 0.5])

for m in range(1, 5):
    psi = psi.evolve(U_step)
    y_decay = np.exp(-np.log(2) * m)
    print(f"Step {m} (t={m}*pi/4): psi={np.round(psi.data, 4)}, y_decay={y_decay:.4f}")`,
        expectedOutput: `Step 1 (t=1*pi/4): psi=[ 0.5   +0.j      0.3536-0.3536j  0.    -0.5j    -0.3536-0.3536j], y_decay=0.5000
Step 2 (t=2*pi/4): psi=[ 0.5+0.j   0. -0.5j -0.5+0.j   0. +0.5j], y_decay=0.2500
Step 3 (t=3*pi/4): psi=[ 0.5   +0.j     -0.3536-0.3536j  0.    +0.5j     0.3536-0.3536j], y_decay=0.1250
Step 4 (t=4*pi/4): psi=[ 0.5+0.j -0.5+0.j  0.5+0.j -0.5+0.j], y_decay=0.0625`
      },
      useCase: {
        title: 'Ramsey Interferometry & Qubit T₁/T₂ Coherence Characterization',
        libraryMapping:
          'Qiskit Experiments (`T1`, `T2Ramsey`) fits measured excited-state populations to first-order ODE solutions p(t) = A e^{-t/T₁} + B and A e^{-t/T₂*} cos(Δω t + φ) + B.',
        algorithmicRole:
          'Separates coherent detuning frequencies Δω (imaginary ODE rate) from irreversible decoherence times T₁, T₂ (real ODE rate) during daily QPU calibration.',
        classicalAnalogy:
          'Identical to RC-circuit exponential discharging and complex phasor rotation in electrical engineering.'
      },
      recap: [
        'Real negative rate dy/dt = −γy produces exponential decay y₀ e^{-γt} (T₁/T₂ decoherence).',
        'Purely imaginary rate dc/dt = −iωc produces norm-preserving phase precession c₀ e^{-iωt}.',
        'The integrating factor μ(t) = e^{γt} solves inhomogeneous thermalization dy/dt + γy = γ p_eq.',
        'A diagonal ladder H = diag(0, 1, 2, 3) evolves |++⟩ cleanly into |−⟩⊗|−i⟩ at t = π/2 and |+⟩⊗|−⟩ at t = π.'
      ],
      visualizationConfig: {
        mode: 'euler-roots',
        defaultTheta: 1.5708,
        defaultPhi: 1.5708,
        defaultRadius: 1,
        caption: 'Purely imaginary first-order ODEs wind amplitudes cleanly around the unit circle in 45° increments.'
      }
    },
    {
      id: 'd34-t2',
      dayNumber: 34,
      topicNumber: 2,
      title: 'Second-Order Linear ODEs & Harmonic Oscillator Solutions',
      subtitle: 'Characteristic equation r² + ω₀² = 0, oscillatory Rabi dynamics α̈ + Ω²α = 0, and quantum harmonic modes',
      definition: {
        intuition:
          'A second-order linear constant-coefficient ODE a y″ + b y′ + c y = 0 is solved by substituting y = e^{rt} to obtain its characteristic quadratic a r² + b r + c = 0. When damping vanishes (b = 0, a, c > 0), roots r = ±iω₀ are purely imaginary—producing undamped harmonic oscillation A cos(ω₀ t) + B sin(ω₀ t), the exact law governing both microwave-driven qubit Rabi oscillations and bosonic cavity harmonic oscillators!',
        formalLatex:
          '\\frac{d^2 y}{dt^2} + \\omega_0^2 y = 0 \\implies r^2 + \\omega_0^2 = 0 \\implies r = \\pm i\\omega_0 \\implies y(t) = A\\cos(\\omega_0 t) + B\\sin(\\omega_0 t)',
        keyTerms: [
          {
            term: 'Characteristic Equation',
            traceId: 'd34-t2-char',
            description: 'Algebraic polynomial ar² + br + c = 0 whose roots classify overdamped (real distinct), critically damped (repeated), or oscillatory (complex conjugate) motion.'
          },
          {
            term: 'Rabi Harmonic Oscillation',
            traceId: 'd34-t2-rabi',
            description: 'Differentiating coupled first-order amplitudes ċ₀ = −iΩ c₁, ċ₁ = −iΩ c₀ decouples into the exact harmonic oscillator c̈₀ + Ω² c₀ = 0!'
          },
          {
            term: 'Full Revival Period T = π/Ω',
            traceId: 'd34-t2-rev',
            description: 'Two-qubit population P(00) = cos⁴(Ωt) inverts completely to |11⟩ at t = π/(2Ω) and revives to |00⟩ at t = π/Ω.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Superconducting transmon qubits are weakly anharmonic quantum LC oscillators, trapped-ion motional bus modes are literal quantum harmonic oscillators, and every resonant single-qubit X/Y gate is an exact half-cycle or quarter-cycle of the second-order Rabi harmonic oscillator equation α̈ + Ω²α = 0.',
        quantumDomains: [
          'Resonant Rabi Oscillations & π / π/2 Gate Calibration',
          'Superconducting Transmon & Microwave Cavity LC Modes',
          'Trapped-Ion Phonon Vibrational Bus Modes',
          'Damped vs. Underdamped Open-System Bloch Dynamics'
        ],
        coreIdentityLatex:
          '\\dot{c}_0 = -i\\Omega c_1,\\; \\dot{c}_1 = -i\\Omega c_0 \\implies \\ddot{c}_0 + \\Omega^2 c_0 = 0, \\qquad \\frac{d^2}{dt^2}\\langle Z_0(t)\\rangle + 4\\Omega^2\\langle Z_0(t)\\rangle = 0'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\ddot{\\alpha} + \\Omega^2\\alpha = 0 \\;(\\alpha(0)=1,\\;\\dot{\\alpha}(0)=0) \\implies \\alpha(t)=\\cos(\\Omega t), \\quad \\beta(t)=-i\\sin(\\Omega t)',
        steps: [
          {
            stepNumber: 1,
            title: 'Decouple First-Order Rabi System into a Second-Order Harmonic Oscillator ODE',
            formulaLatex:
              '\\ddot{c}_0 = -i\\Omega\\dot{c}_1 = -i\\Omega(-i\\Omega c_0) = -\\Omega^2 c_0 \\iff \\ddot{c}_0 + \\Omega^2 c_0 = 0',
            explanation:
              'Two coupled first-order Schrödinger equations combine into one real second-order harmonic oscillator equation.',
            traceIds: ['d34-t2-rabi']
          },
          {
            stepNumber: 2,
            title: 'Solve Characteristic Equation r² + Ω² = 0 and Apply Initial Conditions',
            formulaLatex:
              'r = \\pm i\\Omega \\implies c_0(t) = A\\cos(\\Omega t) + B\\sin(\\Omega t), \\quad c_0(0)=1,\\; \\dot{c}_0(0)=0 \\implies c_0(t)=\\cos(\\Omega t)',
            explanation:
              'Substituting back into c₁ = (i/Ω) ċ₀ immediately yields c₁(t) = −i sin(Ωt).',
            traceIds: ['d34-t2-char', 'd34-t2-rabi']
          },
          {
            stepNumber: 3,
            title: 'Lift to Simultaneous Two-Qubit Resonant Drive H = Ω(X₀ + X₁)',
            formulaLatex:
              '|\\psi(t)\\rangle = e^{-i\\Omega t X_0}|0\\rangle \\otimes e^{-i\\Omega t X_1}|0\\rangle = [\\cos^2(\\Omega t),\\; -i\\cos(\\Omega t)\\sin(\\Omega t),\\; -i\\sin(\\Omega t)\\cos(\\Omega t),\\; -\\sin^2(\\Omega t)]^T',
            explanation:
              'Each qubit oscillates harmonically at frequency Ω, while observable ⟨Z₀(t)⟩ = cos(2Ωt) obeys Z̈ + 4Ω²Z = 0.',
            traceIds: ['d34-t2-rev']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Step Two-Qubit Resonant Rabi Oscillator H = X₀ ⊗ I₂ + I₂ ⊗ X₁ (Ω = 1): Uniform Mix → Inversion −|11⟩ → Full Revival |00⟩',
        scenarioDescription:
          'Starting from |ψ(0)⟩ = |00⟩ under resonant two-qubit drive H = X₀ + X₁ (Ω = 1), we evolve through 4 identical quarter-period unitary layers U(π/4) = R_x(π/2) ⊗ R_x(π/2) at t = π/4, π/2, 3π/4, π. At every layer we verify the exact harmonic solution α(t) = cos t, β(t) = −i sin t solving α̈ + α = 0 and track ⟨Z₀(t)⟩ = cos(2t) solving Z̈ + 4Z = 0 through 0 → −1 → 0 → +1.',
        initialStateLatex:
          '|\\psi(0)\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}, \\qquad \\Omega = 1, \\qquad \\langle Z_0(0)\\rangle = +1',
        taggedValues: [
          {
            id: 'd34-t2-val-omega',
            symbol: 'Ω, Δt',
            latex: '\\Omega = 1.0\\text{ rad/s}, \\qquad \\Delta t = \\frac{\\pi}{4}',
            valueDisplay: 'Ω = 1, Δt = π/4',
            tag: 'User-Defined',
            explanation: 'Resonant Rabi drive frequency and quarter-cycle sampling step.'
          },
          {
            id: 'd34-t2-val-roots',
            symbol: 'r = ±iΩ',
            latex: 'r^2 + 1 = 0 \\implies r = \\pm i, \\qquad r_Z^2 + 4 = 0 \\implies r_Z = \\pm 2i',
            valueDisplay: 'Amplitude ±i, Population ±2i',
            tag: 'Constant',
            explanation: 'Purely imaginary characteristic roots proving undamped harmonic oscillation.'
          },
          {
            id: 'd34-t2-val-z',
            symbol: '⟨Z₀(t)⟩',
            latex: '+1 \\to 0 \\to -1 \\to 0 \\to +1',
            valueDisplay: '+1 → 0 → −1 → 0 → +1',
            tag: 'Formula-Defined',
            explanation: 'Exact harmonic oscillation cos(2t) across one complete Rabi inversion-and-revival cycle.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Step 1 (t₁ = π/4): Quarter-Cycle Equal Superposition [0.5, −0.5i, −0.5i, −0.5]ᵀ, ⟨Z₀⟩ = 0',
            gateName: 'U(π/4) = R_x(π/2) ⊗ R_x(π/2)',
            matrixLatex:
              'U(\\pi/4) = \\frac{1}{2}\\begin{pmatrix} 1 & -i & -i & -1 \\\\ -i & 1 & -1 & -i \\\\ -i & -1 & 1 & -i \\\\ -1 & -i & -i & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi(t_1)\\rangle = [\\cos^2 t_1,\\; -i\\cos t_1\\sin t_1,\\; -i\\sin t_1\\cos t_1,\\; -\\sin^2 t_1]^T, \\qquad \\langle Z_0(t_1)\\rangle = \\cos(2t_1)',
            substitutionStepsLatex: [
              '\\cos(\\pi/4) = \\sin(\\pi/4) = \\frac{1}{\\sqrt{2}} \\implies |\\psi(\\pi/4)\\rangle = [0.5,\\; -0.5i,\\; -0.5i,\\; -0.5]^T',
              '\\langle Z_0(\\pi/4)\\rangle = \\cos(\\pi/2) = 0.0000, \\qquad \\frac{d}{dt}\\langle Z_0\\rangle = -2\\sin(\\pi/2) = -2.0000'
            ],
            arithmeticBreakdown: [
              'All four basis probabilities equal 0.25 at the inflection point ⟨Z₀⟩ = 0 where oscillation speed is maximal (−2 rad/s).'
            ],
            outputStateLatex:
              '|\\psi(\\pi/4)\\rangle = [0.5,\\; -0.5i,\\; -0.5i,\\; -0.5]^T, \\quad \\langle Z_0\\rangle = 0',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd34-t2-rabi', label: 't₁=π/4: ⟨Z₀⟩ = 0', latex: '\\langle Z_0\\rangle=0', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Step 2 (t₂ = π/2): Complete Harmonic Inversion |ψ(π/2)⟩ = −|11⟩, ⟨Z₀⟩ = −1',
            gateName: 'U(π/4) → Total t₂ = π/2',
            matrixLatex:
              'U(\\pi/2) = (-iX)\\otimes(-iX) = -X\\otimes X',
            fullFormulaLatex:
              '|\\psi(\\pi/2)\\rangle = [\\cos^2(\\pi/2),\\; 0,\\; 0,\\; -\\sin^2(\\pi/2)]^T = [0, 0, 0, -1]^T',
            substitutionStepsLatex: [
              '\\cos(\\pi/2) = 0,\\; \\sin(\\pi/2) = 1 \\implies |\\psi(\\pi/2)\\rangle = -|11\\rangle',
              '\\langle Z_0(\\pi/2)\\rangle = \\cos(\\pi) = -1.0000, \\qquad \\frac{d^2}{dt^2}\\langle Z_0\\rangle = -4(-1) = +4.0000'
            ],
            arithmeticBreakdown: [
              'Matches a double π-pulse (X ⊗ X up to global sign −1); restoring acceleration Z̈ = −4Z = +4 pulls population back up!'
            ],
            outputStateLatex:
              '|\\psi(\\pi/2)\\rangle = [0, 0, 0, -1]^T = -|11\\rangle, \\quad \\langle Z_0\\rangle = -1',
            probabilityVerificationLatex:
              '0 + 0 + 0 + |-1|^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd34-t2-rabi', label: 'Rabi Flip −|11⟩', latex: '|\\psi(\\pi/2)\\rangle=-|11\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Step 3 (t₃ = 3π/4): Upward Crossing [0.5, +0.5i, +0.5i, −0.5]ᵀ, ⟨Z₀⟩ = 0',
            gateName: 'U(π/4) → Total t₃ = 3π/4',
            matrixLatex:
              'U(\\pi/4) = R_x(\\pi/2) \\otimes R_x(\\pi/2)',
            fullFormulaLatex:
              '\\cos(3\\pi/4) = -\\frac{1}{\\sqrt{2}},\\; \\sin(3\\pi/4) = +\\frac{1}{\\sqrt{2}} \\implies |\\psi(3\\pi/4)\\rangle = [0.5,\\; +0.5i,\\; +0.5i,\\; -0.5]^T',
            substitutionStepsLatex: [
              '-i\\cos(3\\pi/4)\\sin(3\\pi/4) = -i(-0.5) = +0.5i',
              '\\langle Z_0(3\\pi/4)\\rangle = \\cos(3\\pi/2) = 0.0000, \\qquad \\frac{d}{dt}\\langle Z_0\\rangle = -2\\sin(3\\pi/2) = +2.0000'
            ],
            arithmeticBreakdown: [
              'Opposite sign on ±0.5i amplitudes encodes upward momentum d⟨Z₀⟩/dt = +2.0000 toward |00⟩.'
            ],
            outputStateLatex:
              '|\\psi(3\\pi/4)\\rangle = [0.5,\\; +0.5i,\\; +0.5i,\\; -0.5]^T, \\quad \\langle Z_0\\rangle = 0',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd34-t2-char', label: 'd⟨Z₀⟩/dt = +2.0', latex: '\\dot{Z}_0=+2', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Step 4 (t₄ = π): Exact Full Harmonic Revival |ψ(π)⟩ = +|00⟩, ⟨Z₀⟩ = +1',
            gateName: 'U(π/4) → Total t₄ = π',
            matrixLatex:
              'U(\\pi) = (-I_2)\\otimes(-I_2) = +I_4',
            fullFormulaLatex:
              '\\cos(\\pi) = -1,\\; \\sin(\\pi) = 0 \\implies |\\psi(\\pi)\\rangle = [(-1)^2,\\; 0,\\; 0,\\; 0]^T = |00\\rangle',
            substitutionStepsLatex: [
              '|\\psi(\\pi)\\rangle = [1,\\; 0,\\; 0,\\; 0]^T = |00\\rangle\\; (\\text{two } (-1)\\text{ spinor factors cancel to } +1!)',
              '\\langle Z_0(\\pi)\\rangle = \\cos(2\\pi) = +1.0000, \\qquad \\frac{d^2}{dt^2}\\langle Z_0\\rangle = -4(+1) = -4.0000'
            ],
            arithmeticBreakdown: [
              'Each individual qubit picks up the famous SU(2) spinor phase (−1) after a 2π rotation, so two qubits together pick up (−1)² = +1 — exact revival!'
            ],
            outputStateLatex:
              '|\\psi(\\pi)\\rangle = [1, 0, 0, 0]^T = |00\\rangle, \\quad \\langle Z_0\\rangle = +1',
            probabilityVerificationLatex:
              '1^2 + 0 + 0 + 0 = 1.0000, \\quad F(|\\psi(0)\\rangle, |\\psi(\\pi)\\rangle) = 1.0000',
            traceTokens: [
              { tokenId: 'd34-t2-rev', label: 'Full Revival |00⟩', latex: '|\\psi(\\pi)\\rangle=|00\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '|00\\rangle \\xrightarrow{\\pi/4} [0.5,-0.5i,-0.5i,-0.5]^T \\xrightarrow{\\pi/2} -|11\\rangle \\xrightarrow{3\\pi/4} [0.5,+0.5i,+0.5i,-0.5]^T \\xrightarrow{\\pi} |00\\rangle'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

Rx90 = np.array([[1, -1j], [-1j, 1]], dtype=complex) / np.sqrt(2)
U_step = Operator(np.kron(Rx90, Rx90))
Z0 = Operator(np.diag([1, 1, -1, -1]))

psi = Statevector([1, 0, 0, 0])
for m in range(1, 5):
    psi = psi.evolve(U_step)
    ez = float(np.real(psi.expectation_value(Z0)))
    print(f"Step {m} (t={m}*pi/4): psi={np.round(psi.data, 4)}, <Z0>={ez:+.4f}")`,
        expectedOutput: `Step 1 (t=1*pi/4): psi=[ 0.5+0.j   0. -0.5j  0. -0.5j -0.5+0.j ], <Z0>=+0.0000
Step 2 (t=2*pi/4): psi=[ 0.+0.j  0.+0.j  0.+0.j -1.+0.j], <Z0>=-1.0000
Step 3 (t=3*pi/4): psi=[ 0.5+0.j  0. +0.5j  0. +0.5j -0.5+0.j], <Z0>=+0.0000
Step 4 (t=4*pi/4): psi=[1.+0.j 0.+0.j 0.+0.j 0.+0.j], <Z0>=+1.0000`
      },
      useCase: {
        title: 'Resonant Rabi Calibration & Quantum Harmonic Oscillator Cavity Control',
        libraryMapping:
          'Qiskit Experiments (`Rabi`) sweeps drive pulse amplitude/duration and fits P(|1⟩) = sin²(Ωt) = (1 − cos(2Ωt))/2 to calibrate exact π and π/2 microwave gates.',
        algorithmicRole:
          'Determining the exact oscillation frequency Ω from the second-order ODE solution sets every single-qubit gate duration on superconducting and ion-trap hardware.',
        classicalAnalogy:
          'Identical to a frictionless mass-on-a-spring or LC resonant tank circuit obeying ẍ + ω₀² x = 0.'
      },
      recap: [
        'Characteristic equation r² + ω₀² = 0 gives purely imaginary roots r = ±iω₀ and harmonic solutions A cos(ω₀ t) + B sin(ω₀ t).',
        'Coupled first-order Rabi amplitudes decouple into the exact harmonic oscillator α̈ + Ω²α = 0.',
        'Observable ⟨Z₀(t)⟩ = cos(2Ωt) oscillates at twice the amplitude frequency (Z̈ + 4Ω²Z = 0).',
        'Two-qubit resonant Rabi drive achieves full inversion −|11⟩ at t = π/2 and full revival +|00⟩ at t = π.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: 4.7124,
        defaultRadius: 1,
        caption: 'Rabi harmonic motion sweeps the Bloch vector meridionally around the X-axis: |0⟩ → |−i⟩ → |1⟩ → |+i⟩ → |0⟩.'
      }
    },
    {
      id: 'd34-t3',
      dayNumber: 34,
      topicNumber: 3,
      title: 'Linear Systems of ODEs & Matrix Exponential Solutions (dx/dt = Ax)',
      subtitle: 'Coupled vector ODEs solved via x(t) = e^{At}x(0) = P e^{Dt} P⁻¹ and the 4×4 XY-exchange iSWAP propagator',
      definition: {
        intuition:
          'A coupled system of n linear first-order ODEs dx/dt = Ax has the universal closed-form solution x(t) = e^{At}x(0), where the matrix exponential e^{At} = ∑ (At)^k/k! is computed cleanly by diagonalizing A = P D P⁻¹ so e^{At} = P e^{Dt} P⁻¹. When A = −iH is skew-Hermitian, e^{At} is automatically unitary, generating continuous entangling gate families like √iSWAP and iSWAP!',
        formalLatex:
          '\\frac{d\\mathbf{x}}{dt} = A\\mathbf{x}, \\qquad \\mathbf{x}(t) = e^{At}\\mathbf{x}(0) = P\\,\\text{diag}(e^{\\lambda_1 t},\\dots,e^{\\lambda_n t})\\,P^{-1}\\mathbf{x}(0)',
        keyTerms: [
          {
            term: 'Matrix Exponential e^{At}',
            traceId: 'd34-t3-exp',
            description: 'Unique fundamental propagator satisfying d/dt(e^{At}) = A e^{At} and e^{A·0} = I; satisfies semigroup law e^{A(t+s)} = e^{At}e^{As}.'
          },
          {
            term: 'Spectral Decoupling P e^{Dt} P⁻¹',
            traceId: 'd34-t3-spec',
            description: 'Transforming into A’s eigenbasis decouples n intertwined ODEs into n trivial scalar exponentials e^{λ_k t}.'
          },
          {
            term: 'XY-Exchange iSWAP Family',
            traceId: 'd34-t3-xy',
            description: 'Coupled superconducting exchange generator A = −i(X₀X₁ + Y₀Y₁)/2 yields e^{At} mixing |01⟩ and |10⟩ via cos(t) and −i sin(t).'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Every multi-qubit native entangling gate on real hardware is literally the matrix exponential e^{At} of a coupled linear ODE system: Google Sycamore’s native √iSWAP and iSWAP gates are e^{-iH_XY t} at t = π/4 and t = π/2, while trapped-ion Mølmer–Sørensen gates are e^{-iθ X₀X₁}.',
        quantumDomains: [
          'Native Superconducting √iSWAP & iSWAP Entangling Gates',
          'Excitation Transport in Coupled Qubit Arrays',
          'Spectral Matrix-Exponential Circuit Simulation',
          'Continuous-Time Quantum Walks on Graphs'
        ],
        coreIdentityLatex:
          'A = -iH_{\\text{XY}} = -i\\begin{pmatrix}0&0&0&0\\\\0&0&1&0\\\\0&1&0&0\\\\0&0&0&0\\end{pmatrix} \\implies e^{At} = \\begin{pmatrix}1&0&0&0\\\\0&\\cos t&-i\\sin t&0\\\\0&-i\\sin t&\\cos t&0\\\\0&0&0&1\\end{pmatrix}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\frac{d|\\psi\\rangle}{dt} = -i H_{\\text{XY}}|\\psi\\rangle \\implies |\\psi(t)\\rangle = e^{-i H_{\\text{XY}} t}|\\psi(0)\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Diagonalize the 4×4 Generator A = −i H_XY',
            formulaLatex:
              '\\text{spec}(H_{\\text{XY}}) = \\{0,\\; +1,\\; -1,\\; 0\\}, \\quad |\\Psi^{\\pm}\\rangle = \\frac{|01\\rangle \\pm |10\\rangle}{\\sqrt{2}}',
            explanation:
              'States |00⟩ and |11⟩ sit in the 0-eigenvalue kernel, while symmetric/antisymmetric Bell states |Ψ±⟩ pick up eigenvalues ±1.',
            traceIds: ['d34-t3-spec']
          },
          {
            stepNumber: 2,
            title: 'Exponentiate Eigenvalues and Transform Back to Computational Basis',
            formulaLatex:
              'e^{-it}|\\Psi^+\\rangle\\langle\\Psi^+| + e^{+it}|\\Psi^-\\rangle\\langle\\Psi^-| = \\begin{pmatrix} \\cos t & -i\\sin t \\\\ -i\\sin t & \\cos t \\end{pmatrix}_{\\{|01\\rangle,|10\\rangle\\}}',
            explanation:
              'Using (e^{-it}+e^{it})/2 = cos t and (e^{-it}−e^{it})/2 = −i sin t builds the exact 4×4 propagator e^{At}.',
            traceIds: ['d34-t3-exp', 'd34-t3-xy']
          },
          {
            stepNumber: 3,
            title: 'Propagate Initial State |ψ(0)⟩ = 0.6|00⟩ + 0.8|01⟩ Across 4 Steps of Δt = π/4',
            formulaLatex:
              '|\\psi(t)\\rangle = [0.6,\\; 0.8\\cos t,\\; -0.8i\\sin t,\\; 0]^T',
            explanation:
              'Amplitude 0.6 on |00⟩ stays frozen while the 0.8 excitation coherently oscillates between |01⟩ and |10⟩!',
            traceIds: ['d34-t3-xy']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Step Matrix Exponential Propagator e^{-i H_XY t} on |ψ(0)⟩ = 0.6|00⟩ + 0.8|01⟩ (√iSWAP → iSWAP → Revival with π Phase)',
        scenarioDescription:
          'Starting from |ψ(0)⟩ = [0.6, 0.8, 0, 0]ᵀ, we solve d|ψ⟩/dt = A|ψ⟩ with skew-Hermitian XY generator A = −i(X₀X₁ + Y₀Y₁)/2 across 4 sequential matrix-exponential steps U(π/4) = e^{Aπ/4} (exact √iSWAP!) at t = π/4, π/2, 3π/4, π—watching excitation coherently split, swap completely to −0.8i|10⟩, and return as −0.8|01⟩.',
        initialStateLatex:
          '|\\psi(0)\\rangle = \\begin{pmatrix} 0.6 \\\\ 0.8 \\\\ 0 \\\\ 0 \\end{pmatrix}, \\qquad A = -i\\begin{pmatrix}0&0&0&0\\\\0&0&1&0\\\\0&1&0&0\\\\0&0&0&0\\end{pmatrix}',
        taggedValues: [
          {
            id: 'd34-t3-val-init',
            symbol: '|ψ(0)⟩',
            latex: '|\\psi(0)\\rangle = 0.6|00\\rangle + 0.8|01\\rangle \\quad (0.36 + 0.64 = 1)',
            valueDisplay: '[0.6, 0.8, 0, 0]ᵀ',
            tag: 'User-Defined',
            explanation: 'Superposition of an invariant 0-excitation component |00⟩ and a mobile 1-excitation component |01⟩.'
          },
          {
            id: 'd34-t3-val-eigs',
            symbol: 'λ(A)',
            latex: '\\text{spec}(A) = \\{0,\\; -i,\\; +i,\\; 0\\}',
            valueDisplay: '{0, −i, +i, 0}',
            tag: 'Constant',
            explanation: 'Purely imaginary eigenvalues of skew-Hermitian A = −iH_XY guaranteeing norm preservation.'
          },
          {
            id: 'd34-t3-val-p10',
            symbol: 'P(10)',
            latex: '0 \\to 0.3200 \\to 0.6400 \\to 0.3200 \\to 0',
            valueDisplay: '0 → 0.32 → 0.64 → 0.32 → 0',
            tag: 'Formula-Defined',
            explanation: 'Probability 0.64 sin²(t) of finding the single excitation transferred onto qubit 0.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Step 1 (t₁ = π/4, √iSWAP): Excitation Splits 50/50 Across |01⟩ and |10⟩',
            gateName: 'e^{Aπ/4} = √iSWAP',
            matrixLatex:
              'e^{A\\pi/4} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & \\frac{1}{\\sqrt{2}} & -\\frac{i}{\\sqrt{2}} & 0 \\\\ 0 & -\\frac{i}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi(\\pi/4)\\rangle = e^{A\\pi/4}|\\psi(0)\\rangle = [0.6,\\; 0.8\\cos(\\pi/4),\\; -0.8i\\sin(\\pi/4),\\; 0]^T',
            substitutionStepsLatex: [
              '0.8\\left(\\frac{1}{\\sqrt{2}}\\right) = 0.4\\sqrt{2} = 0.5657',
              '|\\psi(\\pi/4)\\rangle = [0.6000,\\; 0.5657,\\; -0.5657i,\\; 0]^T, \\qquad P(10) = 0.3200'
            ],
            arithmeticBreakdown: [
              'Check norm: 0.36 + 0.32 + 0.32 + 0 = 1.0000.',
              'Single √iSWAP gate entangles the two qubits (reduced ρ_A becomes mixed!).'
            ],
            outputStateLatex:
              '|\\psi(\\pi/4)\\rangle = [0.6, 0.5657, -0.5657i, 0]^T',
            probabilityVerificationLatex:
              '0.36 + 0.32 + 0.32 = 1.0000',
            traceTokens: [
              { tokenId: 'd34-t3-xy', label: '√iSWAP: P(10)=0.32', latex: 'P(10)=0.32', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Step 2 (t₂ = π/2, Full iSWAP): Complete Excitation Transfer |01⟩ → −i|10⟩',
            gateName: 'e^{Aπ/4} → Total e^{Aπ/2} = iSWAP',
            matrixLatex:
              'e^{A\\pi/2} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & -i & 0 \\\\ 0 & -i & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi(\\pi/2)\\rangle = e^{A\\pi/4}|\\psi(\\pi/4)\\rangle = [0.6,\\; 0.8\\cos(\\pi/2),\\; -0.8i\\sin(\\pi/2),\\; 0]^T',
            substitutionStepsLatex: [
              '\\psi_{01}(\\pi/2) = 0.8(0) = 0, \\qquad \\psi_{10}(\\pi/2) = -0.8i(1) = -0.8i',
              '|\\psi(\\pi/2)\\rangle = [0.6,\\; 0,\\; -0.8i,\\; 0]^T = (0.6|0\\rangle - 0.8i|1\\rangle)\\otimes|0\\rangle'
            ],
            arithmeticBreakdown: [
              '100% of the excitation amplitude (0.8) has moved from qubit 1 to qubit 0 with exact phase −i, disentangling back to a product state!'
            ],
            outputStateLatex:
              '|\\psi(\\pi/2)\\rangle = [0.6, 0, -0.8i, 0]^T, \\quad P(10) = 0.6400',
            probabilityVerificationLatex:
              '0.36 + 0 + 0.64 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd34-t3-exp', label: 'iSWAP: P(10)=0.64', latex: 'e^{A\\pi/2}=\\text{iSWAP}', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Step 3 (t₃ = 3π/4): Reverse Split With Negative Cosine Sign [0.6, −0.5657, −0.5657i, 0]ᵀ',
            gateName: 'e^{Aπ/4} → Total t₃ = 3π/4',
            matrixLatex:
              'e^{A(3\\pi/4)} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -\\frac{1}{\\sqrt{2}} & -\\frac{i}{\\sqrt{2}} & 0 \\\\ 0 & -\\frac{i}{\\sqrt{2}} & -\\frac{1}{\\sqrt{2}} & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi(3\\pi/4)\\rangle = [0.6,\\; 0.8\\cos(3\\pi/4),\\; -0.8i\\sin(3\\pi/4),\\; 0]^T',
            substitutionStepsLatex: [
              '0.8(-1/\\sqrt{2}) = -0.5657, \\qquad -0.8i(+1/\\sqrt{2}) = -0.5657i',
              '|\\psi(3\\pi/4)\\rangle = [0.6000,\\; -0.5657,\\; -0.5657i,\\; 0]^T'
            ],
            arithmeticBreakdown: [
              'Semigroup property e^{Aπ/4} e^{Aπ/2} = e^{A(3π/4)} verified entry-by-entry: (−i/√2)(−0.8i) = −0.8/√2 = −0.5657!'
            ],
            outputStateLatex:
              '|\\psi(3\\pi/4)\\rangle = [0.6, -0.5657, -0.5657i, 0]^T',
            probabilityVerificationLatex:
              '0.36 + 0.32 + 0.32 = 1.0000',
            traceTokens: [
              { tokenId: 'd34-t3-spec', label: 'Semigroup e^{A(3π/4)}', latex: 'e^{A\\pi/4}e^{A\\pi/2}=e^{3A\\pi/4}', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Step 4 (t₄ = π): Excitation Returns to |01⟩ With Exact Relative Phase Flip |0⟩⊗(0.6|0⟩−0.8|1⟩)',
            gateName: 'e^{Aπ/4} → Total e^{Aπ} = diag(1, −1, −1, 1)',
            matrixLatex:
              'e^{A\\pi} = \\text{diag}(1,\\; -1,\\; -1,\\; 1) = Z_0 Z_1',
            fullFormulaLatex:
              '|\\psi(\\pi)\\rangle = [0.6,\\; 0.8\\cos(\\pi),\\; -0.8i\\sin(\\pi),\\; 0]^T = [0.6,\\; -0.8,\\; 0,\\; 0]^T',
            substitutionStepsLatex: [
              '|\\psi(\\pi)\\rangle = 0.6|00\\rangle - 0.8|01\\rangle = |0\\rangle\\otimes(0.6|0\\rangle - 0.8|1\\rangle)',
              '\\text{Check } e^{A\\pi} = (\\text{iSWAP})^2 = \\text{diag}(1, -1, -1, 1) = Z_0 Z_1!'
            ],
            arithmeticBreakdown: [
              'Running the XY coupling for time t = π produces a pure Z₀Z₁ phase gate, flipping the relative phase between |00⟩ and |01⟩ from + to −!'
            ],
            outputStateLatex:
              '|\\psi(\\pi)\\rangle = [0.6, -0.8, 0, 0]^T, \\quad (\\text{iSWAP})^2 = Z_0 Z_1',
            probabilityVerificationLatex:
              '0.36 + 0.64 = 1.0000',
            traceTokens: [
              { tokenId: 'd34-t3-exp', label: 'e^{Aπ} = Z₀Z₁', latex: 'e^{A\\pi}=Z_0 Z_1', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '|\\psi(t)\\rangle = [0.6,\\; 0.8\\cos t,\\; -0.8i\\sin t,\\; 0]^T, \\qquad e^{A\\pi/4}=\\sqrt{\\text{iSWAP}},\\; e^{A\\pi/2}=\\text{iSWAP},\\; e^{A\\pi}=Z_0Z_1'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) & SciPy (linalg.expm)',
        code: `import numpy as np
from scipy.linalg import expm
from qiskit.quantum_info import Statevector, Operator

H_xy = np.array([[0,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,0]], dtype=complex)
A = -1j * H_xy
U_step = Operator(expm(A * (np.pi / 4)))

psi = Statevector([0.6, 0.8, 0.0, 0.0])
for m in range(1, 5):
    psi = psi.evolve(U_step)
    print(f"Step {m} (t={m}*pi/4): psi={np.round(psi.data, 4)}, P(10)={psi.probabilities()[2]:.4f}")`,
        expectedOutput: `Step 1 (t=1*pi/4): psi=[0.6   +0.j     0.5657+0.j     0.    -0.5657j 0.    +0.j    ], P(10)=0.3200
Step 2 (t=2*pi/4): psi=[0.6+0.j  0. +0.j  0. -0.8j 0. +0.j ], P(10)=0.6400
Step 3 (t=3*pi/4): psi=[ 0.6   +0.j     -0.5657+0.j      0.    -0.5657j  0.    +0.j    ], P(10)=0.3200
Step 4 (t=4*pi/4): psi=[ 0.6+0.j -0.8+0.j  0. +0.j  0. +0.j ], P(10)=0.0000`
      },
      useCase: {
        title: 'Native Superconducting √iSWAP / fSim Gates & Quantum State Transfer',
        libraryMapping:
          'Qiskit’s `iSwapGate`, `XXPlusYYGate`, and `scipy.linalg.expm(-1j * H * t)` construct continuous two-qubit exchange propagators directly from the linear ODE dx/dt = −iH x.',
        algorithmicRole:
          'Conserves total excitation number (Hamming weight), making XY-family matrix exponentials ideal for fermionic quantum chemistry and particle-conserving VQE ansätze.',
        classicalAnalogy:
          'Identical to solving coupled multi-DOF spring-mass or state-space control systems ẋ = Ax via the state-transition matrix Φ(t) = e^{At}.'
      },
      recap: [
        'Every linear ODE system dx/dt = Ax is solved uniquely by the matrix exponential x(t) = e^{At}x(0).',
        'Diagonalizing A = P D P⁻¹ computes e^{At} = P e^{Dt} P⁻¹ cleanly.',
        'Skew-Hermitian A = −iH (H = H†) guarantees e^{At} is unitary for all t ∈ ℝ.',
        'For H_XY = (X₀X₁ + Y₀Y₁)/2, e^{-iH_XY t} generates √iSWAP (π/4), iSWAP (π/2), and Z₀Z₁ (π).'
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 0.7854,
        defaultPhi: 1.5708,
        defaultRadius: 0.8,
        caption: 'Excitation amplitude 0.8 circulates smoothly between |01⟩ (real axis) and |10⟩ (imaginary axis) under e^{-iH_XY t}.'
      }
    },
    {
      id: 'd34-t4',
      dayNumber: 34,
      topicNumber: 4,
      title: 'Time-Dependent Schrödinger Equation (iℏ d|ψ⟩/dt = H|ψ⟩)',
      subtitle: 'Fundamental unitary time-evolution postulate |ψ(t)⟩ = e^{-iHt/ℏ}|ψ(0)⟩, probability conservation, and energy invariance',
      definition: {
        intuition:
          'The Time-Dependent Schrödinger Equation iℏ d|ψ(t)⟩/dt = H|ψ(t)⟩ is the fundamental dynamical law of closed quantum computers. Because the Hamiltonian H is Hermitian (H = H†), its time-evolution operator U(t) = e^{-iHt/ℏ} is strictly unitary—automatically guaranteeing two conservation laws for all time: total Born probability ⟨ψ(t)|ψ(t)⟩ = 1 and expected energy ⟨ψ(t)|H|ψ(t)⟩ = const!',
        formalLatex:
          'i\\hbar\\frac{d|\\psi(t)\\rangle}{dt} = H|\\psi(t)\\rangle \\implies |\\psi(t)\\rangle = e^{-iHt/\\hbar}|\\psi(0)\\rangle = \\sum_n c_n(0)\\,e^{-iE_n t/\\hbar}|E_n\\rangle',
        keyTerms: [
          {
            term: 'Unitary Propagator U(t) = e^{-iHt/ℏ}',
            traceId: 'd34-t4-prop',
            description: 'Time-evolution operator generated by Hermitian H; satisfies U†(t)U(t) = I and Schrödinger’s operator ODE iℏ dU/dt = HU.'
          },
          {
            term: 'Probability Conservation',
            traceId: 'd34-t4-norm',
            description: 'd/dt ⟨ψ|ψ⟩ = (i/ℏ)⟨ψ|(H† − H)|ψ⟩ = 0 because H = H†—probabilities always sum to 1.'
          },
          {
            term: 'Energy Conservation ⟨H⟩',
            traceId: 'd34-t4-en',
            description: 'For time-independent H, [H, U(t)] = 0 implies ⟨ψ(t)|H|ψ(t)⟩ = ⟨ψ(0)|H|ψ(0)⟩ identically at every instant t!'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Every quantum circuit is a programmable, piecewise-constant solution to the Time-Dependent Schrödinger Equation: gate pulses implement specific Hamiltonians H(t) for calibrated durations, while quantum simulation algorithms (Trotter, QSP, QSVT) approximate e^{-iHt} for molecules and materials that classical supercomputers cannot integrate.',
        quantumDomains: [
          'Quantum Circuit Compilation as Piecewise Schrödinger Evolution',
          'Digital Quantum Simulation of Chemistry & Spin Chains',
          'Adiabatic Quantum Computing & Quantum Annealing',
          'Heisenberg Spin-Exchange Gates (SWAP^α)'
        ],
        coreIdentityLatex:
          'H = \\text{SWAP} = \\frac{1}{2}(I + X_0X_1 + Y_0Y_1 + Z_0Z_1) \\; (H^2 = I_4) \\implies e^{-iHt} = \\cos(t)I_4 - i\\sin(t)\\,\\text{SWAP}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'i\\frac{d|\\psi\\rangle}{dt} = H|\\psi\\rangle\\; (\\hbar=1) \\implies |\\psi(t)\\rangle = (\\cos t\\,I_4 - i\\sin t\\,\\text{SWAP})|\\psi(0)\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Decompose |ψ(0)⟩ into Energy Eigenstates of H = SWAP',
            formulaLatex:
              'H|00\\rangle = +1|00\\rangle, \\quad H|\\Psi^+\\rangle = +1|\\Psi^+\\rangle, \\quad H|\\Psi^-\\rangle = -1|\\Psi^-\\rangle, \\quad H|11\\rangle = +1|11\\rangle',
            explanation:
              'Three triplet eigenstates have E = +1 and the singlet |Ψ⁻⟩ has E = −1; because H² = I₄, e^{-iHt} simplifies to cos(t)I − i sin(t)H!',
            traceIds: ['d34-t4-prop']
          },
          {
            stepNumber: 2,
            title: 'Prove Exact Probability and Energy Conservation From H = H†',
            formulaLatex:
              '\\frac{d}{dt}\\langle\\psi|\\psi\\rangle = \\frac{i}{\\hbar}\\langle\\psi|(H^\\dagger - H)|\\psi\\rangle = 0, \\qquad \\frac{d}{dt}\\langle\\psi|H|\\psi\\rangle = \\frac{i}{\\hbar}\\langle\\psi|[H, H]|\\psi\\rangle = 0',
            explanation:
              'Both conservation laws follow in one line from Hermiticity H = H† and trivial self-commutation [H, H] = 0.',
            traceIds: ['d34-t4-norm', 'd34-t4-en']
          },
          {
            stepNumber: 3,
            title: 'Evolve |ψ(0)⟩ = |0⟩ ⊗ |+⟩ Across 4 Equal Time Steps Δt = π/4',
            formulaLatex:
              '|\\psi(t)\\rangle = \\frac{1}{\\sqrt{2}}\\left[e^{-it},\\; \\cos t,\\; -i\\sin t,\\; 0\\right]^T, \\qquad \\langle\\psi(t)|H|\\psi(t)\\rangle = +0.5000\\; \\forall t',
            explanation:
              'At t = π/2, Heisenberg exchange transfers the entire |+⟩ superposition cleanly from qubit 1 to qubit 0!',
            traceIds: ['d34-t4-prop', 'd34-t4-en']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Step Schrödinger Evolution Under Heisenberg Exchange H = SWAP (ℏ = 1): Superposition Teleportation & Exact Energy Conservation',
        scenarioDescription:
          'Starting from |ψ(0)⟩ = |0⟩ ⊗ |+⟩ = [1/√2, 1/√2, 0, 0]ᵀ under Heisenberg exchange Hamiltonian H = SWAP = ½(I + X₀X₁ + Y₀Y₁ + Z₀Z₁) (ℏ = 1), we integrate i d|ψ⟩/dt = H|ψ⟩ across 4 unitary time steps Δt = π/4 (t = π/4, π/2, 3π/4, π). At every step we verify exact complex state amplitudes, unit norm 1.0000, and conserved energy ⟨H⟩ = +0.5000—watching |0⟩⊗|+⟩ swap cleanly into −i|+⟩⊗|0⟩ at t = π/2 and revive to −|0⟩⊗|+⟩ at t = π.',
        initialStateLatex:
          '|\\psi(0)\\rangle = |0\\rangle\\otimes|+\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\\\ 0 \\end{pmatrix}, \\qquad \\langle\\psi(0)|H|\\psi(0)\\rangle = +0.5000',
        taggedValues: [
          {
            id: 'd34-t4-val-dt',
            symbol: 'Δt, ℏ',
            latex: '\\Delta t = \\frac{\\pi}{4}, \\qquad \\hbar = 1\\; (\\text{natural units})',
            valueDisplay: 'Δt = π/4, ℏ = 1',
            tag: 'User-Defined',
            explanation: 'Schrödinger integration step size in natural quantum units.'
          },
          {
            id: 'd34-t4-val-h',
            symbol: 'H = SWAP',
            latex: 'H = \\begin{pmatrix} 1&0&0&0 \\\\ 0&0&1&0 \\\\ 0&1&0&0 \\\\ 0&0&0&1 \\end{pmatrix}, \\qquad \\text{spec}(H) = \\{+1, +1, +1, -1\\}',
            valueDisplay: 'Heisenberg SWAP Hamiltonian',
            tag: 'Constant',
            explanation: 'Hermitian involution (H = H†, H² = I₄) generating the exact √SWAP and SWAP gate family.'
          },
          {
            id: 'd34-t4-val-en',
            symbol: '⟨H⟩(t)',
            latex: '\\langle\\psi(t)|H|\\psi(t)\\rangle = +0.5000\\; (\\text{invariant across all 4 steps!})',
            valueDisplay: '+0.5000 conserved identically',
            tag: 'Formula-Defined',
            explanation: 'Exact expectation value ½(+1) + ¼(+1) + ¼(−1) = +0.5000 conserved by Schrödinger evolution.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Time t₁ = π/4 (√SWAP-like): Entangled State [0.5−0.5i, 0.5, −0.5i, 0]ᵀ, ⟨H⟩ = +0.5000',
            gateName: 'U(π/4) = exp(−iHπ/4)',
            matrixLatex:
              'U(\\pi/4) = \\begin{pmatrix} e^{-i\\pi/4} & 0 & 0 & 0 \\\\ 0 & \\frac{1}{\\sqrt{2}} & -\\frac{i}{\\sqrt{2}} & 0 \\\\ 0 & -\\frac{i}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} & 0 \\\\ 0 & 0 & 0 & e^{-i\\pi/4} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi(\\pi/4)\\rangle = U(\\pi/4)|\\psi(0)\\rangle = \\frac{1}{\\sqrt{2}}[e^{-i\\pi/4},\\; \\cos(\\pi/4),\\; -i\\sin(\\pi/4),\\; 0]^T',
            substitutionStepsLatex: [
              '\\frac{1}{\\sqrt{2}}e^{-i\\pi/4} = 0.5 - 0.5i, \\qquad \\frac{1}{\\sqrt{2}}\\cos(\\pi/4) = 0.5, \\qquad -\\frac{i}{\\sqrt{2}}\\sin(\\pi/4) = -0.5i',
              '|\\psi(\\pi/4)\\rangle = [0.5 - 0.5i,\\; 0.5,\\; -0.5i,\\; 0]^T, \\qquad \\langle H\\rangle = |0.5-0.5i|^2 + 2\\,\\text{Re}((0.5)(-0.5i)^*) = 0.5000'
            ],
            arithmeticBreakdown: [
              'Direct check of ⟨H⟩: |ψ₀₀|² + ψ₀₁*ψ₁₀ + ψ₁₀*ψ₀₁ + |ψ₁₁|² = 0.50 + 0.5(−0.5i) + (0.5i)(0.5) + 0 = 0.5000 exactly!',
              'Norm: 0.50 + 0.25 + 0.25 + 0 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi(\\pi/4)\\rangle = [0.5-0.5i,\\; 0.5,\\; -0.5i,\\; 0]^T, \\quad \\langle H\\rangle = +0.5000',
            probabilityVerificationLatex:
              '0.50 + 0.25 + 0.25 = 1.0000, \\quad \\langle H\\rangle = +0.5000',
            traceTokens: [
              { tokenId: 'd34-t4-prop', label: 'U(π/4) Entangles', latex: 'U(\\pi/4)', role: 'intermediate' },
              { tokenId: 'd34-t4-en', label: '⟨H⟩ = +0.5000', latex: '\\langle H\\rangle=+0.5', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Time t₂ = π/2: Exact Superposition Swap |0⟩⊗|+⟩ → −i|+⟩⊗|0⟩, ⟨H⟩ = +0.5000',
            gateName: 'U(π/4) → Total U(π/2) = −i SWAP',
            matrixLatex:
              'U(\\pi/2) = -i\\,\\text{SWAP} = \\begin{pmatrix} -i&0&0&0 \\\\ 0&0&-i&0 \\\\ 0&-i&0&0 \\\\ 0&0&0&-i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi(\\pi/2)\\rangle = \\frac{1}{\\sqrt{2}}[-i,\\; 0,\\; -i,\\; 0]^T = -i|+\\rangle\\otimes|0\\rangle',
            substitutionStepsLatex: [
              '|\\psi(\\pi/2)\\rangle = [-0.7071i,\\; 0,\\; -0.7071i,\\; 0]^T',
              '\\langle\\psi(\\pi/2)|H|\\psi(\\pi/2)\\rangle = |-0.7071i|^2 + 0 = 0.5000'
            ],
            arithmeticBreakdown: [
              'Heisenberg exchange completely transferred |+⟩ from qubit 1 onto qubit 0 (up to global phase −i), demonstrating how silicon spin qubits execute SWAP gates!'
            ],
            outputStateLatex:
              '|\\psi(\\pi/2)\\rangle = -i|+\\rangle\\otimes|0\\rangle, \\quad \\langle H\\rangle = +0.5000',
            probabilityVerificationLatex:
              '0.50 + 0 + 0.50 + 0 = 1.0000, \\quad \\langle H\\rangle = +0.5000',
            traceTokens: [
              { tokenId: 'd34-t4-prop', label: '−i|+⟩⊗|0⟩ Swap', latex: '-i|+\\rangle\\otimes|0\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Time t₃ = 3π/4: Re-Entangling Return Path [−0.5−0.5i, −0.5, −0.5i, 0]ᵀ, ⟨H⟩ = +0.5000',
            gateName: 'U(π/4) → Total t₃ = 3π/4',
            matrixLatex:
              'U(3\\pi/4) = \\begin{pmatrix} e^{-3i\\pi/4}&0&0&0 \\\\ 0&-\\frac{1}{\\sqrt{2}}&-\\frac{i}{\\sqrt{2}}&0 \\\\ 0&-\\frac{i}{\\sqrt{2}}&-\\frac{1}{\\sqrt{2}}&0 \\\\ 0&0&0&e^{-3i\\pi/4} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi(3\\pi/4)\\rangle = \\frac{1}{\\sqrt{2}}[e^{-3i\\pi/4},\\; -\\frac{1}{\\sqrt{2}},\\; -\\frac{i}{\\sqrt{2}},\\; 0]^T',
            substitutionStepsLatex: [
              '\\frac{1}{\\sqrt{2}}e^{-3i\\pi/4} = -0.5 - 0.5i \\implies |\\psi(3\\pi/4)\\rangle = [-0.5 - 0.5i,\\; -0.5,\\; -0.5i,\\; 0]^T',
              '\\langle H\\rangle = |-0.5-0.5i|^2 + 2\\,\\text{Re}((-0.5)(+0.5i)) = 0.5000 + 0 = +0.5000'
            ],
            arithmeticBreakdown: [
              'Norm remains 0.50 + 0.25 + 0.25 = 1.0000 and energy remains +0.5000 identically.'
            ],
            outputStateLatex:
              '|\\psi(3\\pi/4)\\rangle = [-0.5-0.5i,\\; -0.5,\\; -0.5i,\\; 0]^T, \\quad \\langle H\\rangle = +0.5000',
            probabilityVerificationLatex:
              '0.50 + 0.25 + 0.25 = 1.0000, \\quad \\langle H\\rangle = +0.5000',
            traceTokens: [
              { tokenId: 'd34-t4-norm', label: 'Norm = 1.0000', latex: '\\langle\\psi|\\psi\\rangle=1', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Time t₄ = π: Full Periodic Revival −|0⟩⊗|+⟩ With Exact Energy Conservation ⟨H⟩ = +0.5000',
            gateName: 'U(π/4) → Total U(π) = −I₄',
            matrixLatex:
              'U(\\pi) = \\cos(\\pi)I_4 - i\\sin(\\pi)\\text{SWAP} = -I_4',
            fullFormulaLatex:
              '|\\psi(\\pi)\\rangle = -I_4|\\psi(0)\\rangle = \\left[-\\frac{1}{\\sqrt{2}},\\; -\\frac{1}{\\sqrt{2}},\\; 0,\\; 0\\right]^T = -|0\\rangle\\otimes|+\\rangle',
            substitutionStepsLatex: [
              'e^{-i(+1)\\pi} = -1,\\quad e^{-i(-1)\\pi} = -1 \\implies \\text{ALL 4 eigenstates acquire exact phase } -1!',
              '|\\psi(\\pi)\\rangle = [-0.7071,\\; -0.7071,\\; 0,\\; 0]^T, \\qquad \\langle H\\rangle = +0.5000'
            ],
            arithmeticBreakdown: [
              'Because all eigenvalues of H are odd integers (±1), U(π) = −I₄ restores the physical state |0⟩⊗|+⟩ with 100% fidelity!'
            ],
            outputStateLatex:
              '|\\psi(\\pi)\\rangle = -|0\\rangle\\otimes|+\\rangle, \\quad \\langle\\psi|\\psi\\rangle = 1.0000, \\quad \\langle H\\rangle = +0.5000',
            probabilityVerificationLatex:
              '0.50 + 0.50 = 1.0000, \\quad |\\langle\\psi(0)|\\psi(\\pi)\\rangle|^2 = 1.0000',
            traceTokens: [
              { tokenId: 'd34-t4-norm', label: 'Fidelity = 1.0000', latex: '|\\langle\\psi(0)|\\psi(\\pi)\\rangle|^2=1', role: 'intermediate' },
              { tokenId: 'd34-t4-en', label: 'Conserved ⟨H⟩=+0.5', latex: '\\langle H\\rangle=+0.5000', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '|0+\\rangle \\xrightarrow{\\pi/4} [0.5-0.5i,0.5,-0.5i,0]^T \\xrightarrow{\\pi/2} -i|+0\\rangle \\xrightarrow{3\\pi/4} [-0.5-0.5i,-0.5,-0.5i,0]^T \\xrightarrow{\\pi} -|0+\\rangle,\\; \\langle H\\rangle\\equiv 0.5'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) & SciPy (linalg.expm)',
        code: `import numpy as np
from scipy.linalg import expm
from qiskit.quantum_info import Statevector, Operator

H = np.array([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]], dtype=complex)
H_op = Operator(H)
U_step = Operator(expm(-1j * H * (np.pi / 4)))

psi = Statevector([1/np.sqrt(2), 1/np.sqrt(2), 0, 0])
for m in range(1, 5):
    psi = psi.evolve(U_step)
    E = float(np.real(psi.expectation_value(H_op)))
    norm = float(np.linalg.norm(psi.data)**2)
    print(f"Step {m} (t={m}*pi/4): psi={np.round(psi.data, 4)}, norm={norm:.4f}, <H>={E:+.4f}")`,
        expectedOutput: `Step 1 (t=1*pi/4): psi=[0.5-0.5j 0.5+0.j  0. -0.5j 0. +0.j ], norm=1.0000, <H>=+0.5000
Step 2 (t=2*pi/4): psi=[0.-0.7071j 0.+0.j     0.-0.7071j 0.+0.j    ], norm=1.0000, <H>=+0.5000
Step 3 (t=3*pi/4): psi=[-0.5-0.5j -0.5+0.j   0. -0.5j  0. +0.j ], norm=1.0000, <H>=+0.5000
Step 4 (t=4*pi/4): psi=[-0.7071+0.j -0.7071+0.j  0.    +0.j  0.    +0.j ], norm=1.0000, <H>=+0.5000`
      },
      useCase: {
        title: 'Silicon Spin-Qubit Exchange Gates & Digital Hamiltonian Simulation',
        libraryMapping:
          'Qiskit’s `HamiltonianGate(H, time)` and `PauliEvolutionGate` synthesize exact or Trotterized solutions to the Time-Dependent Schrödinger Equation iℏ d|ψ⟩/dt = H|ψ⟩.',
        algorithmicRole:
          'Turning on the Heisenberg exchange interaction H = J(σ₀·σ₁)/4 for t = π/2 implements a native √SWAP or SWAP entangling gate in semiconductor quantum-dot processors.',
        classicalAnalogy:
          'Analogous to symplectic Hamiltonian integrators in classical mechanics that preserve total energy and phase-space volume exactly.'
      },
      recap: [
        'Time-Dependent Schrödinger Equation: iℏ d|ψ⟩/dt = H|ψ⟩ has exact solution |ψ(t)⟩ = e^{-iHt/ℏ}|ψ(0)⟩ for constant H.',
        'Hermiticity H = H† guarantees unitarity U†U = I and exact probability conservation d⟨ψ|ψ⟩/dt = 0.',
        'Self-commutation [H, H] = 0 guarantees exact energy conservation ⟨ψ(t)|H|ψ(t)⟩ = const.',
        'Heisenberg exchange H = SWAP turns |0⟩⊗|+⟩ into −i|+⟩⊗|0⟩ at t = π/2 while holding ⟨H⟩ = +0.5000 identically.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: 0,
        defaultRadius: 1,
        caption: 'Schrödinger evolution under Heisenberg exchange transfers |+⟩ coherently from qubit 1 to qubit 0 while conserving ⟨H⟩ = +0.5000.'
      }
    }
  ]
};
