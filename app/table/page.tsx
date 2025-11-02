'use client';

import { TypographyControls } from '@/app/components/organisms/TypographyControls';
import { TypographyPreview } from '@/app/components/organisms/TypographyPreview';

export default function TablePage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      {/* Header */}
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="px-6 py-4">
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
            Typography
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Define text styles with harmonic ratios and responsive breakpoints
          </p>
        </div>
      </header>

      {/* Main content with CSS grid layout */}
      <main className="grid grid-cols-[360px_1fr] min-h-[calc(100vh-80px)]">
        {/* Left sidebar - Controls */}
        <aside className="border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
          <TypographyControls />
        </aside>
        
        {/* Right pane - Preview */}
        <section className="bg-zinc-50 dark:bg-zinc-900">
          <TypographyPreview />
        </section>
      </main>
    </div>
  );
}