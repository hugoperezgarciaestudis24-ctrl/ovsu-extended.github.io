// Interfaz reutilizable para el Panel Lateral Desplegable y la Página de Configuración Completa.

const FONT_UI_OPTIONS = [
  { label: 'Open Sauce One', value: "'Open Sauce One', Inter, system-ui, sans-serif" },
  { label: 'Space Grotesk', value: "'Space Grotesk', 'Open Sauce One', sans-serif" },
  { label: 'System UI / Inter', value: "Inter, ui-sans-serif, system-ui, sans-serif" },
  { label: 'JetBrains Mono', value: "'JetBrains Mono', ui-monospace, monospace" }
];

const FONT_DISPLAY_OPTIONS = [
  { label: 'Space Grotesk (Tech)', value: "'Space Grotesk', 'Open Sauce One', sans-serif" },
  { label: 'Open Sauce One', value: "'Open Sauce One', Inter, sans-serif" },
  { label: 'Instrument Serif (Editorial)', value: "'Instrument Serif', Georgia, serif" },
  { label: 'JetBrains Mono', value: "'JetBrains Mono', ui-monospace, monospace" }
];

const FONT_EDITORIAL_OPTIONS = [
  { label: 'Instrument Serif', value: "'Instrument Serif', Georgia, serif" },
  { label: 'Playfair Display / Georgia', value: "Georgia, 'Times New Roman', serif" },
  { label: 'Space Grotesk', value: "'Space Grotesk', sans-serif" }
];

