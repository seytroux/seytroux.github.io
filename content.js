/*
  ARCHIVO DE OBRAS
  -----------------
  Cada obra es un objeto acá abajo. Para agregar una obra nueva,
  copiá uno de los bloques { ... } de ejemplo, pegalo antes del
  corchete final ] y completá sus datos. No hace falta tocar
  ningún otro archivo.

  Campos:
  - id:        identificador único, sin espacios (ej: "poema-tres")
  - fecha:     "AAAA" (solo el año) — se usa para ordenar el archivo cronológico
  - categoria: "poesia" | "literatura" | "pintura" | "fotografia" | "arquitectura" | "apuntes"
  - titulo:    título de la obra
  - resumen:   una línea o frase breve que se ve en el listado
  - texto:     (poesía / literatura) el texto completo. Usá "\n\n" para
               separar párrafos o estrofas. Dejalo en null si no aplica.
  - imagen:    (pintura / fotografía / arquitectura) ruta al archivo dentro de /images.
               Dejalo en null si no aplica.
  - imagenes:  opcional. Para un proyecto con varias imágenes (diapositivas),
               usá una lista: imagenes: ["images/arq-01.jpg", "images/arq-02.jpg"].
               Si cada imagen necesita su propia descripción (que cambia al
               deslizar en el visor), usá objetos:
               { src: "images/a.jpg", descripcion: "texto", estado: "borrador" }
               ("descripcion" y "estado" son opcionales).
               En el listado se ve la primera; al hacer click se abre el
               visor y se navega con flechas. Si usás "imagenes", no hace
               falta "imagen" (dejalo en null).
  - foto:      opcional. Para asociar una foto a un poema o texto sin que
               se vea en el listado: foto: "images/nombre.jpg". Aparece
               solo al abrir la obra, arriba del texto, y se agranda con
               un click. (Distinto de "imagen", que se ve siempre.)
  - apuntes:   (categoria "apuntes") textos largos que se leen en su propia
               página (lectura.html). En "texto" se escribe entre comillas
               invertidas (`) con la notación explicada al comienzo de
               lectura.js: secciones, citas, imágenes con pie, etc.
  - estado:    opcional. Si la obra todavía no está terminada, poné
               algo como "borrador" o "en proceso" y va a aparecer
               como una marca discreta junto a la categoría. Si ya
               está terminada, no incluyas este campo.
*/

