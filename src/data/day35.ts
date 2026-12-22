import { DayModule } from '../types/syllabus';

export const day35Module: DayModule = {
  dayNumber: 35,
  phaseTitle: 'Phase 5: Calculus, Differential Equations, Fourier & Group Theory (Days 32–38)',
  dayTheme: 'Discrete Fourier Transform (DFT), Fast Fourier Transform (FFT), Quantum Fourier Transform (QFT) & Continuous Fourier / Dirac Delta',
  auditSummaryFromPrevDay:
    'Day 34 Audit Passed (100% Compliant): All 4 differential-equation topics (First-Order ODEs, Second-Order Harmonic Oscillators, Linear Systems dx/dt = Ax & Matrix Exponentials, Time-Dependent Schrödinger Equation) verified against Page 6 of the syllabus with exact 4-layer 4×4 arithmetic, unique traceIds, complete value tags, and verified Qiskit/NumPy code.',
  topics: [
    {
      id: 'd35-t1',
      dayNumber: 35,
      topicNumber: 1,
      title: 'Discrete Fourier Transform (DFT) Matrix Formulation',
      subtitle: 'Unitary N×N Vandermonde Fourier matrix F_N, roots of unity ω = e^{−2πi/N}, Parseval norm conservation, and cyclic order F_4^4 = I_4',
      definition: {
        intuition:
          'The Discrete Fourier Transform converts a length-N discrete signal (or amplitude vector) from the time/position basis into the frequency basis by taking inner products against N orthogonal discrete plane waves built from primitive Nth roots of unity. Normalizing by 1/√N turns the DFT into a symmetric unitary matrix F_N whose columns form an orthonormal Fourier eigenbasis.',
        formalLatex:
          '(F_N)_{kj} = \\frac{1}{\\sqrt{N}}\\,\\omega_N^{kj}, \\qquad \\omega_N = e^{-2\\pi i / N}, \\qquad F_N^\\dagger F_N = I_N, \\qquad F_N^4 = I_N',
        keyTerms: [
          {
            term: 'Unitary DFT Matrix F_N',
            traceId: 'd35-t1-fn',
            description: 'Symmetric Vandermonde matrix with entries ω_N^{kj}/√N that maps time/computational indices j to frequency indices k while preserving Euclidean norm.'
          },
          {
            term: 'Parseval / Plancherel Identity',
            traceId: 'd35-t1-parseval',
            description: 'Because F_N is unitary, total energy/probability ∑|x_j|² = ∑|X_k|² = 1 is strictly conserved between time and frequency domains.'
          },
          {
            term: 'Order-4 Cyclic Symmetry (F_N² = P_rev)',
            traceId: 'd35-t1-order4',
            description: 'Applying F_N twice reverses indices modulo N (j ↦ −j mod N), applying it three times yields the inverse DFT F_N†, and four applications restore the exact input.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'The unitary DFT matrix is the classical blueprint of the Quantum Fourier Transform (QFT): on n qubits (N = 2^n), Fourier basis vectors form a mutually unbiased basis to the computational basis, enabling quantum interference to extract hidden periods in Shor’s algorithm and eigenvalues in Quantum Phase Estimation.',
        quantumDomains: [
          'Frequency-Domain Amplitude Analysis & Parseval Conservation',
          'Mutually Unbiased Bases (Computational vs. Fourier Basis)',
          'Circulant Matrix Diagonalization (Convolution Theorem)',
          'Order-4 Eigenvalue Spectrum {+1, −1, +i, −i} of F_N'
        ],
        coreIdentityLatex:
          'F_4 = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -i & -1 & i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & i & -1 & -i \\end{pmatrix}, \\qquad F_4^2 = P_{\\text{rev}}, \\qquad F_4^3 = F_4^\\dagger, \\qquad F_4^4 = I_4'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'X_k = \\frac{1}{\\sqrt{N}}\\sum_{j=0}^{N-1} x_j\\,e^{-2\\pi i j k / N}, \\qquad x_j = \\frac{1}{\\sqrt{N}}\\sum_{k=0}^{N-1} X_k\\,e^{+2\\pi i j k / N}',
        steps: [
          {
            stepNumber: 1,
            title: 'Construct Primitive Root ω_4 = −i and Unitary Entries',
            formulaLatex:
              '\\omega_4 = e^{-2\\pi i / 4} = e^{-i\\pi/2} = -i, \\qquad \\omega_4^2 = -1, \\qquad \\omega_4^3 = +i, \\qquad \\omega_4^4 = 1',
            explanation:
              'Powers of ω_4 populate every row and column of F_4 with exact 4th roots of unity scaled by 1/√4 = 1/2.',
            traceIds: ['d35-t1-fn']
          },
          {
            stepNumber: 2,
            title: 'Verify Unitarity and Parseval Energy Conservation',
            formulaLatex:
              '(F_4^\\dagger F_4)_{mn} = \\frac{1}{4}\\sum_{k=0}^3 (-i)^{k(n-m)} = \\delta_{mn} \\implies \\|F_4|\\psi\\rangle\\|^2 = \\|\\psi\\rangle\\|^2',
            explanation:
              'Geometric sums of roots of unity vanish whenever m ≠ n, guaranteeing exact probability conservation.',
            traceIds: ['d35-t1-fn', 'd35-t1-parseval']
          },
          {
            stepNumber: 3,
            title: 'Trace the 4-Fold Cyclic Orbit F_4 → F_4² → F_4³ → F_4⁴',
            formulaLatex:
              'F_4^2|j\\rangle = |-j \\bmod 4\\rangle, \\qquad F_4^3 = F_4^\\dagger, \\qquad F_4^4 = I_4',
            explanation:
              'Repeating F_4 four times generates the full discrete time-frequency-reversal-inverse cycle.',
            traceIds: ['d35-t1-order4']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Cyclic Unitary DFT Evolution F_4^m (m = 1, 2, 3, 4) on 2-Qubit Signal |ψ₀⟩ = [0.8, 0.4, −0.4, 0.2]ᵀ',
        scenarioDescription:
          'Starting from a unique normalized 4-sample 2-qubit amplitude vector |ψ₀⟩ = [0.8, 0.4, −0.4, 0.2]ᵀ (all 4 amplitudes non-zero), we apply the 4×4 unitary DFT matrix F_4 across 4 sequential layers—observing the complex frequency spectrum (Layer 1), exact modular index reversal P_rev (Layer 2), conjugate inverse DFT F_4† (Layer 3), and exact identity recovery F_4⁴ = I_4 (Layer 4).',
        initialStateLatex:
          '|\\psi_0\\rangle = [0.8,\\; 0.4,\\; -0.4,\\; 0.2]^T, \\qquad \\||\\psi_0\\rangle\\|^2 = 0.64 + 0.16 + 0.16 + 0.04 = 1.0000',
        taggedValues: [
          {
            id: 'd35-t1-val-psi0',
            symbol: '|ψ₀⟩',
            latex: '|\\psi_0\\rangle = [0.8,\\; 0.4,\\; -0.4,\\; 0.2]^T',
            valueDisplay: '[0.8, 0.4, −0.4, 0.2]ᵀ',
            tag: 'User-Defined',
            explanation: 'Asymmetric real 2-qubit signal chosen so all 4 basis states and complex frequency bins are non-trivial.'
          },
          {
            id: 'd35-t1-val-omega',
            symbol: 'ω_4, 1/√4',
            latex: '\\omega_4 = e^{-i\\pi/2} = -i, \\qquad \\frac{1}{\\sqrt{4}} = 0.5',
            valueDisplay: 'ω₄ = −i, norm factor 1/2',
            tag: 'Constant',
            explanation: 'Primitive 4th root of unity and unitary scaling constant defining F_4.'
          },
          {
            id: 'd35-t1-val-spec',
            symbol: '|ψ₁⟩ = F_4|ψ₀⟩',
            latex: '|\\psi_1\\rangle = [0.5,\\; 0.6-0.1i,\\; -0.1,\\; 0.6+0.1i]^T',
            valueDisplay: 'P = [0.25, 0.37, 0.01, 0.37]',
            tag: 'Formula-Defined',
            explanation: 'Conjugate-symmetric DFT spectrum satisfying Parseval sum 0.25 + 0.37 + 0.01 + 0.37 = 1.0000.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Forward Unitary DFT: |ψ₁⟩ = F_4|ψ₀⟩ (Time → Frequency)',
            gateName: 'F_4 (Forward DFT)',
            matrixLatex:
              'F_4 = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -i & -1 & i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & i & -1 & -i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = F_4|\\psi_0\\rangle, \\qquad X_k = \\frac{1}{2}\\sum_{j=0}^3 (-i)^{kj} x_j',
            substitutionStepsLatex: [
              'X_0 = \\frac{1}{2}(0.8 + 0.4 - 0.4 + 0.2) = \\frac{1.0}{2} = 0.5',
              'X_1 = \\frac{1}{2}(0.8 - 0.4i - (-0.4) + 0.2i) = \\frac{1.2 - 0.2i}{2} = 0.6 - 0.1i',
              'X_2 = \\frac{1}{2}(0.8 - 0.4 - 0.4 - 0.2) = \\frac{-0.2}{2} = -0.1',
              'X_3 = \\frac{1}{2}(0.8 + 0.4i - (-0.4) - 0.2i) = \\frac{1.2 + 0.2i}{2} = 0.6 + 0.1i'
            ],
            arithmeticBreakdown: [
              'Real input |ψ₀⟩ produces conjugate-symmetric frequency bins X₃ = X₁* = 0.6 + 0.1i.',
              'Frequency probabilities: |0.5|² = 0.25, |0.6−0.1i|² = 0.36+0.01 = 0.37, |−0.1|² = 0.01, |0.6+0.1i|² = 0.37.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.5,\\; 0.6-0.1i,\\; -0.1,\\; 0.6+0.1i]^T',
            probabilityVerificationLatex:
              '0.25 + 0.37 + 0.01 + 0.37 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t1-fn', label: 'Forward F_4', latex: 'F_4|\\psi_0\\rangle', role: 'operator' },
              { tokenId: 'd35-t1-parseval', label: 'Parseval Sum = 1', latex: '\\sum|X_k|^2 = 1', role: 'output' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Second DFT Application: |ψ₂⟩ = F_4|ψ₁⟩ = P_rev|ψ₀⟩ (Modular Reversal)',
            gateName: 'F_4 (Total: F_4² = P_rev)',
            matrixLatex:
              'F_4^2 = P_{\\text{rev}} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = F_4|\\psi_1\\rangle, \\qquad y_m = \\frac{1}{2}\\sum_{k=0}^3 (-i)^{mk} X_k',
            substitutionStepsLatex: [
              'y_0 = \\frac{1}{2}(0.5 + (0.6-0.1i) - 0.1 + (0.6+0.1i)) = \\frac{1.6}{2} = 0.8',
              'y_1 = \\frac{1}{2}(0.5 - i(0.6-0.1i) + 0.1 + i(0.6+0.1i)) = \\frac{0.5 - 0.6i - 0.1 + 0.1 + 0.6i - 0.1}{2} = 0.2',
              'y_2 = \\frac{1}{2}(0.5 - (0.6-0.1i) - 0.1 - (0.6+0.1i)) = \\frac{-0.8}{2} = -0.4',
              'y_3 = \\frac{1}{2}(0.5 + i(0.6-0.1i) + 0.1 - i(0.6+0.1i)) = \\frac{0.5 + 0.6i + 0.1 + 0.1 - 0.6i + 0.1}{2} = 0.4'
            ],
            arithmeticBreakdown: [
              'Imaginary terms ±0.6i cancel identically, leaving exact real amplitudes [0.8, 0.2, −0.4, 0.4]ᵀ.',
              'Comparing with |ψ₀⟩ = [0.8, 0.4, −0.4, 0.2]ᵀ confirms index 1 ↔ index 3 swap (j ↦ −j mod 4).'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.8,\\; 0.2,\\; -0.4,\\; 0.4]^T = P_{\\text{rev}}|\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.64 + 0.04 + 0.16 + 0.16 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t1-order4', label: 'F_4² = P_rev', latex: '|01\\rangle \\leftrightarrow |11\\rangle', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Third DFT Application: |ψ₃⟩ = F_4|ψ₂⟩ = F_4†|ψ₀⟩ (Inverse DFT)',
            gateName: 'F_4 (Total: F_4³ = F_4†)',
            matrixLatex:
              'F_4^3 = F_4^\\dagger = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & i & -1 & -i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & -i & -1 & i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = F_4|\\psi_2\\rangle = F_4^\\dagger|\\psi_0\\rangle',
            substitutionStepsLatex: [
              'z_0 = \\frac{1}{2}(0.8 + 0.2 - 0.4 + 0.4) = \\frac{1.0}{2} = 0.5',
              'z_1 = \\frac{1}{2}(0.8 - 0.2i + 0.4 + 0.4i) = \\frac{1.2 + 0.2i}{2} = 0.6 + 0.1i',
              'z_2 = \\frac{1}{2}(0.8 - 0.2 - 0.4 - 0.4) = \\frac{-0.2}{2} = -0.1',
              'z_3 = \\frac{1}{2}(0.8 + 0.2i + 0.4 - 0.4i) = \\frac{1.2 - 0.2i}{2} = 0.6 - 0.1i'
            ],
            arithmeticBreakdown: [
              'Notice |ψ₃⟩ = |ψ₁⟩* = [0.5, 0.6+0.1i, −0.1, 0.6−0.1i]ᵀ, which equals the Quantum Fourier Transform (positive-phase convention) of |ψ₀⟩.',
              'Probabilities remain invariant at [0.25, 0.37, 0.01, 0.37].'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.5,\\; 0.6+0.1i,\\; -0.1,\\; 0.6-0.1i]^T = F_4^\\dagger|\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.25 + 0.37 + 0.01 + 0.37 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t1-fn', label: 'F_4³ = F_4†', latex: 'F_4^3 = F_4^\\dagger', role: 'operator' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Fourth DFT Application: |ψ₄⟩ = F_4|ψ₃⟩ = I_4|ψ₀⟩ (Exact Cycle Closure)',
            gateName: 'F_4 (Total: F_4⁴ = I_4)',
            matrixLatex:
              'F_4^4 = I_4 = \\text{diag}(1, 1, 1, 1)',
            fullFormulaLatex:
              '|\\psi_4\\rangle = F_4|\\psi_3\\rangle = F_4(F_4^\\dagger|\\psi_0\\rangle) = |\\psi_0\\rangle',
            substitutionStepsLatex: [
              'w_0 = \\frac{1}{2}(0.5 + (0.6+0.1i) - 0.1 + (0.6-0.1i)) = \\frac{1.6}{2} = 0.8',
              'w_1 = \\frac{1}{2}(0.5 - i(0.6+0.1i) + 0.1 + i(0.6-0.1i)) = \\frac{0.5 - 0.6i + 0.1 + 0.1 + 0.6i + 0.1}{2} = 0.4',
              'w_2 = \\frac{1}{2}(0.5 - (0.6+0.1i) - 0.1 - (0.6-0.1i)) = \\frac{-0.8}{2} = -0.4',
              'w_3 = \\frac{1}{2}(0.5 + i(0.6+0.1i) + 0.1 - i(0.6-0.1i)) = \\frac{0.5 + 0.6i - 0.1 + 0.1 - 0.6i - 0.1}{2} = 0.2'
            ],
            arithmeticBreakdown: [
              'Recovers |ψ₀⟩ = [0.8, 0.4, −0.4, 0.2]ᵀ with zero error, confirming F_4 is a unitary operator of exact order 4.',
              'Its eigenvalues therefore lie strictly in {+1, −1, +i, −i} (with multiplicities 2, 1, 0, 1 for N = 4).'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.8,\\; 0.4,\\; -0.4,\\; 0.2]^T = |\\psi_0\\rangle',
            probabilityVerificationLatex:
              '0.64 + 0.16 + 0.16 + 0.04 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t1-order4', label: 'F_4⁴ = I_4 Closure', latex: '|\\psi_4\\rangle = |\\psi_0\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '|\\psi_0\\rangle \\xrightarrow{F_4} |\\psi_1\\rangle \\xrightarrow{F_4} P_{\\text{rev}}|\\psi_0\\rangle \\xrightarrow{F_4} |\\psi_1\\rangle^* \\xrightarrow{F_4} |\\psi_0\\rangle, \\qquad \\|F_4^m|\\psi_0\\rangle\\|^2 = 1'
      },
      pythonImplementation: {
        library: 'NumPy + Qiskit Quantum Info (Statevector & Operator)',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

omega = -1j
F4 = 0.5 * np.array([[omega**(k*j) for j in range(4)] for k in range(4)], dtype=complex)
op_F4 = Operator(F4)

psi = Statevector([0.8, 0.4, -0.4, 0.2])
print("Is F4 unitary?", op_F4.is_unitary())

for layer in range(1, 5):
    psi = psi.evolve(op_F4)
    print(f"Layer {layer} (F4^{layer}):", np.round(psi.data, 4), "| Sum P =", round(sum(psi.probabilities()), 4))`,
        expectedOutput: `Is F4 unitary? True
Layer 1 (F4^1): [ 0.5+0.j   0.6-0.1j -0.1+0.j   0.6+0.1j] | Sum P = 1.0
Layer 2 (F4^2): [ 0.8+0.j   0.2+0.j  -0.4+0.j   0.4+0.j ] | Sum P = 1.0
Layer 3 (F4^3): [ 0.5+0.j   0.6+0.1j -0.1+0.j   0.6-0.1j] | Sum P = 1.0
Layer 4 (F4^4): [ 0.8+0.j   0.4+0.j  -0.4+0.j   0.2+0.j ] | Sum P = 1.0`
      },
      useCase: {
        title: 'Circulant Hamiltonian Diagonalization & Spectral Readout',
        libraryMapping: 'qiskit.quantum_info.Operator(F4) & numpy.fft.fft(x, norm="ortho")',
        algorithmicRole:
          'Every cyclic translation-invariant 1D quantum lattice Hamiltonian (such as a tight-binding ring) is circulant and is immediately diagonalized by F_N† H F_N = diag(ε_k).',
        classicalAnalogy:
          'Direct matrix-vector DFT in audio DSP, JPEG/OFDM spectral analysis, and polynomial multiplication in O(N²) naive operations.'
      },
      recap: [
        'The unitary N×N DFT matrix F_N has entries ω_N^{kj}/√N with ω_N = e^{−2πi/N}.',
        'Unitarity enforces Parseval’s theorem: total probability is preserved identically in frequency space.',
        'F_N has exact algebraic order 4: F_N² reverses indices mod N, F_N³ = F_N†, and F_N⁴ = I_N.',
        'Real-valued time signals always yield conjugate-symmetric frequency spectra X_{N−k} = X_k*.'
      ],
      visualizationConfig: {
        mode: 'euler-roots',
        defaultTheta: Math.PI / 2,
        defaultPhi: 0,
        defaultRadius: 1,
        caption: '4th roots of unity {1, −i, −1, +i} forming the orthogonal columns of the unitary 4×4 DFT matrix F_4.'
      }
    },
    {
      id: 'd35-t2',
      dayNumber: 35,
      topicNumber: 2,
      title: 'Fast Fourier Transform (FFT) Factorization Idea',
      subtitle: 'Cooley–Tukey divide-and-conquer sparse matrix factorization F_4 = (H ⊗ I)(diag(1,1,1,−i))(I ⊗ H)SWAP reducing O(N²) to O(N log N)',
      definition: {
        intuition:
          'A naive N×N DFT matrix multiplication requires N² operations because F_N is completely dense. The Cooley–Tukey Fast Fourier Transform exploits the algebraic symmetry ω_N^{2jk} = ω_{N/2}^{jk} to split an N-point DFT into even-indexed and odd-indexed N/2-point DFTs, factoring the dense matrix F_N into O(log N) ultra-sparse butterfly, twiddle, and bit-reversal matrices.',
        formalLatex:
          'X_k = \\frac{1}{\\sqrt{2}}\\left(E_k + \\omega_N^k O_k\\right), \\qquad X_{k + N/2} = \\frac{1}{\\sqrt{2}}\\left(E_k - \\omega_N^k O_k\\right), \\qquad F_4 = (H \\otimes I_2)\\,D_2\\,(I_2 \\otimes H)\\,P_{\\text{br}}',
        keyTerms: [
          {
            term: 'Danielson–Lanczos Even-Odd Split',
            traceId: 'd35-t2-split',
            description: 'Separates the sum over j into j = 2m (even) and j = 2m+1 (odd), halving problem size recursively via ω_N^{2mk} = ω_{N/2}^{mk}.'
          },
          {
            term: 'Butterfly & Twiddle Factorization',
            traceId: 'd35-t2-butterfly',
            description: 'Expresses dense F_4 as a product of 2-nonzeros-per-row Hadamard butterflies (I⊗H, H⊗I) and diagonal phase twiddle factors D_2 = diag(1, 1, 1, −i).'
          },
          {
            term: 'O(N log N) Complexity Reduction',
            traceId: 'd35-t2-complexity',
            description: 'Sparse factorization reduces classical arithmetic from O(N²) to O(N log N)—and inspires the O((log N)²) quantum gate decomposition of QFT.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'The Cooley–Tukey sparse matrix factorization is the direct mathematical bridge from classical FFT to the Quantum Fourier Transform: each sparse butterfly I⊗H or H⊗I is literally a single-qubit Hadamard gate, each diagonal twiddle matrix is a controlled-phase gate, and the bit-reversal permutation P_br is a layer of SWAP gates!',
        quantumDomains: [
          'Sparse Unitary Matrix Factorization Into Local Gates',
          'Tensor-Product Butterfly Stages (I⊗H and H⊗I)',
          'Twiddle Factors as Controlled-Phase Gates',
          'Classical O(N log N) vs. Quantum O(n²) Circuit Depth Comparison'
        ],
        coreIdentityLatex:
          'F_4 = \\underbrace{(H \\otimes I_2)}_{B_2}\\,\\underbrace{\\text{diag}(1,1,1,-i)}_{D_2}\\,\\underbrace{(I_2 \\otimes H)}_{B_1}\\,\\underbrace{\\text{SWAP}}_{P_{\\text{br}}}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          'F_4|\\psi_0\\rangle = B_2\\,D_2\\,B_1\\,P_{\\text{br}}|\\psi_0\\rangle, \\qquad T(N) = 2T(N/2) + O(N) = O(N\\log_2 N)',
        steps: [
          {
            stepNumber: 1,
            title: 'Permute Input into Even & Odd Sub-Vectors via Bit-Reversal P_br',
            formulaLatex:
              'P_{\\text{br}}[x_0, x_1, x_2, x_3]^T = [x_0, x_2, x_1, x_3]^T = \\text{SWAP}|\\psi_0\\rangle',
            explanation:
              'Groups even indices (0, 2) in the top block and odd indices (1, 3) in the bottom block.',
            traceIds: ['d35-t2-split']
          },
          {
            stepNumber: 2,
            title: 'Apply Parallel 2-Point Butterflies B₁ = I₂ ⊗ H and Twiddle Phases D₂',
            formulaLatex:
              'D_2 B_1 [x_0, x_2, x_1, x_3]^T = \\frac{1}{\\sqrt{2}}[x_0+x_2,\\; x_0-x_2,\\; x_1+x_3,\\; -i(x_1-x_3)]^T',
            explanation:
              'Computes E₀, E₁ and O₀, O₁ in parallel, then multiplies O₁ by twiddle factor ω_4¹ = −i.',
            traceIds: ['d35-t2-butterfly']
          },
          {
            stepNumber: 3,
            title: 'Combine Sub-Transforms via Final Butterfly Stage B₂ = H ⊗ I₂',
            formulaLatex:
              'X_0 = \\frac{E_0 + O_0}{\\sqrt{2}}, \\; X_1 = \\frac{E_1 - iO_1}{\\sqrt{2}}, \\; X_2 = \\frac{E_0 - O_0}{\\sqrt{2}}, \\; X_3 = \\frac{E_1 + iO_1}{\\sqrt{2}}',
            explanation:
              'Reconstructs all 4 DFT amplitudes identically using only sparse 2-term additions instead of dense 4-term inner products.',
            traceIds: ['d35-t2-butterfly', 'd35-t2-complexity']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Stage Cooley–Tukey Sparse Factorization F_4 = B₂ D₂ B₁ P_br on |ψ₀⟩ = [0.7, 0.1, −0.5, 0.5]ᵀ',
        scenarioDescription:
          'Given normalized 2-qubit input vector |ψ₀⟩ = [0.7, 0.1, −0.5, 0.5]ᵀ, we execute the 4 sparse unitary stages of the radix-2 FFT—bit-reversal SWAP (Layer 1), even/odd 2-point butterfly I⊗H (Layer 2), diagonal twiddle phase D₂ = diag(1, 1, 1, −i) (Layer 3), and final combining butterfly H⊗I (Layer 4)—and verify exact agreement with dense matrix product F_4|ψ₀⟩.',
        initialStateLatex:
          '|\\psi_0\\rangle = [0.7,\\; 0.1,\\; -0.5,\\; 0.5]^T, \\qquad \\||\\psi_0\\rangle\\|^2 = 0.49 + 0.01 + 0.25 + 0.25 = 1.0000',
        taggedValues: [
          {
            id: 'd35-t2-val-psi0',
            symbol: '|ψ₀⟩',
            latex: '|\\psi_0\\rangle = [0.7,\\; 0.1,\\; -0.5,\\; 0.5]^T',
            valueDisplay: '[0.7, 0.1, −0.5, 0.5]ᵀ',
            tag: 'User-Defined',
            explanation: 'Distinct normalized 4-point signal whose even/odd sums simplify cleanly through every √2 butterfly.'
          },
          {
            id: 'd35-t2-val-twiddle',
            symbol: 'D₂, H',
            latex: 'D_2 = \\text{diag}(1, 1, 1, -i), \\qquad H = \\frac{1}{\\sqrt{2}}\\begin{pmatrix}1 & 1\\\\ 1 & -1\\end{pmatrix}',
            valueDisplay: 'Twiddle ω₄¹ = −i, 2-pt DFT H',
            tag: 'Constant',
            explanation: 'Canonical radix-2 butterfly kernel and 4-point twiddle factor.'
          },
          {
            id: 'd35-t2-val-out',
            symbol: '|ψ₄⟩ = F_4|ψ₀⟩',
            latex: '|\\psi_4\\rangle = [0.4,\\; 0.6+0.2i,\\; -0.2,\\; 0.6-0.2i]^T',
            valueDisplay: '[0.4, 0.6+0.2i, −0.2, 0.6−0.2i]ᵀ',
            tag: 'Formula-Defined',
            explanation: 'Exact FFT output matching dense F_4|ψ₀⟩ with probabilities [0.16, 0.40, 0.04, 0.40].'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Stage 1 — Bit-Reversal Even/Odd Permutation P_br = SWAP',
            gateName: 'P_br = SWAP',
            matrixLatex:
              'P_{\\text{br}} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = P_{\\text{br}}|\\psi_0\\rangle = [x_0,\\; x_2,\\; x_1,\\; x_3]^T',
            substitutionStepsLatex: [
              '\\text{Even sub-vector: } [x_0, x_2]^T = [0.7,\\; -0.5]^T',
              '\\text{Odd sub-vector: } [x_1, x_3]^T = [0.1,\\; 0.5]^T',
              '|\\psi_1\\rangle = [0.7,\\; -0.5,\\; 0.1,\\; 0.5]^T'
            ],
            arithmeticBreakdown: [
              'Swaps computational basis states |01⟩ and |10⟩ (bit-reversal of 2-bit indices 01 ↔ 10).',
              'Zero multiplications needed; norm squared remains 0.49 + 0.25 + 0.01 + 0.25 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.7,\\; -0.5,\\; 0.1,\\; 0.5]^T',
            probabilityVerificationLatex:
              '0.49 + 0.25 + 0.01 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t2-split', label: 'Even/Odd Split', latex: '[x_0,x_2,x_1,x_3]^T', role: 'operator' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Stage 2 — Parallel 2-Point Butterflies B₁ = I₂ ⊗ H',
            gateName: 'B₁ = I₂ ⊗ H',
            matrixLatex:
              'B_1 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = (I_2 \\otimes H)|\\psi_1\\rangle = [E_0,\\; E_1,\\; O_0,\\; O_1]^T',
            substitutionStepsLatex: [
              'E_0 = \\frac{0.7 + (-0.5)}{\\sqrt{2}} = 0.1\\sqrt{2} \\approx 0.1414, \\qquad E_1 = \\frac{0.7 - (-0.5)}{\\sqrt{2}} = 0.6\\sqrt{2} \\approx 0.8485',
              'O_0 = \\frac{0.1 + 0.5}{\\sqrt{2}} = 0.3\\sqrt{2} \\approx 0.4243, \\qquad O_1 = \\frac{0.1 - 0.5}{\\sqrt{2}} = -0.2\\sqrt{2} \\approx -0.2828'
            ],
            arithmeticBreakdown: [
              'Only 2 non-zero entries per row: computes two independent 2-point DFTs simultaneously.',
              'Norm check: (0.1√2)² + (0.6√2)² + (0.3√2)² + (−0.2√2)² = 0.02 + 0.72 + 0.18 + 0.08 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.1\\sqrt{2},\\; 0.6\\sqrt{2},\\; 0.3\\sqrt{2},\\; -0.2\\sqrt{2}]^T \\approx [0.1414,\\; 0.8485,\\; 0.4243,\\; -0.2828]^T',
            probabilityVerificationLatex:
              '0.02 + 0.72 + 0.18 + 0.08 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t2-butterfly', label: 'Stage-1 Butterfly I⊗H', latex: '[E_0,E_1,O_0,O_1]^T', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Stage 3 — Diagonal Twiddle Phase Multiplication D₂ = diag(1, 1, 1, −i)',
            gateName: 'D₂ = CS† (Twiddle)',
            matrixLatex:
              'D_2 = \\text{diag}(1,\\; 1,\\; 1,\\; -i) = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & -i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = D_2|\\psi_2\\rangle = [E_0,\\; E_1,\\; \\omega_4^0 O_0,\\; \\omega_4^1 O_1]^T',
            substitutionStepsLatex: [
              'd_0 = 0.1\\sqrt{2}, \\qquad d_1 = 0.6\\sqrt{2}, \\qquad d_2 = 1 \\cdot (0.3\\sqrt{2}) = 0.3\\sqrt{2}',
              'd_3 = (-i)(-0.2\\sqrt{2}) = +0.2\\sqrt{2}\\,i \\approx +0.2828i'
            ],
            arithmeticBreakdown: [
              'Only a single non-trivial complex multiplication (−i)(−0.2√2) = +0.2√2 i occurs across the entire stage!',
              'In quantum circuit language, D₂ is literally a controlled-S† (CS†) two-qubit phase gate.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0.1\\sqrt{2},\\; 0.6\\sqrt{2},\\; 0.3\\sqrt{2},\\; 0.2\\sqrt{2}\\,i]^T \\approx [0.1414,\\; 0.8485,\\; 0.4243,\\; 0.2828i]^T',
            probabilityVerificationLatex:
              '0.02 + 0.72 + 0.18 + 0.08 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t2-butterfly', label: 'Twiddle ω₄¹ = −i', latex: 'D_2 = \\text{CS}^\\dagger', role: 'operator' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Stage 4 — Final Combining Butterfly B₂ = H ⊗ I₂ (Exact DFT Recovery)',
            gateName: 'B₂ = H ⊗ I₂',
            matrixLatex:
              'B_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = (H \\otimes I_2)|\\psi_3\\rangle = \\frac{1}{\\sqrt{2}}[d_0+d_2,\\; d_1+d_3,\\; d_0-d_2,\\; d_1-d_3]^T',
            substitutionStepsLatex: [
              'X_0 = \\frac{0.1\\sqrt{2} + 0.3\\sqrt{2}}{\\sqrt{2}} = 0.4, \\qquad X_1 = \\frac{0.6\\sqrt{2} + 0.2\\sqrt{2}\\,i}{\\sqrt{2}} = 0.6 + 0.2i',
              'X_2 = \\frac{0.1\\sqrt{2} - 0.3\\sqrt{2}}{\\sqrt{2}} = -0.2, \\qquad X_3 = \\frac{0.6\\sqrt{2} - 0.2\\sqrt{2}\\,i}{\\sqrt{2}} = 0.6 - 0.2i'
            ],
            arithmeticBreakdown: [
              'All √2 factors cancel cleanly, producing exact amplitudes [0.4, 0.6+0.2i, −0.2, 0.6−0.2i]ᵀ.',
              'Direct dense check: F_4[0.7,0.1,−0.5,0.5]ᵀ = 0.5[0.8, 1.2+0.4i, −0.4, 1.2−0.4i]ᵀ = [0.4, 0.6+0.2i, −0.2, 0.6−0.2i]ᵀ — 100% identical!'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.4,\\; 0.6+0.2i,\\; -0.2,\\; 0.6-0.2i]^T',
            probabilityVerificationLatex:
              '0.16 + 0.40 + 0.04 + 0.40 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t2-complexity', label: 'Exact Sparse = Dense F_4', latex: 'B_2 D_2 B_1 P_{\\text{br}} = F_4', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          'B_2 D_2 B_1 P_{\\text{br}}|\\psi_0\\rangle = F_4|\\psi_0\\rangle = [0.4,\\; 0.6+0.2i,\\; -0.2,\\; 0.6-0.2i]^T'
      },
      pythonImplementation: {
        library: 'NumPy + Qiskit Quantum Info (Operator Factorization Check)',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

H = np.array([[1, 1], [1, -1]], dtype=complex) / np.sqrt(2)
I2 = np.eye(2, dtype=complex)

P_br = np.array([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]], dtype=complex)
B1 = np.kron(I2, H)
D2 = np.diag([1, 1, 1, -1j])
B2 = np.kron(H, I2)

F4_dense = 0.5 * np.array([[(-1j)**(k*j) for j in range(4)] for k in range(4)], dtype=complex)
print("Sparse factorization error:", np.max(np.abs(B2 @ D2 @ B1 @ P_br - F4_dense)))

psi = Statevector([0.7, 0.1, -0.5, 0.5])
for name, M in [("P_br", P_br), ("B1=I⊗H", B1), ("D2", D2), ("B2=H⊗I", B2)]:
    psi = psi.evolve(Operator(M))
    print(f"After {name:6s}:", np.round(psi.data, 4))`,
        expectedOutput: `Sparse factorization error: 2.220446049250313e-16
After P_br  : [ 0.7+0.j -0.5+0.j  0.1+0.j  0.5+0.j]
After B1=I⊗H: [ 0.1414+0.j  0.8485+0.j  0.4243+0.j -0.2828+0.j]
After D2    : [ 0.1414+0.j  0.8485+0.j  0.4243+0.j  0.    +0.2828j]
After B2=H⊗I: [ 0.4+0.j  0.6+0.2j -0.2+0.j  0.6-0.2j]`
      },
      useCase: {
        title: 'From Classical O(N log N) FFT to Quantum O((log N)²) Circuit Synthesis',
        libraryMapping: 'scipy.fft.fft & qiskit.circuit.library.QFT',
        algorithmicRole:
          'While classical FFT must explicitly update all N = 2^n memory entries across n stages (O(n 2^n)), a quantum computer applies the exact same sparse factor matrices simultaneously across all 2^n amplitudes in superposition using only O(n²) 1- and 2-qubit gates.',
        classicalAnalogy:
          'Cooley–Tukey butterfly stages in signal processing, 5G OFDM modulators, and fast convolutional neural network layers.'
      },
      recap: [
        'Cooley–Tukey splits an N-point DFT into even and odd N/2-point DFTs using ω_N^{2jk} = ω_{N/2}^{jk}.',
        'Dense F_4 factors identically into four sparse unitary matrices: (H⊗I) · diag(1,1,1,−i) · (I⊗H) · SWAP.',
        'Every sparse FFT factor translates directly into an elementary quantum gate (H, controlled-phase, SWAP).',
        'Sparse factorization cuts classical runtime from O(N²) to O(N log N) and inspires O((log N)²) quantum QFT.'
      ],
      visualizationConfig: {
        mode: 'argand-arithmetic',
        defaultTheta: Math.PI / 4,
        defaultPhi: -Math.PI / 2,
        defaultRadius: 1,
        caption: 'Radix-2 butterfly recombination and −i twiddle rotation merging even and odd sub-transforms on the complex plane.'
      }
    },
    {
      id: 'd35-t3',
      dayNumber: 35,
      topicNumber: 3,
      title: 'Quantum Fourier Transform (QFT) Unitary Operator & Properties',
      subtitle: 'Product-state binary-fraction representation, 2-qubit gate decomposition QFT₄ = SWAP·(I⊗H)·CS·(H⊗I), and O(n²) exponential gate speedup',
      definition: {
        intuition:
          'The Quantum Fourier Transform (QFT) is the positive-phase unitary Fourier operator acting on the 2^n-dimensional Hilbert space of n qubits. Its magic lies in the product-state identity: any computational basis state |x⟩ transforms into a completely unentangled tensor product of single-qubit phase states, allowing QFT to be built from just n(n+1)/2 Hadamard and controlled-phase gates plus ⌊n/2⌋ SWAPs.',
        formalLatex:
          '\\text{QFT}_{2^n}|x\\rangle = \\frac{1}{\\sqrt{2^n}}\\sum_{k=0}^{2^n - 1} e^{2\\pi i x k / 2^n}|k\\rangle = \\bigotimes_{m=1}^{n}\\frac{|0\\rangle + e^{2\\pi i (0.x_{n-m+1}\\cdots x_n)}|1\\rangle}{\\sqrt{2}}',
        keyTerms: [
          {
            term: 'QFT Product-State Formula',
            traceId: 'd35-t3-prod',
            description: 'Factorizes QFT|x⟩ into n single-qubit states whose relative phases encode binary fractions 0.x_n, 0.x_{n-1}x_n, ..., 0.x_1...x_n.'
          },
          {
            term: 'Controlled-Phase Gate R_k',
            traceId: 'd35-t3-rk',
            description: 'Diagonal phase gate R_k = diag(1, e^{2πi/2^k}) controlled by lower-order bits; for n = 2, CR_2 is the controlled-S gate CS = diag(1, 1, 1, i).'
          },
          {
            term: 'Fourier Phase-to-Basis Decoding',
            traceId: 'd35-t3-decode',
            description: 'QFT converts hidden relative phases e^{−2πiφx} distributed across all amplitudes into sharp constructive measurement peaks at |2^n φ⟩.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'QFT is the engine behind exponential quantum speedups in Quantum Phase Estimation (QPE), Shor’s integer factorization, discrete logarithms, and quantum linear-system solvers (HHL). On n = 50 qubits, classical FFT would require ~50 × 2⁵⁰ ≈ 5.6 × 10¹⁶ operations, whereas QFT uses only ~1,275 elementary quantum gates!',
        quantumDomains: [
          'Quantum Phase Estimation (QPE) & Eigenvalue Extraction',
          'Shor’s Period-Finding & Hidden Subgroup Problems',
          'Quantum Arithmetic (Draper Fourier Adder)',
          'Approximate QFT (AQFT) Truncating Tiny R_k Phases'
        ],
        coreIdentityLatex:
          '\\text{QFT}_4 = \\text{SWAP}\\cdot(I_2 \\otimes H)\\cdot\\text{CS}\\cdot(H \\otimes I_2) = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & i & -1 & -i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & -i & -1 & i \\end{pmatrix}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\text{QFT}_4|x_1 x_0\\rangle = \\frac{|0\\rangle + e^{2\\pi i(0.x_0)}|1\\rangle}{\\sqrt{2}} \\otimes \\frac{|0\\rangle + e^{2\\pi i(0.x_1 x_0)}|1\\rangle}{\\sqrt{2}}',
        steps: [
          {
            stepNumber: 1,
            title: 'Apply Hadamard on MSB Qubit (H ⊗ I) to Encode Binary Fraction 0.x₁',
            formulaLatex:
              '(H \\otimes I)|x_1 x_0\\rangle = \\frac{|0\\rangle + e^{2\\pi i(0.x_1)}|1\\rangle}{\\sqrt{2}} \\otimes |x_0\\rangle',
            explanation:
              'Since e^{iπ x₁} = (−1)^{x₁}, Hadamard injects the leading binary-fraction phase on the most significant qubit.',
            traceIds: ['d35-t3-prod']
          },
          {
            stepNumber: 2,
            title: 'Apply Controlled-S Gate (CS = diag(1,1,1,i)) to Add 0.0x₀ Phase',
            formulaLatex:
              '\\text{CS}\\left(\\frac{|0\\rangle + e^{2\\pi i(0.x_1)}|1\\rangle}{\\sqrt{2}} \\otimes |x_0\\rangle\\right) = \\frac{|0\\rangle + e^{2\\pi i(0.x_1 x_0)}|1\\rangle}{\\sqrt{2}} \\otimes |x_0\\rangle',
            explanation:
              'Adds phase e^{iπ/2} = i precisely when both qubits are |1⟩, completing the 2-bit fraction 0.x₁x₀ = x₁/2 + x₀/4.',
            traceIds: ['d35-t3-rk']
          },
          {
            stepNumber: 3,
            title: 'Apply Hadamard on LSB Qubit (I ⊗ H) Followed by Final SWAP',
            formulaLatex:
              '\\text{SWAP}(I \\otimes H)\\frac{|0\\rangle + e^{2\\pi i(0.x_1 x_0)}|1\\rangle}{\\sqrt{2}} \\otimes |x_0\\rangle = \\frac{|0\\rangle + e^{2\\pi i(0.x_0)}|1\\rangle}{\\sqrt{2}} \\otimes \\frac{|0\\rangle + e^{2\\pi i(0.x_1 x_0)}|1\\rangle}{\\sqrt{2}}',
            explanation:
              'Transforms |x₀⟩ into the 1-bit phase state and reverses qubit order via SWAP to match standard integer ordering.',
            traceIds: ['d35-t3-prod', 'd35-t3-decode']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Gate 2-Qubit QFT Circuit Decoding Two Hidden Phase Frequencies (φ₁ = 1/4, φ₂ = 1/2)',
        scenarioDescription:
          'We prepare a unique 2-qubit dual-frequency phase superposition |ψ₀⟩ = 0.8|φ₁⟩ + 0.6|φ₂⟩ = [0.7, −0.3−0.4i, −0.1, −0.3+0.4i]ᵀ encoding frequencies k = 1 (amplitude 0.8) and k = 2 (amplitude 0.6). Stepping through all 4 elementary QFT₄ gates—(H⊗I), CS, (I⊗H), and SWAP—we watch destructive interference zero out |00⟩ and |11⟩ while concentrating 100% probability into |01⟩ (64%) and |10⟩ (36%).',
        initialStateLatex:
          '|\\psi_0\\rangle = [0.7,\\; -0.3-0.4i,\\; -0.1,\\; -0.3+0.4i]^T, \\qquad \\||\\psi_0\\rangle\\|^2 = 0.49 + 0.25 + 0.01 + 0.25 = 1.0000',
        taggedValues: [
          {
            id: 'd35-t3-val-psi0',
            symbol: '|ψ₀⟩',
            latex: '|\\psi_0\\rangle = 0.8\\,\\text{QFT}_4^\\dagger|01\\rangle + 0.6\\,\\text{QFT}_4^\\dagger|10\\rangle',
            valueDisplay: '[0.7, −0.3−0.4i, −0.1, −0.3+0.4i]ᵀ',
            tag: 'User-Defined',
            explanation: 'Superposition of two negative-phase Fourier states with weights 0.8 (k=1) and 0.6 (k=2).'
          },
          {
            id: 'd35-t3-val-cs',
            symbol: 'CS = CR₂',
            latex: '\\text{CS} = \\text{diag}(1,\\; 1,\\; 1,\\; i), \\qquad R_2 = \\begin{pmatrix}1 & 0\\\\0 & i\\end{pmatrix}',
            valueDisplay: 'Controlled-S phase +π/2',
            tag: 'Constant',
            explanation: 'Fundamental 2-qubit entangling phase gate of the 2-qubit QFT circuit.'
          },
          {
            id: 'd35-t3-val-out',
            symbol: 'QFT₄|ψ₀⟩',
            latex: '|\\psi_4\\rangle = 0.8|01\\rangle + 0.6|10\\rangle = [0,\\; 0.8,\\; 0.6,\\; 0]^T',
            valueDisplay: 'P(|01⟩)=0.64, P(|10⟩)=0.36',
            tag: 'Formula-Defined',
            explanation: 'Exact computational-basis frequency readout decoding both hidden phases with 0% leakage.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Gate 1 — Hadamard on MSB Qubit: |ψ₁⟩ = (H ⊗ I₂)|ψ₀⟩',
            gateName: 'H ⊗ I₂',
            matrixLatex:
              'H \\otimes I_2 = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & 1 & 0 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_1\\rangle = (H \\otimes I_2)|\\psi_0\\rangle = \\frac{1}{\\sqrt{2}}[\\alpha_0+\\alpha_2,\\; \\alpha_1+\\alpha_3,\\; \\alpha_0-\\alpha_2,\\; \\alpha_1-\\alpha_3]^T',
            substitutionStepsLatex: [
              'a_0 = \\frac{0.7 + (-0.1)}{\\sqrt{2}} = 0.3\\sqrt{2} \\approx 0.4243, \\qquad a_1 = \\frac{(-0.3-0.4i) + (-0.3+0.4i)}{\\sqrt{2}} = -0.3\\sqrt{2} \\approx -0.4243',
              'a_2 = \\frac{0.7 - (-0.1)}{\\sqrt{2}} = 0.4\\sqrt{2} \\approx 0.5657, \\qquad a_3 = \\frac{(-0.3-0.4i) - (-0.3+0.4i)}{\\sqrt{2}} = -0.4\\sqrt{2}\\,i \\approx -0.5657i'
            ],
            arithmeticBreakdown: [
              'Notice the first Hadamard already separates the two frequencies cleanly into the |0⟩-block (0.3√2) and |1⟩-block (0.4√2)!',
              'Norm check: (0.3√2)² + (−0.3√2)² + (0.4√2)² + |−0.4√2 i|² = 0.18 + 0.18 + 0.32 + 0.32 = 1.0000.'
            ],
            outputStateLatex:
              '|\\psi_1\\rangle = [0.3\\sqrt{2},\\; -0.3\\sqrt{2},\\; 0.4\\sqrt{2},\\; -0.4\\sqrt{2}\\,i]^T \\approx [0.4243,\\; -0.4243,\\; 0.5657,\\; -0.5657i]^T',
            probabilityVerificationLatex:
              '0.18 + 0.18 + 0.32 + 0.32 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t3-prod', label: 'MSB Hadamard H⊗I', latex: '(H \\otimes I)|\\psi_0\\rangle', role: 'operator' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Gate 2 — Controlled-S Phase Alignment: |ψ₂⟩ = CS|ψ₁⟩',
            gateName: 'CS = diag(1, 1, 1, i)',
            matrixLatex:
              '\\text{CS} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_2\\rangle = \\text{CS}|\\psi_1\\rangle = [a_0,\\; a_1,\\; a_2,\\; i\\,a_3]^T',
            substitutionStepsLatex: [
              'b_0 = 0.3\\sqrt{2}, \\qquad b_1 = -0.3\\sqrt{2}, \\qquad b_2 = 0.4\\sqrt{2}',
              'b_3 = i(-0.4\\sqrt{2}\\,i) = (-i^2)(0.4\\sqrt{2}) = +0.4\\sqrt{2} \\approx +0.5657'
            ],
            arithmeticBreakdown: [
              'Because i·(−i) = +1, the controlled-S gate cancels the −i phase on |11⟩, aligning |10⟩ and |11⟩ into an exact |+⟩ state on the LSB qubit!',
              'Probabilities remain [0.18, 0.18, 0.32, 0.32].'
            ],
            outputStateLatex:
              '|\\psi_2\\rangle = [0.3\\sqrt{2},\\; -0.3\\sqrt{2},\\; 0.4\\sqrt{2},\\; 0.4\\sqrt{2}]^T = 0.6|0\\rangle|-\\rangle + 0.8|1\\rangle|+\\rangle',
            probabilityVerificationLatex:
              '0.18 + 0.18 + 0.32 + 0.32 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t3-rk', label: 'CS Phase Alignment', latex: 'i(-i)=+1', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Gate 3 — Hadamard on LSB Qubit: |ψ₃⟩ = (I₂ ⊗ H)|ψ₂⟩ (Interference Collapse)',
            gateName: 'I₂ ⊗ H',
            matrixLatex:
              'I_2 \\otimes H = \\frac{1}{\\sqrt{2}}\\begin{pmatrix} 1 & 1 & 0 & 0 \\\\ 1 & -1 & 0 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & -1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = (I_2 \\otimes H)|\\psi_2\\rangle = (I_2 \\otimes H)(0.6|0\\rangle|-\\rangle + 0.8|1\\rangle|+\\rangle)',
            substitutionStepsLatex: [
              'c_0 = \\frac{0.3\\sqrt{2} + (-0.3\\sqrt{2})}{\\sqrt{2}} = 0.0, \\qquad c_1 = \\frac{0.3\\sqrt{2} - (-0.3\\sqrt{2})}{\\sqrt{2}} = 0.6',
              'c_2 = \\frac{0.4\\sqrt{2} + 0.4\\sqrt{2}}{\\sqrt{2}} = 0.8, \\qquad c_3 = \\frac{0.4\\sqrt{2} - 0.4\\sqrt{2}}{\\sqrt{2}} = 0.0'
            ],
            arithmeticBreakdown: [
              'H|−⟩ = |1⟩ and H|+⟩ = |0⟩ produce complete destructive interference on |00⟩ and |11⟩!',
              'State is now 0.6|01⟩ + 0.8|10⟩ — bit-reversed relative to true frequencies k=2 (|10⟩) and k=1 (|01⟩).'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0,\\; 0.6,\\; 0.8,\\; 0]^T = 0.6|01\\rangle + 0.8|10\\rangle',
            probabilityVerificationLatex:
              '0 + 0.36 + 0.64 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t3-decode', label: 'Destructive Interference', latex: 'c_0 = c_3 = 0', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Gate 4 — Bit-Reversal SWAP: |ψ₄⟩ = SWAP|ψ₃⟩ (Final QFT₄ Readout)',
            gateName: 'SWAP',
            matrixLatex:
              '\\text{SWAP} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 0 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = \\text{SWAP}|\\psi_3\\rangle = \\text{QFT}_4|\\psi_0\\rangle = 0.8|01\\rangle + 0.6|10\\rangle',
            substitutionStepsLatex: [
              'd_0 = c_0 = 0, \\qquad d_1 = c_2 = 0.8',
              'd_2 = c_1 = 0.6, \\qquad d_3 = c_3 = 0'
            ],
            arithmeticBreakdown: [
              'SWAP exchanges |01⟩ ↔ |10⟩, putting amplitude 0.8 onto |01⟩ (k = 1, φ₁ = 1/4) and 0.6 onto |10⟩ (k = 2, φ₂ = 2/4).',
              'Measurement yields bitstring 01 with probability 0.8² = 64% and bitstring 10 with probability 0.6² = 36%.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0,\\; 0.8,\\; 0.6,\\; 0]^T = 0.8|01\\rangle + 0.6|10\\rangle',
            probabilityVerificationLatex:
              '0 + 0.64 + 0.36 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t3-decode', label: 'Decoded Peaks |01⟩ & |10⟩', latex: '0.8|01\\rangle + 0.6|10\\rangle', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '\\text{QFT}_4\\big([0.7,\\; -0.3-0.4i,\\; -0.1,\\; -0.3+0.4i]^T\\big) = 0.8|01\\rangle + 0.6|10\\rangle, \\qquad P(01)=0.64,\\; P(10)=0.36'
      },
      pythonImplementation: {
        library: 'Qiskit QuantumCircuit + Statevector + Operator',
        code: `import numpy as np
from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector, Operator

# In Qiskit little-endian ordering, qubit 1 is MSB (left tensor factor) and qubit 0 is LSB (right)
qc = QuantumCircuit(2)
qc.h(1)                 # H ⊗ I
qc.cp(np.pi / 2, 0, 1)  # CS = diag(1, 1, 1, i)
qc.h(0)                 # I ⊗ H
qc.swap(0, 1)           # SWAP

QFT4_exact = 0.5 * np.array([[np.exp(2j*np.pi*k*x/4) for x in range(4)] for k in range(4)])
print("Circuit matches QFT4:", np.allclose(Operator(qc).data, QFT4_exact))

psi0 = Statevector([0.7, -0.3 - 0.4j, -0.1, -0.3 + 0.4j])
psi_out = psi0.evolve(qc)
print("QFT4|psi0> =", np.round(psi_out.data, 4))
print("Probabilities:", {k: round(float(v), 4) for k, v in psi_out.probabilities_dict().items()})`,
        expectedOutput: `Circuit matches QFT4: True
QFT4|psi0> = [0. +0.j 0.8+0.j 0.6+0.j 0. +0.j]
Probabilities: {'01': 0.64, '10': 0.36}`
      },
      useCase: {
        title: 'Quantum Phase Estimation (QPE) & Shor’s Period Extraction',
        libraryMapping: 'qiskit.circuit.library.QFT(num_qubits=2) & pennylane.QFT',
        algorithmicRole:
          'QPE prepares a phase kickback superposition ∑ e^{2πiφx}|x⟩ across an n-qubit register and applies QFT† (or QFT for negative phases) to collapse the phase φ directly into a measurable n-bit binary fraction.',
        classicalAnalogy:
          'Coherent spectrum analyzer turning invisible phase modulation across all channels into distinct frequency spikes.'
      },
      recap: [
        'QFT maps computational basis state |x⟩ to an unentangled product of single-qubit binary-fraction phase states.',
        'The 2-qubit QFT decomposes into just 4 elementary gates: (H⊗I) → CS → (I⊗H) → SWAP.',
        'General n-qubit QFT scales as O(n²) gates versus O(n 2^n) classical FFT operations.',
        'QFT converts distributed relative phases e^{−2πiφx} into sharp constructive computational-basis measurement peaks.'
      ],
      visualizationConfig: {
        mode: 'shor-periodicity',
        defaultTheta: Math.PI / 2,
        defaultPhi: Math.PI / 4,
        defaultRadius: 1,
        modBase: 2,
        modN: 5,
        caption: 'QFT interference converting distributed phase frequencies (k = 1, 2) into sharp computational peaks |01⟩ and |10⟩.'
      }
    },
    {
      id: 'd35-t4',
      dayNumber: 35,
      topicNumber: 4,
      title: 'Continuous Fourier Transform & Dirac Delta Function',
      subtitle: 'Position–momentum duality ⟨x|p⟩ = e^{ipx}/√(2π), Dirac delta sifting ∫f(x)δ(x−x₀)dx = f(x₀), Gaussian width duality σ_x σ_p = 1/2, and Fourier free-particle propagator',
      definition: {
        intuition:
          'Passing from discrete N-site lattices to the continuous real line turns the DFT sum into the Continuous Fourier Transform integral and the Kronecker delta δ_{jk} into the Dirac delta distribution δ(x − x₀). A Dirac delta is infinitely sharp at a single position yet flat across all momenta—the extreme limit of wave–particle Fourier duality.',
        formalLatex:
          '\\tilde{\\psi}(p) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{\\infty}\\psi(x)\\,e^{-ipx}\\,dx, \\qquad \\delta(x - x_0) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} e^{ip(x - x_0)}\\,dp',
        keyTerms: [
          {
            term: 'Dirac Delta Sifting Property',
            traceId: 'd35-t4-delta',
            description: 'Generalized distribution defined by ∫ f(x)δ(x − x₀) dx = f(x₀), acting as the continuous identity kernel ⟨x|x₀⟩ = δ(x − x₀).'
          },
          {
            term: 'Position–Momentum Fourier Duality',
            traceId: 'd35-t4-dual',
            description: 'Momentum wavefunctions ψ̃(p) = ⟨p|ψ⟩ are the continuous Fourier transform of position wavefunctions ψ(x) = ⟨x|ψ⟩, turning derivatives −i∂_x into multiplication by p.'
          },
          {
            term: 'Gaussian Uncertainty Duality',
            traceId: 'd35-t4-gauss',
            description: 'The Fourier transform of a Gaussian of width σ_x is a Gaussian of reciprocal width σ_p = 1/(2σ_x), saturating Heisenberg’s bound σ_x σ_p = 1/2.'
          }
        ]
      },
      roleInQuantum: {
        narrative:
          'In continuous-variable (CV) photonic quantum computing (squeezed light, GKP bosonic error-correcting codes) and quantum chemistry wavepackets, the continuous Fourier transform swaps position quadrature x̂ and momentum quadrature p̂ (a π/2 phase-space rotation), diagonalizes kinetic energy p̂²/2m, and underpins Heisenberg’s uncertainty principle.',
        quantumDomains: [
          'Continuous-Variable (CV) Photonic Qumodes & Phase-Space Rotation',
          'GKP (Gottesman–Kitaev–Preskill) Dirac-Comb Bosonic Codes',
          'Split-Operator Free-Particle Hamiltonian Simulation (F† e^{−ip²t/2} F)',
          'Heisenberg Minimum-Uncertainty Gaussian Wavepackets'
        ],
        coreIdentityLatex:
          '\\int_{-\\infty}^{\\infty} f(x)\\delta(x-x_0)\\,dx = f(x_0), \\qquad \\mathcal{F}\\left\\{e^{-x^2/(4\\sigma_x^2)}\\right\\} \\propto e^{-\\sigma_x^2 p^2} \\implies \\sigma_x\\sigma_p = \\frac{1}{2}'
      },
      stepByStepMath: {
        masterFormulaLatex:
          '\\hat{T}(\\Delta x) = e^{-i\\Delta x\\,\\hat{p}} = \\mathcal{F}^{-1}\\,e^{-i\\Delta x\\,p}\\,\\mathcal{F}, \\qquad \\hat{U}_{\\text{free}}(t) = e^{-i\\hat{p}^2 t/2} = \\mathcal{F}^{-1}\\,e^{-ip^2 t/2}\\,\\mathcal{F}',
        steps: [
          {
            stepNumber: 1,
            title: 'Transform a Localized Delta Spike into a Flat Momentum Plane Wave',
            formulaLatex:
              '\\mathcal{F}\\{\\delta(x - x_0)\\}(p) = \\frac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{\\infty}\\delta(x-x_0)e^{-ipx}\\,dx = \\frac{1}{\\sqrt{2\\pi}}e^{-ipx_0}',
            explanation:
              'By the sifting property, zero position spread produces uniform magnitude |ψ̃(p)| = 1/√(2π) across all momenta.',
            traceIds: ['d35-t4-delta', 'd35-t4-dual']
          },
          {
            stepNumber: 2,
            title: 'Apply Shift Theorem via Momentum Phase Operator e^{−iΔx p}',
            formulaLatex:
              '\\mathcal{F}^{-1}\\left\\{e^{-i\\Delta x\\,p}\\frac{e^{-ipx_0}}{\\sqrt{2\\pi}}\\right\\}(x) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}e^{ip(x - x_0 - \\Delta x)}\\,dp = \\delta(x - (x_0 + \\Delta x))',
            explanation:
              'A linear phase ramp in momentum space translates a wavefunction cleanly in position space.',
            traceIds: ['d35-t4-delta', 'd35-t4-dual']
          },
          {
            stepNumber: 3,
            title: 'Contrast Delta Limit With Minimum-Uncertainty Gaussian Wavepackets',
            formulaLatex:
              '\\psi(x) = (2\\pi\\sigma_x^2)^{-1/4}e^{-x^2/(4\\sigma_x^2)} \\xleftrightarrow{\\mathcal{F}} \\tilde{\\psi}(p) = (2\\pi\\sigma_p^2)^{-1/4}e^{-p^2/(4\\sigma_p^2)}, \\quad \\sigma_p = \\frac{1}{2\\sigma_x}',
            explanation:
              'Narrowing σ_x by a factor of 2 doubles σ_p; taking σ_x → 0 recovers the Dirac delta limit.',
            traceIds: ['d35-t4-gauss']
          }
        ]
      },
      workedExample: {
        problemTitle: '4-Layer Fourier Shift & Free-Particle Dispersion of Discrete Dirac Delta |x₁⟩ = |01⟩ + Continuous Gaussian Duality (σ_x = 0.5 → σ_p = 1.0)',
        scenarioDescription:
          'Discretizing position x ∈ {0, 1, 2, 3} onto 2 qubits (4 lattice sites), we start with a perfectly localized Dirac-delta spike |x₁⟩ = |01⟩ = [0, 1, 0, 0]ᵀ. Across 4 unitary Fourier layers, we transform to momentum space via F_4 (Layer 1), apply momentum translation phase T_p = e^{−i p̂·1} (Layer 2), invert via F_4† to verify exact delta shift |x₁⟩ → |x₂⟩ (Layer 3), and evolve under the Fourier-diagonalized free-particle kinetic propagator U_free = F_4† diag(1, −i, 1, −i) F_4 (Layer 4) while verifying continuous Gaussian uncertainty σ_x = 0.5 ⇒ σ_p = 1.0.',
        initialStateLatex:
          '|\\psi_0\\rangle = |x_1\\rangle = |01\\rangle = [0,\\; 1,\\; 0,\\; 0]^T, \\qquad \\sigma_x^{\\text{Gauss}} = 0.5 \\implies \\sigma_p^{\\text{Gauss}} = 1.0',
        taggedValues: [
          {
            id: 'd35-t4-val-x1',
            symbol: '|x₁⟩, Δx, σ_x',
            latex: '|x_1\\rangle = |01\\rangle, \\qquad \\Delta x = 1, \\qquad \\sigma_x = 0.5',
            valueDisplay: 'Delta at x₁=1, shift Δx=1, σ_x=0.5',
            tag: 'User-Defined',
            explanation: 'Initial localized position spike, lattice shift distance, and reference continuous Gaussian width.'
          },
          {
            id: 'd35-t4-val-tp',
            symbol: 'T_p, D_kin',
            latex: 'T_p = \\text{diag}(1, -i, -1, i), \\qquad D_{\\text{kin}} = e^{-i p_k^2 \\pi/2} = \\text{diag}(1, -i, 1, -i)',
            valueDisplay: 'Momentum shift & quadratic kinetic phase',
            tag: 'Constant',
            explanation: 'Diagonal momentum-space translation and quadratic kinetic-energy phase operators for p_k ∈ {0, 1, 2, −1}.'
          },
          {
            id: 'd35-t4-val-spread',
            symbol: '|ψ₄⟩, σ_x σ_p',
            latex: '|\\psi_4\\rangle = [0.5+0.5i,\\; 0,\\; 0.5-0.5i,\\; 0]^T, \\qquad \\sigma_x\\sigma_p = 0.5 \\times 1.0 = 0.5',
            valueDisplay: 'Dispersed wavepacket & σ_x σ_p = 0.5',
            tag: 'Formula-Defined',
            explanation: 'Coherent wavepacket dispersion from localized |x₂⟩ and exact Heisenberg saturation for the continuous Gaussian.'
          }
        ],
        layers: [
          {
            layerNumber: 1,
            title: 'Layer 1 — Position → Momentum Fourier Transform: |ψ̃₁⟩ = F_4|x₁⟩ (Delta → Plane Wave)',
            gateName: 'F_4 (Position → Momentum)',
            matrixLatex:
              'F_4 = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & -i & -1 & i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & i & -1 & -i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\tilde{\\psi}_1\\rangle = F_4|01\\rangle = \\frac{1}{2}\\sum_{k=0}^3 e^{-i\\pi k/2}|p_k\\rangle',
            substitutionStepsLatex: [
              '\\text{Column } j=1 \\text{ of } F_4: \\quad [0.5,\\; -0.5i,\\; -0.5,\\; +0.5i]^T',
              '|\\tilde{\\psi}_1(p_k)|^2 = 0.25 \\quad \\forall k \\in \\{0, 1, 2, 3\\}'
            ],
            arithmeticBreakdown: [
              'Just like continuous F{δ(x − x₁)} = e^{−ipx₁}/√(2π), the discrete delta becomes a completely flat momentum distribution.',
              'Total momentum probability: 0.25 + 0.25 + 0.25 + 0.25 = 1.0000.'
            ],
            outputStateLatex:
              '|\\tilde{\\psi}_1\\rangle = [0.5,\\; -0.5i,\\; -0.5,\\; 0.5i]^T',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t4-delta', label: 'Delta → Flat Plane Wave', latex: 'F_4|x_1\\rangle', role: 'operator' }
            ]
          },
          {
            layerNumber: 2,
            title: 'Layer 2 — Momentum-Space Phase Ramp: |ψ̃₂⟩ = T_p|ψ̃₁⟩ (Shift Generator e^{−i p̂})',
            gateName: 'T_p = diag(1, −i, −1, i)',
            matrixLatex:
              'T_p = \\text{diag}(1,\\; -i,\\; -1,\\; +i)',
            fullFormulaLatex:
              '|\\tilde{\\psi}_2\\rangle = T_p|\\tilde{\\psi}_1\\rangle = \\text{diag}(e^{-ip_k\\Delta x})|\\tilde{\\psi}_1\\rangle',
            substitutionStepsLatex: [
              '\\tilde{c}_0 = 1(0.5) = 0.5, \\qquad \\tilde{c}_1 = (-i)(-0.5i) = -0.5',
              '\\tilde{c}_2 = (-1)(-0.5) = 0.5, \\qquad \\tilde{c}_3 = (+i)(+0.5i) = -0.5'
            ],
            arithmeticBreakdown: [
              'Multiplying by e^{−ip_k·1} adds a linear phase ramp that shifts the encoded position from x₁ = 1 to x₁ + 1 = 2.',
              'Momentum magnitudes remain completely flat: 4 × 0.25 = 1.0000.'
            ],
            outputStateLatex:
              '|\\tilde{\\psi}_2\\rangle = [0.5,\\; -0.5,\\; 0.5,\\; -0.5]^T',
            probabilityVerificationLatex:
              '0.25 + 0.25 + 0.25 + 0.25 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t4-dual', label: 'Momentum Phase Ramp', latex: 'e^{-i\\hat{p}\\Delta x}', role: 'intermediate' }
            ]
          },
          {
            layerNumber: 3,
            title: 'Layer 3 — Inverse Fourier Transform: |ψ₃⟩ = F_4†|ψ̃₂⟩ = |x₂⟩ (Shift Theorem Proof)',
            gateName: 'F_4† (Momentum → Position)',
            matrixLatex:
              'F_4^\\dagger = \\frac{1}{2}\\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 1 & i & -1 & -i \\\\ 1 & -1 & 1 & -1 \\\\ 1 & -i & -1 & i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_3\\rangle = F_4^\\dagger|\\tilde{\\psi}_2\\rangle = \\delta_{x,2}',
            substitutionStepsLatex: [
              'x_0 = \\frac{1}{2}(0.5 - 0.5 + 0.5 - 0.5) = 0, \\qquad x_1 = \\frac{1}{2}(0.5 - 0.5i - 0.5 + 0.5i) = 0',
              'x_2 = \\frac{1}{2}(0.5 + 0.5 + 0.5 + 0.5) = 1.0, \\qquad x_3 = \\frac{1}{2}(0.5 + 0.5i - 0.5 - 0.5i) = 0'
            ],
            arithmeticBreakdown: [
              'Constructive interference occurs exclusively at x = 2 (|10⟩), proving F⁻¹{e^{−ipΔx} F{δ(x−1)}} = δ(x−2).',
              'Position probability collapses 100% onto |x₂⟩ = |10⟩.'
            ],
            outputStateLatex:
              '|\\psi_3\\rangle = [0,\\; 0,\\; 1,\\; 0]^T = |x_2\\rangle = |10\\rangle',
            probabilityVerificationLatex:
              '0 + 0 + 1.0000 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t4-delta', label: 'Shifted Delta |x₂⟩', latex: '\\delta(x-2)', role: 'output' }
            ]
          },
          {
            layerNumber: 4,
            title: 'Layer 4 — Free-Particle Kinetic Dispersion U_free = F_4† D_kin F_4 & Continuous Gaussian Check',
            gateName: 'U_free = F_4† diag(1,−i,1,−i) F_4',
            matrixLatex:
              'U_{\\text{free}} = \\frac{1}{2}\\begin{pmatrix} 1-i & 0 & 1+i & 0 \\\\ 0 & 1-i & 0 & 1+i \\\\ 1+i & 0 & 1-i & 0 \\\\ 0 & 1+i & 0 & 1-i \\end{pmatrix}',
            fullFormulaLatex:
              '|\\psi_4\\rangle = F_4^\\dagger D_{\\text{kin}} F_4 |x_2\\rangle, \\qquad \\sigma_p = \\frac{1}{2\\sigma_x} = \\frac{1}{2(0.5)} = 1.0',
            substitutionStepsLatex: [
              '\\text{Column } j=2 \\text{ of } U_{\\text{free}}: \\quad |\\psi_4\\rangle = \\left[\\frac{1+i}{2},\\; 0,\\; \\frac{1-i}{2},\\; 0\\right]^T = [0.5+0.5i,\\; 0,\\; 0.5-0.5i,\\; 0]^T',
              '\\text{Continuous Gaussian check: } \\int_{-\\infty}^{\\infty} (2\\pi\\sigma_x^2)^{-1/2}e^{-x^2/(2\\sigma_x^2)}\\,dx = 1, \\quad \\sigma_x\\sigma_p = 0.5 \\times 1.0 = 0.5'
            ],
            arithmeticBreakdown: [
              'Quadratic momentum phase D_kin = e^{−i p_k² π/2} spreads the localized delta |x₂⟩ coherently across |x₀⟩ and |x₂⟩ (50% each).',
              'Probabilities: |0.5+0.5i|² + 0 + |0.5−0.5i|² + 0 = 0.5000 + 0.5000 = 1.0000; continuous Gaussian saturates σ_x σ_p = 1/2.'
            ],
            outputStateLatex:
              '|\\psi_4\\rangle = [0.5+0.5i,\\; 0,\\; 0.5-0.5i,\\; 0]^T, \\qquad \\sigma_x\\sigma_p = 0.5000',
            probabilityVerificationLatex:
              '0.5000 + 0 + 0.5000 + 0 = 1.0000',
            traceTokens: [
              { tokenId: 'd35-t4-gauss', label: 'Dispersion & σ_x σ_p = 1/2', latex: '\\sigma_x\\sigma_p = 0.5', role: 'output' }
            ]
          }
        ],
        finalSummaryLatex:
          '|x_1\\rangle \\xrightarrow{F_4} |\\tilde{\\psi}_1\\rangle \\xrightarrow{T_p} |\\tilde{\\psi}_2\\rangle \\xrightarrow{F_4^\\dagger} |x_2\\rangle \\xrightarrow{U_{\\text{free}}} \\frac{1+i}{2}|x_0\\rangle + \\frac{1-i}{2}|x_2\\rangle, \\qquad \\sigma_x\\sigma_p = \\frac{1}{2}'
      },
      pythonImplementation: {
        library: 'NumPy + Qiskit Quantum Info (Fourier Split-Operator & Gaussian Check)',
        code: `import numpy as np
from qiskit.quantum_info import Statevector, Operator

F4 = 0.5 * np.array([[(-1j)**(k*j) for j in range(4)] for k in range(4)], dtype=complex)
Tp = np.diag([1, -1j, -1, 1j])
D_kin = np.diag([1, -1j, 1, -1j])
U_free = F4.conj().T @ D_kin @ F4

psi = Statevector([0, 1, 0, 0])          # |x1> = |01>
psi1 = psi.evolve(Operator(F4))
psi2 = psi1.evolve(Operator(Tp))
psi3 = psi2.evolve(Operator(F4.conj().T))
psi4 = psi3.evolve(Operator(U_free))

print("L1 (Momentum):", np.round(psi1.data, 4))
print("L2 (Shifted p):", np.round(psi2.data, 4))
print("L3 (Position |x2>):", np.round(psi3.data, 4))
print("L4 (Free Dispersion):", np.round(psi4.data, 4))

# Continuous Gaussian duality numerical verification
x = np.linspace(-10, 10, 4001)
dx = x[1] - x[0]
sigma_x = 0.5
psi_g = (2 * np.pi * sigma_x**2)**(-0.25) * np.exp(-x**2 / (4 * sigma_x**2))
p = np.linspace(-10, 10, 4001)
dp = p[1] - p[0]
psi_p = np.array([np.sum(psi_g * np.exp(-1j * pk * x)) * dx / np.sqrt(2 * np.pi) for pk in p])
std_x = np.sqrt(np.sum(x**2 * np.abs(psi_g)**2) * dx)
std_p = np.sqrt(np.sum(p**2 * np.abs(psi_p)**2) * dp)
print(f"Gaussian check: sigma_x={std_x:.4f}, sigma_p={std_p:.4f}, product={std_x*std_p:.4f}")`,
        expectedOutput: `L1 (Momentum): [ 0.5+0.j   0. -0.5j -0.5+0.j   0. +0.5j]
L2 (Shifted p): [ 0.5+0.j -0.5+0.j  0.5+0.j -0.5+0.j]
L3 (Position |x2>): [0.+0.j 0.+0.j 1.+0.j 0.+0.j]
L4 (Free Dispersion): [0.5+0.5j 0. +0.j  0.5-0.5j 0. +0.j ]
Gaussian check: sigma_x=0.5000, sigma_p=1.0000, product=0.5000`
      },
      useCase: {
        title: 'Split-Operator Quantum Simulation & Bosonic GKP Grid States',
        libraryMapping: 'qiskit.circuit.library.QFT + Strawberry Fields (CV Fourier Gate F)',
        algorithmicRole:
          'Real-space quantum chemistry simulation alternates diagonal potential steps e^{−iV(x)Δt} in position space with QFT → e^{−ip²Δt/2} → QFT† kinetic steps in momentum space, avoiding dense differential-operator matrices.',
        classicalAnalogy:
          'Split-step Fourier method used to simulate nonlinear fiber-optic pulse propagation and Schrödinger wavepackets.'
      },
      recap: [
        'The continuous Fourier transform maps position wavefunctions ψ(x) to momentum wavefunctions ψ̃(p) with kernel e^{−ipx}/√(2π).',
        'Dirac delta δ(x − x₀) satisfies sifting ∫f(x)δ(x − x₀)dx = f(x₀) and transforms into a flat plane wave e^{−ipx₀}/√(2π).',
        'Gaussian wavepackets are self-dual under Fourier transform with reciprocal widths σ_x σ_p = 1/2, saturating Heisenberg uncertainty.',
        'Fourier transform diagonalizes both spatial translation e^{−iΔx p̂} and free-particle kinetic evolution e^{−ip̂²t/2}.'
      ],
      visualizationConfig: {
        mode: 'unit-circle-phase',
        defaultTheta: Math.PI / 2,
        defaultPhi: Math.PI / 4,
        defaultRadius: 1,
        caption: 'Fourier phase ramp e^{−ipΔx} translating a localized Dirac delta spike and quadratic phase e^{−ip²t/2} dispersing a wavepacket.'
      }
    }
  ]
};
