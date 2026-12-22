# Mathematics for Quantum Computing — Interactive Study Notes (Days 0–45)

A complete, interactive web curriculum covering **45 study days, 180 topics, and 1,260 subtopics** across six sequential phases—from foundational algebra and complex numbers to Hilbert spaces, quantum algorithms, open quantum systems, error correction (QEC/surface codes), and complexity theory—plus a dedicated **Day 00 Home Index** and **Difficulty Level Roadmap**.

## Highlights

- **Day 00 · 0.1 Index (Home Page)**: Default landing page with instant search, 6-phase filters, and direct one-click jumps to any Day (1–45), Topic (180), or Subtopic (`§01–§07`).
- **Day 00 · 0.2 Difficulty Levels**: All 180 topics organized across **Beginner**, **Intermediate**, **Advanced**, and **Research Level**, with prerequisites, goals, expandable subtopics, and direct lesson jump links.
- **Day-Wise Curriculum Side Slider**: Searchable collapsible drawer pinned with Day 00 on top followed by Days 01–45 and quick section/layer jumps (`L01–L04`).
- **7-Part Structured Notes per Topic**:
  1. Mathematical Definition & Intuition
  2. Role in Quantum Computing
  3. Step-by-Step Mathematical Working & Master Formula
  4. Standalone 4-Layer, 2-Qubit (`4×4`) Worked Example with `[User-Defined]`, `[Constant]`, and `[Formula-Defined]` value tags
  5. Matching Python Code & Expected Output (`Qiskit` / `PennyLane` / `NumPy`)
  6. Practical Quantum Computing Use-Case
  7. Quick Recap & Core Dirac Identities
- **Interactive Features**: KaTeX math rendering, 3D Bloch sphere & 2D phase visualizers, clickable semi-transparent SVG dependency trace lines, 7-language UI translation (including Hindi), and single-file standalone `.html` export.

## Curriculum Overview (6 Phases)

| Phase | Days | Domain |
| :--- | :--- | :--- |
| **Day 00** | 0.1–0.2 | Master Index (Home Page) & Difficulty Level Guide (Beginner → Research) |
| **Phase 1** | Days 1–7 | Foundational Math, Complex Numbers, Reversible Logic & Modular Arithmetic |
| **Phase 2** | Days 8–16 | Core Linear Algebra, Vector Spaces, Eigenvalues, Inner Products & Unitary Maps |
| **Phase 3** | Days 17–24 | Dirac Notation, Hilbert Spaces, Pauli Algebra, Tensor Products, SVD & Density Matrices |
| **Phase 4** | Days 25–31 | Probability, Distributions, Concentration Bounds, Shannon & von Neumann Entropy |
| **Phase 5** | Days 32–38 | Calculus, Parameter-Shift Gradients, Schrödinger ODE, QFT, Lie & Clifford Groups |
| **Phase 6** | Days 39–45 | Gate Synthesis, Grover/QPE/Shor, CPTP/Lindblad, QSVT, QEC/Surface Codes, BQP/QMA, MPS & Capstone |

## Local Development

**Prerequisites:** Node.js 20+ (Node 22 recommended)

```bash
# Install dependencies
npm install

# Run development server on http://localhost:3000
npm run dev

# Type-check with TypeScript
npm run lint

# Run curriculum & math verification tests
npm test

# Build production bundle into dist/
npm run build
```

## Docker Deployment

Using Docker:

```bash
docker build -t quantum-math-notes .
docker run -p 3000:3000 quantum-math-notes
```

Using Docker Compose:

```bash
docker compose up --build
```

Then open `http://localhost:3000`.

## Pushing to GitHub

If this folder is not yet linked to your GitHub remote:

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```

## License

MIT — see [`LICENSE`](LICENSE) for details.
