export type NodeCategory = 'concepto' | 'apuesta' | 'proyecto';

export type SessionId = 'sep23' | 'oct07' | 'oct21' | 'nov04';

export type EdgeKind = 'fundamenta' | 'tensiona' | 'deriva';

export type MicroLabType =
  | 'kite-rhythm'
  | 'agency-levels'
  | 'literal-vs-expressive'
  | 'subtraction-mechanics'
  | 'gesture-to-meaning';

export interface QuoteItem {
  text: string;
  speaker: string;
  sessionLabel: string;
}

export interface ConceptNode {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
  category: NodeCategory;
  categoryLabel: string;
  sessions: SessionId[];
  sessionSpan: string;
  subtitle: string;
  x: number;
  y: number;
  summary: string[];
  betOrFinding: string;
  keyTakeaways: string[];
  quotes: QuoteItem[];
  microLab?: MicroLabType;
  linkedProjectId?: string;
}

export interface ConceptEdge {
  id: string;
  from: string;
  to: string;
  kind: EdgeKind;
  label: string;
}

export interface SessionRecord {
  id: SessionId;
  number: string;
  dateLabel: string;
  title: string;
  centralQuestion: string;
  synthesis: string;
  demosAndReferences: {
    name: string;
    detail: string;
    /** Dirección de la demo publicada */
    url?: string;
  }[];
  featuredNodeIds: string[];
}

export interface StudentProject {
  id: string;
  author?: string;
  title: string;
  medium: string;
  nodeId: string;
  centralBet: string;
  evolution: string;
  keyShift: string;
  openTension: string;
  relatedConcepts: string[];
}

export const CATEGORY_LABELS: Record<NodeCategory, string> = {
  concepto: 'Fundamento conceptual',
  apuesta: 'Apuesta metodológica',
  proyecto: 'Proyecto / Prototipo',
};

export const EDGE_KIND_LABELS: Record<EdgeKind, string> = {
  fundamenta: 'Fundamenta',
  tensiona: 'Tensiona / cuestiona',
  deriva: 'Deriva en',
};

export const SESSION_FILTERS: { id: SessionId | 'todas'; label: string }[] = [
  { id: 'todas', label: 'Todas las sesiones' },
  { id: 'sep23', label: '23 Sep' },
  { id: 'oct07', label: '07 Oct' },
  { id: 'oct21', label: '21 Oct' },
  { id: 'nov04', label: '04 Nov' },
];

