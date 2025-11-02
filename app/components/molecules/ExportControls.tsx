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
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
          Export & Reset
        </h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-6">
          Export your typography configuration or reset to defaults.
        </p>
      </div>

      {/* Export options */}
      <div className="space-y-3">
        <button
          onClick={handleCopyJSON}
          className="
            w-full flex items-center justify-center gap-2 p-3
            bg-blue-600 hover:bg-blue-700 
            text-white rounded-lg font-medium
            focus:outline-none focus:ring-2 focus:ring-blue-500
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
            bg-zinc-600 hover:bg-zinc-700 dark:bg-zinc-700 dark:hover:bg-zinc-600
            text-white rounded-lg font-medium
            focus:outline-none focus:ring-2 focus:ring-zinc-500
            transition-colors
          "
        >
          <DownloadIcon className="w-4 h-4" />
          Download JSON
        </button>
      </div>

      {/* Reset section */}
      <div className="pt-6 border-t border-zinc-200 dark:border-zinc-700">
        <h4 className="font-medium text-zinc-900 dark:text-zinc-100 mb-2">
          Reset Configuration
        </h4>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
          This will reset all settings to defaults and cannot be undone.
        </p>
        
        <button
          onClick={resetToDefaults}
          className="
            w-full p-3
            bg-red-50 hover:bg-red-100 dark:bg-red-950 dark:hover:bg-red-900
            text-red-700 dark:text-red-300
            border border-red-200 dark:border-red-800
            rounded-lg font-medium
            focus:outline-none focus:ring-2 focus:ring-red-500
            transition-colors
          "
        >
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}