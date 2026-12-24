// ============================================================================
// EDITA AQUÍ: CONFIGURACIÓN GENERAL, FOTOS Y CARTAS DE LOS 24 DÍAS
// ----------------------------------------------------------------------------
// Este es el único archivo que necesitas modificar para personalizar nombres,
// año, cartas, vales románticos, canciones dedicadas y pistas de minijuegos.
// Para cambiar o añadir fotos: coloca los archivos en `public/photos/` y
// actualiza el arreglo `photos` de cada carta (ej. `/photos/day-01.jpg`).
// ============================================================================

import type { AdventDay, CalendarConfig } from '../types/advent';

// EDITA AQUÍ: Datos principales de bienvenida y fecha objetivo del calendario.
export const CALENDAR_CONFIG: CalendarConfig = {
  recipientName: 'Mi Niña Hermosa',
  senderName: 'Santiago',
  year: 2026,
  month: 11, // 0 = Enero ... 11 = Diciembre
  welcomeSubtitle:
    'Veinticuatro sobres con pequeños juegos y cartas inspiradas en lo que compartimos, en nuestras diferencias más bonitas y en cada risa nuestra.',
};

// EDITA AQUÍ: Contenido completo de los 24 días (del 1 al 24 de diciembre).
export const ADVENT_DAYS: AdventDay[] = [
  {
    day: 1,
    dateLabel: '1 de Diciembre',
    boxHint: 'Para mi niña hermosa',
    theme: 'rose',
    svgScene: 'drawing-heart',
    miniGame: {
      type: 'scratch',
      prompt: 'Raspa los cuadritos pastel para descubrir el mensaje inicial de diciembre.',
      hiddenPhrase: 'Mi niña hermosa',
    },
    letter: {
      greeting: 'Para Mi Niña Hermosa,',
      title: 'Veinticuatro sobres hechos con nuestra historia',
      paragraphs: [
        'Quise empezar diciembre armando algo distinto para ti: veinticuatro sobres donde no caben las cosas genéricas, sino pedacitos reales de lo que somos, de lo que nos hace reír hasta tarde y hasta de esas manías distintas que nos hacen complemento.',
        'Cada día tendrás un pequeño juego antes de abrir la carta. Tómalo con calma, toca los muñequitos de cada sobre y recuerda que incluso en los días más ocupados sigues siendo mi lugar favorito.',
      ],
      highlightQuote: 'Me encanta cada detalle que me das: tu sonrisa, tu mirada, tu voz y tu forma tan tuya de querer.',
      postscript: 'P.D. Hoy toca empezar diciembre con abrazo largo y cero prisas.',
      signature: 'Te amo muchísimo,',
      photos: [
        {
          src: '/photos/day-01.jpg',
          alt: 'Recuerdo nuestro del día 1',
          caption: 'Empezando diciembre con uno de nuestros recuerdos favoritos.',
        },
      ],
    },
  },
  {
    day: 2,
    dateLabel: '2 de Diciembre',
    boxHint: 'Cero café, puro dulce',
    theme: 'peach',
    svgScene: 'steaming-mug',
    miniGame: {
      type: 'sweetstack',
      targetScoops: 5,
      prompt: 'Arma una copa de 5 bolas de helado pastel bien dulces (¡y esquiva el café!).',
    },
    letter: {
      greeting: 'Hola, mi niña linda,',
      title: 'Cero café, puro helado o chocolate dulce',
      paragraphs: [
        'Aclaremos algo desde el segundo día: aquí no vas a encontrar ni una sola invitación a tomar café, porque sabes que no me gusta para nada. Lo nuestro es mil veces mejor: salir por unos buenos helados, pedir una torta fría bien dulce o tomarnos algo de chocolate calientito.',
        'Ya sea pasando por Mikonos, dando una vuelta por el Sambil o simplemente sentándonos a conversar de cualquier locura con algo rico en la mano, cualquier excusa dulce contigo se vuelve planazo.',
      ],
      postscript: 'P.D. Cuando digamos "vamos por algo rico", ya sabes que el helado gana siempre.',
      signature: 'Tu cómplice de antojos,',
      photos: [
        {
          src: '/photos/day-02.jpg',
          alt: 'Recuerdo nuestro del día 2',
          caption: 'Contigo cualquier salida dulce sabe el doble de bien.',
        },
      ],
      coupon: {
        code: 'HELADO-DIC-02',
        title: 'Vale por helado o chocolate dulce',
        description: 'Válido por unos buenos helados (Mikonos, Sambil o tu sabor favorito) o un chocolate dulce bien rico, cero café.',
        validUntil: 'Canjeable cualquier tarde libre',
      },
    },
  },
  {
    day: 3,
    dateLabel: '3 de Diciembre',
    boxHint: 'Tu mundo de BTS',
    theme: 'lavender',
    svgScene: 'music-notes',
    miniGame: {
      type: 'melody',
      rounds: 3,
      prompt: 'Sigue las notas de la cajita musical pastel para desbloquear la canción de hoy.',
    },
    letter: {
      greeting: 'Para mi fan número uno,',
      title: 'Aunque vengamos de playlists distintas, me encanta escucharte',
      paragraphs: [
        'Puede que BTS sea mucho más tu mundo que el mío, pero me da demasiada ternura verte emocionada a las siete por un live, contándome de Jin, Jimin, Jungkook, Taehyung, RM, Yoongi y J-Hope o preguntándome si ya escuché el estreno del álbum.',
        'Lo bonito de nosotros es justo eso: no tenemos que tener exactamente los mismos gustos musicales para que a mí me encante verte brillar cada vez que me compartes una canción tuya.',
      ],
      highlightQuote: 'Me basta escuchar tu emoción contándome de un video nuevo para que esa canción también me caiga bien.',
      signature: 'Escuchándote siempre,',
      photos: [
        {
          src: '/photos/day-03.jpg',
          alt: 'Recuerdo nuestro del día 3',
          caption: 'De esos momentos en los que me encanta verte sonreír así.',
        },
      ],
      song: {
        title: 'SWIM',
        artist: 'BTS',
        note: 'La canción que me mandaste para que la escuchara contigo apenas salió.',
        url: 'https://open.spotify.com/track/5dZLsPskKzph16LWo31uxL',
      },
    },
  },
  {
    day: 4,
    dateLabel: '4 de Diciembre',
    boxHint: 'Tarde de cine juntos',
    theme: 'vanilla',
    svgScene: 'floating-stars',
    miniGame: {
      type: 'constellation',
      prompt: 'Une las 5 estrellas en orden para iluminar nuestra entrada al cine.',
      shape: 'star',
    },
    letter: {
      greeting: 'Para mi compañera de butaca,',
      title: 'De Mario y Marvel hasta maratón de Spider-Man',
      paragraphs: [
        'Pocas cosas me gustan tanto como cuadrar una salida al cine contigo: revisar funciones en Cines Unidos, hacer cuentas para ir a ver Mario o Marvel y armarte la guía de películas de Spider-Man (Homecoming y Far From Home) para que llegues entendiendo toda la historia.',
        'Da igual si la película es nueva o si terminamos repasando escenas en casa; lo mejor de la función siempre es sentarme a tu lado y comentar todo al salir.',
      ],
      postscript: 'P.D. Así juntos somos Spider-Man.',
      signature: 'Reservando dos entradas,',
      photos: [
        {
          src: '/photos/day-04.jpg',
          alt: 'Recuerdo nuestro del día 4',
          caption: 'Mi compañera favorita para cualquier plan o función.',
        },
      ],
      coupon: {
        code: 'CINE-DIC-04',
        title: 'Vale por salida al cine juntos',
        description: 'Incluye entradas para la película que queramos ver en cartelera o maratón en casa con cotufas.',
        validUntil: 'Disponible todo el año',
      },
    },
  },
  {
    day: 5,
    dateLabel: '5 de Diciembre',
    boxHint: '¿Jugo o juego?',
    theme: 'mint',
    svgScene: 'spinning-snowflake',
    miniGame: {
      type: 'trivia',
      question: '¿Qué suena mejor para una tarde tranquila en diciembre?',
      options: [
        'Ver una peli buena, reírse un rato y comer algo dulce',
        'Hacer una lista de tareas aburridas durante tres horas',
        'Quedarse mirando una pared en silencio total',
      ],
      correctIndex: 0,
      hint: 'Pista: el plan favorito siempre lleva algo rico y cero aburrimiento.',
    },
    letter: {
      greeting: 'Riéndome todavía de esa noche,',
      title: 'Mi "jugo" favorito y mis juegos favoritos',
      paragraphs: [
        'Todavía me da risa acordarme de cuando se me escapó escribirte "jugo" en vez de "juego" y tú toda seria trataste de adivinar The Last of Us mientras yo hablaba de Uncharted 3 y 4... o de un buen jugo de cambur, mango o fresa.',
        'Entre tus partidas, mis juegos de aventura y los errores del teclado que terminan en carcajadas, nunca nos faltan anécdotas tontas para recordar.',
      ],
      highlightQuote: 'Hasta nuestros errores escribiendo rápido se convierten en chistes internos que solo nosotros entendemos.',
      signature: 'El del jugo de cambur,',
      photos: [
        {
          src: '/photos/day-05.jpg',
          alt: 'Recuerdo nuestro del día 5',
          caption: 'Un instante nuestro de esos que siempre sacan risa.',
        },
      ],
    },
  },
  {
    day: 6,
    dateLabel: '6 de Diciembre',
    boxHint: 'Activa la racha',
    theme: 'rose',
    svgScene: 'blooming-flower',
    miniGame: {
      type: 'unscramble',
      word: 'RACHA',
      clue: 'Lo que nos recordamos todos los días en TikTok antes de irnos a dormir.',
    },
    letter: {
      greeting: 'Amor, no se te olvide,',
      title: 'Nuestros TikToks, la racha y "esta va para nuestra boda"',
      paragraphs: [
        'No importa si se fue la luz, si el internet está lento o si ya estamos cayéndonos de sueño: siempre aparece el mensaje sagrado de "amor, la racha" para no dejar morir nuestra cadenita diaria.',
        'Pero mi parte favorita de todas esas horas mandándonos videos es cuando aparece una canción linda y me escribes sin dudar: "esta canción va para nuestra boda".',
      ],
      signature: 'Cuidando nuestra racha,',
      photos: [
        {
          src: '/photos/day-06.jpg',
          alt: 'Recuerdo nuestro del día 6',
          caption: 'La mejor dupla dentro y fuera de la pantalla.',
        },
      ],
      song: {
        title: 'La canción de nuestra boda',
        artist: 'Guardada en nuestros TikToks favoritos',
        note: 'Ese sonido especial que me mandaste pensando en nuestro futuro juntos.',
      },
    },
  },
  {
    day: 7,
    dateLabel: '7 de Diciembre',
    boxHint: 'Buenas noches linda',
    theme: 'lavender',
    svgScene: 'orbiting-hearts',
    miniGame: {
      type: 'lovemeter',
      prompt: 'Toca el corazón pixelado para cargar todo el cariño de nuestras llamadas.',
      targetTaps: 14,
    },
    letter: {
      greeting: 'Para mi niña linda,',
      title: 'Los "ya llegué" y las llamadas antes de dormir',
      paragraphs: [
        'Si alguien viera nuestro historial de mensajes pensaría que nuestros emojis favoritos son la luna de buenas noches y los avisos de "ya llegué bien a la casa". Y es que cuidarnos así, incluso a distancia durante el día, es nuestra forma diaria de decirnos te amo.',
        'Ya sea en una llamada larga o en una videollamada rápida para vernos la cara antes de cerrar los ojos, hablar contigo es lo que cierra bien cualquier día pesado.',
      ],
      postscript: 'P.D. Descansa bonito siempre, amor mío.',
      signature: 'Cuidándote de cerca,',
      photos: [
        {
          src: '/photos/day-07.jpg',
          alt: 'Recuerdo nuestro del día 7',
          caption: 'Cerca siempre, aunque estemos a mil mensajes de distancia.',
        },
      ],
    },
  },
  {
    day: 8,
    dateLabel: '8 de Diciembre',
    boxHint: 'Sushi o hamburguesa',
    theme: 'peach',
    svgScene: 'bouncing-gift',
    miniGame: {
      type: 'scratch',
      prompt: 'Raspa la tarjeta pastel para revelar el antojo salado de hoy.',
      hiddenPhrase: 'Sushi o hamburguesa',
    },
    letter: {
      greeting: 'Para cuando tengamos hambre,',
      title: 'Nuestro menú oficial de salidas',
      paragraphs: [
        'Cuando nos toca elegir qué comer afuera, hay dos opciones que nunca fallan en nuestra historia: unos buenos roles de sushi o ir por hamburguesas después de caminar por el centro comercial.',
        'No hace falta el restaurante más caro del mundo; contigo hasta sentarnos a comer tranquilos y hablar de cómo nos fue en la semana sabe mejor.',
      ],
      highlightQuote: 'Cualquier salida sencilla contigo se vuelve mi plan favorito de la semana.',
      signature: 'Con hambre de salir contigo,',
      photos: [
        {
          src: '/photos/day-08.jpg',
          alt: 'Recuerdo nuestro del día 8',
          caption: 'De nuestras salidas que quiero repetir mil veces más.',
        },
      ],
      coupon: {
        code: 'CENA-DIC-08',
        title: 'Vale por sushi o hamburguesas',
        description: 'Tú decides si hoy toca tarde de sushi o hamburguesas juntos después de pasear.',
        validUntil: 'Listo para nuestra próxima salida',
      },
    },
  },
  {
    day: 9,
    dateLabel: '9 de Diciembre',
    boxHint: 'Libros y estrellas',
    theme: 'mint',
    svgScene: 'floating-stars',
    miniGame: {
      type: 'constellation',
      prompt: 'Conecta los 6 puntos para trazar la luna de tus lecturas nocturnas.',
      shape: 'moon',
    },
    letter: {
      greeting: 'Para mi lectora nocturna,',
      title: 'Tus libros, tus colores pastel y tus estrellas',
      paragraphs: [
        'Aunque a veces algún libro te saque de quicio o te tenga leyendo hasta tarde, me encanta esa curiosidad tuya por meterte de lleno en historias nuevas y encontrar detalles mágicos, como esas pegatinas de estrellas y luna que brillan en la oscuridad.',
        'También guardo presente tu gusto por el azul pastel y el morado suave: colores tranquilos, bonitos y llenos de calma, exactamente como te sientes para mí.',
      ],
      signature: 'Admirando tu mundo,',
      photos: [
        {
          src: '/photos/day-09.jpg',
          alt: 'Recuerdo nuestro del día 9',
          caption: 'Como las estrellas que iluminan cada historia tuya.',
        },
      ],
      song: {
        title: 'Dionysus',
        artist: 'BTS',
        note: 'Con toda la energía de esas canciones que tanto disfrutas.',
      },
    },
  },
  {
    day: 10,
    dateLabel: '10 de Diciembre',
    boxHint: 'Tus dibujos bonitos',
    theme: 'vanilla',
    svgScene: 'drawing-heart',
    miniGame: {
      type: 'pixelpaint',
      pattern: 'heart',
      prompt: 'Pinta este cuadrito pixel-art deslizando tu dedo en honor a tus dibujos tan lindos.',
    },
    letter: {
      greeting: 'Para la artista de la relación,',
      title: 'Nunca vuelvas a dudar de cómo dibujas',
      paragraphs: [
        'Cada vez que me muestras un dibujo tuyo y te pones exigente diciendo que no te quedó perfecto, me dan ganas de recordarte lo mucho que admiro tus trazos y tu paciencia para lograr cada detalle.',
        'A mí también me encanta dibujar y hacer cosas creativas contigo, pero verte orgullosa de lo que creas con tus propias manos siempre va a ser de mis vistas favoritas.',
      ],
      postscript: 'P.D. Tus dibujos te quedan hermosos, y punto.',
      signature: 'Tu fan número uno,',
      photos: [
        {
          src: '/photos/day-10.jpg',
          alt: 'Recuerdo nuestro del día 10',
          caption: 'Una foto que parece pintada con cariño.',
        },
      ],
    },
  },
  {
    day: 11,
    dateLabel: '11 de Diciembre',
    boxHint: 'Spoilers y resúmenes',
    theme: 'rose',
    svgScene: 'blooming-flower',
    miniGame: {
      type: 'trivia',
      question: 'Cuando llega el momento de elegir una película o serie nueva, ¿cuál es el mejor truco?',
      options: [
        'Ver un adelanto rápido o elegir juntos lo que más nos llame la atención',
        'Leer un diccionario completo antes de darle play',
        'Poner los créditos finales antes de empezar',
      ],
      correctIndex: 0,
      hint: 'Pista: lo más divertido siempre es compartir la emoción de verla.',
    },
    letter: {
      greeting: 'Entre risas y cero spoilers,',
      title: 'Lo divertido de ser distintos viendo series',
      paragraphs: [
        'Siempre me da gracia ese contraste nuestro: tú disfrutando ver resúmenes de películas en YouTube y contando sin miedo el final para decidir si la ves, mientras yo trato de esquivar cualquier spoiler para llegar en blanco.',
        'Pero al final siempre negociamos: tú me cuentas lo que te gustó con emoción y yo termino viendo tu serie o película solo para poder comentarla contigo.',
      ],
      highlightQuote: 'Hasta en nuestras manías opuestas terminamos encontrando la forma de compartir el mismo sillón.',
      signature: 'Prometiendo ver tu próxima serie,',
      photos: [
        {
          src: '/photos/day-11.jpg',
          alt: 'Recuerdo nuestro del día 11',
          caption: 'Hasta en lo diferente hacemos el mejor equipo.',
        },
      ],
    },
  },
  {
    day: 12,
    dateLabel: '12 de Diciembre',
    boxHint: 'Arepas con queso',
    theme: 'peach',
    svgScene: 'steaming-mug',
    miniGame: {
      type: 'memory',
      prompt: 'Empareja los 4 motivos pastel para desbloquear tu comida favorita.',
      pairs: 4,
    },
    letter: {
      greeting: 'Para la fan número uno de las arepas (guiño, guiño),',
      title: 'La famosa arepa con mantequilla, queso y jugo bien frío',
      paragraphs: [
        'Según los archivos oficiales y súper confiables de nuestra historia, todos sabemos "sin dudarlo" cuál es tu comida favorita: unas buenas arepas calientitas con bastante mantequilla y queso... porque obvio es tu obsesión número uno y jamás dirías lo contrario.',
        'Eso sí, lo del café no es chiste: aquí el café sigue vetado de por vida. Mejor un jugo natural bien frío o algo dulce, aunque sea para reírnos un rato de este "antojo" tan legendario que nos inventamos.',
      ],
      postscript: 'P.D. Prometo fingir sorpresa cuando me digas que era broma (y conseguir algo que sí te encante).',
      signature: 'Con el budare en modo chiste,',
      photos: [
        {
          src: '/photos/day-12.jpg',
          alt: 'Recuerdo nuestro del día 12',
          caption: 'Momentos caseros que valen oro contigo.',
        },
      ],
      coupon: {
        code: 'AREPA-DIC-12',
        title: 'Vale oficial por "arepas" (o lo que sí se te antoje)',
        description: 'Válido por un desayuno o cena de arepas con mantequilla y queso... o, siendo realistas, por tu comida favorita de verdad y tu jugo frío (jamás café).',
        validUntil: 'Canjeable con derecho a cambiar el menú',
      },
    },
  },
  {
    day: 13,
    dateLabel: '13 de Diciembre',
    boxHint: 'Stickers y audios',
    theme: 'lavender',
    svgScene: 'music-notes',
    miniGame: {
      type: 'unscramble',
      word: 'STICKERS',
      clue: 'Lo que más nos mandamos en WhatsApp para responder casi cualquier cosa.',
    },
    letter: {
      greeting: 'Conversando sin parar,',
      title: 'Nuestros audios largos y mil stickers por día',
      paragraphs: [
        'Si algo define nuestro chat es que nunca nos quedamos sin tema: podemos pasar de mandarnos cinco stickers seguidos por una tontería a grabarnos audios larguísimos contándonos cada detalle del día como si fuera nuestro propio podcast.',
        'Me encanta escuchar tus audios cuando voy por ahí o al terminar el día; tu voz siempre tiene el poder de alegrarme al instante.',
      ],
      postscript: 'P.D. Nunca acortes tus audios, a mí me encantan así de largos.',
      signature: 'Mandando otro sticker,',
      photos: [
        {
          src: '/photos/day-13.jpg',
          alt: 'Recuerdo nuestro del día 13',
          caption: 'Conversaciones interminables guardadas en una imagen.',
        },
      ],
      song: {
        title: 'Sunflower',
        artist: 'Post Malone & Swae Lee',
        note: 'Para darle banda sonora a nuestra vibra de Spider-Man y tardes alegres.',
      },
    },
  },
  {
    day: 14,
    dateLabel: '14 de Diciembre',
    boxHint: 'Meta universitaria',
    theme: 'mint',
    svgScene: 'orbiting-hearts',
    miniGame: {
      type: 'lovemeter',
      prompt: 'Carga el medidor para celebrar todo lo que lograste este año estudiando.',
      targetTaps: 16,
    },
    letter: {
      greeting: 'Orgulloso de ti,',
      title: 'De los informes y exposiciones hasta la universidad',
      paragraphs: [
        'He estado a tu lado viendo cada examen de química, física y matemáticas, las láminas, las leyes de Mendel, los informes de laboratorio, los proyectos y hasta el salto gigante hacia tu etapa en la universidad.',
        'Me llena de orgullo ver cuánto te esfuerzas, cómo resuelves hasta las materias más pesadas y cómo igual sacas tiempo para contarme si hubo karaoke en la universidad o una buena anécdota del día.',
      ],
      highlightQuote: 'Verte crecer y conquistar tus metas académicas es uno de los regalos más bonitos que tengo.',
      signature: 'Tu compañero de estudio,',
      photos: [
        {
          src: '/photos/day-14.jpg',
          alt: 'Recuerdo nuestro del día 14',
          caption: 'Celebrando cada paso que das hacia tus metas.',
        },
      ],
    },
  },
  {
    day: 15,
    dateLabel: '15 de Diciembre',
    boxHint: 'Nuestro día quince',
    theme: 'vanilla',
    svgScene: 'spinning-snowflake',
    miniGame: {
      type: 'scratch',
      prompt: 'Raspa este sello especial del día quince para revelar tu mensaje.',
      hiddenPhrase: 'Feliz cumplemes quince',
    },
    letter: {
      greeting: 'Feliz día quince, mi amor,',
      title: 'Más de dos años y medio eligiéndonos',
      paragraphs: [
        'Cada día 15 tiene un peso distinto en nuestro calendario. Mirar atrás y contar todos los meses que llevamos juntos —con más de dos años y medio sumando historias, paciencia y cariño— me hace sonreír muchísimo.',
        'Gracias por aguantarme tanto, por crecer conmigo y por hacer que cada cumplemes siga sintiéndose tan especial como los primeros.',
      ],
      signature: 'Por muchísimos quinces más,',
      photos: [
        {
          src: '/photos/day-15.jpg',
          alt: 'Recuerdo nuestro del día 15',
          caption: 'Feliz quince, mi niña hermosa. Qué suerte seguir sumando meses.',
        },
      ],
    },
  },
  {
    day: 16,
    dateLabel: '16 de Diciembre',
    boxHint: 'Flores y aleatorio',
    theme: 'rose',
    svgScene: 'blooming-flower',
    miniGame: {
      type: 'catch',
      prompt: 'Atrapa 8 florecitas pastel antes de leer la carta dieciséis.',
      targetCount: 8,
      charm: 'flower',
    },
    letter: {
      greeting: 'Para la dueña de mis flores,',
      title: 'Flores bonitas y Spotify en aleatorio',
      paragraphs: [
        'Me acuerdo perfecto de lo feliz que te pones cuando te regalo flores (y lo hermosa que te ves cuando me mandas foto con ellas o con tu outfit de pantalón de flores). Tienen algo que siempre combina contigo.',
        'Y también me río cuando me preguntas qué hago escuchando tal artista y te tengo que confesar que es Spotify en aleatorio... aunque casi siempre prefiero escuchar lo que tú me recomiendas.',
      ],
      signature: 'Con flores para ti,',
      photos: [
        {
          src: '/photos/day-16.jpg',
          alt: 'Recuerdo nuestro del día 16',
          caption: 'Tan linda que ni las flores compiten contigo.',
        },
      ],
      song: {
        title: 'Tu playlist en aleatorio',
        artist: 'De tus gustos a los míos',
        note: 'Porque mezclando nuestras canciones siempre sale una tarde buena.',
      },
    },
  },
  {
    day: 17,
    dateLabel: '17 de Diciembre',
    boxHint: 'Playa y piscina',
    theme: 'peach',
    svgScene: 'drawing-heart',
    miniGame: {
      type: 'constellation',
      prompt: 'Dibuja el corazón estrella por estrella para recordar nuestros días de sol.',
      shape: 'heart',
    },
    letter: {
      greeting: 'Soñando con el agua,',
      title: 'Días de playa, piscina y cero preocupaciones',
      paragraphs: [
        'Entre el calor, el viaje en familia y las ganas de escaparnos del ruido, nuestros días de playa y piscina siempre dejan los mejores recuerdos: meternos al agua acompañados, reírnos de cómo nos queda el cabello y volver cansados pero felices.',
        'Ojalá muy pronto nos toque otra escapada así de buena para desconectarnos del mundo un día entero.',
      ],
      signature: 'Con ganas de playa contigo,',
      photos: [
        {
          src: '/photos/day-17.jpg',
          alt: 'Recuerdo nuestro del día 17',
          caption: 'Sol, risas y ganas de otra escapada juntos.',
        },
      ],
      coupon: {
        code: 'PLAYA-DIC-17',
        title: 'Vale por día de playa o piscina',
        description: 'Plan completo de sol, agua, merienda dulce y muchas risas juntos en cuanto cuadremos fecha.',
        validUntil: 'Válido para nuestra próxima escapada',
      },
    },
  },
  {
    day: 18,
    dateLabel: '18 de Diciembre',
    boxHint: '¿Gato o perro?',
    theme: 'lavender',
    svgScene: 'floating-stars',
    miniGame: {
      type: 'trivia',
      question: 'En el clásico debate de internet "¿Gato o perro?", ¿cuál es la respuesta más tierna?',
      options: [
        'Un gatito dormilón y un perrito juguetón: ¡los dos ganan!',
        'Ninguno, solo los calcetines sin pareja',
        'Un teclado mecánico sin teclas',
      ],
      correctIndex: 0,
      hint: 'Pista: cuando hay ternura de por medio, no hace falta elegir solo uno.',
    },
    letter: {
      greeting: 'Hablando de peluditos,',
      title: 'Tu team gatitos y mi team perrito',
      paragraphs: [
        'Me encanta que ni siquiera en eso pensemos igual y aun así lo compartamos tanto: tú me mandas foto de cada gatito chiquito o dormido que te encuentras en el camino, y yo sigo soñando con tener un perrito juguetón.',
        'Al final siempre terminamos enamorados de cualquier foto de animalito tierno que nos aparece en el teléfono.',
      ],
      highlightQuote: 'Si algún día tenemos que elegir mascota, ya sabemos que vamos a terminar consintiendo a los dos.',
      signature: 'Team perrito (pero amando tus gatos),',
      photos: [
        {
          src: '/photos/day-18.jpg',
          alt: 'Recuerdo nuestro del día 18',
          caption: 'Nuestro propio equipo, con mucha ternura de por medio.',
        },
      ],
    },
  },
  {
    day: 19,
    dateLabel: '19 de Diciembre',
    boxHint: 'Dos mundos gamer',
    theme: 'mint',
    svgScene: 'bouncing-gift',
    miniGame: {
      type: 'claw',
      targetPrizes: 3,
      prompt: 'Mueve la garra arcade pastel y atrapa 3 peluches pixelados de nuestra historia.',
    },
    letter: {
      greeting: 'En modo juego,',
      title: 'De Mario Kart y libros de misterio al fútbol',
      paragraphs: [
        'Tú con tu Mario Kart y tus historias de Into the Pit que te atrapan horas enteras; yo con mis partidos de fútbol, Uncharted y eventos en vivo donde hasta paso rabia si algo no sale.',
        'Aunque juguemos cosas distintas, me encanta que ninguno juzga los gustos del otro y siempre nos contamos emocionados qué pasó en nuestra partida.',
      ],
      postscript: 'P.D. La próxima revancha en Mario Kart te toca dejarme ganar al menos una.',
      signature: 'Jugador 2 listo,',
      photos: [
        {
          src: '/photos/day-19.jpg',
          alt: 'Recuerdo nuestro del día 19',
          caption: 'Jugador 1 y Jugador 2 en la mejor partida de todas.',
        },
      ],
    },
  },
  {
    day: 20,
    dateLabel: '20 de Diciembre',
    boxHint: 'Un día a tu medida',
    theme: 'vanilla',
    svgScene: 'steaming-mug',
    miniGame: {
      type: 'unscramble',
      word: 'HELADOS',
      clue: 'El postre frío que siempre le gana al café en cualquiera de nuestras salidas.',
    },
    letter: {
      greeting: 'Para consentirte sin límites,',
      title: 'Un día entero diseñado por ti',
      paragraphs: [
        'Faltan cuatro días para Nochebuena y quiero dejarte un comodín total: un día en el que tú decides absolutamente todo el itinerario, desde la hora de vernos hasta qué comemos, qué vemos y qué hacemos.',
        'Puede ser salida a comer torta fría y helados, tarde de películas en casa o simplemente descansar juntos sin tareas encima.',
      ],
      signature: 'A tu entera orden,',
      photos: [
        {
          src: '/photos/day-20.jpg',
          alt: 'Recuerdo nuestro del día 20',
          caption: 'Cualquier plan contigo se vuelve mi favorito.',
        },
      ],
      coupon: {
        code: 'TU-DIA-20',
        title: 'Vale por un día elegido por ti',
        description: 'Tú mandas al 100%: paseo, comida favorita, cine, helado o descanso total juntos.',
        validUntil: 'Sin fecha de caducidad',
      },
    },
  },
  {
    day: 21,
    dateLabel: '21 de Diciembre',
    boxHint: 'Comunes y opuestos',
    theme: 'rose',
    svgScene: 'music-notes',
    miniGame: {
      type: 'melody',
      rounds: 3,
      prompt: 'Toca la melodía romántica en la caja musical para abrir el sobre veintiuno.',
    },
    letter: {
      greeting: 'Pensando en nosotros,',
      title: 'Lo que nos une y lo que nos hace distintos',
      paragraphs: [
        'A veces la gente cree que para quererse bien hay que ser idénticos en todo, pero contigo aprendí justo lo contrario: nos unen las ganas de cuidarnos, las risas, el cine, las arepas y la playa, y nos enriquecen nuestras diferencias en música, libros y manías.',
        'Me encanta aprender de lo que te apasiona y sentir que contigo siempre puedo ser yo mismo sin máscaras.',
      ],
      signature: 'Eligiéndote cada día,',
      photos: [
        {
          src: '/photos/day-21.jpg',
          alt: 'Recuerdo nuestro del día 21',
          caption: 'Lo mucho que me gusta cómo nos complementamos.',
        },
      ],
      song: {
        title: 'Until I Found You',
        artist: 'Stephen Sanchez',
        note: 'Para recordarte lo bonito que ha sido coincidir y caminar juntos.',
      },
    },
  },
  {
    day: 22,
    dateLabel: '22 de Diciembre',
    boxHint: 'Mi foto favorita',
    theme: 'peach',
    svgScene: 'orbiting-hearts',
    miniGame: {
      type: 'catch',
      prompt: 'Atrapa 10 corazones pixelados antes de abrir la carta veintidós.',
      targetCount: 10,
      charm: 'heart',
    },
    letter: {
      greeting: 'Guardando recuerdos,',
      title: 'Nuestras fotos favoritas y lo que viene',
      paragraphs: [
        'Cada vez que me mandas una foto y dices "esta es mi foto favorita", o cuando repasamos las fotos en las que salimos riéndonos juntos, siento que estamos armando un álbum que vale oro.',
        'Me emociona muchísimo todo lo que viene para nosotros el próximo año: nuevas metas en la universidad, más paseos entre Guatire y Caracas y muchísimas más fotos juntos.',
      ],
      highlightQuote: 'Mis fotos favoritas siempre son en las que estás tú sonriendo a mi lado.',
      signature: 'Ilusionado contigo,',
      photos: [
        {
          src: '/photos/day-22.jpg',
          alt: 'Recuerdo nuestro del día 22',
          caption: 'Una más para nuestro álbum favorito.',
        },
      ],
    },
  },
  {
    day: 23,
    dateLabel: '23 de Diciembre',
    boxHint: 'Víspera contigo',
    theme: 'lavender',
    svgScene: 'spinning-snowflake',
    miniGame: {
      type: 'scratch',
      prompt: 'Raspa la penúltima tarjeta antes del gran cierre de mañana.',
      hiddenPhrase: 'Te amo demasiado',
    },
    letter: {
      greeting: 'Víspera de Nochebuena,',
      title: 'A un paso del sobre veinticuatro',
      paragraphs: [
        'Mañana cerramos este calendario, pero hoy quería disfrutar la calma de saber que llegamos hasta aquí juntos, después de tantos mensajes, exámenes, abrazos y tardes compartidas.',
        'Gracias por abrir cada cajita con ilusión. Mañana te espera la última sorpresa y un recuerdo bonito para guardar.',
      ],
      postscript: 'P.D. Te amo muchísimo, nunca lo olvides.',
      signature: 'Contando las horas para mañana,',
      photos: [
        {
          src: '/photos/day-23.jpg',
          alt: 'Recuerdo nuestro del día 23',
          caption: 'A un día de Navidad, contigo en cada recuerdo.',
        },
      ],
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
      prompt: 'Enciende las cuatro reliquias de nuestra historia para revelar tu insignia final y el recuerdo descargable.',
      finalBadgeTitle: 'Nuestra Historia · 24 Días',
    },
    letter: {
      greeting: 'Mi Niña Hermosa,',
      title: 'Feliz Nochebuena y gracias por ser mi persona favorita',
      paragraphs: [
        'Llegamos al sobre veinticuatro, pero nuestra historia no se cierra en diciembre: apenas seguimos sumando capítulos juntos. Quise hacer este calendario pensando en cada cosa tuya que amo —tu risa, tu ternura, tus dibujos, tus libros, tus canciones y hasta nuestras diferencias más graciosas.',
        'Gracias por tu paciencia, por acompañarme en los días buenos y en los complicados, por hacer que cada salida por un helado o cada llamada nocturna valga tanto para mí.',
        'Te deseo una Navidad preciosa junto a tu familia, llena de paz y alegría. Te amo muchísimo, hoy y todos los días que nos quedan por vivir juntos.',
      ],
      highlightQuote: 'Veinticuatro sobres después, sigues siendo el mejor regalo de mi vida.',
      postscript: 'P.D. Feliz Navidad, mi niña linda. Ahora ve por tu abrazo real.',
      signature: 'Con todo mi corazón, Santiago',
      photos: [
        {
          src: '/photos/day-24.jpg',
          alt: 'Recuerdo nuestro del día 24',
          caption: 'Feliz Navidad, mi niña hermosa. Por muchos diciembres más juntos.',
        },
      ],
    },
  },
];
