// Motor centralizado de temas, tokens CSS y personalización (Niveles Advanced y Extreme).

export const DEFAULT_THEME_CONFIG = {
  id: 'oversharing-dark',
  name: 'Oversharing Dark',
  isPreset: true,
  colorMode: 'dark', // 'dark' | 'light' | 'system'
  // Nivel Advanced
  bg: '#090a0d',
  surface: '#12141a',
  surfaceAlt: '#181b23',
  ink: '#f4f6fb',
  inkMuted: '#9aa3b5',
  accent: '#2f80ff',
  border: '#252a36',
  fontDisplay: "'Space Grotesk', 'Open Sauce One', sans-serif",
  fontEditorial: "'Instrument Serif', Georgia, serif",
  fontUi: "'Open Sauce One', Inter, system-ui, sans-serif",
  fontSize: 16,
  spacingScale: 1, // 0.85 | 1 | 1.15
  radius: 14,
  shadowLevel: 'subtle', // 'none' | 'subtle' | 'elevated'
  glassAlpha: 0.78,
  glassBlur: 16,
  animations: 'on', // 'on' | 'reduced' | 'off'
  cardStyle: 'bordered', // 'bordered' | 'filled' | 'glass'
  // Nivel Extreme (opcional)
  extremeEnabled: false,
  containerWidth: 1240,
  borderWidth: 1,
  buttonShape: 'rounded', // 'rounded' | 'pill' | 'sharp'
  headingScale: 1,
  gridOpacity: 0.04,
  saturation: 100
};

export const THEME_PRESETS = [
  { ...DEFAULT_THEME_CONFIG },
  {
    ...DEFAULT_THEME_CONFIG,
    id: 'oversharing-light',
    name: 'Oversharing Light',
    colorMode: 'light',
    bg: '#f6f8fc',
    surface: '#ffffff',
    surfaceAlt: '#eef2f8',
    ink: '#0f141e',
    inkMuted: '#535d70',
    accent: '#1a66ff',
    border: '#dbe2ee',
    glassAlpha: 0.85
  },
  {
    ...DEFAULT_THEME_CONFIG,
    id: 'carbon-minimal',
    name: 'Carbon Minimal',
    colorMode: 'dark',
    bg: '#0e0f11',
    surface: '#16181c',
    surfaceAlt: '#1e2127',
    ink: '#f0f1f4',
    inkMuted: '#8d93a1',
    accent: '#ffb84d',
    border: '#2b2f38'
  },
  {
    ...DEFAULT_THEME_CONFIG,
    id: 'paper-editorial',
    name: 'Paper Editorial',
    colorMode: 'light',
    bg: '#f7f5f0',
    surface: '#fffefb',
    surfaceAlt: '#edeae1',
    ink: '#171614',
    inkMuted: '#635f57',
    accent: '#2f80ff',
    border: '#dcd7ca',
    radius: 8,
    shadowLevel: 'none'
  },
  {
    ...DEFAULT_THEME_CONFIG,
    id: 'nord-slate',
    name: 'Nord Slate',
    colorMode: 'dark',
    bg: '#11161f',
    surface: '#171e29',
    surfaceAlt: '#1f2836',
    ink: '#eceff4',
    inkMuted: '#93a1b8',
    accent: '#56c2ff',
    border: '#2b3648'
  },
  {
    ...DEFAULT_THEME_CONFIG,
    id: 'terminal-phosphor',
    name: 'Terminal Phosphor',
    colorMode: 'dark',
    bg: '#080c0a',
    surface: '#0f1612',
    surfaceAlt: '#151f1a',
    ink: '#e7f4ec',
    inkMuted: '#87a896',
    accent: '#54d18c',
    border: '#22352a',
    radius: 6
  }
];

const STORAGE_ACTIVE_KEY = 'ovsu-theme-active-v2';
const STORAGE_CUSTOM_KEY = 'ovsu-theme-custom-list-v2';

function sanitizeColor(val, fallback) {
  if (typeof val !== 'string') return fallback;
  const trimmed = val.trim();
  return /^#[0-9a-fA-F]{3,8}$/.test(trimmed) ? trimmed : fallback;
}

