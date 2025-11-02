'use client';

import { useTypographyStore } from '@/lib/store/typography';
import { BreakpointId, DEFAULT_BREAKPOINTS } from '@/lib/types/typography';
import { NumberInput } from '../atoms/NumberInput';

export function BaseControls() {
  const { doc, updateBaseSize, updateBaseLineHeight } = useTypographyStore();
  
  const breakpoints: BreakpointId[] = ['desktop', 'laptop', 'tablet', 'phone'];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
          Base Typography
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
          Set the foundation font size and line height for each breakpoint. All text styles will scale from these base values.
        </p>
      </div>

      <div className="space-y-4">
        {breakpoints.map((bp) => {
          const base = doc.base[bp];
          
          return (
            <div 
              key={bp}
              className="rounded-lg border border-zinc-200 dark:border-zinc-700 p-4 bg-zinc-50 dark:bg-zinc-800/50"
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-zinc-900 dark:text-zinc-100">
                  {DEFAULT_BREAKPOINTS[bp].label}
                </h4>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  {DEFAULT_BREAKPOINTS[bp].widthPx}px
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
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
      </div>
    </div>
  );
}