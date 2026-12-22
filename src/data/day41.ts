import { DayModule } from '../types/syllabus';

export const day41Module: DayModule = {
  dayNumber: 41,
  phaseTitle: 'Phase 6: Advanced Quantum Computing Mathematics (Days 39–45)',
  dayTheme: 'Quantum Channels, CPTP Maps, Kraus Operators, Stinespring, Choi-Jamiołkowski & Noise Models',
  auditSummaryFromPrevDay:
    'Day 40 verified 100% compliant: Deutsch-Jozsa & Bernstein-Vazirani phase kickback, exact 1-iteration 2-qubit Grover search, 2-qubit QPE worst-case midpoint φ = 3/8 proving the 4/π² bound, and Shor modular eigenphase circuit + continued-fraction factoring of 15 = 3×5 all passed with 4-layer 2-qubit derivations, full value tagging, matching Qiskit Statevector outputs, and 4 recap bullets per topic.',
  topics: [
    {
      id: 'd41-t1',
      dayNumber: 41,
      topicNumber: 1,
      title: 'Quantum Channels & Completely Positive Trace-Preserving (CPTP) Maps',
      subtitle: 'Axioms of physical superoperators, why positivity fails on entangled states & PPT witness',
      definition: {
        intuition:
          'Isolated qubits evolve unitarily (ρ ↦ UρU†), but real quantum processors undergo noise, measurement, and qubit resets. The most general physically realizable evolution is a linear superoperator ℰ called a quantum channel, which must be both Trace-Preserving (probabilities still sum to 1) and Completely Positive (acting on half of an entangled state can never produce negative probabilities—a stricter rule than mere positivity!).',
        formalLatex:
          '\\operatorname{Tr}\\bigl(\\mathcal{E}(\\rho)\\bigr) = \\operatorname{Tr}(\\rho) = 1, \\qquad (\\mathcal{E}\\otimes \\mathcal{I}_d)(\\rho_{SA}) \\ge 0 \\quad \\forall\\, d \\ge 1,\\; \\forall\\, \\rho_{SA} \\ge 0',
        keyTerms: [
          {
            term: 'Trace-Preserving (TP)',
            traceId: 'd41t1-tp',
            description: 'Guarantees Tr(ℰ(ρ)) = 1 so output eigenvalues always form a valid probability distribution.'
          },
          {
            term: 'Positive vs. Completely Positive (CP)',
            traceId: 'd41t1-cp',
            description: 'Positive maps keep single-system states ≥ 0, whereas CP maps stay ≥ 0 even when extended trivially (ℰ⊗ℐ_d) to entangled bipartite systems.'
          },
          {
            term: 'Partial Transpose Counterexample',
            traceId: 'd41t1-transpose',
            description: 'Transpose 𝒯(ρ)=ρᵀ is positive and TP, yet (𝒯⊗ℐ₂)(|Φ⁺⟩⟨Φ⁺|) = (1/2)SWAP has negative eigenvalue −1/2!'
          },
          {
            term: 'Channel Composition Closure',
            traceId: 'd41t1-closure',
            description: 'Composing or tensoring any two CPTP maps always yields another valid CPTP quantum channel.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'CPTP maps form the axiomatic foundation of quantum noise modeling, quantum error correction, and quantum Shannon theory. Checking complete positivity distinguishes real hardware channels from unphysical maps—and the failure of partial transpose positivity directly yields the Peres-Horodecki (PPT) criterion for detecting entanglement.',
        quantumDomains: [
          'Open Quantum System Dynamics & Hardware Noise Modeling',
          'Peres-Horodecki PPT Entanglement Detection',
          'Quantum Process Tomography & Channel Fidelity',
          'Quantum Error Correction Recovery Maps'
        ],
        coreIdentityLatex:
          '(\\mathcal{T}\\otimes\\mathcal{I}_2)\\!\\left(|\\Phi^+\\rangle\\langle\\Phi^+|\\right) = \\frac{1}{2}\\text{SWAP}, \\qquad \\lambda_{\\min}\\!\\left(\\frac{1}{2}\\text{SWAP}\\right) = -\\frac{1}{2} < 0'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\mathcal{E}(\\rho) \\text{ is CPTP} \\iff \\operatorname{Tr}(\\mathcal{E}(\\rho)) = \\operatorname{Tr}(\\rho) \\;\\text{ and }\\; (\\mathcal{E}\\otimes\\mathcal{I}_d)(|\\Phi_d^+\\rangle\\langle\\Phi_d^+|) \\ge 0',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Linearity and Trace Preservation (TP)',
            formulaLatex:
              '\\mathcal{E}\\!\\left(\\sum_j p_j \\rho_j\\right) = \\sum_j p_j \\mathcal{E}(\\rho_j), \\qquad \\operatorname{Tr}(\\mathcal{E}(\\rho)) = 1',
            explanation:
              'Linearity preserves classical convex mixtures (no-signaling), and trace preservation keeps total probability equal to 1.',
            traceIds: ['d41t1-tp']
          },
          {
            stepNumber: 2,
            title: 'Test Complete Positivity on the Maximally Entangled State |Φ⁺⟩',
            formulaLatex:
              '|\\Phi^+\\rangle = \\frac{|00\\rangle + |11\\rangle}{\\sqrt{2}} \\implies (\\mathcal{T}\\otimes\\mathcal{I}_2)(|\\Phi^+\\rangle\\langle\\Phi^+|)|\\Psi^-\\rangle = -\\frac{1}{2}|\\Psi^-\\rangle',
            explanation:
              'Although ρᵀ has the same eigenvalues as ρ for any single qubit, applying 𝒯 to half of |Φ⁺⟩ flips the off-diagonal |00⟩⟨11| into |10⟩⟨01|, creating a forbidden −1/2 eigenvalue on the singlet |Ψ⁻⟩.',
            traceIds: ['d41t1-cp', 'd41t1-transpose']
          },
          {
            stepNumber: 3,
            title: 'Compose Valid Local CPTP Channels',
            formulaLatex:
              '\\mathcal{E}_2 \\circ \\mathcal{E}_1\\text{ is CPTP whenever }\\mathcal{E}_1, \\mathcal{E}_2\\text{ are CPTP}',
            explanation:
              'Sequential hardware noise layers (e.g., bit-flip on qubit 0 followed by phase-flip on qubit 1) always produce a positive semidefinite unit-trace density matrix.',
            traceIds: ['d41t1-closure']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer CPTP Certification vs. Partial-Transpose Breakdown on a 2-Qubit Bell State',
        scenarioDescription:
          'Start from |00⟩, prepare the 2-qubit Bell state ρ_{Φ⁺} = |Φ⁺⟩⟨Φ⁺|, and execute 4 sequential 4×4 superoperator analyses: (1) unitary Bell preparation, (2) unphysical partial transpose (𝒯⊗ℐ₂)(ρ_{Φ⁺}) exposing negative eigenvalue −1/2, (3) valid CPTP bit-flip channel (ℰ_{1/4}⊗ℐ₂)(ρ_{Φ⁺}), and (4) sequential CPTP phase-flip channel (ℐ₂⊗𝒵_{1/5})(ρ^{(3)}) verifying positive eigenvalues summing to 1.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd41t1-v1',
            symbol: 'p, q',
            latex: 'p = \\frac{1}{4}, \\quad q = \\frac{1}{5}',
            valueDisplay: 'Bit-flip prob 0.25 (q₀), Phase-flip prob 0.20 (q₁)',
            tag: 'User-Defined',
            explanation: 'Noise probabilities defining the two valid local CPTP Pauli channels.'
          },
          {
            id: 'd41t1-v2',
            symbol: 'X, Z, SWAP',
            latex: 'X = \\begin{pmatrix}0&1\\\\1&0\\end{pmatrix},\\; Z = \\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}',
            valueDisplay: 'Standard Pauli operators & 4×4 SWAP',
            tag: 'Constant',
            explanation: 'Canonical Hermitian unitary generators appearing in the Pauli channels and partial transpose.'
          },
          {
            id: 'd41t1-v3',
            symbol: 'λ_min(PT), spec(ρ⁽⁴⁾)',
            latex: '\\lambda_{\\min}(\\rho_{\\Phi^+}^{T_A}) = -\\frac{1}{2}, \\quad \\operatorname{spec}(\\rho^{(4)}) = \\left\\{\\frac{3}{5}, \\frac{1}{5}, \\frac{3}{20}, \\frac{1}{20}\\right\\}',
            valueDisplay: '−0.5 (unphysical) vs. {0.60, 0.20, 0.15, 0.05} (CPTP)',
            tag: 'Formula-Defined',
            explanation: 'Exact eigenvalue spectra separating non-CP partial transpose from valid composed CPTP channels.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Unitary CPTP Bell State Preparation ρ_{Φ⁺}',
            gateName: 'U_Bell = CNOT(H ⊗ I)',
            matrixLatex:
              '\\rho_{\\Phi^+} = |\\Phi^+\\rangle\\langle\\Phi^+| = \\frac{1}{2}\\begin{pmatrix} 1 & 0 & 0 & 1 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 1 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\Phi^+\\rangle = \\text{CNOT}(H\\otimes I)|00\\rangle = \\frac{|00\\rangle + |11\\rangle}{\\sqrt{2}}, \\qquad \\rho_{\\Phi^+} = |\\Phi^+\\rangle\\langle\\Phi^+|',
            substitutionStepsLatex: [
              '(H\\otimes I)|00\\rangle = \\frac{1}{\\sqrt{2}}(|00\\rangle + |10\\rangle) \\xrightarrow{\\text{CNOT}} \\frac{1}{\\sqrt{2}}(|00\\rangle + |11\\rangle)',
              '\\rho_{\\Phi^+} = \\frac{1}{2}\\bigl(|00\\rangle\\langle 00| + |00\\rangle\\langle 11| + |11\\rangle\\langle 00| + |11\\rangle\\langle 11|\\bigr)'
            ],
            arithmeticBreakdown: [
              'Every unitary conjugation ρ ↦ UρU† is automatically CPTP with eigenvalues {1, 0, 0, 0}.',
              'Trace = 1/2 + 0 + 0 + 1/2 = 1 and purity Tr(ρ²) = 1 (pure maximally entangled state).'
            ],
            outputStateLatex:
              '\\rho_{\\Phi^+} = \\frac{1}{2}\\begin{pmatrix} 1&0&0&1 \\\\ 0&0&0&0 \\\\ 0&0&0&0 \\\\ 1&0&0&1 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_{\\Phi^+}) = \\frac{1}{2} + \\frac{1}{2} = 1, \\quad \\operatorname{spec} = \\{1, 0, 0, 0\\}',
            traceTokens: [
              { tokenId: 'd41t1-l1-in', label: '|00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd41t1-l1-op', label: 'U_Bell', latex: '\\text{CNOT}(H\\otimes I)', role: 'operator' },
              { tokenId: 'd41t1-l1-out', label: 'ρ_{Φ⁺}', latex: '\\rho_{\\Phi^+}', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Partial Transpose Test (𝒯 ⊗ ℐ₂)(ρ_{Φ⁺}) Exposing Non-CP Breakdown',
            gateName: 'Partial Transpose 𝒯 ⊗ ℐ₂ (Unphysical)',
            matrixLatex:
              '\\rho_{\\Phi^+}^{T_A} = (\\mathcal{T}\\otimes\\mathcal{I}_2)(\\rho_{\\Phi^+}) = \\frac{1}{2}\\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix} = \\frac{1}{2}\\text{SWAP}',
            fullFormulaLatex:
              '(\\mathcal{T}\\otimes\\mathcal{I}_2)\\bigl(|i\\rangle\\langle j|\\otimes |k\\rangle\\langle l|\\bigr) = |j\\rangle\\langle i|\\otimes |k\\rangle\\langle l|',
            substitutionStepsLatex: [
              '|00\\rangle\\langle 11| \\xrightarrow{T_A} |10\\rangle\\langle 01|, \\qquad |11\\rangle\\langle 00| \\xrightarrow{T_A} |01\\rangle\\langle 10|',
              '\\rho_{\\Phi^+}^{T_A}|\\Psi^-\\rangle = \\frac{1}{2}\\text{SWAP}\\left(\\frac{|01\\rangle - |10\\rangle}{\\sqrt{2}}\\right) = \\frac{1}{2}\\left(\\frac{|10\\rangle - |01\\rangle}{\\sqrt{2}}\\right) = -\\frac{1}{2}|\\Psi^-\\rangle'
            ],
            arithmeticBreakdown: [
              'Notice Tr(ρ^{T_A}) = 1/2 + 0 + 0 + 1/2 = 1 (trace IS preserved!).',
              'Yet its middle 2×2 block [[0, 1/2], [1/2, 0]] has eigenvalues +1/2 and −1/2 < 0!',
              'Therefore 𝒯 is positive and TP, but FAILS Complete Positivity and cannot be implemented as a quantum channel.'
            ],
            outputStateLatex:
              '\\operatorname{spec}\\!\\left(\\rho_{\\Phi^+}^{T_A}\\right) = \\left\\{\\frac{1}{2},\\; \\frac{1}{2},\\; \\frac{1}{2},\\; -\\frac{1}{2}\\right\\} \\not\\ge 0',
            probabilityVerificationLatex:
              '\\langle\\Psi^-|\\rho_{\\Phi^+}^{T_A}|\\Psi^-\\rangle = -\\frac{1}{2} < 0 \\quad (\\text{Violates CP!})',
            traceTokens: [
              { tokenId: 'd41t1-l2-in', label: 'ρ_{Φ⁺}', latex: '\\rho_{\\Phi^+}', role: 'input' },
              { tokenId: 'd41t1-l2-op', label: '𝒯⊗ℐ₂', latex: '\\mathcal{T}\\otimes\\mathcal{I}_2', role: 'operator' },
              { tokenId: 'd41t1-l2-out', label: 'λ_min = −1/2', latex: '\\lambda_{\\min}=-\\frac{1}{2}', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Valid Local CPTP Bit-Flip Channel (ℰ_{1/4} ⊗ ℐ₂)(ρ_{Φ⁺})',
            gateName: 'Bit-Flip Channel p = 1/4 on q₀',
            matrixLatex:
              '\\rho^{(3)} = \\frac{3}{4}\\rho_{\\Phi^+} + \\frac{1}{4}(X\\otimes I)\\rho_{\\Phi^+}(X\\otimes I) = \\frac{1}{8}\\begin{pmatrix} 3 & 0 & 0 & 3 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & 1 & 1 & 0 \\\\ 3 & 0 & 0 & 3 \\end{pmatrix}',
            fullFormulaLatex:
              '\\rho^{(3)} = (1-p)\\rho_{\\Phi^+} + p(X\\otimes I)\\rho_{\\Phi^+}(X\\otimes I), \\quad p = \\frac{1}{4}',
            substitutionStepsLatex: [
              '(X\\otimes I)|\\Phi^+\\rangle = \\frac{|10\\rangle + |01\\rangle}{\\sqrt{2}} = |\\Psi^+\\rangle',
              '\\rho^{(3)} = \\frac{3}{4}|\\Phi^+\\rangle\\langle\\Phi^+| + \\frac{1}{4}|\\Psi^+\\rangle\\langle\\Psi^+|'
            ],
            arithmeticBreakdown: [
              'Entry (0,0)=(3,3)=(0,3)=(3,0) = (3/4)·(1/2) = 3/8.',
              'Entry (1,1)=(2,2)=(1,2)=(2,1) = (1/4)·(1/2) = 1/8.',
              'Because |Φ⁺⟩ and |Ψ⁺⟩ are orthonormal, eigenvalues are directly {3/4, 1/4, 0, 0} ≥ 0!'
            ],
            outputStateLatex:
              '\\rho^{(3)} = \\frac{1}{8}\\begin{pmatrix} 3&0&0&3 \\\\ 0&1&1&0 \\\\ 0&1&1&0 \\\\ 3&0&0&3 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho^{(3)}) = \\frac{3+1+1+3}{8} = 1, \\quad \\operatorname{spec} = \\left\\{\\frac{3}{4}, \\frac{1}{4}, 0, 0\\right\\} \\ge 0',
            traceTokens: [
              { tokenId: 'd41t1-l3-in', label: 'ρ_{Φ⁺}', latex: '\\rho_{\\Phi^+}', role: 'input' },
              { tokenId: 'd41t1-l3-op', label: 'ℰ_{1/4}⊗ℐ₂', latex: '\\mathcal{E}_{1/4}\\otimes\\mathcal{I}_2', role: 'operator' },
              { tokenId: 'd41t1-l3-out', label: 'ρ⁽³⁾ (CPTP)', latex: '\\rho^{(3)}', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Sequential CPTP Composition: Phase-Flip (ℐ₂ ⊗ 𝒵_{1/5})(ρ⁽³⁾)',
            gateName: 'Phase-Flip Channel q = 1/5 on q₁',
            matrixLatex:
              '\\rho^{(4)} = \\frac{4}{5}\\rho^{(3)} + \\frac{1}{5}(I\\otimes Z)\\rho^{(3)}(I\\otimes Z) = \\frac{1}{40}\\begin{pmatrix} 15 & 0 & 0 & 9 \\\\ 0 & 5 & 3 & 0 \\\\ 0 & 3 & 5 & 0 \\\\ 9 & 0 & 0 & 15 \\end{pmatrix}',
            fullFormulaLatex:
              '\\rho^{(4)} = (1-q)\\rho^{(3)} + q(I\\otimes Z)\\rho^{(3)}(I\\otimes Z), \\quad q = \\frac{1}{5}',
            substitutionStepsLatex: [
              '(I\\otimes Z)|\\Phi^+\\rangle = |\\Phi^-\\rangle, \\qquad (I\\otimes Z)|\\Psi^+\\rangle = -|\\Psi^-\\rangle',
              '\\rho^{(4)} = \\frac{3}{5}|\\Phi^+\\rangle\\langle\\Phi^+| + \\frac{1}{5}|\\Psi^+\\rangle\\langle\\Psi^+| + \\frac{3}{20}|\\Phi^-\\rangle\\langle\\Phi^-| + \\frac{1}{20}|\\Psi^-\\rangle\\langle\\Psi^-|',
              '\\rho_{00}^{(4)} = \\frac{3}{8},\\; \\rho_{03}^{(4)} = \\frac{3}{8}\\left(1 - \\frac{2}{5}\\right) = \\frac{9}{40},\\; \\rho_{11}^{(4)} = \\frac{1}{8},\\; \\rho_{12}^{(4)} = \\frac{1}{8}\\left(1 - \\frac{2}{5}\\right) = \\frac{3}{40}'
            ],
            arithmeticBreakdown: [
              'Phase-flip leaves diagonal populations intact (15/40 = 3/8 and 5/40 = 1/8) while shrinking off-diagonals by 1−2q = 3/5.',
              'Eigenvalues are the 4 Bell weights: 3/5 = 0.60, 1/5 = 0.20, 3/20 = 0.15, 1/20 = 0.05 (all strictly positive!).',
              'Purity Tr((ρ⁽⁴⁾)²) = 0.60² + 0.20² + 0.15² + 0.05² = 0.36 + 0.04 + 0.0225 + 0.0025 = 0.425.'
            ],
            outputStateLatex:
              '\\rho^{(4)} = \\begin{pmatrix} 0.375 & 0 & 0 & 0.225 \\\\ 0 & 0.125 & 0.075 & 0 \\\\ 0 & 0.075 & 0.125 & 0 \\\\ 0.225 & 0 & 0 & 0.375 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho^{(4)}) = 0.375 + 0.125 + 0.125 + 0.375 = 1.00, \\quad \\sum\\lambda_i = 0.60+0.20+0.15+0.05 = 1',
            traceTokens: [
              { tokenId: 'd41t1-l4-in', label: 'ρ⁽³⁾', latex: '\\rho^{(3)}', role: 'input' },
              { tokenId: 'd41t1-l4-op', label: 'ℐ₂⊗𝒵_{1/5}', latex: '\\mathcal{I}_2\\otimes\\mathcal{Z}_{1/5}', role: 'operator' },
              { tokenId: 'd41t1-l4-out', label: 'ρ⁽⁴⁾ (CPTP)', latex: '\\rho^{(4)}', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\mathcal{T}\\text{ fails CP }(\\lambda_{\\min}=-0.5),\\quad (\\mathcal{I}_2\\otimes\\mathcal{Z}_{1/5})\\circ(\\mathcal{E}_{1/4}\\otimes\\mathcal{I}_2)\\text{ is CPTP with }\\operatorname{spec}=\\{0.6,0.2,0.15,0.05\\}'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, DensityMatrix, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, DensityMatrix, Operator

H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
I2 = np.eye(2, dtype=complex)
X = np.array([[0, 1], [1, 0]], dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

# Layer 1: Bell state |Phi+> via Statevector
sv_bell = Statevector([1, 0, 0, 0]).evolve(Operator(CNOT @ np.kron(H, I2)))
rho_bell = DensityMatrix(sv_bell).data

# Layer 2: Partial transpose on qubit 0 (non-CP!)
rho_pt = rho_bell.reshape(2, 2, 2, 2).transpose(2, 1, 0, 3).reshape(4, 4)
print("Partial Transpose eigenvalues:", np.round(np.linalg.eigvalsh(rho_pt), 6))

# Layer 3: Local bit-flip CPTP channel (p = 1/4) on qubit 0
XI = np.kron(X, I2)
rho3 = 0.75 * rho_bell + 0.25 * (XI @ rho_bell @ XI)
print("Layer 3 eigenvalues:", np.round(np.linalg.eigvalsh(rho3), 6))

# Layer 4: Compose local phase-flip CPTP channel (q = 1/5) on qubit 1
IZ = np.kron(I2, Z)
rho4 = 0.80 * rho3 + 0.20 * (IZ @ rho3 @ IZ)
print("Layer 4 matrix:\\n", np.round(rho4.real, 6))
print("Layer 4 eigenvalues:", np.round(np.linalg.eigvalsh(rho4), 6))
print("Trace:", np.round(np.trace(rho4).real, 6), "Purity:", np.round(np.trace(rho4 @ rho4).real, 6))`,
        expectedOutput: `Partial Transpose eigenvalues: [-0.5  0.5  0.5  0.5]
Layer 3 eigenvalues: [0.   0.   0.25 0.75]
Layer 4 matrix:
 [[0.375 0.    0.    0.225]
  [0.    0.125 0.075 0.   ]
  [0.    0.075 0.125 0.   ]
  [0.225 0.    0.    0.375]]
Layer 4 eigenvalues: [0.05 0.15 0.2  0.6 ]
Trace: 1.0 Purity: 0.425`
      },
      useCase: {
        title: 'Quantum Process Validation & PPT Entanglement Certification',
        libraryMapping:
          'Qiskit qiskit.quantum_info.SuperOp / is_cp() / is_tp() and partial_transpose() validate experimental quantum process tomography matrices and certify bipartite entanglement.',
        algorithmicRole:
          'Defines the exact mathematical boundary of physically allowed noise operations and quantum recovery channels.',
        classicalAnalogy:
          'Generalizes classical Markov stochastic matrices (non-negative columns summing to 1) to non-commutative operator spaces where entanglement requires complete positivity.'
      },
      recap: [
        'Every physically valid quantum channel ℰ must be linear, Trace-Preserving (TP), and Completely Positive (CP).',
        'Mere positivity is insufficient: the matrix transpose 𝒯(ρ) = ρᵀ is positive and TP, yet (𝒯⊗ℐ₂)(|Φ⁺⟩⟨Φ⁺|) has negative eigenvalue −1/2.',
        'The failure of partial transpose positivity provides the Peres–Horodecki (PPT) criterion for detecting bipartite entanglement.',
        'CPTP channels are closed under sequential composition and tensor products, preserving unit trace and positive semidefiniteness.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: 0.0,
        defaultRadius: 0.6,
        caption: 'Bloch-space coherence contraction (factor 1 − 2q = 0.60) under local CPTP phase-flip noise.'
      }
    },
    {
      id: 'd41-t2',
      dayNumber: 41,
      topicNumber: 2,
      title: 'Kraus Operator-Sum Representation (ℰ(ρ) = ∑ E_k ρ E_k†)',
      subtitle: 'Operator-sum theorem, completeness ∑ E_k† E_k = I, jump trajectories & unitary Kraus freedom',
      definition: {
        intuition:
          'Kraus’s theorem gives an explicit algebraic formula for every CPTP quantum channel: ℰ(ρ) = ∑_k E_k ρ E_k†, where each Kraus operator E_k represents one possible physical "quantum jump" or environment outcome, and completeness ∑_k E_k† E_k = I guarantees probabilities sum to 1. Strikingly, the Kraus set is not unique—any unitary rotation F_j = ∑_k U_{jk} E_k produces the exact same quantum channel.',
        formalLatex:
          '\\mathcal{E}(\\rho) = \\sum_{k=1}^{r} E_k \\rho E_k^\\dagger, \\qquad \\sum_{k=1}^{r} E_k^\\dagger E_k = I, \\qquad F_j = \\sum_k U_{jk} E_k \\implies \\sum_j F_j \\rho F_j^\\dagger = \\mathcal{E}(\\rho)',
        keyTerms: [
          {
            term: 'Kraus Operators {E_k}',
            traceId: 'd41t2-kraus',
            description: 'Matrices mapping ρ to weighted jump states E_k ρ E_k† with occurrence probability p_k = Tr(E_k† E_k ρ).'
          },
          {
            term: 'Completeness Relation ∑ E_k† E_k = I',
            traceId: 'd41t2-complete',
            description: 'Exact algebraic equivalence to trace preservation Tr(ℰ(ρ)) = Tr((∑ E_k† E_k)ρ) = Tr(ρ).'
          },
          {
            term: 'Kraus Rank r',
            traceId: 'd41t2-rank',
            description: 'Minimum number of Kraus operators needed to represent ℰ (bounded by d², equal to rank of the Choi matrix).'
          },
          {
            term: 'Unitary Freedom of Kraus Sets',
            traceId: 'd41t2-freedom',
            description: 'Any unitary (or isometric) mixing F_j = ∑_k U_{jk} E_k generates the identical CPTP map ℰ.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Almost every practical noisy simulator (Qiskit Aer, Cirq, PennyLane) represents gate errors as Kraus operator lists. Moreover, Kraus unitary freedom is the exact mathematical reason quantum error correction works: correcting a discrete Pauli basis {I, X, Y, Z} automatically corrects ANY continuous unitary combination of those errors!',
        quantumDomains: [
          'Monte Carlo Quantum Trajectory Simulators',
          'Knill-Laflamme Error Correction Conditions',
          'Discretization of Continuous Quantum Noise',
          'Generalized Quantum Measurements (Instruments)'
        ],
        coreIdentityLatex:
          '\\sum_j F_j \\rho F_j^\\dagger = \\sum_{j,k,l} U_{jk} U_{jl}^* E_k \\rho E_l^\\dagger = \\sum_{k,l} \\delta_{kl} E_k \\rho E_l^\\dagger = \\sum_k E_k \\rho E_k^\\dagger'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\mathcal{E}(\\rho) = \\sum_{k} p_k \\hat{\\rho}_k, \\qquad p_k = \\operatorname{Tr}(E_k \\rho E_k^\\dagger), \\qquad \\hat{\\rho}_k = \\frac{E_k \\rho E_k^\\dagger}{p_k}',
        steps: [
          {
            stepNumber: 1,
            title: 'Verify Trace Preservation via Cyclic Trace Property',
            formulaLatex:
              '\\operatorname{Tr}\\!\\left(\\sum_k E_k \\rho E_k^\\dagger\\right) = \\operatorname{Tr}\\!\\left(\\left(\\sum_k E_k^\\dagger E_k\\right)\\rho\\right) = \\operatorname{Tr}(I\\rho) = 1',
            explanation:
              'Using Tr(AB) = Tr(BA) moves E_k† to the left of E_k, proving ∑ E_k† E_k = I is both necessary and sufficient for trace preservation.',
            traceIds: ['d41t2-kraus', 'd41t2-complete']
          },
          {
            stepNumber: 2,
            title: 'Decompose Channel Output Into Jump Trajectories',
            formulaLatex:
              '\\rho \\xrightarrow{\\text{branch } k} E_k \\rho E_k^\\dagger \\quad (\\text{prob } p_k = \\operatorname{Tr}(E_k^\\dagger E_k \\rho))',
            explanation:
              'Each term E_k ρ E_k† is positive semidefinite (⟨v|E_k ρ E_k†|v⟩ = ⟨E_k†v|ρ|E_k†v⟩ ≥ 0), directly guaranteeing complete positivity!',
            traceIds: ['d41t2-kraus', 'd41t2-rank']
          },
          {
            stepNumber: 3,
            title: 'Prove Unitary Freedom F_j = ∑_k U_{jk} E_k',
            formulaLatex:
              '\\sum_j F_j \\rho F_j^\\dagger = \\sum_{k,l}\\underbrace{\\left(\\sum_j U_{jk} U_{jl}^*\\right)}_{\\delta_{kl}} E_k \\rho E_l^\\dagger = \\sum_k E_k \\rho E_k^\\dagger',
            explanation:
              'Orthonormality of columns of unitary U cancels all cross-terms (k ≠ l) identically, showing infinitely many Kraus decompositions yield the same channel.',
            traceIds: ['d41t2-freedom']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer 2-Qubit Kraus Operator-Sum Calculus & Hadamard Unitary-Freedom Proof',
        scenarioDescription:
          'Evolve 2-qubit entangled state |ψ₀⟩ = (3/5)|00⟩ + (4/5)|11⟩ under local amplitude damping on qubit 1 with decay rate γ = 3/4 (K₀ = I⊗E₀, K₁ = I⊗E₁). Execute 4 sequential 4×4 matrix layers: (1) no-jump trajectory K₀ρ₀K₀†, (2) photon-emission jump trajectory K₁ρ₀K₁†, (3) operator sum ρ₁ = K₀ρ₀K₀† + K₁ρ₀K₁† with spectrum check, and (4) Hadamard-rotated Kraus set F₀ = (K₀+K₁)/√2, F₁ = (K₀−K₁)/√2 proving identical output ρ₁.',
        initialStateLatex:
          '|\\psi_0\\rangle = \\frac{3}{5}|00\\rangle + \\frac{4}{5}|11\\rangle \\implies \\rho_0 = \\frac{1}{25}\\begin{pmatrix} 9&0&0&12 \\\\ 0&0&0&0 \\\\ 0&0&0&0 \\\\ 12&0&0&16 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd41t2-v1',
            symbol: 'γ, c₀₀, c₁₁',
            latex: '\\gamma = \\frac{3}{4},\\quad c_{00} = \\frac{3}{5},\\; c_{11} = \\frac{4}{5}',
            valueDisplay: '√(1−γ) = 1/2, √γ = √3/2',
            tag: 'User-Defined',
            explanation: 'Decay probability γ = 3/4 on qubit 1 and initial non-maximally entangled state amplitudes.'
          },
          {
            id: 'd41t2-v2',
            symbol: 'U = H',
            latex: 'U = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}',
            valueDisplay: '2×2 Hadamard mixing matrix',
            tag: 'Constant',
            explanation: 'Unitary freedom transformation combining K₀ and K₁ into F₀ and F₁.'
          },
          {
            id: 'd41t2-v3',
            symbol: 'p₀, p₁',
            latex: 'p_0 = \\operatorname{Tr}(K_0\\rho_0 K_0^\\dagger) = \\frac{13}{25} = 0.52,\\quad p_1 = \\operatorname{Tr}(K_1\\rho_0 K_1^\\dagger) = \\frac{12}{25} = 0.48',
            valueDisplay: '52% no-jump + 48% photon-emission = 100%',
            tag: 'Formula-Defined',
            explanation: 'Exact branch probabilities matching the non-zero eigenvalues of ρ₁.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — No-Jump Kraus Trajectory K₀ ρ₀ K₀†',
            gateName: 'K₀ = I ⊗ diag(1, 1/2)',
            matrixLatex:
              'K_0 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & \\frac{1}{2} & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & \\frac{1}{2} \\end{pmatrix}',
            fullFormulaLatex:
              '\\tilde{\\rho}_{\\text{no-jump}} = K_0 \\rho_0 K_0^\\dagger = (K_0|\\psi_0\\rangle)(K_0|\\psi_0\\rangle)^\\dagger',
            substitutionStepsLatex: [
              'K_0|\\psi_0\\rangle = \\frac{3}{5}(1)|00\\rangle + \\frac{4}{5}\\left(\\frac{1}{2}\\right)|11\\rangle = \\frac{1}{5}(3|00\\rangle + 2|11\\rangle)',
              'K_0 \\rho_0 K_0^\\dagger = \\frac{1}{25}\\begin{pmatrix} 9 & 0 & 0 & 6 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 6 & 0 & 0 & 4 \\end{pmatrix}'
            ],
            arithmeticBreakdown: [
              'No-jump survival amplitude on |11⟩ shrinks by √(1−3/4) = 1/2 from 4/5 to 2/5.',
              'Branch probability p₀ = Tr(K₀ρ₀K₀†) = (9 + 4)/25 = 13/25 = 0.52 (Bayesian update shifts weight toward |00⟩ even without a click!).'
            ],
            outputStateLatex:
              'K_0\\rho_0 K_0^\\dagger = \\frac{1}{25}\\begin{pmatrix} 9&0&0&6 \\\\ 0&0&0&0 \\\\ 0&0&0&0 \\\\ 6&0&0&4 \\end{pmatrix}, \\quad p_0 = \\frac{13}{25}',
            probabilityVerificationLatex:
              'p_0 = \\frac{9 + 4}{25} = \\frac{13}{25} = 0.52',
            traceTokens: [
              { tokenId: 'd41t2-l1-in', label: 'ρ₀', latex: '\\rho_0', role: 'input' },
              { tokenId: 'd41t2-l1-op', label: 'K₀(·)K₀†', latex: 'K_0', role: 'operator' },
              { tokenId: 'd41t2-l1-out', label: 'p₀ = 0.52', latex: 'p_0=\\frac{13}{25}', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Photon-Emission Jump Trajectory K₁ ρ₀ K₁†',
            gateName: 'K₁ = I ⊗ (√3/2)|0⟩⟨1|',
            matrixLatex:
              'K_1 = \\begin{pmatrix} 0 & \\frac{\\sqrt{3}}{2} & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & \\frac{\\sqrt{3}}{2} \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '\\tilde{\\rho}_{\\text{jump}} = K_1 \\rho_0 K_1^\\dagger = (K_1|\\psi_0\\rangle)(K_1|\\psi_0\\rangle)^\\dagger',
            substitutionStepsLatex: [
              'K_1|\\psi_0\\rangle = K_1\\left(\\frac{3}{5}|00\\rangle + \\frac{4}{5}|11\\rangle\\right) = 0 + \\frac{4}{5}\\cdot\\frac{\\sqrt{3}}{2}|10\\rangle = \\frac{2\\sqrt{3}}{5}|10\\rangle',
              'K_1 \\rho_0 K_1^\\dagger = \\frac{12}{25}|10\\rangle\\langle 10|'
            ],
            arithmeticBreakdown: [
              'K₁ annihilates |00⟩ (since q₁ is already in ground state |0⟩) and decays |11⟩ → |10⟩ with amplitude (4/5)(√3/2) = 2√3/5.',
              'Jump probability p₁ = (2√3/5)² = 12/25 = 0.48, leaving the 2-qubit system in pure product state |10⟩.'
            ],
            outputStateLatex:
              'K_1\\rho_0 K_1^\\dagger = \\frac{1}{25}\\begin{pmatrix} 0&0&0&0 \\\\ 0&0&0&0 \\\\ 0&0&12&0 \\\\ 0&0&0&0 \\end{pmatrix}, \\quad p_1 = \\frac{12}{25}',
            probabilityVerificationLatex:
              'p_1 = \\frac{12}{25} = 0.48, \\qquad K_0^\\dagger K_0 + K_1^\\dagger K_1 = I_4',
            traceTokens: [
              { tokenId: 'd41t2-l2-in', label: 'ρ₀', latex: '\\rho_0', role: 'input' },
              { tokenId: 'd41t2-l2-op', label: 'K₁(·)K₁†', latex: 'K_1', role: 'operator' },
              { tokenId: 'd41t2-l2-out', label: 'p₁ = 0.48', latex: 'p_1=\\frac{12}{25}', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Full Operator-Sum State ρ₁ = K₀ρ₀K₀† + K₁ρ₀K₁†',
            gateName: 'Kraus Sum ℰ(ρ₀)',
            matrixLatex:
              '\\rho_1 = \\frac{1}{25}\\begin{pmatrix} 9 & 0 & 0 & 6 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 12 & 0 \\\\ 6 & 0 & 0 & 4 \\end{pmatrix}',
            fullFormulaLatex:
              '\\rho_1 = \\sum_{k=0}^{1} K_k \\rho_0 K_k^\\dagger',
            substitutionStepsLatex: [
              '\\operatorname{Tr}(\\rho_1) = p_0 + p_1 = \\frac{13}{25} + \\frac{12}{25} = 1',
              '\\det\\begin{pmatrix} 9 & 6 \\\\ 6 & 4 \\end{pmatrix} = 36 - 36 = 0 \\implies \\text{eigenvalues of }\\{|00\\rangle,|11\\rangle\\}\\text{ block are } \\left\\{\\frac{13}{25}, 0\\right\\}'
            ],
            arithmeticBreakdown: [
              'Adding the two orthogonal rank-1 branches yields eigenvalues {13/25, 12/25, 0, 0} = {0.52, 0.48, 0, 0}.',
              'Purity drops from 1.00 to Tr(ρ₁²) = 0.52² + 0.48² = 0.2704 + 0.2304 = 0.5008.'
            ],
            outputStateLatex:
              '\\rho_1 = \\begin{pmatrix} 0.36 & 0 & 0 & 0.24 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0.48 & 0 \\\\ 0.24 & 0 & 0 & 0.16 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_1) = 0.36 + 0.48 + 0.16 = 1.00, \\quad \\operatorname{Tr}(\\rho_1^2) = 0.5008',
            traceTokens: [
              { tokenId: 'd41t2-l3-in', label: 'K₀ρ₀K₀† + K₁ρ₀K₁†', latex: 'K_0\\rho_0K_0^\\dagger+K_1\\rho_0K_1^\\dagger', role: 'input' },
              { tokenId: 'd41t2-l3-op', label: '∑_k', latex: '\\sum_k', role: 'operator' },
              { tokenId: 'd41t2-l3-out', label: 'ρ₁', latex: '\\rho_1', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Hadamard Unitary-Freedom Verification F₀ = (K₀+K₁)/√2, F₁ = (K₀−K₁)/√2',
            gateName: 'Rotated Kraus Set {F₀, F₁}',
            matrixLatex:
              'F_0 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & \\frac{\\sqrt{3}}{2} & 0 & 0 \\\\ 0 & \\frac{1}{2} & 0 & 0 \\\\ 0 & 0 & 1 & \\frac{\\sqrt{3}}{2} \\\\ 0 & 0 & 0 & \\frac{1}{2} \\end{pmatrix}, \\quad F_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & -\\frac{\\sqrt{3}}{2} & 0 & 0 \\\\ 0 & \\frac{1}{2} & 0 & 0 \\\\ 0 & 0 & 1 & -\\frac{\\sqrt{3}}{2} \\\\ 0 & 0 & 0 & \\frac{1}{2} \\end{pmatrix}',
            fullFormulaLatex:
              '\\mathcal{E}_F(\\rho_0) = F_0\\rho_0 F_0^\\dagger + F_1\\rho_0 F_1^\\dagger = \\frac{1}{2}(K_0+K_1)\\rho_0(K_0^\\dagger+K_1^\\dagger) + \\frac{1}{2}(K_0-K_1)\\rho_0(K_0^\\dagger-K_1^\\dagger)',
            substitutionStepsLatex: [
              'F_0|\\psi_0\\rangle = \\frac{1}{5\\sqrt{2}}(3, 0, 2\\sqrt{3}, 2)^T, \\qquad F_1|\\psi_0\\rangle = \\frac{1}{5\\sqrt{2}}(3, 0, -2\\sqrt{3}, 2)^T',
              '(F_0\\rho_0 F_0^\\dagger)_{02} + (F_1\\rho_0 F_1^\\dagger)_{02} = \\frac{6\\sqrt{3}}{50} + \\left(-\\frac{6\\sqrt{3}}{50}\\right) = 0',
              '(F_0\\rho_0 F_0^\\dagger)_{22} + (F_1\\rho_0 F_1^\\dagger)_{22} = \\frac{12}{50} + \\frac{12}{50} = \\frac{12}{25}'
            ],
            arithmeticBreakdown: [
              'Even though F₀ and F₁ have completely different branch probabilities (both 50% vs 52%/48%) and individually create coherence with |10⟩, summing F₀ρ₀F₀† + F₁ρ₀F₁† cancels every ±2√3 cross-term identically!',
              'Output equals ρ₁ entry-for-entry to machine precision.'
            ],
            outputStateLatex:
              'F_0\\rho_0 F_0^\\dagger + F_1\\rho_0 F_1^\\dagger = \\rho_1 = \\begin{pmatrix} 0.36&0&0&0.24 \\\\ 0&0&0&0 \\\\ 0&0&0.48&0 \\\\ 0.24&0&0&0.16 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\| (F_0\\rho_0 F_0^\\dagger + F_1\\rho_0 F_1^\\dagger) - (K_0\\rho_0 K_0^\\dagger + K_1\\rho_0 K_1^\\dagger) \\|_F = 0',
            traceTokens: [
              { tokenId: 'd41t2-l4-in', label: '{K₀, K₁}', latex: '\\{K_0,K_1\\}', role: 'input' },
              { tokenId: 'd41t2-l4-op', label: 'U = H Mixing', latex: 'F_j=\\sum_k H_{jk}K_k', role: 'operator' },
              { tokenId: 'd41t2-l4-out', label: 'Identical ρ₁', latex: '\\rho_1', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\sum_k K_k^\\dagger K_k = I_4,\\quad \\rho_1 = \\sum_k K_k\\rho_0 K_k^\\dagger = \\sum_j F_j\\rho_0 F_j^\\dagger,\\quad \\operatorname{spec}(\\rho_1) = \\{0.52, 0.48, 0, 0\\}'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, DensityMatrix, Kraus) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, DensityMatrix, Kraus

sv0 = Statevector([3/5, 0, 0, 4/5])
rho0 = DensityMatrix(sv0).data

# 2-qubit Kraus operators (gamma = 3/4 amplitude damping on qubit 1)
I2 = np.eye(2, dtype=complex)
E0 = np.array([[1.0, 0.0], [0.0, 0.5]], dtype=complex)
E1 = np.array([[0.0, np.sqrt(3)/2], [0.0, 0.0]], dtype=complex)
K0, K1 = np.kron(I2, E0), np.kron(I2, E1)

print("Completeness ||K0^dag K0 + K1^dag K1 - I||:", np.linalg.norm(K0.conj().T@K0 + K1.conj().T@K1 - np.eye(4)))

# Layer 1 & 2: Individual jump trajectories
b0 = K0 @ rho0 @ K0.conj().T
b1 = K1 @ rho0 @ K1.conj().T
print("p0 (no-jump):", round(np.trace(b0).real, 6), "p1 (jump):", round(np.trace(b1).real, 6))

# Layer 3: Full Kraus sum
rho1 = b0 + b1
print("rho1:\\n", np.round(rho1.real, 6))
print("Eigenvalues:", np.round(np.linalg.eigvalsh(rho1), 6))

# Layer 4: Hadamard unitary freedom
F0 = (K0 + K1) / np.sqrt(2)
F1 = (K0 - K1) / np.sqrt(2)
rho1_F = DensityMatrix(sv0).evolve(Kraus([F0, F1])).data
print("Max diff under Kraus unitary freedom:", np.max(np.abs(rho1 - rho1_F)))`,
        expectedOutput: `Completeness ||K0^dag K0 + K1^dag K1 - I||: 0.0
p0 (no-jump): 0.52 p1 (jump): 0.48
rho1:
 [[0.36 0.   0.   0.24]
  [0.   0.   0.   0.  ]
  [0.   0.   0.48 0.  ]
  [0.24 0.   0.   0.16]]
Eigenvalues: [0.   0.   0.48 0.52]
Max diff under Kraus unitary freedom: 1.1102230246251565e-16`
      },
      useCase: {
        title: 'Quantum Trajectory Simulation & Error Discretization',
        libraryMapping:
          'Qiskit qiskit.quantum_info.Kraus and PennyLane qml.QubitChannel simulate arbitrary hardware noise and evaluate Knill-Laflamme error-correction recoverability.',
        algorithmicRole:
          'Provides both the computational engine for noisy density-matrix evolution and the mathematical proof that discrete Pauli correction heals arbitrary continuous error superpositions.',
        classicalAnalogy:
          'Like representing a noisy communication channel by a weighted sum of discrete error masks, except complex amplitudes allow infinitely many equivalent unitary decompositions.'
      },
      recap: [
        'A linear map ℰ is CPTP if and only if it admits a Kraus operator-sum ℰ(ρ) = ∑_k E_k ρ E_k† with completeness ∑_k E_k† E_k = I.',
        'Each term E_k ρ E_k† represents a physical trajectory occurring with probability p_k = Tr(E_k† E_k ρ).',
        'Even observing "no jump" (K₀) updates the state’s relative amplitudes via quantum Bayesian conditioning.',
        'Kraus representations are unique only up to unitary/isometric mixing F_j = ∑_k U_{jk} E_k—the foundation of quantum error discretization.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.287,
        defaultPhi: 0.0,
        defaultRadius: 0.72,
        caption: 'Amplitude damping (γ = 3/4) shifting populations and reducing purity from 1.00 to 0.5008.'
      }
    },
    {
      id: 'd41-t3',
      dayNumber: 41,
      topicNumber: 3,
      title: 'Stinespring Dilation & Choi-Jamiołkowski Isomorphism',
      subtitle: 'Church of the Larger Hilbert Space U_SE & exact channel–state duality J(ℰ) ≥ 0',
      definition: {
        intuition:
          'Two twin theorems unify all of open quantum mechanics. Stinespring Dilation ("Church of the Larger Hilbert Space") proves that every noisy CPTP channel is secretly a pure unitary gate U_SE entangling the system with an unseen environment |0⟩_E that is later traced out. Meanwhile, the Choi-Jamiołkowski Isomorphism turns every quantum channel ℰ into a single 4×4 matrix J(ℰ) = (ℰ⊗ℐ)(|Φ⁺⟩⟨Φ⁺|)—so checking whether a channel is physical reduces to checking if one matrix has non-negative eigenvalues!',
        formalLatex:
          '\\mathcal{E}(\\rho_S) = \\operatorname{Tr}_E\\!\\left[U_{SE}\\bigl(\\rho_S \\otimes |0\\rangle\\langle 0|_E\\bigr)U_{SE}^\\dagger\\right], \\qquad J(\\mathcal{E}) = (\\mathcal{E}\\otimes\\mathcal{I}_d)(|\\Phi_d^+\\rangle\\langle\\Phi_d^+|)',
        keyTerms: [
          {
            term: 'Stinespring Dilation U_SE',
            traceId: 'd41t3-stinespring',
            description: 'Unitary operator on ℋ_S ⊗ ℋ_E reproducing ℰ(ρ_S) after partial trace over E, with Kraus blocks E_k = ⟨k|_E U_SE |0⟩_E.'
          },
          {
            term: 'Choi-Jamiołkowski Matrix J(ℰ)',
            traceId: 'd41t3-choi',
            description: 'Bipartite state obtained by sending half of maximally entangled |Φ⁺⟩ through ℰ.'
          },
          {
            term: 'Choi’s Theorem (CP ⇔ J ≥ 0)',
            traceId: 'd41t3-choithm',
            description: 'ℰ is completely positive iff J(ℰ) ≥ 0, trace-preserving iff Tr_S(J(ℰ)) = I_A/d, and Kraus rank equals rank(J(ℰ)).'
          },
          {
            term: 'Channel-State Duality Inversion',
            traceId: 'd41t3-duality',
            description: 'Recovers channel output directly from the Choi matrix: ℰ(ρ) = d·Tr_A[J(ℰ)(I_S ⊗ ρᵀ)].'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Stinespring dilation lets quantum algorithms simulate open-system channels on unitary quantum computers using ancilla qubits, while the Choi-Jamiołkowski isomorphism transforms channel optimization, tomography, and diamond-norm bounds into convex semidefinite programs (SDPs) over positive semidefinite matrices.',
        quantumDomains: [
          'Unitary Circuit Simulation of Noisy Channels',
          'Semidefinite Programming (SDP) in Quantum Information',
          'Diamond Norm & Process Fidelity Certification',
          'Complementary Channels & Quantum Capacity'
        ],
        coreIdentityLatex:
          'E_k = \\langle k|_E U_{SE} |0\\rangle_E, \\qquad \\mathcal{E}(\\rho) = d\\,\\operatorname{Tr}_A\\!\\bigl[J(\\mathcal{E})(I_S\\otimes \\rho^T)\\bigr]'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'J(\\mathcal{E}) = \\sum_{k} \\bigl(E_k\\otimes I_d\\bigr)|\\Phi_d^+\\rangle\\langle\\Phi_d^+|\\bigl(E_k^\\dagger\\otimes I_d\\bigr) = \\frac{1}{d}\\sum_{i,j} \\mathcal{E}(|i\\rangle\\langle j|)\\otimes |i\\rangle\\langle j|',
        steps: [
          {
            stepNumber: 1,
            title: 'Extract Kraus Operators from Stinespring Unitary U_SE',
            formulaLatex:
              '\\operatorname{Tr}_E\\!\\left[U_{SE}(\\rho_S\\otimes|0\\rangle\\langle 0|_E)U_{SE}^\\dagger\\right] = \\sum_k \\underbrace{\\langle k|_E U_{SE}|0\\rangle_E}_{E_k}\\,\\rho_S\\,\\underbrace{\\langle 0|_E U_{SE}^\\dagger|k\\rangle_E}_{E_k^\\dagger}',
            explanation:
              'Evaluating the partial trace in the environment basis {|k⟩_E} immediately yields the Kraus operator-sum with E_k = ⟨k|_E U_SE |0⟩_E.',
            traceIds: ['d41t3-stinespring']
          },
          {
            stepNumber: 2,
            title: 'Construct the Choi Matrix J(ℰ) via Half-Bell Probing',
            formulaLatex:
              'J(\\mathcal{E}) = \\frac{1}{2}\\sum_{i,j\\in\\{0,1\\}} \\mathcal{E}(|i\\rangle\\langle j|)\\otimes |i\\rangle\\langle j|',
            explanation:
              'Each 2×2 block (i,j) of the 4×4 Choi matrix stores the channel’s action on the matrix unit |i⟩⟨j|, completely encoding ℰ.',
            traceIds: ['d41t3-choi']
          },
          {
            stepNumber: 3,
            title: 'Certify CP, TP & Minimal Kraus Operators from Eigendecomposition of J(ℰ)',
            formulaLatex:
              'J(\\mathcal{E}) = \\sum_{k=1}^{r} \\lambda_k |v_k\\rangle\\langle v_k|, \\quad \\lambda_k \\ge 0 \\iff \\text{CP}, \\quad \\operatorname{Tr}_S(J) = \\frac{I_2}{2} \\iff \\text{TP}',
            explanation:
              'Unvectorizing each eigenvector √(2λ_k)|v_k⟩ recovers the minimal canonical orthogonal Kraus operators of ℰ!',
            traceIds: ['d41t3-choithm', 'd41t3-duality']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Stinespring Controlled-R_y Dilation & Choi-Jamiołkowski Certification of Phase Damping',
        scenarioDescription:
          'Model a single-qubit dephasing channel with coherence retention 3/5 (λ = 16/25 = 0.64) using the 2-qubit Stinespring unitary U_SE = |0⟩⟨0|⊗I + |1⟩⟨1|⊗R_y(θ) where cos(θ/2) = 3/5 and sin(θ/2) = 4/5. Execute 4 sequential 4×4 layers: (1) unitary system-environment entanglement U_SE|+⟩_S|0⟩_E, (2) partial trace Tr_E(ρ_SE) revealing coherence loss 0.5 → 0.3, (3) 4×4 Choi-Jamiołkowski matrix J(ℰ) construction, and (4) spectral CP/TP certification + duality inversion.',
        initialStateLatex:
          '|\\Psi_0\\rangle_{SE} = |+\\rangle_S\\otimes |0\\rangle_E = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd41t3-v1',
            symbol: 'θ',
            latex: '\\cos(\\theta/2) = \\frac{3}{5},\\; \\sin(\\theta/2) = \\frac{4}{5}',
            valueDisplay: 'Coherence retention 3/5 (dephasing λ = 16/25)',
            tag: 'User-Defined',
            explanation: 'Environment coupling angle inside controlled-R_y(θ) Stinespring unitary U_SE.'
          },
          {
            id: 'd41t3-v2',
            symbol: '|+⟩, |Φ⁺⟩',
            latex: '|+\\rangle = \\frac{|0\\rangle+|1\\rangle}{\\sqrt{2}},\\quad |\\Phi^+\\rangle = \\frac{|00\\rangle+|11\\rangle}{\\sqrt{2}}',
            valueDisplay: 'Probe states for Stinespring & Choi isomorphism',
            tag: 'Constant',
            explanation: 'Standard pure input state and maximally entangled Choi test state.'
          },
          {
            id: 'd41t3-v3',
            symbol: 'spec(J(ℰ))',
            latex: '\\operatorname{spec}(J(\\mathcal{E})) = \\left\\{\\frac{4}{5},\\; \\frac{1}{5},\\; 0,\\; 0\\right\\} \\ge 0',
            valueDisplay: '{0.8, 0.2, 0, 0} (CP certified, Kraus rank = 2)',
            tag: 'Formula-Defined',
            explanation: 'Exact Choi spectrum proving complete positivity and minimal Kraus rank 2.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Unitary Stinespring Entanglement U_SE |+⟩_S |0⟩_E',
            gateName: 'Controlled-R_y(2 arccos(3/5))',
            matrixLatex:
              'U_{SE} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & \\frac{3}{5} & -\\frac{4}{5} \\\\ 0 & 0 & \\frac{4}{5} & \\frac{3}{5} \\end{pmatrix}',
            fullFormulaLatex:
              '|\\Psi_1\\rangle_{SE} = U_{SE}(|+\\rangle_S\\otimes |0\\rangle_E) = \\frac{1}{\\sqrt{2}}|0\\rangle_S|0\\rangle_E + \\frac{1}{\\sqrt{2}}|1\\rangle_S\\!\\left(\\frac{3}{5}|0\\rangle_E + \\frac{4}{5}|1\\rangle_E\\right)',
            substitutionStepsLatex: [
              'E_0 = \\langle 0|_E U_{SE}|0\\rangle_E = \\begin{pmatrix} 1 & 0 \\\\ 0 & 3/5 \\end{pmatrix}, \\quad E_1 = \\langle 1|_E U_{SE}|0\\rangle_E = \\begin{pmatrix} 0 & 0 \\\\ 0 & 4/5 \\end{pmatrix}',
              '|\\Psi_1\\rangle_{SE} = \\frac{1}{\\sqrt{2}}\\left(1,\\; 0,\\; \\frac{3}{5},\\; \\frac{4}{5}\\right)^T'
            ],
            arithmeticBreakdown: [
              'When system is |0⟩_S, environment remains |0⟩_E; when system is |1⟩_S, environment rotates to (3/5)|0⟩_E + (4/5)|1⟩_E.',
              'The overlap between the two environment states ⟨0_E|e_1⟩ = 3/5 directly sets the surviving system coherence!'
            ],
            outputStateLatex:
              '|\\Psi_1\\rangle_{SE} = \\frac{1}{5\\sqrt{2}}\\begin{pmatrix} 5 \\\\ 0 \\\\ 3 \\\\ 4 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\frac{25 + 0 + 9 + 16}{50} = \\frac{50}{50} = 1',
            traceTokens: [
              { tokenId: 'd41t3-l1-in', label: '|+⟩_S|0⟩_E', latex: '|+\\rangle_S|0\\rangle_E', role: 'input' },
              { tokenId: 'd41t3-l1-op', label: 'U_SE', latex: 'U_{SE}', role: 'operator' },
              { tokenId: 'd41t3-l1-out', label: '|Ψ₁⟩_SE', latex: '|\\Psi_1\\rangle_{SE}', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Partial Trace Over Environment ρ_S = Tr_E(|Ψ₁⟩⟨Ψ₁|)',
            gateName: 'Partial Trace Tr_E',
            matrixLatex:
              '\\rho_{SE} = \\frac{1}{50}\\begin{pmatrix} 25 & 0 & 15 & 20 \\\\ 0 & 0 & 0 & 0 \\\\ 15 & 0 & 9 & 12 \\\\ 20 & 0 & 12 & 16 \\end{pmatrix} \\xrightarrow{\\operatorname{Tr}_E} \\rho_S = \\begin{pmatrix} \\frac{1}{2} & \\frac{3}{10} \\\\ \\frac{3}{10} & \\frac{1}{2} \\end{pmatrix}',
            fullFormulaLatex:
              '(\\rho_S)_{ij} = \\sum_{k\\in\\{0,1\\}} \\langle i,k|\\rho_{SE}|j,k\\rangle',
            substitutionStepsLatex: [
              '(\\rho_S)_{00} = \\frac{25 + 0}{50} = \\frac{1}{2}, \\qquad (\\rho_S)_{01} = \\frac{15 + 0}{50} = \\frac{3}{10}',
              '(\\rho_S)_{10} = \\frac{15 + 0}{50} = \\frac{3}{10}, \\qquad (\\rho_S)_{11} = \\frac{9 + 16}{50} = \\frac{25}{50} = \\frac{1}{2}'
            ],
            arithmeticBreakdown: [
              'Off-diagonal coherence dropped from 1/2 = 0.50 to 3/10 = 0.30 (exact factor 3/5) while populations stayed 1/2, 1/2.',
              'Cross-check with Kraus sum: E₀|+⟩⟨+|E₀† + E₁|+⟩⟨+|E₁† gives the exact same matrix [[0.5, 0.3], [0.3, 0.5]].'
            ],
            outputStateLatex:
              '\\rho_S = \\begin{pmatrix} 0.5 & 0.3 \\\\ 0.3 & 0.5 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_S) = 0.5 + 0.5 = 1.0, \\quad \\operatorname{Tr}(\\rho_S^2) = 0.25 + 0.09 + 0.09 + 0.25 = 0.68',
            traceTokens: [
              { tokenId: 'd41t3-l2-in', label: 'ρ_SE', latex: '\\rho_{SE}', role: 'input' },
              { tokenId: 'd41t3-l2-op', label: 'Tr_E', latex: '\\operatorname{Tr}_E', role: 'operator' },
              { tokenId: 'd41t3-l2-out', label: 'ρ_S (coh=0.3)', latex: '\\rho_S', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Construct the 4×4 Choi-Jamiołkowski Matrix J(ℰ)',
            gateName: '(ℰ ⊗ ℐ₂)(|Φ⁺⟩⟨Φ⁺|)',
            matrixLatex:
              'J(\\mathcal{E}) = \\sum_{k=0}^{1} (E_k\\otimes I_2)|\\Phi^+\\rangle\\langle\\Phi^+|(E_k^\\dagger\\otimes I_2) = \\begin{pmatrix} \\frac{1}{2} & 0 & 0 & \\frac{3}{10} \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ \\frac{3}{10} & 0 & 0 & \\frac{1}{2} \\end{pmatrix}',
            fullFormulaLatex:
              'J(\\mathcal{E}) = (E_0\\otimes I_2)|\\Phi^+\\rangle\\langle\\Phi^+|(E_0^\\dagger\\otimes I_2) + (E_1\\otimes I_2)|\\Phi^+\\rangle\\langle\\Phi^+|(E_1^\\dagger\\otimes I_2)',
            substitutionStepsLatex: [
              '(E_0\\otimes I_2)|\\Phi^+\\rangle = \\frac{1}{\\sqrt{2}}(1, 0, 0, 3/5)^T, \\qquad (E_1\\otimes I_2)|\\Phi^+\\rangle = \\frac{1}{\\sqrt{2}}(0, 0, 0, 4/5)^T',
              'J_{00} = \\frac{1}{2},\\quad J_{03} = J_{30} = \\frac{1}{2}\\cdot\\frac{3}{5} = \\frac{3}{10},\\quad J_{33} = \\frac{1}{2}\\left(\\frac{9}{25} + \\frac{16}{25}\\right) = \\frac{1}{2}'
            ],
            arithmeticBreakdown: [
              'Every 2×2 block of J(ℰ) stores ℰ(|i⟩⟨j|)/2 cleanly inside a single 4×4 Hermitian matrix.',
              'Notice J(ℰ) has trace 1/2 + 1/2 = 1 (a valid 2-qubit Choi state!).'
            ],
            outputStateLatex:
              'J(\\mathcal{E}) = \\begin{pmatrix} 0.5 & 0 & 0 & 0.3 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0.3 & 0 & 0 & 0.5 \\end{pmatrix}',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(J(\\mathcal{E})) = 0.5 + 0.5 = 1.0',
            traceTokens: [
              { tokenId: 'd41t3-l3-in', label: '|Φ⁺⟩⟨Φ⁺|', latex: '|\\Phi^+\\rangle\\langle\\Phi^+|', role: 'input' },
              { tokenId: 'd41t3-l3-op', label: 'ℰ⊗ℐ₂', latex: '\\mathcal{E}\\otimes\\mathcal{I}_2', role: 'operator' },
              { tokenId: 'd41t3-l3-out', label: 'J(ℰ)', latex: 'J(\\mathcal{E})', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Choi Spectral Certification (CP, TP, Rank) & Duality Recovery',
            gateName: 'Eigen-Analysis & 2·Tr_A[J(I⊗ρᵀ)]',
            matrixLatex:
              '\\operatorname{Tr}_S(J(\\mathcal{E})) = \\begin{pmatrix} 0.5 & 0 \\\\ 0 & 0.5 \\end{pmatrix} = \\frac{I_2}{2}, \\qquad \\operatorname{spec}(J(\\mathcal{E})) = \\{0.8,\\; 0.2,\\; 0,\\; 0\\}',
            fullFormulaLatex:
              '\\det\\begin{pmatrix} 0.5-\\lambda & 0.3 \\\\ 0.3 & 0.5-\\lambda \\end{pmatrix} = 0 \\implies \\lambda = 0.5 \\pm 0.3 \\in \\{0.8, 0.2\\}',
            substitutionStepsLatex: [
              '\\lambda_1 = 0.5 + 0.3 = 0.8 > 0,\\; \\lambda_2 = 0.5 - 0.3 = 0.2 > 0,\\; \\lambda_3 = \\lambda_4 = 0 \\implies J(\\mathcal{E}) \\ge 0\\text{ (CP!)}',
              '\\operatorname{Tr}_S(J) = \\langle 0|_S J |0\\rangle_S + \\langle 1|_S J |1\\rangle_S = \\operatorname{diag}(0.5, 0) + \\operatorname{diag}(0, 0.5) = \\frac{1}{2}I_2\\text{ (TP!)}',
              '\\mathcal{E}(|+\\rangle\\langle +|) = 2\\operatorname{Tr}_A\\!\\bigl[J(\\mathcal{E})(I_2\\otimes |+\\rangle\\langle +|^T)\\bigr] = \\begin{pmatrix} 0.5 & 0.3 \\\\ 0.3 & 0.5 \\end{pmatrix}'
            ],
            arithmeticBreakdown: [
              'All 4 eigenvalues {0.8, 0.2, 0, 0} are non-negative ⇒ Complete Positivity certified!',
              'Number of positive eigenvalues = 2 ⇒ Minimal Kraus rank is 2 (canonical Pauli Kraus weights: 0.8·I and 0.2·Z!).',
              'Notice J(ℰ) = 0.8|Φ⁺⟩⟨Φ⁺| + 0.2|Φ⁻⟩⟨Φ⁻|, immediately proving this amplitude-like Stinespring phase-damping dilation is IDENTICAL to a 20% Pauli-Z dephasing channel!'
            ],
            outputStateLatex:
              '\\mathcal{E}(\\rho) = 0.8\\,\\rho + 0.2\\,Z\\rho Z, \\qquad \\text{Kraus rank} = 2',
            probabilityVerificationLatex:
              '0.8 + 0.2 + 0 + 0 = 1.0, \\qquad 0.8 - 0.2 = 0.6 = \\frac{3}{5}\\text{ (exact coherence factor!)}',
            traceTokens: [
              { tokenId: 'd41t3-l4-in', label: 'J(ℰ)', latex: 'J(\\mathcal{E})', role: 'input' },
              { tokenId: 'd41t3-l4-op', label: 'Choi Eigendecomp', latex: '\\operatorname{spec}(J)', role: 'operator' },
              { tokenId: 'd41t3-l4-out', label: '0.8 I + 0.2 Z', latex: '0.8\\rho + 0.2Z\\rho Z', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'U_{SE} = \\text{CR}_y(2\\arccos(3/5)) \\iff J(\\mathcal{E}) = 0.8|\\Phi^+\\rangle\\langle\\Phi^+| + 0.2|\\Phi^-\\rangle\\langle\\Phi^-| \\iff \\mathcal{E}(\\rho) = 0.8\\rho + 0.2 Z\\rho Z'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, DensityMatrix, Operator, partial_trace, Choi, Kraus) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, DensityMatrix, Operator, partial_trace, Choi, Kraus

# Layer 1: Stinespring unitary U_SE = |0><0| x I + |1><1| x Ry(theta), cos(theta/2)=3/5
U_SE = np.array([
    [1, 0,   0,    0],
    [0, 1,   0,    0],
    [0, 0, 3/5, -4/5],
    [0, 0, 4/5,  3/5]
], dtype=complex)

# Evolve |+>_S |0>_E
sv_SE = Statevector([1/np.sqrt(2), 0, 1/np.sqrt(2), 0]).evolve(Operator(U_SE))
print("Layer 1 |Psi_1>_SE:", np.round(sv_SE.data, 6))

# Layer 2: Partial trace over environment qubit (Qiskit qubit 0 is rightmost / E)
rho_S = partial_trace(DensityMatrix(sv_SE), [0])
print("Layer 2 rho_S:\\n", np.round(rho_S.data.real, 6))

# Layer 3: Normalized Choi-Jamiolkowski state J(E) = (E x I)(|Phi+><Phi+|)
E0 = np.diag([1.0, 3/5])
E1 = np.diag([0.0, 4/5])
I2 = np.eye(2, dtype=complex)
phi_plus = Statevector([1/np.sqrt(2), 0, 0, 1/np.sqrt(2)])
rho_phi = DensityMatrix(phi_plus).data
J = np.kron(E0, I2) @ rho_phi @ np.kron(E0, I2).conj().T + np.kron(E1, I2) @ rho_phi @ np.kron(E1, I2).conj().T
print("Layer 3 Choi state J(E):\\n", np.round(J.real, 6))

# Layer 4: Spectral certification & equivalence to 0.8 I + 0.2 Z
eigs = np.linalg.eigvalsh(J)
print("Layer 4 Choi eigenvalues:", np.round(eigs, 6))
print("Qiskit Choi is_cp/is_tp:", Choi(Kraus([E0, E1])).is_cp(), Choi(Kraus([E0, E1])).is_tp())`,
        expectedOutput: `Layer 1 |Psi_1>_SE: [0.707107+0.j 0.      +0.j 0.424264+0.j 0.565685+0.j]
Layer 2 rho_S:
 [[0.5 0.3]
  [0.3 0.5]]
Layer 3 Choi state J(E):
 [[0.5 0.  0.  0.3]
  [0.  0.  0.  0. ]
  [0.  0.  0.  0. ]
  [0.3 0.  0.  0.5]]
Layer 4 Choi eigenvalues: [0.  0.  0.2 0.8]
Qiskit Choi is_cp/is_tp: True True`
      },
      useCase: {
        title: 'Quantum Process Tomography & Channel Optimization (SDP)',
        libraryMapping:
          'Qiskit qiskit.quantum_info.Choi / Stinespring and cvxpy Semidefinite Programs certify CP/TP constraints and compute exact channel diamond distances.',
        algorithmicRole:
          'Unifies unitary circuit synthesis (Stinespring), Kraus operator extraction, and convex optimization (Choi) into one seamless mathematical framework.',
        classicalAnalogy:
          'Similar to characterizing an entire linear filter by its single impulse response—here the maximally entangled state |Φ⁺⟩ acts as a quantum delta impulse capturing every matrix element at once.'
      },
      recap: [
        'Stinespring dilation proves every CPTP channel is a unitary gate U_SE on System + Environment followed by partial trace Tr_E.',
        'Kraus operators appear directly as environment blocks E_k = ⟨k|_E U_SE |0⟩_E.',
        'The Choi-Jamiołkowski matrix J(ℰ) = (ℰ⊗ℐ_d)(|Φ⁺⟩⟨Φ⁺|) establishes a 1-to-1 bijection between channels and bipartite operators.',
        'ℰ is CP iff J(ℰ) ≥ 0, TP iff Tr_S(J(ℰ)) = I/d, and its minimal Kraus rank equals the rank of J(ℰ).'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 1.5708,
        defaultPhi: 0.0,
        defaultRadius: 0.6,
        caption: 'System Bloch vector shrinking from radius 1.0 to 0.60 along X after tracing out the Stinespring environment qubit.'
      }
    },
    {
      id: 'd41-t4',
      dayNumber: 41,
      topicNumber: 4,
      title: 'Canonical Noise Channels (Depolarizing, Dephasing & Amplitude Damping)',
      subtitle: 'Bloch-ball geometry of T₁ energy relaxation, T₂ pure dephasing & isotropic white noise',
      definition: {
        intuition:
          'Physical noise in superconducting, trapped-ion, and photonic qubits reduces to three fundamental geometric deformations of the Bloch sphere: Depolarizing noise shrinks the entire sphere uniformly toward the center (maximally mixed state I/2); Dephasing (T₂) squashes the equatorial x–y disk toward the z-axis without changing energies; and Amplitude Damping (T₁) is non-unital, pulling the entire Bloch ball asymmetrically upward toward the ground-state north pole |0⟩.',
        formalLatex:
          '\\mathcal{D}_p(\\rho) = (1-p)\\rho + p\\frac{I}{d}, \\quad \\mathcal{Z}_q(\\rho) = (1-q)\\rho + qZ\\rho Z, \\quad \\mathcal{A}_\\gamma(\\rho) = E_0\\rho E_0^\\dagger + E_1\\rho E_1^\\dagger',
        keyTerms: [
          {
            term: 'Depolarizing Channel 𝒟_p',
            traceId: 'd41t4-depol',
            description: 'Isotropic white noise contracting the Bloch vector r ↦ (1−p)r uniformly in all directions.'
          },
          {
            term: 'Dephasing / Phase Damping 𝒵_q (T₂)',
            traceId: 'd41t4-deph',
            description: 'Destroys relative phase coherence (r_x, r_y) ↦ (1−2q)(r_x, r_y) while leaving |0⟩,|1⟩ populations invariant.'
          },
          {
            term: 'Amplitude Damping 𝒜_γ (T₁)',
            traceId: 'd41t4-amp',
            description: 'Non-unital spontaneous energy decay |1⟩ → |0⟩ shifting r_z ↦ (1−γ)r_z + γ and shrinking r_x, r_y by √(1−γ).'
          },
          {
            term: 'Unital vs. Non-Unital Channels',
            traceId: 'd41t4-unital',
            description: 'Unital channels satisfy ℰ(I) = I (depolarizing, dephasing); amplitude damping is non-unital (𝒜_γ(I/2) ≠ I/2) and can actually increase purity toward |0⟩!'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'Every real hardware backend reports T₁ (thermal relaxation time), T₂ (dephasing time, constrained by T₂ ≤ 2T₁), and gate depolarizing error rates. Composing these three canonical channels yields accurate noisy circuit models for error mitigation (ZNE, PEC) and fault-tolerant surface-code threshold estimates.',
        quantumDomains: [
          'Superconducting & Trapped-Ion Hardware Noise Calibration',
          'T₁ / T₂ Relaxation & Ramsey / Hahn-Echo Spectroscopy',
          'Zero-Noise Extrapolation (ZNE) & Probabilistic Error Cancellation',
          'Fault-Tolerance Threshold Simulations'
        ],
        coreIdentityLatex:
          '\\vec{r}\'_{\\mathcal{A}_\\gamma} = \\begin{pmatrix} \\sqrt{1-\\gamma}\\,r_x \\\\ \\sqrt{1-\\gamma}\\,r_y \\\\ (1-\\gamma)r_z + \\gamma \\end{pmatrix}, \\qquad \\frac{1}{T_2} = \\frac{1}{2T_1} + \\frac{1}{T_\\phi} \\implies T_2 \\le 2T_1'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\rho_{\\text{noisy}} = \\mathcal{D}_p^{(2)} \\circ (\\mathcal{A}_\\gamma\\otimes\\mathcal{I}) \\circ (\\mathcal{Z}_q\\otimes\\mathcal{I})(\\rho_0), \\qquad F = \\langle\\Phi^+|\\rho_{\\text{noisy}}|\\Phi^+\\rangle',
        steps: [
          {
            stepNumber: 1,
            title: 'Dephasing Action on Density Matrix Elements',
            formulaLatex:
              '\\mathcal{Z}_q\\begin{pmatrix}\\rho_{00} & \\rho_{01} \\\\ \\rho_{10} & \\rho_{11}\\end{pmatrix} = \\begin{pmatrix}\\rho_{00} & (1-2q)\\rho_{01} \\\\ (1-2q)\\rho_{10} & \\rho_{11}\\end{pmatrix}',
            explanation:
              'Diagonals stay untouched; off-diagonal coherences decay by factor (1−2q) = e^(−t/T_φ).',
            traceIds: ['d41t4-deph']
          },
          {
            stepNumber: 2,
            title: 'Amplitude Damping Action (T₁ Energy Relaxation)',
            formulaLatex:
              '\\mathcal{A}_\\gamma\\begin{pmatrix}\\rho_{00} & \\rho_{01} \\\\ \\rho_{10} & \\rho_{11}\\end{pmatrix} = \\begin{pmatrix}\\rho_{00} + \\gamma\\rho_{11} & \\sqrt{1-\\gamma}\\,\\rho_{01} \\\\ \\sqrt{1-\\gamma}\\,\\rho_{10} & (1-\\gamma)\\rho_{11}\\end{pmatrix}',
            explanation:
              'Population γρ₁₁ transfers from |1⟩ down to |0⟩, while coherences decay at half the rate (√(1−γ) = e^(−t/(2T₁))), explaining why T₂ ≤ 2T₁!',
            traceIds: ['d41t4-amp', 'd41t4-unital']
          },
          {
            stepNumber: 3,
            title: 'Multi-Qubit Depolarizing Noise & Bell Fidelity Decay',
            formulaLatex:
              '\\mathcal{D}_p^{(2)}(\\rho) = (1-p)\\rho + p\\frac{I_4}{4} \\implies F_{\\text{out}} = (1-p)F_{\\text{in}} + \\frac{p}{4}',
            explanation:
              'With probability p, the 2-qubit state is replaced by the maximally mixed state I₄/4 (fidelity 1/4 with any pure target state).',
            traceIds: ['d41t4-depol']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Realistic 2-Qubit Hardware Noise Pipeline (Bell Prep → Dephasing → Amplitude Damping → Depolarizing)',
        scenarioDescription:
          'Simulate a realistic noisy superconducting Bell-pair experiment across 4 sequential 4×4 matrix layers: (1) ideal Bell preparation ρ₁ = |Φ⁺⟩⟨Φ⁺|, (2) local T₂ dephasing q = 1/5 on qubit 0, (3) local T₁ amplitude damping γ = 3/4 on qubit 0, and (4) 2-qubit gate depolarizing noise p = 1/5. Track exact density matrix entries, Bell fidelity F = ⟨Φ⁺|ρ|Φ⁺⟩, and purity Tr(ρ²) at every layer.',
        initialStateLatex:
          '|\\psi_0\\rangle = |00\\rangle = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\\\ 0 \\end{pmatrix}',
        taggedValues: [
          {
            id: 'd41t4-v1',
            symbol: 'q, γ, p',
            latex: 'q = \\frac{1}{5},\\; \\gamma = \\frac{3}{4},\\; p = \\frac{1}{5}',
            valueDisplay: 'Dephasing 20%, T₁ decay 75%, 2Q depolarizing 20%',
            tag: 'User-Defined',
            explanation: 'Noise parameters modeling sequential T₂, T₁, and 2-qubit gate depolarization.'
          },
          {
            id: 'd41t4-v2',
            symbol: 'I₄/4, Z',
            latex: '\\frac{I_4}{4} = \\operatorname{diag}(0.25,0.25,0.25,0.25)',
            valueDisplay: 'Maximally mixed 2-qubit state',
            tag: 'Constant',
            explanation: 'Fixed point of 2-qubit depolarizing noise with baseline Bell fidelity 0.25.'
          },
          {
            id: 'd41t4-v3',
            symbol: 'F₁ → F₄',
            latex: 'F_1 = 1.00 \\to F_2 = 0.80 \\to F_3 = 0.4625 \\to F_4 = 0.42',
            valueDisplay: 'Final Bell fidelity 42%, Purity 0.3788',
            tag: 'Formula-Defined',
            explanation: 'Exact fidelity degradation tracked through all three canonical noise channels.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Ideal Entangled Bell State Preparation ρ₁ = |Φ⁺⟩⟨Φ⁺|',
            gateName: 'CNOT(H ⊗ I)',
            matrixLatex:
              '\\rho_1 = |\\Phi^+\\rangle\\langle\\Phi^+| = \\begin{pmatrix} 0.5 & 0 & 0 & 0.5 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0.5 & 0 & 0 & 0.5 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\Phi^+\\rangle = \\text{CNOT}(H\\otimes I)|00\\rangle, \\qquad F_1 = \\langle\\Phi^+|\\rho_1|\\Phi^+\\rangle = 1',
            substitutionStepsLatex: [
              'F_1 = \\frac{1}{2}(\\rho_{00} + \\rho_{03} + \\rho_{30} + \\rho_{33}) = \\frac{1}{2}(0.5 + 0.5 + 0.5 + 0.5) = 1.00'
            ],
            arithmeticBreakdown: [
              'Starts at ideal Bell fidelity F₁ = 1.00 and purity Tr(ρ₁²) = 1.00.'
            ],
            outputStateLatex:
              '\\rho_1 = \\begin{pmatrix} 0.5&0&0&0.5 \\\\ 0&0&0&0 \\\\ 0&0&0&0 \\\\ 0.5&0&0&0.5 \\end{pmatrix}, \\quad F_1 = 1.00',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_1) = 1.00, \\quad F_1 = 1.00',
            traceTokens: [
              { tokenId: 'd41t4-l1-in', label: '|00⟩', latex: '|00\\rangle', role: 'input' },
              { tokenId: 'd41t4-l1-op', label: 'Bell Prep', latex: '\\text{CNOT}(H\\otimes I)', role: 'operator' },
              { tokenId: 'd41t4-l1-out', label: 'F₁ = 1.00', latex: 'F_1=1.00', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Local T₂ Dephasing Channel (𝒵_{1/5} ⊗ ℐ) on Qubit 0',
            gateName: 'Dephasing q = 1/5 on q₀',
            matrixLatex:
              '\\rho_2 = \\frac{4}{5}\\rho_1 + \\frac{1}{5}(Z\\otimes I)\\rho_1(Z\\otimes I) = \\begin{pmatrix} 0.5 & 0 & 0 & 0.3 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0.3 & 0 & 0 & 0.5 \\end{pmatrix}',
            fullFormulaLatex:
              '\\rho_2 = (1-q)\\rho_1 + q(Z\\otimes I)\\rho_1(Z\\otimes I), \\quad 1-2q = \\frac{3}{5}',
            substitutionStepsLatex: [
              '\\rho_{03}^{(2)} = \\rho_{30}^{(2)} = \\left(1 - \\frac{2}{5}\\right)(0.5) = 0.6 \\times 0.5 = 0.3',
              'F_2 = \\frac{1}{2}(0.5 + 0.3 + 0.3 + 0.5) = \\frac{1.6}{2} = 0.80'
            ],
            arithmeticBreakdown: [
              'Diagonals (0.5, 0, 0, 0.5) are completely unchanged by dephasing.',
              'Coherence drops 0.5 → 0.3, reducing Bell fidelity from 1.00 to 0.80 (still well above the 0.50 entanglement threshold!).'
            ],
            outputStateLatex:
              '\\rho_2 = \\begin{pmatrix} 0.5&0&0&0.3 \\\\ 0&0&0&0 \\\\ 0&0&0&0 \\\\ 0.3&0&0&0.5 \\end{pmatrix}, \\quad F_2 = 0.80',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_2) = 0.5 + 0.5 = 1.00, \\quad F_2 = 0.80',
            traceTokens: [
              { tokenId: 'd41t4-l2-in', label: 'ρ₁', latex: '\\rho_1', role: 'input' },
              { tokenId: 'd41t4-l2-op', label: '𝒵_{1/5}⊗ℐ', latex: '\\mathcal{Z}_{1/5}\\otimes\\mathcal{I}', role: 'operator' },
              { tokenId: 'd41t4-l2-out', label: 'F₂ = 0.80', latex: 'F_2=0.80', role: 'output' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Local T₁ Amplitude Damping (𝒜_{3/4} ⊗ ℐ) on Qubit 0',
            gateName: 'Amplitude Damping γ = 3/4 on q₀',
            matrixLatex:
              '\\rho_3 = (E_0\\otimes I)\\rho_2(E_0^\\dagger\\otimes I) + (E_1\\otimes I)\\rho_2(E_1^\\dagger\\otimes I) = \\begin{pmatrix} 0.5 & 0 & 0 & 0.15 \\\\ 0 & 0.375 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0.15 & 0 & 0 & 0.125 \\end{pmatrix}',
            fullFormulaLatex:
              'E_0 = \\begin{pmatrix}1&0\\\\0&1/2\\end{pmatrix},\\; E_1 = \\begin{pmatrix}0&\\sqrt{3}/2\\\\0&0\\end{pmatrix} \\implies \\rho_3 = \\sum_{k=0}^{1} (E_k\\otimes I)\\rho_2(E_k^\\dagger\\otimes I)',
            substitutionStepsLatex: [
              '\\rho_{33}^{(3)} = (1-\\gamma)\\rho_{33}^{(2)} = \\frac{1}{4}(0.5) = 0.125,\\qquad \\rho_{11}^{(3)} = \\gamma\\rho_{33}^{(2)} = \\frac{3}{4}(0.5) = 0.375',
              '\\rho_{03}^{(3)} = \\sqrt{1-\\gamma}\\,\\rho_{03}^{(2)} = \\frac{1}{2}(0.3) = 0.15',
              'F_3 = \\frac{1}{2}(0.5 + 0.15 + 0.15 + 0.125) = \\frac{0.925}{2} = 0.4625'
            ],
            arithmeticBreakdown: [
              'When q₀ decays |1⟩ → |0⟩ while q₁ is in |1⟩, population transfers asymmetrically from |11⟩ (0.5 → 0.125) into |01⟩ (0 → 0.375)!',
              'Notice |10⟩ remains 0 because q₀ can only relax downward (non-unital physics!).',
              'Coherence halves again from 0.30 → 0.15; Bell fidelity drops to 0.4625.'
            ],
            outputStateLatex:
              '\\rho_3 = \\begin{pmatrix} 0.5 & 0 & 0 & 0.15 \\\\ 0 & 0.375 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0.15 & 0 & 0 & 0.125 \\end{pmatrix}, \\quad F_3 = 0.4625',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_3) = 0.5 + 0.375 + 0 + 0.125 = 1.00, \\quad F_3 = 0.4625',
            traceTokens: [
              { tokenId: 'd41t4-l3-in', label: 'ρ₂', latex: '\\rho_2', role: 'input' },
              { tokenId: 'd41t4-l3-op', label: '𝒜_{3/4}⊗ℐ', latex: '\\mathcal{A}_{3/4}\\otimes\\mathcal{I}', role: 'operator' },
              { tokenId: 'd41t4-l3-out', label: 'F₃ = 0.4625', latex: 'F_3=0.4625', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Global 2-Qubit Depolarizing Noise 𝒟_{1/5}^{(2)}(ρ₃)',
            gateName: '2-Qubit Depolarizing p = 1/5',
            matrixLatex:
              '\\rho_4 = \\frac{4}{5}\\rho_3 + \\frac{1}{5}\\frac{I_4}{4} = \\begin{pmatrix} 0.45 & 0 & 0 & 0.12 \\\\ 0 & 0.35 & 0 & 0 \\\\ 0 & 0 & 0.05 & 0 \\\\ 0.12 & 0 & 0 & 0.15 \\end{pmatrix}',
            fullFormulaLatex:
              '\\rho_4 = (1-p)\\rho_3 + p\\frac{I_4}{4}, \\qquad p = \\frac{1}{5}',
            substitutionStepsLatex: [
              '\\rho_{00}^{(4)} = 0.8(0.5)+0.05 = 0.45,\\quad \\rho_{11}^{(4)} = 0.8(0.375)+0.05 = 0.35',
              '\\rho_{22}^{(4)} = 0.8(0)+0.05 = 0.05,\\quad \\rho_{33}^{(4)} = 0.8(0.125)+0.05 = 0.15,\\quad \\rho_{03}^{(4)} = 0.8(0.15) = 0.12',
              'F_4 = \\frac{1}{2}(0.45 + 0.12 + 0.12 + 0.15) = \\frac{0.84}{2} = 0.42 = 0.8(0.4625) + 0.2(0.25)'
            ],
            arithmeticBreakdown: [
              'Depolarizing injects uniform floor +0.05 on all 4 diagonal states (even populating |10⟩ to 0.05) and scales coherence by 0.8 (0.15 → 0.12).',
              'Final Bell fidelity F₄ = 0.42 exactly matches the affine formula (1−p)F₃ + p/4 = 0.37 + 0.05 = 0.42.',
              'Final purity Tr(ρ₄²) = 0.45² + 0.35² + 0.05² + 0.15² + 2(0.12²) = 0.3788 (compared to 0.25 for maximally mixed I₄/4).'
            ],
            outputStateLatex:
              '\\rho_4 = \\begin{pmatrix} 0.45 & 0 & 0 & 0.12 \\\\ 0 & 0.35 & 0 & 0 \\\\ 0 & 0 & 0.05 & 0 \\\\ 0.12 & 0 & 0 & 0.15 \\end{pmatrix}, \\quad F_4 = 0.42',
            probabilityVerificationLatex:
              '\\operatorname{Tr}(\\rho_4) = 0.45 + 0.35 + 0.05 + 0.15 = 1.00, \\quad \\operatorname{Tr}(\\rho_4^2) = 0.3788',
            traceTokens: [
              { tokenId: 'd41t4-l4-in', label: 'ρ₃', latex: '\\rho_3', role: 'input' },
              { tokenId: 'd41t4-l4-op', label: '𝒟_{1/5}^{(2)}', latex: '\\mathcal{D}_{1/5}^{(2)}', role: 'operator' },
              { tokenId: 'd41t4-l4-out', label: 'F₄ = 0.42', latex: 'F_4=0.42', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'F: 1.00 \\xrightarrow{\\mathcal{Z}_{0.2}} 0.80 \\xrightarrow{\\mathcal{A}_{0.75}} 0.4625 \\xrightarrow{\\mathcal{D}_{0.2}} 0.42, \\quad \\operatorname{Tr}(\\rho_4^2) = 0.3788'
      },
      pythonImplementation: {
        library: 'Qiskit (Statevector, DensityMatrix, Operator) + NumPy',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, DensityMatrix, Operator

H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
I2 = np.eye(2, dtype=complex)
Z = np.array([[1, 0], [0, -1]], dtype=complex)
CNOT = np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]], dtype=complex)

# Layer 1: Bell state |Phi+>
sv_bell = Statevector([1, 0, 0, 0]).evolve(Operator(CNOT @ np.kron(H, I2)))
phi = sv_bell.data
rho1 = DensityMatrix(sv_bell).data

def bell_fidelity(rho):
    return float(np.real(np.vdot(phi, rho @ phi)))

# Layer 2: Dephasing q = 1/5 on qubit 0
ZI = np.kron(Z, I2)
rho2 = 0.8 * rho1 + 0.2 * (ZI @ rho1 @ ZI)

# Layer 3: Amplitude damping gamma = 3/4 on qubit 0
E0 = np.diag([1.0, 0.5])
E1 = np.array([[0.0, np.sqrt(3)/2], [0.0, 0.0]])
K0, K1 = np.kron(E0, I2), np.kron(E1, I2)
rho3 = K0 @ rho2 @ K0.conj().T + K1 @ rho2 @ K1.conj().T

# Layer 4: 2-qubit depolarizing p = 1/5
rho4 = 0.8 * rho3 + 0.2 * (np.eye(4) / 4.0)

for idx, r in enumerate([rho1, rho2, rho3, rho4], 1):
    print(f"Layer {idx} -> Fidelity: {bell_fidelity(r):.4f}, Purity: {np.trace(r@r).real:.4f}")
print("Final rho4:\\n", np.round(rho4.real, 6))`,
        expectedOutput: `Layer 1 -> Fidelity: 1.0000, Purity: 1.0000
Layer 2 -> Fidelity: 0.8000, Purity: 0.6800
Layer 3 -> Fidelity: 0.4625, Purity: 0.4512
Layer 4 -> Fidelity: 0.4200, Purity: 0.3788
Final rho4:
 [[0.45 0.   0.   0.12]
  [0.   0.35 0.   0.  ]
  [0.   0.   0.05 0.  ]
  [0.12 0.   0.   0.15]]`
      },
      useCase: {
        title: 'Realistic Noisy Backend Simulation & Error Mitigation',
        libraryMapping:
          'Qiskit Aer NoiseModel (depolarizing_error, phase_damping_error, thermal_relaxation_error) and PennyLane qml.AmplitudeDamping / qml.DepolarizingChannel.',
        algorithmicRole:
          'Models real superconducting and trapped-ion gate decoherence to predict algorithmic circuit fidelity and benchmark error-mitigation strategies.',
        classicalAnalogy:
          'Like modeling a noisy analog radio link by combining additive white Gaussian noise (depolarizing), phase jitter (dephasing), and signal attenuation toward zero volts (amplitude damping).'
      },
      recap: [
        'Depolarizing noise isotropically shrinks the Bloch sphere toward the maximally mixed center I/2.',
        'Dephasing (T₂) destroys off-diagonal coherences by (1−2q) while leaving computational basis populations unchanged.',
        'Amplitude damping (T₁) is non-unital: it transfers population from |1⟩ → |0⟩ at rate γ while damping coherences at √(1−γ), giving T₂ ≤ 2T₁.',
        'Composing canonical noise channels tracks real Bell fidelity decay from 1.00 down through dephasing, T₁ relaxation, and 2-qubit depolarization.'
      ],
      visualizationConfig: {
        mode: 'bloch-complex',
        defaultTheta: 0.6435,
        defaultPhi: 0.0,
        defaultRadius: 0.615,
        caption: 'Non-unital Bloch contraction under T₁ amplitude damping pulling vectors asymmetrically toward |0⟩.'
      }
    }
  ]
};
