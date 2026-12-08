// Extensión opcional: Doxing, Geolocalización y Huella Digital.
export default {
  id: 'huella_doxing',
  symbol: '⌖',
  accentDark: '#99e265',
  accentLight: '#3c7813',
  theme: {
    statusTag: { es: 'EXT · DOXING Y HUELLA', ca: 'EXT · DOXING I EMPREMTA', en: 'EXT · DOXING & FOOTPRINT' },
    brandSub: { es: '// extensión: Doxing y Huella Digital', ca: '// extensió: Doxing i Empremta Digital', en: '// extension: Doxing & Digital Footprint' },
    eyebrow: { es: '[ extensión activa · protección frente a doxing y rastreo ]', ca: '[ extensió activa · protecció davant doxing i rastreig ]', en: '[ active extension · doxing & footprint protection ]' },
    heroTitle: { es: 'Tres pistas sueltas<br><span>revelan tu dirección.</span>', ca: 'Tres pistes soltes<br><span>revelen la teva adreça.</span>', en: 'Three small clues<br><span>can reveal where you live.</span>' },
    heroDesc: { es: 'El doxing consiste en recopilar y publicar datos privados (casa, teléfono, centro de estudios) para intimidar. Reduce tu huella y revisa metadatos.', ca: 'El doxing consisteix a recopilar i publicar dades privades (casa, telèfon, centre d’estudis) per intimidar. Redueix la teva empremta i revisa metadades.', en: 'Doxing gathers and leaks private details (home, phone, school) to intimidate. Shrink your digital footprint and strip metadata.' },
    heroAction: { es: 'Simular cruce de datos →', ca: 'Simular encreuament de dades →', en: 'Try data-correlation demo →' },
    consoleTag: { es: 'MODO ANTI-DOXING', ca: 'MODE ANTI-DOXING', en: 'ANTI-DOXING MODE' },
    consoleTip: { es: '> usa alias distintos por plataforma y limpia los metadatos EXIF de cada foto', ca: '> fes servir àlies diferents per plataforma i neteja les metadades EXIF', en: '> use distinct handles across platforms and strip EXIF metadata from photos' }
  },
  meta: {
    name: { es: 'Doxing y Huella Digital', ca: 'Doxing i Empremta Digital', en: 'Doxing & Footprint' },
    tag: { es: 'Geolocalización y OSINT', ca: 'Geolocalització i OSINT', en: 'Location & OSINT' },
    category: 'privacy',
    shortDesc: {
      es: 'Cómo se cruzan pistas pequeñas (ventana, alias repetido, EXIF) para localizar a alguien y cómo prevenir el doxing.',
      ca: 'Com s’encreuen pistes petites (finestra, àlies repetit, EXIF) per localitzar algú i com prevenir el doxing.',
      en: 'How small clues (window views, reused usernames, EXIF) get pieced together to locate someone and how to prevent doxing.'
    }
  },
  section: {
    badge: { es: 'EXT // DOXING Y HUELLA', ca: 'EXT // DOXING I EMPREMTA', en: 'EXT // DOXING & FOOTPRINT' },
    title: { es: 'Doxing, geolocalización y cruce de huella digital', ca: 'Doxing, geolocalització i encreuament d’empremta digital', en: 'Doxing, geolocation, and digital footprint correlation' },
    subtitle: { es: 'No hace falta publicar tu calle para que alguien la deduzca sumando detalles pequeños.', ca: 'No cal publicar el teu carrer perquè algú el dedueixi sumant detalls petits.', en: 'You don’t have to post your street address for someone to deduce it from small clues.' },
    paragraphs: {
      es: [
        'El doxing es la búsqueda y publicación malintencionada de información privada (domicilio, teléfono, correo, lugar de trabajo o centro escolar) para acosar o amenazar a alguien.',
        'Muchas veces parte de piezas aisladas: el mismo nombre de usuario en cinco webs, una foto desde la ventana, un ticket de compra o las coordenadas EXIF de una imagen.'
      ],
      ca: [
        'El doxing és la cerca i publicació malintencionada d’informació privada (domicili, telèfon, correu, lloc de feina o centre escolar) per assetjar o amenaçar algú.',
        'Sovint parteix de peces aïllades: el mateix nom d’usuari a cinc webs, una foto des de la finestra, un tiquet de compra o les coordenades EXIF d’una imatge.'
      ],
      en: [
        'Doxing is the malicious gathering and publishing of private information (home address, phone, email, school, or workplace) to harass or intimidate.',
        'It often starts from scattered clues: the same username across five sites, a photo out a window, a receipt, or EXIF coordinates.'
      ]
    },
    cards: [
      {
        title: { es: 'ALIAS REPETIDOS', ca: 'ÀLIES REPETITS', en: 'REUSED HANDLES' },
        desc: { es: 'Usar el mismo @usuario en juegos, foros y redes permite enlazar perfiles anónimos con tu nombre real.', ca: 'Fer servir el mateix @usuari en jocs, fòrums i xarxes permet enllaçar perfils anònims amb el teu nom real.', en: 'Reusing the same @handle across games and forums lets anyone link anonymous accounts to your real name.' },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de perfiles conectados"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><circle cx="72" cy="54" r="14" fill="var(--surface-color)" stroke="var(--mint)" stroke-width="2"/><circle cx="140" cy="54" r="14" fill="var(--surface-color)" stroke="var(--amber)" stroke-width="2"/><circle cx="208" cy="54" r="14" fill="var(--surface-color)" stroke="var(--red)" stroke-width="2"/><path d="M86 54h40M154 54h40" stroke="var(--muted)" stroke-dasharray="4 3" stroke-width="2"/></svg>'
      },
      {
        title: { es: 'VISTAS Y FONDOS', ca: 'VISTES I FONS', en: 'BACKGROUNDS & SIGNS' },
        desc: { es: 'Un cartel de autobús, un edificio singular o el reflejo de una ventana pueden ubicar una foto.', ca: 'Un rètol d’autobús, un edifici singular o el reflex d’una finestra poden ubicar una foto.', en: 'A bus stop sign, a distinct building, or a window reflection can pinpoint a photo.' },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de mapa y pin"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><path d="M140 30c-11 0-20 9-20 20 0 15 20 34 20 34s20-19 20-34c0-11-9-20-20-20Z" fill="var(--surface-color)" stroke="var(--mint)" stroke-width="2.5"/><circle cx="140" cy="50" r="6" fill="var(--amber)"/></svg>'
      },
      {
        title: { es: 'LIMPIEZA PREVENTIVA', ca: 'NETEJA PREVENTIVA', en: 'PREVENTIVE CLEANUP' },
        desc: { es: 'Busca tu nombre y alias en buscadores de vez en cuando, borra cuentas viejas y limpia metadatos.', ca: 'Cerca el teu nom i àlies a cercadors de tant en tant, esborra comptes vells i neteja metadades.', en: 'Search your name/handles occasionally, delete dormant accounts, and strip file metadata.' },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de limpieza de huella"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><rect x="70" y="34" width="140" height="40" rx="8" fill="var(--surface-color)" stroke="var(--green)" stroke-width="2"/><path d="m124 54 10 10 22-22" fill="none" stroke="var(--green)" stroke-width="3" stroke-linecap="round"/></svg>'
      }
    ],
    caseStudy: {
      tag: { es: 'Derecho al olvido y retirada · AEPD', ca: 'Dret a l’oblit i retirada · AEPD', en: 'Right to erasure · AEPD' },
      title: { es: 'Publicar datos personales sin base legal para intimidar es denunciable', ca: 'Publicar dades personals sense base legal per intimidar és denunciable', en: 'Publishing private personal data to intimidate is actionable' },
      body: {
        es: 'Si alguien difunde tu teléfono, dirección o documentos personales sin permiso, guarda pruebas y solicita la retirada ante la plataforma y la autoridad de protección de datos.',
        ca: 'Si algú difon el teu telèfon, adreça o documents personals sense permís, desa proves i sol·licita la retirada davant la plataforma i l’autoritat de protecció de dades.',
        en: 'If someone leaks your phone, home address, or IDs without permission, preserve screenshots and file takedown requests with platforms and data protection authorities.'
      },
      linkText: { es: 'AEPD · Derechos de supresión y protección ↗', ca: 'AEPD · Drets de supressió i protecció ↗', en: 'AEPD · Erasure & data rights ↗' },
      linkUrl: 'https://www.aepd.es/derechos-y-deberes/conoce-tus-derechos'
    },
    note: {
      label: { es: 'Buena práctica:', ca: 'Bona pràctica:', en: 'Good habit:' },
      text: {
        es: 'No publiques fotos en tiempo real desde tu casa o lugares frecuentes; espera a salir del sitio y quita los datos GPS.',
        ca: 'No publiquis fotos en temps real des de casa teva o llocs freqüents; espera a sortir del lloc i treu les dades GPS.',
        en: 'Avoid posting live from home or regular spots; wait until you leave and strip GPS tags.'
      }
    }
  },
  toolTitle: { es: '$ footprint.puzzle // Simulador de cruce de datos públicos', ca: '$ footprint.puzzle // Simulador d’encreuament de dades públiques', en: '$ footprint.puzzle // Public clue correlation demo' },
  toolDesc: { es: 'Activa pistas aparentemente inofensivas para ver cómo juntas permiten localizar a una persona.', ca: 'Activa pistes aparentment inofensives per veure com juntes permeten localitzar una persona.', en: 'Toggle seemingly harmless clues to see how combining them narrows down a person’s identity and location.' },
  renderTool(container, ctx) {
    const { lang, esc } = ctx;
    const copy = {
      es: {
        clues: [
          { id: 'bio', label: 'Bio pública: «16 años · Zaragoza · Basket»', info: 'Acota edad, ciudad y afición.' },
          { id: 'photo', label: 'Foto con la camiseta del club local', info: 'Reduce la búsqueda a un pabellón y horarios concretos.' },
          { id: 'handle', label: 'Mismo @usuario en TikTok, Steam y un foro antiguo', info: 'Conecta el perfil actual con publicaciones de hace años.' },
          { id: 'story', label: 'Historia a las 8:10 desde la parada del bus de siempre', info: 'Revela rutina diaria y barrio aproximado.' }
        ],
        low: 'HUELLA REDUCIDA · Pocas pistas cruzables.',
        high: 'PERFIL LOCALIZABLE · Al juntar varias piezas pequeñas, alguien puede deducir rutinas, barrio e identidad.'
      },
      ca: {
        clues: [
          { id: 'bio', label: 'Bio pública: «16 anys · Girona · Bàsquet»', info: 'Acota edat, ciutat i afició.' },
          { id: 'photo', label: 'Foto amb la samarreta del club local', info: 'Redueix la cerca a un pavelló i horaris concrets.' },
          { id: 'handle', label: 'Mateix @usuari a TikTok, Steam i un fòrum antic', info: 'Connecta el perfil actual amb publicacions de fa anys.' },
          { id: 'story', label: 'Història a les 8:10 des de la parada de bus de sempre', info: 'Revela rutina diària i barri aproximat.' }
        ],
        low: 'EMPREMTA REDUÏDA · Poques pistes encreuables.',
        high: 'PERFIL LOCALITZABLE · En ajuntar diverses peces petites, algú pot deduir rutines, barri i identitat.'
      },
      en: {
        clues: [
          { id: 'bio', label: 'Public bio: “16 · Valencia · Basketball”', info: 'Narrows down age, city, and hobby.' },
          { id: 'photo', label: 'Photo wearing the local club jersey', info: 'Narrows search to a specific sports hall and schedule.' },
          { id: 'handle', label: 'Same @handle on TikTok, Steam, and an old forum', info: 'Links current accounts to older posts.' },
          { id: 'story', label: 'Story at 8:10 AM from the usual bus stop', info: 'Exposes daily routine and neighborhood.' }
        ],
        low: 'LOW EXPOSURE · Few linkable clues.',
        high: 'TRACEABLE PROFILE · Combining these small clues exposes routine, neighborhood, and identity.'
      }
    }[lang] || {};
    const sel = new Set();
    const list = document.createElement('div');
    list.className = 'ext-checklist';
    const out = document.createElement('div');
    out.className = 'ext-risk-result';
    out.setAttribute('aria-live', 'polite');
    function update() {
      const high = sel.size >= 2;
      const lines = copy.clues.filter(c => sel.has(c.id)).map(c => `<li>${esc(c.info)}</li>`);
      out.innerHTML = `<strong class="${high ? 'danger' : 'safe'}">${esc(high ? copy.high : copy.low)}</strong>${lines.length ? `<ul>${lines.join('')}</ul>` : ''}`;
    }
    copy.clues.forEach(c => {
      const lbl = document.createElement('label');
      lbl.className = 'ext-check-item';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.addEventListener('change', () => {
        if (cb.checked) sel.add(c.id); else sel.delete(c.id);
        lbl.classList.toggle('is-checked', cb.checked);
        update();
      });
      const sp = document.createElement('span');
      sp.textContent = c.label;
      lbl.append(cb, sp);
      list.append(lbl);
    });
    container.append(list, out);
    update();
  },
  analyzeImage({ hasGps, text, lang }) {
    const findings = [];
    if (hasGps) findings.push({ es: 'Coordenadas GPS exactas en los metadatos EXIF.', ca: 'Coordenades GPS exactes a les metadades EXIF.', en: 'Exact GPS coordinates found in EXIF metadata.' }[lang]);
    if (/\b(?:calle|carrer|avenida|av\.|portal|piso|c\.?p\.?|street|road)\b/i.test(text || '')) findings.push({ es: 'Posible dirección física visible en el texto.', ca: 'Possible adreça física visible al text.', en: 'Possible street address visible in text.' }[lang]);
    if (!findings.length) return null;
    return {
      level: 'danger',
      findings,
      advice: { es: 'Elimina los metadatos y recorta cualquier dato de calle o matrícula antes de subirla.', ca: 'Elimina les metadades i retalla qualsevol dada de carrer o matrícula abans de pujar-la.', en: 'Strip metadata and crop out street signs or plates before posting.' }[lang]
    };
  },
  sources: [
    { label: { es: 'AEPD · Conoce tus derechos y supresión de datos ↗', ca: 'AEPD · Coneix els teus drets i supressió de dades ↗', en: 'AEPD · Know your data rights ↗' }, url: 'https://www.aepd.es/derechos-y-deberes/conoce-tus-derechos' }
  ],
  kidsMode: {
    intro: { es: 'Aprende por qué pequeños detalles juntos pueden enseñar dónde vives sin darte cuenta.', ca: 'Aprèn per què petits detalls junts poden ensenyar on vius sense adonar-te’n.', en: 'Learn how small details together can show where you live without you noticing.' },
    welcomeTitle: { es: 'Protege tu mapa secreto', ca: 'Protegeix el teu mapa secret', en: 'Protect your secret map' },
    welcomeText: { es: 'Tu dirección, tu portal, tu parada de autobús y tu nombre de usuario son piezas de un puzle. ¡No las regales!', ca: 'La teva adreça, el portal, la parada d’autobús i el nom d’usuari són peces d’un puzle. No les regalis!', en: 'Your street, bus stop, school, and username are puzzle pieces. Keep them private!' },
    cards: [
      { title: { es: 'Cambia de apodo', ca: 'Canvia de sobrenom', en: 'Mix up nicknames' }, text: { es: 'No uses tu nombre real ni el mismo apodo en todos los juegos.', ca: 'No facis servir el teu nom real ni el mateix sobrenom a tots els jocs.', en: 'Do not use your real name or the exact same nickname in every game.' } },
      { title: { es: 'Mira el fondo', ca: 'Mira el fons', en: 'Check the background' }, text: { es: 'Antes de hacer una foto en la calle, mira que no salga el nombre de la calle o el portal.', ca: 'Abans de fer una foto al carrer, mira que no surti el nom del carrer o el portal.', en: 'Before taking a street photo, check that street signs or house numbers are not visible.' } },
      { title: { es: 'Publica después', ca: 'Publica després', en: 'Post later' }, text: { es: 'No digas «estoy ahora mismo aquí» en directo si no conoces a quien lo ve.', ca: 'No diguis «sóc ara mateix aquí» en directe si no coneixes qui ho veu.', en: 'Do not post “I am right here right now” live for strangers to see.' } }
    ],
    quiz: [
      {
        text: { es: 'Quieres poner tu nombre completo y tu barrio en la bio de un juego público. ¿Es buena idea?', ca: 'Vols posar el nom complet i el barri a la bio d’un joc públic. És bona idea?', en: 'You want to put your full name and neighborhood in a public game bio. Good idea?' },
        answers: { es: ['No, mejor usar un apodo inventado sin lugar', 'Sí, para que me encuentren todos', 'Solo si pongo también mi teléfono'], ca: ['No, millor fer servir un sobrenom inventat sense lloc', 'Sí, perquè em trobin tots', 'Només si poso també el telèfon'], en: ['No, use a made-up nickname with no location', 'Yes, so everyone finds me', 'Only if I add my phone too'] },
        scores: [0, 2, 2]
      },
      {
        text: { es: 'En una foto desde tu ventana se ve el cartel de la calle de enfrente. ¿Qué haces?', ca: 'En una foto des de la teva finestra es veu el rètol del carrer del davant. Què fas?', en: 'A photo from your window shows the street sign across the road. What do you do?' },
        answers: { es: ['La subo igual', 'La recorto o no la subo en abierto', 'Escribo el número de mi casa'], ca: ['La pujo igual', 'La retallo o no la pujo en obert', 'Escric el número de casa meva'], en: ['Post it anyway', 'Crop it out or keep it private', 'Add my house number'] },
        scores: [2, 0, 2]
      },
      {
        text: { es: 'Si alguien publica un dato privado tuyo sin permiso para molestarte, ¿qué debes hacer?', ca: 'Si algú publica una dada privada teva sense permís per molestar-te, què has de fer?', en: 'If someone posts your private info without permission to bother you, what should you do?' },
        answers: { es: ['Hacer captura y contárselo rápido a una persona adulta', 'No decir nada por vergüenza', 'Publicar los suyos'], ca: ['Fer captura i explicar-ho ràpid a una persona adulta', 'No dir res per vergonya', 'Publicar els seus'], en: ['Screenshot it and tell a trusted adult right away', 'Stay silent', 'Leak theirs back'] },
        scores: [0, 2, 2]
      }
    ],
    reminder: { es: 'Si alguien comparte tu teléfono o dirección sin permiso, guarda pruebas y pide ayuda a tu familia.', ca: 'Si algú comparteix el teu telèfon o adreça sense permís, desa proves i demana ajuda a la teva família.', en: 'If anyone shares your phone or address without permission, save screenshots and tell your family.' }
  }
};
