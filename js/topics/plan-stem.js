export const planStem = [
  {
    "nombre": "Matemáticas",
    "nota": "El catálogo de partida ya cubre casi todas las clases de la MSC 2020 (702 de sus 1.415 entradas); por eso aquí solo se proponen las subramas que cobertura.json dejó como vacío y las tres agrupaciones de matemáticas aplicadas que sirven de material relacionado a las otras áreas. No se propone nada para las ramas ya cubiertas.",
    "ramas": [
      {
        "nombre": "Estadística aplicada: diseño de estudios y modelos",
        "prerrequisitos": [
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "Diseño de experimentos: aleatorizar, replicar y formar bloques",
          "Muestreo de encuestas: marco, estratos y ponderación",
          "Regresión lineal múltiple: cómo se interpreta cada coeficiente",
          "Regresión logística: modelar una probabilidad",
          "Análisis de la varianza: comparar más de dos grupos",
          "Métodos no paramétricos: cuando no se puede suponer normalidad",
          "Series temporales: tendencia, estacionalidad y pronóstico",
          "Comparaciones múltiples y el problema de buscar hasta encontrar",
          "Visualización honesta de datos: escalas, áreas y engaños frecuentes",
          "Análisis reproducible: del dato bruto al informe"
        ],
        "fuente": "https://mathscinet.ams.org/msnhtml/msc2020.pdf",
        "grupo": "Estadística",
        "idInventario": "MAT-EST",
        "estado": "propuesta",
        "materialRelacionado": [
          "statistics",
          "inference",
          "distributions",
          "sampling",
          "aprendizaje-estadistico",
          "teoria-decision-bayesiana",
          "grado-estimacion",
          "grado-modelos-datos"
        ],
        "lagunas": "Clase 62 de la MSC. El catálogo ya tiene itinerarios de estadística e inferencia; se proponen solo los temas que cobertura.json no localizó. La bioestadística con datos de salud está en Medicina («Bioestadística para ciencias de la salud»)."
      },
      {
        "nombre": "Teoría de conjuntos y fundamentos",
        "prerrequisitos": [
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "Conjuntos, relaciones y funciones como lenguaje de las matemáticas",
          "Cardinalidad: comparar tamaños de conjuntos infinitos",
          "Los axiomas de Zermelo y Fraenkel, uno a uno",
          "Números ordinales e inducción transfinita",
          "El axioma de elección y sus formas equivalentes",
          "Paradojas de la teoría ingenua de conjuntos y cómo se evitan",
          "Construcción de los números: de los naturales a los reales"
        ],
        "fuente": "https://mathscinet.ams.org/msnhtml/msc2020.pdf",
        "grupo": "Fundamentos",
        "idInventario": "MAT-LOG",
        "estado": "propuesta",
        "materialRelacionado": [
          "logic",
          "infinity",
          "teoria-modelos",
          "grado-logica",
          "puente-demostraciones",
          "orden-reticulos"
        ],
        "lagunas": "Clase 03 de la MSC. cobertura.json anotó este itinerario como «por comprobar en el contenido»: puede solaparse con «infinity» y «grado-logica»."
      },
      {
        "nombre": "Matemáticas para las ciencias de la vida y la salud",
        "prerrequisitos": [
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "Crecimiento y decaimiento en biología: exponenciales y logaritmos con datos reales",
          "Leyes de escala en los seres vivos: por qué un elefante no es un ratón grande",
          "Modelos de compartimentos: la concentración de un fármaco en el tiempo",
          "Teorema de Bayes en las pruebas diagnósticas",
          "Difusión y transporte en tejidos: de la ley de Fick a los tiempos característicos",
          "Modelos de poblaciones celulares: crecimiento tumoral simplificado",
          "Excitabilidad: un modelo reducido de la neurona",
          "Genética de poblaciones con ecuaciones en diferencias",
          "Dinámica de la glucosa y la insulina: un modelo de retroalimentación"
        ],
        "fuente": "https://mathscinet.ams.org/msnhtml/msc2020.pdf",
        "grupo": "Matemáticas aplicadas (material relacionado con otras áreas)",
        "idInventario": "MAT-APL",
        "estado": "propuesta",
        "materialRelacionado": [
          "bodyphysics",
          "bodyphysics--heart",
          "epidemics",
          "populations",
          "procesos-biologicos",
          "drugs",
          "biofisica-medicion",
          "diffeq",
          "powerlaws",
          "markov",
          "sistemas-complejos"
        ],
        "lagunas": "Clase 92 de la MSC. Aquí se conservan y agrupan los cursos de matemáticas aplicadas del catálogo («El corazón como bomba», modelos de epidemias, poblaciones, diseño de fármacos, biofísica y medición). Son material relacionado de Medicina y de Biología: enseñan el modelo matemático, no la disciplina biomédica."
      },
      {
        "nombre": "Matemáticas para la ingeniería",
        "prerrequisitos": [
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "Transformada de Laplace para circuitos y sistemas de control",
          "Variable compleja para ingeniería: fasores e impedancias",
          "Señales discretas y transformada discreta de Fourier",
          "Álgebra lineal para estructuras y redes: sistemas grandes y dispersos",
          "Elementos finitos en una dimensión: de la barra a la viga",
          "Probabilidad para la fiabilidad: tasas de fallo y vida útil",
          "Análisis dimensional y semejanza para ensayos a escala",
          "Optimización con restricciones en problemas de diseño"
        ],
        "fuente": "https://mathscinet.ams.org/msnhtml/msc2020.pdf",
        "grupo": "Matemáticas aplicadas (material relacionado con otras áreas)",
        "idInventario": "MAT-APL",
        "estado": "propuesta",
        "materialRelacionado": [
          "control",
          "fourier",
          "transformadas-integrales",
          "numerics",
          "linalg",
          "optimization",
          "edp-contornos",
          "units",
          "computacion-cientifica",
          "viga-simplemente-apoyada (investigacion-stem)"
        ],
        "lagunas": "Clases 65, 74, 93 y 94 de la MSC. Material relacionado de Ingeniería; varios temas existen ya en el catálogo como matemáticas puras o física."
      },
      {
        "nombre": "Matemáticas para la informática",
        "prerrequisitos": [
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "Lógica proposicional y de predicados para especificar programas",
          "Demostraciones por inducción aplicadas a la corrección de algoritmos",
          "Relaciones, grafos y árboles como estructuras de datos",
          "Conteo y probabilidad discreta para analizar algoritmos",
          "Aritmética modular y cuerpos finitos para códigos y criptografía",
          "Álgebra lineal para gráficos y aprendizaje automático",
          "Notación asintótica: comparar el crecimiento de funciones"
        ],
        "fuente": "https://mathscinet.ams.org/msnhtml/msc2020.pdf",
        "grupo": "Matemáticas aplicadas (material relacionado con otras áreas)",
        "idInventario": "MAT-APL",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://csed.acm.org/knowledge-areas/"
        ],
        "materialRelacionado": [
          "logic",
          "graphs",
          "counting",
          "recursion",
          "algorithms",
          "binary",
          "informacion-codigos",
          "criptografia-matematica",
          "logica-computabilidad",
          "grado-algoritmos",
          "ml"
        ],
        "lagunas": "Clase 68 de la MSC y área «Mathematical and Statistical Foundations» de CS2023. Material relacionado de Tecnología e informática."
      }
    ]
  },
  {
    "nombre": "Ciencias naturales",
    "nota": "La física y la astronomía están cubiertas en el catálogo; se proponen las subramas de química, biología, ciencias de la Tierra, ambientales y agrarias que FOS 2007 y CINE-F nombran y el catálogo no tiene.",
    "ramas": [
      {
        "nombre": "Química analítica",
        "prerrequisitos": [
          "Química de secundaria"
        ],
        "cursos": [
          "Valoraciones ácido-base: medir una concentración con una bureta",
          "Gravimetría: pesar para conocer la composición",
          "Espectrofotometría y ley de Lambert-Beer",
          "Cromatografía: separar para identificar",
          "Electrodos y medida del pH",
          "Calibración, límite de detección y cifras significativas",
          "Toma y preparación de muestras: la parte que más errores causa",
          "Validación de un método: exactitud, precisión y trazabilidad"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Química",
        "idInventario": "NAT-QUI",
        "estado": "propuesta",
        "materialRelacionado": [
          "acids",
          "equilibrium",
          "spectroscopy",
          "errores-medicion",
          "instrumentacion-metrologia",
          "reactions"
        ]
      },
      {
        "nombre": "Química inorgánica descriptiva",
        "prerrequisitos": [
          "Química de secundaria"
        ],
        "cursos": [
          "Hidrógeno, oxígeno y agua",
          "Metales alcalinos y alcalinotérreos",
          "Halógenos y gases nobles",
          "Carbono y silicio: de los diamantes a los silicatos",
          "Nitrógeno y fósforo: ciclos naturales y fertilizantes",
          "Azufre y sus compuestos",
          "Metales de transición y compuestos de coordinación",
          "Sólidos inorgánicos: redes cristalinas y defectos"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Química",
        "idInventario": "NAT-QUI",
        "estado": "propuesta",
        "materialRelacionado": [
          "periodic",
          "bonding",
          "shapes",
          "colour",
          "electrochem"
        ]
      },
      {
        "nombre": "Química de polímeros y coloides",
        "prerrequisitos": [
          "Química de secundaria"
        ],
        "cursos": [
          "De monómero a polímero: adición y condensación",
          "Familias de plásticos y sus propiedades",
          "Elastómeros y fibras: por qué un polímero estira y otro resiste",
          "Degradación y reciclaje de los plásticos",
          "Coloides: emulsiones, espumas y geles",
          "Tensioactivos: por qué limpia un detergente",
          "Polímeros naturales: celulosa, almidón y proteínas"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Química",
        "idInventario": "NAT-QUI",
        "estado": "propuesta",
        "materialRelacionado": [
          "organic",
          "imf",
          "fisica-de-polimeros",
          "materia-blanda",
          "materials"
        ],
        "lagunas": "FOS 1.4 nombra «polymer science» y «colloid chemistry». El catálogo tiene física de polímeros; falta la química."
      },
      {
        "nombre": "Química ambiental",
        "prerrequisitos": [
          "Química de secundaria"
        ],
        "cursos": [
          "Química de la atmósfera: ozono estratosférico y ozono troposférico",
          "Lluvia ácida: origen y efectos",
          "Química del agua natural: dureza, oxígeno disuelto y eutrofización",
          "Metales pesados y contaminantes persistentes: exposición y prevención",
          "Ciclo del carbono y acidificación del océano",
          "Tratamiento del agua potable y de las aguas residuales: fundamento químico",
          "Química verde: los doce principios con ejemplos"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Química",
        "idInventario": "NAT-QUI",
        "estado": "propuesta",
        "materialRelacionado": [
          "acids",
          "equilibrium",
          "climate",
          "reactions"
        ],
        "lagunas": "Enfoque de prevención y protección; sin síntesis de sustancias peligrosas."
      },
      {
        "nombre": "Biología celular y molecular general",
        "prerrequisitos": [
          "Biología de secundaria",
          "Química de secundaria"
        ],
        "cursos": [
          "Células procariotas y eucariotas: qué tienen en común y qué no",
          "La célula vegetal: pared, cloroplastos y vacuola",
          "Fotosíntesis: de la luz al azúcar",
          "Respiración y fermentación en distintos organismos",
          "Microscopios: qué se ve con cada tipo",
          "Expresión de los genes en bacterias y en eucariotas",
          "Técnicas de biología molecular: qué pregunta responde cada una",
          "Origen de la célula eucariota: la teoría endosimbiótica"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Biología",
        "idInventario": "NAT-BIO-CEL",
        "estado": "con curso desarrollado en esta investigación",
        "cursosDesarrollados": [
          {
            "titulo": "Membranas y transporte celular",
            "archivo": "work/investigacion-stem/membranas-transporte-celular.json"
          }
        ],
        "materialRelacionado": [
          "biochem",
          "biochem--membranes",
          "light"
        ],
        "lagunas": "La célula humana tiene su curso en Medicina («Biología celular humana»); aquí va la biología celular de todos los seres vivos. Las técnicas se explican por lo que informan, sin protocolos."
      },
      {
        "nombre": "Genética y evolución",
        "prerrequisitos": [
          "Biología de secundaria"
        ],
        "cursos": [
          "Los experimentos de Mendel paso a paso",
          "Ligamiento y mapas genéticos",
          "Selección natural: variación, herencia y éxito reproductivo",
          "Deriva genética, migración y efecto fundador",
          "Especiación: cómo se separan las especies",
          "Árboles filogenéticos: cómo se leen y cómo se construyen",
          "Pruebas de la evolución: fósiles, anatomía comparada y genomas",
          "Evolución humana: qué cuentan los fósiles y los genomas",
          "Coevolución: adaptaciones recíprocas entre especies"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Biología",
        "idInventario": "NAT-BIO-GEN",
        "estado": "propuesta",
        "materialRelacionado": [
          "probability",
          "populations",
          "markov",
          "games"
        ],
        "lagunas": "La genética humana y clínica está en Medicina («Genética humana y genómica»)."
      },
      {
        "nombre": "Microbiología general",
        "prerrequisitos": [
          "Biología de secundaria"
        ],
        "cursos": [
          "Diversidad microbiana: bacterias, arqueas, hongos, protistas y virus",
          "Los microorganismos en los ciclos del carbono y del nitrógeno",
          "Microbios del suelo, del agua y de ambientes extremos",
          "Fermentaciones tradicionales: pan, yogur y vino como procesos biológicos",
          "Simbiosis: líquenes, micorrizas y bacterias fijadoras de nitrógeno",
          "Historia de la microbiología: Leeuwenhoek, Pasteur y Koch",
          "El descubrimiento de los antibióticos y sus consecuencias",
          "Hongos: biología y papel en los ecosistemas"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Biología",
        "idInventario": "NAT-BIO-MIC",
        "estado": "propuesta",
        "lagunas": "Alcance de uso dual: biología, ecología, historia y prevención; sin métodos para cultivar, modificar o propagar patógenos. FOS 1.6 nombra «microbiology», «virology» y «mycology». La microbiología médica está en Medicina."
      },
      {
        "nombre": "Botánica y fisiología vegetal",
        "prerrequisitos": [
          "Biología de secundaria"
        ],
        "cursos": [
          "Grandes grupos de plantas: musgos, helechos, gimnospermas y angiospermas",
          "Raíz, tallo y hoja: estructura y función",
          "Transporte de agua y de savia en la planta",
          "Flor, polinización, fruto y semilla",
          "Hormonas vegetales y respuestas a la luz y a la gravedad",
          "Germinación y crecimiento: de la semilla a la planta adulta",
          "Identificar plantas con una clave dicotómica",
          "Plantas y personas: domesticación y cultivos"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Biología",
        "idInventario": "NAT-BIO-ORG",
        "estado": "propuesta",
        "lagunas": "Subrama sin cobertura en el catálogo de partida."
      },
      {
        "nombre": "Zoología y comportamiento animal",
        "prerrequisitos": [
          "Biología de secundaria"
        ],
        "cursos": [
          "Planes corporales: los grandes grupos de animales",
          "Invertebrados: de las esponjas a los artrópodos",
          "Insectos: diversidad, metamorfosis y papel ecológico",
          "Vertebrados: peces, anfibios, reptiles, aves y mamíferos",
          "Anatomía y fisiología comparadas: un mismo problema, soluciones distintas",
          "Comportamiento animal: instinto, aprendizaje y comunicación",
          "Migraciones y orientación: cómo encuentran el camino los animales",
          "Aves: cómo se observan y se identifican"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Biología",
        "idInventario": "NAT-BIO-ORG",
        "estado": "propuesta",
        "materialRelacionado": [
          "flight",
          "navigation",
          "bodyphysics"
        ],
        "lagunas": "FOS 1.6 nombra «zoology, ornithology, entomology, behavioural sciences biology». Subrama sin cobertura en el catálogo de partida."
      },
      {
        "nombre": "Biología del desarrollo y de la reproducción",
        "prerrequisitos": [
          "Biología celular y molecular general"
        ],
        "cursos": [
          "Reproducción sexual y asexual: ventajas e inconvenientes",
          "Fecundación y primeras divisiones en animales modelo",
          "Genes que organizan el cuerpo: ejes y segmentos",
          "Metamorfosis en insectos y anfibios",
          "Regeneración: por qué unos animales la tienen y otros no",
          "Desarrollo de las plantas: meristemos",
          "Ciclos de vida: alternancia de generaciones"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Biología",
        "idInventario": "NAT-BIO-ORG",
        "estado": "propuesta",
        "lagunas": "FOS 1.6 nombra «reproductive biology» y «developmental biology». El desarrollo humano está en Medicina («Embriología humana»)."
      },
      {
        "nombre": "Ecología y biodiversidad",
        "prerrequisitos": [
          "Biología de secundaria"
        ],
        "cursos": [
          "Niveles de organización: individuo, población, comunidad y ecosistema",
          "Flujo de energía y redes tróficas",
          "Ciclos del agua, del carbono, del nitrógeno y del fósforo",
          "Dinámica de poblaciones en el campo: censos y tablas de vida",
          "Competencia, depredación y mutualismo",
          "Biomas terrestres: cómo el clima decide la vegetación",
          "Ecosistemas marinos y de agua dulce",
          "Medir la biodiversidad: riqueza, abundancia e índices",
          "Conservación: especies amenazadas, hábitats y áreas protegidas",
          "Especies invasoras: cómo llegan, por qué prosperan y qué daño causan"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Biología",
        "idInventario": "NAT-AMB",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802225028/http://www.uis.unesco.org/Education/Documents/isced-fields-of-education-training-2013ES.pdf"
        ],
        "materialRelacionado": [
          "populations",
          "procesos-biologicos",
          "sistemas-complejos",
          "climate"
        ],
        "lagunas": "El catálogo tiene modelos matemáticos de poblaciones (material relacionado), no ecología."
      },
      {
        "nombre": "Bioquímica y biología molecular",
        "prerrequisitos": [
          "Química de secundaria",
          "Biología celular y molecular general"
        ],
        "cursos": [
          "Agua, pH y tampones en los seres vivos",
          "Termodinámica de las reacciones biológicas: acoplar para avanzar",
          "Bioenergética: gradientes de protones y síntesis de trifosfato de adenosina (ATP)",
          "Rutas metabólicas comparadas: fermentaciones y respiraciones",
          "Estructura de los ácidos nucleicos",
          "Estructura de proteínas: niveles, métodos y bases de datos públicas",
          "Regulación de enzimas: alosterismo y modificación covalente",
          "Lípidos y membranas: de la molécula a la bicapa"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Biología",
        "idInventario": "NAT-BQB",
        "estado": "propuesta",
        "materialRelacionado": [
          "biochem",
          "biochem--membranes",
          "thermochem",
          "acids",
          "equilibrium",
          "membranas-transporte-celular (investigacion-stem)"
        ],
        "lagunas": "El itinerario «biochem» del catálogo cubre ADN, enzimas y plegamiento de proteínas; cobertura.json anotó como vacío el metabolismo y la bioenergética. La bioquímica orientada al cuerpo humano está en Medicina."
      },
      {
        "nombre": "Biotecnología: principios, usos y regulación",
        "prerrequisitos": [
          "Bioquímica y biología molecular",
          "Genética y evolución"
        ],
        "cursos": [
          "Qué es la biotecnología: de la fermentación a la ingeniería genética",
          "Organismos modificados genéticamente: qué son, para qué se usan y cómo se regulan",
          "Biotecnología médica: insulina recombinante y anticuerpos monoclonales como ejemplos",
          "Biotecnología ambiental: biorremediación y depuración",
          "Biotecnología agrícola: mejora vegetal clásica y moderna",
          "Biotecnología industrial: enzimas, bioplásticos y biocombustibles",
          "Bioética y bioseguridad: convenios y principio de precaución"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Biología",
        "idInventario": "NAT-BQB",
        "estado": "propuesta",
        "lagunas": "FOS reparte la biotecnología en 2.8, 2.9, 3.4 y 4.4. Alcance: principios, historia, usos civiles y regulación; sin protocolos de modificación genética."
      },
      {
        "nombre": "Geología: minerales, rocas y tiempo geológico",
        "prerrequisitos": [
          "Química de secundaria",
          "Física de secundaria"
        ],
        "cursos": [
          "Minerales: propiedades e identificación",
          "Tectónica de placas: bordes, movimientos y pruebas",
          "Volcanes: tipos de erupción y de edificio",
          "Tiempo geológico: datación relativa y absoluta",
          "Estratigrafía: leer una sucesión de capas",
          "Fósiles y paleontología: qué cuentan de la historia de la vida",
          "Mapas y cortes geológicos",
          "Geomorfología: cómo el agua, el hielo y el viento modelan el relieve",
          "Recursos minerales y energéticos: origen y límites",
          "Riesgos geológicos: terremotos, volcanes y deslizamientos"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Ciencias de la Tierra y del ambiente",
        "idInventario": "NAT-TIE",
        "estado": "con curso desarrollado en esta investigación",
        "cursosDesarrollados": [
          {
            "titulo": "El ciclo de las rocas",
            "archivo": "work/investigacion-stem/ciclo-de-las-rocas.json"
          }
        ],
        "materialRelacionado": [
          "earthquakes",
          "geofisica",
          "maps",
          "nuclear"
        ],
        "lagunas": "FOS 1.5 nombra «mineralogy», «palaeontology», «geology» y «volcanology»."
      },
      {
        "nombre": "Hidrología, oceanografía y suelos",
        "prerrequisitos": [
          "Física de secundaria",
          "Química de secundaria"
        ],
        "cursos": [
          "Ciclo del agua y balance hídrico de una cuenca",
          "Ríos: caudal, erosión, transporte y crecidas",
          "Aguas subterráneas y acuíferos",
          "Océanos: salinidad, temperatura y corrientes",
          "Glaciares y criosfera: cómo se forma, se mueve y se funde el hielo",
          "Formación del suelo y perfiles",
          "Geoquímica: cómo se reparten los elementos en la Tierra",
          "Recursos hídricos: disponibilidad, usos y sequías"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Ciencias de la Tierra y del ambiente",
        "idInventario": "NAT-TIE",
        "estado": "propuesta",
        "materialRelacionado": [
          "oceanwaves",
          "tides",
          "fluids",
          "medios-porosos",
          "dinamica-geofluidos",
          "climate"
        ],
        "lagunas": "FOS 1.5 nombra «oceanography, hydrology, water resources» y «geochemistry»; la ciencia del suelo figura en FOS 4.1."
      },
      {
        "nombre": "Ciencias ambientales",
        "prerrequisitos": [
          "Biología de secundaria",
          "Química de secundaria"
        ],
        "cursos": [
          "Contaminación del aire, del agua y del suelo: fuentes e indicadores",
          "Residuos y economía circular",
          "Energía y ambiente: comparar fuentes por sus impactos",
          "Huella de carbono y huella hídrica: cómo se calculan",
          "Evaluación de impacto ambiental: etapas",
          "Servicios de los ecosistemas",
          "Cambio global: usos del suelo, clima y biodiversidad",
          "Educación y comunicación ambiental"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802225028/http://www.uis.unesco.org/Education/Documents/isced-fields-of-education-training-2013ES.pdf",
        "grupo": "Ciencias de la Tierra y del ambiente",
        "idInventario": "NAT-AMB",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "climate",
          "weather",
          "grid",
          "energy"
        ],
        "lagunas": "CINE-F 052 separa «ciencias del medio ambiente» (0521) de «medio ambiente natural y vida silvestre» (0522)."
      },
      {
        "nombre": "Agricultura y ciencia del suelo",
        "prerrequisitos": [
          "Biología de secundaria",
          "Química de secundaria"
        ],
        "cursos": [
          "Suelo fértil: textura, estructura, materia orgánica y nutrientes",
          "Nutrición de las plantas y fertilización",
          "Riego: cuánta agua necesita un cultivo",
          "Mejora vegetal: selección y cruzamiento",
          "Manejo integrado de plagas y enfermedades de los cultivos",
          "Rotaciones y agricultura de conservación",
          "Horticultura y viticultura: principios",
          "Agricultura y clima: adaptación y emisiones"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Ciencias agrarias, forestales, pesca y alimentos",
        "idInventario": "NAT-AGR",
        "estado": "propuesta",
        "lagunas": "FOS 4.1. Rama sin cobertura en el catálogo de partida."
      },
      {
        "nombre": "Ciencias forestales, pesca y acuicultura",
        "prerrequisitos": [
          "Biología de secundaria"
        ],
        "cursos": [
          "El bosque como ecosistema: estructura y sucesión",
          "Medir un bosque: inventario y crecimiento",
          "Gestión forestal sostenible: cuánto se puede cortar sin agotar el bosque",
          "Incendios forestales: comportamiento del fuego y prevención",
          "Pesquerías: rendimiento máximo sostenible y sobrepesca",
          "Acuicultura: principios y efectos ambientales"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Ciencias agrarias, forestales, pesca y alimentos",
        "idInventario": "NAT-AGR",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802225028/http://www.uis.unesco.org/Education/Documents/isced-fields-of-education-training-2013ES.pdf"
        ],
        "materialRelacionado": [
          "populations",
          "optimization"
        ],
        "lagunas": "FOS 4.1 («forestry», «fishery») y CINE-F 082 y 083."
      },
      {
        "nombre": "Ciencia animal y producción ganadera",
        "prerrequisitos": [
          "Biología de secundaria"
        ],
        "cursos": [
          "Nutrición y alimentación de los animales de granja",
          "Reproducción y mejora genética animal",
          "Bienestar animal: cómo se define y se evalúa",
          "Sistemas de producción: extensivo e intensivo",
          "Producción de leche: de la ubre al tanque",
          "Ganadería y ambiente: emisiones y uso del suelo"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf",
        "grupo": "Ciencias agrarias, forestales, pesca y alimentos",
        "idInventario": "NAT-AGR",
        "estado": "propuesta",
        "lagunas": "FOS 4.2 («animal and dairy science»). La sanidad animal está en Medicina («Veterinaria»)."
      },
      {
        "nombre": "Ciencia y tecnología de los alimentos",
        "prerrequisitos": [
          "Química de secundaria",
          "Biología de secundaria"
        ],
        "cursos": [
          "Composición de los alimentos: agua, glúcidos, lípidos y proteínas",
          "Por qué se estropean los alimentos",
          "Conservación por calor, frío, secado y acidez",
          "Fermentaciones alimentarias: principios",
          "Aditivos: funciones y evaluación de su seguridad",
          "Análisis sensorial: medir sabor, olor y textura con personas",
          "Envases y vida útil",
          "Sistemas de control de la seguridad alimentaria: análisis de peligros y puntos críticos"
        ],
        "fuente": "https://webarchive.unesco.org/web/20160802225028/http://www.uis.unesco.org/Education/Documents/isced-fields-of-education-training-2013ES.pdf",
        "grupo": "Ciencias agrarias, forestales, pesca y alimentos",
        "idInventario": "NAT-AGR",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "thermo",
          "heat",
          "acids"
        ],
        "lagunas": "CINE-F 0721 («procesamiento de alimentos») y FOS 2.11 («food and beverages»). La nutrición humana está en Medicina."
      }
    ]
  },
  {
    "nombre": "Tecnología e informática",
    "nota": "Subramas tomadas de las 17 áreas de CS2023, del índice de SWEBOK, de DigComp 3.0, de los criterios de computación de ABET y, para ciberseguridad, solo de las categorías defensivas y de gobierno del marco NICE.",
    "ramas": [
      {
        "nombre": "Competencia digital ciudadana",
        "prerrequisitos": [
          "Lectura comprensiva"
        ],
        "cursos": [
          "Buscar información en internet y evaluar su fiabilidad",
          "Organizar archivos, carpetas y copias de seguridad",
          "Comunicarse y colaborar en línea: correo, documentos compartidos y videollamadas",
          "Crear contenidos digitales: texto, hojas de cálculo y presentaciones",
          "Derechos de autor y licencias abiertas",
          "Proteger dispositivos, cuentas y datos personales",
          "Bienestar digital: tiempo de pantalla, atención y trato en línea",
          "Resolver problemas técnicos habituales paso a paso",
          "Usar asistentes de inteligencia artificial con criterio"
        ],
        "fuente": "https://joint-research-centre.ec.europa.eu/projects-and-activities/education-and-training/digital-transformation-education/digital-competence-framework-citizens-digcomp/digcomp-framework_en",
        "grupo": "Competencia digital",
        "idInventario": "TEC-USO",
        "estado": "propuesta",
        "lagunas": "Rama sin cobertura en el catálogo. DigComp 3.0 define cinco áreas de competencia; no se han leído sus niveles de dominio."
      },
      {
        "nombre": "Fundamentos de programación",
        "prerrequisitos": [
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "Variables, tipos y expresiones",
          "Condicionales y bucles: decidir y repetir en un programa",
          "Funciones: dividir un problema en partes",
          "Listas, diccionarios y otras colecciones",
          "Leer y escribir archivos",
          "Depurar: encontrar un error con método",
          "Pruebas unitarias desde el primer programa",
          "Leer código ajeno: estrategias para entender un programa que no has escrito"
        ],
        "fuente": "https://csed.acm.org/knowledge-areas/",
        "grupo": "Programación e ingeniería del software",
        "idInventario": "TEC-PRO",
        "estado": "propuesta",
        "materialRelacionado": [
          "coding",
          "recursion",
          "algorithms",
          "patrones-y-algoritmos",
          "binary"
        ],
        "lagunas": "Área «Software Development Fundamentals» de CS2023. El catálogo tiene «coding»; no se ha comprobado lección a lección qué cubre."
      },
      {
        "nombre": "Lenguajes y paradigmas de programación",
        "prerrequisitos": [
          "Fundamentos de programación"
        ],
        "cursos": [
          "Programación orientada a objetos: clases, objetos y herencia",
          "Programación funcional: funciones puras y composición",
          "Sistemas de tipos: estáticos y dinámicos",
          "Gestión de memoria: pila, montículo y recolección de basura",
          "Compiladores e intérpretes: del texto a la ejecución",
          "Expresiones regulares y gramáticas",
          "Concurrencia en el lenguaje: hilos, tareas y promesas"
        ],
        "fuente": "https://csed.acm.org/knowledge-areas/",
        "grupo": "Programación e ingeniería del software",
        "idInventario": "TEC-PRO",
        "estado": "propuesta",
        "materialRelacionado": [
          "automata",
          "computability",
          "logica-computabilidad"
        ],
        "lagunas": "Área «Foundations of Programming Languages» de CS2023."
      },
      {
        "nombre": "Ingeniería del software: requisitos, diseño y pruebas",
        "prerrequisitos": [
          "Fundamentos de programación"
        ],
        "cursos": [
          "Requisitos: qué debe hacer el sistema y cómo se escribe",
          "Arquitectura del software: capas, servicios y eventos",
          "Diseño: cohesión, acoplamiento y patrones frecuentes",
          "Control de versiones con ramas y revisiones",
          "Pruebas: unitarias, de integración y de sistema",
          "Integración y entrega continuas",
          "Estimación y planificación de un proyecto",
          "Métodos ágiles y métodos por fases: cuándo conviene cada uno"
        ],
        "fuente": "https://www.computer.org/education/bodies-of-knowledge/software-engineering",
        "grupo": "Programación e ingeniería del software",
        "idInventario": "TEC-PRO",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://csed.acm.org/knowledge-areas/"
        ],
        "lagunas": "Capítulos 1–5 y 9–10 del índice de SWEBOK; no se ha leído el texto de los capítulos."
      },
      {
        "nombre": "Operación, mantenimiento y calidad del software",
        "prerrequisitos": [
          "Ingeniería del software: requisitos, diseño y pruebas"
        ],
        "cursos": [
          "Mantenimiento: corregir, adaptar y mejorar sin romper",
          "Gestión de la configuración y de las versiones publicadas",
          "Observabilidad: registros, métricas y trazas",
          "Calidad del software: atributos y cómo se miden",
          "Deuda técnica y refactorización",
          "Gestión de incidentes y análisis posterior sin culpables",
          "Seguridad en el ciclo de desarrollo",
          "Economía del software: coste, valor y riesgo"
        ],
        "fuente": "https://www.computer.org/education/bodies-of-knowledge/software-engineering",
        "grupo": "Programación e ingeniería del software",
        "idInventario": "TEC-PRO",
        "estado": "propuesta",
        "lagunas": "Capítulos 6–8, 12, 13 y 15 del índice de SWEBOK."
      },
      {
        "nombre": "Arquitectura y organización de computadores",
        "prerrequisitos": [
          "Fundamentos de programación"
        ],
        "cursos": [
          "De las puertas lógicas al sumador",
          "Representación de enteros y de números en coma flotante",
          "El procesador: buscar, decodificar y ejecutar",
          "Lenguaje ensamblador: leer un programa pequeño",
          "Jerarquía de memoria y caché",
          "Entrada, salida e interrupciones",
          "Segmentación y paralelismo dentro del procesador",
          "Consumo de energía y rendimiento"
        ],
        "fuente": "https://csed.acm.org/knowledge-areas/",
        "grupo": "Sistemas",
        "idInventario": "TEC-SIS",
        "estado": "propuesta",
        "materialRelacionado": [
          "digital",
          "binary",
          "semiconductors"
        ],
        "lagunas": "Área «Architecture and Organization» de CS2023. FOS envía el hardware a ingeniería (2.2); se referencia desde Ingeniería eléctrica."
      },
      {
        "nombre": "Sistemas operativos",
        "prerrequisitos": [
          "Arquitectura y organización de computadores"
        ],
        "cursos": [
          "Qué hace un sistema operativo",
          "Procesos e hilos: cómo un ordenador hace varias cosas a la vez",
          "Planificación del procesador: quién se ejecuta y durante cuánto tiempo",
          "Memoria virtual y paginación",
          "Sistemas de archivos: cómo se guardan y se encuentran los datos en un disco",
          "Concurrencia: condiciones de carrera, cerrojos e interbloqueos",
          "Permisos y aislamiento entre programas",
          "Virtualización y contenedores: varios sistemas aislados en una sola máquina"
        ],
        "fuente": "https://csed.acm.org/knowledge-areas/",
        "grupo": "Sistemas",
        "idInventario": "TEC-SIS",
        "estado": "propuesta",
        "lagunas": "Área «Operating Systems» de CS2023."
      },
      {
        "nombre": "Redes y comunicación",
        "prerrequisitos": [
          "Fundamentos de programación"
        ],
        "cursos": [
          "Cómo viaja un mensaje por internet: capas y encapsulación",
          "Direcciones, subredes y encaminamiento",
          "Transporte fiable: control de errores, de flujo y de congestión",
          "Sistema de nombres de dominio",
          "El protocolo de la web y su versión cifrada",
          "Redes locales cableadas e inalámbricas",
          "Redes móviles: de la celda al núcleo",
          "Diagnóstico de una red con herramientas básicas"
        ],
        "fuente": "https://csed.acm.org/knowledge-areas/",
        "grupo": "Sistemas",
        "idInventario": "TEC-RED",
        "estado": "propuesta",
        "materialRelacionado": [
          "informacion-codigos",
          "graphs",
          "emwaves",
          "planificacion-redes"
        ],
        "lagunas": "Área «Networking and Communication» de CS2023. Rama sin cobertura en el catálogo."
      },
      {
        "nombre": "Computación paralela y distribuida",
        "prerrequisitos": [
          "Sistemas operativos",
          "Redes y comunicación"
        ],
        "cursos": [
          "Paralelismo y concurrencia: en qué se diferencian",
          "Aceleración y ley de Amdahl",
          "Programar con memoria compartida",
          "Paso de mensajes: coordinar procesos que no comparten memoria",
          "Relojes, orden de eventos y consenso",
          "Replicación y tolerancia a fallos",
          "Coherencia, disponibilidad y particiones: el compromiso",
          "Computación en la nube: modelos de servicio"
        ],
        "fuente": "https://csed.acm.org/knowledge-areas/",
        "grupo": "Sistemas",
        "idInventario": "TEC-RED",
        "estado": "propuesta",
        "lagunas": "Área «Parallel and Distributed Computing» de CS2023."
      },
      {
        "nombre": "Gestión de datos",
        "prerrequisitos": [
          "Fundamentos de programación"
        ],
        "cursos": [
          "Modelo entidad-relación: del enunciado al esquema",
          "Normalización: por qué y hasta dónde",
          "Transacciones: atomicidad, coherencia, aislamiento y durabilidad",
          "Índices y planes de consulta",
          "Bases de datos no relacionales: documentos, clave-valor y grafos",
          "Calidad y limpieza de datos",
          "Privacidad y protección de datos en el diseño",
          "Almacenes de datos y procesamiento por lotes"
        ],
        "fuente": "https://csed.acm.org/knowledge-areas/",
        "grupo": "Datos e inteligencia artificial",
        "idInventario": "TEC-DAT",
        "estado": "con curso desarrollado en esta investigación",
        "cursosDesarrollados": [
          {
            "titulo": "Bases de datos relacionales",
            "archivo": "work/investigacion-stem/bases-de-datos-relacionales.json"
          }
        ],
        "lagunas": "Área «Data Management» de CS2023."
      },
      {
        "nombre": "Ciencia de datos",
        "prerrequisitos": [
          "Gestión de datos",
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "El ciclo de un análisis de datos: de la pregunta a la conclusión",
          "Obtener y combinar datos de varias fuentes",
          "Análisis exploratorio con tablas y gráficos",
          "Modelos predictivos sencillos y su validación",
          "Sobreajuste y validación cruzada",
          "Comunicar resultados con incertidumbre",
          "Ética de los datos: sesgo, consentimiento y transparencia"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-computing-programs-2025-2026/",
        "grupo": "Datos e inteligencia artificial",
        "idInventario": "TEC-DAT",
        "estado": "propuesta",
        "materialRelacionado": [
          "statistics",
          "inference",
          "ml",
          "aprendizaje-estadistico",
          "sampling",
          "grado-modelos-datos"
        ],
        "lagunas": "Criterio de programa «Data Science, Data Analytics» de ABET (computación). El catálogo tiene estadística y aprendizaje automático como matemáticas."
      },
      {
        "nombre": "Inteligencia artificial y aprendizaje automático",
        "prerrequisitos": [
          "Fundamentos de programación",
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "Búsqueda en espacios de estados",
          "Representación del conocimiento y razonamiento",
          "Aprendizaje supervisado, no supervisado y por refuerzo: en qué se diferencian",
          "Evaluar un modelo: métricas y errores frecuentes",
          "Modelos de lenguaje: cómo generan texto y por qué se equivocan",
          "Visión por computador: de los píxeles a las etiquetas",
          "Equidad, explicabilidad y seguridad de los sistemas de inteligencia artificial",
          "Usos de la inteligencia artificial en ciencia y salud: posibilidades y límites"
        ],
        "fuente": "https://csed.acm.org/knowledge-areas/",
        "grupo": "Datos e inteligencia artificial",
        "idInventario": "TEC-IA",
        "estado": "propuesta",
        "materialRelacionado": [
          "ml",
          "neural",
          "aprendizaje-estadistico",
          "optimization"
        ],
        "lagunas": "Área «Artificial Intelligence» de CS2023. Rama cubierta en el catálogo en su parte matemática."
      },
      {
        "nombre": "Gráficos y técnicas interactivas",
        "prerrequisitos": [
          "Fundamentos de programación"
        ],
        "cursos": [
          "Del modelo tridimensional a la pantalla: la cadena de dibujo",
          "Color, luz y sombreado",
          "Curvas y superficies para modelar",
          "Animación: interpolar entre poses",
          "Trazado de rayos: principio",
          "Visualización de datos científicos"
        ],
        "fuente": "https://csed.acm.org/knowledge-areas/",
        "grupo": "Interacción y plataformas",
        "idInventario": "TEC-GRA",
        "estado": "propuesta",
        "materialRelacionado": [
          "graphics",
          "perspective",
          "linalg",
          "light",
          "colour"
        ],
        "lagunas": "Área «Graphics and Interactive Techniques» de CS2023."
      },
      {
        "nombre": "Interacción persona-ordenador y accesibilidad",
        "prerrequisitos": [
          "Lectura comprensiva"
        ],
        "cursos": [
          "Diseño centrado en las personas: observar antes de diseñar",
          "Prototipos en papel y en pantalla",
          "Pruebas de usabilidad con usuarios",
          "Accesibilidad web: percibir, operar, comprender",
          "Diseño para lectores de pantalla y navegación por teclado",
          "Color y contraste sin depender solo del color",
          "Escribir para interfaces: textos de botones, errores y ayudas"
        ],
        "fuente": "https://csed.acm.org/knowledge-areas/",
        "grupo": "Interacción y plataformas",
        "idInventario": "TEC-GRA",
        "estado": "propuesta",
        "lagunas": "Área «Human-Computer Interaction» de CS2023."
      },
      {
        "nombre": "Desarrollo para plataformas: web, móvil y sistemas empotrados",
        "prerrequisitos": [
          "Fundamentos de programación"
        ],
        "cursos": [
          "Cómo funciona una página web: estructura, estilo y comportamiento",
          "Aplicaciones web: cliente, servidor e interfaz de programación",
          "Aplicaciones móviles: ciclo de vida y permisos",
          "Programar un microcontrolador: sensores y actuadores",
          "Internet de las cosas: arquitectura y riesgos",
          "Desarrollo de videojuegos: el bucle de juego",
          "Rendimiento y consumo en dispositivos pequeños"
        ],
        "fuente": "https://csed.acm.org/knowledge-areas/",
        "grupo": "Interacción y plataformas",
        "idInventario": "TEC-PLA",
        "estado": "propuesta",
        "materialRelacionado": [
          "digital",
          "electricity"
        ],
        "lagunas": "Área «Specialized Platform Development» de CS2023. Rama sin cobertura en el catálogo."
      },
      {
        "nombre": "Seguridad informática: principios y diseño seguro",
        "prerrequisitos": [
          "Redes y comunicación",
          "Sistemas operativos"
        ],
        "cursos": [
          "Confidencialidad, integridad y disponibilidad",
          "Modelos de amenaza: qué se protege y de quién",
          "Autenticación: contraseñas, segundo factor y llaves",
          "Control de acceso y mínimo privilegio",
          "Criptografía aplicada: cifrar, firmar y verificar",
          "Diseño seguro: validar entradas y reducir la superficie expuesta",
          "Privacidad desde el diseño",
          "Factor humano: ingeniería social y cómo se previene"
        ],
        "fuente": "https://csed.acm.org/knowledge-areas/",
        "grupo": "Seguridad, sociedad y sistemas de información",
        "idInventario": "TEC-SEG",
        "estado": "propuesta",
        "materialRelacionado": [
          "crypto",
          "criptografia-matematica",
          "quantumcomp--bb84",
          "informacion-codigos"
        ],
        "lagunas": "Área «Security» de CS2023. Alcance defensivo: principios, diseño y prevención; sin desarrollo de exploits ni de código malicioso."
      },
      {
        "nombre": "Ciberseguridad defensiva: protección, detección y respuesta",
        "prerrequisitos": [
          "Seguridad informática: principios y diseño seguro"
        ],
        "cursos": [
          "Inventario y configuración segura de equipos",
          "Gestión de actualizaciones y de vulnerabilidades conocidas",
          "Copias de seguridad y recuperación",
          "Registro y supervisión: detectar lo anómalo",
          "Respuesta a incidentes: preparar, contener, recuperar y aprender",
          "Defensa en profundidad y segmentación de redes",
          "Seguridad del correo: suplantación y cómo se filtra",
          "Concienciación y formación de usuarios"
        ],
        "fuente": "https://niccs.cisa.gov/tools/nice-framework",
        "grupo": "Seguridad, sociedad y sistemas de información",
        "idInventario": "TEC-SEG",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://csrc.nist.gov/pubs/sp/800/181/r1/final"
        ],
        "lagunas": "Categoría «Protection and Defense» del marco NICE. De las demás categorías del marco (entre ellas «Investigation») no se propone ningún curso. Solo defensa y aplicaciones civiles."
      },
      {
        "nombre": "Gobierno, riesgo y cumplimiento en ciberseguridad",
        "prerrequisitos": [
          "Seguridad informática: principios y diseño seguro"
        ],
        "cursos": [
          "Análisis de riesgos: activos, amenazas, probabilidad e impacto",
          "Políticas de seguridad y responsabilidades",
          "Protección de datos personales: principios y obligaciones",
          "Continuidad del negocio: seguir funcionando tras un incidente grave",
          "Auditoría y evaluación de controles",
          "Seguridad en la cadena de suministro de software"
        ],
        "fuente": "https://niccs.cisa.gov/tools/nice-framework",
        "grupo": "Seguridad, sociedad y sistemas de información",
        "idInventario": "TEC-SEG",
        "estado": "propuesta",
        "lagunas": "Categoría «Oversight and Governance» del marco NICE. No se ha consultado ninguna norma legal de protección de datos para esta rama."
      },
      {
        "nombre": "Sistemas y tecnologías de la información",
        "prerrequisitos": [
          "Gestión de datos",
          "Redes y comunicación"
        ],
        "cursos": [
          "Sistemas de información en una organización: procesos y datos",
          "Análisis y modelado de procesos",
          "Administración de sistemas y servicios",
          "Gestión de proyectos tecnológicos",
          "Integración de sistemas mediante interfaces",
          "Gestión de servicios y atención a usuarios"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-computing-programs-2025-2026/",
        "grupo": "Seguridad, sociedad y sistemas de información",
        "idInventario": null,
        "estado": "propuesta",
        "lagunas": "Sin rama equivalente en mapa.md. Criterios de programa «Information Systems» e «Information Technology» de ABET (computación). No se han podido abrir las recomendaciones curriculares de ACM (error 403)."
      },
      {
        "nombre": "Sociedad, ética y profesión informática",
        "prerrequisitos": [
          "Lectura comprensiva"
        ],
        "cursos": [
          "Historia de la informática",
          "Propiedad intelectual y software libre",
          "Privacidad y vigilancia: qué datos se recogen y con qué límites",
          "Impacto ambiental de la computación",
          "Sesgos algorítmicos y decisiones automatizadas",
          "Responsabilidad profesional y códigos de ética",
          "Brecha digital e inclusión"
        ],
        "fuente": "https://csed.acm.org/knowledge-areas/",
        "grupo": "Seguridad, sociedad y sistemas de información",
        "idInventario": "TEC-SOC",
        "estado": "propuesta",
        "lagunas": "Área «Society, Ethics, and the Profession» de CS2023. Rama sin cobertura en el catálogo."
      }
    ]
  },
  {
    "nombre": "Ingeniería",
    "nota": "Subramas agrupadas por fundamentos y por disciplina según los criterios de programa de ABET y los campos 2.1–2.11 de FOS. Solo aplicaciones civiles.",
    "ramas": [
      {
        "nombre": "Estática y resistencia de materiales",
        "prerrequisitos": [
          "Física de secundaria",
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "Fuerzas, momentos y diagrama de cuerpo libre",
          "Armaduras: método de los nudos y de las secciones",
          "Diagramas de esfuerzo cortante y de momento flector",
          "Tensión y deformación: ley de Hooke en una barra",
          "Flexión de vigas: tensiones y flecha",
          "Torsión de ejes: tensiones y giro bajo un par",
          "Pandeo de columnas: por qué una barra esbelta cede antes de romperse",
          "Centro de gravedad y momentos de inercia de una sección"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Fundamentos comunes",
        "idInventario": "ING-CIV",
        "estado": "con curso desarrollado en esta investigación",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "cursosDesarrollados": [
          {
            "titulo": "Equilibrio de una viga simplemente apoyada",
            "archivo": "work/investigacion-stem/viga-simplemente-apoyada.json"
          }
        ],
        "materialRelacionado": [
          "forces",
          "machines",
          "materials",
          "teoria-elasticidad",
          "vectors"
        ],
        "lagunas": "Desglose propio: ABET nombra las disciplinas (criterios «Civil», «Mechanical» y «Engineering Mechanics»), no los temas."
      },
      {
        "nombre": "Dinámica, mecanismos y vibraciones",
        "prerrequisitos": [
          "Estática y resistencia de materiales"
        ],
        "cursos": [
          "Cinemática de mecanismos: barras, levas y engranajes",
          "Dinámica del sólido rígido en el plano",
          "Vibraciones de un grado de libertad",
          "Resonancia y aislamiento de vibraciones",
          "Equilibrado de rotores: por qué vibra una rueda y cómo se corrige",
          "Trenes de engranajes y relaciones de transmisión"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Fundamentos comunes",
        "idInventario": "ING-MEC",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "motion",
          "rotation",
          "circular",
          "momentum",
          "resonance",
          "gyroscopes",
          "mecanica-analitica"
        ]
      },
      {
        "nombre": "Termodinámica técnica y transferencia de calor",
        "prerrequisitos": [
          "Física de secundaria",
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "Balances de energía en sistemas abiertos",
          "Ciclos de potencia: del vapor a la turbina de gas",
          "Ciclos de refrigeración y bombas de calor",
          "Conducción, convección y radiación en problemas de ingeniería",
          "Intercambiadores de calor: tipos y cálculo básico",
          "Aire húmedo y climatización",
          "Combustión: balance y eficiencia"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Fundamentos comunes",
        "idInventario": "ING-MEC",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "thermo",
          "heat",
          "radiacion-termica",
          "energy"
        ],
        "lagunas": "Combustión solo como balance de energía y seguridad."
      },
      {
        "nombre": "Mecánica de fluidos aplicada e hidráulica",
        "prerrequisitos": [
          "Física de secundaria",
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "Presión hidrostática sobre paredes y compuertas",
          "Ecuación de Bernoulli con pérdidas",
          "Flujo en tuberías: pérdidas de carga y redes",
          "Bombas y turbinas: curvas características",
          "Flujo en canales abiertos",
          "Fuerzas sobre cuerpos: arrastre y sustentación",
          "Semejanza y ensayos en modelo"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Fundamentos comunes",
        "idInventario": "ING-CIV",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "fluids",
          "viscous",
          "flight",
          "medios-porosos"
        ]
      },
      {
        "nombre": "Diseño, expresión gráfica y fabricación",
        "prerrequisitos": [
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "Dibujo técnico: vistas, cortes y acotación",
          "Tolerancias y ajustes: cuánto puede desviarse una pieza y seguir encajando",
          "Diseño asistido por ordenador: del boceto a la pieza",
          "El proceso de diseño: necesidad, alternativas, prototipo y ensayo",
          "Procesos de fabricación: fundición, conformado, mecanizado y unión",
          "Fabricación aditiva: construir una pieza capa a capa",
          "Metrología dimensional: medir piezas con calibre, micrómetro y máquina de coordenadas",
          "Diseño para la fabricación y el montaje"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Fundamentos comunes",
        "idInventario": "ING-IND",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.enaee.eu/eur-ace-system/standards-and-guidelines/"
        ],
        "materialRelacionado": [
          "constructions",
          "perspective",
          "solids",
          "proyecciones-simetrias",
          "instrumentacion-metrologia"
        ],
        "lagunas": "Criterio «Manufacturing» de ABET y área «Engineering Design» de EUR-ACE."
      },
      {
        "nombre": "Proyecto, ética y práctica profesional de la ingeniería",
        "prerrequisitos": [
          "Lectura comprensiva"
        ],
        "cursos": [
          "Del problema al pliego de condiciones",
          "Análisis de riesgos y seguridad en el diseño",
          "Economía de la ingeniería: coste, plazo y valor actual",
          "Normas técnicas: para qué sirven y cómo se leen",
          "Sostenibilidad y análisis del ciclo de vida",
          "Ética de la ingeniería con casos históricos de fallos",
          "Comunicación técnica: informes y planos",
          "Trabajo en equipo y gestión de un proyecto"
        ],
        "fuente": "https://www.enaee.eu/eur-ace-system/standards-and-guidelines/",
        "grupo": "Fundamentos comunes",
        "idInventario": "ING-FUN",
        "estado": "propuesta",
        "materialRelacionado": [
          "decisions",
          "financiera-valoracion",
          "optimization"
        ],
        "lagunas": "Áreas «Engineering Practice», «Making Judgements» y «Communication and Team-working» de EUR-ACE."
      },
      {
        "nombre": "Circuitos eléctricos y electrónica",
        "prerrequisitos": [
          "Física de secundaria",
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "Leyes de Kirchhoff y análisis de circuitos",
          "Corriente alterna: fasores, impedancia y potencia",
          "Diodos y rectificadores: de la corriente alterna a la continua",
          "Transistores como interruptor y como amplificador",
          "Amplificadores operacionales: sumar, amplificar y comparar señales",
          "Filtros analógicos: dejar pasar unas frecuencias y atenuar otras",
          "Electrónica digital: de las puertas a los registros",
          "Convertidores entre analógico y digital"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Eléctrica, electrónica y control",
        "idInventario": "ING-ELE",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "electricity",
          "rc",
          "semiconductors",
          "digital",
          "complex",
          "emwaves"
        ]
      },
      {
        "nombre": "Máquinas eléctricas y sistemas de energía",
        "prerrequisitos": [
          "Circuitos eléctricos y electrónica"
        ],
        "cursos": [
          "Transformadores: cambiar la tensión sin perder potencia",
          "Motores y generadores: principio y tipos",
          "Sistemas trifásicos: por qué la red usa tres fases",
          "La red eléctrica: generación, transporte y distribución",
          "Energía solar fotovoltaica y eólica: de la fuente a la red",
          "Almacenamiento de energía: baterías y bombeo",
          "Protecciones y seguridad eléctrica",
          "Electrónica de potencia: convertidores"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Eléctrica, electrónica y control",
        "idInventario": "ING-ELE",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "grid",
          "magnetism",
          "electrochem",
          "energy"
        ]
      },
      {
        "nombre": "Señales, comunicaciones y telecomunicación",
        "prerrequisitos": [
          "Circuitos eléctricos y electrónica"
        ],
        "cursos": [
          "Señales y sistemas: respuesta al impulso y en frecuencia",
          "Muestreo y cuantificación: convertir una señal continua en números",
          "Modulación analógica y digital",
          "Ruido, ancho de banda y capacidad de un canal",
          "Antenas y propagación: cómo sale y llega una onda de radio",
          "Fibra óptica: guiar la luz para transmitir datos",
          "Códigos detectores y correctores de errores en la práctica"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Eléctrica, electrónica y control",
        "idInventario": "ING-ELE",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "fourier",
          "waves",
          "emwaves",
          "informacion-codigos",
          "fotonica-guiada",
          "sampling"
        ]
      },
      {
        "nombre": "Control automático, mecatrónica y robótica",
        "prerrequisitos": [
          "Circuitos eléctricos y electrónica",
          "Dinámica, mecanismos y vibraciones"
        ],
        "cursos": [
          "Realimentación: por qué estabiliza y cuándo desestabiliza",
          "Controlador proporcional, integral y derivativo",
          "Sensores y actuadores: medir y mover en un sistema automático",
          "Autómatas programables y automatización industrial",
          "Cinemática de un brazo robótico",
          "Robots móviles: localización y planificación de trayectorias",
          "Seguridad en máquinas y en robots colaborativos"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Eléctrica, electrónica y control",
        "idInventario": "ING-AUT",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "control",
          "control-optimo",
          "rotation",
          "linalg"
        ],
        "lagunas": "Criterio «Mechatronics, Robotics» de ABET. Solo aplicaciones civiles."
      },
      {
        "nombre": "Ingeniería civil: geotecnia, estructuras y transporte",
        "prerrequisitos": [
          "Estática y resistencia de materiales",
          "Mecánica de fluidos aplicada e hidráulica"
        ],
        "cursos": [
          "Suelos: clasificación, tensiones y asientos",
          "Cimentaciones y muros de contención",
          "Hormigón armado: por qué trabajan juntos el hormigón y el acero",
          "Estructuras de acero y de madera: principios",
          "Puentes: tipos y cómo reparten las cargas",
          "Carreteras y ferrocarriles: trazado y firmes",
          "Ingeniería del tráfico y del transporte",
          "Topografía: medir el terreno",
          "Organización de una obra y seguridad en la construcción"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Civil, ambiental y recursos",
        "idInventario": "ING-CIV",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "maps",
          "trigonometria-terreno",
          "materials"
        ],
        "lagunas": "Criterios «Civil», «Construction», «Architectural» y «Surveying» de ABET."
      },
      {
        "nombre": "Ingeniería ambiental y del agua",
        "prerrequisitos": [
          "Química de secundaria",
          "Mecánica de fluidos aplicada e hidráulica"
        ],
        "cursos": [
          "Potabilización del agua: etapas de una planta",
          "Depuración de aguas residuales",
          "Gestión de residuos sólidos",
          "Control de la contaminación atmosférica",
          "Suelos contaminados y su recuperación",
          "Ruido ambiental: medida y control",
          "Evaluación ambiental de un proyecto"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Civil, ambiental y recursos",
        "idInventario": "ING-AMB",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "acids",
          "equilibrium",
          "sound"
        ],
        "lagunas": "Rama sin cobertura en el catálogo. Criterios «Environmental Engineering» y «Ecological» de ABET."
      },
      {
        "nombre": "Minas, geología aplicada, petróleo y energía",
        "prerrequisitos": [
          "Estática y resistencia de materiales",
          "Química de secundaria"
        ],
        "cursos": [
          "Explotación a cielo abierto y subterránea: principios y seguridad",
          "Procesamiento de minerales: triturar, separar y concentrar",
          "Geología aplicada a la ingeniería: laderas, túneles y presas",
          "Yacimientos de hidrocarburos: origen y extracción",
          "Geotermia y almacenamiento subterráneo",
          "Restauración de espacios mineros",
          "Transición energética: recursos minerales que requiere"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Civil, ambiental y recursos",
        "idInventario": "ING-MIN",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "earthquakes",
          "geofisica",
          "medios-porosos",
          "ciclo-de-las-rocas (investigacion-stem)"
        ],
        "lagunas": "Criterios «Mining», «Geological», «Petroleum» y «Mineral Processing, Extractive Metallurgical» de ABET. Voladuras: no se propone ningún curso sobre explosivos."
      },
      {
        "nombre": "Ingeniería agronómica, forestal y de alimentos",
        "prerrequisitos": [
          "Física de secundaria",
          "Biología de secundaria"
        ],
        "cursos": [
          "Maquinaria agrícola: principios",
          "Sistemas de riego y drenaje",
          "Construcciones e instalaciones agrarias",
          "Ingeniería de procesos alimentarios: calor, frío y secado",
          "Poscosecha: almacenamiento y transporte",
          "Agricultura de precisión: sensores y datos",
          "Ingeniería de sistemas biológicos: biorreactores a escala conceptual"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Civil, ambiental y recursos",
        "idInventario": "ING-AGR",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "lagunas": "Criterios «Agricultural» y «Biological» de ABET. Rama sin cobertura en el catálogo."
      },
      {
        "nombre": "Ingeniería química y de procesos",
        "prerrequisitos": [
          "Química de secundaria",
          "Termodinámica técnica y transferencia de calor"
        ],
        "cursos": [
          "Balances de materia: lo que entra, lo que sale y lo que se acumula",
          "Balances de energía en procesos",
          "Reactores químicos: discontinuo, de mezcla completa y de flujo en pistón",
          "Columnas de destilación: etapas de equilibrio y reflujo",
          "Absorción, extracción y filtración",
          "Diagramas de flujo de un proceso",
          "Control de procesos: mantener temperatura, nivel y caudal en una planta",
          "Seguridad de procesos: análisis de peligros y lecciones de accidentes industriales"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Procesos y materiales",
        "idInventario": "ING-QUI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "reactions",
          "equilibrium",
          "thermochem",
          "mechanisms",
          "control",
          "imf--distillation"
        ],
        "lagunas": "Criterio «Chemical, Biochemical, Biomolecular» de ABET. Solo procesos civiles; la seguridad se enseña como prevención."
      },
      {
        "nombre": "Ingeniería de materiales",
        "prerrequisitos": [
          "Química de secundaria",
          "Física de secundaria"
        ],
        "cursos": [
          "Estructura de los metales: cristales, granos y defectos",
          "Diagramas de fases y tratamientos térmicos",
          "Aceros y aleaciones ligeras",
          "Cerámicas y vidrios: duros, frágiles y resistentes al calor",
          "Polímeros de ingeniería: elegir un plástico por sus propiedades",
          "Materiales compuestos: fibra y matriz trabajando juntas",
          "Corrosión y protección: por qué se oxida un metal y cómo se evita",
          "Fatiga y fractura: por qué una pieza rompe tras muchos ciclos de carga",
          "Selección de materiales para un diseño",
          "Nanomateriales: propiedades y precauciones"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Procesos y materiales",
        "idInventario": "ING-MAT",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "materials",
          "bonding",
          "electrochem",
          "materia-condensada",
          "fisica-de-polimeros",
          "teoria-elasticidad"
        ],
        "lagunas": "Criterio «Materials, Metallurgical, Ceramics» de ABET; FOS 2.5 y 2.10."
      },
      {
        "nombre": "Ingeniería industrial, organización y sistemas",
        "prerrequisitos": [
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "Estudio del trabajo: métodos y tiempos",
          "Planificación de la producción e inventarios",
          "Control estadístico de la calidad",
          "Logística y cadena de suministro",
          "Teoría de colas en servicios y fábricas",
          "Ergonomía y seguridad laboral",
          "Ingeniería de sistemas: requisitos, interfaces y verificación",
          "Mantenimiento y fiabilidad: prevenir averías con datos"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Procesos y materiales",
        "idInventario": "ING-IND",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "optimization",
          "optimizacion-discreta",
          "planificacion-redes",
          "statistics",
          "markov",
          "decisions"
        ],
        "lagunas": "Criterios «Industrial», «Engineering Management» y «Systems» de ABET."
      },
      {
        "nombre": "Ingeniería aeroespacial civil",
        "prerrequisitos": [
          "Mecánica de fluidos aplicada e hidráulica",
          "Estática y resistencia de materiales"
        ],
        "cursos": [
          "Aerodinámica del ala: sustentación, resistencia y pérdida",
          "Actuaciones del avión: despegue, crucero y alcance",
          "Estabilidad y control del vuelo",
          "Estructuras aeronáuticas: ligeras y seguras",
          "Motores de aviación: principio del turborreactor y del turbofán",
          "Mecánica orbital para satélites",
          "Seguridad aérea: cómo se investigan los accidentes",
          "Navegación aérea y gestión del tráfico"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Transporte y energía",
        "idInventario": "ING-AER",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "flight",
          "rockets",
          "gravity",
          "navigation",
          "fluids"
        ],
        "lagunas": "Criterio «Aerospace» de ABET. Solo aviación civil y satélites; la propulsión se limita a principios físicos, sin fabricación de propulsantes ni usos militares."
      },
      {
        "nombre": "Ingeniería naval y oceánica",
        "prerrequisitos": [
          "Mecánica de fluidos aplicada e hidráulica",
          "Estática y resistencia de materiales"
        ],
        "cursos": [
          "Flotabilidad y estabilidad de un buque",
          "Resistencia al avance y propulsión",
          "Estructura del casco: cómo resiste un buque las olas y la carga",
          "Comportamiento del buque en el oleaje",
          "Plataformas marinas y energía eólica marina",
          "Puertos y obras costeras"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Transporte y energía",
        "idInventario": "ING-NAV",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "fluids",
          "oceanwaves",
          "tides"
        ],
        "lagunas": "Criterio «Naval Architecture, Marine Engineering, Ocean Engineering» de ABET. Rama sin cobertura en el catálogo."
      },
      {
        "nombre": "Ingeniería nuclear civil y protección radiológica",
        "prerrequisitos": [
          "Termodinámica técnica y transferencia de calor",
          "Física de secundaria"
        ],
        "cursos": [
          "Cómo produce electricidad una central nuclear",
          "Seguridad nuclear: barreras y defensa en profundidad",
          "Gestión de los residuos radiactivos",
          "Protección radiológica: tiempo, distancia y blindaje",
          "Lecciones de los accidentes de Chernóbil y Fukushima",
          "Aplicaciones de la radiación en la industria y la medicina",
          "No proliferación y salvaguardias: historia e instituciones"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Transporte y energía",
        "idInventario": "ING-NUC",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "nuclear",
          "nuclear--radiation",
          "nuclear--safety"
        ],
        "lagunas": "Criterio «Nuclear, Radiological» de ABET. Solo usos civiles: energía, protección, historia y no proliferación; sin diseño de armas ni enriquecimiento."
      },
      {
        "nombre": "Ingeniería biomédica",
        "prerrequisitos": [
          "Circuitos eléctricos y electrónica",
          "Biología de secundaria"
        ],
        "cursos": [
          "Biomecánica: fuerzas en huesos, músculos y articulaciones",
          "Instrumentación biomédica: del electrodo a la pantalla",
          "Procesamiento de señales fisiológicas",
          "Equipos de imagen médica como sistemas de ingeniería",
          "Biomateriales e implantes: qué exige el cuerpo a un material",
          "Órganos artificiales y dispositivos de asistencia",
          "Seguridad eléctrica y regulación de los productos sanitarios",
          "Ingeniería de la rehabilitación: prótesis y ayudas técnicas"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Biomédica y otras",
        "idInventario": "ING-BIO",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "bodyphysics",
          "bodyphysics--heart",
          "biofisica-medicion",
          "materials",
          "fourier",
          "nuclear--radiation"
        ],
        "lagunas": "Criterio «Bioengineering and Biomedical» de ABET; FOS 2.6. La fisiología y la clínica están en Medicina."
      },
      {
        "nombre": "Otras ingenierías con criterio propio en ABET",
        "prerrequisitos": [
          "Física de secundaria",
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "Ingeniería óptica y fotónica: del láser a la fibra",
          "Geomática: sistemas de posicionamiento y de información geográfica",
          "Protección contra incendios: comportamiento del fuego y evacuación",
          "Ingeniería física: de un principio físico a un instrumento",
          "Ingeniería acústica: medir y controlar el sonido"
        ],
        "fuente": "https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2025-2026/",
        "grupo": "Biomédica y otras",
        "idInventario": "ING-OTR",
        "estado": "propuesta",
        "materialRelacionado": [
          "lasers",
          "fotonica-guiada",
          "maps",
          "navigation",
          "sound",
          "acustica-arquitectonica"
        ],
        "lagunas": "Criterios «Optical, Photonic», «Surveying», «Fire Protection» y el general que incluye «Engineering Physics» de ABET. La ingeniería informática y del software se cubre desde Tecnología e informática."
      }
    ]
  },
  {
    "nombre": "Medicina y ciencias de la salud",
    "nota": "Medicina se enseña desde cero y de forma directa: ciencias básicas (de la célula a los sistemas), disciplinas clínicas (las 57 especialidades del Real Decreto 183/2008 agrupadas por aparatos), salud pública y otras profesiones sanitarias. La estructura sigue los módulos de la Orden ECI/332/2008. Los cursos de matemáticas aplicadas del catálogo aparecen solo en «materialRelacionado».",
    "ramas": [
      {
        "nombre": "Biología celular humana",
        "prerrequisitos": [
          "Biología de secundaria",
          "Química de secundaria"
        ],
        "cursos": [
          "Orgánulos con membrana: qué compartimento hace cada tarea",
          "El citoesqueleto: forma, transporte interno y movimiento de la célula",
          "El núcleo y la organización del material genético",
          "Ciclo celular y mitosis: cómo una célula se convierte en dos",
          "Meiosis y formación de óvulos y espermatozoides",
          "Comunicación celular: señales, receptores y respuesta",
          "Uniones entre células y matriz extracelular",
          "Muerte celular programada y necrosis: dos finales distintos",
          "Células madre y diferenciación: cómo se especializa una célula"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "con curso desarrollado en esta investigación",
        "cursosDesarrollados": [
          {
            "titulo": "La célula humana",
            "archivo": "work/biomedicina/celula-humana-desktop.json"
          },
          {
            "titulo": "Membranas y transporte celular",
            "archivo": "work/investigacion-stem/membranas-transporte-celular.json"
          }
        ],
        "materialRelacionado": [
          "membranas-transporte-celular (investigacion-stem)",
          "biochem",
          "biochem--membranes"
        ],
        "lagunas": "La Orden ECI/332/2008 nombra «estructura y función celular», «comunicación celular», «ciclo celular» y «diferenciación y proliferación celular», pero no fija temario; los títulos son una propuesta de desglose."
      },
      {
        "nombre": "Histología",
        "prerrequisitos": [
          "Biología celular humana"
        ],
        "cursos": [
          "Cómo se lee un corte de tejido al microscopio: plano de corte, tinción y escala",
          "Tejido epitelial: revestir, absorber y secretar",
          "Glándulas exocrinas y endocrinas: cómo sale lo que fabrican",
          "Tejido conjuntivo: células, fibras y sustancia fundamental",
          "Cartílago y hueso: tejidos de sostén y su remodelación",
          "Tejido muscular: esquelético, cardíaco y liso",
          "Tejido nervioso: neuronas y células de la glía",
          "Sangre y médula ósea al microscopio",
          "Histología de la piel y sus anejos",
          "La pared de los órganos huecos: mucosa, submucosa, muscular y serosa",
          "Histología de los órganos macizos: hígado, riñón y pulmón"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "propuesta",
        "lagunas": "La orden pide «reconocer con métodos microscópicos la morfología y estructura de tejido, órganos y sistemas»; no se ha consultado un programa de histología universitario."
      },
      {
        "nombre": "Embriología humana",
        "prerrequisitos": [
          "Biología celular humana"
        ],
        "cursos": [
          "Placenta, cordón umbilical y membranas: el intercambio entre madre y embrión",
          "Del embrión al feto: periodos del desarrollo y qué se forma en cada uno",
          "Plegamiento del embrión y formación de las cavidades del cuerpo",
          "Neurulación: del tubo neural al sistema nervioso",
          "Desarrollo del corazón: del tubo cardíaco a las cuatro cavidades",
          "Desarrollo del intestino y del aparato respiratorio",
          "Desarrollo del aparato urinario y del aparato reproductor",
          "Desarrollo de la cara, el paladar y las extremidades",
          "Gemelos: cómo se originan los distintos tipos",
          "Anomalías congénitas: periodos sensibles y principios de prevención"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "con curso desarrollado en esta investigación",
        "cursosDesarrollados": [
          {
            "titulo": "Embriología humana inicial",
            "archivo": "work/biomedicina/embriologia-humana-desktop.json"
          }
        ],
        "lagunas": "La orden nombra «desarrollo embrionario y organogénesis». Las cifras de días y semanas de cada curso deben contrastarse una a una y declarar siempre si se cuentan desde la fecundación o desde la última menstruación."
      },
      {
        "nombre": "Anatomía general y aparato locomotor",
        "prerrequisitos": [
          "Biología de secundaria"
        ],
        "cursos": [
          "El lenguaje de la anatomía: posición anatómica, planos, ejes y términos de dirección",
          "Huesos: tipos, partes y cómo se nombran sus relieves",
          "Articulaciones: tipos y movimientos que permiten",
          "Músculos esqueléticos: origen, inserción, acción e inervación",
          "Columna vertebral y tórax óseo",
          "Miembro superior: del hombro a la mano",
          "Miembro inferior: de la cadera al pie",
          "Anatomía de superficie: qué se palpa y qué hay debajo",
          "Marcha y postura: qué músculos trabajan en cada fase"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "propuesta",
        "materialRelacionado": [
          "bodyphysics",
          "machines",
          "forces"
        ],
        "lagunas": "No se ha podido consultar la Terminologia Anatomica (FIPAT: fallo de DNS); los nombres de estructuras deben revisarse contra ella."
      },
      {
        "nombre": "Neuroanatomía, cabeza y cuello",
        "prerrequisitos": [
          "Anatomía general y aparato locomotor"
        ],
        "cursos": [
          "Cráneo y cara: huesos, orificios y lo que pasa por ellos",
          "Cuello: compartimentos, vasos y vía aérea",
          "Encéfalo: hemisferios, tronco del encéfalo y cerebelo",
          "Médula espinal y nervios raquídeos",
          "Nervios craneales: doce pares y su función",
          "Vías sensitivas y vías motoras: de la piel a la corteza y de la corteza al músculo",
          "Meninges, ventrículos y líquido cefalorraquídeo",
          "Irrigación del encéfalo: territorios arteriales",
          "Anatomía del ojo y de la órbita",
          "Anatomía del oído: externo, medio e interno"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "propuesta"
      },
      {
        "nombre": "Anatomía de tórax, abdomen y pelvis",
        "prerrequisitos": [
          "Anatomía general y aparato locomotor"
        ],
        "cursos": [
          "El corazón por fuera y por dentro: cavidades, tabiques y válvulas",
          "Grandes vasos y circulación coronaria",
          "Pulmones, pleura y vía aérea",
          "Mediastino y diafragma: qué separa y qué atraviesa el tórax",
          "Tubo digestivo: del esófago al recto",
          "Hígado, vías biliares, páncreas y bazo",
          "Peritoneo: cómo se disponen los órganos en el abdomen",
          "Riñones, uréteres, vejiga y uretra",
          "Aparato reproductor femenino y masculino",
          "Sistema linfático: vasos, ganglios y drenaje",
          "Anatomía en imágenes: cómo se orienta una radiografía y un corte transversal"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "propuesta",
        "materialRelacionado": [
          "circulacion-corazon-pulmones (investigacion-stem)"
        ]
      },
      {
        "nombre": "Fisiología general y homeostasis",
        "prerrequisitos": [
          "Biología celular humana"
        ],
        "cursos": [
          "Medio interno y homeostasis: qué se mantiene constante y por qué",
          "Retroalimentación negativa y positiva en el cuerpo",
          "Compartimentos líquidos del organismo y ósmosis entre ellos",
          "Potencial de membrana en reposo: de dónde sale el voltaje",
          "Potencial de acción: cómo viaja una señal por una neurona",
          "Sinapsis y neurotransmisores: cómo pasa la señal de una neurona a otra",
          "Contracción del músculo esquelético: del impulso nervioso a la fuerza",
          "Músculo liso y músculo cardíaco: en qué se diferencian del esquelético",
          "Temperatura corporal y su regulación"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "propuesta",
        "materialRelacionado": [
          "membranas-transporte-celular (investigacion-stem)",
          "rc",
          "electricity",
          "control"
        ],
        "lagunas": "La orden nombra «homeostasis», «membranas excitables» y «adaptación al entorno» sin desglose."
      },
      {
        "nombre": "Fisiología cardiovascular y de la sangre",
        "prerrequisitos": [
          "Fisiología general y homeostasis",
          "Anatomía de tórax, abdomen y pelvis"
        ],
        "cursos": [
          "El ciclo cardíaco: presiones, volúmenes y ruidos",
          "Actividad eléctrica del corazón y lectura básica del electrocardiograma",
          "Gasto cardíaco: frecuencia, volumen sistólico y qué los modifica",
          "Presión arterial: de qué depende y cómo se regula",
          "Capilares y linfa: intercambio de líquido con los tejidos",
          "Retorno venoso: cómo vuelve la sangre al corazón",
          "Componentes de la sangre: plasma, glóbulos rojos, glóbulos blancos y plaquetas",
          "Hemostasia: cómo se detiene una hemorragia",
          "Grupos sanguíneos y compatibilidad en la transfusión",
          "Circulación fetal y cambios al nacer"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "con curso desarrollado en esta investigación",
        "cursosDesarrollados": [
          {
            "titulo": "El recorrido de la sangre por el corazón y los pulmones",
            "archivo": "work/investigacion-stem/circulacion.json"
          }
        ],
        "materialRelacionado": [
          "bodyphysics--heart",
          "bodyphysics",
          "fluids",
          "viscous"
        ],
        "lagunas": "«El corazón como bomba» (bodyphysics--heart) es física aplicada y queda como material relacionado; no sustituye a estos cursos."
      },
      {
        "nombre": "Fisiología respiratoria",
        "prerrequisitos": [
          "Fisiología general y homeostasis",
          "Anatomía de tórax, abdomen y pelvis"
        ],
        "cursos": [
          "Mecánica de la ventilación: cómo entra y sale el aire",
          "Volúmenes y capacidades pulmonares: lectura de una espirometría",
          "Intercambio de gases en el alvéolo",
          "Transporte de oxígeno y dióxido de carbono en la sangre",
          "Relación entre ventilación y perfusión",
          "Control de la respiración: centros nerviosos y sensores químicos",
          "Respiración en altura, en el buceo y durante el ejercicio"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "propuesta",
        "materialRelacionado": [
          "fluids",
          "thermo",
          "circulacion-corazon-pulmones (investigacion-stem)"
        ]
      },
      {
        "nombre": "Fisiología renal y equilibrio ácido-base",
        "prerrequisitos": [
          "Fisiología general y homeostasis"
        ],
        "cursos": [
          "La nefrona: filtración, reabsorción y secreción",
          "Filtrado glomerular y aclaramiento: cómo se mide lo que el riñón limpia",
          "Balance de agua: concentración y dilución de la orina",
          "Balance de sodio y potasio",
          "Equilibrio ácido-base: tampones, pulmón y riñón",
          "El riñón como órgano endocrino: presión arterial, glóbulos rojos y calcio",
          "Vejiga y micción: almacenar y vaciar la orina"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "propuesta",
        "materialRelacionado": [
          "acids",
          "equilibrium"
        ]
      },
      {
        "nombre": "Fisiología digestiva y nutrición",
        "prerrequisitos": [
          "Fisiología general y homeostasis",
          "Bioquímica médica y metabolismo"
        ],
        "cursos": [
          "Masticación, deglución y motilidad del tubo digestivo",
          "Secreciones digestivas: saliva, jugo gástrico, bilis y jugo pancreático",
          "Digestión y absorción de glúcidos, proteínas y grasas",
          "Funciones del hígado: metabolismo, bilis y depuración",
          "Absorción de agua, vitaminas y minerales",
          "Microbiota intestinal: qué hace y cómo se estudia",
          "Energía y nutrientes: principios básicos de la nutrición humana",
          "Hambre, saciedad y regulación del peso"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "propuesta"
      },
      {
        "nombre": "Fisiología endocrina y de la reproducción",
        "prerrequisitos": [
          "Fisiología general y homeostasis"
        ],
        "cursos": [
          "Hormonas: tipos, receptores y ejes de regulación",
          "Hipotálamo e hipófisis: el centro de mando endocrino",
          "Tiroides y metabolismo: cómo se regula el ritmo de las células",
          "Páncreas endocrino: insulina, glucagón y glucemia",
          "Glándulas suprarrenales y respuesta al estrés",
          "Regulación del calcio y del fosfato",
          "Ciclo menstrual: ovario, útero y hormonas",
          "Fisiología del embarazo, el parto y la lactancia",
          "Función reproductora masculina: testículo, hormonas y formación de espermatozoides",
          "Crecimiento, pubertad y envejecimiento"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "propuesta",
        "materialRelacionado": [
          "control"
        ]
      },
      {
        "nombre": "Neurofisiología y órganos de los sentidos",
        "prerrequisitos": [
          "Fisiología general y homeostasis",
          "Neuroanatomía, cabeza y cuello"
        ],
        "cursos": [
          "Receptores sensoriales: de un estímulo a una señal nerviosa",
          "Tacto, temperatura y dolor",
          "Visión: de la retina a la corteza",
          "Audición y equilibrio: del sonido y el movimiento a la señal nerviosa",
          "Gusto y olfato: sentidos químicos",
          "Reflejos y control del movimiento",
          "Sistema nervioso autónomo: simpático y parasimpático",
          "Sueño y vigilia: fases, ritmos y regulación",
          "Aprendizaje y memoria: bases celulares",
          "Lenguaje y funciones superiores: qué se sabe y qué no"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "propuesta",
        "materialRelacionado": [
          "sound",
          "light",
          "waves"
        ]
      },
      {
        "nombre": "Bioquímica médica y metabolismo",
        "prerrequisitos": [
          "Biología celular humana",
          "Química de secundaria"
        ],
        "cursos": [
          "Biomoléculas del cuerpo humano: glúcidos, lípidos, proteínas y ácidos nucleicos",
          "Proteínas: de la secuencia a la función",
          "Enzimas en medicina: velocidad, inhibición y uso diagnóstico",
          "Glucólisis y respiración celular: de la glucosa al trifosfato de adenosina (ATP)",
          "Glucógeno y gluconeogénesis: cómo se mantiene la glucosa entre comidas",
          "Metabolismo de las grasas y cuerpos cetónicos",
          "Metabolismo de los aminoácidos y ciclo de la urea",
          "Integración metabólica: alimentación, ayuno y ejercicio",
          "Vitaminas y minerales: para qué sirve cada uno",
          "Hemoglobina: estructura, transporte de oxígeno y degradación"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "propuesta",
        "materialRelacionado": [
          "biochem",
          "equilibrium",
          "thermochem",
          "organic"
        ],
        "lagunas": "El catálogo de partida tiene un itinerario «biochem» en Química y bioquímica; aquí la bioquímica se orienta al cuerpo humano y aquel queda como material relacionado."
      },
      {
        "nombre": "Genética humana y genómica",
        "prerrequisitos": [
          "Biología celular humana"
        ],
        "cursos": [
          "Del ácido desoxirribonucleico (ADN) a la proteína: replicación, transcripción y traducción",
          "Cromosomas humanos y cariotipo",
          "Herencia mendeliana: dominante, recesiva y ligada al cromosoma X",
          "Árboles genealógicos: cómo se leen y qué permiten deducir",
          "Mutaciones y variación entre personas",
          "Regulación de la expresión de los genes y epigenética",
          "Herencia multifactorial: genes y ambiente",
          "Genética de poblaciones: frecuencias y equilibrio",
          "Pruebas genéticas: qué informan y qué no",
          "Genética del cáncer: genes que aceleran y genes que frenan"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "propuesta",
        "materialRelacionado": [
          "probability",
          "counting",
          "populations"
        ],
        "lagunas": "La orden nombra «información, expresión y regulación génica» y «herencia»; el asesoramiento genético individual queda fuera del alcance."
      },
      {
        "nombre": "Inmunología",
        "prerrequisitos": [
          "Biología celular humana"
        ],
        "cursos": [
          "Órganos y células del sistema inmunitario",
          "Barreras e inmunidad innata",
          "Inflamación: señales, células y signos",
          "Antígenos y anticuerpos: estructura y clases",
          "Linfocitos B y linfocitos T: cómo reconocen lo extraño",
          "Presentación de antígenos y complejo principal de histocompatibilidad",
          "Memoria inmunitaria y fundamento de la vacunación",
          "Tolerancia: por qué el sistema inmunitario no ataca lo propio",
          "Hipersensibilidad y alergia: cuatro mecanismos",
          "Autoinmunidad e inmunodeficiencias: principios",
          "Inmunología del trasplante y de la transfusión"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "con curso desarrollado en esta investigación",
        "cursosDesarrollados": [
          {
            "titulo": "Virus e inmunidad",
            "archivo": "work/biomedicina/virus-e-inmunidad-desktop.json"
          }
        ],
        "especialidadesRD183": [
          "Inmunología"
        ]
      },
      {
        "nombre": "Microbiología médica: bacterias, hongos y parásitos",
        "prerrequisitos": [
          "Biología celular humana"
        ],
        "cursos": [
          "Qué es un microorganismo y cómo se clasifican los que afectan a la salud",
          "La célula bacteriana: estructura y por qué importa la pared",
          "Microbiota humana: los microorganismos con los que convivimos",
          "De la colonización a la enfermedad: principios generales",
          "Hongos de interés médico: levaduras y mohos",
          "Parásitos: protozoos, helmintos y sus ciclos de vida",
          "La cadena de infección y dónde se interrumpe",
          "Resistencia a los antibióticos: por qué aparece y cómo se previene",
          "Higiene de manos, desinfección y esterilización: en qué se diferencian",
          "Historia de la microbiología: de la teoría del germen a la salud pública"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "propuesta",
        "especialidadesRD183": [
          "Microbiología y Parasitología"
        ],
        "lagunas": "Alcance conceptual: biología, prevención y salud pública. Quedan fuera los métodos para obtener, cultivar, modificar o propagar microorganismos patógenos, aunque la orden nombre las «técnicas de diagnóstico microbiológico»."
      },
      {
        "nombre": "Virología médica",
        "prerrequisitos": [
          "Biología celular humana"
        ],
        "cursos": [
          "Familias de virus según su material genético y su envoltura: una clasificación descriptiva",
          "Cómo responde el organismo a una infección vírica",
          "Infecciones agudas, persistentes y latentes: tres desenlaces",
          "Vacunas frente a virus: tipos según su principio de acción",
          "Antivirales: sobre qué pasos del ciclo actúan, en términos generales",
          "Transmisión y prevención: vías, barreras y medidas de salud pública",
          "Zoonosis y enfoque «Una sola salud»",
          "Historia de la viruela y de la poliomielitis: cómo se controla una enfermedad",
          "Vigilancia de virus respiratorios: para qué sirve y cómo se interpreta"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "con curso desarrollado en esta investigación",
        "cursosDesarrollados": [
          {
            "titulo": "Virus e inmunidad",
            "archivo": "work/biomedicina/virus-e-inmunidad-desktop.json"
          }
        ],
        "lagunas": "Alcance conceptual: biología, prevención e inmunidad. No se incluyen métodos de laboratorio, cultivo, modificación ni propagación de virus. La orden no nombra la virología por separado: la incluye en «principales agentes infecciosos y sus mecanismos de acción»."
      },
      {
        "nombre": "Patología general",
        "prerrequisitos": [
          "Histología",
          "Fisiología general y homeostasis"
        ],
        "cursos": [
          "Cómo se describe una enfermedad: causa, mecanismo, cambios en el tejido y manifestaciones",
          "Lesión celular, adaptación y muerte celular",
          "Inflamación aguda e inflamación crónica",
          "Reparación de los tejidos y cicatrización",
          "Edema, trombosis, embolia e infarto",
          "Neoplasias: en qué se diferencia un tumor benigno de uno maligno",
          "Cómo crece y se disemina un cáncer: principios",
          "Enfermedades por depósito y degenerativas: ejemplos y mecanismo",
          "La biopsia y la autopsia: qué preguntas responden"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "propuesta",
        "especialidadesRD183": [
          "Anatomía Patológica"
        ]
      },
      {
        "nombre": "Fisiopatología por aparatos",
        "prerrequisitos": [
          "Patología general",
          "Fisiología cardiovascular y de la sangre",
          "Fisiología respiratoria",
          "Fisiología renal y equilibrio ácido-base"
        ],
        "cursos": [
          "Insuficiencia cardíaca: cuando la bomba no cubre la demanda",
          "Hipertensión arterial: mecanismos y órganos que se dañan",
          "Aterosclerosis e isquemia: cómo se estrecha una arteria y qué ocurre aguas abajo",
          "Obstrucción y restricción: dos formas de fallo de la ventilación",
          "Hipoxemia: mecanismos por los que baja el oxígeno en la sangre",
          "Insuficiencia renal aguda y crónica",
          "Diabetes mellitus: qué falla en la regulación de la glucosa",
          "Anemias: clasificación por mecanismo",
          "Ictericia: de dónde viene la bilirrubina y por qué se acumula",
          "Shock: tipos y respuesta del organismo",
          "Fiebre y respuesta sistémica a la infección"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-BAS",
        "estado": "propuesta",
        "materialRelacionado": [
          "bodyphysics--heart",
          "fluids"
        ]
      },
      {
        "nombre": "Farmacología general",
        "prerrequisitos": [
          "Fisiología general y homeostasis",
          "Bioquímica médica y metabolismo"
        ],
        "cursos": [
          "Qué le hace el cuerpo al fármaco: absorción, distribución, metabolismo y excreción",
          "Qué le hace el fármaco al cuerpo: receptores, agonistas y antagonistas",
          "Curva dosis-respuesta, potencia y eficacia",
          "Vías de administración y formas farmacéuticas",
          "Semivida, dosis repetidas y estado estacionario",
          "Margen terapéutico y seguridad",
          "Interacciones y efectos adversos: tipos y mecanismos",
          "Farmacovigilancia: cómo se detectan los problemas tras la comercialización",
          "Cómo se ensaya un medicamento: fases del ensayo clínico",
          "Variabilidad entre personas: edad, función renal y genética"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-FAR",
        "estado": "propuesta",
        "materialRelacionado": [
          "drugs",
          "diffeq",
          "powerlaws",
          "functions"
        ],
        "lagunas": "Contenido formativo: no incluye pautas de tratamiento ni dosis para casos individuales. El itinerario «drugs» del catálogo (Química y bioquímica) queda como material relacionado."
      },
      {
        "nombre": "Farmacología por grupos terapéuticos",
        "prerrequisitos": [
          "Farmacología general",
          "Fisiopatología por aparatos"
        ],
        "cursos": [
          "Analgésicos y antiinflamatorios: mecanismos y riesgos generales",
          "Antimicrobianos: dianas, espectro y uso prudente",
          "Fármacos del aparato cardiovascular: sobre qué variable actúa cada grupo",
          "Fármacos del sistema nervioso: principios de acción",
          "Insulina y otros fármacos de la diabetes: mecanismos",
          "Anticoagulantes y antiagregantes: en qué punto de la hemostasia actúan",
          "Antineoplásicos: principios y por qué producen efectos adversos",
          "Anestésicos locales y generales: principios",
          "Vacunas y sueros como medicamentos",
          "Toxicología básica: dosis, exposición y prevención de intoxicaciones"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-FAR",
        "estado": "propuesta",
        "especialidadesRD183": [
          "Farmacología Clínica"
        ],
        "lagunas": "La orden nombra «fármacos analgésicos, antineoplásicos, antimicrobianos y antiinflamatorios» y «farmacología de los diferentes aparatos y sistemas». Toxicología: solo mecanismos generales y prevención."
      },
      {
        "nombre": "Fundamentos físicos de la imagen y las señales médicas",
        "prerrequisitos": [
          "Física de secundaria",
          "Anatomía general y aparato locomotor"
        ],
        "cursos": [
          "Rayos X: cómo se forma una radiografía",
          "Tomografía computarizada: de las proyecciones al corte",
          "Ecografía: imagen con ultrasonidos",
          "Resonancia magnética: qué se mide y qué se ve",
          "Medicina nuclear: imagen con trazadores radiactivos",
          "Dosis de radiación y protección radiológica",
          "Señales eléctricas del cuerpo: electrocardiograma, electroencefalograma y electromiograma",
          "Pulsioximetría y otras medidas no invasivas"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Ciencias básicas",
        "idInventario": "MED-DIA",
        "estado": "propuesta",
        "materialRelacionado": [
          "nuclear--radiation",
          "nuclear--safety",
          "sound",
          "waves",
          "light",
          "spectroscopy",
          "biofisica-medicion",
          "fourier"
        ],
        "lagunas": "Los cursos de física de ondas, radiación y medida del catálogo son material relacionado; la interpretación clínica de imágenes queda en la rama clínica de diagnóstico por imagen."
      },
      {
        "nombre": "Semiología y razonamiento clínico",
        "prerrequisitos": [
          "Fisiopatología por aparatos"
        ],
        "cursos": [
          "Síntoma, signo y síndrome: el vocabulario de la clínica",
          "La historia clínica: partes y orden de la entrevista",
          "Constantes vitales: qué miden y cómo se interpretan",
          "Exploración física: inspección, palpación, percusión y auscultación",
          "Del problema al diagnóstico diferencial: cómo se ordenan las hipótesis",
          "Sensibilidad, especificidad y valores predictivos de una prueba",
          "Cómo cambia la probabilidad de un diagnóstico al conocer un resultado",
          "Comunicación con pacientes y familias: principios",
          "Seguridad del paciente: errores frecuentes y cómo se previenen"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "materialRelacionado": [
          "probability",
          "inference",
          "statistics",
          "decisions"
        ],
        "lagunas": "Casos siempre ficticios. La orden pide «anamnesis completa» y «exploración física por aparatos y sistemas»; aquí se enseña el razonamiento, no la destreza práctica, que exige supervisión presencial."
      },
      {
        "nombre": "Urgencias, cuidados intensivos y anestesia",
        "prerrequisitos": [
          "Semiología y razonamiento clínico"
        ],
        "cursos": [
          "La cadena de supervivencia y el soporte vital básico: fundamentos",
          "Triaje: cómo se ordena la atención cuando no se puede atender a todos a la vez",
          "Valoración inicial de una persona grave: el orden de prioridades",
          "Dolor torácico, disnea y pérdida de conciencia: razonamiento inicial con casos ficticios",
          "Monitorización: qué mide cada aparato en una unidad de cuidados intensivos",
          "Ventilación mecánica: principio de funcionamiento",
          "Anestesia general, regional y local: en qué se diferencian",
          "Dolor: vías, tipos y escalas de valoración",
          "Intoxicaciones: principios generales y prevención"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "especialidadesRD183": [
          "Medicina de Urgencias y Emergencias",
          "Medicina Intensiva",
          "Anestesiología y Reanimación"
        ],
        "lagunas": "El soporte vital se aprende con práctica acreditada; el curso solo puede explicar el fundamento y remitir a formación presencial."
      },
      {
        "nombre": "Medicina interna, medicina de familia y geriatría",
        "prerrequisitos": [
          "Semiología y razonamiento clínico"
        ],
        "cursos": [
          "La persona con varias enfermedades a la vez: cómo se ordena el problema",
          "Atención primaria: qué resuelve y cuándo deriva",
          "Promoción de la salud en la consulta: ejemplos con casos ficticios",
          "Envejecimiento normal y fragilidad",
          "Caídas, confusión e inmovilidad: los grandes síndromes de la vejez",
          "Polimedicación: por qué es un riesgo y cómo se revisa",
          "Cuidados paliativos: objetivos y principios",
          "Seguimiento de enfermedades crónicas: qué se vigila y por qué"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "especialidadesRD183": [
          "Medicina Interna",
          "Medicina Familiar y Comunitaria",
          "Geriatría"
        ]
      },
      {
        "nombre": "Cardiología y cirugía cardiovascular y vascular",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Fisiología cardiovascular y de la sangre"
        ],
        "cursos": [
          "Cardiopatía isquémica: de la placa al infarto",
          "Insuficiencia cardíaca en la clínica: síntomas explicados por la fisiología",
          "Enfermedades de las válvulas: estenosis e insuficiencia",
          "Arritmias: clasificación por mecanismo y lectura básica del trazado",
          "Hipertensión arterial: medida correcta y riesgo cardiovascular",
          "Cardiopatías congénitas: cortocircuitos y obstrucciones",
          "Enfermedad arterial periférica, aneurismas y varices",
          "Trombosis venosa y embolia pulmonar: mecanismo y prevención",
          "Factores de riesgo cardiovascular y su prevención"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "materialRelacionado": [
          "bodyphysics--heart",
          "circulacion-corazon-pulmones (investigacion-stem)"
        ],
        "especialidadesRD183": [
          "Cardiología",
          "Cirugía Cardiovascular",
          "Angiología y Cirugía Vascular"
        ]
      },
      {
        "nombre": "Neumología y cirugía torácica",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Fisiología respiratoria"
        ],
        "cursos": [
          "Asma: inflamación y obstrucción reversible",
          "Enfermedad pulmonar obstructiva crónica y tabaco",
          "Neumonía: qué ocurre en el alvéolo",
          "Tuberculosis: historia, transmisión y prevención",
          "Enfermedades de la pleura: derrame y neumotórax",
          "Cáncer de pulmón: factores de riesgo y principios de diagnóstico",
          "Apnea del sueño: por qué se cierra la vía aérea al dormir",
          "Insuficiencia respiratoria: tipos y razonamiento con gasometrías ficticias"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "especialidadesRD183": [
          "Neumología",
          "Cirugía Torácica"
        ]
      },
      {
        "nombre": "Aparato digestivo y cirugía general",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Fisiología digestiva y nutrición"
        ],
        "cursos": [
          "Reflujo, úlcera y dispepsia",
          "Hepatitis y cirrosis: del daño a la insuficiencia hepática",
          "Cálculos biliares y pancreatitis",
          "Enfermedad inflamatoria intestinal y enfermedad celíaca",
          "Diarrea y estreñimiento: clasificación por mecanismo",
          "Hemorragia digestiva: origen alto y bajo",
          "Abdomen agudo: razonamiento con casos ficticios",
          "Cáncer colorrectal y su cribado",
          "Hernias y principios de la cirugía abdominal"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "especialidadesRD183": [
          "Aparato Digestivo",
          "Cirugía General y del Aparato Digestivo"
        ]
      },
      {
        "nombre": "Nefrología y urología",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Fisiología renal y equilibrio ácido-base"
        ],
        "cursos": [
          "Enfermedad renal crónica: estadios y consecuencias",
          "Daño renal agudo: antes, dentro y después del riñón",
          "Glomerulonefritis y síndrome nefrótico: principios",
          "Infecciones urinarias: por qué ocurren y cómo se previenen",
          "Cálculos urinarios: cómo se forman y por qué duelen",
          "Próstata: hiperplasia y cáncer",
          "Diálisis y trasplante renal: fundamentos",
          "Incontinencia y trastornos de la micción"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "especialidadesRD183": [
          "Nefrología",
          "Urología"
        ]
      },
      {
        "nombre": "Endocrinología, metabolismo y nutrición clínica",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Fisiología endocrina y de la reproducción"
        ],
        "cursos": [
          "Diabetes tipo 1 y tipo 2: en qué se diferencian",
          "Complicaciones de la diabetes y su prevención",
          "Hipotiroidismo e hipertiroidismo: dos fallos opuestos del mismo eje",
          "Obesidad: regulación del peso y riesgos asociados",
          "Trastornos de los lípidos y riesgo cardiovascular",
          "Osteoporosis y metabolismo del calcio",
          "Enfermedades de la hipófisis y de las suprarrenales: principios",
          "Desnutrición y valoración del estado nutricional"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "especialidadesRD183": [
          "Endocrinología y Nutrición"
        ]
      },
      {
        "nombre": "Hematología y hemoterapia",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Fisiología cardiovascular y de la sangre"
        ],
        "cursos": [
          "El hemograma: qué mide cada parámetro",
          "Anemia por falta de hierro, de vitamina B12 y de ácido fólico",
          "Anemias hemolíticas y hemoglobinopatías",
          "Leucemias y linfomas: clasificación básica",
          "Trastornos de la coagulación: sangrar de más y coagular de más",
          "Transfusión: componentes, compatibilidad y seguridad",
          "Trasplante de progenitores hematopoyéticos: fundamento",
          "Donación de sangre: requisitos y motivos"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "especialidadesRD183": [
          "Hematología y Hemoterapia"
        ]
      },
      {
        "nombre": "Oncología",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Patología general",
          "Genética humana y genómica"
        ],
        "cursos": [
          "Qué es un cáncer: de la mutación al tumor",
          "Estadificación: tamaño, ganglios y metástasis",
          "Cribado del cáncer: beneficios, límites y sobrediagnóstico",
          "Tratamientos del cáncer: cirugía, radioterapia y fármacos, por principio de acción",
          "Radioterapia: cómo daña la radiación a la célula tumoral",
          "Inmunoterapia y terapias dirigidas: fundamento",
          "Factores de riesgo evitables y prevención",
          "Cómo se lee una curva de supervivencia"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "materialRelacionado": [
          "nuclear--radiation",
          "statistics",
          "populations"
        ],
        "especialidadesRD183": [
          "Oncología Médica",
          "Oncología Radioterápica"
        ]
      },
      {
        "nombre": "Enfermedades infecciosas",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Microbiología médica: bacterias, hongos y parásitos",
          "Virología médica",
          "Inmunología"
        ],
        "cursos": [
          "Infección, colonización y enfermedad: tres cosas distintas",
          "Fiebre: mecanismo y razonamiento inicial",
          "Infecciones respiratorias: del resfriado a la neumonía",
          "Infecciones de transmisión sexual: prevención y principios de diagnóstico",
          "Infección por el virus de la inmunodeficiencia humana (VIH): historia natural y prevención",
          "Malaria, dengue y otras enfermedades transmitidas por vectores",
          "Sepsis: cuando la respuesta a la infección daña al propio organismo",
          "Infecciones relacionadas con la asistencia sanitaria y su prevención",
          "Uso prudente de antibióticos en la práctica"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://webarchive.unesco.org/web/20160802234822/http://www.uis.unesco.org/ScienceTechnology/Documents/38235147.pdf"
        ],
        "materialRelacionado": [
          "epidemics"
        ],
        "lagunas": "El anexo I del Real Decreto 183/2008 consultado no incluye una especialidad de enfermedades infecciosas; la rama se apoya en las competencias de la Orden ECI/332/2008 y en el epígrafe «Infectious diseases» de FOS 3.3. Alcance: clínica, prevención y salud pública."
      },
      {
        "nombre": "Alergología e inmunología clínica",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Inmunología"
        ],
        "cursos": [
          "Rinitis, asma alérgica y urticaria: un mismo mecanismo en distintos órganos",
          "Alergia a alimentos y a medicamentos",
          "Anafilaxia: qué ocurre y por qué es una urgencia",
          "Pruebas de alergia: qué miden",
          "Enfermedades autoinmunes: principios y ejemplos",
          "Inmunodeficiencias primarias y adquiridas"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "especialidadesRD183": [
          "Alergología"
        ]
      },
      {
        "nombre": "Aparato locomotor: traumatología, reumatología y rehabilitación",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Anatomía general y aparato locomotor"
        ],
        "cursos": [
          "Fracturas: tipos y fases de la consolidación",
          "Esguinces, luxaciones y lesiones de ligamentos",
          "Artrosis y artritis: desgaste frente a inflamación",
          "Dolor lumbar: causas y señales de alarma",
          "Osteoporosis y fracturas por fragilidad",
          "Gota y otras artritis por cristales",
          "Enfermedades autoinmunes sistémicas: principios",
          "Rehabilitación: objetivos y medida de la función",
          "Prótesis articulares: fundamento"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "materialRelacionado": [
          "forces",
          "machines",
          "materials",
          "bodyphysics"
        ],
        "especialidadesRD183": [
          "Cirugía Ortopédica y Traumatología",
          "Reumatología",
          "Medicina Física y Rehabilitación"
        ]
      },
      {
        "nombre": "Neurología, neurocirugía y neurofisiología clínica",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Neurofisiología y órganos de los sentidos"
        ],
        "cursos": [
          "Localizar la lesión: razonamiento neurológico con casos ficticios",
          "Ictus isquémico y hemorrágico",
          "Epilepsia: qué es una crisis",
          "Cefaleas: tipos y señales de alarma",
          "Enfermedad de Parkinson y otros trastornos del movimiento",
          "Demencias: enfermedad de Alzheimer y otras",
          "Esclerosis múltiple y enfermedades desmielinizantes",
          "Traumatismo craneoencefálico e hipertensión intracraneal",
          "Electroencefalograma, electromiograma y potenciales evocados: qué registran"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "especialidadesRD183": [
          "Neurología",
          "Neurocirugía",
          "Neurofisiología Clínica"
        ]
      },
      {
        "nombre": "Psiquiatría y salud mental",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Neurofisiología y órganos de los sentidos"
        ],
        "cursos": [
          "Salud mental y trastorno mental: cómo se define y clasifica",
          "La exploración psicopatológica: qué se observa",
          "Depresión y trastorno bipolar",
          "Trastornos de ansiedad: cuándo una respuesta normal se vuelve un problema",
          "Esquizofrenia y otras psicosis",
          "Trastornos del neurodesarrollo y salud mental en la infancia y la adolescencia",
          "Adicciones: mecanismos y prevención",
          "Trastornos de la conducta alimentaria",
          "Psicoterapias y psicofármacos: principios y pruebas de su eficacia",
          "Estigma, derechos y prevención del suicidio desde la salud pública"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-PSI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "especialidadesRD183": [
          "Psiquiatría",
          "Psiquiatría Infantil y de la Adolescencia"
        ],
        "lagunas": "Contenido formativo y de salud pública; no sustituye a la atención profesional ni ofrece orientación para casos personales."
      },
      {
        "nombre": "Dermatología",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Histología"
        ],
        "cursos": [
          "Lesiones elementales de la piel: el vocabulario de la dermatología",
          "Dermatitis atópica y de contacto",
          "Psoriasis: una enfermedad inflamatoria crónica de la piel",
          "Acné: qué ocurre en el folículo y por qué aparece en la adolescencia",
          "Infecciones de la piel: bacterias, hongos y virus",
          "Lunares y cáncer de piel: señales de alarma y fotoprotección",
          "Quemaduras: clasificación por profundidad y extensión"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "especialidadesRD183": [
          "Dermatología Médico-Quirúrgica y Venereología"
        ]
      },
      {
        "nombre": "Oftalmología",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Neuroanatomía, cabeza y cuello"
        ],
        "cursos": [
          "El ojo como sistema óptico: miopía, hipermetropía, astigmatismo y presbicia",
          "Ojo rojo: causas frecuentes y señales de alarma",
          "Cataratas: cuando el cristalino pierde transparencia",
          "Glaucoma: presión intraocular y nervio óptico",
          "Enfermedades de la retina: diabetes y degeneración macular",
          "Estrabismo y ambliopía en la infancia"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "materialRelacionado": [
          "light",
          "waveoptics"
        ],
        "especialidadesRD183": [
          "Oftalmología"
        ]
      },
      {
        "nombre": "Otorrinolaringología",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Neuroanatomía, cabeza y cuello"
        ],
        "cursos": [
          "Pérdida de audición: de transmisión y neurosensorial",
          "Otitis: externa, media y sus complicaciones",
          "Vértigo: origen periférico y central",
          "Nariz y senos paranasales: rinitis y sinusitis",
          "Faringe y amígdalas: infecciones frecuentes y señales de alarma",
          "Laringe y voz: disfonía y señales de alarma",
          "Audiometría: cómo se lee"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "materialRelacionado": [
          "sound",
          "resonance"
        ],
        "especialidadesRD183": [
          "Otorrinolaringología"
        ]
      },
      {
        "nombre": "Obstetricia y ginecología",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Fisiología endocrina y de la reproducción",
          "Embriología humana"
        ],
        "cursos": [
          "Embarazo normal: cambios en la madre y seguimiento",
          "Edad gestacional: cómo se cuenta y por qué difiere de la edad del embrión",
          "Parto normal: fases",
          "Complicaciones del embarazo: hipertensión, diabetes gestacional y parto prematuro",
          "Puerperio y lactancia: cambios tras el parto",
          "Anticoncepción: métodos según su mecanismo",
          "Trastornos del ciclo menstrual y menopausia",
          "Cribado del cáncer de cuello uterino y de mama",
          "Infertilidad: causas y principios de la reproducción asistida"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "especialidadesRD183": [
          "Obstetricia y Ginecología"
        ]
      },
      {
        "nombre": "Pediatría y cirugía pediátrica",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Fisiología endocrina y de la reproducción"
        ],
        "cursos": [
          "El recién nacido: adaptación a la vida fuera del útero",
          "Prematuridad: riesgos y cuidados",
          "Crecimiento y desarrollo: curvas de crecimiento y hitos",
          "Nutrición infantil y lactancia",
          "Calendario de vacunación infantil: fundamento",
          "Infecciones frecuentes en la infancia",
          "Fiebre en el niño: razonamiento con casos ficticios",
          "Enfermedades congénitas que se operan en la infancia: ejemplos",
          "Adolescencia: cambios físicos y salud"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "materialRelacionado": [
          "graphsread",
          "statistics"
        ],
        "especialidadesRD183": [
          "Pediatría y sus Áreas Específicas",
          "Cirugía Pediátrica"
        ]
      },
      {
        "nombre": "Fundamentos de cirugía",
        "prerrequisitos": [
          "Semiología y razonamiento clínico",
          "Anatomía de tórax, abdomen y pelvis"
        ],
        "cursos": [
          "Heridas y cicatrización: cierre por primera y por segunda intención",
          "Asepsia y antisepsia: historia y fundamento",
          "Riesgo preoperatorio y complicaciones postoperatorias",
          "Hemorragia quirúrgica y prevención de la trombosis",
          "Quemaduras y congelaciones: fisiopatología",
          "Trasplante de órganos: donación, compatibilidad y rechazo",
          "Cirugía reconstructiva: injertos y colgajos",
          "Cirugía de la cara, la boca y los maxilares: qué problemas trata",
          "Cirugía mínimamente invasiva: principio de funcionamiento"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-CLI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "especialidadesRD183": [
          "Cirugía Plástica, Estética y Reparadora",
          "Cirugía Oral y Maxilofacial"
        ]
      },
      {
        "nombre": "Diagnóstico por imagen y medicina nuclear",
        "prerrequisitos": [
          "Fundamentos físicos de la imagen y las señales médicas",
          "Anatomía de tórax, abdomen y pelvis"
        ],
        "cursos": [
          "Lectura sistemática de una radiografía de tórax",
          "Lectura sistemática de una radiografía de huesos",
          "Qué prueba de imagen responde a cada pregunta: indicaciones generales",
          "Contrastes: para qué sirven y qué riesgos tienen",
          "Gammagrafía y tomografía por emisión de positrones: imagen de la función",
          "Radiología intervencionista: fundamento",
          "Radiofármacos: qué son y cómo se usan con seguridad",
          "Radiofísica hospitalaria: control de calidad y dosimetría"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-DIA",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "materialRelacionado": [
          "nuclear--radiation",
          "nuclear--safety"
        ],
        "especialidadesRD183": [
          "Radiodiagnóstico",
          "Medicina Nuclear",
          "Radiofarmacia",
          "Radiofísica Hospitalaria"
        ]
      },
      {
        "nombre": "Laboratorio clínico y anatomía patológica",
        "prerrequisitos": [
          "Bioquímica médica y metabolismo",
          "Patología general"
        ],
        "cursos": [
          "Cómo se interpreta una analítica: valores de referencia y variabilidad",
          "Bioquímica de la sangre: glucosa, iones, función renal y función hepática",
          "Análisis de orina: qué informa cada parámetro",
          "Pruebas de coagulación: qué parte de la hemostasia explora cada una",
          "Marcadores de daño cardíaco, inflamación e infección",
          "El diagnóstico microbiológico: qué responde un cultivo, una serología y una prueba molecular",
          "Del tejido al informe: cómo trabaja un servicio de anatomía patológica",
          "Citología y cribado: buscar células anómalas antes de que haya síntomas",
          "Errores preanalíticos: la muestra antes del análisis"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-DIA",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "materialRelacionado": [
          "statistics",
          "errores-medicion",
          "spectroscopy",
          "instrumentacion-metrologia"
        ],
        "especialidadesRD183": [
          "Laboratorio Clínico"
        ],
        "lagunas": "El diagnóstico microbiológico se explica por lo que cada prueba informa, sin procedimientos de cultivo."
      },
      {
        "nombre": "Farmacología clínica y uso racional del medicamento",
        "prerrequisitos": [
          "Farmacología por grupos terapéuticos",
          "Semiología y razonamiento clínico"
        ],
        "cursos": [
          "Prescripción razonada: del problema al medicamento, con casos ficticios",
          "Ajuste de dosis: principios en la infancia, la vejez y la insuficiencia renal",
          "Reacciones adversas: cómo se reconocen y notifican",
          "Lectura crítica de un ensayo clínico",
          "Medicamentos genéricos y biosimilares",
          "Farmacia hospitalaria: del almacén a la cabecera del paciente",
          "Conciliación de la medicación y errores de medicación"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Disciplinas clínicas",
        "idInventario": "MED-FAR",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "materialRelacionado": [
          "drugs",
          "inference"
        ],
        "especialidadesRD183": [
          "Farmacia Hospitalaria"
        ],
        "lagunas": "No se ofrecen pautas para casos reales."
      },
      {
        "nombre": "Epidemiología",
        "prerrequisitos": [
          "Matemáticas de secundaria",
          "Bioestadística para ciencias de la salud"
        ],
        "cursos": [
          "Contar la enfermedad: incidencia, prevalencia y mortalidad",
          "Tasas brutas y ajustadas: por qué no se comparan poblaciones sin ajustar",
          "Riesgo relativo, razón de odds y riesgo atribuible",
          "Estudios de cohortes, de casos y controles y transversales",
          "Ensayo aleatorizado: por qué el azar protege de los sesgos",
          "Sesgo, confusión y azar: tres explicaciones alternativas",
          "Asociación y causalidad: criterios para pasar de una a otra",
          "Vigilancia epidemiológica: de la notificación a la acción",
          "Investigación de un brote: los pasos, con un caso ficticio",
          "Cribado poblacional: cuándo beneficia y cuándo no"
        ],
        "fuente": "https://www.who.int/teams/primary-health-care/health-systems-resilience/essential-public-health-functions",
        "grupo": "Salud pública",
        "idInventario": "MED-SP",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "materialRelacionado": [
          "epidemics",
          "populations",
          "procesos-biologicos",
          "markov",
          "statistics"
        ],
        "lagunas": "El itinerario «epidemics» del catálogo (modelos matemáticos de epidemias) queda como material relacionado; estos cursos enseñan epidemiología, no modelización."
      },
      {
        "nombre": "Bioestadística para ciencias de la salud",
        "prerrequisitos": [
          "Matemáticas de secundaria"
        ],
        "cursos": [
          "Tipos de variables y cómo se resume cada una en salud",
          "Leer tablas y gráficos de un artículo médico",
          "Intervalo de confianza: qué dice y qué no dice",
          "Contraste de hipótesis y valor p en un estudio clínico",
          "Comparar dos grupos: proporciones y medias",
          "Correlación y regresión en datos de salud",
          "Análisis de supervivencia: curvas y medianas",
          "Tamaño de muestra y potencia: por qué importan",
          "Metaanálisis: cómo se combinan estudios"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Salud pública",
        "idInventario": "MED-SP",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-25634"
        ],
        "materialRelacionado": [
          "statistics",
          "inference",
          "distributions",
          "sampling",
          "intervalos-muestra",
          "muestreo-azar",
          "estadistica-bidimensional",
          "grado-estimacion",
          "grado-modelos-datos",
          "teoria-decision-bayesiana"
        ],
        "lagunas": "La estadística general tiene su ubicación canónica en Matemáticas; aquí solo se proponen los cursos con datos y preguntas de salud, y los de matemáticas aplicadas del catálogo se enlazan como material relacionado."
      },
      {
        "nombre": "Prevención, promoción de la salud y vacunación",
        "prerrequisitos": [
          "Biología de secundaria"
        ],
        "cursos": [
          "Determinantes de la salud: por qué enferman unas poblaciones más que otras",
          "Niveles de prevención: primaria, secundaria y terciaria",
          "Vacunación poblacional: inmunidad de grupo y coberturas",
          "Calendarios de vacunación: cómo se diseñan",
          "Tabaco, alcohol y otras drogas: carga de enfermedad y prevención",
          "Alimentación, actividad física y enfermedades crónicas",
          "Prevención de lesiones y accidentes",
          "Educación para la salud: qué funciona según las pruebas",
          "Desigualdades en salud y equidad"
        ],
        "fuente": "https://www.who.int/teams/primary-health-care/health-systems-resilience/essential-public-health-functions",
        "grupo": "Salud pública",
        "idInventario": "MED-SP",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "materialRelacionado": [
          "epidemics",
          "statistics"
        ],
        "especialidadesRD183": [
          "Medicina Preventiva y Salud Pública"
        ],
        "lagunas": "Sin recomendaciones de vacunación ni de tratamiento para personas concretas."
      },
      {
        "nombre": "Salud ambiental, salud laboral y seguridad alimentaria",
        "prerrequisitos": [
          "Biología de secundaria",
          "Química de secundaria"
        ],
        "cursos": [
          "Agua, saneamiento e higiene",
          "Contaminación del aire y salud",
          "Ruido, calor y otros riesgos físicos del entorno",
          "Sustancias químicas en el ambiente: exposición, dosis y riesgo",
          "Cambio climático y salud",
          "Riesgos laborales: físicos, químicos, biológicos, ergonómicos y psicosociales",
          "Vigilancia de la salud de los trabajadores",
          "Seguridad alimentaria: de la granja a la mesa",
          "Protección radiológica de la población"
        ],
        "fuente": "https://www.who.int/teams/primary-health-care/health-systems-resilience/essential-public-health-functions",
        "grupo": "Salud pública",
        "idInventario": "MED-SP",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "materialRelacionado": [
          "climate",
          "weather",
          "nuclear--safety",
          "sound"
        ],
        "especialidadesRD183": [
          "Medicina del Trabajo"
        ]
      },
      {
        "nombre": "Emergencias de salud pública y bioseguridad",
        "prerrequisitos": [
          "Epidemiología"
        ],
        "cursos": [
          "Qué es una emergencia de salud pública y quién la declara",
          "Preparación y respuesta: fases y funciones",
          "Comunicación de riesgos a la población",
          "Medidas no farmacológicas: aislamiento, cuarentena, ventilación y mascarillas, según las pruebas",
          "Bioseguridad como principio: niveles de contención y por qué existen",
          "Lecciones de las pandemias de gripe de 1918 y de COVID-19",
          "Reglamento Sanitario Internacional: qué obliga a notificar"
        ],
        "fuente": "https://www.who.int/teams/primary-health-care/health-systems-resilience/essential-public-health-functions",
        "grupo": "Salud pública",
        "idInventario": "MED-SP",
        "estado": "propuesta",
        "materialRelacionado": [
          "epidemics"
        ],
        "lagunas": "Plano de principios, historia y prevención. La bioseguridad se enseña como razón de ser de las normas, sin procedimientos de trabajo con agentes patógenos. No se ha leído el texto del Reglamento Sanitario Internacional."
      },
      {
        "nombre": "Sistemas sanitarios, gestión y salud global",
        "prerrequisitos": [
          "Lectura comprensiva"
        ],
        "cursos": [
          "Cómo se organizan y financian los sistemas sanitarios: modelos comparados",
          "Atención primaria, hospitalaria y sociosanitaria",
          "Indicadores sanitarios: esperanza de vida, mortalidad infantil y años de vida ajustados",
          "Calidad asistencial y seguridad del paciente",
          "Evaluación económica: coste-efectividad explicado con ejemplos",
          "Carga mundial de enfermedad",
          "Salud global: organismos internacionales y cooperación",
          "Acceso a medicamentos y tecnologías sanitarias",
          "Personal sanitario: profesiones, competencias y planificación"
        ],
        "fuente": "https://www.who.int/teams/primary-health-care/health-systems-resilience/essential-public-health-functions",
        "grupo": "Salud pública",
        "idInventario": "MED-SP",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674"
        ],
        "materialRelacionado": [
          "decisions",
          "decisiones-modelos",
          "actuarial"
        ]
      },
      {
        "nombre": "Bioética, derecho sanitario y medicina legal",
        "prerrequisitos": [
          "Lectura comprensiva"
        ],
        "cursos": [
          "Principios de la bioética: autonomía, beneficencia, no maleficencia y justicia",
          "Consentimiento informado: qué exige y por qué",
          "Confidencialidad y protección de los datos de salud",
          "Ética del final de la vida",
          "Ética de la investigación con seres humanos: de Núremberg a los comités de ética",
          "Derechos y deberes de los pacientes",
          "Responsabilidad profesional y documentos médico-legales",
          "Medicina forense: qué preguntas responde",
          "Conflictos de interés e integridad profesional"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Salud pública",
        "idInventario": "MED-ETI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176"
        ],
        "especialidadesRD183": [
          "Medicina Legal y Forense"
        ]
      },
      {
        "nombre": "Investigación biomédica, evidencia e información clínica",
        "prerrequisitos": [
          "Lectura comprensiva",
          "Bioestadística para ciencias de la salud"
        ],
        "cursos": [
          "El método científico en medicina",
          "Medicina basada en la evidencia: la pregunta, la búsqueda y la valoración",
          "Cómo se lee un artículo científico",
          "Búsqueda de información biomédica en bases de datos",
          "Guías de práctica clínica: cómo se elaboran y qué grado de certeza declaran",
          "Documentación clínica e historia clínica electrónica",
          "Telemedicina y salud digital: principios y límites",
          "Historia de la salud y la enfermedad",
          "Evaluar una práctica sin pruebas: el caso de las terapias alternativas"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2674",
        "grupo": "Salud pública",
        "idInventario": "MED-SP",
        "estado": "propuesta",
        "materialRelacionado": [
          "inference",
          "ml",
          "bases-de-datos-relacionales (investigacion-stem)"
        ],
        "lagunas": "La rama MED-TRA del inventario (medicina tradicional y complementaria, CINE-F 0917) se cubre aquí solo como evaluación de la evidencia; la orden pide «conocer la existencia y principios de las medicinas alternativas»."
      },
      {
        "nombre": "Enfermería: fundamentos y cuidados",
        "prerrequisitos": [
          "Biología celular humana",
          "Anatomía general y aparato locomotor",
          "Fisiología general y homeostasis"
        ],
        "cursos": [
          "El proceso de atención de enfermería: valorar, planificar, actuar y evaluar",
          "Necesidades básicas y modelos de cuidados",
          "Constantes vitales y registro",
          "Higiene, movilización y prevención de úlceras por presión",
          "Administración segura de medicamentos: principios y cálculo de dosis con casos ficticios",
          "Prevención de infecciones en los cuidados",
          "Cuidado de heridas: valorar, limpiar y proteger",
          "Cuidados al final de la vida",
          "Educación para la salud desde la enfermería",
          "Historia y ética de la enfermería"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-12388",
        "grupo": "Otras profesiones sanitarias",
        "idInventario": "MED-ENF",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/act.php?id=BOE-A-2003-21340"
        ],
        "materialRelacionado": [
          "ratios",
          "units",
          "porcentajes-proporciones"
        ],
        "lagunas": "La tabla de módulos de la Orden CIN/2134/2008 figura como imagen en la versión HTML y no se ha leído; los títulos derivan de las competencias generales y deben contrastarse con el PDF."
      },
      {
        "nombre": "Enfermería: especialidades",
        "prerrequisitos": [
          "Enfermería: fundamentos y cuidados"
        ],
        "cursos": [
          "Enfermería obstétrico-ginecológica: el trabajo de la matrona",
          "Enfermería pediátrica: cuidados del recién nacido al adolescente",
          "Enfermería geriátrica: cuidados de la persona mayor",
          "Enfermería de salud mental",
          "Enfermería familiar y comunitaria",
          "Enfermería del trabajo: salud de las personas en su puesto",
          "Cuidados médico-quirúrgicos: antes, durante y después de una operación"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176",
        "grupo": "Otras profesiones sanitarias",
        "idInventario": "MED-ENF",
        "estado": "propuesta",
        "especialidadesRD183": [
          "Enfermería de Salud Mental",
          "Enfermería de Cuidados Médico-Quirúrgicos",
          "Enfermería del Trabajo",
          "Enfermería Familiar y Comunitaria",
          "Enfermería Geriátrica",
          "Enfermería Obstétrico-Ginecológica (Matrona)",
          "Enfermería Pediátrica"
        ],
        "lagunas": "No se han consultado los programas formativos de cada especialidad."
      },
      {
        "nombre": "Farmacia: del principio activo al medicamento",
        "prerrequisitos": [
          "Química de secundaria",
          "Farmacología general"
        ],
        "cursos": [
          "Formas farmacéuticas: comprimidos, cápsulas, soluciones e inyectables",
          "Biofarmacia: liberación, disolución y biodisponibilidad",
          "Estabilidad y caducidad de los medicamentos",
          "Excipientes: qué hacen en un medicamento",
          "Calidad en la fabricación: buenas prácticas y control",
          "Plantas medicinales y productos naturales: principios activos y pruebas",
          "Medicamentos biológicos: qué los distingue de los de síntesis",
          "Química del fármaco: relación entre estructura y actividad"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-25634",
        "grupo": "Otras profesiones sanitarias",
        "idInventario": "MED-FAR",
        "estado": "propuesta",
        "materialRelacionado": [
          "drugs",
          "organic",
          "chirality",
          "acids",
          "equilibrium",
          "mechanisms"
        ],
        "lagunas": "Los módulos de la orden de 2026 que son química, física, matemáticas y biología general se enlazan a sus áreas; aquí solo lo específico de farmacia. No se incluye síntesis de sustancias."
      },
      {
        "nombre": "Farmacia: atención farmacéutica y farmacia social",
        "prerrequisitos": [
          "Farmacia: del principio activo al medicamento"
        ],
        "cursos": [
          "Dispensación e indicación farmacéutica: funciones y límites",
          "Seguimiento farmacoterapéutico y adherencia",
          "Automedicación responsable y educación sanitaria",
          "Legislación del medicamento: autorización, receta y financiación",
          "Gestión de una oficina de farmacia y de un servicio de farmacia",
          "Farmacia y salud pública: campañas y vigilancia",
          "Ética y deontología farmacéutica"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-25634",
        "grupo": "Otras profesiones sanitarias",
        "idInventario": "MED-FAR",
        "estado": "propuesta"
      },
      {
        "nombre": "Odontología: bases y fundamentos de la práctica",
        "prerrequisitos": [
          "Biología celular humana",
          "Anatomía general y aparato locomotor",
          "Fisiología general y homeostasis"
        ],
        "cursos": [
          "Anatomía del diente y de la boca",
          "Desarrollo y erupción de los dientes",
          "Oclusión y articulación temporomandibular",
          "Saliva, placa bacteriana y caries: el proceso",
          "Materiales dentales: propiedades y usos",
          "Radiología dental y protección radiológica",
          "Prevención en salud bucodental: higiene, flúor y dieta"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-25633",
        "grupo": "Otras profesiones sanitarias",
        "idInventario": "MED-ODO",
        "estado": "propuesta",
        "materialRelacionado": [
          "materials"
        ]
      },
      {
        "nombre": "Odontología: patología y terapéutica",
        "prerrequisitos": [
          "Odontología: bases y fundamentos de la práctica",
          "Patología general"
        ],
        "cursos": [
          "Caries y enfermedades de la pulpa",
          "Enfermedades de las encías y del periodonto",
          "Lesiones de la mucosa oral y cáncer oral: señales de alarma",
          "Maloclusiones y fundamento de la ortodoncia",
          "Prótesis dentales e implantes: principios",
          "Odontología en la infancia",
          "Urgencias y traumatismos dentales: principios",
          "Salud bucodental y enfermedades generales"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-25633",
        "grupo": "Otras profesiones sanitarias",
        "idInventario": "MED-ODO",
        "estado": "propuesta"
      },
      {
        "nombre": "Fisioterapia",
        "prerrequisitos": [
          "Biología celular humana",
          "Anatomía general y aparato locomotor",
          "Fisiología general y homeostasis"
        ],
        "cursos": [
          "Biomecánica del movimiento humano",
          "Valoración en fisioterapia: movilidad, fuerza y función",
          "Ejercicio terapéutico: principios y dosificación general",
          "Agentes físicos: calor, frío y electricidad, según las pruebas",
          "Fisioterapia respiratoria: fundamento",
          "Fisioterapia en lesiones del aparato locomotor",
          "Fisioterapia neurológica: reaprendizaje del movimiento",
          "Ergonomía y prevención de lesiones"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-12389",
        "grupo": "Otras profesiones sanitarias",
        "idInventario": "MED-TER",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/act.php?id=BOE-A-2003-21340"
        ],
        "materialRelacionado": [
          "forces",
          "machines",
          "rotation",
          "bodyphysics",
          "sports"
        ],
        "lagunas": "La tabla de módulos de la Orden CIN/2135/2008 figura como imagen en la versión HTML y no se ha leído."
      },
      {
        "nombre": "Terapia ocupacional",
        "prerrequisitos": [
          "Biología celular humana",
          "Anatomía general y aparato locomotor",
          "Fisiología general y homeostasis"
        ],
        "cursos": [
          "Ocupación y salud: el fundamento de la terapia ocupacional",
          "Actividades de la vida diaria: análisis y valoración",
          "Autonomía personal e independencia: cómo se mide",
          "Adaptación del entorno y productos de apoyo",
          "Terapia ocupacional en afecciones médicas y quirúrgicas",
          "Terapia ocupacional en salud mental",
          "Terapia ocupacional en la infancia y en la vejez"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2009-5036",
        "grupo": "Otras profesiones sanitarias",
        "idInventario": "MED-TER",
        "estado": "propuesta"
      },
      {
        "nombre": "Nutrición humana y dietética",
        "prerrequisitos": [
          "Bioquímica médica y metabolismo",
          "Fisiología digestiva y nutrición"
        ],
        "cursos": [
          "Composición de los alimentos y tablas de composición",
          "Necesidades de energía y nutrientes a lo largo de la vida",
          "Valoración del estado nutricional",
          "Dieta equilibrada: guías alimentarias y sus pruebas",
          "Etiquetado nutricional: cómo se lee",
          "Higiene y seguridad alimentaria: peligros y puntos de control",
          "Conservación y transformación de los alimentos",
          "Dietoterapia: principios en diabetes, enfermedad renal y enfermedad celíaca",
          "Nutrición comunitaria y salud pública"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2009-5037",
        "grupo": "Otras profesiones sanitarias",
        "idInventario": "MED-TER",
        "estado": "propuesta",
        "materialRelacionado": [
          "thermochem",
          "ratios",
          "units"
        ],
        "lagunas": "Sin dietas ni pautas para personas concretas."
      },
      {
        "nombre": "Óptica y optometría",
        "prerrequisitos": [
          "Física de secundaria",
          "Neuroanatomía, cabeza y cuello"
        ],
        "cursos": [
          "Óptica geométrica para la visión: lentes y formación de imágenes",
          "El ojo como instrumento óptico",
          "Defectos de refracción y su medida",
          "Lentes oftálmicas y lentes de contacto: principios",
          "Visión binocular y movimientos oculares",
          "Percepción del color y sus alteraciones",
          "Patología del sistema visual: qué debe reconocer y derivar el optometrista",
          "Salud visual en pantallas, trabajo y conducción"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2009-5034",
        "grupo": "Otras profesiones sanitarias",
        "idInventario": "MED-TER",
        "estado": "propuesta",
        "materialRelacionado": [
          "light",
          "waveoptics",
          "colour",
          "lasers"
        ]
      },
      {
        "nombre": "Logopedia",
        "prerrequisitos": [
          "Neuroanatomía, cabeza y cuello",
          "Neurofisiología y órganos de los sentidos"
        ],
        "cursos": [
          "Cómo se produce la voz y el habla",
          "Desarrollo del lenguaje en la infancia",
          "Trastornos del habla, del lenguaje y de la comunicación: clasificación",
          "Afasia: el lenguaje tras una lesión cerebral",
          "Trastornos de la voz",
          "Deglución y disfagia: tragar con seguridad",
          "Audición y lenguaje: pérdida auditiva y comunicación",
          "Evaluación e intervención logopédica: principios"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2009-5033",
        "grupo": "Otras profesiones sanitarias",
        "idInventario": "MED-TER",
        "estado": "propuesta",
        "materialRelacionado": [
          "sound",
          "resonance"
        ]
      },
      {
        "nombre": "Podología",
        "prerrequisitos": [
          "Anatomía general y aparato locomotor"
        ],
        "cursos": [
          "Anatomía y biomecánica del pie y de la marcha",
          "Exploración del pie: qué se observa y se mide",
          "Alteraciones de la forma del pie: plano, cavo y juanete",
          "Piel y uñas del pie: problemas frecuentes",
          "Pie diabético: por qué aparece y cómo se previene",
          "Plantillas y otros tratamientos ortopodológicos: principios",
          "Calzado y salud del pie"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2009-5035",
        "grupo": "Otras profesiones sanitarias",
        "idInventario": "MED-TER",
        "estado": "propuesta",
        "materialRelacionado": [
          "forces",
          "bodyphysics"
        ]
      },
      {
        "nombre": "Psicología clínica y psicología general sanitaria",
        "prerrequisitos": [
          "Neurofisiología y órganos de los sentidos"
        ],
        "cursos": [
          "Fundamentos científicos de la psicología sanitaria",
          "Evaluación psicológica: entrevista, pruebas y fiabilidad",
          "Diagnóstico en psicología de la salud: sistemas de clasificación",
          "Intervención psicológica: modelos y pruebas de eficacia",
          "Psicología de la salud: estrés, dolor y enfermedad crónica",
          "Habilidades básicas del psicólogo sanitario: escucha, alianza y ética",
          "Promoción de la salud mental en la comunidad"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2013-6412",
        "grupo": "Otras profesiones sanitarias",
        "idInventario": "MED-PSI",
        "estado": "propuesta",
        "fuentesAdicionales": [
          "https://www.boe.es/buscar/act.php?id=BOE-A-2008-3176"
        ],
        "especialidadesRD183": [
          "Psicología Clínica"
        ],
        "lagunas": "La psicología general queda fuera de los cinco apartados (hueco 7 de mapa.md); aquí solo su vertiente sanitaria regulada."
      },
      {
        "nombre": "Veterinaria",
        "prerrequisitos": [
          "Biología de secundaria",
          "Química de secundaria"
        ],
        "cursos": [
          "Anatomía y fisiología comparadas de los animales domésticos",
          "Sanidad animal: enfermedades infecciosas y parasitarias, prevención y control",
          "Zoonosis: enfermedades compartidas entre animales y personas",
          "Exploración clínica y diagnóstico por imagen en animales: principios",
          "Producción animal: bienestar, alimentación y cría",
          "Higiene, tecnología y seguridad de los alimentos de origen animal",
          "Uso prudente de antimicrobianos en animales",
          "Una sola salud: personas, animales y ambiente"
        ],
        "fuente": "https://www.boe.es/buscar/doc.php?id=BOE-A-2008-2675",
        "grupo": "Otras profesiones sanitarias",
        "idInventario": "MED-VET",
        "estado": "propuesta",
        "lagunas": "CINE-F y FORD sitúan la veterinaria con las ciencias agrarias; el Real Decreto 822/2021 la separa. Se mantiene aquí y se referencia desde Ciencias naturales."
      },
      {
        "nombre": "Salud bucodental auxiliar: higienista y protésico dental",
        "prerrequisitos": [
          "Odontología: bases y fundamentos de la práctica"
        ],
        "cursos": [
          "Higiene bucodental profesional: funciones del higienista",
          "Educación en salud bucodental en la escuela y la comunidad",
          "Prótesis dental: del modelo a la pieza terminada"
        ],
        "fuente": "https://www.boe.es/buscar/act.php?id=BOE-A-2003-21340",
        "grupo": "Otras profesiones sanitarias",
        "idInventario": "MED-ODO",
        "estado": "propuesta",
        "lagunas": "La Ley 44/2003 (art. 2.3) reconoce estas dos profesiones; no se ha leído su artículo 3 (profesionales del área sanitaria de formación profesional) ni los currículos de esos títulos, de modo que las demás titulaciones técnicas sanitarias (laboratorio, imagen, emergencias, farmacia y otras) quedan sin inventariar."
      }
    ]
  }
];
