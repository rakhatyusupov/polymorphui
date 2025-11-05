import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { persist, createJSONStorage } from 'zustand/middleware';
import { 
  TypographyDoc, 
  TextStyle, 
  BreakpointId, 
  DEFAULT_TYPOGRAPHY_DOC,
  DEFAULT_BASE,
  Px,
  Ratio 
} from '../types/typography';

export interface TypographyState {
  doc: TypographyDoc;
  activeBreakpoints: BreakpointId[]; // активные брейкпойнты
  
  // Actions for active breakpoints
  addBreakpoint: (bp: BreakpointId) => void;
  removeBreakpoint: (bp: BreakpointId) => void;
  resetBreakpoint: (bp: BreakpointId) => void;
  
  // Actions for base settings
  updateBaseSize: (breakpoint: BreakpointId, sizePx: Px) => void;
  updateBaseLineHeight: (breakpoint: BreakpointId, lineHeightPct: number) => void;
  updateBaseSizeUnit: (breakpoint: BreakpointId, unit: 'px' | 'rem' | 'em' | '%') => void;
  updateBaseLineHeightUnit: (breakpoint: BreakpointId, unit: 'px' | 'rem' | 'em' | '%') => void;
  
  // Actions for text styles
  addTextStyle: (name: string, ratioToBase: Ratio) => void;
  updateTextStyle: (id: string, updates: Partial<TextStyle>) => void;
  deleteTextStyle: (id: string) => void;
  reorderTextStyles: (startIndex: number, endIndex: number) => void;
  
  // Actions for breakpoint-specific overrides
  updateStyleForBreakpoint: (
    styleId: string, 
    breakpoint: BreakpointId, 
    updates: { ratioToBase?: Ratio; sizePx?: Px; lineHeightPct?: number }
  ) => void;
  clearStyleBreakpointOverride: (styleId: string, breakpoint: BreakpointId) => void;
  
  // Computed values
  getResolvedStyleValue: (styleId: string, breakpoint: BreakpointId) => {
    sizePx: Px;
    lineHeightPct: number;
    ratioToBase: Ratio;
  };
  
  // Export functionality
  exportToJSON: () => string;
  
  // Reset functionality
  resetToDefaults: () => void;
}

