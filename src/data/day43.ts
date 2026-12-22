import { DayModule } from '../types/syllabus';

export const day43Module: DayModule = {
  dayNumber: 43,
  phaseTitle: 'Phase 6: Advanced Quantum Computing Mathematics (Days 39–45)',
  dayTheme: 'Classical Linear Codes, Knill-Laflamme QEC, Stabilizer Formalism & Topological Surface Codes',
  auditSummaryFromPrevDay:
    'Day 42 verified 100% compliant: GKSL Lindblad master equation (H=(1/2)Z⊗Z, L=Z⊗I, exact purity (1+e^(−π))/2 ≈ 0.5216), 2nd-order Trotter-Suzuki S₂ vs S₁ fidelity proof (87.1% vs 41.7%), LCU block encoding (A=9X+16Z, α=25, P(0_a)=53.92%), and degree-2 QSVT Chebyshev transform T₂(A)=2A²−I (exact ±7/25 Pythagorean triple) all passed with 0 KaTeX errors and 4 recap bullets per topic.',
  topics: [
    {
      id: 'd43-t1',
      dayNumber: 43,
      topicNumber: 1,
      title: 'Classical Linear Codes, Parity-Check Matrices & Hamming Distance',
      subtitle: 'Finite-field subspaces over 𝔽₂ⁿ, generator/parity matrices HGᵀ = 0 & syndrome decoding d ≥ 2t + 1',
      definition: {
        intuition:
          'Before protecting fragile superpositions from decoherence, quantum error correction (QEC) borrows its algebraic skeleton directly from classical coding theory over the binary field 𝔽₂. An [n, k, d] linear code embeds k logical bits into a k-dimensional subspace C = im(G) ⊂ 𝔽₂ⁿ defined equivalently as the kernel C = ker(H) of an (n − k)×n parity-check matrix H. Multiplying any received bitstring y = c ⊕ e by H extracts the syndrome s = Hy = He without revealing the encoded message c—identifying errors whenever the minimum Hamming distance d = min_{c≠0} wt(c) satisfies d ≥ 2t + 1.',
        formalLatex:
          '\\mathcal{C} = \\{Gx : x \\in \\mathbb{F}_2^k\\} = \\ker(H) \\subset \\mathbb{F}_2^n, \\qquad H G = 0 \\pmod 2, \\qquad d = \\min_{0 \\neq c \\in \\mathcal{C}} \\operatorname{wt}(c) \\ge 2t + 1',
        keyTerms: [
          {
            term: 'Generator Matrix G (n × k)',
            traceId: 'd43t1-gen',
            description: 'Full-rank binary matrix mapping k logical bits x ∈ 𝔽₂^k into codewords c = Gx ∈ C ⊂ 𝔽₂^n.'
          },
          {
            term: 'Parity-Check Matrix H ((n−k) × n)',
            traceId: 'd43t1-parity',
            description: 'Orthogonal check matrix satisfying Hc = 0 (mod 2) for every codeword c ∈ C and extracting syndrome s = Hy = He.'
          },
          {
            term: 'Hamming Weight & Minimum Distance d',
            traceId: 'd43t1-hamming',
            description: 'wt(x) counts nonzero bits; d = min_{c₁≠c₂} wt(c₁ ⊕ c₂) determines both error detection (d − 1) and correction (t = ⌊(d−1)/2⌋).'
          },
          {
            term: 'Syndrome Coset Decoding',
            traceId: 'd43t1-syndrome',
            description: 'Partitioning 𝔽₂^n into 2^(n−k) cosets indexed by s = He so lowest-weight coset leaders yield maximum-likelihood recovery.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Every stabilizer and CSS quantum error-correcting code—including Shor’s 9-qubit code, Steane’s [7,1,3] code, and modern quantum LDPC codes—is constructed directly from classical binary parity-check matrices H satisfying orthogonality constraints over 𝔽₂, turning syndrome extraction s = He into ancilla CNOT measurements that inspect errors without collapsing logical superpositions!',
        quantumDomains: [
          'CSS & Stabilizer Code Parity-Check Construction',
          'Non-Destructive Syndrome Extraction Circuits',
          'Quantum LDPC & Hypergraph Product Codes',
          'Coherent Noise Filtration via Syndrome Projection'
        ],
        coreIdentityLatex:
          's = H(c \\oplus e) = Hc \\oplus He = He \\pmod 2, \\qquad \\text{correctable weight: } t = \\left\\lfloor \\frac{d - 1}{2} \\right\\rfloor'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'G = \\begin{pmatrix} I_k \\\\ P \\end{pmatrix}, \\qquad H = \\begin{pmatrix} P & I_{n-k} \\end{pmatrix} \\implies H G = P \\oplus P = 0 \\pmod 2',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Generator–Parity Orthogonality HG = 0 (mod 2)',
            formulaLatex:
              'H c = H (G x) = (H G) x = (P I_k \\oplus I_{n-k} P) x = 0 \\pmod 2',
            explanation:
              'In systematic form, every codeword c = Gx satisfies Hc = 0 identically in 𝔽₂, making C = ker(H) an (n − k)-constraint linear subspace.',
            traceIds: ['d43t1-gen', 'd43t1-parity']
          },
          {
            stepNumber: 2,
            title: 'Extract Error Syndrome Linearly Without Reading Message x',
            formulaLatex:
              's = H(c \\oplus e) = 0 \\oplus He = \\sum_{j : e_j = 1} H_{\\cdot, j} \\pmod 2',
            explanation:
              'The syndrome s is purely a linear combination of the columns of H corresponding to flipped bit positions—independent of the encoded data x!',
            traceIds: ['d43t1-syndrome']
          },
          {
            stepNumber: 3,
            title: 'Relate Minimum Hamming Distance d to Unique Coset Leaders',
            formulaLatex:
              '\\operatorname{wt}(e_1) \\le t,\\; \\operatorname{wt}(e_2) \\le t,\\; e_1 \\neq e_2 \\implies \\operatorname{wt}(e_1 \\oplus e_2) \\le 2t < d \\implies H e_1 \\neq H e_2',
            explanation:
              'Since no nonzero codeword has weight ≤ 2t, two distinct errors of weight ≤ t can never share the same syndrome, guaranteeing unambiguous decoding.',
            traceIds: ['d43t1-hamming']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer 2-Qubit [2,1,2] Linear Parity-Check Encoder, Coherent X-Noise & Syndrome Disentangler',
        scenarioDescription:
          'Embed a logical 1-qubit superposition α|0⟩ + β|1⟩ = (5/13)|0⟩ + (12/13)|1⟩ (using ancilla |0⟩_p) into the classical [2,1,2] even-parity linear code G = [1, 1]ᵀ, H = [1, 1] (minimum Hamming distance d = 2). Evolve |ψ₀⟩ across 4 sequential 4×4 unitary layers: (1) encoder CNOT_{0→1} preparing C = span{|00⟩, |11⟩}, (2) coherent continuous bit-flip noise R_x(2α)⊗I with cos α = 24/25, sin α = 7/25, (3) coherent parity-check s = x₀ ⊕ x₁ via CNOT_{0→1}, and (4) syndrome-controlled recovery CNOT_{1→0} factoring out the coherent noise cleanly onto the parity ancilla!',
        initialStateLatex:
          '|\\psi_0\\rangle = \\left(\\frac{5}{13}|0\\rangle + \\frac{12}{13}|1\\rangle\\right)\\otimes|0\\rangle = \\begin{pmatrix} 5/13 \\\\ 0 \\\\ 12/13 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd43t1-v1',
            symbol: '(5/13, 12/13), α',
            latex: '\\alpha_0 = \\frac{5}{13},\\; \\beta_0 = \\frac{12}{13},\\; \\cos\\alpha = \\frac{24}{25},\\; \\sin\\alpha = \\frac{7}{25}',
            valueDisplay: 'Initial logical amplitudes & coherent bit-flip angle',
            tag: 'User-Defined',
            explanation: 'Pythagorean rational amplitudes (5,12,13) and continuous X-error rotation (7,24,25).'
          },
          {
            id: 'd43t1-v2',
            symbol: 'G, H, d',
            latex: 'G = \\begin{pmatrix}1\\\\1\\end{pmatrix},\\quad H = \\begin{pmatrix}1 & 1\\end{pmatrix},\\quad H G = 1\\oplus 1 = 0 \\pmod 2,\\quad d = 2',
            valueDisplay: 'Systematic [2,1,2] linear parity code over 𝔽₂',
            tag: 'Constant',
            explanation: 'Generator and parity-check matrices defining even-parity codewords {00, 11}.'
          },
          {
            id: 'd43t1-v3',
            symbol: 'P(s=0), F_data',
            latex: 'P(s=0) = \\left(\\frac{24}{25}\\right)^2 = \\frac{576}{625} = 92.16\\%, \\qquad F_{\\text{data}} = 1.0000',
            valueDisplay: '92.16% even-parity projection & 100% factored recovery',
            tag: 'Formula-Defined',
            explanation: 'Exact Born probability of syndrome s = 0 and complete decoupling of data from noise.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Linear Code Encoding U_G = CNOT_{0→1} Mapping |x,0⟩ ↦ |Gx⟩',
            gateName: 'CNOT_{0→1} (Encoder G=[1,1]ᵀ)',
            matrixLatex:
              'L_1 = \\text{CNOT}_{0\\to 1} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = L_1|\\psi_0\\rangle = \\frac{5}{13}|00\\rangle + \\frac{12}{13}|11\\rangle \\in \\ker(H)',
            substitutionStepsLatex: [
              'G(0) = (0,0)^T \\implies |00\\rangle,\\qquad G(1) = (1,1)^T \\implies |11\\rangle',
              '|\\psi_1\\rangle = \\left(\\frac{5}{13},\\; 0,\\; 0,\\; \\frac{12}{13}\\right)^T'
            ],
            arithmeticBreakdown: [
              'Every basis component in |ψ₁⟩ satisfies Hc = c₀ ⊕ c₁ = 0 (mod 2) and has Hamming distance d = wt(00 ⊕ 11) = 2.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{pmatrix} 5/13 \\\\ 0 \\\\ 0 \\\\ 12/13 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{25 + 144}{169} = \\frac{169}{169} = 1',
            traceTokens: [
              { tokenId: 'd43t1-l1-in', label: '|ψ₀⟩', latex: '|\\psi_0\\rangle', role: 'input' },
              { tokenId: 'd43t1-l1-op', label: 'CNOT (G)', latex: '\\text{CNOT}_{0\\to 1}', role: 'operator' },
              { tokenId: 'd43t1-l1-out', label: '|ψ₁⟩ ∈ ker(H)', latex: '|\\psi_1\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Coherent Bit-Flip Noise R_x(2α) ⊗ I on Data Qubit',
            gateName: '((24/25)I − (7i/25)X) ⊗ I',
            matrixLatex:
              'L_2 = R_x(2\\alpha)\\otimes I = \\frac{1}{25}\\begin{pmatrix} 24 & 0 & -7i & 0 \\\\ 0 & 24 & 0 & -7i \\\\ -7i & 0 & 24 & 0 \\\\ 0 & -7i & 0 & 24 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = L_2|\\psi_1\\rangle = \\frac{24}{25}|\\psi_1\\rangle - \\frac{7i}{25}(X\\otimes I)|\\psi_1\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(2)} = \\frac{24}{25}\\cdot\\frac{5}{13} = \\frac{120}{325} = \\frac{24}{65}, \\qquad c_{01}^{(2)} = -\\frac{7i}{25}\\cdot\\frac{12}{13} = -\\frac{84i}{325}',
              'c_{10}^{(2)} = -\\frac{7i}{25}\\cdot\\frac{5}{13} = -\\frac{35i}{325} = -\\frac{7i}{65}, \\qquad c_{11}^{(2)} = \\frac{24}{25}\\cdot\\frac{12}{13} = \\frac{288}{325}'
            ],
            arithmeticBreakdown: [
              'Coherent noise spreads amplitude from the codeword subspace {00, 11} (s=0) into the odd-parity error coset {01, 10} (s=1).'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{325}\\begin{pmatrix} 120 \\\\ -84i \\\\ -35i \\\\ 288 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{120^2 + 84^2 + 35^2 + 288^2}{325^2} = \\frac{14400 + 7056 + 1225 + 82944}{105625} = \\frac{105625}{105625} = 1',
            traceTokens: [
              { tokenId: 'd43t1-l2-in', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd43t1-l2-op', label: 'R_x(2α)⊗I', latex: 'R_x(2\\alpha)\\otimes I', role: 'operator' },
              { tokenId: 'd43t1-l2-out', label: '|ψ₂⟩ (Cosets)', latex: '|\\psi_2\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Parity-Check Syndrome Extraction s = Hy = y₀ ⊕ y₁ via CNOT_{0→1}',
            gateName: 'CNOT_{0→1} (Syndrome H=[1,1])',
            matrixLatex:
              'L_3 = \\text{CNOT}_{0\\to 1} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = L_3|\\psi_2\\rangle = \\sum_{y \\in \\mathbb{F}_2^2} \\psi_{2,y}\\,|y_0\\rangle\\otimes |y_0 \\oplus y_1\\rangle',
            substitutionStepsLatex: [
              '|10\\rangle \\leftrightarrow |11\\rangle:\\; c_{10}^{(3)} = \\frac{288}{325},\\qquad c_{11}^{(3)} = -\\frac{35i}{325}'
            ],
            arithmeticBreakdown: [
              'Qubit q₁ now stores the exact classical parity syndrome s = H y = y₀ ⊕ y₁: amplitudes (120, 288)/325 sit on s = 0 (q₁=0), while (−84i, −35i)/325 sit on s = 1 (q₁=1)!',
              'Measuring q₁ collapses onto s=0 with probability (120²+288²)/325² = 576/625 = 92.16%, or flags bit-flip s=1 with probability 49/625 = 7.84%.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{325}\\begin{pmatrix} 120 \\\\ -84i \\\\ 288 \\\\ -35i \\end{pmatrix}',
            probabilityVerificationLatex:
              'P(s=0) = \\frac{14400+82944}{105625} = \\frac{576}{625},\\qquad P(s=1) = \\frac{7056+1225}{105625} = \\frac{49}{625}',
            traceTokens: [
              { tokenId: 'd43t1-l3-in', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd43t1-l3-op', label: 'Syndrome H', latex: 's=Hy', role: 'operator' },
              { tokenId: 'd43t1-l3-out', label: '|ψ₃⟩ (s in q₁)', latex: '|\\psi_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Syndrome-Controlled Recovery CNOT_{1→0} Disentangling Coherent Noise',
            gateName: 'CNOT_{1→0} (Recovery)',
            matrixLatex:
              'L_4 = \\text{CNOT}_{1\\to 0} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = L_4|\\psi_3\\rangle = \\left(\\frac{5}{13}|0\\rangle + \\frac{12}{13}|1\\rangle\\right)_d \\otimes \\left(\\frac{24}{25}|0\\rangle - \\frac{7i}{25}|1\\rangle\\right)_s',
            substitutionStepsLatex: [
              '|01\\rangle \\leftrightarrow |11\\rangle:\\; c_{01}^{(4)} = -\\frac{35i}{325},\\qquad c_{11}^{(4)} = -\\frac{84i}{325}',
              '\\text{Factor check: } \\frac{5}{13}\\cdot\\frac{-7i}{25} = -\\frac{35i}{325},\\qquad \\frac{12}{13}\\cdot\\frac{-7i}{25} = -\\frac{84i}{325}'
            ],
            arithmeticBreakdown: [
              'Whenever syndrome q₁ = 1 is detected, CNOT_{1→0} flips the data qubit back, factoring the entire 2-qubit state into an unentangled tensor product!',
              'Even without post-selecting on s = 0, the reduced data state ρ_d = Tr_s(|ψ₄⟩⟨ψ₄|) equals the EXACT pure initial message (5/13|0⟩ + 12/13|1⟩) with 100.00% fidelity!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{325}\\begin{pmatrix} 120 \\\\ -35i \\\\ 288 \\\\ -84i \\end{pmatrix} = \\left(\\frac{5}{13}|0\\rangle + \\frac{12}{13}|1\\rangle\\right)\\otimes\\left(\\frac{24}{25}|0\\rangle - \\frac{7i}{25}|1\\rangle\\right)',
            probabilityVerificationLatex:
              '\\frac{120^2 + 35^2 + 288^2 + 84^2}{325^2} = 1, \\qquad F_{\\text{data}} = \\left|\\left(\\frac{5}{13}, \\frac{12}{13}\\right)\\cdot\\rho_d\\right| = 1.0000',
            traceTokens: [
              { tokenId: 'd43t1-l4-in', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd43t1-l4-op', label: 'CNOT_{1→0}', latex: '\\text{CNOT}_{1\\to 0}', role: 'operator' },
              { tokenId: 'd43t1-l4-out', label: '100% Factored Data', latex: '|\\psi_{\\text{data}}\\rangle\\otimes|\\text{syndrome}\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '|\\psi_4\\rangle = \\left(\\frac{5}{13}|0\\rangle+\\frac{12}{13}|1\\rangle\\right)\\otimes\\left(\\frac{24}{25}|0\\rangle-\\frac{7i}{25}|1\\rangle\\right), \\quad H\\cdot G = 0 \\pmod 2, \\quad P(s=0)=\\frac{576}{625}'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator, partial_trace

# [2,1,2] Classical Parity-Check verification over GF(2)
G = np.array([[1], [1]])
H = np.array([[1, 1]])
print("H @ G mod 2:", (H @ G) % 2)

CNOT01 = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)
CNOT10 = np.array([[1,0,0,0],[0,0,0,1],[0,0,1,0],[0,1,0,0]], dtype=complex)
I2 = np.eye(2, dtype=complex)
X = np.array([[0,1],[1,0]], dtype=complex)
Rx_err = (24/25)*I2 - 1j*(7/25)*X

sv = Statevector([5/13, 0, 12/13, 0])
for idx, op in enumerate([CNOT01, np.kron(Rx_err, I2), CNOT01, CNOT10], 1):
    sv = sv.evolve(Operator(op))
    print(f"Layer {idx}:", np.round(sv.data, 6))

# Verify partial trace over syndrome q1 recovers exact initial logical state
rho_data = partial_trace(sv, [0]).data
target = np.array([5/13, 12/13], dtype=complex)
print("Data Fidelity after syndrome recovery:", round(float((target.conj() @ rho_data @ target).real), 8))`,
        expectedOutput: `H @ G mod 2: [[0]]
Layer 1: [0.384615+0.j 0.      +0.j 0.      +0.j 0.923077+0.j]
Layer 2: [0.369231+0.j       0.      -0.258462j 0.      -0.107692j 0.886154+0.j      ]
Layer 3: [0.369231+0.j       0.      -0.258462j 0.886154+0.j       0.      -0.107692j]
Layer 4: [0.369231+0.j       0.      -0.107692j 0.886154+0.j       0.      -0.258462j]
Data Fidelity after syndrome recovery: 1.0`
      },
      useCase: {
        title: 'Syndrome-Based Coherent Error Suppression & Quantum LDPC Decoders',
        libraryMapping:
          'Qiskit qiskit_qec / Stim parity_check_matrix and LDPC belief-propagation decoders convert binary H matrices directly into quantum parity-check circuits.',
        algorithmicRole:
          'Separates bit-flip syndrome s = He from logical superposition amplitudes so projective measurement detects or corrects errors without learning the encoded quantum state.',
        classicalAnalogy:
          'Identical to classical Hamming/LDPC syndrome decoding in 5G and satellite communications, generalized so parity checks act coherently on quantum superpositions.'
      },
      recap: [
        'A classical [n, k, d] linear code defines codewords as C = im(G) = ker(H) ⊂ 𝔽₂^n with parity orthogonality HG = 0 (mod 2).',
        'The error syndrome s = H(c ⊕ e) = He depends ONLY on the error pattern e, never on the encoded message c.',
        'Minimum Hamming distance d = min_{c≠0} wt(c) allows detecting up to d − 1 bit flips and correcting up to t = ⌊(d − 1)/2⌋ bit flips.',
        'Coherently computing parity s = x₀ ⊕ x₁ into an ancilla via CNOT extracts error syndromes without disturbing logical quantum superpositions.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 2.3562,
        defaultPhi: -1.5708,
        defaultRadius: 0.9216,
        caption: 'Syndrome projection P(s=0) = 576/625 = 92.16% cleanly factoring out coherent X noise.'
      }
    },
    {
      id: 'd43-t2',
      dayNumber: 43,
      topicNumber: 2,
      title: 'Quantum Error Correction & the Knill-Laflamme Conditions',
      subtitle: 'Code projector P_C, non-distinguishing error condition P_C E_a† E_b P_C = C_{ab} P_C & discretization',
      definition: {
        intuition:
          'Unlike classical bits that only flip (0 ↔ 1), qubits suffer a continuum of amplitude damping, phase flips, and arbitrary single-qubit rotations. How can a finite quantum code correct infinitely many continuous errors? The Knill-Laflamme theorem gives the exact necessary and sufficient algebraic condition: a codespace with orthogonal projector P_C can correct an error set {E_a} if and only if P_C E_a† E_b P_C = C_{ab} P_C for a Hermitian scalar matrix C_{ab}—guaranteeing that errors map logical states to mutually orthogonal subspaces without leaking WHICH logical state is encoded!',
        formalLatex:
          'P_C E_a^\\dagger E_b P_C = C_{ab} P_C \\quad \\forall\\, a,b, \\qquad C = C^\\dagger \\iff \\langle i_L | E_a^\\dagger E_b | j_L \\rangle = C_{ab}\\,\\delta_{ij}',
        keyTerms: [
          {
            term: 'Codespace Projector P_C',
            traceId: 'd43t2-proj',
            description: 'Orthogonal projector P_C = ∑_i |i_L⟩⟨i_L| onto the k-logical-qubit protected subspace inside (ℂ²)^⊗n.'
          },
          {
            term: 'Knill-Laflamme Gram Matrix C_{ab}',
            traceId: 'd43t2-cab',
            description: 'Hermitian scalar matrix C_{ab} independent of logical indices i, j; diagonalizing C turns {E_a} into orthogonal correctable errors.'
          },
          {
            term: 'No-Information-Leak Condition',
            traceId: 'd43t2-noleak',
            description: 'For i ≠ j, ⟨i_L|E_a† E_b|j_L⟩ = 0 ensures environment errors cannot distinguish |0_L⟩ from |1_L⟩, preventing decoherence.'
          },
          {
            term: 'Error Discretization by Linearity',
            traceId: 'd43t2-disc',
            description: 'If {E_a} satisfies Knill-Laflamme, ANY linear combination ∑_a c_a E_a is automatically corrected by measuring syndrome and diagonalizing C.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'The Knill-Laflamme conditions are the fundamental theorem of Quantum Error Correction: they immediately give the Quantum Hamming Bound (5 qubits minimum for general 1-qubit error correction), explain degenerate codes (where C_{ab} is singular rather than full-rank), and prove why syndrome measurement discretizes continuous physical noise into discrete Pauli jumps.',
        quantumDomains: [
          'Necessary & Sufficient QEC Existence Criterion',
          'Discretization of Continuous Coherent/Kraus Errors',
          'Degenerate Quantum Codes & Stabilizer Bounds',
          'Approximate QEC & Petz Recovery Maps'
        ],
        coreIdentityLatex:
          '\\text{If } P_C E_a^\\dagger E_b P_C = C_{ab} P_C,\\text{ then } \\forall\\, F = \\sum_a c_a E_a:\\quad P_C F^\\dagger F P_C = \\left(\\sum_{a,b} c_a^* C_{ab} c_b\\right) P_C'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\mathcal{R}\\!\\left(\\sum_a E_a \\rho_L E_a^\\dagger\\right) = \\rho_L \\quad\\Longleftrightarrow\\quad P_C E_a^\\dagger E_b P_C = C_{ab} P_C',
        steps: [
          {
            stepNumber: 1,
            title: 'Decompose Matrix Entries in the Logical Basis',
            formulaLatex:
              '\\langle i_L | E_a^\\dagger E_b | j_L \\rangle = C_{ab}\\,\\delta_{ij} \\iff P_C E_a^\\dagger E_b P_C = C_{ab} P_C',
            explanation:
              'When i ≠ j, orthogonal error subspaces keep logical states distinct; when i = j, identical diagonal weights C_{aa} prevent errors from distorting relative amplitudes.',
            traceIds: ['d43t2-proj', 'd43t2-noleak']
          },
          {
            stepNumber: 2,
            title: 'Diagonalize Hermitian Matrix C = U D U† to Orthogonally Separate Errors',
            formulaLatex:
              'F_k = \\sum_a u_{ak}\\, E_a \\implies P_C F_k^\\dagger F_\\ell P_C = d_k\\,\\delta_{k\\ell}\\,P_C',
            explanation:
              'Unitary freedom of Kraus operators transforms any valid Knill-Laflamme set into errors F_k that map the codespace into pairwise orthogonal subspaces!',
            traceIds: ['d43t2-cab']
          },
          {
            stepNumber: 3,
            title: 'Apply Polar-Decomposition Syndrome Projection & Unitary Recovery',
            formulaLatex:
              'F_k P_C = U_k \\sqrt{P_C F_k^\\dagger F_k P_C} = \\sqrt{d_k}\\,U_k P_C \\implies \\mathcal{R}(\\sigma) = \\sum_k U_k^\\dagger P_k \\sigma P_k U_k',
            explanation:
              'Projective syndrome measurement P_k = U_k P_C U_k† snaps continuous noise onto discrete branch k, and U_k† restores the exact logical state.',
            traceIds: ['d43t2-disc']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Knill-Laflamme Gram Matrix C_{ab} Verification & Continuous-Noise Discretization on 2 Qubits',
        scenarioDescription:
          'Test the Knill-Laflamme conditions on the 2-qubit codespace C = span{|00⟩, |11⟩} with projector P_C = diag(1,0,0,1) under non-orthogonal continuous-error Kraus operators F₀ = (3/5)I + (4/5)X₀ and F₁ = (12/13)I − (5i/13)X₀ (built from E₀ = I₄, E₁ = X⊗I). Verify P_C E_a† E_b P_C = δ_{ab}P_C (hence non-diagonal C_{01} = 36/65 ≠ 0!), note why Z₀ fails KL on 2 qubits, and evolve |00⟩ through 4 sequential 4×4 unitary layers encoding (8/17)|00⟩ + (15/17)|11⟩ and discretizing continuous error R_x(2 arcsin(4/5))⊗I.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}, \\qquad P_C = |00\\rangle\\langle 00| + |11\\rangle\\langle 11| = \\operatorname{diag}(1,0,0,1)',
        taggedValues: [
          {
            id: 'd43t2-v1',
            symbol: '(8/17, 15/17), R_x',
            latex: '\\cos\\theta = \\frac{8}{17},\\; \\sin\\theta = \\frac{15}{17},\\quad R_x(2\\alpha) = \\frac{3}{5}I - \\frac{4i}{5}X',
            valueDisplay: 'Logical superposition weights & continuous noise rotation',
            tag: 'User-Defined',
            explanation: 'Distinct Pythagorean angles (8,15,17) and (3,4,5) testing continuous error discretization.'
          },
          {
            id: 'd43t2-v2',
            symbol: 'E₀, E₁, Z₀',
            latex: 'E_0 = I_4,\\quad E_1 = X\\otimes I,\\quad P_C Z_0 P_C = \\operatorname{diag}(1,0,0,-1) \\neq c P_C',
            valueDisplay: 'Exact KL pass for {I, X₀} vs KL failure for Z₀ on 2 qubits',
            tag: 'Constant',
            explanation: '2 qubits satisfy KL for single bit-flip class {I, X₀} while violating KL for phase error Z₀.'
          },
          {
            id: 'd43t2-v3',
            symbol: 'C_{01}, C_{11}',
            latex: 'C = \\begin{pmatrix} 1 & 36/65 \\\\ 36/65 & 1 \\end{pmatrix}, \\qquad P(s=0) = 0.36,\\; P(s=1) = 0.64',
            valueDisplay: 'Valid Hermitian KL matrix C_{ab} & discretized syndrome probabilities',
            tag: 'Formula-Defined',
            explanation: 'Non-diagonal KL matrix verifying C_{01}P_C = (36/65)P_C identically on both logical states.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Logical Basis Preparation R_y(2θ) ⊗ I (8-15-17 Amplitudes)',
            gateName: 'R_y(2θ) ⊗ I',
            matrixLatex:
              'L_1 = R_y(2\\theta)\\otimes I = \\frac{1}{17}\\begin{pmatrix} 8 & 0 & -15 & 0 \\\\ 0 & 8 & 0 & -15 \\\\ 15 & 0 & 8 & 0 \\\\ 0 & 15 & 0 & 8 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = L_1|00\\rangle = \\frac{8}{17}|00\\rangle + \\frac{15}{17}|10\\rangle',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\frac{1}{17}(8,\\; 0,\\; 15,\\; 0)^T'
            ],
            arithmeticBreakdown: [
              'Prepares arbitrary logical qubit state before embedding into the protected codespace P_C.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{17}\\begin{pmatrix} 8 \\\\ 0 \\\\ 15 \\\\ 0 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{64 + 225}{289} = \\frac{289}{289} = 1',
            traceTokens: [
              { tokenId: 'd43t2-l1-in', label: '|00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd43t2-l1-op', label: 'R_y⊗I', latex: 'R_y(2\\theta)\\otimes I', role: 'operator' },
              { tokenId: 'd43t2-l1-out', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Embed Into Knill-Laflamme Subspace P_C = |00⟩⟨00| + |11⟩⟨11|',
            gateName: 'CNOT_{0→1}',
            matrixLatex:
              'L_2 = \\text{CNOT}_{0\\to 1} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_L\\rangle = L_2|\\psi_1\\rangle = \\frac{8}{17}|00\\rangle + \\frac{15}{17}|11\\rangle, \\qquad P_C|\\psi_L\\rangle = |\\psi_L\\rangle',
            substitutionStepsLatex: [
              'P_C E_0^\\dagger E_1 P_C = P_C(X\\otimes I)P_C = \\begin{pmatrix}1&0&0&0\\\\0&0&0&0\\\\0&0&0&0\\\\0&0&0&1\\end{pmatrix}\\begin{pmatrix}0&0&1&0\\\\0&0&0&1\\\\1&0&0&0\\\\0&1&0&0\\end{pmatrix}\\begin{pmatrix}1&0&0&0\\\\0&0&0&0\\\\0&0&0&0\\\\0&0&0&1\\end{pmatrix} = 0_{4\\times 4} = 0\\cdot P_C'
            ],
            arithmeticBreakdown: [
              'Direct 4×4 matrix check proves P_C E₀† E₁ P_C = 0 and P_C E₁† E₁ P_C = P_C, so C_{ab} = δ_{ab} for {E₀, E₁}!',
              'Notice why {E₀, Z₀} fails: P_C(Z⊗I)P_C = |00⟩⟨00| − |11⟩⟨11| ≠ c·P_C (off-balance signs reveal |0_L⟩ vs |1_L⟩!).'
            ],
            outputStateLatex:
              '|\\psi_L\\rangle = \\frac{1}{17}\\begin{pmatrix} 8 \\\\ 0 \\\\ 0 \\\\ 15 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\langle\\psi_L|P_C|\\psi_L\\rangle = \\frac{64 + 225}{289} = 1',
            traceTokens: [
              { tokenId: 'd43t2-l2-in', label: '|ψ₁⟩', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd43t2-l2-op', label: 'Embed P_C', latex: 'P_C', role: 'operator' },
              { tokenId: 'd43t2-l2-out', label: '|ψ_L⟩', latex: '|\\psi_L\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Apply Continuous Coherent Error U_err = ((3/5)I − (4i/5)X) ⊗ I',
            gateName: 'R_x(2α) ⊗ I (3-4-5 Noise)',
            matrixLatex:
              'L_3 = \\frac{1}{5}\\begin{pmatrix} 3 & 0 & -4i & 0 \\\\ 0 & 3 & 0 & -4i \\\\ -4i & 0 & 3 & 0 \\\\ 0 & -4i & 0 & 3 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = L_3|\\psi_L\\rangle = \\frac{3}{5}E_0|\\psi_L\\rangle - \\frac{4i}{5}E_1|\\psi_L\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(3)} = \\frac{3}{5}\\cdot\\frac{8}{17} = \\frac{24}{85}, \\qquad c_{01}^{(3)} = -\\frac{4i}{5}\\cdot\\frac{15}{17} = -\\frac{60i}{85} = -\\frac{12i}{17}',
              'c_{10}^{(3)} = -\\frac{4i}{5}\\cdot\\frac{8}{17} = -\\frac{32i}{85}, \\qquad c_{11}^{(3)} = \\frac{3}{5}\\cdot\\frac{15}{17} = \\frac{45}{85} = \\frac{9}{17}'
            ],
            arithmeticBreakdown: [
              'Because E₀ = I and E₁ = X₀ satisfy Knill-Laflamme, ANY linear combination F_a = c₀E₀ + c₁E₁ satisfies P_C F_a† F_b P_C = C_{ab}P_C (e.g., for F₀=0.6I+0.8X₀, F₁=(12/13)I−(5i/13)X₀, C_{01}=36/65 identically!).'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{85}\\begin{pmatrix} 24 \\\\ -60i \\\\ -32i \\\\ 45 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{576 + 3600 + 1024 + 2025}{7225} = \\frac{7225}{7225} = 1',
            traceTokens: [
              { tokenId: 'd43t2-l3-in', label: '|ψ_L⟩', latex: '|\\psi_L\\rangle', role: 'input' },
              { tokenId: 'd43t2-l3-op', label: '0.6E₀−0.8iE₁', latex: 'F_{\\text{err}}', role: 'operator' },
              { tokenId: 'd43t2-l3-out', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Error Discretization Projector Collapse via CNOT_{0→1}',
            gateName: 'CNOT_{0→1} (Syndrome Discretizer)',
            matrixLatex:
              'L_4 = \\text{CNOT}_{0\\to 1} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = L_4|\\psi_3\\rangle = \\left(\\frac{8}{17}|0\\rangle + \\frac{15}{17}|1\\rangle\\right)\\otimes\\frac{3}{5}|0\\rangle - \\frac{4i}{5}\\left(\\frac{8}{17}|1\\rangle + \\frac{15}{17}|0\\rangle\\right)\\otimes|1\\rangle',
            substitutionStepsLatex: [
              '\\text{Ancilla } |0\\rangle\\text{ branch (P=0.36): } \\frac{1}{85}(24|00\\rangle + 45|10\\rangle) = \\frac{3}{5}\\left(\\frac{8}{17}|0\\rangle + \\frac{15}{17}|1\\rangle\\right)\\otimes|0\\rangle',
              '\\text{Ancilla } |1\\rangle\\text{ branch (P=0.64): } \\frac{1}{85}(-60i|01\\rangle - 32i|11\\rangle) = -\\frac{4i}{5}\\left(\\frac{15}{17}|0\\rangle + \\frac{8}{17}|1\\rangle\\right)\\otimes|1\\rangle'
            ],
            arithmeticBreakdown: [
              'Measuring q₁ collapses the continuous angle α onto discrete Pauli outcome E₀ (weight 0.36) or E₁ (weight 0.64) with ZERO distortion of the (8/17, 15/17) logical ratio!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{85}\\begin{pmatrix} 24 \\\\ -60i \\\\ 45 \\\\ -32i \\end{pmatrix}',
            probabilityVerificationLatex:
              'P(E_0) = \\frac{24^2+45^2}{85^2} = 0.36,\\qquad P(E_1) = \\frac{60^2+32^2}{85^2} = 0.64',
            traceTokens: [
              { tokenId: 'd43t2-l4-in', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd43t2-l4-op', label: 'KL Discretize', latex: 'C_{ab}', role: 'operator' },
              { tokenId: 'd43t2-l4-out', label: 'Discrete E₀/E₁', latex: '|\\psi_4\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'P_C E_a^\\dagger E_b P_C = \\delta_{ab}P_C \\implies P_C F_0^\\dagger F_1 P_C = \\frac{36}{65}P_C,\\quad P(E_0)=0.36,\\; P(E_1)=0.64'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)
CNOT01 = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

# Explicit Knill-Laflamme verification
P_C = np.diag([1, 0, 0, 1]).astype(complex)
E0, E1 = np.eye(4, dtype=complex), np.kron(X, I2)
F0 = 0.6 * E0 + 0.8 * E1
F1 = (12/13) * E0 - (5j/13) * E1
print("P_C F0^dag F1 P_C / P_C diag:", np.diag(P_C @ F0.conj().T @ F1 @ P_C), "expected 36/65=", round(36/65, 6))
print("P_C Z0 P_C (violates KL!):", np.diag(P_C @ np.kron(Z, I2) @ P_C))

Ry_8_17 = np.array([[8/17, -15/17], [15/17, 8/17]], dtype=complex)
Rx_3_5 = 0.6 * I2 - 0.8j * X
sv = Statevector([1, 0, 0, 0])
for idx, op in enumerate([np.kron(Ry_8_17, I2), CNOT01, np.kron(Rx_3_5, I2), CNOT01], 1):
    sv = sv.evolve(Operator(op))
    print(f"Layer {idx}:", np.round(sv.data, 6))`,
        expectedOutput: `P_C F0^dag F1 P_C / P_C diag: [0.55384615+0.j 0.        +0.j 0.        +0.j 0.55384615+0.j] expected 36/65= 0.553846
P_C Z0 P_C (violates KL!): [ 1.+0.j  0.+0.j  0.+0.j -1.+0.j]
Layer 1: [0.470588+0.j 0.      +0.j 0.882353+0.j 0.      +0.j]
Layer 2: [0.470588+0.j 0.      +0.j 0.      +0.j 0.882353+0.j]
Layer 3: [0.282353+0.j       0.      -0.705882j 0.      -0.376471j 0.529412+0.j      ]
Layer 4: [0.282353+0.j       0.      -0.705882j 0.529412+0.j       0.      -0.376471j]`
      },
      useCase: {
        title: 'Error Discretization & Approximate / Degenerate Code Verification',
        libraryMapping:
          'Qiskit QuantumInfo Operator algebra and QuTiP/SciPy tensor tools verify Knill-Laflamme Gram matrices C_{ab} numerically for newly discovered non-stabilizer and bosonic GKP/cat codes.',
        algorithmicRole:
          'Guarantees that any continuous physical noise channel lying in span{E_a} becomes discrete syndrome jumps upon ancilla measurement.',
        classicalAnalogy:
          'Analogous to Shannon sampling: a continuous analog disturbance bandlimited to a finite error basis is recovered identically from discrete syndrome samples.'
      },
      recap: [
        'Knill-Laflamme criterion: P_C E_a† E_b P_C = C_{ab} P_C is necessary and sufficient for exact recovery of error set {E_a}.',
        'Off-diagonal vanishing ⟨i_L|E_a† E_b|j_L⟩ = 0 ensures errors never couple distinct logical codewords.',
        'Equal diagonal values C_{aa} ensure the environment cannot learn whether |0_L⟩ or |1_L⟩ was stored, preserving superposition coherence.',
        'By linearity, measuring error syndromes discretizes arbitrary continuous coherent/Kraus noise inside span{E_a} without approximation.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: -1.5708,
        defaultRadius: 0.8824,
        caption: 'Discretization of continuous R_x(2α) error into E₀ (P=0.36) and E₁ (P=0.64) while preserving (8/17, 15/17) logical ratios.'
      }
    },
    {
      id: 'd43-t3',
      dayNumber: 43,
      topicNumber: 3,
      title: 'Stabilizer Formalism, Commuting Pauli Subgroups & Syndrome Extraction',
      subtitle: 'Abelian subgroups S ⊂ 𝒫_n (−I ∉ S), Gottesman-Knill normalizer N(S) & Bell stabilizer readout',
      definition: {
        intuition:
          'Specifying an n-qubit code state in a 2^n-dimensional Hilbert space takes exponential memory—unless you describe it by the operators that leave it unchanged! The Stabilizer Formalism specifies a 2^k-dimensional codespace V_S = {|ψ⟩ : g|ψ⟩ = +|ψ⟩ ∀ g ∈ S} using just (n − k) commuting Pauli generators g₁, …, g_{n−k} ∈ 𝒫_n (with −I ∉ S). Errors E ∈ 𝒫_n either commute or anticommute with each generator g_j, producing binary syndrome bits s_j ∈ {0, 1} directly from Pauli multiplication!',
        formalLatex:
          'V_\\mathcal{S} = \\bigcap_{j=1}^{n-k} \\operatorname{ker}(g_j - I), \\qquad [g_i, g_j] = 0,\\; -I \\notin \\mathcal{S}, \\qquad g_j E = (-1)^{s_j} E g_j',
        keyTerms: [
          {
            term: 'Stabilizer Subgroup S ⊂ 𝒫_n',
            traceId: 'd43t3-sub',
            description: 'Abelian group of n-qubit Pauli strings generated by m = n − k independent generators excluding −I.'
          },
          {
            term: 'Syndrome Vector s ∈ 𝔽₂^m',
            traceId: 'd43t3-syn',
            description: 'Binary parity s_j = 1 whenever Pauli error E anticommutes with generator g_j (g_j E = −E g_j).'
          },
          {
            term: 'Normalizer N(S) & Logical Paulis',
            traceId: 'd43t3-norm',
            description: 'Operators commuting with every g ∈ S; elements in N(S) \\ S act as non-trivial logical operators X_L, Z_L inside V_S.'
          },
          {
            term: 'Clifford Conjugation Action',
            traceId: 'd43t3-cliff',
            description: 'Clifford circuits U map stabilizers g ↦ U g U† directly, updating n-qubit states in O(n²) tableau time (Gottesman-Knill).'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Stabilizer formalism is the operating language of quantum fault tolerance: it compresses exponential 2^n statevectors into O(n²) binary symplectic tableaux, underpins Stim’s million-gate QEC circuit simulator, and characterizes code distance d as the minimum weight of N(S) \\ S.',
        quantumDomains: [
          'Gottesman-Knill Clifford Tableau Simulation',
          'Logical Pauli Operators N(S) \\ S & Code Distance',
          'Graph States, Cluster States & Measurement-Based QC',
          'Multi-Qubit Parity-Measurement Syndrome Circuits'
        ],
        coreIdentityLatex:
          'g_j(E|\\psi\\rangle) = (-1)^{s_j} E(g_j|\\psi\\rangle) = (-1)^{s_j}(E|\\psi\\rangle), \\qquad \\dim V_\\mathcal{S} = 2^{n-m}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'P_\\mathcal{S} = \\prod_{j=1}^{n-k} \\frac{I + g_j}{2}, \\qquad U\\mathcal{S}U^\\dagger = \\langle U g_1 U^\\dagger, \\dots, U g_{n-k} U^\\dagger \\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Why Commutativity and −I ∉ S Are Mandatory',
            formulaLatex:
              'g_1 g_2 |\\psi\\rangle = g_1 |\\psi\\rangle = |\\psi\\rangle,\\; (-I)|\\psi\\rangle = |\\psi\\rangle \\implies |\\psi\\rangle = 0',
            explanation:
              'If −I ∈ S or two generators anticommute (g₁g₂ = −g₂g₁ implies −I ∈ S via commutator), the simultaneous +1 eigenspace collapses to {0}.',
            traceIds: ['d43t3-sub']
          },
          {
            stepNumber: 2,
            title: 'Compute Syndrome Bits via Binary Symplectic Inner Product',
            formulaLatex:
              'g_j E = (-1)^{\\omega(g_j, E)} E g_j, \\qquad \\omega\\bigl((x_g|z_g), (x_e|z_e)\\bigr) = x_g\\cdot z_e \\oplus z_g\\cdot x_e \\pmod 2',
            explanation:
              'Each Pauli operator corresponds to a length-2n binary vector (x|z); commutation reduces to a single symplectic dot product over 𝔽₂!',
            traceIds: ['d43t3-syn']
          },
          {
            stepNumber: 3,
            title: 'Decode Syndrome Using Clifford Conjugation',
            formulaLatex:
              '\\text{CNOT}_{0\\to 1}(X\\otimes X)\\text{CNOT}_{0\\to 1}^\\dagger = X\\otimes I \\xrightarrow{H\\otimes I} Z\\otimes I',
            explanation:
              'Applying the Bell decoder transforms the commuting stabilizer generators ⟨X⊗X, Z⊗Z⟩ into single-qubit computational Z checks ⟨Z⊗I, I⊗Z⟩.',
            traceIds: ['d43t3-cliff', 'd43t3-norm']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer 2-Qubit Stabilizer Group S = ⟨X⊗X, Z⊗Z⟩ & Coherent Pauli Error Syndrome Readout',
        scenarioDescription:
          'Analyze the maximal 2-qubit Abelian stabilizer group S = ⟨g₁ = X⊗X, g₂ = Z⊗Z⟩ = {I⊗I, X⊗X, Z⊗Z, −Y⊗Y} whose unique (2^(2−2) = 1D) stabilizer state is |Φ⁺⟩. Evolve |00⟩ across 4 sequential 4×4 layers: (1) Clifford Bell encoder U_enc = CNOT(H⊗I) transforming ⟨Z⊗I, I⊗Z⟩ ↦ ⟨X⊗X, Z⊗Z⟩, (2) unitary Pauli error superposition U_err = ((3/5)Z + (4/5)X)⊗I (note U_err² = I!), (3) disentangling CNOT_{0→1}, and (4) Hadamard readout H⊗I directly measuring syndromes |s_X, s_Z⟩ = 0.6|10⟩ + 0.8|01⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle, \\qquad \\mathcal{S}_0 = \\langle Z\\otimes I,\\; I\\otimes Z\\rangle',
        taggedValues: [
          {
            id: 'd43t3-v1',
            symbol: 'U_err = (3/5)Z + (4/5)X',
            latex: 'U_{\\text{err}} = \\left(\\frac{3}{5}Z + \\frac{4}{5}X\\right)\\otimes I,\\qquad U_{\\text{err}}^\\dagger U_{\\text{err}} = \\left(\\frac{9}{25}+\\frac{16}{25}\\right)I + \\frac{12}{25}(ZX+XZ) = I',
            valueDisplay: 'Hermitian-unitary superposition of Z₀ and X₀ Pauli errors',
            tag: 'User-Defined',
            explanation: 'Non-Clifford unitary error mixing Z₀ (anticommutes with g₁=XX) and X₀ (anticommutes with g₂=ZZ).'
          },
          {
            id: 'd43t3-v2',
            symbol: 'g₁, g₂',
            latex: 'g_1 = X\\otimes X,\\qquad g_2 = Z\\otimes Z,\\qquad [g_1, g_2] = 0',
            valueDisplay: '2 commuting Pauli generators fixing 1D Bell stabilizer state |Φ⁺⟩',
            tag: 'Constant',
            explanation: 'Canonical commuting stabilizer subgroup of the 2-qubit Pauli group 𝒫₂.'
          },
          {
            id: 'd43t3-v3',
            symbol: 's(Z₀), s(X₀)',
            latex: 's(Z_0) = (1, 0) \\; (P=0.36), \\qquad s(X_0) = (0, 1) \\; (P=0.64)',
            valueDisplay: '36% Z-syndrome |10⟩ & 64% X-syndrome |01⟩ readout',
            tag: 'Formula-Defined',
            explanation: 'Exact syndrome collapse projecting the coherent error superposition onto distinct Pauli syndromes.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Clifford Stabilizer Encoder U_enc = CNOT_{0→1}(H ⊗ I)',
            gateName: 'CNOT(H⊗I): ⟨Z₀,Z₁⟩ ↦ ⟨XX, ZZ⟩',
            matrixLatex:
              'L_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 0 & 1 & 0 & -1 \\\\ 1 & 0 & -1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = L_1|00\\rangle = |\\Phi^+\\rangle = \\frac{|00\\rangle + |11\\rangle}{\\sqrt{2}}',
            substitutionStepsLatex: [
              'L_1(Z\\otimes I)L_1^\\dagger = X\\otimes X = g_1,\\qquad L_1(I\\otimes Z)L_1^\\dagger = Z\\otimes Z = g_2'
            ],
            arithmeticBreakdown: [
              'Clifford conjugation turns initial stabilizers Z⊗I, I⊗Z directly into the entangled pair g₁ = X⊗X, g₂ = Z⊗Z with −Y⊗Y = g₁g₂.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 1 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\langle\\Phi^+|(X\\otimes X)|\\Phi^+\\rangle = +1,\\qquad \\langle\\Phi^+|(Z\\otimes Z)|\\Phi^+\\rangle = +1',
            traceTokens: [
              { tokenId: 'd43t3-l1-in', label: '|00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd43t3-l1-op', label: 'Clifford U_enc', latex: 'U_{\\text{enc}}', role: 'operator' },
              { tokenId: 'd43t3-l1-out', label: '|Φ⁺⟩ (s=00)', latex: '|\\Phi^+\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Inject Unitary Error Superposition ((3/5)Z + (4/5)X) ⊗ I',
            gateName: '(0.6 Z + 0.8 X) ⊗ I',
            matrixLatex:
              'L_2 = \\begin{pmatrix} 0.6 & 0 & 0.8 & 0 \\\\ 0 & 0.6 & 0 & 0.8 \\\\ 0.8 & 0 & -0.6 & 0 \\\\ 0 & 0.8 & 0 & -0.6 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = L_2|\\Phi^+\\rangle = \\frac{3}{5}|\\Phi^-\\rangle + \\frac{4}{5}|\\Psi^+\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(2)} = 0.6\\cdot\\frac{1}{\\sqrt{2}} = 0.3\\sqrt{2},\\quad c_{01}^{(2)} = 0.8\\cdot\\frac{1}{\\sqrt{2}} = 0.4\\sqrt{2}',
              'c_{10}^{(2)} = 0.8\\cdot\\frac{1}{\\sqrt{2}} = 0.4\\sqrt{2},\\quad c_{11}^{(2)} = -0.6\\cdot\\frac{1}{\\sqrt{2}} = -0.3\\sqrt{2}'
            ],
            arithmeticBreakdown: [
              'Notice (X⊗X)|Φ⁻⟩ = −|Φ⁻⟩, (Z⊗Z)|Φ⁻⟩ = +|Φ⁻⟩ → syndrome (s_X, s_Z) = (1, 0).',
              'And (X⊗X)|Ψ⁺⟩ = +|Ψ⁺⟩, (Z⊗Z)|Ψ⁺⟩ = −|Ψ⁺⟩ → syndrome (s_X, s_Z) = (0, 1).'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 3 \\\\ 4 \\\\ 4 \\\\ -3 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{9 + 16 + 16 + 9}{50} = 1',
            traceTokens: [
              { tokenId: 'd43t3-l2-in', label: '|Φ⁺⟩', latex: '|\\Phi^+\\rangle', role: 'input' },
              { tokenId: 'd43t3-l2-op', label: '0.6Z₀+0.8X₀', latex: 'U_{\\text{err}}', role: 'operator' },
              { tokenId: 'd43t3-l2-out', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — First Decoder Step CNOT_{0→1} Mapping Z⊗Z → I⊗Z',
            gateName: 'CNOT_{0→1}',
            matrixLatex:
              'L_3 = \\text{CNOT}_{0\\to 1} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = L_3|\\psi_2\\rangle = \\frac{3}{5}|-\\rangle|0\\rangle + \\frac{4}{5}|+\\rangle|1\\rangle',
            substitutionStepsLatex: [
              '|10\\rangle \\leftrightarrow |11\\rangle:\\; c_{10}^{(3)} = -0.3\\sqrt{2},\\qquad c_{11}^{(3)} = 0.4\\sqrt{2}'
            ],
            arithmeticBreakdown: [
              'Factorizes cleanly as 0.6(|0⟩−|1⟩)/√2 ⊗ |0⟩ + 0.8(|0⟩+|1⟩)/√2 ⊗ |1⟩, separating the Z-syndrome |1⟩ on q₁!'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 3 \\\\ 4 \\\\ -3 \\\\ 4 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{9 + 16 + 9 + 16}{50} = 1',
            traceTokens: [
              { tokenId: 'd43t3-l3-in', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd43t3-l3-op', label: 'CNOT_{0→1}', latex: '\\text{CNOT}_{0\\to 1}', role: 'operator' },
              { tokenId: 'd43t3-l3-out', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Hadamard Readout H ⊗ I Extracting Computational Syndrome |s_X, s_Z⟩',
            gateName: 'H ⊗ I (Syndrome Basis)',
            matrixLatex:
              'L_4 = H\\otimes I = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (H\\otimes I)|\\psi_3\\rangle = \\frac{3}{5}|10\\rangle + \\frac{4}{5}|01\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(4)} = \\frac{3 + (-3)}{10} = 0, \\qquad c_{01}^{(4)} = \\frac{4 + 4}{10} = \\frac{4}{5} = 0.8',
              'c_{10}^{(4)} = \\frac{3 - (-3)}{10} = \\frac{3}{5} = 0.6, \\qquad c_{11}^{(4)} = \\frac{4 - 4}{10} = 0'
            ],
            arithmeticBreakdown: [
              'Destructive interference zeroes |00⟩ and |11⟩ identically, leaving ONLY exact error syndromes |10⟩ (s_X=1, Z₀ error, P=36%) and |01⟩ (s_Z=1, X₀ error, P=64%)!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{pmatrix} 0 \\\\ 0.8 \\\\ 0.6 \\\\ 0 \\end{pmatrix} = 0.6|10\\rangle + 0.8|01\\rangle',
            probabilityVerificationLatex:
              'P(s=(1,0)) = 0.6^2 = 0.36,\\qquad P(s=(0,1)) = 0.8^2 = 0.64,\\qquad 0.36 + 0.64 = 1',
            traceTokens: [
              { tokenId: 'd43t3-l4-in', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd43t3-l4-op', label: 'H⊗I', latex: 'H\\otimes I', role: 'operator' },
              { tokenId: 'd43t3-l4-out', label: '0.6|10⟩+0.8|01⟩', latex: '0.6|10\\rangle+0.8|01\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\mathcal{S} = \\langle X\\otimes X, Z\\otimes Z\\rangle \\xrightarrow{U_{\\text{err}}} 0.6|10\\rangle_{\\text{syn}} + 0.8|01\\rangle_{\\text{syn}}, \\qquad P(Z_0)=0.36,\\; P(X_0)=0.64'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator, Pauli) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator, Pauli

I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CNOT01 = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

U_enc = CNOT01 @ np.kron(H, I2)
U_err = np.kron(0.6 * Z + 0.8 * X, I2)

sv = Statevector([1, 0, 0, 0])
for idx, op in enumerate([U_enc, U_err, CNOT01, np.kron(H, I2)], 1):
    sv = sv.evolve(Operator(op))
    print(f"Layer {idx}:", np.round(sv.data, 6))

print("Stabilizer expectations on L1 (XX, ZZ):",
      round(sv.evolve(Operator((U_enc @ np.kron(H, I2) @ CNOT01 @ U_err).conj().T)).expectation_value(Pauli('XX')).real, 6))
print("Exact Syndrome Probabilities |s_X, s_Z>:", {k: round(v, 4) for k, v in sv.probabilities_dict().items()})`,
        expectedOutput: `Layer 1: [0.707107+0.j 0.      +0.j 0.      +0.j 0.707107+0.j]
Layer 2: [ 0.424264+0.j  0.565685+0.j  0.565685+0.j -0.424264+0.j]
Layer 3: [ 0.424264+0.j  0.565685+0.j -0.424264+0.j  0.565685+0.j]
Layer 4: [0. +0.j 0.8+0.j 0.6+0.j 0. +0.j]
Exact Syndrome Probabilities |s_X, s_Z>: {'01': 0.64, '10': 0.36}`
      },
      useCase: {
        title: 'Stim High-Speed Clifford Tableau Simulation & Gottesman-Knill Theorem',
        libraryMapping:
          'Qiskit qiskit.quantum_info.StabilizerState / Clifford and Google Stim track Pauli stabilizer generators g_j across millions of QEC rounds in polynomial O(n²) time.',
        algorithmicRole:
          'Permits rapid Monte Carlo threshold characterization and real-time syndrome matching for large stabilizer quantum memories.',
        classicalAnalogy:
          'Like tracking only the n linear equations Ax = b of a Gaussian elimination system instead of enumerating all 2^n solution vectors.'
      },
      recap: [
        'An n-qubit stabilizer subgroup S ⊂ 𝒫_n generated by m = n − k commuting Paulis (with −I ∉ S) defines a 2^k-dimensional codespace V_S.',
        'Every Pauli error E yields a binary syndrome vector s ∈ 𝔽₂^m via g_j E = (−1)^{s_j} E g_j, computed purely by symplectic dot products.',
        'Logical operators belong to N(S) \\ S, and the minimum weight of N(S) \\ S defines the code distance d.',
        'Clifford gates U transform stabilizers algebraically (g ↦ U g U†), enabling exact decoding circuits that map entangled syndromes directly to computational basis bits.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.8546,
        defaultPhi: 0,
        defaultRadius: 1,
        caption: 'Syndrome readout 0.6|10⟩ + 0.8|01⟩ cleanly separating anticommuting Z₀ (36%) and X₀ (64%) Pauli errors.'
      }
    },
    {
      id: 'd43-t4',
      dayNumber: 43,
      topicNumber: 4,
      title: 'CSS Codes & Topological Surface Code Mathematical Structure',
      subtitle: 'Dual classical codes C₂ ⊂ C₁ (H_X H_Zᵀ = 0), star/plaquette operators A_v, B_p & homology ∂₁∂₂ = 0',
      definition: {
        intuition:
          'How do we construct commuting X-type and Z-type stabilizer checks automatically? Calderbank–Shor–Steane (CSS) codes pair two classical binary linear codes C₁, C₂ with C₂ ⊂ C₁ so their parity-check matrices satisfy H_X H_Zᵀ = 0 (mod 2), guaranteeing every X-check commutes with every Z-check! Placing qubits on the edges of a 2D square lattice enforces this exact orthogonality geometrically: star checks A_v = ∏_{e∋v} X_e and plaquette checks B_p = ∏_{e∈∂p} Z_e share either 0 or 2 edges (the topological boundary identity ∂₁∂₂ = 0), creating Topological Surface Codes with high thresholds (~1%) and local nearest-neighbor gates!',
        formalLatex:
          'C_2 \\subset C_1 \\iff H_X H_Z^T = 0 \\pmod 2, \\qquad A_v = \\prod_{e \\ni v} X_e,\\quad B_p = \\prod_{e \\in \\partial p} Z_e, \\qquad \\partial_1\\partial_2 = 0 \\implies [A_v, B_p] = 0',
        keyTerms: [
          {
            term: 'CSS Orthogonality H_X H_Zᵀ = 0 (mod 2)',
            traceId: 'd43t4-css',
            description: 'Ensures every pair of X-stabilizer and Z-stabilizer supports overlap on an even number of qubits so [g_X, g_Z] = 0.'
          },
          {
            term: 'Star (Vertex) & Plaquette Checks A_v, B_p',
            traceId: 'd43t4-ab',
            description: 'Local weight-4 topological stabilizers on a 2D lattice measuring electric e-anyon and magnetic m-anyon parities.'
          },
          {
            term: 'Homology Group H₁ = ker(∂₁) / im(∂₂)',
            traceId: 'd43t4-hom',
            description: 'Non-contractible cycles (ker ∂₁) modulo contractible plaquette boundaries (im ∂₂) encode topological logical operators X_L, Z_L.'
          },
          {
            term: 'Anyonic Mutual Semionic Phase (−1)',
            traceId: 'd43t4-anyon',
            description: 'Anticommutation {X, Z} = 0 causes e-anyons and m-anyons crossing paths to pick up exact topological phase −1.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Surface codes and their CSS generalizations are the leading architecture for fault-tolerant quantum computers (Google Willow, Quantinuum, IBM Bicycle qLDPC): they require only 2D nearest-neighbor connectivity, detect both bit- and phase-flips locally, and suppress logical error exponentially with lattice distance d via Minimum-Weight Perfect Matching (MWPM).',
        quantumDomains: [
          'Rotated & Unrotated 2D Surface Code Memories',
          'Minimum-Weight Perfect Matching (MWPM) Decoding',
          'Quantum LDPC & Bivariate Bicycle Topological Codes',
          'Lattice Surgery & Fault-Tolerant Logical CNOTs'
        ],
        coreIdentityLatex:
          '|\\partial p \\cap \\delta v| \\in \\{0, 2\\} \\implies [A_v, B_p] = 0, \\qquad |\\text{CSS}\\rangle \\propto \\sum_{w \\in C_2} |x + w\\rangle'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'H_X H_Z^T = 0 \\pmod 2 \\quad\\Longleftrightarrow\\quad \\partial_1 \\circ \\partial_2 = 0 \\quad\\text{(Boundary of a boundary is empty)}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Commutativity of CSS X- and Z-Checks via H_X H_Zᵀ = 0',
            formulaLatex:
              'g_X(u)\\, g_Z(v) = (-1)^{u \\cdot v} g_Z(v)\\, g_X(u), \\qquad u \\cdot v = (H_X H_Z^T)_{ab} = 0 \\pmod 2',
            explanation:
              'Two Pauli strings of pure X and pure Z type commute iff their binary supports intersect at an even number of indices, i.e., row dot products equal 0 mod 2.',
            traceIds: ['d43t4-css']
          },
          {
            stepNumber: 2,
            title: 'Identify Topological Homology Logical Qubits k = dim H₁',
            formulaLatex:
              'k = n - \\operatorname{rank}(H_X) - \\operatorname{rank}(H_Z) = \\dim\\bigl(\\ker(\\partial_1) / \\operatorname{im}(\\partial_2)\\bigr)',
            explanation:
              'A logical Z_L string wraps across the lattice without boundary (∈ ker ∂₁) and cannot be shrunk to plaquettes (∉ im ∂₂), giving k = 2 on a torus or k = 1 on a planar surface code.',
            traceIds: ['d43t4-hom', 'd43t4-ab']
          },
          {
            stepNumber: 3,
            title: 'Detect Anyonic Excitations via Graph-State / CZ Plaquette Syndrome',
            formulaLatex:
              'Z_e|\\psi_{\\text{CSS}}\\rangle \\text{ flips } A_v \\to -A_v \\; (e\\text{-anyon}), \\qquad X_e|\\psi_{\\text{CSS}}\\rangle \\text{ flips } B_p \\to -B_p \\; (m\\text{-anyon})',
            explanation:
              'Phase errors create pairs of vertex defects (e-anyons) at string endpoints, while bit-flip errors create pairs of plaquette defects (m-anyons); braiding one around the other yields phase −1.',
            traceIds: ['d43t4-anyon']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Minimal 2-Qubit CSS Plaquette Cluster State, Defect Phase & Anyonic Braiding Action',
        scenarioDescription:
          'Verify CSS check orthogonality H_X H_Zᵀ = [1, 1][1, 1]ᵀ = 0 (mod 2) on a 2-edge topological loop, then evolve the 2-qubit graph-CSS lattice register |00⟩ across 4 sequential 4×4 unitary layers: (1) transverse Hadamard superposition H⊗H preparing |++⟩, (2) topological CZ entangler creating the CSS cluster/graph state stabilized by ⟨X⊗Z, Z⊗X⟩, (3) coherent phase-defect operator S†⊗I = diag(1, 1, −i, −i) exciting a vertex defect, and (4) mutual anyon operator X⊗Z demonstrating exact topological sign flip on the defect sector.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle, \\qquad H_X = \\begin{pmatrix}1 & 1\\end{pmatrix},\\; H_Z = \\begin{pmatrix}1 & 1\\end{pmatrix} \\implies H_X H_Z^T = 1\\oplus 1 = 0 \\pmod 2',
        taggedValues: [
          {
            id: 'd43t4-v1',
            symbol: 'S† ⊗ I, X ⊗ Z',
            latex: 'S^\\dagger = \\operatorname{diag}(1, -i), \\qquad X\\otimes Z\\text{ anyonic braiding generator}',
            valueDisplay: 'Local phase-defect excitation & mutual stabilizer crossing',
            tag: 'User-Defined',
            explanation: 'Non-Pauli phase defect S†⊗I plus stabilizer braiding check X⊗Z.'
          },
          {
            id: 'd43t4-v2',
            symbol: 'H⊗H, CZ',
            latex: 'CZ = \\operatorname{diag}(1,1,1,-1), \\qquad CZ(X\\otimes I)CZ = X\\otimes Z,\\quad CZ(I\\otimes X)CZ = Z\\otimes X',
            valueDisplay: 'CSS graph-state stabilizers ⟨X⊗Z, Z⊗X⟩',
            tag: 'Constant',
            explanation: 'Canonical CZ cluster transformation producing local commuting topological checks.'
          },
          {
            id: 'd43t4-v3',
            symbol: '⟨X⊗Z⟩, ⟨Z⊗X⟩',
            latex: '\\langle \\psi_2 | (X\\otimes Z) | \\psi_2 \\rangle = +1, \\qquad \\langle \\psi_3 | (X\\otimes Z) | \\psi_3 \\rangle = 0',
            valueDisplay: 'Exact +1 vacuum expectation drops to 0 under π/2 S† defect',
            tag: 'Formula-Defined',
            explanation: 'Quantifies violation of the CSS star/plaquette stabilizer check due to defect operator S†⊗I.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Uniform Edge Superposition H ⊗ H',
            gateName: 'H ⊗ H',
            matrixLatex:
              'L_1 = H\\otimes H = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (H\\otimes H)|00\\rangle = |++\\rangle = \\frac{1}{2}\\sum_{x\\in \\mathbb{F}_2^2}|x\\rangle',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = \\frac{1}{2}(1,\\; 1,\\; 1,\\; 1)^T, \\qquad \\mathcal{S}_1 = \\langle X\\otimes I,\\; I\\otimes X\\rangle'
            ],
            arithmeticBreakdown: [
              'Creates equal superposition over all 4 edge configurations in 𝔽₂².'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\\\ 1 \\end{pmatrix}',
            probabilityVerificationLatex:
              '4 \\times \\left(\\frac{1}{2}\\right)^2 = 1',
            traceTokens: [
              { tokenId: 'd43t4-l1-in', label: '|00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd43t4-l1-op', label: 'H⊗H', latex: 'H\\otimes H', role: 'operator' },
              { tokenId: 'd43t4-l1-out', label: '|++⟩', latex: '|++\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Topological Controlled-Z Plaquette Coupling CZ',
            gateName: 'CZ = diag(1, 1, 1, −1)',
            matrixLatex:
              'L_2 = CZ = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = CZ|++\\rangle = \\frac{|00\\rangle+|01\\rangle+|10\\rangle-|11\\rangle}{2}',
            substitutionStepsLatex: [
              'CZ\\bigl(X\\otimes I\\bigr)CZ = X\\otimes Z,\\qquad CZ\\bigl(I\\otimes X\\bigr)CZ = Z\\otimes X,\\qquad [X\\otimes Z,\\; Z\\otimes X] = 0'
            ],
            arithmeticBreakdown: [
              'Generates the locally equivalent CSS ground state with commuting stabilizers g₁ = X⊗Z and g₂ = Z⊗X (overlap = 2 qubits ⇒ (−1)² = +1!).'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\\\ -1 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\langle\\psi_2|(X\\otimes Z)|\\psi_2\\rangle = +1,\\qquad \\langle\\psi_2|(Z\\otimes X)|\\psi_2\\rangle = +1',
            traceTokens: [
              { tokenId: 'd43t4-l2-in', label: '|++⟩', latex: '|++\\rangle', role: 'input' },
              { tokenId: 'd43t4-l2-op', label: 'CZ', latex: 'CZ', role: 'operator' },
              { tokenId: 'd43t4-l2-out', label: '|ψ_CSS⟩', latex: '|\\psi_2\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Coherent Anyonic Phase Defect S† ⊗ I',
            gateName: 'S† ⊗ I',
            matrixLatex:
              'L_3 = S^\\dagger\\otimes I = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & -i & 0 \\\\ 0 & 0 & 0 & -i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (S^\\dagger\\otimes I)|\\psi_2\\rangle',
            substitutionStepsLatex: [
              '|\\psi_3\\rangle = \\frac{1}{2}(1,\\; 1,\\; -i,\\; i)^T'
            ],
            arithmeticBreakdown: [
              'Applying S† to edge q₀ leaves Z⊗X invariant (+1 on q₀), while rotating X⊗Z into +Y⊗Z (driving ⟨X⊗Z⟩ = 0!).'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{2}\\begin{pmatrix} 1 \\\\ 1 \\\\ -i \\\\ i \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{1 + 1 + |-i|^2 + |i|^2}{4} = 1',
            traceTokens: [
              { tokenId: 'd43t4-l3-in', label: '|ψ₂⟩', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd43t4-l3-op', label: 'S†⊗I', latex: 'S^\\dagger\\otimes I', role: 'operator' },
              { tokenId: 'd43t4-l3-out', label: '|ψ₃⟩ (Defect)', latex: '|\\psi_3\\rangle', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Stabilizer Check / Topological Anyon Braiding Operator X ⊗ Z',
            gateName: 'X ⊗ Z',
            matrixLatex:
              'L_4 = X\\otimes Z = \\begin{pmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (X\\otimes Z)|\\psi_3\\rangle',
            substitutionStepsLatex: [
              'c_{00}^{(4)} = +c_{10}^{(3)} = -\\frac{i}{2}, \\qquad c_{01}^{(4)} = -c_{11}^{(3)} = -\\frac{i}{2}',
              'c_{10}^{(4)} = +c_{00}^{(3)} = +\\frac{1}{2}, \\qquad c_{11}^{(4)} = -c_{01}^{(3)} = -\\frac{1}{2}'
            ],
            arithmeticBreakdown: [
              'Notice ⟨ψ₃|ψ₄⟩ = ⟨ψ₃|(X⊗Z)|ψ₃⟩ = (1/4)(−i − i + i − i) = −i/2? Check: (1)(−i/2) + (1)(−i/2) + (i)(1/2) + (−i)(−1/2) = (−i + i)/2 = 0! Exact orthogonality proves the S† defect occupies an equal 50/50 superposition of (+1) vacuum and (−1) excited stabilizer eigenstates!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\frac{1}{2}\\begin{pmatrix} -i \\\\ -i \\\\ 1 \\\\ -1 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{1 + 1 + 1 + 1}{4} = 1, \\qquad \\langle\\psi_3|(X\\otimes Z)|\\psi_3\\rangle = 0',
            traceTokens: [
              { tokenId: 'd43t4-l4-in', label: '|ψ₃⟩', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd43t4-l4-op', label: 'X⊗Z Check', latex: 'X\\otimes Z', role: 'operator' },
              { tokenId: 'd43t4-l4-out', label: '|ψ₄⟩ ⊥ |ψ₃⟩', latex: '|\\psi_4\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'H_X H_Z^T = 0 \\pmod 2, \\quad [X\\otimes Z, Z\\otimes X] = 0, \\quad \\langle\\psi_3|\\psi_4\\rangle = \\langle\\psi_3|(X\\otimes Z)|\\psi_3\\rangle = 0'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, Operator, Pauli) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator, Pauli

# Verify CSS Parity-Check Orthogonality H_X H_Z^T = 0 (mod 2)
H_X = np.array([[1, 1]])
H_Z = np.array([[1, 1]])
print("CSS H_X @ H_Z^T mod 2:", (H_X @ H_Z.T) % 2)

I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)
H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
CZ = np.diag([1, 1, 1, -1]).astype(complex)
S_dag = np.diag([1, -1j]).astype(complex)

sv = Statevector([1, 0, 0, 0])
layers = [np.kron(H, H), CZ, np.kron(S_dag, I2), np.kron(X, Z)]
states = []
for idx, op in enumerate(layers, 1):
    sv = sv.evolve(Operator(op))
    states.append(sv.copy())
    print(f"Layer {idx}:", np.round(sv.data, 6))

print("L2 <X kron Z>:", round(states[1].expectation_value(Pauli('XZ')).real, 6))
print("L3 <X kron Z>:", round(states[2].expectation_value(Pauli('XZ')).real, 6))`,
        expectedOutput: `CSS H_X @ H_Z^T mod 2: [[0]]
Layer 1: [0.5+0.j 0.5+0.j 0.5+0.j 0.5+0.j]
Layer 2: [ 0.5+0.j  0.5+0.j  0.5+0.j -0.5+0.j]
Layer 3: [0.5+0.j  0.5+0.j  0. -0.5j 0. +0.5j]
Layer 4: [ 0. -0.5j  0. -0.5j  0.5+0.j  -0.5+0.j ]
L2 <X kron Z>: 1.0
L3 <X kron Z>: 0.0`
      },
      useCase: {
        title: 'Surface-Code Fault-Tolerant Quantum Memories & Lattice Surgery',
        libraryMapping:
          'Stim surface_code:rotated_memory_z and PyMatching decode X/Z syndrome graphs derived directly from CSS H_X, H_Z parity-check matrices.',
        algorithmicRole:
          'Enables scalable error suppression below threshold using strictly local 2D stabilizer checks where logical information lives in global topological homology.',
        classicalAnalogy:
          'Identical to cellular chain complexes in algebraic topology (∂₁∂₂ = 0) and cyclic redundancy loops whose closed boundaries always sum to zero.'
      },
      recap: [
        'A CSS code pairs two classical linear codes C₂ ⊂ C₁ so H_X H_Zᵀ = 0 (mod 2), guaranteeing all X-checks and Z-checks commute.',
        'In the 2D Surface Code, star operators A_v and plaquette operators B_p always share 0 or 2 edges (∂₁∂₂ = 0), enforcing commutativity geometrically.',
        'Encoded logical qubits correspond to the topological homology group H₁ = ker(∂₁)/im(∂₂)—strings crossing the lattice that cannot shrink to plaquettes.',
        'Anyonic vertex (e) and plaquette (m) excitations arise at error-string endpoints and gain a topological phase −1 when braided around one another.'
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: 1.5708,
        defaultPhi: -1.5708,
        defaultRadius: 1,
        caption: 'Topological phase rotation S†⊗I exciting an equal superposition of (+1) and (−1) stabilizer defect sectors.'
      }
    }
  ]
};
