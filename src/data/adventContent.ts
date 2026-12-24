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
    'Veinticuatro sobres con jueguitos y cartas hechas pensando en nosotros, en nuestras risas y en todo lo que compartimos.',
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
        'Quise empezar diciembre haciéndote algo distinto y bien nuestro. Son veinticuatro sobres con cositas reales de nosotros, de lo que nos hace reír hasta tarde y de todos esos detalles tuyos que me encantan.',
        'Cada día vas a tener un jueguito antes de abrir la carta. Ábrelo con calma cuando tengas un ratico, y acuérdate que incluso en los días más ocupados siempre estás en mi mente.',
      ],
      highlightQuote: 'Me encanta todo de ti: tu sonrisa, tu mirada, tu voz y tu forma tan linda de querer.',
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
    svgScene: 'icecream-swirl',
    miniGame: {
      type: 'sweetstack',
      targetScoops: 5,
      prompt: 'Arma una copa de 5 bolas de helado pastel bien dulces (¡y esquiva el café!).',
    },
    letter: {
      greeting: 'Hola, mi niña linda,',
      title: 'Cero café, puro helado o chocolate dulce',
      paragraphs: [
        'Vamos a dejar algo claro desde el segundo día. Aquí no vas a ver ni una sola invitación a tomar café, porque tú sabes que no me gusta para nada. Lo nuestro es mil veces mejor, como salir por unos buenos helados, pedir una torta fría bien dulce o tomarnos un chocolate calientito.',
        'Sea pasando por Mikonos, dando una vuelta por el Sambil o simplemente sentándonos a hablar de cualquier locura con algo rico en la mano, cualquier plan dulce contigo me encanta.',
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
    svgScene: 'vinyl-turntable',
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
        'No tenemos que escuchar exactamente la misma música para que a mí me haga feliz verte así de emocionada cada vez que me mandas una canción tuya.',
      ],
      highlightQuote: 'Con solo ver lo emocionada que te pones contándome de un video nuevo, ya esa canción también me cae bien.',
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
    svgScene: 'cinema-clapper',
    miniGame: {
      type: 'constellation',
      prompt: 'Une las 5 estrellas en orden para iluminar nuestra entrada al cine.',
      shape: 'star',
    },
    letter: {
      greeting: 'Para mi compañera de butaca,',
      title: 'De Mario y Marvel hasta maratón de Spider-Man',
      paragraphs: [
        'Me encanta cuadrar salidas al cine contigo, desde revisar las funciones en Cines Unidos hasta hacer cuentas para ir a ver Mario o Marvel, o armarte la guía de las pelis de Spider-Man (Homecoming y Far From Home) para que llegues entendiendo toda la historia.',
        'No importa si la película es nueva o si terminamos repasando escenas en casa. Lo mejor de la función siempre es sentarme a tu lado y comentar todo cuando salimos.',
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
    svgScene: 'tropical-juice',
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
        'Todavía me da risa acordarme de la noche que se me escapó escribirte "jugo" en vez de "juego" y tú toda seria trataste de adivinar The Last of Us mientras yo hablaba de Uncharted 3 y 4... o bueno, de un buen jugo de cambur, mango o fresa.',
        'Entre tus partidas, mis juegos de aventura y los errores escribiendo rápido que terminan en carcajadas, nunca nos faltan anécdotas tontas para reírnos.',
      ],
      highlightQuote: 'Hasta cuando me equivoco escribiendo rápido terminamos sacando un chiste nuevo.',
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
    svgScene: 'streak-flame',
    miniGame: {
      type: 'rhythm',
      targetHits: 8,
      prompt: 'Toca cada carril cuando la nota pastel pase por la banda dorada.',
    },
    letter: {
      greeting: 'Amor, no se te olvide,',
      title: 'Nuestros TikToks, la racha y "esta va para nuestra boda"',
      paragraphs: [
        'No importa si se fue la luz, si el internet está lento o si ya estamos cayéndonos de sueño, siempre aparece el mensaje sagrado de "amor, la racha" para no dejar morir nuestra cadenita diaria.',
        'Pero mi parte favorita de pasar horas mandándonos videos es cuando sale una canción linda y me escribes sin dudarlo "esta canción va para nuestra boda".',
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
    svgScene: 'crescent-cradle',
    miniGame: {
      type: 'lovemeter',
      prompt: 'Toca el corazón pixelado para cargar todo el cariño de nuestras llamadas.',
      targetTaps: 14,
    },
    letter: {
      greeting: 'Para mi niña linda,',
      title: 'Los "ya llegué" y las llamadas antes de dormir',
      paragraphs: [
        'Si alguien viera nuestro chat pensaría que lo que más mandamos es la luna de buenas noches y los mensajes de "ya llegué bien a la casa". Cuidarnos así durante el día es una de las cosas más lindas que tenemos.',
        'Sea una llamada larga o una videollamada rápida para vernos un ratico antes de dormir, hablar contigo siempre me arregla cualquier día pesado.',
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
    svgScene: 'sushi-bento',
    miniGame: {
      type: 'order',
      rounds: 3,
      prompt: 'Arma 3 bandejas en orden siguiendo el ticket para descubrir tu vale de hoy.',
    },
    letter: {
      greeting: 'Para cuando tengamos hambre,',
      title: 'Nuestro menú oficial de salidas',
      paragraphs: [
        'Cuando toca decidir qué comer afuera, hay dos opciones que nunca fallan con nosotros, unos buenos roles de sushi o ir por hamburguesas después de caminar por el centro comercial.',
        'No hace falta el restaurante más caro del mundo. Contigo hasta sentarnos a comer tranquilos y hablar de cómo nos fue en la semana sabe mejor.',
      ],
      highlightQuote: 'Cualquier salida sencilla contigo termina siendo mi plan favorito de la semana.',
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
    svgScene: 'open-storybook',
    miniGame: {
      type: 'constellation',
      prompt: 'Conecta los 6 puntos para trazar la luna de tus lecturas nocturnas.',
      shape: 'moon',
    },
    letter: {
      greeting: 'Para mi lectora nocturna,',
      title: 'Tus libros, tus colores pastel y tus estrellas',
      paragraphs: [
        'Aunque a veces algún libro te saque de quicio o te tenga leyendo hasta tarde, me encanta cómo te metes de lleno en cada historia y los detallitos que te gustan, como esas pegatinas de estrellas y luna que brillan en la oscuridad.',
        'También me acuerdo siempre de lo mucho que te gustan el azul pastel y el morado suave, colores tranquilos y bonitos que combinan demasiado contigo.',
      ],
      signature: 'Admirando tu mundo,',
      photos: [
        {
          src: '/photos/day-09.jpg',
          alt: 'Recuerdo nuestro del día 9',
          caption: 'Como las estrellas que iluminan cada historia tuya.',
        },
      ],
    },
  },
  {
    day: 10,
    dateLabel: '10 de Diciembre',
    boxHint: 'Tus dibujos bonitos',
    theme: 'vanilla',
    svgScene: 'artist-easel',
    miniGame: {
      type: 'pixelpaint',
      pattern: 'heart',
      prompt: 'Pinta este cuadrito pixel-art deslizando tu dedo en honor a tus dibujos tan lindos.',
    },
    letter: {
      greeting: 'Para la artista de la relación,',
      title: 'Nunca vuelvas a dudar de cómo dibujas',
      paragraphs: [
        'Cada vez que me muestras un dibujo tuyo y te pones exigente diciendo que no te quedó perfecto, me dan ganas de recordarte lo mucho que me gustan tus trazos y la paciencia que le pones a cada detalle.',
        'A mí también me encanta dibujar y hacer cosas creativas contigo, y verte orgullosa de lo que haces con tus propias manos siempre me hace sonreír.',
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
    svgScene: 'retro-tv',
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
        'Siempre me da risa esa diferencia nuestra. Tú disfrutas ver resúmenes de películas en YouTube y me cuentas el final sin miedo para decidir si la ves, mientras yo trato de esquivar cualquier spoiler para llegar en blanco.',
        'Al final siempre terminamos negociando, tú me cuentas lo que te gustó toda emocionada y yo termino viendo tu serie o película solo para poder comentarla contigo.',
      ],
      highlightQuote: 'Aunque veamos las pelis al revés, siempre encontramos la forma de compartir el mismo sillón.',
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
    svgScene: 'golden-arepa',
    miniGame: {
      type: 'memory',
      prompt: 'Empareja los 4 motivos pastel para desbloquear tu comida favorita.',
      pairs: 4,
    },
    letter: {
      greeting: 'Para la fan número uno de las arepas (guiño, guiño),',
      title: 'La famosa arepa con mantequilla, queso y jugo bien frío',
      paragraphs: [
        'Según los archivos oficiales y súper confiables de nuestra historia, todos sabemos "sin dudarlo" cuál es tu comida favorita, unas buenas arepas calientitas con bastante mantequilla y queso... porque obvio es tu obsesión número uno y jamás dirías lo contrario.',
        'Eso sí, lo del café no es chiste, aquí el café sigue vetado de por vida. Mejor un jugo natural bien frío o algo dulce, aunque sea para reírnos un rato de este "antojo" tan legendario que nos inventamos.',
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
    svgScene: 'soundwave-envelope',
    miniGame: {
      type: 'unscramble',
      word: 'STICKERS',
      clue: 'Lo que más nos mandamos en WhatsApp para responder casi cualquier cosa.',
    },
    letter: {
      greeting: 'Conversando sin parar,',
      title: 'Nuestros audios largos y mil stickers por día',
      paragraphs: [
        'Si algo describe nuestro chat es que nunca nos quedamos sin tema. Podemos pasar de mandarnos cinco stickers seguidos por una tontería a grabarnos audios larguísimos contándonos todo el día como si fuera nuestro propio podcast.',
        'Me encanta escuchar tus audios cuando voy por ahí o al terminar el día. Escuchar tu voz siempre me alegra de una vez.',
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
    },
  },
  {
    day: 14,
    dateLabel: '14 de Diciembre',
    boxHint: 'Meta universitaria',
    theme: 'mint',
    svgScene: 'grad-planet',
    miniGame: {
      type: 'pixelpaint',
      pattern: 'flower',
      prompt: 'Pinta esta florecita pixel-art para celebrar todo lo que lograste este año.',
    },
    letter: {
      greeting: 'Orgulloso de ti,',
      title: 'De los informes y exposiciones hasta la universidad',
      paragraphs: [
        'He estado ahí contigo viendo cada examen de química, física y matemáticas, las láminas, las leyes de Mendel, los informes de laboratorio, los proyectos y ahora tu etapa en la universidad.',
        'Me da muchísimo orgullo ver todo lo que te esfuerzas, cómo resuelves hasta las materias más pesadas y cómo igual sacas tiempo para contarme si hubo karaoke en la universidad o alguna anécdota buena del día.',
      ],
      highlightQuote: 'Verte crecer y lograr todo lo que te propones me hace sentir demasiado orgulloso de ti.',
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
    svgScene: 'crystal-prism',
    miniGame: {
      type: 'scratch',
      prompt: 'Raspa este sello especial del día quince para revelar tu mensaje.',
      hiddenPhrase: 'Feliz cumplemes quince',
    },
    letter: {
      greeting: 'Feliz día quince, mi amor,',
      title: 'Tres años eligiéndonos',
      paragraphs: [
        'Cada día 15 es especial para nosotros. Mirar atrás y pensar que ya son tres años juntos, sumando historias, paciencia y cariño, me hace sonreír muchísimo.',
        'Gracias por aguantarme tanto, por crecer conmigo y por hacer que cada cumplemes se siga sintiendo tan bonito como los primeros.',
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
      type: 'bloom',
      targetBlooms: 6,
      prompt: 'Riega las 6 macetitas pastel para hacer florecer tu jardín secreto.',
    },
    letter: {
      greeting: 'Para la dueña de mis flores,',
      title: 'Flores bonitas y Spotify en aleatorio',
      paragraphs: [
        'Me acuerdo perfecto de lo feliz que te pones cuando te regalo flores, y lo hermosa que te ves cuando me mandas foto con ellas o con tu pantalón de flores. Te quedan demasiado bien.',
        'Y también me da risa cuando me preguntas qué hago escuchando tal artista y te tengo que confesar que es Spotify en aleatorio... aunque casi siempre prefiero escuchar lo que tú me recomiendas.',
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
    svgScene: 'beach-sunwave',
    miniGame: {
      type: 'pop',
      targetPops: 10,
      prompt: 'Explota 10 burbujitas pastel flotantes para recordar nuestros días de sol.',
    },
    letter: {
      greeting: 'Soñando con el agua,',
      title: 'Días de playa, piscina y cero preocupaciones',
      paragraphs: [
        'Entre el calor, el viaje en familia y las ganas de despejarnos un rato, nuestros días de playa y piscina siempre dejan los mejores recuerdos. Meternos al agua juntos, reírnos de cómo nos queda el cabello y volver cansados pero felices.',
        'Ojalá muy pronto nos toque otra escapada así de buena para desconectarnos un día entero.',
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
    boxHint: 'Fotos de mi perrita',
    theme: 'lavender',
    svgScene: 'pet-duo',
    miniGame: {
      type: 'peekaboo',
      targetPets: 8,
      prompt: 'Acaricia 8 perritos y gatitos cuando se asomen (prometo que no es otra tarea de gatos).',
    },
    letter: {
      greeting: 'Hablando de peluditos,',
      title: 'Las fotos de mi perrita y tu trauma con los gatos',
      paragraphs: [
        'A los dos nos encantan los perros, por eso siempre te ando mandando fotos de mi perrita apenas hace cualquier cara graciosa o se acomoda a dormir. Me encanta ver cómo te derrites cada vez que te llegan sus fotos.',
        'Con los gatos en cambio la historia es otra... todavía me da demasiada risa que quedaras traumada con ellos por aquel trabajo donde te tocó hacer un montón de composiciones de gatos sin parar. Ya con eso cumpliste tu cuota de gatos para toda la vida.',
      ],
      highlightQuote: 'Aquí somos team perritos de corazón, y prometo seguir llenándote el chat con fotos de mi perrita.',
      signature: 'Mandándote otra foto de mi perrita,',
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
    svgScene: 'arcade-cube',
    miniGame: {
      type: 'claw',
      targetPrizes: 3,
      prompt: 'Mueve la garra arcade pastel y atrapa 3 peluches pixelados de nuestra historia.',
    },
    letter: {
      greeting: 'En modo juego,',
      title: 'De Mario Kart y libros de misterio al fútbol',
      paragraphs: [
        'Tú con tu Mario Kart y tus historias de Into the Pit que te atrapan horas enteras, y yo con mis partidos de fútbol, Uncharted y eventos en vivo donde hasta paso rabia si algo no sale bien.',
        'Aunque juguemos cosas distintas, me encanta que ninguno juzga los gustos del otro y siempre nos contamos emocionados qué pasó en cada partida.',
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
    svgScene: 'bouncing-gift',
    miniGame: {
      type: 'unscramble',
      word: 'HELADOS',
      clue: 'El postre frío que siempre le gana al café en cualquiera de nuestras salidas.',
    },
    letter: {
      greeting: 'Para consentirte sin límites,',
      title: 'Un día entero diseñado por ti',
      paragraphs: [
        'Faltan cuatro días para Nochebuena y quería dejarte un comodín total. Un día entero en el que tú decides absolutamente todo, desde la hora de vernos hasta qué comemos, qué vemos y qué hacemos.',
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
    svgScene: 'orbiting-hearts',
    miniGame: {
      type: 'melody',
      rounds: 3,
      prompt: 'Toca la melodía romántica en la caja musical para abrir el sobre veintiuno.',
    },
    letter: {
      greeting: 'Pensando en nosotros,',
      title: 'Lo que nos une y lo que nos hace distintos',
      paragraphs: [
        'A veces la gente cree que para quererse bien hay que ser idénticos en todo, pero contigo aprendí justo lo contrario. Nos unen las ganas de cuidarnos, las risas, el cine, la playa y nuestras salidas, y hasta nuestras diferencias en música, libros y manías terminan haciéndonos reír.',
        'Me encanta conocer lo que te gusta y sentir que contigo siempre puedo ser yo mismo en confianza.',
      ],
      signature: 'Eligiéndote cada día,',
      photos: [
        {
          src: '/photos/day-21.jpg',
          alt: 'Recuerdo nuestro del día 21',
          caption: 'Lo mucho que me gusta cómo nos complementamos.',
        },
      ],
    },
  },
  {
    day: 22,
    dateLabel: '22 de Diciembre',
    boxHint: 'Mi foto favorita',
    theme: 'peach',
    svgScene: 'polaroid-camera',
    miniGame: {
      type: 'slidepuzzle',
      prompt: 'Ordena las fichas pastel del 1 al 8 para armar el recuerdo del día veintidós.',
    },
    letter: {
      greeting: 'Guardando recuerdos,',
      title: 'Nuestras fotos favoritas y lo que viene',
      paragraphs: [
        'Cada vez que me mandas una foto y dices "esta es mi foto favorita", o cuando vemos las fotos en las que salimos riéndonos juntos, siento que estamos armando el mejor álbum del mundo.',
        'Me emociona muchísimo todo lo que viene para nosotros el próximo año, nuevas metas en la universidad, más paseos entre Guatire y Caracas y muchísimas más fotos juntos.',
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
    svgScene: 'snow-globe',
    miniGame: {
      type: 'catch',
      prompt: 'Atrapa 8 corazones pixelados en la víspera del gran cierre de mañana.',
      targetCount: 8,
      charm: 'heart',
    },
    letter: {
      greeting: 'Víspera de Nochebuena,',
      title: 'A un paso del sobre veinticuatro',
      paragraphs: [
        'Mañana cerramos este calendario, pero hoy quería disfrutar la calma de saber que llegamos hasta aquí juntos, después de tantos mensajes, exámenes, abrazos y tardes compartidas.',
        'Gracias por abrir cada cajita con tanta ilusión. Mañana te espera la última sorpresa y un recuerdo bonito para guardar.',
      ],
      postscript: 'P.D. No sabes lo mucho que te amo, nunca lo olvides.',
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
    svgScene: 'christmas-carousel',
    miniGame: {
      type: 'finale',
      prompt: 'Enciende las cuatro reliquias de nuestra historia para revelar tu insignia final y el recuerdo descargable.',
      finalBadgeTitle: 'Nuestra Historia · 24 Días',
    },
    letter: {
      greeting: 'Mi Niña Hermosa,',
      title: 'Feliz Nochebuena y gracias por ser mi persona favorita',
      paragraphs: [
        'Llegamos al sobre veinticuatro, pero esto no se acaba con diciembre. Quise hacer este calendario pensando en todo lo que amo de ti, tu risa, tu ternura, tus dibujos, tus libros, tus canciones y hasta nuestras diferencias más graciosas.',
        'Gracias por tu paciencia, por acompañarme en los días buenos y en los complicados, y por hacer que cada salida por un helado o cada llamada en la noche valga tanto para mí.',
        'Te deseo una Navidad preciosa junto a tu familia, llena de paz y alegría. Te amo muchísimo, hoy y siempre, mi niña hermosa.',
      ],
      highlightQuote: 'Veinticuatro sobres después, sigues siendo lo mejor que me ha pasado.',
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
