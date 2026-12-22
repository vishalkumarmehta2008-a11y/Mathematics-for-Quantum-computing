import { DayModule } from '../types/syllabus';

export const day36Module: DayModule = {
  dayNumber: 36,
  phaseTitle: 'Phase 5: Calculus, Differential Equations, Fourier & Group Theory (Days 32–38)',
  dayTheme: 'Group Axioms, Abelian/Cyclic (Z_n) & Symmetric (S_n) Groups, Subgroups/Cosets & Lagrange’s Theorem, Homomorphisms/Kernels & Isomorphisms',
  auditSummaryFromPrevDay:
    'Day 35 Audit Passed (100% Compliant): All 4 Fourier-analysis topics (DFT Matrix Formulation F_4, Cooley–Tukey FFT Sparse Factorization, 2-Qubit QFT Unitary Circuit, Continuous Fourier Transform & Dirac Delta Function) verified against Page 6 of the syllabus with exact 4-layer 4×4 arithmetic, unique traceIds, complete value tags, and verified Qiskit/NumPy code.',
  topics: [
    {
      id: 'd36-t1',
      dayNumber: 36,
      topicNumber: 1,
      title: 'Group Axioms (Closure, Associativity, Identity & Inverses)',
      subtitle: 'Formal algebraic structure (G, ·) governing reversible quantum gate composition, unitary inverses U† = U⁻¹, and 2-qubit Pauli stabilizer closure',
      definition: {
        intuition:
          'A group is a set G equipped with a binary operation (such as matrix multiplication of quantum gates) satisfying four strict laws: combining any two elements stays inside G (closure), grouping parentheses never changes a product (associativity), a do-nothing identity gate exists (identity), and every operation can be perfectly undone (inverses). Every family of reversible quantum gates forms a group.',
        formalLatex:
          '(G, \\cdot): \\; (1)\\; a\\cdot b \\in G, \\quad (2)\\; (ab)c = a(bc), \\quad (3)\\; \\exists\\, e: ea = ae = a, \\quad (4)\\; \\forall a\\,\\exists\\, a^{-1}: a a^{-1} = e',
        keyTerms: [
          {
            term: 'Closure & Associativity',
            traceId: 'd36-t1-closure',
            description: 'Composing two gates in G always stays inside G, and sequential circuit layers satisfy (U₃U₂)U₁ = U₃(U₂U₁) so circuits can be re-bracketed freely.'
          },
          {
            term: 'Identity Element e = I_4',
            traceId: 'd36-t1-identity',
            description: 'The unique do-nothing operator I_4 leaving every 2-qubit state |ψ⟩ invariant: I_4 U = U I_4 = U.'
          },
          {
            term: 'Unitary Inverse (U⁻¹ = U†)',
            traceId: 'd36-t1-inverse',
            description: 'Every quantum gate is reversible; in matrix unitary groups the group inverse is simply the conjugate transpose U†.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Quantum mechanics is built directly on group axioms: the set of all n-qubit quantum gates forms the unitary group U(2^n), reversible classical circuits form permutation groups, and fault-tolerant stabilizer codes are defined by finite Abelian groups of commuting Pauli operators whose closure and inverse laws let us cancel errors cleanly.',
        quantumDomains: [
          'Unitary Gate Group U(2^n) & Circuit Reversibility',
          'Commuting 2-Qubit Pauli Stabilizer Groups (Klein Four-Group V_4)',
          'Circuit Re-Bracketing & Gate Fusion via Associativity',
          'Uncomputation Circuits via Group Inverses (U†U = I)'
        ],
        coreIdentityLatex:
          'G = \\{I\\otimes I,\\; X\\otimes Z,\\; Z\\otimes X,\\; Y\\otimes Y\\}, \\qquad (X\\otimes Z)(Z\\otimes X) = Y\\otimes Y, \\qquad g^2 = I_4 \\;\\forall g\\in G'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'g_1 = X\\otimes Z, \\quad g_2 = Z\\otimes X, \\quad g_3 = g_1 g_2 = Y\\otimes Y, \\quad g_2^{-1} g_1^{-1} g_2 g_1 = I_4',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Closure on 2-Qubit Pauli Products',
            formulaLatex:
              '(X\\otimes Z)(Z\\otimes X) = (XZ)\\otimes(ZX) = (-iY)\\otimes(+iY) = (-i)(i)(Y\\otimes Y) = +Y\\otimes Y \\in G',
            explanation:
              'Phase factors (−i)(+i) = +1 cancel identically, keeping the product inside the 4-element set G without extra global phases.',
            traceIds: ['d36-t1-closure']
          },
          {
            stepNumber: 2,
            title: 'Verify Self-Inverse Property g⁻¹ = g† = g',
            formulaLatex:
              '(X\\otimes Z)^2 = X^2\\otimes Z^2 = I_4, \\qquad (Z\\otimes X)^2 = I_4, \\qquad (Y\\otimes Y)^2 = I_4',
            explanation:
              'Every element is Hermitian and unitary, so applying any generator twice yields the identity element e = I_4.',
            traceIds: ['d36-t1-identity', 'd36-t1-inverse']
          },
          {
            stepNumber: 3,
            title: 'Apply Associativity to Simplify Multi-Gate Circuits',
            formulaLatex:
              'g_2^{-1}\\big(g_1^{-1}(g_2 g_1)\\big) = g_2^{-1}\\big((g_1^{-1} g_2) g_1\\big) = g_2^{-1}(g_2) = I_4',
            explanation:
              'Associativity lets us regroup adjacent commuting gates and cancel pairs using inverses to verify circuit equivalence.',
            traceIds: ['d36-t1-closure', 'd36-t1-inverse']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Gate Verification of All Four Group Axioms on the 2-Qubit Stabilizer Group G = {I⊗I, X⊗Z, Z⊗X, Y⊗Y}',
        scenarioDescription:
          'Starting from a unique complex 2-qubit state |ψ₀⟩ = [0.9, 0.3i, −0.3, 0.1i]ᵀ, we execute the 4-gate sequence g₁ → g₂ → g₁⁻¹ → g₂⁻¹ where g₁ = X⊗Z and g₂ = Z⊗X. Across the 4 layers we explicitly verify Closure (g₂g₁ = Y⊗Y ∈ G), Associativity (g₁⁻¹(g₂g₁) = g₂), Inverse cancellation, and exact recovery of Identity e = I_4.',
        initialStateLatex:
          '|\\psi_0\\rangle = [0.9,\\; 0.3i,\\; -0.3,\\; 0.1i]^T, \\qquad \\||\\psi_0\\rangle\\|^2 = 0.81 + 0.09 + 0.09 + 0.01 = 1.0000',
        taggedValues: [
          {
            id: 'd36-t1-val-psi0',
            symbol: '|ψ₀⟩',
            latex: '|\\psi_0\\rangle = [0.9,\\; 0.3i,\\; -0.3,\\; 0.1i]^T',
            valueDisplay: '[0.9, 0.3i, −0.3, 0.1i]ᵀ',
            tag: 'User-Defined',
            explanation: 'Asymmetric complex 2-qubit state so every basis permutation and sign flip is unambiguously visible.'
          },
          {
            id: 'd36-t1-val-gens',
            symbol: 'g₁, g₂, g₃',
            latex: 'g_1 = X\\otimes Z, \\qquad g_2 = Z\\otimes X, \\qquad g_3 = Y\\otimes Y',
            valueDisplay: 'Commuting 2-qubit Pauli generators',
            tag: 'Constant',
            explanation: 'Non-identity elements of the 4-element Klein four-group V_4 embedded in U(4).'
          },
          {
            id: 'd36-t1-val-closure',
            symbol: 'g₂g₁|ψ₀⟩ = g₃|ψ₀⟩',
            latex: '|\\psi_2\\rangle = [-0.1i,\\; -0.3,\\; 0.3i,\\; -0.9]^T, \\qquad |\\psi_4\\rangle = |\\psi_0\\rangle',
            valueDisplay: 'Closure exact & identity restored',
            tag: 'Formula-Defined',
            explanation: 'Layer 2 matches (Y⊗Y)|ψ₀⟩ identically and Layer 4 recovers |ψ₀⟩ with zero error.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Generator g₁ = X ⊗ Z (First Group Element Action)',
            gateName: 'g₁ = X ⊗ Z',
            matrixLatex:
              'X \\otimes Z = \\begin{pmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = g_1|\\psi_0\\rangle = (X \\otimes Z)[0.9,\\; 0.3i,\\; -0.3,\\; 0.1i]^T',
            substitutionStepsLatex: [
              'a_0 = 1(-0.3) = -0.3, \\qquad a_1 = (-1)(0.1i) = -0.1i',
              'a_2 = 1(0.9) = 0.9, \\qquad a_3 = (-1)(0.3i) = -0.3i'
            ],
            arithmeticBreakdown: [
              'X flips the MSB qubit (swapping upper and lower 2-blocks) while Z negates the |1⟩ amplitude of the LSB qubit.',
              'Norm check: (−0.3)² + |−0.1i|² + 0.9² + |−0.3i|² = 0.09 + 0.01 + 0.81 + 0.09 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [-0.3,\\; -0.1i,\\; 0.9,\\; -0.3i]^T',
            probabilityVerificationLatex:
              '0.09 + 0.01 + 0.81 + 0.09 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t1-closure', label: 'Generator g₁ = X⊗Z', latex: 'g_1|\\psi_0\\rangle', role: 'operator' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Generator g₂ = Z ⊗ X (Verifying Closure g₂g₁ = Y ⊗ Y ∈ G)',
            gateName: 'g₂ = Z ⊗ X',
            matrixLatex:
              'Z \\otimes X = \\begin{pmatrix} 0 & 1 & 0 & 0 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ 0 & 0 & -1 & 0 \\end{pmatrix}, \\quad g_2 g_1 = Y \\otimes Y = \\begin{pmatrix} 0 & 0 & 0 & -1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ -1 & 0 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = g_2|\\psi_1\\rangle = (g_2 g_1)|\\psi_0\\rangle = (Y \\otimes Y)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              'b_0 = a_1 = -0.1i, \\qquad b_1 = a_0 = -0.3, \\qquad b_2 = -a_3 = +0.3i, \\qquad b_3 = -a_2 = -0.9',
              '\\text{Direct } (Y\\otimes Y)|\\psi_0\\rangle = [-0.1i,\\; -0.3,\\; 0.3i,\\; -0.9]^T \\;(\\text{exact match!})'
            ],
            arithmeticBreakdown: [
              'Sequential application g₂(g₁|ψ₀⟩) agrees entry-for-entry with single-matrix action g₃|ψ₀⟩ = (Y⊗Y)|ψ₀⟩, proving Closure.',
              'Norm check: 0.01 + 0.09 + 0.09 + 0.81 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [-0.1i,\\; -0.3,\\; 0.3i,\\; -0.9]^T',
            probabilityVerificationLatex:
              '0.01 + 0.09 + 0.09 + 0.81 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t1-closure', label: 'Closure g₂g₁ = Y⊗Y', latex: 'g_2 g_1 = g_3 \\in G', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Inverse g₁⁻¹ = X ⊗ Z (Verifying Associativity g₁⁻¹(g₂g₁) = g₂)',
            gateName: 'g₁⁻¹ = X ⊗ Z',
            matrixLatex:
              'g_1^{-1} = g_1^\\dagger = X \\otimes Z = \\begin{pmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = g_1^{-1}|\\psi_2\\rangle = g_1^{-1}(g_2 g_1)|\\psi_0\\rangle = g_2|\\psi_0\\rangle',
            substitutionStepsLatex: [
              'c_0 = b_2 = +0.3i, \\qquad c_1 = -b_3 = +0.9, \\qquad c_2 = b_0 = -0.1i, \\qquad c_3 = -b_1 = +0.3',
              '\\text{Direct } g_2|\\psi_0\\rangle = (Z\\otimes X)[0.9, 0.3i, -0.3, 0.1i]^T = [0.3i,\\; 0.9,\\; -0.1i,\\; 0.3]^T'
            ],
            arithmeticBreakdown: [
              'Because g₁ and g₂ commute, associativity yields g₁⁻¹(g₂g₁) = (g₁⁻¹g₁)g₂ = I_4 g₂ = g₂, isolating g₂|ψ₀⟩ cleanly.',
              'Norm check: 0.09 + 0.81 + 0.01 + 0.09 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.3i,\\; 0.9,\\; -0.1i,\\; 0.3]^T = g_2|\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.09 + 0.81 + 0.01 + 0.09 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t1-inverse', label: 'Inverse & Associativity', latex: 'g_1^{-1}(g_2 g_1) = g_2', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Inverse g₂⁻¹ = Z ⊗ X (Exact Identity Recovery e = I_4)',
            gateName: 'g₂⁻¹ = Z ⊗ X',
            matrixLatex:
              'g_2^{-1} = Z \\otimes X, \\qquad g_2^{-1} g_1^{-1} g_2 g_1 = I_4 = \\text{diag}(1, 1, 1, 1)',
            fullFormulaLatex:
              '|\\psi_4\\rangle = g_2^{-1}|\\psi_3\\rangle = (g_2^{-1} g_2)|\\psi_0\\rangle = I_4|\\psi_0\\rangle = |\\psi_0\\rangle',
            substitutionStepsLatex: [
              'd_0 = c_1 = 0.9, \\qquad d_1 = c_0 = 0.3i',
              'd_2 = -c_3 = -0.3, \\qquad d_3 = -c_2 = +0.1i'
            ],
            arithmeticBreakdown: [
              'Restores the exact initial complex state |ψ₀⟩ = [0.9, 0.3i, −0.3, 0.1i]ᵀ with zero error.',
              'Confirms all four axioms (Closure, Associativity, Identity I_4, Inverses) hold simultaneously on G.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.9,\\; 0.3i,\\; -0.3,\\; 0.1i]^T = |\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.81 + 0.09 + 0.09 + 0.01 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t1-identity', label: 'Identity Recovery e = I_4', latex: 'I_4|\\psi_0\\rangle = |\\psi_0\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'G = \\{I_4,\\; X\\otimes Z,\\; Z\\otimes X,\\; Y\\otimes Y\\} \\text{ satisfies Closure, Associativity, Identity } I_4, \\text{ and Inverses } g^{-1}=g'
      },
      pythonImplementation: {
        library: 'NumPy + Qiskit Quantum Info (Group Axiom Verification)',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)

e = np.kron(I2, I2)
g1 = np.kron(X, Z)
g2 = np.kron(Z, X)
g3 = np.kron(Y, Y)

print("Closure g2 @ g1 == g3:", np.allclose(g2 @ g1, g3))
print("Associativity (g1@g2)@g3 == g1@(g2@g3):", np.allclose((g1 @ g2) @ g3, g1 @ (g2 @ g3)))
print("Inverses g1^2 == g2^2 == g3^2 == I4:", all(np.allclose(g @ g, e) for g in [g1, g2, g3]))

psi = Statevector([0.9, 0.3j, -0.3, 0.1j])
for idx, (name, M) in enumerate([("g1=X⊗Z", g1), ("g2=Z⊗X", g2), ("g1^-1", g1), ("g2^-1", g2)], 1):
    psi = psi.evolve(Operator(M))
    print(f"Layer {idx} ({name:6s}):", np.round(psi.data, 4))`,
        expectedOutput: `Closure g2 @ g1 == g3: True
Associativity (g1@g2)@g3 == g1@(g2@g3): True
Inverses g1^2 == g2^2 == g3^2 == I4: True
Layer 1 (g1=X⊗Z): [-0.3+0.j   0. -0.1j  0.9+0.j   0. -0.3j]
Layer 2 (g2=Z⊗X): [ 0. -0.1j -0.3+0.j   0. +0.3j -0.9+0.j ]
Layer 3 (g1^-1 ): [ 0. +0.3j  0.9+0.j   0. -0.1j  0.3+0.j ]
Layer 4 (g2^-1 ): [ 0.9+0.j   0. +0.3j -0.3+0.j   0. +0.1j]`
      },
      useCase: {
        title: 'Quantum Uncomputation & Stabilizer Generator Algebra',
        libraryMapping: 'qiskit.quantum_info.PauliList & QuantumCircuit.inverse()',
        algorithmicRole:
          'Every reversible oracle U in Grover’s or Shor’s algorithm relies on group inverses U† to uncompute ancilla qubits back to |0⟩ so interference is not destroyed by entanglement with garbage registers.',
        classicalAnalogy:
          'Invertible cryptographic permutations and modular arithmetic groups behind Diffie–Hellman key exchange.'
      },
      recap: [
        'A group (G, ·) requires exactly four axioms: Closure, Associativity, Identity e, and Inverses a⁻¹.',
        'The 2-qubit Pauli set {I⊗I, X⊗Z, Z⊗X, Y⊗Y} forms a closed 4-element group where every element is its own inverse.',
        'Circuit simplification uses associativity to regroup gates and inverses U†U = I to cancel redundant layers.',
        'Every reversible quantum gate set embeds inside the unitary group U(2^n) with inverse U⁻¹ = U†.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: Math.PI / 3,
        defaultPhi: Math.PI / 2,
        defaultRadius: 1,
        caption: 'Group closure and inverse reflections of commuting 2-qubit Pauli stabilizer operators returning to identity I_4.'
      }
    },
    {
      id: 'd36-t2',
      dayNumber: 36,
      topicNumber: 2,
      title: 'Abelian, Cyclic (Z_n) & Symmetric (S_n) Groups',
      subtitle: 'Commutative cyclic phase groups Z_n = ⟨g⟩ versus non-Abelian permutation group S_3 = ⟨SWAP, CNOT⟩ of order 6 acting on 2-qubit basis states',
      definition: {
        intuition:
          'Groups split cleanly by whether order matters. In an Abelian group ab = ba for every pair (e.g., Z-rotations or cyclic modular addition Z_n = {0, 1, ..., n−1} generated by a single element g with g^n = e). In a non-Abelian group—the smallest being the 6-element Symmetric Group S_3 of all permutations of 3 objects—reversing gate order produces a completely different transformation (ab ≠ ba).',
        formalLatex:
          '\\text{Abelian: } ab = ba; \\qquad \\mathbb{Z}_n = \\langle g \\mid g^n = e \\rangle; \\qquad |S_n| = n!, \\quad S_3 = \\langle \\tau, \\sigma \\mid \\tau^2 = \\sigma^2 = (\\sigma\\tau)^3 = e \\rangle',
        keyTerms: [
          {
            term: 'Abelian vs. Non-Abelian Groups',
            traceId: 'd36-t2-abelian',
            description: 'Abelian groups satisfy [a, b] = ab − ba = 0 (commuting gates can be reordered freely); non-Abelian groups have non-zero commutators so gate order changes the output state.'
          },
          {
            term: 'Cyclic Group Z_n = ⟨g⟩',
            traceId: 'd36-t2-cyclic',
            description: 'Every cyclic group is Abelian and generated by powers {e, g, g², ..., g^{n−1}} of a single generator of order n (such as Z_3 = {I, ρ, ρ²} or phase group Z_4 = ⟨S⟩).'
          },
          {
            term: 'Symmetric Group S_n (Order n!)',
            traceId: 'd36-t2-sym',
            description: 'The group of all n! bijections (permutations) of n elements; S_3 (order 6) is generated by two non-commuting 2-qubit gates SWAP and CNOT_{1→0}.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'The distinction between Abelian and non-Abelian groups defines the frontier of quantum algorithms: the Abelian Hidden Subgroup Problem (over cyclic groups Z_n) is solved exponentially faster by Shor’s QFT algorithm, whereas the non-Abelian Hidden Subgroup Problem over Symmetric Groups S_n is equivalent to Graph Isomorphism—one of the deepest open problems in quantum complexity.',
        quantumDomains: [
          'Abelian Hidden Subgroup Problem (Shor’s Algorithm over Z_n)',
          'Non-Abelian Hidden Subgroup Problem & Graph Isomorphism (S_n)',
          '2-Qubit Reversible Permutation Gates (SWAP & CNOT Generating S_3)',
          'Bosonic (Symmetric) vs. Fermionic (Antisymmetric) Particle Exchange'
        ],
        coreIdentityLatex:
          '\\tau = \\text{SWAP}, \\quad \\sigma = \\text{CNOT}_{1\\to 0} \\implies \\rho = \\sigma\\tau \\neq \\tau\\sigma = \\rho^2, \\qquad \\langle \\rho \\rangle = \\{I_4, \\rho, \\rho^2\\} \\cong \\mathbb{Z}_3 \\subset S_3'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\sigma\\tau = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix} \\neq \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix} = \\tau\\sigma, \\qquad (\\sigma\\tau)^3 = I_4',
        steps: [
          {
            stepNumber: 1,
            title: 'Represent Two Transpositions of S_3 as Exact 2-Qubit Gates',
            formulaLatex:
              '\\tau = \\text{SWAP} = (|01\\rangle\\; |10\\rangle), \\qquad \\sigma = \\text{CNOT}_{1\\to 0} = (|10\\rangle\\; |11\\rangle)',
            explanation:
              'Both gates fix |00⟩ and swap a pair of basis states among {|01⟩, |10⟩, |11⟩}, generating all 3! = 6 permutations of S_3.',
            traceIds: ['d36-t2-sym']
          },
          {
            stepNumber: 2,
            title: 'Prove Non-Abelian Order Sensitivity via στ ≠ τσ',
            formulaLatex:
              '(\\sigma\\tau)|01\\rangle = \\sigma|10\\rangle = |11\\rangle, \\qquad (\\tau\\sigma)|01\\rangle = \\tau|01\\rangle = |10\\rangle \\implies \\sigma\\tau \\neq \\tau\\sigma',
            explanation:
              'Reversing SWAP and CNOT sends |01⟩ to two orthogonal basis states |11⟩ vs. |10⟩.',
            traceIds: ['d36-t2-abelian', 'd36-t2-sym']
          },
          {
            stepNumber: 3,
            title: 'Generate the Embedded Cyclic Abelian Subgroup Z_3 = ⟨ρ⟩',
            formulaLatex:
              '\\rho = \\sigma\\tau: \\; |01\\rangle \\to |11\\rangle \\to |10\\rangle \\to |01\\rangle, \\qquad \\rho^3 = I_4',
            explanation:
              'Iterating the 3-cycle ρ produces an Abelian cyclic orbit of length 3 inside the non-Abelian group S_3.',
            traceIds: ['d36-t2-cyclic']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Non-Abelian S_3 Action (SWAP & CNOT_{1→0}) Generating an Embedded Cyclic Z_3 Orbit on |ψ₀⟩',
        scenarioDescription:
          'Starting from a unique 4-amplitude complex state |ψ₀⟩ = [0.2+0.2i, 0.4+0.2i, 0.6, −0.6i]ᵀ (with four distinct complex amplitudes), we apply τ = SWAP (Layer 1) then σ = CNOT_{1→0} (Layer 2) to produce ρ|ψ₀⟩ = στ|ψ₀⟩ and verify στ|ψ₀⟩ ≠ τσ|ψ₀⟩. We then apply ρ twice more (Layers 3 & 4) to step through the complete cyclic Abelian Z_3 orbit ρ → ρ² → ρ³ = I_4.',
        initialStateLatex:
          '|\\psi_0\\rangle = [0.2+0.2i,\\; 0.4+0.2i,\\; 0.6,\\; -0.6i]^T, \\qquad \\||\\psi_0\\rangle\\|^2 = 0.08 + 0.20 + 0.36 + 0.36 = 1.0000',
        taggedValues: [
          {
            id: 'd36-t2-val-psi0',
            symbol: '|ψ₀⟩',
            latex: '|\\psi_0\\rangle = [0.2+0.2i,\\; 0.4+0.2i,\\; 0.6,\\; -0.6i]^T',
            valueDisplay: '[0.2+0.2i, 0.4+0.2i, 0.6, −0.6i]ᵀ',
            tag: 'User-Defined',
            explanation: 'Four distinct complex amplitudes so every S_3 permutation produces an unmistakable statevector.'
          },
          {
            id: 'd36-t2-val-s3',
            symbol: 'τ, σ, ρ = στ',
            latex: '\\tau = \\text{SWAP}, \\quad \\sigma = \\text{CNOT}_{1\\to 0}, \\quad \\rho = \\sigma\\tau \\;(\\text{order } 3)',
            valueDisplay: 'Generators of S_3 (|S_3|=6) & Z_3',
            tag: 'Constant',
            explanation: 'Standard 2-qubit permutation gates realizing the symmetric group S_3 on {|01⟩, |10⟩, |11⟩}.'
          },
          {
            id: 'd36-t2-val-nonab',
            symbol: 'στ|ψ₀⟩ ≠ τσ|ψ₀⟩',
            latex: '\\sigma\\tau|\\psi_0\\rangle \\neq \\tau\\sigma|\\psi_0\\rangle, \\qquad \\rho^3|\\psi_0\\rangle = |\\psi_0\\rangle',
            valueDisplay: 'Non-Abelian S_3 + cyclic Z_3 closure',
            tag: 'Formula-Defined',
            explanation: 'Explicit commutator witness proving S_3 is non-Abelian while ⟨ρ⟩ ≅ Z_3 closes cleanly at power 3.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Transposition τ = SWAP (Order-2 Element of S_3)',
            gateName: 'τ = SWAP',
            matrixLatex:
              '\\tau = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = \\tau|\\psi_0\\rangle = [\\alpha_0,\\; \\alpha_2,\\; \\alpha_1,\\; \\alpha_3]^T',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [0.2+0.2i,\\; 0.6,\\; 0.4+0.2i,\\; -0.6i]^T'
            ],
            arithmeticBreakdown: [
              'Swaps amplitudes of |01⟩ (0.4+0.2i) and |10⟩ (0.6) while fixing |00⟩ and |11⟩.',
              'Probabilities reorder to [0.08, 0.36, 0.20, 0.36], sum = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.2+0.2i,\\; 0.6,\\; 0.4+0.2i,\\; -0.6i]^T',
            probabilityVerificationLatex:
              '0.08 + 0.36 + 0.20 + 0.36 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t2-sym', label: 'Transposition τ = SWAP', latex: '\\tau|\\psi_0\\rangle', role: 'operator' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Transposition σ = CNOT_{1→0}: Forming 3-Cycle ρ = στ & Proving στ ≠ τσ',
            gateName: 'σ = CNOT_{1→0} (Total: ρ = στ)',
            matrixLatex:
              '\\sigma = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}, \\qquad \\rho = \\sigma\\tau = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = \\sigma|\\psi_1\\rangle = \\rho|\\psi_0\\rangle, \\qquad \\tau\\sigma|\\psi_0\\rangle = [0.2+0.2i,\\; -0.6i,\\; 0.4+0.2i,\\; 0.6]^T \\neq |\\psi_2\\rangle',
            substitutionStepsLatex: [
              '|\\psi_2\\rangle = \\sigma[0.2+0.2i,\\; 0.6,\\; 0.4+0.2i,\\; -0.6i]^T = [0.2+0.2i,\\; 0.6,\\; -0.6i,\\; 0.4+0.2i]^T',
              '\\text{Compare reversed order: } \\tau(\\sigma|\\psi_0\\rangle) = \\tau[0.2+0.2i,\\; 0.4+0.2i,\\; -0.6i,\\; 0.6]^T = [0.2+0.2i,\\; -0.6i,\\; 0.4+0.2i,\\; 0.6]^T'
            ],
            arithmeticBreakdown: [
              'Entry 1 is 0.6 under στ vs. −0.6i under τσ — direct computational proof that S_3 is non-Abelian!',
              'Probabilities remain [0.08, 0.36, 0.36, 0.20], sum = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.2+0.2i,\\; 0.6,\\; -0.6i,\\; 0.4+0.2i]^T = \\rho|\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.08 + 0.36 + 0.36 + 0.20 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t2-abelian', label: 'Non-Abelian στ ≠ τσ', latex: '\\sigma\\tau \\neq \\tau\\sigma', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Cyclic Step ρ² = (στ)² Along Abelian Subgroup Z_3 = ⟨ρ⟩',
            gateName: 'ρ = στ (Total: ρ² ∈ Z_3)',
            matrixLatex:
              '\\rho = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = \\rho|\\psi_2\\rangle = \\rho^2|\\psi_0\\rangle',
            substitutionStepsLatex: [
              'c_0 = 0.2+0.2i, \\qquad c_1 = b_2 = -0.6i, \\qquad c_2 = b_3 = 0.4+0.2i, \\qquad c_3 = b_1 = 0.6'
            ],
            arithmeticBreakdown: [
              'Notice ρ²|ψ₀⟩ = [0.2+0.2i, −0.6i, 0.4+0.2i, 0.6]ᵀ equals τσ|ψ₀⟩ — confirming the S_3 relation ρ⁻¹ = ρ² = τσ!',
              'Probabilities reorder to [0.08, 0.36, 0.20, 0.36], sum = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.2+0.2i,\\; -0.6i,\\; 0.4+0.2i,\\; 0.6]^T = \\rho^2|\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.08 + 0.36 + 0.20 + 0.36 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t2-cyclic', label: 'Z_3 Element ρ²', latex: '\\rho^2 = \\tau\\sigma', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Cyclic Closure ρ³ = I_4 (Completing the Z_3 Orbit)',
            gateName: 'ρ = στ (Total: ρ³ = I_4)',
            matrixLatex:
              '\\rho^3 = I_4 = \\text{diag}(1, 1, 1, 1)',
            fullFormulaLatex:
              '|\\psi_4\\rangle = \\rho|\\psi_3\\rangle = \\rho^3|\\psi_0\\rangle = I_4|\\psi_0\\rangle = |\\psi_0\\rangle',
            substitutionStepsLatex: [
              'd_0 = 0.2+0.2i, \\qquad d_1 = c_2 = 0.4+0.2i, \\qquad d_2 = c_3 = 0.6, \\qquad d_3 = c_1 = -0.6i'
            ],
            arithmeticBreakdown: [
              'Returns identically to |ψ₀⟩ = [0.2+0.2i, 0.4+0.2i, 0.6, −0.6i]ᵀ after exactly 3 applications of ρ.',
              'Confirms ⟨ρ⟩ = {I_4, ρ, ρ²} is a cyclic Abelian group Z_3 of order 3 sitting inside non-Abelian S_3 of order 6.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.2+0.2i,\\; 0.4+0.2i,\\; 0.6,\\; -0.6i]^T = |\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.08 + 0.20 + 0.36 + 0.36 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t2-cyclic', label: 'Cyclic Order ρ³ = I_4', latex: '\\rho^3 = I_4', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\sigma\\tau \\neq \\tau\\sigma \\;(\\text{non-Abelian } S_3,\\; |S_3|=6), \\qquad \\langle \\sigma\\tau \\rangle = \\{I_4, \\rho, \\rho^2\\} \\cong \\mathbb{Z}_3 \\;(\\text{Abelian cyclic, } \\rho^3 = I_4)'
      },
      pythonImplementation: {
        library: 'NumPy + Qiskit QuantumCircuit (S_3 & Z_3 Permutation Realization)',
        code: `import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector, Operator

qc_swap = QuantumCircuit(2); qc_swap.swap(0, 1)
qc_cnot = QuantumCircuit(2); qc_cnot.cx(1, 0)  # MSB control q[1] -> LSB target q[0]

tau = Operator(qc_swap).data
sigma = Operator(qc_cnot).data
rho = sigma @ tau

print("Non-Abelian check (sigma@tau == tau@sigma):", np.allclose(sigma @ tau, tau @ sigma))
print("Cyclic Z3 order check (rho^3 == I4):", np.allclose(np.linalg.matrix_power(rho, 3), np.eye(4)))

psi0 = Statevector([0.2 + 0.2j, 0.4 + 0.2j, 0.6, -0.6j])
psi1 = psi0.evolve(Operator(tau))
psi2 = psi1.evolve(Operator(sigma))
psi3 = psi2.evolve(Operator(rho))
psi4 = psi3.evolve(Operator(rho))

for k, st in enumerate([psi1, psi2, psi3, psi4], 1):
    print(f"Layer {k}:", np.round(st.data, 4))`,
        expectedOutput: `Non-Abelian check (sigma@tau == tau@sigma): False
Cyclic Z3 order check (rho^3 == I4): True
Layer 1: [ 0.2+0.2j  0.6+0.j   0.4+0.2j  0. -0.6j]
Layer 2: [ 0.2+0.2j  0.6+0.j   0. -0.6j  0.4+0.2j]
Layer 3: [ 0.2+0.2j  0. -0.6j  0.4+0.2j  0.6+0.j ]
Layer 4: [ 0.2+0.2j  0.4+0.2j  0.6+0.j   0. -0.6j]`
      },
      useCase: {
        title: 'Abelian vs. Non-Abelian Hidden Subgroup Problems & Reversible Circuit Synthesis',
        libraryMapping: 'qiskit.circuit.QuantumCircuit (swap, cx) & sympy.combinatorics.SymmetricGroup',
        algorithmicRole:
          'QFT exploits the 1D irreducible representations of Abelian cyclic groups Z_n to find periods exponentially fast, whereas non-Abelian groups S_n have multi-dimensional irreps that block standard QFT readout.',
        classicalAnalogy:
          'Modular clock arithmetic (cyclic Z_n) versus Rubik’s cube move sequences (non-Abelian permutation groups).'
      },
      recap: [
        'Abelian groups satisfy ab = ba; cyclic groups Z_n = ⟨g⟩ are generated by a single element of order n and are always Abelian.',
        'The Symmetric Group S_n contains all n! permutations; S_3 (order 6) is the smallest non-Abelian group.',
        'Two elementary 2-qubit gates (SWAP and CNOT_{1→0}) generate S_3 with στ ≠ τσ and contain the cyclic subgroup Z_3 = ⟨στ⟩.',
        'Shor’s QFT algorithm solves the Abelian Hidden Subgroup Problem over Z_n, whereas non-Abelian S_n links to Graph Isomorphism.'
      ],
      visualizationConfig: {
        mode: 'reversible-modular',
        defaultTheta: Math.PI / 2,
        defaultPhi: (2 * Math.PI) / 3,
        defaultRadius: 1,
        modBase: 2,
        modN: 7,
        caption: 'Non-Abelian S_3 basis-state permutations generated by SWAP and CNOT containing the 3-cycle cyclic orbit Z_3.'
      }
    },
    {
      id: 'd36-t3',
      dayNumber: 36,
      topicNumber: 3,
      title: 'Subgroups, Cosets & Lagrange’s Theorem',
      subtitle: 'Subgroup criterion H ≤ G, disjoint left cosets gH, index [G:H] = |G|/|H|, and stabilizer error-syndrome partitioning on the 8-element group D_4',
      definition: {
        intuition:
          'A subgroup H ≤ G is a subset of G that is itself a valid group under the same operation. Multiplying H on the left by elements g ∈ G tiles the entire group G into equal-sized, completely non-overlapping blocks called left cosets gH. Because every tile has exact size |H|, Lagrange’s Theorem guarantees that |H| must evenly divide |G|.',
        formalLatex:
          'H \\le G \\iff (H \\neq \\emptyset \\;\\land\\; \\forall a,b\\in H,\\; ab^{-1}\\in H), \\qquad |G| = [G:H]\\cdot |H| \\implies |H| \\mid |G|',
        keyTerms: [
          {
            term: 'Subgroup Criterion (H ≤ G)',
            traceId: 'd36-t3-sub',
            description: 'A non-empty subset closed under products and inverses—such as a commuting stabilizer subgroup H = {I_4, Z⊗Z} inside a larger Pauli/Clifford group G.'
          },
          {
            term: 'Left Coset Partition (gH)',
            traceId: 'd36-t3-coset',
            description: 'Shifted copy gH = {gh : h ∈ H}; any two cosets are either identical or completely disjoint, partitioning G into error equivalence classes.'
          },
          {
            term: 'Lagrange’s Theorem (|G| = [G:H]|H|)',
            traceId: 'd36-t3-lagrange',
            description: 'The order of every subgroup H (and of every element g ∈ G) divides the order |G|, fixing the exact count [G:H] = |G|/|H| of distinct cosets.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Lagrange’s Theorem and coset partitions are the exact mathematical backbone of Stabilizer Quantum Error Correction (surface codes, Steane code, Shor code): the stabilizer subgroup S ≤ P_n defines the protected codespace, and every distinct left coset E·S corresponds to a set of degenerate errors that share the exact same measurement syndrome and are corrected by the same recovery operator!',
        quantumDomains: [
          'Stabilizer Subgroups S ≤ P_n & Protected Codespaces',
          'Error Degeneracy & Syndrome Coset Decoding (E·S)',
          'Divisibility of Gate Orders in Finite Clifford Groups',
          'Coset States |gH⟩ in the Hidden Subgroup Problem'
        ],
        coreIdentityLatex:
          'D_4 = \\{\\pm I_4,\\; \\pm X\\otimes I,\\; \\pm Z\\otimes Z,\\; \\pm iY\\otimes Z\\}, \\quad |D_4|=8, \\quad H = \\{I_4, Z\\otimes Z\\} \\;(|H|=2) \\implies [D_4:H] = \\frac{8}{2} = 4'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'D_4 = (I_4 H) \\sqcup (-I_4 H) \\sqcup ((X\\otimes I)H) \\sqcup ((-X\\otimes I)H), \\qquad |gH| = |H| = 2 \\;\\forall g\\in D_4',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Subgroup H = {I_4, Z⊗Z} Inside the 8-Element Group D_4',
            formulaLatex:
              'I_4\\in H, \\qquad (Z\\otimes Z)^2 = I_4 \\in H \\implies H \\le D_4 \\quad (|H| = 2 \\mid 8 = |D_4|)',
            explanation:
              'H is non-empty and closed under ab⁻¹, forming an order-2 stabilizer subgroup of the order-8 Pauli dihedral group D_4 = ⟨X⊗I, Z⊗Z⟩.',
            traceIds: ['d36-t3-sub', 'd36-t3-lagrange']
          },
          {
            stepNumber: 2,
            title: 'Enumerate All 4 Disjoint Left Cosets of H in D_4',
            formulaLatex:
              '\\begin{aligned} I_4 H &= \\{I_4,\\; Z\\otimes Z\\}, & (-I_4)H &= \\{-I_4,\\; -Z\\otimes Z\\}, \\\\ (X\\otimes I)H &= \\{X\\otimes I,\\; -iY\\otimes Z\\}, & (-X\\otimes I)H &= \\{-X\\otimes I,\\; +iY\\otimes Z\\} \\end{aligned}',
            explanation:
              'Each coset has size 2, no element appears twice, and 4 × 2 = 8 covers every element of D_4 exactly once.',
            traceIds: ['d36-t3-coset', 'd36-t3-lagrange']
          },
          {
            stepNumber: 3,
            title: 'Connect Cosets to Quantum Error Syndromes',
            formulaLatex:
              'h|\\psi_0\\rangle = +|\\psi_0\\rangle \\;\\forall h\\in H, \\qquad (Z\\otimes Z)(g|\\psi_0\\rangle) = -(g|\\psi_0\\rangle) \\;\\forall g\\in (\\pm X\\otimes I)H',
            explanation:
              'All errors in the coset (X⊗I)H trigger the identical −1 stabilizer syndrome and map back to the codespace via the same coset recovery.',
            traceIds: ['d36-t3-coset']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Stabilizer Coset Partition & Error Recovery in D_4 (|D_4| = 8, |H| = 2, Index [D_4:H] = 4)',
        scenarioDescription:
          'Starting from a code state |ψ₀⟩ = [0.6, 0, 0, 0.8]ᵀ stabilized by H = {I_4, Z⊗Z} inside the 8-element group D_4 = ⟨X⊗I, Z⊗Z⟩, we apply a stabilizer from the identity coset I_4 H (Layer 1), a bit-flip error from the coset (X⊗I)H (Layer 2), a stabilizer syndrome check Z⊗Z moving into (−X⊗I)H (Layer 3), and the coset recovery −X⊗I ∈ (−X⊗I)H (Layer 4) to restore exact |ψ₀⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = 0.6|00\\rangle + 0.8|11\\rangle = [0.6,\\; 0,\\; 0,\\; 0.8]^T, \\qquad (Z\\otimes Z)|\\psi_0\\rangle = +|\\psi_0\\rangle',
        taggedValues: [
          {
            id: 'd36-t3-val-psi0',
            symbol: '|ψ₀⟩',
            latex: '|\\psi_0\\rangle = [0.6,\\; 0,\\; 0,\\; 0.8]^T',
            valueDisplay: '0.6|00⟩ + 0.8|11⟩ (codespace state)',
            tag: 'User-Defined',
            explanation: 'Logical 2-qubit state inside the +1 eigenspace of the stabilizer subgroup H = {I_4, Z⊗Z}.'
          },
          {
            id: 'd36-t3-val-d4',
            symbol: '|D_4|, |H|',
            latex: '|D_4| = 8, \\qquad |H| = 2, \\qquad H = \\{I_4,\\; Z\\otimes Z\\}',
            valueDisplay: '|G| = 8, |H| = 2',
            tag: 'Constant',
            explanation: 'Group order and stabilizer subgroup order in the 2-qubit Pauli dihedral group D_4.'
          },
          {
            id: 'd36-t3-val-index',
            symbol: '[D_4 : H]',
            latex: '[D_4 : H] = \\frac{|D_4|}{|H|} = \\frac{8}{2} = 4 \\text{ disjoint cosets}',
            valueDisplay: '4 cosets of size 2 (syndrome −1 detected)',
            tag: 'Formula-Defined',
            explanation: 'Lagrange index partitioning D_4 into 4 syndrome/phase cosets of exact size 2.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Identity Coset Stabilizer h = Z ⊗ Z ∈ I_4 H (Codespace Invariance)',
            gateName: 'h = Z ⊗ Z ∈ I_4 H',
            matrixLatex:
              'Z \\otimes Z = \\text{diag}(1,\\; -1,\\; -1,\\; 1)',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (Z \\otimes Z)|\\psi_0\\rangle = (+1)\\cdot 0.6|00\\rangle + (+1)\\cdot 0.8|11\\rangle = |\\psi_0\\rangle',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [1(0.6),\\; -1(0),\\; -1(0),\\; 1(0.8)]^T = [0.6,\\; 0,\\; 0,\\; 0.8]^T'
            ],
            arithmeticBreakdown: [
              'Every element in the identity coset I_4 H = {I_4, Z⊗Z} acts as +1 on the logical codespace.',
              'Norm check: 0.36 + 0 + 0 + 0.64 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.6,\\; 0,\\; 0,\\; 0.8]^T = |\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.36 + 0 + 0 + 0.64 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t3-sub', label: 'Subgroup Action h ∈ H', latex: '(Z\\otimes Z)|\\psi_0\\rangle = |\\psi_0\\rangle', role: 'operator' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Bit-Flip Error Coset g = X ⊗ I ∈ (X ⊗ I)H',
            gateName: 'g = X ⊗ I ∈ (X⊗I)H',
            matrixLatex:
              'X \\otimes I = \\begin{pmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (X \\otimes I)|\\psi_1\\rangle = 0.6|10\\rangle + 0.8|01\\rangle',
            substitutionStepsLatex: [
              'b_0 = 0, \\qquad b_1 = 0.8, \\qquad b_2 = 0.6, \\qquad b_3 = 0',
              '\\text{Degeneracy check: } (-iY\\otimes Z)|\\psi_0\\rangle = (X\\otimes I)(Z\\otimes Z)|\\psi_0\\rangle = |\\psi_2\\rangle \\;(\\text{same coset!})'
            ],
            arithmeticBreakdown: [
              'Both errors in the left coset (X⊗I)H = {X⊗I, −iY⊗Z} produce the exact same corrupted state [0, 0.8, 0.6, 0]ᵀ!',
              'Norm check: 0 + 0.64 + 0.36 + 0 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0,\\; 0.8,\\; 0.6,\\; 0]^T',
            probabilityVerificationLatex:
              '0 + 0.64 + 0.36 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t3-coset', label: 'Error Coset (X⊗I)H', latex: '(X\\otimes I)H', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Syndrome Check Z ⊗ Z: Eigenvalue −1 & Coset Composition (Z⊗Z)(X⊗I) = +iY⊗Z ∈ (−X⊗I)H',
            gateName: 'Z ⊗ Z (Syndrome Check)',
            matrixLatex:
              '(Z \\otimes Z)(X \\otimes I) = +iY \\otimes Z = \\begin{pmatrix} 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ -1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix} \\in (-X\\otimes I)H',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (Z \\otimes Z)|\\psi_2\\rangle = (-1)|\\psi_2\\rangle = [0,\\; -0.8,\\; -0.6,\\; 0]^T',
            substitutionStepsLatex: [
              'c_0 = 1(0) = 0, \\qquad c_1 = (-1)(0.8) = -0.8, \\qquad c_2 = (-1)(0.6) = -0.6, \\qquad c_3 = 1(0) = 0',
              '\\langle \\psi_2 | Z \\otimes Z | \\psi_2 \\rangle = -1 \\implies \\text{Syndrome flags coset } (\\pm X\\otimes I)H'
            ],
            arithmeticBreakdown: [
              'Because Z⊗Z anti-commutes with X⊗I, measuring Z⊗Z returns syndrome eigenvalue −1 without disturbing logical amplitudes 0.6 and 0.8!',
              'Algebraically, (Z⊗Z)(X⊗I) = +iY⊗Z lands cleanly inside the fourth Lagrange coset (−X⊗I)H.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0,\\; -0.8,\\; -0.6,\\; 0]^T = -|\\psi_2\\rangle',
            probabilityVerificationLatex:
              '0 + 0.64 + 0.36 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t3-lagrange', label: 'Coset 4: (−X⊗I)H', latex: '[D_4:H]=4', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Coset Recovery Operator r = −X ⊗ I ∈ (−X ⊗ I)H (Return to Identity Coset)',
            gateName: 'r = −X ⊗ I (Recovery)',
            matrixLatex:
              '-X \\otimes I = \\begin{pmatrix} 0 & 0 & -1 & 0 \\\\ 0 & 0 & 0 & -1 \\\\ -1 & 0 & 0 & 0 \\\\ 0 & -1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (-X \\otimes I)|\\psi_3\\rangle = (-X\\otimes I)(+iY\\otimes Z)|\\psi_0\\rangle = (Z\\otimes Z)|\\psi_0\\rangle = |\\psi_0\\rangle',
            substitutionStepsLatex: [
              'd_0 = -(-0.6) = 0.6, \\qquad d_1 = 0, \\qquad d_2 = 0, \\qquad d_3 = -(-0.8) = 0.8'
            ],
            arithmeticBreakdown: [
              'Multiplying by an inverse representative of (−X⊗I)H maps the state directly back into the identity coset I_4 H, recovering exact |ψ₀⟩ = [0.6, 0, 0, 0.8]ᵀ.',
              'Confirms Lagrange’s decomposition 8 = 4 × 2 governs exact stabilizer decoding.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.6,\\; 0,\\; 0,\\; 0.8]^T = |\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.36 + 0 + 0 + 0.64 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t3-coset', label: 'Recovered Codespace I_4 H', latex: '|\\psi_4\\rangle = |\\psi_0\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '|D_4| = 8, \\quad |H| = 2, \\quad [D_4:H] = 4 \\text{ disjoint cosets}; \\quad |\\psi_0\\rangle \\xrightarrow{Z\\otimes Z} |\\psi_0\\rangle \\xrightarrow{X\\otimes I} |\\psi_2\\rangle \\xrightarrow{Z\\otimes Z} -|\\psi_2\\rangle \\xrightarrow{-X\\otimes I} |\\psi_0\\rangle'
      },
      pythonImplementation: {
        library: 'NumPy + Qiskit Quantum Info (Lagrange Coset Partition & Recovery)',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)

I4 = np.kron(I2, I2)
XI = np.kron(X, I2)
ZZ = np.kron(Z, Z)
iYZ = 1j * np.kron(Y, Z)

D4 = [I4, -I4, XI, -XI, ZZ, -ZZ, iYZ, -iYZ]
H = [I4, ZZ]
print(f"|D4| = {len(D4)}, |H| = {len(H)}, Lagrange index [D4:H] = {len(D4)//len(H)}")

# Verify degeneracy inside coset (X⊗I)H = {X⊗I, -iY⊗Z}
psi0 = Statevector([0.6, 0.0, 0.0, 0.8])
print("Coset degeneracy (X⊗I)|psi0> == (-iY⊗Z)|psi0>:",
      np.allclose(psi0.evolve(Operator(XI)).data, psi0.evolve(Operator(-iYZ)).data))

psi = psi0
for idx, (label, M) in enumerate([("Z⊗Z", ZZ), ("X⊗I", XI), ("Z⊗Z (syn)", ZZ), ("-X⊗I (rec)", -XI)], 1):
    psi = psi.evolve(Operator(M))
    print(f"Layer {idx} ({label:10s}):", np.round(psi.data, 4))`,
        expectedOutput: `|D4| = 8, |H| = 2, Lagrange index [D4:H] = 4
Coset degeneracy (X⊗I)|psi0> == (-iY⊗Z)|psi0>: True
Layer 1 (Z⊗Z       ): [0.6+0.j 0. +0.j 0. +0.j 0.8+0.j]
Layer 2 (X⊗I       ): [0. +0.j 0.8+0.j 0.6+0.j 0. +0.j]
Layer 3 (Z⊗Z (syn) ): [ 0. +0.j -0.8+0.j -0.6+0.j  0. +0.j]
Layer 4 (-X⊗I (rec)): [0.6+0.j 0. +0.j 0. +0.j 0.8+0.j]`
      },
      useCase: {
        title: 'Degenerate Stabilizer Decoding & Surface-Code Error Cosets',
        libraryMapping: 'qiskit.quantum_info.StabilizerState & Stim/PyMatching Coset Decoders',
        algorithmicRole:
          'In topological surface codes, two error chains differing by a stabilizer plaquette belong to the same left coset E·S, so the decoder only needs to identify the correct coset rather than the exact microscopic error.',
        classicalAnalogy:
          'Standard-array coset-leader decoding in classical linear Hamming error-correcting codes.'
      },
      recap: [
        'A subgroup H ≤ G is a non-empty subset closed under products and inverses.',
        'Left cosets gH partition G into equal-sized disjoint blocks of size |H|.',
        'Lagrange’s Theorem proves |H| divides |G| with exact coset count [G:H] = |G|/|H|, governing stabilizer syndrome classes.',
        'Degenerate quantum errors within the same stabilizer coset E·S share one syndrome and are corrected by a single recovery gate.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 2 * Math.acos(0.6),
        defaultPhi: 0,
        defaultRadius: 1,
        caption: 'Stabilizer codespace invariance under H = {I_4, Z⊗Z} vs. coset shift under (X⊗I)H and recovery back to I_4 H.'
      }
    },
    {
      id: 'd36-t4',
      dayNumber: 36,
      topicNumber: 4,
      title: 'Group Homomorphisms, Kernels & Isomorphisms',
      subtitle: 'Structure-preserving maps φ(ab) = φ(a)φ(b), normal kernel ker(φ), First Isomorphism Theorem G/ker(φ) ≅ im(φ), and det: U(4) → U(1) with ker(det) = SU(4)',
      definition: {
        intuition:
          'A group homomorphism φ: G → K is a structure-preserving bridge between two groups: multiplying first in G and then mapping gives the exact same result as mapping first and multiplying in K. Elements that collapse to the identity e_K form the kernel ker(φ). When φ is bijective (ker(φ) = {e_G} and onto K), it is an isomorphism (G ≅ K)—meaning G and K are algebraically identical up to relabeling.',
        formalLatex:
          '\\phi(g_1 g_2) = \\phi(g_1)\\phi(g_2), \\qquad \\ker(\\phi) = \\{g \\in G : \\phi(g) = e_K\\}, \\qquad G / \\ker(\\phi) \\cong \\operatorname{im}(\\phi)',
        keyTerms: [
          {
            term: 'Group Homomorphism φ(ab) = φ(a)φ(b)',
            traceId: 'd36-t4-homo',
            description: 'Preserves group multiplication, maps identity to identity φ(e_G) = e_K, and preserves inverses φ(g⁻¹) = φ(g)⁻¹ (e.g., det(U₂U₁) = det(U₂)det(U₁)).'
          },
          {
            term: 'Kernel ker(φ) & Normal Subgroup',
            traceId: 'd36-t4-ker',
            description: 'Set of elements mapped to e_K; for det: U(4) → U(1), the kernel is the special unitary group SU(4) = {U ∈ U(4) : det(U) = 1}.'
          },
          {
            term: 'First Isomorphism Theorem (G/ker φ ≅ im φ)',
            traceId: 'd36-t4-iso',
            description: 'Quotienting G by the kernel yields an exact isomorphism to the image: U(4)/SU(4) ≅ U(1) separates global phase from physical 2-qubit gates.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Homomorphisms and kernels simplify every corner of quantum computing: det: U(2^n) → U(1) isolates physically observable SU(2^n) gates from unobservable global phases; the 2-to-1 covering homomorphism SU(2) → SO(3) with kernel {+I, −I} explains why a 2π qubit rotation gives a −1 global phase; and the Pauli-to-binary homomorphism P_n → Z_2^{2n} with kernel {±I, ±iI} enables fast classical Clifford simulation (Gottesman–Knill theorem).',
        quantumDomains: [
          'Determinant Homomorphism det: U(4) → U(1) & Kernel SU(4)',
          'Double-Cover Homomorphism SU(2) → SO(3) (Kernel {±I}, Day 37 Preview)',
          'Pauli-to-Symplectic Homomorphism P_n / {±I, ±iI} ≅ Z_2^{2n}',
          'Clifford-to-Symplectic Quotient & Gottesman–Knill Theorem'
        ],
        coreIdentityLatex:
          '\\det: U(4) \\to U(1), \\qquad \\det(U_4 U_3 U_2 U_1) = \\prod_{k=1}^4 \\det(U_k), \\qquad \\ker(\\det) = SU(4), \\qquad U(4)/SU(4) \\cong U(1)'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\phi(U_k) = \\det(U_k) \\in U(1), \\qquad \\phi(U_4 U_3 U_2 U_1) = (+i)(-1)(+i)(+1) = +1 \\implies U_{\\text{tot}} \\in \\ker(\\det) = SU(4)',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Homomorphism Law φ(AB) = φ(A)φ(B) for Determinant on U(4)',
            formulaLatex:
              '\\det(U_2 U_1) = \\det(U_2)\\det(U_1), \\qquad |\\det(U)|^2 = \\det(U^\\dagger U) = \\det(I_4) = 1 \\implies \\det(U) \\in U(1)',
            explanation:
              'Every unitary determinant lies on the unit circle U(1) = {e^{iθ}}, and matrix products map to complex scalar multiplication.',
            traceIds: ['d36-t4-homo']
          },
          {
            stepNumber: 2,
            title: 'Identify Kernel SU(4) and Quotient Isomorphism U(4)/SU(4) ≅ U(1)',
            formulaLatex:
              '\\ker(\\det) = \\{U \\in U(4) : \\det(U) = +1\\} = SU(4) \\triangleleft U(4), \\qquad U(4)/SU(4) \\cong U(1)',
            explanation:
              'Any gate U ∈ U(4) factors into a global phase e^{iα} (in U(1)) times a kernel element e^{−iα}U ∈ SU(4).',
            traceIds: ['d36-t4-ker', 'd36-t4-iso']
          },
          {
            stepNumber: 3,
            title: 'Track Individual Gate Images Into U(1) Across a 4-Gate Circuit',
            formulaLatex:
              '\\det(H\\otimes I)=+1, \\quad \\det(\\text{CS})=+i, \\quad \\det(\\text{CNOT})=-1, \\quad \\det(\\text{SWAP}\\cdot\\text{CS}^\\dagger)=+i',
            explanation:
              'Even though Layers 2, 3, and 4 each lie outside SU(4), their U(1) images multiply to (+i)(−1)(+i)(+1) = +1, returning the composite unitary into ker(det) = SU(4)!',
            traceIds: ['d36-t4-homo', 'd36-t4-ker']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Gate Homomorphism Trace det: U(4) → U(1) Showing Kernel Entry U_tot = U_4 U_3 U_2 U_1 ∈ SU(4) = ker(det)',
        scenarioDescription:
          'Starting from a unique normalized 2-qubit state |ψ₀⟩ = (1/√2)[0.8, 0.6, 0.6, −0.8]ᵀ, we evolve through 4 distinct 2-qubit unitary gates—U₁ = H⊗I (det = +1), U₂ = CS (det = +i), U₃ = CNOT_{1→0} (det = −1), and U₄ = SWAP·CS† (det = +i)—verifying both the exact statevector evolution and the multiplicative U(1) homomorphism trace returning into ker(det) = SU(4).',
        initialStateLatex:
          '|\\psi_0\\rangle = \\frac{1}{\\sqrt{2}}[0.8,\\; 0.6,\\; 0.6,\\; -0.8]^T \\approx [0.5657,\\; 0.4243,\\; 0.4243,\\; -0.5657]^T',
        taggedValues: [
          {
            id: 'd36-t4-val-psi0',
            symbol: '|ψ₀⟩',
            latex: '|\\psi_0\\rangle = \\frac{1}{\\sqrt{2}}[0.8,\\; 0.6,\\; 0.6,\\; -0.8]^T',
            valueDisplay: '(1/√2)[0.8, 0.6, 0.6, −0.8]ᵀ',
            tag: 'User-Defined',
            explanation: 'Normalized 2-qubit state chosen so Layer 1 (H⊗I) produces clean 1-decimal amplitudes [0.7, −0.1, 0.1, 0.7]ᵀ.'
          },
          {
            id: 'd36-t4-val-dets',
            symbol: 'φ(U₁..U₄)',
            latex: '\\det(U_1)=+1, \\quad \\det(U_2)=+i, \\quad \\det(U_3)=-1, \\quad \\det(U_4)=+i',
            valueDisplay: 'U(1) images: +1, +i, −1, +i',
            tag: 'Constant',
            explanation: 'Exact complex unit-circle determinants of the four 2-qubit gates under φ = det.'
          },
          {
            id: 'd36-t4-val-ker',
            symbol: 'det(U_tot) & |ψ₄⟩',
            latex: '\\det(U_{\\text{tot}}) = (+i)(-1)(+i)(+1) = +1 \\in \\ker(\\det), \\qquad |\\psi_4\\rangle = [0.7,\\; 0.7i,\\; -0.1,\\; -0.1i]^T',
            valueDisplay: 'U_tot ∈ SU(4), |ψ₄⟩ = [0.7,−0.1]ᵀ⊗[1,i]ᵀ',
            tag: 'Formula-Defined',
            explanation: 'Cumulative homomorphism returns to +1 (kernel SU(4)) while disentangling the output into an exact product state.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — U₁ = H ⊗ I₂ (Inside Kernel: det(U₁) = (−1)² = +1 ∈ SU(4))',
            gateName: 'U₁ = H ⊗ I₂ (det = +1)',
            matrixLatex:
              'U_1 = H \\otimes I_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = U_1|\\psi_0\\rangle, \\qquad \\phi(U_1) = \\det(H)^2 \\det(I_2)^2 = (-1)^2(1)^2 = +1',
            substitutionStepsLatex: [
              'a_0 = \\frac{0.8+0.6}{2} = 0.7, \\qquad a_1 = \\frac{0.6-0.8}{2} = -0.1',
              'a_2 = \\frac{0.8-0.6}{2} = 0.1, \\qquad a_3 = \\frac{0.6+0.8}{2} = 0.7'
            ],
            arithmeticBreakdown: [
              'Although det(H) = −1 in U(2), tensoring with I_2 squares the determinant: det(H⊗I_2) = (−1)² = +1, so U₁ ∈ ker(det) = SU(4)!',
              'Norm check: 0.49 + 0.01 + 0.01 + 0.49 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.7,\\; -0.1,\\; 0.1,\\; 0.7]^T, \\qquad \\phi(U_1) = +1',
            probabilityVerificationLatex:
              '0.49 + 0.01 + 0.01 + 0.49 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t4-ker', label: 'U₁ ∈ ker(det) = SU(4)', latex: '\\det(U_1) = +1', role: 'operator' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — U₂ = CS (Leaves Kernel: φ(U₂U₁) = (+i)(+1) = +i ∈ U(1))',
            gateName: 'U₂ = CS (det = +i)',
            matrixLatex:
              'U_2 = \\text{CS} = \\text{diag}(1,\\; 1,\\; 1,\\; i)',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\qquad \\phi(U_2 U_1) = \\det(U_2)\\det(U_1) = (+i)(+1) = +i',
            substitutionStepsLatex: [
              'b_0 = 0.7, \\qquad b_1 = -0.1, \\qquad b_2 = 0.1, \\qquad b_3 = i(0.7) = 0.7i'
            ],
            arithmeticBreakdown: [
              'Controlled-S introduces determinant +i, moving the circuit out of SU(4) into the U(1) coset with phase +π/2.',
              'Norm check: 0.49 + 0.01 + 0.01 + 0.49 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.7,\\; -0.1,\\; 0.1,\\; 0.7i]^T, \\qquad \\phi(U_2 U_1) = +i',
            probabilityVerificationLatex:
              '0.49 + 0.01 + 0.01 + 0.49 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t4-homo', label: 'Homomorphism φ(U₂U₁) = +i', latex: '\\det(U_2 U_1)=+i', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — U₃ = CNOT_{1→0} (Homomorphism Product φ(U₃U₂U₁) = (−1)(+i) = −i)',
            gateName: 'U₃ = CNOT_{1→0} (det = −1)',
            matrixLatex:
              'U_3 = \\text{CNOT}_{1\\to 0} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\qquad \\phi(U_3 U_2 U_1) = (-1)(+i) = -i',
            substitutionStepsLatex: [
              'c_0 = 0.7, \\qquad c_1 = -0.1, \\qquad c_2 = b_3 = 0.7i, \\qquad c_3 = b_2 = 0.1'
            ],
            arithmeticBreakdown: [
              'CNOT swaps a single pair of rows (|10⟩ ↔ |11⟩), so det(CNOT) = −1; multiplying in U(1) sends +i ↦ −i.',
              'Norm check: 0.49 + 0.01 + 0.49 + 0.01 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.7,\\; -0.1,\\; 0.7i,\\; 0.1]^T, \\qquad \\phi(U_3 U_2 U_1) = -i',
            probabilityVerificationLatex:
              '0.49 + 0.01 + 0.49 + 0.01 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t4-homo', label: 'Homomorphism φ(U₃U₂U₁) = −i', latex: '(-1)(+i)=-i', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — U₄ = SWAP·CS† (Kernel Return: φ(U_tot) = (+i)(−i) = +1 ⇒ U_tot ∈ SU(4))',
            gateName: 'U₄ = SWAP·CS† (det = +i)',
            matrixLatex:
              'U_4 = \\text{SWAP}\\cdot\\text{CS}^\\dagger = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & -i \\end{pmatrix}, \\qquad \\det(U_4) = (-1)(-i) = +i',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_4|\\psi_3\\rangle, \\qquad \\phi(U_4 U_3 U_2 U_1) = (+i)(-i) = +1 \\implies U_{\\text{tot}} \\in \\ker(\\det) = SU(4)',
            substitutionStepsLatex: [
              'd_0 = 0.7, \\qquad d_1 = c_2 = 0.7i, \\qquad d_2 = c_1 = -0.1, \\qquad d_3 = (-i)(0.1) = -0.1i',
              '|\\psi_4\\rangle = [0.7,\\; 0.7i,\\; -0.1,\\; -0.1i]^T = (0.7|0\\rangle - 0.1|1\\rangle) \\otimes (|0\\rangle + i|1\\rangle)'
            ],
            arithmeticBreakdown: [
              'Composite determinant equals (+i)(−1)(+i)(+1) = +1 identically, proving U_tot ∈ SU(4) = ker(det) without ever computing det(U_tot) from scratch!',
              'Norm check: 0.49 + 0.49 + 0.01 + 0.01 = 1.0000 (and the output disentangles cleanly into a product state).'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.7,\\; 0.7i,\\; -0.1,\\; -0.1i]^T, \\qquad \\det(U_{\\text{tot}}) = +1 \\in SU(4)',
            probabilityVerificationLatex:
              '0.49 + 0.49 + 0.01 + 0.01 = 1.0000',
            traceTokens: [
              { tokenId: 'd36-t4-iso', label: 'U_tot ∈ ker(det) = SU(4)', latex: 'U(4)/SU(4) \\cong U(1)', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\det(U_4 U_3 U_2 U_1) = (+i)(-1)(+i)(+1) = +1 \\implies U_{\\text{tot}} \\in \\ker(\\det) = SU(4), \\qquad U(4)/SU(4) \\cong U(1)'
      },
      pythonImplementation: {
        library: 'NumPy + Qiskit Quantum Info (Determinant Homomorphism & Kernel Check)',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
I2 = np.eye(2, dtype=complex)

U1 = np.kron(H, I2)
U2 = np.diag([1, 1, 1, 1j])
U3 = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)
U4 = np.array([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,-1j]], dtype=complex)

U_tot = U4 @ U3 @ U2 @ U1
prod_dets = np.linalg.det(U4) * np.linalg.det(U3) * np.linalg.det(U2) * np.linalg.det(U1)
print("Individual dets:", [np.round(np.linalg.det(U), 4) for U in [U1, U2, U3, U4]])
print("Homomorphism det(U_tot) == prod det(Uk):", np.isclose(np.linalg.det(U_tot), prod_dets))
print("U_tot in ker(det) = SU(4):", np.isclose(np.linalg.det(U_tot), 1.0))

psi = Statevector(np.array([0.8, 0.6, 0.6, -0.8]) / np.sqrt(2))
for k, U in enumerate([U1, U2, U3, U4], 1):
    psi = psi.evolve(Operator(U))
    print(f"Layer {k}:", np.round(psi.data, 4))`,
        expectedOutput: `Individual dets: [(1+0j), 1j, (-1+0j), 1j]
Homomorphism det(U_tot) == prod det(Uk): True
U_tot in ker(det) = SU(4): True
Layer 1: [ 0.7+0.j -0.1+0.j  0.1+0.j  0.7+0.j]
Layer 2: [ 0.7+0.j -0.1+0.j  0.1+0.j  0. +0.7j]
Layer 3: [ 0.7+0.j -0.1+0.j  0. +0.7j  0.1+0.j]
Layer 4: [ 0.7+0.j  0. +0.7j -0.1+0.j  0. -0.1j]`
      },
      useCase: {
        title: 'Global-Phase Quotienting U(2^n)/SU(2^n) ≅ U(1) & Clifford Tableau Simulation',
        libraryMapping: 'qiskit.quantum_info.Clifford & Operator.equiv() (global-phase quotient)',
        algorithmicRole:
          'Equivalence checking of compiled quantum circuits checks whether U_compiled† U_target lies in the global-phase kernel {e^{iα}I}, while Aaronson–Gottesman tableau simulators exploit the Pauli-to-binary homomorphism P_n/{±I, ±iI} ≅ Z_2^{2n}.',
        classicalAnalogy:
          'Logarithm homomorphism log(ab) = log(a) + log(b) converting positive real multiplication into addition.'
      },
      recap: [
        'A group homomorphism φ: G → K preserves products φ(ab) = φ(a)φ(b), identity, and inverses.',
        'The kernel ker(φ) = {g ∈ G : φ(g) = e_K} is a normal subgroup, and the First Isomorphism Theorem states G/ker(φ) ≅ im(φ).',
        'For 2-qubit gates, det: U(4) → U(1) has kernel SU(4) and yields U(4)/SU(4) ≅ U(1), cleanly separating global phase from physical gate action.',
        'Tracking scalar determinants across a circuit verifies whether the composite 2-qubit unitary lands inside SU(4) = ker(det).'
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: Math.PI / 2,
        defaultPhi: Math.PI / 2,
        defaultRadius: 1,
        caption: 'Determinant homomorphism mapping 2-qubit unitary gates onto the U(1) unit circle {+1, +i, −1, −i} and returning into ker(det) = SU(4).'
      }
    }
  ]
};
