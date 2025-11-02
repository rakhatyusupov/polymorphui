'use client';

import { useState } from 'react';
import { useTypographyStore } from '@/lib/store/typography';
import { BreakpointId, DEFAULT_BREAKPOINTS } from '@/lib/types/typography';
import { Monitor, Laptop, DeviceTablet, DeviceMobile } from '@phosphor-icons/react';

const SAMPLE_TEXT = `I am so filled with my knowledge that it is as if I have been living on trillions and trillions of planets like this Earth for a hundred trillion billion years, this world is absolutely clear to me, and I am looking for only one thing here - peace, tranquility and this harmony, from merging with the infinitely eternal, from contemplating the great fractal similarity and from this wonderful unity of being, infinitely eternal, wherever you look, even though it is infinitely small, even though it is infinitely big, do you understand?`;

const BREAKPOINT_ICONS = {
  desktop: Monitor,
  laptop: Laptop,
  tablet: DeviceTablet,
  phone: DeviceMobile,
};

export function TypographyPreview() {
  const [activeBreakpoint, setActiveBreakpoint] = useState<BreakpointId>('desktop');
  const { doc, getResolvedStyleValue } = useTypographyStore();
  
  const breakpoints: BreakpointId[] = ['desktop', 'laptop', 'tablet', 'phone'];

  return (
    <div className="flex flex-col h-full">
      {/* Breakpoint selector */}
      <header className="p-4 border-b border-[#1a1a1a]">
        <div className="flex items-center justify-between">
          <div className="flex rounded-lg bg-[#1a1a1a] p-1 gap-1">
            {breakpoints.map((bp) => {
              const Icon = BREAKPOINT_ICONS[bp];
              return (
                <button
                  key={bp}
                  onClick={() => setActiveBreakpoint(bp)}
                  className={`
                    p-2 rounded-md transition-all
                    ${activeBreakpoint === bp
                      ? 'bg-[#2a2a2a] text-white'
                      : 'text-gray-500 hover:text-gray-300'
                    }
                  `}
                  title={DEFAULT_BREAKPOINTS[bp].label}
                >
                  <Icon size={20} weight={activeBreakpoint === bp ? 'fill' : 'regular'} />
                </button>
              );
            })}
          </div>
          
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span>{DEFAULT_BREAKPOINTS[activeBreakpoint].widthPx}px</span>
            <span>
              {doc.base[activeBreakpoint].sizePx}px / {doc.base[activeBreakpoint].lineHeightPct}%
            </span>
          </div>
        </div>
      </header>

      {/* Preview content */}
      <div className="flex-1 overflow-auto p-6">
        <div 
          className="mx-auto bg-[#0a0a0a] transition-all duration-300"
          style={{ 
            maxWidth: `${DEFAULT_BREAKPOINTS[activeBreakpoint].widthPx}px`,
            width: '100%'
          }}
        >
          {/* Style previews */}
          <div className="space-y-8">
            {doc.styles.map((style) => {
              const resolved = getResolvedStyleValue(style.id, activeBreakpoint);
              
              return (
                <div key={style.id} className="group">
                  {/* Style label */}
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-mono text-gray-600">
                      {style.name}
                    </span>
                    <span className="text-xs font-mono text-gray-700">
                      {resolved.sizePx}px • {resolved.lineHeightPct}% • ×{resolved.ratioToBase.toFixed(3)}
                    </span>
                  </div>
                  
                  {/* Sample text */}
                  <p 
                    className="text-white leading-none"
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
              <p className="text-gray-500">
                No text styles defined yet. Add some in the controls panel.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}