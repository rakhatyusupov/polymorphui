'use client';

import { useState } from 'react';
import { BaseControls } from '../molecules/BaseControls';
import { TextStylesList } from '../molecules/TextStylesList';
import { PresetsControls } from '../molecules/PresetsControls';
import { ExportControls } from '../molecules/ExportControls';

export function TypographyControls() {
  const [activeTab, setActiveTab] = useState<'base' | 'styles' | 'presets' | 'export'>('styles');
  
  const tabs = [
    { id: 'base' as const, label: 'Base' },
    { id: 'styles' as const, label: 'Text Styles' },
    { id: 'presets' as const, label: 'Presets' },
    { id: 'export' as const, label: 'Export' },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Tab navigation */}
      <nav className="border-b border-[#1a1a1a]">
        <div className="flex">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-4 py-3 text-sm font-medium border-b-2 transition-colors
                ${activeTab === tab.id
                  ? 'border-white text-white bg-[#1a1a1a]'
                  : 'border-transparent text-gray-500 hover:text-gray-300'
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