const COPY = {
  es: {
    drawerTitle: 'Personalización',
    drawerSub: 'Ajustes en tiempo real estilo Monkeytype',
    openFullSettings: 'Abrir configuración completa →',
    colorMode: 'Modo de color',
    dark: 'Oscuro',
    light: 'Claro',
    system: 'Sistema',
    presetsTitle: 'Plugins y presets',
    customBadge: 'Propio',
    presetBadge: 'Preset',
    advancedTitle: 'Nivel Advanced',
    extremeToggle: 'Activar nivel Extreme (opcional)',
    extremeSub: 'Desbloquea control granular de retícula, anchos, formas y saturación.',
    colors: 'Paleta de colores',
    bg: 'Fondo base',
    surface: 'Superficie',
    surfaceAlt: 'Superficie secundaria',
    ink: 'Texto principal',
    inkMuted: 'Texto secundario',
    accent: 'Acento eléctrico',
    border: 'Bordes',
    typography: 'Tipografía y lectura',
    fontDisplay: 'Títulos / UI tech',
    fontEditorial: 'Encabezado editorial',
    fontUi: 'Texto y contenido',
    fontSize: 'Tamaño base',
    spacing: 'Espaciado',
    compact: 'Compacto',
    balanced: 'Equilibrado',
    airy: 'Amplio',
    geometry: 'Geometría y efectos',
    radius: 'Radio de esquinas',
    shadows: 'Sombras',
    shadowNone: 'Sin sombra',
    shadowSubtle: 'Discreta',
    shadowElevated: 'Elevada',
    glassAlpha: 'Transparencia panel',
    glassBlur: 'Desenfoque glass',
    animations: 'Animaciones',
    animOn: 'Activas',
    animReduced: 'Discretas',
    animOff: 'Desactivadas',
    cardStyle: 'Estilo de tarjetas',
    cardBordered: 'Con borde',
    cardFilled: 'Sólidas',
    cardGlass: 'Glass sutil',
    extremeTitle: 'Nivel Extreme',
    containerWidth: 'Ancho máximo',
    borderWidth: 'Grosor de borde',
    buttonShape: 'Forma de botones',
    btnRounded: 'Redondeado',
    btnPill: 'Pill',
    btnSharp: 'Recto',
    headingScale: 'Escala de títulos',
    gridOpacity: 'Retícula de fondo',
    saturation: 'Saturación global',
    manageTitle: 'Gestión de temas',
    newThemePlaceholder: 'Nombre de tu tema…',
    saveNew: 'Guardar como tema propio',
    updateCurrent: 'Actualizar tema actual',
    duplicate: 'Duplicar',
    delete: 'Eliminar',
    resetDefaults: 'Restaurar predeterminados',
    shareTitle: 'Compartir, importar y exportar',
    copyUrl: 'Copiar enlace del tema',
    copyCode: 'Copiar código',
    exportJson: 'Exportar JSON',
    importLabel: 'Pega un código de tema o JSON para importar:',
    importBtn: 'Importar tema',
    previewTitle: 'Vista previa en tiempo real',
    previewTag: 'EDITORIAL · TECH',
    previewHeadline: 'Privacidad diseñada con <em>precisión</em>',
    previewBody: 'Los cambios de color, tipografía, radios y efectos se aplican al instante en toda la interfaz.',
    previewBtnPrimary: 'Acción principal',
    previewBtnAlt: 'Secundario',
    msgSaved: 'Tema guardado en tu navegador.',
    msgCopied: 'Copiado al portapapeles.',
    msgImported: 'Tema importado y aplicado.',
    msgImportError: 'El código o JSON no es válido.',
    msgReset: 'Valores predeterminados restaurados.'
  },
  ca: {
    drawerTitle: 'Personalització',
    drawerSub: 'Ajustos en temps real estil Monkeytype',
    openFullSettings: 'Obrir configuració completa →',
    colorMode: 'Mode de color',
    dark: 'Fosc',
    light: 'Clar',
    system: 'Sistema',
    presetsTitle: 'Plugins i presets',
    customBadge: 'Propi',
    presetBadge: 'Preset',
    advancedTitle: 'Nivell Advanced',
    extremeToggle: 'Activar nivell Extreme (opcional)',
    extremeSub: 'Desbloqueja control granular de retícula, amplades, formes i saturació.',
    colors: 'Paleta de colors',
    bg: 'Fons base',
    surface: 'Superfície',
    surfaceAlt: 'Superfície secundària',
    ink: 'Text principal',
    inkMuted: 'Text secundari',
    accent: 'Accent elèctric',
    border: 'Vores',
    typography: 'Tipografia i lectura',
    fontDisplay: 'Títols / UI tech',
    fontEditorial: 'Capçalera editorial',
    fontUi: 'Text i contingut',
    fontSize: 'Mida base',
    spacing: 'Espaiat',
    compact: 'Compacte',
    balanced: 'Equilibrat',
    airy: 'Ampli',
    geometry: 'Geometria i efectes',
    radius: 'Radi de cantonades',
    shadows: 'Ombres',
    shadowNone: 'Sense ombra',
    shadowSubtle: 'Discreta',
    shadowElevated: 'Elevada',
    glassAlpha: 'Transparència panell',
    glassBlur: 'Desenfocament glass',
    animations: 'Animacions',
    animOn: 'Actives',
    animReduced: 'Discretes',
    animOff: 'Desactivades',
    cardStyle: 'Estil de targetes',
    cardBordered: 'Amb vora',
    cardFilled: 'Sòlides',
    cardGlass: 'Glass subtil',
    extremeTitle: 'Nivell Extreme',
    containerWidth: 'Amplada màxima',
    borderWidth: 'Gruix de vora',
    buttonShape: 'Forma de botons',
    btnRounded: 'Arrodonit',
    btnPill: 'Pill',
    btnSharp: 'Recte',
    headingScale: 'Escala de títols',
    gridOpacity: 'Retícula de fons',
    saturation: 'Saturació global',
    manageTitle: 'Gestió de temes',
    newThemePlaceholder: 'Nom del teu tema…',
    saveNew: 'Desar com a tema propi',
    updateCurrent: 'Actualitzar tema actual',
    duplicate: 'Duplicar',
    delete: 'Eliminar',
    resetDefaults: 'Restaurar predeterminats',
    shareTitle: 'Compartir, importar i exportar',
    copyUrl: 'Copiar enllaç del tema',
    copyCode: 'Copiar codi',
    exportJson: 'Exportar JSON',
    importLabel: 'Enganxa un codi de tema o JSON per importar:',
    importBtn: 'Importar tema',
    previewTitle: 'Vista prèvia en temps real',
    previewTag: 'EDITORIAL · TECH',
    previewHeadline: 'Privacitat dissenyada amb <em>precisió</em>',
    previewBody: 'Els canvis de color, tipografia, radis i efectes s’apliquen a l’instant a tota la interfície.',
    previewBtnPrimary: 'Acció principal',
    previewBtnAlt: 'Secundari',
    msgSaved: 'Tema desat al teu navegador.',
    msgCopied: 'Copiat al porta-retalls.',
    msgImported: 'Tema importat i aplicat.',
    msgImportError: 'El codi o JSON no és vàlid.',
    msgReset: 'Valors predeterminats restaurats.'
  },
  en: {
    drawerTitle: 'Customization',
    drawerSub: 'Real-time Monkeytype-inspired theme studio',
    openFullSettings: 'Open full theme studio →',
    colorMode: 'Color mode',
    dark: 'Dark',
    light: 'Light',
    system: 'System',
    presetsTitle: 'Plugins & presets',
    customBadge: 'Custom',
    presetBadge: 'Preset',
    advancedTitle: 'Advanced level',
    extremeToggle: 'Enable Extreme level (optional)',
    extremeSub: 'Unlock granular control over grid, widths, shapes, and saturation.',
    colors: 'Color palette',
    bg: 'Background',
    surface: 'Surface',
    surfaceAlt: 'Secondary surface',
    ink: 'Primary text',
    inkMuted: 'Muted text',
    accent: 'Electric accent',
    border: 'Borders',
    typography: 'Typography & reading',
    fontDisplay: 'Display / Tech UI',
    fontEditorial: 'Editorial display',
    fontUi: 'Body text',
    fontSize: 'Base font size',
    spacing: 'Spacing',
    compact: 'Compact',
    balanced: 'Balanced',
    airy: 'Airy',
    geometry: 'Geometry & effects',
    radius: 'Corner radius',
    shadows: 'Shadows',
    shadowNone: 'None',
    shadowSubtle: 'Subtle',
    shadowElevated: 'Elevated',
    glassAlpha: 'Panel opacity',
    glassBlur: 'Glass blur',
    animations: 'Animations',
    animOn: 'On',
    animReduced: 'Subtle',
    animOff: 'Off',
    cardStyle: 'Card style',
    cardBordered: 'Bordered',
    cardFilled: 'Filled',
    cardGlass: 'Subtle glass',
    extremeTitle: 'Extreme level',
    containerWidth: 'Max container width',
    borderWidth: 'Border thickness',
    buttonShape: 'Button shape',
    btnRounded: 'Rounded',
    btnPill: 'Pill',
    btnSharp: 'Sharp',
    headingScale: 'Heading scale',
    gridOpacity: 'Background grid',
    saturation: 'Global saturation',
    manageTitle: 'Theme management',
    newThemePlaceholder: 'Your theme name…',
    saveNew: 'Save as custom theme',
    updateCurrent: 'Update current theme',
    duplicate: 'Duplicate',
    delete: 'Delete',
    resetDefaults: 'Reset defaults',
    shareTitle: 'Share, import & export',
    copyUrl: 'Copy share link',
    copyCode: 'Copy theme code',
    exportJson: 'Export JSON',
    importLabel: 'Paste a theme code or JSON to import:',
    importBtn: 'Import theme',
    previewTitle: 'Live preview',
    previewTag: 'EDITORIAL · TECH',
    previewHeadline: 'Privacy crafted with <em>precision</em>',
    previewBody: 'Color, typography, radius, and effect changes update the entire interface immediately.',
    previewBtnPrimary: 'Primary action',
    previewBtnAlt: 'Secondary',
    msgSaved: 'Theme saved to your browser.',
    msgCopied: 'Copied to clipboard.',
    msgImported: 'Theme imported and applied.',
    msgImportError: 'Invalid theme code or JSON.',
    msgReset: 'Defaults restored.'
  }
};

