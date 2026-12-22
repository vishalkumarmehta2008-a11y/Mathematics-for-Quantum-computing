import React, { useEffect, useState, useCallback } from 'react';

export interface TraceConnection {
  id: string;
  traceId: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
}

interface DependencyLineOverlayProps {
  activeTraceIds: string[];
}

const TRACE_PALETTE = [
  'rgba(2, 132, 199, 0.34)',   // Cerulean Azure (low alpha for 100% text readability)
  'rgba(5, 150, 105, 0.34)',   // Nominal Emerald
  'rgba(217, 119, 6, 0.34)',   // Marigold Amber
  'rgba(220, 38, 38, 0.32)',   // Coral Red
  'rgba(13, 148, 136, 0.34)',  // Teal
];

export const DependencyLineOverlay: React.FC<DependencyLineOverlayProps> = ({
  activeTraceIds,
}) => {
  const [connections, setConnections] = useState<TraceConnection[]>([]);
  const [docSize, setDocSize] = useState<{ width: number; height: number }>({
    width: 1440,
    height: 2400,
  });

  const computeLines = useCallback(() => {
    if (activeTraceIds.length === 0) {
      setConnections([]);
      return;
    }

    const scrollX = window.scrollX || window.pageXOffset;
    const scrollY = window.scrollY || window.pageYOffset;
    const nextConnections: TraceConnection[] = [];

    activeTraceIds.forEach((traceId, colorIdx) => {
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>(`[data-trace-id="${traceId}"]`)
      );
      if (nodes.length < 2) return;

      const color = TRACE_PALETTE[colorIdx % TRACE_PALETTE.length];
      const centers = nodes.map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          x: rect.left + scrollX + rect.width / 2,
          y: rect.top + scrollY + rect.height / 2,
        };
      });

      // Connect origin node to all related occurrences and sequential chain
      for (let i = 0; i < centers.length - 1; i++) {
        nextConnections.push({
          id: `${traceId}-chain-${i}`,
          traceId,
          x1: centers[i].x,
          y1: centers[i].y,
          x2: centers[i + 1].x,
          y2: centers[i + 1].y,
          color,
        });
        if (i > 0) {
          nextConnections.push({
            id: `${traceId}-hub-${i}`,
            traceId,
            x1: centers[0].x,
            y1: centers[0].y,
            x2: centers[i + 1].x,
            y2: centers[i + 1].y,
            color,
          });
        }
      }
    });

    setDocSize({
      width: Math.max(document.documentElement.scrollWidth, window.innerWidth),
      height: Math.max(document.documentElement.scrollHeight, window.innerHeight),
    });
    setConnections(nextConnections);
  }, [activeTraceIds]);

  useEffect(() => {
    computeLines();
    const handleResizeOrScroll = () => computeLines();
    window.addEventListener('resize', handleResizeOrScroll);
    window.addEventListener('scroll', handleResizeOrScroll, { passive: true });
    const timer = window.setTimeout(computeLines, 220);
    return () => {
      window.removeEventListener('resize', handleResizeOrScroll);
      window.removeEventListener('scroll', handleResizeOrScroll);
      window.clearTimeout(timer);
    };
  }, [computeLines]);

  if (connections.length === 0) {
    return null;
  }

  return (
    <svg
      data-testid="dependency-line-svg"
      width={docSize.width}
      height={docSize.height}
      className="pointer-events-none absolute top-0 left-0 z-30"
      style={{ mixBlendMode: 'multiply' }}
      aria-hidden="true"
    >
      <defs>
        <marker
          id="trace-dot"
          viewBox="0 0 8 8"
          refX="4"
          refY="4"
          markerWidth="5"
          markerHeight="5"
        >
          <circle cx="4" cy="4" r="3" fill="rgba(2, 132, 199, 0.45)" />
        </marker>
      </defs>
      {connections.map((conn) => {
        const dx = conn.x2 - conn.x1;
        const dy = conn.y2 - conn.y1;
        const curveOffset = Math.min(90, Math.max(28, Math.abs(dy) * 0.22));
        const cx1 = conn.x1 + dx * 0.25 + curveOffset;
        const cy1 = conn.y1 + dy * 0.2;
        const cx2 = conn.x1 + dx * 0.75 + curveOffset;
        const cy2 = conn.y1 + dy * 0.8;
        const pathD = `M ${conn.x1} ${conn.y1} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${conn.x2} ${conn.y2}`;

        return (
          <g key={conn.id}>
            <path
              d={pathD}
              fill="none"
              stroke={conn.color}
              strokeWidth={1.75}
              strokeDasharray="5 3"
              markerStart="url(#trace-dot)"
              markerEnd="url(#trace-dot)"
            />
          </g>
        );
      })}
    </svg>
  );
};
