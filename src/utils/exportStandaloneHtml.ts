import { DayModule } from '../types/syllabus';

export function buildStandaloneHtml(days: DayModule[]): string {
  const serializedData = JSON.stringify(days);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mathematics for Quantum Computing — Complete Interactive Notes (Days 1–45)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" crossorigin="anonymous" />
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js" crossorigin="anonymous"></script>
  <style>
    :root {
      --bg: #F8FAFC;
      --surface: #FFFFFF;
      --text: #0F172A;
      --muted: #475569;
      --border: #E2E8F0;
      --accent: #0284C7;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: var(--bg);
      color: var(--text);
      font-family: 'Plus Jakarta Sans', sans-serif;
      line-height: 1.6;
    }
    header {
      position: sticky;
      top: 0;
      z-index: 40;
      background: rgba(255,255,255,0.95);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border);
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    .container { max-width: 1240px; margin: 0 auto; padding: 24px; }
    .card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 24px;
    }
    .trace-token {
      cursor: pointer;
      border-bottom: 1.5px dashed rgba(2, 132, 199, 0.6);
      padding: 1px 4px;
      border-radius: 3px;
      background: transparent;
      border-top: none;
      border-left: none;
      border-right: none;
      font-family: 'IBM Plex Mono', monospace;
    }
    .trace-token:hover, .trace-token.active {
      background: rgba(2, 132, 199, 0.14);
    }
    pre {
      background: #0F172A;
      color: #F8FAFC;
      padding: 16px;
      border-radius: 8px;
      overflow-x: auto;
      font-family: 'IBM Plex Mono', monospace;
      font-size: 13px;
    }
    .btn {
      cursor: pointer;
      padding: 8px 14px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: #fff;
      font-weight: 600;
      font-size: 13px;
    }
    .btn-primary {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
    }
    #trace-svg {
      position: absolute;
      top: 0;
      left: 0;
      pointer-events: none;
      z-index: 30;
      mix-blend-mode: multiply;
    }
  </style>