export const CONCEPT_NODES: ConceptNode[] = [
  /* ── NÚCLEO: FUNDAMENTOS CONCEPTUALES ── */
  {
    id: 'n1',
    order: 1,
    title: 'El gesto dotado de sentido',
    shortTitle: 'El gesto con sentido',
    category: 'concepto',
    categoryLabel: 'Fundamento',
    sessions: ['sep23', 'oct07', 'nov04'],
    sessionSpan: '23 Sep – 04 Nov',
    subtitle: 'Qué hace el cuerpo y qué significa',
    x: 620,
    y: 415,
    summary: [
      'En las cuatro sesiones, la pregunta por las herramientas ("qué motor usar o cómo programar") cedió lugar a otra: qué gesto le pedimos al cuerpo o a la mano de quien participa y cómo ese gesto produce sentido.',
      'Un clic, sostener dos dedos frente a la cámara, cruzar una cortina o hacer scroll valen por la coherencia entre la acción física, la respuesta del sistema y la metáfora que construyen.',
    ],
    betOrFinding:
      'Antes de diseñar pantallas o sensores, definir la acción mínima del participante y qué cambia cuando la hace.',
    keyTakeaways: [
      'Un gesto mínimo (un clic rítmico, el silencio del cuerpo, sostener la mirada) sostiene un relato cuando responde a reglas claras.',
      'Cada soporte —web, VR, instalación física o Kinect— habilita un repertorio distinto de gestos.',
      'Subvertir un gesto cotidiano (como usar el scroll para regular la lluvia) mostró que la mecánica ya cuenta algo.',
    ],
    quotes: [
      {
        text: 'Un gesto sencillo, que en este caso es el clic, se llena de significado porque ustedes definen unas reglas, y esas reglas determinan la manera en la que la persona interpreta el resultado.',
        speaker: 'William Montoya',
        sessionLabel: 'Sesión de cierre · 04 Nov',
      },
      {
        text: 'Lo que nos hace falta es el gesto: qué le vamos a pedir al usuario que haga y cómo eso va a modificar el sistema que estás creando.',
        speaker: 'William Montoya',
        sessionLabel: 'Sesión 3 · 21 Oct',
      },
    ],
    microLab: 'gesture-to-meaning',
  },
  {
    id: 'n2',
    order: 2,
    title: 'Mundos posibles con reglas internas',
    shortTitle: 'Mundos con reglas',
    category: 'concepto',
    categoryLabel: 'Fundamento',
    sessions: ['oct07', 'oct21', 'nov04'],
    sessionSpan: '07 Oct – 04 Nov',
    subtitle: 'De piezas aisladas a sistemas coherentes',
    x: 355,
    y: 315,
    summary: [
      'Una obra interactiva funciona como un mundo con lógica propia. Cuando quien participa entiende qué responde a qué y con qué consecuencias, empieza a leer la intención de la pieza.',
      'A partir de Speculative Everything y Computers as Theatre, el laboratorio trabajó la interfaz como escena temporal: imaginar mundos alternos para hacer visibles tensiones del mundo real.',
    ],
    betOrFinding:
      'Tratar las reglas como la gramática que hace legible la intención autoral.',
    keyTakeaways: [
      'Estado inicial, acciones posibles y efectos visibles bastan para definir un mundo interactivo.',
      'El diseño especulativo saca el proyecto de la literalidad y permite ensayar otras formas de cohabitar o percibir.',
      'En el documento de principios del proyecto de la flora nativa, las reglas definen la ética de la relación entre humanos y no humanos.',
    ],
    quotes: [
      {
        text: 'Nosotros estamos creando mundos o sistemas. Lo que ustedes crean es una serie de reglas que, al momento en que la persona las asimila, empiezan a construir un significado.',
        speaker: 'William Montoya',
        sessionLabel: 'Sesión 2 · 07 Oct',
      },
    ],
  },
  {
    id: 'n3',
    order: 3,
    title: 'Del arco dramático a la tríada interactiva',
    shortTitle: 'Tríada interactiva',
    category: 'concepto',
    categoryLabel: 'Fundamento',
    sessions: ['sep23', 'oct07'],
    sessionSpan: '23 Sep – 07 Oct',
    subtitle: 'Cómo cambia la narrativa frente al audiovisual lineal',
    x: 455,
    y: 575,
    summary: [
      'Al analizar The Blue Umbrella (Pixar) en la primera sesión, apareció la diferencia entre cine y experiencia interactiva: en el audiovisual lineal, el autor controla el plano, la duración y el clímax.',
      'En lo interactivo, el relato depende de tres términos: qué hace quien participa, qué devuelve el sistema y qué interpreta la persona.',
    ],
    betOrFinding:
      'Pasar del guion lineal ("qué pasa primero y qué después") a diseñar la relación entre acción, respuesta e interpretación.',
    keyTakeaways: [
      'Un mismo referente audiovisual (The Blue Umbrella) genera experiencias web opuestas según el punto de partida interactivo: saltar entre puntos de vista, graduar la lluvia con el scroll o revelar personalidades ocultas.',
      'Como no se controla cómo actuará quien participa, conviene diseñar condiciones de exploración en vez de un recorrido único.',
    ],
    quotes: [
      {
        text: 'Mientras que en lo audiovisual hay un principio y un final con un pico, en lo interactivo casi que se construye la historia en torno a qué hace el usuario, qué le responde el sistema y qué interpreta.',
        speaker: 'William Montoya',
        sessionLabel: 'Sesión 1 · 23 Sep',
      },
    ],
  },
  {
    id: 'n4',
    order: 4,
    title: 'Tres niveles de agencia y participación',
    shortTitle: 'Niveles de agencia',
    category: 'concepto',
    categoryLabel: 'Fundamento',
    sessions: ['sep23'],
    sessionSpan: '23 Sep',
    subtitle: 'Revelar, experimentar y construir significado',
    x: 775,
    y: 540,
    summary: [
      'Para responder por qué hacer una obra interactiva en lugar de un documental, un pódcast o un video, el laboratorio usó tres niveles de agencia. No son excluyentes y sirven para decidir cuánto poder de transformación tiene quien participa.',
      'Van de recorrer capas ya dispuestas (revelar), a vivir en el cuerpo una metáfora (experimentar), hasta alterar el sistema y producir sentido propio (construir significado).',
    ],
    betOrFinding:
      'Definir el rol del participante (espectador de un performance, explorador o co-creador) evita que la interactividad sea decorativa.',
    keyTakeaways: [
      'Nivel 1 · Revelar: el clic o desplazamiento destapa capas ocultas de una historia existente.',
      'Nivel 2 · Experimentar: la mecánica traduce una condición corporal o emocional (como el peso del duelo o la desorientación lumínica).',
      'Nivel 3 · Construir significado: la acción del usuario transforma el entorno y deja la interpretación abierta.',
    ],
    quotes: [
      {
        text: 'El papel que le damos al usuario, qué tanto poder le entregamos, es lo que determina el tipo de interacción que estamos proponiendo.',
        speaker: 'William Montoya',
        sessionLabel: 'Sesión 1 · 23 Sep',
      },
    ],
    microLab: 'agency-levels',
  },

  /* ── APUESTAS METODOLÓGICAS (agrupadas junto a los conceptos con los que dialogan) ── */
  {
    id: 'n5',
    order: 5,
    title: 'Lo literal frente a lo expresivo',
    shortTitle: 'Literal vs. expresivo',
    category: 'apuesta',
    categoryLabel: 'Apuesta',
    sessions: ['oct07', 'oct21', 'nov04'],
    sessionSpan: '07 Oct – 04 Nov',
    subtitle: 'Cambiar la simulación literal por metáfora',
    x: 790,
    y: 235,
    summary: [
      'Varios proyectos partieron de investigación científica o territorial —ecolocalización de murciélagos, visión ultravioleta de abejas, cartografía urbana— y al principio intentaron reproducir el fenómeno al pie de la letra.',
      'En el laboratorio se apostó por la licencia autoral: en lugar de simular un sensor animal o poner barras de energía de videojuego, construir metáforas que un cuerpo humano pueda entender y sentir incómodas.',
    ],
    betOrFinding:
      'Cambiar indicadores literales (ecos de colores o barras de energía) por recursos perceptuales: visión granulosa, cono de nitidez o sonido filtrado.',
    keyTakeaways: [
      'Un chillido real o el tráfico crudo pueden resultar solo estridentes; mezclar el sonido hace tolerable la incomodidad sin perder tensión.',
      'Un mapa orográfico en lugar del mapa político de Ibagué permite que cualquiera lea el territorio.',
    ],
    quotes: [
      {
        text: 'No estamos buscando crear exactamente lo que es, estamos buscando crear una representación de cómo se siente habitar el mundo desde la perspectiva del murciélago.',
        speaker: 'William Montoya',
        sessionLabel: 'Sesión 3 · 21 Oct',
      },
      {
        text: 'Implementé como una especie de visión granulosa... siento que esa metáfora me ha gustado más que la de los ecos, porque estoy de acuerdo con que era algo muy literal.',
        speaker: 'Estudiante, sesión de cierre',
        sessionLabel: 'Sesión de cierre · 04 Nov',
      },
    ],
    microLab: 'literal-vs-expressive',
  },
  {
    id: 'n6',
    order: 6,
    title: 'Diseñar por sustracción y convergencia',
    shortTitle: 'Diseño por sustracción',
    category: 'apuesta',
    categoryLabel: 'Apuesta',
    sessions: ['oct07', 'nov04'],
    sessionSpan: '07 Oct – 04 Nov',
    subtitle: 'Quitar capas hasta probar la mecánica mínima',
    x: 975,
    y: 420,
    summary: [
      'Al principio, los proyectos transmedia suelen acumular formatos, personajes, subtramas y sensores. Esa divergencia sirve para explorar, pero paraliza el prototipado.',
      'La salida fue diseñar por sustracción: quitar capas hasta quedarse con una sola regla, probar cómo se siente y solo después volver a expandir.',
    ],
    betOrFinding:
      'Una regla bien calibrada vale más que diez interacciones a medias.',
    keyTakeaways: [
      'En el proyecto de la entidad espejo, un universo transmedia completo se condensó en dos gestos opuestos del mouse (clic sostenido frente a toques rápidos, o clic izquierdo frente a derecho).',
      'En el cierre, Alborada mostró que una sola acción preventiva basta para plantear un problema ético.',
    ],
    quotes: [
      {
        text: 'Podemos hacer un primer ejercicio de diseñar por sustracción: dejar lo básico, y a partir de lo básico sí construir la complejidad un poquito.',
        speaker: 'William Montoya',
        sessionLabel: 'Sesión 2 · 07 Oct',
      },
    ],
    microLab: 'subtraction-mechanics',
  },
  {
    id: 'n7',
    order: 7,
    title: 'Inversión de roles y co-asesoría colectiva',
    shortTitle: 'Co-asesoría Sísifo',
    category: 'apuesta',
    categoryLabel: 'Apuesta',
    sessions: ['oct21', 'nov04'],
    sessionSpan: '21 Oct – 04 Nov',
    subtitle: 'El reto Sísifo: asesorar a otro destraba las ideas',
    x: 235,
    y: 675,
    summary: [
      'En la tercera sesión, el docente invirtió los roles: presentó un proyecto inconcluso inspirado en el mito de Sísifo —una mecánica frenética e imposible de ganar en solitario— y pidió a los estudiantes que lo asesoraran para transformarlo en una experiencia cooperativa.',
      'Al asesorar el proyecto de otro desaparece el peso de la responsabilidad individual. En minutos salieron propuestas de coordinación rítmica (moáis de Rapa Nui), equilibrio compartido (Trash Day), aliento colectivo y vuelo de cometa.',
    ],
    betOrFinding:
      'Abrir el laboratorio a la co-asesoría: el docente también prototipa, muestra sus bloqueos y recibe críticas del grupo.',
    keyTakeaways: [
      'Asesorar a otros destraba repertorios que no aparecen frente al proyecto propio.',
      'De las ideas de los estudiantes nació el prototipo La Cometa Compartida presentado en el cierre.',
      'La colaboración dejó de ser solo tema del ejercicio para convertirse en método de trabajo del grupo.',
    ],
    quotes: [
      {
        text: 'Cuando uno está trabajando solo asume que la responsabilidad es totalmente de uno; cuando uno está asesorando, la responsabilidad no es mía y eso libera la capacidad creativa.',
        speaker: 'William Montoya',
        sessionLabel: 'Sesión 3 · 21 Oct',
      },
    ],
  },
  {
    id: 'n8',
    order: 8,
    title: 'Tecnología inútil y recuperación de agencia',
    shortTitle: 'Tecnología inútil',
    category: 'apuesta',
    categoryLabel: 'Apuesta',
    sessions: ['oct21'],
    sessionSpan: '21 Oct',
    subtitle: 'Perderle el miedo a la caja negra técnica',
    x: 185,
    y: 470,
    summary: [
      'Frente a la ansiedad que generan TouchDesigner, Unreal, Arduino o los shaders, el laboratorio trató la tecnología como un material expresivo y no como una barrera.',
      'A partir de las "máquinas inútiles" —como Blendie, la licuadora de Kelly Dobson que gira cuando alguien imita con la voz su motor—, se defendió crear artefactos sin utilidad práctica para cuestionar la relación automática con las herramientas.',
    ],
    betOrFinding:
      'Con herramientas simples y código accesible, el problema deja de ser técnico: lo difícil es decidir qué experiencia vale la pena construir.',
    keyTakeaways: [
      'Una guía básica de componentes Arduino (perillas, sensores de luz, LEDs) basta para pensar respuestas corporales.',
      'Priorizar la experimentación y la duda sobre la calificación.',
      'La intención autoral manda sobre la espectacularidad tecnológica ("no hay que descrestar").',
    ],
    quotes: [
      {
        text: 'Dejemos de tratar la tecnología como algo súper complicado y lejano, y empecemos a verla como una herramienta para expresar una idea o lograr que el usuario viva una experiencia.',
        speaker: 'William Montoya',
        sessionLabel: 'Sesión 3 · 21 Oct',
      },
    ],
  },
  {
    id: 'n9',
    order: 9,
    title: 'Edición, Mago de Oz y prototipado ligero',
    shortTitle: 'Prototipado ligero',
    category: 'apuesta',
    categoryLabel: 'Apuesta',
    sessions: ['oct21', 'nov04'],
    sessionSpan: '21 Oct – 04 Nov',
    subtitle: 'Probar la sensación antes de programar el sistema final',
    x: 865,
    y: 705,
    summary: [
      'Algunas dudas no se resuelven en papel: si funciona el contraste entre ironía y reconstrucción, si un sonido estridente resulta tolerable o si se percibe el cruce de un umbral.',
      'Para comprobarlo se usaron pruebas rápidas: mezclas de audio hechas en minutos, storyboards, pruebas "Mago de Oz" (simular el sistema a mano) y cortes de edición.',
    ],
    betOrFinding:
      'Probar hipótesis antes de tener el montaje completo o el viaje resuelto permite descartar a tiempo lo que se siente forzado.',
    keyTakeaways: [
      'Así como en el montaje audiovisual, en narrativa interactiva también se edita: una idea que funciona en papel puede sobrar en la experiencia.',
      'Tener un plan B viable (como grabar paisajes sonoros en una finca cercana si se cae un viaje) evita que el proyecto se detenga.',
      'Aceptar el error y los fallos técnicos en vivo ("sin drama no hay proyecto") como parte natural del trabajo interactivo.',
    ],
    quotes: [
      {
        text: 'Hay un espacio para editar y decir: esta imagen que me parecía tan potente me sobra. La única manera de saber si funciona es experimentarlo.',
        speaker: 'William Montoya',
        sessionLabel: 'Sesión 3 · 21 Oct',
      },
    ],
  },

  /* ── PROYECTOS Y PROTOTIPOS (cerca de las ideas que los originaron) ── */
  {
    id: 'n10',
    order: 10,
    title: 'Ecolocalización e incomodidad en VR',
    shortTitle: 'Murciélago en VR',
    category: 'proyecto',
    categoryLabel: 'Proyecto',
    sessions: ['sep23', 'oct07', 'oct21', 'nov04'],
    sessionSpan: 'Todas las sesiones',
    subtitle: 'Ruido vehicular en el Valle de Aburrá y gasto energético',
    x: 1035,
    y: 135,
    summary: [
      'El proyecto investiga cómo el ruido vehicular del Valle de Aburrá interfiere en la ecolocalización de un murciélago insectívoro. Busca equilibrar el asombro del vuelo con la incomodidad de la desorientación.',
      'En el laboratorio dejó atrás los ecos como ondas de colores y pasó a una visión granulosa causada por el tráfico, que se despeja en un cono de nitidez cuando el murciélago emite el chillido para cazar polillas.',
    ],
    betOrFinding:
      'Traducir el gasto energético del murciélago —que debe chillar con mayor frecuencia y amplitud— en pérdida de nitidez visual, sin usar barras de energía.',
    keyTakeaways: [
      'Giro: de shaders de ecos coloridos a visión granulosa con cono de nitidez en VR (quad mesh para doble cámara).',
      'Tensión en diseño sonoro: cómo hacer perceptible el choque entre biosonar y tráfico sin agredir auditivamente.',
      'Restricciones técnicas: controlar el mareo en VR (recorrido de 3 a 5 minutos) y resolver el hardware de pruebas.',
    ],
    quotes: [
      {
        text: 'El objetivo no es que simplemente sea algo súper bacano, sino que también en serio incomode un poco para generar conciencia de esa interferencia.',
        speaker: 'Estudiante, proyecto del murciélago',
        sessionLabel: 'Sesión 1 · 23 Sep',
      },
    ],
    linkedProjectId: 'p-murcielago',
  },
  {
    id: 'n11',
    order: 11,
    title: 'Agencia vegetal y cuidado urbano',
    shortTitle: 'Flora nativa',
    category: 'proyecto',
    categoryLabel: 'Proyecto',
    sessions: ['sep23', 'oct07', 'oct21', 'nov04'],
    sessionSpan: 'Todas las sesiones',
    subtitle: 'Relación horizontal y no invasiva con árboles cotidianos',
    x: 255,
    y: 130,
    summary: [
      'El proyecto trabaja con la flora nativa que sobrevive entre el concreto de aceras y parques de Medellín, en lugar de trasladar la experiencia a un bosque.',
      'Pasó de mecánicas iniciales (proyección tipo "raspa y gana", emparejar hojas del suelo o abrazar el árbol) a fijar principios éticos: que la planta tenga agencia y no sufra daño. Incluso cuestionó el abrazo repetido, porque el pisoteo compacta las raíces.',
    ],
    betOrFinding:
      'Diseñar a partir de recorridos con guías en la UdeA, Arví y el Jardín Botánico, y concentrarse en una especie concreta: el árbol pata de vaca.',
    keyTakeaways: [
      'Principio rector: horizontalidad y codependencia humano-planta sin instrumentalizar el ser vivo.',
      'Pregunta abierta: cómo hacer que la acción individual junto al árbol transforme la percepción colectiva en el espacio.',
      'Metodología de campo: entrevistar a quienes guían recorridos para entender cómo cambia la mirada de las personas frente a la flora.',
    ],
    quotes: [
      {
        text: 'La primera consigna es que humanos y plantas viven una relación horizontal de coexistencia; idealmente la planta debe tener agencia para ser cocreadora de la instalación.',
        speaker: 'Estudiante, proyecto de la flora nativa',
        sessionLabel: 'Sesión 3 · 21 Oct',
      },
    ],
    linkedProjectId: 'p-flora',
  },
  {
    id: 'n12',
    order: 12,
    title: 'El umbral y la trampa lumínica',
    shortTitle: 'Trampa lumínica',
    category: 'proyecto',
    categoryLabel: 'Proyecto',
    sessions: ['sep23', 'oct21', 'nov04'],
    sessionSpan: '23 Sep – 04 Nov',
    subtitle: 'Arquitectura hostil y luz artificial desde la abeja',
    x: 540,
    y: 165,
    summary: [
      'El proyecto trasladó una investigación previa sobre abejas nativas del Valle de Aburrá a una instalación espacial en cuatro paredes, centrada en la hostilidad de la arquitectura urbana (ventanales, rejillas, luz artificial nocturna) y la percepción ultravioleta.',
      'Al principio no estaba claro qué acción pedirle al visitante con sensores de movimiento. El giro fue definir un umbral físico: cruzar una cortina morada/ultravioleta para marcar el paso de humano a abeja.',
    ],
    betOrFinding:
      'Mantener una interacción mínima y clara: cruzar el umbral cambia el entorno y desorienta con luz titilante.',
    keyTakeaways: [
      'El umbral físico funciona como regla clara de entrada a otra realidad perceptual.',
      'De la duda técnica (Kinect vs. TouchDesigner) hacia soluciones pragmáticas (webcam con MediaPipe o sensores de proximidad sencillos).',
      'Próximo paso: concretar en storyboard el contraste antes/después del cruce.',
    ],
    quotes: [
      {
        text: 'Hacer como una especie de umbral representado por cortinas moradas relacionadas con el ultravioleta... cuando pasas ese umbral ya sabes que te conviertes en abeja.',
        speaker: 'Estudiante, proyecto de la abeja',
        sessionLabel: 'Sesión 3 · 21 Oct',
      },
    ],
    linkedProjectId: 'p-abeja',
  },
  {
    id: 'n13',
    order: 13,
    title: 'Lo háptico y la huella territorial',
    shortTitle: 'Huella territorial',
    category: 'proyecto',
    categoryLabel: 'Proyecto',
    sessions: ['oct07', 'oct21', 'nov04'],
    sessionSpan: '07 Oct – 04 Nov',
    subtitle: 'Gentrificación, memoria urbana de Ibagué y artefacto táctil',
    x: 1215,
    y: 295,
    summary: [
      'El proyecto parte de la transformación acelerada y la gentrificación de Ibagué. Pasó por recorridos en Google Street View y collages hasta llegar a un guion museográfico para una instalación espacial y táctil.',
      'Combina un mapa en el piso —con luz que pasa de fría y uniforme a cálida y variada— y sonido envolvente que va de la obra en construcción a la vida cotidiana. Un objeto físico permite que cada visitante modifique el espacio y deje una huella distinta.',
    ],
    betOrFinding:
      'Convertir un dispositivo simple (como un apuntador) en un objeto coherente con el relato y reemplazar el mapa político por un relieve orográfico legible para cualquiera.',
    keyTakeaways: [
      'Separación de canales: la luz territorial en el piso y el sonido cotidiano envolvente operan desde fuentes distintas.',
      'Variable colaborativa: cada persona altera la atmósfera de forma distinta y las huellas se acumulan.',
      'Pendiente: diseñar el objeto táctil para que su uso se entienda sin instrucciones largas.',
    ],
    quotes: [
      {
        text: 'Me interesa poder tocar algo, que esa experiencia sea relevante en términos de textura, y que la interacción tenga una variable para que el resultado sea distinto entre una persona y otra.',
        speaker: 'Estudiante, proyecto del territorio',
        sessionLabel: 'Sesión de cierre · 04 Nov',
      },
    ],
    linkedProjectId: 'p-territorio',
  },
  {
    id: 'n14',
    order: 14,
    title: 'Cuerpo sonoro y reconstrucción',
    shortTitle: 'Memoria sonora',
    category: 'proyecto',
    categoryLabel: 'Proyecto',
    sessions: ['sep23', 'oct07', 'oct21'],
    sessionSpan: '23 Sep – 21 Oct',
    subtitle: 'Desplazamiento forzado en Córdoba y tensión del cierre',
    x: 1125,
    y: 745,
    summary: [
      'A partir de entrevistas familiares sobre el desplazamiento de los años 70 en el sur de Córdoba, el proyecto construye una instalación sonora performática con Kinect donde la posición del cuerpo en el espacio delimitado activa el antes rural y el choque de la irrupción militar.',
      'El debate central fue el cierre: frente a la sugerencia externa de terminar en "resiliencia" o en "ironía", se cuestionó la resiliencia entendida como "volver a como estábamos" y se propuso pensar en la reconstrucción cotidiana.',
    ],
    betOrFinding:
      'Priorizar el gesto performático del cuerpo sobre el software; probar con edición si la ironía o la reconstrucción pertenecen a la pieza.',
    keyTakeaways: [
      'Tres tiempos posibles: cotidianidad rural previa → gesto/choque de ruptura → vida transformada después (el café de la mañana, reconstruir la cinta en el piso).',
      'Debate ético sobre el uso de voz en off familiar o actores de voz frente a la fuerza del gesto corporal silencioso.',
      'Plan B: si el viaje a Córdoba se retrasa, grabar el paisaje sonoro en una finca de Antioquia.',
    ],
    quotes: [
      {
        text: 'Tal vez la resiliencia, en este caso, no es un retorno a la normalidad, sino un: transformamos nuestras vidas y seguimos adelante.',
        speaker: 'William Montoya',
        sessionLabel: 'Sesión 2 · 07 Oct',
      },
    ],
    linkedProjectId: 'p-cuerpo-sonoro',
  },
  {
    id: 'n15',
    order: 15,
    title: 'Mecánica del mouse como dualidad',
    shortTitle: 'Entidad espejo',
    category: 'proyecto',
    categoryLabel: 'Proyecto',
    sessions: ['oct07'],
    sessionSpan: '07 Oct',
    subtitle: 'Síndrome del impostor y reglas web de contraste',
    x: 1210,
    y: 540,
    summary: [
      'El proyecto llegó como un universo transmedia en un tablero de Miro. Gira en torno a Mateo, un joven artista vigilado que es reemplazado por su versión idealizada ("la entidad espejo"), y explora la autoexigencia y el síndrome del impostor entre cortometraje, videojuego web y cierre sonoro.',
      'Ante la acumulación de formatos y controles (arrastrar, teclado, clics, cámara), se redujo la mecánica al mouse en web para representar la pugna entre los dos personajes.',
    ],
    betOrFinding:
      'Asignar cada personaje a un gesto del mouse: clic sostenido frente a toques rápidos, o scroll hacia arriba frente a hacia abajo.',
    keyTakeaways: [
      'Pasar de un mapa narrativo expansivo (divergencia) a una regla jugable mínima en 2D/web (convergencia).',
      'La identidad del personaje se expresa en cómo se siente controlar el puntero, no solo en los diálogos.',
    ],
    quotes: [
      {
        text: '¿Qué tal si Mateo se controla con el clic sostenido y la entidad con toques rápidos? Crear reglas que representen la identidad de los personajes.',
        speaker: 'William Montoya',
        sessionLabel: 'Sesión 2 · 07 Oct',
      },
    ],
    linkedProjectId: 'p-entidad-espejo',
  },
  {
    id: 'n16',
    order: 16,
    title: 'La Cometa y Alborada · Prototipos del cierre',
    shortTitle: 'Cometa y Alborada',
    category: 'proyecto',
    categoryLabel: 'Prototipos',
    sessions: ['oct21', 'nov04'],
    sessionSpan: '21 Oct – 04 Nov',
    subtitle: 'Dos prototipos sobre ritmo, colaboración y cuidado',
    x: 495,
    y: 780,
    summary: [
      'En el cierre, el docente presentó dos prototipos. La Cometa Compartida nació de las ideas del grupo sobre Sísifo: sostener con ritmo una cometa hasta que queda suspendida en un cielo colectivo.',
      'Alborada usó una estética arcade para proteger del estallido de pólvora a un gato dormido: un gesto simple para hablar del impacto humano en otras especies.',
    ],
    betOrFinding:
      'Probar con código en vivo —incluidos errores reales en pantalla— que la pieza se sostiene por la coherencia entre gesto y regla.',
    keyTakeaways: [
      'En La Cometa, el cielo acumula las cometas que otros lograron sostener antes.',
      'Alborada mostró que una mecánica arcade puede plantear una postura ética sin sermón.',
      'El fallo en vivo dejó una idea clara: iterar y equivocarse hace parte del oficio.',
    ],
    quotes: [
      {
        text: 'Si logramos sostenerla durante un tiempo, esa cometa empieza a elevarse y termina volando en este cielo compartido... es para hablar de colaboración y permanencia.',
        speaker: 'William Montoya',
        sessionLabel: 'Sesión de cierre · 04 Nov',
      },
    ],
    microLab: 'kite-rhythm',
    linkedProjectId: 'p-docente',
  },
];

