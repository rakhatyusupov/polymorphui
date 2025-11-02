'use client';

import { useState } from 'react';
import { useTypographyStore } from '@/lib/store/typography';
import { BreakpointId, DEFAULT_BREAKPOINTS } from '@/lib/types/typography';
import { NumberInput } from '../atoms/NumberInput';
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
    <div ref={panScrollRef} className="p-6 h-full overflow-x-auto hide-scrollbar">
      <div className="flex gap-4 min-w-max">
        {/* Active breakpoints */}
        {activeBreakpoints.map((bp) => {
          const base = doc.base[bp];
          const Icon = BREAKPOINT_ICONS[bp];
          
          return (
            <div 
              key={bp}
              className="flex-shrink-0 w-64"
            >
              {/* Header */}
              <div 
                className="flex items-center justify-between mb-3 p-2 bg-[#1a1a1a] rounded cursor-context-menu"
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
                  className="w-20 px-2 py-1 text-xs bg-[#0a0a0a] border border-[#2a2a2a] rounded text-white text-right"
                  readOnly
                />
              </div>
              
              {/* Controls */}
              <div className="space-y-3">
                <NumberInput
                  label="Size (px)"
                  value={base.sizePx}
                  onChange={(value: number) => updateBaseSize(bp, value)}
                  min={8}
                  max={72}
                  step={1}
                />
                
                <NumberInput
                  label="Line Height (%)"
                  value={base.lineHeightPct}
                  onChange={(value: number) => updateBaseLineHeight(bp, value)}
                  min={100}
                  max={200}
                  step={5}
                />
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
                className="w-full h-full min-h-[120px] flex items-center justify-center border-2 border-dashed border-[#2a2a2a] rounded-lg hover:border-gray-500 transition-colors"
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