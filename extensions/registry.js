// Registro modular de extensiones opcionales para OversharingUtils.
// Cada extensión puede añadir contenido educativo completo, herramientas interactivas,
// reglas para el analizador de imágenes, fuentes, Kids Mode propio y tema visual.

import sharenting from './sharenting.js';
import grooming from './grooming.js';
import ciberacoso from './ciberacoso.js';
import sextorsion from './sextorsion.js';
import suplantacion from './suplantacion.js';
import desinformacion from './desinformacion.js';
import adiccion from './adiccion.js';
import huellaDoxing from './huella_doxing.js';
import estafasCompras from './estafas_compras.js';

const registry = new Map();
const listeners = new Set();

export function registerExtension(extension) {
  if (!extension || typeof extension.id !== 'string' || !extension.id.trim()) {
    throw new Error('Extension must define a non-empty string id.');
  }
  registry.set(extension.id, extension);
  listeners.forEach(fn => {
    try { fn(extension); } catch (e) {}
  });
  return extension;
}

export function getExtension(id) {
  return registry.get(id) || null;
}

export function getAllExtensions() {
  return [...registry.values()];
}

export function onExtensionRegistered(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

[
  sharenting,
  grooming,
  ciberacoso,
  sextorsion,
  suplantacion,
  desinformacion,
  adiccion,
  huellaDoxing,
  estafasCompras
].forEach(registerExtension);

export const extensionManagerCopy = {
  es: {
    buttonLabel: 'Plugins',
    homeLabel: 'Inicio',
    hubEyebrow: '[ apartado independiente · extensiones opcionales ]',
    hubTitle: 'Extensiones por peligro de la red',
    hubSubtitle: 'Cada extensión funciona como un apartado completo aparte: cambia el aspecto visual, añade su propia guía, laboratorio interactivo, fuentes y su propio Kids Mode.',
    catalogTab: 'Catálogo (todas)',
    openPageBtn: 'Abrir apartado',
    viewingPageBtn: 'Viendo apartado',
    backToCatalog: '← Ver todas las extensiones',
    backToHome: 'Volver al inicio base',
    resetAll: 'Desactivar todas',
    themeBase: 'Aspecto base',
    enableBtn: 'Activar',
    disableBtn: 'Activa ✓',
    lockedHint: 'Actívala para abrir su apartado, aspecto y Kids Mode',
    applyThemeBtn: 'Aplicar aspecto',
    activeThemeBadge: 'Aspecto activo',
    bannerLabel: 'ASPECTO ACTIVO',
    bannerEnabled: 'Extensiones activas:',
    bannerResetTheme: 'Aspecto base',
    bannerManage: 'Ir al catálogo',
    sectionThemeApply: 'Usar este aspecto visual',
    sectionThemeActive: 'Aspecto visual activo ✓',
    sectionDisable: 'Desactivar extensión',
    analyzerHeading: 'Análisis según extensiones activas',
    sourcesHeading: 'Fuentes y recursos oficiales',
    goAnalyzer: 'Probar imagen con esta extensión →',
    navOverview: '01 / Qué es',
    navCards: '02 / Claves',
    navCase: '03 / Caso real',
    navTool: '04 / Laboratorio',
    navSources: '05 / Fuentes',
    navKids: '06 / Kids Mode',
    kidsToggleOn: 'Kids Mode (extensión) ✓',
    kidsToggleOff: 'Activar Kids Mode de esta extensión',
    kidsQuizProgress: 'Pregunta {n} de {total}',
    kidsQuizNext: 'Siguiente →',
    kidsQuizFinish: 'Ver resultado',
    kidsQuizBack: '← Atrás',
    kidsQuizRestart: 'Repetir mini reto',
    kidsStopTitle: 'PARA Y PIDE AYUDA',
    kidsStopText: 'Has marcado señales de riesgo. Cierra la ventana o conversación, guarda pruebas si hace falta y cuéntaselo a una persona adulta de confianza. Nunca es culpa tuya.',
    kidsPauseTitle: 'ESPERA Y CONSULTA',
    kidsPauseText: 'Hay alguna duda. Pregúntale a una persona adulta de confianza antes de actuar o responder.',
    kidsOkTitle: '¡BUENA RESPUESTA!',
    kidsOkText: 'Has elegido las opciones más seguras. Sigue pensando antes de pulsar, compartir o responder.',
    apiNoteTitle: 'Arquitectura modular (para ampliar)',
    apiNoteText: 'Cada extensión vive en su propio módulo JS dentro de extensions/ y puede registrarse dinámicamente con window.OversharingExtensions.register(modulo).'
  },
  ca: {
    buttonLabel: 'Plugins',
    homeLabel: 'Inici',
    hubEyebrow: '[ apartat independent · extensions opcionals ]',
    hubTitle: 'Extensions per perill de la xarxa',
    hubSubtitle: 'Cada extensió funciona com un apartat complet a part: canvia l’aspecte visual, afegeix la seva pròpia guia, laboratori interactiu, fonts i el seu propi Kids Mode.',
    catalogTab: 'Catàleg (totes)',
    openPageBtn: 'Obrir apartat',
    viewingPageBtn: 'Veient apartat',
    backToCatalog: '← Veure totes les extensions',
    backToHome: 'Tornar a l’inici base',
    resetAll: 'Desactivar totes',
    themeBase: 'Aspecte base',
    enableBtn: 'Activar',
    disableBtn: 'Activa ✓',
    lockedHint: 'Activa-la per obrir el seu apartat, aspecte i Kids Mode',
    applyThemeBtn: 'Aplicar aspecte',
    activeThemeBadge: 'Aspecte actiu',
    bannerLabel: 'ASPECTE ACTIU',
    bannerEnabled: 'Extensions actives:',
    bannerResetTheme: 'Aspecte base',
    bannerManage: 'Anar al catàleg',
    sectionThemeApply: 'Fer servir aquest aspecte',
    sectionThemeActive: 'Aspecte visual actiu ✓',
    sectionDisable: 'Desactivar extensió',
    analyzerHeading: 'Anàlisi segons extensions actives',
    sourcesHeading: 'Fonts i recursos oficials',
    goAnalyzer: 'Provar imatge amb aquesta extensió →',
    navOverview: '01 / Què és',
    navCards: '02 / Claus',
    navCase: '03 / Cas real',
    navTool: '04 / Laboratori',
    navSources: '05 / Fonts',
    navKids: '06 / Kids Mode',
    kidsToggleOn: 'Kids Mode (extensió) ✓',
    kidsToggleOff: 'Activar Kids Mode d’aquesta extensió',
    kidsQuizProgress: 'Pregunta {n} de {total}',
    kidsQuizNext: 'Següent →',
    kidsQuizFinish: 'Veure resultat',
    kidsQuizBack: '← Enrere',
    kidsQuizRestart: 'Repetir mini repte',
    kidsStopTitle: 'ATURA’T I DEMANA AJUDA',
    kidsStopText: 'Has marcat senyals de risc. Tanca la finestra o conversa, desa proves si cal i explica-ho a una persona adulta de confiança. No és mai culpa teva.',
    kidsPauseTitle: 'ESPERA I CONSULTA',
    kidsPauseText: 'Hi ha algun dubte. Pregunta a una persona adulta de confiança abans d’actuar o respondre.',
    kidsOkTitle: 'BONA RESPOSTA!',
    kidsOkText: 'Has triat les opcions més segures. Continua pensant abans de prémer, compartir o respondre.',
    apiNoteTitle: 'Arquitectura modular (per ampliar)',
    apiNoteText: 'Cada extensió viu al seu propi mòdul JS dins de extensions/ i es pot registrar dinàmicament amb window.OversharingExtensions.register(modul).'
  },
  en: {
    buttonLabel: 'Plugins',
    homeLabel: 'Home',
    hubEyebrow: '[ standalone section · optional extensions ]',
    hubTitle: 'Extensions by online danger',
    hubSubtitle: 'Each extension works as its own full section: it can change the visual look and provides a dedicated guide, interactive lab, sources, and its own Kids Mode.',
    catalogTab: 'Catalog (all)',
    openPageBtn: 'Open page',
    viewingPageBtn: 'Viewing page',
    backToCatalog: '← Browse all extensions',
    backToHome: 'Back to base home',
    resetAll: 'Disable all',
    themeBase: 'Base look',
    enableBtn: 'Enable',
    disableBtn: 'Enabled ✓',
    lockedHint: 'Enable first to open its page, look, and Kids Mode',
    applyThemeBtn: 'Apply look',
    activeThemeBadge: 'Active look',
    bannerLabel: 'ACTIVE LOOK',
    bannerEnabled: 'Enabled extensions:',
    bannerResetTheme: 'Base look',
    bannerManage: 'Open catalog',
    sectionThemeApply: 'Use this visual look',
    sectionThemeActive: 'Visual look active ✓',
    sectionDisable: 'Disable extension',
    analyzerHeading: 'Checks from enabled extensions',
    sourcesHeading: 'Official sources & resources',
    goAnalyzer: 'Test an image with this extension →',
    navOverview: '01 / Overview',
    navCards: '02 / Key risks',
    navCase: '03 / Real case',
    navTool: '04 / Interactive lab',
    navSources: '05 / Sources',
    navKids: '06 / Kids Mode',
    kidsToggleOn: 'Extension Kids Mode ✓',
    kidsToggleOff: 'Enable Kids Mode for this extension',
    kidsQuizProgress: 'Question {n} of {total}',
    kidsQuizNext: 'Next →',
    kidsQuizFinish: 'See result',
    kidsQuizBack: '← Back',
    kidsQuizRestart: 'Try mini quiz again',
    kidsStopTitle: 'STOP AND ASK FOR HELP',
    kidsStopText: 'Your answers show warning signs. Close the chat or page, save screenshots if needed, and tell a trusted adult. It is never your fault.',
    kidsPauseTitle: 'PAUSE AND CHECK',
    kidsPauseText: 'Something feels unsure. Ask a trusted adult before replying or clicking.',
    kidsOkTitle: 'GREAT CHOICE!',
    kidsOkText: 'You picked the safest answers. Keep pausing before you tap, reply, or share.',
    apiNoteTitle: 'Modular architecture (extensible)',
    apiNoteText: 'Each extension lives in its own JS module inside extensions/ and can also be registered dynamically via window.OversharingExtensions.register(module).'
  }
};
