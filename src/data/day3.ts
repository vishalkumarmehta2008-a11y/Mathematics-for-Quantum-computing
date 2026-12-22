import { DayModule } from '../types/syllabus';

export const day3Module: DayModule = {
  dayNumber: 3,
  phaseTitle: 'Phase 1: Foundational Mathematics & Complex Numbers (Days 1–7)',
  dayTheme: 'Imaginary Unit i, Complex Arithmetic in ℂ, Conjugates z*, Modulus |z| & Argand Plane Geometry',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 2 Verified): Checked all 4 topics of Day 2 against all 7 mandatory sections, 4x4 2-qubit matrices, 4 sequential circuit layers with complete formula rewriting, value tagging ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit/PennyLane consistency. 100% compliant.',
  topics: [
    {
      id: 'd3-t1',
      dayNumber: 3,
      topicNumber: 1,
      title: 'Imaginary Unit i & Introduction to Complex Numbers (z = a + bi)',
      subtitle: 'Period-4 powers of i (i¹=i, i²=-1, i³=-i, i⁴=1), Pauli-Y gate entries, and Re(z)/Im(z) decomposition',
      definition: {
        intuition:
          'The imaginary unit i is defined by i² = -1, extending the real line ℝ into the 2D complex plane ℂ. Every complex number z = a + bi consists of a real part Re(z) = a ∈ ℝ and an imaginary part Im(z) = b ∈ ℝ. Powers of i cycle with period 4: i⁰ = 1, i¹ = i, i² = -1, i³ = -i, i⁴ = 1.',
        formalLatex:
          'i^2 = -1, \\quad i^{4k+m} = i^m \\in \\{1, i, -1, -i\\}, \\quad z = a + bi \\in \\mathbb{C}, \\quad \\text{Re}(z) = a,\\; \\text{Im}(z) = b',
        keyTerms: [
          {
            term: 'Period-4 Cyclic Powers i^m',
            traceId: 'd3t1-ipower',
            description: 'Multiplying by i rotates a quantum amplitude by +90° (π/2) in the complex plane.',
          },
          {
            term: 'Real Component Re(z) = a',
            traceId: 'd3t1-real',
            description: 'Projection of complex amplitude z onto the horizontal real axis.',
          },
          {
            term: 'Imaginary Component Im(z) = b',
            traceId: 'd3t1-imag',
            description: 'Projection of complex amplitude z onto the vertical imaginary axis (coefficient of i).',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Quantum mechanics requires the imaginary unit i in the Time-Dependent Schrödinger Equation iℏ ∂|ψ⟩/∂t = H|ψ⟩ and in the Pauli-Y operator Y = [[0, -i], [i, 0]] and S = diag(1, i) phase gate. Without i, wavefunctions could only decay or grow exponentially instead of oscillating coherently with conserved probability.',
        quantumDomains: [
          'Pauli-Y Operator (Y = [[0, -i], [i, 0]]) & 2-Qubit Y ⊗ Y Couplings',
          'Clifford Phase Gate S = diag(1, i) where S² = Z and S⁴ = I',
          'Schrödinger Unitary Evolution Generator exp(-i H t / ℏ)',
        ],
        coreIdentityLatex:
          'S = \\begin{bmatrix} 1 & 0 \\\\ 0 & i \\end{bmatrix}, \\quad S^2 = \\begin{bmatrix} 1 & 0 \\\\ 0 & -1 \\end{bmatrix} = Z, \\quad S^4 = I, \\quad Y = \\begin{bmatrix} 0 & -i \\\\ i & 0 \\end{bmatrix}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'i^{4k} = 1,\\quad i^{4k+1} = i,\\quad i^{4k+2} = -1,\\quad i^{4k+3} = -i,\\quad i(a + bi) = -b + ai',
        steps: [
          {
            stepNumber: 1,
            title: 'Reduce High Powers of i Using Modulo-4 Exponent Remainder',
            formulaLatex:
              'i^{17} = i^{4(4)+1} = (i^4)^4 \\cdot i^1 = 1^4 \\cdot i = i, \\quad i^{23} = i^{4(5)+3} = -i',
            explanation:
              'Because i⁴ = 1, any integer power i^n depends only on n mod 4.',
            traceIds: ['d3t1-ipower', 'd3t1-l1'],
          },
          {
            stepNumber: 2,
            title: 'Multiply a Complex Amplitude z = a + bi by i and -i',
            formulaLatex:
              'i(a + bi) = ai + bi^2 = -b + ai, \\quad (-i)(a + bi) = -ai - bi^2 = b - ai',
            explanation:
              'Multiplying by i swaps the real and imaginary magnitudes and flips the sign of Im(z).',
            traceIds: ['d3t1-real', 'd3t1-imag', 'd3t1-l2'],
          },
          {
            stepNumber: 3,
            title: 'Construct the 4×4 Two-Qubit Pauli Operator I₂ ⊗ Y and Y ⊗ I₂',
            formulaLatex:
              'I_2 \\otimes Y = \\begin{bmatrix} 0 & -i & 0 & 0 \\\\ i & 0 & 0 & 0 \\\\ 0 & 0 & 0 & -i \\\\ 0 & 0 & i & 0 \\end{bmatrix}',
            explanation:
              'Applies pure imaginary off-diagonal couplings between adjacent computational basis states.',
            traceIds: ['d3t1-ipower', 'd3t1-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Pauli-Y & Clifford S-Gate Power-of-i Evolution on a 2-Qubit State',
        scenarioDescription:
          'We initialize a 2-qubit register in |ψ₀⟩ = [0.4 + 0.3i, 0.5 - 0.5i, 0.3 - 0.4i, 0]ᵀ and apply 4 sequential 4×4 unitary layers built from powers of i: (1) U₁ = I₂ ⊗ Y, (2) U₂ = S ⊗ S, (3) U₃ = Y ⊗ I₂, and (4) U₄ = diag(i¹⁴, i¹⁷, i²⁰, i²³).',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.4 + 0.3i \\\\ 0.5 - 0.5i \\\\ 0.3 - 0.4i \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd3t1-v1',
            symbol: 'z_0, z_1, z_2',
            latex: 'z_0 = 0.4+0.3i,\\; z_1 = 0.5-0.5i,\\; z_2 = 0.3-0.4i,\\; z_3 = 0',
            valueDisplay: 'Complex Initial Statevector',
            tag: 'User-Defined',
            explanation: 'Initial 2-qubit complex amplitudes with non-zero real and imaginary parts.',
          },
          {
            id: 'd3t1-v2',
            symbol: 'i^2 = -1',
            latex: 'i = \\sqrt{-1},\\; i^2 = -1,\\; i^3 = -i,\\; i^4 = 1',
            valueDisplay: '{1, i, -1, -i}',
            tag: 'Constant',
            explanation: 'Fundamental period-4 imaginary unit cycle.',
          },
          {
            id: 'd3t1-v3',
            symbol: 'i^{14}, i^{17}, i^{20}, i^{23}',
            latex: 'i^{14} = i^2 = -1,\\; i^{17} = i^1 = i,\\; i^{20} = i^0 = 1,\\; i^{23} = i^3 = -i',
            valueDisplay: '[-1, i, 1, -i]',
            tag: 'Formula-Defined',
            explanation: 'Reduced powers of i calculated via exponent modulo 4.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Single-Qubit Pauli-Y Coupling U₁ = I₂ ⊗ Y on |ψ₀⟩',
            gateName: 'U₁ = I₂ ⊗ Y',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0 & -i & 0 & 0 \\\\ i & 0 & 0 & 0 \\\\ 0 & 0 & 0 & -i \\\\ 0 & 0 & i & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\psi_{1,r} = \\sum_{c=0}^{3} (U_1)_{r,c} \\, \\psi_{0,c}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (-i)(0.5 - 0.5i) = -0.5i + 0.5i^2 = -0.5 - 0.5i',
              '\\psi_{1,1} = (i)(0.4 + 0.3i) = 0.4i + 0.3i^2 = -0.3 + 0.4i',
              '\\psi_{1,2} = (-i)(0) = 0',
              '\\psi_{1,3} = (i)(0.3 - 0.4i) = 0.3i - 0.4i^2 = 0.4 + 0.3i',
            ],
            arithmeticBreakdown: [
              'Using i² = -1: (-i)(-0.5i) = +0.5(-1) = -0.5; (i)(0.3i) = -0.3; (i)(-0.4i) = +0.4',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} -0.5 - 0.5i \\\\ -0.3 + 0.4i \\\\ 0 \\\\ 0.4 + 0.3i \\end{bmatrix}',
            probabilityVerificationLatex:
              '(0.25+0.25) + (0.09+0.16) + 0 + (0.16+0.09) = 0.50 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd3t1-real', label: 'Re(ψ₁,₁) = -0.3', latex: '\\text{Re}(\\psi_{1,1}) = -0.3', role: 'intermediate' },
              { tokenId: 'd3t1-imag', label: 'Im(ψ₁,₁) = +0.4', latex: '\\text{Im}(\\psi_{1,1}) = 0.4', role: 'intermediate' },
              { tokenId: 'd3t1-l1', label: '|ψ₁⟩ After I⊗Y', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Tensor S-Phase Gate U₂ = S ⊗ S = diag(1, i, i, i² = -1) on |ψ₁⟩',
            gateName: 'U₂ = S ⊗ S = diag(1, i, i, -1)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\, \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (1)(-0.5 - 0.5i) = -0.5 - 0.5i',
              '\\psi_{2,1} = (i)(-0.3 + 0.4i) = -0.3i + 0.4i^2 = -0.4 - 0.3i',
              '\\psi_{2,2} = (i)(0) = 0',
              '\\psi_{2,3} = (-1)(0.4 + 0.3i) = -0.4 - 0.3i',
            ],
            arithmeticBreakdown: [
              'Bottom-right entry of S ⊗ S is i × i = i² = -1',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} -0.5 - 0.5i \\\\ -0.4 - 0.3i \\\\ 0 \\\\ -0.4 - 0.3i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.50 + 0.25 + 0 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd3t1-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd3t1-ipower', label: 'i × i = i² = -1', latex: 'i^2 = -1', role: 'intermediate' },
              { tokenId: 'd3t1-l2', label: '|ψ₂⟩ After S⊗S', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: First-Qubit Pauli-Y Gate U₃ = Y ⊗ I₂ on |ψ₂⟩',
            gateName: 'U₃ = Y ⊗ I₂',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0 & 0 & -i & 0 \\\\ 0 & 0 & 0 & -i \\\\ i & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_3)_{r,c} \\, \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = (-i)(0) = 0',
              '\\psi_{3,1} = (-i)(-0.4 - 0.3i) = 0.4i + 0.3i^2 = -0.3 + 0.4i',
              '\\psi_{3,2} = (i)(-0.5 - 0.5i) = -0.5i - 0.5i^2 = 0.5 - 0.5i',
              '\\psi_{3,3} = (i)(-0.4 - 0.3i) = -0.4i - 0.3i^2 = 0.3 - 0.4i',
            ],
            arithmeticBreakdown: [
              'Row 2: -0.5(i²) - 0.5i = +0.5 - 0.5i; Row 3: -0.3(i²) - 0.4i = +0.3 - 0.4i',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ -0.3 + 0.4i \\\\ 0.5 - 0.5i \\\\ 0.3 - 0.4i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0 + 0.25 + 0.50 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd3t1-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd3t1-l3', label: '|ψ₃⟩ After Y⊗I', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: High-Order Power-of-i Gate U₄ = diag(i¹⁴, i¹⁷, i²⁰, i²³) on |ψ₃⟩',
            gateName: 'U₄ = diag(-1, i, 1, -i)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} i^{14} & 0 & 0 & 0 \\\\ 0 & i^{17} & 0 & 0 \\\\ 0 & 0 & i^{20} & 0 \\\\ 0 & 0 & 0 & i^{23} \\end{bmatrix} = \\begin{bmatrix} -1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad \\psi_{4,r} = \\sum_{c=0}^{3} (U_4)_{r,c} \\, \\psi_{3,c}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = (-1)(0) = 0',
              '\\psi_{4,1} = (i)(-0.3 + 0.4i) = -0.4 - 0.3i',
              '\\psi_{4,2} = (1)(0.5 - 0.5i) = 0.5 - 0.5i',
              '\\psi_{4,3} = (-i)(0.3 - 0.4i) = -0.3i + 0.4i^2 = -0.4 - 0.3i',
            ],
            arithmeticBreakdown: [
              'Modulo-4 reduction: 14 mod 4 = 2 (i²=-1), 17 mod 4 = 1 (i¹=i), 20 mod 4 = 0 (1), 23 mod 4 = 3 (-i)',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ -0.4 - 0.3i \\\\ 0.5 - 0.5i \\\\ -0.4 - 0.3i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0 + 0.25 + 0.50 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd3t1-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd3t1-l4', label: '|ψ₄⟩ = [0, -0.4-0.3i, 0.5-0.5i, -0.4-0.3i]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = [0,\\; -0.4 - 0.3i,\\; 0.5 - 0.5i,\\; -0.4 - 0.3i]^T',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([0.4 + 0.3j, 0.5 - 0.5j, 0.3 - 0.4j, 0.0], dtype=complex))

Y = np.array([[0, -1j], [1j, 0]], dtype=complex)
S = np.array([[1, 0], [0, 1j]], dtype=complex)

U1 = Operator(np.kron(np.eye(2), Y))
U2 = Operator(np.kron(S, S))
U3 = Operator(np.kron(Y, np.eye(2)))
U4 = Operator(np.diag([1j**14, 1j**17, 1j**20, 1j**23]))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1 Statevector:", np.round(psi1.data, 4))
print("Layer 2 Statevector:", np.round(psi2.data, 4))
print("Layer 3 Statevector:", np.round(psi3.data, 4))
print("Layer 4 Statevector:", np.round(psi4.data, 4))
print("Layer 4 Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Layer 1 Statevector: [-0.5-0.5j -0.3+0.4j  0. +0.j   0.4+0.3j]
Layer 2 Statevector: [-0.5-0.5j -0.4-0.3j  0. +0.j  -0.4-0.3j]
Layer 3 Statevector: [ 0. +0.j  -0.3+0.4j  0.5-0.5j  0.3-0.4j]
Layer 4 Statevector: [ 0. +0.j  -0.4-0.3j  0.5-0.5j -0.4-0.3j]
Layer 4 Probabilities: [0.   0.25 0.5  0.25]`,
      },
      useCase: {
        title: 'Pauli Group Phase Tracking (`PauliList`) & Stabilizer Tableau Simulation',
        libraryMapping:
          'In Qiskit’s `Stim` / `StabilizerState` and `qiskit.quantum_info.Pauli`, multiplication of Pauli strings X, Y, Z tracks global phases as modulo-4 integer powers of i (`phase ∈ {0, 1, 2, 3}` corresponding to `{1, i, -1, -i}`).',
        algorithmicRole:
          'Allows Clifford circuits with thousands of qubits to be simulated in polynomial time via the Gottesman-Knill theorem by tracking 2-bit powers of i.',
        classicalAnalogy:
          'Analogous to 90-degree quadrant rotation lookups in digital quadrature amplitude modulation (QAM).',
      },
      recap: [
        'The imaginary unit satisfies i² = -1, with powers cycling modulo 4: {1, i, -1, -i}.',
        'Multiplying z = a + bi by i rotates it by +90° in ℂ: i(a + bi) = -b + ai.',
        'The Pauli-Y gate [[0, -i], [i, 0]] and Phase gate S = diag(1, i) inject pure imaginary couplings.',
        'Real and imaginary parts Re(z) and Im(z) interfere independently before squaring.',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 0.6435,
        defaultPhi: 2.2143,
        defaultRadius: 0.5,
        caption: 'Period-4 Powers of i ({1, i, -1, -i}) & Pauli-Y / S-Gate 90° Argand Rotations',
      },
    },
    {
      id: 'd3-t2',
      dayNumber: 3,
      topicNumber: 2,
      title: 'Addition, Subtraction & Multiplication in ℂ',
      subtitle: 'Component-wise superposition interference (z₁ ± z₂) and distributive FOIL complex multiplication (z₁ · z₂)',
      definition: {
        intuition:
          'Complex addition and subtraction combine real parts with real parts and imaginary parts with imaginary parts: (a + bi) ± (c + di) = (a ± c) + (b ± d)i. Complex multiplication expands via FOIL and substitutes i² = -1: (a + bi)(c + di) = (ac - bd) + (ad + bc)i.',
        formalLatex:
          '(a + bi) \\pm (c + di) = (a \\pm c) + (b \\pm d)i, \\quad (a + bi)(c + di) = (ac - bd) + (ad + bc)i',
        keyTerms: [
          {
            term: 'Complex Superposition Sum z₁ + z₂',
            traceId: 'd3t2-add',
            description: 'Coherent interference of two quantum path amplitudes arriving at the same basis state.',
          },
          {
            term: 'Real Product Term (ac - bd)',
            traceId: 'd3t2-mul-re',
            description: 'Real part of z₁z₂ formed by real×real minus imaginary×imaginary (since i² = -1).',
          },
          {
            term: 'Imaginary Cross Term (ad + bc)i',
            traceId: 'd3t2-mul-im',
            description: 'Imaginary part of z₁z₂ formed by real×imaginary cross products.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Every matrix-vector multiplication in a quantum circuit is a sequence of complex multiplications followed by complex additions: ψ\'_r = ∑_c U_{r,c} ψ_c. When two complex path amplitudes have opposite signs, their complex addition cancels to zero (destructive interference).',
        quantumDomains: [
          'Matrix-Vector Inner Products in Unitary State Evolution',
          'Constructive vs. Destructive Multi-Path Quantum Interference',
          'Tensor Product Amplitude Multiplication: (α|0⟩ + β|1⟩) ⊗ (γ|0⟩ + δ|1⟩)',
        ],
        coreIdentityLatex:
          '\\psi\'_r = \\sum_{c=0}^{3} \\big[(u_{rc} x_c - v_{rc} y_c) + i(u_{rc} y_c + v_{rc} x_c)\\big]',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'z_1 z_2 = (a + bi)(c + di) = (ac - bd) + i(ad + bc)',
        steps: [
          {
            stepNumber: 1,
            title: 'Execute Complex Addition & Subtraction for Interfering Amplitudes',
            formulaLatex:
              'z_1 + z_2 = (0.4 + 0.3i) + (0.2 - 0.5i) = (0.4 + 0.2) + (0.3 - 0.5)i = 0.6 - 0.2i',
            explanation:
              'Add real components together and imaginary components together.',
            traceIds: ['d3t2-add', 'd3t2-l1'],
          },
          {
            stepNumber: 2,
            title: 'Execute Full FOIL Complex Multiplication with i² = -1',
            formulaLatex:
              '(0.6 + 0.8i)(0.5 - 0.5i) = (0.30 - (-0.40)) + i(-0.30 + 0.40) = 0.70 + 0.10i',
            explanation:
              'Real part: (0.6)(0.5) - (0.8)(-0.5) = 0.3 + 0.4 = 0.7. Imaginary part: (0.6)(-0.5) + (0.8)(0.5) = 0.1.',
            traceIds: ['d3t2-mul-re', 'd3t2-mul-im', 'd3t2-l2'],
          },
          {
            stepNumber: 3,
            title: 'Combine Multiplication and Addition in a 4×4 Matrix Row Dot Product',
            formulaLatex:
              '\\psi\'_0 = \\frac{1}{\\sqrt{2}} z_0 + \\frac{i}{\\sqrt{2}} z_1',
            explanation:
              'Each row of a 4×4 unitary multiplies complex matrix entries by state amplitudes and sums the results.',
            traceIds: ['d3t2-add', 'd3t2-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Complex FOIL Multiplication & Multi-Path Interference Pipeline on 2 Qubits',
        scenarioDescription:
          'Starting from |ψ₀⟩ = [0.5 + 0.5i, 0.5 - 0.5i, 0, 0]ᵀ, we evolve through 4 non-trivial complex 4×4 unitary layers requiring explicit complex addition, subtraction, and FOIL multiplication at every step.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.5 + 0.5i \\\\ 0.5 - 0.5i \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd3t2-v1',
            symbol: 'z_0, z_1',
            latex: 'z_0 = 0.5 + 0.5i,\\; z_1 = 0.5 - 0.5i',
            valueDisplay: '0.5+0.5i, 0.5-0.5i',
            tag: 'User-Defined',
            explanation: 'Initial complex amplitudes on |00⟩ and |01⟩.',
          },
          {
            id: 'd3t2-v2',
            symbol: 'w = 0.6 + 0.8i',
            latex: 'w = 0.6 + 0.8i \\quad (|w|^2 = 0.36 + 0.64 = 1)',
            valueDisplay: '0.6 + 0.8i',
            tag: 'Constant',
            explanation: 'Unit-modulus complex phase factor used in Layer 2.',
          },
          {
            id: 'd3t2-v3',
            symbol: 'z_0 + z_1,\\; z_0 - z_1',
            latex: 'z_0 + z_1 = 1.0 + 0i,\\; z_0 - z_1 = 0 + 1.0i',
            valueDisplay: '1.0, 1.0i',
            tag: 'Formula-Defined',
            explanation: 'Sum and difference of initial complex conjugate amplitudes.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Complex Sum & Difference Interference Gate U₁ on |ψ₀⟩',
            gateName: 'U₁ = I₂ ⊗ H',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\psi_{1,r} = \\sum_{c=0}^{3} (U_1)_{r,c} \\, \\psi_{0,c}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = \\frac{(0.5 + 0.5i) + (0.5 - 0.5i)}{\\sqrt{2}} = \\frac{(0.5+0.5) + (0.5-0.5)i}{\\sqrt{2}} = \\frac{1}{\\sqrt{2}} \\approx 0.707107',
              '\\psi_{1,1} = \\frac{(0.5 + 0.5i) - (0.5 - 0.5i)}{\\sqrt{2}} = \\frac{(0.5-0.5) + (0.5+0.5)i}{\\sqrt{2}} = \\frac{i}{\\sqrt{2}} \\approx 0.707107i',
              '\\psi_{1,2} = 0,\\quad \\psi_{1,3} = 0',
            ],
            arithmeticBreakdown: [
              'Addition cancels imaginary parts (0.5i - 0.5i = 0); subtraction cancels real parts (0.5 - 0.5 = 0)',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} \\frac{1}{\\sqrt{2}} \\\\ \\frac{i}{\\sqrt{2}} \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5 + 0.5 = 1.00',
            traceTokens: [
              { tokenId: 'd3t2-add', label: 'z₀+z₁ = 1.0, z₀-z₁ = i', latex: 'z_0 \\pm z_1', role: 'intermediate' },
              { tokenId: 'd3t2-l1', label: '|ψ₁⟩ = [1/√2, i/√2, 0, 0]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Complex FOIL Coupling Gate U₂ with (0.6 + 0.8i) on |ψ₁⟩',
            gateName: 'U₂ (Complex 3-4-5 Phase-Swap Gate)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0.6 + 0.8i & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0.8 - 0.6i & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad (a+bi)(c+di) = (ac-bd) + i(ad+bc)',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (0.6 + 0.8i)\\left(\\frac{1}{\\sqrt{2}}\\right) = \\frac{0.6 + 0.8i}{\\sqrt{2}} \\approx 0.424264 + 0.565685i',
              '\\psi_{2,1} = 0,\\quad \\psi_{2,2} = 0',
              '\\psi_{2,3} = (0.8 - 0.6i)\\left(\\frac{i}{\\sqrt{2}}\\right) = \\frac{0.8i - 0.6i^2}{\\sqrt{2}} = \\frac{0.6 + 0.8i}{\\sqrt{2}} \\approx 0.424264 + 0.565685i',
            ],
            arithmeticBreakdown: [
              'In Row 3: (0.8 - 0.6i)(0 + i) = (0.8×0 - (-0.6)×1) + i(0.8×1 + (-0.6)×0) = 0.6 + 0.8i',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0.6 + 0.8i \\\\ 0 \\\\ 0 \\\\ 0.6 + 0.8i \\end{bmatrix}',
            probabilityVerificationLatex:
              '\\frac{0.36 + 0.64}{2} + \\frac{0.36 + 0.64}{2} = 0.5 + 0.5 = 1.00',
            traceTokens: [
              { tokenId: 'd3t2-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd3t2-mul-re', label: 'ac - bd = 0.6', latex: 'ac - bd = 0.6', role: 'intermediate' },
              { tokenId: 'd3t2-l2', label: '|ψ₂⟩ Bell-like Complex State', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Full FOIL Multiplication Gate U₃ = diag(0.8 + 0.6i, 1, 1, 0.6 - 0.8i) on |ψ₂⟩',
            gateName: 'U₃ (Asymmetric Complex Multiplier)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0.8 + 0.6i & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 0.6 - 0.8i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad (a+bi)(c+di) = (ac-bd) + i(ad+bc)',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\frac{(0.8+0.6i)(0.6+0.8i)}{\\sqrt{2}} = \\frac{(0.48 - 0.48) + i(0.64 + 0.36)}{\\sqrt{2}} = \\frac{i}{\\sqrt{2}}',
              '\\psi_{3,3} = \\frac{(0.6-0.8i)(0.6+0.8i)}{\\sqrt{2}} = \\frac{(0.36 + 0.64) + i(0.48 - 0.48)}{\\sqrt{2}} = \\frac{1}{\\sqrt{2}}',
            ],
            arithmeticBreakdown: [
              'Row 0 FOIL: ac - bd = 0.48 - 0.48 = 0; ad + bc = 0.64 + 0.36 = 1.0 → pure imaginary i/√2',
              'Row 3 FOIL: ac - bd = 0.36 - (-0.64) = 1.0; ad + bc = 0.48 - 0.48 = 0 → pure real 1/√2',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} \\frac{i}{\\sqrt{2}} \\\\ 0 \\\\ 0 \\\\ \\frac{1}{\\sqrt{2}} \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.5 + 0 + 0 + 0.5 = 1.00',
            traceTokens: [
              { tokenId: 'd3t2-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd3t2-mul-im', label: 'ad + bc = 0.64 + 0.36 = 1.0', latex: 'ad+bc=1.0', role: 'intermediate' },
              { tokenId: 'd3t2-l3', label: '|ψ₃⟩ = [i/√2, 0, 0, 1/√2]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Outer-Subspace Complex Interference Gate U₄ on |ψ₃⟩',
            gateName: 'U₄ (Outer Hadamard Recombiner)',
            matrixLatex:
              'U_4 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 0 & 0 & 1 \\\\ 0 & \\sqrt{2} & 0 & 0 \\\\ 0 & 0 & \\sqrt{2} & 0 \\\\ 1 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad \\psi_{4,r} = \\sum_{c=0}^{3} (U_4)_{r,c} \\, \\psi_{3,c}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = \\frac{1}{\\sqrt{2}}\\left(\\frac{i}{\\sqrt{2}} + \\frac{1}{\\sqrt{2}}\\right) = 0.5 + 0.5i',
              '\\psi_{4,1} = 0,\\quad \\psi_{4,2} = 0',
              '\\psi_{4,3} = \\frac{1}{\\sqrt{2}}\\left(\\frac{i}{\\sqrt{2}} - \\frac{1}{\\sqrt{2}}\\right) = -0.5 + 0.5i',
            ],
            arithmeticBreakdown: [
              'Row 0 complex sum: (1 + i)/2 = 0.5 + 0.5i; Row 3 complex difference: (-1 + i)/2 = -0.5 + 0.5i',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.5 + 0.5i \\\\ 0 \\\\ 0 \\\\ -0.5 + 0.5i \\end{bmatrix}',
            probabilityVerificationLatex:
              '(0.25 + 0.25) + 0 + 0 + (0.25 + 0.25) = 1.00',
            traceTokens: [
              { tokenId: 'd3t2-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd3t2-l4', label: '|ψ₄⟩ = [0.5+0.5i, 0, 0, -0.5+0.5i]ᵀ', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = [0.5 + 0.5i,\\; 0,\\; 0,\\; -0.5 + 0.5i]^T, \\quad P(00) = 0.5,\\; P(11) = 0.5',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([0.5 + 0.5j, 0.5 - 0.5j, 0.0, 0.0], dtype=complex))
s = 1.0 / np.sqrt(2.0)

U1 = Operator(np.kron(np.eye(2), s * np.array([[1, 1], [1, -1]], dtype=complex)))
U2 = Operator(np.array([
    [0.6 + 0.8j, 0,          0, 0],
    [0,          0,          0, 1],
    [0,          0,          1, 0],
    [0,          0.8 - 0.6j, 0, 0]
], dtype=complex))
U3 = Operator(np.diag([0.8 + 0.6j, 1.0, 1.0, 0.6 - 0.8j]))
U4 = Operator(np.array([
    [s, 0, 0,  s],
    [0, 1, 0,  0],
    [0, 0, 1,  0],
    [s, 0, 0, -s]
], dtype=complex))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1 Statevector:", np.round(psi1.data, 4))
print("Layer 2 Statevector:", np.round(psi2.data, 4))
print("Layer 3 Statevector:", np.round(psi3.data, 4))
print("Layer 4 Statevector:", np.round(psi4.data, 4))`,
        expectedOutput: `Layer 1 Statevector: [0.7071+0.j     0.    +0.7071j 0.    +0.j     0.    +0.j    ]
Layer 2 Statevector: [0.4243+0.5657j 0.    +0.j     0.    +0.j     0.4243+0.5657j]
Layer 3 Statevector: [0.    +0.7071j 0.    +0.j     0.    +0.j     0.7071+0.j    ]
Layer 4 Statevector: [ 0.5+0.5j  0. +0.j   0. +0.j  -0.5+0.5j]`,
      },
      useCase: {
        title: 'Complex Matrix-Vector Contraction in Statevector Simulators (`qiskit_aer.StatevectorSimulator`)',
        libraryMapping:
          'Inside Qiskit Aer, PennyLane `default.qubit`, and Cirq `Simulator`, applying a k-qubit gate contracts complex tensors using vectorized complex fused multiply-add (FMA) instructions `(ac - bd) + i(ad + bc)`.',
        algorithmicRole:
          'Powers every exact quantum circuit simulation, Mach-Zehnder interferometry simulation, and Hadamard test expectation estimator.',
        classicalAnalogy:
          'Equivalent to complex-valued convolution layers in radar synthetic aperture imaging and frequency-domain audio neural networks.',
      },
      recap: [
        'Complex addition/subtraction acts component-wise: (a + bi) ± (c + di) = (a ± c) + (b ± d)i.',
        'Complex multiplication uses FOIL with i² = -1: (a + bi)(c + di) = (ac - bd) + (ad + bc)i.',
        'Sum and difference of complex conjugates z + z* = 2a (pure real) and z - z* = 2bi (pure imaginary).',
        'Every quantum gate evolution step is a linear combination of complex multiplications and additions.',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 0.7854,
        defaultPhi: -0.7854,
        defaultRadius: 0.7071,
        caption: 'Argand Vector Parallelogram Addition (z₁ + z₂) & FOIL Rotational Multiplication (z₁ · z₂)',
      },
    },
    {
      id: 'd3-t3',
      dayNumber: 3,
      topicNumber: 3,
      title: 'Complex Conjugate (z*) & Modulus / Absolute Value (|z|)',
      subtitle: 'Bra-ket dual conjugation ⟨ψ| = (|ψ⟩*)ᵀ, Born Rule probability P = z·z* = |z|², and Hermitian adjoints',
      definition: {
        intuition:
          'The complex conjugate z* (or z̄) of z = a + bi reflects the number across the real axis by negating its imaginary part: z* = a - bi. The modulus (or absolute value) |z| = √(a² + b²) measures the Euclidean distance from the origin, and satisfies the fundamental identity z · z* = |z|² = a² + b².',
        formalLatex:
          'z = a + bi \\implies z^* = a - bi, \\quad |z| = \\sqrt{a^2 + b^2}, \\quad z z^* = (a+bi)(a-bi) = a^2 + b^2 = |z|^2',
        keyTerms: [
          {
            term: 'Complex Conjugate z* = a - bi',
            traceId: 'd3t3-conj',
            description: 'Flips the sign of the imaginary component, converting a ket amplitude into a dual bra amplitude.',
          },
          {
            term: 'Modulus |z| = √(a² + b²)',
            traceId: 'd3t3-mod',
            description: 'Non-negative real magnitude of the quantum amplitude.',
          },
          {
            term: 'Born Probability Identity z·z* = |z|²',
            traceId: 'd3t3-born',
            description: 'Multiplying an amplitude by its own complex conjugate yields its real measurement probability.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'In Dirac notation, converting a column ket |ψ⟩ into a row bra ⟨ψ| requires taking the complex conjugate of every entry: ⟨ψ| = (|ψ⟩*)ᵀ. Max Born’s Postulate states that the probability of measuring basis state |k⟩ is P(k) = |⟨k|ψ⟩|² = c_k^* c_k = |c_k|².',
        quantumDomains: [
          'Born Rule Measurement Probability: P(k) = c_k^* c_k = |c_k|²',
          'Dirac Dual Bra Construction: ⟨ψ| = [c₀*, c₁*, c₂*, c₃*] and Inner Product ⟨φ|ψ⟩',
          'Hermitian Adjoint / Conjugate Transpose of Operators: (U†)_{jk} = (U_{kj})*',
        ],
        coreIdentityLatex:
          '\\langle\\psi|\\psi\\rangle = \\sum_{k=0}^{2^n-1} c_k^* c_k = \\sum_{k=0}^{2^n-1} |c_k|^2 = 1, \\quad (z_1 z_2)^* = z_1^* z_2^*, \\quad |z_1 z_2| = |z_1||z_2|',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'P(k) = c_k c_k^* = (a_k + i b_k)(a_k - i b_k) = a_k^2 + b_k^2 = |c_k|^2',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Complex Conjugates to Form the Dual Bra Vector ⟨ψ|',
            formulaLatex:
              '|\\psi\\rangle = \\begin{bmatrix} 0.3 - 0.4i \\\\ 0.5i \\\\ -0.6 \\\\ 0.4 + 0.3i \\end{bmatrix} \\implies \\langle\\psi| = \\begin{bmatrix} 0.3 + 0.4i & -0.5i & -0.6 & 0.4 - 0.3i \\end{bmatrix}',
            explanation:
              'Every imaginary sign flips (+i ↔ -i), while real parts remain unchanged.',
            traceIds: ['d3t3-conj', 'd3t3-l1'],
          },
          {
            stepNumber: 2,
            title: 'Evaluate Modulus |z_k| and Born Probability |z_k|² = z_k z_k*',
            formulaLatex:
              'z_0 z_0^* = (0.3 - 0.4i)(0.3 + 0.4i) = 0.09 + 0.16 = 0.25 \\implies |z_0| = \\sqrt{0.25} = 0.5',
            explanation:
              'The imaginary cross terms cancel identically, leaving a non-negative real probability.',
            traceIds: ['d3t3-mod', 'd3t3-born', 'd3t3-l2'],
          },
          {
            stepNumber: 3,
            title: 'Verify Multiplicative Modulus Preservation |u · z| = |u| · |z| under Unitary Phase Gates',
            formulaLatex:
              '|(0.6 + 0.8i)(0.3 - 0.4i)| = |0.6 + 0.8i| \\cdot |0.3 - 0.4i| = 1.0 \\times 0.5 = 0.5',
            explanation:
              'Multiplying by any unit-modulus complex number preserves |z| and therefore preserves P(k).',
            traceIds: ['d3t3-mod', 'd3t3-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Conjugate Phase Cancellation, Bra-Ket Inner Product & Born Rule Verification',
        scenarioDescription:
          'We initialize |ψ₀⟩ = [0.3 - 0.4i, 0.4 + 0.3i, -0.3 + 0.4i, -0.4 - 0.3i]ᵀ (where every entry has modulus |z_k| = 0.5) and evolve it through 4 4×4 unitary layers that utilize complex conjugates z_k* to cancel phases and concentrate probability.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.3 - 0.4i \\\\ 0.4 + 0.3i \\\\ -0.3 + 0.4i \\\\ -0.4 - 0.3i \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd3t3-v1',
            symbol: 'z_0, z_1, z_2, z_3',
            latex: 'z_0 = 0.3-0.4i,\\; z_1 = 0.4+0.3i,\\; z_2 = -0.3+0.4i,\\; z_3 = -0.4-0.3i',
            valueDisplay: 'Four Complex Amplitudes with |z_k| = 0.5',
            tag: 'User-Defined',
            explanation: 'Initial 2-qubit complex amplitudes.',
          },
          {
            id: 'd3t3-v2',
            symbol: '|z_k| = 0.5',
            latex: '|z_k| = \\sqrt{0.3^2 + 0.4^2} = \\sqrt{0.25} = 0.5,\\quad P(k) = |z_k|^2 = 0.25',
            valueDisplay: '|z_k| = 0.5, P(k) = 0.25',
            tag: 'Formula-Defined',
            explanation: 'Modulus and Born probability of each initial basis state.',
          },
          {
            id: 'd3t3-v3',
            symbol: 'u_k = z_k^* / |z_k|',
            latex: 'u_0 = 0.6 + 0.8i,\\; u_1 = 0.8 - 0.6i,\\; u_2 = -0.6 - 0.8i,\\; u_3 = -0.8 + 0.6i',
            valueDisplay: 'Normalized Conjugate Phase Factors',
            tag: 'Constant',
            explanation: 'Unit-modulus complex conjugates satisfying u_k z_k = |z_k| = 0.5.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: First-Register Conjugate Multiplication Gate U₁ = diag(u₀, u₁, 1, 1) on |ψ₀⟩',
            gateName: 'U₁ = diag(0.6+0.8i, 0.8-0.6i, 1, 1)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0.6+0.8i & 0 & 0 & 0 \\\\ 0 & 0.8-0.6i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\frac{z_k^*}{|z_k|} z_k = \\frac{|z_k|^2}{|z_k|} = |z_k|',
            substitutionStepsLatex: [
              '\\psi_{1,0} = (0.6+0.8i)(0.3-0.4i) = 2(0.3+0.4i)(0.3-0.4i) = 2(0.09+0.16) = 2(0.25) = 0.5',
              '\\psi_{1,1} = (0.8-0.6i)(0.4+0.3i) = 2(0.4-0.3i)(0.4+0.3i) = 2(0.16+0.09) = 0.5',
              '\\psi_{1,2} = -0.3 + 0.4i,\\quad \\psi_{1,3} = -0.4 - 0.3i',
            ],
            arithmeticBreakdown: [
              'Multiplying z_k by its normalized conjugate z_k*/|z_k| strips its phase and leaves pure real modulus |z_k| = 0.5',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ -0.3 + 0.4i \\\\ -0.4 - 0.3i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd3t3-conj', label: 'z₀* = 0.3 + 0.4i', latex: 'z_0^* = 0.3+0.4i', role: 'intermediate' },
              { tokenId: 'd3t3-born', label: 'z₀ z₀* = 0.25', latex: 'z_0 z_0^* = 0.25', role: 'intermediate' },
              { tokenId: 'd3t3-l1', label: '|ψ₁⟩ = [0.5, 0.5, -0.3+0.4i, -0.4-0.3i]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Second-Register Conjugate Rectification Gate U₂ = diag(1, 1, u₂, u₃) on |ψ₁⟩',
            gateName: 'U₂ = diag(1, 1, -0.6-0.8i, -0.8+0.6i)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -0.6-0.8i & 0 \\\\ 0 & 0 & 0 & -0.8+0.6i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\, \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0.5,\\quad \\psi_{2,1} = 0.5',
              '\\psi_{2,2} = (-0.6-0.8i)(-0.3+0.4i) = 2(0.25) = 0.5',
              '\\psi_{2,3} = (-0.8+0.6i)(-0.4-0.3i) = 2(0.25) = 0.5',
            ],
            arithmeticBreakdown: [
              'All four components are now rectified to their real moduli |z_k| = 0.5',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 \\times 4 = 1.00',
            traceTokens: [
              { tokenId: 'd3t3-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd3t3-mod', label: '|z_k| = 0.5 across all 4 states', latex: '|z_k| = 0.5', role: 'intermediate' },
              { tokenId: 'd3t3-l2', label: '|ψ₂⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: 2-Qubit Hadamard Concentrator U₃ = H ⊗ H on |ψ₂⟩',
            gateName: 'U₃ = H ⊗ H',
            matrixLatex:
              'U_3 = 0.5\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_3)_{r,c} \\, \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.5(0.5 + 0.5 + 0.5 + 0.5) = 1.0',
              '\\psi_{3,1} = 0,\\quad \\psi_{3,2} = 0,\\quad \\psi_{3,3} = 0',
            ],
            arithmeticBreakdown: [
              'Because conjugate phase rectification aligned all phases in Layer 2, H⊗H achieves 100% constructive interference on |00⟩',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 1.0 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '1.0^2 = 1.00',
            traceTokens: [
              { tokenId: 'd3t3-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd3t3-l3', label: '|ψ₃⟩ = |00⟩ (100% Constructive)', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Conjugate Transpose Verification Gate U₄ = U₁† on |ψ₃⟩',
            gateName: 'U₄ = U₁† = diag(0.6-0.8i, 0.8+0.6i, 1, 1)',
            matrixLatex:
              'U_4 = U_1^\\dagger = \\begin{bmatrix} 0.6-0.8i & 0 & 0 & 0 \\\\ 0 & 0.8+0.6i & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_1^\\dagger |\\psi_3\\rangle, \\quad |\\psi_{4,0}| = |0.6 - 0.8i| \\cdot 1.0 = \\sqrt{0.6^2 + (-0.8)^2} = 1.0',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.6 - 0.8i,\\quad \\psi_{4,1} = 0,\\quad \\psi_{4,2} = 0,\\quad \\psi_{4,3} = 0',
            ],
            arithmeticBreakdown: [
              'Born probability P(00) = (0.6 - 0.8i)(0.6 + 0.8i) = 0.36 + 0.64 = 1.00',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.6 - 0.8i \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '|0.6 - 0.8i|^2 = 0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd3t3-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd3t3-l4', label: '|ψ₄⟩ = [0.6-0.8i, 0, 0, 0]ᵀ, P(00)=1.0', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = [0.6 - 0.8i,\\; 0,\\; 0,\\; 0]^T, \\quad P(00) = \\psi_{4,0}\\psi_{4,0}^* = 0.36 + 0.64 = 1.00',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([
    0.3 - 0.4j,
    0.4 + 0.3j,
    -0.3 + 0.4j,
    -0.4 - 0.3j
], dtype=complex))

# Normalized complex conjugates z_k* / |z_k|
u = np.conj(psi0.data) / np.abs(psi0.data)

U1 = Operator(np.diag([u[0], u[1], 1.0, 1.0]))
U2 = Operator(np.diag([1.0, 1.0, u[2], u[3]]))
U3 = Operator(0.5 * np.array([
    [1,  1,  1,  1],
    [1, -1,  1, -1],
    [1,  1, -1, -1],
    [1, -1, -1,  1]
], dtype=complex))
U4 = U1.adjoint()

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Initial Moduli |z_k|:", np.abs(psi0.data))
print("Layer 2 Rectified Statevector:", np.round(psi2.data, 4))
print("Layer 3 Concentrated Statevector:", np.round(psi3.data, 4))
print("Layer 4 Final Statevector:", np.round(psi4.data, 4))
print("Layer 4 Born Probabilities (z * z*):", np.real(psi4.data * np.conj(psi4.data)))`,
        expectedOutput: `Initial Moduli |z_k|: [0.5 0.5 0.5 0.5]
Layer 2 Rectified Statevector: [0.5+0.j 0.5+0.j 0.5+0.j 0.5+0.j]
Layer 3 Concentrated Statevector: [1.+0.j 0.+0.j 0.+0.j 0.+0.j]
Layer 4 Final Statevector: [0.6-0.8j 0. +0.j  0. +0.j  0. +0.j ]
Layer 4 Born Probabilities (z * z*): [1. 0. 0. 0.]`,
      },
      useCase: {
        title: 'Born Rule Sampling (`Statevector.probabilities()`) & State Fidelity (`state_fidelity`)',
        libraryMapping:
          'Qiskit’s `Statevector.probabilities()` executes `np.real(state * np.conj(state))`, while `qiskit.quantum_info.state_fidelity(psi, phi)` computes `np.abs(np.sum(np.conj(psi) * phi))**2` = |⟨ψ|φ⟩|².',
        algorithmicRole:
          'Fundamental to all quantum measurement simulation, swap tests for quantum kernel machine learning, and VQE overlap estimation.',
        classicalAnalogy:
          'Analogous to power spectral density (PSD) `X * conj(X)` in Welch periodograms and cosine similarity in embedding spaces.',
      },
      recap: [
        'Complex conjugate z* = a - bi negates the imaginary part and reflects z across the real axis.',
        'Modulus |z| = √(a² + b²) is the Euclidean length of the amplitude vector in ℂ.',
        'Product with conjugate z · z* = a² + b² = |z|² gives the exact Born Rule probability.',
        'Multiplying any state by a unit-modulus phase factor (|u| = 1) leaves its modulus and measurement probability unchanged.',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: -0.9273,
        defaultPhi: 0.9273,
        defaultRadius: 0.5,
        caption: 'Argand Real-Axis Reflection (z ↔ z*) & Born Rule Squared Modulus Area (z · z* = |z|²)',
      },
    },
    {
      id: 'd3-t4',
      dayNumber: 3,
      topicNumber: 4,
      title: 'Complex Division & Geometric Representation on the Argand Plane',
      subtitle: 'Rationalizing denominators via z₁/z₂ = (z₁z₂*)/|z₂|², relative phase ratios, and Argand vector geometry',
      definition: {
        intuition:
          'To divide two complex numbers z₁ / z₂ (with z₂ ≠ 0), we multiply both numerator and denominator by the complex conjugate of the denominator z₂*: z₁/z₂ = (z₁ z₂*) / (z₂ z₂*) = (z₁ z₂*) / |z₂|². Geometrically on the Argand plane, complex division divides the moduli (|z₁|/|z₂|) and subtracts the phase angles (θ₁ - θ₂).',
        formalLatex:
          '\\frac{z_1}{z_2} = \\frac{z_1 z_2^*}{z_2 z_2^*} = \\frac{(a+bi)(c-di)}{c^2 + d^2} = \\frac{ac + bd}{c^2 + d^2} + i\\frac{bc - ad}{c^2 + d^2}',
        keyTerms: [
          {
            term: 'Conjugate Rationalization z₁z₂*/|z₂|²',
            traceId: 'd3t4-div',
            description: 'Converts a complex denominator c + di into a positive real denominator c² + d².',
          },
          {
            term: 'Complex Reciprocal 1/z = z*/|z|²',
            traceId: 'd3t4-recip',
            description: 'For a unit-modulus quantum phase factor (|z|=1), the reciprocal equals the conjugate: 1/z = z*.',
          },
          {
            term: 'Argand Relative Phase Quotient',
            traceId: 'd3t4-argand',
            description: 'The ratio c₁ / c₀ extracts the relative phase and amplitude tilt between two basis states.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Global phase is unobservable in quantum mechanics; only the relative ratio z₁ / z₀ between amplitudes matters on the Bloch sphere. Dividing a statevector by its non-zero reference amplitude c₀ via complex division puts the state into canonical global-phase-free form [1, c₁/c₀, ...]ᵀ.',
        quantumDomains: [
          'Bloch Sphere Stereographic Projection: ζ = c₁ / c₀ = (c₁ c₀*) / |c₀|²',
          'Exact Unitary Inversion of Diagonal Phase Gates: U⁻¹ = diag(1/z₀, 1/z₁, ...)',
          'Post-Measurement Conditional State Renormalization',
        ],
        coreIdentityLatex:
          '\\zeta = \\frac{c_1}{c_0} = \\frac{c_1 c_0^*}{|c_0|^2} = \\tan\\!\\left(\\frac{\\theta}{2}\\right)e^{i\\phi}, \\quad \\text{for } |z|=1: \\frac{1}{z} = z^*',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\frac{a + bi}{c + di} = \\frac{(ac + bd) + i(bc - ad)}{c^2 + d^2}',
        steps: [
          {
            stepNumber: 1,
            title: 'Rationalize a Complex Quotient by Multiplying Numerator and Denominator by z₂*',
            formulaLatex:
              '\\frac{0.4 + 0.3i}{0.3 + 0.4i} = \\frac{(0.4 + 0.3i)(0.3 - 0.4i)}{0.3^2 + 0.4^2} = \\frac{(0.12 + 0.12) + i(0.09 - 0.16)}{0.25} = \\frac{0.24 - 0.07i}{0.25} = 0.96 - 0.28i',
            explanation:
              'Notice that |(0.4+0.3i)/(0.3+0.4i)| = 0.5/0.5 = 1, and indeed 0.96² + (-0.28)² = 0.9216 + 0.0784 = 1.00.',
            traceIds: ['d3t4-div', 'd3t4-l1'],
          },
          {
            stepNumber: 2,
            title: 'Evaluate Complex Reciprocals 1/z_k for Diagonal Unitary Inversion',
            formulaLatex:
              '\\frac{1}{0.96 - 0.28i} = \\frac{0.96 + 0.28i}{0.96^2 + (-0.28)^2} = \\frac{0.96 + 0.28i}{1.00} = 0.96 + 0.28i',
            explanation:
              'When |z| = 1 on the Argand unit circle, complex division 1/z simplifies directly to z*.',
            traceIds: ['d3t4-recip', 'd3t4-l2'],
          },
          {
            stepNumber: 3,
            title: 'Extract Relative Stereographic Ratio ζ = ψ₁ / ψ₀ on the Argand Plane',
            formulaLatex:
              '\\zeta = \\frac{\\psi_1}{\\psi_0} = \\frac{\\psi_1 \\psi_0^*}{|\\psi_0|^2}',
            explanation:
              'Removes arbitrary global phase from the 2-qubit register.',
            traceIds: ['d3t4-argand', 'd3t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Complex Quotient Rationalization & Stereographic Ratio Extraction on 2 Qubits',
        scenarioDescription:
          'We initialize |ψ₀⟩ = [0.3 + 0.4i, 0.4 + 0.3i, 0.3 - 0.4i, 0.4 - 0.3i]ᵀ and apply 4 4×4 unitary layers built from exact complex quotients z_k / z_0 and complex reciprocals 1 / w_k.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.3 + 0.4i \\\\ 0.4 + 0.3i \\\\ 0.3 - 0.4i \\\\ 0.4 - 0.3i \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd3t4-v1',
            symbol: 'z_0, z_1, z_2, z_3',
            latex: 'z_0 = 0.3+0.4i,\\; z_1 = 0.4+0.3i,\\; z_2 = 0.3-0.4i,\\; z_3 = 0.4-0.3i',
            valueDisplay: 'Initial Argand Amplitudes',
            tag: 'User-Defined',
            explanation: 'Four symmetric Argand-plane amplitudes with |z_k|² = 0.25.',
          },
          {
            id: 'd3t4-v2',
            symbol: 'q_1 = \\frac{z_1}{z_0}',
            latex: 'q_1 = \\frac{0.4+0.3i}{0.3+0.4i} = \\frac{0.24 - 0.07i}{0.25} = 0.96 - 0.28i',
            valueDisplay: '0.96 - 0.28i',
            tag: 'Formula-Defined',
            explanation: 'Complex quotient calculated via conjugate rationalization.',
          },
          {
            id: 'd3t4-v3',
            symbol: '|z_0|^2 = 0.25',
            latex: 'c^2 + d^2 = 0.3^2 + 0.4^2 = 0.25',
            valueDisplay: '0.25',
            tag: 'Constant',
            explanation: 'Real denominator modulus squared used in division formula.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Complex Division Phase-Ratio Gate U₁ = diag(1, z₀/z₁, z₀/z₂, z₀/z₃) on |ψ₀⟩',
            gateName: 'U₁ (Complex Quotient Alignment Gate)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & \\frac{0.3+0.4i}{0.4+0.3i} & 0 & 0 \\\\ 0 & 0 & \\frac{0.3+0.4i}{0.3-0.4i} & 0 \\\\ 0 & 0 & 0 & \\frac{0.3+0.4i}{0.4-0.3i} \\end{bmatrix} = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0.96+0.28i & 0 & 0 \\\\ 0 & 0 & -0.28+0.96i & 0 \\\\ 0 & 0 & 0 & i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\left(\\frac{z_0}{z_k}\\right) z_k = z_0',
            substitutionStepsLatex: [
              '(U_1)_{1,1} = \\frac{0.3+0.4i}{0.4+0.3i} = \\frac{(0.3+0.4i)(0.4-0.3i)}{0.25} = \\frac{0.24+0.07i}{0.25} = 0.96+0.28i',
              '(U_1)_{2,2} = \\frac{0.3+0.4i}{0.3-0.4i} = \\frac{(0.3+0.4i)^2}{0.25} = \\frac{-0.07+0.24i}{0.25} = -0.28+0.96i',
              '(U_1)_{3,3} = \\frac{0.3+0.4i}{0.4-0.3i} = \\frac{(0.3+0.4i)(0.4+0.3i)}{0.25} = \\frac{0 + 0.25i}{0.25} = i',
              '\\psi_{1,k} = (U_1)_{k,k} z_k = z_0 = 0.3 + 0.4i \\quad \\forall k \\in \\{0,1,2,3\\}',
            ],
            arithmeticBreakdown: [
              'Every diagonal quotient (z₀/z_k) has modulus 0.5/0.5 = 1, aligning all 4 amplitudes to z₀ = 0.3 + 0.4i',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.3 + 0.4i \\\\ 0.3 + 0.4i \\\\ 0.3 + 0.4i \\\\ 0.3 + 0.4i \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times (0.3^2 + 0.4^2) = 4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd3t4-div', label: '(0.3+0.4i)/(0.4+0.3i) = 0.96+0.28i', latex: '0.96+0.28i', role: 'intermediate' },
              { tokenId: 'd3t4-l1', label: '|ψ₁⟩ Uniform Complex Phase State', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Global Phase Division Gate U₂ = diag(0.5 / z₀) on |ψ₁⟩',
            gateName: 'U₂ = (0.6 - 0.8i) I₄',
            matrixLatex:
              'U_2 = \\frac{0.5}{0.3+0.4i} I_4 = (0.6 - 0.8i) I_4',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\frac{0.5}{0.3+0.4i} = \\frac{0.5(0.3-0.4i)}{0.25} = 2(0.3-0.4i) = 0.6 - 0.8i',
            substitutionStepsLatex: [
              '\\psi_{2,k} = (0.6 - 0.8i)(0.3 + 0.4i) = 0.5 \\quad \\forall k \\in \\{0,1,2,3\\}',
            ],
            arithmeticBreakdown: [
              'Complex division 0.5 / (0.3 + 0.4i) removes the global phase and leaves [0.5, 0.5, 0.5, 0.5]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd3t4-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd3t4-recip', label: '0.5/(0.3+0.4i) = 0.6-0.8i', latex: '0.6-0.8i', role: 'intermediate' },
              { tokenId: 'd3t4-l2', label: '|ψ₂⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Argand Pair Rotation Gate U₃ on |ψ₂⟩',
            gateName: 'U₃ (Block Argand Mixer)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0.8 & -0.6i & 0 & 0 \\\\ -0.6i & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & 0.6i \\\\ 0 & 0 & 0.6i & 0.8 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,r} = \\sum_{c=0}^{3} (U_3)_{r,c} \\, \\psi_{2,c}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = 0.8(0.5) - 0.6i(0.5) = 0.4 - 0.3i',
              '\\psi_{3,1} = -0.6i(0.5) + 0.8(0.5) = 0.4 - 0.3i',
              '\\psi_{3,2} = 0.8(0.5) + 0.6i(0.5) = 0.4 + 0.3i',
              '\\psi_{3,3} = 0.6i(0.5) + 0.8(0.5) = 0.4 + 0.3i',
            ],
            arithmeticBreakdown: [
              'Splits upper and lower qubit blocks into conjugate Argand vectors 0.4 - 0.3i and 0.4 + 0.3i',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.4 - 0.3i \\\\ 0.4 - 0.3i \\\\ 0.4 + 0.3i \\\\ 0.4 + 0.3i \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times (0.16 + 0.09) = 1.00',
            traceTokens: [
              { tokenId: 'd3t4-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd3t4-l3', label: '|ψ₃⟩ Conjugate Block State', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Second-Qubit Hadamard Interference & Relative Quotient Verification U₄ = I₂ ⊗ H',
            gateName: 'U₄ = I₂ ⊗ H',
            matrixLatex:
              'U_4 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad \\zeta = \\frac{\\psi_{4,2}}{\\psi_{4,0}} = \\frac{0.4+0.3i}{0.4-0.3i}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = \\sqrt{2}(0.4 - 0.3i),\\quad \\psi_{4,1} = 0',
              '\\psi_{4,2} = \\sqrt{2}(0.4 + 0.3i),\\quad \\psi_{4,3} = 0',
              '\\zeta = \\frac{\\psi_{4,2}}{\\psi_{4,0}} = \\frac{0.4+0.3i}{0.4-0.3i} = \\frac{(0.4+0.3i)^2}{0.25} = \\frac{0.07 + 0.24i}{0.25} = 0.28 + 0.96i',
            ],
            arithmeticBreakdown: [
              'Relative quotient ζ = ψ_{4,2}/ψ_{4,0} = 0.28 + 0.96i (|ζ|² = 0.28² + 0.96² = 1.00)',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\sqrt{2}\\begin{bmatrix} 0.4 - 0.3i \\\\ 0 \\\\ 0.4 + 0.3i \\\\ 0 \\end{bmatrix}, \\quad \\zeta = \\frac{\\psi_{4,2}}{\\psi_{4,0}} = 0.28 + 0.96i',
            probabilityVerificationLatex:
              '2(0.25) + 0 + 2(0.25) + 0 = 0.50 + 0.50 = 1.00',
            traceTokens: [
              { tokenId: 'd3t4-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd3t4-argand', label: 'ζ = ψ₄,₂/ψ₄,₀ = 0.28 + 0.96i', latex: '\\zeta = 0.28+0.96i', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = [\\sqrt{2}(0.4-0.3i),\\; 0,\\; \\sqrt{2}(0.4+0.3i),\\; 0]^T, \\quad \\frac{\\psi_{4,2}}{\\psi_{4,0}} = 0.28 + 0.96i',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([
    0.3 + 0.4j,
    0.4 + 0.3j,
    0.3 - 0.4j,
    0.4 - 0.3j
], dtype=complex))

z0 = psi0.data[0]
# Layer 1 diagonal entries via complex division z0 / z_k
U1 = Operator(np.diag(z0 / psi0.data))
U2 = Operator((0.5 / z0) * np.eye(4, dtype=complex))
U3 = Operator(np.array([
    [ 0.8,  -0.6j, 0.0,  0.0 ],
    [-0.6j,  0.8,  0.0,  0.0 ],
    [ 0.0,   0.0,  0.8,  0.6j],
    [ 0.0,   0.0,  0.6j, 0.8 ]
], dtype=complex))
H = (1.0 / np.sqrt(2.0)) * np.array([[1, 1], [1, -1]], dtype=complex)
U4 = Operator(np.kron(np.eye(2), H))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

zeta = psi4.data[2] / psi4.data[0]

print("U1 Diagonal Quotients:", np.round(z0 / psi0.data, 4))
print("Layer 2 Global-Phase-Free State:", np.round(psi2.data, 4))
print("Layer 4 Statevector:", np.round(psi4.data, 4))
print("Relative Quotient zeta = psi4[2]/psi4[0]:", np.round(zeta, 4))`,
        expectedOutput: `U1 Diagonal Quotients: [ 1.  +0.j    0.96+0.28j -0.28+0.96j  0.  +1.j  ]
Layer 2 Global-Phase-Free State: [0.5+0.j 0.5+0.j 0.5+0.j 0.5+0.j]
Layer 4 Statevector: [0.5657-0.4243j 0.    +0.j     0.5657+0.4243j 0.    +0.j    ]
Relative Quotient zeta = psi4[2]/psi4[0]: (0.28+0.96j)`,
      },
      useCase: {
        title: 'Global Phase Canonicalization (`Statevector.equiv`) & Stereographic Bloch Projection',
        libraryMapping:
          'When Qiskit’s `Statevector.equiv(other)` or Cirq’s `cirq.allclose_up_to_global_phase` compares two quantum states, it divides both vectors by their first non-zero complex entry `state / state[k]` using complex division to strip global phase before comparing.',
        algorithmicRole:
          'Also used in Two-Level Unitary Synthesis and Bloch sphere stereographic projection ζ = β/α = tan(θ/2)e^(iφ).',
        classicalAnalogy:
          'Analogous to complex zero-forcing channel equalization `Y(f) / H(f)` in OFDM wireless receivers.',
      },
      recap: [
        'Complex division rationalizes the denominator: z₁/z₂ = (z₁ z₂*) / |z₂|².',
        'For any unit-modulus complex number (|z| = 1), its reciprocal is its complex conjugate: 1/z = z*.',
        'Dividing a quantum statevector by c₀/|c₀| strips unobservable global phase.',
        'On the Argand plane, z₁/z₂ scales the radius to |z₁|/|z₂| and rotates the angle to θ₁ - θ₂.',
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: 0.9273,
        defaultPhi: 0.6435,
        defaultRadius: 1.0,
        caption: 'Argand Complex Quotient Geometry (z₁/z₂ = z₁z₂*/|z₂|²) & Relative Phase Angle Subtraction',
      },
    },
  ],
};
