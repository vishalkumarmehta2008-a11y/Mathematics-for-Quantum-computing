import { DayModule } from '../types/syllabus';

export const day4Module: DayModule = {
  dayNumber: 4,
  phaseTitle: 'Phase 1: Foundational Mathematics & Complex Numbers (Days 1–7)',
  dayTheme: 'Polar Form, Principal Argument Arg(z), Euler’s Formula e^(iθ), Phase Rotations & nth Roots of Unity',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 3 Verified): Audited all 4 topics of Day 3 for 100% standalone arithmetic, 4x4 2-qubit operators, 4-layer circuit depth with full formula rewriting, explicit value tagging ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.',
  topics: [
    {
      id: 'd4-t1',
      dayNumber: 4,
      topicNumber: 1,
      title: 'Polar Form & Principal Argument of Complex Numbers',
      subtitle: 'Writing z = r(cos θ + i sin θ) with Principal Argument Arg(z) ∈ (-π, π] and polar multiplication',
      definition: {
        intuition:
          'Any non-zero complex number z = a + bi can be written in trigonometric polar form z = r(cos θ + i sin θ), where r = |z| = √(a² + b²) is the modulus and θ = Arg(z) ∈ (-π, π] is the unique Principal Argument. Multiplying two polar complex numbers multiplies their moduli (r₁r₂) and adds their arguments (θ₁ + θ₂), wrapping into (-π, π] via modulo 2π.',
        formalLatex:
          'z = r(\\cos\\theta + i\\sin\\theta), \\quad \\theta = \\text{Arg}(z) \\in (-\\pi, \\pi], \\quad z_1 z_2 = r_1 r_2\\big(\\cos(\\theta_1+\\theta_2) + i\\sin(\\theta_1+\\theta_2)\\big)',
        keyTerms: [
          {
            term: 'Principal Argument Arg(z) ∈ (-π, π]',
            traceId: 'd4t1-arg',
            description: 'Unique canonical phase angle restricted to the branch cut interval (-π, π].',
          },
          {
            term: 'Polar Product Rule r₁r₂ cis(θ₁+θ₂)',
            traceId: 'd4t1-polar-mul',
            description: 'Complex multiplication scales magnitudes and adds phase angles.',
          },
          {
            term: 'Branch Cut Wrapping (mod 2π)',
            traceId: 'd4t1-wrap',
            description: 'If θ₁ + θ₂ > π, subtract 2π to return to the principal interval (-π, π].',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Quantum phase estimation (QPE) and interferometry measure relative phases modulo 2π. Standardizing amplitudes via the Principal Argument Arg(c_k) ∈ (-π, π] prevents branch-cut ambiguities when comparing quantum states or unwrapping accumulated dynamical and geometric Berry phases.',
        quantumDomains: [
          'Principal Phase Extraction in Quantum Phase Estimation (QPE)',
          'Polar Amplitude Multiplication in Multi-Qubit Tensor Products |ψ_A⟩ ⊗ |ψ_B⟩',
          'Geometric Berry Phase & Aharonov-Bohm Loop Winding Numbers',
        ],
        coreIdentityLatex:
          '\\text{Arg}(z_1 z_2) = \\text{Arg}(z_1) + \\text{Arg}(z_2) + 2\\pi k \\in (-\\pi, \\pi], \\quad k \\in \\{-1, 0, 1\\}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'z_k = r_k(\\cos\\theta_k + i\\sin\\theta_k), \\quad \\theta_k = \\text{Arg}(z_k) = \\text{atan2}(\\text{Im } z_k, \\text{Re } z_k) \\in (-\\pi, \\pi]',
        steps: [
          {
            stepNumber: 1,
            title: 'Determine Principal Argument Arg(z) Across Quadrants with Branch Cut at -π',
            formulaLatex:
              'z = -\\frac{\\sqrt{3}}{4} - \\frac{1}{4}i \\quad (\\text{Quadrant III}) \\implies r = 0.5,\\; \\text{Arg}(z) = -\\pi + \\frac{\\pi}{6} = -\\frac{5\\pi}{6}',
            explanation:
              'In Quadrant III (a < 0, b < 0), Arg(z) is negative: atan2(-1/4, -√3/4) = -5π/6 (-150°).',
            traceIds: ['d4t1-arg', 'd4t1-l1'],
          },
          {
            stepNumber: 2,
            title: 'Multiply Polar Numbers and Wrap Angle Sum into (-π, π]',
            formulaLatex:
              '\\theta_1 = \\frac{3\\pi}{4},\\; \\theta_2 = \\frac{\\pi}{2} \\implies \\theta_1 + \\theta_2 = \\frac{5\\pi}{4} > \\pi \\implies \\text{Arg}(z_1 z_2) = \\frac{5\\pi}{4} - 2\\pi = -\\frac{3\\pi}{4}',
            explanation:
              'Subtracting 2π maps 5π/4 (+225°) to its principal argument -3π/4 (-135°).',
            traceIds: ['d4t1-polar-mul', 'd4t1-wrap', 'd4t1-l2'],
          },
          {
            stepNumber: 3,
            title: 'Apply Polar Quotient Rule to Subtract Principal Arguments',
            formulaLatex:
              '\\frac{z_1}{z_2} = \\frac{r_1}{r_2}\\big(\\cos(\\theta_1 - \\theta_2) + i\\sin(\\theta_1 - \\theta_2)\\big)',
            explanation:
              'Dividing polar numbers divides moduli and subtracts principal arguments.',
            traceIds: ['d4t1-arg', 'd4t1-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Principal Argument Wrapping & Polar Multiplication Pipeline on 2 Qubits',
        scenarioDescription:
          'We initialize |ψ₀⟩ with polar amplitudes of radius r_k = 0.5 and principal arguments Arg(z) = [0, 3π/4, -5π/6, π/3] and evolve through 4 4×4 unitary layers that rotate, wrap across the ±π branch cut, and recombine the polar state.',
        initialStateLatex:
          '|\\psi_0\\rangle = 0.5\\begin{bmatrix} \\cos(0) + i\\sin(0) \\\\ \\cos(3\\pi/4) + i\\sin(3\\pi/4) \\\\ \\cos(-5\\pi/6) + i\\sin(-5\\pi/6) \\\\ \\cos(\\pi/3) + i\\sin(\\pi/3) \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd4t1-v1',
            symbol: '\\theta_0, \\theta_1, \\theta_2, \\theta_3',
            latex: '\\theta_0 = 0,\\; \\theta_1 = \\frac{3\\pi}{4},\\; \\theta_2 = -\\frac{5\\pi}{6},\\; \\theta_3 = \\frac{\\pi}{3}',
            valueDisplay: '[0, 3π/4, -5π/6, π/3]',
            tag: 'User-Defined',
            explanation: 'Initial Principal Arguments in (-π, π].',
          },
          {
            id: 'd4t1-v2',
            symbol: 'r_k = 0.5',
            latex: 'r_0 = r_1 = r_2 = r_3 = 0.5',
            valueDisplay: '0.5',
            tag: 'Constant',
            explanation: 'Uniform polar radius for the 4 basis states.',
          },
          {
            id: 'd4t1-v3',
            symbol: '\\text{Arg}(z_1 e^{i\\pi/2})',
            latex: '\\frac{3\\pi}{4} + \\frac{\\pi}{2} - 2\\pi = -\\frac{3\\pi}{4} \\in (-\\pi, \\pi]',
            valueDisplay: '-3π/4 (-135°)',
            tag: 'Formula-Defined',
            explanation: 'Wrapped principal argument after crossing the π branch cut.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Branch-Cut Crossing Polar Phase Gate U₁ = diag(1, cis(π/2), cis(-π/2), cis(2π/3))',
            gateName: 'U₁ (Polar Branch-Cut Shifter)',
            matrixLatex:
              'U_1 = \\text{diag}\\big(1,\\; \\cos(\\pi/2)+i\\sin(\\pi/2),\\; \\cos(-\\pi/2)+i\\sin(-\\pi/2),\\; \\cos(2\\pi/3)+i\\sin(2\\pi/3)\\big)',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\theta\'_k = \\text{wrap}_{(-\\pi,\\pi]}(\\theta_k + \\Delta\\theta_k)',
            substitutionStepsLatex: [
              '\\theta\'_0 = 0 + 0 = 0',
              '\\theta\'_1 = \\frac{3\\pi}{4} + \\frac{\\pi}{2} = \\frac{5\\pi}{4} \\xrightarrow{-2\\pi} -\\frac{3\\pi}{4}',
              '\\theta\'_2 = -\\frac{5\\pi}{6} - \\frac{\\pi}{2} = -\\frac{8\\pi}{6} \\xrightarrow{+2\\pi} +\\frac{4\\pi}{6} = \\frac{2\\pi}{3}',
              '\\theta\'_3 = \\frac{\\pi}{3} + \\frac{2\\pi}{3} = \\pi \\in (-\\pi, \\pi]',
            ],
            arithmeticBreakdown: [
              'Wraps 5π/4 → -3π/4 and -4π/3 → +2π/3 inside (-π, π]',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = 0.5\\begin{bmatrix} 1 \\\\ \\cos(-3\\pi/4)+i\\sin(-3\\pi/4) \\\\ \\cos(2\\pi/3)+i\\sin(2\\pi/3) \\\\ -1 \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times 0.5^2 = 1.00',
            traceTokens: [
              { tokenId: 'd4t1-wrap', label: '5π/4 - 2π = -3π/4', latex: '-3\\pi/4', role: 'intermediate' },
              { tokenId: 'd4t1-l1', label: 'Arg(|ψ₁⟩) = [0, -3π/4, 2π/3, π]', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Polar Argument Equalization Gate U₂ = diag(1, cis(3π/4), cis(-2π/3), cis(0))',
            gateName: 'U₂ (Principal Argument Neutralizer)',
            matrixLatex:
              'U_2 = \\text{diag}\\big(1,\\; \\cos(3\\pi/4)+i\\sin(3\\pi/4),\\; \\cos(-2\\pi/3)+i\\sin(-2\\pi/3),\\; 1\\big)',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\theta\'\'_k = \\theta\'_k + \\Delta\\theta_k',
            substitutionStepsLatex: [
              '\\theta\'\'_0 = 0,\\quad \\theta\'\'_1 = -\\frac{3\\pi}{4} + \\frac{3\\pi}{4} = 0,\\quad \\theta\'\'_2 = \\frac{2\\pi}{3} - \\frac{2\\pi}{3} = 0,\\quad \\theta\'\'_3 = \\pi',
            ],
            arithmeticBreakdown: [
              'States 0, 1, 2 now have Arg = 0 (+0.5), while state 3 has Arg = π (-0.5)',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ -0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 \\times 4 = 1.00',
            traceTokens: [
              { tokenId: 'd4t1-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd4t1-polar-mul', label: 'cis(-3π/4)·cis(3π/4) = cis(0) = 1', latex: '\\text{cis}(0)=1', role: 'intermediate' },
              { tokenId: 'd4t1-l2', label: '|ψ₂⟩ = [0.5, 0.5, 0.5, -0.5]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: 2-Qubit Hadamard Polar Interference Gate U₃ = H ⊗ H on |ψ₂⟩',
            gateName: 'U₃ = H ⊗ H',
            matrixLatex:
              'U_3 = 0.5\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_3)_{r,c} \\, \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.5(0.5+0.5+0.5-0.5) = 0.5',
              '\\psi_{3,1} = 0.5(0.5-0.5+0.5+0.5) = 0.5',
              '\\psi_{3,2} = 0.5(0.5+0.5-0.5+0.5) = 0.5',
              '\\psi_{3,3} = 0.5(0.5-0.5-0.5-0.5) = -0.5',
            ],
            arithmeticBreakdown: [
              'Note that [0.5, 0.5, 0.5, -0.5]ᵀ is an eigenvector of H ⊗ H with eigenvalue +1!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ -0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd4t1-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd4t1-l3', label: '|ψ₃⟩ = |ψ₂⟩ (+1 Eigenvector of H⊗H)', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Controlled-Z & Polar Argument Verification Gate U₄ = CZ on |ψ₃⟩',
            gateName: 'U₄ = CZ = diag(1, 1, 1, -1)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad \\text{Arg}(-0.5 \\times -1) = \\text{Arg}(+0.5) = 0',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5,\\quad \\psi_{4,1} = 0.5,\\quad \\psi_{4,2} = 0.5,\\quad \\psi_{4,3} = (-1)(-0.5) = +0.5',
            ],
            arithmeticBreakdown: [
              'Flips the π phase on |11⟩ to 0, leaving all four Principal Arguments at Arg(ψ_{4,k}) = 0',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}, \\quad \\text{Arg}(\\psi_{4,k}) = [0, 0, 0, 0]',
            probabilityVerificationLatex:
              '4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd4t1-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd4t1-arg', label: 'Arg(ψ₄,k) = [0, 0, 0, 0]', latex: '\\text{Arg}(\\psi_4) = 0', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = [0.5,\\; 0.5,\\; 0.5,\\; 0.5]^T, \\quad \\text{Arg}(\\psi_4) = [0, 0, 0, 0]',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

angles0 = np.array([0.0, 3*np.pi/4, -5*np.pi/6, np.pi/3])
psi0 = Statevector(0.5 * (np.cos(angles0) + 1j * np.sin(angles0)))

U1 = Operator(np.diag(np.exp(1j * np.array([0.0, np.pi/2, -np.pi/2, 2*np.pi/3]))))
U2 = Operator(np.diag(np.exp(1j * np.array([0.0, 3*np.pi/4, -2*np.pi/3, 0.0]))))
U3 = Operator(0.5 * np.array([
    [1,  1,  1,  1],
    [1, -1,  1, -1],
    [1,  1, -1, -1],
    [1, -1, -1,  1]
], dtype=complex))
U4 = Operator(np.diag([1.0, 1.0, 1.0, -1.0]))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1 Principal Arguments (pi units):", np.round(np.angle(psi1.data) / np.pi, 4))
print("Layer 2 Statevector:", np.round(psi2.data, 4))
print("Layer 3 Statevector:", np.round(psi3.data, 4))
print("Layer 4 Statevector:", np.round(psi4.data, 4))`,
        expectedOutput: `Layer 1 Principal Arguments (pi units): [ 0.     -0.75    0.6667  1.    ]
Layer 2 Statevector: [ 0.5+0.j  0.5+0.j  0.5+0.j -0.5+0.j]
Layer 3 Statevector: [ 0.5+0.j  0.5+0.j  0.5+0.j -0.5+0.j]
Layer 4 Statevector: [0.5+0.j 0.5+0.j 0.5+0.j 0.5+0.j]`,
      },
      useCase: {
        title: 'Phase Unwrapping & Branch-Cut Handling in Iterative Quantum Phase Estimation (IQPE)',
        libraryMapping:
          'In Qiskit’s `IterativePhaseEstimation` and PennyLane’s `qml.QuantumPhaseEstimation`, bit-by-bit phase feedback calls `np.angle(z)` to obtain Arg(z) ∈ (-π, π] and maps negative angles via `(angle + 2*np.pi) % (2*np.pi)` onto [0, 2π).',
        algorithmicRole:
          'Prevents 2π phase-slip errors when estimating ground-state molecular energies E = -ℏ φ / t.',
        classicalAnalogy:
          'Directly parallels `np.unwrap(np.angle(H))` in interferometric SAR (InSAR) and phase-locked loop (PLL) demodulators.',
      },
      recap: [
        'Trigonometric polar form writes z = r(cos θ + i sin θ) with r = |z| and θ = Arg(z).',
        'The Principal Argument Arg(z) is uniquely restricted to the interval (-π, π].',
        'Multiplying two polar numbers multiplies radii r₁r₂ and adds angles θ₁ + θ₂ (wrapped modulo 2π into (-π, π]).',
        'At θ = π, cos(π) + i sin(π) = -1, marking the branch cut on the negative real axis.',
      ],
      visualizationConfig: {
        mode: 'euler-roots',
        defaultTheta: 2.3562,
        defaultPhi: 1.5708,
        defaultRadius: 0.5,
        caption: 'Principal Argument Branch Cut (-π, π] Wrapping & Polar Product Angle Addition',
      },
    },
    {
      id: 'd4-t2',
      dayNumber: 4,
      topicNumber: 2,
      title: "Euler's Formula (e^(iθ) = cos θ + i sin θ)",
      subtitle: 'Unifying complex exponentials with trigonometric oscillations, Euler’s Identity e^(iπ) + 1 = 0, and inverse Euler relations',
      definition: {
        intuition:
          'Euler’s Formula e^(iθ) = cos θ + i sin θ bridges exponential algebra and unit-circle trigonometry. For any real angle θ, e^(iθ) lies on the complex unit circle (|e^(iθ)| = 1), and its conjugate is e^(-iθ) = cos θ - i sin θ. Adding and subtracting e^(iθ) and e^(-iθ) yields the inverse Euler formulas for cos θ and sin θ.',
        formalLatex:
          'e^{i\\theta} = \\cos\\theta + i\\sin\\theta, \\quad e^{i\\pi} + 1 = 0, \\quad \\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}, \\quad \\sin\\theta = \\frac{e^{i\\theta} - e^{-i\\theta}}{2i}',
        keyTerms: [
          {
            term: 'Euler Unit Phasor e^(iθ)',
            traceId: 'd4t2-euler',
            description: 'Unit-modulus complex exponential cos θ + i sin θ with |e^(iθ)|² = cos²θ + sin²θ = 1.',
          },
          {
            term: 'Inverse Euler Cosine Formula',
            traceId: 'd4t2-inv-cos',
            description: 'cos θ = (e^(iθ) + e^(-iθ)) / 2 expresses Mach-Zehnder interference fringes.',
          },
          {
            term: 'Cardinal Euler Points (0, π/2, π, 3π/2)',
            traceId: 'd4t2-cardinal',
            description: 'e^(i0) = 1, e^(iπ/2) = i, e^(iπ) = -1, e^(i3π/2) = -i.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Euler’s formula is the single most frequently used equation in quantum computing: it connects continuous Hamiltonian time evolution U(t) = e^(-iHt/ℏ) to oscillating sine and cosine probability amplitudes, and explains how a Ramsey or Mach-Zehnder interferometer converts a relative phase e^(iθ) into a measurable population cos²(θ/2).',
        quantumDomains: [
          'Ramsey Interferometry & Hadamard Test (Converting Phase e^(iθ) to cos(θ/2))',
          'Single-Qubit T-Gate (e^(iπ/4)), S-Gate (e^(iπ/2) = i), and Z-Gate (e^(iπ) = -1)',
          'Hamiltonian Time-Evolution Operator exp(-i H t) = cos(Ht) - i sin(Ht)',
        ],
        coreIdentityLatex:
          'H\\,\\text{diag}(1, e^{i\\theta})\\,H |0\\rangle = e^{i\\theta/2}\\big(\\cos(\\theta/2)|0\\rangle - i\\sin(\\theta/2)|1\\rangle\\big)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'e^{i\\theta} = \\cos\\theta + i\\sin\\theta, \\quad 1 + e^{i\\theta} = e^{i\\theta/2}\\left(e^{-i\\theta/2} + e^{i\\theta/2}\\right) = 2\\cos(\\theta/2)e^{i\\theta/2}',
        steps: [
          {
            stepNumber: 1,
            title: 'Evaluate Euler’s Formula at Special Quantum Gate Angles (π/4, π/2, π)',
            formulaLatex:
              'e^{i\\pi/4} = \\cos(\\pi/4) + i\\sin(\\pi/4) = \\frac{1+i}{\\sqrt{2}}, \\quad e^{i\\pi/2} = i, \\quad e^{i\\pi} = -1',
            explanation:
              'These three values define the T, S, and Z quantum phase gates respectively.',
            traceIds: ['d4t2-euler', 'd4t2-cardinal', 'd4t2-l1'],
          },
          {
            stepNumber: 2,
            title: 'Factor Half-Angle Phase to Derive Interferometer Probabilities via Inverse Euler Formulas',
            formulaLatex:
              '\\frac{1 + e^{i\\theta}}{2} = e^{i\\theta/2}\\left(\\frac{e^{-i\\theta/2} + e^{i\\theta/2}}{2}\\right) = e^{i\\theta/2}\\cos(\\theta/2), \\quad \\frac{1 - e^{i\\theta}}{2} = -i e^{i\\theta/2}\\sin(\\theta/2)',
            explanation:
              'Taking modulus squared gives P(0) = cos²(θ/2) and P(1) = sin²(θ/2).',
            traceIds: ['d4t2-inv-cos', 'd4t2-l3'],
          },
          {
            stepNumber: 3,
            title: 'Verify Unit Modulus |e^(iθ)| = 1 for All Real θ',
            formulaLatex:
              '|e^{i\\theta}|^2 = e^{i\\theta} e^{-i\\theta} = (\\cos\\theta + i\\sin\\theta)(\\cos\\theta - i\\sin\\theta) = \\cos^2\\theta + \\sin^2\\theta = 1',
            explanation:
              'Guarantees that any diagonal matrix of Euler phasors is unitary.',
            traceIds: ['d4t2-euler', 'd4t2-l2'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer 2-Qubit Ramsey Phase Interferometer Using Euler’s Formula & Inverse Euler Identities',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |00⟩ = [1, 0, 0, 0]ᵀ, we execute a 4-layer 2-qubit Ramsey interferometer: (1) U₁ = H ⊗ H superposition preparation, (2) U₂ = diag(1, e^(iπ/3), e^(i2π/3), e^(iπ)) Euler phase encoding, (3) U₃ = I₂ ⊗ H interference readout on Qubit 1 using inverse Euler formulas, and (4) U₄ = H ⊗ I₂ interference readout on Qubit 0.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix} = |00\\rangle',
        taggedValues: [
          {
            id: 'd4t2-v1',
            symbol: '\\theta_1 = \\frac{\\pi}{3},\\; \\theta_2 = \\frac{2\\pi}{3}',
            latex: '\\theta_1 = \\frac{\\pi}{3} \\;(60^\\circ),\\; \\theta_2 = \\frac{2\\pi}{3} \\;(120^\\circ)',
            valueDisplay: 'π/3, 2π/3',
            tag: 'User-Defined',
            explanation: 'Phase shifts imparted onto qubit 1 and qubit 0 inside the interferometer.',
          },
          {
            id: 'd4t2-v2',
            symbol: 'e^{i\\pi} = -1',
            latex: 'e^{i\\pi} = \\cos\\pi + i\\sin\\pi = -1',
            valueDisplay: '-1 (Euler Identity)',
            tag: 'Constant',
            explanation: 'Combined phase e^(i(π/3 + 2π/3)) = e^(iπ) = -1 on |11⟩.',
          },
          {
            id: 'd4t2-v3',
            symbol: '\\frac{1 + e^{i\\pi/3}}{2}',
            latex: '\\frac{1 + (0.5 + i\\frac{\\sqrt{3}}{2})}{2} = 0.75 + i\\frac{\\sqrt{3}}{4} = e^{i\\pi/6}\\cos(\\pi/6)',
            valueDisplay: '0.75 + 0.4330i',
            tag: 'Formula-Defined',
            explanation: 'Interference amplitude derived from the inverse Euler cosine identity.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: 2-Qubit Ramsey Splitter U₁ = H ⊗ H on |ψ₀⟩',
            gateName: 'U₁ = H ⊗ H',
            matrixLatex:
              'U_1 = 0.5\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle = 0.5(|00\\rangle + |01\\rangle + |10\\rangle + |11\\rangle)',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.5,\\quad \\psi_{1,1} = 0.5,\\quad \\psi_{1,2} = 0.5,\\quad \\psi_{1,3} = 0.5',
            ],
            arithmeticBreakdown: [
              'Creates equal-weight reference paths across all 4 basis states',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd4t2-l1', label: '|ψ₁⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Euler Phase Accumulation Gate U₂ = diag(1, e^(iπ/3), e^(i2π/3), e^(iπ)) on |ψ₁⟩',
            gateName: 'U₂ = R_z-Phase(2π/3) ⊗ R_z-Phase(π/3)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0.5 + i\\frac{\\sqrt{3}}{2} & 0 & 0 \\\\ 0 & 0 & -0.5 + i\\frac{\\sqrt{3}}{2} & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad e^{i\\theta} = \\cos\\theta + i\\sin\\theta',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.5',
              '\\psi_{2,1} = 0.5 e^{i\\pi/3} = 0.5\\left(0.5 + i\\frac{\\sqrt{3}}{2}\\right) = 0.25 + i\\frac{\\sqrt{3}}{4} \\approx 0.25 + 0.433013i',
              '\\psi_{2,2} = 0.5 e^{i2\\pi/3} = 0.5\\left(-0.5 + i\\frac{\\sqrt{3}}{2}\\right) = -0.25 + i\\frac{\\sqrt{3}}{4} \\approx -0.25 + 0.433013i',
              '\\psi_{2,3} = 0.5 e^{i\\pi} = -0.5',
            ],
            arithmeticBreakdown: [
              'Expands each Euler phasor into explicit real and imaginary coordinates',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.25 + i\\frac{\\sqrt{3}}{4} \\\\ -0.25 + i\\frac{\\sqrt{3}}{4} \\\\ -0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + (0.0625 + 0.1875) + (0.0625 + 0.1875) + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd4t2-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd4t2-euler', label: 'e^(iπ/3) = 0.5 + i√3/2', latex: 'e^{i\\pi/3}', role: 'intermediate' },
              { tokenId: 'd4t2-cardinal', label: 'e^(iπ) = -1', latex: 'e^{i\\pi} = -1', role: 'intermediate' },
              { tokenId: 'd4t2-l2', label: '|ψ₂⟩ Euler Phase State', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Qubit-1 Interferometer Recombiner U₃ = I₂ ⊗ H Using Inverse Euler Identities',
            gateName: 'U₃ = I₂ ⊗ H',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\frac{1 \\pm e^{i\\pi/3}}{2\\sqrt{2}}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\frac{0.5 + 0.25 + i\\sqrt{3}/4}{\\sqrt{2}} = \\frac{0.75 + i\\sqrt{3}/4}{\\sqrt{2}} \\approx 0.530330 + 0.306186i',
              '\\psi_{3,1} = \\frac{0.5 - 0.25 - i\\sqrt{3}/4}{\\sqrt{2}} = \\frac{0.25 - i\\sqrt{3}/4}{\\sqrt{2}} \\approx 0.176777 - 0.306186i',
              '\\psi_{3,2} = \\frac{-0.25 + i\\sqrt{3}/4 - 0.5}{\\sqrt{2}} = \\frac{-0.75 + i\\sqrt{3}/4}{\\sqrt{2}} \\approx -0.530330 + 0.306186i',
              '\\psi_{3,3} = \\frac{-0.25 + i\\sqrt{3}/4 + 0.5}{\\sqrt{2}} = \\frac{0.25 + i\\sqrt{3}/4}{\\sqrt{2}} \\approx 0.176777 + 0.306186i',
            ],
            arithmeticBreakdown: [
              'Notice |ψ_{3,0}|² = (9/16 + 3/16)/2 = (12/16)/2 = 3/8 = 0.5 cos²(π/6)',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0.75 + i\\frac{\\sqrt{3}}{4} \\\\ 0.25 - i\\frac{\\sqrt{3}}{4} \\\\ -0.75 + i\\frac{\\sqrt{3}}{4} \\\\ 0.25 + i\\frac{\\sqrt{3}}{4} \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.375 + 0.125 + 0.375 + 0.125 = 1.00',
            traceTokens: [
              { tokenId: 'd4t2-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd4t2-inv-cos', label: '|(1+e^(iπ/3))/2|² = cos²(π/6) = 0.75', latex: '\\cos^2(\\pi/6)=0.75', role: 'intermediate' },
              { tokenId: 'd4t2-l3', label: '|ψ₃⟩ Qubit-1 Interfered', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Qubit-0 Interferometer Recombiner U₄ = H ⊗ I₂ Completing Dual-Qubit Readout',
            gateName: 'U₄ = H ⊗ I₂',
            matrixLatex:
              'U_4 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad P(q_0, q_1) = \\cos^2(\\theta_{q0}/2)\\cos^2(\\theta_{q1}/2) \\text{ etc.}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = \\frac{1}{2}\\left(0.75 + i\\frac{\\sqrt{3}}{4} - 0.75 + i\\frac{\\sqrt{3}}{4}\\right) = i\\frac{\\sqrt{3}}{4} \\approx 0.433013i',
              '\\psi_{4,1} = \\frac{1}{2}\\left(0.25 - i\\frac{\\sqrt{3}}{4} + 0.25 + i\\frac{\\sqrt{3}}{4}\\right) = 0.25',
              '\\psi_{4,2} = \\frac{1}{2}\\left(0.75 + i\\frac{\\sqrt{3}}{4} + 0.75 - i\\frac{\\sqrt{3}}{4}\\right) = 0.75',
              '\\psi_{4,3} = \\frac{1}{2}\\left(0.25 - i\\frac{\\sqrt{3}}{4} - 0.25 - i\\frac{\\sqrt{3}}{4}\\right) = -i\\frac{\\sqrt{3}}{4} \\approx -0.433013i',
            ],
            arithmeticBreakdown: [
              'P(00) = 3/16 = cos²(π/3)·cos²(π/6) = (1/4)(3/4); P(01) = 1/16; P(10) = 9/16; P(11) = 3/16',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} i\\frac{\\sqrt{3}}{4} \\\\ 0.25 \\\\ 0.75 \\\\ -i\\frac{\\sqrt{3}}{4} \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\frac{3}{16} + \\frac{1}{16} + \\frac{9}{16} + \\frac{3}{16} = \\frac{16}{16} = 1.00',
            traceTokens: [
              { tokenId: 'd4t2-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd4t2-l4', label: '|ψ₄⟩ = [i√3/4, 0.25, 0.75, -i√3/4]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = \\left[i\\frac{\\sqrt{3}}{4},\\; 0.25,\\; 0.75,\\; -i\\frac{\\sqrt{3}}{4}\\right]^T, \\quad P = [0.1875, 0.0625, 0.5625, 0.1875]',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([1.0, 0.0, 0.0, 0.0], dtype=complex))
H = (1.0 / np.sqrt(2.0)) * np.array([[1, 1], [1, -1]], dtype=complex)

U1 = Operator(np.kron(H, H))
U2 = Operator(np.diag([
    1.0,
    np.exp(1j * np.pi / 3.0),
    np.exp(1j * 2.0 * np.pi / 3.0),
    np.exp(1j * np.pi)
]))
U3 = Operator(np.kron(np.eye(2), H))
U4 = Operator(np.kron(H, np.eye(2)))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 2 Euler Phase State:", np.round(psi2.data, 4))
print("Layer 3 Statevector:", np.round(psi3.data, 4))
print("Layer 4 Final Interferometer State:", np.round(psi4.data, 4))
print("Layer 4 Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Layer 2 Euler Phase State: [ 0.5 +0.j      0.25+0.433j  -0.25+0.433j  -0.5 +0.j    ]
Layer 3 Statevector: [ 0.5303+0.3062j  0.1768-0.3062j -0.5303+0.3062j  0.1768+0.3062j]
Layer 4 Final Interferometer State: [0.  +0.433j 0.25+0.j    0.75+0.j    0.  -0.433j]
Layer 4 Probabilities: [0.1875 0.0625 0.5625 0.1875]`,
      },
      useCase: {
        title: 'Hadamard Test (`HadamardTest`) & Ramsey Qubit Frequency Calibration',
        libraryMapping:
          'In Qiskit Experiments (`RamseyXY`) and PennyLane (`qml.HadamardTest`), the sequence H → diag(1, e^(iθ)) → H transforms an unobservable phase e^(iθ) into observable Z-expectation ⟨Z⟩ = cos²(θ/2) - sin²(θ/2) = cos θ via Euler’s inverse identity.',
        algorithmicRole:
          'Used daily on superconducting transmon processors to calibrate qubit drive frequencies and measure Re⟨ψ|U|ψ⟩ in variational algorithms.',
        classicalAnalogy:
          'Identical to optical Mach-Zehnder interferometers and homodyne IQ phase detection in coherent fiber-optic receivers.',
      },
      recap: [
        'Euler’s Formula: e^(iθ) = cos θ + i sin θ maps real angles onto the complex unit circle.',
        'Euler’s Identity: e^(iπ) + 1 = 0 defines the Pauli-Z phase flip (-1) on |1⟩.',
        'Inverse Euler Formulas: cos θ = (e^(iθ) + e^(-iθ))/2 and sin θ = (e^(iθ) - e^(-iθ))/(2i).',
        'A Ramsey sequence H · Phase(θ) · H converts phase θ into probabilities P(0) = cos²(θ/2), P(1) = sin²(θ/2).',
      ],
      visualizationConfig: {
        mode: 'euler-roots',
        defaultTheta: 1.0472,
        defaultPhi: 2.0944,
        defaultRadius: 1.0,
        caption: "Euler's Formula Unit Circle Phasor (e^(iθ) = cos θ + i sin θ) & Ramsey Interference Explorer",
      },
    },
    {
      id: 'd4-t3',
      dayNumber: 4,
      topicNumber: 3,
      title: 'Exponential Form of Complex Numbers (z = r e^(iθ) & Phase Rotations)',
      subtitle: 'Compact exponential notation z = r e^(iθ), R_z(φ) = diag(e^(-iφ/2), e^(iφ/2)), and relative phase gates',
      definition: {
        intuition:
          'Combining polar coordinates (r, θ) with Euler’s formula yields the compact exponential form z = r e^(iθ). In this notation, complex multiplication, division, and conjugation become effortless exponent laws: (r₁e^(iθ₁))(r₂e^(iθ₂)) = r₁r₂e^(i(θ₁+θ₂)), and (r e^(iθ))* = r e^(-iθ).',
        formalLatex:
          'z = r e^{i\\theta}, \\quad z^* = r e^{-i\\theta}, \\quad z_1 z_2 = r_1 r_2 e^{i(\\theta_1 + \\theta_2)}, \\quad \\frac{z_1}{z_2} = \\frac{r_1}{r_2} e^{i(\\theta_1 - \\theta_2)}',
        keyTerms: [
          {
            term: 'Exponential Form z = r e^(iθ)',
            traceId: 'd4t3-expform',
            description: 'Standard quantum notation separating radial norm r from phase factor e^(iθ).',
          },
          {
            term: 'SU(2) Phase Rotation R_z(φ)',
            traceId: 'd4t3-rz',
            description: 'R_z(φ) = diag(e^(-iφ/2), e^(iφ/2)) shifts relative phase between |0⟩ and |1⟩ by φ.',
          },
          {
            term: 'Global vs. Relative Phase Factoring',
            traceId: 'd4t3-relphase',
            description: 'r₀e^(iθ₀)|0⟩ + r₁e^(iθ₁)|1⟩ = e^(iθ₀)[r₀|0⟩ + r₁e^(i(θ₁-θ₀))|1⟩].',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Every single-qubit state on the Bloch sphere is written in exponential form by factoring out the global phase e^(iθ₀) of |0⟩: |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩. Applying a Z-rotation gate R_z(Δφ) multiplies the relative phase by e^(iΔφ), rotating the Bloch vector around the z-axis by Δφ.',
        quantumDomains: [
          'Bloch Sphere Azimuthal Phase Factor e^(iφ) & R_z(φ) Rotations',
          'Controlled-Phase Gate CP(λ) = diag(1, 1, 1, e^(iλ)) in QAOA & QFT',
          'ZZ-Ising Interaction Gate R_{ZZ}(γ) = diag(e^(-iγ/2), e^(iγ/2), e^(iγ/2), e^(-iγ/2))',
        ],
        coreIdentityLatex:
          'R_z(\\phi) = \\begin{bmatrix} e^{-i\\phi/2} & 0 \\\\ 0 & e^{i\\phi/2} \\end{bmatrix} = e^{-i\\phi/2}\\begin{bmatrix} 1 & 0 \\\\ 0 & e^{i\\phi} \\end{bmatrix}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'R_{ZZ}(\\gamma) = \\exp\\!\\left(-i\\frac{\\gamma}{2} Z \\otimes Z\\right) = \\text{diag}\\!\\left(e^{-i\\gamma/2},\\; e^{+i\\gamma/2},\\; e^{+i\\gamma/2},\\; e^{-i\\gamma/2}\\right)',
        steps: [
          {
            stepNumber: 1,
            title: 'Convert Amplitudes into Exponential Form z_k = r_k e^(iθ_k) and Factor Global Phase',
            formulaLatex:
              'z_0 = 0.6 e^{i\\pi/6},\\; z_1 = 0.8 e^{i2\\pi/3} \\implies z_0|0\\rangle + z_1|1\\rangle = e^{i\\pi/6}\\big(0.6|0\\rangle + 0.8 e^{i(\\frac{2\\pi}{3}-\\frac{\\pi}{6})}|1\\rangle\\big) = e^{i\\pi/6}(0.6|0\\rangle + 0.8e^{i\\pi/2}|1\\rangle)',
            explanation:
              'Factoring out e^(iπ/6) reveals the physical relative phase Δθ = 2π/3 - π/6 = π/2.',
            traceIds: ['d4t3-expform', 'd4t3-relphase', 'd4t3-l1'],
          },
          {
            stepNumber: 2,
            title: 'Apply 2-Qubit Ising Phase Rotation R_{ZZ}(γ) via Exponential Product Rules',
            formulaLatex:
              'R_{ZZ}(\\gamma) \\sum_{j,k} r_{jk} e^{i\\theta_{jk}} |jk\\rangle = \\sum_{j,k} r_{jk} e^{i(\\theta_{jk} \\mp \\gamma/2)} |jk\\rangle',
            explanation:
              'Even parity states {|00⟩, |11⟩} shift by -γ/2, while odd parity states {|01⟩, |10⟩} shift by +γ/2.',
            traceIds: ['d4t3-rz', 'd4t3-l2'],
          },
          {
            stepNumber: 3,
            title: 'Apply Controlled-Phase CP(λ) to Shift Only the |11⟩ Exponential Phase',
            formulaLatex:
              '\\text{CP}(\\lambda)|11\\rangle = e^{i\\lambda}|11\\rangle',
            explanation:
              'Controlled-Phase gates modify the exponential argument of |11⟩ to create non-separable phase entanglement.',
            traceIds: ['d4t3-expform', 'd4t3-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Exponential Phase Rotation & QAOA Ising R_ZZ(γ) Circuit on 2 Qubits',
        scenarioDescription:
          'We initialize |ψ₀⟩ = [0.3e^(iπ/6), 0.4e^(iπ/6), 0.6e^(-iπ/3), 0.616441e^(iπ/6)] — or let us use exact rational moduli r = [0.5, 0.5, 0.5, 0.5] with exponential phases [e^(iπ/6), e^(-iπ/6), e^(-iπ/6), e^(iπ/6)] — and evolve through 4 4×4 QAOA-style exponential phase and mixer layers.',
        initialStateLatex:
          '|\\psi_0\\rangle = 0.5\\begin{bmatrix} e^{i\\pi/6} \\\\ e^{-i\\pi/6} \\\\ e^{-i\\pi/6} \\\\ e^{i\\pi/6} \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd4t3-v1',
            symbol: '\\gamma = \\frac{\\pi}{3}',
            latex: '\\gamma = \\frac{\\pi}{3} \\implies \\frac{\\gamma}{2} = \\frac{\\pi}{6}',
            valueDisplay: 'γ = π/3 (γ/2 = π/6)',
            tag: 'User-Defined',
            explanation: 'QAOA Ising interaction angle γ applied in Layer 1.',
          },
          {
            id: 'd4t3-v2',
            symbol: 'r_k = 0.5',
            latex: 'r_0 = r_1 = r_2 = r_3 = 0.5',
            valueDisplay: '0.5',
            tag: 'Constant',
            explanation: 'Exponential amplitude magnitudes.',
          },
          {
            id: 'd4t3-v3',
            symbol: 'e^{i(\\pi/6 - \\pi/6)} = e^0 = 1',
            latex: '\\theta\'_k = \\theta_k \\mp \\frac{\\gamma}{2} = 0',
            valueDisplay: 'e^0 = 1',
            tag: 'Formula-Defined',
            explanation: 'Resulting exponential phase after R_{ZZ}(π/3) cancellation.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: 2-Qubit Ising Interaction Gate U₁ = R_{ZZ}(π/3) on |ψ₀⟩',
            gateName: 'U₁ = R_{ZZ}(π/3) = diag(e^(-iπ/6), e^(iπ/6), e^(iπ/6), e^(-iπ/6))',
            matrixLatex:
              'U_1 = \\begin{bmatrix} e^{-i\\pi/6} & 0 & 0 & 0 \\\\ 0 & e^{i\\pi/6} & 0 & 0 \\\\ 0 & 0 & e^{i\\pi/6} & 0 \\\\ 0 & 0 & 0 & e^{-i\\pi/6} \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad r_k e^{i\\theta_k} \\cdot e^{\\mp i\\gamma/2} = r_k e^{i(\\theta_k \\mp \\gamma/2)}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.5 e^{i\\pi/6} e^{-i\\pi/6} = 0.5 e^{0} = 0.5',
              '\\psi_{1,1} = 0.5 e^{-i\\pi/6} e^{i\\pi/6} = 0.5 e^{0} = 0.5',
              '\\psi_{1,2} = 0.5 e^{-i\\pi/6} e^{i\\pi/6} = 0.5 e^{0} = 0.5',
              '\\psi_{1,3} = 0.5 e^{i\\pi/6} e^{-i\\pi/6} = 0.5 e^{0} = 0.5',
            ],
            arithmeticBreakdown: [
              'R_{ZZ}(π/3) shifts even-parity states by -π/6 and odd-parity states by +π/6, aligning all 4 phases to e^0 = 1',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd4t3-rz', label: 'e^(iπ/6)·e^(-iπ/6) = e^0 = 1', latex: 'e^{i0}=1', role: 'intermediate' },
              { tokenId: 'd4t3-l1', label: '|ψ₁⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Single-Qubit Z-Rotation Tensor Gate U₂ = R_z(π/2) ⊗ R_z(π/2) on |ψ₁⟩',
            gateName: 'U₂ = R_z(π/2) ⊗ R_z(π/2) = diag(e^(-iπ/2), 1, 1, e^(iπ/2))',
            matrixLatex:
              'U_2 = \\begin{bmatrix} e^{-i\\pi/2} & 0 & 0 & 0 \\\\ 0 & e^{0} & 0 & 0 \\\\ 0 & 0 & e^{0} & 0 \\\\ 0 & 0 & 0 & e^{i\\pi/2} \\end{bmatrix} = \\begin{bmatrix} -i & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad (R_z(\\pi/2) \\otimes R_z(\\pi/2))_{jk} = e^{i(-\\pi/4 \\pm \\pi/4)}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.5 e^{-i\\pi/2} = -0.5i',
              '\\psi_{2,1} = 0.5 e^{i(-\\pi/4 + \\pi/4)} = 0.5',
              '\\psi_{2,2} = 0.5 e^{i(\\pi/4 - \\pi/4)} = 0.5',
              '\\psi_{2,3} = 0.5 e^{i(\\pi/4 + \\pi/4)} = 0.5 e^{i\\pi/2} = 0.5i',
            ],
            arithmeticBreakdown: [
              'In tensor product R_z(φ) ⊗ R_z(φ), middle states |01⟩ and |10⟩ have canceling exponents -φ/2 + φ/2 = 0',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} -0.5i \\\\ 0.5 \\\\ 0.5 \\\\ 0.5i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 \\times 4 = 1.00',
            traceTokens: [
              { tokenId: 'd4t3-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd4t3-expform', label: 'e^(-iπ/4)·e^(+iπ/4) = 1', latex: 'e^0 = 1', role: 'intermediate' },
              { tokenId: 'd4t3-l2', label: '|ψ₂⟩ = [-0.5i, 0.5, 0.5, 0.5i]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Controlled-Phase Entangler U₃ = CP(-π/2) · SWAP-Phase on |ψ₂⟩',
            gateName: 'U₃ = diag(e^(iπ/2), 1, 1, e^(-iπ/2))',
            matrixLatex:
              'U_3 = \\begin{bmatrix} i & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_3)_{r,c} \\, \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (0.5 e^{-i\\pi/2}) e^{i\\pi/2} = 0.5',
              '\\psi_{3,1} = 0.5,\\quad \\psi_{3,2} = 0.5',
              '\\psi_{3,3} = (0.5 e^{i\\pi/2}) e^{-i\\pi/2} = 0.5',
            ],
            arithmeticBreakdown: [
              'Restores uniform phase [0.5, 0.5, 0.5, 0.5]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd4t3-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd4t3-l3', label: '|ψ₃⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Relative Phase Encoding & Global Phase Factoring Gate U₄ on |ψ₃⟩',
            gateName: 'U₄ = diag(e^(iπ/4), e^(i3π/4), e^(i5π/4), e^(i7π/4))',
            matrixLatex:
              'U_4 = e^{i\\pi/4}\\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & e^{i\\pi/2} & 0 & 0 \\\\ 0 & 0 & e^{i\\pi} & 0 \\\\ 0 & 0 & 0 & e^{i3\\pi/2} \\end{bmatrix} = e^{i\\pi/4}\\text{diag}(1, i, -1, -i)',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle = 0.5 e^{i\\pi/4}\\begin{bmatrix} 1 \\\\ i \\\\ -1 \\\\ -i \\end{bmatrix}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5 e^{i\\pi/4} = \\frac{1+i}{2\\sqrt{2}} \\approx 0.353553 + 0.353553i',
              '\\psi_{4,1} = 0.5 e^{i3\\pi/4} = \\frac{-1+i}{2\\sqrt{2}} \\approx -0.353553 + 0.353553i',
              '\\psi_{4,2} = 0.5 e^{i5\\pi/4} = \\frac{-1-i}{2\\sqrt{2}} \\approx -0.353553 - 0.353553i',
              '\\psi_{4,3} = 0.5 e^{i7\\pi/4} = \\frac{1-i}{2\\sqrt{2}} \\approx 0.353553 - 0.353553i',
            ],
            arithmeticBreakdown: [
              'Factoring out global phase e^(iπ/4) leaves exact relative phases [1, e^(iπ/2), e^(iπ), e^(i3π/2)] = [1, i, -1, -i]',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = 0.5 e^{i\\pi/4}\\begin{bmatrix} 1 \\\\ i \\\\ -1 \\\\ -i \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times (0.125 + 0.125) = 1.00',
            traceTokens: [
              { tokenId: 'd4t3-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd4t3-relphase', label: 'Global e^(iπ/4) factored out', latex: 'e^{i\\pi/4}[1, i, -1, -i]^T', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = 0.5 e^{i\\pi/4}[1,\\; i,\\; -1,\\; -i]^T \\equiv 0.5[1,\\; i,\\; -1,\\; -i]^T \\text{ (up to global phase)}',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(0.5 * np.exp(1j * np.array([np.pi/6, -np.pi/6, -np.pi/6, np.pi/6])))

# Layer 1: R_ZZ(pi/3)
gamma = np.pi / 3.0
U1 = Operator(np.diag([
    np.exp(-1j * gamma / 2),
    np.exp(+1j * gamma / 2),
    np.exp(+1j * gamma / 2),
    np.exp(-1j * gamma / 2)
]))

# Layer 2: R_z(pi/2) x R_z(pi/2)
rz_pi2 = np.diag([np.exp(-1j * np.pi / 4), np.exp(1j * np.pi / 4)])
U2 = Operator(np.kron(rz_pi2, rz_pi2))

U3 = Operator(np.diag([1j, 1.0, 1.0, -1j]))
U4 = Operator(np.diag(np.exp(1j * np.array([np.pi/4, 3*np.pi/4, 5*np.pi/4, 7*np.pi/4]))))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

# Factor out global phase exp(i*pi/4)
relative_psi4 = psi4.data / np.exp(1j * np.pi / 4)

print("Layer 1 (After R_ZZ):", np.round(psi1.data, 4))
print("Layer 2 (After R_z x R_z):", np.round(psi2.data, 4))
print("Layer 4 Statevector:", np.round(psi4.data, 4))
print("Layer 4 Relative Phase Vector:", np.round(relative_psi4, 4))`,
        expectedOutput: `Layer 1 (After R_ZZ): [0.5+0.j 0.5+0.j 0.5+0.j 0.5+0.j]
Layer 2 (After R_z x R_z): [0. -0.5j 0.5+0.j  0.5+0.j  0. +0.5j]
Layer 4 Statevector: [ 0.3536+0.3536j -0.3536+0.3536j -0.3536-0.3536j  0.3536-0.3536j]
Layer 4 Relative Phase Vector: [ 0.5+0.j   0. +0.5j -0.5+0.j   0. -0.5j]`,
      },
      useCase: {
        title: 'QAOA Cost Hamiltonian Layer (`RZZGate(gamma)`) & Virtual-Z Gate Frame Tracking',
        libraryMapping:
          'In Qiskit (`QuantumCircuit.rzz(gamma, q0, q1)`) and PennyLane (`qml.IsingZZ(gamma, wires=[0, 1])`), combinatorial optimization MaxCut cost layers apply exponential phase separations e^(±iγ/2) between agreeing and disagreeing bitstrings.',
        algorithmicRole:
          'Moreover, physical IBM superconducting processors execute `RZGate(phi)` in zero nanoseconds ("Virtual-Z") simply by incrementing the microwave local oscillator phase offset φ in software.',
        classicalAnalogy:
          'Analogous to Boltzmann energy weights exp(-β E_k) in statistical mechanics, with real inverse temperature β replaced by imaginary time iγ.',
      },
      recap: [
        'Exponential form z = r e^(iθ) turns complex multiplication into exponent addition: r₁r₂ e^(i(θ₁+θ₂)).',
        'Single-qubit Z-rotation R_z(φ) = diag(e^(-iφ/2), e^(iφ/2)) differs from Phase(φ) = diag(1, e^(iφ)) only by global phase e^(-iφ/2).',
        'Ising interaction R_{ZZ}(γ) = diag(e^(-iγ/2), e^(iγ/2), e^(iγ/2), e^(-iγ/2)) phases states according to bit parity.',
        'Factoring out e^(iθ₀) isolates physically observable relative phases θ_k - θ₀.',
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: 0.7854,
        defaultRadius: 0.5,
        caption: '3D Bloch Azimuthal Rotation R_z(φ) = diag(e^(-iφ/2), e^(iφ/2)) & Exponential Phase Factoring',
      },
    },
    {
      id: 'd4-t4',
      dayNumber: 4,
      topicNumber: 4,
      title: "De Moivre's Theorem & nth Roots of Unity",
      subtitle: '(cos θ + i sin θ)^n = cos(nθ) + i sin(nθ), ω_N = e^(2πi/N), and the Quantum Fourier Transform (QFT) matrix',
      definition: {
        intuition:
          'De Moivre’s Theorem states that raising a unit-modulus polar number to an integer power n multiplies its angle by n: (cos θ + i sin θ)^n = cos(nθ) + i sin(nθ). The Nth roots of unity are the N distinct solutions to z^N = 1, evenly spaced around the unit circle at angles 2πk/N: ω_N^k = e^(2πik/N) for k = 0, 1, ..., N-1.',
        formalLatex:
          '(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta), \\quad \\omega_N = e^{2\\pi i / N}, \\quad \\sum_{k=0}^{N-1} \\omega_N^{jk} = N\\,\\delta_{j,0 \\pmod N}',
        keyTerms: [
          {
            term: "De Moivre's Power Law (e^(iθ))^n = e^(inθ)",
            traceId: 'd4t4-demoivre',
            description: 'Applying a rotation gate n times multiplies the rotation angle by n.',
          },
          {
            term: 'Primitive Nth Root of Unity ω_N = e^(2πi/N)',
            traceId: 'd4t4-omega',
            description: 'For 2 qubits (N = 4), the primitive 4th root of unity is ω₄ = e^(2πi/4) = e^(iπ/2) = i.',
          },
          {
            term: 'Roots of Unity Zero-Sum Orthogonality',
            traceId: 'd4t4-zerosum',
            description: '∑_{k=0}^{N-1} ω_N^k = 0 for any non-trivial root, causing complete destructive interference on non-periods.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'The N×N Quantum Fourier Transform (QFT) unitary matrix has entries (F_N)_{j,k} = (1/√N) ω_N^(jk), where ω_N = e^(2πi/N) is the primitive Nth root of unity! The geometric series cancellation ∑_{k=0}^{N-1} ω_N^(mk) = 0 (for m ≠ 0 mod N) is the exact mathematical engine that makes Shor’s algorithm and QPE cancel wrong periods and amplify true periods.',
        quantumDomains: [
          'Quantum Fourier Transform Matrix: (QFT_N)_{j,k} = (1/√N) ω_N^(jk)',
          'Fractional Gate Powers U^n via De Moivre’s Theorem (T² = S, T⁴ = Z, T⁸ = I)',
          'Destructive Interference of Non-Resonant Frequencies via ∑ ω_N^k = 0',
        ],
        coreIdentityLatex:
          'F_4 = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & \\omega_4 & \\omega_4^2 & \\omega_4^3 \\\\ 1 & \\omega_4^2 & \\omega_4^4 & \\omega_4^6 \\\\ 1 & \\omega_4^3 & \\omega_4^6 & \\omega_4^9 \\end{bmatrix} = \\frac{1}{2}\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & i & -1 & -i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & -i & -1 & i \\end{bmatrix}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\omega_N = e^{2\\pi i/N} = \\cos\\!\\left(\\frac{2\\pi}{N}\\right) + i\\sin\\!\\left(\\frac{2\\pi}{N}\\right), \\quad \\omega_N^k = \\cos\\!\\left(\\frac{2\\pi k}{N}\\right) + i\\sin\\!\\left(\\frac{2\\pi k}{N}\\right)',
        steps: [
          {
            stepNumber: 1,
            title: "Use De Moivre's Theorem to Compute Gate Powers of the 8th Root of Unity (T-Gate)",
            formulaLatex:
              '\\omega_8 = e^{i\\pi/4} = \\cos(\\pi/4) + i\\sin(\\pi/4) \\implies \\omega_8^2 = e^{i2\\pi/4} = i,\\; \\omega_8^4 = e^{i\\pi} = -1,\\; \\omega_8^8 = e^{i2\\pi} = 1',
            explanation:
              'Proves algebraically why T² = S, T⁴ = Z, and T⁸ = I.',
            traceIds: ['d4t4-demoivre', 'd4t4-l1'],
          },
          {
            stepNumber: 2,
            title: 'Construct the 4th Roots of Unity {1, ω₄, ω₄², ω₄³} for the 2-Qubit QFT₄ Matrix',
            formulaLatex:
              '\\omega_4 = e^{2\\pi i / 4} = e^{i\\pi/2} = i \\implies \\{1, \\omega_4, \\omega_4^2, \\omega_4^3\\} = \\{1, i, -1, -i\\}',
            explanation:
              'The 4th roots of unity form the vertices of a square inscribed in the unit circle.',
            traceIds: ['d4t4-omega', 'd4t4-l3'],
          },
          {
            stepNumber: 3,
            title: 'Verify the Roots-of-Unity Orthogonality Sum ∑_{k=0}^{3} ω₄^(jk)',
            formulaLatex:
              '\\sum_{k=0}^{3} \\omega_4^k = 1 + i + (-1) + (-i) = 0, \\quad \\sum_{k=0}^{3} (\\omega_4^0)^k = 1 + 1 + 1 + 1 = 4',
            explanation:
              'All non-zero harmonics sum to zero, while the resonant harmonic sums constructively to N = 4.',
            traceIds: ['d4t4-zerosum', 'd4t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: "4-Layer De Moivre Power Scaling & 2-Qubit Quantum Fourier Transform (QFT₄) Execution",
        scenarioDescription:
          'Starting from |ψ₀⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ, we apply two consecutive 8th-root De Moivre phase gates U₁ and U₂ (proving U₁² = U₁·U₁ doubles every phase angle via De Moivre’s Theorem), followed by the 4×4 2-qubit Quantum Fourier Transform U₃ = F₄ and inverse QFT₄† verification in Layer 4.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd4t4-v1',
            symbol: 'N = 4',
            latex: 'N = 2^2 = 4 \\text{ (2-qubit QFT dimension)}',
            valueDisplay: 'N = 4',
            tag: 'User-Defined',
            explanation: '2-qubit Hilbert space dimension for QFT_4.',
          },
          {
            id: 'd4t4-v2',
            symbol: '\\omega_8,\\; \\omega_4',
            latex: '\\omega_8 = e^{i\\pi/4} = \\frac{1+i}{\\sqrt{2}},\\quad \\omega_4 = \\omega_8^2 = e^{i\\pi/2} = i',
            valueDisplay: 'ω₈ = (1+i)/√2, ω₄ = i',
            tag: 'Constant',
            explanation: 'Primitive 8th and 4th roots of unity.',
          },
          {
            id: 'd4t4-v3',
            symbol: '(\\omega_8^k)^2 = \\omega_4^k',
            latex: '\\big(\\cos(k\\pi/4) + i\\sin(k\\pi/4)\\big)^2 = \\cos(k\\pi/2) + i\\sin(k\\pi/2) = i^k',
            valueDisplay: '[1, i, -1, -i]',
            tag: 'Formula-Defined',
            explanation: 'De Moivre power reduction squaring 8th roots of unity into 4th roots of unity.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: 8th-Root of Unity Phase Ladder U₁ = diag(1, ω₈, ω₈², ω₈³) on |ψ₀⟩',
            gateName: 'U₁ = diag(1, e^(iπ/4), e^(i2π/4), e^(i3π/4))',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & \\omega_8 & 0 & 0 \\\\ 0 & 0 & \\omega_8^2 & 0 \\\\ 0 & 0 & 0 & \\omega_8^3 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\omega_8^k = \\cos(k\\pi/4) + i\\sin(k\\pi/4)',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.5',
              '\\psi_{1,1} = 0.5\\,\\omega_8 = 0.5\\left(\\frac{1+i}{\\sqrt{2}}\\right) \\approx 0.353553 + 0.353553i',
              '\\psi_{1,2} = 0.5\\,\\omega_8^2 = 0.5i',
              '\\psi_{1,3} = 0.5\\,\\omega_8^3 = 0.5\\left(\\frac{-1+i}{\\sqrt{2}}\\right) \\approx -0.353553 + 0.353553i',
            ],
            arithmeticBreakdown: [
              'Applies the first four powers of the primitive 8th root of unity ω₈ = e^(iπ/4)',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = 0.5\\begin{bmatrix} 1 \\\\ \\omega_8 \\\\ \\omega_8^2 \\\\ \\omega_8^3 \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times 0.5^2 |\\omega_8^k|^2 = 4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd4t4-demoivre', label: 'ω₈^k = cos(kπ/4)+i sin(kπ/4)', latex: '\\omega_8^k', role: 'intermediate' },
              { tokenId: 'd4t4-l1', label: '|ψ₁⟩ = 0.5[1, ω₈, ω₈², ω₈³]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: "Layer 2: Second Application U₂ = U₁ Demonstrating De Moivre's Squaring Law (ω₈^k)² = ω₄^k",
            gateName: 'U₂ = U₁ = diag(1, ω₈, ω₈², ω₈³)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & \\omega_8 & 0 & 0 \\\\ 0 & 0 & \\omega_8^2 & 0 \\\\ 0 & 0 & 0 & \\omega_8^3 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_1 |\\psi_1\\rangle = U_1^2 |\\psi_0\\rangle, \\quad (\\omega_8^k)^2 = \\cos(2\\cdot k\\pi/4) + i\\sin(2\\cdot k\\pi/4) = \\omega_4^k',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.5(1)^2 = 0.5',
              '\\psi_{2,1} = 0.5(\\omega_8)^2 = 0.5\\,\\omega_4^1 = 0.5i',
              '\\psi_{2,2} = 0.5(\\omega_8^2)^2 = 0.5\\,\\omega_4^2 = -0.5',
              '\\psi_{2,3} = 0.5(\\omega_8^3)^2 = 0.5\\,\\omega_4^3 = -0.5i',
            ],
            arithmeticBreakdown: [
              'De Moivre’s Theorem converts 8th roots of unity squared into 4th roots of unity [1, i, -1, -i]',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = 0.5\\begin{bmatrix} 1 \\\\ i \\\\ -1 \\\\ -i \\end{bmatrix} = 0.5\\begin{bmatrix} \\omega_4^0 \\\\ \\omega_4^1 \\\\ \\omega_4^2 \\\\ \\omega_4^3 \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd4t4-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd4t4-omega', label: '(ω₈^k)² = ω₄^k = i^k', latex: '\\omega_4^k = i^k', role: 'intermediate' },
              { tokenId: 'd4t4-l2', label: '|ψ₂⟩ = 0.5[1, i, -1, -i]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Inverse 2-Qubit Quantum Fourier Transform U₃ = QFT₄† Extracting Frequency Peak',
            gateName: 'U₃ = QFT₄† where (QFT₄†)_{j,k} = 0.5 ω₄^(-jk)',
            matrixLatex:
              'U_3 = \\text{QFT}_4^\\dagger = 0.5\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -i & -1 & i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & i & -1 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = \\text{QFT}_4^\\dagger |\\psi_2\\rangle, \\quad \\psi_{3,j} = \\frac{1}{4}\\sum_{k=0}^{3} \\omega_4^{(1-j)k}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.25(1 + i - 1 - i) = 0',
              '\\psi_{3,1} = 0.25\\big(1(1) + (-i)(i) + (-1)(-1) + (i)(-i)\\big) = 0.25(1 + 1 + 1 + 1) = 1.0',
              '\\psi_{3,2} = 0.25(1 - i - 1 + i) = 0',
              '\\psi_{3,3} = 0.25(1 - 1 + 1 - 1) = 0',
            ],
            arithmeticBreakdown: [
              'Roots-of-unity orthogonality cancels rows j=0, 2, 3 to 0 and concentrates 100% probability onto frequency index |01⟩ (j=1)',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ 1.0 \\\\ 0 \\\\ 0 \\end{bmatrix} = |01\\rangle',
            probabilityVerificationLatex:
              '0 + 1.0^2 + 0 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd4t4-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd4t4-zerosum', label: '∑ ω₄^((1-j)k) = 4 δ_{j,1}', latex: '\\sum \\omega_4^{(1-j)k} = 4\\delta_{j,1}', role: 'intermediate' },
              { tokenId: 'd4t4-l3', label: '|ψ₃⟩ = |01⟩ (Exact Frequency Index j=1)', latex: '|\\psi_3\\rangle = |01\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Forward 2-Qubit Quantum Fourier Transform U₄ = QFT₄ on |ψ₃⟩',
            gateName: 'U₄ = QFT₄ where (QFT₄)_{j,k} = 0.5 ω₄^(jk)',
            matrixLatex:
              'U_4 = \\text{QFT}_4 = 0.5\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & i & -1 & -i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & -i & -1 & i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = \\text{QFT}_4 |01\\rangle = \\frac{1}{2}\\sum_{j=0}^{3} \\omega_4^{j\\cdot 1}|j\\rangle',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5\\,\\omega_4^0 = 0.5',
              '\\psi_{4,1} = 0.5\\,\\omega_4^1 = 0.5i',
              '\\psi_{4,2} = 0.5\\,\\omega_4^2 = -0.5',
              '\\psi_{4,3} = 0.5\\,\\omega_4^3 = -0.5i',
            ],
            arithmeticBreakdown: [
              'Maps computational basis state |01⟩ back to the Fourier harmonic state 0.5[1, i, -1, -i]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = 0.5\\begin{bmatrix} 1 \\\\ i \\\\ -1 \\\\ -i \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd4t4-l3', label: '|ψ₃⟩ = |01⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd4t4-l4', label: '|ψ₄⟩ = QFT₄|01⟩ = 0.5[1, i, -1, -i]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\text{QFT}_4^\\dagger\\big(0.5[1, i, -1, -i]^T\\big) = |01\\rangle, \\quad \\text{QFT}_4|01\\rangle = 0.5[1, i, -1, -i]^T',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([0.5, 0.5, 0.5, 0.5], dtype=complex))

omega8 = np.exp(2j * np.pi / 8.0)
U1 = Operator(np.diag([omega8**0, omega8**1, omega8**2, omega8**3]))
U2 = U1  # Second application squares 8th roots into 4th roots via De Moivre

omega4 = np.exp(2j * np.pi / 4.0)
j, k = np.meshgrid(np.arange(4), np.arange(4), indexing='ij')
QFT4 = 0.5 * (omega4 ** (j * k))

U3 = Operator(QFT4).adjoint()  # Inverse QFT_4
U4 = Operator(QFT4)            # Forward QFT_4

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1 (8th roots):", np.round(psi1.data, 4))
print("Layer 2 (De Moivre squared -> 4th roots):", np.round(psi2.data, 4))
print("Layer 3 (After Inverse QFT_4 -> peak at |01>):", np.round(psi3.data, 4))
print("Layer 4 (After Forward QFT_4):", np.round(psi4.data, 4))`,
        expectedOutput: `Layer 1 (8th roots): [ 0.5   +0.j      0.3536+0.3536j  0.    +0.5j    -0.3536+0.3536j]
Layer 2 (De Moivre squared -> 4th roots): [ 0.5+0.j   0. +0.5j -0.5+0.j   0. -0.5j]
Layer 3 (After Inverse QFT_4 -> peak at |01>): [0.+0.j 1.+0.j 0.+0.j 0.+0.j]
Layer 4 (After Forward QFT_4): [ 0.5+0.j   0. +0.5j -0.5+0.j   0. -0.5j]`,
      },
      useCase: {
        title: 'Quantum Fourier Transform (`qiskit.circuit.library.QFT`) & Fractional Gate Powers (`Gate.power`)',
        libraryMapping:
          'Qiskit’s `QFT(num_qubits)` and PennyLane’s `qml.QFT(wires)` construct the Nth-roots-of-unity transformation matrix (1/√N) ω_N^(jk) using O(n²) Hadamard and controlled-R_k gates, while `Operator.power(n)` applies De Moivre’s eigenvalue angle multiplication e^(i n θ).',
        algorithmicRole:
          'Core subroutine of Shor’s Factoring Algorithm, Quantum Phase Estimation (QPE), and HHL linear systems solver.',
        classicalAnalogy:
          'Directly corresponds to the Discrete Fourier Transform (DFT) Vandermonde matrix in `scipy.linalg.dft(N)`.',
      },
      recap: [
        'De Moivre’s Theorem: (cos θ + i sin θ)^n = cos(nθ) + i sin(nθ), or (e^(iθ))^n = e^(inθ).',
        'Primitive Nth root of unity: ω_N = e^(2πi/N) satisfies ω_N^N = 1.',
        'Zero-sum orthogonality: ∑_{k=0}^{N-1} ω_N^(mk) = N if m ≡ 0 (mod N), and 0 otherwise.',
        'The 2-qubit QFT₄ matrix uses the 4th roots of unity ω₄ = i to map phase harmonics into computational basis peaks.',
      ],
      visualizationConfig: {
        mode: 'euler-roots',
        defaultTheta: 0.7854,
        defaultPhi: 1.5708,
        defaultRadius: 1.0,
        caption: "Nth Roots of Unity Polygon (ω_N^k = e^(2πik/N)) & De Moivre Angle Multiplication Explorer",
      },
    },
  ],
};