/* Validated semantic edges grounded strictly in transcript evidence */
export const CONCEPT_EDGES: ConceptEdge[] = [
  // Core structure
  { id: 'e1', from: 'n2', to: 'n1', kind: 'fundamenta', label: 'cobra vida en' },
  { id: 'e2', from: 'n3', to: 'n1', kind: 'fundamenta', label: 'sitúa en el centro' },
  { id: 'e3', from: 'n1', to: 'n4', kind: 'fundamenta', label: 'calibra el grado de' },
  { id: 'e4', from: 'n3', to: 'n4', kind: 'fundamenta', label: 'define el rol en' },

  // Concepts ↔ Methodological Bets
  { id: 'e5', from: 'n1', to: 'n5', kind: 'tensiona', label: 'evita lo obvio vía' },
  { id: 'e6', from: 'n4', to: 'n6', kind: 'tensiona', label: 'depura dispersión con' },
  { id: 'e7', from: 'n5', to: 'n6', kind: 'fundamenta', label: 'se afina mediante' },
  { id: 'e8', from: 'n2', to: 'n8', kind: 'tensiona', label: 'cuestiona lo utilitario' },
  { id: 'e9', from: 'n8', to: 'n7', kind: 'deriva', label: 'libera juego hacia' },
  { id: 'e10', from: 'n6', to: 'n9', kind: 'deriva', label: 'se valida rápido con' },

  // Concepts & Bets → Student/Lab Projects
  { id: 'e11', from: 'n5', to: 'n10', kind: 'tensiona', label: 'cambia ecos por grano' },
  { id: 'e12', from: 'n4', to: 'n10', kind: 'fundamenta', label: 'provoca incomodidad' },

  { id: 'e13', from: 'n2', to: 'n11', kind: 'fundamenta', label: 'funda reglas éticas' },
  { id: 'e14', from: 'n1', to: 'n11', kind: 'tensiona', label: 'cuestiona el abrazo' },

  { id: 'e15', from: 'n1', to: 'n12', kind: 'deriva', label: 'encuentra umbral en' },
  { id: 'e16', from: 'n4', to: 'n12', kind: 'fundamenta', label: 'busca desorientar' },

  { id: 'e17', from: 'n1', to: 'n13', kind: 'deriva', label: 'busca artefacto táctil' },
  { id: 'e18', from: 'n5', to: 'n13', kind: 'tensiona', label: 'abre mapa a relieve' },

  { id: 'e19', from: 'n9', to: 'n14', kind: 'tensiona', label: 'edita el cierre de' },
  { id: 'e20', from: 'n3', to: 'n14', kind: 'fundamenta', label: 'estructura pre/choque' },

  { id: 'e21', from: 'n6', to: 'n15', kind: 'deriva', label: 'condensa mecánicas' },
  { id: 'e22', from: 'n3', to: 'n15', kind: 'fundamenta', label: 'vuelve regla la dualidad' },

  { id: 'e23', from: 'n7', to: 'n16', kind: 'deriva', label: 'origina La Cometa' },
  { id: 'e24', from: 'n1', to: 'n16', kind: 'deriva', label: 'encarna regla simple' },
];

