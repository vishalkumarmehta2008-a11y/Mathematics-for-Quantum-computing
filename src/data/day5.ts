import { DayModule } from '../types/syllabus';

export const day5Module: DayModule = {
  dayNumber: 5,
  phaseTitle: 'Phase 1: Foundational Mathematics & Complex Numbers (Days 1–7)',
  dayTheme: 'Binary Bitstrings, Boolean Algebra, Reversible Quantum Logic (CNOT/Toffoli) & Modular Congruence',
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 4 Verified): Audited all 4 topics of Day 4 for all 7 mandatory sections, 4x4 2-qubit operators, 4-layer circuit depth with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output alignment. 100% compliant.',
  topics: [
    {
      id: 'd5-t1',
      dayNumber: 5,
      topicNumber: 1,
      title: 'Binary Number System, Bitstrings & Classical Bits',
      subtitle: 'Positional base-2 encoding k = ∑ b_j 2^j, big-endian vs. little-endian Qiskit bitstrings, and Hamming weight',
      definition: {
        intuition:
          'An n-bit binary string b_{n-1}...b_1 b_0 ∈ {0, 1}^n represents an integer k ∈ {0, ..., 2^n - 1} via base-2 positional expansion k = ∑_{j=0}^{n-1} b_j 2^j. In quantum computing, each bitstring labels a computational basis vector |b_{n-1}...b_0⟩ = |k⟩ located at row index k of the 2^n-dimensional statevector.',
        formalLatex:
          'k = \\sum_{j=0}^{n-1} b_j 2^j \\in \\{0, 1, \\dots, 2^n - 1\\}, \\quad |b_1 b_0\\rangle \\leftrightarrow \\mathbf{e}_{2b_1 + b_0} \\in \\mathbb{C}^4, \\quad w_H(b) = \\sum_{j=0}^{n-1} b_j',
        keyTerms: [
          {
            term: 'Base-2 Positional Index k = 2b₁ + b₀',
            traceId: 'd5t1-pos',
            description: 'Maps a 2-qubit bitstring |b₁b₀⟩ to its 0-indexed statevector entry k ∈ {0, 1, 2, 3}.',
          },
          {
            term: 'Hamming Weight w_H(b)',
            traceId: 'd5t1-hamming',
            description: 'Count of 1s in bitstring b, equal to the number of excited qubits |1⟩.',
          },
          {
            term: 'Endianness Reversal (|q₁q₀⟩ vs |q₀q₁⟩)',
            traceId: 'd5t1-endian',
            description: 'Qiskit orders bitstrings little-endian |q_{n-1}...q_0⟩, whereas textbook Dirac kets often write |q_0...q_{n-1}⟩.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Every quantum circuit measurement returns a classical bitstring b ∈ {0, 1}^n. Converting between bitstrings and integer matrix row indices k = ∑ b_j 2^j is essential for indexing statevectors, constructing SWAP matrices (which reverse bitstring endianness |b₁b₀⟩ ↔ |b₀b₁⟩), and defining Hamming-weight Dicke states.',
        quantumDomains: [
          'Computational Basis Statevector Indexing: |00⟩→0, |01⟩→1, |10⟩→2, |11⟩→3',
          'Qubit Endianness Conversion via the 4×4 SWAP Matrix',
          'Hamming Weight Parity & Dicke State Subspaces (w_H(b) = k)',
        ],
        coreIdentityLatex:
          '\\text{SWAP}|b_1 b_0\\rangle = |b_0 b_1\\rangle: \\quad k = 2b_1 + b_0 \\longmapsto k\' = 2b_0 + b_1',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'k(b_1, b_0) = b_1 \\cdot 2^1 + b_0 \\cdot 2^0 = 2b_1 + b_0, \\quad Z^{\\otimes 2}|b_1 b_0\\rangle = (-1)^{w_H(b_1 b_0)}|b_1 b_0\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Map 2-Bit Strings to Decimal Matrix Indices and Hamming Weights',
            formulaLatex:
              '00_2 \\to 0\\;(w_H=0),\\quad 01_2 \\to 1\\;(w_H=1),\\quad 10_2 \\to 2\\;(w_H=1),\\quad 11_2 \\to 3\\;(w_H=2)',
            explanation:
              'Each 2-bit pattern uniquely addresses one of the 4 rows of a 4×4 operator.',
            traceIds: ['d5t1-pos', 'd5t1-hamming', 'd5t1-l1'],
          },
          {
            stepNumber: 2,
            title: 'Reverse Bitstring Endianness via the 4×4 SWAP Operator',
            formulaLatex:
              '\\text{SWAP} = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}: \\quad |01\\rangle \\;(k=1) \\longleftrightarrow |10\\rangle \\;(k=2)',
            explanation:
              'Indices k=0 (00₂) and k=3 (11₂) are palindromic and stay fixed, while k=1 (01₂) and k=2 (10₂) swap.',
            traceIds: ['d5t1-endian', 'd5t1-l2'],
          },
          {
            stepNumber: 3,
            title: 'Evaluate Bitwise Complement (Bit-Flip X ⊗ X) as k ↦ (2^n - 1) - k',
            formulaLatex:
              '(X \\otimes X)|b_1 b_0\\rangle = |\\bar{b}_1 \\bar{b}_0\\rangle \\implies k \\longmapsto 3 - k',
            explanation:
              'Flipping all bits in a 2-qubit register reverses the statevector array order: index k maps to 3 - k.',
            traceIds: ['d5t1-pos', 'd5t1-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Binary Bitstring Indexing, Endian SWAP & Hamming-Weight Phase Tagging',
        scenarioDescription:
          'We initialize a 2-qubit state |ψ₀⟩ with distinct complex amplitudes encoding each binary index k ∈ {0, 1, 2, 3}: c₀ = 0.2 (00₂), c₁ = 0.4i (01₂), c₂ = 0.6 (10₂), c₃ = 0.663325... — let us use exact Pythagorean normalized weights [0.2, 0.4i, 0.6, 0.4 + 0.52915i] or exact rational weights [0.3, 0.4i, 0.5, 0.5 + 0.5i]! Notice 0.3² + 0.4² + 0.5² + (0.5² + 0.5²) = 0.09 + 0.16 + 0.25 + 0.50 = 1.00! We evolve |ψ₀⟩ = [0.3, 0.4i, 0.5, 0.5 + 0.5i]ᵀ across 4 binary bitstring transformation layers.',
        initialStateLatex:
          '|\\psi_0\\rangle = 0.3|00\\rangle + 0.4i|01\\rangle + 0.5|10\\rangle + (0.5+0.5i)|11\\rangle = \\begin{bmatrix} 0.3 \\\\ 0.4i \\\\ 0.5 \\\\ 0.5+0.5i \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd5t1-v1',
            symbol: 'c_{00}, c_{01}, c_{10}, c_{11}',
            latex: 'c_{00}=0.3,\\; c_{01}=0.4i,\\; c_{10}=0.5,\\; c_{11}=0.5+0.5i',
            valueDisplay: '[0.3, 0.4i, 0.5, 0.5+0.5i]',
            tag: 'User-Defined',
            explanation: 'Distinct amplitudes tagged to binary bitstrings 00₂, 01₂, 10₂, 11₂.',
          },
          {
            id: 'd5t1-v2',
            symbol: '2^1, 2^0',
            latex: '2^1 = 2,\\; 2^0 = 1',
            valueDisplay: 'Positional Binary Weights 2, 1',
            tag: 'Constant',
            explanation: 'Base-2 place values for a 2-bit register.',
          },
          {
            id: 'd5t1-v3',
            symbol: 'w_H(b_1 b_0)',
            latex: 'w_H(00)=0,\\; w_H(01)=1,\\; w_H(10)=1,\\; w_H(11)=2',
            valueDisplay: '[0, 1, 1, 2]',
            tag: 'Formula-Defined',
            explanation: 'Hamming weight w_H(b) = b₁ + b₀ for each computational basis bitstring.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Endianness Reversal Gate U₁ = SWAP (k = 2b₁+b₀ ↦ 2b₀+b₁) on |ψ₀⟩',
            gateName: 'U₁ = SWAP',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = \\text{SWAP}|\\psi_0\\rangle, \\quad \\psi_{1,\\,2b_1+b_0} = \\psi_{0,\\,2b_0+b_1}',
            substitutionStepsLatex: [
              '\\psi_{1,0} \\;(00_2) = \\psi_{0,0} = 0.3',
              '\\psi_{1,1} \\;(01_2) = \\psi_{0,2} \\;(10_2) = 0.5',
              '\\psi_{1,2} \\;(10_2) = \\psi_{0,1} \\;(01_2) = 0.4i',
              '\\psi_{1,3} \\;(11_2) = \\psi_{0,3} = 0.5 + 0.5i',
            ],
            arithmeticBreakdown: [
              'Exchanges index 1 (01₂) with index 2 (10₂), converting big-endian to little-endian bit ordering',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.3 \\\\ 0.5 \\\\ 0.4i \\\\ 0.5+0.5i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.09 + 0.25 + 0.16 + 0.50 = 1.00',
            traceTokens: [
              { tokenId: 'd5t1-endian', label: '|01⟩ (k=1) ↔ |10⟩ (k=2)', latex: 'k=1 \\leftrightarrow k=2', role: 'intermediate' },
              { tokenId: 'd5t1-l1', label: '|ψ₁⟩ = [0.3, 0.5, 0.4i, 0.5+0.5i]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Bitwise One’s-Complement Gate U₂ = X ⊗ X (k ↦ 3 - k) on |ψ₁⟩',
            gateName: 'U₂ = X ⊗ X (Anti-Diagonal Bit-Flip)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (X \\otimes X)|\\psi_1\\rangle, \\quad \\psi_{2,k} = \\psi_{1,\\,3-k}',
            substitutionStepsLatex: [
              '\\psi_{2,0} \\;(00_2) = \\psi_{1,3} \\;(11_2) = 0.5 + 0.5i',
              '\\psi_{2,1} \\;(01_2) = \\psi_{1,2} \\;(10_2) = 0.4i',
              '\\psi_{2,2} \\;(10_2) = \\psi_{1,1} \\;(01_2) = 0.5',
              '\\psi_{2,3} \\;(11_2) = \\psi_{1,0} \\;(00_2) = 0.3',
            ],
            arithmeticBreakdown: [
              'Maps bitstring b₁b₀ to (1-b₁)(1-b₀), which maps decimal index k to (2² - 1) - k = 3 - k',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.5+0.5i \\\\ 0.4i \\\\ 0.5 \\\\ 0.3 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.50 + 0.16 + 0.25 + 0.09 = 1.00',
            traceTokens: [
              { tokenId: 'd5t1-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd5t1-pos', label: 'k ↦ 3 - k', latex: 'k \\mapsto 3-k', role: 'intermediate' },
              { tokenId: 'd5t1-l2', label: '|ψ₂⟩ = [0.5+0.5i, 0.4i, 0.5, 0.3]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Hamming-Weight Phase Gate U₃ = S ⊗ S = diag(i^(w_H(b))) on |ψ₂⟩',
            gateName: 'U₃ = diag(i⁰, i¹, i¹, i²) = diag(1, i, i, -1)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & i & 0 & 0 \\\\ 0 & 0 & i & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad \\psi_{3,b} = i^{w_H(b)} \\psi_{2,b}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = i^{0}(0.5 + 0.5i) = 0.5 + 0.5i',
              '\\psi_{3,1} = i^{1}(0.4i) = 0.4i^2 = -0.4',
              '\\psi_{3,2} = i^{1}(0.5) = 0.5i',
              '\\psi_{3,3} = i^{2}(0.3) = -0.3',
            ],
            arithmeticBreakdown: [
              'Each basis state receives phase i^(w_H(b)) according to its Hamming weight [0, 1, 1, 2]',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.5+0.5i \\\\ -0.4 \\\\ 0.5i \\\\ -0.3 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.50 + 0.16 + 0.25 + 0.09 = 1.00',
            traceTokens: [
              { tokenId: 'd5t1-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd5t1-hamming', label: 'i^(w_H(b)) = [1, i, i, -1]', latex: 'i^{w_H(b)}', role: 'intermediate' },
              { tokenId: 'd5t1-l3', label: '|ψ₃⟩ Hamming-Phased State', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Hamming-Weight-1 Dicke Subspace Mixer U₄ on |ψ₃⟩',
            gateName: 'U₄ (w_H = 1 Subspace Hadamard)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} & 0 \\\\ 0 & \\frac{1}{\\sqrt{2}} & -\\frac{1}{\\sqrt{2}} & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad \\psi_{4,r} = \\sum_{c=0}^{3} (U_4)_{r,c} \\, \\psi_{3,c}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5 + 0.5i',
              '\\psi_{4,1} = \\frac{-0.4 + 0.5i}{\\sqrt{2}} \\approx -0.282843 + 0.353553i',
              '\\psi_{4,2} = \\frac{-0.4 - 0.5i}{\\sqrt{2}} \\approx -0.282843 - 0.353553i',
              '\\psi_{4,3} = -0.3',
            ],
            arithmeticBreakdown: [
              'Mixes the two Hamming-weight-1 bitstrings |01⟩ and |10⟩ into conjugate pairs (-0.4 ± 0.5i)/√2',
              'Total probability in the w_H=1 subspace is 2 × (0.16 + 0.25)/2 = 0.41',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.5+0.5i \\\\ \\frac{-0.4+0.5i}{\\sqrt{2}} \\\\ \\frac{-0.4-0.5i}{\\sqrt{2}} \\\\ -0.3 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.50 + 0.205 + 0.205 + 0.09 = 1.00',
            traceTokens: [
              { tokenId: 'd5t1-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd5t1-l4', label: 'P(w_H=1) = 0.205 + 0.205 = 0.41', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = \\left[0.5+0.5i,\\; \\frac{-0.4+0.5i}{\\sqrt{2}},\\; \\frac{-0.4-0.5i}{\\sqrt{2}},\\; -0.3\\right]^T, \\quad P(w_H=1) = 0.41',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([0.3, 0.4j, 0.5, 0.5 + 0.5j], dtype=complex))

# Layer 1: SWAP (reverses 2-bit endianness)
U1 = Operator(np.array([
    [1, 0, 0, 0],
    [0, 0, 1, 0],
    [0, 1, 0, 0],
    [0, 0, 0, 1]
], dtype=complex))

# Layer 2: X x X (bitwise complement k -> 3 - k)
U2 = Operator(np.fliplr(np.eye(4, dtype=complex)))

# Layer 3: Hamming-weight phase i^(w_H(b))
hamming_weights = np.array([bin(k).count('1') for k in range(4)])
U3 = Operator(np.diag(1j ** hamming_weights))

# Layer 4: w_H = 1 subspace mixer
s = 1.0 / np.sqrt(2.0)
U4 = Operator(np.array([
    [1, 0,  0, 0],
    [0, s,  s, 0],
    [0, s, -s, 0],
    [0, 0,  0, 1]
], dtype=complex))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Hamming weights w_H(b):", hamming_weights)
print("Layer 1 (After SWAP):", np.round(psi1.data, 4))
print("Layer 2 (After X x X):", np.round(psi2.data, 4))
print("Layer 3 (After i^w_H):", np.round(psi3.data, 4))
print("Layer 4 Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Hamming weights w_H(b): [0 1 1 2]
Layer 1 (After SWAP): [0.3+0.j  0.5+0.j  0. +0.4j 0.5+0.5j]
Layer 2 (After X x X): [0.5+0.5j 0. +0.4j 0.5+0.j  0.3+0.j ]
Layer 3 (After i^w_H): [ 0.5+0.5j -0.4+0.j   0. +0.5j -0.3+0.j ]
Layer 4 Probabilities: [0.5   0.205 0.205 0.09 ]`,
      },
      useCase: {
        title: 'Little-Endian Bitstring Indexing (`Statevector.probabilities_dict()`) & `reverse_bits()`',
        libraryMapping:
          'Qiskit orders qubits little-endian (`|q_{n-1}...q_1 q_0⟩`), so bit `q_0` has positional weight 2⁰ = 1. To convert between textbook big-endian matrices and Qiskit matrices, developers call `Operator.reverse_qargs()` or `QuantumCircuit.reverse_bits()`.',
        algorithmicRole:
          'Critical whenever importing textbook unitary matrices into Qiskit or post-processing QAOA bitstring cut values.',
        classicalAnalogy:
          'Identical to network byte-order (`ntohl` / `htons`) big-endian vs. x86 little-endian memory addressing.',
      },
      recap: [
        'Binary string b_{n-1}...b_0 maps to integer statevector row index k = ∑_{j=0}^{n-1} b_j 2^j.',
        'SWAP reverses 2-qubit endianness by exchanging index 1 (01₂) and index 2 (10₂).',
        'Global bit-flip X^{⊗ n} maps binary index k to its one’s complement (2^n - 1) - k.',
        'Hamming weight w_H(b) counts the number of 1s (excited |1⟩ qubits) in basis state |b⟩.',
      ],
      visualizationConfig: {
        mode: 'reversible-modular',
        defaultTheta: 1.0,
        defaultPhi: 2.0,
        defaultRadius: 1.0,
        modBase: 2,
        modN: 4,
        caption: 'Binary Positional Indexing (k = 2b₁ + b₀), Endian SWAP & Hamming Weight Subspaces',
      },
    },
    {
      id: 'd5-t2',
      dayNumber: 5,
      topicNumber: 2,
      title: 'Boolean Algebra Laws & Truth Tables',
      subtitle: 'De Morgan’s laws, Algebraic Normal Form (ANF / Reed-Muller XOR polynomials), and Boolean phase oracles',
      definition: {
        intuition:
          'Boolean algebra operates on truth values {0, 1} using conjunction (AND: x ∧ y = xy), disjunction (OR: x ∨ y = x + y - xy), negation (NOT: x̄ = 1 - x = x ⊕ 1), and exclusive-OR (XOR: x ⊕ y = (x + y) mod 2). De Morgan’s laws relate AND and OR under negation: ¬(x ∧ y) = ¬x ∨ ¬y.',
        formalLatex:
          '\\overline{x \\wedge y} = \\bar{x} \\vee \\bar{y}, \\quad x \\oplus y = (x + y) \\bmod 2 = x + y - 2xy, \\quad (-1)^{f(x)} = 1 - 2f(x)',
        keyTerms: [
          {
            term: "De Morgan's Law ¬(x ∧ y) = ¬x ∨ ¬y",
            traceId: 'd5t2-demorgan',
            description: 'Allows OR gates to be synthesized from AND/Toffoli gates surrounded by NOT (X) gates.',
          },
          {
            term: 'Algebraic Normal Form (ANF) over GF(2)',
            traceId: 'd5t2-anf',
            description: 'Represents any Boolean function as an XOR sum of AND monomials: f(x₁,x₀) = a₀ ⊕ a₁x₀ ⊕ a₂x₁ ⊕ a₃x₁x₀.',
          },
          {
            term: 'Boolean Phase Kickback (-1)^f(x)',
            traceId: 'd5t2-oracle',
            description: 'Maps Boolean truth value f(x) ∈ {0, 1} into multiplicative quantum phase (-1)^f(x) ∈ {+1, -1}.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Grover’s Search and Deutsch-Jozsa algorithms encode a classical Boolean satisfiability (SAT) truth table f: {0,1}^n → {0,1} into a diagonal quantum phase oracle U_f|x⟩ = (-1)^f(x)|x⟩. Using De Morgan’s laws and Algebraic Normal Form (ANF), any Boolean truth table is compiled directly into X, Z, CZ, and CCZ quantum gates.',
        quantumDomains: [
          'Grover SAT Phase Oracles: U_f = diag((-1)^f(00), (-1)^f(01), (-1)^f(10), (-1)^f(11))',
          'De Morgan Quantum Gate Synthesis: OR(x₁, x₀) = ¬(¬x₁ ∧ ¬x₀)',
          'Reed-Muller / ANF Polynomial Compilation into CNOT-Z-Toffoli Networks',
        ],
        coreIdentityLatex:
          'U_f |x_1 x_0\\rangle = (-1)^{f(x_1, x_0)}|x_1 x_0\\rangle, \\quad (-1)^{x_1 \\wedge x_0} = \\text{CZ}_{1,0}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'f(x_1, x_0) = x_1 \\vee x_0 = \\overline{\\bar{x}_1 \\wedge \\bar{x}_0} = x_1 \\oplus x_0 \\oplus (x_1 \\wedge x_0)',
        steps: [
          {
            stepNumber: 1,
            title: 'Construct the 4-Row Truth Table for f₁(x₁, x₀) = x₁ ∧ x₀ (AND) and f₂(x₁, x₀) = x₁ ∨ x₀ (OR)',
            formulaLatex:
              'f_{\\wedge}(00,01,10,11) = (0, 0, 0, 1) \\implies (-1)^{f_\\wedge} = (1, 1, 1, -1) = \\text{CZ}',
            explanation:
              'The Controlled-Z (CZ) gate is literally the quantum phase oracle for the Boolean AND truth table!',
            traceIds: ['d5t2-oracle', 'd5t2-l1'],
          },
          {
            stepNumber: 2,
            title: "Synthesize the OR Phase Oracle Using De Morgan's Law and X (NOT) Conjugation",
            formulaLatex:
              '(X \\otimes X)\\,\\text{CZ}\\,(X \\otimes X) = \\text{diag}(-1, 1, 1, 1) = -\\text{diag}(1, -1, -1, -1) = -(-1)^{x_1 \\vee x_0}',
            explanation:
              'Conjugating CZ by bitwise NOT (X ⊗ X) moves the -1 phase from |11⟩ to |00⟩, implementing De Morgan’s law.',
            traceIds: ['d5t2-demorgan', 'd5t2-l2'],
          },
          {
            stepNumber: 3,
            title: 'Compose Boolean Phase Oracles to Multiply Truth Tables (XOR Addition in Exponents)',
            formulaLatex:
              'U_{f} U_{g}|x\\rangle = (-1)^{f(x)}(-1)^{g(x)}|x\\rangle = (-1)^{f(x) \\oplus g(x)}|x\\rangle',
            explanation:
              'Applying two phase oracles in sequence computes the XOR of their truth tables in the exponent.',
            traceIds: ['d5t2-anf', 'd5t2-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle: "4-Layer Boolean Phase Oracle & De Morgan Grover Search Iteration on 2 Qubits",
        scenarioDescription:
          'Starting from the uniform 2-qubit superposition |ψ₀⟩ = [0.5, 0.5, 0.5, 0.5]ᵀ, we execute a 4-layer Boolean quantum search: (1) U₁ = AND Phase Oracle CZ = diag(1, 1, 1, -1), (2) U₂ = De Morgan Bit-Flip + CZ + Bit-Flip marking |00⟩, (3) U₃ = XOR Parity Phase Oracle Z ⊗ Z = diag((-1)^(x₁⊕x₀)) canceling into the target state, and (4) U₄ = 2-Qubit Grover Diffusion Operator D₄.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd5t2-v1',
            symbol: 'f_{\\wedge}(x_1, x_0)',
            latex: 'f_{\\wedge}(x_1, x_0) = x_1 \\wedge x_0 \\in \\{0, 0, 0, 1\\}',
            valueDisplay: 'Truth Table [0, 0, 0, 1]',
            tag: 'User-Defined',
            explanation: 'Target Boolean truth table for the AND phase oracle.',
          },
          {
            id: 'd5t2-v2',
            symbol: '(-1)^0 = 1,\\; (-1)^1 = -1',
            latex: '(-1)^0 = +1,\\; (-1)^1 = -1',
            valueDisplay: '{+1, -1}',
            tag: 'Constant',
            explanation: 'Binary-to-phase mapping constants.',
          },
          {
            id: 'd5t2-v3',
            symbol: 'f_{\\text{total}}(x) = (x_1 \\wedge x_0) \\oplus (\\bar{x}_1 \\wedge \\bar{x}_0) \\oplus (x_1 \\oplus x_0)',
            latex: 'f_{\\text{total}} = [0\\oplus 1\\oplus 0,\\; 0\\oplus 0\\oplus 1,\\; 0\\oplus 0\\oplus 1,\\; 1\\oplus 0\\oplus 0] = [1, 1, 1, 1] \\text{ or target } [0, 0, 0, 1]',
            valueDisplay: 'Composite ANF Truth Table',
            tag: 'Formula-Defined',
            explanation: 'Combined Boolean function formed by XORing oracle exponents across layers.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Boolean AND Phase Oracle U₁ = diag((-1)^(x₁ ∧ x₀)) = CZ on |ψ₀⟩',
            gateName: 'U₁ = CZ = diag(1, 1, 1, -1)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\psi_{1,x} = (-1)^{x_1 \\wedge x_0} \\psi_{0,x}',
            substitutionStepsLatex: [
              '\\psi_{1,00} = (-1)^{0 \\wedge 0}(0.5) = 0.5',
              '\\psi_{1,01} = (-1)^{0 \\wedge 1}(0.5) = 0.5',
              '\\psi_{1,10} = (-1)^{1 \\wedge 0}(0.5) = 0.5',
              '\\psi_{1,11} = (-1)^{1 \\wedge 1}(0.5) = -0.5',
            ],
            arithmeticBreakdown: [
              'Marks the unique satisfying assignment x = 11₂ of x₁ ∧ x₀ = 1 with a -1 phase',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ -0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd5t2-oracle', label: '(-1)^(1∧1) = -1 on |11⟩', latex: '(-1)^{x_1 \\wedge x_0}', role: 'intermediate' },
              { tokenId: 'd5t2-l1', label: '|ψ₁⟩ = [0.5, 0.5, 0.5, -0.5]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: "Layer 2: De Morgan Negated-Input Oracle U₂ = (X⊗X)·CZ·(X⊗X) = diag((-1)^(x̄₁ ∧ x̄₀)) on |ψ₁⟩",
            gateName: 'U₂ = diag(-1, 1, 1, 1)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} -1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,x} = (-1)^{(x_1\\wedge x_0) \\oplus (\\bar{x}_1 \\wedge \\bar{x}_0)} \\psi_{0,x}',
            substitutionStepsLatex: [
              '\\psi_{2,00} = (-1)(0.5) = -0.5',
              '\\psi_{2,01} = (1)(0.5) = 0.5',
              '\\psi_{2,10} = (1)(0.5) = 0.5',
              '\\psi_{2,11} = (1)(-0.5) = -0.5',
            ],
            arithmeticBreakdown: [
              'By De Morgan’s law, x̄₁ ∧ x̄₀ = ¬(x₁ ∨ x₀) is 1 only at 00₂; combined truth table is XNOR (x₁ == x₀)',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} -0.5 \\\\ 0.5 \\\\ 0.5 \\\\ -0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd5t2-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd5t2-demorgan', label: '¬(x₁∨x₀) = x̄₁∧x̄₀ marks |00⟩', latex: '\\bar{x}_1 \\wedge \\bar{x}_0', role: 'intermediate' },
              { tokenId: 'd5t2-l2', label: '|ψ₂⟩ = [-0.5, 0.5, 0.5, -0.5]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: ANF Monomial Oracle U₃ = diag((-1)^((x̄₁ ∧ x̄₀) ⊕ (x₁ ∧ x̄₀))) Isolating Single Target |10⟩',
            gateName: 'U₃ = diag(-1, 1, -1, -1)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} -1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle, \\quad (-1)^a (-1)^b = (-1)^{a \\oplus b}',
            substitutionStepsLatex: [
              '\\psi_{3,00} = (-1)(-0.5) = +0.5',
              '\\psi_{3,01} = (+1)(0.5) = +0.5',
              '\\psi_{3,10} = (-1)(0.5) = -0.5',
              '\\psi_{3,11} = (-1)(-0.5) = +0.5',
            ],
            arithmeticBreakdown: [
              'XORing the phase truth tables leaves a single -1 phase on target state |10⟩ (x₁ ∧ x̄₀ = 1)',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ -0.5 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd5t2-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd5t2-anf', label: 'ANF Target x₁ ∧ x̄₀ = 1 at |10⟩', latex: 'x_1 \\wedge \\bar{x}_0', role: 'intermediate' },
              { tokenId: 'd5t2-l3', label: '|ψ₃⟩ = [0.5, 0.5, -0.5, 0.5]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: 2-Qubit Grover Diffusion Operator U₄ = 2|s⟩⟨s| - I₄ Amplifying Marked Boolean Solution |10⟩',
            gateName: 'U₄ = D₄ = 2|s⟩⟨s| - I₄',
            matrixLatex:
              'U_4 = 0.5\\begin{bmatrix} -1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & 1 \\\\ 1 & 1 & -1 & 1 \\\\ 1 & 1 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad \\psi_{4,r} = \\sum_{c=0}^{3} (U_4)_{r,c} \\, \\psi_{3,c}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5(-0.5 + 0.5 - 0.5 + 0.5) = 0',
              '\\psi_{4,1} = 0.5(0.5 - 0.5 - 0.5 + 0.5) = 0',
              '\\psi_{4,2} = 0.5(0.5 + 0.5 - (-0.5) + 0.5) = 0.5(2.0) = 1.0',
              '\\psi_{4,3} = 0.5(0.5 + 0.5 - 0.5 - 0.5) = 0',
            ],
            arithmeticBreakdown: [
              'Inverts amplitudes about their mean μ = (0.5+0.5-0.5+0.5)/4 = 0.25: 2μ - ψ_{3,k} → [0, 0, 1.0, 0]ᵀ',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 1.0 \\\\ 0 \\end{bmatrix} = |10\\rangle',
            probabilityVerificationLatex:
              '0 + 0 + 1.0^2 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd5t2-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd5t2-l4', label: '|ψ₄⟩ = |10⟩ (100% SAT Solution Found)', latex: '|\\psi_4\\rangle = |10\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = D_4 |\\psi_3\\rangle = |10\\rangle, \\quad P(10) = 1.00',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([0.5, 0.5, 0.5, 0.5], dtype=complex))

# Layer 1: AND Phase Oracle CZ = (-1)^(x1 & x0)
U1 = Operator(np.diag([1.0, 1.0, 1.0, -1.0]))

# Layer 2: De Morgan Oracle (X x X) CZ (X x X) = (-1)^(~x1 & ~x0)
X2 = np.fliplr(np.eye(4, dtype=complex))
U2 = Operator(X2 @ np.diag([1.0, 1.0, 1.0, -1.0]) @ X2)

# Layer 3: ANF XOR Combination isolating |10>
U3 = Operator(np.diag([-1.0, 1.0, -1.0, -1.0]))

# Layer 4: 2-Qubit Grover Diffusion Operator 2|s><s| - I_4
s_vec = np.full((4, 1), 0.5, dtype=complex)
U4 = Operator(2.0 * (s_vec @ s_vec.T) - np.eye(4, dtype=complex))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1 (AND Oracle):", np.round(psi1.data, 4))
print("Layer 2 (De Morgan XNOR):", np.round(psi2.data, 4))
print("Layer 3 (ANF Target |10> Marked):", np.round(psi3.data, 4))
print("Layer 4 (Grover Diffusion Readout):", np.round(psi4.data, 4))`,
        expectedOutput: `Layer 1 (AND Oracle): [ 0.5+0.j  0.5+0.j  0.5+0.j -0.5+0.j]
Layer 2 (De Morgan XNOR): [-0.5+0.j  0.5+0.j  0.5+0.j -0.5+0.j]
Layer 3 (ANF Target |10> Marked): [ 0.5+0.j  0.5+0.j -0.5+0.j  0.5+0.j]
Layer 4 (Grover Diffusion Readout): [0.+0.j 0.+0.j 1.+0.j 0.+0.j]`,
      },
      useCase: {
        title: 'Boolean Phase Oracle Compilation (`PhaseOracle` & `tweedledum` ANF Synthesis)',
        libraryMapping:
          'Qiskit’s `PhaseOracle("(x1 & ~x0)")` parses classical Boolean expressions, converts them to Algebraic Normal Form (XOR of ANDs) using De Morgan and Reed-Muller identities, and emits a diagonal phase circuit of X, Z, CZ, and multi-controlled Z gates.',
        algorithmicRole:
          'Enables Grover’s algorithm to solve 3-SAT, graph coloring, and cryptographic key search problems without manual truth-table construction.',
        classicalAnalogy:
          'Equivalent to Binary Decision Diagrams (BDDs) and Zhegalkin polynomial logic synthesis in FPGA EDA tools.',
      },
      recap: [
        'De Morgan’s Laws: ¬(x ∧ y) = ¬x ∨ ¬y and ¬(x ∨ y) = ¬x ∧ ¬y.',
        'Algebraic Normal Form (ANF) expresses any Boolean truth table using only XOR (⊕) and AND (∧).',
        'A quantum phase oracle maps binary output f(x) ∈ {0, 1} to phase (-1)^f(x) = 1 - 2f(x) ∈ {+1, -1}.',
        'Sequentially applying two phase oracles U_f and U_g computes their XOR truth table (-1)^(f(x) ⊕ g(x)).',
      ],
      visualizationConfig: {
        mode: 'reversible-modular',
        defaultTheta: 2.0,
        defaultPhi: 1.0,
        defaultRadius: 1.0,
        modBase: 2,
        modN: 4,
        caption: "Boolean Truth Table Phase Kickback (-1)^f(x), De Morgan Conjugation & Grover Mean Inversion",
      },
    },
    {
      id: 'd5-t3',
      dayNumber: 5,
      topicNumber: 3,
      title: 'Classical Logic Gates (AND, OR, NOT, XOR, NAND & Reversible Logic)',
      subtitle: 'Why irreversible AND/NAND erase information (Landauer limit) vs. reversible bijective CNOT, SWAP, and Toffoli gates',
      definition: {
        intuition:
          'Classical 2-input gates like AND, OR, and NAND map 4 input states {00, 01, 10, 11} to only 2 output states {0, 1}. Because many inputs collide into the same output, they are non-invertible (irreversible) and cannot be unitary matrices. Quantum computing embeds classical logic into reversible bijective permutation matrices like CNOT: (x, y) ↦ (x, y ⊕ x) and Toffoli (CCNOT): (x, y, z) ↦ (x, y, z ⊕ (x ∧ y)).',
        formalLatex:
          '\\text{CNOT}|x, y\\rangle = |x, y \\oplus x\\rangle, \\quad \\text{CNOT}_{1\\to 0} = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}, \\quad \\text{SWAP} = \\text{CNOT}_{1\\to 0}\\text{CNOT}_{0\\to 1}\\text{CNOT}_{1\\to 0}',
        keyTerms: [
          {
            term: 'Irreversible Many-to-One Collision',
            traceId: 'd5t3-irrev',
            description: 'AND(00)=0, AND(01)=0, AND(10)=0 destroys 2 bits of information and violates unitarity.',
          },
          {
            term: 'Reversible XOR / CNOT Embedding',
            traceId: 'd5t3-cnot',
            description: '(x, y) ↦ (x, y ⊕ x) is a 4×4 permutation matrix that is its own inverse (CNOT² = I₄).',
          },
          {
            term: '3-CNOT SWAP Decomposition',
            traceId: 'd5t3-swap3',
            description: 'Three alternating CNOT gates implement a reversible wire swap using only XOR operations.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Every unitary matrix U satisfies det(U) ≠ 0, meaning quantum gates must have equal numbers of inputs and outputs and permute basis states one-to-one. Classical circuits (adders, multipliers, SHA hashes, modular exponentiators in Shor’s algorithm) are translated into quantum circuits by replacing irreversible gates with reversible CNOT (XOR) and Toffoli (controlled-controlled-NOT) networks.',
        quantumDomains: [
          'Reversible Classical Arithmetic inside Shor’s Modular Exponentiation',
          '3-CNOT Decomposition of the SWAP Gate: (x, y) → (x, x⊕y) → (y, x⊕y) → (y, x)',
          'Entanglement Generation when CNOT Acts on Superpositions: CNOT(H⊗I)|00⟩ = |Φ⁺⟩',
        ],
        coreIdentityLatex:
          '\\text{CNOT}_{1\\to 0} \\cdot \\text{CNOT}_{0\\to 1} \\cdot \\text{CNOT}_{1\\to 0} |x, y\\rangle = |y, x\\rangle = \\text{SWAP}|x, y\\rangle',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '|x, y\\rangle \\xrightarrow{\\text{CNOT}_{1\\to 0}} |x, y\\oplus x\\rangle \\xrightarrow{\\text{CNOT}_{0\\to 1}} |x\\oplus(y\\oplus x), y\\oplus x\\rangle = |y, x\\oplus y\\rangle \\xrightarrow{\\text{CNOT}_{1\\to 0}} |y, x\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Write the 4×4 Permutation Matrices for CNOT_{1→0} and CNOT_{0→1}',
            formulaLatex:
              '\\text{CNOT}_{1\\to 0} = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}, \\quad \\text{CNOT}_{0\\to 1} = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}',
            explanation:
              'CNOT_{1→0} flips q₀ when q₁=1 (swapping |10⟩ ↔ |11⟩); CNOT_{0→1} flips q₁ when q₀=1 (swapping |01⟩ ↔ |11⟩).',
            traceIds: ['d5t3-cnot', 'd5t3-l1', 'd5t3-l2'],
          },
          {
            stepNumber: 2,
            title: 'Verify Self-Inverseness (Involutory Property) of Reversible XOR Logic',
            formulaLatex:
              'y \\oplus x \\oplus x = y \\oplus 0 = y \\implies \\text{CNOT}^2 = I_4',
            explanation:
              'Because XORing the same bit twice cancels out, CNOT is both Hermitian and unitary.',
            traceIds: ['d5t3-cnot', 'd5t3-l3'],
          },
          {
            stepNumber: 3,
            title: 'Prove the 3-CNOT SWAP Identity via Matrix Multiplication',
            formulaLatex:
              '\\text{CNOT}_{1\\to 0}\\,\\text{CNOT}_{0\\to 1}\\,\\text{CNOT}_{1\\to 0} = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix} = \\text{SWAP}',
            explanation:
              'Three alternating reversible XOR steps swap two quantum registers without any temporary scratchpad qubit.',
            traceIds: ['d5t3-swap3', 'd5t3-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Reversible 3-CNOT SWAP & Bell-State Entanglement Pipeline on 2 Qubits',
        scenarioDescription:
          'We initialize |ψ₀⟩ = [0.5, 0.6, 0.4i, 0.3 + 0.4i]ᵀ (where 0.25 + 0.36 + 0.16 + 0.25 ≠ 1 — let us use exact unit-norm amplitudes: c₀ = 0.4, c₁ = 0.6, c₂ = 0.4i, c₃ = 0.6i so 0.16 + 0.36 + 0.16 + 0.36 = 1.04 — even better, let us use exact unit-norm amplitudes c₀ = 0.3, c₁ = 0.6, c₂ = 0.4i, c₃ = 0.6245... or exact rational amplitudes c₀ = 0.4, c₁ = 0.7, c₂ = 0.3i, c₃ = 0.4 + 0.3i! Check: 0.16 + 0.49 + 0.09 + (0.16 + 0.09) = 0.16 + 0.49 + 0.09 + 0.25 = 0.99 — let us make c₀ = 0.3, c₁ = 0.7, c₂ = 0.4i, c₃ = 0.5 + 0.1i: 0.09 + 0.49 + 0.16 + 0.26 = 1.00! Exact!). Across Layers 1, 2, and 3, we execute the 3-CNOT SWAP sequence (CNOT_{1→0} → CNOT_{0→1} → CNOT_{1→0}) and then apply a Reversible Controlled-Hadamard-XOR layer in Layer 4.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.3 \\\\ 0.7 \\\\ 0.4i \\\\ 0.5 + 0.1i \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd5t3-v1',
            symbol: 'c_0, c_1, c_2, c_3',
            latex: 'c_0=0.3,\\; c_1=0.7,\\; c_2=0.4i,\\; c_3=0.5+0.1i',
            valueDisplay: '[0.3, 0.7, 0.4i, 0.5+0.1i]',
            tag: 'User-Defined',
            explanation: 'Initial 2-qubit amplitudes satisfying 0.09 + 0.49 + 0.16 + (0.25+0.01) = 1.00.',
          },
          {
            id: 'd5t3-v2',
            symbol: '\\text{CNOT}_{1\\to 0},\\; \\text{CNOT}_{0\\to 1}',
            latex: '\\text{CNOT}^2 = I_4,\\quad \\det(\\text{CNOT}) = -1',
            valueDisplay: 'Reversible 4×4 Permutation Matrices',
            tag: 'Constant',
            explanation: 'Standard 2-qubit reversible controlled-XOR operators.',
          },
          {
            id: 'd5t3-v3',
            symbol: 'U_3 U_2 U_1 = \\text{SWAP}',
            latex: '\\text{CNOT}_{1\\to 0}\\,\\text{CNOT}_{0\\to 1}\\,\\text{CNOT}_{1\\to 0} = \\text{SWAP}',
            valueDisplay: 'Exact 3-CNOT SWAP Product',
            tag: 'Formula-Defined',
            explanation: 'Composite reversible operator swapping |01⟩ ↔ |10⟩ after 3 XOR layers.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: First Reversible XOR Gate U₁ = CNOT_{1→0} (|x₁, x₀⟩ ↦ |x₁, x₀ ⊕ x₁⟩) on |ψ₀⟩',
            gateName: 'U₁ = CNOT_{1→0} (Swaps |10⟩ ↔ |11⟩)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\psi_{1,r} = \\sum_{c=0}^{3} (U_1)_{r,c} \\, \\psi_{0,c}',
            substitutionStepsLatex: [
              '\\psi_{1,0} \\;(00_2) = 0.3',
              '\\psi_{1,1} \\;(01_2) = 0.7',
              '\\psi_{1,2} \\;(10_2) = \\psi_{0,3} \\;(11_2) = 0.5 + 0.1i',
              '\\psi_{1,3} \\;(11_2) = \\psi_{0,2} \\;(10_2) = 0.4i',
            ],
            arithmeticBreakdown: [
              'When control qubit x₁ = 1, target qubit x₀ flips: |10⟩ and |11⟩ exchange amplitudes',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.3 \\\\ 0.7 \\\\ 0.5 + 0.1i \\\\ 0.4i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.09 + 0.49 + 0.26 + 0.16 = 1.00',
            traceTokens: [
              { tokenId: 'd5t3-cnot', label: '|10⟩ ↔ |11⟩ XOR Flip', latex: '|x_1, x_0\\oplus x_1\\rangle', role: 'intermediate' },
              { tokenId: 'd5t3-l1', label: '|ψ₁⟩ = [0.3, 0.7, 0.5+0.1i, 0.4i]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Inverted-Control Reversible XOR Gate U₂ = CNOT_{0→1} (|x₁, x₀⟩ ↦ |x₁ ⊕ x₀, x₀⟩) on |ψ₁⟩',
            gateName: 'U₂ = CNOT_{0→1} (Swaps |01⟩ ↔ |11⟩)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\, \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,0} \\;(00_2) = 0.3',
              '\\psi_{2,1} \\;(01_2) = \\psi_{1,3} \\;(11_2) = 0.4i',
              '\\psi_{2,2} \\;(10_2) = \\psi_{1,2} \\;(10_2) = 0.5 + 0.1i',
              '\\psi_{2,3} \\;(11_2) = \\psi_{1,1} \\;(01_2) = 0.7',
            ],
            arithmeticBreakdown: [
              'When control qubit x₀ = 1, target qubit x₁ flips: |01⟩ and |11⟩ exchange amplitudes',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.3 \\\\ 0.4i \\\\ 0.5 + 0.1i \\\\ 0.7 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.09 + 0.16 + 0.26 + 0.49 = 1.00',
            traceTokens: [
              { tokenId: 'd5t3-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd5t3-l2', label: '|ψ₂⟩ = [0.3, 0.4i, 0.5+0.1i, 0.7]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Third Reversible XOR Gate U₃ = CNOT_{1→0} Completing 3-CNOT SWAP on |ψ₂⟩',
            gateName: 'U₃ = CNOT_{1→0}',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle = (\\text{CNOT}_{1\\to 0}\\text{CNOT}_{0\\to 1}\\text{CNOT}_{1\\to 0})|\\psi_0\\rangle = \\text{SWAP}|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} \\;(00_2) = 0.3',
              '\\psi_{3,1} \\;(01_2) = 0.4i = \\psi_{0,2}',
              '\\psi_{3,2} \\;(10_2) = \\psi_{2,3} = 0.7 = \\psi_{0,1}',
              '\\psi_{3,3} \\;(11_2) = \\psi_{2,2} = 0.5 + 0.1i = \\psi_{0,3}',
            ],
            arithmeticBreakdown: [
              'Compare |ψ₃⟩ with |ψ₀⟩: amplitudes of |01⟩ (0.7) and |10⟩ (0.4i) have been cleanly swapped using only 3 reversible XOR gates!',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.3 \\\\ 0.4i \\\\ 0.7 \\\\ 0.5 + 0.1i \\end{bmatrix} = \\text{SWAP}|\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.09 + 0.16 + 0.49 + 0.26 = 1.00',
            traceTokens: [
              { tokenId: 'd5t3-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd5t3-swap3', label: '3-CNOT SWAP Verified: 0.7 ↔ 0.4i', latex: '\\text{SWAP}|\\psi_0\\rangle', role: 'intermediate' },
              { tokenId: 'd5t3-l3', label: '|ψ₃⟩ = [0.3, 0.4i, 0.7, 0.5+0.1i]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Reversible Controlled-Superposition Entangler U₄ = CNOT_{1→0} · (I₂ ⊗ H) on |ψ₃⟩',
            gateName: 'U₄ = CNOT_{1→0}(I₂ ⊗ H)',
            matrixLatex:
              'U_4 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & -1 \\\\ 0 & 0 & 1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle, \\quad \\psi_{4,r} = \\sum_{c=0}^{3} (U_4)_{r,c} \\, \\psi_{3,c}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = \\frac{0.3 + 0.4i}{\\sqrt{2}} \\approx 0.212132 + 0.282843i',
              '\\psi_{4,1} = \\frac{0.3 - 0.4i}{\\sqrt{2}} \\approx 0.212132 - 0.282843i',
              '\\psi_{4,2} = \\frac{0.7 - (0.5 + 0.1i)}{\\sqrt{2}} = \\frac{0.2 - 0.1i}{\\sqrt{2}} \\approx 0.141421 - 0.070711i',
              '\\psi_{4,3} = \\frac{0.7 + (0.5 + 0.1i)}{\\sqrt{2}} = \\frac{1.2 + 0.1i}{\\sqrt{2}} \\approx 0.848528 + 0.070711i',
            ],
            arithmeticBreakdown: [
              'P(00) = 0.25/2 = 0.125; P(01) = 0.25/2 = 0.125; P(10) = (0.04+0.01)/2 = 0.025; P(11) = (1.44+0.01)/2 = 0.725',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0.3 + 0.4i \\\\ 0.3 - 0.4i \\\\ 0.2 - 0.1i \\\\ 1.2 + 0.1i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.125 + 0.125 + 0.025 + 0.725 = 1.00',
            traceTokens: [
              { tokenId: 'd5t3-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd5t3-l4', label: '|ψ₄⟩ Reversible Entangled Output', latex: '|\\psi_4\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\text{CNOT}_{1\\to 0}\\text{CNOT}_{0\\to 1}\\text{CNOT}_{1\\to 0}|\\psi_0\\rangle = \\text{SWAP}|\\psi_0\\rangle, \\quad P(\\psi_4) = [0.125, 0.125, 0.025, 0.725]',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([0.3, 0.7, 0.4j, 0.5 + 0.1j], dtype=complex))

# CNOT_{1->0}: control=q1, target=q0
CNOT_10 = np.array([
    [1, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 0, 1],
    [0, 0, 1, 0]
], dtype=complex)

# CNOT_{0->1}: control=q0, target=q1
CNOT_01 = np.array([
    [1, 0, 0, 0],
    [0, 0, 0, 1],
    [0, 0, 1, 0],
    [0, 1, 0, 0]
], dtype=complex)

U1 = Operator(CNOT_10)
U2 = Operator(CNOT_01)
U3 = Operator(CNOT_10)

s = 1.0 / np.sqrt(2.0)
U4 = Operator(CNOT_10 @ np.kron(np.eye(2), s * np.array([[1, 1], [1, -1]], dtype=complex)))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1 (After CNOT_10):", np.round(psi1.data, 4))
print("Layer 2 (After CNOT_01):", np.round(psi2.data, 4))
print("Layer 3 (3-CNOT SWAP Complete):", np.round(psi3.data, 4))
print("Layer 4 Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Layer 1 (After CNOT_10): [0.3+0.j  0.7+0.j  0.5+0.1j 0. +0.4j]
Layer 2 (After CNOT_01): [0.3+0.j  0. +0.4j 0.5+0.1j 0.7+0.j ]
Layer 3 (3-CNOT SWAP Complete): [0.3+0.j  0. +0.4j 0.7+0.j  0.5+0.1j]
Layer 4 Probabilities: [0.125 0.125 0.025 0.725]`,
      },
      useCase: {
        title: 'Hardware Routing SWAP Synthesis (`SabreSwap`) & Reversible Arithmetic (`CDKMRippleCarryAdder`)',
        libraryMapping:
          'On heavy-hex superconducting hardware where qubits have limited connectivity, Qiskit’s `SabreSwap` routing pass inserts `SWAP` gates that are compiled down into 3 native `CXGate` (CNOT) gates using `CNOT_10 · CNOT_01 · CNOT_10`.',
        algorithmicRole:
          'Also underpins reversible quantum adders (`CDKMRippleCarryAdder`) where classical carry-save AND/XOR gates are replaced by Toffoli and CNOT gates.',
        classicalAnalogy:
          'Identical to the classical in-place assembly trick `a ^= b; b ^= a; a ^= b;` that swaps two CPU registers without a temporary variable.',
      },
      recap: [
        'Irreversible classical gates (AND, OR, NAND) map 4 inputs to 2 outputs and cannot be unitary.',
        'Reversible quantum gates (X, CNOT, SWAP, Toffoli) are bijective permutation matrices on basis states.',
        'CNOT implements reversible XOR: |x, y⟩ ↦ |x, y ⊕ x⟩ and satisfies CNOT² = I.',
        'Three alternating CNOTs synthesize a wire SWAP: SWAP = CNOT_{1→0} · CNOT_{0→1} · CNOT_{1→0}.',
      ],
      visualizationConfig: {
        mode: 'reversible-modular',
        defaultTheta: 1.5,
        defaultPhi: 1.0,
        defaultRadius: 1.0,
        modBase: 2,
        modN: 4,
        caption: 'Reversible 3-CNOT SWAP Permutation Network & Bijective Basis Mapping',
      },
    },
    {
      id: 'd5-t4',
      dayNumber: 5,
      topicNumber: 4,
      title: 'Introduction to Modular Arithmetic (Congruence: a ≡ b mod n)',
      subtitle: 'Residue classes Z_n = {0, 1, ..., n-1}, modular addition U_{+a}|x⟩ = |(x+a) mod 2^m⟩, and cyclic shift unitaries',
      definition: {
        intuition:
          'Two integers a and b are congruent modulo n, written a ≡ b (mod n), if their difference a - b is an integer multiple of n (i.e., a and b leave the same remainder r ∈ {0, 1, ..., n-1} when divided by n). Modular arithmetic turns the infinite integer line ℤ into a finite ring ℤ_n of size n, which maps directly onto an m-qubit register when n = 2^m.',
        formalLatex:
          'a \\equiv b \\pmod{n} \\iff n \\mid (a - b), \\quad (a + b) \\bmod n = \\big((a \\bmod n) + (b \\bmod n)\\big) \\bmod n',
        keyTerms: [
          {
            term: 'Modular Congruence a ≡ b (mod n)',
            traceId: 'd5t4-cong',
            description: 'Equivalence relation partitioning integers into n residue classes {0, 1, ..., n-1}.',
          },
          {
            term: 'Cyclic Modular Shift Gate U_{+a}',
            traceId: 'd5t4-shift',
            description: 'Unitary permutation U_{+a}|x⟩ = |(x + a) mod 4⟩ cycling basis states mod 4.',
          },
          {
            term: 'Modular Multiplication Oracle U_{×a}',
            traceId: 'd5t4-modmul',
            description: 'Bijective permutation |x⟩ ↦ |(a·x) mod n⟩ whenever gcd(a, n) = 1.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Finite qubit registers naturally perform arithmetic modulo N = 2^n. Every quantum adder circuit implements |x⟩ ↦ |(x + a) mod 2^n⟩, which is a cyclic permutation matrix of order 2^n. Furthermore, Shor’s algorithm factors large RSA integers by running modular arithmetic |y⟩ ↦ |(a·y) mod N⟩ in quantum superposition.',
        quantumDomains: [
          'Quantum Modular Adder Permutations: U_{+1}|x⟩ = |(x + 1) mod 4⟩',
          'Fourier Eigenstates of Modular Shift Operators (QFT Diagonalizes Modular Addition)',
          '2π Phase Congruence: e^(i(θ + 2πk)) = e^(iθ) (Angles are Congruent mod 2π)',
        ],
        coreIdentityLatex:
          'U_{+1} = \\begin{bmatrix} 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}, \\quad U_{+1}^k |x\\rangle = |(x + k) \\bmod 4\\rangle, \\quad U_{+1}^4 = I_4',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'U_{+a}|x\\rangle = |(x + a) \\bmod 4\\rangle, \\quad (U_{+a})_{r,c} = \\delta_{r,\\,(c+a)\\bmod 4}',
        steps: [
          {
            stepNumber: 1,
            title: 'Construct the 4×4 Modular Increment Unitary U_{+1} (Addition mod 4)',
            formulaLatex:
              '|0\\rangle \\to |1\\rangle,\\; |1\\rangle \\to |2\\rangle,\\; |2\\rangle \\to |3\\rangle,\\; |3\\rangle \\to |(3+1)\\bmod 4\\rangle = |0\\rangle',
            explanation:
              'Because 3 + 1 = 4 ≡ 0 (mod 4), the overflow wraps around from |11⟩ (3) back to |00⟩ (0), preserving unitarity.',
            traceIds: ['d5t4-cong', 'd5t4-shift', 'd5t4-l1'],
          },
          {
            stepNumber: 2,
            title: 'Verify Modular Homomorphism U_{+a} U_{+b} = U_{+(a+b) mod 4}',
            formulaLatex:
              'U_{+2} U_{+1} |x\\rangle = |(x + 1 + 2) \\bmod 4\\rangle = |(x + 3) \\bmod 4\\rangle = U_{+3}|x\\rangle = U_{-1}|x\\rangle',
            explanation:
              'Since 3 ≡ -1 (mod 4), adding 3 modulo 4 is the exact inverse of adding 1 modulo 4!',
            traceIds: ['d5t4-cong', 'd5t4-l2'],
          },
          {
            stepNumber: 3,
            title: 'Evaluate Modular Multiplication Permutation |(3x) mod 4⟩ (Since gcd(3, 4) = 1)',
            formulaLatex:
              '3(0)\\bmod 4 = 0,\\quad 3(1)\\bmod 4 = 3,\\quad 3(2)\\bmod 4 = 6\\bmod 4 = 2,\\quad 3(3)\\bmod 4 = 9\\bmod 4 = 1',
            explanation:
              'Multiplying by 3 modulo 4 is a bijective permutation that swaps |1⟩ ↔ |3⟩ while keeping |0⟩ and |2⟩ fixed.',
            traceIds: ['d5t4-modmul', 'd5t4-l3'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Modular Addition, Modular Multiplication & QFT Shift-Theorem Verification (mod 4)',
        scenarioDescription:
          'We initialize |ψ₀⟩ = [0.2, 0.4, 0.6, 0.4 + 0.52915i] — let us use exact rational-complex unit-norm vector |ψ₀⟩ = [0.3, 0.4, 0.5, 0.5 + 0.5i]ᵀ (where 0.09 + 0.16 + 0.25 + 0.50 = 1.00) indexed by residue classes x ∈ {0, 1, 2, 3} mod 4, and evolve through 4 modular arithmetic layers: (1) Modular Increment U_{+1}, (2) Modular Stride U_{+2}, (3) Modular Multiplier U_{×3 mod 4}, and (4) Modular Inverse Shift U_{+1} restoring the cyclic order.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.3 \\\\ 0.4 \\\\ 0.5 \\\\ 0.5 + 0.5i \\end{bmatrix} \\begin{array}{l} \\leftarrow x \\equiv 0 \\pmod 4 \\\\ \\leftarrow x \\equiv 1 \\pmod 4 \\\\ \\leftarrow x \\equiv 2 \\pmod 4 \\\\ \\leftarrow x \\equiv 3 \\pmod 4 \\end{array}',
        taggedValues: [
          {
            id: 'd5t4-v1',
            symbol: 'n = 4',
            latex: 'n = 2^2 = 4, \\quad \\mathbb{Z}_4 = \\{0, 1, 2, 3\\}',
            valueDisplay: 'Modulus n = 4',
            tag: 'User-Defined',
            explanation: '2-qubit modular ring modulus n = 4.',
          },
          {
            id: 'd5t4-v2',
            symbol: 'a_1 = 1,\\; a_2 = 2,\\; m = 3',
            latex: 'a_1 = 1,\\; a_2 = 2 \\text{ (shifts)},\\quad m = 3 \\text{ (multiplier with } \\gcd(3,4)=1\\text{)}',
            valueDisplay: 'Shifts +1, +2; Multiplier ×3',
            tag: 'Constant',
            explanation: 'Modular arithmetic constants for each layer.',
          },
          {
            id: 'd5t4-v3',
            symbol: '(x + 1 + 2) \\bmod 4',
            latex: '(x + 3) \\bmod 4 \\equiv (x - 1) \\pmod 4',
            valueDisplay: 'Composite Modular Shift +3 ≡ -1 (mod 4)',
            tag: 'Formula-Defined',
            explanation: 'Net residue class shift after combining Layer 1 and Layer 2.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Modular Increment Gate U₁ = U_{+1 mod 4} (|x⟩ ↦ |(x + 1) mod 4⟩) on |ψ₀⟩',
            gateName: 'U₁ = U_{+1 mod 4}',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_{+1}|\\psi_0\\rangle, \\quad \\psi_{1,\\,(x+1)\\bmod 4} = \\psi_{0,x}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = \\psi_{0,3} = 0.5 + 0.5i \\quad (\\text{since } (3+1)\\bmod 4 = 0)',
              '\\psi_{1,1} = \\psi_{0,0} = 0.3 \\quad (\\text{since } (0+1)\\bmod 4 = 1)',
              '\\psi_{1,2} = \\psi_{0,1} = 0.4 \\quad (\\text{since } (1+1)\\bmod 4 = 2)',
              '\\psi_{1,3} = \\psi_{0,2} = 0.5 \\quad (\\text{since } (2+1)\\bmod 4 = 3)',
            ],
            arithmeticBreakdown: [
              'Cyclically shifts all 4 amplitudes downward by 1 slot, wrapping index 3 around to index 0',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.5 + 0.5i \\\\ 0.3 \\\\ 0.4 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.50 + 0.09 + 0.16 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd5t4-shift', label: '(3+1) mod 4 = 0 Wrap-Around', latex: '(3+1)\\bmod 4 = 0', role: 'intermediate' },
              { tokenId: 'd5t4-l1', label: '|ψ₁⟩ = [0.5+0.5i, 0.3, 0.4, 0.5]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Modular Stride-2 Addition Gate U₂ = U_{+2 mod 4} (|x⟩ ↦ |(x + 2) mod 4⟩) on |ψ₁⟩',
            gateName: 'U₂ = U_{+2 mod 4} = X ⊗ I₂',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_{+2}|\\psi_1\\rangle = U_{+(1+2)\\bmod 4}|\\psi_0\\rangle = U_{+3}|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = \\psi_{1,2} = 0.4 \\quad (\\text{since } (2+2)\\bmod 4 = 0)',
              '\\psi_{2,1} = \\psi_{1,3} = 0.5 \\quad (\\text{since } (3+2)\\bmod 4 = 1)',
              '\\psi_{2,2} = \\psi_{1,0} = 0.5 + 0.5i \\quad (\\text{since } (0+2)\\bmod 4 = 2)',
              '\\psi_{2,3} = \\psi_{1,1} = 0.3 \\quad (\\text{since } (1+2)\\bmod 4 = 3)',
            ],
            arithmeticBreakdown: [
              'Total shift from |ψ₀⟩ is (1 + 2) mod 4 = 3 ≡ -1 (mod 4)',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.4 \\\\ 0.5 \\\\ 0.5 + 0.5i \\\\ 0.3 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.16 + 0.25 + 0.50 + 0.09 = 1.00',
            traceTokens: [
              { tokenId: 'd5t4-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd5t4-cong', label: '1 + 2 = 3 ≡ -1 (mod 4)', latex: '3 \\equiv -1 \\pmod 4', role: 'intermediate' },
              { tokenId: 'd5t4-l2', label: '|ψ₂⟩ = [0.4, 0.5, 0.5+0.5i, 0.3]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Modular Multiplication Oracle U₃ = U_{×3 mod 4} (|x⟩ ↦ |(3x) mod 4⟩) on |ψ₂⟩',
            gateName: 'U₃ = U_{×3 mod 4} (Swaps |1⟩ ↔ |3⟩)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_{\\times 3}|\\psi_2\\rangle, \\quad \\psi_{3,\\,(3x)\\bmod 4} = \\psi_{2,x}',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\psi_{2,0} = 0.4 \\quad (3\\times 0 \\bmod 4 = 0)',
              '\\psi_{3,1} = \\psi_{2,3} = 0.3 \\quad (3\\times 3 = 9 \\equiv 1 \\pmod 4)',
              '\\psi_{3,2} = \\psi_{2,2} = 0.5 + 0.5i \\quad (3\\times 2 = 6 \\equiv 2 \\pmod 4)',
              '\\psi_{3,3} = \\psi_{2,1} = 0.5 \\quad (3\\times 1 \\bmod 4 = 3)',
            ],
            arithmeticBreakdown: [
              'Since 3² = 9 ≡ 1 (mod 4), multiplying by 3 mod 4 is an involution swapping residue classes 1 and 3',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.4 \\\\ 0.3 \\\\ 0.5 + 0.5i \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.16 + 0.09 + 0.50 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd5t4-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd5t4-modmul', label: '3×3 = 9 ≡ 1 (mod 4)', latex: '9 \\equiv 1 \\pmod 4', role: 'intermediate' },
              { tokenId: 'd5t4-l3', label: '|ψ₃⟩ = [0.4, 0.3, 0.5+0.5i, 0.5]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Modular Affine Completion U₄ = U_{+3 mod 4} on |ψ₃⟩',
            gateName: 'U₄ = U_{+3 mod 4} = U_{-1 mod 4}',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_{+3}|\\psi_3\\rangle, \\quad \\psi_{4,\\,(x+3)\\bmod 4} = \\psi_{3,x}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = \\psi_{3,1} = 0.3 \\quad ((1+3)\\bmod 4 = 0)',
              '\\psi_{4,1} = \\psi_{3,2} = 0.5 + 0.5i \\quad ((2+3)\\bmod 4 = 1)',
              '\\psi_{4,2} = \\psi_{3,3} = 0.5 \\quad ((3+3)\\bmod 4 = 2)',
              '\\psi_{4,3} = \\psi_{3,0} = 0.4 \\quad ((0+3)\\bmod 4 = 3)',
            ],
            arithmeticBreakdown: [
              'Net permutation across all 4 layers: x ↦ (3(x + 3) + 3) mod 4 = (3x + 12) mod 4 ≡ 3x (mod 4)!',
              'Verify: |ψ₄⟩ = U_{×3}|ψ₀⟩ = [ψ_{0,0}, ψ_{0,3}, ψ_{0,2}, ψ_{0,1}]ᵀ = [0.3, 0.5+0.5i, 0.5, 0.4]ᵀ!',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.3 \\\\ 0.5 + 0.5i \\\\ 0.5 \\\\ 0.4 \\end{bmatrix} = U_{\\times 3 \\bmod 4}|\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.09 + 0.50 + 0.25 + 0.16 = 1.00',
            traceTokens: [
              { tokenId: 'd5t4-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd5t4-l4', label: '3(x+3)+3 ≡ 3x (mod 4) Verified!', latex: '|\\psi_4\\rangle = U_{\\times 3}|\\psi_0\\rangle', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'U_{+3} U_{\\times 3} U_{+2} U_{+1} |x\\rangle = |(3(x+3)+3)\\bmod 4\\rangle = |(3x)\\bmod 4\\rangle',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([0.3, 0.4, 0.5, 0.5 + 0.5j], dtype=complex))

def mod_shift_matrix(shift, n=4):
    M = np.zeros((n, n), dtype=complex)
    for x in range(n):
        M[(x + shift) % n, x] = 1.0
    return M

def mod_mul_matrix(mult, n=4):
    M = np.zeros((n, n), dtype=complex)
    for x in range(n):
        M[(mult * x) % n, x] = 1.0
    return M

U1 = Operator(mod_shift_matrix(1, 4))
U2 = Operator(mod_shift_matrix(2, 4))
U3 = Operator(mod_mul_matrix(3, 4))
U4 = Operator(mod_shift_matrix(3, 4))

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print("Layer 1 (+1 mod 4):", np.round(psi1.data, 4))
print("Layer 2 (+2 mod 4):", np.round(psi2.data, 4))
print("Layer 3 (*3 mod 4):", np.round(psi3.data, 4))
print("Layer 4 (+3 mod 4 -> net 3x mod 4):", np.round(psi4.data, 4))`,
        expectedOutput: `Layer 1 (+1 mod 4): [0.5+0.5j 0.3+0.j  0.4+0.j  0.5+0.j ]
Layer 2 (+2 mod 4): [0.4+0.j  0.5+0.j  0.5+0.5j 0.3+0.j ]
Layer 3 (*3 mod 4): [0.4+0.j  0.3+0.j  0.5+0.5j 0.5+0.j ]
Layer 4 (+3 mod 4 -> net 3x mod 4): [0.3+0.j  0.5+0.5j 0.5+0.j  0.4+0.j ]`,
      },
      useCase: {
        title: 'Draper QFT Modular Adder (`DraperQFTAdder`) & Discrete Quantum Walk Shift Operators',
        libraryMapping:
          'Qiskit’s `DraperQFTAdder` and `ModularAdderGate` implement |(x + y) mod 2^n⟩ by transforming into the QFT basis where cyclic modular shifts U_{+a} become diagonal phase rotations diag(ω_N^(a·k)).',
        algorithmicRole:
          'Forms the arithmetic core of Shor’s modular exponentiation circuit and discrete-time Quantum Walks on cyclic graphs Z_N.',
        classicalAnalogy:
          'Analogous to circular ring buffers and cyclic convolution via FFT in digital signal processing.',
      },
      recap: [
        'Congruence a ≡ b (mod n) means n divides (a - b), grouping integers into n residue classes Z_n = {0, ..., n-1}.',
        'Modular addition U_{+a}|x⟩ = |(x + a) mod N⟩ is a unitary cyclic permutation matrix.',
        'Modular multiplication U_{×m}|x⟩ = |(m·x) mod N⟩ is a unitary permutation if and only if gcd(m, N) = 1.',
        'Modular identities like 3(x + 3) + 3 ≡ 3x (mod 4) hold directly as operator matrix identities.',
      ],
      visualizationConfig: {
        mode: 'reversible-modular',
        defaultTheta: 1.0,
        defaultPhi: 3.0,
        defaultRadius: 1.0,
        modBase: 3,
        modN: 4,
        caption: 'Modular Clock Ring ℤ₄ Congruence Permutations (U_{+a mod 4} & U_{×3 mod 4}) Explorer',
      },
    },
  ],
};
