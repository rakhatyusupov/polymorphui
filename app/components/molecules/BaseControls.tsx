'use client';

import { useState } from 'react';
import { useTypographyStore } from '@/lib/store/typography';
import { BreakpointId, DEFAULT_BREAKPOINTS } from '@/lib/types/typography';
import { Plus, Monitor, Laptop, DeviceTablet, DeviceMobile } from '@phosphor-icons/react';
import { usePanScroll } from '@/app/hooks/usePanScroll';

const BREAKPOINT_ICONS = {
  desktop: Monitor,
  laptop: Laptop,
  tablet: DeviceTablet,
  phone: DeviceMobile,
};

const BREAKPOINT_OPTIONS: { id: BreakpointId; label: string }[] = [
  { id: 'desktop', label: 'Desktop' },
  { id: 'laptop', label: 'Laptop' },
  { id: 'tablet', label: 'Tablet' },
  { id: 'phone', label: 'Phone' },
];

const ORDERED_BREAKPOINTS: BreakpointId[] = ['desktop', 'laptop', 'tablet', 'phone'];

export function BaseControls() {
  const { doc, activeBreakpoints, addBreakpoint, removeBreakpoint, resetBreakpoint, updateBaseSize, updateBaseLineHeight } = useTypographyStore();
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [contextMenu, setContextMenu] = useState<{ bp: BreakpointId; x: number; y: number } | null>(null);
  const panScrollRef = usePanScroll();

  const availableBreakpoints = BREAKPOINT_OPTIONS.filter(
    opt => !activeBreakpoints.includes(opt.id)
  );

  const handleContextMenu = (e: React.MouseEvent, bp: BreakpointId) => {
    e.preventDefault();
    setContextMenu({ bp, x: e.clientX, y: e.clientY });
  };

  const handleAddBreakpoint = (bp: BreakpointId) => {
    addBreakpoint(bp);
    setShowAddMenu(false);
  };

  return (
    <div ref={panScrollRef} className="p-3 h-full overflow-x-auto hide-scrollbar" style={{ backgroundColor: '#2C2C2C' }}>
      <div className="flex gap-2 min-w-max">
        {/* Active breakpoints in strict order */}
        {ORDERED_BREAKPOINTS.filter(bp => activeBreakpoints.includes(bp)).map((bp) => {
          const base = doc.base[bp];
          const Icon = BREAKPOINT_ICONS[bp];
          
          return (
            <div 
              key={bp}
              className="flex-shrink-0 w-64"
            >
              {/* Header */}
              <div 
                className="flex items-center justify-between mb-2 p-2 bg-[#1a1a1a] rounded cursor-context-menu h-11"
                onContextMenu={(e) => handleContextMenu(e, bp)}
              >
                <div className="flex items-center gap-2">
                  <Icon size={16} className="text-white" />
                  <span className="text-sm font-medium text-white">
                    {DEFAULT_BREAKPOINTS[bp].label}
                  </span>
                </div>
                <input
                  type="number"
                  value={DEFAULT_BREAKPOINTS[bp].widthPx}
                  className="w-20 px-2 py-1 text-xs border border-[#2a2a2a] rounded text-white text-right"
                  style={{ backgroundColor: '#444444' }}
                  readOnly
                />
              </div>
              
              {/* Body label */}
              <div className="mb-2 px-2 py-1 bg-[#1a1a1a] rounded">
                <span className="text-sm text-white">Body</span>
              </div>
              
              {/* Controls */}
              <div className="space-y-2">
                {/* Font Size with icon */}
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none">
                    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 7C4 6.06812 4 5.60218 4.15224 5.23463C4.35523 4.74458 4.74458 4.35523 5.23463 4.15224C5.60218 4 6.06812 4 7 4H17C17.9319 4 18.3978 4 18.7654 4.15224C19.2554 4.35523 19.6448 4.74458 19.8478 5.23463C20 5.60218 20 6.06812 20 7M9 20H15M12 4V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <input
                    type="number"
                    value={base.sizePx}
                    onChange={(e) => updateBaseSize(bp, Number(e.target.value))}
                    min={8}
                    max={72}
                    step={1}
                    className="w-full pl-10 pr-14 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded text-white"
                  />
                  <select
                    value={base.sizeUnit || 'px'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#0a0a0a] border border-[#2a2a2a] rounded px-2 py-1 text-xs text-white"
                  >
                    <option value="px">px</option>
                    <option value="rem">rem</option>
                    <option value="em">em</option>
                    <option value="%">%</option>
                  </select>
                </div>
                
                {/* Line Height with icon */}
                <div className="relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none">
                    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9 13H15M7 17L11.2717 7.60224C11.5031 7.09323 11.6188 6.83872 11.7791 6.75976C11.9184 6.69115 12.0816 6.69115 12.2209 6.75976C12.3812 6.83872 12.4969 7.09323 12.7283 7.60224L17 17M21 21H3M21 3H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <input
                    type="number"
                    value={base.lineHeightPct}
                    onChange={(e) => updateBaseLineHeight(bp, Number(e.target.value))}
                    min={100}
                    max={200}
                    step={5}
                    className="w-full pl-10 pr-14 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded text-white"
                  />
                  <select
                    value={base.lineHeightUnit || '%'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#0a0a0a] border border-[#2a2a2a] rounded px-2 py-1 text-xs text-white"
                  >
                    <option value="%">%</option>
                    <option value="px">px</option>
                    <option value="rem">rem</option>
                    <option value="em">em</option>
                  </select>
                </div>
              </div>
            </div>
          );
        })}
        
        {/* Add button */}
        {availableBreakpoints.length > 0 && (
          <div className="flex-shrink-0 w-64">
            <div className="relative">
              <button
                onClick={() => setShowAddMenu(!showAddMenu)}
                className="w-full h-11 flex items-center justify-center border-2 border-dashed border-[#2a2a2a] rounded-lg hover:border-gray-500 transition-colors"
              >
                <Plus size={24} className="text-gray-600" />
              </button>
              
              {/* Add menu */}
              {showAddMenu && (
                <div className="absolute top-full left-0 mt-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg shadow-lg z-10 min-w-[150px]">
                  {availableBreakpoints.map((opt) => {
                    const Icon = BREAKPOINT_ICONS[opt.id];
                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleAddBreakpoint(opt.id)}
                        className="w-full flex items-center gap-2 px-4 py-2 hover:bg-[#2a2a2a] text-white text-sm"
                      >
                        <Icon size={16} />
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      
      {/* Context menu */}
      {contextMenu && (
        <>
          <div 
            className="fixed inset-0 z-20" 
            onClick={() => setContextMenu(null)}
          />
          <div
            className="fixed bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg shadow-lg z-30 min-w-[120px]"
            style={{ left: contextMenu.x, top: contextMenu.y }}
          >
            <button
              onClick={() => {
                resetBreakpoint(contextMenu.bp);
                setContextMenu(null);
              }}
              className="w-full px-4 py-2 hover:bg-[#2a2a2a] text-white text-sm text-left rounded-t-lg"
            >
              Reset
            </button>
            <button
              onClick={() => {
                removeBreakpoint(contextMenu.bp);
                setContextMenu(null);
              }}
              className="w-full px-4 py-2 hover:bg-[#2a2a2a] text-red-400 text-sm text-left rounded-b-lg"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}