export function normalizeThemeConfig(raw = {}) {
  const base = { ...DEFAULT_THEME_CONFIG };
  const num = (v, min, max, def) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : def;
  };
  return {
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim().slice(0, 60) : 'custom-' + Date.now(),
    name: typeof raw.name === 'string' && raw.name.trim() ? raw.name.trim().slice(0, 50) : 'Tema personalizado',
    isPreset: Boolean(raw.isPreset),
    colorMode: ['dark', 'light', 'system'].includes(raw.colorMode) ? raw.colorMode : base.colorMode,
    bg: sanitizeColor(raw.bg, base.bg),
    surface: sanitizeColor(raw.surface, base.surface),
    surfaceAlt: sanitizeColor(raw.surfaceAlt, base.surfaceAlt),
    ink: sanitizeColor(raw.ink, base.ink),
    inkMuted: sanitizeColor(raw.inkMuted, base.inkMuted),
    accent: sanitizeColor(raw.accent, base.accent),
    border: sanitizeColor(raw.border, base.border),
    fontDisplay: typeof raw.fontDisplay === 'string' && raw.fontDisplay.trim() ? raw.fontDisplay : base.fontDisplay,
    fontEditorial: typeof raw.fontEditorial === 'string' && raw.fontEditorial.trim() ? raw.fontEditorial : base.fontEditorial,
    fontUi: typeof raw.fontUi === 'string' && raw.fontUi.trim() ? raw.fontUi : base.fontUi,
    fontSize: num(raw.fontSize, 13, 20, base.fontSize),
    spacingScale: num(raw.spacingScale, 0.8, 1.3, base.spacingScale),
    radius: num(raw.radius, 0, 28, base.radius),
    shadowLevel: ['none', 'subtle', 'elevated'].includes(raw.shadowLevel) ? raw.shadowLevel : base.shadowLevel,
    glassAlpha: num(raw.glassAlpha, 0.4, 1, base.glassAlpha),
    glassBlur: num(raw.glassBlur, 0, 32, base.glassBlur),
    animations: ['on', 'reduced', 'off'].includes(raw.animations) ? raw.animations : base.animations,
    cardStyle: ['bordered', 'filled', 'glass'].includes(raw.cardStyle) ? raw.cardStyle : base.cardStyle,
    extremeEnabled: Boolean(raw.extremeEnabled),
    containerWidth: num(raw.containerWidth, 960, 1520, base.containerWidth),
    borderWidth: num(raw.borderWidth, 0, 3, base.borderWidth),
    buttonShape: ['rounded', 'pill', 'sharp'].includes(raw.buttonShape) ? raw.buttonShape : base.buttonShape,
    headingScale: num(raw.headingScale, 0.85, 1.25, base.headingScale),
    gridOpacity: num(raw.gridOpacity, 0, 0.14, base.gridOpacity),
    saturation: num(raw.saturation, 50, 150, base.saturation)
  };
}