</head>
<body>
  <svg id="trace-svg"></svg>
  <header>
    <div style="font-family:'Fraunces',serif;font-weight:700;font-size:18px;">
      Quantum Mathematics Curriculum (Days 1–45 Complete)
    </div>
    <div id="google_translate_element"></div>
    <button class="btn btn-primary" onclick="clearAllLines()">Clear All Lines</button>
  </header>
  <div class="container">
    <div id="day-tabs" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;"></div>
    <div id="content-area"></div>
  </div>
  <script>
    const SYLLABUS = ${serializedData};
    let activeDay = 1;
    const activeTraces = new Set();

    function renderMath(tex, displayMode = false) {
      if (window.katex) {
        try { return window.katex.renderToString(tex, { displayMode, throwOnError: false }); }
        catch (e) { return tex; }
      }
      return tex;
    }

    function toggleTrace(traceId) {
      if (activeTraces.has(traceId)) activeTraces.delete(traceId);
      else activeTraces.add(traceId);
      drawTraceLines();
    }

    function clearAllLines() {
      activeTraces.clear();
      drawTraceLines();
    }

    function drawTraceLines() {
      const svg = document.getElementById('trace-svg');
      svg.setAttribute('width', document.documentElement.scrollWidth);
      svg.setAttribute('height', document.documentElement.scrollHeight);
      svg.innerHTML = '';
      const scrollX = window.scrollX;
      const scrollY = window.scrollY;
      activeTraces.forEach((traceId) => {
        const els = Array.from(document.querySelectorAll('[data-trace-id="' + traceId + '"]'));
        if (els.length < 2) return;
        const pts = els.map(el => {
          const r = el.getBoundingClientRect();
          return { x: r.left + scrollX + r.width / 2, y: r.top + scrollY + r.height / 2 };
        });
        for (let i = 0; i < pts.length - 1; i++) {
          const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          const d = 'M ' + pts[i].x + ' ' + pts[i].y + ' C ' + (pts[i].x + 40) + ' ' + pts[i].y + ', ' + (pts[i+1].x + 40) + ' ' + pts[i+1].y + ', ' + pts[i+1].x + ' ' + pts[i+1].y;
          p.setAttribute('d', d);
          p.setAttribute('fill', 'none');
          p.setAttribute('stroke', 'rgba(2, 132, 199, 0.34)');
          p.setAttribute('stroke-width', '1.8');
          p.setAttribute('stroke-dasharray', '5 3');
          svg.appendChild(p);
        }
      });
    }

    function renderApp() {
      const tabs = document.getElementById('day-tabs');
      tabs.innerHTML = SYLLABUS.map(d =>
        '<button class="btn ' + (d.dayNumber === activeDay ? 'btn-primary' : '') + '" onclick="activeDay=' + d.dayNumber + ';clearAllLines();renderApp()">Day ' + String(d.dayNumber).padStart(2, '0') + '</button>'
      ).join('');

      const dayObj = SYLLABUS.find(d => d.dayNumber === activeDay);
      const area = document.getElementById('content-area');
      area.innerHTML = dayObj.topics.map(t => \`
        <div class="card">
          <h2>Day \${String(t.dayNumber).padStart(2, '0')} · Topic \${t.topicNumber}: \${t.title}</h2>
          <p><strong>1. Definition:</strong> \${t.definition.intuition}</p>
          <div>\${renderMath(t.definition.formalLatex, true)}</div>
          <p><strong>2. Role in Quantum Computing:</strong> \${t.roleInQuantum.narrative}</p>
          <div>\${renderMath(t.roleInQuantum.coreIdentityLatex, true)}</div>
          <h3>3. Step-by-Step Mathematical Working & Formula</h3>
          <div>\${renderMath(t.stepByStepMath.masterFormulaLatex, true)}</div>
          \${t.stepByStepMath.steps.map(s => \`
            <div style="margin:12px 0;padding:12px;border:1px solid #E2E8F0;border-radius:8px;">
              <strong>Step \${s.stepNumber}: \${s.title}</strong>
              <div>\${renderMath(s.formulaLatex, true)}</div>
              <p>\${s.explanation}</p>
              <div>\${s.traceIds.map(id => '<button class="trace-token" data-trace-id="' + id + '" onclick="toggleTrace(\\'' + id + '\\')">Trace: ' + id + '</button>').join(' ')}</div>
            </div>
          \`).join('')}
          <h3>4. Real-Life Quantum Computing Example & Full 4-Layer 2-Qubit Solution</h3>
          <p><strong>\${t.workedExample.problemTitle}:</strong> \${t.workedExample.scenarioDescription}</p>
          \${t.workedExample.layers.map(l => \`
            <div style="margin:12px 0;padding:14px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;">
              <strong>Layer \${l.layerNumber}: \${l.title}</strong>
              <div>\${renderMath(l.matrixLatex, true)}</div>
              <div>\${renderMath(l.fullFormulaLatex, true)}</div>
              <div>\${renderMath(l.outputStateLatex, true)}</div>
              <div>\${l.traceTokens.map(tk => '<button class="trace-token" data-trace-id="' + tk.tokenId + '" onclick="toggleTrace(\\'' + tk.tokenId + '\\')">' + tk.label + '</button>').join(' ')}</div>
            </div>
          \`).join('')}
          <h3>5. Python Implementation & Expected Output (\${t.pythonImplementation.library})</h3>
          <pre>\${t.pythonImplementation.code}</pre>
          <pre>\${t.pythonImplementation.expectedOutput}</pre>
          <h3>6. Quantum Computing Use-Case: \${t.useCase.title}</h3>
          <p>\${t.useCase.libraryMapping} \${t.useCase.algorithmicRole}</p>
          <h3>7. Small Recap</h3>
          <ul>\${t.recap.map(r => '<li>' + r + '</li>').join('')}</ul>
        </div>
      \`).join('');
    }

    window.addEventListener('load', renderApp);
    window.addEventListener('resize', drawTraceLines);
  </script>
  <script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"></script>
  <script>
    function googleTranslateElementInit() {
      new google.translate.TranslateElement({pageLanguage: 'en'}, 'google_translate_element');
    }
  </script>
</body>
</html>`;
}
