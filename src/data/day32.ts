import { DayModule } from '../types/syllabus';

export const day32Module: DayModule = {
  dayNumber: 32,
  phaseTitle: 'Phase 5: Calculus, Differential Equations, Fourier & Group Theory (Days 32–38)',
  dayTheme: 'Limits, Standard Differentiation, Chain Rule & Curvature, Taylor/Maclaurin Expansions & Quantum Integration',
  auditSummaryFromPrevDay:
    'Day 31 Audit Passed (100% Compliant): Phase 4 Finale (Von Neumann Entropy S(ρ), Quantum Relative Entropy & Subadditivity, Holevo’s Bound, Phase 4 Consolidation) verified against Page 5 of the syllabus with exact 4-layer 4×4 arithmetic, unique traceIds, complete value tags, and verified Qiskit Statevector code.',
  topics: [
    {
      id: 'd32-t1',
      dayNumber: 32,
      topicNumber: 1,
      title: 'Limits, Continuity & Standard Differentiation Rules',
      subtitle: 'Difference-quotient limits, trigonometric & exponential derivatives, and parameterized quantum energy slopes E′(θ)',
      definition: {
        intuition:
          'A derivative f′(θ) = lim_{h→0} [f(θ+h) − f(θ)]/h measures the exact instantaneous rate of change of a smooth function. In variational quantum circuits, every expectation value E(θ) = ⟨ψ(θ)|H|ψ(θ)⟩ is an infinitely differentiable (C^∞) trigonometric polynomial in the rotation angle θ, so standard differentiation rules give exact analytical energy slopes for optimization.',
        formalLatex:
          'f\'(\\theta) = \\lim_{h \\to 0} \\frac{f(\\theta + h) - f(\\theta)}{h}, \\qquad \\frac{d}{d\\theta} R_y(\\theta) = -\\frac{i}{2} Y R_y(\\theta), \\qquad \\frac{d}{d\\theta}\\cos\\theta = -\\sin\\theta',
        keyTerms: [
          {
            term: 'Limit & Continuity',
            traceId: 'd32-t1-lim',
            description: 'f is continuous at θ₀ iff lim_{θ→θ₀} f(θ) = f(θ₀); smooth unitary gates e^{-iθG/2} guarantee C^∞ continuity of all quantum observables.'
          },
          {
            term: 'Standard Derivative Rules',
            traceId: 'd32-t1-diff',
            description: 'Linearity, product rule (uv)′ = u′v + uv′, and trigonometric rules d/dθ(cos θ) = −sin θ, d/dθ(sin θ) = cos θ.'
          },
          {
            term: 'Gate Generator Derivative',
            traceId: 'd32-t1-gen',
            description: 'Differentiating U(θ) = e^{-iθP/2} pulls down its anti-Hermitian generator −(i/2)P, driving variational circuit gradients.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Every parameterized quantum algorithm (VQE, QAOA, Quantum Neural Networks) minimizes an energy landscape E(θ) = ⟨ψ(θ)|H|ψ(θ)⟩ by following negative derivatives −E′(θ). Furthermore, differentiating single-qubit and multi-qubit exponentials U(θ) = exp(−iθG/2) underpins continuous-time Schrödinger evolution and pulse-level optimal control.',
        quantumDomains: [
          'Variational Quantum Eigensolver (VQE) Energy Slopes',
          'Quantum Approximate Optimization Algorithm (QAOA)',
          'Gate Calibration & Sensitivity Analysis dF/dθ',
          'Continuous-Time Unitary Evolution Generators'
        ],
        coreIdentityLatex:
          '\\frac{d}{d\\theta}\\langle\\psi(\\theta)|H|\\psi(\\theta)\\rangle = \\langle\\psi\'(\\theta)|H|\\psi(\\theta)\\rangle + \\langle\\psi(\\theta)|H|\\psi\'(\\theta)\\rangle = 2\\,\\text{Re}\\langle\\psi(\\theta)|H|\\psi\'(\\theta)\\rangle'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'E(\\theta) = \\langle\\psi(\\theta)|(Z_0 + 2Z_1)|\\psi(\\theta)\\rangle, \\qquad E\'(\\theta) = \\frac{dE}{d\\theta} = \\lim_{h\\to 0}\\frac{E(\\theta+h)-E(\\theta)}{h}',
        steps: [
          {
            stepNumber: 1,
            title: 'Express the Parameterized 2-Qubit Statevector |ψ(θ)⟩',
            formulaLatex:
              '|\\psi(\\theta)\\rangle = U_4 U_3(\\theta) U_2 U_1(\\theta)|00\\rangle',
            explanation:
              'Each amplitude is a smooth polynomial in cos(θ/2) and sin(θ/2), making Born probabilities exact finite Fourier sums.',
            traceIds: ['d32-t1-lim', 'd32-t1-gen']
          },
          {
            stepNumber: 2,
            title: 'Compute the Analytical Expectation Curve E(θ)',
            formulaLatex:
              'E(\\theta) = \\langle Z_0\\rangle(\\theta) + 2\\langle Z_1\\rangle(\\theta)',
            explanation:
              'Using half-angle identities cos²(θ/2) − sin²(θ/2) = cos θ converts squared amplitudes into compact trigonometric functions.',
            traceIds: ['d32-t1-diff']
          },
          {
            stepNumber: 3,
            title: 'Apply Linearity & Product/Trig Differentiation Rules',
            formulaLatex:
              '\\frac{d}{d\\theta}(a\\cos\\theta + b\\cos^2\\theta) = -a\\sin\\theta - 2b\\cos\\theta\\sin\\theta = -a\\sin\\theta - b\\sin(2\\theta)',
            explanation:
              'Evaluates the exact slope E′(θ₀) at θ₀ = π/3 without finite-difference truncation error.',
            traceIds: ['d32-t1-diff']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Variational Energy Curve E(θ) = ⟨Z₀ + 2Z₁⟩ & Exact Analytical Derivatives at θ₀ = π/3',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ with Hamiltonian H = Z₀ + 2Z₁ = diag(3, −1, 1, −3), we evolve through 4 layers at θ₀ = π/3 (cos(θ₀/2)=√3/2, sin(θ₀/2)=1/2): U₁(θ) = R_y(θ) ⊗ I₂, U₂ = CNOT₀→₁, U₃(θ) = I₂ ⊗ R_y(θ) (shared parameter θ), and U₄ = H ⊗ I₂. At every layer we derive closed-form E_m(θ) and evaluate exact E_m(π/3) and E_m′(π/3).',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}, \\qquad H = Z_0 + 2Z_1 = \\text{diag}(3, -1, 1, -3)',
        taggedValues: [
          {
            id: 'd32-t1-val-theta0',
            symbol: 'θ₀',
            latex: '\\theta_0 = \\frac{\\pi}{3} \\approx 1.0472\\text{ rad} \\implies \\cos\\theta_0 = 0.5,\\; \\sin\\theta_0 = \\frac{\\sqrt{3}}{2}',
            valueDisplay: 'θ₀ = π/3 (60°)',
            tag: 'User-Defined',
            explanation: 'Evaluation point for variational circuit energy E(θ₀) and exact analytical slope E′(θ₀).'
          },
          {
            id: 'd32-t1-val-h',
            symbol: 'H = Z₀ + 2Z₁',
            latex: 'H = \\text{diag}(+3,\\; -1,\\; +1,\\; -3)',
            valueDisplay: 'diag(3, −1, 1, −3)',
            tag: 'Constant',
            explanation: '2-qubit Ising local-field Hamiltonian with exact eigenvalues {+3, −1, +1, −3}.'
          },
          {
            id: 'd32-t1-val-slopes',
            symbol: 'E′(π/3)',
            latex: '-0.8660 \\to -2.5981 \\to -2.5981 \\to -1.7321',
            valueDisplay: '−0.8660 → −2.5981 → −2.5981 → −1.7321',
            tag: 'Formula-Defined',
            explanation: 'Exact analytical derivative dE_m/dθ evaluated at θ₀ = π/3 across all 4 layers.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'U₁(θ) = R_y(θ) ⊗ I₂: E₁(θ) = cos θ + 2, Slope E₁′(π/3) = −0.8660',
            gateName: 'U₁(θ) = R_y(θ) ⊗ I₂',
            matrixLatex:
              'U_1(\\theta) = \\begin{pmatrix} \\cos\\frac{\\theta}{2} & 0 & -\\sin\\frac{\\theta}{2} & 0 \\\\ 0 & \\cos\\frac{\\theta}{2} & 0 & -\\sin\\frac{\\theta}{2} \\\\ \\sin\\frac{\\theta}{2} & 0 & \\cos\\frac{\\theta}{2} & 0 \\\\ 0 & \\sin\\frac{\\theta}{2} & 0 & \\cos\\frac{\\theta}{2} \\end{pmatrix}',
            fullFormulaLatex:
              'E_1(\\theta) = 3\\cos^2\\frac{\\theta}{2} + \\sin^2\\frac{\\theta}{2} = \\cos\\theta + 2, \\qquad E_1\'(\\theta) = -\\sin\\theta',
            substitutionStepsLatex: [
              '|\\psi_1(\\pi/3)\\rangle = \\left[\\frac{\\sqrt{3}}{2},\\; 0,\\; \\frac{1}{2},\\; 0\\right]^T \\implies p_1 = [0.75,\\; 0,\\; 0.25,\\; 0]',
              'E_1(\\pi/3) = 3(0.75) + 1(0.25) = 2.5000 = \\cos(\\pi/3) + 2',
              'E_1\'(\\pi/3) = -\\sin(\\pi/3) = -\\frac{\\sqrt{3}}{2} = -0.8660'
            ],
            arithmeticBreakdown: [
              'Using 3 cos²(θ/2) + sin²(θ/2) = 2(cos²+sin²) + (cos²−sin²) = 2 + cos θ.',
              'Linearity + trig rule: d/dθ(2 + cos θ) = 0 − sin θ = −sin θ.',
              'At θ₀ = π/3: slope is −√3/2 = −0.8660 (increasing θ decreases energy).'
            ],
            outputStateLatex:
              '|\\psi_1(\\pi/3)\\rangle = \\left[\\frac{\\sqrt{3}}{2}, 0, \\frac{1}{2}, 0\\right]^T, \\quad E_1=2.5000,\\; E_1\'=-0.8660',
            probabilityVerificationLatex:
              '0.75 + 0.25 = 1.0000, \\quad \\lim_{h\\to 0}\\frac{E_1(\\pi/3+h)-E_1(\\pi/3)}{h} = -0.8660',
            traceTokens: [
              { tokenId: 'd32-t1-diff', label: 'E₁′(π/3) = −0.8660', latex: 'E_1\'(\\pi/3)=-0.8660', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'U₂ = CNOT₀→₁ Correlates Qubits: E₂(θ) = 3 cos θ Triples the Slope to −2.5981',
            gateName: 'U₂ = CNOT₀→₁',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'E_2(\\theta) = 3\\cos^2\\frac{\\theta}{2} - 3\\sin^2\\frac{\\theta}{2} = 3\\cos\\theta, \\qquad E_2\'(\\theta) = -3\\sin\\theta',
            substitutionStepsLatex: [
              '|\\psi_2(\\pi/3)\\rangle = \\left[\\frac{\\sqrt{3}}{2},\\; 0,\\; 0,\\; \\frac{1}{2}\\right]^T \\implies p_2 = [0.75,\\; 0,\\; 0,\\; 0.25]',
              'E_2(\\pi/3) = 3(0.75) - 3(0.25) = 1.5000 = 3\\cos(\\pi/3)',
              'E_2\'(\\pi/3) = -3\\sin(\\pi/3) = -\\frac{3\\sqrt{3}}{2} = -2.5981'
            ],
            arithmeticBreakdown: [
              'Entangling via CNOT locks ⟨Z₁⟩ = ⟨Z₀⟩ = cos θ, amplifying energy sensitivity by 3×.',
              'Constant-multiple rule: d/dθ(3 cos θ) = 3(−sin θ) = −3 sin θ = −2.5981 at θ₀ = π/3.'
            ],
            outputStateLatex:
              '|\\psi_2(\\pi/3)\\rangle = \\left[\\frac{\\sqrt{3}}{2}, 0, 0, \\frac{1}{2}\\right]^T, \\quad E_2=1.5000,\\; E_2\'=-2.5981',
            probabilityVerificationLatex:
              '0.75 + 0.25 = 1.0000, \\quad E_2\'(\\pi/3) = 3 E_1\'(\\pi/3) = -2.5981',
            traceTokens: [
              { tokenId: 'd32-t1-gen', label: 'E₂(θ) = 3 cos θ', latex: 'E_2(\\theta)=3\\cos\\theta', role: 'intermediate' },
              { tokenId: 'd32-t1-diff', label: 'E₂′(π/3) = −2.5981', latex: 'E_2\'(\\pi/3)=-2.5981', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'U₃(θ) = I₂ ⊗ R_y(θ) Introduces Quadratic Term cos² θ via Product Rule',
            gateName: 'U₃(θ) = I₂ ⊗ R_y(θ)',
            matrixLatex:
              'U_3(\\theta) = \\begin{pmatrix} \\cos\\frac{\\theta}{2} & -\\sin\\frac{\\theta}{2} & 0 & 0 \\\\ \\sin\\frac{\\theta}{2} & \\cos\\frac{\\theta}{2} & 0 & 0 \\\\ 0 & 0 & \\cos\\frac{\\theta}{2} & -\\sin\\frac{\\theta}{2} \\\\ 0 & 0 & \\sin\\frac{\\theta}{2} & \\cos\\frac{\\theta}{2} \\end{pmatrix}',
            fullFormulaLatex:
              'E_3(\\theta) = \\cos\\theta + 2\\cos^2\\theta, \\qquad E_3\'(\\theta) = -\\sin\\theta - 4\\cos\\theta\\sin\\theta = -\\sin\\theta - 2\\sin(2\\theta)',
            substitutionStepsLatex: [
              '|\\psi_3(\\theta)\\rangle = \\left[\\cos^2\\frac{\\theta}{2},\\; \\frac{1}{2}\\sin\\theta,\\; -\\sin^2\\frac{\\theta}{2},\\; \\frac{1}{2}\\sin\\theta\\right]^T \\implies |\\psi_3(\\pi/3)\\rangle = \\left[0.75,\\; \\frac{\\sqrt{3}}{4},\\; -0.25,\\; \\frac{\\sqrt{3}}{4}\\right]^T',
              'E_3(\\pi/3) = \\cos(\\pi/3) + 2\\cos^2(\\pi/3) = 0.5 + 2(0.25) = 1.0000',
              'E_3\'(\\pi/3) = -\\sin(\\pi/3) - 2\\sin(2\\pi/3) = -\\frac{\\sqrt{3}}{2} - \\sqrt{3} = -\\frac{3\\sqrt{3}}{2} = -2.5981'
            ],
            arithmeticBreakdown: [
              'Probabilities at π/3: p₃ = [9/16, 3/16, 1/16, 3/16] = [0.5625, 0.1875, 0.0625, 0.1875] (sum = 1.0000).',
              'Direct check: E₃ = 3(9/16) − 1(3/16) + 1(1/16) − 3(3/16) = (27 − 3 + 1 − 9)/16 = 16/16 = 1.0000!',
              'Product rule on 2 cos² θ = 2(cos θ)(cos θ) gives 2(−sin θ cos θ − cos θ sin θ) = −4 cos θ sin θ = −2 sin(2θ); at π/3, −√3/2 − √3 = −2.5981.'
            ],
            outputStateLatex:
              '|\\psi_3(\\pi/3)\\rangle = \\left[0.75, \\frac{\\sqrt{3}}{4}, -0.25, \\frac{\\sqrt{3}}{4}\\right]^T, \\quad E_3=1.0000,\\; E_3\'=-2.5981',
            probabilityVerificationLatex:
              '0.5625 + 0.1875 + 0.0625 + 0.1875 = 1.0000, \\quad E_3\'(\\pi/3) = -2.5981',
            traceTokens: [
              { tokenId: 'd32-t1-diff', label: 'E₃′(π/3) = −2.5981', latex: 'E_3\'(\\pi/3)=-2.5981', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'U₄ = H ⊗ I₂ Cancels ⟨Z₀⟩ Identically, Leaving Pure Second Harmonic E₄(θ) = 2 cos² θ',
            gateName: 'U₄ = H ⊗ I₂',
            matrixLatex:
              'U_4 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4(\\theta)\\rangle = \\frac{1}{\\sqrt{2}}[\\cos\\theta,\\; \\sin\\theta,\\; 1,\\; 0]^T, \\quad E_4(\\theta) = 2\\cos^2\\theta = 1 + \\cos(2\\theta), \\quad E_4\'(\\theta) = -2\\sin(2\\theta)',
            substitutionStepsLatex: [
              '|\\psi_4(\\pi/3)\\rangle = \\frac{1}{\\sqrt{2}}\\left[0.5,\\; \\frac{\\sqrt{3}}{2},\\; 1,\\; 0\\right]^T \\implies p_4 = [0.125,\\; 0.375,\\; 0.500,\\; 0]',
              'E_4(\\pi/3) = 3(0.125) - 1(0.375) + 1(0.500) - 3(0) = 0.375 - 0.375 + 0.500 = 0.5000 = 2(0.5)^2',
              'E_4\'(\\pi/3) = -2\\sin(2\\pi/3) = -2\\left(\\frac{\\sqrt{3}}{2}\\right) = -\\sqrt{3} = -1.7321'
            ],
            arithmeticBreakdown: [
              'Row 0: (cos²(θ/2) − sin²(θ/2))/√2 = cos(θ)/√2; Row 1: (sin θ)/√2; Row 2: (cos²(θ/2)+sin²(θ/2))/√2 = 1/√2; Row 3: 0!',
              'Norm check: (cos²θ + sin²θ + 1)/2 = 2/2 = 1.0000 identically for ALL θ ∈ ℝ!',
              'Differentiating E₄(θ) = 1 + cos(2θ) yields −2 sin(2θ) = −√3 = −1.7321 at θ₀ = π/3.'
            ],
            outputStateLatex:
              '|\\psi_4(\\pi/3)\\rangle = \\frac{1}{\\sqrt{2}}\\left[0.5, \\frac{\\sqrt{3}}{2}, 1, 0\\right]^T, \\quad E_4=0.5000,\\; E_4\'=-1.7321',
            probabilityVerificationLatex:
              '0.125 + 0.375 + 0.500 + 0 = 1.0000, \\quad E_4\'(\\pi/3) = -1.7321',
            traceTokens: [
              { tokenId: 'd32-t1-lim', label: 'Smooth C^∞ E₄(θ)', latex: 'E_4(\\theta)=1+\\cos(2\\theta)', role: 'intermediate' },
              { tokenId: 'd32-t1-diff', label: 'E₄′(π/3) = −1.7321', latex: 'E_4\'(\\pi/3)=-1.7321', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'E(\\pi/3):\\; 2.5 \\to 1.5 \\to 1.0 \\to 0.5, \\qquad E\'(\\pi/3):\\; -0.8660 \\to -2.5981 \\to -2.5981 \\to -1.7321'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H_obs = Operator(np.diag([3, -1, 1, -3]))
I2 = np.eye(2, dtype=complex)
H_gate = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

def Ry(th):
    return np.array([[np.cos(th/2), -np.sin(th/2)], [np.sin(th/2), np.cos(th/2)]], dtype=complex)

def layer_energies(th):
    ops = [Operator(np.kron(Ry(th), I2)), Operator(CNOT), Operator(np.kron(I2, Ry(th))), Operator(np.kron(H_gate, I2))]
    psi = Statevector([1, 0, 0, 0])
    vals = []
    for U in ops:
        psi = psi.evolve(U)
        vals.append(float(np.real(psi.expectation_value(H_obs))))
    return vals

th0 = np.pi / 3
eps = 1e-6
E0 = layer_energies(th0)
Ep = (np.array(layer_energies(th0 + eps)) - np.array(layer_energies(th0 - eps))) / (2 * eps)
for i in range(4):
    print(f"Layer {i+1}: E(pi/3) = {E0[i]:.4f}, dE/dtheta = {Ep[i]:.4f}")`,
        expectedOutput: `Layer 1: E(pi/3) = 2.5000, dE/dtheta = -0.8660
Layer 2: E(pi/3) = 1.5000, dE/dtheta = -2.5981
Layer 3: E(pi/3) = 1.0000, dE/dtheta = -2.5981
Layer 4: E(pi/3) = 0.5000, dE/dtheta = -1.7321`
      },
      useCase: {
        title: 'Analytical Gradient Evaluation in VQE & QAOA Ansätze',
        libraryMapping:
          'Qiskit Algorithms (`ParamShiftEstimatorGradient`) and PennyLane (`qml.grad`) differentiate parameterized expectations E(θ) exactly rather than relying on noisy finite differences.',
        algorithmicRole:
          'Computing exact E′(θ) tells the classical optimizer both the direction and magnitude to step θ to reach the molecular ground state.',
        classicalAnalogy:
          'Identical to scalar backpropagation in classical neural networks, where smooth activation functions guarantee well-defined derivatives.'
      },
      recap: [
        'Quantum expectation values E(θ) = ⟨ψ(θ)|H|ψ(θ)⟩ are smooth C^∞ trigonometric functions of gate angles.',
        'Differentiating a Pauli rotation R_P(θ) = e^{-iθP/2} yields −(i/2) P R_P(θ).',
        'Shared parameters across multiple gates introduce higher harmonics (cos² θ, cos 2θ) differentiated via the product rule.',
        'Analytical derivatives match symmetric difference limits (E(θ+h)−E(θ−h))/(2h) as h → 0.'
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 1.0472,
        defaultPhi: 0,
        defaultRadius: 1,
        caption: 'At θ₀ = π/3 (60°), tangent slopes dE/dθ are negative across all 4 layers, steering VQE toward lower energy.'
      }
    },
    {
      id: 'd32-t2',
      dayNumber: 32,
      topicNumber: 2,
      title: 'Chain Rule & Higher-Order Derivatives',
      subtitle: 'Composite time-dependent pulse schedules dE(θ(t))/dt = E′(θ)θ′(t) and second-derivative curvature E″(t)',
      definition: {
        intuition:
          'When a quantum gate angle θ(t) is itself a nonlinear function of pulse time t or classical neural-network weights, the Chain Rule multiplies the outer quantum sensitivity E′(θ) by the inner schedule rate θ′(t). Higher-order derivatives (especially E″(t)) measure curvature—distinguishing local minima (E″ > 0, concave up) from maxima (E″ < 0, concave down) and inflection points.',
        formalLatex:
          '\\frac{d}{dt}E(\\theta(t)) = E\'(\\theta(t))\\,\\theta\'(t), \\qquad \\frac{d^2}{dt^2}E(\\theta(t)) = E\'\'(\\theta(t))\\,[\\theta\'(t)]^2 + E\'(\\theta(t))\\,\\theta\'\'(t)',
        keyTerms: [
          {
            term: 'Chain Rule Composition',
            traceId: 'd32-t2-chain',
            description: 'Differentiates composite maps t ↦ θ(t) ↦ E(θ(t)) by multiplying inner and outer instantaneous rates.'
          },
          {
            term: 'Second Derivative Curvature E″',
            traceId: 'd32-t2-curv',
            description: 'Measures local convexity: E″ > 0 indicates a convex bowl (stable minimum), E″ < 0 indicates a concave peak (unstable maximum).'
          },
          {
            term: 'Hybrid Quantum-Classical Backprop',
            traceId: 'd32-t2-hyb',
            description: 'Exact mechanism linking PyTorch/JAX classical layers (θ(w)) to quantum circuit gradients ∂E/∂θ.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'In hybrid Quantum Machine Learning (PyTorch + PennyLane) and optimal quantum pulse shaping (GRAPE / CRAB), classical parameters w map nonlinearly to gate angles θ(w). The chain rule propagates gradients seamlessly across the classical-quantum boundary, while second derivatives power Newton / Natural Gradient optimizers and diagnose barren plateaus.',
        quantumDomains: [
          'Hybrid Quantum-Classical Neural Network Backpropagation',
          'Chirped Microwave Pulse Control θ(t)',
          'Second-Order Curvature & Newton-Raphson VQE',
          'Convexity Certification of Optimal Control Pulses'
        ],
        coreIdentityLatex:
          '\\theta(t) = \\frac{\\pi}{2}t^2 \\implies \\theta\'(t) = \\pi t,\\; \\theta\'\'(t) = \\pi \\implies \\frac{d^2 E}{dt^2} = E\'\'(\\theta)(\\pi t)^2 + \\pi E\'(\\theta)'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'E\'(t) = \\frac{dE}{d\\theta}\\cdot\\frac{d\\theta}{dt}, \\qquad E\'\'(t) = \\frac{d^2 E}{d\\theta^2}\\left(\\frac{d\\theta}{dt}\\right)^2 + \\frac{dE}{d\\theta}\\frac{d^2\\theta}{dt^2}',
        steps: [
          {
            stepNumber: 1,
            title: 'Differentiate the Nonlinear Pulse Schedule θ(t)',
            formulaLatex:
              '\\theta(t) = \\frac{\\pi}{2}t^2 \\implies \\theta(1) = \\frac{\\pi}{2},\\quad \\theta\'(1) = \\pi,\\quad \\theta\'\'(1) = \\pi',
            explanation:
              'A quadratic chirp accelerates rotation speed linearly with time t, producing non-zero θ″(t) = π.',
            traceIds: ['d32-t2-chain']
          },
          {
            stepNumber: 2,
            title: 'Compute Outer Quantum Derivatives dE/dθ and d²E/dθ²',
            formulaLatex:
              'E(\\theta) = a\\cos\\theta + b\\sin(2\\theta) \\implies E\'(\\theta) = -a\\sin\\theta + 2b\\cos(2\\theta), \\quad E\'\'(\\theta) = -a\\cos\\theta - 4b\\sin(2\\theta)',
            explanation:
              'Separating outer trigonometric derivatives from the inner schedule makes higher-order differentiation clean and error-free.',
            traceIds: ['d32-t2-curv']
          },
          {
            stepNumber: 3,
            title: 'Combine via Chain Rule and Product Rule for E′(1) and E″(1)',
            formulaLatex:
              'E\'(1) = E\'(\\pi/2)\\cdot\\pi, \\qquad E\'\'(1) = E\'\'(\\pi/2)\\cdot\\pi^2 + E\'(\\pi/2)\\cdot\\pi',
            explanation:
              'Notice that even when E″(π/2) = 0 (an inflection point in θ!), the inner acceleration θ″(1) = π still creates non-zero time curvature E″(1) ≠ 0!',
            traceIds: ['d32-t2-chain', 'd32-t2-curv', 'd32-t2-hyb']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Quadratic-Chirp Pulse θ(t) = (π/2)t²: Chain-Rule Velocities E′(1) & Curvature Flip E″(1)',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ with observable M = Z₀Z₁ = diag(1, −1, −1, 1), a chirped schedule θ(t) = (π/2)t² drives a 4-layer 2-qubit circuit evaluated at t = 1 (θ(1) = π/2): U₁(t) = R_y(θ(t)) ⊗ I₂, U₂ = I₂ ⊗ R_y(π/3), U₃ = CNOT₀→₁, and U₄(t) = I₂ ⊗ R_y(θ(t)). At each layer we compute exact E(1), first derivative E′(1), and second derivative curvature E″(1)—watching curvature flip from concave down (−π) to zero to concave up (+1.1499)!',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle, \\qquad \\theta(t) = \\frac{\\pi}{2}t^2, \\qquad M = Z_0 Z_1 = \\text{diag}(1, -1, -1, 1)',
        taggedValues: [
          {
            id: 'd32-t2-val-t',
            symbol: 'θ(t) at t=1',
            latex: '\\theta(1) = \\frac{\\pi}{2}, \\quad \\theta\'(1) = \\pi, \\quad \\theta\'\'(1) = \\pi',
            valueDisplay: 'θ=π/2, θ′=π, θ″=π',
            tag: 'User-Defined',
            explanation: 'Quadratic chirp evaluated at unit pulse time t = 1.'
          },
          {
            id: 'd32-t2-val-pi3',
            symbol: 'φ_fixed',
            latex: '\\phi = \\frac{\\pi}{3} \\implies \\cos\\frac{\\phi}{2}=\\frac{\\sqrt{3}}{2},\\; \\sin\\frac{\\phi}{2}=\\frac{1}{2}',
            valueDisplay: 'Fixed bias angle π/3',
            tag: 'Constant',
            explanation: 'Static calibration rotation on qubit 1 scaling Z₁ expectation by cos(π/3) = 0.5.'
          },
          {
            id: 'd32-t2-val-curv',
            symbol: 'E″(1)',
            latex: '-3.1416 \\to -1.5708 \\to 0.0000 \\to +1.1499',
            valueDisplay: '−3.1416 → −1.5708 → 0 → +1.1499',
            tag: 'Formula-Defined',
            explanation: 'Exact second time derivative d²E/dt² at t = 1 flipping from concave down to concave up.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'U₁(t) = R_y(θ(t)) ⊗ I₂: Concave-Down Curvature E₁″(1) = −π = −3.1416',
            gateName: 'U₁(t) = R_y((π/2)t²) ⊗ I₂',
            matrixLatex:
              'U_1(1) = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\\\ 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              'E_1(t) = \\cos\\!\\left(\\frac{\\pi}{2}t^2\\right), \\quad E_1\'(t) = -\\pi t\\sin\\!\\left(\\frac{\\pi}{2}t^2\\right), \\quad E_1\'\'(t) = -\\pi\\sin\\!\\left(\\frac{\\pi}{2}t^2\\right) - \\pi^2 t^2\\cos\\!\\left(\\frac{\\pi}{2}t^2\\right)',
            substitutionStepsLatex: [
              '|\\psi_1(1)\\rangle = \\frac{1}{\\sqrt{2}}[1,\\; 0,\\; 1,\\; 0]^T \\implies E_1(1) = 0.5 - 0.5 = 0.0000',
              'E_1\'(1) = -\\pi(1)\\sin(\\pi/2) = -\\pi = -3.1416',
              'E_1\'\'(1) = -\\pi(1) - \\pi^2(0) = -\\pi = -3.1416\\; (\\text{concave down})'
            ],
            arithmeticBreakdown: [
              'Even though d²(cos θ)/dθ² = −cos(π/2) = 0 at θ = π/2, the chirp acceleration θ″(1) = π produces non-zero E₁″(1) = −π!',
              'Demonstrates why the second term E′(θ)θ″(t) in the second-order chain rule can never be omitted.'
            ],
            outputStateLatex:
              '|\\psi_1(1)\\rangle = \\frac{1}{\\sqrt{2}}[1, 0, 1, 0]^T, \\quad E_1\'(1) = -3.1416,\\; E_1\'\'(1) = -3.1416',
            probabilityVerificationLatex:
              '0.5 + 0.5 = 1.0000, \\quad E_1(1) = 0',
            traceTokens: [
              { tokenId: 'd32-t2-chain', label: 'E₁′(1) = −3.1416', latex: 'E_1\'(1) = -\\pi', role: 'intermediate' },
              { tokenId: 'd32-t2-curv', label: 'E₁″(1) = −3.1416', latex: 'E_1\'\'(1) = -\\pi', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'U₂ = I₂ ⊗ R_y(π/3) Scales Amplitude by 1/2: E₂′(1) = E₂″(1) = −π/2 = −1.5708',
            gateName: 'U₂ = I₂ ⊗ R_y(π/3)',
            matrixLatex:
              'U_2 = \\begin{pmatrix} \\frac{\\sqrt{3}}{2} & -\\frac{1}{2} & 0 & 0 \\\\ \\frac{1}{2} & \\frac{\\sqrt{3}}{2} & 0 & 0 \\\\ 0 & 0 & \\frac{\\sqrt{3}}{2} & -\\frac{1}{2} \\\\ 0 & 0 & \\frac{1}{2} & \\frac{\\sqrt{3}}{2} \\end{pmatrix}',
            fullFormulaLatex:
              'E_2(t) = \\frac{1}{2}\\cos\\!\\left(\\frac{\\pi}{2}t^2\\right), \\quad E_2\'(t) = -\\frac{\\pi}{2}t\\sin\\!\\left(\\frac{\\pi}{2}t^2\\right), \\quad E_2\'\'(t) = -\\frac{\\pi}{2}\\sin\\!\\left(\\frac{\\pi}{2}t^2\\right) - \\frac{\\pi^2}{2}t^2\\cos\\!\\left(\\frac{\\pi}{2}t^2\\right)',
            substitutionStepsLatex: [
              '|\\psi_2(1)\\rangle = \\frac{1}{2\\sqrt{2}}[\\sqrt{3},\\; 1,\\; \\sqrt{3},\\; 1]^T \\implies p_2 = [0.375,\\; 0.125,\\; 0.375,\\; 0.125]',
              'E_2(1) = 0.375 - 0.125 - 0.375 + 0.125 = 0.0000',
              'E_2\'(1) = -\\frac{\\pi}{2} = -1.5708, \\qquad E_2\'\'(1) = -\\frac{\\pi}{2} = -1.5708'
            ],
            arithmeticBreakdown: [
              'Product expectation ⟨Z₀Z₁⟩ = ⟨Z₀⟩⟨Z₁⟩ = cos(θ(t)) · cos(π/3) = 0.5 cos(θ(t)).',
              'Both velocity and curvature scale linearly by 0.5 to −1.5708.'
            ],
            outputStateLatex:
              '|\\psi_2(1)\\rangle = \\frac{1}{2\\sqrt{2}}[\\sqrt{3}, 1, \\sqrt{3}, 1]^T, \\quad E_2\'(1)=E_2\'\'(1)=-1.5708',
            probabilityVerificationLatex:
              '0.375 + 0.125 + 0.375 + 0.125 = 1.0000',
            traceTokens: [
              { tokenId: 'd32-t2-curv', label: 'E₂″(1) = −1.5708', latex: 'E_2\'\'(1)=-\\pi/2', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'U₃ = CNOT₀→₁ Creates Flat Plateau E₃(t) ≡ 0.5000 (Zero Velocity & Zero Curvature)',
            gateName: 'U₃ = CNOT₀→₁',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'E_3(t) = \\frac{3}{4}\\cos^2\\frac{\\theta}{2} - \\frac{1}{4}\\cos^2\\frac{\\theta}{2} - \\frac{1}{4}\\sin^2\\frac{\\theta}{2} + \\frac{3}{4}\\sin^2\\frac{\\theta}{2} = 0.5000',
            substitutionStepsLatex: [
              '|\\psi_3(1)\\rangle = \\frac{1}{2\\sqrt{2}}[\\sqrt{3},\\; 1,\\; 1,\\; \\sqrt{3}]^T \\implies p_3 = [0.375,\\; 0.125,\\; 0.125,\\; 0.375]',
              'E_3(t) = 0.5(\\cos^2\\tfrac{\\theta}{2} + \\sin^2\\tfrac{\\theta}{2}) = 0.5000 \\implies E_3\'(1) = 0.0000,\\; E_3\'\'(1) = 0.0000'
            ],
            arithmeticBreakdown: [
              'Because CNOT maps Z₀Z₁ → I₀Z₁ in the Heisenberg picture, ⟨Z₀Z₁⟩ depends ONLY on qubit 1’s fixed π/3 angle!',
              'All derivatives of the constant function 0.5000 vanish identically: E₃′ = E₃″ = 0.'
            ],
            outputStateLatex:
              '|\\psi_3(1)\\rangle = \\frac{1}{2\\sqrt{2}}[\\sqrt{3}, 1, 1, \\sqrt{3}]^T, \\quad E_3=0.5,\\; E_3\'=E_3\'\'=0',
            probabilityVerificationLatex:
              '0.375 + 0.125 + 0.125 + 0.375 = 1.0000, \\quad E_3(1) = 0.5000',
            traceTokens: [
              { tokenId: 'd32-t2-hyb', label: 'Flat Plateau E₃′=E₃″=0', latex: 'E_3\'=E_3\'\'=0', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'U₄(t) = I₂ ⊗ R_y(θ(t)) Breaks Plateau & Flips Curvature Positive: E₄′(1) = E₄″(1) = +1.1499',
            gateName: 'U₄(t) = I₂ ⊗ R_y((π/2)t²)',
            matrixLatex:
              'U_4(1) = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & -1 & 0 & 0 \\\\ 1 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & -1 \\\\ 0 & 0 & 1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              'E_4(\\theta) = \\frac{1}{2}\\cos\\theta - \\frac{\\sqrt{3}}{4}\\sin(2\\theta), \\quad E_4\'(t) = \\left(-\\frac{1}{2}\\sin\\theta - \\frac{\\sqrt{3}}{2}\\cos(2\\theta)\\right)\\theta\'(t)',
            substitutionStepsLatex: [
              '|\\psi_4(1)\\rangle = \\frac{1}{4}[\\sqrt{3}-1,\\; \\sqrt{3}+1,\\; 1-\\sqrt{3},\\; 1+\\sqrt{3}]^T \\approx [0.1830,\\; 0.6830,\\; -0.1830,\\; 0.6830]^T',
              'E_4(1) = \\frac{1}{2}\\cos(\\pi/2) - \\frac{\\sqrt{3}}{4}\\sin(\\pi) = 0.0000',
              'E_4\'(1) = \\left(-\\frac{1}{2} + \\frac{\\sqrt{3}}{2}\\right)\\pi = 1.1499, \\qquad E_4\'\'(1) = 0\\cdot\\pi^2 + \\frac{\\sqrt{3}-1}{2}\\pi = +1.1499\\; (\\text{concave up!})'
            ],
            arithmeticBreakdown: [
              'Check outer 1st derivative at θ = π/2: −0.5 sin(π/2) − (√3/2) cos(π) = −0.5 − (√3/2)(−1) = (√3 − 1)/2 = 0.366025.',
              'Multiply by θ′(1) = π: E₄′(1) = 0.366025 × 3.141593 = +1.149902.',
              'Check outer 2nd derivative at θ = π/2: −0.5 cos(π/2) + √3 sin(π) = 0! Thus E₄″(1) = 0 + 0.366025 × π = +1.149902 > 0 (concave up!).'
            ],
            outputStateLatex:
              '|\\psi_4(1)\\rangle \\approx [0.1830, 0.6830, -0.1830, 0.6830]^T, \\quad E_4\'(1)=E_4\'\'(1)=+1.1499',
            probabilityVerificationLatex:
              '0.0335 + 0.4665 + 0.0335 + 0.4665 = 1.0000, \\quad E_4\'\'(1) = +1.1499 > 0',
            traceTokens: [
              { tokenId: 'd32-t2-chain', label: 'E₄′(1) = +1.1499', latex: 'E_4\'(1)=+1.1499', role: 'intermediate' },
              { tokenId: 'd32-t2-curv', label: 'Concave Up E₄″=+1.1499', latex: 'E_4\'\'(1)=+1.1499', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'E\'(1):\\; -3.1416 \\to -1.5708 \\to 0 \\to +1.1499, \\qquad E\'\'(1):\\; -3.1416 \\to -1.5708 \\to 0 \\to +1.1499'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

ZZ = Operator(np.diag([1, -1, -1, 1]))
I2 = np.eye(2, dtype=complex)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

def Ry(th):
    return np.array([[np.cos(th/2), -np.sin(th/2)], [np.sin(th/2), np.cos(th/2)]], dtype=complex)

def eval_layers(t):
    th = 0.5 * np.pi * (t**2)
    ops = [
        Operator(np.kron(Ry(th), I2)),
        Operator(np.kron(I2, Ry(np.pi/3))),
        Operator(CNOT),
        Operator(np.kron(I2, Ry(th))),
    ]
    psi = Statevector([1, 0, 0, 0])
    out = []
    for U in ops:
        psi = psi.evolve(U)
        out.append(float(np.real(psi.expectation_value(ZZ))))
    return np.array(out)

h = 1e-4
E0 = eval_layers(1.0)
Ep = (eval_layers(1.0 + h) - eval_layers(1.0 - h)) / (2 * h)
Epp = (eval_layers(1.0 + h) - 2 * E0 + eval_layers(1.0 - h)) / (h**2)
for i in range(4):
    print(f"Layer {i+1}: E(1)={E0[i]:.4f}, E'(1)={Ep[i]:.4f}, E''(1)={Epp[i]:.4f}")`,
        expectedOutput: `Layer 1: E(1)=0.0000, E'(1)=-3.1416, E''(1)=-3.1416
Layer 2: E(1)=0.0000, E'(1)=-1.5708, E''(1)=-1.5708
Layer 3: E(1)=0.5000, E'(1)=0.0000, E''(1)=0.0000
Layer 4: E(1)=0.0000, E'(1)=1.1499, E''(1)=1.1499`
      },
      useCase: {
        title: 'Hybrid PyTorch-Quantum Backpropagation & Chirped Pulse Optimization',
        libraryMapping:
          'PennyLane’s `qml.qnode(dev, interface="torch")` applies the chain rule automatically between classical neural weights w and quantum angles θ(w), while second-order Hessians guide L-BFGS / Newton optimizers.',
        algorithmicRole:
          'Tracks both gradient velocity and local curvature sign (E″ > 0 vs E″ < 0) so optimizers escape saddle points and converge quadratically near ground-state minima.',
        classicalAnalogy:
          'Exact same chain-rule backpropagation and second-derivative curvature test used in deep learning and trajectory control.'
      },
      recap: [
        'First-order chain rule: d/dt E(θ(t)) = E′(θ(t)) · θ′(t).',
        'Second-order chain rule: d²/dt² E(θ(t)) = E″(θ)[θ′(t)]² + E′(θ)θ″(t) — never omit the inner acceleration term!',
        'Sign of E″ determines local convexity (E″ > 0 concave up, E″ < 0 concave down).',
        'Gate entanglers like CNOT can completely flatten a parameter dependency (E′ = E″ = 0) or generate higher harmonics.'
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 1.5708,
        defaultPhi: 0,
        defaultRadius: 1,
        caption: 'Quadratic chirp θ(t) = (π/2)t² passes through π/2 at t = 1 with speed π rad/s and acceleration π rad/s².'
      }
    },
    {
      id: 'd32-t3',
      dayNumber: 32,
      topicNumber: 3,
      title: 'Taylor & Maclaurin Series Expansions (e^x, sin x, cos x)',
      subtitle: 'Power-series derivation of Pauli exponentials e^{-iαP} = cos α I − i sin α P and Lagrange truncation bounds',
      definition: {
        intuition:
          'A Taylor series expands any analytic function around a point as an infinite polynomial of its derivatives; centered at 0, it is a Maclaurin series. Splitting the Maclaurin series of e^{-iαP} (for any Hermitian involution P² = I) into even and odd powers proves the foundational quantum gate identity e^{-iαP} = cos(α)I − i sin(α)P and yields tight Lagrange error bounds for Trotterized Hamiltonian simulation.',
        formalLatex:
          'e^x = \\sum_{n=0}^{\\infty}\\frac{x^n}{n!}, \\quad \\cos\\alpha = \\sum_{k=0}^{\\infty}\\frac{(-1)^k\\alpha^{2k}}{(2k)!}, \\quad \\sin\\alpha = \\sum_{k=0}^{\\infty}\\frac{(-1)^k\\alpha^{2k+1}}{(2k+1)!} \\implies e^{-i\\alpha P} = \\cos(\\alpha)I - i\\sin(\\alpha)P',
        keyTerms: [
          {
            term: 'Maclaurin Series of e^{-iαP}',
            traceId: 'd32-t3-mac',
            description: 'Because P^{2k} = I and P^{2k+1} = P for any Pauli string P, the matrix exponential splits cleanly into cos(α)I and −i sin(α)P.'
          },
          {
            term: 'Lagrange Remainder Bound',
            traceId: 'd32-t3-rem',
            description: 'Truncating e^{-iαP} at order N incurs error bounded by |R_N(α)| ≤ |α|^{N+1}/(N+1)!, certifying small-angle approximations.'
          },
          {
            term: 'Non-Commuting Trotter Residual',
            traceId: 'd32-t3-trot',
            description: 'Taylor-expanding e^{-iαA}e^{-iαB} reveals O(α²) commutator terms [A, B] that prevent naive reversal when gates do not commute.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Taylor and Maclaurin series are the mathematical engine of quantum simulation: they define the matrix exponential e^{-iHt}, prove Lie–Trotter–Suzuki product error bounds O(t²/r), construct Linear Combination of Unitaries (LCU) / Taylor-series Hamiltonian simulation, and linearize small-angle coherent gate errors.',
        quantumDomains: [
          'Pauli-String Matrix Exponential Identity e^{-iαP}',
          'Trotter–Suzuki Hamiltonian Simulation Error Bounds',
          'Taylor-Series LCU Quantum Simulation Algorithm',
          'Small-Angle Gate Error Perturbation Theory'
        ],
        coreIdentityLatex:
          '\\cos(0.2) = 1 - \\frac{0.2^2}{2!} + R_3 \\approx 0.980000\\; (|R_3| \\le 6.67\\times 10^{-5}), \\quad \\sin(0.2) = 0.2 - \\frac{0.2^3}{3!} + R_4 \\approx 0.198667'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'e^{-i\\alpha P} = \\sum_{k=0}^{\\infty}\\frac{(-1)^k \\alpha^{2k}}{(2k)!}I - i\\sum_{k=0}^{\\infty}\\frac{(-1)^k \\alpha^{2k+1}}{(2k+1)!}P = \\cos(\\alpha)I - i\\sin(\\alpha)P',
        steps: [
          {
            stepNumber: 1,
            title: 'Expand e^{-iαP} by Grouping Even and Odd Powers of P',
            formulaLatex:
              'I - i\\alpha P - \\frac{\\alpha^2}{2!}I + i\\frac{\\alpha^3}{3!}P + \\frac{\\alpha^4}{4!}I - \\cdots = \\cos(\\alpha)I - i\\sin(\\alpha)P',
            explanation:
              'Works identically for every single-qubit and multi-qubit Pauli string (X₀, Z₀Z₁, X₁, etc.) because P² = I.',
            traceIds: ['d32-t3-mac']
          },
          {
            stepNumber: 2,
            title: 'Bound Truncation Error via the Alternating Series / Lagrange Remainder',
            formulaLatex:
              '|\\cos(\\alpha) - (1 - \\tfrac{\\alpha^2}{2})| \\le \\frac{\\alpha^4}{24}, \\qquad |\\sin(\\alpha) - (\\alpha - \\tfrac{\\alpha^3}{6})| \\le \\frac{\\alpha^5}{120}',
            explanation:
              'At α = 0.2 rad, just two polynomial terms match cos(0.2) to 5 decimal places and sin(0.2) to 6 decimal places!',
            traceIds: ['d32-t3-rem']
          },
          {
            stepNumber: 3,
            title: 'Cascade Four Small-Angle Pauli Exponentials to Track Non-Commuting Phases',
            formulaLatex:
              'U_4 U_3 U_2 U_1 = e^{i\\alpha Z_0 Z_1} e^{-i\\alpha I\\otimes X_1} e^{-i\\alpha Z_0 Z_1} e^{-i\\alpha X_0\\otimes I}',
            explanation:
              'Because [Z₀Z₁, I⊗X₁] ≠ 0, applying U₄ = U₂† does NOT cancel U₂ on the |01⟩ and |11⟩ branches, leaving an exact O(α²) commutator phase shift e^{±0.4i}!',
            traceIds: ['d32-t3-trot']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Small-Angle Pauli Exponential Circuit (α = 0.2 rad): Maclaurin Accuracy & Non-Commuting Residual',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ with small Trotter angle α = 0.2 rad (cos 0.2 = 0.9801, sin 0.2 = 0.1987), we apply four 4×4 Pauli exponentials: U₁ = e^{-0.2i X₀⊗I}, U₂ = e^{-0.2i Z₀Z₁}, U₃ = e^{-0.2i I⊗X₁}, and U₄ = e^{+0.2i Z₀Z₁}. We verify Maclaurin truncation bounds at Layer 1 and track exact complex amplitudes through Layer 4, observing how [Z₀Z₁, I⊗X₁] ≠ 0 leaves non-trivial ±0.4 rad commutator phases.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}, \\qquad \\alpha = 0.2\\text{ rad}',
        taggedValues: [
          {
            id: 'd32-t3-val-alpha',
            symbol: 'α',
            latex: '\\alpha = 0.2\\text{ rad}',
            valueDisplay: 'α = 0.2 rad (small Trotter step)',
            tag: 'User-Defined',
            explanation: 'Small Hamiltonian simulation step size where 2-term Maclaurin polynomials achieve 10⁻⁵ accuracy.'
          },
          {
            id: 'd32-t3-val-bounds',
            symbol: 'α⁴/24, α⁵/120',
            latex: '\\frac{0.2^4}{24} = 6.67\\times 10^{-5}, \\qquad \\frac{0.2^5}{120} = 2.67\\times 10^{-6}',
            valueDisplay: '6.67×10⁻⁵ and 2.67×10⁻⁶',
            tag: 'Constant',
            explanation: 'Exact Lagrange remainder ceilings for degree-2 cosine and degree-3 sine Maclaurin approximations.'
          },
          {
            id: 'd32-t3-val-exact',
            symbol: 'cos(0.2), sin(0.2)',
            latex: '\\cos(0.2) = 0.980067,\\quad \\sin(0.2) = 0.198669',
            valueDisplay: 'c = 0.9801, s = 0.1987',
            tag: 'Formula-Defined',
            explanation: 'Exact trigonometric coefficients of e^{-0.2i P} = c I − i s P verified against Maclaurin sums.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'U₁ = e^{-0.2i X₀⊗I}: Maclaurin Approximation Matches Exact State to 5 Decimal Places',
            gateName: 'U₁ = exp(−0.2i X₀⊗I₂)',
            matrixLatex:
              'U_1 = \\begin{pmatrix} c & 0 & -is & 0 \\\\ 0 & c & 0 & -is \\\\ -is & 0 & c & 0 \\\\ 0 & -is & 0 & c \\end{pmatrix},\\quad c=\\cos 0.2,\\; s=\\sin 0.2',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (\\cos 0.2\\,I_4 - i\\sin 0.2\\,X_0\\otimes I_2)|00\\rangle, \\quad c_{\\text{Mac}} = 1 - \\frac{0.04}{2} = 0.9800',
            substitutionStepsLatex: [
              '\\cos(0.2) \\approx 1 - 0.02 = 0.980000 \\;(\\text{exact } 0.980067,\\; \\text{err } 6.66\\times 10^{-5} \\le 6.67\\times 10^{-5})',
              '\\sin(0.2) \\approx 0.2 - \\frac{0.008}{6} = 0.198667 \\;(\\text{exact } 0.198669,\\; \\text{err } 2.66\\times 10^{-6} \\le 2.67\\times 10^{-6})',
              '|\\psi_1\\rangle = [0.9801,\\; 0,\\; -0.1987i,\\; 0]^T'
            ],
            arithmeticBreakdown: [
              'Even powers sum to cos(0.2) = 0.980067; odd powers sum to −i sin(0.2) = −0.198669i.',
              'Born check: 0.980067² + 0.198669² = 0.960530 + 0.039470 = 1.000000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.9801, 0, -0.1987i, 0]^T',
            probabilityVerificationLatex:
              '0.9605 + 0.0395 = 1.0000',
            traceTokens: [
              { tokenId: 'd32-t3-mac', label: 'c=0.9801, s=0.1987', latex: '\\cos 0.2=0.9801', role: 'intermediate' },
              { tokenId: 'd32-t3-rem', label: 'Err 6.66e-5 ≤ 6.67e-5', latex: '|R_3| \\le 6.67\\times 10^{-5}', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'U₂ = e^{-0.2i Z₀Z₁} Imprints Two-Qubit Ising Phase Factors e^{∓0.2i}',
            gateName: 'U₂ = exp(−0.2i Z₀Z₁)',
            matrixLatex:
              'U_2 = \\text{diag}(e^{-0.2i},\\; e^{0.2i},\\; e^{0.2i},\\; e^{-0.2i})',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle = [c\\,e^{-0.2i},\\; 0,\\; -is\\,e^{0.2i},\\; 0]^T',
            substitutionStepsLatex: [
              '\\psi_{2,00} = c(c - is) = c^2 - ics = 0.9605 - 0.1947i',
              '\\psi_{2,10} = -is(c + is) = s^2 - ics = 0.0395 - 0.1947i',
              '|\\psi_2\\rangle = [0.9605 - 0.1947i,\\; 0,\\; 0.0395 - 0.1947i,\\; 0]^T'
            ],
            arithmeticBreakdown: [
              'c² = 0.960530, s² = 0.039470, cs = 0.980067 × 0.198669 = 0.194709.',
              'Check norm: 0.960530² + 0.194709² + 0.039470² + 0.194709² = 0.922619 + 0.037912 + 0.001558 + 0.037912 = 1.000000.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.9605-0.1947i,\\; 0,\\; 0.0395-0.1947i,\\; 0]^T',
            probabilityVerificationLatex:
              '0.9605 + 0.0395 = 1.0000',
            traceTokens: [
              { tokenId: 'd32-t3-mac', label: 'e^{±0.2i} = c ± is', latex: 'e^{\\pm 0.2i} = 0.9801 \\pm 0.1987i', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'U₃ = e^{-0.2i I₂⊗X₁} Populates All Four Basis States via c and −is Mixing',
            gateName: 'U₃ = exp(−0.2i I₂⊗X₁)',
            matrixLatex:
              'U_3 = \\begin{pmatrix} c & -is & 0 & 0 \\\\ -is & c & 0 & 0 \\\\ 0 & 0 & c & -is \\\\ 0 & 0 & -is & c \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle = [c\\psi_{2,00},\\; -is\\psi_{2,00},\\; c\\psi_{2,10},\\; -is\\psi_{2,10}]^T',
            substitutionStepsLatex: [
              '\\psi_{3,00} = c^2 e^{-0.2i} = 0.9414 - 0.1908i, \\qquad \\psi_{3,01} = -ics\\,e^{-0.2i} = -0.0387 - 0.1908i',
              '\\psi_{3,10} = -ics\\,e^{0.2i} = 0.0387 - 0.1908i, \\qquad \\psi_{3,11} = -s^2 e^{0.2i} = -0.0387 - 0.0078i'
            ],
            arithmeticBreakdown: [
              'c³ = 0.941384, c²s = 0.190828, cs² = 0.038683, s³ = 0.007841.',
              'Probabilities: |ψ₃,₀₀|² = c⁴ = 0.9226, |ψ₃,₀₁|² = c²s² = 0.0379, |ψ₃,₁₀|² = c²s² = 0.0379, |ψ₃,₁₁|² = s⁴ = 0.0016 (sum = 1.0000).'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.9414-0.1908i,\\; -0.0387-0.1908i,\\; 0.0387-0.1908i,\\; -0.0387-0.0078i]^T',
            probabilityVerificationLatex:
              '0.9226 + 0.0379 + 0.0379 + 0.0016 = 1.0000',
            traceTokens: [
              { tokenId: 'd32-t3-trot', label: '4-State Mixing', latex: 'p_3=[0.9226,0.0379,0.0379,0.0016]', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'U₄ = e^{+0.2i Z₀Z₁} Cancels |00⟩ & |10⟩ Phases Yet Doubles |01⟩ & |11⟩ Phases to ∓0.4 rad!',
            gateName: 'U₄ = exp(+0.2i Z₀Z₁) = U₂†',
            matrixLatex:
              'U_4 = \\text{diag}(e^{0.2i},\\; e^{-0.2i},\\; e^{-0.2i},\\; e^{0.2i})',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle = [c^2,\\; -ics\\,e^{-0.4i},\\; -ics,\\; -s^2 e^{0.4i}]^T',
            substitutionStepsLatex: [
              '\\psi_{4,00} = c^2 e^{-0.2i}e^{0.2i} = 0.9605, \\qquad \\psi_{4,10} = -ics\\,e^{0.2i}e^{-0.2i} = -0.1947i',
              '\\psi_{4,01} = -0.1947i(\\cos 0.4 - i\\sin 0.4) = -0.0758 - 0.1793i',
              '\\psi_{4,11} = -0.0395(\\cos 0.4 + i\\sin 0.4) = -0.0364 - 0.0154i'
            ],
            arithmeticBreakdown: [
              'Using cos(0.4) = 0.921061 and sin(0.4) = 0.389418: −0.194709(0.389418) = −0.075823, −0.194709(0.921061) = −0.179339.',
              'Why did U₄ = U₂† fail to undo U₂ on |01⟩ and |11⟩? Because I⊗X₁ anticommutes with Z₀Z₁, flipping the sign of the exponent so e^{±0.2i} adds to e^{±0.4i}—the exact signature of a non-zero Taylor commutator term!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.9605,\\; -0.0758-0.1793i,\\; -0.1947i,\\; -0.0364-0.0154i]^T',
            probabilityVerificationLatex:
              '0.9226 + 0.0379 + 0.0379 + 0.0016 = 1.0000',
            traceTokens: [
              { tokenId: 'd32-t3-trot', label: 'Commutator Phase ±0.4 rad', latex: 'e^{\\mp 0.4i}', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'e^{-0.2i P} = 0.9801 I - 0.1987i P, \\qquad \\text{Maclaurin err} \\le 6.67\\times 10^{-5}, \\qquad [Z_0Z_1, I\\otimes X_1]\\neq 0 \\implies e^{\\mp 0.4i}'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

alpha = 0.2
c, s = np.cos(alpha), np.sin(alpha)
print(f"cos(0.2) exact={c:.6f}, Maclaurin={1 - alpha**2/2:.6f}, err={abs(c - (1 - alpha**2/2)):.2e}")
print(f"sin(0.2) exact={s:.6f}, Maclaurin={alpha - alpha**3/6:.6f}, err={abs(s - (alpha - alpha**3/6)):.2e}")

I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
ZZ = np.diag([1, -1, -1, 1]).astype(complex)

U1 = Operator(c * np.eye(4) - 1j * s * np.kron(X, I2))
U2 = Operator(c * np.eye(4) - 1j * s * ZZ)
U3 = Operator(c * np.eye(4) - 1j * s * np.kron(I2, X))
U4 = Operator(c * np.eye(4) + 1j * s * ZZ)

psi = Statevector([1, 0, 0, 0])
for idx, U in enumerate([U1, U2, U3, U4], start=1):
    psi = psi.evolve(U)
    print(f"Layer {idx}: {np.round(psi.data, 4)}")`,
        expectedOutput: `cos(0.2) exact=0.980067, Maclaurin=0.980000, err=6.66e-05
sin(0.2) exact=0.198669, Maclaurin=0.198667, err=2.66e-06
Layer 1: [0.9801+0.j     0.    +0.j     0.    -0.1987j 0.    +0.j    ]
Layer 2: [0.9605-0.1947j 0.    +0.j     0.0395-0.1947j 0.    +0.j    ]
Layer 3: [ 0.9414-0.1908j -0.0387-0.1908j  0.0387-0.1908j -0.0387-0.0078j]
Layer 4: [ 0.9605+0.j     -0.0758-0.1793j  0.    -0.1947j -0.0364-0.0154j]`
      },
      useCase: {
        title: 'Trotterized Ising Simulation & Taylor-Series Linear Combination of Unitaries (LCU)',
        libraryMapping:
          'Qiskit’s `PauliEvolutionGate` and `LieTrotter` synthesize e^{-iαP} using the exact cos α I − i sin α P identity and use Taylor remainder bounds to pick the minimum Trotter step count r.',
        algorithmicRole:
          'Allows quantum computers to simulate complex molecular and spin-chain Hamiltonians H = ∑ c_j P_j with rigorously bounded precision.',
        classicalAnalogy:
          'Similar to Runge-Kutta / Taylor integrators in numerical ODE solvers where local truncation error scales as O(Δt^{p+1}).'
      },
      recap: [
        'For any Pauli string P (P² = I), Maclaurin series prove e^{-iαP} = cos(α)I − i sin(α)P identically.',
        'At α = 0.2 rad, 1 − α²/2 approximates cos(0.2) within 6.66 × 10⁻⁵ (bounded by α⁴/24).',
        'Non-commuting Pauli exponentials satisfy e^{iαA}e^{-iαB}e^{-iαA} ≠ e^{-iαB}, creating measurable commutator phases.',
        'Taylor series truncation directly sets the depth and accuracy of Trotterized quantum chemistry circuits.'
      ],
      visualizationConfig: {
        mode: 'euler-roots',
        defaultTheta: 0.4,
        defaultPhi: 0.2,
        defaultRadius: 1,
        caption: 'Small-angle phase steps ±0.2 rad on the unit circle accumulate into ±0.4 rad commutator phase shifts when operators anticommute.'
      }
    },
    {
      id: 'd32-t4',
      dayNumber: 32,
      topicNumber: 4,
      title: 'Definite & Indefinite Integration Techniques',
      subtitle: 'Fundamental Theorem of Calculus, pulse-area integration Θ = ∫ Ω(t)dt, substitution, and integration by parts',
      definition: {
        intuition:
          'Indefinite integration finds an antiderivative F(x) with F′(x) = f(x), while definite integration computes exact signed area ∫_a^b f(x)dx = F(b) − F(a). In quantum hardware, every single-qubit rotation angle is literally the definite integral of a microwave pulse envelope Θ = ∫_0^T Ω(t)dt, and average gate fidelity or decoherence survival integrates expectations across parameter or time domains.',
        formalLatex:
          '\\int_a^b f(x)\\,dx = F(b) - F(a), \\qquad \\Theta(T) = \\int_0^T \\Omega(t)\\,dt, \\qquad \\int u\\,dv = uv - \\int v\\,du',
        keyTerms: [
          {
            term: 'Pulse-Area Integral Θ(T)',
            traceId: 'd32-t4-area',
            description: 'Total Bloch rotation angle accumulated by a time-varying drive amplitude Ω(t) over duration [0, T].'
          },
          {
            term: 'Trigonometric & u-Substitution',
            traceId: 'd32-t4-sub',
            description: 'Power-reduction identity cos²(θ/2) = (1 + cos θ)/2 integrates Born probabilities over continuous parameter sweeps.'
          },
          {
            term: 'Integration by Parts',
            traceId: 'd32-t4-ibp',
            description: '∫ u dv = uv − ∫ v du evaluates moments of exponential T₂ decoherence ∫₀^∞ t e^{-t/T₂} dt and pulse-weighted overlaps.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Integration connects continuous quantum hardware physics to discrete logical gates: superconducting and trapped-ion pulses implement R_y(π/2) whenever ∫ Ω(t)dt = π/2 regardless of pulse shape; Haar integration computes average gate fidelities and barren plateau variances; and improper integrals compute continuous wavepacket normalization and coherence lifetimes.',
        quantumDomains: [
          'Microwave & Laser Pulse-Area Gate Synthesis',
          'Parameter-Space & Haar Average Gate Fidelity',
          'Decoherence Lifetime Moments & Filter Functions',
          'Continuous-Variable Wavefunction Normalization'
        ],
        coreIdentityLatex:
          '\\int_0^1 \\frac{\\pi^2}{4}\\sin(\\pi t)\\,dt = \\frac{\\pi}{2}, \\qquad \\frac{2}{\\pi}\\int_0^{\\pi/2}\\cos^2\\!\\left(\\frac{\\theta}{2}\\right)d\\theta = \\frac{1}{2}+\\frac{1}{\\pi} = 0.8183'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\Theta = \\int_0^1 \\Omega(t)\\,dt, \\qquad \\bar{P} = \\frac{1}{b-a}\\int_a^b P(\\theta)\\,d\\theta, \\qquad \\int_0^1 t\\sin(\\pi t)\\,dt = \\frac{1}{\\pi}',
        steps: [
          {
            stepNumber: 1,
            title: 'Integrate Sinusoidal Pulse Envelope via u-Substitution',
            formulaLatex:
              '\\Theta_1 = \\int_0^1 \\frac{\\pi^2}{4}\\sin(\\pi t)\\,dt = \\left[-\\frac{\\pi}{4}\\cos(\\pi t)\\right]_0^1 = \\frac{\\pi}{4} - \\left(-\\frac{\\pi}{4}\\right) = \\frac{\\pi}{2}',
            explanation:
              'Substituting u = πt, du = π dt confirms the smooth pulse achieves an exact π/2 rotation angle.',
            traceIds: ['d32-t4-area', 'd32-t4-sub']
          },
          {
            stepNumber: 2,
            title: 'Integrate Parameter-Averaged Born Probability via Power Reduction',
            formulaLatex:
              '\\bar{P}_{00} = \\frac{2}{\\pi}\\int_0^{\\pi/2}\\frac{1+\\cos\\theta}{2}\\,d\\theta = \\frac{1}{\\pi}[\\theta + \\sin\\theta]_0^{\\pi/2} = \\frac{1}{2} + \\frac{1}{\\pi} = 0.8183',
            explanation:
              'Replaces cos²(θ/2) with (1+cos θ)/2 so the antiderivative is immediate.',
            traceIds: ['d32-t4-sub']
          },
          {
            stepNumber: 3,
            title: 'Evaluate First-Moment Pulse Centroid & T₂ Lifetime via Integration by Parts',
            formulaLatex:
              '\\int_0^1 t\\sin(\\pi t)\\,dt = \\left[-\\frac{t\\cos(\\pi t)}{\\pi}\\right]_0^1 + \\frac{1}{\\pi}\\int_0^1 \\cos(\\pi t)\\,dt = \\frac{1}{\\pi} + 0 = 0.3183',
            explanation:
              'Setting u = t, dv = sin(πt) dt reduces the integrand to an elementary cosine integral.',
            traceIds: ['d32-t4-ibp']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Pulse-Area Synthesis & Parameter-Averaged Fidelity Circuit (R_y(Θ₁), CNOT, R_z(Θ₃), H⊗H)',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩, we synthesize gate angles directly from definite pulse integrals: Layer 1 integrates a half-sine microwave pulse Ω₁(t) = (π²/4)sin(πt) on [0,1] to obtain Θ₁ = π/2 for U₁ = R_y(Θ₁) ⊗ I₂; Layer 2 applies U₂ = CNOT₀→₁ and computes time-averaged Bell fidelity F̄ = 0.5000 under linear dephasing; Layer 3 integrates a linear frequency chirp ω₃(t) = πt on [0,1] to obtain Θ₃ = π/2 for U₃ = I₂ ⊗ R_z(Θ₃); Layer 4 applies U₄ = H ⊗ H and evaluates the integration-by-parts pulse moment ∫₀¹ t sin(πt)dt = 1/π.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd32-t4-val-omega',
            symbol: 'Ω₁(t), ω₃(t)',
            latex: '\\Omega_1(t) = \\frac{\\pi^2}{4}\\sin(\\pi t), \\qquad \\omega_3(t) = \\pi t\\quad (t \\in [0, 1])',
            valueDisplay: 'Half-sine & linear-chirp envelopes',
            tag: 'User-Defined',
            explanation: 'Smooth physical control pulse shapes integrated over gate duration T = 1.'
          },
          {
            id: 'd32-t4-val-pi',
            symbol: '1/π',
            latex: '\\frac{1}{\\pi} \\approx 0.318310',
            valueDisplay: '0.318310',
            tag: 'Constant',
            explanation: 'Transcendental constant arising in both average probability 1/2 + 1/π and the pulse moment integral.'
          },
          {
            id: 'd32-t4-val-angles',
            symbol: 'Θ₁, Θ₃, P̄₀₀',
            latex: '\\Theta_1 = \\frac{\\pi}{2},\\; \\Theta_3 = \\frac{\\pi}{2},\\; \\bar{P}_{00} = 0.8183,\\; \\bar{F} = 0.5000',
            valueDisplay: 'Θ₁=Θ₃=π/2, P̄₀₀=0.8183, F̄=0.5000',
            tag: 'Formula-Defined',
            explanation: 'Exact definite integrals computed via Fundamental Theorem of Calculus and integration by parts.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Pulse Integral Θ₁ = ∫₀¹ (π²/4)sin(πt)dt = π/2 Drives U₁ = R_y(π/2) ⊗ I₂ (P̄₀₀ = 0.8183)',
            gateName: 'U₁ = R_y(Θ₁) ⊗ I₂',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\\\ 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '\\Theta_1 = \\int_0^1 \\frac{\\pi^2}{4}\\sin(\\pi t)\\,dt = \\frac{\\pi}{2}, \\qquad \\bar{P}_{00} = \\frac{2}{\\pi}\\int_0^{\\pi/2}\\cos^2\\!\\left(\\frac{\\theta}{2}\\right)d\\theta = \\frac{1}{2}+\\frac{1}{\\pi}',
            substitutionStepsLatex: [
              '\\Theta_1 = \\left[-\\frac{\\pi}{4}\\cos(\\pi t)\\right]_0^1 = -\\frac{\\pi}{4}(-1) - \\left(-\\frac{\\pi}{4}\\right)(1) = \\frac{\\pi}{2}',
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}[1,\\; 0,\\; 1,\\; 0]^T, \\qquad \\bar{P}_{00} = 0.5 + 0.3183 = 0.8183'
            ],
            arithmeticBreakdown: [
              'Half-sine pulse eliminates sharp turn-on harmonics while delivering exact integrated area π/2.',
              'Average |00⟩ probability as θ sweeps [0, π/2] is 1/2 + 1/π = 0.818310.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}[1, 0, 1, 0]^T, \\quad \\Theta_1 = \\frac{\\pi}{2},\\; \\bar{P}_{00} = 0.8183',
            probabilityVerificationLatex:
              '0.5 + 0.5 = 1.0000',
            traceTokens: [
              { tokenId: 'd32-t4-area', label: 'Θ₁ = π/2', latex: '\\Theta_1 = \\pi/2', role: 'intermediate' },
              { tokenId: 'd32-t4-sub', label: 'P̄₀₀ = 0.8183', latex: '\\bar{P}_{00} = 0.8183', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'U₂ = CNOT₀→₁ Forms Bell State |Φ⁺⟩ & Time-Averaged Dephasing Fidelity F̄ = 0.5000',
            gateName: 'U₂ = CNOT₀→₁',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = |\\Phi^+\\rangle, \\qquad \\bar{F} = \\int_0^1 \\cos^2\\!\\left(\\frac{\\pi t}{2}\\right)dt = \\int_0^1 \\frac{1 + \\cos(\\pi t)}{2}\\,dt = 0.5000',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}[1,\\; 0,\\; 0,\\; 1]^T = |\\Phi^+\\rangle',
              '\\bar{F} = \\left[\\frac{t}{2} + \\frac{\\sin(\\pi t)}{2\\pi}\\right]_0^1 = \\frac{1}{2} + 0 - 0 = 0.5000'
            ],
            arithmeticBreakdown: [
              'Under relative phase drift φ(t) = πt across [0,1], instantaneous Bell fidelity is F(t) = |⟨Φ⁺|(|00⟩+e^{iπt}|11⟩)/√2|² = cos²(πt/2).',
              'Integrating over [0,1] averages the cosine oscillation to zero, leaving exact average fidelity 0.5000.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}[1, 0, 0, 1]^T, \\quad \\bar{F} = 0.5000',
            probabilityVerificationLatex:
              '0.5 + 0.5 = 1.0000, \\quad \\int_0^1 \\cos^2(\\pi t/2)\\,dt = 0.5000',
            traceTokens: [
              { tokenId: 'd32-t4-sub', label: 'Avg Fidelity F̄ = 0.5000', latex: '\\bar{F}=0.5000', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Chirp Integral Θ₃ = ∫₀¹ πt dt = π/2 Drives U₃ = I₂ ⊗ R_z(π/2)',
            gateName: 'U₃ = I₂ ⊗ R_z(Θ₃)',
            matrixLatex:
              'U_3 = \\text{diag}(e^{-i\\pi/4},\\; e^{i\\pi/4},\\; e^{-i\\pi/4},\\; e^{i\\pi/4})',
            fullFormulaLatex:
              '\\Theta_3 = \\int_0^1 \\pi t\\,dt = \\left[\\frac{\\pi}{2}t^2\\right]_0^1 = \\frac{\\pi}{2}, \\qquad |\\psi_3\\rangle = U_3|\\psi_2\\rangle',
            substitutionStepsLatex: [
              '\\frac{1}{\\sqrt{2}}e^{-i\\pi/4} = \\frac{1}{\\sqrt{2}}\\left(\\frac{1-i}{\\sqrt{2}}\\right) = 0.5 - 0.5i, \\qquad \\frac{1}{\\sqrt{2}}e^{i\\pi/4} = 0.5 + 0.5i',
              '|\\psi_3\\rangle = [0.5 - 0.5i,\\; 0,\\; 0,\\; 0.5 + 0.5i]^T, \\qquad |\\langle\\Phi^+|\\psi_3\\rangle|^2 = \\cos^2(\\pi/4) = 0.5000'
            ],
            arithmeticBreakdown: [
              'Power rule antiderivative of πt is (π/2)t², giving exact accumulated phase Θ₃ = π/2.',
              'Born check: |0.5−0.5i|² + |0.5+0.5i|² = 0.50 + 0.50 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.5-0.5i,\\; 0,\\; 0,\\; 0.5+0.5i]^T, \\quad \\Theta_3 = \\frac{\\pi}{2}',
            probabilityVerificationLatex:
              '0.50 + 0.50 = 1.0000, \\quad F(|\\Phi^+\\rangle,|\\psi_3\\rangle) = 0.5000',
            traceTokens: [
              { tokenId: 'd32-t4-area', label: 'Θ₃ = ∫ πt dt = π/2', latex: '\\Theta_3 = \\pi/2', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'U₄ = H ⊗ H Converts Phase into Uniform Interference & Integration by Parts Gives Moment 1/π',
            gateName: 'U₄ = H ⊗ H',
            matrixLatex:
              'U_4 = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (H\\otimes H)|\\psi_3\\rangle, \\qquad \\int_0^1 t\\sin(\\pi t)\\,dt = \\frac{1}{\\pi} = 0.3183, \\qquad \\int_0^\\infty t e^{-t}\\,dt = 1',
            substitutionStepsLatex: [
              '\\psi_{4,00} = \\psi_{4,11} = \\frac{1}{2}[(0.5-0.5i) + (0.5+0.5i)] = 0.5000',
              '\\psi_{4,01} = \\psi_{4,10} = \\frac{1}{2}[(0.5-0.5i) - (0.5+0.5i)] = -0.5000i',
              '\\int_0^1 t\\sin(\\pi t)\\,dt = \\left[-\\frac{t\\cos(\\pi t)}{\\pi}\\right]_0^1 + \\frac{1}{\\pi}\\int_0^1\\cos(\\pi t)\\,dt = \\frac{1}{\\pi} = 0.3183'
            ],
            arithmeticBreakdown: [
              'Check norm: 0.5² + |−0.5i|² + |−0.5i|² + 0.5² = 0.25 + 0.25 + 0.25 + 0.25 = 1.0000.',
              'Integration by parts confirms the pulse first moment ∫₀¹ t sin(πt) dt = 1/π = 0.318310 and mean exponential decay time ∫₀^∞ t e^{-t} dt = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.5,\\; -0.5i,\\; -0.5i,\\; 0.5]^T, \\quad \\int_0^1 t\\sin(\\pi t)\\,dt = 0.3183',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd32-t4-ibp', label: 'IBP Moment = 1/π = 0.3183', latex: '\\int_0^1 t\\sin(\\pi t)dt = 1/\\pi', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\Theta_1 = \\Theta_3 = \\frac{\\pi}{2}, \\quad \\bar{P}_{00} = 0.8183, \\quad \\bar{F} = 0.5000, \\quad \\int_0^1 t\\sin(\\pi t)\\,dt = 0.3183'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) & SciPy (integrate.quad)',
        code: `import numpy as np
from scipy.integrate import quad
from qiskit.quantum_info import Statevector, Operator

Theta1, _ = quad(lambda t: (np.pi**2 / 4) * np.sin(np.pi * t), 0, 1)
Theta3, _ = quad(lambda t: np.pi * t, 0, 1)
P_avg, _ = quad(lambda th: (2 / np.pi) * np.cos(th / 2)**2, 0, np.pi / 2)
F_avg, _ = quad(lambda t: np.cos(np.pi * t / 2)**2, 0, 1)
ibp_moment, _ = quad(lambda t: t * np.sin(np.pi * t), 0, 1)

I2 = np.eye(2, dtype=complex)
Ry1 = np.array([[np.cos(Theta1/2), -np.sin(Theta1/2)], [np.sin(Theta1/2), np.cos(Theta1/2)]], dtype=complex)
Rz3 = np.diag([np.exp(-1j * Theta3 / 2), np.exp(1j * Theta3 / 2)])
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

ops = [Operator(np.kron(Ry1, I2)), Operator(CNOT), Operator(np.kron(I2, Rz3)), Operator(np.kron(H, H))]
psi = Statevector([1, 0, 0, 0])
for idx, U in enumerate(ops, start=1):
    psi = psi.evolve(U)
    print(f"Layer {idx}: {np.round(psi.data, 4)}")

print(f"Theta1={Theta1:.4f}, Theta3={Theta3:.4f}, P_avg={P_avg:.4f}, F_avg={F_avg:.4f}, IBP={ibp_moment:.4f}")`,
        expectedOutput: `Layer 1: [0.7071+0.j 0.    +0.j 0.7071+0.j 0.    +0.j]
Layer 2: [0.7071+0.j 0.    +0.j 0.    +0.j 0.7071+0.j]
Layer 3: [0.5-0.5j 0. +0.j  0. +0.j  0.5+0.5j]
Layer 4: [0.5+0.j  0. -0.5j 0. -0.5j 0.5+0.j ]
Theta1=1.5708, Theta3=1.5708, P_avg=0.8183, F_avg=0.5000, IBP=0.3183`
      },
      useCase: {
        title: 'Pulse-Level Control Calibration & Haar-Averaged Quantum Gate Benchmarking',
        libraryMapping:
          'Qiskit Pulse integrates sampled waveform envelopes `sum(samples) * dt` to calibrate π/2 and π microwave gates, while `scipy.integrate.quad` evaluates continuous noise filter functions and parameter-averaged fidelities.',
        algorithmicRole:
          'Allows hardware engineers to replace discontinuous rectangular pulses with smooth Gaussian or half-sine envelopes having identical integrated pulse area Θ = π/2, suppressing leakage to higher transmon levels.',
        classicalAnalogy:
          'Like computing total displacement ∫ v(t)dt from a smooth velocity profile in robotics or average signal power in DSP.'
      },
      recap: [
        'Definite integration computes exact pulse rotation area Θ = ∫₀ᵀ Ω(t)dt independent of envelope shape.',
        'Half-angle reduction cos²(θ/2) = (1 + cos θ)/2 turns Born probability averages into elementary cosine integrals.',
        'Integration by parts ∫ u dv = uv − ∫ v du solves polynomial-trig pulse moments and exponential decoherence lifetimes.',
        'Layer 4 H⊗H transforms relative phase e^{±iπ/4} into balanced [0.5, −0.5i, −0.5i, 0.5]ᵀ interference.'
      ],
      visualizationConfig: {
        mode: 'euler-roots',
        defaultTheta: 1.5708,
        defaultPhi: 0.7854,
        defaultRadius: 1,
        caption: 'Integrated pulse areas Θ₁ = π/2 and Θ₃ = π/2 rotate amplitudes cleanly onto the ±45° complex diagonal.'
      }
    }
  ]
};