const obras = [
  {
    id: "a los lectores",
    fecha: "2026",
    categoria: "poesia",
    titulo: "A los lectores",
    resumen: "Abro las puertas de mi templo vacío",
    texto: "Abro las puertas de mi templo vacío\n\ndejando que la luna decida mi gloria\n\nmientras me humillo en pena vencido\n\ncon miedos y dolores\n\nalegrías y clamores\n\npasen y vean este crescendo sostenido\n\nmientras angustiado escribo mi memoria\n\ny cierro las puertas de mi templo vacío.",
    imagen: null
  },
  {
    id: "debitum-naturae",
    fecha: "2026",
    categoria: "poesia",
    titulo: "Debitum naturae",
    resumen: "El estertor de tu velo ilumina",
    texto: "El estertor de tu velo ilumina\n\nla sombra de mi nicho titilante\n\n¡Ven a mí! ¡Ven a mí! ¡Amada mia!\n\nabandona tu transparencia flagelante\n\nCrucemos este río claudicante\n\n¡Carne, huesos y tendones calcinantes!\n\nTizón amarillo de aspecto amenazante\n\n¡Tuétanos, tibias, costillas y falanges!",
    imagen: null
  },
  {
    id: "irupe",
    fecha: "2026",
    categoria: "poesia",
    titulo: "Irupé",
    resumen: "Una vez una chica me contó",
    texto: "Una vez una chica me contó\n\nQue a la flor del Irupé visitaba\n\nCon paciencia siempre la esperaba\n\nY a ella nunca le importó\n\n¿De qué te escondes? Le imploró\n\nEn la laguna yacía tumbada\n\nProtegida en su lecho relumbraba\n\nPero ella nunca le contestó\n\nMas en una noche de luna llena\n\nDe a poco en el agua transparente\n\nBrillando cual azucena salió\n\nAl oído le susurró en pena\n\n¿Por qué te entregas a ella impotente?\n\nLa dicha de mirarla, sentenció.",
    imagen: null
  },
  {
    id: "ambidiestro",
    fecha: "2026",
    categoria: "poesia",
    titulo: "Ambidiestro",
    resumen: "Si me miro la mano izquierda",
    texto: "Si me miro la mano izquierda\n\nembriaguez, sueño y cosecha.\n\nSi me miro la mano derecha\n\nmármol, espectáculo y espada.\n\nQue mano será la sosegada.",
    imagen: null
  },
  {
    id: "nostos",
    fecha: "2025",
    categoria: "poesia",
    titulo: "Nóstos (νόστος)",
    resumen: "Sueño con un tiempo que no me pertenece",
    texto: "Sueño con un tiempo que no me pertenece\n\nPorque he de robar a aquellos que lo transitaron?\n\nVestigios de lo que miraron\n\nÁpices de lo que se les aparece.\n\nEl anhelo de uno en su hacer\n\nEs entregar todo por los que fueron y serán\n\nAjusticiados en mi injusticia descansarán\n\nLo único que quiero es permanecer.",
    imagen: null
  },
  {
    id: "laberinto",
    fecha: "2025",
    categoria: "poesia",
    titulo: "Laberinto",
    resumen: "Buscarse en este corto camino",
    texto: "Buscarse en este corto camino\n\npreguntas sin respuesta\n\nque al rodearlas se nos refleja\n\natisbos de la primitiva belleza",
    imagen: null
  },
  {
    id: "luz",
    fecha: "2025",
    categoria: "poesia",
    titulo: "Luz",
    resumen: "Vortices de luz encallase en mi piel",
    texto: "Vortices de luz encallase en mi piel\n\nComo marcas iluminando mi lecho\n\nHacenme derramar lágrimas de vida\n\nImpotente ante el desvelo de tu pecho",
    imagen: null
  },
  {
    id: "sin-titulo-atalayas",
    fecha: "2026",
    categoria: "poesia",
    titulo: "sin título",
    resumen: "Empastadas en odio vigilan las rosadas atalayas el devenir de nuestros días",
    texto: "Empastadas en odio vigilan las rosadas atalayas el devenir de nuestros días.\n\nPero las nubes siempre espían a través de la ventana, ¡guardianas de la alegría!\n\nPero las frondosas ramas me envuelven en la plaza, ¡refugiándome en armonía!\n\nPero los jazmines, al llegar al patio, me husmean, excitados, ¡un poco de compañía!",
    imagen: null
  },
  {
    id: "santo-tomas",
    fecha: "2026",
    categoria: "poesia",
    titulo: "Santo Tomás",
    resumen: "De súbito Tomás agazapado",
    texto: "De súbito Tomás agazapado\n\nel pórtico cruzó con desenfreno,\n\ncon la duda subiendo cual veneno\n\nen el templo de noche ya cerrado.\n\nVeloz corrió, descalzo y desvelado,\n\nel índice clavó como un barreno\n\nen la carne del Cristo Nazareno,\n\nsediento por estar equivocado.\n\nY la vergüenza de los diez notó\n\nal ponerse a dudar de lo divino.\n\nDe aquel ungido tornasol brotó\n\nun líquido viscoso cristalino.\n\nCegado de radiante luz gritó:\n\n¡Señor, embriágueme en ese tu vino!",
    imagen: null
  },
  {
    id: "san-lorenzo",
    fecha: "2026",
    categoria: "poesia",
    titulo: "San Lorenzo",
    resumen: "Al ritmo de Chepoya",
    texto: "Al ritmo de Chepoya\n\nBailaban en alto sus sables corvos\n\n¡Que el destino es ya!\n\nGritaban, valerosos\n\nSu sangre derramaron por nosotros",
    imagen: null
  },
  {
    id: "juicio",
    fecha: "2026",
    categoria: "poesia",
    titulo: "Juicio",
    resumen: "Roza el clavicordio mi tímpano rebosante",
    texto: "Roza el clavicordio mi tímpano rebosante\n\nQue me vibra en su luz la buena fortuna\n\nCuando me someto al veredicto de la luna\n\nEvocando el llamamiento en clave eternizante.",
    imagen: null
  },
  {
    id: "el-david-de-bernini",
    fecha: "2026",
    categoria: "poesia",
    titulo: "el David de Bernini",
    resumen: "En el ceño fruncido de tu rostro",
    texto: "En el ceño fruncido de tu rostro\n\nsucede la gesta de todas horas\n\npresente continuo que siempre afloras!\n\nmirada inmortal que ilumina el centro.\n\nOh Rey David, tú que eras tan diestro\n\nJehová guarda el sino en lo que aferras\n\n¿No te das cuenta todo lo que alteras?\n\n¿En ese segundo vuelto en espectro?",
    imagen: null,
    foto: "images/eldavidbernini.jpg"
  },
  {
    id: "domingo",
    fecha: "2026",
    categoria: "poesia",
    titulo: "Domingo",
    resumen: "El sol se escurre sobre un exhausto anaranjado,",
    texto: "El sol se escurre sobre un exhausto anaranjado,\n\nforzado a replegarse en vergonzante letargia\n\nlas tardes de domingo que avivan mi nostalgia,\n\ncíclica y lenta llama que ya se ha consumado.\n\nLas chicharras lastiman con su incesante canto\n\nmorimos condenados por su larga hemorragia,\n\ncavemos nuestras tumbas con inmensa autofagia,\n\nporque es el fin: la luna ya nos ha profanado.",
    imagen: null
  },
  {
    id: "dicotomias",
    fecha: "2026",
    categoria: "poesia",
    titulo: "Dicotomías",
    resumen: "El horizonte se desvive por doblar sus fugas",
    texto: "El horizonte se desvive por doblar sus fugas\n\nla rosa anhela ser obscura\n\ny el viento muere por quedarse quieto\n\nlos bordes quieren ser el centro\n\nel centro, en cambio, perspectiva\n\ny el fuego llora lágrimas tan frías\n\nla ira peca de cobardía\n\nel agua exige su entropía\n\ny yo no encuentro un fin que sea honesto",
    imagen: null
  },
  {
    id: "plantas-arquitectonicas",
    fecha: "2026",
    categoria: "arquitectura",
    titulo: "",
    resumen: "pasado a escala",
    texto: null,
    imagenes: [
      { src: "images/plantas_arquitectonicas.gif", descripcion: "pasado a escala" }
    ]
  },
  {
    id: "la-ocupacion-del-hermano",
    fecha: "2026",
    categoria: "literatura",
    titulo: "sin título",
    estado: "borrador",
    resumen: "Caía lánguidamente la tarde en el Paraná",
    texto: "Caía lánguidamente la tarde en el Paraná un Jueves Santo cuando avistamos las máquinas virando hacia nuestras costas. Gigantes de vapor y acero volvieron sobre sus pasos. Allí mismo empezaron a bombardear, y poco pudieron hacer los hombres a bordo del 25 de Mayo para frenar a las tropas paraguayas. Una vez se hicieron con el puerto, la ciudad ya estaba perdida a manos de los hombres de Lopez.\n\nAlgunos huyeron hacia el interior, algunos se encontraron felices de la nueva ocupación y otros nos mantuvimos distantes. Lo cierto es que siempre nos quedó lejos Buenos Aires, y, durante esos días de ocupación, la gente se confinó en sus casas, confiando en que el tiempo apaciguaría estas aguas turbulentas.\n\nResultó que yo no tenía dónde caer parado el día de la invasión, por suerte llegué a un acuerdo de palabra con un dentista gallego que tenía su casa sobre la calle Santa Fe para ayudar en lo que pudiera a cambio de que me dejara quedarme ahí. Me mandó al fondo en un pequeño cuarto lleno de herramientas cubiertas de herrumbre que solo olía a humedad. Esa noche misma cayó un chaparrón que hizo que el techo de palma fuese un colador, y no tuve más remedio que correr a la casa para guarecerme de la tempestad. Ya en ese momento, me llamó la atención ver a altas horas de la noche la luz del cuarto de don Feliciano prendida, no sabía todavía qué pensar, por supuesto.",
    imagen: null
  },
  {
    id: "el-milagro-de-santa-juana",
    fecha: "2026",
    categoria: "pintura",
    titulo: "el milagro de santa juana",
    resumen: "Óleo sobre hoja, 21,6 × 33 cm",
    texto: null,
    imagenes: [
      { src: "images/pintura-01.jpg", descripcion: "Óleo sobre hoja, 21,6 × 33 cm" },
      { src: "images/pintura-02.jpg", descripcion: "lápiz carbonilla sobre hoja, 21 × 29,7 cm", estado: "borrador" }
    ]
  },
  {
    id: "foto1",
    fecha: "2025",
    categoria: "fotografia",
    titulo: "sol a través del monte",
    resumen: "riachuelo, 2025",
    texto: null,
    imagen: "images/foto-1.jpg"
  },
  {
    id: "foto2",
    fecha: "2026",
    categoria: "fotografia",
    titulo: "campo ",
    resumen: "parque ávalos, 2026",
    texto: null,
    imagen: "images/foto-2.jpg"
  },
  {
    id: "foto3",
    fecha: "2025",
    categoria: "fotografia",
    titulo: "una ventana",
    resumen: "san telmo, 2025",
    texto: null,
    imagen: "images/foto-3.jpg"
  },
  {
    id: "foto4",
    fecha: "2025",
    categoria: "fotografia",
    titulo: "dos árboles",
    resumen: "paso de la patria, 2025",
    texto: null,
    imagen: "images/foto-4.jpg"
  },
  {
    id: "foto5",
    fecha: "2025",
    categoria: "fotografia",
    titulo: "banco sobre el rio",
    resumen: "isla del cerrito, 2025",
    texto: null,
    imagen: "images/foto-5.jpg"
  },
  {
    id: "foto6",
    fecha: "2025",
    categoria: "fotografia",
    titulo: "jazmines y cielo",
    resumen: "patio de casa, 2025",
    texto: null,
    imagen: "images/foto-6.jpg"
  },
  {
    id: "foto7",
    fecha: "2026",
    categoria: "fotografia",
    titulo: "luminarias",
    resumen: "corrientes, 2026",
    texto: null,
    imagen: "images/foto-7.jpg"
  },
  {
    id: "foto8",
    fecha: "2025",
    categoria: "fotografia",
    titulo: "fisherlady",
    resumen: "corrientes, 2026",
    texto: null,
    imagen: "images/foto-8.jpg"
  },
  {
    id: "registros_2024",
    fecha: "2024",
    categoria: "arquitectura",
    titulo: "registros",
    resumen: "registro de cuadernos, 2024",
    texto: null,
    imagenes: ["images/registro-01.jpg", "images/registro-02.jpg"]
  },
  {
    id: "mapa-corrientes-2023",
    fecha: "2023",
    categoria: "arquitectura",
    titulo: "¿en qué nos convertimos?",
    resumen: "¿qué hubiéramos sido?",
    texto: null,
    imagen: "images/mapacorrientes2023-1.jpg"
  },
  {
    id: "foto9",
    fecha: "2025",
    categoria: "fotografia",
    titulo: "borde",
    resumen: "ruiz de montoya, 2026",
    texto: null,
    imagen: "images/foto-9.jpg"
  },
  {
    id: "del-orden-divino-al-yo-creador",
    fecha: "2025",
    categoria: "apuntes",
    titulo: "Del orden divino al yo creador: el giro del Renacimiento",
    resumen: "7° Seminario de Formación de Adscriptos y Docentes · Historia y Crítica I y II",
    imagen: null,
    texto: `

No sabía bien cómo empezar a escribir sobre esta presentación. Porque, aunque sea pequeña, es. En medio de la vorágine que implica pensar estos temas, se hace difícil agarrarse de algo, porque todo parece importante, todo parece posible de abordar.

Lo que sí tengo claro es que, a lo largo del seminario, me fueron surgiendo muchas preguntas sobre nuestra realidad actual, sobre cómo pensamos el mundo, el arte, el tiempo… y cómo eso tiene raíces más profundas de lo que imaginamos.

Hoy quiero compartir algunas ideas que encontré explorando el Gótico y el Renacimiento, y que siento yo ayudan a esclarecer ciertas tensiones que se gestaron en la Antigüedad, como fuimos viendo, y que siguen activas en nuestro presente.

![Gótico :: Anónimo, Pantocrátor. Mosaico bizantino, 1261](images/renacimiento-pantocrator.jpg)
![Renacimiento :: Cristo muerto, Andrea Mantegna, 1478](images/renacimiento-cristo-muerto-mantegna.jpg)
![Nuestros días :: Domingo, Hopper, 1926](images/renacimiento-domingo-hopper.jpg)

Me gustaría hablar de un texto que encontré. Se trata de *El problema del Renacimiento*, de Johan Huizinga, un historiador y filólogo holandés de principios del siglo XX. Huizinga es muy crítico con los revisionismos históricos de su época, especialmente con la forma en que se entendía al Renacimiento y a la Edad Media como períodos opuestos.

Este texto que quiero compartir está tomado de las últimas páginas del ensayo. Las primeras veinte aproximadamente están dedicadas a desmontar y analizar críticamente las visiones simplificadas de esos períodos. Y es precisamente allí donde Huizinga propone olvidar dos ideas centrales que suelen repetirse:

Olvidemos que el renacimiento es solamente el renacer de la cultura clásica.

Olvidemos que es un movimiento antinómico con la edad media

> …La Edad Media fue en todo un período de pensamiento sintético y de hondo sentido de comunidad. La auténtica esencia de la cultura medieval fue la idea de la construcción colectiva. El arte tenía conciencia de que su tarea consistía en dar forma a las ideas más excelsas, no por vana complacencia y deleite personal, sino para dar suprema expresión a lo que a todos afectaba. Todo arte visual (en la edad media) estaba subordinado a la arquitectura y era simbólico y monumental; la imitación de la realidad natural jamás fue el objetivo final. Todavía se conocía y aplicaba el secreto poder formativo de las proporciones geométricas. El auténtico espíritu medieval se expresó triunfalmente en la catedral románica, y aun en el gótico primitivo y en el mosaico bizantino, así como en las realizaciones intelectuales de Tomás de Aquino y en los símbolos del misticismo…
>
> …Desde este punto de vista, el desarrollo del Renacimiento resultó en el debilitamiento y en la casi total destrucción de todos estos principios. En lugar de la cooperación colectiva apareció el individuo ambicioso… …La tabla (ósea el retablo) abandonó totalmente dicha relación: el cuadro convertirse en adorno y mercancía, en curiosidad distinguida, en lugar de fragmento de un organismo espiritual. El naturalismo y el individualismo (a los que se considera características propias del Renacimiento) no son otra cosa que mórbidos síntomas de un gran proceso de degeneración…
> — Huizinga, *El problema del Renacimiento*, p. 22

En el Renacimiento aparece el primer arte pensado para ser conservado. Surge la noción de obra autónoma, desligada de una función ritual o comunitaria. Las piezas comienzan a concebirse como objetos transportables, extraíbles de su contexto arquitectónico y espiritual, en contraposición con respecto del arte medieval, inseparable de su espacio y su función simbólica. Es en este contexto donde nace también el concepto moderno de museo, como espacio para resguardar y exhibir estas obras (Por ej. el palacio de los Uffizi). El museo no solo conserva, sino que transforma: convierte la obra en objeto de contemplación, de colección, de mercado. La pieza deja de pertenecer a una liturgia común y pasa a formar parte de un sistema de prestigio o consumo cultural.

![El nacimiento de Venus, Botticelli, 1485](images/renacimiento-venus-botticelli.jpg)

Se recuperan los dioses de la antigüedad clásica, pero desprovistos de su sentido de trascendencia. No es lo mismo un Dionisio en las termas de Caracalla —fresco con ciertas nociones de perspectiva, pero subordinado a una función mística y trascendente— que el Baco de Caravaggio: una figura impecablemente resuelta en términos anatómicos y perspectivos, pero desprovista de vida interior. Caravaggio lleva al extremo el realismo corporal, pero esa intensidad sensorial no logra evocar la dimensión sagrada del mito.

![Baco, Caravaggio, 1598](images/renacimiento-baco-caravaggio.jpg)
![Baco, Terme de Caracalla, Anónimo, 216 DC](images/renacimiento-baco-caracalla.jpg)

![Dionisio, Pafos, Chipre, Anónimo.](images/renacimiento-dionisio-pafos.jpg)

![Fresco antiguo de Pompeya, Anónimo.](images/renacimiento-fresco-pompeya.jpg)

![Mosaicos de San Marcos, Anónimo.](images/renacimiento-san-marcos.jpg)

Al aparecer la figura del genio individual, el inventor y el artista con nombre propio. La obra ya no es expresión colectiva sino firma y marca de autoría, rasgo que refuerza el individualismo propio del nuevo paradigma.

> …Para nosotros, que volvemos la vista hacia el pasado y juzgamos por los resultados, la distancia que separaba a los humanistas literarios de los bíblicos parece mayor de lo que era realmente. La idea que inspiraba a ambos lleva el mismo sello distintivo, aunque la mente de uno era menos piadosa que la del otro. Ambos se hallaban imbuidos de cierta nostalgia de la antigua, primitiva pureza, y de la aspiración de renovarse interiormente. Ya fuese que dirigiesen sus anhelos hacia el cristianismo primitivo, hacia la noble y bien gobernada Roma de los Catones y Escipiones, o hacia la latinidad pura, la poesía perfecta y el arte redescubierto, siempre se trataba del anhelo de retroceder en el tiempo: renovatio, restitutio, restauratio…
> — Huizinga, *El problema del Renacimiento*, p. 22

El problema del Renacimiento, como plantea Huizinga, comienza la malinterpretación del concepto mismo de “renacimiento”. La cultura clásica no “renace” en sentido estricto, porque para que algo renazca debe hacerlo en su totalidad, en su sistema de valores, su cosmovisión, su contexto material y espiritual, y eso es imposible. Más aún, hablar de renacimiento supone, de forma implícita, una negación o ruptura con los más de mil años de cristianismo medieval, que también, aunque de otro modo, miraban hacia el origen como forma de sentido.

Ambos, humanistas cristianos, compartían una nostalgia por una supuesta pureza primitiva, ya fuese el cristianismo de los primeros siglos o la Roma republicana. Pero esa mirada al pasado no significaba una restauración real, sino una interpretación proyectada desde el presente. Por eso, creo que el Renacimiento tiene un problema de raíz que no es político, histórico, filosófico o artístico, aunque formen parte, sino que es un problema de cosmovisión. Representa una transformación profunda en la forma en que el ser humano se ubica en el tiempo, en la historia, en relación con la verdad, lo sagrado y la belleza.

<figure class="esquema"><svg class="esq-escritorio" viewBox="0 10 960 450" role="img" aria-label="Esquema de elaboración propia: el hombre medieval y el hombre del Renacimiento miran hacia un pasado primigenio. El primero con una mirada más piadosa (lo religioso, lo espiritual, lo cristiano); el segundo con una mirada menos piadosa (lo racional, lo literario, lo artístico).">
<text class="esq-t" x="20.9" y="36" font-size="17">…siempre se trataba del anhelo de retroceder en el tiempo…</text>
<text class="esq-oro" x="480" y="103.2" font-size="22" text-anchor="middle">Pasado</text>
<text class="esq-oro" x="480" y="132" font-size="22" text-anchor="middle">primigenio</text>
<line class="esq-rojo punteada" x1="259.9" y1="263.3" x2="458.2" y2="153.8" stroke-width="1"/>
<line class="esq-rojo punteada" x1="259.9" y1="262.3" x2="406.9" y2="108.9" stroke-width="1"/>
<line class="esq-rojo" x1="700.5" y1="263.3" x2="492.5" y2="153.8" stroke-width="0.5"/>
<line class="esq-rojo" x1="700.1" y1="262.3" x2="553.1" y2="108.9" stroke-width="0.5"/>
<path class="esq-cuerpo" d="M235.44 338.47 C234.84 336.15 233.77 333.79 232.13 331.69 C230.49 329.60 226.19 329.38 225.59 325.90 C225.00 322.42 228.17 315.08 228.56 310.83 C228.96 306.58 225.39 304.94 227.97 300.40 C230.54 295.86 240.25 286.97 244.02 283.59 C247.78 280.21 249.67 281.56 250.56 280.11 C251.45 278.67 250.06 276.64 249.37 274.90 C248.67 273.16 246.50 271.81 246.40 269.68 C246.30 267.56 247.49 263.69 248.77 262.15 C250.06 260.60 252.44 260.22 254.12 260.41 C255.81 260.60 258.09 261.57 258.88 263.31 C259.67 265.05 258.88 270.84 258.88 270.84 C258.48 272.48 257.10 272.00 256.50 273.16 C255.91 274.32 254.02 276.73 255.31 277.80 C256.60 278.86 261.36 277.31 264.23 279.53 C267.10 281.76 270.57 287.45 272.55 291.13 C274.53 294.80 274.93 298.27 276.12 301.56 C277.31 304.84 279.58 308.55 279.68 310.83 C279.78 313.11 277.34 313.95 276.71 315.21 C276.08 316.48 275.20 317.72 275.89 318.44 C276.59 319.15 280.34 317.02 280.87 319.52 C281.40 322.02 279.88 329.86 279.09 333.43 C278.30 337.01 276.81 336.04 276.12 340.97 C275.42 345.89 275.44 358.21 274.93 362.99 C274.42 367.76 273.76 367.88 273.07 369.62 C272.38 371.36 271.45 371.53 270.77 373.42 C270.09 375.31 269.38 378.44 268.98 380.96 C268.59 383.47 267.99 386.07 268.39 388.49 C268.79 390.90 271.26 393.13 271.36 395.44 C271.46 397.76 269.97 401.53 268.98 402.40 C267.99 403.27 266.71 401.72 265.42 400.66 C264.13 399.60 262.94 396.80 261.26 396.02 C259.57 395.25 256.01 394.86 255.31 396.02 C254.62 397.18 257.10 400.95 257.10 402.98 C257.10 405.01 256.40 407.03 255.31 408.19 C254.22 409.35 251.84 410.51 250.56 409.93 C249.27 409.35 248.08 406.75 247.58 404.72 C247.09 402.69 248.08 401.14 247.58 397.76 C247.09 394.38 246.50 389.84 244.61 384.43 C242.73 379.02 237.78 371.78 236.29 365.31 C234.80 358.84 235.84 350.08 235.70 345.60 C235.55 341.13 236.03 340.79 235.44 338.47 Z"/>
<path class="esq-cuerpo" d="M688.94 338.47 C688.34 336.15 687.27 333.79 685.63 331.69 C683.99 329.60 679.69 329.38 679.09 325.90 C678.50 322.42 681.67 315.08 682.06 310.83 C682.46 306.58 678.89 304.94 681.47 300.40 C684.04 295.86 693.75 286.97 697.52 283.59 C701.28 280.21 703.17 281.56 704.06 280.11 C704.95 278.67 703.56 276.64 702.87 274.90 C702.17 273.16 699.99 271.81 699.90 269.68 C699.80 267.56 700.99 263.69 702.27 262.15 C703.56 260.60 705.94 260.22 707.62 260.41 C709.31 260.60 711.59 261.57 712.38 263.31 C713.17 265.05 712.38 270.84 712.38 270.84 C711.98 272.48 710.60 272.00 710.00 273.16 C709.41 274.32 707.52 276.73 708.81 277.80 C710.10 278.86 714.86 277.31 717.73 279.53 C720.60 281.76 724.07 287.45 726.05 291.13 C728.03 294.80 728.43 298.27 729.62 301.56 C730.81 304.84 733.08 308.55 733.18 310.83 C733.28 313.11 730.84 313.95 730.21 315.21 C729.58 316.48 728.70 317.72 729.39 318.44 C730.09 319.15 733.84 317.02 734.37 319.52 C734.90 322.02 733.38 329.86 732.59 333.43 C731.80 337.01 730.31 336.04 729.62 340.97 C728.92 345.89 728.94 358.21 728.43 362.99 C727.92 367.76 727.26 367.88 726.57 369.62 C725.88 371.36 724.95 371.53 724.27 373.42 C723.59 375.31 722.88 378.44 722.48 380.96 C722.09 383.47 721.49 386.07 721.89 388.49 C722.29 390.90 724.76 393.13 724.86 395.44 C724.96 397.76 723.47 401.53 722.48 402.40 C721.49 403.27 720.21 401.72 718.92 400.66 C717.63 399.60 716.44 396.80 714.76 396.02 C713.07 395.25 709.51 394.86 708.81 396.02 C708.12 397.18 710.60 400.95 710.60 402.98 C710.60 405.01 709.90 407.03 708.81 408.19 C707.72 409.35 705.34 410.51 704.06 409.93 C702.77 409.35 701.58 406.75 701.08 404.72 C700.59 402.69 701.58 401.14 701.08 397.76 C700.59 394.38 699.99 389.84 698.11 384.43 C696.23 379.02 691.28 371.78 689.79 365.31 C688.30 358.84 689.34 350.08 689.20 345.60 C689.05 341.13 689.53 340.79 688.94 338.47 Z"/>
<text class="esq-t esq-i" x="253.2" y="440.9" font-size="15.5" text-anchor="middle">Hombre Medieval</text>
<text class="esq-t esq-i" x="706.7" y="440.9" font-size="15.5" text-anchor="middle">Hombre del Renacimiento</text>
<text class="esq-t esq-b" x="34.9" y="192.9" font-size="15.5">Una mirada más piadosa:</text>
<text class="esq-t esq-b" x="34.9" y="212.1" font-size="15.5">Lo religioso</text>
<text class="esq-t esq-b" x="34.9" y="231.3" font-size="15.5">Lo espiritual</text>
<text class="esq-t esq-b" x="34.9" y="250.5" font-size="15.5">Lo cristiano</text>
<text class="esq-t esq-b" x="727.7" y="187.5" font-size="15.5">Una mirada menos piadosa:</text>
<text class="esq-t esq-b" x="727.7" y="206.7" font-size="15.5">Lo racional</text>
<text class="esq-t esq-b" x="727.7" y="225.9" font-size="15.5">Lo literario</text>
<text class="esq-t esq-b" x="727.7" y="245.1" font-size="15.5">Lo artístico</text>
</svg>
<svg class="esq-movil" viewBox="0 0 360 336" role="img" aria-label="Esquema de elaboración propia: el hombre medieval y el hombre del Renacimiento miran hacia un pasado primigenio. El primero con una mirada más piadosa (lo religioso, lo espiritual, lo cristiano); el segundo con una mirada menos piadosa (lo racional, lo literario, lo artístico).">
<text class="esq-t" x="180" y="14" font-size="11" text-anchor="middle">…siempre se trataba del anhelo de retroceder en el tiempo…</text>
<text class="esq-oro" x="180" y="46" font-size="20" text-anchor="middle">Pasado</text>
<text class="esq-oro" x="180" y="69" font-size="20" text-anchor="middle">primigenio</text>
<line class="esq-rojo punteada" x1="92.7" y1="145.1" x2="171.2" y2="101.8" stroke-width="1"/>
<line class="esq-rojo punteada" x1="92.7" y1="144.7" x2="150.9" y2="84.0" stroke-width="1"/>
<line class="esq-rojo" x1="267.5" y1="145.1" x2="185.2" y2="101.8" stroke-width="0.6"/>
<line class="esq-rojo" x1="267.4" y1="144.7" x2="209.2" y2="84.0" stroke-width="0.6"/>
<path class="esq-cuerpo" transform="translate(90 84) scale(0.396) translate(-253.2 -108.9)" d="M235.44 338.47 C234.84 336.15 233.77 333.79 232.13 331.69 C230.49 329.60 226.19 329.38 225.59 325.90 C225.00 322.42 228.17 315.08 228.56 310.83 C228.96 306.58 225.39 304.94 227.97 300.40 C230.54 295.86 240.25 286.97 244.02 283.59 C247.78 280.21 249.67 281.56 250.56 280.11 C251.45 278.67 250.06 276.64 249.37 274.90 C248.67 273.16 246.50 271.81 246.40 269.68 C246.30 267.56 247.49 263.69 248.77 262.15 C250.06 260.60 252.44 260.22 254.12 260.41 C255.81 260.60 258.09 261.57 258.88 263.31 C259.67 265.05 258.88 270.84 258.88 270.84 C258.48 272.48 257.10 272.00 256.50 273.16 C255.91 274.32 254.02 276.73 255.31 277.80 C256.60 278.86 261.36 277.31 264.23 279.53 C267.10 281.76 270.57 287.45 272.55 291.13 C274.53 294.80 274.93 298.27 276.12 301.56 C277.31 304.84 279.58 308.55 279.68 310.83 C279.78 313.11 277.34 313.95 276.71 315.21 C276.08 316.48 275.20 317.72 275.89 318.44 C276.59 319.15 280.34 317.02 280.87 319.52 C281.40 322.02 279.88 329.86 279.09 333.43 C278.30 337.01 276.81 336.04 276.12 340.97 C275.42 345.89 275.44 358.21 274.93 362.99 C274.42 367.76 273.76 367.88 273.07 369.62 C272.38 371.36 271.45 371.53 270.77 373.42 C270.09 375.31 269.38 378.44 268.98 380.96 C268.59 383.47 267.99 386.07 268.39 388.49 C268.79 390.90 271.26 393.13 271.36 395.44 C271.46 397.76 269.97 401.53 268.98 402.40 C267.99 403.27 266.71 401.72 265.42 400.66 C264.13 399.60 262.94 396.80 261.26 396.02 C259.57 395.25 256.01 394.86 255.31 396.02 C254.62 397.18 257.10 400.95 257.10 402.98 C257.10 405.01 256.40 407.03 255.31 408.19 C254.22 409.35 251.84 410.51 250.56 409.93 C249.27 409.35 248.08 406.75 247.58 404.72 C247.09 402.69 248.08 401.14 247.58 397.76 C247.09 394.38 246.50 389.84 244.61 384.43 C242.73 379.02 237.78 371.78 236.29 365.31 C234.80 358.84 235.84 350.08 235.70 345.60 C235.55 341.13 236.03 340.79 235.44 338.47 Z"/>
<path class="esq-cuerpo" transform="translate(270 84) scale(0.396) translate(-706.7 -108.9)" d="M688.94 338.47 C688.34 336.15 687.27 333.79 685.63 331.69 C683.99 329.60 679.69 329.38 679.09 325.90 C678.50 322.42 681.67 315.08 682.06 310.83 C682.46 306.58 678.89 304.94 681.47 300.40 C684.04 295.86 693.75 286.97 697.52 283.59 C701.28 280.21 703.17 281.56 704.06 280.11 C704.95 278.67 703.56 276.64 702.87 274.90 C702.17 273.16 699.99 271.81 699.90 269.68 C699.80 267.56 700.99 263.69 702.27 262.15 C703.56 260.60 705.94 260.22 707.62 260.41 C709.31 260.60 711.59 261.57 712.38 263.31 C713.17 265.05 712.38 270.84 712.38 270.84 C711.98 272.48 710.60 272.00 710.00 273.16 C709.41 274.32 707.52 276.73 708.81 277.80 C710.10 278.86 714.86 277.31 717.73 279.53 C720.60 281.76 724.07 287.45 726.05 291.13 C728.03 294.80 728.43 298.27 729.62 301.56 C730.81 304.84 733.08 308.55 733.18 310.83 C733.28 313.11 730.84 313.95 730.21 315.21 C729.58 316.48 728.70 317.72 729.39 318.44 C730.09 319.15 733.84 317.02 734.37 319.52 C734.90 322.02 733.38 329.86 732.59 333.43 C731.80 337.01 730.31 336.04 729.62 340.97 C728.92 345.89 728.94 358.21 728.43 362.99 C727.92 367.76 727.26 367.88 726.57 369.62 C725.88 371.36 724.95 371.53 724.27 373.42 C723.59 375.31 722.88 378.44 722.48 380.96 C722.09 383.47 721.49 386.07 721.89 388.49 C722.29 390.90 724.76 393.13 724.86 395.44 C724.96 397.76 723.47 401.53 722.48 402.40 C721.49 403.27 720.21 401.72 718.92 400.66 C717.63 399.60 716.44 396.80 714.76 396.02 C713.07 395.25 709.51 394.86 708.81 396.02 C708.12 397.18 710.60 400.95 710.60 402.98 C710.60 405.01 709.90 407.03 708.81 408.19 C707.72 409.35 705.34 410.51 704.06 409.93 C702.77 409.35 701.58 406.75 701.08 404.72 C700.59 402.69 701.58 401.14 701.08 397.76 C700.59 394.38 699.99 389.84 698.11 384.43 C696.23 379.02 691.28 371.78 689.79 365.31 C688.30 358.84 689.34 350.08 689.20 345.60 C689.05 341.13 689.53 340.79 688.94 338.47 Z"/>
<text class="esq-t esq-i" x="90" y="222" font-size="12.5" text-anchor="middle">Hombre Medieval</text>
<text class="esq-t esq-i" x="270" y="222" font-size="12.5" text-anchor="middle">Hombre del Renacimiento</text>
<text class="esq-t esq-b" x="90" y="252" font-size="12" text-anchor="middle">Una mirada</text>
<text class="esq-t esq-b" x="90" y="267" font-size="12" text-anchor="middle">más piadosa:</text>
<text class="esq-t esq-b" x="90" y="288" font-size="12" text-anchor="middle">Lo religioso</text>
<text class="esq-t esq-b" x="90" y="303" font-size="12" text-anchor="middle">Lo espiritual</text>
<text class="esq-t esq-b" x="90" y="318" font-size="12" text-anchor="middle">Lo cristiano</text>
<text class="esq-t esq-b" x="270" y="252" font-size="12" text-anchor="middle">Una mirada</text>
<text class="esq-t esq-b" x="270" y="267" font-size="12" text-anchor="middle">menos piadosa:</text>
<text class="esq-t esq-b" x="270" y="288" font-size="12" text-anchor="middle">Lo racional</text>
<text class="esq-t esq-b" x="270" y="303" font-size="12" text-anchor="middle">Lo literario</text>
<text class="esq-t esq-b" x="270" y="318" font-size="12" text-anchor="middle">Lo artístico</text>
</svg>
<figcaption>Esquema de elaboración propia.</figcaption></figure>

> …Pues es necesario no olvidar nunca lo siguiente: el Renacimiento fue uno de los triunfos del espíritu romance. Quien pretenda comprenderlo debe mostrarse sensible a la combinación romance de estoica gravedad y de voluntad claramente determinada (interesada en problemas que poco tienen que ver con la “plena expresión de la personalidad”) con una actitud de alegre y feliz regocijo; con una generosa y amplia bondad; y con cierta ingenua irresponsabilidad. Debe ser capaz de renunciar a la búsqueda permanente del alma, para poder experimentar un interés directo y apasionado en las cosas por sí mismas. Deberá ser capaz, también, de gozar de la esencia de las cosas en la belleza de su forma. Detrás de un rostro de Holbein o de Anthony More deberá percibir la risa de Rabelais…
> — Huizinga, *El problema del Renacimiento*, p. 27

La seriedad no niega el goce, sino que convive con una ligereza, una vitalidad que permite disfrutar el mundo sin angustia.

Esta frase hace alusión al libro “Modos de ver” de John Berger. En este contexto, Berger sugiere que, al observar retratos como los de Hans Holbein o de Anthony More, no hay que limitarse a la apariencia seria o solemne de los rostros representados. En cambio, debemos percibir también la ironía, la humanidad, o incluso el espíritu burlesco de la época, como el que aparece en las obras de François Rabelais, un autor conocido por su sátira.

![Enrique VIII, Holbein, 1537](images/renacimiento-holbein-enrique-viii.jpg)
![Mujer Anónima, Antonio Moro, 1565](images/renacimiento-moro-mujer.jpg)
![Autorretrato, François Rabelais](images/renacimiento-rabelais.jpg)`
  }
];
