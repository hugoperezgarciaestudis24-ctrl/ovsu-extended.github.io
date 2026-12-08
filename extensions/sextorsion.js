// Extensión opcional: Sextorsión y difusión no consentida de imágenes íntimas.
export default {
  id: 'sextorsion',
  symbol: '⚠',
  accentDark: '#ff9b71',
  accentLight: '#c04018',
  theme: {
    statusTag: {
      es: 'EXT · SEXTORSIÓN',
      ca: 'EXT · SEXTORSIÓ',
      en: 'EXT · SEXTORTION'
    },
    brandSub: {
      es: '// extensión: Sextorsión',
      ca: '// extensió: Sextorsió',
      en: '// extension: Sextortion'
    },
    eyebrow: {
      es: '[ extensión activa · respuesta ante sextorsión y difusión sin permiso ]',
      ca: '[ extensió activa · resposta davant sextorsió i difusió sense permís ]',
      en: '[ active extension · sextortion & non-consensual sharing help ]'
    },
    heroTitle: {
      es: 'Si te amenazan,<br><span>no pagues ni cedas.</span>',
      ca: 'Si t’amenacen,<br><span>no paguis ni cedeixis.</span>',
      en: 'If threatened,<br><span>never pay or give in.</span>'
    },
    heroDesc: {
      es: 'La extorsión con imágenes íntimas o montajes con IA busca asustarte para pedir dinero o más fotos. Conoce las herramientas reales de retirada urgente.',
      ca: 'L’extorsió amb imatges íntimes o muntatges amb IA busca espantar-te per demanar diners o més fotos. Coneix les eines reals de retirada urgent.',
      en: 'Image-based extortion and AI deepfakes use fear to demand money or more photos. Learn immediate steps and real takedown channels.'
    },
    heroAction: {
      es: 'Ver plan de respuesta urgente →',
      ca: 'Veure pla de resposta urgent →',
      en: 'View urgent response plan →'
    },
    consoleTag: {
      es: 'MODO RESPUESTA',
      ca: 'MODE RESPOSTA',
      en: 'RESPONSE MODE'
    },
    consoleTip: {
      es: '> España: Canal Prioritario AEPD para retirada rápida y 017 de INCIBE',
      ca: '> Espanya: Canal Prioritari AEPD per a retirada ràpida i 017 d’INCIBE',
      en: '> Takedown tools: StopNCII.org (adults), Take It Down (minors), AEPD Priority Channel'
    }
  },
  meta: {
    name: {
      es: 'Sextorsión y difusión íntima',
      ca: 'Sextorsió i difusió íntima',
      en: 'Sextortion & NCII'
    },
    tag: {
      es: 'Urgencia y retirada',
      ca: 'Urgència i retirada',
      en: 'Takedown & safety'
    },
    shortDesc: {
      es: 'Guía práctica ante chantajes con imágenes reales o manipuladas con IA, preservación de pruebas y canales de retirada.',
      ca: 'Guia pràctica davant xantatges amb imatges reals o manipulades amb IA, preservació de proves i canals de retirada.',
      en: 'Action guide for blackmail using real or AI-edited images, evidence preservation, and urgent takedown services.'
    }
  },
  section: {
    badge: {
      es: 'EXT // SEXTORSIÓN',
      ca: 'EXT // SEXTORSIÓ',
      en: 'EXT // SEXTORTION'
    },
    title: {
      es: 'Sextorsión y difusión no consentida de imágenes',
      ca: 'Sextorsió i difusió no consentida d’imatges',
      en: 'Sextortion and non-consensual intimate image sharing'
    },
    subtitle: {
      es: 'Difundir o amenazar con publicar contenido íntimo (real o creado con IA) es violencia digital y delito.',
      ca: 'Difondre o amenaçar de publicar contingut íntim (real o creat amb IA) és violència digital i delicte.',
      en: 'Threatening to leak or sharing intimate images (real or AI-generated) is abuse and illegal.'
    },
    paragraphs: {
      es: [
        'La sextorsión ocurre cuando alguien amenaza con difundir imágenes o vídeos íntimos —ya sean reales, robados o falsificados mediante inteligencia artificial (deepfakes)— para exigir dinero, favores o más material.',
        'La regla principal es clara: ceder o pagar casi nunca detiene el chantaje; al contrario, confirma al extorsionador que su amenaza funciona. Cortar el contacto tras guardar pruebas y activar mecanismos de retirada reduce el impacto.'
      ],
      ca: [
        'La sextorsió passa quan algú amenaça de difondre imatges o vídeos íntims —siguin reals, robats o falsificats amb intel·ligència artificial (deepfakes)— per exigir diners, favors o més material.',
        'La regla principal és clara: cedir o pagar gairebé mai no atura el xantatge; al contrari, confirma a l’extorsionador que l’amenaça funciona. Tallar el contacte després de desar proves i activar mecanismes de retirada en redueix l’impacte.'
      ],
      en: [
        'Sextortion occurs when someone threatens to share intimate photos or videos—whether real, stolen, or AI-manipulated (deepfakes)—to demand money, favors, or more images.',
        'The core rule is clear: paying or sending more almost never stops extortion—it signals that the threat works. Saving evidence, cutting contact, and triggering takedown tools limits spread.'
      ]
    },
    cards: [
      {
        title: { es: 'NO PAGUES NI ENVÍES MÁS', ca: 'NO PAGUIS NI ENVIÏS MÉS', en: 'NEVER PAY OR SEND MORE' },
        desc: {
          es: 'Los chantajistas suelen volver a pedir más dinero o fotos. Corta la conversación, pero guarda antes capturas del perfil y amenazas.',
          ca: 'Els xantatgistes solen tornar a demanar més diners o fotos. Talla la conversa, però desa abans captures del perfil i amenaces.',
          en: 'Extortionists rarely delete files after payment. Preserve screenshots of profiles and threats, then block contact.'
        },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de bloqueo de extorsión"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><rect x="86" y="28" width="108" height="52" rx="8" fill="var(--surface-color)" stroke="var(--amber)" stroke-width="2"/><path d="M116 42h48M116 56h32" stroke="var(--muted)" stroke-width="3" stroke-linecap="round"/><circle cx="190" cy="34" r="11" fill="var(--red)"/><path d="M185 29l10 10m0-10l-10 10" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>'
      },
      {
        title: { es: 'RETIRADA URGENTE', ca: 'RETIRADA URGENT', en: 'URGENT TAKEDOWN' },
        desc: {
          es: 'Existen vías rápidas para bloquear copias mediante huella digital (hash) sin subir la foto a internet, como StopNCII.org y Take It Down.',
          ca: 'Hi ha vies ràpides per bloquejar còpies mitjançant empremta digital (hash) sense pujar la foto a internet, com StopNCII.org i Take It Down.',
          en: 'Hash-based tools like StopNCII.org and Take It Down generate a local fingerprint on your device to block uploads across platforms.'
        },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de huella hash protectora"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><rect x="46" y="30" width="60" height="48" rx="4" fill="var(--surface-color)" stroke="var(--mint)" stroke-width="2"/><path d="M116 54h36" stroke="var(--mint)" stroke-width="2" stroke-dasharray="4 4"/><rect x="160" y="34" width="76" height="40" rx="6" fill="var(--surface-color)" stroke="var(--green)" stroke-width="2"/><path d="M174 49h48M174 60h34" stroke="var(--green)" stroke-width="3" stroke-linecap="round"/></svg>'
      },
      {
        title: { es: 'MONTAJES CON IA (DEEPFAKES)', ca: 'MUNTATGES AMB IA (DEEPFAKES)', en: 'AI DEEPFAKES' },
        desc: {
          es: 'Aunque una imagen esté manipulada con IA a partir de fotos normales, sigue siendo un ataque a tu intimidad y puedes denunciarlo.',
          ca: 'Encara que una imatge estigui manipulada amb IA a partir de fotos normals, continua sent un atac a la teva intimitat i pots denunciar-ho.',
          en: 'Even if an image is AI-generated from ordinary public photos, it is still non-consensual abuse and can be reported.'
        },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de protección frente a manipulación"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><circle cx="96" cy="54" r="20" fill="var(--surface-color)" stroke="var(--mint)" stroke-width="2"/><path d="M132 54h32" stroke="var(--amber)" stroke-width="2"/><path d="M192 32 222 44v14c0 14-12 24-30 28-18-4-30-14-30-28V44z" fill="var(--surface-color)" stroke="var(--green)" stroke-width="2"/></svg>'
      }
    ],
    caseStudy: {
      tag: {
        es: 'Mecanismo institucional · Canal Prioritario AEPD',
        ca: 'Mecanisme institucional · Canal Prioritari AEPD',
        en: 'Official mechanism · AEPD Priority Channel'
      },
      title: {
        es: 'Retirada rápida de contenido sexual o violento publicado sin consentimiento',
        ca: 'Retirada ràpida de contingut sexual o violent publicat sense consentiment',
        en: 'Rapid takedown for non-consensual sexual or violent content'
      },
      body: {
        es: 'En España, el Canal Prioritario de la AEPD permite solicitar de forma gratuita la retirada urgente de imágenes o vídeos sensibles difundidos sin permiso, tanto si afectan a personas adultas como a menores.',
        ca: 'A Espanya, el Canal Prioritari de l’AEPD permet sol·licitar gratuïtament la retirada urgent d’imatges o vídeos sensibles difosos sense permís, tant si afecten persones adultes com menors.',
        en: 'In Spain, the AEPD Priority Channel offers a free rapid-response route to request removal of non-consensual intimate or violent images for both adults and minors.'
      },
      linkText: {
        es: 'Acceder al Canal Prioritario de la AEPD ↗',
        ca: 'Accedir al Canal Prioritari de l’AEPD ↗',
        en: 'Open AEPD Priority Channel ↗'
      },
      linkUrl: 'https://www.aepd.es/canalprioritario'
    },
    note: {
      label: { es: 'Sin vergüenza:', ca: 'Sense vergonya:', en: 'No shame:' },
      text: {
        es: 'La vergüenza es la herramienta que usa el extorsionador para silenciarte. Pedir ayuda rompe su control.',
        ca: 'La vergonya és l’eina que fa servir l’extorsionador per silenciar-te. Demanar ajuda trenca el seu control.',
        en: 'Shame is the leverage extortionists rely on to keep you quiet. Asking for help breaks their control.'
      }
    }
  },
  toolTitle: {
    es: '$ emergency.sextortion // Plan de respuesta según el escenario',
    ca: '$ emergency.sextortion // Pla de resposta segons l’escenari',
    en: '$ emergency.sextortion // Scenario-based urgent response plan'
  },
  toolDesc: {
    es: 'Selecciona la situación más cercana para obtener pasos concretos e inmediatos.',
    ca: 'Selecciona la situació més propera per obtenir passos concrets i immediats.',
    en: 'Select the closest situation to view immediate, practical steps.'
  },
  renderTool(container, ctx) {
    const { lang, esc } = ctx;
    const copy = {
      es: {
        scenarios: [
          {
            id: 'threat',
            label: 'Me amenazan con publicar algo si no pago o envío más',
            actions: [
              'No envíes dinero ni más imágenes; tampoco borres los chats.',
              'Haz capturas de las amenazas, enlaces, nombre de usuario y datos bancarios o cuentas que te pidan usar.',
              'Pon tus redes en privado temporalmente o desactiva la visibilidad de tu lista de contactos.',
              'Bloquea al extorsionador y acude a la Policía/Guardia Civil o llama al 017 de INCIBE.'
            ]
          },
          {
            id: 'leaked',
            label: 'Ya han publicado o reenviado la imagen sin mi permiso',
            actions: [
              'Guarda las URLs exactas y capturas donde aparezca el contenido antes de solicitar la retirada.',
              'Si eres mayor de edad, genera la huella digital local en StopNCII.org (la foto no sale de tu dispositivo) para bloquear copias en plataformas asociadas.',
              'Si eres menor o afecta a menores, usa Take It Down (takeitdown.ncmec.org) y acude a un adulto.',
              'En España, solicita retirada urgente a través del Canal Prioritario de la AEPD y presenta denuncia.'
            ]
          },
          {
            id: 'deepfake',
            label: 'Han creado un montaje falso (deepfake) con mi cara',
            actions: [
              'Recopila capturas del montaje, del perfil que lo difunde y de la foto original de la que partieron.',
              'Denuncia la publicación en la plataforma por contenido íntimo no consentido / suplantación.',
              'Usa el Canal Prioritario de la AEPD y conserva las pruebas para denunciar ante las fuerzas de seguridad.'
            ]
          }
        ]
      },
      ca: {
        scenarios: [
          {
            id: 'threat',
            label: 'M’amenacen de publicar alguna cosa si no pago o n’envio més',
            actions: [
              'No enviïs diners ni més imatges; tampoc esborris els xats.',
              'Fes captures de les amenaces, enllaços, nom d’usuari i comptes que et demanin utilitzar.',
              'Posa les teves xarxes en privat temporalment o amaga la teva llista de contactes.',
              'Bloqueja l’extorsionador i acudeix a Mossos/Policia o truca al 017 d’INCIBE.'
            ]
          },
          {
            id: 'leaked',
            label: 'Ja han publicat o reenviat la imatge sense el meu permís',
            actions: [
              'Desa les URLs exactes i captures on aparegui el contingut abans de demanar la retirada.',
              'Si ets major d’edat, genera l’empremta digital local a StopNCII.org (la foto no surt del teu dispositiu) per bloquejar còpies.',
              'Si afecta menors, fes servir Take It Down (takeitdown.ncmec.org) i avisa una persona adulta.',
              'Sol·licita la retirada urgent al Canal Prioritari de l’AEPD i presenta denúncia.'
            ]
          },
          {
            id: 'deepfake',
            label: 'Han creat un muntatge fals (deepfake) amb la meva cara',
            actions: [
              'Recull captures del muntatge, del perfil que el difon i de la foto original.',
              'Denuncia la publicació a la plataforma per contingut íntim no consentit / suplantació.',
              'Fes servir el Canal Prioritari de l’AEPD i conserva les proves per denunciar.'
            ]
          }
        ]
      },
      en: {
        scenarios: [
          {
            id: 'threat',
            label: 'Someone threatens to leak images unless I pay or send more',
            actions: [
              'Do not pay or send more images, and do not delete the messages.',
              'Screenshot threats, usernames, profile URLs, and any payment accounts requested.',
              'Tighten social privacy settings and hide your friend/follower list temporarily.',
              'Block the extortionist, tell a trusted person, and report to law enforcement or a helpline.'
            ]
          },
          {
            id: 'leaked',
            label: 'The image has already been posted without my consent',
            actions: [
              'Record exact URLs and screenshots before requesting removal.',
              'Adults can hash the image locally on StopNCII.org (the photo never leaves your device) to block matches on participating platforms.',
              'For minors, use Take It Down (takeitdown.ncmec.org) with a trusted adult.',
              'Submit urgent takedown requests to platforms and official data protection authorities.'
            ]
          },
          {
            id: 'deepfake',
            label: 'Someone created a fake AI montage (deepfake) with my face',
            actions: [
              'Capture screenshots of the fake media, the uploader’s profile, and the original photo if known.',
              'Report the post on the platform under non-consensual synthetic media / impersonation.',
              'Contact official takedown channels and preserve evidence for police reporting.'
            ]
          }
        ]
      }
    }[lang] || {};

    let activeId = copy.scenarios[0].id;
    const tabs = document.createElement('div');
    tabs.className = 'switches';
    const body = document.createElement('div');
    body.className = 'ext-protocol-body';

    function render() {
      const sc = copy.scenarios.find(s => s.id === activeId) || copy.scenarios[0];
      tabs.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.id === sc.id));
      body.innerHTML = `<ol class="ext-steps">${sc.actions.map(a => `<li>${esc(a)}</li>`).join('')}</ol>`;
    }

    copy.scenarios.forEach(sc => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.id = sc.id;
      btn.textContent = sc.label;
      btn.addEventListener('click', () => { activeId = sc.id; render(); });
      tabs.append(btn);
    });

    container.append(tabs, body);
    render();
  },
  analyzeImage({ hasGps, faceCount, lang }) {
    const findings = [];
    if (hasGps) {
      findings.push({
        es: 'La imagen conserva coordenadas GPS: elimínalas con «Eliminar metadatos» antes de enviarla a cualquier persona.',
        ca: 'La imatge conserva coordenades GPS: elimina-les amb «Elimina metadades» abans d’enviar-la a ningú.',
        en: 'This file keeps GPS coordinates: strip metadata before sharing any photo privately.'
      }[lang]);
    }
    if (faceCount && faceCount > 0) {
      findings.push({
        es: 'Hay un rostro identificable: recuerda que cualquier foto enviada puede guardarse o editarse con IA sin tu permiso.',
        ca: 'Hi ha un rostre identificable: recorda que qualsevol foto enviada es pot desar o editar amb IA sense el teu permís.',
        en: 'An identifiable face is present: any shared photo can be saved or AI-altered without your consent.'
      }[lang]);
    }
    if (!findings.length) return null;
    return {
      level: hasGps ? 'danger' : 'caution',
      findings,
      advice: {
        es: 'Nunca compartas imágenes comprometidas bajo presión; si ya circulan, usa StopNCII.org o el Canal Prioritario AEPD.',
        ca: 'No comparteixis mai imatges compromeses sota pressió; si ja circulen, fes servir StopNCII.org o el Canal Prioritari AEPD.',
        en: 'Never share sensitive images under pressure; if shared without consent, use StopNCII.org or Take It Down.'
      }[lang]
    };
  },
  sources: [
    {
      label: {
        es: 'AEPD · Canal Prioritario de retirada urgente ↗',
        ca: 'AEPD · Canal Prioritari de retirada urgent ↗',
        en: 'AEPD · Priority urgent takedown channel ↗'
      },
      url: 'https://www.aepd.es/canalprioritario'
    },
    {
      label: {
        es: 'StopNCII.org · Bloqueo local por huella hash (sin subir la foto) ↗',
        ca: 'StopNCII.org · Bloqueig local per empremta hash (sense pujar la foto) ↗',
        en: 'StopNCII.org · Local hash-based takedown support ↗'
      },
      url: 'https://stopncii.org/'
    }
  ],
  kidsMode: {
    intro: { es: 'Nadie tiene derecho a presionarte por fotos ni a amenazarte. Aprende a pedir ayuda rápida y sin miedo.', ca: 'Ningú té dret a pressionar-te per fotos ni a amenaçar-te. Aprèn a demanar ajuda ràpida i sense por.', en: 'Nobody has the right to pressure you for photos or threaten you. Learn how to get help safely.' },
    welcomeTitle: { es: 'Si alguien te amenaza, pide ayuda ya', ca: 'Si algú t’amenaça, demana ajuda ja', en: 'If anyone threatens you, ask for help right away' },
    welcomeText: { es: 'Nunca cedas a amenazas ni envíes más fotos para que alguien se calle. Hay adultos y herramientas que pueden ayudarte de verdad.', ca: 'No cedeixis mai a amenaces ni enviïs més fotos perquè algú calli. Hi ha adults i eines que et poden ajudar de veritat.', en: 'Never give in to threats or send more photos to make someone stop. Trusted adults and real tools can help.' },
    cards: [
      { title: { es: 'Tu cuerpo es privado', ca: 'El teu cos és privat', en: 'Your body is private' }, text: { es: 'No envíes fotos íntimas aunque alguien diga que es una prueba de amistad o amor.', ca: 'No enviïs fotos íntimes encara que algú digui que és una prova d’amistat o amor.', en: 'Never send private body photos even if someone calls it a test of friendship.' } },
      { title: { es: 'Nunca cedas al chantaje', ca: 'Mai cedeixis al xantatge', en: 'Never give in to blackmail' }, text: { es: 'Si alguien te amenaza con enseñar una foto, no le des dinero ni más fotos: bloquea y avisa a un adulto.', ca: 'Si algú t’amenaça d’ensenyar una foto, no li donis diners ni més fotos: bloqueja i avisa un adult.', en: 'If someone threatens to share a photo, do not pay or send more: block and tell an adult.' } },
      { title: { es: 'Cero culpa', ca: 'Zero culpa', en: 'Zero blame' }, text: { es: 'Quien amenaza o difunde fotos es el único culpable. Pide ayuda sin vergüenza.', ca: 'Qui amenaça o difon fotos és l’únic culpable. Demana ajuda sense vergonya.', en: 'The person threatening or sharing is the only one at fault. Ask for help without shame.' } }
    ],
    quiz: [
      {
        text: { es: 'Alguien te dice «si no me mandas otra foto, enseñaré las anteriores». ¿Qué debes hacer?', ca: 'Algú et diu «si no m’envies una altra foto, ensenyaré les anteriors». Què has de fer?', en: 'Someone says “send another photo or I will show the old ones”. What should you do?' },
        answers: { es: ['Mandarle otra foto para que pare', 'No enviar nada, guardar capturas y contárselo a una persona adulta ya', 'Borrar toda la conversación sin decir nada'], ca: ['Enviar-li una altra foto perquè pari', 'No enviar res, desar captures i explicar-ho a una persona adulta ja', 'Esborrar tota la conversa sense dir res'], en: ['Send another photo so they stop', 'Send nothing, save screenshots, and tell a trusted adult immediately', 'Delete everything and stay quiet'] },
        scores: [2, 0, 1]
      },
      {
        text: { es: '¿Pueden ayudarte a borrar de internet fotos de menores publicadas sin permiso?', ca: 'Et poden ajudar a esborrar d’internet fotos de menors publicades sense permís?', en: 'Can adults and safety services help remove photos of minors posted without permission?' },
        answers: { es: ['Sí, hay canales oficiales rápidos como el Canal Prioritario y Take It Down', 'No, es imposible', 'Solo pagando dinero al chantajista'], ca: ['Sí, hi ha canals oficials ràpids com el Canal Prioritari i Take It Down', 'No, és impossible', 'Només pagant diners al xantatgista'], en: ['Yes, official rapid takedown channels exist like Take It Down', 'No, impossible', 'Only by paying the blackmailer'] },
        scores: [0, 2, 2]
      },
      {
        text: { es: 'Si alguien hace un montaje falso con tu cara usando IA para reírse o amenazarte, ¿puedes pedir ayuda?', ca: 'Si algú fa un muntatge fals amb la teva cara fent servir IA per riure o amenaçar-te, pots demanar ajuda?', en: 'If someone makes a fake AI image with your face to mock or threaten you, can you get help?' },
        answers: { es: ['Sí, sigue siendo una agresión y los adultos pueden ayudarte a denunciarlo', 'No, porque es de mentira', 'Mejor callarse'], ca: ['Sí, continua sent una agressió i els adults et poden ajudar a denunciar-ho', 'No, perquè és de mentida', 'Millor callar'], en: ['Yes, it is still abuse and adults can help report and remove it', 'No, because it is fake', 'Better stay silent'] },
        scores: [0, 2, 2]
      }
    ],
    reminder: { es: 'Si alguien te chantajea, no estás solo: acude a tu familia, profe o llama al 017 / 112. No es culpa tuya.', ca: 'Si algú et fa xantatge, no estàs sol: acudeix a la teva família, profe o truca al 017 / 112. No és culpa teva.', en: 'If someone blackmails you, you are not alone: tell your family, teacher, or safety helpline. It is not your fault.' }
  }
};
