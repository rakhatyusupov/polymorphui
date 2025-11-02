'use client';

import { useState } from 'react';
import { useTypographyStore } from '@/lib/store/typography';
import { DownloadIcon, CopyIcon } from '@radix-ui/react-icons';

export function ExportControls() {
  const { exportToJSON, resetToDefaults } = useTypographyStore();
  const [copied, setCopied] = useState(false);

  const handleCopyJSON = async () => {
    try {
      const json = exportToJSON();
      await navigator.clipboard.writeText(json);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy JSON:', error);
    }
  };

  const handleDownloadJSON = () => {
    const json = exportToJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'typography-config.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">
          Export & Reset
        </h3>
        <p className="text-sm text-gray-500 mb-6">
          Export your typography configuration or reset to defaults.
        </p>
      </div>

      {/* Export options */}
      <div className="space-y-3">
        <button
          onClick={handleCopyJSON}
          className="
            w-full flex items-center justify-center gap-2 p-3
            bg-white hover:bg-gray-200 
            text-black rounded-lg font-medium
            focus:outline-none focus:ring-1 focus:ring-gray-500
            transition-colors
          "
        >
          <CopyIcon className="w-4 h-4" />
          {copied ? 'Copied!' : 'Copy JSON'}
        </button>

        <button
          onClick={handleDownloadJSON}
          className="
            w-full flex items-center justify-center gap-2 p-3
            bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#2a2a2a]
            text-white rounded-lg font-medium
            focus:outline-none focus:ring-1 focus:ring-gray-500
            transition-colors
          "
        >
          <DownloadIcon className="w-4 h-4" />
          Download JSON
        </button>
      </div>

      {/* Reset section */}
      <div className="pt-6 border-t border-[#1a1a1a]">
        <h4 className="font-medium text-white mb-2">
          Reset Configuration
        </h4>
        <p className="text-sm text-gray-500 mb-4">
          This will reset all settings to defaults and cannot be undone.
        </p>
        
        <button
          onClick={resetToDefaults}
          className="
            w-full p-3
            bg-red-950 hover:bg-red-900
            text-red-400
            border border-red-900
            rounded-lg font-medium
            focus:outline-none focus:ring-1 focus:ring-red-500
            transition-colors
          "
        >
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}