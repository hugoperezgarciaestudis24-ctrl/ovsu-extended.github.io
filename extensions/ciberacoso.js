// Extensión opcional: Ciberacoso / Cyberbullying y exclusión digital.
export default {
  id: 'ciberacoso',
  symbol: '◎',
  accentDark: '#b89eff',
  accentLight: '#6b46c1',
  theme: {
    statusTag: {
      es: 'EXT · CIBERACOSO',
      ca: 'EXT · CIBERASSETJAMENT',
      en: 'EXT · CYBERBULLYING'
    },
    brandSub: {
      es: '// extensión: Ciberacoso',
      ca: '// extensió: Ciberassetjament',
      en: '// extension: Cyberbullying'
    },
    eyebrow: {
      es: '[ extensión activa · prevención del ciberacoso ]',
      ca: '[ extensió activa · prevenció del ciberassetjament ]',
      en: '[ active extension · cyberbullying response ]'
    },
    heroTitle: {
      es: 'No reenviar también<br><span>corta el acoso.</span>',
      ca: 'No reenviar també<br><span>talla l’assetjament.</span>',
      en: 'Refusing to reshare<br><span>stops harassment.</span>'
    },
    heroDesc: {
      es: 'Burlas, memes ofensivos, rumores o exclusión en grupos se amplifican cuando circulan sin freno. Aprende a guardar pruebas y actuar como víctima o testigo.',
      ca: 'Burles, mems ofensius, rumors o exclusió en grups s’amplifiquen quan circulen sense fre. Aprèn a desar proves i actuar com a víctima o testimoni.',
      en: 'Mockery, harmful memes, rumors, and group exclusion spread fast online. Learn how to document evidence and step in safely.'
    },
    heroAction: {
      es: 'Abrir protocolo de actuación →',
      ca: 'Obrir protocol d’actuació →',
      en: 'Open action protocol →'
    },
    consoleTag: {
      es: 'MODO EMPATÍA',
      ca: 'MODE EMPATIA',
      en: 'EMPATHY MODE'
    },
    consoleTip: {
      es: '> guarda capturas con fecha y URL; no respondas al ataque ni reenvíes burlas',
      ca: '> desa captures amb data i URL; no responguis a l’atac ni reenviïs burles',
      en: '> save screenshots with dates and URLs; never amplify or reply to provocation'
    }
  },
  meta: {
    name: {
      es: 'Ciberacoso',
      ca: 'Ciberassetjament',
      en: 'Cyberbullying'
    },
    tag: {
      es: 'Convivencia digital',
      ca: 'Convivència digital',
      en: 'Digital wellbeing'
    },
    shortDesc: {
      es: 'Protocolo paso a paso según tu rol (víctima, testigo o familia/centro) y pautas para documentar pruebas.',
      ca: 'Protocol pas a pas segons el teu rol (víctima, testimoni o família/centre) i pautes per documentar proves.',
      en: 'Step-by-step response guide for targets, bystanders, and families, plus evidence documentation rules.'
    }
  },
  section: {
    badge: {
      es: 'EXT // CIBERACOSO',
      ca: 'EXT // CIBERASSETJAMENT',
      en: 'EXT // CYBERBULLYING'
    },
    title: {
      es: 'Ciberacoso: hostigamiento, humillación y exclusión en red',
      ca: 'Ciberassetjament: fustigació, humiliació i exclusió a la xarxa',
      en: 'Cyberbullying: harassment, humiliation, and online exclusion'
    },
    subtitle: {
      es: 'El daño no termina al apagar la pantalla: la difusión repetida multiplica su impacto.',
      ca: 'El dany no s’acaba en apagar la pantalla: la difusió repetida en multiplica l’impacte.',
      en: 'Harm doesn’t stop when the screen turns off: repeated sharing multiplies its impact.'
    },
    paragraphs: {
      es: [
        'El ciberacoso incluye insultos continuos, creación de memes o montajes humillantes, difusión de conversaciones privadas, suplantación de cuentas o expulsión deliberada de grupos escolares y de ocio.',
        'A diferencia de un conflicto puntual, el ciberacoso suele ser reiterado y busca aislar a la persona afectada. Quienes observan sin intervenir o reenvían el contenido «por reírse» alimentan el problema; no reenviar y apoyar a la persona afectada cambia el resultado.'
      ],
      ca: [
        'El ciberassetjament inclou insults continus, creació de mems o muntatges humiliants, difusió de converses privades, suplantació de comptes o expulsió deliberada de grups escolars i d’oci.',
        'A diferència d’un conflicte puntual, el ciberassetjament acostuma a ser reiterat i busca aïllar la persona afectada. Qui observa sense intervenir o reenvia el contingut «per riure» alimenta el problema; no reenviar i donar suport canvia el resultat.'
      ],
      en: [
        'Cyberbullying includes persistent insults, humiliating memes or edits, leaking private chats, fake accounts, and deliberate exclusion from school or social group chats.',
        'Unlike a one-off argument, cyberbullying is repeated and aims to isolate. Bystanders who forward content “as a joke” fuel the harm—refusing to reshare and supporting the target helps stop it.'
      ]
    },
    cards: [
      {
        title: { es: 'MEMES Y CAPTURAS', ca: 'MEMS I CAPTURES', en: 'MEMES & SCREENSHOTS' },
        desc: {
          es: 'Recortar frases o fotos para ridiculizar a alguien convierte un momento privado en burla viral.',
          ca: 'Retallar frases o fotos per ridiculitzar algú converteix un moment privat en burla viral.',
          en: 'Cropping chats or photos to mock someone turns a private moment into viral humiliation.'
        },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de mensaje compartido"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><rect x="46" y="28" width="90" height="52" rx="4" fill="var(--surface-color)" stroke="var(--mint)"/><path d="M148 54h28m-8-7 8 7-8 7" fill="none" stroke="var(--amber)" stroke-width="2.5"/><rect x="186" y="28" width="48" height="22" rx="4" fill="var(--surface-color)" stroke="var(--red)"/><rect x="186" y="58" width="48" height="22" rx="4" fill="var(--surface-color)" stroke="var(--red)"/></svg>'
      },
      {
        title: { es: 'NO REENVÍES', ca: 'NO REENVIÏS', en: 'DO NOT RESHARE' },
        desc: {
          es: 'Sin espectadores ni reenvíos, el acoso pierde audiencia. Reporta el contenido en la propia plataforma.',
          ca: 'Sense espectadors ni reenviaments, l’assetjament perd audiència. Denuncia el contingut a la plataforma.',
          en: 'Without forwards or reactions, harassment loses reach. Report the content inside the platform.'
        },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de freno a la difusión"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><circle cx="140" cy="54" r="24" fill="var(--surface-color)" stroke="var(--mint)" stroke-width="2.5"/><path d="M124 70 156 38" stroke="var(--red)" stroke-width="3" stroke-linecap="round"/></svg>'
      },
      {
        title: { es: 'DOCUMENTA SIN BORRAR', ca: 'DOCUMENTA SENSE ESBORRAR', en: 'SAVE EVIDENCE FIRST' },
        desc: {
          es: 'Haz capturas donde se vea el usuario, la fecha y el mensaje antes de bloquear o salir del grupo.',
          ca: 'Fes captures on es vegi l’usuari, la data i el missatge abans de bloquejar o sortir del grup.',
          en: 'Capture screenshots showing username, date, and full context before blocking or leaving the group.'
        },
        svg: '<svg class="card-illustration" viewBox="0 0 280 108" role="img" aria-label="Ilustración de archivo de pruebas"><rect x="24" y="14" width="232" height="80" rx="6" fill="var(--surface-raised)" stroke="var(--line-soft)"/><rect x="78" y="24" width="124" height="60" rx="5" fill="var(--surface-color)" stroke="var(--mint)" stroke-width="2"/><path d="M96 42h88M96 54h64M96 66h74" stroke="var(--muted)" stroke-width="3" stroke-linecap="round"/><circle cx="186" cy="66" r="7" fill="var(--green)"/></svg>'
      }
    ],
    caseStudy: {
      tag: {
        es: 'Protección de datos y convivencia · AEPD / ANAR',
        ca: 'Protecció de dades i convivència · AEPD / ANAR',
        en: 'Data protection & school safety · AEPD / ANAR'
      },
      title: {
        es: 'La difusión no autorizada en grupos escolares también vulnera derechos',
        ca: 'La difusió no autoritzada en grups escolars també vulnera drets',
        en: 'Unauthorized sharing in school chats also violates privacy rights'
      },
      body: {
        es: 'Los centros educativos y las autoridades de protección de datos recuerdan que grabar o difundir imágenes humillantes de compañeros sin permiso no es una broma inocente: puede activar protocolos de convivencia escolar y medidas legales de retirada.',
        ca: 'Els centres educatius i les autoritats de protecció de dades recorden que gravar o difondre imatges humiliants de companys sense permís no és una broma innocent: pot activar protocols de convivència escolar i mesures legals de retirada.',
        en: 'Schools and data protection authorities stress that recording or sharing humiliating clips of classmates without consent is not a harmless joke—it triggers school safeguarding protocols and legal takedown measures.'
      },
      linkText: {
        es: 'AEPD · Canal Prioritario de retirada de contenido ↗',
        ca: 'AEPD · Canal Prioritari de retirada de contingut ↗',
        en: 'AEPD · Priority takedown channel ↗'
      },
      linkUrl: 'https://www.aepd.es/canalprioritario'
    },
    note: {
      label: { es: 'Apoyo inmediato:', ca: 'Suport immediat:', en: 'Immediate support:' },
      text: {
        es: 'No tienes que aguantarlo en silencio. En España puedes acudir al equipo de orientación de tu centro, al 017 de INCIBE o al teléfono de Fundación ANAR (900 20 20 10).',
        ca: 'No ho has d’aguantar en silenci. Pots acudir a l’equip d’orientació del teu centre, al 017 d’INCIBE o al telèfon d’ajuda a la infància (900 20 20 10).',
        en: 'You do not have to handle it alone. Reach out to your school counselor, a trusted family member, or local youth support helplines.'
      }
    }
  },
  toolTitle: {
    es: '$ protocol.ciberacoso // Asistente según tu situación',
    ca: '$ protocol.ciberassetjament // Assistent segons la teva situació',
    en: '$ protocol.cyberbullying // Role-based action guide'
  },
  toolDesc: {
    es: 'Elige tu papel para ver los pasos recomendados y una lista rápida para no perder pruebas.',
    ca: 'Tria el teu paper per veure els passos recomanats i una llista ràpida per no perdre proves.',
    en: 'Pick your role to view recommended steps and a quick evidence checklist.'
  },
  renderTool(container, ctx) {
    const { lang, esc } = ctx;
    const copy = {
      es: {
        roles: [
          {
            id: 'target',
            label: 'Me está pasando a mí',
            steps: [
              'No respondas al insulto ni entres en provocaciones: suelen buscar tu reacción.',
              'Haz capturas de pantalla completas (usuario, fecha, hora y URL si la hay) antes de borrar nada.',
              'Bloquea las cuentas agresoras y denuncia los mensajes dentro de la red social.',
              'Cuéntaselo a una persona adulta de confianza, al centro educativo o llama al 017 / ANAR.'
            ]
          },
          {
            id: 'witness',
            label: 'Lo veo en un grupo o red',
            steps: [
              'No reenvíes, no des «me gusta» ni comentes para seguir la broma.',
              'Escribe en privado a la persona afectada para mostrarle apoyo y que no está sola.',
              'Si es seguro hacerlo, reporta la publicación en la plataforma y avisa a un docente o adulto.'
            ]
          },
          {
            id: 'family',
            label: 'Soy familiar o docente',
            steps: [
              'Escucha sin culpar ni quitar importancia («no es cosa de niños» ni «cierra la cuenta y ya está»).',
              'Conserva todas las evidencias con fechas y contacta con el centro escolar para activar su protocolo.',
              'Si hay contenido sensible publicado sin permiso, solicita retirada urgente en el Canal Prioritario de la AEPD.'
            ]
          }
        ]
      },
      ca: {
        roles: [
          {
            id: 'target',
            label: 'M’està passant a mi',
            steps: [
              'No responguis a l’insult ni entris en provocacions: acostumen a buscar la teva reacció.',
              'Fes captures de pantalla completes (usuari, data, hora i URL si n’hi ha) abans d’esborrar res.',
              'Bloqueja els comptes agressors i denuncia els missatges dins la xarxa social.',
              'Explica-ho a una persona adulta de confiança, al centre educatiu o truca al 017 / ANAR.'
            ]
          },
          {
            id: 'witness',
            label: 'Ho veig en un grup o xarxa',
            steps: [
              'No reenviïs, no facis «m’agrada» ni comentis per seguir la broma.',
              'Escriu en privat a la persona afectada per mostrar-li suport i que no està sola.',
              'Si és segur fer-ho, denuncia la publicació a la plataforma i avisa un docent o adult.'
            ]
          },
          {
            id: 'family',
            label: 'Sóc familiar o docent',
            steps: [
              'Escolta sense culpar ni treure importància («no és cosa de nens» ni «tanca el compte i prou»).',
              'Conserva totes les evidències amb dates i contacta amb el centre escolar per activar el protocol.',
              'Si hi ha contingut sensible publicat sense permís, sol·licita la retirada urgent al Canal Prioritari de l’AEPD.'
            ]
          }
        ]
      },
      en: {
        roles: [
          {
            id: 'target',
            label: 'It is happening to me',
            steps: [
              'Do not reply to insults or bait—harassers want an emotional reaction.',
              'Take full screenshots (showing username, timestamp, and URL) before deleting anything.',
              'Block the accounts and report the content inside the platform.',
              'Tell a trusted adult, school counselor, or youth helpline right away.'
            ]
          },
          {
            id: 'witness',
            label: 'I see it in a group or feed',
            steps: [
              'Do not forward, like, or comment to pile on.',
              'Message the targeted person privately to check in and show support.',
              'Report the post/account and alert a teacher or trusted adult.'
            ]
          },
          {
            id: 'family',
            label: 'I am a parent or educator',
            steps: [
              'Listen without blaming or dismissing it, and avoid punishing by taking away their device right away.',
              'Preserve dated evidence and coordinate with the school safeguarding team.',
              'Use platform reporting and official takedown channels for non-consensual images.'
            ]
          }
        ]
      }
    }[lang] || {};

    let activeRole = copy.roles[0].id;
    const tabs = document.createElement('div');
    tabs.className = 'switches';
    const body = document.createElement('div');
    body.className = 'ext-protocol-body';

    function renderRole() {
      const role = copy.roles.find(r => r.id === activeRole) || copy.roles[0];
      tabs.querySelectorAll('button').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.role === role.id);
      });
      body.innerHTML = `<ol class="ext-steps">${role.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>`;
    }

    copy.roles.forEach(role => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.role = role.id;
      btn.textContent = role.label;
      btn.addEventListener('click', () => {
        activeRole = role.id;
        renderRole();
      });
      tabs.append(btn);
    });

    container.append(tabs, body);
    renderRole();
  },
  analyzeImage({ text, faceCount, labels, lang }) {
    const findings = [];
    if (faceCount && faceCount > 0) {
      findings.push({
        es: 'Rostro detectable: publicar fotos o memes de otra persona sin su consentimiento puede causar daño o suplantación.',
        ca: 'Rostre detectable: publicar fotos o mems d’una altra persona sense el seu consentiment pot causar dany o suplantació.',
        en: 'Detectable face: sharing photos or memes of someone else without consent can lead to harassment or impersonation.'
      }[lang]);
    }
    if (labels && ['cell phone', 'laptop', 'computer', 'monitor'].some(k => labels.has(k))) {
      findings.push({
        es: 'Captura o pantalla detectada: antes de compartir conversaciones ajenas, tapa nombres de usuario y avatares.',
        ca: 'Captura o pantalla detectada: abans de compartir converses alienes, tapa noms d’usuari i avatars.',
        en: 'Screen or chat capture detected: mask usernames and avatars before sharing any conversation.'
      }[lang]);
    }
    if (/@[a-z0-9_.]{2,}/i.test(text || '')) {
      findings.push({
        es: 'El OCR encontró posibles menciones @usuario en la imagen.',
        ca: 'L’OCR ha trobat possibles mencions @usuari a la imatge.',
        en: 'OCR spotted possible @username handles in the image.'
      }[lang]);
    }
    if (!findings.length) return null;
    return {
      level: 'caution',
      findings,
      advice: {
        es: 'Comprueba que todas las personas visibles o mencionadas están de acuerdo con la publicación.',
        ca: 'Comprova que totes les persones visibles o esmentades estan d’acord amb la publicació.',
        en: 'Verify that everyone visible or mentioned agrees before posting.'
      }[lang]
    };
  },
  sources: [
    {
      label: {
        es: 'INCIBE · Guía contra el ciberacoso escolar y apoyo 017 ↗',
        ca: 'INCIBE · Guia contra el ciberassetjament escolar i suport 017 ↗',
        en: 'INCIBE · Cyberbullying prevention & 017 helpline ↗'
      },
      url: 'https://www.incibe.es/menores/tematicas/ciberacoso'
    },
    {
      label: {
        es: 'Fundación ANAR · Ayuda gratuita y confidencial a menores ↗',
        ca: 'Fundació ANAR · Ajuda gratuïta i confidencial a menors ↗',
        en: 'ANAR Foundation · Confidential support for children & teens ↗'
      },
      url: 'https://www.anar.org/'
    }
  ],
  kidsTip: {
    es: 'Extensión Ciberacoso: si ves que se burlan de alguien en un grupo, no reenvíes la imagen ni te rías; díselo a un adulto.',
    ca: 'Extensió Ciberassetjament: si veus que es burlen d’algú en un grup, no reenviïs la imatge ni riguis; digues-ho a un adult.',
    en: 'Cyberbullying extension: if someone is being mocked in a group chat, do not forward it or laugh along—tell a trusted adult.'
  },
  kidsMode: {
    intro: { es: 'Cómo actuar con respeto en los grupos y qué hacer si alguien se mete contigo o con otra persona.', ca: 'Com actuar amb respecte als grups i què fer si algú es fica amb tu o amb una altra persona.', en: 'How to treat others kindly in group chats and what to do if someone bullies you or a friend.' },
    welcomeTitle: { es: 'Nadie merece burlas ni exclusión', ca: 'Ningú mereix burles ni exclusió', en: 'Nobody deserves mockery or exclusion' },
    welcomeText: { es: 'Si alguien insulta o hace memes para reírse de ti o de un compañero, ¡no estás solo y puedes pararlo pidiendo ayuda!', ca: 'Si algú insulta o fa mems per riure de tu o d’un company, no estàs sol i ho pots aturar demanant ajuda!', en: 'If someone insults or makes mean memes about you or a classmate, you are not alone—asking for help stops it!' },
    cards: [
      { title: { es: 'No reenvíes burlas', ca: 'No reenviïs burles', en: 'Do not forward mean posts' }, text: { es: 'Reenviar una foto vergonzosa de otro hace más daño. Corta la cadena.', ca: 'Reenviar una foto vergonyosa d’algú altre fa més mal. Talla la cadena.', en: 'Forwarding an embarrassing photo hurts more. Stop the chain.' } },
      { title: { es: 'Guarda capturas', ca: 'Desa captures', en: 'Save screenshots' }, text: { es: 'Antes de salir del grupo o bloquear, guarda capturas para enseñárselas a un adulto.', ca: 'Abans de sortir del grup o bloquejar, desa captures per ensenyar-les a un adult.', en: 'Before leaving or blocking, save screenshots to show a trusted adult.' } },
      { title: { es: 'Apoya a quien sufre', ca: 'Dona suport a qui pateix', en: 'Support the target' }, text: { es: 'Un mensaje amable en privado ayuda muchísimo a quien lo está pasando mal.', ca: 'Un missatge amable en privat ajuda moltíssim qui ho està passant malament.', en: 'A kind private message makes a huge difference to someone feeling targeted.' } }
    ],
    quiz: [
      {
        text: { es: 'En el grupo de clase envían un meme burlándose de un compañero. ¿Qué es lo correcto?', ca: 'Al grup de classe envien un mem burlant-se d’un company. Què és el correcte?', en: 'Someone sends a mean meme mocking a classmate in the class chat. What is right?' },
        answers: { es: ['Reírme y reenviarlo', 'No reenviarlo, apoyar al compañero y avisar a un adulto', 'Cambiar la foto de perfil del grupo'], ca: ['Riure i reenviar-ho', 'No reenviar-ho, donar suport al company i avisar un adult', 'Canviar la foto de perfil del grup'], en: ['Laugh and forward it', 'Refuse to share, check on the classmate, and tell an adult', 'Make it the group icon'] },
        scores: [2, 0, 2]
      },
      {
        text: { es: 'Alguien te escribe mensajes feos cada día para molestarte. ¿Qué haces primero?', ca: 'Algú t’escriu missatges lletjos cada dia per molestar-te. Què fas primer?', en: 'Someone sends you mean messages every day. What should you do first?' },
        answers: { es: ['Insultarle más fuerte', 'Guardar capturas, bloquear y contarlo a familia o profe', 'Aguantarlo en secreto'], ca: ['Insultar-lo més fort', 'Desar captures, bloquejar i explicar-ho a família o profe', 'Aguantar-ho en secret'], en: ['Insult them back', 'Save screenshots, block, and tell family or a teacher', 'Keep it secret'] },
        scores: [2, 0, 2]
      },
      {
        text: { es: '¿Subir una foto de alguien sin su permiso para hacerle pasar vergüenza es una broma inofensiva?', ca: 'Pujar una foto d’algú sense permís per fer-li passar vergonya és una broma innocent?', en: 'Is posting someone’s photo without permission to embarrass them just a harmless joke?' },
        answers: { es: ['No, hace daño y no se debe hacer', 'Sí, si solo es un día', 'Solo si tiene pocos likes'], ca: ['No, fa mal i no s’ha de fer', 'Sí, si només és un dia', 'Només si té pocs m’agrades'], en: ['No, it hurts people and is wrong', 'Yes, for one day', 'Only if it gets few likes'] },
        scores: [0, 2, 2]
      }
    ],
    reminder: { es: 'Trata a los demás en internet como te gustaría que te trataran a ti. Si te acosan, cuéntalo siempre.', ca: 'Tracta els altres a internet com t’agradaria que et tractessin a tu. Si t’assetgen, explica-ho sempre.', en: 'Treat others online how you want to be treated. If someone bullies you, always speak up.' }
  }
};
