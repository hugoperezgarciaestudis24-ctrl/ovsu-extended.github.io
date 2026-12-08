// Extensión opcional: Desinformación, Bulos y Deepfakes.
export default {
  id: 'desinformacion',
  symbol: '❖',
  accentDark: '#ffd166',
  accentLight: '#9c6500',
  theme: {
    statusTag: { es: 'EXT · DESINFORMACIÓN', ca: 'EXT · DESINFORMACIÓ', en: 'EXT · MISINFORMATION' },
    brandSub: { es: '// extensión: Desinformación y Deepfakes', ca: '// extensió: Desinformació i Deepfakes', en: '// extension: Misinformation & Deepfakes' },
    eyebrow: { es: '[ extensión activa · verificación frente a bulos y deepfakes ]', ca: '[ extensió activa · verificació davant rumors i deepfakes ]', en: '[ active extension · verifying rumors & deepfakes ]' },
    heroTitle: { es: 'Si indigna o asusta,<br><span>verifica antes de reenviar.</span>', ca: 'Si indigna o espanta,<br><span>verifica abans de reenviar.</span>', en: 'If it shocks or angers,<br><span>verify before sharing.</span>' },
    heroDesc: { es: 'Los bulos y montajes con IA buscan una reacción rápida sin comprobar fuentes. Aprende a detectar pistas de manipulación antes de compartir.', ca: 'Els rumors i muntatges amb IA busquen una reacció ràpida sense comprovar fonts. Aprèn a detectar pistes de manipulació abans de compartir.', en: 'Hoaxes and AI edits rely on fast emotional reactions. Learn to spot manipulation clues before forwarding.' },
    heroAction: { es: 'Abrir verificador SIFT →', ca: 'Obrir verificador SIFT →', en: 'Open SIFT checker →' },
    consoleTag: { es: 'MODO VERIFICACIÓN', ca: 'MODE VERIFICACIÓ', en: 'FACT-CHECK MODE' },
    consoleTip: { es: '> busca la fuente original y la fecha antes de reenviar capturas o audios', ca: '> cerca la font original i la data abans de reenviar captures o àudios', en: '> check the original source and date before forwarding screenshots or audio' }
  },
  meta: {
    name: { es: 'Desinformación y Deepfakes', ca: 'Desinformació i Deepfakes', en: 'Misinformation & Deepfakes' },
    tag: { es: 'Verificación', ca: 'Verificació', en: 'Fact-checking' },
    category: 'info',
    shortDesc: {
      es: 'Cómo detectar noticias falsas, audios clonados e imágenes generadas o sacadas de contexto antes de reenviarlas.',
      ca: 'Com detectar notícies falses, àudios clonats i imatges generades o tretes de context abans de reenviar-les.',
      en: 'How to spot fake news, cloned audio, and out-of-context or AI-generated images before sharing.'
    }
  },
  section: {
    badge: { es: 'EXT // DESINFORMACIÓN', ca: 'EXT // DESINFORMACIÓ', en: 'EXT // MISINFORMATION' },
    title: { es: 'Desinformación, bulos virales y contenido sintético', ca: 'Desinformació, rumors virals i contingut sintètic', en: 'Misinformation, viral hoaxes, and synthetic media' },
    subtitle: { es: 'Reenviar sin comprobar convierte a cualquier usuario en altavoz de engaños o pánico.', ca: 'Reenviar sense comprovar converteix qualsevol usuari en altaveu d’enganys o pànic.', en: 'Forwarding without checking turns anyone into an amplifier for hoaxes or panic.' },
    paragraphs: {
      es: [
        'La desinformación mezcla hechos reales con exageraciones o contextos falsos (por ejemplo, una foto de otro país y otro año presentada como si ocurriera hoy cerca de tu casa).',
        'Con la IA generativa han crecido los audios clonados y vídeos manipulados (deepfakes) que imitan a personas conocidas o autoridades para provocar miedo, estafas o rechazo social.'
      ],
      ca: [
        'La desinformació barreja fets reals amb exageracions o contextos falsos (per exemple, una foto d’un altre país i un altre any presentada com si passés avui a prop de casa).',
        'Amb la IA generativa han crescut els àudios clonats i vídeos manipulats (deepfakes) que imiten persones conegudes o autoritats per provocar por, estafes o rebuig social.'
      ],
      en: [
        'Misinformation mixes real facts with exaggerations or false context—such as an old photo from another country presented as breaking news near you.',
        'Generative AI has also made cloned voices and manipulated videos (deepfakes) cheaper to produce, mimicking public figures or relatives to trigger panic or scams.'
      ]
    },
    cards: [
      {
        title: { es: 'EMOCIÓN EXTREMA', ca: 'EMOCIÓ EXTREMA', en: 'EXTREME EMOTION' },
        desc: { es: 'Titulares en mayúsculas, «¡compártelo antes de que lo borren!» o audios sin autor buscan que no pienses.', ca: 'Titulars en majúscules, «comparteix-ho abans que ho esborrin!» o àudios sense autor busquen que no pensis.', en: 'ALL-CAPS headlines, “share before it’s deleted!” or anonymous voice notes aim to bypass critical thinking.' },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de altavoz viral"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><path d="M74 62V46l48-16v48L74 62z" fill="var(--surface-color)" stroke="var(--amber)" stroke-width="2"/><path d="M138 40c10 8 10 20 0 28M154 32c16 14 16 30 0 44" fill="none" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></svg>'
      },
      {
        title: { es: 'FUERA DE CONTEXTO', ca: 'FORA DE CONTEXT', en: 'OUT OF CONTEXT' },
        desc: { es: 'Muchas fotos virales son reales, pero de otro año o lugar. Una búsqueda inversa suele destaparlo.', ca: 'Moltes fotos virals són reals, però d’un altre any o lloc. Una cerca inversa acostuma a destapar-ho.', en: 'Many viral photos are real, just from another year or place. A reverse image search often exposes it.' },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de lupa sobre fecha"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><rect x="52" y="28" width="90" height="52" rx="4" fill="var(--surface-color)" stroke="var(--mint)" stroke-width="2"/><circle cx="182" cy="50" r="18" fill="var(--surface-color)" stroke="var(--amber)" stroke-width="2.5"/><path d="m195 63 14 14" stroke="var(--amber)" stroke-width="3" stroke-linecap="round"/></svg>'
      },
      {
        title: { es: 'CLONACIÓN CON IA', ca: 'CLONACIÓ AMB IA', en: 'AI VOICE & VIDEO CLONING' },
        desc: { es: 'Si un audio urgente pide dinero o afirma algo grave, llama por otra vía a la persona o contrasta medios.', ca: 'Si un àudio urgent demana diners o afirma alguna cosa greu, truca per una altra via o contrasta mitjans.', en: 'If an urgent voice note asks for money or makes shocking claims, verify via a separate call or trusted outlets.' },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de onda de voz verificada"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><path d="M56 54h20l10-18 12 36 12-28 10 10h24" fill="none" stroke="var(--mint)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="m176 54 10 10 22-22" fill="none" stroke="var(--green)" stroke-width="3" stroke-linecap="round"/></svg>'
      }
    ],
    caseStudy: {
      tag: { es: 'Verificación ciudadana · Maldita / Newtral / INCIBE', ca: 'Verificació ciutadana · Verificat / Maldita / INCIBE', en: 'Fact-checking · European Fact-Checking Standards' },
      title: { es: 'Las cadenas de «reenviado muchas veces» carecen de origen verificable', ca: 'Les cadenes de «reenviat moltes vegades» no tenen origen verificable', en: '“Forwarded many times” chains rarely carry verifiable origin' },
      body: {
        es: 'Los verificadores señalan que la mayoría de alertas falsas sobre supuestos secuestros, tóxicos o ayudas económicas llegan como capturas recortadas sin enlace ni fecha oficial.',
        ca: 'Els verificadors assenyalen que la majoria d’alertes falses sobre suposats segrestos, tòxics o ajuts econòmics arriben com a captures retallades sense enllaç ni data oficial.',
        en: 'Fact-checkers note that most viral scares about fake warnings, giveaways, or emergencies arrive as cropped screenshots with no official link or date.'
      },
      linkText: { es: 'INCIBE · Cómo detectar noticias falsas y bulos ↗', ca: 'INCIBE · Com detectar notícies falses i rumors ↗', en: 'INCIBE · How to spot fake news & hoaxes ↗' },
      linkUrl: 'https://www.incibe.es/ciudadania/tematicas/ingenieria-social'
    },
    note: {
      label: { es: 'Regla de oro:', ca: 'Regla d’or:', en: 'Golden rule:' },
      text: {
        es: 'Si no puedes confirmar quién lo publicó originalmente y cuándo ocurrió, no lo reenvíes.',
        ca: 'Si no pots confirmar qui ho va publicar originalment i quan va passar, no ho reenviïs.',
        en: 'If you cannot confirm who originally published it and when it happened, do not forward it.'
      }
    }
  },
  toolTitle: { es: '$ sift.verify // Lista rápida antes de compartir una noticia o captura', ca: '$ sift.verify // Llista ràpida abans de compartir una notícia o captura', en: '$ sift.verify // Quick pre-share verification checklist' },
  toolDesc: { es: 'Marca qué comprobaciones has hecho sobre el mensaje o imagen que recibiste.', ca: 'Marca quines comprovacions has fet sobre el missatge o imatge que has rebut.', en: 'Check which verification steps you completed on the message or image you received.' },
  renderTool(container, ctx) {
    const { lang, esc } = ctx;
    const copy = {
      es: {
        items: [
          'He comprobado quién es el autor o medio original (no solo «me lo pasó un grupo»)',
          'He verificado la fecha exacta para asegurar que no es una noticia antigua',
          'Al menos dos fuentes fiables e independientes confirman el mismo hecho',
          'No contiene frases de presión tipo «compártelo ya antes de que lo borren»'
        ],
        ok: 'LISTO PARA CONTRASTAR · Tiene buena base, aunque siempre conviene mantener criterio crítico.',
        warn: 'ESPERA ANTES DE REENVIAR · Faltan comprobaciones básicas de fuente o fecha.'
      },
      ca: {
        items: [
          'He comprovat qui és l’autor o mitjà original (no només «m’ho va passar un grup»)',
          'He verificat la data exacta per assegurar que no és una notícia antiga',
          'Almenys dues fonts fiables i independents confirmen el mateix fet',
          'No conté frases de pressió tipus «comparteix-ho ja abans que ho esborrin»'
        ],
        ok: 'LLEST PER CONTRASTAR · Té bona base, tot i que sempre convé mantenir criteri crític.',
        warn: 'ESPERA ABANS DE REENVIAR · Falten comprovacions bàsiques de font o data.'
      },
      en: {
        items: [
          'I checked who the original author or outlet is (not just “forwarded in a group”)',
          'I verified the exact date so it is not an old story recycled as new',
          'At least two independent reliable sources confirm the same claim',
          'It does not use urgency bait like “share before they delete it”'
        ],
        ok: 'SOLID CHECKS · Good verification baseline before sharing.',
        warn: 'PAUSE BEFORE SHARING · Key source or date checks are still missing.'
      }
    }[lang] || {};
    const checked = new Set();
    const list = document.createElement('div');
    list.className = 'ext-checklist';
    const out = document.createElement('div');
    out.className = 'ext-risk-result';
    out.setAttribute('aria-live', 'polite');
    function update() {
      const done = checked.size === copy.items.length;
      out.innerHTML = `<strong class="${done ? 'safe' : 'caution'}">${esc(done ? copy.ok : copy.warn)}</strong><p>${checked.size} / ${copy.items.length}</p>`;
    }
    copy.items.forEach((text, i) => {
      const lbl = document.createElement('label');
      lbl.className = 'ext-check-item';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.addEventListener('change', () => {
        if (cb.checked) checked.add(i); else checked.delete(i);
        lbl.classList.toggle('is-checked', cb.checked);
        update();
      });
      const sp = document.createElement('span');
      sp.textContent = text;
      lbl.append(cb, sp);
      list.append(lbl);
    });
    container.append(list, out);
    update();
  },
  analyzeImage({ text, labels, lang }) {
    const findings = [];
    if (labels && ['cell phone', 'laptop', 'computer', 'monitor'].some(k => labels.has(k))) {
      findings.push({
        es: 'Captura o pantalla visible: las capturas recortadas pueden ocultar la fecha, el medio o estar editadas.',
        ca: 'Captura o pantalla visible: les captures retallades poden amagar la data, el mitjà o estar editades.',
        en: 'Screen or screenshot detected: cropped screenshots often hide dates, sources, or edits.'
      }[lang]);
    }
    if (/\b(?:urgente|comparte|difunde|borren|oficial|última hora|breaking|share)\b/i.test(text || '')) {
      findings.push({
        es: 'El texto incluye palabras habituales de urgencia viral; contrasta la información antes de reenviarla.',
        ca: 'El text inclou paraules habituals d’urgència viral; contrasta la informació abans de reenviar-la.',
        en: 'Text contains viral urgency terms; verify the claim before forwarding.'
      }[lang]);
    }
    if (!findings.length) return null;
    return {
      level: 'caution',
      findings,
      advice: {
        es: 'Busca la noticia original en medios contrastados o verificadores antes de compartir.',
        ca: 'Cerca la notícia original en mitjans contrastats o verificadors abans de compartir.',
        en: 'Look up the original source in trusted outlets or fact-checkers before sharing.'
      }[lang]
    };
  },
  sources: [
    { label: { es: 'Maldita.es · Periodismo para que no te la cuelen ↗', ca: 'Verificat · Verificació de fets a Catalunya ↗', en: 'IFCN · International Fact-Checking Network ↗' }, url: 'https://maldita.es/' }
  ],
  kidsMode: {
    intro: { es: 'Aprende a descubrir noticias inventadas, vídeos trucados y cadenas falsas.', ca: 'Aprèn a descobrir notícies inventades, vídeos trucats i cadenes falses.', en: 'Learn how to spot made-up news, edited videos, and fake chains.' },
    welcomeTitle: { es: 'No todo lo que ves en pantalla es verdad', ca: 'No tot el que veus en pantalla és veritat', en: 'Not everything on a screen is true' },
    welcomeText: { es: 'Hoy es muy fácil hacer dibujos, voces o fotos que parecen reales aunque sean inventadas. ¡Sé detective!', ca: 'Avui és molt fàcil fer dibuixos, veus o fotos que semblen reals encara que siguin inventades. Sigues detectiu!', en: 'Today it is easy to make voices, pictures, or videos that look real even when invented. Be a detective!' },
    cards: [
      { title: { es: 'Pregunta quién lo dice', ca: 'Pregunta qui ho diu', en: 'Ask who said it' }, text: { es: 'Si un mensaje solo dice «pásalo a 10 amigos», seguramente es un truco.', ca: 'Si un missatge només diu «passa-ho a 10 amics», segurament és un truc.', en: 'If a message just says “send to 10 friends”, it is probably a trick.' } },
      { title: { es: 'Cuidado con los sustos', ca: 'Compte amb els ensurts', en: 'Watch out for scares' }, text: { es: 'Los bulos buscan asustarte o enfadarte para que compartas sin pensar.', ca: 'Els rumors busquen espantar-te o enfadar-te perquè comparteixis sense pensar.', en: 'Hoaxes try to scare or upset you so you share without thinking.' } },
      { title: { es: 'Contrasta con adultos', ca: 'Contrasta amb adults', en: 'Check with adults' }, text: { es: 'Si algo te sorprende mucho, pregúntale a tu familia o profe antes de reenviarlo.', ca: 'Si alguna cosa et sorprèn molt, pregunta-ho a la teva família o profe abans de reenviar-ho.', en: 'If something shocks you, ask your family or teacher before forwarding.' } }
    ],
    quiz: [
      {
        text: { es: 'Recibes un audio que dice «mañana cierran todos los colegios, pásalo ya». ¿Qué haces?', ca: 'Reps un àudio que diu «demà tanquen totes les escoles, passa-ho ja». Què fas?', en: 'You get a voice note saying “all schools are closed tomorrow, share now!”. What do you do?' },
        answers: { es: ['Lo reenvío corriendo', 'Lo compruebo con mis padres o el cole antes', 'Lo subo a mis historias'], ca: ['Ho reenvio corrents', 'Ho comprovo amb els meus pares o l’escola abans', 'Ho pujo a les meves històries'], en: ['Forward it fast', 'Check with my parents or school first', 'Post it to my stories'] },
        scores: [2, 0, 2]
      },
      {
        text: { es: 'Ves un vídeo de un famoso regalando consolas si entras a un enlace raro. ¿Qué puede ser?', ca: 'Veus un vídeo d’un famós regalant consoles si entres a un enllaç estrany. Què pot ser?', en: 'You see a video of a celebrity giving away consoles if you click a weird link. What could it be?' },
        answers: { es: ['Un vídeo manipulado o estafa (deepfake)', 'Un regalo seguro', 'No pasa nada por probar'], ca: ['Un vídeo manipulat o estafa (deepfake)', 'Un regal segur', 'No passa res per provar'], en: ['An edited scam video (deepfake)', 'A guaranteed free gift', 'Harmless to try'] },
        scores: [0, 2, 2]
      },
      {
        text: { es: '¿Cuál es la mejor pista para saber si una noticia es fiable?', ca: 'Quina és la millor pista per saber si una notícia és fiable?', en: 'What is the best clue that a news story is reliable?' },
        answers: { es: ['Tiene muchos emoticonos', 'Aparece en medios reales con fecha y autor', 'Lo dijo un desconocido en un chat'], ca: ['Té molts emoticones', 'Surt en mitjans reals amb data i autor', 'Ho va dir un desconegut en un xat'], en: ['It has lots of emojis', 'It appears on trusted news sites with date & author', 'A stranger said it in chat'] },
        scores: [2, 0, 2]
      }
    ],
    reminder: { es: 'Si ves un bulo o un vídeo que te asusta, no lo reenvíes y enséñaselo a una persona adulta de confianza.', ca: 'Si veus un rumor o un vídeo que t’espanta, no el reenviïs i ensenya’l a una persona adulta de confiança.', en: 'If you see a hoax or scary video, do not forward it—show it to a trusted adult.' }
  }
};
