// ============================================================================
// EDITA AQUÍ: CONFIGURACIÓN GENERAL Y CARTAS DE LOS 24 DÍAS
// ----------------------------------------------------------------------------
// Este es el único archivo que necesitas modificar para personalizar nombres,
// año, cartas, vales románticos, canciones dedicadas y pistas de minijuegos.
// ============================================================================

import type { AdventDay, CalendarConfig } from '../types/advent';

// EDITA AQUÍ: Datos principales de bienvenida y fecha objetivo del calendario.
export const CALENDAR_CONFIG: CalendarConfig = {
  recipientName: 'mi amor',
  senderName: 'Quien te piensa todos los días',
  year: 2026,
  month: 11, // 0 = Enero ... 11 = Diciembre
  welcomeSubtitle:
    'Veinticuatro sobres pequeños para acompañarte durante diciembre. Cada día esconde un juego breve y una carta escrita solo para ti.',
};

// EDITA AQUÍ: Contenido completo de los 24 días (del 1 al 24 de diciembre).
export const ADVENT_DAYS: AdventDay[] = [
  {
    day: 1,
    dateLabel: '1 de Diciembre',
    boxHint: 'El primer sobre',
    theme: 'rose',
    svgScene: 'drawing-heart',
    miniGame: {
      type: 'scratch',
      prompt: 'Desliza tu dedo sobre el sello pastel para descubrir el mensaje escondido.',
      hiddenPhrase: 'Contigo empieza lo bonito',
    },
    letter: {
      greeting: 'Para mi persona favorita,',
      title: 'Hoy empieza nuestra cuenta regresiva',
      paragraphs: [
        'Quería inaugurar diciembre con algo hecho con calma y pensando en ti. No hace falta esperar una gran fecha para recordarte cuánto disfruto compartir la vida contigo, desde las conversaciones largas hasta los silencios cómodos.',
        'Durante los próximos veinticuatro días vas a encontrar un pequeño juego antes de cada sobre. Nada complicado: solo una excusa tierna para sacarte una sonrisa en medio de la rutina.',
      ],
      highlightQuote: 'Las mejores cosas del año casi siempre llevan tu nombre cerca.',
      postscript: 'P.D. Hoy te debo un abrazo largo de esos que reinician el día entero.',
      signature: 'Con todo mi cariño,',
    },
  },
  {
    day: 2,
    dateLabel: '2 de Diciembre',
    boxHint: 'Algo calientito',
    theme: 'peach',
    svgScene: 'steaming-mug',
    miniGame: {
      type: 'catch',
      prompt: 'Toca los corazones flotantes para reunirlos antes de abrir tu carta.',
      targetCount: 8,
      charm: 'heart',
    },
    letter: {
      greeting: 'Hola, tú,',
      title: 'Una pausa para tomarnos algo rico',
      paragraphs: [
        'En los días en los que el reloj corre demasiado rápido, mi parte favorita sigue siendo detenernos un momento a conversar de cualquier tontería con una taza tibia entre las manos.',
        'A veces subestimamos lo mucho que cura una charla tranquila sin mirar el teléfono. Así que hoy quise dejarte una invitación oficial para nuestra próxima pausa juntos.',
      ],
      postscript: 'P.D. Tú eliges el lugar y la hora; yo llevo las ganas de escucharte.',
      signature: 'Siempre tuyo,',
      coupon: {
        code: 'CAFE-DIC-02',
        title: 'Vale por una pausa cálida',
        description: 'Válido por tu café, té o chocolate caliente favorito acompañado de algo dulce.',
        validUntil: 'Sin fecha de caducidad',
      },
    },
  },
  {
    day: 3,
    dateLabel: '3 de Diciembre',
    boxHint: 'Banda sonora',
    theme: 'lavender',
    svgScene: 'music-notes',
    miniGame: {
      type: 'memory',
      prompt: 'Encuentra los 3 pares de símbolos pastel a tu propio ritmo.',
      pairs: 3,
    },
    letter: {
      greeting: 'Querida,',
      title: 'Canciones que me llevan directo a ti',
      paragraphs: [
        'Hay melodías que uno escucha por accidente en el tráfico o en una tienda y, sin pedir permiso, traen de vuelta tu risa y algún recuerdo nuestro.',
        'Me encanta que compartamos ese lenguaje invisible de canciones que ya no suenan igual desde que las escuchamos juntos.',
      ],
      highlightQuote: 'Si pudiera guardar una sensación en un disco, sería la paz de escuchar música contigo.',
      signature: 'Con una sonrisa,',
      song: {
        title: 'La Vie En Rose (o nuestra canción de turno)',
        artist: 'Para escuchar bajito al caer la tarde',
        note: 'Guárdala para nuestro próximo viaje corto en carretera o mientras cocinamos algo.',
      },
    },
  },
  {
    day: 4,
    dateLabel: '4 de Diciembre',
    boxHint: 'Plan de manta',
    theme: 'vanilla',
    svgScene: 'floating-stars',
    miniGame: {
      type: 'constellation',
      prompt: 'Une las estrellas en orden numérico para dibujar una figura especial.',
      shape: 'star',
    },
    letter: {
      greeting: 'Para ti,',
      title: 'Noche oficial de peli y descanso',
      paragraphs: [
        'Afuera puede hacer frío o haber mil pendientes, pero pocas cosas compiten con armar un refugio sencillo: manta suave, luces bajas y una historia buena en la pantalla.',
        'Hoy te toca descansar y dejar que yo me encargue de preparar las palomitas y los snacks exactos que te gustan.',
      ],
      postscript: 'P.D. Prometo hacer mi mejor esfuerzo por no quedarme dormido antes de los créditos.',
      signature: 'Tu compañero de maratón,',
      coupon: {
        code: 'CINE-DIC-04',
        title: 'Vale por noche de cine en casa',
        description: 'Tú tienes derecho absoluto de elegir la película o serie, más snacks ilimitados.',
        validUntil: 'Canjeable cualquier noche de este mes',
      },
    },
  },
  {
    day: 5,
    dateLabel: '5 de Diciembre',
    boxHint: 'Pequeño test',
    theme: 'mint',
    svgScene: 'spinning-snowflake',
    miniGame: {
      type: 'trivia',
      question: '¿Qué es lo que más convierte un día cualquiera en un buen día?',
      options: [
        'Reírnos juntos aunque sea de algo absurdo',
        'Que todos los semáforos estén en verde',
        'Encontrar dinero olvidado en un abrigo',
      ],
      correctIndex: 0,
      hint: 'Pista: involucra nuestras pláticas y tus ganas de reír.',
    },
    letter: {
      greeting: 'Mi estación favorita,',
      title: 'Incluso los días simples brillan contigo',
      paragraphs: [
        'No sé cómo lo haces, pero tienes el don de volver memorables hasta las tardes más comunes. Basta un comentario tuyo o una mirada cómplice para cambiar el tono completo del día.',
        'Gracias por traer esa ligereza tan bonita incluso cuando la semana viene cargada.',
      ],
      highlightQuote: 'No necesito grandes planes cuando la compañía ya lo es todo.',
      signature: 'Pensando en ti,',
    },
  },
  {
    day: 6,
    dateLabel: '6 de Diciembre',
    boxHint: 'Palabra secreta',
    theme: 'rose',
    svgScene: 'blooming-flower',
    miniGame: {
      type: 'unscramble',
      word: 'TERNURA',
      clue: 'Lo que transmites sin darte cuenta cada vez que cuidas un detalle.',
    },
    letter: {
      greeting: 'Para ti, con calma,',
      title: 'La forma tan tuya de cuidar',
      paragraphs: [
        'Admiro muchísimo tu sensibilidad y la atención que pones en las cosas pequeñas: recordar lo que alguien comentó hace semanas, preguntar cómo llegó la gente a casa o celebrar logros ajenos como propios.',
        'Ese cuidado genuino dice muchísimo de la clase de persona que eres y de lo afortunado que me siento de caminar a tu lado.',
      ],
      signature: 'Con admiración,',
      song: {
        title: 'Yellow',
        artist: 'Coldplay',
        note: 'Por todas las veces que iluminas el cuarto apenas llegas.',
      },
    },
  },
  {
    day: 7,
    dateLabel: '7 de Diciembre',
    boxHint: 'Día de mimos',
    theme: 'lavender',
    svgScene: 'orbiting-hearts',
    miniGame: {
      type: 'lovemeter',
      prompt: 'Toca el corazón rítmicamente para llenarlo de energía cálida.',
      targetTaps: 14,
    },
    letter: {
      greeting: 'Hola, preciosa,',
      title: 'Hoy toca consentirte sin excusas',
      paragraphs: [
        'Sé que muchas veces cargas con mil cosas en la cabeza y sigues adelante como si nada. Hoy quiero recordarte que también mereces soltar el peso, recargarte y dejar que alguien más cuide de ti.',
        'No hace falta pedir permiso para descansar ni demostrar nada todo el tiempo. Aquí estoy para sostenerte cuando haga falta.',
      ],
      postscript: 'P.D. Guarda el vale de abajo para el momento exacto en que quieras desconectar.',
      signature: 'Con todo mi afecto,',
      coupon: {
        code: 'MIMO-DIC-07',
        title: 'Vale por masaje relajante',
        description: 'Veinte minutos dedicados a quitar tensión de hombros, espalda o pies, con música suave.',
        validUntil: 'Disponible cuando quieras',
      },
    },
  },
  {
    day: 8,
    dateLabel: '8 de Diciembre',
    boxHint: 'Raspa una pista',
    theme: 'peach',
    svgScene: 'bouncing-gift',
    miniGame: {
      type: 'scratch',
      prompt: 'Raspa suavemente la tarjeta para revelar el antojo de hoy.',
      hiddenPhrase: 'Algo dulce para ti',
    },
    letter: {
      greeting: 'Para alguien muy dulce,',
      title: 'El pretexto perfecto para un postre',
      paragraphs: [
        'Si hoy te provoca ese antojo que llevas días pensando, toma esta carta como una señal indiscutible del universo para darte el gusto.',
        'La vida ya tiene suficientes reglas serias como para negarse un buen postre compartido en buena compañía.',
      ],
      highlightQuote: 'Los pequeños placeres compartidos saben el doble de bien.',
      signature: 'Tu cómplice de antojos,',
    },
  },
  {
    day: 9,
    dateLabel: '9 de Diciembre',
    boxHint: 'Bajo las estrellas',
    theme: 'mint',
    svgScene: 'floating-stars',
    miniGame: {
      type: 'constellation',
      prompt: 'Conecta cada punto brillante para formar la luna creciente.',
      shape: 'moon',
    },
    letter: {
      greeting: 'En voz bajita,',
      title: 'Lo que más me gusta observar en ti',
      paragraphs: [
        'Me encanta cómo te cambian los ojos cuando hablas de algo que te apasiona. Hay una mezcla de entusiasmo y honestidad en tu cara que me desarma por completo.',
        'Podría quedarme escuchándote contar tus ideas horas enteras y nunca sentiría que se me acaba el tiempo.',
      ],
      signature: 'Mirándote con cariño,',
      song: {
        title: 'Fly Me to the Moon',
        artist: 'Frank Sinatra (o tu versión acústica favorita)',
        note: 'Para recordarte lo bonita que se ve la noche cuando salimos a caminar.',
      },
    },
  },
  {
    day: 10,
    dateLabel: '10 de Diciembre',
    boxHint: 'Atrapa destellos',
    theme: 'vanilla',
    svgScene: 'drawing-heart',
    miniGame: {
      type: 'catch',
      prompt: 'Atrapa 8 estrellitas doradas para abrir el sobre número diez.',
      targetCount: 8,
      charm: 'star',
    },
    letter: {
      greeting: 'Querida mía,',
      title: 'Nuestras fotos espontáneas',
      paragraphs: [
        'De todas las imágenes que guardo, mis favoritas absolutas son esas en las que nadie estaba posando: una risa a medias, el cabello despeinado por el viento o una mueca improvisada.',
        'Ahí está nuestra historia real, sin filtros ni poses ensayadas, y es mil veces más bonita así.',
      ],
      postscript: 'P.D. La próxima vez que salgamos, nos sacamos una foto nueva para cerrar el año.',
      signature: 'Siempre feliz de verte,',
    },
  },
  {
    day: 11,
    dateLabel: '11 de Diciembre',
    boxHint: 'Trivia breve',
    theme: 'rose',
    svgScene: 'blooming-flower',
    miniGame: {
      type: 'trivia',
      question: 'Cuando surge algún imprevisto difícil, ¿cuál es nuestra mejor fórmula?',
      options: [
        'Respirar hondo, hablar claro y resolverlo juntos',
        'Mudarnos sin avisar a una isla desierta',
        'Culpar al pronóstico del clima',
      ],
      correctIndex: 0,
      hint: 'Pista: siempre somos equipo, pase lo que pase.',
    },
    letter: {
      greeting: 'Para mi mejor equipo,',
      title: 'Gracias por estar en las buenas y en las raras',
      paragraphs: [
        'Amar también es saber acompañar cuando el día sale torcido, cuando hay cansancio o cuando toca tener paciencia. Y contigo siento que siempre hay un lugar seguro al que volver.',
        'Gracias por tu escucha, por tu honestidad amable y por caminar conmigo sin soltar la mano.',
      ],
      highlightQuote: 'Contigo aprendí que el hogar no siempre es una dirección: a veces es una persona.',
      signature: 'Agradecido contigo,',
    },
  },
  {
    day: 12,
    dateLabel: '12 de Diciembre',
    boxHint: 'Pares dulces',
    theme: 'peach',
    svgScene: 'steaming-mug',
    miniGame: {
      type: 'memory',
      prompt: 'Descubre los 4 pares ilustrados para desbloquear tu invitación.',
      pairs: 4,
    },
    letter: {
      greeting: 'Buenos días (cuando leas esto),',
      title: 'Una mañana sin despertador ni prisa',
      paragraphs: [
        'Imagina despertar tranquilos, sin alarmas agresivas, con buena luz entrando por la ventana y algo recién hecho esperándonos en la mesa.',
        'Quiero regalarte una mañana así de serena: sin carreras, sin pendientes urgentes y con todo el tiempo para desayunar a gusto.',
      ],
      signature: 'Con ganas de ese plan,',
      coupon: {
        code: 'BRUNCH-DIC-12',
        title: 'Vale por desayuno especial',
        description: 'Desayuno casero preparado con esmero o visita a tu cafetería favorita de brunch.',
        validUntil: 'Cuando tengamos mañana libre',
      },
    },
  },
  {
    day: 13,
    dateLabel: '13 de Diciembre',
    boxHint: 'Ordena la palabra',
    theme: 'lavender',
    svgScene: 'music-notes',
    miniGame: {
      type: 'unscramble',
      word: 'COMPLICE',
      clue: 'Lo que somos cada vez que nos entendemos con una sola mirada.',
    },
    letter: {
      greeting: '¡Ya pasamos la mitad!',
      title: 'Trece días y contando',
      paragraphs: [
        'Me hace demasiada ilusión saber que has ido abriendo estas cajitas día tras día. Cada una lleva un pedacito pensado con cariño para que diciembre se sienta más cálido.',
        'Todavía quedan once sobres por descubrir, pero ya sabes que mi regalo favorito es seguir sumando capítulos contigo.',
      ],
      postscript: 'P.D. Pide un deseo chiquito hoy y, si quieres, cuéntamelo para ayudarte a cumplirlo.',
      signature: 'Con ilusión,',
      song: {
        title: 'Put Your Records On',
        artist: 'Corinne Bailey Rae',
        note: 'Para subir un poco el ánimo en mitad de diciembre.',
      },
    },
  },
  {
    day: 14,
    dateLabel: '14 de Diciembre',
    boxHint: 'Latidos suaves',
    theme: 'mint',
    svgScene: 'orbiting-hearts',
    miniGame: {
      type: 'lovemeter',
      prompt: 'Llena el medidor con toques suaves para abrir la carta del día 14.',
      targetTaps: 16,
    },
    letter: {
      greeting: 'Para ti,',
      title: 'Caminar sin destino fijo',
      paragraphs: [
        'A veces nos complicamos buscando planes elaborados cuando lo único que hace falta es ponernos zapatos cómodos, tomarnos de la mano y salir a caminar viendo las luces de diciembre.',
        'En esos paseos siempre salen las mejores conversaciones y los planes más espontáneos.',
      ],
      highlightQuote: 'Cualquier calle se vuelve bonita si vamos despacio y de la mano.',
      signature: 'Tu compañero de paseos,',
    },
  },
  {
    day: 15,
    dateLabel: '15 de Diciembre',
    boxHint: 'Tarjeta velada',
    theme: 'vanilla',
    svgScene: 'spinning-snowflake',
    miniGame: {
      type: 'scratch',
      prompt: 'Descubre la frase oculta bajo la capa dorada pastel.',
      hiddenPhrase: 'Eres mi lugar seguro',
    },
    letter: {
      greeting: 'Mi calma,',
      title: 'La paz que me das sin intentarlo',
      paragraphs: [
        'En un mundo que siempre está apurado y haciendo ruido, estar cerca de ti se siente como bajar el volumen de golpe y poder respirar hondo.',
        'No sabes cuánto valoro esa tranquilidad tuya, tu abrazo al llegar y la forma en que conviertes cualquier sitio en un refugio.',
      ],
      signature: 'En paz contigo,',
    },
  },
  {
    day: 16,
    dateLabel: '16 de Diciembre',
    boxHint: 'Flores en el aire',
    theme: 'rose',
    svgScene: 'blooming-flower',
    miniGame: {
      type: 'catch',
      prompt: 'Recoge 8 florecitas flotantes para despertar el sobre de hoy.',
      targetCount: 8,
      charm: 'flower',
    },
    letter: {
      greeting: 'Hola, bonita,',
      title: 'Lo mucho que has crecido este año',
      paragraphs: [
        'Quería tomarme este día para decirte lo orgulloso que estoy de ti. He visto de cerca todo lo que has trabajado, lo que has aprendido y la valentía con la que enfrentaste retos que no eran fáciles.',
        'A veces eres muy exigente contigo misma; ojalá hoy puedas mirarte un segundo con los mismos ojos de admiración con los que te miro yo.',
      ],
      signature: 'Siempre tu fan número uno,',
      song: {
        title: 'Here Comes the Sun',
        artist: 'The Beatles',
        note: 'Por tu fuerza luminosa incluso después de días grises.',
      },
    },
  },
  {
    day: 17,
    dateLabel: '17 de Diciembre',
    boxHint: 'Dibuja el corazón',
    theme: 'peach',
    svgScene: 'drawing-heart',
    miniGame: {
      type: 'constellation',
      prompt: 'Conecta las estrellas en orden para trazar un corazón luminoso.',
      shape: 'heart',
    },
    letter: {
      greeting: 'Para nosotros,',
      title: 'Una cena especial sin mirar el reloj',
      paragraphs: [
        'Quedan pocos días para que termine el año y quiero que nos regalemos una noche arreglados, cenando algo delicioso y brindando por todo lo bonito que construimos.',
        'No hace falta esperar a Nochevieja para celebrar que nos tenemos.',
      ],
      signature: 'Reservando mesa contigo,',
      coupon: {
        code: 'CENA-DIC-17',
        title: 'Vale por cita de cena romántica',
        description: 'Noche de cena especial elegida entre los dos, con postre incluido y cero prisas.',
        validUntil: 'Para celebrar cuando tú digas',
      },
    },
  },
  {
    day: 18,
    dateLabel: '18 de Diciembre',
    boxHint: 'Pregunta cómplice',
    theme: 'lavender',
    svgScene: 'floating-stars',
    miniGame: {
      type: 'trivia',
      question: '¿Qué superpoder secreto tienes conmigo desde el primer día?',
      options: [
        'Sacarme una sonrisa incluso cuando estoy serio',
        'Adivinar exactamente qué clima hará el martes',
        'Hacer aparecer llaves perdidas por telepatía',
      ],
      correctIndex: 0,
      hint: 'Pista: ocurre cada vez que me miras o dices una ocurrencia.',
    },
    letter: {
      greeting: 'Para ti, sonriendo,',
      title: 'Tu risa es contagiosa',
      paragraphs: [
        'Si alguien me preguntara cuál es mi sonido favorito en el mundo, ni lo dudaría: es tu risa espontánea cuando algo realmente te hace gracia.',
        'Prometo seguir coleccionando chistes malos, historias absurdas y momentos lindos con tal de escucharla todos los días.',
      ],
      highlightQuote: 'Haces que reírse sea la cosa más fácil del mundo.',
      signature: 'Con una sonrisa tonta,',
    },
  },
  {
    day: 19,
    dateLabel: '19 de Diciembre',
    boxHint: 'Memoria invernal',
    theme: 'mint',
    svgScene: 'bouncing-gift',
    miniGame: {
      type: 'memory',
      prompt: 'Empareja los 4 motivos invernales para abrir el sobre de hoy.',
      pairs: 4,
    },
    letter: {
      greeting: 'Querida,',
      title: 'Pequeños detalles que no olvido',
      paragraphs: [
        'A veces pienso que el cariño verdadero vive en cosas casi invisibles: guardar la última galleta para el otro, avisar que llegaste bien o acordarte de ese libro que mencioné al pasar.',
        'Tú estás llena de esos gestos silenciosos que valen oro.',
      ],
      postscript: 'P.D. Nunca des por sentado cuánto noto y agradezco cada uno de ellos.',
      signature: 'Muy atento a ti,',
    },
  },
  {
    day: 20,
    dateLabel: '20 de Diciembre',
    boxHint: 'Letras mezcladas',
    theme: 'vanilla',
    svgScene: 'steaming-mug',
    miniGame: {
      type: 'unscramble',
      word: 'ABRAZO',
      clue: 'El mejor refugio portátil que existe cuando nos volvemos a ver.',
    },
    letter: {
      greeting: 'Para mi persona favorita,',
      title: 'Un día entero a tu medida',
      paragraphs: [
        'Estamos a cuatro días de Nochebuena y quiero dejarte un comodín especial: un día de fin de semana completamente diseñado según tus antojos, tu ritmo y tus planes favoritos.',
        'Desde dónde desayunar hasta qué hacer por la tarde, hoy mandas tú al cien por ciento.',
      ],
      signature: 'A tu entera disposición,',
      coupon: {
        code: 'TU-DIA-20',
        title: 'Vale por un día elegido por ti',
        description: 'Itinerario 100% decidido por ti: paseo, comida, descanso o aventura improvisada.',
        validUntil: 'Listo para usarse este verano o invierno',
      },
    },
  },
  {
    day: 21,
    dateLabel: '21 de Diciembre',
    boxHint: 'Energía bonita',
    theme: 'rose',
    svgScene: 'music-notes',
    miniGame: {
      type: 'lovemeter',
      prompt: 'Toca el corazón hasta completar la barra de cariño del día 21.',
      targetTaps: 18,
    },
    letter: {
      greeting: 'Solsticio de diciembre,',
      title: 'La luz que guardamos dentro',
      paragraphs: [
        'Hoy cambia la estación y los días empiezan a recordarnos que siempre hay ciclos nuevos por delante. Mirar atrás y ver todo lo que compartimos este año me llena de gratitud.',
        'Ojalá sigamos celebrando tanto los días grandes como los martes tranquilos sin nada extraordinario en la agenda.',
      ],
      signature: 'Contigo en cada etapa,',
      song: {
        title: 'Better Together',
        artist: 'Jack Johnson',
        note: 'Porque todo funciona mejor cuando estamos en el mismo lado.',
      },
    },
  },
  {
    day: 22,
    dateLabel: '22 de Diciembre',
    boxHint: 'Lluvia de corazones',
    theme: 'peach',
    svgScene: 'orbiting-hearts',
    miniGame: {
      type: 'catch',
      prompt: 'Atrapa 10 corazones suaves antes de leer la antepenúltima carta.',
      targetCount: 10,
      charm: 'heart',
    },
    letter: {
      greeting: 'Casi en la recta final,',
      title: 'Lo que sueño para nuestro próximo año',
      paragraphs: [
        'No me obsesionan las listas imposibles de propósitos; mi único deseo real para los meses que vienen es seguir cuidando lo que tenemos, viajar a algún sitio nuevo y seguir eligiéndonos con alegría.',
        'Me emociona muchísimo imaginar todas las historias que todavía no vivimos juntos.',
      ],
      highlightQuote: 'Lo mejor de cualquier futuro es saber que te quiero ahí dentro.',
      signature: 'Ilusionado por lo que viene,',
    },
  },
  {
    day: 23,
    dateLabel: '23 de Diciembre',
    boxHint: 'Víspera mágica',
    theme: 'lavender',
    svgScene: 'spinning-snowflake',
    miniGame: {
      type: 'scratch',
      prompt: 'Raspa la última tarjeta previa antes de la gran carta de mañana.',
      hiddenPhrase: 'Mañana llega el gran cierre',
    },
    letter: {
      greeting: 'Víspera de Nochebuena,',
      title: 'A un solo día del sobre veinticuatro',
      paragraphs: [
        'Mañana cerramos este calendario, pero hoy quería disfrutar la antesala sin prisas. Gracias por haber jugado, leído y sonreído con cada cajita de este mes.',
        'Prepara algo calientito para mañana: el último sobre guarda un pequeño recuerdo especial que podrás guardar contigo.',
      ],
      postscript: 'P.D. Hoy te doy dos abrazos por adelantado.',
      signature: 'Con todo mi corazón,',
    },
  },
  {
    day: 24,
    dateLabel: '24 de Diciembre',
    boxHint: 'El gran final',
    theme: 'rose',
    svgScene: 'drawing-heart',
    miniGame: {
      type: 'finale',
      prompt: 'Enciende los cuatro sellos de memoria para revelar tu insignia final y el recuerdo descargable.',
      finalBadgeTitle: '24 Días de Nuestro Cariño',
    },
    letter: {
      greeting: 'Mi amor,',
      title: 'Feliz Nochebuena y gracias por estos 24 días',
      paragraphs: [
        'Llegamos al último sobre de este calendario, aunque sabes perfectamente que las ganas de cuidarte, hacerte reír y sorprenderte no se terminan en diciembre.',
        'Cada carta, cada pequeño juego y cada vale de estas semanas fueron solo una forma distinta de decirte algo muy simple: gracias por ser tú, por compartir tu mundo conmigo y por hacer de este año un recuerdo precioso.',
        'Te deseo una Navidad llena de calma, abrazos largos, mesa bonita y paz en el corazón. Te quiero hoy y todos los días que siguen.',
      ],
      highlightQuote: 'Veinticuatro sobres después, sigues siendo mi historia favorita.',
      postscript: 'P.D. Feliz Navidad, mi persona favorita. Ahora ve por tu abrazo real.',
      signature: 'Siempre contigo,',
    },
  },
];
