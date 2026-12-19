/**
 * HuntMyShow — Canonical White-Theme Design Tokens (v2.0)
 * Calibrated for WCAG 2.2 AA+ contrast, 8pt spatial grid, and Android 412x915 dp viewport.
 * Original Identity: Pure White (#FFFFFF) + Hunt Green (#04BB49) with White text (#FFFFFF) + Reserved Coral Alert (#E84A27).
 * Note: #FFFFFF on #04BB49 measures 2.56:1 WCAG contrast; use SemiBold/Bold >=15px with subtle textLegibilityShadow
 * on solid CTAs and accessible deep green (#037E32, 5.21:1) for small inline text links on white backgrounds.
 */

export const colors = {
  // 60% — Dominant Light / Porcelain Surfaces
  surface: {
    canvas: '#FFFFFF',
    alabaster: '#F7F8FA',
    well: '#F1F3F6',
    ticketPaper: '#FCFCFD',
    studioBackdrop: '#EEF1F4',
    scrim: 'rgba(14, 20, 27, 0.42)',
  },

  // 30% — Neutrals & Typography (Contrast checked vs #FFFFFF)
  ink: {
    primary: '#0E141B', // 18.3:1
    secondary: '#4A5568', // 7.5:1
    muted: '#64748B', // 4.7:1 (min body/caption)
    subtle: '#94A3B8', // disabled / decorative only
    inverse: '#FFFFFF',
  },
  border: {
    hairline: '#E6EAEF',
    strong: '#CBD5E1',
    subtle: '#F1F5F9',
  },

  // 10% — Brand & Semantic Accents
  brand: {
    primary: '#04BB49', // User-selected Hunt Green (text: #FFFFFF per brand spec; 2.56:1 note logged)
    primaryHover: '#039E3E', // Hover / gradient bottom stop (3.52:1 w/ white)
    primaryPressed: '#028534', // Active press state
    primaryTextOnWhite: '#037E32', // Small inline text links & active nav labels on #FFFFFF (5.21:1 AA)
    primaryTextOnWash: '#026E2B', // Badge text on mint wash (5.97:1 AA)
    mintWash: '#E9FBF0',
    mintBorder: '#9EEBB9',
    forestDeep: '#014D1E',
    ctaTextShadow: '0 1px 1px rgba(1, 77, 30, 0.24)', // Subtle crisp edge for #FFFFFF on #04BB49
  },
  semantic: {
    coralAlert: '#E84A27', // Filling fast / Urgent timer / Error punch block
    coralWash: '#FFF1EE',
    coralBorder: '#FECACA',
    marigold: '#D97706', // Ratings / Gold tier / Promotional highlight
    marigoldWash: '#FEF3C7',
    sapphire: '#1D4ED8', // External Maps / Cab Handoff
    sapphireWash: '#EFF6FF',
    soldSeat: '#E2E8F0',
    blockedSeat: '#FDE68A',
  },
} as const;

export const typography = {
  fontFamily: {
    display: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
    body: "'Inter', system-ui, -apple-system, sans-serif",
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
  },
  scale: {
    displayHero: { size: '26px', lineHeight: '32px', weight: 800, tracking: '-0.03em' },
    h1: { size: '22px', lineHeight: '28px', weight: 700, tracking: '-0.02em' },
    h2: { size: '17px', lineHeight: '22px', weight: 600, tracking: '-0.01em' },
    h3: { size: '15px', lineHeight: '20px', weight: 600, tracking: '-0.005em' },
    body: { size: '14px', lineHeight: '20px', weight: 400, tracking: '0em' },
    caption: { size: '12px', lineHeight: '16px', weight: 500, tracking: '0em' },
    microChip: { size: '11px', lineHeight: '14px', weight: 600, tracking: '0.04em' },
  },
} as const;

export const spacing = {
  unit: 8,
  half: 4,
  screenX: 16,
  screenXHero: 20,
  sectionGap: 24,
  cardPad: 16,
  touchMin: 48, // Android Material 3 minimum target
  ctaHeight: 52,
  bottomNavHeight: 68,
  gestureBarSafe: 20,
} as const;

export const radii = {
  chip: '999px',
  control: '14px',
  card: '18px',
  cardLarge: '22px',
  ticket: '24px',
  sheetTop: '28px',
  androidScreen: '38px',
  androidBezel: '50px',
} as const;

export const shadows = {
  cardSoft: '0 2px 10px -2px rgba(14, 20, 27, 0.06), 0 1px 2px rgba(14, 20, 27, 0.04)',
  cardHover: '0 10px 26px -8px rgba(14, 20, 27, 0.12), 0 2px 6px rgba(14, 20, 27, 0.05)',
  vectorAO:
    '0 4px 10px -2px rgba(14, 20, 27, 0.14), 0 18px 34px -10px rgba(4, 187, 73, 0.22)',
  ticket3D:
    '0 22px 44px -14px rgba(14, 20, 27, 0.22), 0 6px 14px -4px rgba(4, 187, 73, 0.18)',
  ctaPrimary: '0 10px 24px -8px rgba(4, 187, 73, 0.45)',
  stickyBar: '0 -6px 24px rgba(14, 20, 27, 0.07)',
} as const;

export const motion = {
  springSnappy: { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.8 },
  springTactile: { type: 'spring' as const, stiffness: 320, damping: 28, mass: 1 },
  springGentle: { type: 'spring' as const, stiffness: 220, damping: 26 },
  tapScale: 0.97,
} as const;

export const viewport = {
  androidWidth: 412,
  androidHeight: 915,
} as const;
