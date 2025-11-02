'use client';

import { useState } from 'react';
import { useTypographyStore } from '@/lib/store/typography';
import { BreakpointId, DEFAULT_BREAKPOINTS } from '@/lib/types/typography';

const SAMPLE_TEXT = `I am so filled with my knowledge that it is as if I have been living on trillions and trillions of planets like this Earth for a hundred trillion billion years, this world is absolutely clear to me, and I am looking for only one thing here - peace, tranquility and this harmony, from merging with the infinitely eternal, from contemplating the great fractal similarity and from this wonderful unity of being, infinitely eternal, wherever you look, even though it is infinitely small, even though it is infinitely big, do you understand?`;

export function TypographyPreview() {
  const [activeBreakpoint, setActiveBreakpoint] = useState<BreakpointId>('desktop');
  const { doc, getResolvedStyleValue } = useTypographyStore();
  
  const breakpoints: BreakpointId[] = ['desktop', 'laptop', 'tablet', 'phone'];

  return (
    <div className="flex flex-col h-full">
      {/* Breakpoint selector */}
      <header className="p-6 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
            Live Preview
          </h2>
          <div className="flex rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 p-1">
            {breakpoints.map((bp) => (
              <button
                key={bp}
                onClick={() => setActiveBreakpoint(bp)}
                className={`
                  px-3 py-1.5 text-sm font-medium rounded-md transition-colors
                  ${activeBreakpoint === bp
                    ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-sm'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }
                `}
              >
                {DEFAULT_BREAKPOINTS[bp].label}
              </button>
            ))}
          </div>
        </div>
        
        {/* Current breakpoint info */}
        <div className="mt-3 flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
          <span>
            Width: {DEFAULT_BREAKPOINTS[activeBreakpoint].widthPx}px
          </span>
          <span>
            Base: {doc.base[activeBreakpoint].sizePx}px / {doc.base[activeBreakpoint].lineHeightPct}%
          </span>
        </div>
      </header>

      {/* Preview content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          {/* Preview container with dynamic width */}
          <div 
            className="mx-auto bg-white dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800 p-8 shadow-sm transition-all duration-300"
            style={{ 
              maxWidth: `${DEFAULT_BREAKPOINTS[activeBreakpoint].widthPx}px`,
              width: '100%'
            }}
          >
            {/* Style previews */}
            <div className="space-y-6">
              {doc.styles.map((style) => {
                const resolved = getResolvedStyleValue(style.id, activeBreakpoint);
                
                return (
                  <div key={style.id} className="group">
                    {/* Style label */}
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        {style.name}
                      </span>
                      <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
                        {resolved.sizePx}px • {resolved.lineHeightPct}% • ×{resolved.ratioToBase.toFixed(3)}
                      </span>
                    </div>
                    
                    {/* Sample text */}
                    <p 
                      className="text-zinc-900 dark:text-zinc-100 leading-none"
                      style={{
                        fontSize: `${resolved.sizePx}px`,
                        lineHeight: `${resolved.lineHeightPct}%`,
                      }}
                    >
                      {SAMPLE_TEXT}
                    </p>
                  </div>
                );
              })}
            </div>
            
            {/* Empty state */}
            {doc.styles.length === 0 && (
              <div className="text-center py-12">
                <p className="text-zinc-500 dark:text-zinc-400">
                  No text styles defined yet. Add some in the controls panel.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}