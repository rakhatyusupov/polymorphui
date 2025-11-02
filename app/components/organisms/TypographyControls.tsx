'use client';

import { useState } from 'react';
import { useTypographyStore } from '@/lib/store/typography';
import { BaseControls } from '../molecules/BaseControls';
import { TextStylesList } from '../molecules/TextStylesList';
import { PresetsControls } from '../molecules/PresetsControls';
import { ExportControls } from '../molecules/ExportControls';

export function TypographyControls() {
  const [activeTab, setActiveTab] = useState<'base' | 'styles' | 'presets' | 'export'>('base');
  
  const tabs = [
    { id: 'base' as const, label: 'Base' },
    { id: 'styles' as const, label: 'Text Styles' },
    { id: 'presets' as const, label: 'Presets' },
    { id: 'export' as const, label: 'Export' },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Tab navigation */}
      <nav className="border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-4 py-3 text-sm font-medium border-b-2 transition-colors
                ${activeTab === tab.id
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50'
                  : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Tab content */}
      <div className="flex-1 overflow-auto">
        {activeTab === 'base' && <BaseControls />}
        {activeTab === 'styles' && <TextStylesList />}
        {activeTab === 'presets' && <PresetsControls />}
        {activeTab === 'export' && <ExportControls />}
      </div>
    </div>
  );
}