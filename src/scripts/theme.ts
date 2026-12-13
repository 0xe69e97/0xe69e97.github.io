export type ThemeMode = 'sky' | 'paper' | 'pine' | 'midnight';
export type LineHeightMode = 'compact' | 'comfortable' | 'relaxed';
export type FontFamilyMode = 'sans' | 'serif';

const THEME_KEY = 'lishu-theme';
const LAST_LIGHT_KEY = 'lishu-last-light-theme';
const FONT_SIZE_KEY = 'lishu-font-size';
const LINE_HEIGHT_KEY = 'lishu-line-height';
const FONT_FAMILY_KEY = 'lishu-font-family';

export const THEME_COLORS: Record<ThemeMode, string> = {
  sky: '#96D2F0',
  paper: '#EAE2D3',
  pine: '#C5DFC8',
  midnight: '#0B1221',
};

const LINE_HEIGHT_MAP: Record<LineHeightMode, string> = {
  compact: '1.68',
  comfortable: '1.85',
  relaxed: '2.05',
};

const FONT_FAMILY_MAP: Record<FontFamilyMode, string> = {
  sans: 'var(--font-sans)',
  serif: 'var(--font-serif)',
};

export function getTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'sky';
  const stored = window.localStorage.getItem(THEME_KEY) as ThemeMode | null;
  if (stored && stored in THEME_COLORS) return stored;
  return 'sky';
}

export function applyTheme(theme: ThemeMode): void {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', theme);
  window.localStorage.setItem(THEME_KEY, theme);
  if (theme !== 'midnight') {
    window.localStorage.setItem(LAST_LIGHT_KEY, theme);
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', THEME_COLORS[theme]);
  }
  window.dispatchEvent(new CustomEvent('lishu:theme-change', { detail: { theme } }));
}

export function toggleDarkMode(): ThemeMode {
  const current = getTheme();
  if (current === 'midnight') {
    const lastLight = (window.localStorage.getItem(LAST_LIGHT_KEY) as ThemeMode | null) || 'sky';
    const next: ThemeMode = lastLight === 'midnight' ? 'sky' : lastLight;
    applyTheme(next);
    return next;
  }
  applyTheme('midnight');
  return 'midnight';
}

export function getFontSize(): number {
  if (typeof window === 'undefined') return 100;
  const raw = Number(window.localStorage.getItem(FONT_SIZE_KEY));
  if (Number.isFinite(raw) && raw >= 85 && raw <= 135) return raw;
  return 100;
}

export function applyFontSize(percent: number): number {
  const clamped = Math.max(85, Math.min(135, Math.round(percent / 5) * 5));
  if (typeof document !== 'undefined') {
    const px = (17 * clamped) / 100;
    document.documentElement.style.setProperty('--reader-font-size', `${px.toFixed(2)}px`);
    window.localStorage.setItem(FONT_SIZE_KEY, String(clamped));
    window.dispatchEvent(new CustomEvent('lishu:reader-prefs-change'));
  }
  return clamped;
}

export function getLineHeight(): LineHeightMode {
  if (typeof window === 'undefined') return 'comfortable';
  const raw = window.localStorage.getItem(LINE_HEIGHT_KEY) as LineHeightMode | null;
  if (raw && raw in LINE_HEIGHT_MAP) return raw;
  return 'comfortable';
}

export function applyLineHeight(mode: LineHeightMode): void {
  if (typeof document === 'undefined') return;
  document.documentElement.style.setProperty('--reader-line-height', LINE_HEIGHT_MAP[mode]);
  window.localStorage.setItem(LINE_HEIGHT_KEY, mode);
  window.dispatchEvent(new CustomEvent('lishu:reader-prefs-change'));
}

export function getFontFamily(): FontFamilyMode {
  if (typeof window === 'undefined') return 'sans';
  const raw = window.localStorage.getItem(FONT_FAMILY_KEY) as FontFamilyMode | null;
  if (raw && raw in FONT_FAMILY_MAP) return raw;
  return 'sans';
}

export function applyFontFamily(mode: FontFamilyMode): void {
  if (typeof document === 'undefined') return;
  document.documentElement.style.setProperty('--reader-font-family', FONT_FAMILY_MAP[mode]);
  window.localStorage.setItem(FONT_FAMILY_KEY, mode);
  window.dispatchEvent(new CustomEvent('lishu:reader-prefs-change'));
}
