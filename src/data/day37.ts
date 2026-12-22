import { DayModule } from '../types/syllabus';

export const day37Module: DayModule = {
  dayNumber: 37,
  phaseTitle: 'Phase 5: Calculus, Differential Equations, Fourier & Group Theory (Days 32–38)',
  dayTheme: 'Matrix Lie Groups U(n)/SU(n)/SO(n), SU(2) Double Cover of SO(3), Lie Algebras & Exponential Map, Group Representations & Irreps',
  auditSummaryFromPrevDay:
    'Day 36 Audit Passed (100% Compliant): All 4 group-theory topics (Group Axioms, Abelian/Cyclic Z_n & Symmetric S_n Groups, Subgroups/Cosets & Lagrange’s Theorem, Homomorphisms/Kernels & Isomorphisms) verified against Page 6 of the syllabus with exact 4-layer 4×4 arithmetic, unique traceIds, complete value tags, 4 recap points, and verified Qiskit/NumPy code.',
  topics: [
    {
      id: 'd37-t1',
      dayNumber: 37,
      topicNumber: 1,
      title: 'Matrix Lie Groups: U(n), SU(n) & SO(n)',
      subtitle: 'Continuous smooth manifolds of unitary U(n) (dim n²), special unitary SU(n) (dim n²−1), and special orthogonal SO(n) (dim n(n−1)/2) quantum gates',
      definition: {
        intuition:
          'Unlike finite groups such as S_3 or D_4, a Matrix Lie Group is simultaneously a group and a smooth continuous manifold—meaning you can continuously vary rotation angles (like θ in R_y(θ)) while remaining inside the group. Quantum computing rests on three nested compact matrix Lie groups: all norm-preserving complex gates U(n), phase-fixed special unitary gates SU(n), and real orthogonal rotations SO(n).',
        formalLatex:
          'SO(n) \\subset SU(n) \\subset U(n), \\qquad \\dim_{\\mathbb{R}} U(n) = n^2, \\quad \\dim_{\\mathbb{R}} SU(n) = n^2 - 1, \\quad \\dim_{\\mathbb{R}} SO(n) = \\frac{n(n-1)}{2}',
        keyTerms: [
          {
            term: 'Unitary Lie Group U(n)',
            traceId: 'd37-t1-un',
            description: 'All n×n complex matrices satisfying U†U = I_n; real manifold dimension n² (for 2 qubits, dim U(4) = 16).'
          },
          {
            term: 'Special Unitary Group SU(n)',
            traceId: 'd37-t1-sun',
            description: 'Unitary matrices with det(U) = +1; real dimension n² − 1 (dim SU(2) = 3, dim SU(4) = 15 physical 2-qubit degrees of freedom).'
          },
          {
            term: 'Special Orthogonal Group SO(n)',
            traceId: 'd37-t1-son',
            description: 'Real orthogonal matrices with RᵀR = I_n and det(R) = +1; dim SO(3) = 3 (Bloch rotations) and dim SO(4) = 6 (real 2-qubit Givens gates).'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Every parameterized quantum gate in a variational circuit (VQE/QAOA) traces a smooth path inside SU(2^n). Counting Lie group dimensions immediately tells us the minimum number of continuous real parameters required for universal synthesis: 3 Euler angles for any single-qubit gate in SU(2), and 15 real parameters (KAK / Cartan decomposition) for any 2-qubit gate in SU(4).',
        quantumDomains: [
          'KAK / Cartan 15-Parameter Decomposition of SU(4)',
          'Real-Amplitude Matchgate & Givens Rotations in SO(4)',
          'Global-Phase Separation U(4) = U(1) · SU(4)',
          'Haar-Random Unitary Sampling on Compact Lie Manifolds'
        ],
        coreIdentityLatex:
          '\\dim SO(4) = 6 < \\dim SU(4) = 15 < \\dim U(4) = 16, \\qquad R\\in SO(4) \\implies R^T R = I_4,\\; \\det R = 1'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'U^\\dagger U = I_4 \\;\\text{(in } U(4)\\text{)}, \\qquad \\det U = +1 \\;\\text{(in } SU(4)\\text{)}, \\qquad U = U^* \\;\\text{(in } SO(4)\\text{)}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Real Orthogonality & Unit Determinant for SO(4)',
            formulaLatex:
              'R(\\alpha) = \\begin{pmatrix} \\cos\\alpha & \\sin\\alpha \\\\ -\\sin\\alpha & \\cos\\alpha \\end{pmatrix} \\in SO(2) \\implies I_2 \\otimes R(\\alpha) \\in SO(4), \\quad \\det = (+1)^2 = +1',
            explanation:
              'Real Givens rotations preserve real subspaces and have 6 independent rotation planes in ℝ⁴.',
            traceIds: ['d37-t1-son']
          },
          {
            stepNumber: 2,
            title: 'Step From SO(4) Into Strict Complex SU(4) With det = +1',
            formulaLatex:
              'U_2 = \\text{diag}(i, -i, -i, i) = e^{i(\\pi/2)Z\\otimes Z}, \\qquad \\det U_2 = (i)(-i)(-i)(i) = +1 \\implies U_2 \\in SU(4) \\setminus SO(4)',
            explanation:
              'Complex entries leave SO(4) while preserving unit determinant inside the 15-dimensional manifold SU(4).',
            traceIds: ['d37-t1-sun']
          },
          {
            stepNumber: 3,
            title: 'Step From SU(4) Into Full U(4) With det = e^{iφ} ≠ 1',
            formulaLatex:
              'U_3 = \\text{CS} = \\text{diag}(1, 1, 1, i) \\implies U_3^\\dagger U_3 = I_4, \\quad \\det U_3 = +i \\implies U_3 \\in U(4) \\setminus SU(4)',
            explanation:
              'The extra complex phase determinant supplies the 16th real dimension separating U(4) from SU(4).',
            traceIds: ['d37-t1-un', 'd37-t1-sun']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Nested Lie Group Trajectory SO(4) → SU(4) → U(4) → SO(4) on 2-Qubit State |ψ₀⟩',
        scenarioDescription:
          'Starting from a unique real normalized 2-qubit state |ψ₀⟩ = [0.48, 0.36, 0.48, −0.64]ᵀ, we apply four continuous matrix Lie group gates spanning the strict hierarchy SO(4) ⊂ SU(4) ⊂ U(4): a real block rotation I₂⊗R(α) ∈ SO(4) (Layer 1), a complex ZZ phase gate diag(i,−i,−i,i) ∈ SU(4)\\SO(4) (Layer 2), a controlled-S gate ∈ U(4)\\SU(4) (Layer 3), and a real Givens rotation on {|00⟩,|11⟩} ∈ SO(4) (Layer 4).',
        initialStateLatex:
          '|\\psi_0\\rangle = [0.48,\\; 0.36,\\; 0.48,\\; -0.64]^T, \\qquad \\||\\psi_0\\rangle\\|^2 = 0.2304 + 0.1296 + 0.2304 + 0.4096 = 1.0000',
        taggedValues: [
          {
            id: 'd37-t1-val-psi0',
            symbol: '|ψ₀⟩, cos α, sin α',
            latex: '|\\psi_0\\rangle = [0.48, 0.36, 0.48, -0.64]^T, \\qquad \\cos\\alpha = 0.8,\\; \\sin\\alpha = 0.6',
            valueDisplay: '3-4-5 real vector & α = arcsin(0.6)',
            tag: 'User-Defined',
            explanation: 'Pythagorean-ratio initial amplitudes and rotation angle yielding exact decimal arithmetic.'
          },
          {
            id: 'd37-t1-val-dims',
            symbol: 'dim SO(4), SU(4), U(4)',
            latex: '\\dim SO(4) = 6, \\qquad \\dim SU(4) = 15, \\qquad \\dim U(4) = 16',
            valueDisplay: 'Manifold dimensions 6 < 15 < 16',
            tag: 'Constant',
            explanation: 'Exact real Lie-manifold parameter counts for 2-qubit matrix Lie groups.'
          },
          {
            id: 'd37-t1-val-det',
            symbol: 'det(U_tot) & |ψ₄⟩',
            latex: '\\det(R_4 U_3 U_2 R_1) = (+1)(+i)(+1)(+1) = +i, \\qquad |\\psi_4\\rangle = [-0.48+0.48i,\\; 0,\\; 0,\\; 0.64+0.36i]^T',
            valueDisplay: 'U_tot ∈ U(4)\\SU(4), norm² = 1.0000',
            tag: 'Formula-Defined',
            explanation: 'Composite Lie group membership and exact final complex amplitudes.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Real Orthogonal Gate R₁ = I₂ ⊗ R(α) ∈ SO(4) (Entangling Compression)',
            gateName: 'R₁ ∈ SO(4) (det = +1)',
            matrixLatex:
              'R_1 = \\begin{pmatrix} 0.8 & 0.6 & 0 & 0 \\\\ -0.6 & 0.8 & 0 & 0 \\\\ 0 & 0 & 0.8 & 0.6 \\\\ 0 & 0 & -0.6 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = R_1|\\psi_0\\rangle, \\qquad R_1^T R_1 = I_4, \\quad \\det R_1 = +1',
            substitutionStepsLatex: [
              'a_0 = 0.8(0.48) + 0.6(0.36) = 0.384 + 0.216 = 0.60, \\qquad a_1 = -0.6(0.48) + 0.8(0.36) = 0.00',
              'a_2 = 0.8(0.48) + 0.6(-0.64) = 0.384 - 0.384 = 0.00, \\qquad a_3 = -0.6(0.48) + 0.8(-0.64) = -0.80'
            ],
            arithmeticBreakdown: [
              'Real SO(4) rotation compresses the 4-component state cleanly onto the Bell-like subspace 0.6|00⟩ − 0.8|11⟩.',
              'Norm check: 0.36 + 0 + 0 + 0.64 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.6,\\; 0,\\; 0,\\; -0.8]^T',
            probabilityVerificationLatex:
              '0.36 + 0 + 0 + 0.64 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t1-son', label: 'SO(4) Real Rotation', latex: 'R_1 \\in SO(4)', role: 'operator' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Complex Special Unitary Gate U₂ = diag(i, −i, −i, i) ∈ SU(4)\\SO(4)',
            gateName: 'U₂ ∈ SU(4) (det = +1)',
            matrixLatex:
              'U_2 = \\text{diag}(i,\\; -i,\\; -i,\\; i) = e^{i(\\pi/2)Z\\otimes Z}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = U_2|\\psi_1\\rangle, \\qquad \\det U_2 = (i)(-i)(-i)(i) = +1',
            substitutionStepsLatex: [
              'b_0 = i(0.6) = 0.6i, \\qquad b_1 = 0, \\qquad b_2 = 0, \\qquad b_3 = i(-0.8) = -0.8i'
            ],
            arithmeticBreakdown: [
              'Introduces genuine complex phases while staying strictly inside SU(4) because det(U₂) = +1.',
              'Norm check: |0.6i|² + |−0.8i|² = 0.36 + 0.64 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.6i,\\; 0,\\; 0,\\; -0.8i]^T',
            probabilityVerificationLatex:
              '0.36 + 0 + 0 + 0.64 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t1-sun', label: 'SU(4) Special Unitary', latex: 'U_2 \\in SU(4)', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Full Unitary Gate U₃ = CS = diag(1, 1, 1, i) ∈ U(4)\\SU(4)',
            gateName: 'U₃ ∈ U(4) (det = +i)',
            matrixLatex:
              'U_3 = \\text{diag}(1,\\; 1,\\; 1,\\; i)',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_3|\\psi_2\\rangle, \\qquad \\det U_3 = +i \\neq 1 \\implies U_3 \\in U(4)\\setminus SU(4)',
            substitutionStepsLatex: [
              'c_0 = 0.6i, \\qquad c_1 = 0, \\qquad c_2 = 0, \\qquad c_3 = i(-0.8i) = -0.8(-1) = +0.8'
            ],
            arithmeticBreakdown: [
              'Applies a relative π/2 phase on |11⟩, rotating −0.8i to +0.8 while lifting determinant to +i ∈ U(1).',
              'Norm check: 0.36 + 0.64 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.6i,\\; 0,\\; 0,\\; 0.8]^T',
            probabilityVerificationLatex:
              '0.36 + 0 + 0 + 0.64 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t1-un', label: 'U(4) Unitary Gate', latex: 'U_3 \\in U(4)', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Two-Level Givens Rotation R₄ ∈ SO(4) Mixing {|00⟩, |11⟩}',
            gateName: 'R₄ ∈ SO(4) (det = +1)',
            matrixLatex:
              'R_4 = \\begin{pmatrix} 0.8 & 0 & 0 & -0.6 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0.6 & 0 & 0 & 0.8 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = R_4|\\psi_3\\rangle, \\qquad \\det(R_4 U_3 U_2 R_1) = (+1)(+i)(+1)(+1) = +i',
            substitutionStepsLatex: [
              'd_0 = 0.8(0.6i) - 0.6(0.8) = -0.48 + 0.48i, \\qquad d_1 = 0, \\qquad d_2 = 0',
              'd_3 = 0.6(0.6i) + 0.8(0.8) = 0.64 + 0.36i'
            ],
            arithmeticBreakdown: [
              'Real Givens rotation mixes the orthogonal imaginary (0.6i) and real (0.8) amplitudes into complex entries.',
              'Exact norm check: |−0.48+0.48i|² + |0.64+0.36i|² = (0.2304+0.2304) + (0.4096+0.1296) = 0.4608 + 0.5392 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [-0.48+0.48i,\\; 0,\\; 0,\\; 0.64+0.36i]^T',
            probabilityVerificationLatex:
              '0.4608 + 0 + 0 + 0.5392 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t1-un', label: 'Composite ∈ U(4)', latex: 'U_{\\text{tot}} \\in U(4)', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'SO(4) \\subset SU(4) \\subset U(4): \\; |\\psi_0\\rangle \\xrightarrow{SO(4)} [0.6,0,0,-0.8]^T \\xrightarrow{SU(4)} [0.6i,0,0,-0.8i]^T \\xrightarrow{U(4)} [0.6i,0,0,0.8]^T \\xrightarrow{SO(4)} [-0.48+0.48i,0,0,0.64+0.36i]^T'
      },
      pythonImplementation: {
        library: 'NumPy + Qiskit Quantum Info (Matrix Lie Group Verification)',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

R_alpha = np.array([[0.8, 0.6], [-0.6, 0.8]], dtype=complex)
R1 = np.kron(np.eye(2), R_alpha)
U2 = np.diag([1j, -1j, -1j, 1j])
U3 = np.diag([1, 1, 1, 1j])
R4 = np.array([[0.8,0,0,-0.6],[0,1,0,0],[0,0,1,0],[0.6,0,0,0.8]], dtype=complex)

for name, M in [("R1 (SO4)", R1), ("U2 (SU4)", U2), ("U3 (U4) ", U3), ("R4 (SO4)", R4)]:
    is_real = np.allclose(M.imag, 0)
    det_val = np.round(np.linalg.det(M), 4)
    print(f"{name}: unitary={Operator(M).is_unitary()}, real={is_real}, det={det_val}")

psi = Statevector([0.48, 0.36, 0.48, -0.64])
for k, M in enumerate([R1, U2, U3, R4], 1):
    psi = psi.evolve(Operator(M))
    print(f"Layer {k}:", np.round(psi.data, 4), "| Sum P =", round(sum(psi.probabilities()), 4))`,
        expectedOutput: `R1 (SO4): unitary=True, real=True, det=(1+0j)
U2 (SU4): unitary=True, real=False, det=(1+0j)
U3 (U4) : unitary=True, real=False, det=1j
R4 (SO4): unitary=True, real=True, det=(1+0j)
Layer 1: [ 0.6+0.j  0. +0.j  0. +0.j -0.8+0.j] | Sum P = 1.0
Layer 2: [ 0.+0.6j  0.+0.j   0.+0.j   0.-0.8j] | Sum P = 1.0
Layer 3: [0. +0.6j 0. +0.j  0. +0.j  0.8+0.j ] | Sum P = 1.0
Layer 4: [-0.48+0.48j  0.  +0.j    0.  +0.j    0.64+0.36j] | Sum P = 1.0`
      },
      useCase: {
        title: 'Parameter Counting in Hardware-Efficient Ansätze & Two-Qubit KAK Synthesis',
        libraryMapping: 'qiskit.synthesis.TwoQubitBasisDecomposer & scipy.stats.unitary_group',
        algorithmicRole:
          'Knowing dim SU(4) = 15 proves that at most 3 CNOT gates plus 15 single-qubit rotation angles suffice to synthesize ANY 2-qubit quantum gate exactly.',
        classicalAnalogy:
          '3D aerospace attitude control using SO(3) rotation matrices versus unit quaternions.'
      },
      recap: [
        'Matrix Lie groups combine group axioms with smooth manifold structure, enabling continuous parameterized gates.',
        'Real manifold dimensions scale as dim U(n) = n², dim SU(n) = n² − 1, and dim SO(n) = n(n−1)/2.',
        'For 2 qubits, the nested hierarchy SO(4) ⊂ SU(4) ⊂ U(4) has dimensions 6 < 15 < 16.',
        'Every physical 2-qubit gate modulo global phase lives in the 15-dimensional special unitary group SU(4).'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 2 * Math.acos(0.6),
        defaultPhi: Math.PI / 2,
        defaultRadius: 1,
        caption: 'Smooth continuous Lie-group evolution traversing SO(4) real rotations, SU(4) special unitaries, and full U(4) phase gates.'
      }
    },
    {
      id: 'd37-t2',
      dayNumber: 37,
      topicNumber: 2,
      title: 'SU(2) Double Cover of SO(3) (Single-Qubit Rotations on the Bloch Sphere)',
      subtitle: '2-to-1 homomorphism Φ: SU(2) → SO(3) with kernel {+I, −I}, half-angle rotations exp(−iθ n̂·σ/2), and physical 2π spinor phase kickback',
      definition: {
        intuition:
          'A single-qubit gate U ∈ SU(2) rotates the 3D Bloch vector r⃗ by an ordinary 3D rotation R ∈ SO(3)—yet SU(2) wraps around SO(3) TWICE! Because U and −U produce the exact same conjugation U(r⃗·σ⃗)U† = (−U)(r⃗·σ⃗)(−U)†, rotating a qubit by 2π returns its Bloch vector to the start while multiplying its quantum statevector by −1; only a full 4π (720°) rotation restores +I₂.',
        formalLatex:
          '\\Phi: SU(2) \\to SO(3), \\quad U(\\vec{r}\\cdot\\vec{\\sigma})U^\\dagger = (R\\vec{r})\\cdot\\vec{\\sigma}, \\quad \\ker(\\Phi) = \\{\\pm I_2\\}, \\quad R_{\\hat{n}}(2\\pi) = -I_2,\\; R_{\\hat{n}}(4\\pi) = +I_2',
        keyTerms: [
          {
            term: '2-to-1 Covering Map Φ: SU(2) → SO(3)',
            traceId: 'd37-t2-cover',
            description: 'Surjective Lie group homomorphism mapping antipodal unitaries {+U, −U} in SU(2) to the identical 3D Bloch rotation R ∈ SO(3).'
          },
          {
            term: 'Half-Angle Spinor Formula e^{−i(θ/2)n̂·σ}',
            traceId: 'd37-t2-half',
            description: 'The factor θ/2 inside single-qubit rotation gates causes a 2π Bloch revolution to correspond to an SU(2) angle of π (cos π = −1).'
          },
          {
            term: 'Observable 2π Phase Kickback',
            traceId: 'd37-t2-kickback',
            description: 'While −1 is unobservable on an isolated qubit, controlling R_z(2π) = −I₂ from an ancilla |+⟩ flips the control orthogonally to |−⟩!'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'The double cover SO(3) ≅ SU(2)/{±I₂} explains why every single-qubit gate matrix carries θ/2 rather than θ, why controlled-R_z(2π) is NOT the identity gate (it is actually Z⊗I!), and why neutron/qubit interferometers experimentally distinguish 360° (2π) from 720° (4π) rotations.',
        quantumDomains: [
          'Single-Qubit Bloch Sphere Gate Geometry (R_x, R_y, R_z)',
          'Controlled-Rotation Phase Kickback (CR_z(2π) = Z ⊗ I)',
          'Spin-1/2 4π Periodicity & Berry / Geometric Phases',
          'Topological Non-Contractible Loops in SO(3) vs. Simply Connected SU(2)'
        ],
        coreIdentityLatex:
          'R_z(\\theta) = \\begin{pmatrix} e^{-i\\theta/2} & 0 \\\\ 0 & e^{i\\theta/2} \\end{pmatrix} \\implies R_z(2\\pi) = -I_2 \\;(\\text{Bloch } I_3), \\quad \\text{CR}_z(2\\pi) = Z \\otimes I_2'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'R_{jk} = \\frac{1}{2}\\operatorname{Tr}(\\sigma_j U \\sigma_k U^\\dagger), \\qquad \\text{CR}_z(\\theta) = |0\\rangle\\langle 0|\\otimes I_2 + |1\\rangle\\langle 1|\\otimes R_z(\\theta)',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute Exact SO(3) Rotation Matrix From SU(2) Gate R_z(θ)',
            formulaLatex:
              'R_z(\\theta)\\,\\sigma_x\\,R_z(\\theta)^\\dagger = \\cos\\theta\\,\\sigma_x + \\sin\\theta\\,\\sigma_y \\implies R^{SO(3)}_z(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta & 0 \\\\ \\sin\\theta & \\cos\\theta & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}',
            explanation:
              'Because U appears twice (as U and U†), the half-angle θ/2 doubles to the full physical Bloch rotation angle θ.',
            traceIds: ['d37-t2-cover', 'd37-t2-half']
          },
          {
            stepNumber: 2,
            title: 'Compare θ = 2π in SO(3) vs. SU(2)',
            formulaLatex:
              'R_z^{SO(3)}(2\\pi) = I_3, \\qquad \\text{but} \\qquad R_z^{SU(2)}(2\\pi) = \\text{diag}(e^{-i\\pi}, e^{i\\pi}) = -I_2 \\in \\ker(\\Phi)',
            explanation:
              'SO(3) returns to identity after 2π, whereas SU(2) lands at the antipodal kernel element −I₂.',
            traceIds: ['d37-t2-cover', 'd37-t2-half']
          },
          {
            stepNumber: 3,
            title: 'Detect the −1 Spinor Sign via 2-Qubit Controlled-R_z Interferometry',
            formulaLatex:
              '\\text{CR}_z(2\\pi)(|+\\rangle\\otimes|+\\rangle) = \\frac{|0\\rangle|+\\rangle + |1\\rangle(-|+\\rangle)}{\\sqrt{2}} = |-\\rangle\\otimes|+\\rangle',
            explanation:
              'The −I₂ relative phase kicks back onto the control qubit, turning |+⟩ into orthogonal |−⟩ at θ = 2π and restoring |+⟩ only at θ = 4π.',
            traceIds: ['d37-t2-kickback']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer 2-Qubit Spinor Interferometer: Stepping CR_z(π) Across θ = π, 2π, 3π, 4π to Observe the SU(2) Double Cover',
        scenarioDescription:
          'Starting from the separable 2-qubit state |ψ₀⟩ = |+⟩⊗|+⟩ = 0.5[1, 1, 1, 1]ᵀ (control qubit 0 in |+⟩, target qubit 1 on the Bloch equator at (+1,0,0)), we apply CR_z(π) = diag(1, 1, −i, i) four consecutive times. At Layer 2 (θ = 2π), the target Bloch vector completes a 360° circle yet the control qubit flips orthogonally to |−⟩; only Layer 4 (θ = 4π, 720°) restores |ψ₀⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = |+\\rangle \\otimes |+\\rangle = \\frac{1}{2}[1,\\; 1,\\; 1,\\; 1]^T, \\qquad \\vec{r}_{\\text{target}}(0) = (+1, 0, 0)',
        taggedValues: [
          {
            id: 'd37-t2-val-step',
            symbol: 'Δθ = π',
            latex: '\\Delta\\theta = \\pi \\text{ per layer } \\implies \\theta \\in \\{\\pi,\\; 2\\pi,\\; 3\\pi,\\; 4\\pi\\}',
            valueDisplay: '180° → 360° → 540° → 720°',
            tag: 'User-Defined',
            explanation: 'Four half-turn controlled rotations spanning one full 4π SU(2) spinor cycle.'
          },
          {
            id: 'd37-t2-val-crz',
            symbol: 'CR_z(π)',
            latex: 'R_z(\\pi) = \\text{diag}(-i, +i) \\in SU(2), \\qquad \\text{CR}_z(\\pi) = \\text{diag}(1, 1, -i, +i)',
            valueDisplay: '4×4 controlled SU(2) step',
            tag: 'Constant',
            explanation: 'Exact 2-qubit controlled-R_z(π) unitary operator with det(R_z(π)) = +1.'
          },
          {
            id: 'd37-t2-val-overlap',
            symbol: '⟨ψ₀|ψ₂⟩ vs ⟨ψ₀|ψ₄⟩',
            latex: '\\langle\\psi_0|\\psi_2\\rangle = 0 \\;(\\theta=2\\pi), \\qquad \\langle\\psi_0|\\psi_4\\rangle = +1 \\;(\\theta=4\\pi)',
            valueDisplay: '0 overlap at 2π, 100% return at 4π',
            tag: 'Formula-Defined',
            explanation: 'Direct interferometric signature proving SU(2) is a double cover of SO(3).'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — θ₁ = π (180° Bloch Rotation on Control |1⟩ Branch)',
            gateName: 'CR_z(π) (Cumulative θ = π)',
            matrixLatex:
              '\\text{CR}_z(\\pi) = \\text{diag}(1,\\; 1,\\; -i,\\; +i)',
            fullFormulaLatex:
              '|\\psi_1\\rangle = \\text{CR}_z(\\pi)|\\psi_0\\rangle = \\frac{1}{\\sqrt{2}}|0\\rangle|+\\rangle - \\frac{i}{\\sqrt{2}}|1\\rangle|-\\rangle',
            substitutionStepsLatex: [
              '|\\psi_1\\rangle = [0.5,\\; 0.5,\\; -0.5i,\\; +0.5i]^T',
              '\\text{Target Bloch (control }|1\\rangle\\text{): } R_z^{SO(3)}(\\pi)(1,0,0)^T = (-1, 0, 0)^T'
            ],
            arithmeticBreakdown: [
              'Control |1⟩ branch rotates the target Bloch vector 180° from |+⟩ to −i|−⟩, creating a maximally entangled state.',
              'Norm check: 0.25 + 0.25 + 0.25 + 0.25 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.5,\\; 0.5,\\; -0.5i,\\; 0.5i]^T',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t2-half', label: 'θ = π Half-Turn', latex: 'R_z(\\pi) = -iZ', role: 'operator' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — θ₂ = 2π (360° Bloch Return, Yet SU(2) Flip −I₂ Turns |+⟩ → |−⟩!)',
            gateName: 'CR_z(π) (Cumulative θ = 2π)',
            matrixLatex:
              '\\text{CR}_z(2\\pi) = \\text{diag}(1,\\; 1,\\; -1,\\; -1) = Z \\otimes I_2',
            fullFormulaLatex:
              '|\\psi_2\\rangle = \\text{CR}_z(\\pi)|\\psi_1\\rangle = \\frac{1}{2}[1,\\; 1,\\; -1,\\; -1]^T = |-\\rangle \\otimes |+\\rangle',
            substitutionStepsLatex: [
              'c_2 = (-i)(-0.5i) = -0.5, \\qquad c_3 = (+i)(+0.5i) = -0.5',
              '\\langle\\psi_0|\\psi_2\\rangle = 0.25 + 0.25 - 0.25 - 0.25 = 0 \\;(\\text{100\\% orthogonal to }|\\psi_0\\rangle!)'
            ],
            arithmeticBreakdown: [
              'Target Bloch vector is back at (+1, 0, 0) (state |+⟩), yet the SU(2) kernel element −I₂ kicked back onto the control qubit, flipping |+⟩ to orthogonal |−⟩!',
              'Probabilities remain [0.25, 0.25, 0.25, 0.25], sum = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.5,\\; 0.5,\\; -0.5,\\; -0.5]^T = |-\\rangle \\otimes |+\\rangle',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t2-kickback', label: '2π Spinor Sign Flip', latex: 'R_z(2\\pi) = -I_2', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — θ₃ = 3π (540° Bloch Rotation: Second Sheet of SU(2) Double Cover)',
            gateName: 'CR_z(π) (Cumulative θ = 3π)',
            matrixLatex:
              '\\text{CR}_z(3\\pi) = \\text{diag}(1,\\; 1,\\; +i,\\; -i)',
            fullFormulaLatex:
              '|\\psi_3\\rangle = \\text{CR}_z(\\pi)|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}|0\\rangle|+\\rangle + \\frac{i}{\\sqrt{2}}|1\\rangle|-\\rangle',
            substitutionStepsLatex: [
              'd_2 = (-i)(-0.5) = +0.5i, \\qquad d_3 = (+i)(-0.5) = -0.5i'
            ],
            arithmeticBreakdown: [
              'Target Bloch vector is again (−1, 0, 0), identical in SO(3) to Layer 1, yet carrying opposite SU(2) phase +i vs. −i.',
              'Norm check: 4 × 0.25 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.5,\\; 0.5,\\; 0.5i,\\; -0.5i]^T',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t2-cover', label: 'Second SU(2) Sheet', latex: 'R_z(3\\pi) = -R_z(\\pi)', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — θ₄ = 4π (720° Complete SU(2) Identity Return +I₂)',
            gateName: 'CR_z(π) (Cumulative θ = 4π)',
            matrixLatex:
              '\\text{CR}_z(4\\pi) = \\text{diag}(1,\\; 1,\\; +1,\\; +1) = I_4',
            fullFormulaLatex:
              '|\\psi_4\\rangle = \\text{CR}_z(\\pi)|\\psi_3\\rangle = \\frac{1}{2}[1,\\; 1,\\; 1,\\; 1]^T = |+\\rangle \\otimes |+\\rangle = |\\psi_0\\rangle',
            substitutionStepsLatex: [
              'e_2 = (-i)(+0.5i) = +0.5, \\qquad e_3 = (+i)(-0.5i) = +0.5',
              '\\langle\\psi_0|\\psi_4\\rangle = 0.25 + 0.25 + 0.25 + 0.25 = +1.0000'
            ],
            arithmeticBreakdown: [
              'Control qubit returns to |+⟩ only after 720° (4π), proving ker(Φ) = {+I₂, −I₂} has order 2.',
              'Norm check: 0.25 + 0.25 + 0.25 + 0.25 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.5,\\; 0.5,\\; 0.5,\\; 0.5]^T = |\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t2-cover', label: '4π Spinor Closure +I₂', latex: 'R_z(4\\pi) = +I_2', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\Phi: SU(2) \\xrightarrow{2\\text{-to-}1} SO(3); \\quad \\text{CR}_z(2\\pi)|+\\rangle|+\\rangle = |-\\rangle|+\\rangle \\;(\\text{orthogonal!}), \\quad \\text{CR}_z(4\\pi)|+\\rangle|+\\rangle = |+\\rangle|+\\rangle'
      },
      pythonImplementation: {
        library: 'Qiskit QuantumCircuit + Statevector (SU(2) 2π vs 4π Interferometry)',
        code: `import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector, Operator

# Controlled-Rz(pi) where q[1] is control (MSB) and q[0] is target (LSB)
qc_step = QuantumCircuit(2)
qc_step.crz(np.pi, 1, 0)
op_step = Operator(qc_step)

psi0 = Statevector([0.5, 0.5, 0.5, 0.5])  # |+>|+>
psi = psi0
for step in range(1, 5):
    psi = psi.evolve(op_step)
    overlap = np.vdot(psi0.data, psi.data)
    print(f"Layer {step} (theta={step}*pi): state={np.round(psi.data, 4)} | <psi0|psi>={np.round(overlap, 4)}")`,
        expectedOutput: `Layer 1 (theta=1*pi): state=[0.5+0.j  0.5+0.j  0. -0.5j 0. +0.5j] | <psi0|psi>=(0.5+0j)
Layer 2 (theta=2*pi): state=[ 0.5+0.j  0.5+0.j -0.5+0.j -0.5+0.j] | <psi0|psi>=0j
Layer 3 (theta=3*pi): state=[0.5+0.j  0.5+0.j  0. +0.5j 0. -0.5j] | <psi0|psi>=(0.5+0j)
Layer 4 (theta=4*pi): state=[0.5+0.j 0.5+0.j 0.5+0.j 0.5+0.j] | <psi0|psi>=(1+0j)`
      },
      useCase: {
        title: 'Controlled-Rotation Synthesis & Geometric Phase Gates',
        libraryMapping: 'qiskit.circuit.library.CRZGate & RZGate',
        algorithmicRole:
          'Compiler passes must track SU(2) global signs whenever a single-qubit gate is promoted to a controlled-U gate—replacing U by −U changes nothing on one qubit but injects a Z gate on the control qubit!',
        classicalAnalogy:
          'The Dirac belt trick / plate trick where twisting an arm 360° leaves the ribbon tangled and a second 360° (720° total) untangles it.'
      },
      recap: [
        'SU(2) is the 2-to-1 double cover of SO(3) via U(r⃗·σ⃗)U† = (Rr⃗)·σ⃗ with kernel {+I₂, −I₂}.',
        'Half-angles θ/2 inside single-qubit gates mean a 2π Bloch revolution applies R_n̂(2π) = −I₂.',
        'In a 2-qubit controlled-R_z interferometer, θ = 2π kicks −1 back onto the control qubit (|+⟩ → |−⟩).',
        'Full quantum identity +I₂ is restored only after a 4π (720°) rotation.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: Math.PI / 2,
        defaultPhi: Math.PI,
        defaultRadius: 1,
        caption: 'Bloch sphere 360° (2π) rotation returning to (+1,0,0) while flipping the underlying SU(2) spinor sign to −1.'
      }
    },
    {
      id: 'd37-t3',
      dayNumber: 37,
      topicNumber: 3,
      title: 'Lie Algebras, Infinitesimal Generators & the Exponential Map',
      subtitle: 'Tangent space 𝔤 = T_I G, commutator Lie bracket [A, B] = AB − BA, exponential map exp(−iHt), and 2-qubit su(4) commutator holonomy',
      definition: {
        intuition:
          'A Lie algebra 𝔤 is the flat linear vector space of infinitesimal velocity vectors tangent to a curved Lie group G at the identity matrix I. Instead of multiplying matrices, elements of 𝔤 combine via the commutator bracket [A, B] = AB − BA, and the matrix exponential map exp(tA) launches straight lines in the flat Lie algebra onto curved continuous paths (quantum gates) inside the Lie group.',
        formalLatex:
          '\\mathfrak{su}(n) = \\{A \\in \\mathbb{C}^{n\\times n} : A^\\dagger = -A,\\; \\operatorname{Tr}(A) = 0\\}, \\qquad [A, B] = AB - BA, \\qquad \\exp: \\mathfrak{su}(n) \\to SU(n)',
        keyTerms: [
          {
            term: 'Lie Algebra & Infinitesimal Generators',
            traceId: 'd37-t3-alg',
            description: 'Traceless skew-Hermitian matrices A = −iH (where H is a Hermitian Hamiltonian) forming the tangent space at I_n.'
          },
          {
            term: 'Lie Bracket [A, B] = AB − BA',
            traceId: 'd37-t3-bracket',
            description: 'Bilinear antisymmetric bracket satisfying the Jacobi identity; measures the infinitesimal failure of two flows to commute.'
          },
          {
            term: 'Exponential Map & Commutator Loop',
            traceId: 'd37-t3-exp',
            description: 'Maps generator A to finite gate e^A ∈ SU(n); traversing the group loop e^{−B}e^{−A}e^{B}e^{A} exposes curvature generated by [A, B].'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Quantum control and universal gate synthesis rely directly on Lie algebras: if your hardware can only pulse Hamiltonians H₁ and H₂, the set of all reachable quantum unitaries is generated by the Dynamical Lie Algebra obtained by taking nested commutators [H₁, H₂], [H₁, [H₁, H₂]], etc.—which is also why non-zero commutators create Trotter error in Hamiltonian simulation!',
        quantumDomains: [
          'Dynamical Lie Algebras & Quantum Optimal Control (Controllability)',
          '2-Qubit su(4) 15-Generator Pauli Basis {−i P_a⊗P_b}',
          'Group Commutator Synthesis e^{−B}e^{−A}e^B e^A ≈ e^{[A,B]}',
          'Baker–Campbell–Hausdorff (BCH) & Trotterization Error'
        ],
        coreIdentityLatex:
          'P_1 = X\\otimes Z, \\quad P_2 = Y\\otimes I \\implies [P_1, P_2] = 2i(Z\\otimes Z), \\qquad e^{-i\\theta P_k} = (\\cos\\theta)I_4 - i(\\sin\\theta)P_k'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'U_k(\\theta) = e^{-i\\theta P_k} = (\\cos\\theta)I_4 - i(\\sin\\theta)P_k, \\qquad U_2^\\dagger U_1^\\dagger U_2 U_1 \\neq I_4 \\iff [P_1, P_2] \\neq 0',
        steps: [
          {
            stepNumber: 1,
            title: 'Compute the su(4) Lie Bracket [A₁, A₂] of Two 2-Qubit Generators',
            formulaLatex:
              'A_1 = -\\frac{i}{2}(X\\otimes Z), \\quad A_2 = -\\frac{i}{2}(Y\\otimes I) \\implies [A_1, A_2] = -\\frac{1}{4}[X\\otimes Z, Y\\otimes I] = -\\frac{i}{2}(Z\\otimes Z) = A_3',
            explanation:
              'Two Pauli tensor generators generate a third independent entangling generator Z⊗Z strictly through their commutator!',
            traceIds: ['d37-t3-alg', 'd37-t3-bracket']
          },
          {
            stepNumber: 2,
            title: 'Evaluate Exact Exponential Map for Involutory Pauli Generators (P² = I_4)',
            formulaLatex:
              'e^{-i(\\pi/4)P_k} = \\cos\\!\\left(\\frac{\\pi}{4}\\right)I_4 - i\\sin\\!\\left(\\frac{\\pi}{4}\\right)P_k = \\frac{1}{\\sqrt{2}}(I_4 - i P_k) \\in SU(4)',
            explanation:
              'Because every Pauli tensor squares to I_4, the infinite Taylor series collapses to an exact closed-form 4×4 unitary.',
            traceIds: ['d37-t3-exp']
          },
          {
            stepNumber: 3,
            title: 'Measure Non-Commutativity via the 4-Gate Group Commutator Loop',
            formulaLatex:
              'U_{\\text{loop}} = U_2^\\dagger U_1^\\dagger U_2 U_1, \\qquad U_1^\\dagger U_2 U_1 = e^{-i(\\pi/4)U_1^\\dagger P_2 U_1} = e^{+i(\\pi/4)Z\\otimes Z} \\;\\text{on }|00\\rangle, |01\\rangle',
            explanation:
              'Traversing +A₁, +A₂, −A₁, −A₂ fails to close back to I_4, producing an exact phase twist driven by the Lie bracket Z⊗Z.',
            traceIds: ['d37-t3-bracket', 'd37-t3-exp']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Gate su(4) Exponential-Map Commutator Loop U₂† U₁† U₂ U₁ Generated by P₁ = X⊗Z and P₂ = Y⊗I (θ = π/4)',
        scenarioDescription:
          'Starting from a unique 2-qubit state |ψ₀⟩ = [0.8, 0.6, 0, 0]ᵀ = (0.8|0⟩ + 0.6|1⟩)_LSB ⊗ |0⟩_MSB, we step through the four exponential-map unitaries U₁ = exp(−i(π/4)X⊗Z), U₂ = exp(−i(π/4)Y⊗I), U₁†, and U₂†. Because [X⊗Z, Y⊗I] = 2i(Z⊗Z) ≠ 0, Layer 3 generates the exact bracket phase diag(e^{iπ/4}, e^{−iπ/4}) and Layer 4 ends at a state rotated cleanly away from |ψ₀⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = [0.8,\\; 0.6,\\; 0,\\; 0]^T, \\qquad \\||\\psi_0\\rangle\\|^2 = 0.64 + 0.36 = 1.0000',
        taggedValues: [
          {
            id: 'd37-t3-val-psi0',
            symbol: '|ψ₀⟩, θ',
            latex: '|\\psi_0\\rangle = [0.8,\\; 0.6,\\; 0,\\; 0]^T, \\qquad \\theta = \\frac{\\pi}{4}',
            valueDisplay: '0.8|00⟩ + 0.6|01⟩, θ = π/4',
            tag: 'User-Defined',
            explanation: 'Initial 2-qubit state probing both +1 (|00⟩) and −1 (|01⟩) eigenvalues of the bracket Z⊗Z.'
          },
          {
            id: 'd37-t3-val-gen',
            symbol: 'P₁, P₂, [P₁, P₂]',
            latex: 'P_1 = X\\otimes Z, \\quad P_2 = Y\\otimes I, \\quad [P_1, P_2] = 2i(Z\\otimes Z)',
            valueDisplay: 'Closed su(2) subalgebra inside su(4)',
            tag: 'Constant',
            explanation: 'Hermitian Pauli tensor generators whose commutator produces the entangling ZZ interaction.'
          },
          {
            id: 'd37-t3-val-loop',
            symbol: 'U₂† U₁† U₂ U₁|ψ₀⟩',
            latex: '|\\psi_4\\rangle = [0.4+0.4i,\\; 0.3-0.3i,\\; -0.4-0.4i,\\; -0.3+0.3i]^T',
            valueDisplay: '50% commutator holonomy transfer',
            tag: 'Formula-Defined',
            explanation: 'Non-trivial loop holonomy directly proving [P₁, P₂] ≠ 0.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Exponential Flow U₁ = exp(−i(π/4) X⊗Z) = (I_4 − i X⊗Z)/√2',
            gateName: 'U₁ = exp(−i(π/4) X⊗Z)',
            matrixLatex:
              'U_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & -i & 0 \\\\ 0 & 1 & 0 & i \\\\ -i & 0 & 1 & 0 \\\\ 0 & i & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}(I_4 - i X\\otimes Z)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              'a_0 = \\frac{0.8}{\\sqrt{2}} \\approx 0.5657, \\qquad a_1 = \\frac{0.6}{\\sqrt{2}} \\approx 0.4243',
              'a_2 = \\frac{-0.8i}{\\sqrt{2}} \\approx -0.5657i, \\qquad a_3 = \\frac{+0.6i}{\\sqrt{2}} \\approx +0.4243i'
            ],
            arithmeticBreakdown: [
              'Notice opposite signs −i on |10⟩ vs. +i on |11⟩ caused by the Z factor in X⊗Z.',
              'Norm check: (0.64 + 0.36 + 0.64 + 0.36)/2 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = \\frac{1}{\\sqrt{2}}[0.8,\\; 0.6,\\; -0.8i,\\; 0.6i]^T \\approx [0.5657,\\; 0.4243,\\; -0.5657i,\\; 0.4243i]^T',
            probabilityVerificationLatex:
              '0.32 + 0.18 + 0.32 + 0.18 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t3-exp', label: 'Flow exp(−i(π/4)X⊗Z)', latex: 'U_1|\\psi_0\\rangle', role: 'operator' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Exponential Flow U₂ = exp(−i(π/4) Y⊗I) = (I_4 − i Y⊗I)/√2',
            gateName: 'U₂ = exp(−i(π/4) Y⊗I)',
            matrixLatex:
              'U_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\\\ 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = \\frac{1}{\\sqrt{2}}(I_4 - i Y\\otimes I)|\\psi_1\\rangle = \\frac{1}{2}[0.8+0.8i,\\; 0.6-0.6i,\\; 0.8-0.8i,\\; 0.6+0.6i]^T',
            substitutionStepsLatex: [
              'b_0 = \\frac{0.8 - (-0.8i)}{2} = 0.4 + 0.4i, \\qquad b_1 = \\frac{0.6 - 0.6i}{2} = 0.3 - 0.3i',
              'b_2 = \\frac{0.8 + (-0.8i)}{2} = 0.4 - 0.4i, \\qquad b_3 = \\frac{0.6 + 0.6i}{2} = 0.3 + 0.3i'
            ],
            arithmeticBreakdown: [
              'All √2 denominators combine into exact 1/2, leaving crisp 1-decimal complex entries across all 4 basis states.',
              'Norm check: (0.16+0.16) + (0.09+0.09) + (0.16+0.16) + (0.09+0.09) = 0.32 + 0.18 + 0.32 + 0.18 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.4+0.4i,\\; 0.3-0.3i,\\; 0.4-0.4i,\\; 0.3+0.3i]^T',
            probabilityVerificationLatex:
              '0.32 + 0.18 + 0.32 + 0.18 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t3-alg', label: 'Flow exp(−i(π/4)Y⊗I)', latex: 'U_2 U_1|\\psi_0\\rangle', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Reverse Flow U₁† = exp(+i(π/4) X⊗Z) (Exposing the Lie Bracket e^{+i(π/4)Z⊗Z}!)',
            gateName: 'U₁† = exp(+i(π/4) X⊗Z)',
            matrixLatex:
              'U_1^\\dagger = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & i & 0 \\\\ 0 & 1 & 0 & -i \\\\ i & 0 & 1 & 0 \\\\ 0 & -i & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = U_1^\\dagger|\\psi_2\\rangle = [0.8\\,e^{i\\pi/4},\\; 0.6\\,e^{-i\\pi/4},\\; 0,\\; 0]^T = e^{+i(\\pi/4)Z\\otimes Z}|\\psi_0\\rangle',
            substitutionStepsLatex: [
              'c_0 = \\frac{(0.4+0.4i) + i(0.4-0.4i)}{\\sqrt{2}} = \\frac{0.8+0.8i}{\\sqrt{2}} = 0.8\\,e^{i\\pi/4} \\approx 0.5657+0.5657i',
              'c_1 = \\frac{(0.3-0.3i) - i(0.3+0.3i)}{\\sqrt{2}} = \\frac{0.6-0.6i}{\\sqrt{2}} = 0.6\\,e^{-i\\pi/4} \\approx 0.4243-0.4243i',
              'c_2 = \\frac{i(0.4+0.4i) + (0.4-0.4i)}{\\sqrt{2}} = 0, \\qquad c_3 = \\frac{-i(0.3-0.3i) + (0.3+0.3i)}{\\sqrt{2}} = 0'
            ],
            arithmeticBreakdown: [
              'Conjugating U₂ by U₁† generates an EXACT ZZ entangling rotation e^{+i(π/4)Z⊗Z}|ψ₀⟩—synthesizing the bracket direction [P₁, P₂] = 2i(Z⊗Z)!',
              'Norm check: 0.64 + 0.36 + 0 + 0 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.5657+0.5657i,\\; 0.4243-0.4243i,\\; 0,\\; 0]^T',
            probabilityVerificationLatex:
              '0.64 + 0.36 + 0 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t3-bracket', label: 'Bracket Phase e^{i(π/4)Z⊗Z}', latex: '[P_1,P_2]=2iZ\\otimes Z', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Reverse Flow U₂† = exp(+i(π/4) Y⊗I) (Non-Zero Loop Holonomy)',
            gateName: 'U₂† = exp(+i(π/4) Y⊗I)',
            matrixLatex:
              'U_2^\\dagger = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ -1 & 0 & 1 & 0 \\\\ 0 & -1 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = U_2^\\dagger|\\psi_3\\rangle = (U_2^\\dagger U_1^\\dagger U_2 U_1)|\\psi_0\\rangle',
            substitutionStepsLatex: [
              'd_0 = \\frac{0.8+0.8i}{2} = 0.4+0.4i, \\qquad d_1 = \\frac{0.6-0.6i}{2} = 0.3-0.3i',
              'd_2 = -d_0 = -0.4-0.4i, \\qquad d_3 = -d_1 = -0.3+0.3i'
            ],
            arithmeticBreakdown: [
              'Instead of returning to |ψ₀⟩ = [0.8, 0.6, 0, 0]ᵀ, the commutator loop transfers 50% probability into |10⟩ and |11⟩ with opposite phases!',
              'Norm check: 0.32 + 0.18 + 0.32 + 0.18 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.4+0.4i,\\; 0.3-0.3i,\\; -0.4-0.4i,\\; -0.3+0.3i]^T',
            probabilityVerificationLatex:
              '0.32 + 0.18 + 0.32 + 0.18 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t3-exp', label: 'Commutator Holonomy', latex: 'U_2^\\dagger U_1^\\dagger U_2 U_1 \\neq I_4', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'U_1 = e^{-i(\\pi/4)X\\otimes Z}, \\; U_2 = e^{-i(\\pi/4)Y\\otimes I} \\implies U_1^\\dagger U_2 U_1|\\psi_0\\rangle = e^{+i(\\pi/4)Z\\otimes Z}|\\psi_0\\rangle, \\; U_2^\\dagger U_1^\\dagger U_2 U_1 \\neq I_4'
      },
      pythonImplementation: {
        library: 'SciPy + Qiskit Quantum Info (Exponential Map & Lie Bracket)',
        code: `import numpy as np
from scipy.linalg import expm
from qiskit.quantum_info import Statevector, Operator

I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Y = np.array([[0, -1j], [1j, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)

P1 = np.kron(X, Z)
P2 = np.kron(Y, I2)
print("Lie bracket [P1, P2] == 2i(Z⊗Z):", np.allclose(P1 @ P2 - P2 @ P1, 2j * np.kron(Z, Z)))

U1 = expm(-1j * (np.pi / 4) * P1)
U2 = expm(-1j * (np.pi / 4) * P2)
psi = Statevector([0.8, 0.6, 0.0, 0.0])

for idx, (name, M) in enumerate([("U1", U1), ("U2", U2), ("U1†", U1.conj().T), ("U2†", U2.conj().T)], 1):
    psi = psi.evolve(Operator(M))
    print(f"Layer {idx} ({name:3s}):", np.round(psi.data, 4))`,
        expectedOutput: `Lie bracket [P1, P2] == 2i(Z⊗Z): True
Layer 1 (U1 ): [ 0.5657+0.j      0.4243+0.j      0.    -0.5657j  0.    +0.4243j]
Layer 2 (U2 ): [0.4+0.4j 0.3-0.3j 0.4-0.4j 0.3+0.3j]
Layer 3 (U1†): [0.5657+0.5657j 0.4243-0.4243j 0.    +0.j     0.    +0.j    ]
Layer 4 (U2†): [ 0.4+0.4j  0.3-0.3j -0.4-0.4j -0.3+0.3j]`
      },
      useCase: {
        title: 'Synthesizing Entangling ZZ Interactions & Dynamical Lie Algebra Controllability',
        libraryMapping: 'qiskit.circuit.library.PauliEvolutionGate & scipy.linalg.expm',
        algorithmicRole:
          'Even if a processor only implements native X⊗Z and Y⊗I pulse Hamiltonians, taking nested Lie commutators synthesizes full Z⊗Z coupling and determines whether the variational ansatz suffers from barren plateaus (exponentially large Dynamical Lie Algebra).',
        classicalAnalogy:
          'Parallel parking a car: forward/backward driving and steering do not commute, so their 4-step commutator loop generates sideways motion!'
      },
      recap: [
        'A Lie algebra 𝔤 = T_I G consists of infinitesimal generators A = −iH closed under the commutator [A, B] = AB − BA.',
        'The exponential map exp(−iHt) turns Hermitian generators in 𝔰𝔲(n) into continuous unitary gates in SU(n).',
        'For any Pauli tensor P with P² = I, exp(−iθP) = (cos θ)I − i(sin θ)P holds exactly.',
        'A 4-gate commutator loop U₂†U₁†U₂U₁ exposes non-commutativity directly by generating motion along the bracket [P₁, P₂].'
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: Math.PI / 4,
        defaultPhi: Math.PI / 4,
        defaultRadius: 1,
        caption: 'Exponential-map Lie-group commutator loop generating bracket phase e^{+i(π/4)Z⊗Z} inside su(4).'
      }
    },
    {
      id: 'd37-t4',
      dayNumber: 37,
      topicNumber: 4,
      title: 'Introduction to Group Representation Theory & Irreps',
      subtitle: 'Unitary representations ρ: G → U(V), Maschke block-diagonalization, Schur’s Lemma, and 2-qubit Clebsch–Gordan irrep decomposition 2 ⊗ 2 = 3 ⊕ 1',
      definition: {
        intuition:
          'Group Representation Theory turns abstract symmetry groups into concrete matrices acting on a Hilbert space. Whenever a quantum system possesses a symmetry, its Hilbert space splits cleanly into non-mixing "atomic" invariant subspaces called Irreducible Representations (Irreps)—allowing us to block-diagonalize complex multi-qubit operators and discover noise-immune Decoherence-Free Subspaces.',
        formalLatex:
          '\\rho: G \\to U(\\mathcal{H}), \\quad \\rho(g_1 g_2) = \\rho(g_1)\\rho(g_2), \\qquad W\\,\\rho(g)\\,W^\\dagger = \\bigoplus_{\\lambda} \\rho_{\\lambda}(g), \\qquad \\mathbf{2}\\otimes\\mathbf{2} = \\mathbf{3}\\oplus\\mathbf{1}',
        keyTerms: [
          {
            term: 'Unitary Group Representation ρ(g)',
            traceId: 'd37-t4-rep',
            description: 'Homomorphism assigning each symmetry g ∈ G a unitary matrix on ℋ, such as the global 2-qubit rotation representation ρ(U) = U ⊗ U.'
          },
          {
            term: 'Irreducible Representation (Irrep)',
            traceId: 'd37-t4-irrep',
            description: 'A minimal invariant subspace containing no smaller non-trivial invariant subspace; 2 qubits decompose into the 3D symmetric triplet (3) and 1D antisymmetric singlet (1).'
          },
          {
            term: 'Clebsch–Gordan Block-Diagonalization',
            traceId: 'd37-t4-cg',
            description: 'Unitary basis change W_CG transforming computational states into {|T_+⟩, |T_0⟩, |T_-⟩, |Ψ^-⟩} so every U⊗U splits into a 3×3 block plus a trivial 1×1 block (+1).'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Irrep decomposition powers three pillars of quantum computing: (1) Decoherence-Free Subspaces (the 1D singlet irrep |Ψ⁻⟩ is completely immune to collective U⊗U noise), (2) Equivariant Quantum Machine Learning & Quantum Chemistry symmetry tapering (reducing Hilbert-space block sizes), and (3) Schur–Weyl Duality (quantum Schur transform for optimal state tomography and entanglement concentration).',
        quantumDomains: [
          'Clebsch–Gordan Decomposition 2 ⊗ 2 = 3 ⊕ 1 (Triplet + Singlet)',
          'Decoherence-Free Subspaces (Noise-Invariant Singlet Irrep |Ψ⁻⟩)',
          'Schur’s Lemma & Symmetry-Preserving Quantum Circuits',
          'Quantum Schur Transform & Equivariant QNNs'
        ],
        coreIdentityLatex:
          'W_{\\text{CG}}(U\\otimes U)W_{\\text{CG}}^\\dagger = \\rho_{\\mathbf{3}}(U) \\oplus (+1) \\quad \\forall U \\in SU(2), \\qquad (U\\otimes U)|\\Psi^-\\rangle = |\\Psi^-\\rangle'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '|T_+\\rangle = |00\\rangle, \\quad |T_0\\rangle = \\frac{|01\\rangle+|10\\rangle}{\\sqrt{2}}, \\quad |T_-\\rangle = |11\\rangle, \\quad |\\Psi^-\\rangle = \\frac{|01\\rangle-|10\\rangle}{\\sqrt{2}}',
        steps: [
          {
            stepNumber: 1,
            title: 'Construct the 4×4 Unitary Clebsch–Gordan Transformation Matrix W_CG',
            formulaLatex:
              'W_{\\text{CG}} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1/\\sqrt{2} & 1/\\sqrt{2} & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 1/\\sqrt{2} & -1/\\sqrt{2} & 0 \\end{pmatrix}, \\qquad W_{\\text{CG}}^\\dagger W_{\\text{CG}} = I_4',
            explanation:
              'Rows 0–2 project onto the 3D symmetric triplet irrep (j = 1), while Row 3 projects onto the 1D antisymmetric singlet irrep (j = 0).',
            traceIds: ['d37-t4-cg']
          },
          {
            stepNumber: 2,
            title: 'Block-Diagonalize Global SU(2) Generators (−iX)⊗(−iX) and R_z(π/2)⊗R_z(π/2)',
            formulaLatex:
              '\\rho_{\\mathbf{3}\\oplus\\mathbf{1}}(-iX) = \\begin{pmatrix} 0 & 0 & -1 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ -1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & +1 \\end{pmatrix}, \\qquad \\rho_{\\mathbf{3}\\oplus\\mathbf{1}}(R_z(\\pi/2)) = \\text{diag}(-i,\\; 1,\\; +i,\\; +1)',
            explanation:
              'Both matrices exhibit strict 3⊕1 block structure with zero off-block coupling and identical (+1) action on the singlet!',
            traceIds: ['d37-t4-rep', 'd37-t4-irrep']
          },
          {
            stepNumber: 3,
            title: 'Verify Irrep Sector Conservation P(3) and P(1)',
            formulaLatex:
              'P(\\mathbf{3}) = |c_{T_+}|^2 + |c_{T_0}|^2 + |c_{T_-}|^2, \\qquad P(\\mathbf{1}) = |c_{\\Psi^-}|^2 \\;\\text{(invariant under all } U\\otimes U\\text{)}',
            explanation:
              'Because no global SU(2) rotation mixes the triplet and singlet blocks, total probability inside each irrep is strictly conserved.',
            traceIds: ['d37-t4-irrep']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Clebsch–Gordan Block-Diagonalization (2 ⊗ 2 = 3 ⊕ 1) Proving Singlet Invariance Under Collective SU(2) Rotations',
        scenarioDescription:
          'Starting from a unique 2-qubit state |ψ₀⟩ = [0.2, 0.6√2, −0.2√2, 0.4]ᵀ, we transform into the Clebsch–Gordan irrep basis via W_CG (Layer 1), apply two non-commuting collective SU(2) rotations in 3⊕1 block form—ρ(−iX) (Layer 2) and ρ(R_z(π/2)) (Layer 3)—observing 100% invariance of the singlet amplitude 0.8, and transform back via W_CG† (Layer 4) to match direct (R_z(π/2)(−iX))⊗²|ψ₀⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = [0.2,\\; 0.6\\sqrt{2},\\; -0.2\\sqrt{2},\\; 0.4]^T \\approx [0.2,\\; 0.8485,\\; -0.2828,\\; 0.4]^T',
        taggedValues: [
          {
            id: 'd37-t4-val-psi0',
            symbol: '|ψ₀⟩',
            latex: '|\\psi_0\\rangle = 0.2|T_+\\rangle + 0.4|T_0\\rangle + 0.4|T_-\\rangle + 0.8|\\Psi^-\\rangle',
            valueDisplay: 'P(Triplet 3)=0.36, P(Singlet 1)=0.64',
            tag: 'User-Defined',
            explanation: '2-qubit state populated across all four Clebsch–Gordan basis states with exact decimal irrep weights.'
          },
          {
            id: 'd37-t4-val-wcg',
            symbol: 'W_CG (2⊗2 → 3⊕1)',
            latex: 'W_{\\text{CG}} \\text{ maps } \\{|00\\rangle,|01\\rangle,|10\\rangle,|11\\rangle\\} \\to \\{|T_+\\rangle,|T_0\\rangle,|T_-\\rangle,|\\Psi^-\\rangle\\}',
            valueDisplay: 'Unitary Clebsch–Gordan change of basis',
            tag: 'Constant',
            explanation: 'Canonical SU(2) intertwining operator block-diagonalizing every U⊗U.'
          },
          {
            id: 'd37-t4-val-inv',
            symbol: 'Singlet Amplitude c_{Ψ⁻}',
            latex: 'c_{\\Psi^-} = 0.8000 \\text{ (unchanged across Layers 1–3)}, \\qquad |\\psi_4\\rangle = [0.4i,\\; 0.2\\sqrt{2},\\; -0.6\\sqrt{2},\\; -0.2i]^T',
            valueDisplay: 'c_{Ψ⁻} = 0.8 strictly invariant',
            tag: 'Formula-Defined',
            explanation: 'Exact Decoherence-Free Subspace invariance verified against direct U⊗U multiplication.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Clebsch–Gordan Basis Change W_CG: Computational → 3 ⊕ 1 Irrep Coordinates',
            gateName: 'W_CG (Irrep Transform)',
            matrixLatex:
              'W_{\\text{CG}} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1/\\sqrt{2} & 1/\\sqrt{2} & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 1/\\sqrt{2} & -1/\\sqrt{2} & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = W_{\\text{CG}}|\\psi_0\\rangle = [c_{T_+},\\; c_{T_0},\\; c_{T_-},\\; c_{\\Psi^-}]^T',
            substitutionStepsLatex: [
              'c_{T_+} = 0.2, \\qquad c_{T_0} = \\frac{0.6\\sqrt{2} + (-0.2\\sqrt{2})}{\\sqrt{2}} = 0.4',
              'c_{T_-} = 0.4, \\qquad c_{\\Psi^-} = \\frac{0.6\\sqrt{2} - (-0.2\\sqrt{2})}{\\sqrt{2}} = 0.8'
            ],
            arithmeticBreakdown: [
              'Separates the state cleanly into Triplet sector [0.2, 0.4, 0.4]ᵀ (prob 0.36) and Singlet sector [0.8] (prob 0.64).',
              'Norm check: 0.04 + 0.16 + 0.16 + 0.64 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.2,\\; 0.4,\\; 0.4,\\; 0.8]^T',
            probabilityVerificationLatex:
              '0.04 + 0.16 + 0.16 + 0.64 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t4-cg', label: 'Clebsch–Gordan 3⊕1 Split', latex: 'W_{\\text{CG}}|\\psi_0\\rangle', role: 'operator' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Block-Diagonal Collective Spin-Flip ρ_{3⊕1}(−iX) = ρ_3(−iX) ⊕ (+1)',
            gateName: 'ρ_3(−iX) ⊕ (+1)',
            matrixLatex:
              '\\rho_{\\mathbf{3}\\oplus\\mathbf{1}}(-iX) = \\begin{pmatrix} 0 & 0 & -1 & 0 \\\\ 0 & -1 & 0 & 0 \\\\ -1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & +1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = \\big(\\rho_{\\mathbf{3}}(-iX) \\oplus (+1)\\big)|\\psi_1\\rangle',
            substitutionStepsLatex: [
              '\\text{Triplet block } \\mathbf{3}: \\; [0.2, 0.4, 0.4]^T \\mapsto [-0.4,\\; -0.4,\\; -0.2]^T',
              '\\text{Singlet block } \\mathbf{1}: \\; (+1)(0.8) = +0.8 \\;(\\text{100\\% unchanged!})'
            ],
            arithmeticBreakdown: [
              'Notice zero mixing between rows 0–2 (triplet) and row 3 (singlet); P(3) = 0.36 and P(1) = 0.64 are strictly preserved.',
              'Norm check: 0.16 + 0.16 + 0.04 + 0.64 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [-0.4,\\; -0.4,\\; -0.2,\\; 0.8]^T',
            probabilityVerificationLatex:
              '0.16 + 0.16 + 0.04 + 0.64 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t4-irrep', label: 'Triplet Permutes, Singlet Fixed', latex: 'c_{\\Psi^-}=0.8', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Block-Diagonal Collective Phase ρ_{3⊕1}(R_z(π/2)) = diag(−i, 1, +i) ⊕ (+1)',
            gateName: 'ρ_3(R_z(π/2)) ⊕ (+1)',
            matrixLatex:
              '\\rho_{\\mathbf{3}\\oplus\\mathbf{1}}(R_z(\\pi/2)) = \\text{diag}(-i,\\; +1,\\; +i,\\; +1)',
            fullFormulaLatex:
              '|\\psi_3\\rangle = \\big(\\text{diag}(-i, 1, +i) \\oplus (+1)\\big)|\\psi_2\\rangle',
            substitutionStepsLatex: [
              '\\text{Triplet block } \\mathbf{3}: \\; [(-i)(-0.4),\\; (1)(-0.4),\\; (+i)(-0.2)]^T = [0.4i,\\; -0.4,\\; -0.2i]^T',
              '\\text{Singlet block } \\mathbf{1}: \\; (+1)(0.8) = +0.8 \\;(\\text{still 100\\% invariant!})'
            ],
            arithmeticBreakdown: [
              'Even a second non-commuting SU(2) rotation leaves the singlet amplitude identically at +0.8.',
              'Norm check: |0.4i|² + (−0.4)² + |−0.2i|² + 0.8² = 0.16 + 0.16 + 0.04 + 0.64 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.4i,\\; -0.4,\\; -0.2i,\\; 0.8]^T',
            probabilityVerificationLatex:
              '0.16 + 0.16 + 0.04 + 0.64 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t4-rep', label: 'Block-Diagonal Representation', latex: '\\rho_{\\mathbf{3}}\\oplus\\rho_{\\mathbf{1}}', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Inverse Clebsch–Gordan W_CG† Back to Computational Basis',
            gateName: 'W_CG† (Back to {|00⟩..|11⟩})',
            matrixLatex:
              'W_{\\text{CG}}^\\dagger = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1/\\sqrt{2} & 0 & 1/\\sqrt{2} \\\\ 0 & 1/\\sqrt{2} & 0 & -1/\\sqrt{2} \\\\ 0 & 0 & 1 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = W_{\\text{CG}}^\\dagger|\\psi_3\\rangle = \\big(R_z(\\pi/2)(-iX)\\big)^{\\otimes 2}|\\psi_0\\rangle',
            substitutionStepsLatex: [
              'd_0 = 0.4i, \\qquad d_1 = \\frac{-0.4 + 0.8}{\\sqrt{2}} = 0.2\\sqrt{2} \\approx 0.2828',
              'd_2 = \\frac{-0.4 - 0.8}{\\sqrt{2}} = -0.6\\sqrt{2} \\approx -0.8485, \\qquad d_3 = -0.2i'
            ],
            arithmeticBreakdown: [
              'Matches direct 4×4 computational action (R_z(π/2)(−iX))⊗(R_z(π/2)(−iX))|ψ₀⟩ to machine precision!',
              'Norm check: 0.16 + 0.08 + 0.72 + 0.04 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.4i,\\; 0.2\\sqrt{2},\\; -0.6\\sqrt{2},\\; -0.2i]^T \\approx [0.4i,\\; 0.2828,\\; -0.8485,\\; -0.2i]^T',
            probabilityVerificationLatex:
              '0.16 + 0.08 + 0.72 + 0.04 = 1.0000',
            traceTokens: [
              { tokenId: 'd37-t4-cg', label: 'Exact Direct Tensor Match', latex: 'W^\\dagger(\\rho_3\\oplus 1)W = U\\otimes U', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\mathbf{2}\\otimes\\mathbf{2} = \\mathbf{3}\\oplus\\mathbf{1}: \\quad W_{\\text{CG}}^\\dagger\\big(\\rho_{\\mathbf{3}}(U_b U_a)\\oplus (+1)\\big)W_{\\text{CG}}|\\psi_0\\rangle = (U_b U_a)^{\\otimes 2}|\\psi_0\\rangle'
      },
      pythonImplementation: {
        library: 'NumPy + Qiskit Quantum Info (Clebsch–Gordan Irrep Decomposition)',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

s2 = 1 / np.sqrt(2)
W_cg = np.array([
    [1, 0,  0, 0],
    [0, s2, s2, 0],
    [0, 0,  0, 1],
    [0, s2, -s2, 0],
], dtype=complex)

Ua = -1j * np.array([[0, 1], [1, 0]], dtype=complex)          # -iX in SU(2)
Ub = np.diag([np.exp(-1j*np.pi/4), np.exp(1j*np.pi/4)])        # Rz(pi/2) in SU(2)

rho_a = W_cg @ np.kron(Ua, Ua) @ W_cg.conj().T
rho_b = W_cg @ np.kron(Ub, Ub) @ W_cg.conj().T
print("Block-diagonal singlet entry (row 3, col 3):", np.round(rho_a[3,3], 4), np.round(rho_b[3,3], 4))

psi0 = Statevector([0.2, 0.6*np.sqrt(2), -0.2*np.sqrt(2), 0.4])
psi1 = psi0.evolve(Operator(W_cg))
psi2 = psi1.evolve(Operator(rho_a))
psi3 = psi2.evolve(Operator(rho_b))
psi4 = psi3.evolve(Operator(W_cg.conj().T))

direct = psi0.evolve(Operator(np.kron(Ub @ Ua, Ub @ Ua)))
print("Irrep path matches direct (Ub Ua)⊗²:", np.allclose(psi4.data, direct.data))
for k, st in enumerate([psi1, psi2, psi3, psi4], 1):
    print(f"Layer {k}:", np.round(st.data, 4))`,
        expectedOutput: `Block-diagonal singlet entry (row 3, col 3): (1+0j) (1+0j)
Irrep path matches direct (Ub Ua)⊗²: True
Layer 1: [0.2+0.j 0.4+0.j 0.4+0.j 0.8+0.j]
Layer 2: [-0.4+0.j -0.4+0.j -0.2+0.j  0.8+0.j]
Layer 3: [ 0. +0.4j -0.4+0.j   0. -0.2j  0.8+0.j ]
Layer 4: [ 0.    +0.4j  0.2828+0.j  -0.8485+0.j   0.    -0.2j]`
      },
      useCase: {
        title: 'Decoherence-Free Subspaces & Equivariant Quantum Neural Networks',
        libraryMapping: 'qiskit.quantum_info.Operator & PennyLane Equivariant Ansätze',
        algorithmicRole:
          'Encoding logical information inside 1D trivial irreps (like the spin singlet |Ψ⁻⟩) completely cancels collective dephasing/depolarization U⊗U noise without active error-correction rounds.',
        classicalAnalogy:
          'Block-diagonalizing symmetric finite-element mechanical structures into independent vibrational normal modes.'
      },
      recap: [
        'A unitary representation ρ: G → U(ℋ) realizes abstract group symmetries as concrete quantum gate matrices.',
        'Irreducible representations (irreps) are minimal invariant subspaces that cannot be further block-diagonalized.',
        'Two spin-1/2 qubits decompose under global SU(2) as 2 ⊗ 2 = 3 (symmetric triplet) ⊕ 1 (antisymmetric singlet).',
        'The 1D singlet irrep |Ψ⁻⟩ is strictly invariant under every collective rotation U⊗U, forming a Decoherence-Free Subspace.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 2 * Math.acos(0.6),
        defaultPhi: Math.PI / 4,
        defaultRadius: 1,
        caption: 'SU(2) representation decomposition 2 ⊗ 2 = 3 ⊕ 1 showing invariant 1D singlet block vs. rotating 3D triplet block.'
      }
    }
  ]
};
