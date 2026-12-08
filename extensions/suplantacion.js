// Extensión opcional: Phishing, Suplantación de Identidad e Ingeniería Social.
export default {
  id: 'suplantacion',
  symbol: '⌘',
  accentDark: '#69d9ff',
  accentLight: '#0c6b93',
  theme: {
    statusTag: {
      es: 'EXT · PHISHING',
      ca: 'EXT · PHISHING',
      en: 'EXT · PHISHING'
    },
    brandSub: {
      es: '// extensión: Phishing & Suplantación',
      ca: '// extensió: Phishing i Suplantació',
      en: '// extension: Phishing & Spoofing'
    },
    eyebrow: {
      es: '[ extensión activa · defensa frente a phishing y suplantación ]',
      ca: '[ extensió activa · defensa davant phishing i suplantació ]',
      en: '[ active extension · phishing & impersonation defense ]'
    },
    heroTitle: {
      es: 'Urgencia y enlaces:<br><span>verifica antes de clicar.</span>',
      ca: 'Urgència i enllaços:<br><span>verifica abans de clicar.</span>',
      en: 'Urgency and links:<br><span>verify before you click.</span>'
    },
    heroDesc: {
      es: 'Lo que compartes en abierto alimenta estafas personalizadas. Inspecciona enlaces sospechosos localmente y detecta trucos de suplantación sin hacer peticiones externas.',
      ca: 'El que comparteixes en obert alimenta estafes personalitzades. Inspecciona enllaços sospitosos localment i detecta trucs de suplantació sense peticions externes.',
      en: 'Public oversharing fuels targeted scams. Inspect suspicious URLs locally without sending requests and spot impersonation tricks.'
    },
    heroAction: {
      es: 'Abrir inspector local de enlaces →',
      ca: 'Obrir inspector local d’enllaços →',
      en: 'Open local URL inspector →'
    },
    consoleTag: {
      es: 'MODO ANTIPHISHING',
      ca: 'MODE ANTIPHISHING',
      en: 'ANTIPHISHING MODE'
    },
    consoleTip: {
      es: '> comprueba el dominio real antes de la primera «/» y nunca compartas códigos 2FA',
      ca: '> comprova el domini real abans de la primera «/» i no comparteixis codis 2FA',
      en: '> check the real domain before the first “/” and never share 2FA codes'
    }
  },
  meta: {
    name: {
      es: 'Phishing y Suplantación',
      ca: 'Phishing i Suplantació',
      en: 'Phishing & Spoofing'
    },
    tag: {
      es: 'Ingeniería social',
      ca: 'Enginyeria social',
      en: 'Social engineering'
    },
    shortDesc: {
      es: 'Cómo los datos públicos alimentan estafas, con inspector local de URLs sospechosas (sin red) y detector de señales en mensajes.',
      ca: 'Com les dades públiques alimenten estafes, amb inspector local d’URLs sospitoses (sense xarxa) i detector de senyals en missatges.',
      en: 'How oversharing fuels targeted scams, featuring an offline local URL structure inspector and message red-flag tips.'
    }
  },
  section: {
    badge: {
      es: 'EXT // PHISHING',
      ca: 'EXT // PHISHING',
      en: 'EXT // PHISHING'
    },
    title: {
      es: 'Phishing, enlaces trampa y suplantación de identidad',
      ca: 'Phishing, enllaços trampa i suplantació d’identitat',
      en: 'Phishing, deceptive links, and identity spoofing'
    },
    subtitle: {
      es: 'Los atacantes usan prisa artificial y datos que dejaste visibles para parecer legítimos.',
      ca: 'Els atacants fan servir pressa artificial i dades que vas deixar visibles per semblar legítims.',
      en: 'Attackers combine artificial urgency with your public details to look trustworthy.'
    },
    paragraphs: {
      es: [
        'El phishing y el smishing (por SMS) imitan bancos, empresas de paquetería, redes sociales o conocidos para que introduzcas contraseñas o códigos de un solo uso en páginas falsas.',
        'El oversharing facilita el «spear phishing»: si conocen tu ciudad, cumpleaños, banco o colegio por publicaciones previas, el mensaje falso resulta mucho más creíble.'
      ],
      ca: [
        'El phishing i l’smishing (per SMS) imiten bancs, empreses de paqueteria, xarxes socials o coneguts perquè introdueixis contrasenyes o codis d’un sol ús en pàgines falses.',
        'L’oversharing facilita l’«spear phishing»: si saben la teva ciutat, aniversari, banc o escola per publicacions prèvies, el missatge fals sembla molt més creïble.'
      ],
      en: [
        'Phishing and smishing (via SMS) impersonate banks, parcel couriers, social networks, or friends to trick you into entering passwords or one-time codes on fake pages.',
        'Oversharing enables spear phishing: when scammers know your city, birthday, school, or bank from public posts, their lure looks far more convincing.'
      ]
    },
    cards: [
      {
        title: { es: 'URGENCIA ARTIFICIAL', ca: 'URGÈNCIA ARTIFICIAL', en: 'FAKE URGENCY' },
        desc: {
          es: '«Tu cuenta se cerrará en 2 horas» o «paquete retenido»: buscan que actúes rápido sin comprobar el remitente.',
          ca: '«El teu compte es tancarà en 2 hores» o «paquet retingut»: busquen que actuïs de pressa sense comprovar el remitent.',
          en: '“Account suspended in 2 hours” or “parcel held”: designed to make you react before checking the sender.'
        },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de reloj de urgencia"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><circle cx="140" cy="54" r="24" fill="var(--surface-color)" stroke="var(--amber)" stroke-width="2.5"/><path d="M140 40v14l10 6" fill="none" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></svg>'
      },
      {
        title: { es: 'DOMINIOS PARECIDOS', ca: 'DOMINIS SEMBLANTS', en: 'LOOKALIKE DOMAINS' },
        desc: {
          es: 'Cambiar una letra (rn por m, 0 por o) o esconder el dominio real tras subdominios largos es un truco clásico.',
          ca: 'Canviar una lletra (rn per m, 0 per o) o amagar el domini real darrere subdominis llargs és un truc clàssic.',
          en: 'Swapping letters (rn for m, 0 for o) or hiding a real domain behind long subdomains is a classic trick.'
        },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de barra de direcciones sospechosa"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><rect x="40" y="38" width="200" height="32" rx="6" fill="var(--surface-color)" stroke="var(--mint)" stroke-width="2"/><path d="M56 54h64" stroke="var(--muted)" stroke-width="3" stroke-linecap="round"/><path d="M132 54h84" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/></svg>'
      },
      {
        title: { es: 'TU MEJOR COMPROBACIÓN', ca: 'LA TEVA MILLOR COMPROVACIÓ', en: 'BEST HABIT' },
        desc: {
          es: 'No entres desde el enlace del mensaje: abre la app oficial o escribe tú la web conocida en el navegador.',
          ca: 'No entris des de l’enllaç del missatge: obre l’app oficial o escriu tu el web conegut al navegador.',
          en: 'Never log in from a message link—open the official app or type the trusted address yourself.'
        },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de verificación directa"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><rect x="46" y="34" width="70" height="40" rx="5" fill="var(--surface-color)" stroke="var(--red)" stroke-dasharray="4 3"/><path d="M126 54h28" stroke="var(--muted)" stroke-width="2"/><rect x="164" y="34" width="70" height="40" rx="5" fill="var(--surface-color)" stroke="var(--green)" stroke-width="2"/><path d="m190 55 7 7 13-14" fill="none" stroke="var(--green)" stroke-width="2.5" stroke-linecap="round"/></svg>'
      }
    ],
    caseStudy: {
      tag: {
        es: 'Observación de ciberseguridad · INCIBE / OSI',
        ca: 'Observació de ciberseguretat · INCIBE / OSI',
        en: 'Cybersecurity advisory · INCIBE / OSI'
      },
      title: {
        es: 'La suplantación también ocurre en cuentas de conocidos robadas',
        ca: 'La suplantació també passa en comptes de coneguts robats',
        en: 'Impersonation also happens through hijacked friend accounts'
      },
      body: {
        es: 'Cuando alguien cae en un enlace falso y entrega su contraseña o código de verificación, los atacantes suelen usar esa cuenta para pedir dinero por Bizum o enviar el mismo enlace trampa a todos sus contactos.',
        ca: 'Quan algú cau en un enllaç fals i lliura la contrasenya o el codi de verificació, els atacants solen fer servir aquest compte per demanar diners o enviar el mateix enllaç trampa a tots els contactes.',
        en: 'Once an account is hijacked via a fake login page, scammers often message the victim’s friends asking for urgent transfers or forwarding the same phishing link.'
      },
      linkText: {
        es: 'INCIBE · Consejos frente a phishing y suplantación ↗',
        ca: 'INCIBE · Consells contra phishing i suplantació ↗',
        en: 'INCIBE · Phishing & impersonation tips ↗'
      },
      linkUrl: 'https://www.incibe.es/ciudadania/tematicas/ingenieria-social'
    },
    note: {
      label: { es: 'Dato clave:', ca: 'Dada clau:', en: 'Key rule:' },
      text: {
        es: 'Ningún banco, mensajería ni soporte técnico legítimo te pedirá por teléfono o chat el código SMS/2FA ni tu contraseña completa.',
        ca: 'Cap banc, missatgeria ni suport tècnic legítim et demanarà per telèfon o xat el codi SMS/2FA ni la teva contrasenya completa.',
        en: 'No legitimate bank, courier, or support team will ask for your full password or SMS/2FA code over chat or phone.'
      }
    }
  },
  toolTitle: {
    es: '$ url.inspector // Analizador local de estructura de enlaces (sin red)',
    ca: '$ url.inspector // Analitzador local d’estructura d’enllaços (sense xarxa)',
    en: '$ url.inspector // Offline local URL structure analyzer'
  },
  toolDesc: {
    es: 'Pega un enlace sospechoso (por ejemplo https://soporte.ejemplo-seguro.com/login) para descomponerlo aquí mismo. No se visita ni se envía la URL.',
    ca: 'Enganxa un enllaç sospitós (per exemple https://suport.exemple-segur.com/login) per descompondre’l aquí mateix. No es visita ni s’envia la URL.',
    en: 'Paste a suspicious link (e.g. https://support.example-login.com/verify) to inspect its structure locally. No network request is made.'
  },
  renderTool(container, ctx) {
    const { lang, esc } = ctx;
    const copy = {
      es: {
        placeholder: 'https://login-seguro.ejemplo.com/verificar',
        button: '[ Inspeccionar localmente ]',
        demoBtn: '[ Probar ejemplo trampa ]',
        demoUrl: 'http://banco-seguro.verify-cuenta.xn--ejemplo-90a.com@198.51.100.22/acceso?urgente=1',
        empty: 'Introduce una URL para ver su protocolo, dominio real y posibles señales técnicas.',
        invalid: 'No parece una URL válida (prueba incluyendo http:// o https://).',
        protocol: 'Protocolo',
        host: 'Dominio / Host real',
        path: 'Ruta',
        flagsTitle: 'Señales detectadas en la estructura:',
        noFlags: 'No hay trucos estructurales evidentes en la sintaxis, pero comprueba igualmente si el dominio pertenece a la entidad oficial.',
        flags: {
          http: 'Usa HTTP sin cifrado (no HTTPS). No introduzcas contraseñas.',
          userinfo: 'Contiene «@» antes del destino real: todo lo anterior al «@» puede ser un señuelo visual.',
          ip: 'Apunta directamente a una dirección IP en lugar de un dominio oficial.',
          punycode: 'Contiene punycode («xn--»): podría usar caracteres parecidos de otro alfabeto (ataque homógrafo).',
          subdomains: 'Tiene muchos subdominios: recuerda que el dominio real está justo antes del .com/.es/etc.',
          keywords: 'Incluye palabras típicas de gancho (login, verify, urgente, cuenta, banco, premio).'
        }
      },
      ca: {
        placeholder: 'https://login-segur.exemple.com/verificar',
        button: '[ Inspeccionar localment ]',
        demoBtn: '[ Provar exemple trampa ]',
        demoUrl: 'http://banc-segur.verify-compte.xn--exemple-90a.com@198.51.100.22/acces?urgent=1',
        empty: 'Introdueix una URL per veure’n el protocol, el domini real i possibles senyals tècnics.',
        invalid: 'No sembla una URL vàlida (prova incloent-hi http:// o https://).',
        protocol: 'Protocol',
        host: 'Domini / Host real',
        path: 'Ruta',
        flagsTitle: 'Senyals detectats a l’estructura:',
        noFlags: 'No hi ha trucs estructurals evidents a la sintaxi, però comprova igualment si el domini pertany a l’entitat oficial.',
        flags: {
          http: 'Fa servir HTTP sense xifrat (no HTTPS). No hi introdueixis contrasenyes.',
          userinfo: 'Conté «@» abans del destí real: tot el que hi ha abans de l’«@» pot ser un esquer visual.',
          ip: 'Apunta directament a una adreça IP en lloc d’un domini oficial.',
          punycode: 'Conté punycode («xn--»): podria fer servir caràcters semblants d’un altre alfabet.',
          subdomains: 'Té molts subdominis: recorda que el domini real és just abans del .com/.cat/.es.',
          keywords: 'Inclou paraules típiques d’esquer (login, verify, urgent, compte, banc, premi).'
        }
      },
      en: {
        placeholder: 'https://secure-login.example.com/verify',
        button: '[ Inspect locally ]',
        demoBtn: '[ Load trap example ]',
        demoUrl: 'http://mybank-secure.verify-account.xn--example-90a.com@198.51.100.22/login?urgent=1',
        empty: 'Enter a URL to inspect its protocol, actual host, and structural red flags locally.',
        invalid: 'That does not look like a valid URL (try including http:// or https://).',
        protocol: 'Protocol',
        host: 'Actual Host / Domain',
        path: 'Path',
        flagsTitle: 'Structural signals found:',
        noFlags: 'No obvious syntax tricks found, though you should still verify the domain matches the official site.',
        flags: {
          http: 'Uses unencrypted HTTP instead of HTTPS. Never enter passwords.',
          userinfo: 'Contains “@” before the real destination—everything before “@” can be a visual decoy.',
          ip: 'Points directly to a raw IP address instead of a recognizable domain.',
          punycode: 'Contains punycode (“xn--”): may disguise lookalike characters from another script.',
          subdomains: 'Uses deep subdomains: remember the real domain sits right before the top-level suffix (.com, .org, etc.).',
          keywords: 'Contains common lure words (login, verify, urgent, account, bank, prize).'
        }
      }
    }[lang] || {};

    const form = document.createElement('form');
    form.className = 'ext-url-form';
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = copy.placeholder;
    input.autocomplete = 'off';
    input.spellcheck = false;

    const btnRow = document.createElement('div');
    btnRow.className = 'ext-url-actions';
    const inspectBtn = document.createElement('lumen-button');
    inspectBtn.className = 'btn';
    inspectBtn.setAttribute('variant', 'default');
    inspectBtn.textContent = copy.button;

    const demoBtn = document.createElement('lumen-button');
    demoBtn.className = 'btn alt';
    demoBtn.setAttribute('variant', 'secondary');
    demoBtn.textContent = copy.demoBtn;

    btnRow.append(inspectBtn, demoBtn);
    form.append(input, btnRow);

    const output = document.createElement('div');
    output.className = 'tracking-output';
    output.setAttribute('aria-live', 'polite');
    output.textContent = copy.empty;

    function inspect(rawValue) {
      const trimmed = rawValue.trim();
      if (!trimmed) {
        output.textContent = copy.empty;
        return;
      }
      const normalized = /^[a-z]+:\/\//i.test(trimmed) ? trimmed : 'https://' + trimmed;
      let parsed;
      try {
        parsed = new URL(normalized);
      } catch {
        output.innerHTML = `<span class="caution">${esc(copy.invalid)}</span>`;
        return;
      }
      const flags = [];
      if (parsed.protocol === 'http:') flags.push(copy.flags.http);
      if (parsed.username || parsed.password || trimmed.includes('@')) flags.push(copy.flags.userinfo);
      if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(parsed.hostname) || parsed.hostname.startsWith('[')) flags.push(copy.flags.ip);
      if (parsed.hostname.includes('xn--')) flags.push(copy.flags.punycode);
      if (parsed.hostname.split('.').length >= 4) flags.push(copy.flags.subdomains);
      if (/\b(?:login|verify|verifica|urgent|urgente|cuenta|account|bank|banco|banc|premio|prize|soporte|support|seguro|secure)\b/i.test(trimmed)) {
        flags.push(copy.flags.keywords);
      }
      output.innerHTML = `
        <div class="meta-row"><b>${esc(copy.protocol)}</b><span>${esc(parsed.protocol.replace(':', ''))}</span></div>
        <div class="meta-row"><b>${esc(copy.host)}</b><span>${esc(parsed.hostname)}</span></div>
        <div class="meta-row"><b>${esc(copy.path)}</b><span>${esc(parsed.pathname + parsed.search)}</span></div>
        <div class="ext-url-flags">
          <strong class="${flags.length ? 'caution' : 'safe'}">${esc(copy.flagsTitle)}</strong>
          ${flags.length ? `<ul>${flags.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : `<p>${esc(copy.noFlags)}</p>`}
        </div>
      `;
    }

    form.addEventListener('submit', e => {
      e.preventDefault();
      inspect(input.value);
    });
    inspectBtn.addEventListener('click', e => {
      e.preventDefault();
      inspect(input.value);
    });
    demoBtn.addEventListener('click', () => {
      input.value = copy.demoUrl;
      inspect(copy.demoUrl);
    });

    container.append(form, output);
  },
  analyzeImage({ text, signals, lang }) {
    const findings = [];
    const hasQr = (signals || []).some(s => /qr|código|code/i.test(s));
    if (hasQr) {
      findings.push({
        es: 'Código QR o de barras detectado: los QR pueden ocultar enlaces de phishing («quishing») o entradas/billetes reutilizables.',
        ca: 'Codi QR o de barres detectat: els QR poden amagar enllaços de phishing («quishing») o entrades reutilitzables.',
        en: 'QR or barcode detected: QR codes can hide phishing links (“quishing”) or expose reusable tickets/passes.'
      }[lang]);
    }
    if (/(https?:\/\/|www\.|xn--|\b(?:contraseña|password|pin|otp|iban|cvv|tarjeta)\b)/i.test(text || '')) {
      findings.push({
        es: 'El texto legible incluye enlaces o palabras relacionadas con credenciales o datos bancarios.',
        ca: 'El text llegible inclou enllaços o paraules relacionades amb credencials o dades bancàries.',
        en: 'Readable text includes URLs or credential/banking keywords.'
      }[lang]);
    }
    if (!findings.length) return null;
    return {
      level: 'danger',
      findings,
      advice: {
        es: 'No publiques fotos de entradas, tarjetas ni capturas con códigos de verificación o enlaces privados.',
        ca: 'No publiquis fotos d’entrades, targetes ni captures amb codis de verificació o enllaços privats.',
        en: 'Do not post photos of tickets, cards, verification codes, or private links.'
      }[lang]
    };
  },
  sources: [
    {
      label: {
        es: 'INCIBE · Ingeniería social, phishing y smishing ↗',
        ca: 'INCIBE · Enginyeria social, phishing i smishing ↗',
        en: 'INCIBE · Social engineering, phishing & smishing ↗'
      },
      url: 'https://www.incibe.es/ciudadania/tematicas/ingenieria-social'
    },
    {
      label: {
        es: 'AEPD · Cómo protegerse frente a la suplantación de identidad ↗',
        ca: 'AEPD · Com protegir-se davant la suplantació d’identitat ↗',
        en: 'AEPD · Protecting against identity theft ↗'
      },
      url: 'https://www.aepd.es/areas-de-actuacion/internet-y-redes-sociales'
    }
  ],
  kidsMode: {
    intro: { es: 'Aprende a detectar enlaces falsos, mensajes con mucha prisa y cuentas que se hacen pasar por otros.', ca: 'Aprèn a detectar enllaços falsos, missatges amb molta pressa i comptes que es fan passar per altres.', en: 'Learn how to spot fake links, super-urgent messages, and pretend accounts.' },
    welcomeTitle: { es: 'Comprueba antes de pulsar', ca: 'Comprova abans de prémer', en: 'Check before you tap' },
    welcomeText: { es: 'Si un mensaje dice que te han regalado algo o que tu cuenta se cerrará ya mismo, ¡frena! Muchas veces es un disfraz para robar contraseñas.', ca: 'Si un missatge diu que t’han regalat alguna cosa o que el teu compte es tancarà ara mateix, frena! Sovint és una disfressa per robar contrasenyes.', en: 'If a message says you won a prize or your account is closing right now, pause! It is often a disguise to steal passwords.' },
    cards: [
      { title: { es: 'No des contraseñas', ca: 'No donis contrasenyes', en: 'Never share passwords' }, text: { es: 'Ni tus amigos ni el soporte técnico del juego necesitan tu contraseña ni tus códigos SMS.', ca: 'Ni els teus amics ni el suport tècnic del joc necessiten la teva contrasenya ni els codis SMS.', en: 'Neither friends nor real game support ever need your password or SMS codes.' } },
      { title: { es: 'Mira el enlace', ca: 'Mira l’enllaç', en: 'Look closely at links' }, text: { es: 'Los enlaces trampa cambian letras (como «g00gle») para parecer reales.', ca: 'Els enllaços trampa canvien lletres (com «g00gle») per semblar reals.', en: 'Trap links swap letters (like “g00gle”) to look real.' } },
      { title: { es: 'Pregunta si dudas', ca: 'Pregunta si dubtes', en: 'Ask if unsure' }, text: { es: 'Si un amigo te pide dinero o códigos por chat, confirma en persona si de verdad es él.', ca: 'Si un amic et demana diners o codis per xat, confirma en persona si de debò és ell.', en: 'If a friend asks for money or codes in chat, check in person that it is really them.' } }
    ],
    quiz: [
      {
        text: { es: 'Recibes un mensaje: «Tu cuenta se borrará en 10 minutos, entra aquí y pon tu contraseña». ¿Qué haces?', ca: 'Reps un missatge: «El teu compte s’esborrarà en 10 minuts, entra aquí i posa la contrasenya». Què fas?', en: 'A message says: “Account deleted in 10 mins, click here and enter your password”. What do you do?' },
        answers: { es: ['No pulso el enlace y aviso a un adulto', 'Entro rápido y la pongo', 'La reenvío a mis amigos'], ca: ['No premo l’enllaç i aviso un adult', 'Entro ràpid i la poso', 'La reenvio als meus amics'], en: ['Do not click and tell an adult', 'Click fast and type it', 'Forward to friends'] },
        scores: [0, 2, 2]
      },
      {
        text: { es: 'La cuenta de un amigo te pide por chat un código de 6 números que acaba de llegar a tu móvil. ¿Se lo das?', ca: 'El compte d’un amic et demana per xat un codi de 6 números que acaba d’arribar al teu mòbil. L’hi dones?', en: 'A friend’s account asks in chat for a 6-digit code that just arrived on your phone. Do you send it?' },
        answers: { es: ['Sí, es mi amigo', 'No, nunca se comparten códigos SMS; pueden haberle robado la cuenta', 'Solo la mitad del código'], ca: ['Sí, és el meu amic', 'No, mai es comparteixen codis SMS; li poden haver robat el compte', 'Només la meitat del codi'], en: ['Yes, it is my friend', 'No, never share SMS codes; their account may be hacked', 'Only half the code'] },
        scores: [2, 0, 2]
      },
      {
        text: { es: '¿Quién puede pedirte tu contraseña completa por internet?', ca: 'Qui et pot demanar la contrasenya completa per internet?', en: 'Who is allowed to ask for your full password online?' },
        answers: { es: ['Nadie', 'Los moderadores de juegos', 'Cualquier persona amable'], ca: ['Ningú', 'Els moderadors de jocs', 'Qualsevol persona amable'], en: ['Nobody', 'Game moderators', 'Any nice person'] },
        scores: [0, 2, 2]
      }
    ],
    reminder: { es: 'Si has puesto tu contraseña en una web rara, díselo rápido a una persona adulta para cambiarla.', ca: 'Si has posat la teva contrasenya en un web estrany, digues-ho ràpid a una persona adulta per canviar-la.', en: 'If you typed your password into a strange site, tell an adult right away so you can change it.' }
  }
};
