'use client';

import { useState } from 'react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import { TypographyControls } from '@/app/components/organisms/TypographyControls';
import { TypographyPreview } from '@/app/components/organisms/TypographyPreview';
import { Table } from '@phosphor-icons/react';

export default function TablePage() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="h-screen bg-[#1e1e1e] text-white">
      {isExpanded ? (
        // Expanded mode - only button and preview
        <div className="h-full flex">
          {/* Collapsed left panel - just the button */}
          <div className="border-r border-[#1a1a1a]">
            <nav className="border-b border-[#1a1a1a] p-2">
              <button
                onClick={() => setIsExpanded(false)}
                className="p-2 rounded bg-[#1a1a1a] text-white hover:bg-[#2a2a2a] transition-colors"
                title="Show controls"
              >
                <Table size={20} />
              </button>
            </nav>
          </div>
          
          {/* Full width preview */}
          <div className="flex-1 bg-[#1e1e1e]">
            <TypographyPreview isExpanded={isExpanded} onToggleExpand={() => setIsExpanded(!isExpanded)} />
          </div>
        </div>
      ) : (
        // Normal mode - resizable panels
        <PanelGroup direction="horizontal">
          {/* Left panel - Controls */}
          <Panel defaultSize={50} minSize={30} maxSize={70}>
            <div className="h-full bg-[#1e1e1e] border-r border-[#1a1a1a]">
              <TypographyControls />
            </div>
          </Panel>

          {/* Resize handle */}
          <PanelResizeHandle className="w-1 bg-[#1a1a1a] hover:bg-[#2a2a2a] transition-colors cursor-col-resize relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-8 flex flex-col justify-center items-center gap-0.5">
              <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
              <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
              <div className="w-1 h-1 bg-gray-500 rounded-full"></div>
            </div>
          </PanelResizeHandle>

          {/* Right panel - Preview */}
          <Panel defaultSize={50} minSize={30}>
            <div className="h-full bg-[#1e1e1e]">
              <TypographyPreview isExpanded={isExpanded} onToggleExpand={() => setIsExpanded(!isExpanded)} />
            </div>
          </Panel>
        </PanelGroup>
      )}
    </div>
  );
}