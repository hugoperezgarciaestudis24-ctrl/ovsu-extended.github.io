// Extensión opcional: Uso abusivo, algoritmos adictivos y cajas de botín (Loot Boxes).
export default {
  id: 'adiccion',
  symbol: '∞',
  accentDark: '#7ce3b4',
  accentLight: '#177550',
  theme: {
    statusTag: { es: 'EXT · BIENESTAR DIGITAL', ca: 'EXT · BENESTAR DIGITAL', en: 'EXT · DIGITAL WELLBEING' },
    brandSub: { es: '// extensión: Algoritmos y Uso Abusivo', ca: '// extensió: Algoritmes i Ús Abusiu', en: '// extension: Algorithms & Habit Design' },
    eyebrow: { es: '[ extensión activa · diseño adictivo, FOMO y micropagos ]', ca: '[ extensió activa · disseny addictiu, FOMO i micropagaments ]', en: '[ active extension · persuasive design, FOMO & loot boxes ]' },
    heroTitle: { es: 'Tu atención vale mucho:<br><span>recupera el control.</span>', ca: 'La teva atenció val molt:<br><span>recupera el control.</span>', en: 'Your attention has value:<br><span>take back control.</span>' },
    heroDesc: { es: 'Scroll infinito, rachas diarias, notificaciones y cajas de botín están diseñados para retenerte. Identifica estos trucos y ajusta tu tiempo.', ca: 'Scroll infinit, ratxes diàries, notificacions i caixes de botí estan dissenyats per retenir-te. Identifica aquests trucs i ajusta el teu temps.', en: 'Infinite scroll, streaks, notifications, and loot boxes are built to keep you hooked. Spot these patterns and set healthy limits.' },
    heroAction: { es: 'Auditar trucos de apps →', ca: 'Auditar trucs d’apps →', en: 'Audit app habits →' },
    consoleTag: { es: 'MODO BIENESTAR', ca: 'MODE BENESTAR', en: 'WELLBEING MODE' },
    consoleTip: { es: '> desactiva la reproducción automática y las notificaciones no esenciales', ca: '> desactiva la reproducció automàtica i les notificacions no essencials', en: '> turn off autoplay and non-essential push notifications' }
  },
  meta: {
    name: { es: 'Algoritmos y Loot Boxes', ca: 'Algoritmes i Loot Boxes', en: 'Algorithms & Loot Boxes' },
    tag: { es: 'Bienestar digital', ca: 'Benestar digital', en: 'Digital habits' },
    category: 'wellbeing',
    shortDesc: {
      es: 'Cómo funcionan el scroll infinito, el FOMO, las rachas y las cajas de botín en juegos y redes, con auditoría de hábitos.',
      ca: 'Com funcionen el scroll infinit, el FOMO, les ratxes i les caixes de botí en jocs i xarxes, amb auditoria d’hàbits.',
      en: 'How infinite scroll, FOMO, streaks, and game loot boxes hook attention, with a quick app habit audit.'
    }
  },
  section: {
    badge: { es: 'EXT // BIENESTAR DIGITAL', ca: 'EXT // BENESTAR DIGITAL', en: 'EXT // DIGITAL WELLBEING' },
    title: { es: 'Diseño adictivo, algoritmos y cajas de botín (loot boxes)', ca: 'Disseny addictiu, algorismes i caixes de botí (loot boxes)', en: 'Persuasive design, algorithms, and loot boxes' },
    subtitle: { es: 'Muchas aplicaciones compiten por cada minuto de tu atención y por microtransacciones impulsivas.', ca: 'Moltes aplicacions competeixen per cada minut de la teva atenció i per microtransaccions impulsives.', en: 'Many apps compete for every minute of your attention and impulsive microtransactions.' },
    paragraphs: {
      es: [
        'El «scroll infinito», la reproducción automática y las rachas («¡no pierdas tu racha de 30 días!») no son casualidad: usan recompensas variables para que cueste cerrar la aplicación.',
        'En videojuegos, las cajas de botín (loot boxes) imitan mecánicas de azar con dinero real o virtual, generando presión social (FOMO) por conseguir objetos raros.'
      ],
      ca: [
        'L’«scroll infinit», la reproducció automàtica i les ratxes («no perdis la ratxa de 30 dies!») no són casualitat: fan servir recompenses variables perquè costi tancar l’aplicació.',
        'En videojocs, les caixes de botí (loot boxes) imiten mecàniques d’atzar amb diners reals o virtuals, generant pressió social (FOMO) per aconseguir objectes rars.'
      ],
      en: [
        'Infinite scroll, autoplay, and streaks (“don’t lose your 30-day streak!”) use variable rewards so it feels hard to put your device down.',
        'In games, loot boxes mimic gambling mechanics with real or virtual money, using social FOMO around rare items.'
      ]
    },
    cards: [
      {
        title: { es: 'SCROLL INFINITO', ca: 'SCROLL INFINIT', en: 'INFINITE SCROLL' },
        desc: { es: 'Sin final de página, pierdes la noción del tiempo. Pon avisos de descanso o límites por app.', ca: 'Sense final de pàgina, perds la noció del temps. Posa avisos de descans o límits per app.', en: 'With no natural stopping point, time slips away. Set app timers and turn off autoplay.' },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de bucle infinito"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><path d="M96 54c0-13 10-20 20-20 14 0 22 20 24 20s10 20 24 20c10 0 20-7 20-20s-10-20-20-20c-14 0-22 20-24 20s-10 20-24 20c-10 0-20-7-20-20Z" fill="none" stroke="var(--mint)" stroke-width="2.5"/></svg>'
      },
      {
        title: { es: 'RACHAS Y FOMO', ca: 'RATXES I FOMO', en: 'STREAKS & FOMO' },
        desc: { es: 'El miedo a perderte algo o romper una racha genera ansiedad. Descansar de las redes también es sano.', ca: 'La por de perdre’t alguna cosa o trencar una ratxa genera ansietat. Descansar de les xarxes també és sa.', en: 'Fear of missing out or breaking a streak creates pressure. Taking breaks offline is healthy.' },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de campana silenciada"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><path d="M122 66h36l-4-22a14 14 0 0 0-28 0z" fill="var(--surface-color)" stroke="var(--amber)" stroke-width="2"/><path d="M114 74 166 34" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></svg>'
      },
      {
        title: { es: 'CAJAS DE BOTÍN', ca: 'CAIXES DE BOTÍ', en: 'LOOT BOXES' },
        desc: { es: 'Pagar por sobres sorpresa puede convertirse en gasto repetido sin garantía de premio.', ca: 'Pagar per sobres sorpresa es pot convertir en una despesa repetida sense garantia de premi.', en: 'Paying for randomized packs can lead to repeated spending with no guaranteed reward.' },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de caja con candado"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><rect x="108" y="34" width="64" height="44" rx="6" fill="var(--surface-color)" stroke="var(--mint)" stroke-width="2"/><path d="M108 48h64M140 34v44" stroke="var(--amber)" stroke-width="2"/></svg>'
      }
    ],
    caseStudy: {
      tag: { es: 'Consumo y menores · Ministerio de Consumo / INCIBE', ca: 'Consum i menors · INCIBE / Protecció del consumidor', en: 'Consumer protection · EU & national guidance' },
      title: { es: 'Los patrones oscuros y cajas de botín imitan juegos de azar', ca: 'Els patrons foscos i caixes de botí imiten jocs d’atzar', en: 'Dark patterns and loot boxes mimic gambling mechanics' },
      body: {
        es: 'Las autoridades de consumo y ciberseguridad recomiendan desactivar compras integradas con contraseña y usar controles parentales transparentes pactados en familia.',
        ca: 'Les autoritats de consum i ciberseguretat recomanen desactivar compres integrades amb contrasenya i fer servir controls parentals transparents pactats en família.',
        en: 'Consumer and safety bodies recommend requiring passwords for in-app purchases and agreeing on transparent screen-time limits as a family.'
      },
      linkText: { es: 'INCIBE · Bienestar digital y videojuegos seguros ↗', ca: 'INCIBE · Benestar digital i videojocs segurs ↗', en: 'INCIBE · Digital wellbeing & safe gaming ↗' },
      linkUrl: 'https://www.incibe.es/menores/tematicas/videojuegos-y-ocio-digital'
    },
    note: {
      label: { es: 'Consejo práctico:', ca: 'Consell pràctic:', en: 'Practical tip:' },
      text: {
        es: 'Activa la escala de grises o temporizadores antes de dormir y deja el teléfono cargando fuera de la cama.',
        ca: 'Activa l’escala de grisos o temporitzadors abans de dormir i deixa el telèfon carregant fora del llit.',
        en: 'Enable bedtime grayscale or app timers, and charge your phone away from your bed.'
      }
    }
  },
  toolTitle: { es: '$ habit.audit // Auditoría de ganchos en tus aplicaciones', ca: '$ habit.audit // Auditoria de ganxos a les teves aplicacions', en: '$ habit.audit // App hook & habit audit' },
  toolDesc: { es: 'Marca qué mecánicas notas en las apps o juegos que más usas para ver ajustes recomendados.', ca: 'Marca quines mecàniques notes a les apps o jocs que més fas servir per veure ajustos recomanats.', en: 'Select the hooks present in the apps or games you use most to get practical adjustments.' },
  renderTool(container, ctx) {
    const { lang, esc } = ctx;
    const copy = {
      es: {
        items: [
          { id: 'scroll', label: 'Vídeos cortos o scroll infinito que no termina nunca', fix: 'Pon un límite diario de 20–30 minutos en ajustes de bienestar digital del móvil.' },
          { id: 'notif', label: 'Notificaciones constantes que interrumpen deberes o sueño', fix: 'Silencia todas las alertas salvo llamadas y mensajes de familia/amigos cercanos.' },
          { id: 'streak', label: 'Presión por mantener rachas diarias o recompensas de entrada', fix: 'Acepta perder una racha un día a propósito: te devuelve el control.' },
          { id: 'loot', label: 'Ofertas por tiempo limitado o sobres/cajas aleatorias de pago', fix: 'Desactiva compras en un clic y pide permiso adulto antes de gastar dinero real.' }
        ],
        none: 'Selecciona alguna mecánica para ver recomendaciones concretas.'
      },
      ca: {
        items: [
          { id: 'scroll', label: 'Vídeos curts o scroll infinit que no s’acaba mai', fix: 'Posa un límit diari de 20–30 minuts als ajustos de benestar digital del mòbil.' },
          { id: 'notif', label: 'Notificacions constants que interrompen deures o son', fix: 'Silencia totes les alertes tret de trucades i missatges de família/amics propers.' },
          { id: 'streak', label: 'Pressió per mantenir ratxes diàries o recompenses d’entrada', fix: 'Accepta perdre una ratxa un dia expressament: et retorna el control.' },
          { id: 'loot', label: 'Ofertes per temps limitat o sobres/caixes aleatòries de pagament', fix: 'Desactiva compres en un clic i demana permís adult abans de gastar diners reals.' }
        ],
        none: 'Selecciona alguna mecànica per veure recomanacions concretes.'
      },
      en: {
        items: [
          { id: 'scroll', label: 'Short-form video loops or endless infinite scroll', fix: 'Set a 20–30 minute daily app timer in your phone’s Digital Wellbeing / Screen Time settings.' },
          { id: 'notif', label: 'Constant alerts interrupting homework or sleep', fix: 'Mute non-human notifications and keep only direct family/friend alerts.' },
          { id: 'streak', label: 'Pressure to keep daily streaks or login bonuses alive', fix: 'Skip a streak intentionally once—it breaks the psychological hook.' },
          { id: 'loot', label: 'Limited-time offers or randomized paid loot boxes', fix: 'Require password confirmation for every purchase and avoid randomized packs.' }
        ],
        none: 'Select any pattern above to see tailored adjustments.'
      }
    }[lang] || {};
    const sel = new Set();
    const list = document.createElement('div');
    list.className = 'ext-checklist';
    const out = document.createElement('div');
    out.className = 'ext-risk-result';
    out.setAttribute('aria-live', 'polite');
    function update() {
      const fixes = copy.items.filter(x => sel.has(x.id)).map(x => `<li>${esc(x.fix)}</li>`);
      out.innerHTML = fixes.length ? `<ul>${fixes.join('')}</ul>` : `<p>${esc(copy.none)}</p>`;
    }
    copy.items.forEach(item => {
      const lbl = document.createElement('label');
      lbl.className = 'ext-check-item';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.addEventListener('change', () => {
        if (cb.checked) sel.add(item.id); else sel.delete(item.id);
        lbl.classList.toggle('is-checked', cb.checked);
        update();
      });
      const sp = document.createElement('span');
      sp.textContent = item.label;
      lbl.append(cb, sp);
      list.append(lbl);
    });
    container.append(list, out);
    update();
  },
  analyzeImage({ text, lang }) {
    if (!/\b(?:gems|gemas|coins|monedas|pavos|robux|pack|loot|racha|streak)\b/i.test(text || '')) return null;
    return {
      level: 'caution',
      findings: [{
        es: 'El texto menciona monedas virtuales, sobres o rachas: revisa si hay presión de compra o juego compulsivo.',
        ca: 'El text esmenta monedes virtuals, sobres o ratxes: revisa si hi ha pressió de compra o joc compulsiu.',
        en: 'Text mentions virtual currency, packs, or streaks: watch out for purchase pressure.'
      }[lang]],
      advice: {
        es: 'No gastes dinero real sin consultar antes y desactiva compras automáticas.',
        ca: 'No gastis diners reals sense consultar abans i desactiva compres automàtiques.',
        en: 'Do not spend real money impulsively and disable one-tap purchases.'
      }[lang]
    };
  },
  sources: [
    { label: { es: 'INCIBE · Videojuegos, loot boxes y tiempo de pantalla ↗', ca: 'INCIBE · Videojocs, loot boxes i temps de pantalla ↗', en: 'INCIBE · Gaming & digital wellbeing ↗' }, url: 'https://www.incibe.es/menores/tematicas/videojuegos-y-ocio-digital' }
  ],
  kidsMode: {
    intro: { es: 'Descubre por qué algunos juegos y vídeos no te dejan parar y cómo mandar tú sobre la pantalla.', ca: 'Descobreix per què alguns jocs i vídeos no et deixen parar i com manar tu sobre la pantalla.', en: 'Discover why some games and videos make it hard to stop and how you stay in charge.' },
    welcomeTitle: { es: 'Tú mandas sobre tu tiempo', ca: 'Tu manes sobre el teu temps', en: 'You are the boss of your time' },
    welcomeText: { es: 'Las apps usan trucos de colores, sonidos y rachas para que sigas mirando. ¡Puedes pausar cuando quieras!', ca: 'Les apps fan servir trucs de colors, sons i ratxes perquè continuïs mirant. Pots parar quan vulguis!', en: 'Apps use bright sounds, streaks, and rewards to keep you watching. You can pause whenever you choose!' },
    cards: [
      { title: { es: 'Pausa el bucle', ca: 'Pausa el bucle', en: 'Pause the loop' }, text: { es: 'Si el siguiente vídeo empieza solo, ciérralo tras 3 vídeos y haz algo fuera de la pantalla.', ca: 'Si el següent vídeo comença sol, tanca’l després de 3 vídeos i fes alguna cosa fora de la pantalla.', en: 'If the next video starts on its own, stop after 3 and do something offline.' } },
      { title: { es: 'Cuidado con los cofres', ca: 'Compte amb els cofres', en: 'Watch out for chests' }, text: { es: 'Las cajas sorpresa con dinero real casi nunca dan lo que buscas. No gastes sin permiso.', ca: 'Les caixes sorpresa amb diners reals gairebé mai no donen el que busques. No gastis sense permís.', en: 'Paid mystery boxes rarely give what you want. Never spend without permission.' } },
      { title: { es: 'Dormir sin móvil', ca: 'Dormir sense mòbil', en: 'Sleep screen-free' }, text: { es: 'Deja la tablet o el móvil fuera de la cama para descansar mejor.', ca: 'Deixa la tauleta o el mòbil fora del llit per descansar millor.', en: 'Keep tablets and phones away from bed for better sleep.' } }
    ],
    quiz: [
      {
        text: { es: 'Un juego te avisa «si no entras hoy pierdes tu racha». ¿Qué es lo mejor?', ca: 'Un joc t’avisa «si no entres avui perds la ratxa». Què és el millor?', en: 'A game warns “log in today or lose your streak!”. What is best?' },
        answers: { es: ['Jugar aunque esté cansado', 'Recordar que es solo un truco y descansar si lo necesito', 'Enfadarme mucho'], ca: ['Jugar encara que estigui cansat', 'Recordar que és només un truc i descansar si ho necessito', 'Enfadar-me molt'], en: ['Play even when tired', 'Remember it is just a hook and rest if needed', 'Panic about it'] },
        scores: [2, 0, 1]
      },
      {
        text: { es: 'Quieres abrir un cofre sorpresa que cuesta dinero real. ¿Qué haces?', ca: 'Vols obrir un cofre sorpresa que costa diners reals. Què fas?', en: 'You want to open a mystery box that costs real money. What do you do?' },
        answers: { es: ['Uso la tarjeta sin avisar', 'Pregunto primero a una persona adulta', 'Pido dinero a desconocidos'], ca: ['Faig servir la targeta sense avisar', 'Pregunto primer a una persona adulta', 'Demano diners a desconeguts'], en: ['Use a card without asking', 'Ask a trusted adult first', 'Ask strangers for coins'] },
        scores: [2, 0, 2]
      },
      {
        text: { es: 'Ya es tarde y siguen saliendo vídeos recomendados sin parar. ¿Qué haces?', ca: 'Ja és tard i continuen sortint vídeos recomanats sense parar. Què fas?', en: 'It is late and recommended videos keep auto-playing. What do you do?' },
        answers: { es: ['Apago la pantalla y me voy a dormir', 'Veo otros 20 vídeos más', 'Subo el brillo al máximo'], ca: ['Apago la pantalla i me’n vaig a dormir', 'Veig 20 vídeos més', 'Pujo la brillantor al màxim'], en: ['Turn off the screen and go to sleep', 'Watch 20 more videos', 'Turn brightness up'] },
        scores: [0, 2, 2]
      }
    ],
    reminder: { es: 'Si un juego o red social te hace sentir agobiado por puntos o compras, cierra la app y habla con tu familia.', ca: 'Si un joc o xarxa social et fa sentir aclaparat per punts o compres, tanca l’app i parla amb la teva família.', en: 'If a game or app stresses you out over points or purchases, close it and talk with your family.' }
  }
};
