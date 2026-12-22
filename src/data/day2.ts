import { DayModule } from '../types/syllabus';

export const day2Module: DayModule = {
  dayNumber: 2,
  phaseTitle: 'Phase 1: Foundational Mathematics & Complex Numbers (Days 1–7)',
  dayTheme: 'Trigonometric Ratios, Unit Circle Geometry, Radian Rotations, Double-Angle Identities & Polar Coordinates',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 1 Verified): Audited all 4 topics of Day 1 against all 7 mandatory sections, 4x4 2-qubit matrices, 4 sequential layers with full formulas rewritten in every layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Qiskit outputs. 100% compliant.',
  topics: [
    {
      id: 'd2-t1',
      dayNumber: 2,
      topicNumber: 1,
      title: 'Trigonometric Ratios & Unit Circle Geometry',
      subtitle: 'Parametrizing normalized quantum amplitudes via cos(θ) and sin(θ) on the unit circle S¹',
      definition: {
        intuition:
          'On a unit circle of radius r = 1 centered at the origin, any angle θ measured counterclockwise from the positive x-axis intersects the circle at coordinates (x, y) = (cos θ, sin θ). Because every point on the unit circle satisfies x² + y² = 1, trigonometric ratios naturally parametrize real normalized quantum state amplitudes.',
        formalLatex:
          '\\cos\\theta = \\frac{x}{r}, \\quad \\sin\\theta = \\frac{y}{r}, \\quad \\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}, \\quad \\text{for } r=1: \\cos^2\\theta + \\sin^2\\theta = 1',
        keyTerms: [
          {
            term: 'Horizontal Projection cos(θ)',
            traceId: 'd2t1-cos',
            description: 'Real probability amplitude assigned to the reference basis state.',
          },
          {
            term: 'Vertical Projection sin(θ)',
            traceId: 'd2t1-sin',
            description: 'Orthogonal excitation amplitude assigned to the coupled target state.',
          },
          {
            term: 'Unit Circle Constraint r = 1',
            traceId: 'd2t1-unit',
            description: 'Geometric guarantee that Born probabilities sum to cos²θ + sin²θ = 1.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Because a normalized quantum state requires ∑|c_k|² = 1, any two-state quantum superposition can be written as cos(θ)|a⟩ + sin(θ)|b⟩. Single-qubit R_y(2θ) gates and 2-qubit Givens excitation gates move amplitudes along the unit circle without ever violating unitarity.',
        quantumDomains: [
          'Givens Rotation Gates in Quantum Chemistry (Particle-Conserving 4×4 Excitations)',
          'Grover Amplitude Amplification (Stepping along the Unit Circle by 2θ)',
          'Bloch Sphere Polar Latitude Parametrization (cos(θ/2)|0⟩ + sin(θ/2)|1⟩)',
        ],
        coreIdentityLatex:
          'G(\\theta) = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & \\cos\\theta & -\\sin\\theta & 0 \\\\ 0 & \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}, \\quad G(\\theta)^T G(\\theta) = I_4',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '|\\psi(\\theta)\\rangle = \\cos\\theta |01\\rangle + \\sin\\theta |10\\rangle \\implies P(01) = \\cos^2\\theta,\\; P(10) = \\sin^2\\theta',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluate Exact Unit Circle Ratios for Special Angle θ = 30° (π/6)',
            formulaLatex:
              '\\cos(30^\\circ) = \\frac{\\sqrt{3}}{2} \\approx 0.866025, \\quad \\sin(30^\\circ) = \\frac{1}{2} = 0.5, \\quad \\tan(30^\\circ) = \\frac{1}{\\sqrt{3}}',
            explanation:
              'At 30° on the unit circle, the horizontal amplitude is √3/2 and the vertical amplitude is 1/2.',
            traceIds: ['d2t1-cos', 'd2t1-sin', 'd2t1-l1'],
          },
          {
            stepNumber: 2,
            title: 'Embed the 2D Unit Circle Rotation into the Single-Excitation 2-Qubit Subspace {|01⟩, |10⟩}',
            formulaLatex:
              'G(\\theta)|01\\rangle = \\cos\\theta |01\\rangle + \\sin\\theta |10\\rangle',
            explanation:
              'A 4×4 Givens rotation leaves |00⟩ and |11⟩ invariant while rotating {|01⟩, |10⟩} on the unit circle.',
            traceIds: ['d2t1-unit', 'd2t1-l2'],
          },
          {
            stepNumber: 3,
            title: 'Extract Amplitude Ratio via Tangent Identity tan(θ) = sin(θ)/cos(θ)',
            formulaLatex:
              '\\frac{\\psi_{10}}{\\psi_{01}} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta \\implies \\frac{P(10)}{P(01)} = \\tan^2\\theta',
            explanation:
              'The squared tangent gives the exact relative odds ratio between measuring |10⟩ versus |01⟩.',
            traceIds: ['d2t1-sin', 'd2t1-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer 2-Qubit Givens Excitation Ladder on the Unit Circle (θ = 30° Increments)',
        scenarioDescription:
          'We initialize a 2-qubit register in the single-particle state |ψ₀⟩ = |01⟩ = [0, 1, 0, 0]ᵀ and apply 4 sequential 4×4 Givens & outer-subspace unit-circle rotations using exact 30° (π/6) and 60° (π/3) trigonometric ratios.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix} = |01\\rangle',
        taggedValues: [
          {
            id: 'd2t1-v1',
            symbol: '\\theta_1 = 30^\\circ',
            latex: '\\theta_1 = 30^\\circ = \\frac{\\pi}{6}',
            valueDisplay: '30° (π/6 rad)',
            tag: 'User-Defined',
            explanation: 'Chosen unit-circle rotation angle per excitation step.',
          },
          {
            id: 'd2t1-v2',
            symbol: '\\cos(30^\\circ),\\; \\sin(30^\\circ)',
            latex: '\\cos(30^\\circ) = \\frac{\\sqrt{3}}{2} \\approx 0.866025,\\; \\sin(30^\\circ) = 0.5',
            valueDisplay: '√3/2 ≈ 0.8660, 0.5',
            tag: 'Constant',
            explanation: 'Standard exact trigonometric ratios on the unit circle.',
          },
          {
            id: 'd2t1-v3',
            symbol: 'P(01), P(10)',
            latex: 'P(01) = \\cos^2(\\theta),\\; P(10) = \\sin^2(\\theta)',
            valueDisplay: 'Born Rule Unit-Circle Probabilities',
            tag: 'Formula-Defined',
            explanation: 'Measurement probabilities calculated from squared unit-circle projections.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Inner-Subspace Givens Rotation U₁ = G_inner(30°) on |ψ₀⟩',
            gateName: 'U₁ = G_inner(30°)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & \\frac{\\sqrt{3}}{2} & -\\frac{1}{2} & 0 \\\\ 0 & \\frac{1}{2} & \\frac{\\sqrt{3}}{2} & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\psi_{1,r} = \\sum_{c=0}^{3} (U_1)_{r,c} \\, \\psi_{0,c}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0,\\quad \\psi_{1,1} = \\frac{\\sqrt{3}}{2}(1) = \\frac{\\sqrt{3}}{2} \\approx 0.866025',
              '\\psi_{1,2} = \\frac{1}{2}(1) = 0.5,\\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'P(01) = (√3/2)² = 3/4 = 0.75; P(10) = (1/2)² = 1/4 = 0.25',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0 \\\\ \\frac{\\sqrt{3}}{2} \\\\ \\frac{1}{2} \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\frac{3}{4} + \\frac{1}{4} = 1.00',
            traceTokens: [
              { tokenId: 'd2t1-cos', label: 'cos(30°) = √3/2', latex: '\\cos(30^\\circ) = \\frac{\\sqrt{3}}{2}', role: 'intermediate' },
              { tokenId: 'd2t1-sin', label: 'sin(30°) = 1/2', latex: '\\sin(30^\\circ) = \\frac{1}{2}', role: 'intermediate' },
              { tokenId: 'd2t1-l1', label: '|ψ₁⟩ = [0, √3/2, 1/2, 0]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Second Givens Rotation U₂ = G_inner(30°) Advancing Angle to 60°',
            gateName: 'U₂ = G_inner(30°)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & \\frac{\\sqrt{3}}{2} & -\\frac{1}{2} & 0 \\\\ 0 & \\frac{1}{2} & \\frac{\\sqrt{3}}{2} & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\, \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,1} = \\frac{3}{4} - \\frac{1}{4} = 0.5 = \\cos(60^\\circ)',
              '\\psi_{2,2} = \\frac{\\sqrt{3}}{4} + \\frac{\\sqrt{3}}{4} = \\frac{\\sqrt{3}}{2} = \\sin(60^\\circ)',
            ],
            arithmeticBreakdown: [
              'Row 1: 3/4 - 1/4 = 1/2 = cos(60°); Row 2: 2√3/4 = √3/2 = sin(60°)',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0 \\\\ \\frac{1}{2} \\\\ \\frac{\\sqrt{3}}{2} \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + 0.75 = 1.00',
            traceTokens: [
              { tokenId: 'd2t1-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd2t1-unit', label: 'cos²(60°)+sin²(60°)=1', latex: '\\cos^2(60^\\circ)+\\sin^2(60^\\circ)=1', role: 'intermediate' },
              { tokenId: 'd2t1-l2', label: '|ψ₂⟩ = [0, 1/2, √3/2, 0]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Cross-Register Unit-Circle Coupling U₃ = I₂ ⊗ R_y(120°)',
            gateName: 'U₃ = I₂ ⊗ R_y(120°)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} \\frac{1}{2} & -\\frac{\\sqrt{3}}{2} & 0 & 0 \\\\ \\frac{\\sqrt{3}}{2} & \\frac{1}{2} & 0 & 0 \\\\ 0 & 0 & \\frac{1}{2} & -\\frac{\\sqrt{3}}{2} \\\\ 0 & 0 & \\frac{\\sqrt{3}}{2} & \\frac{1}{2} \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_3)_{r,c} \\, \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = -\\frac{\\sqrt{3}}{4},\\quad \\psi_{3,1} = \\frac{1}{4},\\quad \\psi_{3,2} = \\frac{\\sqrt{3}}{4},\\quad \\psi_{3,3} = \\frac{3}{4}',
            ],
            arithmeticBreakdown: [
              'Probabilities: P(00) = 3/16, P(01) = 1/16, P(10) = 3/16, P(11) = 9/16',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} -\\frac{\\sqrt{3}}{4} \\\\ \\frac{1}{4} \\\\ \\frac{\\sqrt{3}}{4} \\\\ \\frac{3}{4} \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\frac{3 + 1 + 3 + 9}{16} = 1.00',
            traceTokens: [
              { tokenId: 'd2t1-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd2t1-l3', label: '|ψ₃⟩ = [-√3/4, 1/4, √3/4, 3/4]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Complex Unit-Circle Phase Tagging Gate U₄ on |ψ₃⟩',
            gateName: 'U₄ = diag(1, i, -i, 1)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & -i & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad \\psi_{4,r} = \\sum_{c=0}^{3} (U_4)_{r,c} \\, \\psi_{3,c}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = -\\frac{\\sqrt{3}}{4},\\quad \\psi_{4,1} = \\frac{i}{4},\\quad \\psi_{4,2} = -\\frac{i\\sqrt{3}}{4},\\quad \\psi_{4,3} = \\frac{3}{4}',
            ],
            arithmeticBreakdown: [
              'Odds ratio P(11)/P(10) = (9/16)/(3/16) = 3 = tan²(60°)',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} -\\frac{\\sqrt{3}}{4} \\\\ \\frac{i}{4} \\\\ -\\frac{i\\sqrt{3}}{4} \\\\ \\frac{3}{4} \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.1875 + 0.0625 + 0.1875 + 0.5625 = 1.00',
            traceTokens: [
              { tokenId: 'd2t1-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd2t1-l4', label: 'P(11)/P(10) = tan²(60°) = 3', latex: '\\tan^2(60^\\circ) = 3', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = \\left[-\\frac{\\sqrt{3}}{4},\\; \\frac{i}{4},\\; -\\frac{i\\sqrt{3}}{4},\\; \\frac{3}{4}\\right]^T, \\quad \\frac{P(11)}{P(10)} = \\tan^2(60^\\circ) = 3',
      },
      pythonImplementation: {
        library: 'PennyLane & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([0.0, 1.0, 0.0, 0.0], dtype=complex))
c30, s30 = np.sqrt(3)/2.0, 0.5

U1 = Operator(np.array([
    [1,   0,    0, 0],
    [0, c30, -s30, 0],
    [0, s30,  c30, 0],
    [0,   0,    0, 1]
], dtype=complex))
U2 = U1
U3 = Operator(np.array([
    [ s30, -c30,   0,    0],
    [ c30,  s30,   0,    0],
    [   0,    0, s30, -c30],
    [   0,    0, c30,  s30]
], dtype=complex))
U4 = Operator(np.diag([1.0, 1j, -1j, 1.0]))

psi4 = psi0.evolve(U1).evolve(U2).evolve(U3).evolve(U4)
print("Layer 4 Statevector:", np.round(psi4.data, 4))
print("Layer 4 Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Layer 4 Statevector: [-0.433+0.j     0.   +0.25j   0.   -0.433j  0.75 +0.j   ]
Layer 4 Probabilities: [0.1875 0.0625 0.1875 0.5625]`,
      },
      useCase: {
        title: 'Particle-Conserving Givens Rotations (`qml.SingleExcitation`) in VQE Quantum Chemistry',
        libraryMapping:
          'In PennyLane (`qml.SingleExcitation(phi, wires=[0, 1])`) and Qiskit Nature (`ExcitationPreserving`), the 4×4 matrix embeds a unit-circle (cos(φ/2), sin(φ/2)) rotation in the {|01⟩, |10⟩} subspace to conserve electron count.',
        algorithmicRole:
          'Prevents VQE optimizers from exploring unphysical particle-number sectors when simulating molecules.',
        classicalAnalogy:
          'Identical to classical Givens QR matrix orthogonalization (`scipy.linalg.qr`).',
      },
      recap: [
        'Any point on the unit circle x² + y² = 1 is parameterized by (cos θ, sin θ).',
        'Embedding cos θ and sin θ into a 2-state subspace guarantees automatic probability conservation.',
        'Ratio of excitation probabilities equals tan²(θ) = sin²(θ)/cos²(θ).',
        '4×4 Givens gates rotate {|01⟩, |10⟩} while keeping |00⟩ and |11⟩ untouched.',
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 0.5236,
        defaultPhi: 1.0472,
        defaultRadius: 1.0,
        caption: 'Unit Circle Trigonometric Projections (cos θ, sin θ) & 2-Qubit Givens Excitation Subspace',
      },
    },
    {
      id: 'd2-t2',
      dayNumber: 2,
      topicNumber: 2,
      title: 'Radian Measure & Fundamental Trigonometric Identities',
      subtitle: 'Arc-length radian angles θ = s/r, Pythagorean identity cos²(θ/2) + sin²(θ/2) = 1, and parity symmetries',
      definition: {
        intuition:
          'Radians measure an angle by the arc length s it subtends on a unit circle (θ = s/r, so 360° = 2π radians). All continuous quantum gate generators exp(-i θ P / 2) require angles strictly in radians so that their derivatives hold without scaling factors.',
        formalLatex:
          '\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\cdot \\frac{\\pi}{180^\\circ}, \\quad \\cos^2\\alpha + \\sin^2\\alpha = 1, \\quad \\cos(-\\theta) = \\cos\\theta, \\quad \\sin(-\\theta) = -\\sin\\theta',
        keyTerms: [
          {
            term: 'Radian Conversion π/180°',
            traceId: 'd2t2-rad',
            description: 'Dimensionless angle measure required by all quantum rotation gates R_x(θ), R_y(θ), R_z(θ).',
          },
          {
            term: 'Pythagorean Half-Angle Identity',
            traceId: 'd2t2-pyth',
            description: 'cos²(θ/2) + sin²(θ/2) = 1 ensures every Bloch rotation R_y(θ) is unitary.',
          },
          {
            term: 'Even/Odd Parity Symmetry',
            traceId: 'd2t2-parity',
            description: 'cos(-θ) = cos(θ) and sin(-θ) = -sin(θ) imply R_y(θ)† = R_y(-θ).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In Qiskit, PennyLane, and Cirq, passing degrees instead of radians to `RYGate(theta)` produces incorrect states. Even/odd trigonometric parity identities cos(-θ) = cos θ and sin(-θ) = -sin θ prove why reversing the angle of any Pauli rotation gate yields its exact inverse R_P(-θ) = R_P(θ)†.',
        quantumDomains: [
          'Half-Angle Bloch Rotations R_y(θ) = [[cos(θ/2), -sin(θ/2)], [sin(θ/2), cos(θ/2)]]',
          'Gate Adjoint Inversion via Angle Negation: R_y(θ)⁻¹ = R_y(-θ)',
          '2π vs 4π Spinor Global Phase Periodicity (R_y(2π) = -I)',
        ],
        coreIdentityLatex:
          'R_y(\\theta)^\\dagger = R_y(-\\theta), \\quad \\det(R_y(\\theta)) = \\cos^2(\\theta/2) + \\sin^2(\\theta/2) = 1',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'R_y(\\theta_1) \\otimes R_y(\\theta_2) \\quad \\text{with } \\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\frac{\\pi}{180^\\circ}',
        steps: [
          {
            stepNumber: 1,
            title: 'Convert Physical Rotation Angles from Degrees to Radians and Compute Half-Angles',
            formulaLatex:
              '\\theta = 90^\\circ \\cdot \\frac{\\pi}{180^\\circ} = \\frac{\\pi}{2} \\text{ rad} \\implies \\frac{\\theta}{2} = \\frac{\\pi}{4} \\text{ rad}, \\quad \\cos(\\pi/4) = \\sin(\\pi/4) = \\frac{\\sqrt{2}}{2}',
            explanation:
              'A 90° Bloch rotation uses half-angle π/4 inside the matrix entries.',
            traceIds: ['d2t2-rad', 'd2t2-l1'],
          },
          {
            stepNumber: 2,
            title: 'Apply Even/Odd Parity Identities to Construct Negative-Angle Rotations',
            formulaLatex:
              '\\cos(-\\pi/6) = \\cos(\\pi/6) = \\frac{\\sqrt{3}}{2}, \\quad \\sin(-\\pi/6) = -\\sin(\\pi/6) = -\\frac{1}{2}',
            explanation:
              'Cosine absorbs the minus sign (even), whereas sine factors the minus sign out (odd).',
            traceIds: ['d2t2-parity', 'd2t2-l2'],
          },
          {
            stepNumber: 3,
            title: 'Verify Unitarity via the Pythagorean Identity cos²(θ/2) + sin²(θ/2) = 1',
            formulaLatex:
              '\\det\\big(R_y(\\theta)\\big) = \\cos^2(\\theta/2) + \\sin^2(\\theta/2) = 1',
            explanation:
              'The determinant and column norms of R_y(θ) equal 1 for every real radian angle θ.',
            traceIds: ['d2t2-pyth', 'd2t2-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Radian Half-Angle & Parity Inversion Circuit on a 2-Qubit Register',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ = [1, 0, 0, 0]ᵀ, we apply 4 sequential 4×4 layers parameterized in radians: (1) R_y(π/2) ⊗ I₂, (2) Negative-angle Parity Rotation I₂ ⊗ R_y(-π/3), (3) Controlled-R_y(π/3) Gate U₃, and (4) Complex Phase Gate U₄.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix} = |00\\rangle',
        taggedValues: [
          {
            id: 'd2t2-v1',
            symbol: '\\theta_A = \\frac{\\pi}{2},\\; \\theta_B = -\\frac{\\pi}{3}',
            latex: '\\theta_A = \\frac{\\pi}{2} \\text{ rad},\\; \\theta_B = -\\frac{\\pi}{3} \\text{ rad}',
            valueDisplay: 'π/2 rad, -π/3 rad',
            tag: 'User-Defined',
            explanation: 'Radian rotation parameters chosen for the 2-qubit circuit.',
          },
          {
            id: 'd2t2-v2',
            symbol: '\\pi',
            latex: '\\pi \\approx 3.14159265',
            valueDisplay: '3.141593',
            tag: 'Constant',
            explanation: 'Half-turn radian constant.',
          },
          {
            id: 'd2t2-v3',
            symbol: '\\cos(-\\pi/6),\\; \\sin(-\\pi/6)',
            latex: '\\cos(-\\pi/6) = +\\frac{\\sqrt{3}}{2},\\; \\sin(-\\pi/6) = -0.5',
            valueDisplay: '+0.8660, -0.5000',
            tag: 'Formula-Defined',
            explanation: 'Half-angle values evaluated via θ_B/2 = -π/6 and even/odd parity laws.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Qubit-0 Radian Rotation U₁ = R_y(π/2) ⊗ I₂ (Half-Angle π/4)',
            gateName: 'U₁ = R_y(π/2) ⊗ I₂',
            matrixLatex:
              'U_1 = \\frac{\\sqrt{2}}{2}\\begin{bmatrix} 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\\\ 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\psi_{1,r} = \\sum_{c=0}^{3} (U_1)_{r,c} \\, \\psi_{0,c}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = \\cos(\\pi/4)(1) = \\frac{\\sqrt{2}}{2},\\quad \\psi_{1,2} = \\sin(\\pi/4)(1) = \\frac{\\sqrt{2}}{2}',
            ],
            arithmeticBreakdown: [
              'Half-angle of θ_A = π/2 is π/4; cos(π/4) = sin(π/4) = √2/2',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} \\frac{\\sqrt{2}}{2} \\\\ 0 \\\\ \\frac{\\sqrt{2}}{2} \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5 + 0.5 = 1.00',
            traceTokens: [
              { tokenId: 'd2t2-rad', label: 'θ_A/2 = π/4 rad', latex: '\\theta_A/2 = \\pi/4', role: 'intermediate' },
              { tokenId: 'd2t2-l1', label: '|ψ₁⟩ = [√2/2, 0, √2/2, 0]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Qubit-1 Negative-Radian Rotation U₂ = I₂ ⊗ R_y(-π/3)',
            gateName: 'U₂ = I₂ ⊗ R_y(-π/3) (Half-angle -π/6)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} \\frac{\\sqrt{3}}{2} & \\frac{1}{2} & 0 & 0 \\\\ -\\frac{1}{2} & \\frac{\\sqrt{3}}{2} & 0 & 0 \\\\ 0 & 0 & \\frac{\\sqrt{3}}{2} & \\frac{1}{2} \\\\ 0 & 0 & -\\frac{1}{2} & \\frac{\\sqrt{3}}{2} \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\, \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = \\frac{\\sqrt{6}}{4},\\quad \\psi_{2,1} = -\\frac{\\sqrt{2}}{4},\\quad \\psi_{2,2} = \\frac{\\sqrt{6}}{4},\\quad \\psi_{2,3} = -\\frac{\\sqrt{2}}{4}',
            ],
            arithmeticBreakdown: [
              'sin(-π/6) = -1/2 produces negative sign on odd basis indices',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} \\frac{\\sqrt{6}}{4} \\\\ -\\frac{\\sqrt{2}}{4} \\\\ \\frac{\\sqrt{6}}{4} \\\\ -\\frac{\\sqrt{2}}{4} \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\frac{6+2+6+2}{16} = 1.00',
            traceTokens: [
              { tokenId: 'd2t2-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd2t2-parity', label: 'sin(-π/6) = -1/2', latex: '\\sin(-\\pi/6) = -0.5', role: 'intermediate' },
              { tokenId: 'd2t2-l2', label: '|ψ₂⟩ = [√6/4, -√2/4, √6/4, -√2/4]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Controlled-R_y(π/3) Gate U₃ Undoing Negative Rotation on |1q₁⟩',
            gateName: 'U₃ = Controlled-R_y(π/3)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & \\frac{\\sqrt{3}}{2} & -\\frac{1}{2} \\\\ 0 & 0 & \\frac{1}{2} & \\frac{\\sqrt{3}}{2} \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_3)_{r,c} \\, \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\frac{\\sqrt{6}}{4},\\quad \\psi_{3,1} = -\\frac{\\sqrt{2}}{4},\\quad \\psi_{3,2} = \\frac{3\\sqrt{2}+\\sqrt{2}}{8} = \\frac{\\sqrt{2}}{2},\\quad \\psi_{3,3} = 0',
            ],
            arithmeticBreakdown: [
              'R_y(+π/3) R_y(-π/3) = I₂ on the lower 2×2 block',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} \\frac{\\sqrt{6}}{4} \\\\ -\\frac{\\sqrt{2}}{4} \\\\ \\frac{\\sqrt{2}}{2} \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.375 + 0.125 + 0.500 = 1.00',
            traceTokens: [
              { tokenId: 'd2t2-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd2t2-l3', label: '|ψ₃⟩ = [√6/4, -√2/4, √2/2, 0]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Complex Phase & Pythagorean Projection Gate U₄ on |ψ₃⟩',
            gateName: 'U₄ = diag(1, i, 1, -i)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad \\psi_{4,r} = \\sum_{c=0}^{3} (U_4)_{r,c} \\, \\psi_{3,c}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = \\frac{\\sqrt{6}}{4},\\quad \\psi_{4,1} = -i\\frac{\\sqrt{2}}{4},\\quad \\psi_{4,2} = \\frac{\\sqrt{2}}{2},\\quad \\psi_{4,3} = 0',
            ],
            arithmeticBreakdown: [
              'Pythagorean check on q₀=0 subspace: 0.375 + 0.125 = 0.5(cos²(π/6) + sin²(π/6)) = 0.5',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} \\frac{\\sqrt{6}}{4} \\\\ -i\\frac{\\sqrt{2}}{4} \\\\ \\frac{\\sqrt{2}}{2} \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.375 + 0.125 + 0.500 = 1.00',
            traceTokens: [
              { tokenId: 'd2t2-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd2t2-pyth', label: '0.375 + 0.125 = 0.5(cos²+sin²)', latex: '\\cos^2+\\sin^2=1', role: 'intermediate' },
              { tokenId: 'd2t2-l4', label: '|ψ₄⟩ Final Radian State', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = \\left[\\frac{\\sqrt{6}}{4},\\; -i\\frac{\\sqrt{2}}{4},\\; \\frac{\\sqrt{2}}{2},\\; 0\\right]^T, \\quad P = [0.375, 0.125, 0.5, 0]',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([1.0, 0.0, 0.0, 0.0], dtype=complex))

def ry_2x2(theta_rad):
    c, s = np.cos(theta_rad / 2.0), np.sin(theta_rad / 2.0)
    return np.array([[c, -s], [s, c]], dtype=complex)

U1 = Operator(np.kron(ry_2x2(np.pi / 2.0), np.eye(2)))
U2 = Operator(np.kron(np.eye(2), ry_2x2(-np.pi / 3.0)))
U3_mat = np.eye(4, dtype=complex)
U3_mat[2:4, 2:4] = ry_2x2(np.pi / 3.0)
U3 = Operator(U3_mat)
U4 = Operator(np.diag([1.0, 1j, 1.0, -1j]))

psi4 = psi0.evolve(U1).evolve(U2).evolve(U3).evolve(U4)
print("Layer 4 Statevector:", np.round(psi4.data, 4))
print("Layer 4 Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Layer 4 Statevector: [0.6124+0.j     0.    -0.3536j 0.7071+0.j     0.    +0.j    ]
Layer 4 Probabilities: [0.375 0.125 0.5   0.   ]`,
      },
      useCase: {
        title: 'Parameterized Rotation Gates (`RYGate`, `qml.RY`) & Parameter-Shift Gradient Calculus',
        libraryMapping:
          'Every quantum SDK (`RYGate(theta)`, `qml.RY(theta, wires=0)`) expects radian inputs because the parameter-shift gradient rule ∂⟨H⟩/∂θ = ½[⟨H⟩(θ + π/2) - ⟨H⟩(θ - π/2)] relies on radian derivative identities.',
        algorithmicRole:
          'Forms the variational backbone of hardware-efficient ansätze (`RealAmplitudes`, `EfficientSU2`).',
        classicalAnalogy:
          'Comparable to radian frequency requirements in PyTorch `torch.fft` and sinusoidal positional encodings.',
      },
      recap: [
        'Always convert degrees to radians via θ_rad = θ_deg × (π / 180°) before evaluating quantum gates.',
        'Bloch rotation gates R_x(θ), R_y(θ), R_z(θ) evaluate trigonometric functions at the half-angle θ/2.',
        'Even/odd parity cos(-θ/2) = cos(θ/2) and sin(-θ/2) = -sin(θ/2) proves R_y(θ)† = R_y(-θ).',
        'Pythagorean identity cos²(θ/2) + sin²(θ/2) = 1 guarantees det(R_y(θ)) = 1.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: -1.0472,
        defaultRadius: 1.0,
        caption: '3D Bloch Sphere Half-Angle Radian Rotation (θ/2) & Even/Odd Trigonometric Parity Explorer',
      },
    },
    {
      id: 'd2-t3',
      dayNumber: 2,
      topicNumber: 3,
      title: 'Sum, Difference & Double-Angle Formulas',
      subtitle: 'Coherent rotation merging R(α)R(β) = R(α+β), Grover double-angle steps, and power-reduction identities',
      definition: {
        intuition:
          'Sum and difference formulas express cos(α ± β) and sin(α ± β) in terms of individual angles α and β. Multiplying two coaxial rotation matrices automatically triggers these angle-addition identities, merging two separate hardware pulses into a single rotation of angle α + β.',
        formalLatex:
          '\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta, \\quad \\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta, \\quad \\sin(2\\theta) = 2\\sin\\theta\\cos\\theta',
        keyTerms: [
          {
            term: 'Angle-Sum Matrix Fusion',
            traceId: 'd2t3-sum',
            description: 'Multiplying R_y(2α) and R_y(2β) yields R_y(2(α+β)) via cos(α+β) and sin(α+β).',
          },
          {
            term: 'Double-Angle Identity sin(2θ)',
            traceId: 'd2t3-double',
            description: 'sin(2θ) = 2 sin(θ)cos(θ) governs off-diagonal coherence in density matrices.',
          },
          {
            term: 'Power-Reduction Formula',
            traceId: 'd2t3-power',
            description: 'cos²(θ/2) = (1 + cos θ)/2 links Born probabilities directly to Bloch z-coordinate cos θ.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Quantum compilers (`Optimize1qGatesDecomposition`) use angle-sum formulas to fuse adjacent rotations and reduce gate depth. Power-reduction formulas cos²(θ/2) = (1 + cos θ)/2 provide the exact bridge between 2D Hilbert space probabilities and the 3D Bloch vector coordinate z = cos θ.',
        quantumDomains: [
          'Quantum Transpiler 1-Qubit Gate Fusion: R_y(θ₁) R_y(θ₂) = R_y(θ₁ + θ₂)',
          'Bloch Sphere Probability-to-Coordinate Bridge: P(0) = (1 + cos θ)/2',
          'Grover Search Iteration Angle Progression: sin((2k+1)θ)',
        ],
        coreIdentityLatex:
          'P(|0\\rangle) = \\cos^2\\!\\left(\\frac{\\theta}{2}\\right) = \\frac{1 + \\cos\\theta}{2}, \\quad P(|1\\rangle) = \\sin^2\\!\\left(\\frac{\\theta}{2}\\right) = \\frac{1 - \\cos\\theta}{2}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'R(\\alpha)R(\\beta) = \\begin{bmatrix} \\cos(\\alpha+\\beta) & -\\sin(\\alpha+\\beta) \\\\ \\sin(\\alpha+\\beta) & \\cos(\\alpha+\\beta) \\end{bmatrix}',
        steps: [
          {
            stepNumber: 1,
            title: 'Derive Exact Non-Standard Quantum Gate Angles (15° = 45° - 30°)',
            formulaLatex:
              '\\cos(15^\\circ) = \\cos(45^\\circ - 30^\\circ) = \\frac{\\sqrt{6} + \\sqrt{2}}{4} \\approx 0.965926',
            explanation:
              'Angle-difference formulas give closed-form algebraic entries for π/12 (15°) quantum gates.',
            traceIds: ['d2t3-sum', 'd2t3-l1'],
          },
          {
            stepNumber: 2,
            title: 'Apply Double-Angle Formulas to Two Equal Sequential Rotations (2 × 15° = 30°)',
            formulaLatex:
              '\\sin(30^\\circ) = 2\\sin(15^\\circ)\\cos(15^\\circ) = \\frac{1}{2}',
            explanation:
              'Applying two 15° rotations doubles the effective angle to 30°.',
            traceIds: ['d2t3-double', 'd2t3-l2'],
          },
          {
            stepNumber: 3,
            title: 'Verify Power-Reduction Formula for Measurement Probabilities',
            formulaLatex:
              '\\cos^2(30^\\circ) = \\frac{1 + \\cos(60^\\circ)}{2} = \\frac{1 + 0.5}{2} = 0.75',
            explanation:
              'Eliminates squares by expressing probability in terms of the double-angle cosine.',
            traceIds: ['d2t3-power', 'd2t3-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Angle-Sum Gate Fusion & Double-Angle Grover Progression on 2 Qubits',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ = [1, 0, 0, 0]ᵀ, we execute 4 sequential 4×4 rotation layers: (1) α = 15° rotation U₁, (2) β = 30° rotation U₂ merging to α + β = 45°, (3) Double-Angle Second-Qubit Rotation U₃ by 2 × 15° = 30°, and (4) Angle-Difference Gate U₄.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd2t3-v1',
            symbol: '\\alpha = 15^\\circ,\\; \\beta = 30^\\circ',
            latex: '\\alpha = \\frac{\\pi}{12},\\; \\beta = \\frac{\\pi}{6}',
            valueDisplay: '15° (π/12), 30° (π/6)',
            tag: 'User-Defined',
            explanation: 'Component angles chosen for sequential 2-qubit rotation fusion.',
          },
          {
            id: 'd2t3-v2',
            symbol: 'c_{15},\\; s_{15}',
            latex: 'c_{15} = \\frac{\\sqrt{6}+\\sqrt{2}}{4} \\approx 0.965926,\\; s_{15} = \\frac{\\sqrt{6}-\\sqrt{2}}{4} \\approx 0.258819',
            valueDisplay: '0.9659, 0.2588',
            tag: 'Formula-Defined',
            explanation: 'Exact trigonometric values calculated from cos(45°-30°) and sin(45°-30°).',
          },
          {
            id: 'd2t3-v3',
            symbol: '\\frac{\\sqrt{2}}{2}',
            latex: '\\cos(45^\\circ) = \\sin(45^\\circ) = \\frac{\\sqrt{2}}{2}',
            valueDisplay: '0.707107',
            tag: 'Constant',
            explanation: 'Symmetric 45° trigonometric constant.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: 15° Angle-Difference Rotation U₁ (α = 45° - 30° = 15°) on |ψ₀⟩',
            gateName: 'U₁ = R(15°) ⊗ I₂',
            matrixLatex:
              'U_1 = \\begin{bmatrix} c_{15} & 0 & -s_{15} & 0 \\\\ 0 & c_{15} & 0 & -s_{15} \\\\ s_{15} & 0 & c_{15} & 0 \\\\ 0 & s_{15} & 0 & c_{15} \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\psi_{1,r} = \\sum_{c=0}^{3} (U_1)_{r,c} \\, \\psi_{0,c}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = c_{15} \\approx 0.965926,\\quad \\psi_{1,2} = s_{15} \\approx 0.258819',
            ],
            arithmeticBreakdown: [
              'c₁₅² = (2+√3)/4 ≈ 0.933013; s₁₅² = (2-√3)/4 ≈ 0.066987',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.965926 \\\\ 0 \\\\ 0.258819 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.933013 + 0.066987 = 1.00',
            traceTokens: [
              { tokenId: 'd2t3-sum', label: 'cos(45°-30°) = 0.9659', latex: '\\cos(15^\\circ) = 0.9659', role: 'intermediate' },
              { tokenId: 'd2t3-l1', label: '|ψ₁⟩ = [c₁₅, 0, s₁₅, 0]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: 30° Rotation U₂ Merging with Layer 1 via Angle-Sum Formula (15° + 30° = 45°)',
            gateName: 'U₂ = R(30°) ⊗ I₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} \\frac{\\sqrt{3}}{2} & 0 & -\\frac{1}{2} & 0 \\\\ 0 & \\frac{\\sqrt{3}}{2} & 0 & -\\frac{1}{2} \\\\ \\frac{1}{2} & 0 & \\frac{\\sqrt{3}}{2} & 0 \\\\ 0 & \\frac{1}{2} & 0 & \\frac{\\sqrt{3}}{2} \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\, \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = \\cos(30^\\circ+15^\\circ) = \\frac{\\sqrt{2}}{2},\\quad \\psi_{2,2} = \\sin(30^\\circ+15^\\circ) = \\frac{\\sqrt{2}}{2}',
            ],
            arithmeticBreakdown: [
              '(√3/2)(√6+√2)/4 - (1/2)(√6-√2)/4 = 4√2/8 = √2/2',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} \\frac{\\sqrt{2}}{2} \\\\ 0 \\\\ \\frac{\\sqrt{2}}{2} \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5 + 0.5 = 1.00',
            traceTokens: [
              { tokenId: 'd2t3-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd2t3-l2', label: '|ψ₂⟩ = [√2/2, 0, √2/2, 0]ᵀ (45° Fused)', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Double-Angle Second-Qubit Gate U₃ (2α = 2 × 15° = 30°) on |ψ₂⟩',
            gateName: 'U₃ = I₂ ⊗ R(30°)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} \\frac{\\sqrt{3}}{2} & -\\frac{1}{2} & 0 & 0 \\\\ \\frac{1}{2} & \\frac{\\sqrt{3}}{2} & 0 & 0 \\\\ 0 & 0 & \\frac{\\sqrt{3}}{2} & -\\frac{1}{2} \\\\ 0 & 0 & \\frac{1}{2} & \\frac{\\sqrt{3}}{2} \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_3)_{r,c} \\, \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\frac{\\sqrt{6}}{4},\\quad \\psi_{3,1} = \\frac{\\sqrt{2}}{4},\\quad \\psi_{3,2} = \\frac{\\sqrt{6}}{4},\\quad \\psi_{3,3} = \\frac{\\sqrt{2}}{4}',
            ],
            arithmeticBreakdown: [
              'Double-angle check: sin(30°) = 2·s₁₅·c₁₅ = 2(6-2)/16 = 0.5',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} \\frac{\\sqrt{6}}{4} \\\\ \\frac{\\sqrt{2}}{4} \\\\ \\frac{\\sqrt{6}}{4} \\\\ \\frac{\\sqrt{2}}{4} \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.375 + 0.125 + 0.375 + 0.125 = 1.00',
            traceTokens: [
              { tokenId: 'd2t3-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd2t3-double', label: '2·s₁₅·c₁₅ = sin(30°) = 0.5', latex: '2\\sin(15^\\circ)\\cos(15^\\circ)=0.5', role: 'intermediate' },
              { tokenId: 'd2t3-l3', label: '|ψ₃⟩ = [√6/4, √2/4, √6/4, √2/4]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Angle-Subtraction Gate U₄ = R(-45°) ⊗ I₂ on |ψ₃⟩',
            gateName: 'U₄ = R(-45°) ⊗ I₂',
            matrixLatex:
              'U_4 = \\frac{\\sqrt{2}}{2}\\begin{bmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ -1 & 0 & 1 & 0 \\\\ 0 & -1 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad \\psi_{4,r} = \\sum_{c=0}^{3} (U_4)_{r,c} \\, \\psi_{3,c}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = \\frac{\\sqrt{3}}{2},\\quad \\psi_{4,1} = 0.5,\\quad \\psi_{4,2} = 0,\\quad \\psi_{4,3} = 0',
            ],
            arithmeticBreakdown: [
              'Power-reduction check: P(00) = (1 + cos 60°)/2 = 0.75',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} \\frac{\\sqrt{3}}{2} \\\\ \\frac{1}{2} \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.75 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd2t3-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd2t3-power', label: 'P(00) = (1+cos 60°)/2 = 0.75', latex: 'P(00) = 0.75', role: 'intermediate' },
              { tokenId: 'd2t3-l4', label: '|ψ₄⟩ = [√3/2, 1/2, 0, 0]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = \\left[\\frac{\\sqrt{3}}{2},\\; \\frac{1}{2},\\; 0,\\; 0\\right]^T, \\quad P(00) = \\frac{1 + \\cos(60^\\circ)}{2} = 0.75',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([1.0, 0.0, 0.0, 0.0], dtype=complex))

def rot2d(angle_deg):
    rad = np.deg2rad(angle_deg)
    return np.array([[np.cos(rad), -np.sin(rad)], [np.sin(rad), np.cos(rad)]], dtype=complex)

U1 = Operator(np.kron(rot2d(15.0), np.eye(2)))
U2 = Operator(np.kron(rot2d(30.0), np.eye(2)))
U3 = Operator(np.kron(np.eye(2), rot2d(30.0)))
U4 = Operator(np.kron(rot2d(-45.0), np.eye(2)))

psi4 = psi0.evolve(U1).evolve(U2).evolve(U3).evolve(U4)
print("Layer 4 Statevector:", np.round(psi4.data, 4))
print("Layer 4 Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Layer 4 Statevector: [0.866+0.j 0.5  +0.j 0.   +0.j 0.   +0.j]
Layer 4 Probabilities: [0.75 0.25 0.   0.  ]`,
      },
      useCase: {
        title: 'Transpiler Gate Merging (`Optimize1qGatesDecomposition`) & Grover Iteration Amplification',
        libraryMapping:
          'Qiskit’s `Optimize1qGatesDecomposition` and PennyLane’s `qml.transforms.merge_rotations` combine consecutive rotations R_P(θ₁)R_P(θ₂) → R_P(θ₁ + θ₂) using trigonometric addition laws.',
        algorithmicRole:
          'In Grover’s search algorithm, each oracle + diffusion step advances the angle by 2θ via sin((2k+1)θ).',
        classicalAnalogy:
          'Analogous to Rotary Position Embedding (RoPE) token relative-distance products in Transformer LLMs.',
      },
      recap: [
        'Angle-addition identities prove R(α)R(β) = R(α + β) for coaxial quantum rotation gates.',
        'Double-angle identity sin(2θ) = 2 sin(θ)cos(θ) governs off-diagonal quantum coherence.',
        'Power-reduction formulas cos²(θ/2) = (1 + cos θ)/2 map Hilbert space probabilities to 3D Bloch z-coordinates.',
        'Gate fusion collapses multiple sequential single-qubit pulses into a single hardware pulse.',
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 0.2618,
        defaultPhi: 0.7854,
        defaultRadius: 1.0,
        caption: 'Angle-Addition Gate Fusion R(α)R(β) = R(α+β) & Power-Reduction Bloch Z-Projection',
      },
    },
    {
      id: 'd2-t4',
      dayNumber: 2,
      topicNumber: 4,
      title: 'Polar Coordinate System (Conversion between (x, y) and (r, θ))',
      subtitle: 'Separating amplitude magnitude r = √(x²+y²) from quantum phase angle θ = atan2(y, x)',
      definition: {
        intuition:
          'The polar coordinate system represents a point in the plane by its radial distance r ≥ 0 from the origin and its counterclockwise azimuth angle θ from the positive x-axis. Converting Cartesian (x, y) into polar (r, θ) separates a quantum amplitude into its probability weight r = |z| and its interference phase angle θ = arg(z).',
        formalLatex:
          'r = \\sqrt{x^2 + y^2}, \\quad \\theta = \\text{atan2}(y, x), \\quad x = r\\cos\\theta, \\quad y = r\\sin\\theta',
        keyTerms: [
          {
            term: 'Radial Modulus r = √(x²+y²)',
            traceId: 'd2t4-radius',
            description: 'Non-negative magnitude whose square r² gives the Born measurement probability.',
          },
          {
            term: 'Quadrant-Aware Azimuth atan2(y, x)',
            traceId: 'd2t4-atan2',
            description: 'Principal phase angle θ ∈ (-π, π] accounting for the signs of both x and y.',
          },
          {
            term: 'Polar-to-Cartesian Reconstruction',
            traceId: 'd2t4-cart',
            description: '(x, y) = (r cos θ, r sin θ) resolves a polar amplitude into real and imaginary axes.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In quantum state tomography, raw statevector coefficients arrive in Cartesian form (x + iy), but phase gates act naturally in polar coordinates: shifting θ → θ + φ while keeping r constant.',
        quantumDomains: [
          'Quantum State Tomography (Separating Magnitude r_k from Relative Phase θ_k)',
          'Pure Phase Gates (Modifying θ without altering radial probability r²)',
          'Bloch Sphere Spherical-Polar Projections (r, θ, φ)',
        ],
        coreIdentityLatex:
          'c_k = x_k + i y_k = r_k(\\cos\\theta_k + i\\sin\\theta_k), \\quad P(k) = r_k^2 = x_k^2 + y_k^2',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '(x, y) \\longleftrightarrow (r, \\theta): \\quad r = \\sqrt{x^2 + y^2}, \\quad \\theta = \\text{atan2}(y, x), \\quad x = r\\cos\\theta,\\; y = r\\sin\\theta',
        steps: [
          {
            stepNumber: 1,
            title: 'Convert Cartesian Amplitude Components (x, y) into Polar Radius r and Angle θ',
            formulaLatex:
              '(x, y) = (-0.25, 0.25\\sqrt{3}) \\implies r = \\sqrt{0.0625 + 0.1875} = 0.5, \\quad \\theta = \\frac{2\\pi}{3}',
            explanation:
              'Since x < 0 and y > 0 (Quadrant II), θ = atan2(0.25√3, -0.25) = 2π/3 (120°).',
            traceIds: ['d2t4-radius', 'd2t4-atan2', 'd2t4-l1'],
          },
          {
            stepNumber: 2,
            title: 'Rotate Polar Coordinates by Δθ while Preserving Radius r',
            formulaLatex:
              '(r, \\theta) \\mapsto (r, \\theta + \\Delta\\theta) = \\left(0.5,\\; \\frac{2\\pi}{3} - \\frac{2\\pi}{3}\\right) = (0.5, 0)',
            explanation:
              'In polar coordinates, a phase rotation is a scalar addition on θ with zero change to r.',
            traceIds: ['d2t4-atan2', 'd2t4-l2'],
          },
          {
            stepNumber: 3,
            title: 'Convert Updated Polar Coordinates Back to Cartesian (x, y)',
            formulaLatex:
              'x\' = r\\cos(\\pi/4) = \\frac{1}{\\sqrt{2}}\\frac{1}{\\sqrt{2}} = 0.5, \\quad y\' = r\\sin(\\pi/4) = 0.5',
            explanation:
              'Reconstructs the Cartesian real and imaginary parts after the polar phase shift.',
            traceIds: ['d2t4-cart', 'd2t4-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Cartesian-to-Polar Phase Alignment & Radial Concentrator on a 2-Qubit Register',
        scenarioDescription:
          'A 2-qubit state |ψ₀⟩ is given in Cartesian form across all four quadrants: c₀ = 0.5, c₁ = -0.25 + 0.25√3 i, c₂ = -0.25 - 0.25√3 i, c₃ = 0.25 - 0.25√3 i. We convert each entry to polar (r_k, θ_k) and evolve through 4 4×4 unitary layers.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ -0.25 + 0.25\\sqrt{3}i \\\\ -0.25 - 0.25\\sqrt{3}i \\\\ 0.25 - 0.25\\sqrt{3}i \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd2t4-v1',
            symbol: '(x_k, y_k)',
            latex: '(x_1, y_1) = (-0.25, 0.25\\sqrt{3}),\\; (x_2, y_2) = (-0.25, -0.25\\sqrt{3})',
            valueDisplay: 'Multi-Quadrant Cartesian Amplitudes',
            tag: 'User-Defined',
            explanation: 'Initial Cartesian coordinates across Quadrants I, II, III, and IV.',
          },
          {
            id: 'd2t4-v2',
            symbol: 'r_k,\\; \\theta_k',
            latex: 'r_k = 0.5,\\; \\theta = [0,\\; 2\\pi/3,\\; -2\\pi/3,\\; -\\pi/3]',
            valueDisplay: 'r_k = 0.5, θ = [0, 2π/3, -2π/3, -π/3]',
            tag: 'Formula-Defined',
            explanation: 'Polar radii r_k = √(x_k² + y_k²) and angles θ_k = atan2(y_k, x_k).',
          },
          {
            id: 'd2t4-v3',
            symbol: '\\frac{\\sqrt{3}}{2}',
            latex: '\\frac{\\sqrt{3}}{2} \\approx 0.866025',
            valueDisplay: '0.866025',
            tag: 'Constant',
            explanation: '60° projection constant used in polar conversion.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Polar Phase Alignment Gate U₁ on |01⟩ and |10⟩ (Δθ₁ = -2π/3, Δθ₂ = +2π/3)',
            gateName: 'U₁ = diag(1, e^(-i2π/3), e^(+i2π/3), 1)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -0.5 - 0.5\\sqrt{3}i & 0 & 0 \\\\ 0 & 0 & -0.5 + 0.5\\sqrt{3}i & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad (r_k, \\theta_k) \\mapsto (r_k, \\theta_k + \\Delta\\theta_k)',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.5,\\quad \\psi_{1,1} = 0.5\\cos(0) = 0.5,\\quad \\psi_{1,2} = 0.5\\cos(0) = 0.5,\\quad \\psi_{1,3} = 0.25 - 0.25\\sqrt{3}i',
            ],
            arithmeticBreakdown: [
              'Rotating θ₁ = 2π/3 by -2π/3 aligns c₁ directly onto the positive real axis at θ = 0',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.25 - 0.25\\sqrt{3}i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd2t4-radius', label: 'r_k = 0.5', latex: 'r_k = 0.5', role: 'intermediate' },
              { tokenId: 'd2t4-atan2', label: 'θ₁ = 2π/3', latex: '\\theta_1 = 2\\pi/3', role: 'intermediate' },
              { tokenId: 'd2t4-l1', label: '|ψ₁⟩ Partially Phase-Aligned', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Quadrant-IV Phase Correction Gate U₂ (Δθ₃ = +π/3) on |ψ₁⟩',
            gateName: 'U₂ = diag(1, 1, 1, 0.5 + 0.5√3 i)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 0.5 + 0.5\\sqrt{3}i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\, \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.5,\\quad \\psi_{2,1} = 0.5,\\quad \\psi_{2,2} = 0.5,\\quad \\psi_{2,3} = 0.5',
            ],
            arithmeticBreakdown: [
              '(0.5 + 0.5√3 i)(0.25 - 0.25√3 i) = 0.125 + 0.375 = 0.5',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd2t4-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd2t4-l2', label: '|ψ₂⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Radial Redistribution Gate U₃ = H ⊗ I₂ on |ψ₂⟩',
            gateName: 'U₃ = H ⊗ I₂',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_3)_{r,c} \\, \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\frac{1}{\\sqrt{2}},\\quad \\psi_{3,1} = \\frac{1}{\\sqrt{2}},\\quad \\psi_{3,2} = 0,\\quad \\psi_{3,3} = 0',
            ],
            arithmeticBreakdown: [
              'Polar radii update to [1/√2, 1/√2, 0, 0]',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} \\frac{1}{\\sqrt{2}} \\\\ \\frac{1}{\\sqrt{2}} \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5 + 0.5 = 1.00',
            traceTokens: [
              { tokenId: 'd2t4-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd2t4-cart', label: 'r₀ = r₁ = 1/√2, θ = 0', latex: 'r_0 = r_1 = 1/\\sqrt{2}', role: 'intermediate' },
              { tokenId: 'd2t4-l3', label: '|ψ₃⟩ = [1/√2, 1/√2, 0, 0]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Polar-to-Cartesian Target Injection Gate U₄ (Setting θ₁ = π/4) on |ψ₃⟩',
            gateName: 'U₄ = diag(1, e^(iπ/4), 1, 1)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & \\frac{1+i}{\\sqrt{2}} & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad x_k = r_k\\cos\\theta_k,\\; y_k = r_k\\sin\\theta_k',
            substitutionStepsLatex: [
              '\\psi_{4,0} = \\frac{1}{\\sqrt{2}},\\quad \\psi_{4,1} = 0.5 + 0.5i,\\quad \\psi_{4,2} = 0,\\quad \\psi_{4,3} = 0',
            ],
            arithmeticBreakdown: [
              'x₁ = (1/√2)cos(π/4) = 0.5, y₁ = (1/√2)sin(π/4) = 0.5',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} \\frac{1}{\\sqrt{2}} \\\\ 0.5 + 0.5i \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5 + (0.25 + 0.25) = 1.00',
            traceTokens: [
              { tokenId: 'd2t4-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd2t4-l4', label: '|ψ₄⟩ = [1/√2, 0.5+0.5i, 0, 0]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = \\left[\\frac{1}{\\sqrt{2}},\\; 0.5 + 0.5i,\\; 0,\\; 0\\right]^T, \\quad (r_1, \\theta_1) = \\left(\\frac{1}{\\sqrt{2}}, \\frac{\\pi}{4}\\right)',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

s3 = np.sqrt(3)
psi0 = Statevector(np.array([
    0.5 + 0j,
    -0.25 + 0.25*s3*1j,
    -0.25 - 0.25*s3*1j,
    0.25 - 0.25*s3*1j
], dtype=complex))

U1 = Operator(np.diag([1.0, np.exp(-2j*np.pi/3), np.exp(2j*np.pi/3), 1.0]))
U2 = Operator(np.diag([1.0, 1.0, 1.0, np.exp(1j*np.pi/3)]))
H = (1.0/np.sqrt(2)) * np.array([[1, 1], [1, -1]], dtype=complex)
U3 = Operator(np.kron(H, np.eye(2)))
U4 = Operator(np.diag([1.0, np.exp(1j*np.pi/4), 1.0, 1.0]))

psi4 = psi0.evolve(U1).evolve(U2).evolve(U3).evolve(U4)
print("Initial Polar Angles (deg):", np.round(np.rad2deg(np.angle(psi0.data)), 2))
print("Layer 4 Final Statevector:", np.round(psi4.data, 4))`,
        expectedOutput: `Initial Polar Angles (deg): [   0.  120. -120.  -60.]
Layer 4 Final Statevector: [0.7071+0.j  0.5   +0.5j 0.    +0.j  0.    +0.j ]`,
      },
      useCase: {
        title: 'Polar Phase Wheel Visualization (`plot_state_qsphere`) & Diagonal Phase Synthesis',
        libraryMapping:
          'Qiskit’s `plot_state_qsphere` calls `r = np.abs(state)` for node size and `theta = np.angle(state)` (`atan2(imag, real)`) for phase color-coding.',
        algorithmicRole:
          'Used in Quantum Phase Estimation (QPE) and Quantum State Tomography.',
        classicalAnalogy:
          'Identical to Polar Magnitude/Phase spectrum decomposition (`np.abs(fft)`, `np.angle(fft)`) in signal processing.',
      },
      recap: [
        'Polar radius r = √(x² + y²) gives the amplitude modulus; r² is the measurement probability.',
        'Polar azimuth θ = atan2(y, x) gives the quadrant-correct quantum interference phase in (-π, π].',
        'Cartesian reconstruction x = r cos θ, y = r sin θ decomposes polar amplitudes back into real and imaginary components.',
        'Pure phase gates modify θ → θ + Δθ while leaving radial probabilities r² invariant.',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 2.0944,
        defaultPhi: -1.0472,
        defaultRadius: 0.5,
        caption: 'Quadrant-Aware Polar Coordinate Conversion (r = √(x²+y²), θ = atan2(y, x)) Explorer',
      },
    },
  ],
};
