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
      <div>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
          Text Styles
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
          Create named text styles with harmonic ratios. You can override specific breakpoints for fine control.
        </p>
      </div>

      {/* Add new style */}
      <div className="rounded-lg border border-dashed border-zinc-300 dark:border-zinc-600 p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newStyleName}
            onChange={(e) => setNewStyleName(e.target.value)}
            placeholder="Style name (e.g., Heading 1)"
            className="
              flex-1 px-3 py-2 text-sm
              bg-white dark:bg-zinc-900
              border border-zinc-300 dark:border-zinc-600
              rounded-md
              text-zinc-900 dark:text-zinc-100
              placeholder-zinc-500 dark:placeholder-zinc-400
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
            "
            onKeyDown={(e) => e.key === 'Enter' && handleAddStyle()}
          />
          <button
            onClick={handleAddStyle}
            disabled={!newStyleName.trim()}
            className="
              px-3 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-300 dark:disabled:bg-zinc-700
              text-white disabled:text-zinc-500 dark:disabled:text-zinc-400
              rounded-md text-sm font-medium
              focus:outline-none focus:ring-2 focus:ring-blue-500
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
          <div className="text-center py-8 text-zinc-500 dark:text-zinc-400">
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
    <div className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900">
      {/* Header */}
      <div className="flex items-center gap-3 p-4">
        <button className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300">
          <DragHandleDots2Icon className="w-4 h-4" />
        </button>
        
        <button
          onClick={onToggleExpanded}
          className="flex-1 text-left"
        >
          <div className="flex items-center justify-between">
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              {style.name}
            </span>
            <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
              <span>×{style.ratioToBase.toFixed(2)}</span>
              <span className="text-zinc-300 dark:text-zinc-600">
                {isExpanded ? '−' : '+'}
              </span>
            </div>
          </div>
        </button>
        
        <button
          onClick={onDelete}
          className="text-zinc-400 hover:text-red-500 transition-colors"
        >
          <TrashIcon className="w-4 h-4" />
        </button>
      </div>

      {/* Expanded content */}
      {isExpanded && (
        <div className="border-t border-zinc-200 dark:border-zinc-700 p-4 space-y-4">
          {/* Base ratio */}
          <NumberInput
            label="Base Ratio"
            value={style.ratioToBase}
            onChange={(value: number) => onUpdate({ ratioToBase: value })}
            min={0.1}
            max={10}
            step={0.05}
          />
          
          {/* Breakpoint overrides */}
          <div>
            <label className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-2">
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
                    <span className="text-zinc-600 dark:text-zinc-400 capitalize">
                      {bp}
                    </span>
                    <span className="font-mono text-zinc-500 dark:text-zinc-400">
                      {resolved.sizePx}px • {resolved.lineHeightPct}% • ×{resolved.ratioToBase.toFixed(2)}
                      {hasOverride && (
                        <span className="text-blue-500 ml-1">*</span>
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