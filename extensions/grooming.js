// Extensión opcional: Online Grooming (engaño y captación de menores por personas adultas en la red).
export default {
  id: 'grooming',
  symbol: '🛡',
  accentDark: '#ff7d8a',
  accentLight: '#b92b40',
  theme: {
    statusTag: {
      es: 'EXT · GROOMING',
      ca: 'EXT · GROOMING',
      en: 'EXT · GROOMING'
    },
    brandSub: {
      es: '// extensión: Grooming',
      ca: '// extensió: Grooming',
      en: '// extension: Grooming'
    },
    eyebrow: {
      es: '[ extensión activa · prevención y detección del grooming ]',
      ca: '[ extensió activa · prevenció i detecció del grooming ]',
      en: '[ active extension · online grooming prevention ]'
    },
    heroTitle: {
      es: 'Secretos y presión:<br><span>detecta el grooming.</span>',
      ca: 'Secrets i pressió:<br><span>detecta el grooming.</span>',
      en: 'Secrets and pressure:<br><span>spot online grooming.</span>'
    },
    heroDesc: {
      es: 'El grooming empieza con falsa amistad, regalos o halagos y busca aislar y presionar. Aprende a identificar tácticas de manipulación y qué hacer sin culpa.',
      ca: 'El grooming comença amb falsa amistat, regals o afalacs i busca aïllar i pressionar. Aprèn a identificar tàctiques de manipulació i què fer sense culpa.',
      en: 'Grooming starts with fake friendship, gifts, or flattery to isolate and pressure minors. Learn to spot manipulation tactics and respond without blame.'
    },
    heroAction: {
      es: 'Entrenar detección en chats →',
      ca: 'Entrenar detecció en xats →',
      en: 'Try chat red-flag trainer →'
    },
    consoleTag: {
      es: 'MODO PROTECCIÓN',
      ca: 'MODE PROTECCIÓ',
      en: 'SHIELD MODE'
    },
    consoleTip: {
      es: '> ayuda confidencial en España: línea 017 de INCIBE o 112 en emergencias',
      ca: '> ajuda confidencial: línia 017 d’INCIBE o 112 en emergències',
      en: '> confidential help: INCIBE 017 (Spain), 112 in emergencies, or a trusted adult'
    }
  },
  meta: {
    name: {
      es: 'Grooming',
      ca: 'Grooming',
      en: 'Online Grooming'
    },
    tag: {
      es: 'Protección de menores',
      ca: 'Protecció de menors',
      en: 'Child safety'
    },
    shortDesc: {
      es: 'Identifica fases de captación en chats y juegos, con simulador interactivo de señales de alerta y canales de ayuda inmediata.',
      ca: 'Identifica fases de captació en xats i jocs, amb simulador interactiu de senyals d’alerta i canals d’ajuda immediata.',
      en: 'Learn the stages of online grooming in chats and games, with an interactive red-flag trainer and support resources.'
    }
  },
  section: {
    badge: {
      es: 'EXT // GROOMING',
      ca: 'EXT // GROOMING',
      en: 'EXT // GROOMING'
    },
    title: {
      es: 'Grooming: cuando un adulto finge confianza para manipular',
      ca: 'Grooming: quan un adult fingeix confiança per manipular',
      en: 'Online grooming: when an adult fakes trust to manipulate'
    },
    subtitle: {
      es: 'Reconocer las tácticas de aislamiento, soborno o secreto corta el engaño a tiempo.',
      ca: 'Reconèixer les tàctiques d’aïllament, suborn o secret talla l’engany a temps.',
      en: 'Spotting isolation, bribery, and secrecy tactics early stops manipulation.'
    },
    paragraphs: {
      es: [
        'El grooming es el proceso mediante el cual una persona adulta se gana la confianza de un menor en videojuegos, redes sociales o chats —a veces fingiendo tener su misma edad— con el objetivo de obtener imágenes íntimas, datos personales o un encuentro físico.',
        'Suele seguir un patrón gradual: primero busca afinidad y halagos («eres muy maduro/a»), después pide llevar la charla en privado y guardar secretos, más tarde ofrece regalos o recargas, y finalmente usa la presión o el chantaje.'
      ],
      ca: [
        'El grooming és el procés pel qual una persona adulta es guanya la confiança d’un menor en videojocs, xarxes socials o xats —de vegades fingint tenir la mateixa edat— per obtenir imatges íntimes, dades personals o una trobada física.',
        'Acostuma a seguir un patró gradual: primer busca afinitat i afalacs («ets molt madur/a»), després demana portar la conversa en privat i guardar secrets, més endavant ofereix regals o recàrregues, i finalment fa servir la pressió o el xantatge.'
      ],
      en: [
        'Online grooming is the process where an adult builds trust with a minor in games, social apps, or chats—often pretending to be a peer—to obtain intimate images, personal data, or an in-person meeting.',
        'It usually follows gradual stages: flattery and fake shared interests, moving to private chats and secrecy, offering gifts or game currency, and eventually escalating to guilt, threats, or blackmail.'
      ]
    },
    cards: [
      {
        title: { es: 'PERFILES FALSOS Y REGALOS', ca: 'PERFILS FALSOS I REGALS', en: 'FAKE PROFILES & GIFTS' },
        desc: {
          es: 'Monedas de juego, tarjetas regalo o atención constante se usan para crear deuda emocional y pedir algo a cambio.',
          ca: 'Monedes de joc, targetes regal o atenció constant s’utilitzen per crear deute emocional i demanar alguna cosa a canvi.',
          en: 'In-game currency, gift cards, or excessive praise are used to build obligation and demand favors back.'
        },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de chat con oferta sospechosa"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><rect x="44" y="28" width="122" height="24" rx="8" fill="var(--surface-color)" stroke="var(--mint)"/><rect x="114" y="58" width="122" height="24" rx="8" fill="var(--surface-color)" stroke="var(--red)"/><circle cx="62" cy="40" r="4" fill="var(--mint)"/><path d="M74 40h72M130 70h86" stroke="var(--muted)" stroke-width="3" stroke-linecap="round"/></svg>'
      },
      {
        title: { es: 'AISLAMIENTO Y SECRETO', ca: 'AÏLLAMENT I SECRET', en: 'ISOLATION & SECRECY' },
        desc: {
          es: 'Frases como «no se lo digas a tu familia, no te entenderían» buscan cortar tu red de apoyo.',
          ca: 'Frases com «no ho diguis a la teva família, no t’entendrien» busquen tallar la teva xarxa de suport.',
          en: 'Lines like “don’t tell your parents, they wouldn’t understand” are designed to cut off your support network.'
        },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de alerta de secreto"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><circle cx="140" cy="54" r="24" fill="var(--surface-color)" stroke="var(--amber)" stroke-width="2.5"/><path d="M140 42v14" stroke="var(--amber)" stroke-width="3" stroke-linecap="round"/><circle cx="140" cy="65" r="2.2" fill="var(--amber)"/><path d="M54 54h44M182 54h44" stroke="var(--line-soft)" stroke-dasharray="4 4" stroke-width="2"/></svg>'
      },
      {
        title: { es: 'CERO CULPA, GUARDA PRUEBAS', ca: 'ZERO CULPA, DESA PROVES', en: 'NO BLAME, SAVE EVIDENCE' },
        desc: {
          es: 'Si alguien presiona o chantajea, no borres los mensajes: haz capturas, bloquea y cuéntaselo a una persona adulta o llama al 017.',
          ca: 'Si algú pressiona o fa xantatge, no esborris els missatges: fes captures, bloqueja i explica-ho a una persona adulta o truca al 017.',
          en: 'If someone pressures or blackmails you, do not delete the chat: take screenshots, block, and tell a trusted adult or helpline.'
        },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de escudo protector"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><path d="M140 24 176 38v19c0 19-15 31-36 37-21-6-36-18-36-37V38z" fill="var(--surface-color)" stroke="var(--mint)" stroke-width="2.5"/><path d="m126 56 10 10 19-20" fill="none" stroke="var(--green)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      }
    ],
    caseStudy: {
      tag: {
        es: 'Prevención oficial · INCIBE & Save the Children',
        ca: 'Prevenció oficial · INCIBE & Save the Children',
        en: 'Official prevention · INCIBE & Save the Children'
      },
      title: {
        es: 'El salto de un juego público a un chat privado suele ser el primer giro',
        ca: 'El salt d’un joc públic a un xat privat acostuma a ser el primer gir',
        en: 'Moving from a public game to a private chat is a classic turning point'
      },
      body: {
        es: 'Los informes de ayuda a menores destacan que los agresores suelen iniciar contacto en plataformas de juegos o redes abiertas con regalos o halagos, y rápidamente proponen pasar a una app de mensajería privada donde nadie modera la conversación.',
        ca: 'Els informes d’ajuda a menors destaquen que els agressors solen iniciar el contacte en plataformes de jocs o xarxes obertes amb regals o afalacs, i ràpidament proposen passar a una app de missatgeria privada on ningú modera la conversa.',
        en: 'Child safety reports consistently note that perpetrators often start in open games or social spaces with gifts or compliments, then quickly push to switch to an unmoderated private messaging app.'
      },
      linkText: {
        es: 'Guía de INCIBE sobre grooming y línea 017 ↗',
        ca: 'Guia d’INCIBE sobre grooming i línia 017 ↗',
        en: 'INCIBE guide on grooming & 017 helpline ↗'
      },
      linkUrl: 'https://www.incibe.es/menores/tematicas/grooming'
    },
    note: {
      label: { es: 'Recuerda siempre:', ca: 'Recorda sempre:', en: 'Always remember:' },
      text: {
        es: 'Quien engaña, presiona o chantajea comete un delito. La persona menor nunca tiene la culpa, aunque haya enviado una foto o haya respondido antes.',
        ca: 'Qui enganya, pressiona o fa xantatge comet un delicte. La persona menor no en té mai la culpa, encara que hagi enviat una foto o hagi respost abans.',
        en: 'The person deceiving, pressuring, or blackmailing is committing an offense. A minor is never at fault, even if they replied or sent a picture earlier.'
      }
    }
  },
  toolTitle: {
    es: '$ grooming.detector // Entrenador de señales de alerta en chats',
    ca: '$ grooming.detector // Entrenador de senyals d’alerta en xats',
    en: '$ grooming.detector // Chat red-flag trainer'
  },
  toolDesc: {
    es: 'Lee cada mensaje ficticio y elige qué táctica de manipulación aparece. No se guarda ningún dato.',
    ca: 'Llegeix cada missatge fictici i tria quina tàctica de manipulació hi apareix. No es desa cap dada.',
    en: 'Read each fictional message and identify the manipulation tactic being used. Nothing is stored.'
  },
  renderTool(container, ctx) {
    const { lang, esc } = ctx;
    const copy = {
      es: {
        scenarios: [
          {
            msg: '«Eres mucho más maduro/a que la gente de tu clase. Por favor, no le digas a tus padres que hablamos por aquí, no lo entenderían.»',
            options: ['Falsa madurez y aislamiento (secreto)', 'Conversación normal entre amistades', 'Soporte técnico del juego'],
            correct: 0,
            explain: 'Pedir guardar un secreto frente a la familia mientras te halaga es una señal clara de aislamiento.'
          },
          {
            msg: '«Si pasas a Telegram y me mandas una foto tuya ahora mismo, te recargo monedas del juego hoy mismo.»',
            options: ['Premio oficial del juego', 'Soborno y salto a chat privado', 'Error de conexión'],
            correct: 1,
            explain: 'Ofrecer regalos o moneda virtual a cambio de fotos o pasar a una app privada es una táctica habitual de captación.'
          },
          {
            msg: '«Si no me envías otra imagen, voy a enseñar las capturas anteriores a todos tus contactos del instituto.»',
            options: ['Broma sin importancia', 'Chantaje / sextorsión: pide ayuda ya', 'Recordatorio de privacidad'],
            correct: 2,
            correctIdx: 1,
            explain: 'Nunca cedas al chantaje: enviar más cosas no lo detiene. Guarda capturas como prueba, bloquea y pide ayuda a un adulto o al 017.'
          }
        ],
        next: 'Siguiente mensaje →',
        reset: 'Volver a entrenar',
        scoreLabel: 'Aciertos'
      },
      ca: {
        scenarios: [
          {
            msg: '«Ets molt més madur/a que la gent de la teva classe. Si us plau, no diguis als teus pares que parlem per aquí, no ho entendrien.»',
            options: ['Falsa maduresa i aïllament (secret)', 'Conversa normal d’amistat', 'Suport tècnic del joc'],
            correct: 0,
            explain: 'Demanar guardar un secret davant la família mentre t’afalaga és un senyal clar d’aïllament.'
          },
          {
            msg: '«Si passes a Telegram i m’envies una foto teva ara mateix, et recarrego monedes del joc avui mateix.»',
            options: ['Premi oficial del joc', 'Suborn i salt a xat privat', 'Error de connexió'],
            correct: 1,
            explain: 'Oferir regals o moneda virtual a canvi de fotos o passar a una app privada és una tàctica habitual de captació.'
          },
          {
            msg: '«Si no m’envies una altra imatge, ensenyaré les captures anteriors a tots els teus contactes de l’institut.»',
            options: ['Broma sense importància', 'Xantatge / sextorsió: demana ajuda ja', 'Recordatori de privacitat'],
            correct: 1,
            explain: 'No cedeixis mai al xantatge: enviar més coses no l’atura. Desa captures com a prova, bloqueja i demana ajuda a un adult o al 017.'
          }
        ],
        next: 'Següent missatge →',
        reset: 'Tornar a entrenar',
        scoreLabel: 'Encerts'
      },
      en: {
        scenarios: [
          {
            msg: '“You are way more mature than kids your age. Please don’t tell your parents we talk here—they wouldn’t get it.”',
            options: ['Fake flattery and isolation (secrecy)', 'Normal friend chat', 'Game support message'],
            correct: 0,
            explain: 'Asking you to keep secrets from family while flattering your maturity is a classic isolation red flag.'
          },
          {
            msg: '“Switch to a private app and send me a picture right now, and I’ll gift you game currency today.”',
            options: ['Official game reward', 'Bribery and moving to private chat', 'Network glitch'],
            correct: 1,
            explain: 'Trading gifts or game currency for photos or moving off-platform is a common grooming tactic.'
          },
          {
            msg: '“If you don’t send another picture, I will send the earlier screenshots to everyone at your school.”',
            options: ['Harmless joke', 'Blackmail / extortion: get help now', 'Privacy tip'],
            correct: 1,
            explain: 'Never give in to blackmail—sending more will not stop it. Save screenshots, block, and tell a trusted adult or helpline.'
          }
        ],
        next: 'Next message →',
        reset: 'Practice again',
        scoreLabel: 'Score'
      }
    }[lang] || {};

    // Ensure normalized correctIdx if specified
    copy.scenarios.forEach(s => {
      if (typeof s.correctIdx === 'number') s.correct = s.correctIdx;
    });

    let index = 0;
    let hits = 0;
    let answered = false;

    const wrap = document.createElement('div');
    wrap.className = 'ext-chat-sim';

    function render() {
      const sc = copy.scenarios[index];
      wrap.innerHTML = '';
      const header = document.createElement('div');
      header.className = 'ext-sim-top';
      header.innerHTML = `<span class="chip">${index + 1} / ${copy.scenarios.length}</span><span class="chip ok">${esc(copy.scoreLabel)}: ${hits}</span>`;

      const bubble = document.createElement('blockquote');
      bubble.className = 'ext-chat-bubble';
      bubble.textContent = sc.msg;

      const optionsDiv = document.createElement('div');
      optionsDiv.className = 'ext-sim-options';

      const feedback = document.createElement('div');
      feedback.className = 'ext-sim-feedback';
      feedback.hidden = true;

      const nextBtn = document.createElement('lumen-button');
      nextBtn.className = 'btn';
      nextBtn.setAttribute('variant', 'default');
      nextBtn.textContent = index < copy.scenarios.length - 1 ? copy.next : copy.reset;
      nextBtn.hidden = true;
      nextBtn.addEventListener('click', () => {
        if (index < copy.scenarios.length - 1) {
          index++;
          answered = false;
          render();
        } else {
          index = 0;
          hits = 0;
          answered = false;
          render();
        }
      });

      sc.options.forEach((opt, optIdx) => {
        const btn = document.createElement('lumen-button');
        btn.className = 'quiz-choice';
        btn.setAttribute('variant', 'secondary');
        btn.textContent = opt;
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const isRight = optIdx === sc.correct;
          if (isRight) hits++;
          optionsDiv.querySelectorAll('.quiz-choice').forEach((b, i) => {
            b.classList.toggle('selected-answer', i === sc.correct);
            if (i === optIdx && !isRight) b.classList.add('is-wrong');
          });
          feedback.hidden = false;
          feedback.className = 'ext-sim-feedback ' + (isRight ? 'is-ok' : 'is-warn');
          feedback.textContent = sc.explain;
          nextBtn.hidden = false;
        });
        optionsDiv.append(btn);
      });

      wrap.append(header, bubble, optionsDiv, feedback, nextBtn);
    }

    container.append(wrap);
    render();
  },
  analyzeImage({ text, faceCount, labels, lang }) {
    const findings = [];
    if (faceCount && faceCount > 0) {
      findings.push({
        es: 'La imagen muestra un rostro: recuerda que nunca debes enviar fotos tuyas si alguien te presiona o pide mantenerlo en secreto.',
        ca: 'La imatge mostra un rostre: recorda que no has d’enviar mai fotos teves si algú et pressiona o et demana mantenir-ho en secret.',
        en: 'A face is visible: never send photos of yourself if anyone pressures you or asks you to keep it secret.'
      }[lang]);
    }
    if (labels && ['cell phone', 'laptop', 'computer', 'monitor'].some(k => labels.has(k))) {
      findings.push({
        es: 'Se detecta una pantalla o teléfono: si es una captura para pedir ayuda, conserva la original como prueba; si es para compartir en abierto, oculta datos privados.',
        ca: 'Es detecta una pantalla o telèfon: si és una captura per demanar ajuda, conserva l’original com a prova; si és per compartir en obert, amaga dades privades.',
        en: 'A phone or screen was detected: if saving evidence to ask for help, keep the original; if posting publicly, hide private details.'
      }[lang]);
    }
    if (/\b(?:telegram|whatsapp|snapchat|discord|secreto|secret|regalo|gift|foto|photo)\b/i.test(text || '')) {
      findings.push({
        es: 'El texto menciona plataformas de chat o palabras de intercambio/secreto.',
        ca: 'El text esmenta plataformes de xat o paraules d’intercanvi/secret.',
        en: 'Visible text mentions messaging apps or secrecy/exchange terms.'
      }[lang]);
    }
    if (!findings.length) return null;
    return {
      level: 'caution',
      findings,
      advice: {
        es: 'Si alguien intenta coaccionarte con imágenes, pide ayuda sin miedo (en España: INCIBE 017 o 112).',
        ca: 'Si algú intenta coaccionar-te amb imatges, demana ajuda sense por (INCIBE 017 o 112).',
        en: 'If anyone tries to coerce you with images, reach out to a trusted adult or child safety helpline immediately.'
      }[lang]
    };
  },
  sources: [
    {
      label: {
        es: 'INCIBE · Qué es el grooming y línea de ayuda 017 ↗',
        ca: 'INCIBE · Què és el grooming i línia d’ajuda 017 ↗',
        en: 'INCIBE · Online grooming & 017 helpline ↗'
      },
      url: 'https://www.incibe.es/menores/tematicas/grooming'
    },
    {
      label: {
        es: 'Internet Segura (Catalunya) · Consells contra el grooming ↗',
        ca: 'Internet Segura (Catalunya) · Consells contra el grooming ↗',
        en: 'Internet Segura · Grooming prevention resources ↗'
      },
      url: 'https://internetsegura.cat/'
    }
  ],
  kidsTip: {
    es: 'Extensión Grooming: ninguna persona adulta ni amistad real te pedirá que guardes secretos a tu familia o que envíes fotos a cambio de regalos.',
    ca: 'Extensió Grooming: cap persona adulta ni amistat real et demanarà que guardis secrets a la teva família o que enviïs fotos a canvi de regals.',
    en: 'Grooming extension: no real friend or trustworthy adult will ask you to hide chats from your family or trade photos for gifts.'
  },
  kidsMode: {
    intro: { es: 'Aprende a reconocer si alguien en un juego o chat intenta engañarte con regalos o secretos.', ca: 'Aprèn a reconèixer si algú en un joc o xat intenta enganyar-te amb regals o secrets.', en: 'Learn how to recognize if someone in a game or chat tries to trick you with gifts or secrets.' },
    welcomeTitle: { es: 'Los secretos incómodos se cuentan siempre', ca: 'Els secrets incòmodes s’expliquen sempre', en: 'Always tell a trusted adult about uncomfortable secrets' },
    welcomeText: { es: 'En internet nadie puede obligarte a enviar fotos ni a hablar en secreto. Si alguien te presiona, no es culpa tuya.', ca: 'A internet ningú et pot obligar a enviar fotos ni a parlar en secret. Si algú et pressiona, no és culpa teva.', en: 'Online, nobody can force you to send photos or keep chats secret. If someone pressures you, it is never your fault.' },
    cards: [
      { title: { es: 'Cuidado con regalos', ca: 'Compte amb els regals', en: 'Beware of free gifts' }, text: { es: 'Si un desconocido ofrece monedas o skins a cambio de fotos o pasar a otro chat, ¡di no y bloquea!', ca: 'Si un desconegut ofereix monedes o skins a canvi de fotos o passar a un altre xat, digues no i bloqueja!', en: 'If a stranger offers coins or skins for photos or moving to another chat, say no and block!' } },
      { title: { es: 'Sin secretos raros', ca: 'Sense secrets estranys', en: 'No weird secrets' }, text: { es: 'Desconfía de quien te diga «no se lo cuentes a tus padres».', ca: 'Desconfia de qui et digui «no ho expliquis als teus pares».', en: 'Never trust someone who says “don’t tell your parents”.' } },
      { title: { es: 'Pide ayuda ya', ca: 'Demana ajuda ja', en: 'Get help right away' }, text: { es: 'No borres los mensajes: enseña la pantalla a tu familia o profe.', ca: 'No esborris els missatges: ensenya la pantalla a la teva família o profe.', en: 'Do not delete the chat: show the screen to your family or teacher.' } }
    ],
    quiz: [
      {
        text: { es: 'En un juego, alguien que no conoces en persona te promete monedas si le pasas tu WhatsApp y una foto. ¿Qué haces?', ca: 'En un joc, algú que no coneixes en persona et promet monedes si li passes el teu WhatsApp i una foto. Què fas?', en: 'In a game, someone you do not know promises coins if you share your chat number and a photo. What do you do?' },
        answers: { es: ['Acepto por las monedas', 'Me niego, le bloqueo y aviso a un adulto', 'Le mando una foto falsa'], ca: ['Accepto per les monedes', 'Em nego, el bloquejo i aviso un adult', 'Li envio una foto falsa'], en: ['Accept for the coins', 'Refuse, block them, and tell an adult', 'Send a fake photo'] },
        scores: [2, 0, 1]
      },
      {
        text: { es: 'Una persona por chat te dice «eres muy especial, pero esto es nuestro secreto, no se lo digas a nadie». ¿Es buena señal?', ca: 'Una persona per xat et diu «ets molt especial, però això és el nostre secret, no ho diguis a ningú». És bon senyal?', en: 'Someone online says “you are special, keep this our secret, tell nobody”. Is that okay?' },
        answers: { es: ['No, es una señal de peligro: hay que contarlo a un adulto', 'Sí, es muy amable', 'Solo si me cae bien'], ca: ['No, és un senyal de perill: cal explicar-ho a un adult', 'Sí, és molt amable', 'Només si em cau bé'], en: ['No, it is a danger sign: tell a trusted adult', 'Yes, very kind', 'Only if they seem nice'] },
        scores: [0, 2, 2]
      },
      {
        text: { es: 'Si ya enviaste algo y ahora te amenazan para pedirte más cosas, ¿tienes tú la culpa?', ca: 'Si ja vas enviar alguna cosa i ara t’amenacen per demanar-te més coses, en tens tu la culpa?', en: 'If you already sent something and now they threaten you for more, is it your fault?' },
        answers: { es: ['No, nunca es tu culpa. Pide ayuda enseguida', 'Sí, por responder', 'Mejor enviar más para que paren'], ca: ['No, no és mai culpa teva. Demana ajuda de seguida', 'Sí, per respondre', 'Millor enviar-ne més perquè parin'], en: ['No, it is never your fault. Ask for help right away', 'Yes, for replying', 'Better send more so they stop'] },
        scores: [0, 2, 2]
      }
    ],
    reminder: { es: 'Pase lo que pase, no es culpa tuya. Cierra el chat, guarda pruebas y pide ayuda a una persona adulta de confianza o al 017.', ca: 'Passi el que passi, no és culpa teva. Tanca el xat, desa proves i demana ajuda a una persona adulta de confiança o al 017.', en: 'No matter what happened, it is not your fault. Close the chat, save screenshots, and tell a trusted adult.' }
  }
};