export const useTypographyStore = create<TypographyState>()(
  persist(
    immer((set, get) => ({
      doc: DEFAULT_TYPOGRAPHY_DOC,
      activeBreakpoints: ['desktop', 'laptop', 'tablet', 'phone'],
      
      addBreakpoint: (bp) =>
        set((state) => {
          if (!state.activeBreakpoints.includes(bp)) {
            state.activeBreakpoints.push(bp);
          }
        }),
        
      removeBreakpoint: (bp) =>
        set((state) => {
          state.activeBreakpoints = state.activeBreakpoints.filter(b => b !== bp);
        }),
        
      resetBreakpoint: (bp) =>
        set((state) => {
          state.doc.base[bp] = DEFAULT_BASE[bp];
        }),
      
      updateBaseSize: (breakpoint, sizePx) =>
        set((state) => {
          state.doc.base[breakpoint].sizePx = sizePx;
        }),
        
      updateBaseLineHeight: (breakpoint, lineHeightPct) =>
        set((state) => {
          state.doc.base[breakpoint].lineHeightPct = lineHeightPct;
        }),
        
      updateBaseSizeUnit: (breakpoint, unit) =>
        set((state) => {
          state.doc.base[breakpoint].sizeUnit = unit;
        }),
        
      updateBaseLineHeightUnit: (breakpoint, unit) =>
        set((state) => {
          const currentValue = state.doc.base[breakpoint].lineHeightPct;
          const currentUnit = state.doc.base[breakpoint].lineHeightUnit || '%';
          
          // Convert value when unit changes
          if (currentUnit !== unit) {
            // If changing from %, convert to the new unit appropriately
            if (currentUnit === '%') {
              if (unit === 'px') {
                // Convert % to px (assuming base font size for calculation)
                state.doc.base[breakpoint].lineHeightPct = Math.round(currentValue * state.doc.base[breakpoint].sizePx / 100);
              } else {
                // For rem/em, convert % to decimal (e.g., 140% -> 1.4)
                state.doc.base[breakpoint].lineHeightPct = currentValue / 100;
              }
            } else if (unit === '%') {
              // Converting to %, multiply by 100
              if (currentUnit === 'px') {
                state.doc.base[breakpoint].lineHeightPct = Math.round(currentValue * 100 / state.doc.base[breakpoint].sizePx);
              } else {
                state.doc.base[breakpoint].lineHeightPct = currentValue * 100;
              }
            }
          }
          
          state.doc.base[breakpoint].lineHeightUnit = unit;
        }),
        
      addTextStyle: (name, ratioToBase) =>
        set((state) => {
          const newStyle: TextStyle = {
            id: crypto.randomUUID(),
            name,
            ratioToBase,
          };
          state.doc.styles.push(newStyle);
        }),
        
      updateTextStyle: (id, updates) =>
        set((state) => {
          const index = state.doc.styles.findIndex(style => style.id === id);
          if (index !== -1) {
            Object.assign(state.doc.styles[index], updates);
          }
        }),
        
      deleteTextStyle: (id) =>
        set((state) => {
          state.doc.styles = state.doc.styles.filter(style => style.id !== id);
        }),
        
      reorderTextStyles: (startIndex, endIndex) =>
        set((state) => {
          const [removed] = state.doc.styles.splice(startIndex, 1);
          state.doc.styles.splice(endIndex, 0, removed);
        }),
        
      updateStyleForBreakpoint: (styleId, breakpoint, updates) =>
        set((state) => {
          const style = state.doc.styles.find(s => s.id === styleId);
          if (style) {
            if (!style.perBp) {
              style.perBp = {};
            }
            if (!style.perBp[breakpoint]) {
              style.perBp[breakpoint] = {};
            }
            Object.assign(style.perBp[breakpoint], updates);
          }
        }),
        
      clearStyleBreakpointOverride: (styleId, breakpoint) =>
        set((state) => {
          const style = state.doc.styles.find(s => s.id === styleId);
          if (style?.perBp?.[breakpoint]) {
            delete style.perBp[breakpoint];
            // Clean up empty perBp object
            if (Object.keys(style.perBp).length === 0) {
              delete style.perBp;
            }
          }
        }),
        
      getResolvedStyleValue: (styleId, breakpoint) => {
        const state = get();
        const style = state.doc.styles.find(s => s.id === styleId);
        const baseStyle = state.doc.base[breakpoint];
        
        if (!style) {
          return {
            sizePx: baseStyle.sizePx,
            lineHeightPct: baseStyle.lineHeightPct,
            ratioToBase: 1,
          };
        }
        
        // Get the effective ratio (check for breakpoint override first)
        const effectiveRatio = style.perBp?.[breakpoint]?.ratioToBase ?? style.ratioToBase;
        
        // Get the effective size (check for explicit px override first)
        const explicitSizePx = style.perBp?.[breakpoint]?.sizePx;
        const calculatedSizePx = Math.round(baseStyle.sizePx * effectiveRatio);
        const effectiveSizePx = explicitSizePx ?? calculatedSizePx;
        
        // Get the effective line height
        const effectiveLineHeightPct = style.perBp?.[breakpoint]?.lineHeightPct ?? baseStyle.lineHeightPct;
        
        return {
          sizePx: effectiveSizePx,
          lineHeightPct: effectiveLineHeightPct,
          ratioToBase: effectiveRatio,
        };
      },
      
      exportToJSON: () => {
        const state = get();
        return JSON.stringify(state.doc, null, 2);
      },
      
      resetToDefaults: () =>
        set((state) => {
          state.doc = DEFAULT_TYPOGRAPHY_DOC;
        }),
    })),
    {
      name: 'polymorph/v1/typography',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    }
  )
);