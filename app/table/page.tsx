'use client';

import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import { TypographyControls } from '@/app/components/organisms/TypographyControls';
import { TypographyPreview } from '@/app/components/organisms/TypographyPreview';

export default function TablePage() {
  return (
    <div className="h-screen bg-[#0a0a0a] text-white">
      <PanelGroup direction="horizontal">
        {/* Left panel - Controls */}
        <Panel defaultSize={50} minSize={30} maxSize={70}>
          <div className="h-full bg-[#0a0a0a] border-r border-[#1a1a1a]">
            <TypographyControls />
          </div>
        </Panel>

        {/* Resize handle */}
        <PanelResizeHandle className="w-1 bg-[#1a1a1a] hover:bg-[#2a2a2a] transition-colors cursor-col-resize" />

        {/* Right panel - Preview */}
        <Panel defaultSize={50} minSize={30}>
          <div className="h-full bg-[#0a0a0a]">
            <TypographyPreview />
          </div>
        </Panel>
      </PanelGroup>
    </div>
  );
}