export const SESSIONS: SessionRecord[] = [
  {
    id: 'sep23',
    number: 'Sesión 01',
    dateLabel: '23 de septiembre',
    title: 'Intención autoral, niveles de agencia y el giro interactivo',
    centralQuestion:
      '¿Qué queremos hacer perceptible y qué diferencia a una experiencia interactiva de una obra audiovisual lineal?',
    synthesis:
      'La apertura se concentró en la intención autoral de cada proyecto antes de hablar de software. A partir de The Blue Umbrella, se contrastó el arco dramático lineal con una narrativa basada en acción del usuario, respuesta del sistema e interpretación, y se clasificó la agencia en tres niveles: revelar, experimentar y construir significado.',
    demosAndReferences: [
      {
        name: 'The Blue Umbrella (Pixar)',
        detail:
          'Análisis de cómo cambiar el punto de vista sobre objetos urbanos cotidianos y ejercicio de traducción a mecánicas web.',
      },
      {
        name: 'Experiencia del duelo (referente compartido en clase)',
        detail:
          'Ejemplo de interacción para experimentar: recoger objetos que suman peso y limitan el movimiento como metáfora del luto.',
      },
      {
        name: 'Escala del Sistema Solar con scroll',
        detail:
          'Asociar la unidad del scroll con la distancia espacial para hacer perceptible la escala.',
      },
    ],
    featuredNodeIds: ['n3', 'n4', 'n1'],
  },
  {
    id: 'oct07',
    number: 'Sesión 02',
    dateLabel: '7 de octubre',
    title: 'Mundos posibles, demos gestuales y diseño por sustracción',
    centralQuestion:
      '¿Cómo un gesto cotidiano o incómodo del cuerpo construye reglas de mundo y comunica sentido?',
    synthesis:
      'El docente presentó tres prototipos web con gestos mínimos: regular lluvia con el scroll, hacer reverdecer un paisaje sosteniendo una pinza de dedos frente a la webcam (MediaPipe) y saltar entre perspectivas urbanas (gatito, charco, semáforo). Con la entidad espejo se trabajó el diseño por sustracción, y con el cuerpo sonoro se discutió la diferencia entre resiliencia y reconstrucción.',
    demosAndReferences: [
      {
        name: 'Demo · Scroll como lluvia',
        detail: 'Desvío de un control estándar de navegación para regular intensidad atmosférica.',
        url: '/demos/lluvia/',
      },
      {
        name: 'Demo · Reverdecer con MediaPipe',
        detail:
          'Gesto físico sostenido e incómodo frente a la webcam que asocia espera y cuidado con restauración visual.',
        url: '/demos/reverdecer/',
      },
      {
        name: 'Demo · El cruce',
        detail:
          'Saltar entre perspectivas urbanas (gatito, charco, semáforo) sobre una misma escena.',
        url: '/demos/cruce/',
      },
      {
        name: 'Computers as Theatre (Brenda Laurel)',
        detail:
          'La interacción pensada como teatro: la interfaz como una escena que ocurre en el tiempo.',
      },
      {
        name: 'Speculative Everything (Anthony Dunne y Fiona Raby)',
        detail:
          'Crear desde mundos posibles para expresar ideas y tensiones, no solo para resolver problemas funcionales.',
      },
    ],
    featuredNodeIds: ['n2', 'n5', 'n6', 'n15'],
  },
  {
    id: 'oct21',
    number: 'Sesión 03',
    dateLabel: '21 de octubre',
    title: 'Inversión de roles: el reto Sísifo y la tecnología inútil',
    centralQuestion:
      '¿Cómo pasar de un esfuerzo solitario imposible a una mecánica cooperativa y cómo perderle el miedo a la técnica?',
    synthesis:
      'Se invirtieron los roles: los estudiantes propusieron salidas cooperativas al mito de Sísifo (empujar una piedra con clics imposibles), y asesorar un proyecto ajeno destrabó ideas propias. La sesión cerró con una conversación sobre la "tecnología inútil" —artefactos sin fin práctico para recuperar agencia frente a la técnica— y una muestra de componentes Arduino.',
    demosAndReferences: [
      {
        name: "Let's Play: Ancient Greek Punishment (Pippin Barr, 2011)",
        detail:
          'Detonante del taller: una pulsación frenética que siempre fracasa, como metáfora del peso y el castigo.',
      },
      {
        name: 'Demo · Sísifo, cuatro reglas para una roca',
        detail: 'El prototipo del docente sobre el que trabajó la co-asesoría: el mismo gesto con reglas distintas.',
        url: '/demos/sisifo/',
      },
      {
        name: 'Blendie (Kelly Dobson, 2004)',
        detail:
          'Una licuadora que gira cuando se le imita el sonido del motor con la voz: creación expresiva sin utilidad práctica para replantear nuestra relación con la tecnología.',
      },
      {
        name: 'Referentes de cooperación propuestos',
        detail:
          'Trash Day (Off by One Games, 2026: mapaches que arrastran juntos un carro de basura), moáis de Rapa Nui (coordinación rítmica), barra de apoyo y volar cometa.',
      },
      {
        name: 'Guía visual de componentes Arduino',
        detail:
          'Botones, perillas, LEDs y sensores de proximidad presentados como vocabulario accesible, no obstáculo.',
      },
    ],
    featuredNodeIds: ['n7', 'n8', 'n9'],
  },
  {
    id: 'nov04',
    number: 'Sesión 04 · Cierre',
    dateLabel: '4 de noviembre',
    title: 'Prototipos en juego, la cometa compartida y balance de avances',
    centralQuestion:
      '¿Cómo se materializa en prototipos reales la relación entre gesto, regla y experiencia?',
    synthesis:
      'En el cierre, el docente mostró dos prototipos —La Cometa (nacido de la co-asesoría anterior) y Alborada— y un fallo técnico en vivo sirvió para mostrar la iteración real del oficio. Luego se revisaron cuatro avances: la visión granulosa en VR del murciélago, el guion museográfico del territorio, el trabajo de campo con la flora nativa y la instalación sobre abejas.',
    demosAndReferences: [
      {
        name: 'La Cometa Compartida (en desarrollo)',
        detail:
          'Sostener el ritmo con clic para elevar una cometa que permanece luego en un cielo colectivo.',
      },
      {
        name: 'Alborada',
        detail:
          'Minijuego arcade para evitar el estallido de pólvora y cuidar el sueño de un gato: gesto simple con postura ética.',
        url: 'https://alborada-pico.netlify.app/',
      },
    ],
    featuredNodeIds: ['n16', 'n10', 'n11', 'n12', 'n13'],
  },
];

