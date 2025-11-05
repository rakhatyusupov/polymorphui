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
  const { 
    doc, 
    activeBreakpoints, 
    addBreakpoint, 
    removeBreakpoint, 
    resetBreakpoint, 
    updateBaseSize, 
    updateBaseLineHeight,
    updateBaseSizeUnit,
    updateBaseLineHeightUnit,
    addTextStyle,
    updateTextStyle
  } = useTypographyStore();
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
  
  const handleAddTextStyle = () => {
    addTextStyle('New Style', 1.0);
  };

  const handleUpdateStyleName = (styleId: string, newName: string) => {
    updateTextStyle(styleId, { name: newName });
  };

  return (
    <div ref={panScrollRef} className="p-3 h-full overflow-x-auto hide-scrollbar ">
      <div className="flex gap-2 min-w-max">
        {/* Active breakpoints in strict order */}
        {ORDERED_BREAKPOINTS.filter(bp => activeBreakpoints.includes(bp)).map((bp) => {
          const base = doc.base[bp];
          const Icon = BREAKPOINT_ICONS[bp];
          
          return (
            <div 
              key={bp}
              className="flex-shrink-0"
            >
              {/* Header */}
              <div 
                className="flex items-center justify-between mb-2 p-3 bg-[#2C2C2C] rounded-lg shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05)] h-11 cursor-context-menu"
                onContextMenu={(e) => handleContextMenu(e, bp)}
              >
                <div className="flex items-center gap-2">
                  <Icon size={16} className="text-white" />
                  <input
                    type="text"
                    defaultValue={DEFAULT_BREAKPOINTS[bp].label}
                    className="text-sm font-normal leading-5 text-white bg-transparent border-none outline-none flex-grow-1"
                  />
                </div>
                <input
                  type="number"
                  defaultValue={DEFAULT_BREAKPOINTS[bp].widthPx}
                  size={String(DEFAULT_BREAKPOINTS[bp].widthPx).length}
                  className="p-1 text-xs border-none rounded text-white text-right"
                  style={{ backgroundColor: '#444444', width: 'auto' }}
                  readOnly
                />
              </div>
              
              {/* Body card */}
              <div className="p-3 bg-[#2C2C2C] rounded-lg shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05)] inline-flex flex-col justify-start items-start gap-2 w-full">
                <div className="self-stretch inline-flex justify-start items-center gap-2">
                  <input
                    type="text"
                    defaultValue="Body"
                    className="justify-start text-white text-sm font-normal leading-5 bg-transparent border-none outline-none"
                  />
                </div>
                
                <div className="self-stretch flex flex-col justify-start items-start gap-1 pl-4">
                  {/* Font Size */}
                  <div className="self-stretch inline-flex justify-start items-start gap-1">
                    <div className="flex-1 p-1 bg-[#444444] rounded inline-flex items-center gap-2 relative">
                      <div className="w-4 h-4 text-gray-400 ml-1">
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
                        className="flex-1 bg-transparent border-none text-white text-sm font-normal leading-5 outline-none"
                      />
                    </div>
                    <div
                      className="w-11 h-full bg-[#444444] rounded flex items-center justify-center text-white text-sm cursor-pointer"
                    >
                      <select
                        value={base.sizeUnit || 'px'}
                        onChange={(e) => updateBaseSizeUnit(bp, e.target.value as 'px' | 'rem' | 'em' | '%')}
                        className="w-full h-full bg-transparent text-white text-center border-none outline-none appearance-none cursor-pointer px-1"
                        style={{ fontSize: '14px' }}
                      >
                        <option className="bg-[#2C2C2C] p-2 border-b border-[#444444]" value="px">px</option>
                        <option className="bg-[#2C2C2C] p-2 border-b border-[#444444]" value="rem">rem</option>
                        <option className="bg-[#2C2C2C] p-2 border-b border-[#444444]" value="em">em</option>
                        <option className="bg-[#2C2C2C] p-2" value="%">%</option>
                      </select>
                    </div>
                  </div>
                  
                  {/* Line Height */}
                  <div className="self-stretch inline-flex justify-start items-start gap-1">
                    <div className="flex-1 p-1 bg-[#444444] rounded inline-flex items-center gap-2 relative">
                      <div className="w-4 h-4 text-gray-400 ml-1">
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
                        className="flex-1 bg-transparent border-none text-white text-sm font-normal leading-5 outline-none"
                      />
                    </div>
                    <div
                      className="w-11 h-full bg-[#444444] rounded flex items-center justify-center text-white text-sm cursor-pointer"
                    >
                      <select
                        value={base.lineHeightUnit || '%'}
                        onChange={(e) => updateBaseLineHeightUnit(bp, e.target.value as 'px' | 'rem' | 'em' | '%')}
                        className="w-full h-full bg-transparent text-white text-center border-none outline-none appearance-none cursor-pointer px-1"
                        style={{ fontSize: '14px' }}
                      >
                        <option className="bg-[#2C2C2C] p-2 border-b border-[#444444]" value="%">%</option>
                        <option className="bg-[#2C2C2C] p-2 border-b border-[#444444]" value="px">px</option>
                        <option className="bg-[#2C2C2C] p-2 border-b border-[#444444]" value="rem">rem</option>
                        <option className="bg-[#2C2C2C] p-2" value="em">em</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Text Styles - only show for first breakpoint to avoid duplication */}
              {bp === ORDERED_BREAKPOINTS.filter(b => activeBreakpoints.includes(b))[0] && doc.styles.map((style) => (
                <div key={style.id} className="mt-2 p-3 bg-[#2C2C2C] rounded-lg shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05)] inline-flex flex-col justify-start items-start gap-2 w-full">
                  <div className="self-stretch inline-flex justify-start items-center gap-2">
                    <input
                      type="text"
                      value={style.name}
                      onChange={(e) => handleUpdateStyleName(style.id, e.target.value)}
                      className="justify-start text-white text-sm font-normal leading-5 bg-transparent border-none outline-none"
                    />
                  </div>
                  
                  <div className="self-stretch flex flex-col justify-start items-start gap-1 pl-4">
                    {/* Font Size */}
                    <div className="self-stretch inline-flex justify-start items-start gap-1">
                      <div className="flex-1 p-1 bg-[#444444] rounded inline-flex items-center gap-2 relative">
                        <div className="w-4 h-4 text-gray-400 ml-1">
                          <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M4 7C4 6.06812 4 5.60218 4.15224 5.23463C4.35523 4.74458 4.74458 4.35523 5.23463 4.15224C5.60218 4 6.06812 4 7 4H17C17.9319 4 18.3978 4 18.7654 4.15224C19.2554 4.35523 19.6448 4.74458 19.8478 5.23463C20 5.60218 20 6.06812 20 7M9 20H15M12 4V20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                        <input
                          type="number"
                          value={style.perBp?.[bp]?.sizePx || Math.round(doc.base[bp].sizePx * style.ratioToBase)}
                          onChange={(e) => updateTextStyle(style.id, { 
                            perBp: { 
                              ...style.perBp, 
                              [bp]: { ...style.perBp?.[bp], sizePx: Number(e.target.value) } 
                            } 
                          })}
                          min={8}
                          max={144}
                          step={1}
                          className="flex-1 bg-transparent border-none text-white text-sm font-normal leading-5 outline-none"
                        />
                      </div>
                      <div className="w-11 h-full bg-[#444444] rounded flex items-center justify-center text-white text-sm cursor-pointer">
                        <select
                          value="px"
                          className="w-full h-full bg-transparent text-white text-center border-none outline-none appearance-none cursor-pointer px-1"
                          style={{ fontSize: '14px' }}
                        >
                          <option className="bg-[#2C2C2C] p-2" value="px">px</option>
                        </select>
                      </div>
                    </div>
                    
                    {/* Line Height */}
                    <div className="self-stretch inline-flex justify-start items-start gap-1">
                      <div className="flex-1 p-1 bg-[#444444] rounded inline-flex items-center gap-2 relative">
                        <div className="w-4 h-4 text-gray-400 ml-1">
                          <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M9 13H15M7 17L11.2717 7.60224C11.5031 7.09323 11.6188 6.83872 11.7791 6.75976C11.9184 6.69115 12.0816 6.69115 12.2209 6.75976C12.3812 6.83872 12.4969 7.09323 12.7283 7.60224L17 17M21 21H3M21 3H3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </div>
                        <input
                          type="number"
                          value={style.perBp?.[bp]?.lineHeightPct || 140}
                          onChange={(e) => updateTextStyle(style.id, { 
                            perBp: { 
                              ...style.perBp, 
                              [bp]: { ...style.perBp?.[bp], lineHeightPct: Number(e.target.value) } 
                            } 
                          })}
                          min={100}
                          max={300}
                          step={5}
                          className="flex-1 bg-transparent border-none text-white text-sm font-normal leading-5 outline-none"
                        />
                      </div>
                      <div className="w-11 h-full bg-[#444444] rounded flex items-center justify-center text-white text-sm cursor-pointer">
                        <select
                          value="%"
                          className="w-full h-full bg-transparent text-white text-center border-none outline-none appearance-none cursor-pointer px-1"
                          style={{ fontSize: '14px' }}
                        >
                          <option className="bg-[#2C2C2C] p-2" value="%">%</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Add Text Style button - only for first breakpoint */}
              {bp === ORDERED_BREAKPOINTS.filter(b => activeBreakpoints.includes(b))[0] && (
                <button
                  onClick={handleAddTextStyle}
                  className="mt-2 w-full h-11 p-2 bg-[#1f1f1f] rounded-lg shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05)] flex justify-center items-center gap-2 hover:bg-[#444444] transition-colors"
                >
                  <Plus size={20} weight="regular" className="text-white" />
                  <span className="text-sm text-white">Add Text Style</span>
                </button>
              )}
            </div>
          );
        })}
        
        {/* Add breakpoint button */}
        {availableBreakpoints.length > 0 && (
          <div className="flex-shrink-0">
            <div className="relative">
              <button
                onClick={() => setShowAddMenu(!showAddMenu)}
                className="w-11 h-11 p-2 bg-[#1f1f1f] rounded-lg shadow-[0px_1px_4px_0px_rgba(12,12,13,0.05)] inline-flex flex-col justify-center items-center gap-2 overflow-hidden hover:bg-[#444444] transition-colors"
              >
                <Plus size={24} weight="regular" className="text-white" />
              </button>
              
              {/* Add menu */}
              {showAddMenu && (
                <div className="absolute top-full left-0 mt-2 bg-[#1a1a1a] border border-[#444444] rounded-lg shadow-lg z-10 min-w-[150px]">
                  {availableBreakpoints.map((opt) => {
                    const Icon = BREAKPOINT_ICONS[opt.id];
                    return (
                      <button
                        key={opt.id}
                        onClick={() => handleAddBreakpoint(opt.id)}
                        className="w-full flex items-center gap-2 px-4 py-2 hover:bg-[#444444] text-white text-sm"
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
            className="fixed bg-[#1a1a1a] border border-[#444444] rounded-lg shadow-lg z-30 min-w-[120px]"
            style={{ left: contextMenu.x, top: contextMenu.y }}
          >
            <button
              onClick={() => {
                resetBreakpoint(contextMenu.bp);
                setContextMenu(null);
              }}
              className="w-full px-4 py-2 hover:bg-[#444444] text-white text-sm text-left rounded-t-lg"
            >
              Reset
            </button>
            <button
              onClick={() => {
                removeBreakpoint(contextMenu.bp);
                setContextMenu(null);
              }}
              className="w-full px-4 py-2 hover:bg-[#444444] text-red-400 text-sm text-left rounded-b-lg"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}