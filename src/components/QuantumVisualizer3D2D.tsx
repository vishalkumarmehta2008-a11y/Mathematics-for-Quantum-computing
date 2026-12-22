import React, { useEffect, useRef, useState } from 'react';
import { blochCoordinates, shorPeriodSequence, continuedFractionCoeffs } from '../utils/quantumMath';
import { SyllabusTopic } from '../types/syllabus';

interface QuantumVisualizer3D2DProps {
  topic: SyllabusTopic;
}

export const QuantumVisualizer3D2D: React.FC<QuantumVisualizer3D2DProps> = ({ topic }) => {
  const { visualizationConfig } = topic;
  const [theta, setTheta] = useState<number>(visualizationConfig.defaultTheta);
  const [phi, setPhi] = useState<number>(visualizationConfig.defaultPhi);
  const [radius, setRadius] = useState<number>(visualizationConfig.defaultRadius);
  const [rootsN, setRootsN] = useState<number>(4);
  const [modBase, setModBase] = useState<number>(visualizationConfig.modBase ?? 7);
  const [modN, setModN] = useState<number>(visualizationConfig.modN ?? 15);
  const [cameraYaw, setCameraYaw] = useState<number>(0.62);
  const [cameraPitch, setCameraPitch] = useState<number>(0.38);

  const canvas3dRef = useRef<HTMLCanvasElement | null>(null);
  const canvas2dRef = useRef<HTMLCanvasElement | null>(null);
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    setTheta(visualizationConfig.defaultTheta);
    setPhi(visualizationConfig.defaultPhi);
    setRadius(visualizationConfig.defaultRadius);
    if (visualizationConfig.modBase) setModBase(visualizationConfig.modBase);
    if (visualizationConfig.modN) setModN(visualizationConfig.modN);
  }, [topic.id, visualizationConfig]);

  const bloch = blochCoordinates(theta, phi);

  // On-demand 3D Bloch Sphere & Complex Vector Space Renderer
  useEffect(() => {
    const canvas = canvas3dRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    // Subtle scientific grid background
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, width, height);

    const cx = width * 0.5;
    const cy = height * 0.52;
    const R = Math.min(width, height) * 0.36;

    // 3D to 2D orthographic-perspective projection helper
    const project3D = (x: number, y: number, z: number) => {
      // Quantum convention: Z is vertical, X is front-left, Y is front-right
      const cosY = Math.cos(cameraYaw);
      const sinY = Math.sin(cameraYaw);
      const cosP = Math.cos(cameraPitch);
      const sinP = Math.sin(cameraPitch);

      const rx = x * cosY - y * sinY;
      const ry = x * sinY + y * cosY;
      const rz = z;

      const screenX = cx + ry * R;
      const screenY = cy - (rz * cosP - rx * sinP) * R;
      const depth = rz * sinP + rx * cosP;
      return { screenX, screenY, depth };
    };

    // Draw outer sphere silhouette
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Draw 3D latitude & longitude wireframe circles
    const drawCircle3D = (
      pointFn: (t: number) => [number, number, number],
      strokeStyle: string,
      dashed = false
    ) => {
      ctx.beginPath();
      if (dashed) ctx.setLineDash([4, 4]);
      else ctx.setLineDash([]);
      const steps = 64;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * Math.PI * 2;
        const [px, py, pz] = pointFn(t);
        const { screenX, screenY } = project3D(px, py, pz);
        if (i === 0) ctx.moveTo(screenX, screenY);
        else ctx.lineTo(screenX, screenY);
      }
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.setLineDash([]);
    };

    // Equator (XY plane)
    drawCircle3D((t) => [Math.cos(t), Math.sin(t), 0], 'rgba(56, 189, 248, 0.4)', false);
    // XZ Meridian
    drawCircle3D((t) => [Math.cos(t), 0, Math.sin(t)], 'rgba(148, 163, 184, 0.25)', true);
    // YZ Meridian
    drawCircle3D((t) => [0, Math.cos(t), Math.sin(t)], 'rgba(148, 163, 184, 0.25)', true);

    // Coordinate Axes X, Y, Z
    const axes: { label: string; vec: [number, number, number]; color: string }[] = [
      { label: '|0⟩ (+Z)', vec: [0, 0, 1.15], color: '#38BDF8' },
      { label: '|1⟩ (-Z)', vec: [0, 0, -1.15], color: '#94A3B8' },
      { label: '|+⟩ (+X)', vec: [1.15, 0, 0], color: '#34D399' },
      { label: '|+i⟩ (+Y)', vec: [0, 1.15, 0], color: '#FBBF24' },
    ];

    axes.forEach((ax) => {
      const origin = project3D(0, 0, 0);
      const tip = project3D(ax.vec[0], ax.vec[1], ax.vec[2]);
      ctx.beginPath();
      ctx.moveTo(origin.screenX, origin.screenY);
      ctx.lineTo(tip.screenX, tip.screenY);
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = ax.color;
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.fillText(ax.label, tip.screenX - 18, tip.screenY - 6);
    });

    // Draw equatorial projection and vertical drop line of active Bloch vector
    const origin2D = project3D(0, 0, 0);
    const eqProj2D = project3D(bloch.x * radius, bloch.y * radius, 0);
    const stateTip2D = project3D(bloch.x * radius, bloch.y * radius, bloch.z * radius);

    ctx.beginPath();
    ctx.setLineDash([3, 3]);
    ctx.moveTo(origin2D.screenX, origin2D.screenY);
    ctx.lineTo(eqProj2D.screenX, eqProj2D.screenY);
    ctx.lineTo(stateTip2D.screenX, stateTip2D.screenY);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
    ctx.lineWidth = 1.25;
    ctx.stroke();
    ctx.setLineDash([]);

    // Active 3D Quantum State Vector |ψ⟩
    ctx.beginPath();
    ctx.moveTo(origin2D.screenX, origin2D.screenY);
    ctx.lineTo(stateTip2D.screenX, stateTip2D.screenY);
    ctx.strokeStyle = '#0EA5E9';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(stateTip2D.screenX, stateTip2D.screenY, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#38BDF8';
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // State vector label
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '600 12px "IBM Plex Mono", monospace';
    ctx.fillText('|ψ(θ, φ)⟩', stateTip2D.screenX + 10, stateTip2D.screenY + 4);
  }, [theta, phi, radius, cameraYaw, cameraPitch, bloch.x, bloch.y, bloch.z]);

  // On-demand 2D Companion Graph (Argand Plane / Roots of Unity / Shor Periodicity)
  useEffect(() => {
    const canvas = canvas2dRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    const mode = visualizationConfig.mode;

    if (mode === 'shor-periodicity' || mode === 'reversible-modular') {
      // Draw Modular Exponentiation Periodicity Bar & Curve Plot (f(x) = a^x mod N)
      const safeBase = Math.max(2, modBase);
      const safeN = Math.max(3, modN);
      const { sequence, period } = shorPeriodSequence(safeBase, safeN, 12);

      const padL = 42;
      const padR = 20;
      const padT = 28;
      const padB = 38;
      const plotW = width - padL - padR;
      const plotH = height - padT - padB;

      // Axes
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + plotH);
      ctx.lineTo(padL + plotW, padT + plotH);
      ctx.stroke();

      ctx.fillStyle = '#475569';
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.fillText(
        `f(x) = ${safeBase}^x mod ${safeN}  (Detected Period r = ${period || 'N/A'})`,
        padL,
        18
      );

      const stepX = plotW / Math.max(1, sequence.length - 1);
      ctx.beginPath();
      sequence.forEach((pt, idx) => {
        const px = padL + idx * stepX;
        const py = padT + plotH - (pt.val / safeN) * (plotH - 12);
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 2;
      ctx.stroke();

      sequence.forEach((pt, idx) => {
        const px = padL + idx * stepX;
        const py = padT + plotH - (pt.val / safeN) * (plotH - 12);
        const isPeakOne = pt.val === 1;
        ctx.beginPath();
        ctx.arc(px, py, isPeakOne ? 5.5 : 4, 0, Math.PI * 2);
        ctx.fillStyle = isPeakOne ? '#059669' : '#0284C7';
        ctx.fill();

        ctx.fillStyle = '#0F172A';
        ctx.font = '500 10px "IBM Plex Mono", monospace';
        ctx.fillText(`${pt.val}`, px - 6, py - 8);
        ctx.fillStyle = '#64748B';
        ctx.fillText(`x=${pt.x}`, px - 10, padT + plotH + 16);
      });
    } else {
      // Draw 2D Argand Complex Plane & Nth Roots of Unity / Phasor Geometry
      const cx = width * 0.5;
      const cy = height * 0.52;
      const R = Math.min(width, height) * 0.36;

      // Grid axes
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(16, cy);
      ctx.lineTo(width - 16, cy);
      ctx.moveTo(cx, 16);
      ctx.lineTo(cx, height - 16);
      ctx.stroke();

      // Unit Circle S^1
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // If euler-roots mode, draw Nth roots of unity polygon
      if (mode === 'euler-roots') {
        ctx.beginPath();
        for (let k = 0; k <= rootsN; k++) {
          const ang = (2 * Math.PI * (k % rootsN)) / rootsN;
          const rx = cx + R * Math.cos(ang);
          const ry = cy - R * Math.sin(ang);
          if (k === 0) ctx.moveTo(rx, ry);
          else ctx.lineTo(rx, ry);
        }
        ctx.strokeStyle = 'rgba(5, 150, 105, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        for (let k = 0; k < rootsN; k++) {
          const ang = (2 * Math.PI * k) / rootsN;
          const rx = cx + R * Math.cos(ang);
          const ry = cy - R * Math.sin(ang);
          ctx.beginPath();
          ctx.arc(rx, ry, 4, 0, Math.PI * 2);
          ctx.fillStyle = '#059669';
          ctx.fill();
          ctx.fillStyle = '#065F46';
          ctx.font = '500 10px "IBM Plex Mono", monospace';
          ctx.fillText(`ω^${k}`, rx + 6, ry - 4);
        }
      }

      // Draw active complex vector z = r e^(i phi) and its conjugate z* = r e^(-i phi)
      const re = radius * Math.cos(phi);
      const im = radius * Math.sin(phi);
      const tipX = cx + re * R;
      const tipY = cy - im * R;
      const conjY = cy + im * R;

      // Conjugate vector z*
      ctx.beginPath();
      ctx.setLineDash([4, 4]);
      ctx.moveTo(cx, cy);
      ctx.lineTo(tipX, conjY);
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);

      // Projections onto Re and Im axes
      ctx.beginPath();
      ctx.moveTo(tipX, cy);
      ctx.lineTo(tipX, tipY);
      ctx.strokeStyle = 'rgba(2, 132, 199, 0.4)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Primary vector z
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(tipX, tipY);
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(tipX, tipY, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#0284C7';
      ctx.fill();

      ctx.fillStyle = '#0F172A';
      ctx.font = '600 11px "IBM Plex Mono", monospace';
      ctx.fillText(
        `z = ${re.toFixed(2)} ${im >= 0 ? '+' : '-'} ${Math.abs(im).toFixed(2)}i`,
        16,
        20
      );
      ctx.fillStyle = '#B45309';
      ctx.fillText(
        `z* = ${re.toFixed(2)} ${-im >= 0 ? '+' : '-'} ${Math.abs(im).toFixed(2)}i`,
        tipX + 6,
        conjY + 12
      );
      ctx.fillStyle = '#475569';
      ctx.fillText('Re(ℂ)', width - 44, cy - 6);
      ctx.fillText('Im(ℂ)', cx + 6, 22);
    }
  }, [theta, phi, radius, rootsN, modBase, modN, visualizationConfig.mode]);

  const cfSample = continuedFractionCoeffs(43, 64);

  return (
    <section
      aria-label="Interactive 3D and 2D Quantum Mathematical Sandbox"
      className="bg-white border border-slate-200 rounded-xl p-5 my-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-5 border-b border-slate-200">
        <div>
          <p className="text-xs font-mono text-slate-500">
            Interactive 3D Bloch Sphere &amp; 2D Argand / Modular Periodicity Sandbox
          </p>
          <h3 className="text-lg font-semibold text-slate-900 mt-0.5">
            {visualizationConfig.caption}
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono text-emerald-700">
          <span>● NOMINAL UNIT NORM: {(bloch.p0 + bloch.p1).toFixed(4)}</span>
          <span aria-hidden="true">·</span>
          <span>P(|0⟩)={(bloch.p0 * 100).toFixed(1)}%</span>
          <span aria-hidden="true">·</span>
          <span>P(|1⟩)={(bloch.p1 * 100).toFixed(1)}%</span>
        </div>
      </div>

      {/* Two-Zone Sandbox Layout: 65% Interactive Visual Stage | 35% Control & Concept Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Zone: 3D + 2D Dual Canvases (8 cols) */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col bg-slate-900 rounded-lg overflow-hidden border border-slate-800">
            <div className="flex items-center justify-between px-3 py-2 bg-slate-950/70 text-xs font-mono text-slate-300">
              <span>3D Bloch Sphere &amp; Hilbert Vector</span>
              <span className="text-slate-400">Drag to Orbit 3D</span>
            </div>
            <canvas
              ref={canvas3dRef}
              data-testid="bloch-3d-canvas"
              width={360}
              height={290}
              onMouseDown={(e) => {
                dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
              }}
              onMouseMove={(e) => {
                if (!dragRef.current.active) return;
                const dx = e.clientX - dragRef.current.lastX;
                const dy = e.clientY - dragRef.current.lastY;
                dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
                setCameraYaw((prev) => prev + dx * 0.012);
                setCameraPitch((prev) => Math.max(-1.2, Math.min(1.2, prev + dy * 0.012)));
              }}
              onMouseUp={() => {
                dragRef.current.active = false;
              }}
              onMouseLeave={() => {
                dragRef.current.active = false;
              }}
              className="w-full h-[270px] cursor-grab active:cursor-grabbing"
            />
          </div>

          <div className="flex flex-col bg-white rounded-lg overflow-hidden border border-slate-200">
            <div className="flex items-center justify-between px-3 py-2 bg-slate-50 border-b border-slate-200 text-xs font-mono text-slate-700">
              <span>
                {visualizationConfig.mode === 'shor-periodicity' ||
                visualizationConfig.mode === 'reversible-modular'
                  ? '2D Modular Periodicity a^x mod N'
                  : '2D Argand Complex Plane & Roots of Unity'}
              </span>
              <span className="text-slate-500">Live Projection</span>
            </div>
            <canvas
              ref={canvas2dRef}
              data-testid="argand-2d-canvas"
              width={360}
              height={290}
              className="w-full h-[270px]"
            />
          </div>
        </div>

        {/* Right Zone: Control & Concept Deck (4 cols) */}
        <div className="lg:col-span-4 flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-4">
          <div className="space-y-3.5">
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="slider-theta">Polar Angle θ (rad / deg)</label>
                <span className="font-mono tabular-nums text-sky-700">
                  {theta.toFixed(3)} rad ({((theta * 180) / Math.PI).toFixed(1)}°)
                </span>
              </div>
              <input
                id="slider-theta"
                type="range"
                min={0}
                max={3.1416}
                step={0.02}
                value={theta}
                onChange={(e) => setTheta(parseFloat(e.target.value))}
                className="w-full accent-sky-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="slider-phi">Azimuthal Phase φ (rad / deg)</label>
                <span className="font-mono tabular-nums text-sky-700">
                  {phi.toFixed(3)} rad ({((phi * 180) / Math.PI).toFixed(1)}°)
                </span>
              </div>
              <input
                id="slider-phi"
                type="range"
                min={-3.1416}
                max={3.1416}
                step={0.02}
                value={phi}
                onChange={(e) => setPhi(parseFloat(e.target.value))}
                className="w-full accent-sky-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <label htmlFor="slider-radius">Amplitude Modulus r = |z|</label>
                <span className="font-mono tabular-nums text-sky-700">
                  r = {radius.toFixed(2)} (r² = {(radius * radius).toFixed(2)})
                </span>
              </div>
              <input
                id="slider-radius"
                type="range"
                min={0.2}
                max={1.0}
                step={0.05}
                value={radius}
                onChange={(e) => setRadius(parseFloat(e.target.value))}
                className="w-full accent-sky-600"
              />
            </div>

            {visualizationConfig.mode === 'euler-roots' && (
              <div>
                <div className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <label htmlFor="slider-roots">Nth Roots of Unity (N)</label>
                  <span className="font-mono tabular-nums text-emerald-700">N = {rootsN}</span>
                </div>
                <input
                  id="slider-roots"
                  type="range"
                  min={2}
                  max={12}
                  step={1}
                  value={rootsN}
                  onChange={(e) => setRootsN(parseInt(e.target.value, 10))}
                  className="w-full accent-emerald-600"
                />
              </div>
            )}

            {(visualizationConfig.mode === 'shor-periodicity' ||
              visualizationConfig.mode === 'reversible-modular') && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <label
                    htmlFor="select-mod-base"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Coprime Base a
                  </label>
                  <select
                    id="select-mod-base"
                    value={modBase}
                    onChange={(e) => setModBase(parseInt(e.target.value, 10))}
                    className="w-full text-xs font-mono bg-white border border-slate-300 rounded px-2 py-1.5"
                  >
                    <option value={2}>a = 2</option>
                    <option value={4}>a = 4</option>
                    <option value={7}>a = 7</option>
                    <option value={8}>a = 8</option>
                    <option value={11}>a = 11</option>
                    <option value={13}>a = 13</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="select-mod-n"
                    className="block text-xs font-medium text-slate-700 mb-1"
                  >
                    Modulus N
                  </label>
                  <select
                    id="select-mod-n"
                    value={modN}
                    onChange={(e) => setModN(parseInt(e.target.value, 10))}
                    className="w-full text-xs font-mono bg-white border border-slate-300 rounded px-2 py-1.5"
                  >
                    <option value={15}>N = 15 (3×5)</option>
                    <option value={21}>N = 21 (3×7)</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Preset Quantum Gate Buttons */}
          <div className="pt-2 border-t border-slate-200">
            <p className="text-xs font-medium text-slate-600 mb-2">Apply Quantum State Presets</p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setTheta(Math.PI / 2);
                  setPhi(0);
                  setRadius(1.0);
                }}
                className="px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded hover:border-sky-600 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0"
              >
                |+⟩ (θ=π/2, φ=0)
              </button>
              <button
                type="button"
                onClick={() => {
                  setTheta(Math.PI / 2);
                  setPhi(Math.PI / 2);
                  setRadius(1.0);
                }}
                className="px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded hover:border-sky-600 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0"
              >
                |+i⟩ (S-Gate φ=π/2)
              </button>
              <button
                type="button"
                onClick={() => {
                  setTheta(Math.PI / 3);
                  setPhi(Math.PI / 4);
                  setRadius(1.0);
                }}
                className="px-2.5 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded hover:border-sky-600 hover:text-sky-700 transition-colors whitespace-nowrap shrink-0"
              >
                T-Phase (θ=π/3, φ=π/4)
              </button>
              <button
                type="button"
                onClick={() => {
                  setTheta(visualizationConfig.defaultTheta);
                  setPhi(visualizationConfig.defaultPhi);
                  setRadius(visualizationConfig.defaultRadius);
                }}
                className="px-2.5 py-1.5 text-xs font-mono bg-slate-200 text-slate-800 rounded hover:bg-slate-300 transition-colors whitespace-nowrap shrink-0"
              >
                Reset Topic Default
              </button>
            </div>
          </div>

          {/* Live Telemetry Readout */}
          <div className="bg-white border border-slate-200 rounded p-2.5 text-xs font-mono space-y-1 tabular-nums">
            <div className="text-slate-500">
              Bloch (x, y, z): ({bloch.x.toFixed(3)}, {bloch.y.toFixed(3)}, {bloch.z.toFixed(3)})
            </div>
            <div className="text-slate-800">
              α = cos(θ/2) = {bloch.alpha.re.toFixed(4)}
            </div>
            <div className="text-sky-700">
              β = e^(iφ)sin(θ/2) = {bloch.beta.re.toFixed(4)} {bloch.beta.im >= 0 ? '+' : '-'}{' '}
              {Math.abs(bloch.beta.im).toFixed(4)}i
            </div>
            {topic.dayNumber === 6 && (
              <div className="text-emerald-700 pt-1 border-t border-slate-100">
                CF(43/64) = [{cfSample.coeffs.join('; ')}] → p₂/q₂ = 2/3 (r=3)
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
