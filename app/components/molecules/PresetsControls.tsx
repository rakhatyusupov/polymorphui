'use client';

import { useTypographyStore } from '@/lib/store/typography';

export function PresetsControls() {
  const { doc, updateTextStyle } = useTypographyStore();

  const applyPresetToAllStyles = (ratio: number) => {
    doc.styles.forEach((style) => {
      updateTextStyle(style.id, { ratioToBase: ratio });
    });
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
          Harmonic Ratios
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
          Apply musical harmony ratios to create balanced typography scales.
        </p>
      </div>

      <div className="grid gap-3">
        {doc.presets.map((preset) => (
          <button
            key={preset.id}
            onClick={() => applyPresetToAllStyles(preset.ratio)}
            className="
              flex items-center justify-between p-3 
              rounded-lg border border-zinc-200 dark:border-zinc-700
              bg-white dark:bg-zinc-900
              hover:bg-zinc-50 dark:hover:bg-zinc-800
              text-left transition-colors
            "
          >
            <div>
              <div className="font-medium text-zinc-900 dark:text-zinc-100">
                {preset.name}
              </div>
              <div className="text-sm text-zinc-500 dark:text-zinc-400">
                Ratio: {preset.ratio.toFixed(3)}
              </div>
            </div>
            <div className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
              ×{preset.ratio}
            </div>
          </button>
        ))}
      </div>

      <div className="pt-4 border-t border-zinc-200 dark:border-zinc-700">
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          Note: Applying a preset will update all existing text styles to use the selected ratio.
        </p>
      </div>
    </div>
  );
}