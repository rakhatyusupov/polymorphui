import { z } from 'zod';

// Basic type definitions
export type BreakpointId = 'desktop' | 'laptop' | 'tablet' | 'phone';
export type Ratio = number; // e.g. 1.25
export type Px = number;    // integers only

// Text style value for a specific breakpoint
export type TextStyleValue = {
  fontFamily?: string;           // optional for now
  sizePx: Px;                    // resolved size for this bp
  lineHeightPct: number;         // e.g. 140 = 140%
  inheritsLineHeight?: boolean;  // if true, use global/base LH
  note?: string;
};

// Individual text style definition
export type TextStyle = {
  id: string;        // uuid
  name: string;      // user-defined (e.g., "Body", "H3")
  ratioToBase: number; // harmonic ratio relative to base (per-bp override allowed)
  context?: string;  // usage context description
  maxWidth?: number; // maximum width value
  maxWidthUnit?: 'px' | 'vw' | '%'; // unit for max width
  perBp?: Partial<Record<BreakpointId, { 
    ratioToBase?: Ratio; 
    sizePx?: Px; 
    lineHeightPct?: number 
  }>>;
};

// Main typography document structure
export type TypographyDoc = {
  breakpoints: Record<BreakpointId, { label: string; widthPx: number }>;
  base: Record<BreakpointId, { 
    sizePx: Px; 
    sizeUnit?: 'px' | 'rem' | 'em' | '%';
    lineHeightPct: number;
    lineHeightUnit?: 'px' | 'rem' | 'em' | '%';
  }>;
  styles: TextStyle[]; // list order = UI order
  presets: Array<{ id: string; name: string; ratio: number }>;
};

// Zod validation schemas

export const BreakpointIdSchema = z.enum(['desktop', 'laptop', 'tablet', 'phone']);

export const RatioSchema = z.number().min(0.1).max(10);

export const PxSchema = z.number().int().min(1).max(1000);

export const TextStyleValueSchema = z.object({
  fontFamily: z.string().optional(),
  sizePx: PxSchema,
  lineHeightPct: z.number().min(50).max(300),
  inheritsLineHeight: z.boolean().optional(),
  note: z.string().optional(),
});

export const TextStyleSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1).max(50),
  ratioToBase: RatioSchema,
  context: z.string().optional(),
  maxWidth: z.number().min(1).max(10000).optional(),
  maxWidthUnit: z.enum(['px', 'vw', '%']).optional(),
  perBp: z.record(
    BreakpointIdSchema,
    z.object({
      ratioToBase: RatioSchema.optional(),
      sizePx: PxSchema.optional(),
      lineHeightPct: z.number().min(50).max(300).optional(),
    })
  ).optional(),
});

export const BreakpointSchema = z.object({
  label: z.string(),
  widthPx: z.number().int().min(1),
});

export const BaseStyleSchema = z.object({
  sizePx: PxSchema,
  lineHeightPct: z.number().min(50).max(300),
});

export const PresetSchema = z.object({
  id: z.string(),
  name: z.string(),
  ratio: RatioSchema,
});

export const TypographyDocSchema = z.object({
  breakpoints: z.record(BreakpointIdSchema, BreakpointSchema),
  base: z.record(BreakpointIdSchema, BaseStyleSchema),
  styles: z.array(TextStyleSchema),
  presets: z.array(PresetSchema),
});

// Default data
export const DEFAULT_BREAKPOINTS: Record<BreakpointId, { label: string; widthPx: number }> = {
  desktop: { label: 'Desktop', widthPx: 1280 },
  laptop: { label: 'Laptop', widthPx: 1024 },
  tablet: { label: 'Tablet', widthPx: 768 },
  phone: { label: 'Phone', widthPx: 390 },
};

export const DEFAULT_BASE: Record<BreakpointId, { sizePx: Px; lineHeightPct: number }> = {
  desktop: { sizePx: 16, lineHeightPct: 140 },
  laptop: { sizePx: 16, lineHeightPct: 140 },
  tablet: { sizePx: 16, lineHeightPct: 140 },
  phone: { sizePx: 16, lineHeightPct: 140 },
};

export const DEFAULT_PRESETS = [
  { id: 'minor-second', name: 'Minor Second', ratio: 1.067 },
  { id: 'major-second', name: 'Major Second', ratio: 1.125 },
  { id: 'minor-third', name: 'Minor Third', ratio: 1.2 },
  { id: 'major-third', name: 'Major Third', ratio: 1.25 },
  { id: 'perfect-fourth', name: 'Perfect Fourth', ratio: 1.333 },
  { id: 'augmented-fourth', name: 'Augmented Fourth', ratio: 1.414 },
  { id: 'perfect-fifth', name: 'Perfect Fifth', ratio: 1.5 },
  { id: 'golden-ratio', name: 'Golden Ratio', ratio: 1.618 },
];

export const DEFAULT_TYPOGRAPHY_DOC: TypographyDoc = {
  breakpoints: DEFAULT_BREAKPOINTS,
  base: DEFAULT_BASE,
  styles: [
    {
      id: crypto.randomUUID(),
      name: 'body',
      ratioToBase: 1,
    },
    {
      id: crypto.randomUUID(),
      name: 'H3',
      ratioToBase: 1.5,
    },
  ],
  presets: DEFAULT_PRESETS,
};