export const STUDENT_PROJECTS: StudentProject[] = [
  {
    id: 'p-murcielago',
    title: 'Ecolocalización urbana del murciélago insectívoro',
    medium: 'Realidad Virtual (Unreal / SteamVR) · Diseño sonoro',
    nodeId: 'n10',
    centralBet:
      'Hacer sentir cómo el ruido vehicular del Valle de Aburrá interfiere en la caza del murciélago y aumenta su gasto energético, entre el asombro del vuelo y la incomodidad.',
    evolution:
      'Definió la especie y su hábitat en el Valle de Aburrá, probó mecánicas de caza de polillas y gasto de energía, y armó un primer prototipo con cajas grises y shaders.',
    keyShift:
      'Dejó atrás los ecos de colores y la barra de energía para diseñar una visión granulosa causada por el tráfico, frente a un cono de nitidez activado por el chillido.',
    openTension:
      'Calibrar el diseño sonoro sin agredir al oyente, resolver el quad mesh estereoscópico en VR, evitar el mareo en recorridos de 3–5 minutos y asegurar el hardware para las pruebas.',
    relatedConcepts: ['n5', 'n1', 'n4'],
  },
  {
    id: 'p-flora',
    title: 'Cohabitación horizontal con la flora nativa urbana',
    medium: 'Instalación urbana / Proyección no invasiva · Trabajo de campo',
    nodeId: 'n11',
    centralBet:
      'Poner atención en los árboles nativos de aceras y parques cotidianos —sin trasladar la obra a un bosque— desde una relación horizontal en la que la planta tenga agencia y no sufra daño.',
    evolution:
      'Pasó de propuestas de interacción directa (raspa y gana proyectado, clasificar hojas caídas, abrazar el árbol) a redactar un documento guía de principios éticos y realizar recorridos culturales con guías (UdeA, Arví, Jardín Botánico).',
    keyShift:
      'Cuestionó gestos aparentemente benignos como el abrazo repetido (que compacta las raíces) y se concentró en una especie —el árbol pata de vaca— para observar primero cómo se relaciona la gente con él.',
    openTension:
      'Traducir el manifiesto ético en un gesto no invasivo pero claro y resolver si la interacción individual frente al árbol transforma el entorno percibido por otros espectadores.',
    relatedConcepts: ['n2', 'n4', 'n1'],
  },
  {
    id: 'p-territorio',
    title: 'Territorio en transformación, gentrificación y huella háptica',
    medium: 'Instalación espacial · Luz, sonido envolvente y objeto táctil',
    nodeId: 'n13',
    centralBet:
      'Contrastar la pérdida de lo cotidiano frente a la transformación urbana acelerada de Ibagué mediante un tránsito sensorial: de luz fría/sonido de construcción a tonos cálidos/atmósfera cotidiana.',
    evolution:
      'Comenzó con recorridos en Google Street View y collages para superar un bloqueo metodológico inicial, hasta redactar un guion museográfico con mapa en el piso y fuentes separadas de luz y sonido.',
    keyShift:
      'Sumó una variable colaborativa para que cada visitante deje su propia huella en la atmósfera y propuso pasar del mapa político de Ibagué a un relieve orográfico legible para cualquiera.',
    openTension:
      'Definir el artefacto físico táctil (como transformar un apuntador en una "varita" o instrumento de dibujo territorial) para que el gesto sea intuitivo dentro del mundo propuesto.',
    relatedConcepts: ['n1', 'n5', 'n9'],
  },
  {
    id: 'p-cuerpo-sonoro',
    title: 'Cuerpo sonoro: memoria del desplazamiento en el sur de Córdoba',
    medium: 'Instalación sonora performática (Kinect / Cuadrantes espaciales)',
    nodeId: 'n14',
    centralBet:
      'Narrar a través del paisaje sonoro rural y la colocación del cuerpo en cuadrantes simbólicos el antes, el choque de la irrupción militar (años 70) y el después de una familia desplazada.',
    evolution:
      'A partir de una investigación familiar previa y un prototipo sonoro, centró la instalación en su propio performance antes de abrirla a otros, y redujo el movimiento a la postura del cuerpo en ejes.',
    keyShift:
      'El cierre pasó de la disyuntiva entre ironía o "resiliencia" a pensar la reconstrucción cotidiana después del desplazamiento.',
    openTension:
      'Decidir entre voces familiares, actores o un performance silencioso, y hacer el registro sonoro en Córdoba (o en una finca cercana en Antioquia como plan B).',
    relatedConcepts: ['n9', 'n4', 'n3'],
  },
  {
    id: 'p-abeja',
    title: 'Trampa lumínica y arquitectura hostil desde la abeja',
    medium: 'Instalación inmersiva en cuatro paredes · Luz UV y sensores',
    nodeId: 'n12',
    centralBet:
      'Hacer experimentar en el cuerpo la desorientación que provocan los ventanales, las rejillas y la luz artificial nocturna en una abeja nativa del Valle de Aburrá.',
    evolution:
      'Migró de realidad virtual a una instalación de proyecciones en cuatro paredes con paleta ultravioleta, donde apareció la duda de qué acción pedirle al visitante.',
    keyShift:
      'Definió un umbral físico —una cortina morada/UV en la entrada— para marcar el paso del cuerpo humano al punto de vista de la abeja.',
    openTension:
      'Simplificar la captura (webcam con MediaPipe o sensores básicos en lugar de Kinect) y dibujar en storyboard el contraste antes y después del umbral.',
    relatedConcepts: ['n1', 'n5', 'n2'],
  },
  {
    id: 'p-entidad-espejo',
    title: 'Mateo y la entidad espejo: síndrome del impostor en la web',
    medium: 'Transmedia (Cortometraje + Videojuego web 2D + Cierre sonoro)',
    nodeId: 'n15',
    centralBet:
      'Explorar la autoexigencia y la comparación social mediante el enfrentamiento entre un joven artista y su versión idealizada ("la entidad espejo") que lo reemplaza.',
    evolution:
      'Desarrolló un universo narrativo extenso en Miro con sinopsis detallada, bifurcaciones, juego de persecución en perspectiva compartida y contenido educativo de cierre.',
    keyShift:
      'Aplicó el diseño por sustracción para condensar la pugna entre Mateo y la entidad en reglas simples del mouse (clic izquierdo frente a derecho, o clic sostenido frente a toques rápidos).',
    openTension:
      'Reducir el proyecto transmedia a un prototipo web acotado que haga sentir la dualidad.',
    relatedConcepts: ['n6', 'n3', 'n1'],
  },
  {
    id: 'p-docente',
    author: 'William Montoya · prototipos del docente',
    title: 'La Cometa Compartida & Alborada',
    medium: 'Experiencias web interactivas (Prototipos de demostración)',
    nodeId: 'n16',
    centralBet:
      'Probar con código que un gesto elemental (clic rítmico o clic preventivo) basta para hablar de colaboración, permanencia y cuidado hacia otras especies.',
    evolution:
      'La Cometa surgió en 15 días directamente de la sesión de co-asesoría sobre Sísifo; Alborada nació como ejercicio paralelo de estética retro frente al impacto de la pólvora en animales.',
    keyShift:
      'Mostrar el prototipo con un fallo real en vivo confirmó que lo que sostiene una pieza es la coherencia de sus reglas.',
    openTension:
      'Corregir el error de flotación en La Cometa y recoger una última ronda de evaluación con el grupo.',
    relatedConcepts: ['n7', 'n1', 'n8'],
  },
];
