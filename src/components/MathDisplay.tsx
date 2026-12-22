import React, { useEffect, useState } from 'react';

declare global {
  interface Window {
    katex?: {
      renderToString: (tex: string, options?: { displayMode?: boolean; throwOnError?: boolean }) => string;
    };
  }
}

interface MathDisplayProps {
  latex: string;
  displayMode?: boolean;
  traceId?: string;
  activeTraceIds?: string[];
  onToggleTrace?: (traceId: string) => void;
  className?: string;
}

export const MathDisplay: React.FC<MathDisplayProps> = ({
  latex,
  displayMode = false,
  traceId,
  activeTraceIds = [],
  onToggleTrace,
  className = '',
}) => {
  const [katexReady, setKatexReady] = useState<boolean>(Boolean(window.katex));

  useEffect(() => {
    if (window.katex) {
      setKatexReady(true);
      return;
    }
    const interval = window.setInterval(() => {
      if (window.katex) {
        setKatexReady(true);
        window.clearInterval(interval);
      }
    }, 80);
    return () => window.clearInterval(interval);
  }, []);

  let renderedHtml = '';
  if (katexReady && window.katex) {
    try {
      renderedHtml = window.katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
      });
    } catch {
      renderedHtml = '';
    }
  }

  const isActive = traceId ? activeTraceIds.includes(traceId) : false;

  if (traceId && onToggleTrace) {
    return (
      <button
        type="button"
        data-trace-id={traceId}
        onClick={() => onToggleTrace(traceId)}
        title={`Click to trace formula dependency (${traceId})`}
        className={`trace-token text-left inline-block ${
          isActive ? 'trace-token-active' : ''
        } ${displayMode ? 'w-full py-1.5 px-2 my-1' : ''} ${className}`}
      >
        {renderedHtml ? (
          <span dangerouslySetInnerHTML={{ __html: renderedHtml }} />
        ) : (
          <code className="font-mono text-xs text-slate-800">{latex}</code>
        )}
      </button>
    );
  }

  return (
    <span
      className={`${displayMode ? 'block my-2 overflow-x-auto' : 'inline-block'} ${className}`}
    >
      {renderedHtml ? (
        <span dangerouslySetInnerHTML={{ __html: renderedHtml }} />
      ) : (
        <code className="font-mono text-xs text-slate-800">{latex}</code>
      )}
    </span>
  );
};
