'use client';

import { useState } from 'react';
import { useTypographyStore } from '@/lib/store/typography';
import { TextStyle, BreakpointId } from '@/lib/types/typography';
import { NumberInput } from '../atoms/NumberInput';
import { PlusIcon, TrashIcon, DragHandleDots2Icon } from '@radix-ui/react-icons';

export function TextStylesList() {
  const { 
    doc, 
    addTextStyle, 
    updateTextStyle, 
    deleteTextStyle, 
    getResolvedStyleValue 
  } = useTypographyStore();
  
  const [newStyleName, setNewStyleName] = useState('');
  const [expandedStyles, setExpandedStyles] = useState<Set<string>>(new Set());

  const handleAddStyle = () => {
    if (newStyleName.trim()) {
      addTextStyle(newStyleName.trim(), 1.25);
      setNewStyleName('');
    }
  };

  const toggleStyleExpanded = (styleId: string) => {
    const newExpanded = new Set(expandedStyles);
    if (newExpanded.has(styleId)) {
      newExpanded.delete(styleId);
    } else {
      newExpanded.add(styleId);
    }
    setExpandedStyles(newExpanded);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Add new style */}
      <div className="rounded-lg border border-dashed border-[#444444] p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newStyleName}
            onChange={(e) => setNewStyleName(e.target.value)}
            placeholder="Style name (e.g., Heading 1)"
            className="
              flex-1 px-3 py-2 text-sm
              bg-[#1a1a1a] border border-[#444444]
              rounded-md text-white
              placeholder-gray-600
              focus:outline-none focus:ring-1 focus:ring-gray-500
            "
            onKeyDown={(e) => e.key === 'Enter' && handleAddStyle()}
          />
          <button
            onClick={handleAddStyle}
            disabled={!newStyleName.trim()}
            className="
              px-3 py-2 bg-white hover:bg-gray-200 disabled:bg-[#444444]
              text-black disabled:text-gray-700
              rounded-md text-sm font-medium
              focus:outline-none focus:ring-1 focus:ring-gray-500
              transition-colors
            "
          >
            <PlusIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Existing styles */}
      <div className="space-y-3">
        {doc.styles.map((style: TextStyle) => (
          <StyleItem
            key={style.id}
            style={style}
            isExpanded={expandedStyles.has(style.id)}
            onToggleExpanded={() => toggleStyleExpanded(style.id)}
            onUpdate={(updates) => updateTextStyle(style.id, updates)}
            onDelete={() => deleteTextStyle(style.id)}
            getResolvedValue={(bp) => getResolvedStyleValue(style.id, bp)}
          />
        ))}
        
        {doc.styles.length === 0 && (
          <div className="text-center py-8 text-gray-600">
            No text styles yet. Add your first style above.
          </div>
        )}
      </div>
    </div>
  );
}

interface StyleItemProps {
  style: TextStyle;
  isExpanded: boolean;
  onToggleExpanded: () => void;
  onUpdate: (updates: Partial<TextStyle>) => void;
  onDelete: () => void;
  getResolvedValue: (bp: BreakpointId) => { sizePx: number; lineHeightPct: number; ratioToBase: number };
}

function StyleItem({ 
  style, 
  isExpanded, 
  onToggleExpanded, 
  onUpdate, 
  onDelete,
  getResolvedValue 
}: StyleItemProps) {
  const breakpoints: BreakpointId[] = ['desktop', 'laptop', 'tablet', 'phone'];
  
  return (
    <div className="rounded-lg border border-[#1a1a1a] bg-[#0a0a0a]">
      {/* Header */}
      <div className="flex items-center gap-3 p-4">
        <button className="text-gray-600 hover:text-gray-400">
          <DragHandleDots2Icon className="w-4 h-4" />
        </button>
        
        <button
          onClick={onToggleExpanded}
          className="flex-1 text-left"
        >
          <div className="flex items-center justify-between">
            <span className="font-medium text-white">
              {style.name}
            </span>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>×{style.ratioToBase.toFixed(2)}</span>
              <span className="text-gray-700">
                {isExpanded ? '−' : '+'}
              </span>
            </div>
          </div>
        </button>
        
        <button
          onClick={onDelete}
          className="text-gray-600 hover:text-red-500 transition-colors"
        >
          <TrashIcon className="w-4 h-4" />
        </button>
      </div>

      {/* Expanded content */}
      {isExpanded && (
        <div className="border-t border-[#1a1a1a] p-4 space-y-4">
          {/* Base ratio */}
          <NumberInput
            label="Base Ratio"
            value={style.ratioToBase}
            onChange={(value: number) => onUpdate({ ratioToBase: value })}
            min={0.1}
            max={10}
            step={0.05}
          />
          
          {/* Context */}
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1">
              Context
            </label>
            <textarea
              value={style.context || ''}
              onChange={(e) => onUpdate({ context: e.target.value })}
              placeholder="Describe where this style is used..."
              className="
                w-full px-3 py-2 text-sm
                bg-[#1a1a1a] border border-[#444444]
                rounded-md text-white
                placeholder-gray-600
                focus:outline-none focus:ring-1 focus:ring-gray-500
                resize-none
              "
              rows={2}
            />
          </div>
          
          {/* Max width */}
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-1">
              Max Width
            </label>
            <div className="flex gap-2">
              <NumberInput
                label=""
                value={style.maxWidth || 1200}
                onChange={(value: number) => onUpdate({ maxWidth: value })}
                min={1}
                max={10000}
                step={10}
                className="flex-1"
              />
              <select
                value={style.maxWidthUnit || 'px'}
                onChange={(e) => onUpdate({ maxWidthUnit: e.target.value as 'px' | 'vw' | '%' })}
                className="
                  px-3 py-2 text-sm
                  bg-[#1a1a1a] border border-[#444444]
                  rounded-md text-white
                  focus:outline-none focus:ring-1 focus:ring-gray-500
                "
              >
                <option value="px">px</option>
                <option value="vw">vw</option>
                <option value="%">%</option>
              </select>
            </div>
          </div>
          
          {/* Breakpoint overrides */}
          <div>
            <label className="block text-xs font-medium text-gray-400 mb-2">
              Breakpoint Overrides
            </label>
            <div className="space-y-2">
              {breakpoints.map((bp) => {
                const resolved = getResolvedValue(bp);
                const hasOverride = style.perBp?.[bp];
                
                return (
                  <div 
                    key={bp}
                    className="flex items-center justify-between text-xs"
                  >
                    <span className="text-gray-500 capitalize">
                      {bp}
                    </span>
                    <span className="font-mono text-gray-600">
                      {resolved.sizePx}px • {resolved.lineHeightPct}% • ×{resolved.ratioToBase.toFixed(2)}
                      {hasOverride && (
                        <span className="text-white ml-1">*</span>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}