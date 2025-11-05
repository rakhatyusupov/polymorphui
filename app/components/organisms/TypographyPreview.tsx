'use client';

import { useState } from 'react';
import { useTypographyStore } from '@/lib/store/typography';
import { BreakpointId, DEFAULT_BREAKPOINTS } from '@/lib/types/typography';
import { Monitor, Laptop, DeviceTablet, DeviceMobile, ArrowsOut, Plus } from '@phosphor-icons/react';
import { usePanScroll } from '@/app/hooks/usePanScroll';

const SAMPLE_TEXT = `I am so filled with my knowledge that it is as if I have been living on trillions and trillions of planets like this Earth for a hundred trillion billion years, this world is absolutely clear to me, and I am looking for only one thing here - peace, tranquility and this harmony, from merging with the infinitely eternal, from contemplating the great fractal similarity and from this wonderful unity of being, infinitely eternal, wherever you look, even though it is infinitely small, even though it is infinitely big, do you understand?`;

const BREAKPOINT_ICONS = {
  desktop: Monitor,
  laptop: Laptop,
  tablet: DeviceTablet,
  phone: DeviceMobile,
};

interface TypographyPreviewProps {
  isExpanded: boolean;
  onToggleExpand: () => void;
}

export function TypographyPreview({ isExpanded, onToggleExpand }: TypographyPreviewProps) {
  const [activeBreakpoint, setActiveBreakpoint] = useState<BreakpointId>('desktop');
  const { doc, getResolvedStyleValue, addTextStyle } = useTypographyStore();
  const panScrollRef = usePanScroll();
  
  const breakpoints: BreakpointId[] = ['desktop', 'laptop', 'tablet', 'phone'];

  // Sort styles by font size (descending)
  const sortedStyles = [...doc.styles].sort((a, b) => {
    const sizeA = getResolvedStyleValue(a.id, activeBreakpoint).sizePx;
    const sizeB = getResolvedStyleValue(b.id, activeBreakpoint).sizePx;
    return sizeB - sizeA;
  });

  const handleAddStyle = () => {
    addTextStyle('New Style', 1.0);
  };

  return (
    <div className="flex flex-col h-full">
      <header className="px-6 py-2 ">
        <div className="flex items-center justify-between">
          <div className="flex rounded-lg bg-[#2C2C2C] p-1 gap-1">
            {breakpoints.map((bp) => {
              const Icon = BREAKPOINT_ICONS[bp];
              return (
                <button
                  key={bp}
                  onClick={() => setActiveBreakpoint(bp)}
                  className={`
                    p-2 rounded-md transition-all
                    ${activeBreakpoint === bp
                      ? 'bg-[#444444] text-white'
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
          
          <button
            onClick={onToggleExpand}
            className="p-2 text-gray-500 hover:text-white transition-colors"
            title={isExpanded ? 'Show controls' : 'Expand full width'}
          >
            <ArrowsOut size={20} weight={isExpanded ? 'fill' : 'regular'} />
          </button>
        </div>
      </header>

      {/* Preview content */}
      <div ref={panScrollRef} className="flex-1 overflow-auto px-6 py-2 hide-scrollbar">
        <div 
          className={`mx-auto bg-white rounded-lg p-8 transition-all duration-300 ${
            isExpanded ? 'max-w-none' : ''
          }`}
          style={!isExpanded ? { 
            maxWidth: `${DEFAULT_BREAKPOINTS[activeBreakpoint].widthPx}px`,
            width: '100%'
          } : { width: '100%' }}
        >
          {/* Style previews */}
          <div className="space-y-8">
            {sortedStyles.map((style) => {
              const resolved = getResolvedStyleValue(style.id, activeBreakpoint);
              const maxWidth = style.maxWidth || 1200;
              const maxWidthUnit = style.maxWidthUnit || 'px';
              const maxWidthStyle = `${maxWidth}${maxWidthUnit}`;
              
              return (
                <div key={style.id} className="group">
                  {/* Style label */}
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-mono text-gray-400">
                      {style.name}
                    </span>
                    <span className="text-xs font-mono text-gray-400">
                      {resolved.sizePx}px • {resolved.lineHeightPct}% • ×{resolved.ratioToBase.toFixed(3)}
                    </span>
                  </div>
                  
                  {/* Sample text with max width */}
                  <div style={{ maxWidth: maxWidthStyle }}>
                    <p 
                      className="text-black leading-none"
                      style={{
                        fontSize: `${resolved.sizePx}px`,
                        lineHeight: `${resolved.lineHeightPct}%`,
                      }}
                    >
                      {SAMPLE_TEXT}
                    </p>
                  </div>
                </div>
              );
            })}
            
            {/* Add new style button */}
            <button
              onClick={handleAddStyle}
              className="w-full py-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 text-gray-400 hover:text-gray-600"
            >
              <Plus size={20} />
              <span className="text-sm font-medium">Add Text Style</span>
            </button>
          </div>
          
          {/* Empty state */}
          {doc.styles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-400">
                No text styles defined yet. Add some in the controls panel.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}