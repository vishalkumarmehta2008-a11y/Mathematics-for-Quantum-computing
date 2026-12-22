import { DayModule } from '../types/syllabus';

export const day33Module: DayModule = {
  dayNumber: 33,
  phaseTitle: 'Phase 5: Calculus, Differential Equations, Fourier & Group Theory (Days 32–38)',
  dayTheme: 'Partial Derivatives, Gradients, Jacobians, Hessian Critical Points & VQE Parameter-Shift Gradient Descent',
  auditSummaryFromPrevDay:
    'Day 32 Audit Passed (100% Compliant): All 4 single-variable calculus topics (Limits & Standard Differentiation, Chain Rule & Curvature, Taylor/Maclaurin Expansions, Definite & Indefinite Integration) verified against Page 5 of the syllabus with exact 4-layer 4×4 arithmetic, unique traceIds, complete value tags, and verified Qiskit Statevector code.',
  topics: [
    {
      id: 'd33-t1',
      dayNumber: 33,
      topicNumber: 1,
      title: 'Partial Derivatives & the Gradient Vector (∇f)',
      subtitle: 'Component-wise sensitivities ∂E/∂θ_j and steepest-ascent vector ∇E(θ) on multi-parameter VQE landscapes',
      definition: {
        intuition:
          'When a quantum cost function E(θ₁, …, θ_p) depends on multiple gate angles, the partial derivative ∂E/∂θ_j differentiates with respect to θ_j while freezing all other angles constant. Assembling all partial derivatives into a column vector produces the Gradient ∇E(θ), which points in the unique direction of steepest energy increase—so moving along −∇E(θ) decreases quantum energy as rapidly as possible.',
        formalLatex:
          '\\frac{\\partial E}{\\partial \\theta_j} = \\lim_{h\\to 0}\\frac{E(\\boldsymbol{\\theta} + h\\mathbf{e}_j) - E(\\boldsymbol{\\theta})}{h}, \\qquad \\nabla E(\\boldsymbol{\\theta}) = \\begin{pmatrix} \\partial E/\\partial\\theta_1 \\\\ \\vdots \\\\ \\partial E/\\partial\\theta_p \\end{pmatrix}',
        keyTerms: [
          {
            term: 'Partial Derivative ∂E/∂θ_j',
            traceId: 'd33-t1-part',
            description: 'Sensitivity of a quantum observable expectation to varying gate angle θ_j alone while holding every other circuit angle fixed.'
          },
          {
            term: 'Gradient Vector ∇E(θ)',
            traceId: 'd33-t1-grad',
            description: 'Vector of all partial derivatives pointing orthogonal to level curves in the direction of maximum rate of ascent.'
          },
          {
            term: 'Gradient Norm ‖∇E‖',
            traceId: 'd33-t1-norm',
            description: 'Euclidean length √(∑ (∂E/∂θ_j)²) measuring slope steepness; vanishes at stationary points and decays exponentially on barren plateaus.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Modern variational circuits contain dozens to thousands of rotation angles θ ∈ ℝ^p. The gradient vector ∇E(θ) guides every first-order VQE, QAOA, and Quantum Machine Learning optimizer (SGD, Adam, BFGS), and its variance Var(∂E/∂θ_j) diagnoses trainability versus barren plateaus.',
        quantumDomains: [
          'Multi-Parameter VQE Molecular Ground-State Search',
          'QAOA Layer-Wise Angle Optimization (γ, β)',
          'Barren Plateau Gradient-Variance Analysis',
          'Quantum Circuit Compilation & Gate Fidelity Maximization'
        ],
        coreIdentityLatex:
          '\\|\\nabla E(\\theta_1,\\theta_2)\\| = \\sqrt{\\left(\\frac{\\partial E}{\\partial\\theta_1}\\right)^2 + \\left(\\frac{\\partial E}{\\partial\\theta_2}\\right)^2}, \\qquad \\nabla E = \\mathbf{0} \\iff \\text{stationary point}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'E(\\theta_1,\\theta_2) = \\langle\\psi(\\theta_1,\\theta_2)|(Z_0 + Z_1 + 2Z_0Z_1)|\\psi(\\theta_1,\\theta_2)\\rangle, \\qquad \\nabla E = \\left[\\frac{\\partial E}{\\partial\\theta_1},\\; \\frac{\\partial E}{\\partial\\theta_2}\\right]^T',
        steps: [
          {
            stepNumber: 1,
            title: 'Expand Multi-Parameter Expectation into Trigonometric Coupling Terms',
            formulaLatex:
              'E(\\theta_1,\\theta_2) = a\\cos\\theta_1 + b\\cos\\theta_2 + c\\cos\\theta_1\\cos\\theta_2 + d\\sin\\theta_1\\sin\\theta_2',
            explanation:
              'Two-qubit gates entangle single-qubit angles, producing cross terms cos θ₁ cos θ₂ and sin θ₁ sin θ₂.',
            traceIds: ['d33-t1-part']
          },
          {
            stepNumber: 2,
            title: 'Differentiate Respectively With θ₂ Held Constant, Then θ₁ Held Constant',
            formulaLatex:
              '\\frac{\\partial}{\\partial\\theta_1}(\\cos\\theta_1\\cos\\theta_2) = -\\sin\\theta_1\\cos\\theta_2, \\qquad \\frac{\\partial}{\\partial\\theta_2}(\\cos\\theta_1\\cos\\theta_2) = -\\cos\\theta_1\\sin\\theta_2',
            explanation:
              'Treats the non-differentiated factor as an ordinary multiplicative constant.',
            traceIds: ['d33-t1-part', 'd33-t1-grad']
          },
          {
            stepNumber: 3,
            title: 'Assemble ∇E(θ₁, θ₂) and Compute Steepness ‖∇E‖',
            formulaLatex:
              '\\nabla E = \\begin{pmatrix} \\partial E/\\partial\\theta_1 \\\\ \\partial E/\\partial\\theta_2 \\end{pmatrix}, \\qquad \\|\\nabla E\\| = \\sqrt{g_1^2 + g_2^2}',
            explanation:
              'The vector −∇E gives the optimal simultaneous update direction for both qubits.',
            traceIds: ['d33-t1-grad', 'd33-t1-norm']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer 2-Parameter VQE Gradient Evolution on H = Z₀ + Z₁ + 2Z₀Z₁ at (θ₁, θ₂) = (π/3, π/2)',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ with 2-qubit Hamiltonian H = Z₀ + Z₁ + 2Z₀Z₁ = diag(4, −2, −2, 0), we evolve through four 4×4 layers parameterized by (θ₁, θ₂) = (π/3, π/2): U₁ = R_y(θ₁) ⊗ I₂, U₂ = I₂ ⊗ R_y(θ₂), U₃ = CNOT₀→₁, and U₄ = H ⊗ I₂. At each layer we derive closed-form E_m(θ₁, θ₂), evaluate ∇E_m(π/3, π/2), and compute gradient norm ‖∇E_m‖—seeing how CNOT couples sensitivities and H ⊗ I₂ collapses the landscape to cos(θ₁ − θ₂)!',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle, \\qquad (\\theta_1, \\theta_2) = \\left(\\frac{\\pi}{3},\\; \\frac{\\pi}{2}\\right), \\qquad H = \\text{diag}(4, -2, -2, 0)',
        taggedValues: [
          {
            id: 'd33-t1-val-angles',
            symbol: '(θ₁, θ₂)',
            latex: '\\theta_1 = \\frac{\\pi}{3}\\; (\\cos=0.5,\\;\\sin=\\tfrac{\\sqrt{3}}{2}), \\qquad \\theta_2 = \\frac{\\pi}{2}\\; (\\cos=0,\\;\\sin=1)',
            valueDisplay: '(π/3, π/2)',
            tag: 'User-Defined',
            explanation: 'Operating point where exact trigonometric values make every partial derivative clean.'
          },
          {
            id: 'd33-t1-val-h',
            symbol: 'H = Z₀+Z₁+2Z₀Z₁',
            latex: 'H = \\text{diag}(4,\\; -2,\\; -2,\\; 0)',
            valueDisplay: 'diag(4, −2, −2, 0)',
            tag: 'Constant',
            explanation: '2-qubit coupled Ising Hamiltonian with two-body ZZ interaction weight 2.'
          },
          {
            id: 'd33-t1-val-norms',
            symbol: '‖∇E‖',
            latex: '2.5981 \\to 2.1794 \\to 2.6458 \\to 0.7071',
            valueDisplay: '2.5981 → 2.1794 → 2.6458 → 0.7071',
            tag: 'Formula-Defined',
            explanation: 'Euclidean norm of the exact 2D gradient vector at (π/3, π/2) across all 4 layers.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'U₁(θ₁) = R_y(θ₁) ⊗ I₂: Only θ₁ Is Active (∇E₁ = [−2.5981, 0]ᵀ)',
            gateName: 'U₁ = R_y(θ₁) ⊗ I₂',
            matrixLatex:
              'U_1(\\theta_1) = R_y(\\theta_1) \\otimes I_2',
            fullFormulaLatex:
              'E_1(\\theta_1,\\theta_2) = 3\\cos\\theta_1 + 1, \\qquad \\nabla E_1 = \\begin{pmatrix} -3\\sin\\theta_1 \\\\ 0 \\end{pmatrix}',
            substitutionStepsLatex: [
              'E_1(\\pi/3, \\pi/2) = 3(0.5) + 1 = 2.5000',
              '\\frac{\\partial E_1}{\\partial\\theta_1} = -3\\left(\\frac{\\sqrt{3}}{2}\\right) = -2.5981, \\quad \\frac{\\partial E_1}{\\partial\\theta_2} = 0, \\quad \\|\\nabla E_1\\| = 2.5981'
            ],
            arithmeticBreakdown: [
              'Since θ₂ has not yet entered the circuit, ∂E₁/∂θ₂ = 0 identically.',
              'Expectation ⟨Z₀⟩ = ⟨Z₀Z₁⟩ = cos θ₁ and ⟨Z₁⟩ = 1 yield E₁ = 3 cos θ₁ + 1 = 2.5000.'
            ],
            outputStateLatex:
              'E_1 = 2.5000, \\quad \\nabla E_1 = [-2.5981,\\; 0]^T, \\quad \\|\\nabla E_1\\| = 2.5981',
            probabilityVerificationLatex:
              '0.75 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd33-t1-grad', label: '∇E₁ = [−2.5981, 0]ᵀ', latex: '\\nabla E_1=[-2.5981,0]^T', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'U₂(θ₂) = I₂ ⊗ R_y(θ₂): Bilinear ZZ Coupling Produces ∇E₂ = [−0.8660, −2.0000]ᵀ',
            gateName: 'U₂ = I₂ ⊗ R_y(θ₂)',
            matrixLatex:
              'U_2(\\theta_2) = I_2 \\otimes R_y(\\theta_2)',
            fullFormulaLatex:
              'E_2(\\theta_1,\\theta_2) = \\cos\\theta_1 + \\cos\\theta_2 + 2\\cos\\theta_1\\cos\\theta_2, \\quad \\nabla E_2 = \\begin{pmatrix} -\\sin\\theta_1(1 + 2\\cos\\theta_2) \\\\ -\\sin\\theta_2(1 + 2\\cos\\theta_1) \\end{pmatrix}',
            substitutionStepsLatex: [
              'E_2(\\pi/3, \\pi/2) = 0.5 + 0 + 2(0.5)(0) = 0.5000',
              '\\frac{\\partial E_2}{\\partial\\theta_1} = -\\frac{\\sqrt{3}}{2}(1 + 0) = -0.8660, \\qquad \\frac{\\partial E_2}{\\partial\\theta_2} = -(1)(1 + 2(0.5)) = -2.0000',
              '\\|\\nabla E_2\\| = \\sqrt{(-0.8660)^2 + (-2.0000)^2} = \\sqrt{0.75 + 4.00} = \\sqrt{4.75} = 2.1794'
            ],
            arithmeticBreakdown: [
              'Freezing θ₂ = π/2 kills the 2 cos θ₂ factor in ∂E₂/∂θ₁, leaving −√3/2 = −0.8660.',
              'Freezing θ₁ = π/3 leaves (1 + 2(0.5)) = 2 in ∂E₂/∂θ₂ = −2.0000.'
            ],
            outputStateLatex:
              'E_2 = 0.5000, \\quad \\nabla E_2 = [-0.8660,\\; -2.0000]^T, \\quad \\|\\nabla E_2\\| = 2.1794',
            probabilityVerificationLatex:
              '0.375 + 0.375 + 0.125 + 0.125 = 1.0000',
            traceTokens: [
              { tokenId: 'd33-t1-part', label: '∂E₂/∂θ₂ = −2.0000', latex: '\\partial E_2/\\partial\\theta_2=-2', role: 'intermediate' },
              { tokenId: 'd33-t1-norm', label: '‖∇E₂‖ = 2.1794', latex: '\\|\\nabla E_2\\|=2.1794', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'U₃ = CNOT₀→₁ Swaps Z₁ ↔ Z₀Z₁, Shifting Steepest Slope to ∂E₃/∂θ₂ = −2.5000',
            gateName: 'U₃ = CNOT₀→₁',
            matrixLatex:
              'U_3 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'E_3(\\theta_1,\\theta_2) = \\cos\\theta_1 + \\cos\\theta_1\\cos\\theta_2 + 2\\cos\\theta_2, \\quad \\nabla E_3 = \\begin{pmatrix} -\\sin\\theta_1(1 + \\cos\\theta_2) \\\\ -\\sin\\theta_2(\\cos\\theta_1 + 2) \\end{pmatrix}',
            substitutionStepsLatex: [
              'E_3(\\pi/3, \\pi/2) = 0.5 + (0.5)(0) + 2(0) = 0.5000',
              '\\frac{\\partial E_3}{\\partial\\theta_1} = -\\frac{\\sqrt{3}}{2}(1 + 0) = -0.8660, \\qquad \\frac{\\partial E_3}{\\partial\\theta_2} = -(1)(0.5 + 2) = -2.5000',
              '\\|\\nabla E_3\\| = \\sqrt{0.75 + 6.25} = \\sqrt{7} = 2.6458'
            ],
            arithmeticBreakdown: [
              'Heisenberg conjugation by CNOT swaps ⟨Z₁⟩ = cos θ₁ cos θ₂ and ⟨Z₀Z₁⟩ = cos θ₂.',
              'Gradient magnitude grows from √4.75 = 2.1794 to √7 = 2.6458.'
            ],
            outputStateLatex:
              'E_3 = 0.5000, \\quad \\nabla E_3 = [-0.8660,\\; -2.5000]^T, \\quad \\|\\nabla E_3\\| = 2.6458',
            probabilityVerificationLatex:
              '0.375 + 0.375 + 0.125 + 0.125 = 1.0000',
            traceTokens: [
              { tokenId: 'd33-t1-grad', label: '∇E₃ = [−0.8660, −2.5000]ᵀ', latex: '\\nabla E_3=[-0.8660,-2.5]^T', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'U₄ = H ⊗ I₂ Cancels ⟨Z₀Z₁⟩ & Yields Symmetric Difference Wave E₄ = cos(θ₁ − θ₂)',
            gateName: 'U₄ = H ⊗ I₂',
            matrixLatex:
              'U_4 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              'E_4(\\theta_1,\\theta_2) = \\sin\\theta_1\\sin\\theta_2 + \\cos\\theta_1\\cos\\theta_2 = \\cos(\\theta_1 - \\theta_2), \\quad \\nabla E_4 = \\begin{pmatrix} -\\sin(\\theta_1 - \\theta_2) \\\\ +\\sin(\\theta_1 - \\theta_2) \\end{pmatrix}',
            substitutionStepsLatex: [
              'E_4(\\pi/3, \\pi/2) = \\cos(-\\pi/6) = \\frac{\\sqrt{3}}{2} = 0.8660',
              '\\frac{\\partial E_4}{\\partial\\theta_1} = -\\sin(-\\pi/6) = +0.5000, \\qquad \\frac{\\partial E_4}{\\partial\\theta_2} = +\\sin(-\\pi/6) = -0.5000',
              '\\|\\nabla E_4\\| = \\sqrt{0.5^2 + (-0.5)^2} = \\frac{1}{\\sqrt{2}} = 0.7071'
            ],
            arithmeticBreakdown: [
              'Cosine angle-difference identity cos(θ₁−θ₂) = cos θ₁ cos θ₂ + sin θ₁ sin θ₂ simplifies E₄ cleanly.',
              'Opposite-sign partial derivatives [+0.5, −0.5]ᵀ show that shifting both angles together along θ₁ = θ₂ + c is a flat zero-slope ridge!'
            ],
            outputStateLatex:
              'E_4 = 0.8660, \\quad \\nabla E_4 = [+0.5000,\\; -0.5000]^T, \\quad \\|\\nabla E_4\\| = 0.7071',
            probabilityVerificationLatex:
              '0.4665 + 0.4665 + 0.0335 + 0.0335 = 1.0000, \\quad \\|\\nabla E_4\\| = 0.7071',
            traceTokens: [
              { tokenId: 'd33-t1-grad', label: '∇E₄ = [+0.5, −0.5]ᵀ', latex: '\\nabla E_4=[0.5,-0.5]^T', role: 'intermediate' },
              { tokenId: 'd33-t1-norm', label: '‖∇E₄‖ = 0.7071', latex: '\\|\\nabla E_4\\|=0.7071', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\nabla E_4(\\pi/3, \\pi/2) = [+0.5000,\\; -0.5000]^T, \\qquad \\|\\nabla E\\|: 2.5981 \\to 2.1794 \\to 2.6458 \\to 0.7071'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H_obs = Operator(np.diag([4, -2, -2, 0]))
I2 = np.eye(2, dtype=complex)
H_gate = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

def Ry(th):
    return np.array([[np.cos(th/2), -np.sin(th/2)], [np.sin(th/2), np.cos(th/2)]], dtype=complex)

def energies(t1, t2):
    ops = [Operator(np.kron(Ry(t1), I2)), Operator(np.kron(I2, Ry(t2))), Operator(CNOT), Operator(np.kron(H_gate, I2))]
    psi = Statevector([1, 0, 0, 0])
    out = []
    for U in ops:
        psi = psi.evolve(U)
        out.append(float(np.real(psi.expectation_value(H_obs))))
    return np.array(out)

t1, t2, eps = np.pi/3, np.pi/2, 1e-6
E0 = energies(t1, t2)
g1 = (energies(t1 + eps, t2) - energies(t1 - eps, t2)) / (2 * eps)
g2 = (energies(t1, t2 + eps) - energies(t1, t2 - eps)) / (2 * eps)
for i in range(4):
    norm = np.hypot(g1[i], g2[i])
    print(f"Layer {i+1}: E={E0[i]:.4f}, grad=[{g1[i]:+.4f}, {g2[i]:+.4f}], ||grad||={norm:.4f}")`,
        expectedOutput: `Layer 1: E=2.5000, grad=[-2.5981, +0.0000], ||grad||=2.5981
Layer 2: E=0.5000, grad=[-0.8660, -2.0000], ||grad||=2.1794
Layer 3: E=0.5000, grad=[-0.8660, -2.5000], ||grad||=2.6458
Layer 4: E=0.8660, grad=[+0.5000, -0.5000], ||grad||=0.7071`
      },
      useCase: {
        title: 'Multi-Parameter VQE Energy Minimization & Symmetry-Ridge Detection',
        libraryMapping:
          'PennyLane (`qml.grad(cost_fn)(params)`) and Qiskit (`ParamShiftEstimatorGradient`) return the exact gradient vector ∇E(θ) for arbitrary multi-qubit Hamiltonians.',
        algorithmicRole:
          'When partial derivatives satisfy ∂E/∂θ₁ = −∂E/∂θ₂ (as in Layer 4), the ansatz has a redundant symmetry direction θ₁ + θ₂ that can be pruned to shrink circuit parameter count.',
        classicalAnalogy:
          'Directly matches multivariable gradient computation in neural network loss landscapes.'
      },
      recap: [
        'Partial derivative ∂E/∂θ_j differentiates with respect to θ_j while holding all other angles constant.',
        'The gradient ∇E points in the steepest ascent direction; −∇E gives the steepest descent direction.',
        'Entangling gates like CNOT and Hadamard reshape cross-parameter couplings cos θ₁ cos θ₂ and sin θ₁ sin θ₂.',
        'A vanishing directional sum of partials (e.g. [+0.5, −0.5]ᵀ) reveals a flat symmetry ridge along (1, 1).'
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 1.0472,
        defaultPhi: 1.5708,
        defaultRadius: 1,
        caption: 'Two-parameter angle space (θ₁ = π/3, θ₂ = π/2) yields exact gradient norm 0.7071 perpendicular to the flat ridge θ₁ − θ₂ = const.'
      }
    },
    {
      id: 'd33-t2',
      dayNumber: 33,
      topicNumber: 2,
      title: 'Directional Derivatives & Jacobian Matrices',
      subtitle: 'Rate of change D_û f = ∇f · û along arbitrary directions and multi-observable Jacobian J_ij = ∂y_i/∂θ_j',
      definition: {
        intuition:
          'The directional derivative D_û f = ∇f · û tells you how fast a scalar function changes when stepping along any unit direction û (‖û‖ = 1). When a quantum circuit outputs a vector of m observables y(θ) = [⟨Z₀⟩, ⟨Z₁⟩, …]ᵀ, stacking every observable’s gradient as a row forms the m×p Jacobian matrix J(θ), whose determinant det(J) measures local area distortion and full-rank controllability.',
        formalLatex:
          'D_{\\hat{\\mathbf{u}}} f(\\boldsymbol{\\theta}) = \\nabla f(\\boldsymbol{\\theta}) \\cdot \\hat{\\mathbf{u}}, \\qquad J(\\boldsymbol{\\theta}) = \\begin{pmatrix} \\frac{\\partial y_1}{\\partial\\theta_1} & \\frac{\\partial y_1}{\\partial\\theta_2} \\\\ \\frac{\\partial y_2}{\\partial\\theta_1} & \\frac{\\partial y_2}{\\partial\\theta_2} \\end{pmatrix}, \\qquad \\dot{\\mathbf{y}} = J(\\boldsymbol{\\theta})\\dot{\\boldsymbol{\\theta}}',
        keyTerms: [
          {
            term: 'Directional Derivative D_û f',
            traceId: 'd33-t2-dir',
            description: 'Projection ∇f · û along unit vector û (‖û‖ = 1); maximized at +‖∇f‖ when û ∥ ∇f and zero along level-set tangents.'
          },
          {
            term: 'Jacobian Matrix J(θ)',
            traceId: 'd33-t2-jac',
            description: 'Best local linear approximation dy ≈ J(θ) dθ mapping infinitesimal circuit angle perturbations to multi-observable response vectors.'
          },
          {
            term: 'Jacobian Determinant det(J)',
            traceId: 'd33-t2-det',
            description: 'Signed area-scaling factor of the parameter-to-observable map; det(J) ≠ 0 guarantees local invertibility and independent 2-qubit control.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'In Quantum Feature Maps, Quantum Natural Gradient (QNG), and multi-target pulse calibration, a circuit produces a vector of observables y(θ) or statevector amplitudes ψ(θ). The Jacobian J(θ) builds the Quantum Fisher Information Matrix (Fubini–Study metric g_ij = Re(J†J) − …), checks local expressibility via rank(J), and maps parameter updates to simultaneous observable shifts.',
        quantumDomains: [
          'Quantum Natural Gradient & Fubini–Study Metric Tensor',
          'Multi-Observable Quantum Machine Learning Feature Maps',
          'Local Controllability & Expressibility Rank Analysis',
          'Simultaneous Multi-Qubit Calibration via Newton’s Method'
        ],
        coreIdentityLatex:
          '\\mathbf{y}(\\theta_1,\\theta_2) = \\begin{pmatrix} \\langle Z_0\\rangle \\\\ \\langle Z_1\\rangle \\end{pmatrix}, \\qquad \\delta\\mathbf{y} \\approx J(\\theta_1,\\theta_2)\\,\\delta\\boldsymbol{\\theta}, \\qquad |\\det J| = \\text{local area stretch}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'J_{ij}(\\boldsymbol{\\theta}) = \\frac{\\partial y_i}{\\partial\\theta_j}, \\qquad D_{\\hat{\\mathbf{u}}} \\mathbf{y} = J(\\boldsymbol{\\theta})\\hat{\\mathbf{u}}, \\qquad \\det(J) = J_{11}J_{22} - J_{12}J_{21}',
        steps: [
          {
            stepNumber: 1,
            title: 'Write the Vector-Valued Observable Map y(θ₁, θ₂) = [⟨Z₀⟩, ⟨Z₁⟩]ᵀ',
            formulaLatex:
              'y_1(\\theta_1,\\theta_2) = \\langle\\psi|Z_0|\\psi\\rangle, \\qquad y_2(\\theta_1,\\theta_2) = \\langle\\psi|Z_1|\\psi\\rangle',
            explanation:
              'Defines a smooth map from the 2D angle torus T² to the 2D observable square [−1, 1]².',
            traceIds: ['d33-t2-jac']
          },
          {
            stepNumber: 2,
            title: 'Differentiate Each Row to Build the 2×2 Jacobian J(θ₁, θ₂)',
            formulaLatex:
              'J = \\begin{pmatrix} \\partial y_1/\\partial\\theta_1 & \\partial y_1/\\partial\\theta_2 \\\\ \\partial y_2/\\partial\\theta_1 & \\partial y_2/\\partial\\theta_2 \\end{pmatrix}',
            explanation:
              'Row 1 is ∇y₁ᵀ and Row 2 is ∇y₂ᵀ; off-diagonal entries measure cross-qubit entangling sensitivity.',
            traceIds: ['d33-t2-jac', 'd33-t2-det']
          },
          {
            stepNumber: 3,
            title: 'Evaluate det(J) and Directional Velocity J û Along û = [0.6, 0.8]ᵀ',
            formulaLatex:
              'D_{\\hat{\\mathbf{u}}}\\mathbf{y} = J\\begin{pmatrix} 0.6 \\\\ 0.8 \\end{pmatrix}, \\qquad \\|\\hat{\\mathbf{u}}\\| = \\sqrt{0.6^2 + 0.8^2} = 1',
            explanation:
              'Verifies unit length of û before computing the exact vector directional derivative.',
            traceIds: ['d33-t2-dir', 'd33-t2-det']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer 2×2 Observable Jacobian J(θ₁, θ₂) & Directional Velocity Along û = [0.6, 0.8]ᵀ at (π/4, π/3)',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ at (θ₁, θ₂) = (π/4, π/3) with unit step direction û = [0.6, 0.8]ᵀ, we track the 2-component observable map y = [⟨Z₀⟩, ⟨Z₁⟩]ᵀ through four 4×4 layers: U₁ = R_y(θ₁) ⊗ I₂, U₂ = I₂ ⊗ R_y(θ₂), U₃ = CNOT₀→₁, and U₄ = H ⊗ I₂. At every layer we compute the exact 2×2 Jacobian J_m, its determinant det(J_m) (orientation & local area stretch), and the directional derivative vector J_m û.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle, \\qquad (\\theta_1,\\theta_2)=\\left(\\frac{\\pi}{4},\\frac{\\pi}{3}\\right), \\qquad \\hat{\\mathbf{u}} = \\begin{pmatrix} 0.6 \\\\ 0.8 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd33-t2-val-pt',
            symbol: '(θ₁, θ₂), û',
            latex: '\\theta_1 = \\frac{\\pi}{4},\\; \\theta_2 = \\frac{\\pi}{3},\\; \\hat{\\mathbf{u}} = [0.6,\\; 0.8]^T',
            valueDisplay: '(π/4, π/3), û = [0.6, 0.8]ᵀ',
            tag: 'User-Defined',
            explanation: 'Operating angles and Pythagorean unit direction vector (0.6² + 0.8² = 1).'
          },
          {
            id: 'd33-t2-val-trig',
            symbol: 'sin/cos values',
            latex: '\\sin\\tfrac{\\pi}{4}=\\cos\\tfrac{\\pi}{4}=\\frac{\\sqrt{2}}{2}, \\quad \\cos\\tfrac{\\pi}{3}=0.5,\\; \\sin\\tfrac{\\pi}{3}=\\frac{\\sqrt{3}}{2}',
            valueDisplay: '0.7071, 0.5000, 0.8660',
            tag: 'Constant',
            explanation: 'Exact trigonometric constants entering the 2×2 Jacobian entries.'
          },
          {
            id: 'd33-t2-val-det',
            symbol: 'det(J)',
            latex: '0.0000 \\to +0.6124 \\to +0.4330 \\to -0.2500',
            valueDisplay: '0 → +0.6124 → +0.4330 → −0.2500',
            tag: 'Formula-Defined',
            explanation: 'Signed Jacobian determinant tracking rank jump (1 → 2), compression, and orientation flip.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'U₁ = R_y(θ₁) ⊗ I₂: Rank-1 Singular Jacobian (det J₁ = 0)',
            gateName: 'U₁ = R_y(θ₁) ⊗ I₂',
            matrixLatex:
              'J_1 = \\begin{pmatrix} -\\sin\\theta_1 & 0 \\\\ 0 & 0 \\end{pmatrix} = \\begin{pmatrix} -0.7071 & 0 \\\\ 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '\\mathbf{y}_1 = [\\cos\\theta_1,\\; 1]^T, \\qquad \\det(J_1) = 0, \\qquad D_{\\hat{\\mathbf{u}}}\\mathbf{y}_1 = J_1\\hat{\\mathbf{u}}',
            substitutionStepsLatex: [
              '\\mathbf{y}_1(\\pi/4,\\pi/3) = [0.7071,\\; 1.0000]^T',
              'J_1\\hat{\\mathbf{u}} = [(-0.7071)(0.6),\\; 0]^T = [-0.4243,\\; 0]^T, \\qquad \\det(J_1) = 0'
            ],
            arithmeticBreakdown: [
              'Second row of J₁ is zero because qubit 1 is untouched; det(J₁) = 0 means y₁ is locally restricted to a 1D line.'
            ],
            outputStateLatex:
              '\\mathbf{y}_1 = [0.7071, 1]^T, \\quad \\det(J_1) = 0, \\quad D_{\\hat{\\mathbf{u}}}\\mathbf{y}_1 = [-0.4243, 0]^T',
            probabilityVerificationLatex:
              '\\text{rank}(J_1) = 1 < 2, \\quad \\|\\hat{\\mathbf{u}}\\|^2 = 0.36 + 0.64 = 1.0000',
            traceTokens: [
              { tokenId: 'd33-t2-det', label: 'det(J₁) = 0 (Rank 1)', latex: '\\det(J_1)=0', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'U₂ = I₂ ⊗ R_y(θ₂): Diagonal Full-Rank Jacobian (det J₂ = +0.6124)',
            gateName: 'U₂ = I₂ ⊗ R_y(θ₂)',
            matrixLatex:
              'J_2 = \\begin{pmatrix} -\\sin\\theta_1 & 0 \\\\ 0 & -\\sin\\theta_2 \\end{pmatrix} = \\begin{pmatrix} -0.7071 & 0 \\\\ 0 & -0.8660 \\end{pmatrix}',
            fullFormulaLatex:
              '\\mathbf{y}_2 = [\\cos\\theta_1,\\; \\cos\\theta_2]^T, \\qquad \\det(J_2) = \\sin\\theta_1\\sin\\theta_2, \\qquad D_{\\hat{\\mathbf{u}}}\\mathbf{y}_2 = J_2\\hat{\\mathbf{u}}',
            substitutionStepsLatex: [
              '\\det(J_2) = (-0.7071)(-0.8660) = \\frac{\\sqrt{6}}{4} = +0.6124 > 0',
              'J_2\\hat{\\mathbf{u}} = [(-0.7071)(0.6),\\; (-0.8660)(0.8)]^T = [-0.4243,\\; -0.6928]^T'
            ],
            arithmeticBreakdown: [
              'Diagonal structure confirms independent control over ⟨Z₀⟩ and ⟨Z₁⟩ with non-zero Jacobian determinant +0.6124.',
              'For scalar sum f₂ = y₁ + y₂, directional derivative is D_û f₂ = −0.4243 − 0.6928 = −1.1171.'
            ],
            outputStateLatex:
              '\\mathbf{y}_2 = [0.7071, 0.5000]^T, \\quad \\det(J_2) = +0.6124, \\quad J_2\\hat{\\mathbf{u}} = [-0.4243, -0.6928]^T',
            probabilityVerificationLatex:
              '\\det(J_2) = \\sqrt{6}/4 = 0.6124 \\neq 0 \\implies \\text{locally invertible}',
            traceTokens: [
              { tokenId: 'd33-t2-jac', label: 'Full-Rank J₂', latex: '\\text{rank}(J_2)=2', role: 'intermediate' },
              { tokenId: 'd33-t2-det', label: 'det(J₂) = +0.6124', latex: '\\det(J_2)=+0.6124', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'U₃ = CNOT₀→₁ Creates Lower-Triangular Cross-Coupling (det J₃ = +0.4330)',
            gateName: 'U₃ = CNOT₀→₁',
            matrixLatex:
              'J_3 = \\begin{pmatrix} -\\sin\\theta_1 & 0 \\\\ -\\sin\\theta_1\\cos\\theta_2 & -\\cos\\theta_1\\sin\\theta_2 \\end{pmatrix} = \\begin{pmatrix} -0.7071 & 0 \\\\ -0.3536 & -0.6124 \\end{pmatrix}',
            fullFormulaLatex:
              '\\mathbf{y}_3 = [\\cos\\theta_1,\\; \\cos\\theta_1\\cos\\theta_2]^T, \\qquad \\det(J_3) = \\frac{1}{2}\\sin(2\\theta_1)\\sin\\theta_2',
            substitutionStepsLatex: [
              '\\det(J_3) = (-0.7071)(-0.6124) - 0 = \\frac{\\sqrt{3}}{4} = +0.4330',
              'J_3\\hat{\\mathbf{u}} = [(-0.7071)(0.6),\\; (-0.3536)(0.6) + (-0.6124)(0.8)]^T = [-0.4243,\\; -0.7020]^T'
            ],
            arithmeticBreakdown: [
              'Off-diagonal entry J₃,₂₁ = −sin(π/4)cos(π/3) = −0.3536 quantifies how changing θ₁ now perturbs qubit 1 via CNOT!',
              'Row 2 directional rate: −0.2121 − 0.4899 = −0.7020.'
            ],
            outputStateLatex:
              '\\mathbf{y}_3 = [0.7071, 0.3536]^T, \\quad \\det(J_3) = +0.4330, \\quad J_3\\hat{\\mathbf{u}} = [-0.4243, -0.7020]^T',
            probabilityVerificationLatex:
              '\\det(J_3) = \\sqrt{3}/4 = 0.4330',
            traceTokens: [
              { tokenId: 'd33-t2-jac', label: 'Off-diag J₂₁=−0.3536', latex: 'J_{3,21}=-0.3536', role: 'intermediate' },
              { tokenId: 'd33-t2-det', label: 'det(J₃) = +0.4330', latex: '\\det(J_3)=+0.4330', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'U₄ = H ⊗ I₂ Fills Both Off-Diagonals & Flips Orientation (det J₄ = −0.2500)',
            gateName: 'U₄ = H ⊗ I₂',
            matrixLatex:
              'J_4 = \\begin{pmatrix} \\cos\\theta_1\\sin\\theta_2 & \\sin\\theta_1\\cos\\theta_2 \\\\ -\\sin\\theta_1\\cos\\theta_2 & -\\cos\\theta_1\\sin\\theta_2 \\end{pmatrix} = \\begin{pmatrix} 0.6124 & 0.3536 \\\\ -0.3536 & -0.6124 \\end{pmatrix}',
            fullFormulaLatex:
              '\\mathbf{y}_4 = [\\sin\\theta_1\\sin\\theta_2,\\; \\cos\\theta_1\\cos\\theta_2]^T, \\qquad \\det(J_4) = \\sin^2\\theta_1\\cos^2\\theta_2 - \\cos^2\\theta_1\\sin^2\\theta_2',
            substitutionStepsLatex: [
              '\\det(J_4) = (0.6124)(-0.6124) - (0.3536)(-0.3536) = -0.3750 + 0.1250 = -0.2500',
              '(J_4\\hat{\\mathbf{u}})_1 = (0.6124)(0.6) + (0.3536)(0.8) = 0.3674 + 0.2828 = +0.6503',
              '(J_4\\hat{\\mathbf{u}})_2 = (-0.3536)(0.6) + (-0.6124)(0.8) = -0.2121 - 0.4899 = -0.7020'
            ],
            arithmeticBreakdown: [
              'Exact algebra: sin²(π/4)cos²(π/3) − cos²(π/4)sin²(π/3) = (1/2)(1/4) − (1/2)(3/4) = 1/8 − 3/8 = −1/4 = −0.2500!',
              'Negative determinant signals that U₄ reversed local orientation in observable space while keeping full rank 2.'
            ],
            outputStateLatex:
              '\\mathbf{y}_4 = [0.6124, 0.3536]^T, \\quad \\det(J_4) = -0.2500, \\quad J_4\\hat{\\mathbf{u}} = [+0.6503, -0.7020]^T',
            probabilityVerificationLatex:
              '\\det(J_4) = -0.2500 \\neq 0, \\quad \\mathbf{y}_4 \\in [-1, 1]^2',
            traceTokens: [
              { tokenId: 'd33-t2-dir', label: 'J₄û = [+0.6503, −0.7020]ᵀ', latex: 'J_4\\hat{\\mathbf{u}}=[0.6503,-0.7020]^T', role: 'intermediate' },
              { tokenId: 'd33-t2-det', label: 'det(J₄) = −0.2500', latex: '\\det(J_4)=-0.2500', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\det(J):\\; 0 \\to +0.6124 \\to +0.4330 \\to -0.2500, \\qquad D_{\\hat{\\mathbf{u}}}\\mathbf{y}_4 = [+0.6503,\\; -0.7020]^T'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

Z0 = Operator(np.diag([1, 1, -1, -1]))
Z1 = Operator(np.diag([1, -1, 1, -1]))
I2 = np.eye(2, dtype=complex)
H_gate = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

def Ry(th):
    return np.array([[np.cos(th/2), -np.sin(th/2)], [np.sin(th/2), np.cos(th/2)]], dtype=complex)

def obs_vec(t1, t2):
    ops = [Operator(np.kron(Ry(t1), I2)), Operator(np.kron(I2, Ry(t2))), Operator(CNOT), Operator(np.kron(H_gate, I2))]
    psi = Statevector([1, 0, 0, 0])
    out = []
    for U in ops:
        psi = psi.evolve(U)
        out.append([float(np.real(psi.expectation_value(Z0))), float(np.real(psi.expectation_value(Z1)))])
    return np.array(out)

t1, t2, eps = np.pi/4, np.pi/3, 1e-6
u_hat = np.array([0.6, 0.8])
d1 = (obs_vec(t1 + eps, t2) - obs_vec(t1 - eps, t2)) / (2 * eps)
d2 = (obs_vec(t1, t2 + eps) - obs_vec(t1, t2 - eps)) / (2 * eps)
for i in range(4):
    J = np.column_stack([d1[i], d2[i]])
    print(f"Layer {i+1}: det(J)={np.linalg.det(J):+.4f}, J@u={np.round(J @ u_hat, 4)}")`,
        expectedOutput: `Layer 1: det(J)=+0.0000, J@u=[-0.4243  0.    ]
Layer 2: det(J)=+0.6124, J@u=[-0.4243 -0.6928]
Layer 3: det(J)=+0.4330, J@u=[-0.4243 -0.702 ]
Layer 4: det(J)=-0.2500, J@u=[ 0.6503 -0.702 ]`
      },
      useCase: {
        title: 'Quantum Natural Gradient (Fubini–Study Metric) & Multi-Qubit Feature Map Jacobians',
        libraryMapping:
          'PennyLane computes vector-valued Jacobians directly via `qml.jacobian(qnode)(params)`, while `qml.metric_tensor` uses statevector Jacobians to construct the Quantum Fisher Information matrix.',
        algorithmicRole:
          'Monitoring rank(J) and |det(J)| certifies that a variational circuit is not trapped in a locally redundant subspace where multiple angles collapse onto the same observable direction.',
        classicalAnalogy:
          'Identical to robot manipulator Jacobians J(q) mapping joint velocities to end-effector velocities, where det(J) = 0 marks a kinematic singularity.'
      },
      recap: [
        'Directional derivative D_û f = ∇f · û requires a unit vector ‖û‖ = 1.',
        'The Jacobian J_ij = ∂y_i/∂θ_j organizes gradients of m observables into an m×p linear sensitivity matrix.',
        'det(J) = 0 indicates local rank deficiency (Layer 1); det(J) ≠ 0 certifies full-rank local controllability.',
        'Negative det(J) (Layer 4, −0.2500) signals an orientation reversal of the parameter-to-observable mapping.'
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 0.7854,
        defaultPhi: 1.0472,
        defaultRadius: 1,
        caption: 'Linear map J(π/4, π/3) stretches and flips local area in observable space by factor det(J₄) = −0.2500.'
      }
    },
    {
      id: 'd33-t3',
      dayNumber: 33,
      topicNumber: 3,
      title: 'Hessian Matrix & Multivariable Optimization Conditions',
      subtitle: 'Second-derivative matrix H_ij = ∂²E/(∂θ_i∂θ_j) classifying local minima, maxima, saddle points & valleys',
      definition: {
        intuition:
          'At a stationary point where ∇E(θ*) = 0, the first derivative cannot distinguish a ground-state minimum from an energy peak or a saddle point. The symmetric Hessian matrix H_ij = ∂²E/(∂θ_i∂θ_j) captures curvature in every direction: all positive eigenvalues (H ≻ 0) certify a strict local minimum, all negative (H ≺ 0) certify a strict local maximum, and mixed signs (det H < 0) expose a saddle point.',
        formalLatex:
          'H(\\boldsymbol{\\theta}) = \\begin{pmatrix} \\frac{\\partial^2 E}{\\partial\\theta_1^2} & \\frac{\\partial^2 E}{\\partial\\theta_1\\partial\\theta_2} \\\\ \\frac{\\partial^2 E}{\\partial\\theta_2\\partial\\theta_1} & \\frac{\\partial^2 E}{\\partial\\theta_2^2} \\end{pmatrix}, \\qquad \\det(H) = H_{11}H_{22} - H_{12}^2',
        keyTerms: [
          {
            term: 'Symmetric Hessian H(θ)',
            traceId: 'd33-t3-hess',
            description: 'Matrix of all second partial derivatives; Schwarz’s theorem guarantees H₁₂ = H₂₁ for smooth quantum expectations.'
          },
          {
            term: 'Second Derivative Test',
            traceId: 'd33-t3-test',
            description: 'At ∇E = 0: det(H) > 0 & H₁₁ > 0 → local min; det(H) > 0 & H₁₁ < 0 → local max; det(H) < 0 → saddle point; det(H) = 0 → degenerate.'
          },
          {
            term: 'Saddle-Point Escape',
            traceId: 'd33-t3-sad',
            description: 'Negative Hessian eigenvalues point along downward-curving escape directions that first-order gradient descent stalls on.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'VQE energy landscapes are non-convex trigonometric hypersurfaces riddled with saddle points and flat valleys. Computing the quantum Hessian (via 4-point double parameter shifts) powers second-order Newton and Trust-Region VQE optimizers, certifies true ground-state convergence (H ≻ 0), and exposes saddle-point escape eigenvectors.',
        quantumDomains: [
          'Second-Order Newton & Trust-Region VQE Optimizers',
          'Certifying True Local Minima vs. Saddle Points',
          'Double Parameter-Shift Quantum Hessian Estimation',
          'Landscape Curvature & Optimization Conditioning'
        ],
        coreIdentityLatex:
          'E(\\boldsymbol{\\theta}^* + \\delta\\boldsymbol{\\theta}) \\approx E(\\boldsymbol{\\theta}^*) + \\frac{1}{2}\\delta\\boldsymbol{\\theta}^T H(\\boldsymbol{\\theta}^*)\\,\\delta\\boldsymbol{\\theta}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\nabla E(\\boldsymbol{\\theta}^*) = \\mathbf{0}, \\qquad H_{ij} = \\frac{\\partial^2 E}{\\partial\\theta_i\\partial\\theta_j}, \\qquad \\text{eig}(H) \\implies \\{\\text{Valley, Min, Saddle, Max}\\}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Stationarity ∇E(π, 0) = [0, 0]ᵀ',
            formulaLatex:
              '\\sin(\\pi) = 0,\\quad \\sin(0) = 0 \\implies \\frac{\\partial E}{\\partial\\theta_1}\\Big|_{(\\pi,0)} = \\frac{\\partial E}{\\partial\\theta_2}\\Big|_{(\\pi,0)} = 0',
            explanation:
              'Every cosine-only expectation automatically satisfies the first-order necessary condition ∇E = 0 at (π, 0).',
            traceIds: ['d33-t3-test']
          },
          {
            stepNumber: 2,
            title: 'Differentiate Again to Populate H₁₁, H₂₂, and Mixed Partial H₁₂ = H₂₁',
            formulaLatex:
              'H_{11} = \\frac{\\partial^2 E}{\\partial\\theta_1^2}, \\qquad H_{22} = \\frac{\\partial^2 E}{\\partial\\theta_2^2}, \\qquad H_{12} = H_{21} = \\frac{\\partial^2 E}{\\partial\\theta_1\\partial\\theta_2}',
            explanation:
              'At (π, 0), cos θ₁ = −1, cos θ₂ = +1, and sin θ₁ sin θ₂ = 0 so H is diagonal with exact readable eigenvalues.',
            traceIds: ['d33-t3-hess']
          },
          {
            stepNumber: 3,
            title: 'Classify Critical Point via Signs of det(H) and Eigenvalues λ₁, λ₂',
            formulaLatex:
              '\\lambda_1,\\lambda_2 > 0\\;(\\text{Min}), \\quad \\lambda_1\\lambda_2 < 0\\;(\\text{Saddle}), \\quad \\lambda_1,\\lambda_2 < 0\\;(\\text{Max}), \\quad \\det H = 0\\;(\\text{Valley})',
            explanation:
              'A single gate addition can flip a strict minimum into a saddle point or strict maximum at the exact same angle coordinates!',
            traceIds: ['d33-t3-test', 'd33-t3-sad']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Critical-Point Metamorphosis at (θ₁*, θ₂*) = (π, 0): Valley → Strict Min → Saddle → Strict Max',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ with Hamiltonian O = Z₀Z₁ + 0.5 Z₀ = diag(1.5, −0.5, −1.5, 0.5), we evaluate the exact 2×2 Hessian H_m at the stationary point (θ₁*, θ₂*) = (π, 0) across four 4×4 layers: U₁ = R_y(θ₁) ⊗ I₂ (Degenerate Valley), U₂ = I₂ ⊗ R_y(θ₂) (Strict Local Minimum, E = −1.5), U₃ = CNOT₀→₁ (Saddle Point, det H = −0.5), and U₄ = X ⊗ X (Strict Local Maximum, E = +1.5)—experiencing all 4 multivariable critical-point regimes in one circuit!',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle, \\qquad (\\theta_1^*, \\theta_2^*) = (\\pi, 0), \\qquad O = Z_0 Z_1 + 0.5 Z_0 = \\text{diag}(1.5, -0.5, -1.5, 0.5)',
        taggedValues: [
          {
            id: 'd33-t3-val-pt',
            symbol: '(θ₁*, θ₂*)',
            latex: '\\theta_1^* = \\pi,\\quad \\theta_2^* = 0 \\implies \\cos\\theta_1^*=-1,\\; \\cos\\theta_2^*=+1,\\; \\sin\\theta_1^*=\\sin\\theta_2^*=0',
            valueDisplay: 'Critical point (π, 0)',
            tag: 'User-Defined',
            explanation: 'Common stationary point (∇E = 0) shared across all four circuit layers.'
          },
          {
            id: 'd33-t3-val-o',
            symbol: 'O = Z₀Z₁ + 0.5 Z₀',
            latex: 'O = \\text{diag}(+1.5,\\; -0.5,\\; -1.5,\\; +0.5)',
            valueDisplay: 'Spectrum [−1.5, +1.5]',
            tag: 'Constant',
            explanation: '2-qubit Hamiltonian whose ground-state energy is −1.5 and maximum energy is +1.5.'
          },
          {
            id: 'd33-t3-val-det',
            symbol: 'det(H)',
            latex: '0 \\to +1.5\\;(\\text{Min}) \\to -0.5\\;(\\text{Saddle}) \\to +0.5\\;(\\text{Max})',
            valueDisplay: '0 → +1.5 → −0.5 → +0.5',
            tag: 'Formula-Defined',
            explanation: 'Hessian determinant and leading entry H₁₁ distinguishing Valley, Minimum, Saddle, and Maximum.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'U₁ = R_y(θ₁) ⊗ I₂: Degenerate Minimum Valley (H₁ = diag(+1.5, 0), det = 0)',
            gateName: 'U₁ = R_y(θ₁) ⊗ I₂',
            matrixLatex:
              'H_1(\\pi, 0) = \\begin{pmatrix} +1.5 & 0 \\\\ 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              'E_1 = 1.5\\cos\\theta_1 \\implies \\nabla E_1(\\pi,0)=\\mathbf{0}, \\quad H_{1,11} = -1.5\\cos\\pi = +1.5,\\quad H_{1,22}=0',
            substitutionStepsLatex: [
              'E_1(\\pi, 0) = 1.5(-1) = -1.5000, \\qquad \\det(H_1) = (1.5)(0) = 0',
              '\\text{Eigenvalues } \\{+1.5,\\; 0\\} \\ge 0 \\implies \\text{Positive semidefinite flat valley along } \\theta_2'
            ],
            arithmeticBreakdown: [
              'Curvature is strictly upward (+1.5) along θ₁ and flat (0) along unused angle θ₂.'
            ],
            outputStateLatex:
              'E_1 = -1.5000, \\quad H_1 = \\text{diag}(+1.5, 0), \\quad \\text{Degenerate Valley}',
            probabilityVerificationLatex:
              '\\det(H_1) = 0, \\quad \\nabla E_1(\\pi, 0) = [0, 0]^T',
            traceTokens: [
              { tokenId: 'd33-t3-hess', label: 'H₁ = diag(+1.5, 0)', latex: 'H_1=\\text{diag}(1.5,0)', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'U₂ = I₂ ⊗ R_y(θ₂): Strict Local Minimum (H₂ = diag(+1.5, +1.0) ≻ 0, E = −1.5)',
            gateName: 'U₂ = I₂ ⊗ R_y(θ₂)',
            matrixLatex:
              'H_2(\\pi, 0) = \\begin{pmatrix} +1.5 & 0 \\\\ 0 & +1.0 \\end{pmatrix}',
            fullFormulaLatex:
              'E_2 = \\cos\\theta_1\\cos\\theta_2 + 0.5\\cos\\theta_1 \\implies H_{2,11} = -\\cos\\theta_1(\\cos\\theta_2+0.5),\\; H_{2,22} = -\\cos\\theta_1\\cos\\theta_2',
            substitutionStepsLatex: [
              'E_2(\\pi, 0) = (-1)(1) + 0.5(-1) = -1.5000\\; (\\text{exact ground state } |10\\rangle!)',
              'H_{2,11} = -(-1)(1.5) = +1.5 > 0, \\quad H_{2,22} = -(-1)(1) = +1.0 > 0, \\quad \\det(H_2) = +1.5 > 0'
            ],
            arithmeticBreakdown: [
              'Both eigenvalues (+1.5, +1.0) are strictly positive, certifying a stable convex bowl around the true ground state |10⟩.'
            ],
            outputStateLatex:
              'E_2 = -1.5000, \\quad H_2 = \\text{diag}(+1.5, +1.0) \\succ 0, \\quad \\text{STRICT MINIMUM}',
            probabilityVerificationLatex:
              '\\det(H_2) = +1.5 > 0,\\; H_{2,11} = +1.5 > 0',
            traceTokens: [
              { tokenId: 'd33-t3-test', label: 'H₂ ≻ 0 (Strict Min)', latex: 'H_2 \\succ 0', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'U₃ = CNOT₀→₁ Converts the Minimum into a Saddle Point (H₃ = diag(+0.5, −1.0), det = −0.5)',
            gateName: 'U₃ = CNOT₀→₁',
            matrixLatex:
              'H_3(\\pi, 0) = \\begin{pmatrix} +0.5 & 0 \\\\ 0 & -1.0 \\end{pmatrix}',
            fullFormulaLatex:
              'E_3 = \\cos\\theta_2 + 0.5\\cos\\theta_1 \\implies H_{3,11} = -0.5\\cos\\theta_1 = +0.5, \\quad H_{3,22} = -\\cos\\theta_2 = -1.0',
            substitutionStepsLatex: [
              'E_3(\\pi, 0) = 1 + 0.5(-1) = +0.5000\\; (\\text{state } |11\\rangle)',
              '\\det(H_3) = (+0.5)(-1.0) = -0.5 < 0 \\implies \\text{SADDLE POINT (up along } \\theta_1,\\text{ down along } \\theta_2\\text{)}'
            ],
            arithmeticBreakdown: [
              'Opposite eigenvalue signs (+0.5, −1.0) prove (π, 0) is now a saddle point: stepping θ₂ away from 0 immediately lowers energy from +0.5 toward −1.5!'
            ],
            outputStateLatex:
              'E_3 = +0.5000, \\quad H_3 = \\text{diag}(+0.5, -1.0), \\quad \\text{SADDLE POINT}',
            probabilityVerificationLatex:
              '\\det(H_3) = -0.5 < 0',
            traceTokens: [
              { tokenId: 'd33-t3-sad', label: 'det(H₃) = −0.5 (Saddle)', latex: '\\det(H_3)=-0.5<0', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'U₄ = X ⊗ X Flips Z₀ Sign, Turning (π, 0) into a Strict Local Maximum (H₄ = diag(−0.5, −1.0) ≺ 0)',
            gateName: 'U₄ = X ⊗ X',
            matrixLatex:
              'H_4(\\pi, 0) = \\begin{pmatrix} -0.5 & 0 \\\\ 0 & -1.0 \\end{pmatrix}',
            fullFormulaLatex:
              'E_4 = \\cos\\theta_2 - 0.5\\cos\\theta_1 \\implies H_{4,11} = +0.5\\cos\\theta_1 = -0.5, \\quad H_{4,22} = -\\cos\\theta_2 = -1.0',
            substitutionStepsLatex: [
              'E_4(\\pi, 0) = 1 - 0.5(-1) = +1.5000\\; (\\text{highest excited state } |00\\rangle!)',
              '\\det(H_4) = (-0.5)(-1.0) = +0.5 > 0, \\quad H_{4,11} = -0.5 < 0 \\implies \\text{STRICT LOCAL MAXIMUM}'
            ],
            arithmeticBreakdown: [
              'X⊗X preserves Z₀Z₁ while flipping Z₀ → −Z₀, inverting the θ₁ curvature from +0.5 to −0.5.',
              'Both eigenvalues (−0.5, −1.0) are negative: negative-definite Hessian H₄ ≺ 0 certifies the global maximum +1.5!'
            ],
            outputStateLatex:
              'E_4 = +1.5000, \\quad H_4 = \\text{diag}(-0.5, -1.0) \\prec 0, \\quad \\text{STRICT MAXIMUM}',
            probabilityVerificationLatex:
              '\\det(H_4) = +0.5 > 0,\\; H_{4,11} = -0.5 < 0',
            traceTokens: [
              { tokenId: 'd33-t3-hess', label: 'H₄ = diag(−0.5, −1.0)', latex: 'H_4 \\prec 0', role: 'intermediate' },
              { tokenId: 'd33-t3-test', label: 'Strict Max E = +1.5', latex: 'E_4=+1.5', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '(\\pi, 0):\\; \\text{Valley }(0) \\to \\text{Min }(+1.5) \\to \\text{Saddle }(-0.5) \\to \\text{Max }(+0.5,\\; H_{11}<0)'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

O_obs = Operator(np.diag([1.5, -0.5, -1.5, 0.5]))
I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

def Ry(th):
    return np.array([[np.cos(th/2), -np.sin(th/2)], [np.sin(th/2), np.cos(th/2)]], dtype=complex)

def eval_all(t1, t2):
    ops = [Operator(np.kron(Ry(t1), I2)), Operator(np.kron(I2, Ry(t2))), Operator(CNOT), Operator(np.kron(X, X))]
    psi = Statevector([1, 0, 0, 0])
    return np.array([float(np.real((psi := psi.evolve(U)).expectation_value(O_obs))) for U in ops])

t1, t2, h = np.pi, 0.0, 1e-3
E0 = eval_all(t1, t2)
H11 = (eval_all(t1 + h, t2) - 2*E0 + eval_all(t1 - h, t2)) / h**2
H22 = (eval_all(t1, t2 + h) - 2*E0 + eval_all(t1, t2 - h)) / h**2
H12 = (eval_all(t1 + h, t2 + h) - eval_all(t1 + h, t2 - h) - eval_all(t1 - h, t2 + h) + eval_all(t1 - h, t2 - h)) / (4*h**2)

for i in range(4):
    Hmat = np.array([[H11[i], H12[i]], [H12[i], H22[i]]])
    eigs = np.round(np.linalg.eigvalsh(Hmat), 4)
    print(f"Layer {i+1}: E={E0[i]:+.4f}, eigs={eigs}, det={np.linalg.det(Hmat):+.4f}")`,
        expectedOutput: `Layer 1: E=-1.5000, eigs=[0.  1.5], det=+0.0000
Layer 2: E=-1.5000, eigs=[1.  1.5], det=+1.5000
Layer 3: E=+0.5000, eigs=[-1.   0.5], det=-0.5000
Layer 4: E=+1.5000, eigs=[-1.  -0.5], det=+0.5000`
      },
      useCase: {
        title: 'Quantum Newton-Raphson VQE & Saddle-Point Diagnostics',
        libraryMapping:
          'Qiskit and PennyLane compute exact Hessians on quantum hardware via the 4-shift rule H_ij = (1/4)[E(+π/2,+π/2) − E(+π/2,−π/2) − E(−π/2,+π/2) + E(−π/2,−π/2)].',
        algorithmicRole:
          'Prevents VQE from terminating prematurely at an excited-state saddle point (like Layer 3’s E = +0.5) by checking that all Hessian eigenvalues are strictly positive.',
        classicalAnalogy:
          'Identical to second-order optimality certification in nonlinear convex/non-convex optimization.'
      },
      recap: [
        'At ∇E = 0, the symmetric Hessian H_ij = ∂²E/(∂θ_i∂θ_j) determines local landscape geometry.',
        'H ≻ 0 (det H > 0, H₁₁ > 0) certifies a strict local minimum; H ≺ 0 (det H > 0, H₁₁ < 0) certifies a strict local maximum.',
        'det H < 0 exposes a saddle point with both upward and downward curvature directions.',
        'det H = 0 signals a degenerate flat valley or ridge requiring higher-order inspection.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 3.1416,
        defaultPhi: 0,
        defaultRadius: 1,
        caption: 'At the south pole θ₁ = π, θ₂ = 0, adding CNOT and X⊗X flips curvature from convex bowl → saddle → concave peak.'
      }
    },
    {
      id: 'd33-t4',
      dayNumber: 33,
      topicNumber: 4,
      title: 'Gradient Descent & Parameter-Shift Rule (For Variational Circuits / VQE)',
      subtitle: 'Hardware-exact quantum gradients ∂E/∂θ_k = ½[E(θ + π/2 e_k) − E(θ − π/2 e_k)] and 4-iteration VQE descent',
      definition: {
        intuition:
          'Finite differences [E(θ+h)−E(θ−h)]/(2h) amplify shot noise by 1/h on real quantum processors! Remarkably, because every Pauli rotation gate R_P(θ) = e^{-iθP/2} has exactly two eigenvalues ±1/2, the Parameter-Shift Rule yields the EXACT analytical derivative by evaluating the same circuit at macroscopically shifted angles θ ± π/2—giving noise-resilient exact gradients for VQE Gradient Descent.',
        formalLatex:
          '\\frac{\\partial E}{\\partial \\theta_k} = \\frac{1}{2}\\left[E\\!\\left(\\boldsymbol{\\theta} + \\frac{\\pi}{2}\\mathbf{e}_k\\right) - E\\!\\left(\\boldsymbol{\\theta} - \\frac{\\pi}{2}\\mathbf{e}_k\\right)\\right], \\qquad \\boldsymbol{\\theta}^{(t+1)} = \\boldsymbol{\\theta}^{(t)} - \\eta\\,\\nabla E(\\boldsymbol{\\theta}^{(t)})',
        keyTerms: [
          {
            term: 'Parameter-Shift Rule (±π/2)',
            traceId: 'd33-t4-psr',
            description: 'Computes exact analytical derivative of any ±1-eigenvalue Pauli rotation gate from just 2 circuit evaluations at θ ± π/2.'
          },
          {
            term: 'Gradient Descent Update',
            traceId: 'd33-t4-gd',
            description: 'Iterative rule θ^{(t+1)} = θ^{(t)} − η ∇E(θ^{(t)}) stepping downhill toward the ground-state energy E_min.'
          },
          {
            term: 'Learning Rate η',
            traceId: 'd33-t4-eta',
            description: 'Step-size hyperparameter; choosing 0 < η < 2/L (where L = max ‖H‖) guarantees monotone descent without oscillation.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'The Parameter-Shift Rule (Mitarai et al. 2018; Schuld et al. 2019) is the workhorse of modern hybrid quantum computing: it runs natively on real superconducting and trapped-ion hardware without ancilla qubits or small-h shot-noise blowup, enabling VQE molecular chemistry, QAOA combinatorial optimization, and Quantum Machine Learning.',
        quantumDomains: [
          'Variational Quantum Eigensolver (VQE) Ground-State Training',
          'Hardware-Native Exact Gradient Estimation on QPU',
          'Quantum Circuit Learning & Quantum Neural Networks',
          'Shot-Noise-Resilient First-Order Optimization'
        ],
        coreIdentityLatex:
          'E(\\theta) = A + B\\cos\\theta + C\\sin\\theta \\implies \\frac{E(\\theta + \\tfrac{\\pi}{2}) - E(\\theta - \\tfrac{\\pi}{2})}{2} = -B\\sin\\theta + C\\cos\\theta = E\'(\\theta)'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'g_k^{(t)} = \\frac{E(\\boldsymbol{\\theta}^{(t)} + \\tfrac{\\pi}{2}\\mathbf{e}_k) - E(\\boldsymbol{\\theta}^{(t)} - \\tfrac{\\pi}{2}\\mathbf{e}_k)}{2}, \\qquad \\theta_k^{(t+1)} = \\theta_k^{(t)} - \\eta\\,g_k^{(t)}',
        steps: [
          {
            stepNumber: 1,
            title: 'Prove the Parameter-Shift Identity for Trigonometric Expectations',
            formulaLatex:
              '\\cos\\!\\left(\\theta + \\frac{\\pi}{2}\\right) - \\cos\\!\\left(\\theta - \\frac{\\pi}{2}\\right) = -\\sin\\theta - (\\sin\\theta) = -2\\sin\\theta = 2\\frac{d}{d\\theta}\\cos\\theta',
            explanation:
              'Dividing by 2 recovers the exact analytical derivative with zero truncation error—even though the shift π/2 is macroscopic!',
            traceIds: ['d33-t4-psr']
          },
          {
            stepNumber: 2,
            title: 'Evaluate 4 Shifted Circuits Per Iteration to Build Exact ∇E',
            formulaLatex:
              'g_1 = \\frac{E(\\theta_1+\\tfrac{\\pi}{2},\\theta_2) - E(\\theta_1-\\tfrac{\\pi}{2},\\theta_2)}{2}, \\qquad g_2 = \\frac{E(\\theta_1,\\theta_2+\\tfrac{\\pi}{2}) - E(\\theta_1,\\theta_2-\\tfrac{\\pi}{2})}{2}',
            explanation:
              'Each parameter requires exactly 2 shifted circuit runs (2p circuits per step for p parameters).',
            traceIds: ['d33-t4-psr']
          },
          {
            stepNumber: 3,
            title: 'Apply Gradient Descent Step θ^{(t+1)} = θ^{(t)} − η g^{(t)}',
            formulaLatex:
              '\\theta_1^{(t+1)} = \\theta_1^{(t)} - 0.4\\,g_1^{(t)}, \\qquad \\theta_2^{(t+1)} = \\theta_2^{(t)} - 0.4\\,g_2^{(t)}',
            explanation:
              'Repeat across 4 sequential VQE iterations and verify monotone energy decrease toward E_min = −1.0000.',
            traceIds: ['d33-t4-gd', 'd33-t4-eta']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Iteration Hardware-Exact VQE Parameter-Shift Gradient Descent on H = Z₀ + Z₁ + Z₀Z₁ (E_min = −1.0000)',
        scenarioDescription:
          'We optimize the 2-qubit 4×4 VQE ansatz U(θ₁, θ₂) = CNOT₀→₁ · (R_y(θ₁) ⊗ R_y(θ₂)) acting on |00⟩ to minimize H = Z₀ + Z₁ + Z₀Z₁ = diag(3, −1, −1, −1) (exact analytical energy E(θ₁,θ₂) = cos θ₁ + cos θ₂ + cos θ₁ cos θ₂, ground energy E_min = −1.0000). Starting from θ⁽⁰⁾ = (π/3, π/2) = (1.0472, 1.5708) with learning rate η = 0.4, we execute 4 full Parameter-Shift Gradient Descent iterations, rewriting the shift and update formulas at every iteration and watching E drop +0.5000 → −0.4879 → −0.8342 → −0.9394 → −0.9763!',
        initialStateLatex:
          '|\\psi(\\theta_1,\\theta_2)\\rangle = \\text{CNOT}_{0\\to 1}(R_y(\\theta_1)\\otimes R_y(\\theta_2))|00\\rangle, \\qquad \\boldsymbol{\\theta}^{(0)} = (1.0472,\\; 1.5708), \\quad E^{(0)} = +0.5000',
        taggedValues: [
          {
            id: 'd33-t4-val-init',
            symbol: 'θ⁽⁰⁾, η',
            latex: '\\boldsymbol{\\theta}^{(0)} = \\left(\\frac{\\pi}{3},\\; \\frac{\\pi}{2}\\right), \\qquad \\eta = 0.4',
            valueDisplay: 'θ⁽⁰⁾=(1.0472, 1.5708), η=0.4',
            tag: 'User-Defined',
            explanation: 'Initial variational angles and stable gradient descent step size.'
          },
          {
            id: 'd33-t4-val-shift',
            symbol: 's = π/2',
            latex: 's = \\frac{\\pi}{2} \\approx 1.5708\\text{ rad}, \\qquad H = \\text{diag}(3, -1, -1, -1)',
            valueDisplay: 'Shift π/2, E_min = −1.0000',
            tag: 'Constant',
            explanation: 'Exact parameter-shift constant for ±1/2-generator Pauli rotations and target ground-state floor −1.0000.'
          },
          {
            id: 'd33-t4-val-traj',
            symbol: 'E⁽¹..⁴⁾',
            latex: '+0.5000 \\to -0.4879 \\to -0.8342 \\to -0.9394 \\to -0.9763',
            valueDisplay: '98.4% of energy gap closed in 4 steps!',
            tag: 'Formula-Defined',
            explanation: 'Monotone VQE energy trajectory converging rapidly to E_min = −1.0000.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'VQE Iteration 1: θ⁽⁰⁾ = (1.0472, 1.5708) → θ⁽¹⁾ = (1.3936, 2.1708), Energy Drops +0.5000 → −0.4879',
            gateName: 'Iter 1: U(θ₁, θ₂) + ±π/2 Shifts',
            matrixLatex:
              'U(\\theta_1,\\theta_2) = \\text{CNOT}_{0\\to 1}\\cdot(R_y(\\theta_1)\\otimes R_y(\\theta_2))',
            fullFormulaLatex:
              'g_k^{(0)} = \\frac{E(\\boldsymbol{\\theta}^{(0)} + \\tfrac{\\pi}{2}\\mathbf{e}_k) - E(\\boldsymbol{\\theta}^{(0)} - \\tfrac{\\pi}{2}\\mathbf{e}_k)}{2}, \\qquad \\boldsymbol{\\theta}^{(1)} = \\boldsymbol{\\theta}^{(0)} - 0.4\\,\\mathbf{g}^{(0)}',
            substitutionStepsLatex: [
              'g_1^{(0)} = \\frac{(-0.8660) - (+0.8660)}{2} = -0.8660, \\qquad g_2^{(0)} = \\frac{(-1.0000) - (+2.0000)}{2} = -1.5000',
              '\\theta_1^{(1)} = 1.0472 - 0.4(-0.8660) = 1.3936, \\qquad \\theta_2^{(1)} = 1.5708 - 0.4(-1.5000) = 2.1708',
              'E(\\boldsymbol{\\theta}^{(1)}) = \\cos(1.3936) + \\cos(2.1708) + \\cos(1.3936)\\cos(2.1708) = -0.4879'
            ],
            arithmeticBreakdown: [
              'Shift 1 check: E(π/3+π/2, π/2) = cos(5π/6) = −0.8660; E(π/3−π/2, π/2) = cos(−π/6) = +0.8660 → g₁ = −0.8660.',
              'Shift 2 check: E(π/3, π) = 0.5 − 1 − 0.5 = −1.0000; E(π/3, 0) = 0.5 + 1 + 0.5 = +2.0000 → g₂ = −1.5000.',
              'Single gradient step cuts energy by ΔE = −0.9879!'
            ],
            outputStateLatex:
              '\\boldsymbol{\\theta}^{(1)} = (1.3936,\\; 2.1708), \\quad E^{(1)} = -0.4879',
            probabilityVerificationLatex:
              '\\sum_k |\\psi_k(\\boldsymbol{\\theta}^{(1)})|^2 = 1.0000, \\quad E^{(1)} < E^{(0)}',
            traceTokens: [
              { tokenId: 'd33-t4-psr', label: 'g⁽⁰⁾ = (−0.8660, −1.5000)', latex: '\\mathbf{g}^{(0)}=[-0.866,-1.5]^T', role: 'intermediate' },
              { tokenId: 'd33-t4-gd', label: 'E⁽¹⁾ = −0.4879', latex: 'E^{(1)}=-0.4879', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'VQE Iteration 2: θ⁽¹⁾ = (1.3936, 2.1708) → θ⁽²⁾ = (1.5650, 2.5591), Energy Drops to −0.8342',
            gateName: 'Iter 2: U(θ₁, θ₂) + ±π/2 Shifts',
            matrixLatex:
              'U(\\theta_1,\\theta_2) = \\text{CNOT}_{0\\to 1}\\cdot(R_y(\\theta_1)\\otimes R_y(\\theta_2))',
            fullFormulaLatex:
              'g_k^{(1)} = \\frac{E(\\boldsymbol{\\theta}^{(1)} + \\tfrac{\\pi}{2}\\mathbf{e}_k) - E(\\boldsymbol{\\theta}^{(1)} - \\tfrac{\\pi}{2}\\mathbf{e}_k)}{2}, \\qquad \\boldsymbol{\\theta}^{(2)} = \\boldsymbol{\\theta}^{(1)} - 0.4\\,\\mathbf{g}^{(1)}',
            substitutionStepsLatex: [
              'g_1^{(1)} = \\frac{(-0.9932) - (-0.1361)}{2} = -0.4285, \\qquad g_2^{(1)} = \\frac{(-0.7945) - (+1.1471)}{2} = -0.9708',
              '\\theta_1^{(2)} = 1.3936 - 0.4(-0.4285) = 1.5650, \\qquad \\theta_2^{(2)} = 2.1708 - 0.4(-0.9708) = 2.5591',
              'E(\\boldsymbol{\\theta}^{(2)}) = \\cos(1.5650) + \\cos(2.5591) + \\cos(1.5650)\\cos(2.5591) = -0.8342'
            ],
            arithmeticBreakdown: [
              'Analytical cross-check: −sin(1.3936)(1 + cos(2.1708)) = −0.9844(0.4353) = −0.4285 (matches Parameter-Shift identically!).',
              'Energy drops another −0.3463 to −0.8342.'
            ],
            outputStateLatex:
              '\\boldsymbol{\\theta}^{(2)} = (1.5650,\\; 2.5591), \\quad E^{(2)} = -0.8342',
            probabilityVerificationLatex:
              '\\sum_k |\\psi_k(\\boldsymbol{\\theta}^{(2)})|^2 = 1.0000, \\quad E^{(2)} < E^{(1)}',
            traceTokens: [
              { tokenId: 'd33-t4-gd', label: 'E⁽²⁾ = −0.8342', latex: 'E^{(2)}=-0.8342', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'VQE Iteration 3: θ⁽²⁾ = (1.5650, 2.5591) → θ⁽³⁾ = (1.6310, 2.7804), Energy Drops to −0.9394',
            gateName: 'Iter 3: U(θ₁, θ₂) + ±π/2 Shifts',
            matrixLatex:
              'U(\\theta_1,\\theta_2) = \\text{CNOT}_{0\\to 1}\\cdot(R_y(\\theta_1)\\otimes R_y(\\theta_2))',
            fullFormulaLatex:
              'g_k^{(2)} = \\frac{E(\\boldsymbol{\\theta}^{(2)} + \\tfrac{\\pi}{2}\\mathbf{e}_k) - E(\\boldsymbol{\\theta}^{(2)} - \\tfrac{\\pi}{2}\\mathbf{e}_k)}{2}, \\qquad \\boldsymbol{\\theta}^{(3)} = \\boldsymbol{\\theta}^{(2)} - 0.4\\,\\mathbf{g}^{(2)}',
            substitutionStepsLatex: [
              'g_1^{(2)} = \\frac{(-1.0000) - (-0.6702)}{2} = -0.1649, \\qquad g_2^{(2)} = \\frac{(-0.5475) - (+0.5590)}{2} = -0.5533',
              '\\theta_1^{(3)} = 1.5650 - 0.4(-0.1649) = 1.6310, \\qquad \\theta_2^{(3)} = 2.5591 - 0.4(-0.5533) = 2.7804',
              'E(\\boldsymbol{\\theta}^{(3)}) = \\cos(1.6310) + \\cos(2.7804) + \\cos(1.6310)\\cos(2.7804) = -0.9394'
            ],
            arithmeticBreakdown: [
              'Gradient magnitude shrinks from 1.7321 → 1.0611 → 0.5773 as the trajectory enters the ground-state basin.',
              'Now within 0.0606 of the exact ground-state energy −1.0000.'
            ],
            outputStateLatex:
              '\\boldsymbol{\\theta}^{(3)} = (1.6310,\\; 2.7804), \\quad E^{(3)} = -0.9394',
            probabilityVerificationLatex:
              '\\sum_k |\\psi_k(\\boldsymbol{\\theta}^{(3)})|^2 = 1.0000, \\quad E^{(3)} < E^{(2)}',
            traceTokens: [
              { tokenId: 'd33-t4-gd', label: 'E⁽³⁾ = −0.9394', latex: 'E^{(3)}=-0.9394', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'VQE Iteration 4: θ⁽³⁾ = (1.6310, 2.7804) → θ⁽⁴⁾ = (1.6567, 2.9133), Energy Reaches −0.9763!',
            gateName: 'Iter 4: U(θ₁, θ₂) + ±π/2 Shifts',
            matrixLatex:
              'U(\\theta_1,\\theta_2) = \\text{CNOT}_{0\\to 1}\\cdot(R_y(\\theta_1)\\otimes R_y(\\theta_2))',
            fullFormulaLatex:
              'g_k^{(3)} = \\frac{E(\\boldsymbol{\\theta}^{(3)} + \\tfrac{\\pi}{2}\\mathbf{e}_k) - E(\\boldsymbol{\\theta}^{(3)} - \\tfrac{\\pi}{2}\\mathbf{e}_k)}{2}, \\qquad \\boldsymbol{\\theta}^{(4)} = \\boldsymbol{\\theta}^{(3)} - 0.4\\,\\mathbf{g}^{(3)}',
            substitutionStepsLatex: [
              'g_1^{(3)} = \\frac{(-0.9999) - (-0.8711)}{2} = -0.0644, \\qquad g_2^{(3)} = \\frac{(-0.3923) - (+0.2720)}{2} = -0.3321',
              '\\theta_1^{(4)} = 1.6310 - 0.4(-0.0644) = 1.6567, \\qquad \\theta_2^{(4)} = 2.7804 - 0.4(-0.3321) = 2.9133',
              'E(\\boldsymbol{\\theta}^{(4)}) = -0.9763 \\quad (98.4\\%\\text{ of the initial } 1.5000\\text{ energy gap eliminated!})'
            ],
            arithmeticBreakdown: [
              'Initial energy gap E⁽⁰⁾ − E_min = 0.5 − (−1.0) = 1.5000; after 4 iterations residual error is just 0.0237!',
              'Total circuit evaluations: 4 iterations × 4 shifted circuits = 16 exact hardware-native evaluations.'
            ],
            outputStateLatex:
              '\\boldsymbol{\\theta}^{(4)} = (1.6567,\\; 2.9133), \\quad E^{(4)} = -0.9763 \\to E_{\\min} = -1.0000',
            probabilityVerificationLatex:
              '\\sum_k |\\psi_k(\\boldsymbol{\\theta}^{(4)})|^2 = 1.0000, \\quad E^{(4)} - E_{\\min} = 0.0237',
            traceTokens: [
              { tokenId: 'd33-t4-eta', label: 'η = 0.4 Stable Descent', latex: '\\eta = 0.4', role: 'intermediate' },
              { tokenId: 'd33-t4-gd', label: 'E⁽⁴⁾ = −0.9763 ≈ −1.0', latex: 'E^{(4)}=-0.9763', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'E^{(0..4)}:\\; +0.5000 \\to -0.4879 \\to -0.8342 \\to -0.9394 \\to -0.9763 \\to E_{\\min}=-1.0000'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H_obs = Operator(np.diag([3, -1, -1, -1]))
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

def Ry(th):
    return np.array([[np.cos(th/2), -np.sin(th/2)], [np.sin(th/2), np.cos(th/2)]], dtype=complex)

def cost(t1, t2):
    U = Operator(CNOT @ np.kron(Ry(t1), Ry(t2)))
    psi = Statevector([1, 0, 0, 0]).evolve(U)
    return float(np.real(psi.expectation_value(H_obs)))

t1, t2, eta = np.pi/3, np.pi/2, 0.4
for it in range(1, 5):
    g1 = 0.5 * (cost(t1 + np.pi/2, t2) - cost(t1 - np.pi/2, t2))
    g2 = 0.5 * (cost(t1, t2 + np.pi/2) - cost(t1, t2 - np.pi/2))
    t1, t2 = t1 - eta * g1, t2 - eta * g2
    print(f"Iter {it}: g=({g1:+.4f}, {g2:+.4f}) -> theta=({t1:.4f}, {t2:.4f}), E={cost(t1, t2):+.4f}")`,
        expectedOutput: `Iter 1: g=(-0.8660, -1.5000) -> theta=(1.3936, 2.1708), E=-0.4879
Iter 2: g=(-0.4285, -0.9708) -> theta=(1.5650, 2.5591), E=-0.8342
Iter 3: g=(-0.1649, -0.5533) -> theta=(1.6310, 2.7804), E=-0.9394
Iter 4: g=(-0.0644, -0.3321) -> theta=(1.6567, 2.9133), E=-0.9763`
      },
      useCase: {
        title: 'Production VQE Chemistry & Hardware-Native Quantum Gradient Loops',
        libraryMapping:
          'Qiskit’s `ParamShiftEstimatorGradient` and PennyLane’s `diff_method="parameter-shift"` automate ±π/2 circuit shifts natively on IBM Quantum, IonQ, and Rigetti QPUs.',
        algorithmicRole:
          'Eliminates finite-difference step-size bias and shot-noise amplification while enabling standard ML optimizers (SGD, Adam, L-BFGS) to train quantum circuits end-to-end.',
        classicalAnalogy:
          'The quantum hardware equivalent of reverse-mode automatic differentiation (backpropagation) in PyTorch.'
      },
      recap: [
        'Parameter-Shift Rule: ∂E/∂θ_k = ½[E(θ + π/2 e_k) − E(θ − π/2 e_k)] is mathematically exact (not an approximation!).',
        'Macroscopic π/2 shifts avoid the 1/h shot-noise blowup of finite differences on real quantum hardware.',
        'Gradient descent θ^{(t+1)} = θ^{(t)} − η ∇E(θ^{(t)}) converges monotonically when η < 2/L.',
        'In 4 iterations, our 2-qubit VQE ansatz closed 98.4% of the energy gap from +0.5000 down to −0.9763.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.6567,
        defaultPhi: 2.9133,
        defaultRadius: 1,
        caption: 'After 4 Parameter-Shift Gradient Descent iterations, VQE angles converge from (1.047, 1.571) to (1.657, 2.913), reaching E = −0.9763.'
      }
    }
  ]
};