export class ThemeEngine {
  constructor() {
    this.listeners = new Set();
    this.customThemes = this.loadCustomThemes();
    this.activeConfig = this.loadInitialConfig();
    this.mediaQuery = typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: light)')
      : null;
    if (this.mediaQuery?.addEventListener) {
      this.mediaQuery.addEventListener('change', () => {
        if (this.activeConfig.colorMode === 'system') {
          this.applyToDocument();
          this.notify();
        }
      });
    }
  }

  loadCustomThemes() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_CUSTOM_KEY) || '[]');
      if (!Array.isArray(parsed)) return [];
      return parsed.map(t => normalizeThemeConfig({ ...t, isPreset: false }));
    } catch {
      return [];
    }
  }

  saveCustomThemes() {
    try {
      localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(this.customThemes));
    } catch {}
  }

  loadInitialConfig() {
    try {
      const params = new URLSearchParams(window.location.search);
      const sharedCode = params.get('theme');
      if (sharedCode) {
        const decoded = this.decodeShareCode(sharedCode);
        if (decoded) return decoded;
      }
      const saved = localStorage.getItem(STORAGE_ACTIVE_KEY);
      if (saved) return normalizeThemeConfig(JSON.parse(saved));
    } catch {}
    return { ...DEFAULT_THEME_CONFIG };
  }

  persistActive() {
    try {
      localStorage.setItem(STORAGE_ACTIVE_KEY, JSON.stringify(this.activeConfig));
    } catch {}
  }

  getResolvedColorMode() {
    if (this.activeConfig.colorMode === 'system') {
      return this.mediaQuery?.matches ? 'light' : 'dark';
    }
    return this.activeConfig.colorMode;
  }

  getAllThemes() {
    return [...THEME_PRESETS, ...this.customThemes];
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify(meta = {}) {
    this.listeners.forEach(fn => {
      try { fn(this.activeConfig, meta); } catch {}
    });
  }

  applyToDocument() {
    const cfg = this.activeConfig;
    const root = document.documentElement;
    const resolvedMode = this.getResolvedColorMode();
    root.dataset.theme = resolvedMode;
    root.dataset.animations = cfg.animations;
    root.dataset.cardStyle = cfg.cardStyle;
    root.dataset.buttonShape = cfg.buttonShape;

    // Si el modo es 'system' y coincide con un preset oscuro/claro, adapta paleta si no fue editada manualmente.
    let bg = cfg.bg;
    let surface = cfg.surface;
    let surfaceAlt = cfg.surfaceAlt;
    let ink = cfg.ink;
    let inkMuted = cfg.inkMuted;
    let border = cfg.border;

    if (cfg.colorMode === 'system') {
      const sysPreset = resolvedMode === 'light' ? THEME_PRESETS[1] : THEME_PRESETS[0];
      if (cfg.id === 'oversharing-dark' || cfg.id === 'oversharing-light') {
        bg = sysPreset.bg;
        surface = sysPreset.surface;
        surfaceAlt = sysPreset.surfaceAlt;
        ink = sysPreset.ink;
        inkMuted = sysPreset.inkMuted;
        border = sysPreset.border;
      }
    }

    const shadows = {
      none: 'none',
      subtle: resolvedMode === 'light'
        ? '0 12px 32px -16px rgba(15, 20, 30, 0.14)'
        : '0 16px 40px -18px rgba(0, 0, 0, 0.55)',
      elevated: resolvedMode === 'light'
        ? '0 24px 56px -18px rgba(15, 20, 30, 0.22)'
        : '0 26px 64px -18px rgba(0, 0, 0, 0.78)'
    };

    const s = root.style;
    s.setProperty('--bg', bg);
    s.setProperty('--surface-color', surface);
    s.setProperty('--surface-raised', surfaceAlt);
    s.setProperty('--text', ink);
    s.setProperty('--muted', inkMuted);
    s.setProperty('--line-soft', border);
    s.setProperty('--accent-color', cfg.accent);
    // Si no hay tema de extensión activo, sincronizamos --mint / --green con el acento.
    if (!root.dataset.extension) {
      s.setProperty('--mint', cfg.accent);
      s.setProperty('--green', cfg.accent);
    }
    s.setProperty('--font-display', cfg.fontDisplay);
    s.setProperty('--font-editorial', cfg.fontEditorial);
    s.setProperty('--ui-font', cfg.fontUi);
    s.setProperty('--base-font-size', `${cfg.fontSize}px`);
    s.setProperty('--space-scale', String(cfg.spacingScale));
    s.setProperty('--ui-radius', `${cfg.radius}px`);
    s.setProperty('--panel-shadow', shadows[cfg.shadowLevel] || shadows.subtle);
    s.setProperty('--glass-alpha', String(cfg.glassAlpha));
    s.setProperty('--glass-blur', `${cfg.glassBlur}px`);
    s.setProperty('--container-max', `${cfg.containerWidth}px`);
    s.setProperty('--border-width', `${cfg.borderWidth}px`);
    s.setProperty('--heading-scale', String(cfg.headingScale));
    s.setProperty('--grid-opacity', String(cfg.gridOpacity));
    s.setProperty('--ui-saturation', `${cfg.saturation}%`);
  }

  update(patch, { persist = true, rangeOnly = false } = {}) {
    this.activeConfig = normalizeThemeConfig({ ...this.activeConfig, ...patch });
    if (persist) this.persistActive();
    this.applyToDocument();
    this.notify({ rangeOnly, patch });
  }

  setColorMode(mode) {
    if (mode === 'light' && this.activeConfig.id === 'oversharing-dark') {
      this.selectTheme('oversharing-light', { keepAccent: true });
      return;
    }
    if (mode === 'dark' && this.activeConfig.id === 'oversharing-light') {
      this.selectTheme('oversharing-dark', { keepAccent: true });
      return;
    }
    this.update({ colorMode: mode });
  }

  selectTheme(id, { keepAccent = false } = {}) {
    const found = this.getAllThemes().find(t => t.id === id);
    if (!found) return false;
    const accent = keepAccent ? this.activeConfig.accent : found.accent;
    this.activeConfig = normalizeThemeConfig({ ...found, accent });
    this.persistActive();
    this.applyToDocument();
    this.notify();
    return true;
  }

  saveAsCustomTheme(name) {
    const cleanName = String(name || '').trim() || 'Mi tema';
    const newTheme = normalizeThemeConfig({
      ...this.activeConfig,
      id: 'custom-' + Date.now().toString(36),
      name: cleanName,
      isPreset: false
    });
    this.customThemes.push(newTheme);
    this.saveCustomThemes();
    this.activeConfig = { ...newTheme };
    this.persistActive();
    this.applyToDocument();
    this.notify();
    return newTheme;
  }

  updateCustomTheme(id) {
    const idx = this.customThemes.findIndex(t => t.id === id);
    if (idx === -1) return false;
    const updated = normalizeThemeConfig({
      ...this.activeConfig,
      id,
      name: this.customThemes[idx].name,
      isPreset: false
    });
    this.customThemes[idx] = updated;
    this.saveCustomThemes();
    this.activeConfig = { ...updated };
    this.persistActive();
    this.notify();
    return true;
  }

  duplicateTheme(id) {
    const src = this.getAllThemes().find(t => t.id === id);
    if (!src) return null;
    const copy = normalizeThemeConfig({
      ...src,
      id: 'custom-' + Date.now().toString(36),
      name: `${src.name} (copia)`,
      isPreset: false
    });
    this.customThemes.push(copy);
    this.saveCustomThemes();
    this.activeConfig = { ...copy };
    this.persistActive();
    this.applyToDocument();
    this.notify();
    return copy;
  }

  deleteCustomTheme(id) {
    const before = this.customThemes.length;
    this.customThemes = this.customThemes.filter(t => t.id !== id);
    if (this.customThemes.length === before) return false;
    this.saveCustomThemes();
    if (this.activeConfig.id === id) {
      this.selectTheme('oversharing-dark');
    } else {
      this.notify();
    }
    return true;
  }

  resetDefaults() {
    this.activeConfig = { ...DEFAULT_THEME_CONFIG };
    this.persistActive();
    this.applyToDocument();
    this.notify();
  }

  encodeShareCode(cfg = this.activeConfig) {
    const json = JSON.stringify(cfg);
    return btoa(unescape(encodeURIComponent(json)));
  }

  decodeShareCode(code) {
    try {
      const json = decodeURIComponent(escape(atob(String(code).trim())));
      return normalizeThemeConfig(JSON.parse(json));
    } catch {
      return null;
    }
  }

  getShareUrl() {
    const url = new URL(window.location.href);
    url.searchParams.set('theme', this.encodeShareCode());
    return url.toString();
  }

  importJson(jsonString) {
    const parsed = JSON.parse(String(jsonString));
    const normalized = normalizeThemeConfig({
      ...parsed,
      id: 'imported-' + Date.now().toString(36),
      isPreset: false
    });
    this.customThemes.push(normalized);
    this.saveCustomThemes();
    this.activeConfig = { ...normalized };
    this.persistActive();
    this.applyToDocument();
    this.notify();
    return normalized;
  }

  exportJson() {
    return JSON.stringify(this.activeConfig, null, 2);
  }
}
