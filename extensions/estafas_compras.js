// Extensión opcional: Estafas en compras online, compraventa de segunda mano y cripto.
export default {
  id: 'estafas_compras',
  symbol: '€',
  accentDark: '#6ee7d8',
  accentLight: '#0f766e',
  theme: {
    statusTag: { es: 'EXT · ESTAFAS ONLINE', ca: 'EXT · ESTAFES ONLINE', en: 'EXT · ONLINE SCAMS' },
    brandSub: { es: '// extensión: Estafas y Compraventa', ca: '// extensió: Estafes i Compravenda', en: '// extension: Shopping & Scam Defense' },
    eyebrow: { es: '[ extensión activa · compras seguras y prevención de fraudes ]', ca: '[ extensió activa · compres segures i prevenció de fraus ]', en: '[ active extension · safe shopping & fraud defense ]' },
    heroTitle: { es: 'Si te sacan del chat oficial,<br><span>desconfía del pago.</span>', ca: 'Si et treuen del xat oficial,<br><span>desconfia del pagament.</span>', en: 'If they move off-platform,<br><span>do not trust the payment.</span>' },
    heroDesc: { es: 'Tiendas falsas, bizum inverso y enlaces de envío clonados en apps de segunda mano buscan tu tarjeta. Aprende las señales clave.', ca: 'Botigues falses, bizum invers i enllaços d’enviament clonats en apps de segona mà busquen la teva targeta. Aprèn els senyals clau.', en: 'Fake stores, reverse payment tricks, and cloned courier links on resale apps target your card. Learn the key red flags.' },
    heroAction: { es: 'Comprobar operación sospechosa →', ca: 'Comprovar operació sospitosa →', en: 'Check suspicious deal →' },
    consoleTag: { es: 'MODO ANTIFRAUDE', ca: 'MODE ANTIFRAU', en: 'ANTI-FRAUD MODE' },
    consoleTip: { es: '> no pagues ni envíes nada fuera de la pasarela oficial de la plataforma', ca: '> no paguis ni enviïs res fora de la passarel·la oficial de la plataforma', en: '> never pay or share card details outside the official platform checkout' }
  },
  meta: {
    name: { es: 'Estafas en Compras y Apps', ca: 'Estafes en Compres i Apps', en: 'Shopping & Resale Scams' },
    tag: { es: 'Fraude económico', ca: 'Frau econòmic', en: 'Financial fraud' },
    category: 'fraud',
    shortDesc: {
      es: 'Señales de tiendas falsas, fraudes en compraventa (Wallapop/Vinted), bizum inverso y falsas promesas de dinero fácil.',
      ca: 'Senyals de botigues falses, fraus en compravenda, bizum invers i falses promeses de diners fàcils.',
      en: 'Red flags in fake online shops, resale app payment links, reverse payment tricks, and easy-money scams.'
    }
  },
  section: {
    badge: { es: 'EXT // ESTAFAS ONLINE', ca: 'EXT // ESTAFES ONLINE', en: 'EXT // ONLINE SCAMS' },
    title: { es: 'Estafas en tiendas falsas, segunda mano y dinero fácil', ca: 'Estafes en botigues falses, segona mà i diners fàcils', en: 'Fake shops, resale scams, and easy-money traps' },
    subtitle: { es: 'Precios imposibles, prisas por WhatsApp y enlaces externos para «cobrar» son las trampas más frecuentes.', ca: 'Preus impossibles, presses per WhatsApp i enllaços externs per «cobrar» són les trampes més freqüents.', en: 'Too-good-to-be-true prices, rushing to WhatsApp, and external “claim payment” links are the top traps.' },
    paragraphs: {
      es: [
        'En aplicaciones de segunda mano, un estafador suele pedir seguir por WhatsApp o correo y envía un enlace falso imitando a la app para que introduzcas tu tarjeta «para recibir el dinero». Nunca necesitas dar el CVV para cobrar.',
        'También proliferan tiendas clónicas con descuentos del 80% sin aviso legal ni teléfono real, y estafas que prometen multiplicar dinero en cripto o tareas simples.'
      ],
      ca: [
        'En aplicacions de segona mà, un estafador sol demanar seguir per WhatsApp o correu i envia un enllaç fals imitant l’app perquè introdueixis la targeta «per rebre els diners». Mai no cal donar el CVV per cobrar.',
        'També proliferen botigues clòniques amb descomptes del 80% sense avís legal ni telèfon real, i estafes que prometen multiplicar diners en cripto o tasques simples.'
      ],
      en: [
        'On resale marketplaces, scammers often push the chat to WhatsApp or email and send a fake link asking for your card “to receive payment”. You never need to enter a CVV to get paid.',
        'Cloned storefronts offering 80% off with no legal notice and get-rich-quick crypto or task scams are equally common.'
      ]
    },
    cards: [
      {
        title: { es: 'FUERA DE LA APP', ca: 'FORA DE L’APP', en: 'OFF-PLATFORM LINKS' },
        desc: { es: 'Si un comprador o vendedor insiste en pagar por enlace externo o email, rompe el trato.', ca: 'Si un comprador o venedor insisteix a pagar per enllaç extern o correu, trenca el tracte.', en: 'If a buyer or seller insists on an external payment link or email, walk away.' },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de alerta en pago externo"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><rect x="52" y="34" width="76" height="40" rx="5" fill="var(--surface-color)" stroke="var(--mint)" stroke-width="2"/><path d="M136 54h22" stroke="var(--red)" stroke-width="2.5"/><rect x="166" y="34" width="66" height="40" rx="5" fill="var(--surface-color)" stroke="var(--red)" stroke-width="2"/></svg>'
      },
      {
        title: { es: 'BIZUM INVERSO', ca: 'BIZUM INVERS', en: 'PAYMENT REQUEST TRICK' },
        desc: { es: 'Lee bien si estás recibiendo dinero o aceptando una solicitud de pago que te lo quita.', ca: 'Llegeix bé si estàs rebent diners o acceptant una sol·licitud de pagament que te’ls treu.', en: 'Always check whether an alert is sending you money or asking you to approve an outgoing charge.' },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de flechas opuestas"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><path d="M84 44h96m-14-9 14 9-14 9" fill="none" stroke="var(--green)" stroke-width="2.5" stroke-linecap="round"/><path d="M196 68h-96m14-9-14 9 14 9" fill="none" stroke="var(--red)" stroke-width="2.5" stroke-linecap="round"/></svg>'
      },
      {
        title: { es: 'CHANCHULLOS Y CRIPTO', ca: 'ESTAFES DE DINERS FÀCILS', en: 'EASY-MONEY TRAPS' },
        desc: { es: 'Nadie regala dinero ni rentabilidad garantizada sin riesgo. Si suena imposible, es fraude.', ca: 'Ningú regala diners ni rendibilitat garantida sense risc. Si sona impossible, és frau.', en: 'Nobody gives away risk-free guaranteed returns. If it sounds impossible, it is a scam.' },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de alerta financiera"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><circle cx="140" cy="54" r="24" fill="var(--surface-color)" stroke="var(--amber)" stroke-width="2.5"/><path d="M132 46h16M132 54h12M136 40v28" stroke="var(--amber)" stroke-width="2.2" stroke-linecap="round"/></svg>'
      }
    ],
    caseStudy: {
      tag: { es: 'Prevención · INCIBE / Fuerzas de Seguridad', ca: 'Prevenció · INCIBE / Mossos / Policia', en: 'Fraud prevention · INCIBE' },
      title: { es: 'El falso soporte de mensajería para «confirmar el cobro»', ca: 'El fals suport de missatgeria per «confirmar el cobrament»', en: 'Fake courier links to “confirm your payout”' },
      body: {
        es: 'Los fraudes en compraventa suelen enviar un SMS o QR que lleva a una web falsa de Correos/DHL/Wallapop pidiendo el saldo y el código SMS de tu banco.',
        ca: 'Els fraus en compravenda solen enviar un SMS o QR que porta a un web fals de missatgeria demanant la targeta i el codi SMS del banc.',
        en: 'Resale scams often send an SMS or QR pointing to a cloned courier page asking for card details and your bank’s SMS code.'
      },
      linkText: { es: 'INCIBE · Compras seguras y fraudes online ↗', ca: 'INCIBE · Compres segures i fraus online ↗', en: 'INCIBE · Safe online shopping ↗' },
      linkUrl: 'https://www.incibe.es/ciudadania/tematicas/compras-seguras'
    },
    note: {
      label: { es: 'Si ya caíste:', ca: 'Si ja hi vas caure:', en: 'If you got scammed:' },
      text: {
        es: 'Llama inmediatamente a tu banco para bloquear la tarjeta, guarda capturas del anuncio/chat y presenta denuncia.',
        ca: 'Truca immediatament al teu banc per bloquejar la targeta, desa captures de l’anunci/xat i presenta denúncia.',
        en: 'Call your bank immediately to freeze your card, save screenshots of the listing/chat, and file a report.'
      }
    }
  },
  toolTitle: { es: '$ scam.check // Detector rápido de señales en compraventa', ca: '$ scam.check // Detector ràpid de senyals en compravenda', en: '$ scam.check // Quick resale & shop scam checker' },
  toolDesc: { es: 'Marca lo que ocurre en la compra o venta que estás revisando.', ca: 'Marca què passa a la compra o venda que estàs revisant.', en: 'Check any red flags present in the deal you are reviewing.' },
  renderTool(container, ctx) {
    const { lang, esc } = ctx;
    const copy = {
      es: {
        items: [
          'El comprador o vendedor pide hablar por WhatsApp/Telegram fuera de la app',
          'Te envían un enlace o QR para «cobrar» introduciendo tu tarjeta',
          'El precio es muchísimo más bajo que el habitual y meten prisa («hay otros interesados ya»)',
          'La tienda web no tiene CIF/NIF, dirección ni políticas claras de devolución'
        ],
        safe: 'SIN SEÑALES MARCADAS · Opera siempre dentro de la plataforma oficial.',
        danger: 'ALTO RIESGO DE ESTAFA · No envíes dinero, datos de tarjeta ni códigos SMS.'
      },
      ca: {
        items: [
          'El comprador o venedor demana parlar per WhatsApp/Telegram fora de l’app',
          'T’envien un enllaç o QR per «cobrar» introduint la teva targeta',
          'El preu és moltíssim més baix que l’habitual i posen pressa («hi ha altres interessats ja»)',
          'La botiga web no té NIF, adreça ni polítiques clares de devolució'
        ],
        safe: 'SENSE SENYALS MARCATS · Opera sempre dins la plataforma oficial.',
        danger: 'ALT RISC D’ESTAFA · No enviïs diners, dades de targeta ni codis SMS.'
      },
      en: {
        items: [
          'The buyer or seller asks to switch to WhatsApp/Telegram off-platform',
          'They send a link or QR code to “receive payment” by entering your card',
          'The price is way below market value with high urgency (“other buyers waiting!”)',
          'The online store lacks a legal company address, tax ID, or clear return policy'
        ],
        safe: 'NO FLAGS CHECKED · Always keep payments inside the official platform.',
        danger: 'HIGH SCAM RISK · Do not send money, card details, or SMS codes.'
      }
    }[lang] || {};
    const sel = new Set();
    const list = document.createElement('div');
    list.className = 'ext-checklist';
    const out = document.createElement('div');
    out.className = 'ext-risk-result';
    out.setAttribute('aria-live', 'polite');
    function update() {
      const bad = sel.size > 0;
      out.innerHTML = `<strong class="${bad ? 'danger' : 'safe'}">${esc(bad ? copy.danger : copy.safe)}</strong>`;
    }
    copy.items.forEach((txt, idx) => {
      const lbl = document.createElement('label');
      lbl.className = 'ext-check-item';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.addEventListener('change', () => {
        if (cb.checked) sel.add(idx); else sel.delete(idx);
        lbl.classList.toggle('is-checked', cb.checked);
        update();
      });
      const sp = document.createElement('span');
      sp.textContent = txt;
      lbl.append(cb, sp);
      list.append(lbl);
    });
    container.append(list, out);
    update();
  },
  analyzeImage({ text, signals, lang }) {
    const hasQr = (signals || []).some(s => /qr|código|code/i.test(s));
    const hasPay = /\b(?:bizum|iban|cvv|tarjeta|card|pago|pay|envío|cobro)\b/i.test(text || '');
    if (!hasQr && !hasPay) return null;
    return {
      level: 'danger',
      findings: [{
        es: 'Se detectaron referencias de pago o un código QR: comprueba que no sea una web falsa para robar datos bancarios.',
        ca: 'S’han detectat referències de pagament o un codi QR: comprova que no sigui un web fals per robar dades bancàries.',
        en: 'Payment terms or QR code detected: verify it is not a fake checkout link.'
      }[lang]],
      advice: { es: 'No introduzcas nunca tu tarjeta o CVV en enlaces enviados por chat.', ca: 'No introdueixis mai la targeta o el CVV en enllaços enviats per xat.', en: 'Never enter card or CVV numbers into links sent over chat.' }[lang]
    };
  },
  sources: [
    { label: { es: 'INCIBE · Compras seguras y prevención de fraudes ↗', ca: 'INCIBE · Compres segures i prevenció de fraus ↗', en: 'INCIBE · Safe shopping & fraud guide ↗' }, url: 'https://www.incibe.es/ciudadania/tematicas/compras-seguras' }
  ],
  kidsMode: {
    intro: { es: 'Aprende a detectar regalos falsos, premios trampa y estafas cuando compras o cambias cosas.', ca: 'Aprèn a detectar regals falsos, premis trampa i estafes quan compres o canvies coses.', en: 'Learn to spot fake giveaways, prize traps, and shopping scams.' },
    welcomeTitle: { es: 'Nadie regala premios mágicos por internet', ca: 'Ningú regala premis màgics per internet', en: 'Nobody gives away magic prizes online' },
    welcomeText: { es: 'Si alguien dice que has ganado un móvil o monedas gratis, pero te pide la tarjeta de tus padres o un código, ¡es una trampa!', ca: 'Si algú diu que has guanyat un mòbil o monedes gratis, però et demana la targeta dels pares o un codi, és una trampa!', en: 'If someone says you won a phone or free coins but asks for a parent’s card or code, it is a trap!' },
    cards: [
      { title: { es: 'Cero tarjetas sin permiso', ca: 'Zero targetes sense permís', en: 'Never use cards alone' }, text: { es: 'No pongas números de tarjeta ni códigos de teléfono sin un adulto delante.', ca: 'No posis números de targeta ni codis de telèfon sense un adult al davant.', en: 'Never type card numbers or phone codes without an adult with you.' } },
      { title: { es: 'Desconfía de las gangas', ca: 'Desconfia de les gangues', en: 'Watch out for too-cheap deals' }, text: { es: 'Si algo muy caro cuesta casi nada, suele ser un engaño.', ca: 'Si una cosa molt cara costa gairebé res, acostuma a ser un engany.', en: 'If something expensive is super cheap, it is usually a scam.' } },
      { title: { es: 'No salgas de la tienda', ca: 'No surtis de la botiga', en: 'Stay inside official stores' }, text: { es: 'Si compras algo con tu familia, hacedlo siempre dentro de la app oficial.', ca: 'Si compres alguna cosa amb la teva família, feu-ho sempre dins l’app oficial.', en: 'Always shop with your family inside official, known apps.' } }
    ],
    quiz: [
      {
        text: { es: 'Te llega un mensaje: «¡Has ganado una tablet! Mete la tarjeta de tus padres para pagar 1€ de envío». ¿Qué es?', ca: 'T’arriba un missatge: «Has guanyat una tauleta! Posa la targeta dels teus pares per pagar 1€ d’enviament». Què és?', en: 'A message says: “You won a tablet! Enter a parent’s card for $1 shipping”. What is it?' },
        answers: { es: ['Una estafa para robar la tarjeta', 'Un premio de verdad', 'Una oferta normal'], ca: ['Una estafa per robar la targeta', 'Un premi de veritat', 'Una oferta normal'], en: ['A scam to steal the card', 'A real prize', 'A normal offer'] },
        scores: [0, 2, 2]
      },
      {
        text: { es: 'Alguien quiere comprarte un juego usado y te manda un enlace raro por chat para «cobrar». ¿Qué haces?', ca: 'Algú et vol comprar un joc usat i t’envia un enllaç estrany per xat per «cobrar». Què fas?', en: 'Someone wants to buy your used game and sends a weird chat link to “get paid”. What do you do?' },
        answers: { es: ['No entro al enlace y aviso a un adulto', 'Pongo los datos rápidos', 'Le envío mi contraseña'], ca: ['No entro a l’enllaç i aviso un adult', 'Poso les dades ràpid', 'Li envio la meva contrasenya'], en: ['Do not click and tell an adult', 'Enter details fast', 'Send my password'] },
        scores: [0, 2, 2]
      },
      {
        text: { es: '¿Necesitas permiso de una persona adulta antes de comprar algo en internet?', ca: 'Necessites permís d’una persona adulta abans de comprar res a internet?', en: 'Should you ask a trusted adult before buying anything online?' },
        answers: { es: ['Sí, siempre', 'No hace falta', 'Solo si cuesta más de 100€'], ca: ['Sí, sempre', 'No cal', 'Només si costa més de 100€'], en: ['Yes, always', 'No need', 'Only over $100'] },
        scores: [0, 2, 2]
      }
    ],
    reminder: { es: 'Nunca compartas fotos de tarjetas bancarias, entradas ni códigos SMS. Si algo suena raro, pregunta a tu familia.', ca: 'No comparteixis mai fotos de targetes bancàries, entrades ni codis SMS. Si alguna cosa sona estranya, pregunta a la teva família.', en: 'Never share photos of bank cards, tickets, or SMS codes. If anything feels weird, ask your family.' }
  }
};
