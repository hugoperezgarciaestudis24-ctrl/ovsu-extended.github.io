// Extensión opcional: Sharenting (sobreexposición de menores en redes por personas adultas).
export default {
  id: 'sharenting',
  symbol: '◈',
  accentDark: '#f2a663',
  accentLight: '#b55712',
  theme: {
    statusTag: {
      es: 'EXT · SHARENTING',
      ca: 'EXT · SHARENTING',
      en: 'EXT · SHARENTING'
    },
    brandSub: {
      es: '// extensión: Sharenting',
      ca: '// extensió: Sharenting',
      en: '// extension: Sharenting'
    },
    eyebrow: {
      es: '[ extensión activa · protección infantil frente al sharenting ]',
      ca: '[ extensió activa · protecció infantil enfront del sharenting ]',
      en: '[ active extension · protecting children from sharenting ]'
    },
    heroTitle: {
      es: 'Su infancia no es<br><span>contenido público.</span>',
      ca: 'La seva infància no és<br><span>contingut públic.</span>',
      en: 'Their childhood is not<br><span>public content.</span>'
    },
    heroDesc: {
      es: 'El sharenting crea una huella digital antes de que el menor pueda decidir. Revisa uniformes, rutinas, metadatos y dignidad antes de compartir fotos familiares.',
      ca: 'El sharenting crea una empremta digital abans que el menor pugui decidir. Revisa uniformes, rutines, metadades i dignitat abans de compartir fotos familiars.',
      en: 'Sharenting builds a digital footprint before a child can consent. Check school uniforms, routines, metadata, and dignity before sharing family photos.'
    },
    heroAction: {
      es: 'Evaluar foto familiar →',
      ca: 'Avaluar foto familiar →',
      en: 'Check family post →'
    },
    consoleTag: {
      es: 'MODO SHARENTING',
      ca: 'MODE SHARENTING',
      en: 'SHARENTING MODE'
    },
    consoleTip: {
      es: '> huella infantil: evita mostrar colegios, horarios o rostros en abierto',
      ca: '> empremta infantil: evita mostrar escoles, horaris o rostres en obert',
      en: '> child footprint: avoid exposing schools, schedules, or faces publicly'
    }
  },
  meta: {
    name: {
      es: 'Sharenting',
      ca: 'Sharenting',
      en: 'Sharenting'
    },
    tag: {
      es: 'Infancia y familia',
      ca: 'Infància i família',
      en: 'Childhood & family'
    },
    shortDesc: {
      es: 'Riesgos de publicar fotos y rutinas de menores en redes sociales, con evaluador de publicaciones y reglas para el filtro de imágenes.',
      ca: 'Riscos de publicar fotos i rutines de menors a les xarxes socials, amb avaluador de publicacions i regles per al filtre d’imatges.',
      en: 'Risks of posting children’s photos and routines online, with a family post evaluator and image analyzer checks.'
    }
  },
  section: {
    badge: {
      es: 'EXT // SHARENTING',
      ca: 'EXT // SHARENTING',
      en: 'EXT // SHARENTING'
    },
    title: {
      es: 'Sharenting: compartir la vida de menores en internet',
      ca: 'Sharenting: compartir la vida de menors a internet',
      en: 'Sharenting: sharing children’s lives online'
    },
    subtitle: {
      es: 'Cuando madres, padres o familiares publican imágenes y datos de menores sin medir su alcance.',
      ca: 'Quan mares, pares o familiars publiquen imatges i dades de menors sense mesurar-ne l’abast.',
      en: 'When parents or relatives post children’s images and details without realizing their reach.'
    },
    paragraphs: {
      es: [
        'El sharenting une los términos «share» (compartir) y «parenting» (crianza). Ocurre cuando personas adultas publican con frecuencia fotografías, vídeos, notas escolares, anécdotas íntimas o rutinas de niños y niñas.',
        'Aunque suele hacerse con cariño u orgullo, cada publicación deja rastro: revela el colegio por el uniforme, muestra dónde pasan las tardes, expone su nombre completo o crea un historial permanente que puede avergonzarlos o ser reutilizado por terceros.'
      ],
      ca: [
        'El sharenting uneix els termes «share» (compartir) i «parenting» (criança). Passa quan persones adultes publiquen sovint fotografies, vídeos, notes escolars, anècdotes íntimes o rutines d’infants.',
        'Tot i que se sol fer amb afecte o orgull, cada publicació deixa rastre: revela l’escola per l’uniforme, mostra on passen les tardes, exposa el nom complet o crea un historial permanent que els pot avergonyir o ser reutilitzat per tercers.'
      ],
      en: [
        'Sharenting blends “share” and “parenting”. It happens when adults frequently post photos, videos, school milestones, private anecdotes, or daily routines of children.',
        'Even when shared with love or pride, every post leaves traces: uniforms reveal schools, backgrounds expose afternoon routines, names and birthdates aid identity theft, and permanent archives follow children as they grow.'
      ]
    },
    cards: [
      {
        title: { es: 'UNIFORMES Y RUTINAS', ca: 'UNIFORMES I RUTINES', en: 'UNIFORMS & ROUTINES' },
        desc: {
          es: 'El escudo del colegio, el parque habitual o la hora de salida permiten deducir dónde pasa el tiempo un menor.',
          ca: 'L’escut de l’escola, el parc habitual o l’hora de sortida permeten deduir on passa el temps un menor.',
          en: 'School crests, regular parks, or pickup times can reveal where a child spends their day.'
        },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de mochila escolar y escudo"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><rect x="64" y="28" width="52" height="54" rx="10" fill="var(--surface-color)" stroke="var(--mint)" stroke-width="2"/><path d="M74 28v-6a16 16 0 0 1 32 0v6" fill="none" stroke="var(--mint)" stroke-width="2"/><circle cx="90" cy="52" r="9" fill="none" stroke="var(--amber)" stroke-width="2"/><path d="M140 40h84M140 54h66M140 68h74" stroke="var(--muted)" stroke-width="3" stroke-linecap="round"/></svg>'
      },
      {
        title: { es: 'HUELLA SIN PERMISO', ca: 'EMPREMTA SENSE PERMÍS', en: 'FOOTPRINT WITHOUT CONSENT' },
        desc: {
          es: 'Fotos en el baño, rabietas o datos médicos quedan archivados y pueden reaparecer años después en su vida escolar o laboral.',
          ca: 'Fotos al bany, rebequeries o dades mèdiques queden arxivades i poden reaparèixer anys després a l’escola o a la feina.',
          en: 'Bath photos, tantrums, or medical details stay archived and can resurface years later at school or work.'
        },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de línea temporal digital"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><path d="M46 66h188" stroke="var(--line-soft)" stroke-width="3"/><circle cx="72" cy="66" r="8" fill="var(--amber)"/><circle cx="140" cy="66" r="8" fill="var(--mint)"/><circle cx="208" cy="66" r="8" fill="var(--red)"/><path d="M62 36h44M120 36h44M184 36h48" stroke="var(--muted)" stroke-width="3" stroke-linecap="round"/></svg>'
      },
      {
        title: { es: 'TERCEROS E IA', ca: 'TERCERS I IA', en: 'THIRD PARTIES & AI' },
        desc: {
          es: 'Lo publicado en abierto puede ser descargado, copiado en otros perfiles o utilizado para entrenar modelos sin control familiar.',
          ca: 'El que es publica en obert es pot descarregar, copiar en altres perfils o fer servir per entrenar models sense control familiar.',
          en: 'Public posts can be downloaded, reposted by strangers, or scraped into datasets beyond family control.'
        },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de copia múltiple de una imagen"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><rect x="44" y="28" width="60" height="46" rx="4" fill="var(--surface-color)" stroke="var(--mint)" stroke-width="2"/><path d="m52 64 14-14 10 9 8-7 12 12" fill="none" stroke="var(--mint)" stroke-width="2"/><path d="M116 51h32m-7-6 7 6-7 6" fill="none" stroke="var(--amber)" stroke-width="2"/><rect x="160" y="26" width="38" height="28" rx="3" fill="var(--surface-color)" stroke="var(--muted)"/><rect x="182" y="48" width="46" height="32" rx="3" fill="var(--surface-color)" stroke="var(--red)"/></svg>'
      }
    ],
    caseStudy: {
      tag: {
        es: 'Criterio institucional · AEPD (España)',
        ca: 'Criteri institucional · AEPD (Espanya)',
        en: 'Institutional guidance · AEPD (Spain)'
      },
      title: {
        es: 'La imagen de un menor también es un dato personal protegido',
        ca: 'La imatge d’un menor també és una dada personal protegida',
        en: 'A child’s image is protected personal data'
      },
      body: {
        es: 'La Agencia Española de Protección de Datos recuerda que publicar imágenes de menores sin valorar su interés superior, su intimidad y el alcance de la audiencia puede exponerlos a suplantación, burlas o pérdida de privacidad a largo plazo.',
        ca: 'L’Agència Espanyola de Protecció de Dades recorda que publicar imatges de menors sense valorar-ne l’interès superior, la intimitat i l’abast de l’audiència els pot exposar a suplantació, burles o pèrdua de privacitat a llarg termini.',
        en: 'Spain’s Data Protection Agency (AEPD) highlights that posting identifiable images of minors without weighing their best interests, dignity, and audience scope can expose them to impersonation, bullying, or long-term privacy loss.'
      },
      linkText: {
        es: 'Consultar recomendaciones de la AEPD ↗',
        ca: 'Consultar recomanacions de l’AEPD ↗',
        en: 'Read AEPD guidance ↗'
      },
      linkUrl: 'https://www.aepd.es/areas-de-actuacion/infancia-y-adolescencia'
    },
    note: {
      label: { es: 'Alternativa segura:', ca: 'Alternativa segura:', en: 'Safer habit:' },
      text: {
        es: 'Comparte recuerdos por mensajería privada con familiares concretos, evita mostrar el rostro de frente o el uniforme escolar y pregunta al menor cuando tenga edad para opinar.',
        ca: 'Comparteix records per missatgeria privada amb familiars concrets, evita mostrar el rostre de front o l’uniforme escolar i pregunta al menor quan tingui edat per opinar.',
        en: 'Share memories privately with specific relatives, avoid showing clear front-facing portraits or school uniforms, and ask the child’s opinion as soon as they are old enough.'
      }
    }
  },
  toolTitle: {
    es: '$ sharenting.check // Evaluador antes de publicar una foto familiar',
    ca: '$ sharenting.check // Avaluador abans de publicar una foto familiar',
    en: '$ sharenting.check // Pre-posting family photo evaluator'
  },
  toolDesc: {
    es: 'Marca qué aparece en la foto o publicación que vas a subir. Calculamos el nivel de exposición al instante en tu navegador.',
    ca: 'Marca què apareix a la foto o publicació que vols pujar. Calculem el nivell d’exposició a l’instant al teu navegador.',
    en: 'Check what appears in the photo or caption you plan to post. Exposure is calculated locally in your browser.'
  },
  renderTool(container, ctx) {
    const { lang, esc } = ctx;
    const copy = {
      es: {
        items: [
          { id: 'face', label: 'Se distingue claramente el rostro del menor', weight: 2, tip: 'Usa un ángulo trasero, de perfil, o pixelado antes de subirla a redes abiertas.' },
          { id: 'school', label: 'Aparece uniforme, escudo escolar, cartel o zona habitual', weight: 3, tip: 'Tapa escudos, nombres de centros y carteles de calle que ubiquen al menor.' },
          { id: 'name', label: 'El texto incluye nombre completo, edad exacta o fecha de cumpleaños', weight: 2, tip: 'Evita combinar nombre real y fecha de nacimiento: facilitan la suplantación.' },
          { id: 'dignity', label: 'Muestra poca ropa, baño, llanto, rabieta o datos médicos/escolares', weight: 3, tip: 'No publiques situaciones íntimas o vulnerables que puedan avergonzarle en el futuro.' },
          { id: 'public', label: 'El perfil es público o incluye a personas que no son familia cercana', weight: 2, tip: 'Limita la audiencia a un grupo privado familiar o envíala directamente sin reenvío.' }
        ],
        lowTitle: 'EXPOSICIÓN BAJA',
        lowText: 'No marcaste señales directas. Aun así, elimina metadatos EXIF y confirma si es necesario publicarla.',
        midTitle: 'EXPOSICIÓN MEDIA · REVISA ANTES DE SUBIR',
        midText: 'Hay detalles que conviene recortar o restringir a un entorno privado.',
        highTitle: 'EXPOSICIÓN ALTA · MEJOR NO PUBLICAR EN REDES',
        highText: 'Esta combinación expone la identidad, ubicación o dignidad del menor. Compártela solo en privado o guárdala en el álbum familiar.',
        selectedLabel: 'Señales marcadas',
        tipsHeading: 'Qué cambiar ahora mismo:'
      },
      ca: {
        items: [
          { id: 'face', label: 'Es distingeix clarament el rostre del menor', weight: 2, tip: 'Fes servir un angle d’esquena, de perfil o difuminat abans de pujar-la en obert.' },
          { id: 'school', label: 'Hi surt uniforme, escut escolar, rètol o zona habitual', weight: 3, tip: 'Tapa escuts, noms de centres i rètols de carrer que ubiquin el menor.' },
          { id: 'name', label: 'El text inclou nom complet, edat exacta o data d’aniversari', weight: 2, tip: 'Evita combinar nom real i data de naixement: faciliten la suplantació.' },
          { id: 'dignity', label: 'Mostra poca roba, bany, plor, rebequeria o dades mèdiques/escolars', weight: 3, tip: 'No publiquis situacions íntimes o vulnerables que el puguin avergonyir en el futur.' },
          { id: 'public', label: 'El perfil és públic o inclou persones que no són família propera', weight: 2, tip: 'Limita l’audiència a un grup privat familiar o envia-la directament.' }
        ],
        lowTitle: 'EXPOSICIÓ BAIXA',
        lowText: 'No has marcat senyals directes. Tot i així, elimina les metadades EXIF i confirma si cal publicar-la.',
        midTitle: 'EXPOSICIÓ MITJANA · REVISA ABANS DE PUJAR',
        midText: 'Hi ha detalls que convé retallar o restringir a un entorn privat.',
        highTitle: 'EXPOSICIÓ ALTA · MILLOR NO PUBLICAR A XARXES',
        highText: 'Aquesta combinació exposa la identitat, la ubicació o la dignitat del menor. Comparteix-la només en privat o desa-la a l’àlbum familiar.',
        selectedLabel: 'Senyals marcats',
        tipsHeading: 'Què canviar ara mateix:'
      },
      en: {
        items: [
          { id: 'face', label: 'The child’s face is clearly recognizable', weight: 2, tip: 'Use a back/side angle or blur faces before posting to open feeds.' },
          { id: 'school', label: 'Shows a school uniform, crest, street sign, or regular hangout', weight: 3, tip: 'Cover crests, school names, and street signs that reveal routine locations.' },
          { id: 'name', label: 'Caption includes full name, exact age, or birth date', weight: 2, tip: 'Avoid pairing full names with birth dates—they help identity theft.' },
          { id: 'dignity', label: 'Shows swimwear/bath, crying, tantrums, or medical/school records', weight: 3, tip: 'Skip vulnerable or intimate moments that could embarrass them later.' },
          { id: 'public', label: 'The account is public or reaches people outside close family', weight: 2, tip: 'Restrict to a trusted private family group or direct message instead.' }
        ],
        lowTitle: 'LOW EXPOSURE',
        lowText: 'No direct risk markers checked. Still remove EXIF metadata and ask if posting is needed.',
        midTitle: 'MEDIUM EXPOSURE · ADJUST BEFORE POSTING',
        midText: 'Some details should be cropped out or restricted to a private circle.',
        highTitle: 'HIGH EXPOSURE · KEEP OUT OF PUBLIC FEEDS',
        highText: 'This combination exposes identity, routine location, or dignity. Keep it in a private family album.',
        selectedLabel: 'Checked signals',
        tipsHeading: 'Recommended adjustments:'
      }
    }[lang] || {};

    const state = new Set();
    const list = document.createElement('div');
    list.className = 'ext-checklist';
    const meter = document.createElement('div');
    meter.className = 'ext-risk-result';
    meter.setAttribute('aria-live', 'polite');

    function update() {
      let score = 0;
      const tips = [];
      copy.items.forEach(item => {
        if (state.has(item.id)) {
          score += item.weight;
          tips.push(item.tip);
        }
      });
      const level = score >= 5 ? 'danger' : score >= 2 ? 'caution' : 'safe';
      const title = score >= 5 ? copy.highTitle : score >= 2 ? copy.midTitle : copy.lowTitle;
      const summary = score >= 5 ? copy.highText : score >= 2 ? copy.midText : copy.lowText;
      meter.innerHTML = `
        <div class="ext-risk-head">
          <strong class="${level}">${esc(title)}</strong>
          <span class="chip ${level === 'danger' ? 'danger' : level === 'caution' ? 'warn' : 'ok'}">${esc(copy.selectedLabel)}: ${state.size}/${copy.items.length}</span>
        </div>
        <p>${esc(summary)}</p>
        ${tips.length ? `<div class="ext-tips"><strong>${esc(copy.tipsHeading)}</strong><ul>${tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>` : ''}
      `;
    }

    copy.items.forEach(item => {
      const label = document.createElement('label');
      label.className = 'ext-check-item';
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.addEventListener('change', () => {
        if (input.checked) state.add(item.id);
        else state.delete(item.id);
        label.classList.toggle('is-checked', input.checked);
        update();
      });
      const span = document.createElement('span');
      span.textContent = item.label;
      label.append(input, span);
      list.append(label);
    });

    container.append(list, meter);
    update();
  },
  analyzeImage({ text, faceCount, hasGps, lang }) {
    const findings = [];
    if (faceCount && faceCount > 0) {
      findings.push({
        es: `Se detectaron ${faceCount} rostro(s): si hay menores, valora pixelarlos o limitar la foto a un grupo familiar privado.`,
        ca: `S’han detectat ${faceCount} rostre(s): si hi ha menors, valora difuminar-los o limitar la foto a un grup familiar privat.`,
        en: `${faceCount} face(s) detected: if children appear, consider blurring faces or sharing only in a private family group.`
      }[lang]);
    }
    if (hasGps) {
      findings.push({
        es: 'Coordenadas GPS presentes: pueden revelar el domicilio, parque o centro escolar habitual de un menor.',
        ca: 'Coordenades GPS presents: poden revelar el domicili, parc o centre escolar habitual d’un menor.',
        en: 'GPS coordinates present: they may expose a child’s home, park, or school location.'
      }[lang]);
    }
    if (/\b(?:colegio|escuela|escola|instituto|institut|school|kindergarten|infantil|primaria|uniforme|curso|clase)\b/i.test(text || '')) {
      findings.push({
        es: 'El texto visible menciona palabras relacionadas con un centro escolar o curso.',
        ca: 'El text visible esmenta paraules relacionades amb un centre escolar o curs.',
        en: 'Visible text includes school or grade-related keywords.'
      }[lang]);
    }
    if (!findings.length) return null;
    return {
      level: hasGps || findings.length >= 2 ? 'danger' : 'caution',
      findings,
      advice: {
        es: 'Usa «Eliminar metadatos y descargar» y revisa escudos, carteles o nombres antes de publicar fotos familiares.',
        ca: 'Fes servir «Elimina metadades i baixa la còpia» i revisa escuts, rètols o noms abans de publicar fotos familiars.',
        en: 'Use “Remove metadata and download” and check for school crests, signs, or names before sharing family photos.'
      }[lang]
    };
  },
  sources: [
    {
      label: {
        es: 'AEPD · Infancia, adolescencia y decálogo contra el sharenting ↗',
        ca: 'AEPD · Infància, adolescència i decàleg contra el sharenting ↗',
        en: 'AEPD · Childhood, adolescence and sharenting guidance ↗'
      },
      url: 'https://www.aepd.es/areas-de-actuacion/infancia-y-adolescencia'
    },
    {
      label: {
        es: 'INCIBE · Consejos sobre sharenting y privacidad de menores ↗',
        ca: 'INCIBE · Consells sobre sharenting i privacitat de menors ↗',
        en: 'INCIBE · Sharenting and children’s privacy guide ↗'
      },
      url: 'https://www.incibe.es/ciudadania/tematicas/menores'
    }
  ],
  kidsTip: {
    es: 'Extensión Sharenting: también tienes derecho a decirle a tu familia si no te gusta que suban una foto tuya a internet.',
    ca: 'Extensió Sharenting: també tens dret a dir a la teva família si no t’agrada que pugin una foto teva a internet.',
    en: 'Sharenting extension: you also have the right to tell your family if you do not want a photo of you posted online.'
  },
  kidsMode: {
    intro: { es: 'Tu imagen es tuya. Aprende qué puedes pedir si alguien de tu familia sube fotos tuyas.', ca: 'La teva imatge és teva. Aprèn què pots demanar si algú de la teva família puja fotos teves.', en: 'Your image belongs to you. Learn what you can ask if family members post photos of you.' },
    welcomeTitle: { es: 'Tú también puedes opinar sobre tus fotos', ca: 'Tu també pots opinar sobre les teves fotos', en: 'You have a say in photos of you' },
    welcomeText: { es: 'A veces los adultos comparten fotos con cariño, pero si alguna foto te da vergüenza o muestra tu cole, puedes decírselo.', ca: 'De vegades els adults comparteixen fotos amb afecte, però si alguna foto et fa vergonya o mostra l’escola, els ho pots dir.', en: 'Adults sometimes share photos out of pride, but if a photo embarrasses you or shows your school, you can speak up.' },
    cards: [
      { title: { es: 'Sin uniforme en abierto', ca: 'Sense uniforme en obert', en: 'No public uniforms' }, text: { es: 'Si sale el escudo de tu colegio en una foto, mejor no subirla a redes públicas.', ca: 'Si surt l’escut de la teva escola en una foto, millor no pujar-la a xarxes públiques.', en: 'If your school crest shows in a photo, it should not go on public feeds.' } },
      { title: { es: 'Puedes decir «no»', ca: 'Pots dir «no»', en: 'You can say “no”' }, text: { es: 'Tienes derecho a pedir con respeto que borren o no suban una foto donde no te sientes cómodo.', ca: 'Tens dret a demanar amb respecte que esborrin o no pugin una foto on no et sents còmode.', en: 'You can respectfully ask family to remove or not post a photo that makes you uncomfortable.' } },
      { title: { es: 'Grupos de familia', ca: 'Grups de família', en: 'Family-only chats' }, text: { es: 'Es más seguro compartir recuerdos en un chat privado familiar que en internet abierto.', ca: 'És més segur compartir records en un xat privat familiar que a internet obert.', en: 'Sharing memories in a private family chat is safer than posting on open social media.' } }
    ],
    quiz: [
      {
        text: { es: 'Un familiar quiere subir una foto tuya con el uniforme del colegio y tu nombre completo. ¿Qué es mejor?', ca: 'Un familiar vol pujar una foto teva amb l’uniforme de l’escola i el teu nom complet. Què és millor?', en: 'A relative wants to post a photo of you in your school uniform with your full name. What is better?' },
        answers: { es: ['Subirla pública para todo el mundo', 'Guardarla en privado sin mostrar el colegio ni datos', 'Poner también mi dirección'], ca: ['Pujar-la pública per a tothom', 'Desar-la en privat sense mostrar l’escola ni dades', 'Posar-hi també la meva adreça'], en: ['Post it publicly for everyone', 'Keep it private without school or personal details', 'Add my street address too'] },
        scores: [2, 0, 2]
      },
      {
        text: { es: 'Si ves una foto antigua tuya que te da vergüenza en el perfil de tus padres, ¿qué puedes hacer?', ca: 'Si veus una foto antiga teva que et fa vergonya al perfil dels teus pares, què pots fer?', en: 'If you see an old photo of you on a parent’s profile that embarrasses you, what can you do?' },
        answers: { es: ['Pedirles con calma que la pongan privada o la borren', 'No decir nada nunca', 'Enfadarme sin explicar por qué'], ca: ['Demanar-los amb calma que la posin privada o l’esborrin', 'No dir res mai', 'Enfadar-me sense explicar per què'], en: ['Calmly ask them to make it private or delete it', 'Never say anything', 'Get mad without explaining'] },
        scores: [0, 2, 1]
      },
      {
        text: { es: '¿Dónde es más seguro compartir las fotos de vacaciones en familia?', ca: 'On és més segur compartir les fotos de vacances en família?', en: 'Where is it safer to share family vacation photos?' },
        answers: { es: ['En un perfil abierto sin candado', 'En un grupo privado solo con familia cercana', 'Con ubicación en directo'], ca: ['En un perfil obert sense cadenat', 'En un grup privat només amb família propera', 'Amb ubicació en directe'], en: ['On an open public profile', 'In a private group with close family only', 'With live location tags'] },
        scores: [2, 0, 2]
      }
    ],
    reminder: { es: 'Habla con tu familia sobre qué fotos te gusta compartir y cuáles prefieres guardar solo en casa.', ca: 'Parla amb la teva família sobre quines fotos t’agrada compartir i quines prefereixes desar només a casa.', en: 'Talk with your family about which photos you are okay sharing and which ones stay private at home.' }
  }
};