function escHtml(s) {
  return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function updateRangeReadout(input) {
  const label = input.previousElementSibling?.matches?.('[data-range-title]')
    ? input.previousElementSibling
    : input.parentElement?.querySelector('[data-range-title]');
  if (!label) return;
  const value = Number(input.value);
  const format = label.dataset.rangeFormat;
  let display = String(value);
  if (format === 'px') display = `${value}px`;
  else if (format === 'percent') display = `${Math.round(value * 100)}%`;
  else if (format === 'percent-value') display = `${value}%`;
  else if (format === 'times') display = `${Number(value.toFixed(2))}×`;
  label.textContent = `${label.dataset.rangeTitle} (${display})`;
  const min = Number(input.min || 0);
  const max = Number(input.max || 100);
  const progress = max > min ? ((value - min) / (max - min)) * 100 : 0;
  input.style.setProperty('--range-progress', `${Math.min(100, Math.max(0, progress))}%`);
}

function syncRangeControls(container, config) {
  container.querySelectorAll('.range-input[data-num-prop]').forEach(input => {
    const value = String(config[input.dataset.numProp]);
    if (input.value !== value) input.value = value;
    updateRangeReadout(input);
  });
}

function bindRangeControls(container, engine) {
  let frame = 0;
  const pending = new Map();
  function flush(persist = false) {
    frame = 0;
    if (!pending.size) return;
    const patch = Object.fromEntries(pending);
    pending.clear();
    engine.update(patch, { persist, rangeOnly: true });
  }
  container.querySelectorAll('.range-input[data-num-prop]').forEach(input => {
    const queueValue = () => {
      pending.set(input.dataset.numProp, Number(input.value));
      updateRangeReadout(input);
    };
    input.addEventListener('input', () => {
      queueValue();
      if (!frame) frame = requestAnimationFrame(() => flush(false));
    });
    input.addEventListener('change', () => {
      queueValue();
      if (frame) cancelAnimationFrame(frame);
      flush(true);
    });
    updateRangeReadout(input);
  });
}

export function mountCustomizerDrawer(container, engine, { getLang, onOpenFullSettings }) {
  function render() {
    const lang = getLang();
    const t = COPY[lang] || COPY.es;
    const cfg = engine.activeConfig;
    const themes = engine.getAllThemes();

    container.innerHTML = `
      <div class="drawer-section">
        <div class="drawer-label">${escHtml(t.colorMode)}</div>
        <div class="seg-group">
          <button type="button" class="seg-btn ${cfg.colorMode === 'dark' ? 'active' : ''}" data-mode="dark">${esc(t.dark)}</button>
          <button type="button" class="seg-btn ${cfg.colorMode === 'light' ? 'active' : ''}" data-mode="light">${esc(t.light)}</button>
          <button type="button" class="seg-btn ${cfg.colorMode === 'system' ? 'active' : ''}" data-mode="system">${esc(t.system)}</button>
        </div>
      </div>

      <div class="drawer-section">
        <div class="drawer-label">${escHtml(t.presetsTitle)}</div>
        <div class="theme-chip-grid">
          ${themes.map(th => `
            <button type="button" class="theme-chip ${cfg.id === th.id ? 'active' : ''}" data-theme-id="${esc(th.id)}">
              <span class="theme-swatches"><i style="background:${esc(th.bg)}"></i><i style="background:${esc(th.accent)}"></i></span>
              <span>${esc(th.name)}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="drawer-section">
        <div class="drawer-label">${escHtml(t.colors)}</div>
        <div class="color-row-grid">
          <label class="color-field"><span>${esc(t.accent)}</span><input type="color" data-prop="accent" value="${esc(cfg.accent)}"></label>
          <label class="color-field"><span>${esc(t.bg)}</span><input type="color" data-prop="bg" value="${esc(cfg.bg)}"></label>
          <label class="color-field"><span>${esc(t.surface)}</span><input type="color" data-prop="surface" value="${esc(cfg.surface)}"></label>
          <label class="color-field"><span>${esc(t.ink)}</span><input type="color" data-prop="ink" value="${esc(cfg.ink)}"></label>
        </div>
      </div>

      <div class="drawer-section">
        <div class="drawer-label" data-range-title="${escHtml(t.radius)}" data-range-format="px">${escHtml(t.radius)} (${cfg.radius}px)</div>
        <input class="range-input" type="range" min="0" max="24" step="1" data-num-prop="radius" value="${cfg.radius}">
        <div class="drawer-label" data-range-title="${escHtml(t.fontSize)}" data-range-format="px" style="margin-top:10px">${escHtml(t.fontSize)} (${cfg.fontSize}px)</div>
        <input class="range-input" type="range" min="13" max="19" step="1" data-num-prop="fontSize" value="${cfg.fontSize}">
      </div>

      <div class="drawer-section">
        <label class="extreme-toggle-row">
          <input type="checkbox" data-bool-prop="extremeEnabled" ${cfg.extremeEnabled ? 'checked' : ''}>
          <span><strong>${esc(t.extremeToggle)}</strong></span>
        </label>
      </div>

      <div class="drawer-footer-actions">
        <button type="button" class="btn" data-open-full>${esc(t.openFullSettings)}</button>
        <button type="button" class="smallbtn" data-reset-all>${esc(t.resetDefaults)}</button>
      </div>
    `;

    function esc(v) { return escHtml(v); }

    container.querySelectorAll('[data-mode]').forEach(btn => {
      btn.addEventListener('click', () => engine.setColorMode(btn.dataset.mode));
    });
    container.querySelectorAll('[data-theme-id]').forEach(btn => {
      btn.addEventListener('click', () => engine.selectTheme(btn.dataset.themeId));
    });
    container.querySelectorAll('[data-prop]').forEach(inp => {
      inp.addEventListener('input', () => engine.update({ [inp.dataset.prop]: inp.value }));
    });
    bindRangeControls(container, engine);
    container.querySelector('[data-bool-prop="extremeEnabled"]')?.addEventListener('change', e => {
      engine.update({ extremeEnabled: e.target.checked });
    });
    container.querySelector('[data-open-full]')?.addEventListener('click', () => onOpenFullSettings());
    container.querySelector('[data-reset-all]')?.addEventListener('click', () => engine.resetDefaults());
  }

  render();
  return { render, syncRanges: () => syncRangeControls(container, engine.activeConfig) };
}

export function mountFullCustomizerPage(container, engine, { getLang }) {
  let statusMsg = '';
  let statusType = 'ok';

  function setStatus(msg, type = 'ok') {
    statusMsg = msg;
    statusType = type;
    const el = container.querySelector('[data-settings-status]');
    if (el) {
      el.textContent = msg;
      el.className = `settings-status is-${type}`;
      el.hidden = !msg;
    }
  }

  function render() {
    const lang = getLang();
    const t = COPY[lang] || COPY.es;
    const cfg = engine.activeConfig;
    const themes = engine.getAllThemes();
    const isCustomActive = !cfg.isPreset && engine.customThemes.some(x => x.id === cfg.id);

    container.innerHTML = `
      <div class="settings-layout">
        <div class="settings-main">
          <!-- Presets i gestió de temes -->
          <section class="panel settings-block">
            <div class="section-head">
              <span class="num">01</span>
              <div><h2>${escHtml(t.presetsTitle)}</h2><p>${escHtml(t.drawerSub)}</p></div>
            </div>
            <div class="theme-cards-grid">
              ${themes.map(th => {
                const active = cfg.id === th.id;
                return `
                  <article class="theme-gallery-card ${active ? 'active' : ''}">
                    <div class="theme-gallery-top">
                      <span class="theme-swatches large">
                        <i style="background:${escHtml(th.bg)}"></i>
                        <i style="background:${escHtml(th.surface)}"></i>
                        <i style="background:${escHtml(th.accent)}"></i>
                      </span>
                      <span class="chip ${th.isPreset ? '' : 'ok'}">${escHtml(th.isPreset ? t.presetBadge : t.customBadge)}</span>
                    </div>
                    <strong>${escHtml(th.name)}</strong>
                    <div class="theme-gallery-actions">
                      <button type="button" class="smallbtn ${active ? 'active' : ''}" data-select-theme="${escHtml(th.id)}">${active ? '✓' : 'Aplicar'}</button>
                      <button type="button" class="smallbtn" data-dup-theme="${escHtml(th.id)}">${escHtml(t.duplicate)}</button>
                      ${th.isPreset ? '' : `<button type="button" class="smallbtn" data-del-theme="${escHtml(th.id)}">${escHtml(t.delete)}</button>`}
                    </div>
                  </article>
                `;
              }).join('')}
            </div>

            <div class="theme-save-bar">
              <input type="text" data-new-theme-name placeholder="${escHtml(t.newThemePlaceholder)}" maxlength="40">
              <button type="button" class="btn" data-save-new>${escHtml(t.saveNew)}</button>
              ${isCustomActive ? `<button type="button" class="btn alt" data-update-current>${escHtml(t.updateCurrent)}</button>` : ''}
              <button type="button" class="smallbtn" data-reset-defaults>${escHtml(t.resetDefaults)}</button>
            </div>
          </section>

          <!-- Nivell Advanced -->
          <section class="panel settings-block">
            <div class="section-head">
              <span class="num">02</span>
              <div><h2>${escHtml(t.advancedTitle)}</h2></div>
            </div>

            <div class="settings-subgrid">
              <div>
                <div class="drawer-label">${escHtml(t.colorMode)}</div>
                <div class="seg-group">
                  <button type="button" class="seg-btn ${cfg.colorMode === 'dark' ? 'active' : ''}" data-mode="dark">${escHtml(t.dark)}</button>
                  <button type="button" class="seg-btn ${cfg.colorMode === 'light' ? 'active' : ''}" data-mode="light">${escHtml(t.light)}</button>
                  <button type="button" class="seg-btn ${cfg.colorMode === 'system' ? 'active' : ''}" data-mode="system">${escHtml(t.system)}</button>
                </div>
              </div>

              <div>
                <div class="drawer-label">${escHtml(t.spacing)}</div>
                <div class="seg-group">
                  <button type="button" class="seg-btn ${cfg.spacingScale === 0.85 ? 'active' : ''}" data-spacing="0.85">${escHtml(t.compact)}</button>
                  <button type="button" class="seg-btn ${cfg.spacingScale === 1 ? 'active' : ''}" data-spacing="1">${escHtml(t.balanced)}</button>
                  <button type="button" class="seg-btn ${cfg.spacingScale === 1.15 ? 'active' : ''}" data-spacing="1.15">${escHtml(t.airy)}</button>
                </div>
              </div>
            </div>

            <div class="drawer-label" style="margin-top:16px">${escHtml(t.colors)}</div>
            <div class="color-row-grid full">
              <label class="color-field"><span>${escHtml(t.accent)}</span><input type="color" data-prop="accent" value="${escHtml(cfg.accent)}"></label>
              <label class="color-field"><span>${escHtml(t.bg)}</span><input type="color" data-prop="bg" value="${escHtml(cfg.bg)}"></label>
              <label class="color-field"><span>${escHtml(t.surface)}</span><input type="color" data-prop="surface" value="${escHtml(cfg.surface)}"></label>
              <label class="color-field"><span>${escHtml(t.surfaceAlt)}</span><input type="color" data-prop="surfaceAlt" value="${escHtml(cfg.surfaceAlt)}"></label>
              <label class="color-field"><span>${escHtml(t.ink)}</span><input type="color" data-prop="ink" value="${escHtml(cfg.ink)}"></label>
              <label class="color-field"><span>${escHtml(t.inkMuted)}</span><input type="color" data-prop="inkMuted" value="${escHtml(cfg.inkMuted)}"></label>
              <label class="color-field"><span>${escHtml(t.border)}</span><input type="color" data-prop="border" value="${escHtml(cfg.border)}"></label>
            </div>

            <div class="drawer-label" style="margin-top:18px">${escHtml(t.typography)}</div>
            <div class="settings-subgrid">
              <label class="select-field"><span>${escHtml(t.fontDisplay)}</span>
                <select data-select-prop="fontDisplay">
                  ${FONT_DISPLAY_OPTIONS.map(o => `<option value="${escHtml(o.value)}" ${cfg.fontDisplay === o.value ? 'selected' : ''}>${escHtml(o.label)}</option>`).join('')}
                </select>
              </label>
              <label class="select-field"><span>${escHtml(t.fontEditorial)}</span>
                <select data-select-prop="fontEditorial">
                  ${FONT_EDITORIAL_OPTIONS.map(o => `<option value="${escHtml(o.value)}" ${cfg.fontEditorial === o.value ? 'selected' : ''}>${escHtml(o.label)}</option>`).join('')}
                </select>
              </label>
              <label class="select-field"><span>${escHtml(t.fontUi)}</span>
                <select data-select-prop="fontUi">
                  ${FONT_UI_OPTIONS.map(o => `<option value="${escHtml(o.value)}" ${cfg.fontUi === o.value ? 'selected' : ''}>${escHtml(o.label)}</option>`).join('')}
                </select>
              </label>
              <label class="range-field"><span data-range-title="${escHtml(t.fontSize)}" data-range-format="px">${escHtml(t.fontSize)} (${cfg.fontSize}px)</span>
                <input class="range-input" type="range" min="13" max="20" step="1" data-num-prop="fontSize" value="${cfg.fontSize}">
              </label>
            </div>

            <div class="drawer-label" style="margin-top:18px">${escHtml(t.geometry)}</div>
            <div class="settings-subgrid">
              <label class="range-field"><span data-range-title="${escHtml(t.radius)}" data-range-format="px">${escHtml(t.radius)} (${cfg.radius}px)</span>
                <input class="range-input" type="range" min="0" max="26" step="1" data-num-prop="radius" value="${cfg.radius}">
              </label>
              <label class="range-field"><span data-range-title="${escHtml(t.glassAlpha)}" data-range-format="percent">${escHtml(t.glassAlpha)} (${Math.round(cfg.glassAlpha * 100)}%)</span>
                <input class="range-input" type="range" min="0.4" max="1" step="0.02" data-num-prop="glassAlpha" value="${cfg.glassAlpha}">
              </label>
              <label class="range-field"><span data-range-title="${escHtml(t.glassBlur)}" data-range-format="px">${escHtml(t.glassBlur)} (${cfg.glassBlur}px)</span>
                <input class="range-input" type="range" min="0" max="32" step="1" data-num-prop="glassBlur" value="${cfg.glassBlur}">
              </label>
              <label class="select-field"><span>${escHtml(t.shadows)}</span>
                <select data-select-prop="shadowLevel">
                  <option value="none" ${cfg.shadowLevel === 'none' ? 'selected' : ''}>${escHtml(t.shadowNone)}</option>
                  <option value="subtle" ${cfg.shadowLevel === 'subtle' ? 'selected' : ''}>${escHtml(t.shadowSubtle)}</option>
                  <option value="elevated" ${cfg.shadowLevel === 'elevated' ? 'selected' : ''}>${escHtml(t.shadowElevated)}</option>
                </select>
              </label>
              <label class="select-field"><span>${escHtml(t.animations)}</span>
                <select data-select-prop="animations">
                  <option value="on" ${cfg.animations === 'on' ? 'selected' : ''}>${escHtml(t.animOn)}</option>
                  <option value="reduced" ${cfg.animations === 'reduced' ? 'selected' : ''}>${escHtml(t.animReduced)}</option>
                  <option value="off" ${cfg.animations === 'off' ? 'selected' : ''}>${escHtml(t.animOff)}</option>
                </select>
              </label>
              <label class="select-field"><span>${escHtml(t.cardStyle)}</span>
                <select data-select-prop="cardStyle">
                  <option value="bordered" ${cfg.cardStyle === 'bordered' ? 'selected' : ''}>${escHtml(t.cardBordered)}</option>
                  <option value="filled" ${cfg.cardStyle === 'filled' ? 'selected' : ''}>${escHtml(t.cardFilled)}</option>
                  <option value="glass" ${cfg.cardStyle === 'glass' ? 'selected' : ''}>${escHtml(t.cardGlass)}</option>
                </select>
              </label>
            </div>
          </section>

          <!-- Nivell Extreme (Opcional) -->
          <section class="panel settings-block">
            <label class="extreme-toggle-row large">
              <input type="checkbox" data-bool-prop="extremeEnabled" ${cfg.extremeEnabled ? 'checked' : ''}>
              <div>
                <strong>${escHtml(t.extremeToggle)}</strong>
                <p class="mini-note" style="margin:2px 0 0">${escHtml(t.extremeSub)}</p>
              </div>
            </label>
            <div class="extreme-controls" ${cfg.extremeEnabled ? '' : 'hidden'}>
              <div class="settings-subgrid" style="margin-top:16px">
                <label class="range-field"><span data-range-title="${escHtml(t.containerWidth)}" data-range-format="px">${escHtml(t.containerWidth)} (${cfg.containerWidth}px)</span>
                  <input class="range-input" type="range" min="960" max="1520" step="20" data-num-prop="containerWidth" value="${cfg.containerWidth}">
                </label>
                <label class="range-field"><span data-range-title="${escHtml(t.borderWidth)}" data-range-format="px">${escHtml(t.borderWidth)} (${cfg.borderWidth}px)</span>
                  <input class="range-input" type="range" min="0" max="3" step="1" data-num-prop="borderWidth" value="${cfg.borderWidth}">
                </label>
                <label class="range-field"><span data-range-title="${escHtml(t.headingScale)}" data-range-format="times">${escHtml(t.headingScale)} (${cfg.headingScale}×)</span>
                  <input class="range-input" type="range" min="0.85" max="1.25" step="0.05" data-num-prop="headingScale" value="${cfg.headingScale}">
                </label>
                <label class="range-field"><span data-range-title="${escHtml(t.gridOpacity)}" data-range-format="percent">${escHtml(t.gridOpacity)} (${Math.round(cfg.gridOpacity * 100)}%)</span>
                  <input class="range-input" type="range" min="0" max="0.14" step="0.01" data-num-prop="gridOpacity" value="${cfg.gridOpacity}">
                </label>
                <label class="range-field"><span data-range-title="${escHtml(t.saturation)}" data-range-format="percent-value">${escHtml(t.saturation)} (${cfg.saturation}%)</span>
                  <input class="range-input" type="range" min="60" max="140" step="5" data-num-prop="saturation" value="${cfg.saturation}">
                </label>
                <label class="select-field"><span>${escHtml(t.buttonShape)}</span>
                  <select data-select-prop="buttonShape">
                    <option value="rounded" ${cfg.buttonShape === 'rounded' ? 'selected' : ''}>${escHtml(t.btnRounded)}</option>
                    <option value="pill" ${cfg.buttonShape === 'pill' ? 'selected' : ''}>${escHtml(t.btnPill)}</option>
                    <option value="sharp" ${cfg.buttonShape === 'sharp' ? 'selected' : ''}>${escHtml(t.btnSharp)}</option>
                  </select>
                </label>
              </div>
            </div>
          </section>

          <!-- Compartir / Importar / Exportar -->
          <section class="panel settings-block">
            <div class="section-head">
              <span class="num">03</span>
              <div><h2>${escHtml(t.shareTitle)}</h2></div>
            </div>
            <div class="share-btn-row">
              <button type="button" class="btn alt" data-copy-url>${escHtml(t.copyUrl)}</button>
              <button type="button" class="btn alt" data-copy-code>${escHtml(t.copyCode)}</button>
              <button type="button" class="btn alt" data-export-json>${escHtml(t.exportJson)}</button>
            </div>
            <div class="import-box">
              <label for="themeImportArea">${escHtml(t.importLabel)}</label>
              <textarea id="themeImportArea" rows="3" spellcheck="false" placeholder='{"name":"Mi tema","accent":"#2f80ff",...}'></textarea>
              <button type="button" class="btn" data-import-btn>${escHtml(t.importBtn)}</button>
            </div>
            <div class="settings-status is-${statusType}" data-settings-status ${statusMsg ? '' : 'hidden'}>${escHtml(statusMsg)}</div>
          </section>
        </div>

        <!-- Vista prèvia en temps real -->
        <aside class="settings-preview-col">
          <div class="panel settings-preview-card">
            <div class="terminal-label">${escHtml(t.previewTitle)}</div>
            <span class="chip ok">${escHtml(t.previewTag)}</span>
            <h3 class="preview-headline">${t.previewHeadline}</h3>
            <p>${escHtml(t.previewBody)}</p>
            <div class="preview-actions">
              <button type="button" class="btn">${escHtml(t.previewBtnPrimary)}</button>
              <button type="button" class="btn alt">${escHtml(t.previewBtnAlt)}</button>
            </div>
            <div class="preview-mini-stats">
              <div><span>ACCENT</span><strong>${escHtml(cfg.accent)}</strong></div>
              <div><span>RADIUS</span><strong>${cfg.radius}px</strong></div>
              <div><span>MODE</span><strong>${escHtml(cfg.colorMode.toUpperCase())}</strong></div>
            </div>
          </div>
        </aside>
      </div>
    `;

    // Bind events
    container.querySelectorAll('[data-select-theme]').forEach(b => b.addEventListener('click', () => engine.selectTheme(b.dataset.selectTheme)));
    container.querySelectorAll('[data-dup-theme]').forEach(b => b.addEventListener('click', () => {
      engine.duplicateTheme(b.dataset.dupTheme);
      setStatus(t.msgSaved);
    }));
    container.querySelectorAll('[data-del-theme]').forEach(b => b.addEventListener('click', () => engine.deleteCustomTheme(b.dataset.delTheme)));

    container.querySelector('[data-save-new]')?.addEventListener('click', () => {
      const nameInput = container.querySelector('[data-new-theme-name]');
      engine.saveAsCustomTheme(nameInput?.value || '');
      setStatus(t.msgSaved);
    });
    container.querySelector('[data-update-current]')?.addEventListener('click', () => {
      engine.updateCustomTheme(cfg.id);
      setStatus(t.msgSaved);
    });
    container.querySelector('[data-reset-defaults]')?.addEventListener('click', () => {
      engine.resetDefaults();
      setStatus(t.msgReset);
    });

    container.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => engine.setColorMode(b.dataset.mode)));
    container.querySelectorAll('[data-spacing]').forEach(b => b.addEventListener('click', () => engine.update({ spacingScale: Number(b.dataset.spacing) })));
    container.querySelectorAll('[data-prop]').forEach(i => i.addEventListener('input', () => engine.update({ [i.dataset.prop]: i.value })));
    bindRangeControls(container, engine);
    container.querySelectorAll('[data-select-prop]').forEach(s => s.addEventListener('change', () => engine.update({ [s.dataset.selectProp]: s.value })));
    container.querySelector('[data-bool-prop="extremeEnabled"]')?.addEventListener('change', e => engine.update({ extremeEnabled: e.target.checked }));

    container.querySelector('[data-copy-url]')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(engine.getShareUrl());
        setStatus(t.msgCopied);
      } catch {
        setStatus(engine.getShareUrl(), 'ok');
      }
    });
    container.querySelector('[data-copy-code]')?.addEventListener('click', async () => {
      const code = engine.encodeShareCode();
      try {
        await navigator.clipboard.writeText(code);
        setStatus(t.msgCopied);
      } catch {
        const area = container.querySelector('#themeImportArea');
        if (area) area.value = code;
      }
    });
    container.querySelector('[data-export-json]')?.addEventListener('click', () => {
      const blob = new Blob([engine.exportJson()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${cfg.id || 'oversharing-theme'}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    container.querySelector('[data-import-btn]')?.addEventListener('click', () => {
      const raw = container.querySelector('#themeImportArea')?.value?.trim() || '';
      if (!raw) return setStatus(t.msgImportError, 'warn');
      try {
        if (raw.startsWith('{')) {
          engine.importJson(raw);
          setStatus(t.msgImported);
        } else {
          const decoded = engine.decodeShareCode(raw);
          if (!decoded) throw new Error('bad');
          engine.importJson(JSON.stringify(decoded));
          setStatus(t.msgImported);
        }
      } catch {
        setStatus(t.msgImportError, 'warn');
      }
    });
  }

  render();
  return { render, syncRanges: () => syncRangeControls(container, engine.activeConfig) };
}
