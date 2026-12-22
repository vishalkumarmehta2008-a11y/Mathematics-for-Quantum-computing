import { DayModule } from '../types/syllabus';

export const day6Module: DayModule = {
  dayNumber: 6,
  phaseTitle: 'Phase 1: Foundational Mathematics & Complex Numbers (Days 1–7)',
  dayTheme: "Euclidean GCD, Modular Multiplicative Inverses, Euler’s Totient φ(n) Periodicity & Continued Fractions for Shor's Algorithm",
  auditSummaryFromPrevDay:
    'Previous Day Audit (Day 5 Verified): Audited all 4 topics of Day 5 against all 7 mandatory sections, 4x4 2-qubit operators, 4 sequential layers with full formula repetition per layer, value tags ([User-Defined], [Constant], [Formula-Defined]), and Python Qiskit output match. 100% compliant.',
  topics: [
    {
      id: 'd6-t1',
      dayNumber: 6,
      topicNumber: 1,
      title: 'Divisibility, Prime Numbers & Euclidean Algorithm for GCD',
      subtitle: 'Fundamental Theorem of Arithmetic N = p·q, Euclidean division a = q·b + r, and Shor’s final factor extraction gcd(a^(r/2) ± 1, N)',
      definition: {
        intuition:
          'An integer d divides a (written d | a) if a = k·d for some integer k. Every composite RSA modulus N = p·q factors uniquely into primes. Euclid’s Algorithm computes the greatest common divisor gcd(a, b) in O(log b) division steps using the recurrence gcd(a, b) = gcd(b, a mod b) until the remainder hits 0.',
        formalLatex:
          'a = q \\cdot b + r \\; (0 \\le r < b) \\implies \\gcd(a, b) = \\gcd(b, a \\bmod b), \\quad p, q = \\gcd(a^{r/2} \\pm 1, N)',
        keyTerms: [
          {
            term: 'Euclidean Division Recurrence',
            traceId: 'd6t1-euclid',
            description: 'gcd(a, b) = gcd(b, a mod b) rapidly isolates shared prime factors without factoring.',
          },
          {
            term: 'Coprimality Condition gcd(a, N) = 1',
            traceId: 'd6t1-coprime',
            description: 'Required precondition for a to generate a reversible unitary modular multiplication gate mod N.',
          },
          {
            term: "Shor's Difference-of-Squares GCD",
            traceId: 'd6t1-shor-gcd',
            description: 'Once period r is even, a^r - 1 = (a^(r/2) - 1)(a^(r/2) + 1) ≡ 0 (mod N), so gcd(a^(r/2) ± 1, N) splits N = p·q.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'Euclidean GCD plays two decisive roles in Shor’s Quantum Factoring Algorithm: (1) Before running the quantum processor, we classically check gcd(a, N) = 1 to ensure the modular multiplication operator U_a|y⟩ = |(ay) mod N⟩ is invertible and unitary; (2) After the quantum circuit finds the even order r of a mod N, we run Euclid’s algorithm on gcd(a^(r/2) - 1, N) and gcd(a^(r/2) + 1, N) to extract the prime factors p and q.',
        quantumDomains: [
          'Pre-Quantum Coprimality Verification gcd(a, N) = 1 for Unitary Oracle Construction',
          'Post-Quantum Factor Extraction: p = gcd(a^(r/2) - 1, N), q = gcd(a^(r/2) + 1, N)',
          'Subspace Permutation Cycle Decomposition Controlled by Divisibility',
        ],
        coreIdentityLatex:
          'a^r \\equiv 1 \\pmod N \\implies N \\mid (a^{r/2} - 1)(a^{r/2} + 1) \\implies p, q = \\gcd(a^{r/2} \\mp 1, N)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'r_{k-1} = q_k r_k + r_{k+1} \\implies \\gcd(a, N) = r_{\\text{last non-zero}}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Coprimality gcd(a, N) = 1 via 4-Step Euclidean Division Chain',
            formulaLatex:
              '\\gcd(21, 8): \\; 21 = 2(8) + 5 \\to 8 = 1(5) + 3 \\to 5 = 1(3) + 2 \\to 3 = 1(2) + 1 \\to 2 = 2(1) + 0 \\implies \\gcd(21, 8) = 1',
            explanation:
              'The last non-zero remainder is 1, proving 8 and 21 are coprime.',
            traceIds: ['d6t1-euclid', 'd6t1-coprime'],
          },
          {
            stepNumber: 2,
            title: 'Extract Prime Factors of N = 21 Using Euclidean GCD on Shor’s Half-Period Terms (a = 2, r = 6)',
            formulaLatex:
              'a^{r/2} = 2^{6/2} = 2^3 = 8 \\implies \\gcd(8 - 1, 21) = \\gcd(7, 21) = 7, \\quad \\gcd(8 + 1, 21) = \\gcd(9, 21) = 3',
            explanation:
              'For gcd(21, 9): 21 = 2(9) + 3, and 9 = 3(3) + 0, yielding the prime factor q = 3 and p = 7 (3 × 7 = 21).',
            traceIds: ['d6t1-shor-gcd', 'd6t1-l4'],
          },
          {
            stepNumber: 3,
            title: 'Embed Coprime Remainder Sequence into a 2-Qubit 4×4 Subspace Permutation',
            formulaLatex:
              '\\mathcal{S} = \\{|1\\rangle, |2\\rangle, |4\\rangle, |8\\rangle\\} \\subset \\mathbb{Z}_{15}^* \\longleftrightarrow \\{|00\\rangle, |01\\rangle, |10\\rangle, |11\\rangle\\}',
            explanation:
              'The 4 coprime powers of a = 2 modulo N = 15 ({1, 2, 4, 8}) map bijectively onto the 4 basis states of a 2-qubit register.',
            traceIds: ['d6t1-coprime', 'd6t1-l1'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Coprime Subspace Evolution (a = 2, N = 15) & Euclidean GCD Prime Factor Extraction',
        scenarioDescription:
          'In Shor’s algorithm for N = 15 = 3 × 5 with coprime base a = 2 (gcd(2, 15) = 1), the modular multiplication operator U_{×2 mod 15} cycles through the 4-state coprime subspace {|x=1⟩, |x=2⟩, |x=4⟩, |x=8⟩}, encoded as our 2-qubit basis {|00⟩, |01⟩, |10⟩, |11⟩}. Starting from |ψ₀⟩ = [0.6, 0.8, 0, 0]ᵀ, we evolve through 4 sequential applications of U_{×2 mod 15} (4 layers) and execute the Euclidean GCD steps to factor 15.',
        initialStateLatex:
          '|\\psi_0\\rangle = 0.6|x=1\\rangle + 0.8|x=2\\rangle = \\begin{bmatrix} 0.6 \\\\ 0.8 \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd6t1-v1',
            symbol: 'N = 15,\\; a = 2',
            latex: 'N = 15,\\; a = 2 \\quad (\\gcd(2, 15) = 1)',
            valueDisplay: 'N = 15, a = 2',
            tag: 'User-Defined',
            explanation: 'Composite integer to factor and chosen coprime base.',
          },
          {
            id: 'd6t1-v2',
            symbol: '\\{1, 2, 4, 8\\} \\pmod{15}',
            latex: '2^0=1,\\; 2^1=2,\\; 2^2=4,\\; 2^3=8,\\; 2^4=16\\equiv 1\\pmod{15}',
            valueDisplay: '4-Element Coprime Orbit',
            tag: 'Constant',
            explanation: 'Exact orbit of 2^k mod 15 forming the 4-dimensional 2-qubit basis.',
          },
          {
            id: 'd6t1-v3',
            symbol: 'p, q = \\gcd(2^{4/2} \\mp 1, 15)',
            latex: 'p = \\gcd(3, 15) = 3,\\quad q = \\gcd(5, 15) = 5',
            valueDisplay: 'p = 3, q = 5',
            tag: 'Formula-Defined',
            explanation: 'Prime factors extracted via Euclid’s GCD algorithm from period r = 4.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: First Coprime Multiplication Step U₁ = U_{×2 mod 15} on |ψ₀⟩',
            gateName: 'U₁ = U_{×2 mod 15} (1→2→4→8→1)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad U_1 |2^k \\bmod 15\\rangle = |2^{k+1} \\bmod 15\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} \\;(|x=1\\rangle) = \\psi_{0,3} = 0',
              '\\psi_{1,1} \\;(|x=2\\rangle) = \\psi_{0,0} = 0.6',
              '\\psi_{1,2} \\;(|x=4\\rangle) = \\psi_{0,1} = 0.8',
              '\\psi_{1,3} \\;(|x=8\\rangle) = \\psi_{0,2} = 0',
            ],
            arithmeticBreakdown: [
              'Euclidean check gcd(15, 2): 15 = 7(2) + 1, 2 = 2(1) + 0 → gcd = 1 (guarantees U₁ is unitary)',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0 \\\\ 0.6 \\\\ 0.8 \\\\ 0 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0 + 0.36 + 0.64 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd6t1-coprime', label: 'gcd(15, 2) = 1 → Unitary U₁', latex: '\\gcd(15,2)=1', role: 'intermediate' },
              { tokenId: 'd6t1-l1', label: '|ψ₁⟩ = [0, 0.6, 0.8, 0]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Half-Period Multiplication Step U₂ = U_{×2 mod 15} Reaching a^(r/2) = 2² = 4',
            gateName: 'U₂ = U_{×2 mod 15}',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle = U_1^2 |\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,0} = 0,\\quad \\psi_{2,1} = 0,\\quad \\psi_{2,2} \\;(|x=4\\rangle) = 0.6,\\quad \\psi_{2,3} \\;(|x=8\\rangle) = 0.8',
            ],
            arithmeticBreakdown: [
              'At k = r/2 = 2, 2² mod 15 = 4 ≠ -1 (mod 15), which satisfies Shor’s non-trivial root condition!',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0 \\\\ 0 \\\\ 0.6 \\\\ 0.8 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd6t1-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd6t1-l2', label: '|ψ₂⟩ = [0, 0, 0.6, 0.8]ᵀ (a^(r/2)=4)', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Third Multiplication Step U₃ = U_{×2 mod 15} Reaching 2³ = 8 mod 15',
            gateName: 'U₃ = U_{×2 mod 15}',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle = U_1^3 |\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} \\;(|x=1\\rangle) = 0.8 \\quad (8\\times 2 = 16 \\equiv 1 \\pmod{15})',
              '\\psi_{3,1} = 0,\\quad \\psi_{3,2} = 0,\\quad \\psi_{3,3} \\;(|x=8\\rangle) = 0.6',
            ],
            arithmeticBreakdown: [
              'Amplitude 0.8 wraps around from |x=8⟩ to |x=1⟩ because 2×8 = 16 = 1(15) + 1',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.8 \\\\ 0 \\\\ 0 \\\\ 0.6 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.64 + 0.36 = 1.00',
            traceTokens: [
              { tokenId: 'd6t1-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd6t1-euclid', label: '16 = 1(15) + 1', latex: '16 \\equiv 1 \\pmod{15}', role: 'intermediate' },
              { tokenId: 'd6t1-l3', label: '|ψ₃⟩ = [0.8, 0, 0, 0.6]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Full-Period Closure U₄ = U_{×2 mod 15} (r = 4) & Euclidean GCD Prime Factoring',
            gateName: 'U₄ = U_{×2 mod 15} (U₁⁴ = I₄)',
            matrixLatex:
              'U_4 = \\begin{bmatrix} 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle = U_1^4 |\\psi_0\\rangle = |\\psi_0\\rangle \\implies r = 4',
            substitutionStepsLatex: [
              '|\\psi_4\\rangle = [0.6, 0.8, 0, 0]^T = |\\psi_0\\rangle \\implies \\text{period } r = 4',
              'a^{r/2} - 1 = 2^2 - 1 = 3 \\implies \\gcd(15, 3): 15 = 5(3) + 0 \\implies p = 3',
              'a^{r/2} + 1 = 2^2 + 1 = 5 \\implies \\gcd(15, 5): 15 = 3(5) + 0 \\implies q = 5',
            ],
            arithmeticBreakdown: [
              'Exact state recurrence after r = 4 layers confirms period r = 4; Euclidean GCD extracts 15 = 3 × 5',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.6 \\\\ 0.8 \\\\ 0 \\\\ 0 \\end{bmatrix} = |\\psi_0\\rangle, \\quad p = \\gcd(3, 15) = 3,\\; q = \\gcd(5, 15) = 5',
            probabilityVerificationLatex:
              '0.36 + 0.64 = 1.00',
            traceTokens: [
              { tokenId: 'd6t1-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd6t1-shor-gcd', label: 'gcd(2²-1, 15) = 3, gcd(2²+1, 15) = 5', latex: 'p=3, q=5', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'U_{\\times 2 \\bmod 15}^4 = I_4 \\implies r = 4 \\implies p = \\gcd(2^2 - 1, 15) = 3,\\; q = \\gcd(2^2 + 1, 15) = 5',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import math
import numpy as np
from qiskit.quantum_info import Statevector, Operator

N, a = 15, 2
print("Pre-check coprimality gcd(a, N):", math.gcd(a, N))

psi0 = Statevector(np.array([0.6, 0.8, 0.0, 0.0], dtype=complex))

# 4x4 cyclic permutation on coprime orbit {|1>, |2>, |4>, |8>}
U_mod2 = Operator(np.array([
    [0, 0, 0, 1],
    [1, 0, 0, 0],
    [0, 1, 0, 0],
    [0, 0, 1, 0]
], dtype=complex))

psi1 = psi0.evolve(U_mod2)
psi2 = psi1.evolve(U_mod2)
psi3 = psi2.evolve(U_mod2)
psi4 = psi3.evolve(U_mod2)

r = 4  # Period where psi4 == psi0
half_pow = (a ** (r // 2))
p = math.gcd(half_pow - 1, N)
q = math.gcd(half_pow + 1, N)

print("Layer 1 Statevector:", np.round(psi1.data, 4))
print("Layer 2 Statevector:", np.round(psi2.data, 4))
print("Layer 3 Statevector:", np.round(psi3.data, 4))
print("Layer 4 Statevector (Recurrence):", np.round(psi4.data, 4))
print(f"Extracted Prime Factors of {N}: p = {p}, q = {q}")`,
        expectedOutput: `Pre-check coprimality gcd(a, N): 1
Layer 1 Statevector: [0. +0.j 0.6+0.j 0.8+0.j 0. +0.j]
Layer 2 Statevector: [0. +0.j 0. +0.j 0.6+0.j 0.8+0.j]
Layer 3 Statevector: [0.8+0.j 0. +0.j 0. +0.j 0.6+0.j]
Layer 4 Statevector (Recurrence): [0.6+0.j 0.8+0.j 0. +0.j 0. +0.j]
Extracted Prime Factors of 15: p = 3, q = 5`,
      },
      useCase: {
        title: "Shor's Algorithm Classical Post-Processing (`math.gcd(a**(r//2) ± 1, N)`)",
        libraryMapping:
          'In Qiskit’s Shor implementation and Cirq’s factoring tutorial, `math.gcd(a, N)` is executed before building the quantum circuit to ensure unitarity of the modular multiplier, and `math.gcd(pow(a, r // 2, N) - 1, N)` is executed immediately after QPE period extraction.',
        algorithmicRole:
          'Bridges quantum period-finding (BQP) with integer prime factorization, breaking RSA public-key cryptography.',
        classicalAnalogy:
          'Used in RSA key generation to verify that public exponent e is coprime to Euler’s totient φ(N).',
      },
      recap: [
        'Euclidean Algorithm: gcd(a, b) = gcd(b, a mod b) terminates in O(log b) steps.',
        'A modular multiplier |y⟩ ↦ |(a·y) mod N⟩ is unitary if and only if gcd(a, N) = 1.',
        'If a^r ≡ 1 (mod N) with r even and a^(r/2) ≢ -1 (mod N), then gcd(a^(r/2) ± 1, N) yields prime factors of N.',
        'For N = 15 and a = 2, the period is r = 4, giving gcd(2² - 1, 15) = 3 and gcd(2² + 1, 15) = 5.',
      ],
      visualizationConfig: {
        mode: 'shor-periodicity',
        defaultTheta: 1.0,
        defaultPhi: 2.0,
        defaultRadius: 1.0,
        modBase: 2,
        modN: 15,
        caption: "Euclidean GCD Remainder Cascade & Shor's Coprime Orbit {1, 2, 4, 8} mod 15",
      },
    },
    {
      id: 'd6-t2',
      dayNumber: 6,
      topicNumber: 2,
      title: "Modular Multiplicative Inverse & Fermat's Little Theorem",
      subtitle: 'Extended Euclidean Bezout identity a·x + N·y = 1, modular inverse a⁻¹ mod N, and Fermat’s a^(p-1) ≡ 1 (mod p)',
      definition: {
        intuition:
          'The modular multiplicative inverse of a modulo N is an integer a⁻¹ ∈ {1, ..., N-1} such that (a · a⁻¹) ≡ 1 (mod N). It exists if and only if gcd(a, N) = 1, and can be found via the Extended Euclidean Algorithm (Bézout’s Identity: a·x + N·y = 1) or, when N = p is prime, via Fermat’s Little Theorem: a^(p-1) ≡ 1 (mod p) ⇒ a⁻¹ ≡ a^(p-2) (mod p).',
        formalLatex:
          'a \\cdot a^{-1} \\equiv 1 \\pmod N \\iff \\gcd(a, N) = 1, \\quad \\text{For prime } p \\nmid a: a^{p-1} \\equiv 1 \\pmod p \\implies a^{-1} \\equiv a^{p-2} \\pmod p',
        keyTerms: [
          {
            term: 'Modular Multiplicative Inverse a⁻¹ mod N',
            traceId: 'd6t2-inv',
            description: 'Unique residue x ∈ Z_N* satisfying (a · x) mod N = 1, required for reversible modular uncomputation.',
          },
          {
            term: 'Bézout Identity a·x + N·y = 1',
            traceId: 'd6t2-bezout',
            description: 'Back-substituting Euclidean division equations expresses 1 as a linear combination of a and N.',
          },
          {
            term: "Fermat's Little Theorem a^(p-1) ≡ 1 (mod p)",
            traceId: 'd6t2-fermat',
            description: 'For prime p, raising any non-zero residue to p - 2 gives its exact modular inverse a^(p-2) mod p.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'To implement an in-place unitary modular multiplier |y⟩ ↦ |(a·y) mod N⟩ without leaving entangled garbage in ancilla registers, Vedral-Barenco-Ekert (VBE) and Beauregard quantum circuits first compute |y⟩|(a·y) mod N⟩, swap the two registers to |(a·y) mod N⟩|y⟩, and then uncompute the second register using the modular multiplicative inverse a⁻¹ mod N: |z⟩|y - (a⁻¹·z) mod N⟩ = |z⟩|0⟩!',
        quantumDomains: [
          'Beauregard In-Place Modular Multiplier Uncomputation Using a⁻¹ mod N',
          'Adjoint of Modular Multiplication Gate: (U_{×a mod N})† = U_{×(a⁻¹ mod N)}',
          'Elliptic Curve Quantum Discrete Logarithm Division Circuits over GF(p)',
        ],
        coreIdentityLatex:
          '|y\\rangle|0\\rangle \\xrightarrow{+a y} |y\\rangle|(ay)\\bmod N\\rangle \\xrightarrow{\\text{SWAP}} |(ay)\\bmod N\\rangle|y\\rangle \\xrightarrow{-a^{-1}(\\cdot)} |(ay)\\bmod N\\rangle|0\\rangle',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'a x + N y = 1 \\implies a^{-1} \\equiv x \\pmod N, \\quad U_{\\times a}^\\dagger = U_{\\times a}^{-1} = U_{\\times (a^{-1} \\bmod N)}',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Modular Inverse of a = 3 mod N = 5 via Extended Euclidean Back-Substitution',
            formulaLatex:
              '5 = 1(3) + 2,\\quad 3 = 1(2) + 1 \\implies 1 = 3 - 1(5 - 3) = 2(3) - 1(5) \\implies 3^{-1} \\equiv 2 \\pmod 5',
            explanation:
              'Verification: 3 × 2 = 6 = 1(5) + 1 ≡ 1 (mod 5).',
            traceIds: ['d6t2-bezout', 'd6t2-inv', 'd6t2-l1'],
          },
          {
            stepNumber: 2,
            title: "Verify the Same Inverse via Fermat's Little Theorem for Prime p = 5",
            formulaLatex:
              '3^{p-1} = 3^{4} = 81 = 16(5) + 1 \\equiv 1 \\pmod 5 \\implies 3^{-1} \\equiv 3^{p-2} = 3^{3} = 27 \\equiv 2 \\pmod 5',
            explanation:
              'Fermat’s Little Theorem gives 3³ mod 5 = 27 mod 5 = 2, matching the Bézout inverse.',
            traceIds: ['d6t2-fermat', 'd6t2-l2'],
          },
          {
            stepNumber: 3,
            title: 'Construct Inverse Permutation Matrices U_{×3 mod 5} and U_{×2 mod 5} on Non-Zero Residues {1, 2, 3, 4}',
            formulaLatex:
              'U_{\\times 3 \\bmod 5} \\cdot U_{\\times 2 \\bmod 5} = U_{\\times (3\\cdot 2) \\bmod 5} = U_{\\times 1 \\bmod 5} = I_4',
            explanation:
              'The 4 non-zero residues modulo prime p = 5 ({1, 2, 3, 4}) form a 4-dimensional 2-qubit space where U_{×2} is the exact matrix inverse of U_{×3}.',
            traceIds: ['d6t2-inv', 'd6t2-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: "4-Layer Fermat's Little Theorem Cycle & Modular Inverse Uncomputation (p = 5, a = 3, a⁻¹ = 2)",
        scenarioDescription:
          'We encode the 4 non-zero residue classes of ℤ₅* = {1, 2, 3, 4} into a 2-qubit register {|00⟩=|1⟩, |01⟩=|2⟩, |10⟩=|3⟩, |11⟩=|4⟩} with initial state |ψ₀⟩ = [0.3, 0.4, 0.5i, 0.5 + 0.5i]ᵀ. We apply U_{×3 mod 5} in Layer 1, U_{×2 mod 5} (the modular inverse 3⁻¹ ≡ 2 mod 5) in Layer 2 to prove exact uncomputation, and then verify Fermat’s Little Theorem 3^(5-1) = 3⁴ ≡ 1 (mod 5) via U_{×3² mod 5} = U_{×4 mod 5} across Layers 3 and 4.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.3 \\\\ 0.4 \\\\ 0.5i \\\\ 0.5 + 0.5i \\end{bmatrix} \\begin{array}{l} \\leftarrow r=1 \\\\ \\leftarrow r=2 \\\\ \\leftarrow r=3 \\\\ \\leftarrow r=4 \\end{array}',
        taggedValues: [
          {
            id: 'd6t2-v1',
            symbol: 'p = 5,\\; a = 3',
            latex: 'p = 5 \\text{ (prime)},\\quad a = 3 \\in \\mathbb{Z}_5^*',
            valueDisplay: 'p = 5, a = 3',
            tag: 'User-Defined',
            explanation: 'Prime modulus p = 5 (giving 4 non-zero residues for our 4×4 2-qubit system) and multiplier a = 3.',
          },
          {
            id: 'd6t2-v2',
            symbol: 'a^{-1} = 3^{5-2} \\bmod 5 = 2',
            latex: 'a^{-1} \\equiv 3^3 = 27 \\equiv 2 \\pmod 5',
            valueDisplay: 'a⁻¹ = 2 (mod 5)',
            tag: 'Formula-Defined',
            explanation: 'Modular multiplicative inverse calculated via Fermat’s Little Theorem and Bézout’s Identity.',
          },
          {
            id: 'd6t2-v3',
            symbol: '3^4 \\equiv 1 \\pmod 5',
            latex: 'a^{p-1} = 3^4 = 81 \\equiv 1 \\pmod 5',
            valueDisplay: '1 (Fermat Identity)',
            tag: 'Constant',
            explanation: 'Fermat exponent p - 1 = 4.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Forward Modular Multiplier U₁ = U_{×3 mod 5} on ℤ₅* = {1, 2, 3, 4}',
            gateName: 'U₁ = U_{×3 mod 5} (1→3, 2→1, 3→4, 4→2)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_{\\times 3 \\bmod 5}|\\psi_0\\rangle, \\quad r \\longmapsto (3r) \\bmod 5',
            substitutionStepsLatex: [
              'r=1 \\to 3(1)\\bmod 5 = 3; \\quad r=2 \\to 3(2)\\bmod 5 = 1; \\quad r=3 \\to 3(3)\\bmod 5 = 4; \\quad r=4 \\to 3(4)\\bmod 5 = 2',
              '\\psi_{1,\\,r=1} = \\psi_{0,\\,r=2} = 0.4',
              '\\psi_{1,\\,r=2} = \\psi_{0,\\,r=4} = 0.5 + 0.5i',
              '\\psi_{1,\\,r=3} = \\psi_{0,\\,r=1} = 0.3',
              '\\psi_{1,\\,r=4} = \\psi_{0,\\,r=3} = 0.5i',
            ],
            arithmeticBreakdown: [
              'Permutes the 4 residue classes along the 4-cycle (1 → 3 → 4 → 2 → 1)',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.4 \\\\ 0.5 + 0.5i \\\\ 0.3 \\\\ 0.5i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.16 + 0.50 + 0.09 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd6t2-bezout', label: '2(3) - 1(5) = 1', latex: '2(3)-1(5)=1', role: 'intermediate' },
              { tokenId: 'd6t2-l1', label: '|ψ₁⟩ = [0.4, 0.5+0.5i, 0.3, 0.5i]ᵀ', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Modular Multiplicative Inverse Gate U₂ = U_{×2 mod 5} (Since 3⁻¹ ≡ 2 mod 5) on |ψ₁⟩',
            gateName: 'U₂ = U_{×2 mod 5} (1→2, 2→4, 3→1, 4→3)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 0 & 0 & 1 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 0 \\end{bmatrix} = U_1^T = U_1^\\dagger',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_{\\times 2 \\bmod 5}|\\psi_1\\rangle = U_{\\times (2\\cdot 3)\\bmod 5}|\\psi_0\\rangle = U_{\\times 1}|\\psi_0\\rangle = |\\psi_0\\rangle',
            substitutionStepsLatex: [
              '\\psi_{2,\\,r=1} = \\psi_{1,\\,r=3} = 0.3',
              '\\psi_{2,\\,r=2} = \\psi_{1,\\,r=1} = 0.4',
              '\\psi_{2,\\,r=3} = \\psi_{1,\\,r=4} = 0.5i',
              '\\psi_{2,\\,r=4} = \\psi_{1,\\,r=2} = 0.5 + 0.5i',
            ],
            arithmeticBreakdown: [
              'Because 2 × 3 = 6 ≡ 1 (mod 5), multiplying by a⁻¹ = 2 mod 5 uncomputes Layer 1 back to |ψ₀⟩!',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.3 \\\\ 0.4 \\\\ 0.5i \\\\ 0.5 + 0.5i \\end{bmatrix} = |\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.09 + 0.16 + 0.25 + 0.50 = 1.00',
            traceTokens: [
              { tokenId: 'd6t2-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd6t2-inv', label: '3⁻¹ ≡ 2 (mod 5) → U₂ = U₁†', latex: '3^{-1}\\equiv 2\\pmod 5', role: 'intermediate' },
              { tokenId: 'd6t2-l2', label: '|ψ₂⟩ = |ψ₀⟩ Uncomputed', latex: '|\\psi_2\\rangle = |\\psi_0\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Half-Fermat Power Gate U₃ = U_{×3² mod 5} = U_{×4 mod 5} on |ψ₂⟩',
            gateName: 'U₃ = U_{×4 mod 5} (1↔4, 2↔3)',
            matrixLatex:
              'U_3 = U_1^2 = \\begin{bmatrix} 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_{\\times 4 \\bmod 5}|\\psi_2\\rangle, \\quad 3^2 = 9 \\equiv 4 \\equiv -1 \\pmod 5',
            substitutionStepsLatex: [
              '\\psi_{3,\\,r=1} = \\psi_{2,\\,r=4} = 0.5 + 0.5i',
              '\\psi_{3,\\,r=2} = \\psi_{2,\\,r=3} = 0.5i',
              '\\psi_{3,\\,r=3} = \\psi_{2,\\,r=2} = 0.4',
              '\\psi_{3,\\,r=4} = \\psi_{2,\\,r=1} = 0.3',
            ],
            arithmeticBreakdown: [
              'Multiplying by 3² ≡ 4 ≡ -1 (mod 5) reverses the order of the 4 non-zero residue classes (r ↔ 5 - r)',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0.5 + 0.5i \\\\ 0.5i \\\\ 0.4 \\\\ 0.3 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.50 + 0.25 + 0.16 + 0.09 = 1.00',
            traceTokens: [
              { tokenId: 'd6t2-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd6t2-l3', label: '|ψ₃⟩ = [0.5+0.5i, 0.5i, 0.4, 0.3]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: "Layer 4: Full Fermat's Little Theorem Gate U₄ = U_{×3² mod 5} Proving U_{×3^(p-1) mod 5} = I₄",
            gateName: 'U₄ = U_{×4 mod 5} (Completing 3⁴ ≡ 1 mod 5)',
            matrixLatex:
              'U_4 = U_1^2 = \\begin{bmatrix} 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_1^2 |\\psi_3\\rangle = U_1^{5-1}|\\psi_0\\rangle = U_{\\times 3^4 \\bmod 5}|\\psi_0\\rangle = I_4|\\psi_0\\rangle',
            substitutionStepsLatex: [
              '3^{p-1} = 3^{4} = 81 = 16(5) + 1 \\equiv 1 \\pmod 5 \\implies U_1^4 = I_4',
              '|\\psi_4\\rangle = [0.3,\\; 0.4,\\; 0.5i,\\; 0.5+0.5i]^T = |\\psi_0\\rangle',
            ],
            arithmeticBreakdown: [
              'Proves Fermat’s Little Theorem a^(p-1) ≡ 1 (mod p) as a 4×4 unitary operator identity U_{×a}^(p-1) = I₄',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} 0.3 \\\\ 0.4 \\\\ 0.5i \\\\ 0.5 + 0.5i \\end{bmatrix} = |\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.09 + 0.16 + 0.25 + 0.50 = 1.00',
            traceTokens: [
              { tokenId: 'd6t2-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd6t2-fermat', label: '3^(5-1) = 81 ≡ 1 (mod 5) → U₁⁴ = I₄', latex: '3^{4}\\equiv 1\\pmod 5', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          'U_{\\times 2 \\bmod 5} = U_{\\times 3 \\bmod 5}^\\dagger, \\quad U_{\\times 3 \\bmod 5}^{5-1} = I_4',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

p, a = 5, 3
a_inv = pow(a, -1, p)  # Python Extended Euclidean modular inverse
a_fermat_inv = pow(a, p - 2, p)  # Fermat's Little Theorem inverse

psi0 = Statevector(np.array([0.3, 0.4, 0.5j, 0.5 + 0.5j], dtype=complex))

def prime_residue_mul_op(mult, prime=5):
    # Basis corresponds to residues r in {1, 2, 3, 4}
    M = np.zeros((4, 4), dtype=complex)
    for idx_in, r in enumerate([1, 2, 3, 4]):
        r_out = (mult * r) % prime
        idx_out = r_out - 1
        M[idx_out, idx_in] = 1.0
    return Operator(M)

U1 = prime_residue_mul_op(a, p)          # *3 mod 5
U2 = prime_residue_mul_op(a_inv, p)      # *2 mod 5 (Modular Inverse)
U3 = prime_residue_mul_op((a**2) % p, p) # *4 mod 5
U4 = prime_residue_mul_op((a**2) % p, p) # *4 mod 5 -> completes 3^4 mod 5

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print(f"Modular inverse of {a} mod {p}: Extended Euclid = {a_inv}, Fermat a^(p-2) = {a_fermat_inv}")
print("Layer 1 (After *3 mod 5):", np.round(psi1.data, 4))
print("Layer 2 (Uncomputed via *2 mod 5):", np.round(psi2.data, 4))
print("Layer 3 (After *3^2 mod 5):", np.round(psi3.data, 4))
print("Layer 4 (Fermat 3^(p-1) = 1 mod 5):", np.round(psi4.data, 4))`,
        expectedOutput: `Modular inverse of 3 mod 5: Extended Euclid = 2, Fermat a^(p-2) = 2
Layer 1 (After *3 mod 5): [0.4+0.j  0.5+0.5j 0.3+0.j  0. +0.5j]
Layer 2 (Uncomputed via *2 mod 5): [0.3+0.j  0.4+0.j  0. +0.5j 0.5+0.5j]
Layer 3 (After *3^2 mod 5): [0.5+0.5j 0. +0.5j 0.4+0.j  0.3+0.j ]
Layer 4 (Fermat 3^(p-1) = 1 mod 5): [0.3+0.j  0.4+0.j  0. +0.5j 0.5+0.5j]`,
      },
      useCase: {
        title: 'Beauregard In-Place Modular Multiplier Uncomputation (`pow(a, -1, N)`) in Shor Circuits',
        libraryMapping:
          'Every production Shor circuit generator (Qiskit’s `CModMul`, Cirq’s modular exponentiation, and Microsoft Q# `MultiplyByModularInteger`) calls `pow(a, -1, N)` via the Extended Euclidean Algorithm to build the uncomputation half of each controlled modular multiplier.',
        algorithmicRole:
          'Without the modular inverse a⁻¹ mod N, every multiplication step in Shor’s algorithm would require allocating a fresh n-qubit register, blowing up the qubit count from 2n+3 to O(n²).',
        classicalAnalogy:
          'Used in RSA private-key derivation `d = pow(e, -1, phi_N)` and Montgomery modular reduction.',
      },
      recap: [
        'Modular inverse a⁻¹ mod N satisfies (a · a⁻¹) ≡ 1 (mod N) and exists iff gcd(a, N) = 1.',
        'Extended Euclidean Algorithm solves Bézout’s identity a·x + N·y = 1, giving a⁻¹ = x mod N.',
        'Fermat’s Little Theorem: for prime p and p ∤ a, a^(p-1) ≡ 1 (mod p) and a⁻¹ ≡ a^(p-2) (mod p).',
        'In quantum circuits, U_{×(a⁻¹ mod N)} = (U_{×a mod N})† uncomputes scratchpad registers in-place.',
      ],
      visualizationConfig: {
        mode: 'reversible-modular',
        defaultTheta: 1.5,
        defaultPhi: 2.0,
        defaultRadius: 1.0,
        modBase: 3,
        modN: 5,
        caption: "Modular Multiplicative Inverse (3 × 2 ≡ 1 mod 5) & Fermat's Little Theorem Cycle Explorer",
      },
    },
    {
      id: 'd6-t3',
      dayNumber: 6,
      topicNumber: 3,
      title: "Euler's Totient Function φ(n) & Modular Exponentiation Periodicity",
      subtitle: 'Counting coprime residues φ(p·q) = (p-1)(q-1), Euler’s Theorem a^φ(n) ≡ 1 (mod n), and multiplicative order r | φ(n)',
      definition: {
        intuition:
          'Euler’s Totient Function φ(n) counts how many positive integers k ∈ {1, ..., n} are coprime to n (gcd(k, n) = 1). For a product of two distinct primes n = p·q, φ(p·q) = (p - 1)(q - 1). Euler’s Totient Theorem states that for any a coprime to n, a^φ(n) ≡ 1 (mod n). Therefore, the smallest positive period r (multiplicative order) such that a^r ≡ 1 (mod n) always divides φ(n)!',
        formalLatex:
          '\\varphi(n) = n\\prod_{p \\mid n}\\left(1 - \\frac{1}{p}\\right), \\quad \\varphi(pq) = (p-1)(q-1), \\quad a^{\\varphi(n)} \\equiv 1 \\pmod n \\implies r \\mid \\varphi(n)',
        keyTerms: [
          {
            term: "Euler's Totient φ(n)",
            traceId: 'd6t3-phi',
            description: 'Size of the multiplicative group of units Z_n* = {k ∈ Z_n : gcd(k, n) = 1}.',
          },
          {
            term: 'Multiplicative Order / Period r',
            traceId: 'd6t3-order',
            description: 'Smallest positive integer r > 0 such that a^r ≡ 1 (mod n); Lagrange’s theorem guarantees r divides φ(n).',
          },
          {
            term: 'Periodic Quantum Superposition',
            traceId: 'd6t3-period-state',
            description: '∑_x |x⟩|a^x mod n⟩ collapses after measurement of the second register into a periodic state with spacing r.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'RSA encryption security rests on the fact that computing φ(N) = (p-1)(q-1) is as hard as factoring N = p·q. Shor’s quantum algorithm bypasses computing φ(N) directly by preparing a uniform superposition over exponents x, computing f(x) = a^x mod N in parallel, and using the Quantum Fourier Transform to measure the period r of a^x mod N (where r divides φ(N)).',
        quantumDomains: [
          'Shor’s Order-Finding Oracle: U|x⟩|1⟩ = |x⟩|a^x mod N⟩ with period r | φ(N)',
          'Post-Oracle Periodic Comb State: (1/√M) ∑_k |x_0 + k·r⟩',
          'QFT Transformation from Period Spacing r to Frequency Peaks k · (2^m / r)',
        ],
        coreIdentityLatex:
          'f(x) = a^x \\bmod N = f(x + r), \\quad r \\mid \\varphi(N) = (p-1)(q-1)',
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\varphi(15) = \\varphi(3 \\times 5) = (3-1)(5-1) = 8, \\quad 7^r \\equiv 1 \\pmod{15} \\implies r = 4 \\mid 8',
        steps: [
          {
            stepNumber: 1,
            title: "Compute Euler's Totient φ(N) for Composite Modulus N = 15 = 3 × 5",
            formulaLatex:
              '\\varphi(15) = (3 - 1)(5 - 1) = 2 \\times 4 = 8, \\quad \\mathbb{Z}_{15}^* = \\{1, 2, 4, 7, 8, 11, 13, 14\\}',
            explanation:
              'There are exactly 8 integers in {1, ..., 15} coprime to 15.',
            traceIds: ['d6t3-phi', 'd6t3-l1'],
          },
          {
            stepNumber: 2,
            title: 'Evaluate Modular Exponentiation Sequence f(x) = 7^x mod 15 to Find Period r',
            formulaLatex:
              '7^0 \\equiv 1,\\quad 7^1 \\equiv 7,\\quad 7^2 = 49 = 3(15)+4 \\equiv 4,\\quad 7^3 = 7(4)=28 \\equiv 13,\\quad 7^4 = 7(13)=91 = 6(15)+1 \\equiv 1 \\pmod{15}',
            explanation:
              'The sequence repeats every r = 4 steps: (1, 7, 4, 13, 1, 7, 4, 13, ...), and indeed r = 4 divides φ(15) = 8.',
            traceIds: ['d6t3-order', 'd6t3-l2'],
          },
          {
            stepNumber: 3,
            title: 'Apply QFT to a Period-r = 2 Comb State on a 2-Qubit Exponent Register (M = 4)',
            formulaLatex:
              '|\\psi_{\\text{comb}}\\rangle = \\frac{1}{\\sqrt{2}}(|0\\rangle + |2\\rangle) \\xrightarrow{\\text{QFT}_4} \\frac{1}{\\sqrt{2}}(|0\\rangle + |2\\rangle)',
            explanation:
              'A periodic comb with period r = 2 in a size-4 register transforms under QFT₄ into peaks at multiples of N/r = 4/2 = 2 (indices k = 0 and k = 2).',
            traceIds: ['d6t3-period-state', 'd6t3-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Modular Exponentiation Periodicity & QFT Harmonic Peak Extraction on 2 Qubits',
        scenarioDescription:
          'We consider modular exponentiation f(x) = 4^x mod 15 (where φ(15) = 8 and the period of 4^x mod 15 is r = 2 since 4⁰=1, 4¹=4, 4²=16≡1 mod 15, 4³≡4 mod 15) on a 2-qubit exponent register x ∈ {0, 1, 2, 3}. Starting from |ψ₀⟩ = |00⟩ = [1, 0, 0, 0]ᵀ, we execute 4 layers: (1) U₁ = H ⊗ H uniform exponent superposition, (2) U₂ = Periodic Phase/Comb Filter projecting onto period r = 2, (3) U₃ = 7^x mod 15 Period-4 Harmonic Phase Gate, and (4) U₄ = QFT₄† frequency extraction.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd6t3-v1',
            symbol: 'N = 15,\\; a_1 = 4,\\; a_2 = 7',
            latex: 'N = 15,\\quad \\varphi(15) = (3-1)(5-1) = 8',
            valueDisplay: 'N = 15, φ(15) = 8',
            tag: 'User-Defined',
            explanation: 'Composite modulus N = 15 with totient φ(15) = 8.',
          },
          {
            id: 'd6t3-v2',
            symbol: 'r(4) = 2,\\; r(7) = 4',
            latex: '4^2 = 16 \\equiv 1 \\pmod{15} \\implies r_4 = 2 \\mid 8; \\quad 7^4 \\equiv 1 \\pmod{15} \\implies r_7 = 4 \\mid 8',
            valueDisplay: 'Periods r = 2 and r = 4 (both divide φ(15) = 8)',
            tag: 'Formula-Defined',
            explanation: 'Multiplicative orders of 4 and 7 modulo 15.',
          },
          {
            id: 'd6t3-v3',
            symbol: '\\omega_4 = i',
            latex: '\\omega_4 = e^{2\\pi i / 4} = i',
            valueDisplay: 'i',
            tag: 'Constant',
            explanation: '4th root of unity in QFT₄.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Exponent Register Superposition U₁ = H ⊗ H Over x ∈ {0, 1, 2, 3}',
            gateName: 'U₁ = H ⊗ H',
            matrixLatex:
              'U_1 = 0.5\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -1 & 1 & -1 \\\\ 1 & 1 & -1 & -1 \\\\ 1 & -1 & -1 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle = \\frac{1}{2}\\sum_{x=0}^{3} |x\\rangle',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.5,\\quad \\psi_{1,1} = 0.5,\\quad \\psi_{1,2} = 0.5,\\quad \\psi_{1,3} = 0.5',
            ],
            arithmeticBreakdown: [
              'Prepares all 4 exponent values x ∈ {0, 1, 2, 3} in uniform superposition',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd6t3-phi', label: 'φ(15) = (3-1)(5-1) = 8', latex: '\\varphi(15)=8', role: 'intermediate' },
              { tokenId: 'd6t3-l1', label: '|ψ₁⟩ Uniform Exponent Superposition', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: Period-2 Modular Exponentiation Phase Encoding U₂ = diag((-1)^(4^x mod 15 == 4))',
            gateName: 'U₂ = I₂ ⊗ Z = diag(1, -1, 1, -1)',
            matrixLatex:
              'U_2 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad 4^x \\bmod 15 = (1, 4, 1, 4) \\text{ with period } r = 2',
            substitutionStepsLatex: [
              '\\psi_{2,0} = (+1)(0.5) = 0.5 \\quad (4^0 \\bmod 15 = 1)',
              '\\psi_{2,1} = (-1)(0.5) = -0.5 \\quad (4^1 \\bmod 15 = 4)',
              '\\psi_{2,2} = (+1)(0.5) = 0.5 \\quad (4^2 \\bmod 15 = 1)',
              '\\psi_{2,3} = (-1)(0.5) = -0.5 \\quad (4^3 \\bmod 15 = 4)',
            ],
            arithmeticBreakdown: [
              'Encodes the period-2 sequence (1, 4, 1, 4) into alternating phases (+0.5, -0.5, +0.5, -0.5)',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\begin{bmatrix} 0.5 \\\\ -0.5 \\\\ 0.5 \\\\ -0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '4 \\times 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd6t3-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd6t3-order', label: '4^x mod 15 = (1, 4, 1, 4), r = 2 | 8', latex: 'r = 2', role: 'intermediate' },
              { tokenId: 'd6t3-l2', label: '|ψ₂⟩ = [0.5, -0.5, 0.5, -0.5]ᵀ', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Period-2 Comb Concentrator U₃ = I₂ ⊗ H Isolating Even Exponents {x=0, x=2}',
            gateName: 'U₃ = I₂ ⊗ H',
            matrixLatex:
              'U_3 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\frac{0.5 - 0.5}{\\sqrt{2}} = 0',
              '\\psi_{3,1} = \\frac{0.5 - (-0.5)}{\\sqrt{2}} = \\frac{1}{\\sqrt{2}} \\approx 0.707107',
              '\\psi_{3,2} = \\frac{0.5 - 0.5}{\\sqrt{2}} = 0',
              '\\psi_{3,3} = \\frac{0.5 - (-0.5)}{\\sqrt{2}} = \\frac{1}{\\sqrt{2}} \\approx 0.707107',
            ],
            arithmeticBreakdown: [
              'Creates the exact period-2 comb state (|1⟩ + |3⟩)/√2 with spacing r = 3 - 1 = 2',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\begin{bmatrix} 0 \\\\ \\frac{1}{\\sqrt{2}} \\\\ 0 \\\\ \\frac{1}{\\sqrt{2}} \\end{bmatrix} = \\frac{|1\\rangle + |3\\rangle}{\\sqrt{2}}',
            probabilityVerificationLatex:
              '0 + 0.5 + 0 + 0.5 = 1.00',
            traceTokens: [
              { tokenId: 'd6t3-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd6t3-period-state', label: 'Periodic Comb (|1⟩+|3⟩)/√2, Δx = r = 2', latex: '\\Delta x = r = 2', role: 'intermediate' },
              { tokenId: 'd6t3-l3', label: '|ψ₃⟩ = [0, 1/√2, 0, 1/√2]ᵀ', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Inverse QFT₄ Readout U₄ = QFT₄† Converting Period r = 2 into Frequency Peaks k = m·(4/r) = 2m',
            gateName: 'U₄ = QFT₄†',
            matrixLatex:
              'U_4 = 0.5\\begin{bmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -i & -1 & i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & i & -1 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = \\text{QFT}_4^\\dagger |\\psi_3\\rangle, \\quad k_{\\text{peak}} = m \\cdot \\frac{4}{r} = 2m \\in \\{0, 2\\}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.5\\left(\\frac{1}{\\sqrt{2}} + \\frac{1}{\\sqrt{2}}\\right) = \\frac{1}{\\sqrt{2}} \\approx 0.707107',
              '\\psi_{4,1} = 0.5\\left(-\\frac{i}{\\sqrt{2}} + \\frac{i}{\\sqrt{2}}\\right) = 0',
              '\\psi_{4,2} = 0.5\\left(-\\frac{1}{\\sqrt{2}} - \\frac{1}{\\sqrt{2}}\\right) = -\\frac{1}{\\sqrt{2}} \\approx -0.707107',
              '\\psi_{4,3} = 0.5\\left(\\frac{i}{\\sqrt{2}} - \\frac{i}{\\sqrt{2}}\\right) = 0',
            ],
            arithmeticBreakdown: [
              'Odd frequency bins k=1 and k=3 cancel to 0; non-zero peaks occur strictly at k=0 and k=2, giving r = 4 / 2 = 2!',
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = \\begin{bmatrix} \\frac{1}{\\sqrt{2}} \\\\ 0 \\\\ -\\frac{1}{\\sqrt{2}} \\\\ 0 \\end{bmatrix}, \\quad P(k=0) = 0.5,\\; P(k=2) = 0.5 \\implies r = \\frac{4}{2} = 2',
            probabilityVerificationLatex:
              '0.5 + 0 + 0.5 + 0 = 1.00',
            traceTokens: [
              { tokenId: 'd6t3-l3', label: '|ψ₃⟩ Comb Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd6t3-l4', label: 'Peaks at k ∈ {0, 2} → r = 4/2 = 2', latex: 'r = 4/2 = 2', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\text{QFT}_4^\\dagger\\!\\left(\\frac{|1\\rangle + |3\\rangle}{\\sqrt{2}}\\right) = \\frac{|0\\rangle - |2\\rangle}{\\sqrt{2}} \\implies k_{\\text{measured}} = 2 \\implies \\frac{k}{4} = \\frac{2}{4} = \\frac{1}{r} \\implies r = 2',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

# Euler's totient for N = 15 = 3 * 5
p, q = 3, 5
N = p * q
phi_N = (p - 1) * (q - 1)
seq_4 = [pow(4, x, N) for x in range(8)]
seq_7 = [pow(7, x, N) for x in range(8)]

psi0 = Statevector(np.array([1.0, 0.0, 0.0, 0.0], dtype=complex))
H = (1.0 / np.sqrt(2.0)) * np.array([[1, 1], [1, -1]], dtype=complex)

U1 = Operator(np.kron(H, H))
U2 = Operator(np.diag([1.0, -1.0, 1.0, -1.0]))
U3 = Operator(np.kron(np.eye(2), H))

omega4 = np.exp(2j * np.pi / 4.0)
j, k = np.meshgrid(np.arange(4), np.arange(4), indexing='ij')
U4 = Operator(0.5 * (omega4 ** (-j * k)))  # QFT_4^dagger

psi1 = psi0.evolve(U1)
psi2 = psi1.evolve(U2)
psi3 = psi2.evolve(U3)
psi4 = psi3.evolve(U4)

print(f"Euler Totient phi({N}) = {phi_N}")
print("4^x mod 15 sequence (r=2):", seq_4)
print("7^x mod 15 sequence (r=4):", seq_7)
print("Layer 3 Periodic Comb State:", np.round(psi3.data, 4))
print("Layer 4 QFT Readout State:", np.round(psi4.data, 4))
print("Layer 4 Frequency Probabilities:", np.round(psi4.probabilities(), 4))`,
        expectedOutput: `Euler Totient phi(15) = 8
4^x mod 15 sequence (r=2): [1, 4, 1, 4, 1, 4, 1, 4]
7^x mod 15 sequence (r=4): [1, 7, 4, 13, 1, 7, 4, 13]
Layer 3 Periodic Comb State: [0.    +0.j 0.7071+0.j 0.    +0.j 0.7071+0.j]
Layer 4 QFT Readout State: [ 0.7071+0.j  0.    +0.j -0.7071+0.j  0.    +0.j]
Layer 4 Frequency Probabilities: [0.5 0.  0.5 0. ]`,
      },
      useCase: {
        title: 'Period-Finding Subroutine in Shor’s Factoring & Quantum Cryptanalysis of RSA',
        libraryMapping:
          'In Qiskit’s order-finding circuits, controlled modular exponentiation `U^(2^j)` creates a periodic comb state in the counting register with period r | φ(N), and `QFT(m, inverse=True)` maps spacing r in the time domain to sharp peaks at integer multiples of `2^m / r` in the frequency domain.',
        algorithmicRole:
          'Provides an exponential speedup over the classical General Number Field Sieve (GNFS) for finding the multiplicative order r dividing φ(N).',
        classicalAnalogy:
          'Identical to finding the fundamental pitch period T of a musical note from the harmonic spacing 1/T in an audio FFT spectrum.',
      },
      recap: [
        'Euler’s Totient φ(n) counts integers in {1, ..., n} coprime to n; for n = p·q, φ(pq) = (p-1)(q-1).',
        'Euler’s Totient Theorem: if gcd(a, n) = 1, then a^φ(n) ≡ 1 (mod n).',
        'The multiplicative order (period) r of a mod n is the smallest positive integer with a^r ≡ 1 (mod n), and r always divides φ(n).',
        'A periodic quantum comb with period r in an M-state register produces QFT peaks spaced by M / r.',
      ],
      visualizationConfig: {
        mode: 'shor-periodicity',
        defaultTheta: 1.0,
        defaultPhi: 2.0,
        defaultRadius: 1.0,
        modBase: 7,
        modN: 15,
        caption: "Euler's Totient φ(n) & Modular Exponentiation Periodicity (a^x mod N) with QFT Spectrum",
      },
    },
    {
      id: 'd6-t4',
      dayNumber: 6,
      topicNumber: 4,
      title: "Continued Fractions Expansion (Key Tool for Shor's Algorithm)",
      subtitle: 'Reciprocal integer chains [a₀; a₁, a₂, ...], convergent recurrences p_k/q_k, and recovering exact period r from QPE readout y / 2^m',
      definition: {
        intuition:
          'A continued fraction expands any real or rational number x into a nested chain of integer quotients and reciprocals: x = a₀ + 1/(a₁ + 1/(a₂ + ...)) = [a₀; a₁, a₂, ...]. Truncating the chain at step k gives the kth convergent fraction p_k / q_k in lowest terms. By Legendre’s theorem, if a measured QPE bitstring ratio y / 2^m lies within 1/(2r²) of an unknown rational s / r, then s / r is guaranteed to appear as one of the convergents p_k / q_k!',
        formalLatex:
          '\\frac{y}{2^m} = a_0 + \\cfrac{1}{a_1 + \\cfrac{1}{a_2 + \\dots}} = [a_0; a_1, a_2, \\dots, a_K], \\quad \\begin{cases} p_k = a_k p_{k-1} + p_{k-2} \\\\ q_k = a_k q_{k-1} + q_{k-2} \\end{cases}',
        keyTerms: [
          {
            term: 'Partial Quotients [a₀; a₁, a₂, ...]',
            traceId: 'd6t4-quotients',
            description: 'Integer floor quotients extracted by repeatedly inverting the fractional remainder.',
          },
          {
            term: 'Convergent Recurrence p_k / q_k',
            traceId: 'd6t4-convergents',
            description: 'p_k = a_k p_{k-1} + p_{k-2} and q_k = a_k q_{k-1} + q_{k-2} with seeds (p_{-2}, p_{-1}) = (0, 1), (q_{-2}, q_{-1}) = (1, 0).',
          },
          {
            term: 'Legendre Approximation Bound 1/(2r²)',
            traceId: 'd6t4-legendre',
            description: 'If |y/2^m - s/r| < 1/(2r²), then the denominator q_k of a convergent equals the true period r.',
          },
        ],
      },
      roleInQuantum: {
        narrative:
          'When the period r of a^x mod N is not a power of 2 (e.g., r = 6 or r = 12), the Quantum Fourier Transform peak does not fall on an exact integer multiple of 2^m / r. Instead, the quantum computer measures the closest integer bin y such that y / 2^m ≈ s / r. Continued Fractions Expansion is the exact classical post-processing algorithm that recovers the true denominator r from the noisy binary decimal y / 2^m in polynomial time.',
        quantumDomains: [
          'Recovering Exact Order r from Inexact QPE Binary Fractions y / 2^m',
          'Sizing the QPE Counting Register: 2^m > N² so that 1/(2^m) < 1/(2r²)',
          'Denominator Testing via Modular Verification a^(q_k) mod N == 1',
        ],
        coreIdentityLatex:
          '\\left|\\frac{y}{2^m} - \\frac{s}{r}\\right| < \\frac{1}{2r^2} \\implies \\exists k \\text{ such that } \\frac{p_k}{q_k} = \\frac{s}{r} \\text{ (in lowest terms)}',
      },
      stepByStepMath: {
        masterFormulaLatex:
          'a_k = \\lfloor x_k \\rfloor, \\quad x_{k+1} = \\frac{1}{x_k - a_k}, \\quad p_k = a_k p_{k-1} + p_{k-2}, \\quad q_k = a_k q_{k-1} + q_{k-2}',
        steps: [
          {
            stepNumber: 1,
            title: 'Expand a Measured QPE Fraction y / 2^m = 43 / 64 into Partial Quotients [a₀; a₁, a₂, a₃]',
            formulaLatex:
              '\\frac{43}{64} = 0 + \\frac{1}{64/43},\\; \\frac{64}{43} = 1 + \\frac{21}{43},\\; \\frac{43}{21} = 2 + \\frac{1}{21},\\; \\frac{21}{1} = 21 + 0 \\implies [0; 1, 2, 21]',
            explanation:
              'Each step divides the previous divisor by the remainder—identical to the quotients of Euclid’s GCD algorithm!',
            traceIds: ['d6t4-quotients', 'd6t4-l1'],
          },
          {
            stepNumber: 2,
            title: 'Compute Convergents p_k / q_k Using the Two-Term Recurrence Formula',
            formulaLatex:
              'k=0: \\frac{0}{1}; \\quad k=1: \\frac{1(0)+1}{1(1)+0} = \\frac{1}{1}; \\quad k=2: \\frac{2(1)+0}{2(1)+1} = \\frac{2}{3}; \\quad k=3: \\frac{21(2)+1}{21(3)+1} = \\frac{43}{64}',
            explanation:
              'Notice the large jump at a₃ = 21! Truncating right before a₃ = 21 gives the convergent p₂/q₂ = 2/3, revealing true period r = 3 (or r = 6).',
            traceIds: ['d6t4-convergents', 'd6t4-l2'],
          },
          {
            stepNumber: 3,
            title: 'Verify Legendre’s Approximation Bound |43/64 - 2/3| < 1/(2r²)',
            formulaLatex:
              '\\left|\\frac{43}{64} - \\frac{2}{3}\\right| = \\frac{|129 - 128|}{192} = \\frac{1}{192} \\approx 0.005208 < \\frac{1}{2(3^2)} = \\frac{1}{18} \\approx 0.055556',
            explanation:
              'Because 1/192 < 1/18, Legendre’s Theorem guarantees that 2/3 appears in the convergent list.',
            traceIds: ['d6t4-legendre', 'd6t4-l4'],
          },
        ],
      },
      workedExample: {
        problemTitle: '4-Layer Non-Dyadic Phase Estimation (s/r = 2/3) & Continued Fractions Convergent Extraction on 2 Qubits',
        scenarioDescription:
          'When an eigenstate has non-dyadic phase φ = s/r = 2/3 (so r = 3 does not divide 2^m), QPE spreads probability across binary grid bins while peaking near y/2^m ≈ 2/3. On our 2-qubit register (and cross-verified with m=6 bit readout y/64 = 43/64), we execute a 4-layer circuit that prepares, phases by φ = 2/3 (angle 2π·(2/3) = 4π/3), interferes via inverse QFT₄, and extracts the exact denominator r = 3 via the 4-step Continued Fractions recurrence.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\begin{bmatrix} 0.5 \\\\ 0.5 \\\\ 0.5 \\\\ 0.5 \\end{bmatrix}',
        taggedValues: [
          {
            id: 'd6t4-v1',
            symbol: '\\phi = \\frac{s}{r} = \\frac{2}{3},\\; \\frac{y}{2^6} = \\frac{43}{64}',
            latex: '\\phi = \\frac{2}{3} \\;(r = 3),\\quad \\frac{y}{64} = \\frac{43}{64} = 0.671875',
            valueDisplay: 'Target s/r = 2/3, Measured y/64 = 43/64',
            tag: 'User-Defined',
            explanation: 'Non-dyadic rational phase s/r = 2/3 and closest 6-bit QPE grid measurement 43/64.',
          },
          {
            id: 'd6t4-v2',
            symbol: '\\omega_3 = e^{2\\pi i (2/3)} = e^{i 4\\pi / 3}',
            latex: '\\omega_3 = -0.5 - i\\frac{\\sqrt{3}}{2} \\approx -0.5 - 0.866025i',
            valueDisplay: '-0.5 - 0.8660i',
            tag: 'Constant',
            explanation: 'Cube root of unity corresponding to phase φ = 2/3.',
          },
          {
            id: 'd6t4-v3',
            symbol: '[0; 1, 2, 21] \\implies \\frac{p_2}{q_2} = \\frac{2}{3}',
            latex: 'p_2 = 2(1)+0 = 2,\\quad q_2 = 2(1)+1 = 3 \\implies r = q_2 = 3',
            valueDisplay: 'Convergent p₂/q₂ = 2/3 → r = 3',
            tag: 'Formula-Defined',
            explanation: 'Exact rational period recovered via Continued Fractions recurrence.',
          },
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1: Non-Dyadic Phase Kickback Gate U₁ = diag(1, e^(2πi·2/3), e^(2πi·4/3), e^(2πi·6/3)) on |ψ₀⟩',
            gateName: 'U₁ = diag(1, ω₃, ω₃², 1) where ω₃ = e^(i4π/3)',
            matrixLatex:
              'U_1 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & -0.5 - i\\frac{\\sqrt{3}}{2} & 0 & 0 \\\\ 0 & 0 & -0.5 + i\\frac{\\sqrt{3}}{2} & 0 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1 |\\psi_0\\rangle, \\quad \\psi_{1,x} = 0.5 e^{2\\pi i (2/3) x}',
            substitutionStepsLatex: [
              '\\psi_{1,0} = 0.5',
              '\\psi_{1,1} = 0.5\\left(-0.5 - i\\frac{\\sqrt{3}}{2}\\right) = -0.25 - i\\frac{\\sqrt{3}}{4} \\approx -0.25 - 0.433013i',
              '\\psi_{1,2} = 0.5\\left(-0.5 + i\\frac{\\sqrt{3}}{2}\\right) = -0.25 + i\\frac{\\sqrt{3}}{4} \\approx -0.25 + 0.433013i',
              '\\psi_{1,3} = 0.5 e^{2\\pi i (2)} = 0.5',
            ],
            arithmeticBreakdown: [
              'Notice ψ_{1,3} = ψ_{1,0} = 0.5 because x = 3 completes one full period r = 3!',
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\begin{bmatrix} 0.5 \\\\ -0.25 - i\\frac{\\sqrt{3}}{4} \\\\ -0.25 + i\\frac{\\sqrt{3}}{4} \\\\ 0.5 \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.00',
            traceTokens: [
              { tokenId: 'd6t4-quotients', label: 'φ = 2/3 → period r = 3', latex: '\\phi = 2/3', role: 'intermediate' },
              { tokenId: 'd6t4-l1', label: '|ψ₁⟩ Period-3 Phase State', latex: '|\\psi_1\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 2,
            title: 'Layer 2: First Inverse QFT Stage U₂ = SWAP · (I₂ ⊗ H) on |ψ₁⟩',
            gateName: 'U₂ = (H ⊗ I₂) · SWAP',
            matrixLatex:
              'U_2 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2 |\\psi_1\\rangle, \\quad \\psi_{2,r} = \\sum_{c=0}^{3} (U_2)_{r,c} \\, \\psi_{1,c}',
            substitutionStepsLatex: [
              '\\psi_{2,0} = \\frac{0.5 - 0.25 - i\\sqrt{3}/4}{\\sqrt{2}} = \\frac{0.25 - i\\sqrt{3}/4}{\\sqrt{2}}',
              '\\psi_{2,1} = \\frac{-0.25 + i\\sqrt{3}/4 + 0.5}{\\sqrt{2}} = \\frac{0.25 + i\\sqrt{3}/4}{\\sqrt{2}}',
              '\\psi_{2,2} = \\frac{0.5 - (-0.25 - i\\sqrt{3}/4)}{\\sqrt{2}} = \\frac{0.75 + i\\sqrt{3}/4}{\\sqrt{2}}',
              '\\psi_{2,3} = \\frac{-0.25 + i\\sqrt{3}/4 - 0.5}{\\sqrt{2}} = \\frac{-0.75 + i\\sqrt{3}/4}{\\sqrt{2}}',
            ],
            arithmeticBreakdown: [
              'Upper pair has probability 0.125 each; lower pair has probability 0.375 each',
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0.25 - i\\frac{\\sqrt{3}}{4} \\\\ 0.25 + i\\frac{\\sqrt{3}}{4} \\\\ 0.75 + i\\frac{\\sqrt{3}}{4} \\\\ -0.75 + i\\frac{\\sqrt{3}}{4} \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.125 + 0.125 + 0.375 + 0.375 = 1.00',
            traceTokens: [
              { tokenId: 'd6t4-l1', label: '|ψ₁⟩ Input', latex: '|\\psi_1\\rangle', role: 'input' },
              { tokenId: 'd6t4-l2', label: '|ψ₂⟩ Intermediate QFT Stage', latex: '|\\psi_2\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 3,
            title: 'Layer 3: Controlled-S† Twiddle Factor U₃ = diag(1, 1, 1, -i) on |ψ₂⟩',
            gateName: 'U₃ = Controlled-S† = diag(1, 1, 1, -i)',
            matrixLatex:
              'U_3 = \\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -i \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3 |\\psi_2\\rangle',
            substitutionStepsLatex: [
              '\\psi_{3,0} = \\psi_{2,0},\\quad \\psi_{3,1} = \\psi_{2,1},\\quad \\psi_{3,2} = \\psi_{2,2}',
              '\\psi_{3,3} = (-i)\\frac{-0.75 + i\\sqrt{3}/4}{\\sqrt{2}} = \\frac{\\sqrt{3}/4 + 0.75i}{\\sqrt{2}}',
            ],
            arithmeticBreakdown: [
              'Applies the dyadic twiddle factor ω₄⁻¹ = -i to state |11⟩ before the final Hadamard',
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 0.25 - i\\frac{\\sqrt{3}}{4} \\\\ 0.25 + i\\frac{\\sqrt{3}}{4} \\\\ 0.75 + i\\frac{\\sqrt{3}}{4} \\\\ \\frac{\\sqrt{3}}{4} + 0.75i \\end{bmatrix}',
            probabilityVerificationLatex:
              '0.125 + 0.125 + 0.375 + 0.375 = 1.00',
            traceTokens: [
              { tokenId: 'd6t4-l2', label: '|ψ₂⟩ Input', latex: '|\\psi_2\\rangle', role: 'input' },
              { tokenId: 'd6t4-l3', label: '|ψ₃⟩ Twiddle-Corrected State', latex: '|\\psi_3\\rangle', role: 'output' },
            ],
          },
          {
            layerNumber: 4,
            title: 'Layer 4: Final QFT₄† Hadamard U₄ = I₂ ⊗ H & Continued Fractions Convergent Recovery',
            gateName: 'U₄ = I₂ ⊗ H (Completing QFT₄†)',
            matrixLatex:
              'U_4 = \\frac{1}{\\sqrt{2}}\\begin{bmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{bmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4 |\\psi_3\\rangle = \\text{QFT}_4^\\dagger |\\psi_1\\rangle, \\quad \\frac{y}{2^m} \\xrightarrow{\\text{CF}} \\frac{p_k}{q_k} = \\frac{2}{3}',
            substitutionStepsLatex: [
              '\\psi_{4,0} = 0.25, \\quad \\psi_{4,1} = -i\\frac{\\sqrt{3}}{4} \\approx -0.433013i',
              '\\psi_{4,2} = \\frac{0.75 + \\sqrt{3}/4}{2} + i\\frac{0.75 + \\sqrt{3}/4}{2} \\approx 0.591506 + 0.591506i',
              '\\psi_{4,3} = \\frac{0.75 - \\sqrt{3}/4}{2} - i\\frac{0.75 - \\sqrt{3}/4}{2} \\approx 0.158494 - 0.158494i',
              'P(y=2) = |\\psi_{4,2}|^2 = \\frac{(3 + \\sqrt{3})^2}{32} = \\frac{12 + 6\\sqrt{3}}{32} = \\frac{6 + 3\\sqrt{3}}{16} \\approx 0.6998',
            ],
            arithmeticBreakdown: [
              'Dominant peak is at y=2 (y/4 = 0.5) & y=3 (y/4 = 0.75) bracketing 2/3 ≈ 0.6667; with m=6 bits (y=43, 43/64 = [0; 1, 2, 21]), Continued Fractions converges to p₂/q₂ = 2/3 → r = 3!',
            ],
            outputStateLatex:
              'P(\\psi_4) = [0.0625,\\; 0.1875,\\; 0.6998,\\; 0.0502], \\quad \\text{CF}(43/64) = [0; 1, 2, 21] \\implies \\frac{p_2}{q_2} = \\frac{2}{3} \\implies r = 3',
            probabilityVerificationLatex:
              '0.0625 + 0.1875 + 0.699808 + 0.050192 = 1.00',
            traceTokens: [
              { tokenId: 'd6t4-l3', label: '|ψ₃⟩ Input', latex: '|\\psi_3\\rangle', role: 'input' },
              { tokenId: 'd6t4-convergents', label: 'p₂/q₂ = 2/3 → r = 3', latex: 'p_2/q_2 = 2/3', role: 'intermediate' },
              { tokenId: 'd6t4-legendre', label: '|43/64 - 2/3| = 1/192 < 1/18', latex: '1/192 < 1/(2r^2)', role: 'output' },
            ],
          },
        ],
        finalSummaryLatex:
          '\\frac{43}{64} = [0; 1, 2, 21] \\implies \\text{Convergents } \\left\\{\\frac{0}{1}, \\frac{1}{1}, \\frac{2}{3}, \\frac{43}{64}\\right\\} \\implies r = q_2 = 3',
      },
      pythonImplementation: {
        library: 'Qiskit & NumPy',
        code: `import numpy as np
from fractions import Fraction
from qiskit.quantum_info import Statevector, Operator

psi0 = Statevector(np.array([0.5, 0.5, 0.5, 0.5], dtype=complex))

# Non-dyadic phase phi = 2/3
phi = 2.0 / 3.0
U1 = Operator(np.diag([np.exp(2j * np.pi * phi * x) for x in range(4)]))

H = (1.0 / np.sqrt(2.0)) * np.array([[1, 1], [1, -1]], dtype=complex)
SWAP = np.array([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]], dtype=complex)

U2 = Operator(np.kron(H, np.eye(2)) @ SWAP)
U3 = Operator(np.diag([1.0, 1.0, 1.0, -1j]))
U4 = Operator(np.kron(np.eye(2), H))

psi4 = psi0.evolve(U1).evolve(U2).evolve(U3).evolve(U4)

# Continued Fractions Expansion of 6-bit QPE readout y / 2^6 = 43 / 64
def continued_fraction_convergents(num, den):
    coeffs = []
    a, b = num, den
    while b:
        coeffs.append(a // b)
        a, b = b, a % b
    p_prev2, p_prev1 = 0, 1
    q_prev2, q_prev1 = 1, 0
    convergents = []
    for c in coeffs:
        p = c * p_prev1 + p_prev2
        q = c * q_prev1 + q_prev2
        convergents.append((p, q))
        p_prev2, p_prev1 = p_prev1, p
        q_prev2, q_prev1 = q_prev1, q
    return coeffs, convergents

coeffs, convs = continued_fraction_convergents(43, 64)
exact_frac = Fraction(43, 64).limit_denominator(15)

print("2-Qubit Non-Dyadic QPE Probabilities:", np.round(psi4.probabilities(), 4))
print("Continued Fraction Partial Quotients of 43/64:", coeffs)
print("Convergents (p_k, q_k):", convs)
print(f"Recovered s/r via limit_denominator: {exact_frac.numerator}/{exact_frac.denominator} -> Period r = {exact_frac.denominator}")`,
        expectedOutput: `2-Qubit Non-Dyadic QPE Probabilities: [0.0625 0.1875 0.6998 0.0502]
Continued Fraction Partial Quotients of 43/64: [0, 1, 2, 21]
Convergents (p_k, q_k): [(0, 1), (1, 1), (2, 3), (43, 64)]
Recovered s/r via limit_denominator: 2/3 -> Period r = 3`,
      },
      useCase: {
        title: "Shor's Period Recovery via `fractions.Fraction(y, 2**m).limit_denominator(N)`",
        libraryMapping:
          'In Python quantum workflows (Qiskit, Cirq, PennyLane), the Continued Fractions recurrence p_k / q_k is invoked right after measuring the QPE counting register via `Fraction(measured_int, 2**num_counting_qubits).limit_denominator(N).denominator`.',
        algorithmicRole:
          'Allows an m-qubit QPE register (with 2^m > N²) to reconstruct the exact integer period r < N from a single inexact binary grid measurement.',
        classicalAnalogy:
          'Used in Diophantine rational approximation (finding gear tooth ratios and leap-year calendar cycles like 365.2422 ≈ 365 + 8/33).',
      },
      recap: [
        'Continued Fractions expand any rational y / 2^m into partial quotients [a₀; a₁, a₂, ..., a_K] using Euclidean division.',
        'Convergents p_k / q_k obey the recurrence p_k = a_k p_{k-1} + p_{k-2} and q_k = a_k q_{k-1} + q_{k-2}.',
        'Legendre’s Theorem: if |y/2^m - s/r| < 1/(2r²), then s/r is guaranteed to be one of the convergents p_k / q_k.',
        'In Python, `Fraction(y, 2**m).limit_denominator(N)` executes the continued fractions convergent lookup automatically.',
      ],
      visualizationConfig: {
        mode: 'shor-periodicity',
        defaultTheta: 2.0944,
        defaultPhi: 4.1888,
        defaultRadius: 1.0,
        modBase: 4,
        modN: 15,
        caption: 'Continued Fractions Convergent Ladder (p_k/q_k → s/r) & Non-Dyadic QPE Spectral Leakage',
      },
    },
  ],
};
