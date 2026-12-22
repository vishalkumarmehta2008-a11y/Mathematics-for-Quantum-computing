import { DayModule } from '../types/syllabus';

export const day38Module: DayModule = {
  dayNumber: 38,
  phaseTitle: 'Phase 5: Calculus, Differential Equations, Fourier & Group Theory (Days 32–38)',
  dayTheme: 'Rings & Finite Fields GF(2)/GF(2^n), Binary Vector Spaces F_2^n, n-Qubit Pauli & Clifford Groups, and Phase 5 Consolidation',
  auditSummaryFromPrevDay:
    'Day 37 Audit Passed (100% Compliant): All 4 Lie-group & representation topics (U(n)/SU(n)/SO(n), SU(2) Double Cover of SO(3), Lie Algebras & Exponential Map, Group Representations & Clebsch–Gordan Irreps) verified against Page 6 of the syllabus with exact 4-layer 4×4 arithmetic, unique traceIds, complete value tags, 4 recap points, and verified Qiskit/SciPy code.',
  topics: [
    {
      id: 'd38-t1',
      dayNumber: 38,
      topicNumber: 1,
      title: 'Rings & Finite Fields (Galois Fields GF(2) and GF(2^n))',
      subtitle: 'Ring axioms, characteristic-2 arithmetic in GF(2), extension field GF(4) = F_2[x]/(x²+x+1), and reversible 2-qubit Galois multiplication/addition gates',
      definition: {
        intuition:
          'A ring equips a set with two compatible operations (addition and multiplication, linked by distributivity), and a field guarantees that every non-zero element also has a multiplicative inverse. Finite fields (Galois fields) exist exclusively for prime-power orders p^n: GF(2) = {0, 1} governs classical bits via XOR and AND, while GF(2^n) equips n-bit registers with invertible polynomial arithmetic modulo an irreducible degree-n polynomial.',
        formalLatex:
          '\\text{GF}(2) = (\\{0,1\\}, \\oplus, \\cdot), \\qquad \\text{GF}(2^2) \\cong \\mathbb{F}_2[x]/(x^2 + x + 1) = \\{0, 1, \\alpha, \\alpha + 1\\}, \\qquad \\alpha^2 = \\alpha + 1,\\; \\alpha^3 = 1',
        keyTerms: [
          {
            term: 'Galois Field GF(2) (Characteristic 2)',
            traceId: 'd38-t1-gf2',
            description: 'The 2-element field {0, 1} where addition is XOR (1 + 1 = 0, so every element is its own additive inverse) and multiplication is AND.'
          },
          {
            term: 'Irreducible Polynomial Extension GF(2^n)',
            traceId: 'd38-t1-gf2n',
            description: 'Constructs a 2^n-element field using polynomials over GF(2) reduced modulo an irreducible polynomial (for n = 2: x² + x + 1, giving GF(4)).'
          },
          {
            term: 'Multiplicative Group GF(2^n)* ≅ Z_{2^n−1}',
            traceId: 'd38-t1-mult',
            description: 'Non-zero elements form a cyclic group of order 2^n − 1; in GF(4)*, multiplication by α cycles 1 → α → α+1 → 1 with inverse α⁻¹ = α + 1.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Galois fields GF(2^n) underpin non-binary stabilizer codes (GF(4) additive codes mapping {I, X, Z, Y} ↔ {0, 1, α, α+1}!), quantum Reed–Solomon / BCH error-correcting codes, mutually unbiased bases in prime-power dimensions, and reversible quantum arithmetic circuits for elliptic-curve discrete logarithms (quantum cryptanalysis of AES & ECC).',
        quantumDomains: [
          'GF(4) Additive Quantum Stabilizer Codes ({I, X, Z, Y} ↔ GF(4))',
          'Quantum BCH & Reed–Solomon Error-Correcting Codes',
          'Reversible Quantum GF(2^n) Multipliers for AES / ECC Oracles',
          'Prime-Power Mutually Unbiased Bases (MUBs)'
        ],
        coreIdentityLatex:
          'M_\\alpha = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}, \\qquad A_\\alpha = X\\otimes I_2, \\qquad A_1\\,M_{\\alpha^{-1}}\\,A_\\alpha\\,M_\\alpha = I_4'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\alpha^{-1}(\\alpha x \\oplus \\alpha) \\oplus 1 = (x \\oplus 1) \\oplus 1 = x \\pmod{x^2+x+1,\\; 2}',
        steps: [
          {
            stepNumber: 1,
            title: 'Build the GF(4) Multiplication Table Modulo x² + x + 1',
            formulaLatex:
              '00 \\leftrightarrow 0, \\quad 01 \\leftrightarrow 1, \\quad 10 \\leftrightarrow \\alpha, \\quad 11 \\leftrightarrow \\alpha+1 \\implies \\alpha\\cdot 1=\\alpha,\\; \\alpha\\cdot\\alpha = \\alpha+1,\\; \\alpha(\\alpha+1)=1',
            explanation:
              'Because x² + x + 1 has no roots in GF(2), every non-zero element has a unique inverse and multiplication by α is a bijective permutation.',
            traceIds: ['d38-t1-gf2n', 'd38-t1-mult']
          },
          {
            stepNumber: 2,
            title: 'Realize GF(4) Addition A_c and Multiplication M_α as 4×4 Unitary Gates',
            formulaLatex:
              'M_\\alpha|x\\rangle = |\\alpha x\\rangle, \\qquad A_\\alpha|x\\rangle = |x \\oplus 10\\rangle = (X\\otimes I_2)|x\\rangle, \\qquad A_1|x\\rangle = |x \\oplus 01\\rangle = (I_2\\otimes X)|x\\rangle',
            explanation:
              'Bijections on GF(4) automatically define exact 4×4 permutation unitaries on 2 qubits.',
            traceIds: ['d38-t1-gf2', 'd38-t1-mult']
          },
          {
            stepNumber: 3,
            title: 'Verify Field Distributivity and Characteristic-2 Cancellation',
            formulaLatex:
              'M_{\\alpha^{-1}} A_\\alpha M_\\alpha |x\\rangle = |\\alpha^{-1}(\\alpha x \\oplus \\alpha)\\rangle = |x \\oplus 1\\rangle \\xrightarrow{A_1} |x \\oplus 1 \\oplus 1\\rangle = |x\\rangle',
            explanation:
              'Distributivity factors out α⁻¹, and characteristic-2 cancellation (1 ⊕ 1 = 0) restores exact |x⟩.',
            traceIds: ['d38-t1-gf2', 'd38-t1-gf2n']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Gate Reversible GF(4) Field-Axiom Circuit (A₁ M_{α⁻¹} A_α M_α = I_4) on Complex 2-Qubit State |ψ₀⟩',
        scenarioDescription:
          'Identifying 2-qubit basis states {|00⟩, |01⟩, |10⟩, |11⟩} with the four Galois field elements {0, 1, α, α+1} of GF(2²) = F_2[x]/(x²+x+1), we start from a unique complex state |ψ₀⟩ = [0.2, 0.4, 0.4i, 0.8i]ᵀ and step through four reversible GF(4) gates—multiply by α (Layer 1), add α via XOR (Layer 2), multiply by α⁻¹ = α+1 (Layer 3), and add 1 via XOR (Layer 4)—verifying distributivity and characteristic-2 exact recovery.',
        initialStateLatex:
          '|\\psi_0\\rangle = [0.2,\\; 0.4,\\; 0.4i,\\; 0.8i]^T, \\qquad \\||\\psi_0\\rangle\\|^2 = 0.04 + 0.16 + 0.16 + 0.64 = 1.0000',
        taggedValues: [
          {
            id: 'd38-t1-val-psi0',
            symbol: '|ψ₀⟩',
            latex: '|\\psi_0\\rangle = 0.2|0\\rangle + 0.4|1\\rangle + 0.4i|\\alpha\\rangle + 0.8i|\\alpha+1\\rangle',
            valueDisplay: '[0.2, 0.4, 0.4i, 0.8i]ᵀ',
            tag: 'User-Defined',
            explanation: 'Distinct complex amplitudes assigned to each of the 4 elements of GF(4).'
          },
          {
            id: 'd38-t1-val-poly',
            symbol: 'p(x) = x² + x + 1',
            latex: '\\alpha^2 = \\alpha + 1, \\qquad \\alpha^{-1} = \\alpha^2 = \\alpha + 1, \\qquad 1 \\oplus 1 = 0',
            valueDisplay: 'Irreducible modulus of GF(4)',
            tag: 'Constant',
            explanation: 'Unique degree-2 irreducible polynomial over GF(2) defining multiplication in GF(4).'
          },
          {
            id: 'd38-t1-val-comp',
            symbol: 'A₁ M_{α⁻¹} A_α M_α',
            latex: '|\\psi_3\\rangle = [0.4,\\; 0.2,\\; 0.8i,\\; 0.4i]^T = A_1|\\psi_0\\rangle, \\qquad |\\psi_4\\rangle = |\\psi_0\\rangle',
            valueDisplay: 'Distributive law verified identically',
            tag: 'Formula-Defined',
            explanation: 'Layer 3 matches |x ⊕ 1⟩ and Layer 4 restores exact |ψ₀⟩ via characteristic 2.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — GF(4) Multiplication by Primitive Element α: M_α|x⟩ = |α·x⟩',
            gateName: 'M_α (GF(4) × α)',
            matrixLatex:
              'M_\\alpha = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = M_\\alpha|\\psi_0\\rangle = [c_0,\\; c_3,\\; c_1,\\; c_2]^T',
            substitutionStepsLatex: [
              '0\\mapsto 0\\;(0.2), \\quad 1\\mapsto\\alpha\\;(0.4), \\quad \\alpha\\mapsto\\alpha+1\\;(0.4i), \\quad \\alpha+1\\mapsto 1\\;(0.8i)',
              '|\\psi_1\\rangle = [0.2,\\; 0.8i,\\; 0.4,\\; 0.4i]^T'
            ],
            arithmeticBreakdown: [
              'Cycles the 3 non-zero field elements 1 → α → α+1 → 1 while leaving the additive identity 0 fixed.',
              'Norm check: 0.04 + 0.64 + 0.16 + 0.16 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.2,\\; 0.8i,\\; 0.4,\\; 0.4i]^T',
            probabilityVerificationLatex:
              '0.04 + 0.64 + 0.16 + 0.16 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t1-mult', label: 'Multiply by α in GF(4)', latex: '|x\\rangle \\mapsto |\\alpha x\\rangle', role: 'operator' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — GF(4) Addition by α: A_α = X ⊗ I₂ (|y⟩ ↦ |y ⊕ α⟩)',
            gateName: 'A_α = X ⊗ I₂ (+ α)',
            matrixLatex:
              'A_\\alpha = X \\otimes I_2 = \\begin{pmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = A_\\alpha|\\psi_1\\rangle = \\sum c_x|\\alpha x \\oplus \\alpha\\rangle',
            substitutionStepsLatex: [
              '0 \\oplus \\alpha = \\alpha, \\quad 1 \\oplus \\alpha = \\alpha+1, \\quad \\alpha \\oplus \\alpha = 0, \\quad (\\alpha+1)\\oplus\\alpha = 1',
              '|\\psi_2\\rangle = [0.4,\\; 0.4i,\\; 0.2,\\; 0.8i]^T'
            ],
            arithmeticBreakdown: [
              'XORing with α = (10)₂ flips the high polynomial coefficient bit across all 4 field elements.',
              'Norm check: 0.16 + 0.16 + 0.04 + 0.64 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.4,\\; 0.4i,\\; 0.2,\\; 0.8i]^T',
            probabilityVerificationLatex:
              '0.16 + 0.16 + 0.04 + 0.64 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t1-gf2', label: 'XOR Add α in GF(4)', latex: '|\\alpha x \\oplus \\alpha\\rangle', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — GF(4) Multiplication by Inverse α⁻¹ = α + 1: M_{α⁻¹} = M_αᵀ',
            gateName: 'M_{α⁻¹} (GF(4) × (α+1))',
            matrixLatex:
              'M_{\\alpha^{-1}} = M_\\alpha^T = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = M_{\\alpha^{-1}}|\\psi_2\\rangle = \\sum c_x|\\alpha^{-1}(\\alpha x \\oplus \\alpha)\\rangle = \\sum c_x|x \\oplus 1\\rangle',
            substitutionStepsLatex: [
              'b_0 = 0.4, \\qquad b_1 = 0.2, \\qquad b_2 = 0.8i, \\qquad b_3 = 0.4i',
              '|\\psi_3\\rangle = [0.4,\\; 0.2,\\; 0.8i,\\; 0.4i]^T = (I_2\\otimes X)|\\psi_0\\rangle'
            ],
            arithmeticBreakdown: [
              'Compares directly with |ψ₀⟩ = [0.2, 0.4, 0.4i, 0.8i]ᵀ: indices (0↔1) and (2↔3) are swapped, proving distributivity α⁻¹(αx ⊕ α) = x ⊕ 1!',
              'Norm check: 0.16 + 0.04 + 0.64 + 0.16 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.4,\\; 0.2,\\; 0.8i,\\; 0.4i]^T',
            probabilityVerificationLatex:
              '0.16 + 0.04 + 0.64 + 0.16 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t1-gf2n', label: 'Distributive Identity', latex: '\\alpha^{-1}(\\alpha x+\\alpha)=x+1', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — GF(4) Addition by 1: A₁ = I₂ ⊗ X (Characteristic-2 Exact Recovery)',
            gateName: 'A₁ = I₂ ⊗ X (+ 1)',
            matrixLatex:
              'A_1 = I_2 \\otimes X = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = A_1|\\psi_3\\rangle = \\sum c_x|x \\oplus 1 \\oplus 1\\rangle = |\\psi_0\\rangle',
            substitutionStepsLatex: [
              'd_0 = 0.2, \\qquad d_1 = 0.4, \\qquad d_2 = 0.4i, \\qquad d_3 = 0.8i'
            ],
            arithmeticBreakdown: [
              'Because 1 ⊕ 1 = 0 in characteristic 2, Layer 4 recovers the exact initial complex state |ψ₀⟩ = [0.2, 0.4, 0.4i, 0.8i]ᵀ.',
              'Norm check: 0.04 + 0.16 + 0.16 + 0.64 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.2,\\; 0.4,\\; 0.4i,\\; 0.8i]^T = |\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.04 + 0.16 + 0.16 + 0.64 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t1-gf2', label: 'Char-2 Closure 1⊕1=0', latex: '|\\psi_4\\rangle = |\\psi_0\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\text{GF}(4) = \\mathbb{F}_2[x]/(x^2+x+1): \\qquad A_1 M_{\\alpha^{-1}} A_\\alpha M_\\alpha |\\psi_0\\rangle = |\\psi_0\\rangle'
      },
      pythonImplementation: {
        library: 'NumPy + Qiskit Quantum Info (GF(4) Reversible Arithmetic Gates)',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)

M_alpha = np.array([[1,0,0,0],[0,0,0,1],[0,1,0,0],[0,0,1,0]], dtype=complex)
A_alpha = np.kron(X, I2)
M_inv = M_alpha.T
A_one = np.kron(I2, X)

print("Order of M_alpha is 3:", np.allclose(np.linalg.matrix_power(M_alpha, 3), np.eye(4)))
print("Distributive identity A1 @ M_inv @ A_alpha @ M_alpha == I4:",
      np.allclose(A_one @ M_inv @ A_alpha @ M_alpha, np.eye(4)))

psi = Statevector([0.2, 0.4, 0.4j, 0.8j])
for idx, (name, M) in enumerate([("M_alpha", M_alpha), ("A_alpha", A_alpha), ("M_inv", M_inv), ("A_1", A_one)], 1):
    psi = psi.evolve(Operator(M))
    print(f"Layer {idx} ({name:7s}):", np.round(psi.data, 4))`,
        expectedOutput: `Order of M_alpha is 3: True
Distributive identity A1 @ M_inv @ A_alpha @ M_alpha == I4: True
Layer 1 (M_alpha): [0.2+0.j  0. +0.8j 0.4+0.j  0. +0.4j]
Layer 2 (A_alpha): [0.4+0.j  0. +0.4j 0.2+0.j  0. +0.8j]
Layer 3 (M_inv  ): [0.4+0.j  0.2+0.j  0. +0.8j 0. +0.4j]
Layer 4 (A_1    ): [0.2+0.j  0.4+0.j  0. +0.4j 0. +0.8j]`
      },
      useCase: {
        title: 'GF(4) Additive Quantum Error-Correcting Codes & Quantum AES Oracles',
        libraryMapping: 'qiskit.circuit.QuantumCircuit (XOR/CNOT multipliers) & Galois Field Codes',
        algorithmicRole:
          'Calderbank–Rains–Shor–Sloane showed that any self-orthogonal additive code over GF(4) immediately yields an n-qubit quantum error-correcting code (such as the optimal [[5,1,3]] five-qubit code).',
        classicalAnalogy:
          'AES-128 MixColumns byte encryption and QR-code Reed–Solomon error correction operating inside GF(2⁸).'
      },
      recap: [
        'A finite field GF(p^n) supports exact addition, subtraction, multiplication, and non-zero division without rounding.',
        'GF(2) = {0, 1} uses XOR for addition (characteristic 2: 1 ⊕ 1 = 0) and AND for multiplication.',
        'GF(4) = F_2[x]/(x² + x + 1) equips 2-qubit basis states with cyclic non-zero multiplication M_α of order 3.',
        'Reversible GF(2^n) gates obey exact distributive laws and underpin quantum codes and cryptographic oracles.'
      ],
      visualizationConfig: {
        mode: 'reversible-modular',
        defaultTheta: Math.PI / 2,
        defaultPhi: (2 * Math.PI) / 3,
        defaultRadius: 1,
        modBase: 2,
        modN: 7,
        caption: 'Cyclic order-3 multiplication M_α on GF(4)* = {1, α, α+1} paired with characteristic-2 XOR translations.'
      }
    },
    {
      id: 'd38-t2',
      dayNumber: 38,
      topicNumber: 2,
      title: 'Vector Spaces over the Binary Field F_2^n',
      subtitle: 'n-bit vector space F_2^n, invertible CNOT matrices GL(n, F_2), symplectic inner product for Pauli commutation, and Walsh–Hadamard duality (−1)^{u·v}',
      definition: {
        intuition:
          'Every n-qubit computational basis label |x₁ x₂ ... x_n⟩ is a vector in the n-dimensional binary vector space F_2^n over the field GF(2). All CNOT-only quantum circuits are literally invertible binary matrices M ∈ GL(n, F_2) acting via |v⟩ ↦ |Mv mod 2⟩, while the binary dot product u·v = ∑ u_j v_j mod 2 governs both the Walsh–Hadamard transform H^{⊗n} and Pauli commutation.',
        formalLatex:
          '\\mathbb{F}_2^n = \\{0,1\\}^n, \\qquad |v\\rangle \\xrightarrow{\\text{CNOT circuit}} |M v \\bmod 2\\rangle \\;(M\\in GL(n,\\mathbb{F}_2)), \\qquad H^{\\otimes n}|v\\rangle = \\frac{1}{\\sqrt{2^n}}\\sum_{u\\in\\mathbb{F}_2^n}(-1)^{u\\cdot v}|u\\rangle',
        keyTerms: [
          {
            term: 'Binary Linear Group GL(n, F_2) ↔ CNOT Circuits',
            traceId: 'd38-t2-gln',
            description: 'Every invertible n×n binary matrix factors into elementary row-addition operations—which are literally CNOT gates (e.g., 3 CNOTs synthesize SWAP!).'
          },
          {
            term: 'Binary Dot Product u·v mod 2',
            traceId: 'd38-t2-dot',
            description: 'Inner product over F_2 driving Simon’s algorithm, Bernstein–Vazirani, and the Walsh–Hadamard sign matrix (−1)^{u·v}.'
          },
          {
            term: 'Symplectic Binary Representation of Paulis',
            traceId: 'd38-t2-symp',
            description: 'Maps each n-qubit Pauli to a 2n-bit vector (a|b) ∈ F_2^{2n}; two Paulis commute iff their symplectic inner product a·b′ ⊕ b·a′ = 0 mod 2.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Binary linear algebra over F_2^n is the compiler engine of quantum computing: Gaussian elimination over F_2 optimizes CNOT circuits, checks linear independence of stabilizer generators, finds logical operators in CSS error-correcting codes (kernel/orthogonal complement in F_2^n), and solves Simon’s exponential-speedup hidden-shift problem.',
        quantumDomains: [
          'CNOT Circuit Synthesis & Optimization via GL(n, F_2) Gaussian Elimination',
          'Symplectic Check Matrices H_X, H_Z ∈ F_2^{m×n} for CSS Codes',
          'Simon’s Algorithm & Linear Systems over F_2^n',
          'Walsh–Hadamard Transform H^{⊗n} as Fourier Transform on F_2^n'
        ],
        coreIdentityLatex:
          'M_1 = \\begin{pmatrix}1 & 0\\\\1 & 1\\end{pmatrix}, \\; M_2 = \\begin{pmatrix}1 & 1\\\\0 & 1\\end{pmatrix} \\implies M_1 M_2 M_1 = \\begin{pmatrix}0 & 1\\\\1 & 0\\end{pmatrix} \\pmod 2 \\iff \\text{CNOT}_{1\\to 0}\\text{CNOT}_{0\\to 1}\\text{CNOT}_{1\\to 0} = \\text{SWAP}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\text{SWAP} = \\text{CNOT}_{1\\to 0}\\,\\text{CNOT}_{0\\to 1}\\,\\text{CNOT}_{1\\to 0}, \\qquad (H\\otimes H)_{u,v} = \\frac{1}{2}(-1)^{u_1 v_1 \\oplus u_0 v_0}',
        steps: [
          {
            stepNumber: 1,
            title: 'Translate Elementary CNOT Gates into 2×2 Matrices in GL(2, F_2)',
            formulaLatex:
              '\\text{CNOT}_{1\\to 0}: \\begin{pmatrix}x_1\\\\x_0\\end{pmatrix} \\mapsto \\begin{pmatrix}1 & 0\\\\1 & 1\\end{pmatrix}\\begin{pmatrix}x_1\\\\x_0\\end{pmatrix}, \\qquad \\text{CNOT}_{0\\to 1}: \\begin{pmatrix}x_1\\\\x_0\\end{pmatrix} \\mapsto \\begin{pmatrix}1 & 1\\\\0 & 1\\end{pmatrix}\\begin{pmatrix}x_1\\\\x_0\\end{pmatrix}',
            explanation:
              'Each CNOT adds one coordinate to another modulo 2, corresponding to an elementary shear matrix with determinant 1 in F_2.',
            traceIds: ['d38-t2-gln']
          },
          {
            stepNumber: 2,
            title: 'Multiply Binary Matrices Modulo 2 to Prove the 3-CNOT SWAP Identity',
            formulaLatex:
              'M_1 M_2 M_1 = \\begin{pmatrix}1 & 0\\\\1 & 1\\end{pmatrix}\\begin{pmatrix}0 & 1\\\\1 & 1\\end{pmatrix} = \\begin{pmatrix}0 & 1\\\\1 & 2\\end{pmatrix} \\equiv \\begin{pmatrix}0 & 1\\\\1 & 0\\end{pmatrix} \\pmod 2',
            explanation:
              'Because 1 + 1 = 0 in F_2, three alternating CNOT shears collapse identically to the bit-swap permutation matrix!',
            traceIds: ['d38-t2-gln']
          },
          {
            stepNumber: 3,
            title: 'Apply Walsh–Hadamard Fourier Transform on F_2^2 Using Binary Dot Product u·v',
            formulaLatex:
              '(H\\otimes H)|v\\rangle = \\frac{1}{2}\\sum_{u\\in\\mathbb{F}_2^2}(-1)^{u\\cdot v}|u\\rangle',
            explanation:
              'Characters χ_u(v) = (−1)^{u·v} form the complete orthonormal Fourier dual basis of the binary vector space F_2^2.',
            traceIds: ['d38-t2-dot', 'd38-t2-symp']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer GL(2, F_2) 3-CNOT SWAP Proof + Walsh–Hadamard Transform on F_2^2 State |ψ₀⟩ = [0.7, 0.1, 0.5, −0.5]ᵀ',
        scenarioDescription:
          'Starting from a unique normalized 2-qubit state |ψ₀⟩ = [0.7, 0.1, 0.5, −0.5]ᵀ indexed by binary vectors v ∈ F_2^2 = {00, 01, 10, 11}, we apply the three elementary GL(2, F_2) CNOT matrices M₁ (Layer 1), M₂ (Layer 2), and M₁ (Layer 3) to watch exact SWAP emerge from mod-2 linear algebra, followed by the F_2^2 Walsh–Hadamard transform H⊗H (Layer 4) yielding crisp 1-decimal amplitudes [0.4, 0.4, 0.8, −0.2]ᵀ.',
        initialStateLatex:
          '|\\psi_0\\rangle = [0.7,\\; 0.1,\\; 0.5,\\; -0.5]^T, \\qquad \\||\\psi_0\\rangle\\|^2 = 0.49 + 0.01 + 0.25 + 0.25 = 1.0000',
        taggedValues: [
          {
            id: 'd38-t2-val-psi0',
            symbol: '|ψ₀⟩',
            latex: '|\\psi_0\\rangle = 0.7|00\\rangle + 0.1|01\\rangle + 0.5|10\\rangle - 0.5|11\\rangle',
            valueDisplay: '[0.7, 0.1, 0.5, −0.5]ᵀ',
            tag: 'User-Defined',
            explanation: 'Four distinct basis amplitudes over F_2^2 whose Walsh–Hadamard sums yield exact single-decimal entries.'
          },
          {
            id: 'd38-t2-val-m12',
            symbol: 'M₁, M₂ ∈ GL(2, F_2)',
            latex: 'M_1 = \\begin{pmatrix}1 & 0\\\\1 & 1\\end{pmatrix}, \\quad M_2 = \\begin{pmatrix}1 & 1\\\\0 & 1\\end{pmatrix}, \\quad |GL(2,\\mathbb{F}_2)| = 6',
            valueDisplay: 'Binary CNOT shear generators',
            tag: 'Constant',
            explanation: 'Invertible 2×2 matrices over GF(2) generating all linear reversible 2-qubit CNOT circuits.'
          },
          {
            id: 'd38-t2-val-wh',
            symbol: 'SWAP|ψ₀⟩ & H⊗²SWAP|ψ₀⟩',
            latex: '|\\psi_3\\rangle = [0.7,\\; 0.5,\\; 0.1,\\; -0.5]^T, \\qquad |\\psi_4\\rangle = [0.4,\\; 0.4,\\; 0.8,\\; -0.2]^T',
            valueDisplay: 'Exact SWAP + exact Walsh–Hadamard',
            tag: 'Formula-Defined',
            explanation: 'Layer 3 confirms 3-CNOT = SWAP; Layer 4 evaluates exact F_2^2 binary inner-product spectrum.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — CNOT_{1→0} (Binary Matrix M₁: |x₁, x₀⟩ ↦ |x₁, x₀ ⊕ x₁⟩)',
            gateName: 'CNOT_{1→0} (M₁ ∈ GL(2,F_2))',
            matrixLatex:
              'U_1 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = \\text{CNOT}_{1\\to 0}|\\psi_0\\rangle, \\qquad M_1\\begin{pmatrix}1\\\\0\\end{pmatrix} = \\begin{pmatrix}1\\\\1\\end{pmatrix} \\pmod 2',
            substitutionStepsLatex: [
              '|10\\rangle \\leftrightarrow |11\\rangle \\implies |\\psi_1\\rangle = [0.7,\\; 0.1,\\; -0.5,\\; 0.5]^T'
            ],
            arithmeticBreakdown: [
              'Binary shear M₁ fixes 00, 01 and swaps 10 ↔ 11.',
              'Norm check: 0.49 + 0.01 + 0.25 + 0.25 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.7,\\; 0.1,\\; -0.5,\\; 0.5]^T',
            probabilityVerificationLatex:
              '0.49 + 0.01 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t2-gln', label: 'Binary Shear M₁', latex: 'x_0 \\leftarrow x_0 \\oplus x_1', role: 'operator' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — CNOT_{0→1} (Binary Matrix M₂: |x₁, x₀⟩ ↦ |x₁ ⊕ x₀, x₀⟩)',
            gateName: 'CNOT_{0→1} (M₂ ∈ GL(2,F_2))',
            matrixLatex:
              'U_2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = \\text{CNOT}_{0\\to 1}|\\psi_1\\rangle, \\qquad M_2 M_1 = \\begin{pmatrix}0 & 1\\\\1 & 1\\end{pmatrix} \\pmod 2',
            substitutionStepsLatex: [
              '|01\\rangle \\leftrightarrow |11\\rangle \\implies |\\psi_2\\rangle = [0.7,\\; 0.5,\\; -0.5,\\; 0.1]^T'
            ],
            arithmeticBreakdown: [
              'Binary shear M₂ swaps |01⟩ (0.1) and |11⟩ (0.5); composite binary map M₂M₁ is now a 3-cycle on F_2^2 \\ {00}.',
              'Norm check: 0.49 + 0.25 + 0.25 + 0.01 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.7,\\; 0.5,\\; -0.5,\\; 0.1]^T',
            probabilityVerificationLatex:
              '0.49 + 0.25 + 0.25 + 0.01 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t2-gln', label: 'Binary Product M₂M₁', latex: 'x_1 \\leftarrow x_1 \\oplus x_0', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — CNOT_{1→0} Completing M₁ M₂ M₁ = SWAP over F_2^2',
            gateName: 'CNOT_{1→0} (Total: SWAP)',
            matrixLatex:
              'U_3 U_2 U_1 = \\text{SWAP} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = \\text{CNOT}_{1\\to 0}|\\psi_2\\rangle = \\text{SWAP}|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '|10\\rangle \\leftrightarrow |11\\rangle \\implies |\\psi_3\\rangle = [0.7,\\; 0.5,\\; 0.1,\\; -0.5]^T'
            ],
            arithmeticBreakdown: [
              'Comparing with |ψ₀⟩ = [0.7, 0.1, 0.5, −0.5]ᵀ confirms exact bit-swap of |01⟩ and |10⟩ using only F_2 CNOT gates!',
              'Norm check: 0.49 + 0.25 + 0.01 + 0.25 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.7,\\; 0.5,\\; 0.1,\\; -0.5]^T = \\text{SWAP}|\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.49 + 0.25 + 0.01 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t2-gln', label: 'M₁M₂M₁ = SWAP (mod 2)', latex: '\\text{SWAP}|\\psi_0\\rangle', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Walsh–Hadamard Transform H ⊗ H Using Binary Dot Product (−1)^{u·v}',
            gateName: 'H ⊗ H (F_2^2 Dual)',
            matrixLatex:
              'H \\otimes H = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              'y_u = \\frac{1}{2}\\sum_{v\\in\\mathbb{F}_2^2}(-1)^{u\\cdot v} c_v',
            substitutionStepsLatex: [
              'y_{00} = \\frac{1}{2}(0.7 + 0.5 + 0.1 - 0.5) = 0.4, \\qquad y_{01} = \\frac{1}{2}(0.7 - 0.5 + 0.1 + 0.5) = 0.4',
              'y_{10} = \\frac{1}{2}(0.7 + 0.5 - 0.1 + 0.5) = 0.8, \\qquad y_{11} = \\frac{1}{2}(0.7 - 0.5 - 0.1 - 0.5) = -0.2'
            ],
            arithmeticBreakdown: [
              'Each sign entry equals (−1)^{u₁v₁ ⊕ u₀v₀} from the F_2^2 inner product, concentrating 64% probability onto |10⟩.',
              'Norm check: 0.16 + 0.16 + 0.64 + 0.04 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.4,\\; 0.4,\\; 0.8,\\; -0.2]^T',
            probabilityVerificationLatex:
              '0.16 + 0.16 + 0.64 + 0.04 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t2-dot', label: 'Walsh–Hadamard (−1)^{u·v}', latex: 'H^{\\otimes 2}|\\psi_3\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'M_1 M_2 M_1 \\equiv \\text{SWAP} \\pmod 2 \\implies (H\\otimes H)(\\text{CNOT}_{1\\to 0}\\text{CNOT}_{0\\to 1}\\text{CNOT}_{1\\to 0})|\\psi_0\\rangle = [0.4,\\; 0.4,\\; 0.8,\\; -0.2]^T'
      },
      pythonImplementation: {
        library: 'Qiskit QuantumCircuit + NumPy (F_2^2 Binary Linear Algebra)',
        code: `import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector, Operator

M1 = np.array([[1, 0], [1, 1]])
M2 = np.array([[1, 1], [0, 1]])
print("Binary F_2 matrix product M1@M2@M1 mod 2:\\n", (M1 @ M2 @ M1) % 2)

qc1 = QuantumCircuit(2); qc1.cx(1, 0)
qc2 = QuantumCircuit(2); qc2.cx(0, 1)
qc3 = QuantumCircuit(2); qc3.cx(1, 0)
qc4 = QuantumCircuit(2); qc4.h([0, 1])

psi = Statevector([0.7, 0.1, 0.5, -0.5])
for k, qc in enumerate([qc1, qc2, qc3, qc4], 1):
    psi = psi.evolve(Operator(qc))
    print(f"Layer {k}:", np.round(psi.data, 4))`,
        expectedOutput: `Binary F_2 matrix product M1@M2@M1 mod 2:
 [[0 1]
 [1 0]]
Layer 1: [ 0.7+0.j  0.1+0.j -0.5+0.j  0.5+0.j]
Layer 2: [ 0.7+0.j  0.5+0.j -0.5+0.j  0.1+0.j]
Layer 3: [ 0.7+0.j  0.5+0.j  0.1+0.j -0.5+0.j]
Layer 4: [ 0.4+0.j  0.4+0.j  0.8+0.j -0.2+0.j]`
      },
      useCase: {
        title: 'CNOT Network Synthesis (Patel–Markov–Hayes) & Stabilizer Parity-Check Matrices',
        libraryMapping: 'qiskit.synthesis.synth_cnot_count_full_pmh & qiskit.quantum_info.Clifford',
        algorithmicRole:
          'Qiskit’s CNOT synthesizer represents any linear reversible circuit as an n×n binary matrix in GL(n, F_2) and applies block Gaussian elimination to minimize 2-qubit gate depth.',
        classicalAnalogy:
          'XOR checksum parity-check matrices H ∈ F_2^{m×n} used in Ethernet CRC, RAID-6, and LDPC Wi-Fi/5G error correction.'
      },
      recap: [
        'Computational basis labels of n qubits form the n-dimensional binary vector space F_2^n.',
        'Every CNOT-only circuit acts as an invertible binary matrix M ∈ GL(n, F_2), proving 3 CNOTs = SWAP via M₁M₂M₁ ≡ SWAP (mod 2).',
        'The binary dot product u·v mod 2 defines the Walsh–Hadamard transform H^{⊗n} over F_2^n.',
        'Symplectic inner products over F_2^{2n} determine whether any two n-qubit Pauli operators commute or anti-commute.'
      ],
      visualizationConfig: {
        mode: 'reversible-modular',
        defaultTheta: Math.PI / 2,
        defaultPhi: 0,
        defaultRadius: 1,
        modBase: 2,
        modN: 5,
        caption: 'Binary linear transformations in GL(2, F_2) synthesizing SWAP from 3 CNOTs followed by Walsh–Hadamard duality.'
      }
    },
    {
      id: 'd38-t3',
      dayNumber: 38,
      topicNumber: 3,
      title: 'The n-Qubit Pauli Group & the Clifford Group',
      subtitle: 'Pauli group P_n of order 4^{n+1}, Clifford normalizer C_n = ⟨H, S, CNOT⟩, Heisenberg stabilizer conjugation C P C†, and the Gottesman–Knill theorem',
      definition: {
        intuition:
          'The n-qubit Pauli group P_n contains all n-fold tensor products of {I, X, Y, Z} with phases {±1, ±i} (4^{n+1} elements). The Clifford group C_n consists of every unitary gate that maps Paulis back into Paulis under conjugation C P C† ∈ P_n. Generated exclusively by {H, S, CNOT}, Clifford circuits create maximal entanglement (Bell/GHZ states) yet remain efficiently simulable on classical computers by tracking only n Pauli stabilizers!',
        formalLatex:
          '\\mathcal{P}_n = \\{\\pm 1, \\pm i\\}\\times\\{I, X, Y, Z\\}^{\\otimes n} \\;(|\\mathcal{P}_n|=4^{n+1}), \\qquad \\mathcal{C}_n = \\{C\\in U(2^n) : C\\mathcal{P}_n C^\\dagger = \\mathcal{P}_n\\} = \\langle H, S, \\text{CNOT}\\rangle',
        keyTerms: [
          {
            term: 'n-Qubit Pauli Group P_n',
            traceId: 'd38-t3-pauli',
            description: 'Non-Abelian finite group of order 4^{n+1} (|P_2| = 64) where every pair of elements either commutes or anti-commutes.'
          },
          {
            term: 'Clifford Group Normalizer C_n = ⟨H, S, CNOT⟩',
            traceId: 'd38-t3-clifford',
            description: 'Finite group (modulo global phase) normalizing P_n: H swaps X↔Z, S maps X↦Y while fixing Z, and CNOT propagates X forward and Z backward.'
          },
          {
            term: 'Gottesman–Knill Theorem & Non-Clifford Magic (T Gate)',
            traceId: 'd38-t3-gk',
            description: 'Clifford circuits are classically simulable in polynomial time via stabilizer tableaus; adding a non-Clifford T gate (T X T† = (X+Y)/√2 ∉ P_1) achieves universality.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'The Pauli–Clifford hierarchy is the operational core of fault-tolerant quantum computing: Clifford gates are implemented transversally or via lattice surgery with low overhead, Randomized Benchmarking measures average hardware fidelity by sampling C_n, and expensive "magic state distillation" is reserved exclusively for non-Clifford T gates.',
        quantumDomains: [
          'Gottesman–Knill Stabilizer Tableau Classical Simulation',
          'Randomized Benchmarking (Sampling the Clifford Group C_n)',
          'Fault-Tolerant Clifford + T Universal Gate Architecture',
          'Heisenberg-Picture Error Propagation Through CNOT/H/S'
        ],
        coreIdentityLatex:
          'HXH = Z, \\quad HZH = X, \\quad SXS^\\dagger = Y, \\quad SZS^\\dagger = Z, \\quad \\text{CNOT}(X\\otimes I)\\text{CNOT} = X\\otimes X, \\quad \\text{CNOT}(I\\otimes Z)\\text{CNOT} = Z\\otimes Z'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '|\\psi_{k}\\rangle = C_k|\\psi_{k-1}\\rangle \\iff g_j^{(k)} = C_k\\,g_j^{(k-1)}\\,C_k^\\dagger, \\qquad g_j^{(k)}|\\psi_k\\rangle = +|\\psi_k\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Initialize Stabilizer Generators of Computational State |01⟩',
            formulaLatex:
              '\\mathcal{S}_0 = \\langle +Z\\otimes I,\\; -I\\otimes Z\\rangle \\implies (Z\\otimes I)|01\\rangle = +|01\\rangle, \\quad (-I\\otimes Z)|01\\rangle = +|01\\rangle',
            explanation:
              'Just 2 commuting Pauli strings uniquely pin down the 4-component statevector |01⟩ without storing complex amplitudes.',
            traceIds: ['d38-t3-pauli']
          },
          {
            stepNumber: 2,
            title: 'Propagate Stabilizers Through H⊗I, CNOT, S⊗I, and I⊗H by Conjugation',
            formulaLatex:
              '\\begin{aligned} &(+Z\\otimes I) \\xrightarrow{H\\otimes I} (+X\\otimes I) \\xrightarrow{\\text{CNOT}} (+X\\otimes X) \\xrightarrow{S\\otimes I} (+Y\\otimes X) \\xrightarrow{I\\otimes H} (+Y\\otimes Z) \\\\ &(-I\\otimes Z) \\xrightarrow{H\\otimes I} (-I\\otimes Z) \\xrightarrow{\\text{CNOT}} (-Z\\otimes Z) \\xrightarrow{S\\otimes I} (-Z\\otimes Z) \\xrightarrow{I\\otimes H} (-Z\\otimes X) \\end{aligned}',
            explanation:
              'Every Clifford layer maps each single Pauli generator to a single new Pauli generator—zero branching!',
            traceIds: ['d38-t3-clifford']
          },
          {
            stepNumber: 3,
            title: 'Contrast With Non-Clifford T Gate Breaking Pauli Closure',
            formulaLatex:
              'T = \\text{diag}(1, e^{i\\pi/4}) \\implies T X T^\\dagger = \\frac{X + Y}{\\sqrt{2}} \\notin \\mathcal{P}_1',
            explanation:
              'A single T gate splits one Pauli into a sum of two Paulis, triggering exponential branching that grants quantum computational power beyond classical tableau simulation.',
            traceIds: ['d38-t3-gk']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Gate Clifford Circuit (H⊗I → CNOT → S⊗I → I⊗H) Tracking Both Statevector |ψ_k⟩ and Stabilizer Conjugation C g C†',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |01⟩ = [0, 1, 0, 0]ᵀ uniquely stabilized by ⟨+Z⊗I, −I⊗Z⟩, we apply all three Clifford generators across 4 sequential layers—H⊗I (Layer 1), CNOT_{1→0} creating Bell state |Ψ⁺⟩ (Layer 2), phase gate S⊗I (Layer 3), and I⊗H (Layer 4)—verifying at every layer that the conjugated Pauli stabilizers have exact +1 eigenvalue on the evolved statevector.',
        initialStateLatex:
          '|\\psi_0\\rangle = |01\\rangle = [0,\\; 1,\\; 0,\\; 0]^T, \\qquad \\mathcal{S}_0 = \\langle +Z\\otimes I,\\; -I\\otimes Z\\rangle',
        taggedValues: [
          {
            id: 'd38-t3-val-psi0',
            symbol: '|ψ₀⟩, S₀',
            latex: '|\\psi_0\\rangle = |01\\rangle, \\qquad \\mathcal{S}_0 = \\langle +Z\\otimes I,\\; -I\\otimes Z\\rangle',
            valueDisplay: '|01⟩ stabilized by +ZI, −IZ',
            tag: 'User-Defined',
            explanation: 'Non-trivial initial computational basis state with one negative stabilizer sign.'
          },
          {
            id: 'd38-t3-val-gens',
            symbol: 'C_2 = ⟨H, S, CNOT⟩',
            latex: '|\\mathcal{P}_2| = 64, \\qquad |\\mathcal{C}_2 / U(1)| = 11{,}520',
            valueDisplay: '2-qubit Pauli (64) & Clifford (11,520)',
            tag: 'Constant',
            explanation: 'Exact finite group sizes of the 2-qubit Pauli group and projective 2-qubit Clifford group.'
          },
          {
            id: 'd38-t3-val-final',
            symbol: '|ψ₄⟩, S₄',
            latex: '|\\psi_4\\rangle = [0.5,\\; -0.5,\\; 0.5i,\\; 0.5i]^T, \\qquad \\mathcal{S}_4 = \\langle +Y\\otimes Z,\\; -Z\\otimes X\\rangle',
            valueDisplay: 'Stabilized identically by +YZ, −ZX',
            tag: 'Formula-Defined',
            explanation: 'Final entangled graph-like Clifford state verified in both Schrödinger and Heisenberg pictures.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Clifford Generator H ⊗ I₂: ⟨+ZI, −IZ⟩ → ⟨+XI, −IZ⟩',
            gateName: 'H ⊗ I₂ (Clifford)',
            matrixLatex:
              'H \\otimes I_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (H\\otimes I_2)|01\\rangle = |+\\rangle|1\\rangle, \\qquad (H\\otimes I)(Z\\otimes I)(H\\otimes I) = +X\\otimes I',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}[0,\\; 1,\\; 0,\\; 1]^T \\approx [0,\\; 0.7071,\\; 0,\\; 0.7071]^T',
              '\\text{Stabilizer check: } (X\\otimes I)|\\psi_1\\rangle = +|\\psi_1\\rangle, \\quad (-I\\otimes Z)|\\psi_1\\rangle = +|\\psi_1\\rangle'
            ],
            arithmeticBreakdown: [
              'Hadamard conjugates Z → X on qubit 1 while leaving −I⊗Z untouched.',
              'Norm check: 0 + 0.5 + 0 + 0.5 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0,\\; 0.7071,\\; 0,\\; 0.7071]^T, \\qquad \\mathcal{S}_1 = \\langle +X\\otimes I,\\; -I\\otimes Z\\rangle',
            probabilityVerificationLatex:
              '0 + 0.5000 + 0 + 0.5000 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t3-clifford', label: 'H Conjugates Z → X', latex: 'HZH = X', role: 'operator' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Entangling Clifford Generator CNOT_{1→0}: ⟨+XI, −IZ⟩ → ⟨+XX, −ZZ⟩ (Bell State |Ψ⁺⟩)',
            gateName: 'CNOT_{1→0} (Clifford)',
            matrixLatex:
              '\\text{CNOT}_{1\\to 0} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = \\text{CNOT}_{1\\to 0}|\\psi_1\\rangle = \\frac{|01\\rangle+|10\\rangle}{\\sqrt{2}} = |\\Psi^+\\rangle, \\qquad \\mathcal{S}_2 = \\langle +X\\otimes X,\\; -Z\\otimes Z\\rangle',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}[0,\\; 1,\\; 1,\\; 0]^T \\approx [0,\\; 0.7071,\\; 0.7071,\\; 0]^T',
              '\\text{Check: } (X\\otimes X)|\\Psi^+\\rangle = +|\\Psi^+\\rangle, \\quad (-Z\\otimes Z)|\\Psi^+\\rangle = -(-|\\Psi^+\\rangle) = +|\\Psi^+\\rangle'
            ],
            arithmeticBreakdown: [
              'CNOT spreads X forward (XI → XX) and pulls Z backward (−IZ → −ZZ), generating maximal entanglement while staying inside the Clifford group.',
              'Norm check: 0 + 0.5 + 0.5 + 0 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0,\\; 0.7071,\\; 0.7071,\\; 0]^T = |\\Psi^+\\rangle, \\qquad \\mathcal{S}_2 = \\langle +XX,\\; -ZZ\\rangle',
            probabilityVerificationLatex:
              '0 + 0.5000 + 0.5000 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t3-pauli', label: 'Bell Stabilizers +XX, −ZZ', latex: '\\langle +XX, -ZZ\\rangle', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Phase Clifford Generator S ⊗ I₂: ⟨+XX, −ZZ⟩ → ⟨+YX, −ZZ⟩',
            gateName: 'S ⊗ I₂ (Clifford)',
            matrixLatex:
              'S \\otimes I_2 = \\text{diag}(1,\\; 1,\\; i,\\; i)',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (S\\otimes I_2)|\\psi_2\\rangle = \\frac{|01\\rangle + i|10\\rangle}{\\sqrt{2}}, \\qquad (S\\otimes I)(X\\otimes X)(S^\\dagger\\otimes I) = +Y\\otimes X',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}[0,\\; 1,\\; i,\\; 0]^T \\approx [0,\\; 0.7071,\\; 0.7071i,\\; 0]^T',
              '\\text{Check: } (Y\\otimes X)\\frac{|01\\rangle+i|10\\rangle}{\\sqrt{2}} = \\frac{i|10\\rangle + i(-i)|01\\rangle}{\\sqrt{2}} = +|\\psi_3\\rangle'
            ],
            arithmeticBreakdown: [
              'S rotates Pauli X into Pauli Y on qubit 1 (SXS† = Y) while commuting with Z (SZS† = Z).',
              'Norm check: 0 + 0.5 + 0.5 + 0 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0,\\; 0.7071,\\; 0.7071i,\\; 0]^T, \\qquad \\mathcal{S}_3 = \\langle +YX,\\; -ZZ\\rangle',
            probabilityVerificationLatex:
              '0 + 0.5000 + 0.5000 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t3-clifford', label: 'S Conjugates X → Y', latex: 'SXS^\\dagger = Y', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Clifford Generator I₂ ⊗ H: ⟨+YX, −ZZ⟩ → ⟨+YZ, −ZX⟩',
            gateName: 'I₂ ⊗ H (Clifford)',
            matrixLatex:
              'I_2 \\otimes H = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (I_2\\otimes H)|\\psi_3\\rangle = [0.5,\\; -0.5,\\; 0.5i,\\; 0.5i]^T, \\qquad \\mathcal{S}_4 = \\langle +Y\\otimes Z,\\; -Z\\otimes X\\rangle',
            substitutionStepsLatex: [
              'd_0 = \\frac{0+1}{2} = 0.5, \\quad d_1 = \\frac{0-1}{2} = -0.5, \\quad d_2 = \\frac{i+0}{2} = 0.5i, \\quad d_3 = \\frac{i-0}{2} = 0.5i',
              '\\text{Verify } (Y\\otimes Z)|\\psi_4\\rangle = [(-i)(0.5i),\\; i(0.5i),\\; i(0.5),\\; (-i)(-0.5)]^T = [0.5,\\; -0.5,\\; 0.5i,\\; 0.5i]^T = +|\\psi_4\\rangle'
            ],
            arithmeticBreakdown: [
              'Both final stabilizers (+Y⊗Z and −Z⊗X) evaluate to exact +1 on |ψ₄⟩, confirming Gottesman–Knill Heisenberg tracking matches full 4×4 matrix evolution identically!',
              'Norm check: 0.25 + 0.25 + 0.25 + 0.25 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.5,\\; -0.5,\\; 0.5i,\\; 0.5i]^T, \\qquad \\mathcal{S}_4 = \\langle +YZ,\\; -ZX\\rangle',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t3-gk', label: 'Tableau Matches Statevector', latex: '(Y\\otimes Z)|\\psi_4\\rangle = |\\psi_4\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\langle +ZI, -IZ\\rangle \\xrightarrow{H\\otimes I} \\langle +XI, -IZ\\rangle \\xrightarrow{\\text{CNOT}} \\langle +XX, -ZZ\\rangle \\xrightarrow{S\\otimes I} \\langle +YX, -ZZ\\rangle \\xrightarrow{I\\otimes H} \\langle +YZ, -ZX\\rangle'
      },
      pythonImplementation: {
        library: 'Qiskit QuantumCircuit + Clifford + Pauli + Statevector',
        code: `import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector, Clifford, Pauli

qc = QuantumCircuit(2)
qc.h(1)        # Layer 1: H ⊗ I (q[1] is MSB)
qc.cx(1, 0)    # Layer 2: CNOT_{1->0}
qc.s(1)        # Layer 3: S ⊗ I
qc.h(0)        # Layer 4: I ⊗ H

cliff = Clifford(qc)
print("Evolved +ZI ->", Pauli("ZI").evolve(cliff, frame="s"))
print("Evolved -IZ ->", Pauli("-IZ").evolve(cliff, frame="s"))

psi = Statevector.from_label("01").evolve(qc)
print("Final |psi4>:", np.round(psi.data, 4))
print("<psi4|YZ|psi4> =", np.round(psi.expectation_value(Pauli("YZ")).real, 4))
print("<psi4|-ZX|psi4> =", np.round(psi.expectation_value(Pauli("-ZX")).real, 4))`,
        expectedOutput: `Evolved +ZI -> YZ
Evolved -IZ -> -ZX
Final |psi4>: [ 0.5+0.j  -0.5+0.j   0. +0.5j  0. +0.5j]
<psi4|YZ|psi4> = 1.0
<psi4|-ZX|psi4> = 1.0`
      },
      useCase: {
        title: 'Gottesman–Knill Tableau Simulation (Stim) & Fault-Tolerant Clifford+T Compilation',
        libraryMapping: 'qiskit.quantum_info.Clifford & StabilizerState',
        algorithmicRole:
          'Stabilizer simulators track millions of qubits in milliseconds for surface-code error-correction simulations by evolving only O(n²) binary tableau entries instead of 2^n amplitudes.',
        classicalAnalogy:
          'Tracking affine transformations of a Gaussian covariance matrix instead of discretizing an entire high-dimensional probability grid.'
      },
      recap: [
        'The n-qubit Pauli group P_n has 4^{n+1} elements ({±1, ±i} × {I, X, Y, Z}^{⊗n}); |P_2| = 64.',
        'The Clifford group C_n = ⟨H, S, CNOT⟩ is the exact normalizer of P_n: C P C† ∈ P_n for every Pauli P.',
        'By the Gottesman–Knill theorem, Clifford circuits are classically simulable in polynomial time via stabilizer conjugation.',
        'Adding a single non-Clifford gate such as T (where T X T† = (X+Y)/√2 ∉ P_1) restores universal quantum computation.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: Math.PI / 2,
        defaultPhi: Math.PI / 2,
        defaultRadius: 1,
        caption: 'Clifford normalizer symmetries permuting Pauli axes {±X, ±Y, ±Z} while tracking stabilizer states identically.'
      }
    },
    {
      id: 'd38-t4',
      dayNumber: 38,
      topicNumber: 4,
      title: 'Phase 5 Consolidation: Calculus, QFT & Group Theory Review',
      subtitle: 'Unified 4-layer 2-qubit capstone integrating Schrödinger Lie flows e^{−iHt}, VQE parameter-shift gradients, 2-qubit QFT₄, and binary Clifford CNOT',
      definition: {
        intuition:
          'Phase 5 (Days 32–38) bridged continuous mathematical analysis with discrete algebraic symmetry: calculus and parameter-shift gradients optimize variational circuits; ODEs and Lie exponentials govern continuous time evolution e^{−iHt}; Fourier transforms (DFT/FFT/QFT) extract hidden phase frequencies; and finite/Lie group theory (SU(n), GF(2^n), F_2^n, Clifford groups) structures gate synthesis and error correction.',
        formalLatex:
          'U_{\\text{P5}} = \\underbrace{\\text{CNOT}_{1\\to 0}}_{\\mathcal{C}_2 \\cap GL(2,\\mathbb{F}_2)} \\cdot \\underbrace{\\text{QFT}_4}_{\\text{Day 35}} \\cdot \\underbrace{(R_y(\\theta)\\otimes I_2)}_{\\text{Day 32-33 VQE}} \\cdot \\underbrace{e^{-i(\\pi/4)Z\\otimes Z}}_{\\text{Day 34 \\& 37 Lie ODE}}',
        keyTerms: [
          {
            term: 'Continuous Lie-ODE Evolution (Days 34 & 37)',
            traceId: 'd38-t4-ode',
            description: 'Solves i d|ψ⟩/dt = H|ψ⟩ via the exponential map U(t) = exp(−iHt) ∈ SU(4) from the Lie algebra su(4).'
          },
          {
            term: 'Variational Calculus & Parameter-Shift Rule (Days 32–33)',
            traceId: 'd38-t4-vqe',
            description: 'Computes exact analytic energy gradients ∂⟨O⟩/∂θ = ½[⟨O⟩(θ+π/2) − ⟨O⟩(θ−π/2)] without finite-difference truncation error.'
          },
          {
            term: 'QFT & Clifford / F_2^n Synthesis (Days 35–38)',
            traceId: 'd38-t4-qftclif',
            description: 'Combines Fourier interference QFT₄ collapsing periodic states with reversible binary/Clifford entangling CNOT gates.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Real-world hybrid quantum algorithms combine all four Phase 5 engines in one pipeline: Hamiltonian simulation via Lie exponentials, variational optimization via parameter-shift calculus, spectral readout via QFT, and hardware compilation/error mitigation via Clifford & binary linear algebra—preparing us seamlessly for Phase 6 (Universal Gate Synthesis, Grover/QPE/Shor, CPTP Noise Channels, QSVT, and QEC).',
        quantumDomains: [
          'Continuous Hamiltonian Propagators e^{−iHt} in SU(4)',
          'Exact Analytic VQE Parameter-Shift Differentiation',
          'Fourier Period-2 Collapse via QFT₄',
          'Clifford Entanglement & Stabilizer Verification'
        ],
        coreIdentityLatex:
          '\\frac{\\partial\\langle Z\\otimes I\\rangle}{\\partial\\theta} = \\frac{\\cos(\\theta+\\pi/2) - \\cos(\\theta-\\pi/2)}{2} = -\\sin\\theta, \\qquad \\text{CNOT}\\cdot\\text{QFT}_4\\cdot(R_y(\\tfrac{\\pi}{2})\\otimes I)\\cdot e^{-i\\frac{\\pi}{4}Z\\otimes Z}|0\\rangle|+\\rangle = \\frac{|00\\rangle - i|11\\rangle}{\\sqrt{2}}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '|\\psi_0\\rangle = |0\\rangle|+\\rangle \\xrightarrow{e^{-i\\frac{\\pi}{4}Z\\otimes Z}} |\\psi_1\\rangle \\xrightarrow{R_y(\\frac{\\pi}{2})\\otimes I} |\\psi_2\\rangle \\xrightarrow{\\text{QFT}_4} |\\psi_3\\rangle \\xrightarrow{\\text{CNOT}_{1\\to 0}} \\frac{|00\\rangle - i|11\\rangle}{\\sqrt{2}}',
        steps: [
          {
            stepNumber: 1,
            title: 'Solve Schrödinger ODE via su(4) Exponential Map e^{−i(π/4)Z⊗Z}',
            formulaLatex:
              'e^{-i(\\pi/4)Z\\otimes Z} = \\text{diag}(e^{-i\\pi/4},\\; e^{+i\\pi/4},\\; e^{+i\\pi/4},\\; e^{-i\\pi/4}) \\in SU(4)',
            explanation:
              'Imprints exact conjugate phases 0.5 − 0.5i on |00⟩ and 0.5 + 0.5i on |01⟩.',
            traceIds: ['d38-t4-ode']
          },
          {
            stepNumber: 2,
            title: 'Apply Parameterized Rotation R_y(θ)⊗I and Evaluate Parameter-Shift Gradient',
            formulaLatex:
              '\\langle Z\\otimes I\\rangle(\\theta) = \\cos\\theta \\implies \\left.\\frac{\\partial\\langle Z\\otimes I\\rangle}{\\partial\\theta}\\right|_{\\theta=\\pi/2} = \\frac{\\cos(\\pi) - \\cos(0)}{2} = -1.0000',
            explanation:
              'Copies the complex pair [0.5−0.5i, 0.5+0.5i] identically into both halves of C⁴, creating an exact period-2 wave while verifying the parameter-shift gradient.',
            traceIds: ['d38-t4-vqe']
          },
          {
            stepNumber: 3,
            title: 'Decode Period-2 Pattern via QFT₄ and Entangle via Binary Clifford CNOT',
            formulaLatex:
              '\\text{QFT}_4|\\psi_2\\rangle = \\frac{|00\\rangle - i|10\\rangle}{\\sqrt{2}} \\xrightarrow{\\text{CNOT}_{1\\to 0}} \\frac{|00\\rangle - i|11\\rangle}{\\sqrt{2}}',
            explanation:
              'QFT₄ collapses the 4-entry periodic vector onto even frequencies |00⟩ and |10⟩, and CNOT_{1→0} turns it into a maximally entangled Bell-phase state.',
            traceIds: ['d38-t4-qftclif']
          }
        ]
      },
      workedExample: {
        problemTitle: 'Phase 5 Mastery Capstone: 4-Layer Pipeline Combining Lie ODE, VQE Gradient, QFT₄ & Clifford CNOT on |0⟩|+⟩',
        scenarioDescription:
          'Starting from |ψ₀⟩ = |0⟩⊗|+⟩ = (1/√2)[1, 1, 0, 0]ᵀ, each of the 4 sequential layers exercises a distinct Phase 5 pillar: Layer 1 integrates the ZZ Schrödinger Lie flow (Days 34 & 37), Layer 2 applies R_y(π/2)⊗I and computes the exact parameter-shift gradient (Days 32–33), Layer 3 applies the 4×4 QFT₄ unitary (Day 35), and Layer 4 applies the binary/Clifford CNOT_{1→0} gate (Days 36 & 38) to produce a maximally entangled Bell-phase state.',
        initialStateLatex:
          '|\\psi_0\\rangle = |0\\rangle\\otimes|+\\rangle = \\frac{1}{\\sqrt{2}}[1,\\; 1,\\; 0,\\; 0]^T \\approx [0.7071,\\; 0.7071,\\; 0,\\; 0]^T',
        taggedValues: [
          {
            id: 'd38-t4-val-in',
            symbol: '|ψ₀⟩, t, θ',
            latex: '|\\psi_0\\rangle = |0\\rangle|+\\rangle, \\qquad t = \\frac{\\pi}{4}, \\qquad \\theta = \\frac{\\pi}{2}',
            valueDisplay: '|0⟩|+⟩, t = π/4, θ = π/2',
            tag: 'User-Defined',
            explanation: 'Initial separable state, Schrödinger evolution time, and variational angle.'
          },
          {
            id: 'd38-t4-val-ops',
            symbol: 'Z⊗Z, QFT₄, CNOT',
            latex: 'H = Z\\otimes Z \\in i\\,\\mathfrak{su}(4), \\qquad \\text{QFT}_4 \\in U(4), \\qquad \\text{CNOT}_{1\\to 0} \\in \\mathcal{C}_2',
            valueDisplay: 'Canonical Phase 5 operators',
            tag: 'Constant',
            explanation: 'Representative operators from Lie algebras, Fourier analysis, and Clifford group theory.'
          },
          {
            id: 'd38-t4-val-out',
            symbol: '∂E/∂θ & |ψ₄⟩',
            latex: '\\frac{\\partial\\langle Z\\otimes I\\rangle}{\\partial\\theta} = -1.0000, \\qquad |\\psi_4\\rangle = \\frac{|00\\rangle - i|11\\rangle}{\\sqrt{2}}',
            valueDisplay: 'Exact gradient −1.0 & Bell-phase state',
            tag: 'Formula-Defined',
            explanation: 'Exact analytic derivative and maximally entangled final state with stabilizers +ZZ and −XY.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 (Days 34 & 37) — Schrödinger Lie-Exponential Flow U₁ = exp(−i(π/4) Z⊗Z) ∈ SU(4)',
            gateName: 'exp(−i(π/4) Z⊗Z)',
            matrixLatex:
              'U_1 = \\text{diag}(e^{-i\\pi/4},\\; e^{+i\\pi/4},\\; e^{+i\\pi/4},\\; e^{-i\\pi/4})',
            fullFormulaLatex:
              '|\\psi_1\\rangle = e^{-i(\\pi/4)Z\\otimes Z}|0\\rangle|+\\rangle = \\frac{e^{-i\\pi/4}|00\\rangle + e^{i\\pi/4}|01\\rangle}{\\sqrt{2}}',
            substitutionStepsLatex: [
              'a_0 = \\frac{1}{\\sqrt{2}}\\cdot\\frac{1-i}{\\sqrt{2}} = 0.5 - 0.5i, \\qquad a_1 = \\frac{1}{\\sqrt{2}}\\cdot\\frac{1+i}{\\sqrt{2}} = 0.5 + 0.5i, \\qquad a_2 = a_3 = 0'
            ],
            arithmeticBreakdown: [
              '√2 × √2 = 2 cancels cleanly to yield exact complex entries [0.5−0.5i, 0.5+0.5i, 0, 0]ᵀ.',
              'Norm check: (0.25+0.25) + (0.25+0.25) = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.5-0.5i,\\; 0.5+0.5i,\\; 0,\\; 0]^T',
            probabilityVerificationLatex:
              '0.5000 + 0.5000 + 0 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t4-ode', label: 'SU(4) Lie Propagator', latex: 'e^{-i(\\pi/4)Z\\otimes Z}', role: 'operator' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 (Days 32 & 33) — Variational R_y(π/2)⊗I₂ & Exact Parameter-Shift Gradient',
            gateName: 'R_y(π/2) ⊗ I₂ (VQE)',
            matrixLatex:
              'U_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\\\ 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (R_y(\\pi/2)\\otimes I_2)|\\psi_1\\rangle, \\qquad \\frac{\\partial\\langle Z\\otimes I\\rangle}{\\partial\\theta} = \\frac{(-1) - (+1)}{2} = -1.0000',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}[0.5-0.5i,\\; 0.5+0.5i,\\; 0.5-0.5i,\\; 0.5+0.5i]^T \\approx [0.3536-0.3536i,\\; 0.3536+0.3536i,\\; 0.3536-0.3536i,\\; 0.3536+0.3536i]^T',
              '\\text{Parameter-shift check: } E(\\pi/2+\\pi/2)=\\cos(\\pi)=-1, \\; E(\\pi/2-\\pi/2)=\\cos(0)=+1 \\implies g = -1.0000'
            ],
            arithmeticBreakdown: [
              'Creates an exact period-2 complex wave (entries 0,1 repeat identically in entries 2,3) while confirming the exact analytic derivative −sin(π/2) = −1.',
              'Norm check: 4 × (0.125 + 0.125) = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{2\\sqrt{2}}[1-i,\\; 1+i,\\; 1-i,\\; 1+i]^T',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t4-vqe', label: 'Parameter-Shift ∂E/∂θ = −1', latex: '\\frac{E(+)-E(-)}{2}=-1', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 (Day 35) — 2-Qubit Quantum Fourier Transform QFT₄ (Period-2 Spectral Collapse)',
            gateName: 'QFT₄ (Fourier Unitary)',
            matrixLatex:
              '\\text{QFT}_4 = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & i & -1 & -i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & -i & -1 & i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = \\text{QFT}_4|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}|00\\rangle - \\frac{i}{\\sqrt{2}}|10\\rangle',
            substitutionStepsLatex: [
              'c_0 = \\frac{(1-i)+(1+i)+(1-i)+(1+i)}{4\\sqrt{2}} = \\frac{4}{4\\sqrt{2}} = \\frac{1}{\\sqrt{2}}, \\qquad c_1 = 0',
              'c_2 = \\frac{(1-i)-(1+i)+(1-i)-(1+i)}{4\\sqrt{2}} = \\frac{-4i}{4\\sqrt{2}} = \\frac{-i}{\\sqrt{2}}, \\qquad c_3 = 0'
            ],
            arithmeticBreakdown: [
              'Destructive interference annihilates odd Fourier frequencies |01⟩ and |11⟩, collapsing the period-2 signal cleanly onto |00⟩ and |10⟩!',
              'Norm check: 0.5000 + 0 + 0.5000 + 0 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.7071,\\; 0,\\; -0.7071i,\\; 0]^T = \\frac{|00\\rangle - i|10\\rangle}{\\sqrt{2}}',
            probabilityVerificationLatex:
              '0.5000 + 0 + 0.5000 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t4-qftclif', label: 'QFT₄ Period-2 Collapse', latex: '\\text{QFT}_4|\\psi_2\\rangle', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 (Days 36 & 38) — Clifford / GL(2, F_2) CNOT_{1→0} Entangling Readout',
            gateName: 'CNOT_{1→0} (Clifford)',
            matrixLatex:
              '\\text{CNOT}_{1\\to 0} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = \\text{CNOT}_{1\\to 0}|\\psi_3\\rangle = \\frac{|00\\rangle - i|11\\rangle}{\\sqrt{2}}',
            substitutionStepsLatex: [
              '|10\\rangle \\mapsto |11\\rangle \\implies |\\psi_4\\rangle = [0.7071,\\; 0,\\; 0,\\; -0.7071i]^T',
              '\\text{Stabilizer verification: } (Z\\otimes Z)|\\psi_4\\rangle = +|\\psi_4\\rangle, \\quad (-X\\otimes Y)|\\psi_4\\rangle = +|\\psi_4\\rangle'
            ],
            arithmeticBreakdown: [
              'Produces a maximally entangled 2-qubit Bell-phase state with entanglement entropy S(ρ_A) = 1.0 bit.',
              'Norm check: 0.5000 + 0 + 0 + 0.5000 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.7071,\\; 0,\\; 0,\\; -0.7071i]^T = \\frac{|00\\rangle - i|11\\rangle}{\\sqrt{2}}',
            probabilityVerificationLatex:
              '0.5000 + 0 + 0 + 0.5000 = 1.0000',
            traceTokens: [
              { tokenId: 'd38-t4-qftclif', label: 'Phase 5 Entangled Finale', latex: '\\frac{|00\\rangle - i|11\\rangle}{\\sqrt{2}}', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\text{Phase 5 Complete: } |0\\rangle|+\\rangle \\xrightarrow{\\text{Lie ODE}} |\\psi_1\\rangle \\xrightarrow{\\text{VQE } R_y} |\\psi_2\\rangle \\xrightarrow{\\text{QFT}_4} \\frac{|00\\rangle-i|10\\rangle}{\\sqrt{2}} \\xrightarrow{\\text{Clifford CNOT}} \\frac{|00\\rangle-i|11\\rangle}{\\sqrt{2}}'
      },
      pythonImplementation: {
        library: 'Qiskit QuantumCircuit + SciPy + Statevector (Phase 5 Capstone)',
        code: `import numpy as np
from scipy.linalg import expm
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector, Operator, Pauli

Z = np.array([[1, 0], [0, -1]], dtype=complex)
U1 = expm(-1j * (np.pi / 4) * np.kron(Z, Z))

qc2 = QuantumCircuit(2); qc2.ry(np.pi / 2, 1)
U2 = Operator(qc2).data

QFT4 = 0.5 * np.array([[np.exp(2j*np.pi*k*x/4) for x in range(4)] for k in range(4)])
qc4 = QuantumCircuit(2); qc4.cx(1, 0)
U4 = Operator(qc4).data

psi = Statevector([1/np.sqrt(2), 1/np.sqrt(2), 0, 0])
for idx, (name, M) in enumerate([("Lie ODE", U1), ("VQE Ry", U2), ("QFT4", QFT4), ("CNOT", U4)], 1):
    psi = psi.evolve(Operator(M))
    print(f"Layer {idx} ({name:7s}):", np.round(psi.data, 4))

print("Final stabilizers <ZZ> =", round(psi.expectation_value(Pauli("ZZ")).real, 4),
      ", <-XY> =", round(psi.expectation_value(Pauli("-XY")).real, 4))`,
        expectedOutput: `Layer 1 (Lie ODE): [0.5-0.5j 0.5+0.5j 0. +0.j  0. +0.j ]
Layer 2 (VQE Ry ): [0.3536-0.3536j 0.3536+0.3536j 0.3536-0.3536j 0.3536+0.3536j]
Layer 3 (QFT4   ): [0.7071+0.j     0.    +0.j     0.    -0.7071j 0.    +0.j    ]
Layer 4 (CNOT   ): [0.7071+0.j     0.    +0.j     0.    +0.j     0.    -0.7071j]
Final stabilizers <ZZ> = 1.0 , <-XY> = 1.0`
      },
      useCase: {
        title: 'End-to-End Hybrid Quantum Algorithm Pipeline (Ready for Phase 6)',
        libraryMapping: 'qiskit.circuit.library (PauliEvolutionGate, QFT, EfficientSU2) & PennyLane',
        algorithmicRole:
          'Demonstrates how continuous calculus/ODEs, Fourier transforms, and discrete group symmetries work together inside modern variational and fault-tolerant quantum workflows.',
        classicalAnalogy:
          'A full-stack scientific computing pipeline uniting differential-equation integrators, gradient optimizers, FFT spectral analyzers, and finite-field linear algebra.'
      },
      recap: [
        'Days 32–33: Calculus, Taylor series, gradients, Hessians, and the parameter-shift rule power VQE/QAOA optimization.',
        'Days 34 & 37: ODEs, matrix exponentials, and matrix Lie groups/algebras govern continuous unitary evolution e^{−iHt}.',
        'Day 35: DFT, Cooley–Tukey FFT factorization, QFT, and continuous Fourier duality enable exponential frequency extraction.',
        'Days 36 & 38: Groups, Lagrange cosets, GF(2^n), F_2^n binary spaces, and the Clifford group lay the foundation for Phase 6.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: Math.PI / 2,
        defaultPhi: -Math.PI / 2,
        defaultRadius: 1,
        caption: 'Phase 5 synthesis uniting Lie-group Schrödinger evolution, VQE gradients, QFT spectral collapse, and Clifford entanglement.'
      }
    }
  ]
};
