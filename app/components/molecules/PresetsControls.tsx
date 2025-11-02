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
        <h3 className="text-lg font-semibold text-white mb-4">
          Harmonic Ratios
        </h3>
        <p className="text-sm text-gray-500 mb-6">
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
              rounded-lg border border-[#1a1a1a]
              bg-[#0a0a0a]
              hover:bg-[#1a1a1a]
              text-left transition-colors
            "
          >
            <div>
              <div className="font-medium text-white">
                {preset.name}
              </div>
              <div className="text-sm text-gray-600">
                Ratio: {preset.ratio.toFixed(3)}
              </div>
            </div>
            <div className="text-xs font-mono text-gray-600">
              ×{preset.ratio}
            </div>
          </button>
        ))}
      </div>

      <div className="pt-4 border-t border-[#1a1a1a]">
        <p className="text-xs text-gray-600">
          Note: Applying a preset will update all existing text styles to use the selected ratio.
        </p>
      </div>
    </div>
  );
}