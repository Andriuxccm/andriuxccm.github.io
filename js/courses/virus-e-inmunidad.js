export default {
  "id": "virus-e-inmunidad",
  "title": "Virus e inmunidad",
  "standalone": true,
  "subject": "health",
  "stage": "Virología e inmunología",
  "level": "Básico",
  "cover": "bodyphysics",
  "tagline": "Qué es un virión y por qué no es una célula, qué reconoce la inmunidad innata, cómo trabajan los anticuerpos y los linfocitos, y por qué la memoria inmunitaria explica la vacunación. Curso conceptual de biología, prevención y salud pública, pensado para quien empieza desde cero.",
  "description": "Qué es un virión y por qué no es una célula, qué reconoce la inmunidad innata, cómo trabajan los anticuerpos y los linfocitos, y por qué la memoria inmunitaria explica la vacunación. Curso conceptual de biología, prevención y salud pública, pensado para quien empieza desde cero.",
  "palabrasClave": [
    "virus",
    "virión",
    "cápside",
    "envoltura vírica",
    "receptor celular",
    "tropismo",
    "inmunidad innata",
    "fagocito",
    "interferón",
    "inflamación",
    "antígeno",
    "epítopo",
    "anticuerpo",
    "linfocito B",
    "linfocito T",
    "célula plasmática",
    "memoria inmunitaria",
    "vacuna",
    "inmunidad pasiva",
    "inmunidad colectiva"
  ],
  "chapters": [
    {
      "title": "Primeras observaciones",
      "lessons": [
        {
          "id": "virion",
          "title": "Un virión no es una célula",
          "summary": "Distinguir un virión de una célula por lo que tiene y por lo que le falta, y explicar por qué un virus solo puede multiplicarse dentro de una célula que tenga el receptor adecuado.",
          "icon": "layers",
          "steps": [
            {
              "type": "explain",
              "title": "Observa y predice",
              "body": "Lucía, un personaje ficticio, lleva tres días con un resfriado, que es una infección causada por virus. En el botiquín encuentra una caja de antibiótico que sobró de una infección de orina causada por bacterias. En el prospecto se lee: «indicado en infecciones producidas por bacterias sensibles».\n\n¿Actuará ese antibiótico sobre el virus del resfriado? Decide sí o no antes de seguir y escribe en qué diferencia entre un virus y una bacteria te apoyas.",
              "notebook": {
                "model": "No. Una bacteria es una célula: fabrica sus propias piezas con su propia maquinaria, y los antibióticos estropean alguna de esas piezas o procesos bacterianos. Un virus, fuera de una célula, es una partícula inerte llamada virión: no tiene ribosomas ni metabolismo propio, así que el antibiótico no encuentra nada que estropear. Los Centros para el Control y la Prevención de Enfermedades de Estados Unidos lo resumen así: los antibióticos no actúan sobre los virus y solo tratan ciertas infecciones causadas por bacterias. Cuándo hace falta un antibiótico lo decide un profesional sanitario; lo que interesa aquí es el porqué biológico.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "Explora el esquema",
              "body": "Selecciona una parte del esquema para ver qué representa.",
              "widget": {
                "kind": "laminaBiomedica",
                "modelo": "virus",
                "inicio": 0
              }
            },
            {
              "type": "explain",
              "title": "Palabras de esta lección",
              "body": "**célula**. Unidad estructural y funcional más pequeña de los seres vivos, capaz de mantenerse con su propio metabolismo; está rodeada por una membrana y tiene material genético, ribosomas y metabolismo.\n\n**ribosoma**. Estructura de la célula que fabrica proteínas siguiendo las instrucciones del material genético.\n\n**metabolismo**. Conjunto de reacciones químicas con las que una célula obtiene energía y construye sus componentes.\n\n**ácido nucleico**. Molécula que guarda información genética. Hay dos tipos: el ácido desoxirribonucleico (ADN) y el ácido ribonucleico (ARN).\n\n**genoma**. Conjunto completo de la información genética de una célula o de un virus.\n\n**virus**. Agente infeccioso sin organización celular que solo se multiplica dentro de una célula.\n\n**virión**. Partícula vírica completa, tal como existe fuera de una célula: genoma rodeado por una cubierta de proteínas y, en algunos virus, por una envoltura.\n\n**cápside**. Cubierta de proteínas que rodea y protege el genoma del virus.\n\n**envoltura**. Capa de lípidos que rodea la cápside de algunos virus; procede de membranas de la célula de la que salió el virión y lleva proteínas del virus.\n\n**espícula**. Proteína del virus que sobresale de la superficie del virión y con la que este se une a la célula.\n\n**receptor**. Molécula de la superficie de una célula a la que se une de forma específica otra molécula; aquí, la molécula a la que se une el virión.\n\n**tropismo**. Preferencia de un virus por ciertos tipos de células o tejidos, que son los que tienen el receptor al que puede unirse.\n\n**nanómetro**. Milmillonésima parte de un metro. Mil nanómetros son un micrómetro, y mil micrómetros, un milímetro."
            },
            {
              "type": "explain",
              "title": "Una bacteria es una célula",
              "body": "Una bacteria está rodeada por una membrana. Contiene ADN, que guarda información hereditaria, y ribosomas, que fabrican proteínas. Sus reacciones químicas forman el metabolismo. En condiciones adecuadas, una bacteria puede dividirse en dos. Las células humanas comparten muchas de estas características. Algunas se especializan tanto que pierden la capacidad de dividirse. Por ejemplo, un glóbulo rojo humano maduro también ha perdido el núcleo y los ribosomas."
            },
            {
              "type": "explain",
              "title": "Un virión es un paquete de información, no una célula",
              "body": "Ahora compara. Un virus no tiene organización celular: se dice que es acelular. La partícula completa de un virus, tal como existe fuera de una célula, se llama virión. Lo mínimo que tiene un virión son dos cosas: un genoma hecho de ácido nucleico, que puede ser ADN o ácido ribonucleico (ARN) pero nunca los dos a la vez, y una cubierta de proteínas que lo rodea y lo protege, llamada cápside. Fíjate en la diferencia de vocabulario: «virus» nombra al agente infeccioso en general; «virión» nombra a la partícula concreta. Comprobación: si te dicen que una partícula lleva ADN y ARN como genoma a la vez, ¿puede ser un virión? No."
            },
            {
              "type": "explain",
              "title": "Algunos viriones llevan envoltura y espículas",
              "body": "A la cápside del paso anterior, algunos virus le añaden una capa exterior de lípidos llamada envoltura. No la fabrica el virus: procede de una membrana de la célula de la que salió el virión. En ella van insertadas proteínas del virus que sobresalen, las espículas. Los virus sin envoltura se llaman desnudos. En cuanto al tamaño, un virión típico mide entre unos 20 y unos 900 nanómetros (un nanómetro es la milmillonésima parte de un metro), mucho menos que una bacteria o que una célula humana; por eso no se ve con un microscopio óptico corriente. Comprobación: ¿de dónde sale la envoltura, del virus o de la célula? De la célula; del virus son las espículas."
            },
            {
              "type": "explain",
              "title": "Lo que le falta: ribosomas y metabolismo propio",
              "body": "Lo decisivo no es lo que el virión tiene, sino lo que no tiene. Carece de ribosomas y de metabolismo propio: por sí solo no puede fabricar proteínas, ni obtener energía, ni copiar su genoma. Fuera de una célula no crece ni se divide. Solo cuando su genoma entra en una célula, esta lo lee con sus propios ribosomas y su propia energía y fabrica las piezas de nuevos viriones, que se ensamblan y salen. Por eso se dice que un virus es un parásito intracelular obligado: «intracelular» porque se multiplica dentro de una célula y «obligado» porque no tiene otra manera. Si eso basta o no para llamarlo «vivo» depende de la definición de vida que se use; este curso no necesita decidirlo. Comprobación: explica con tus palabras por qué un virión sobre una mesa limpia no aumenta de número."
            },
            {
              "type": "explain",
              "title": "Solo entra donde hay receptor",
              "body": "Queda una pregunta: ¿en qué células entra? Un virión no puede moverse ni elegir. Se une a una célula solo si la superficie de esta tiene una molécula concreta, el receptor, en la que encaja la proteína de superficie del virión, como una llave en su cerradura. Sin receptor no hay unión, y sin unión no hay infección de esa célula. Esto explica dos hechos: que la mayoría de los virus infecten a una o pocas especies y que, dentro de un organismo, infecten ciertos tejidos y no otros, lo que se llama tropismo. Por ejemplo, el virus de la gripe infecta células de las vías respiratorias. Comprobación: si una célula no tiene el receptor de un virus, ¿qué paso de la infección falla? El primero, la unión."
            },
            {
              "type": "explain",
              "title": "¿Cómo corregirías esta idea?",
              "body": "Pensar que un virus es una bacteria más pequeña.",
              "notebook": {
                "model": "Aplica la prueba de la maquinaria: la bacteria tiene ribosomas y metabolismo y se divide sola; el virión no tiene ninguna de las dos cosas y no se divide. Por eso un fármaco dirigido a la maquinaria bacteriana no actúa sobre un virus.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "¿Cómo corregirías esta idea?",
              "body": "Creer que los virus se multiplican en el aire, en el agua o sobre los objetos.",
              "notebook": {
                "model": "Un virión puede permanecer sobre un objeto, pero no aumentar de número allí: para copiarse necesita los ribosomas y la energía de una célula. Permanecer no es multiplicarse.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "¿Cómo corregirías esta idea?",
              "body": "Suponer que cualquier virus puede infectar cualquier célula.",
              "notebook": {
                "model": "El tamaño no abre la puerta: hace falta que la proteína de superficie del virión encaje con un receptor de la célula. Sin ese receptor no hay unión, y eso limita las especies y los tejidos que cada virus infecta.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Una ficha de divulgación describe dos objetos microscópicos. El objeto A mide unos 2000 nanómetros, está rodeado por una membrana, contiene ADN y ribosomas y, si dispone de nutrientes, crece y se divide por sí solo. El objeto B mide unos 100 nanómetros, contiene ácido ribonucleico dentro de una cubierta de proteínas y una envoltura con espículas, y lejos de cualquier célula no crece ni se copia por mucho tiempo que pase. ¿Cuál es una célula y cuál un virión? Justifica con al menos tres rasgos.",
              "notebook": {
                "model": "Paso 1: busca la maquinaria. A tiene ribosomas; B no los menciona y no fabrica nada por su cuenta. Paso 2: busca la autonomía. A crece y se divide solo si tiene nutrientes, lo que exige metabolismo propio; B no cambia fuera de una célula. Paso 3: mira la organización. A tiene membrana propia que encierra ADN y ribosomas, es decir, organización celular; B es genoma más cápside más envoltura con espículas, la descripción de un virión con envoltura. Paso 4: usa el tamaño solo como apoyo: 100 nanómetros entra en el intervalo de los viriones y 2000 nanómetros es un tamaño de bacteria, pero el tamaño por sí solo no decide. Conclusión: A es una célula (por tamaño y descripción, una bacteria) y B es un virión.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "mcq",
              "title": "Ponlo a prueba",
              "prompt": "¿Cuál de estas frases describe correctamente un virión?",
              "choices": [
                {
                  "t": "Una partícula con un genoma de ADN o de ARN dentro de una cubierta de proteínas, incapaz de copiarse fuera de una célula.",
                  "ok": true
                },
                {
                  "t": "Una célula muy pequeña que se divide más deprisa que las bacterias.",
                  "why": "Confunde tamaño con organización. Un virión no tiene ribosomas ni metabolismo y no se divide: los viriones nuevos se ensamblan dentro de una célula con piezas fabricadas por ella."
                },
                {
                  "t": "Una bacteria que ha perdido su pared.",
                  "why": "Una bacteria sin pared seguiría teniendo ribosomas y metabolismo propios. Virus y bacterias son entidades distintas; ninguno es una versión reducida del otro."
                }
              ],
              "explain": "Lo que define al virión es la combinación de genoma (ADN o ARN, nunca ambos) y cápside, junto con la ausencia de maquinaria propia: sin una célula que lea su genoma no puede multiplicarse."
            }
          ],
          "recap": [
            "Una bacteria tiene organización celular, con membrana, ADN, ribosomas y metabolismo. Un virión depende de la maquinaria de una célula para producir nuevas partículas.",
            "Un virión es la partícula vírica completa fuera de la célula: genoma de ADN o de ARN (nunca ambos) dentro de una cápside de proteínas.",
            "Algunos virus añaden una envoltura de lípidos tomada de la célula, con espículas víricas; los que no la tienen se llaman desnudos.",
            "El virión no tiene ribosomas ni metabolismo propio: solo se multiplica dentro de una célula, usando la maquinaria de esta.",
            "Un virus infecta únicamente células con el receptor en el que encaja su proteína de superficie; de ahí el tropismo.",
            "Los antibióticos no actúan sobre los virus."
          ],
          "practica": {
            "Ejercicios formales": [
              {
                "pregunta": "¿Qué es un virión?",
                "solucion": "La partícula vírica completa tal como existe fuera de una célula: un genoma de ácido nucleico rodeado por una cápside de proteínas y, en algunos virus, por una envoltura."
              },
              {
                "pregunta": "¿Qué tipos de ácido nucleico pueden formar el genoma de un virus y cuántos de ellos lleva un mismo virus?",
                "solucion": "Ácido desoxirribonucleico (ADN) o ácido ribonucleico (ARN). Cada virus lleva solo uno de los dos, nunca ambos."
              },
              {
                "pregunta": "¿Qué es la cápside y de qué está hecha?",
                "solucion": "Es la cubierta que rodea y protege el genoma del virus; está hecha de proteínas."
              },
              {
                "pregunta": "¿De dónde procede la envoltura de los virus que la tienen?",
                "solucion": "De una membrana de la célula de la que salió el virión; las proteínas que sobresalen de ella, las espículas, sí son del virus."
              },
              {
                "pregunta": "Nombra dos cosas que toda célula tiene y que un virión no tiene.",
                "solucion": "Ribosomas y metabolismo propio."
              },
              {
                "pregunta": "¿Por qué se llama a los virus parásitos intracelulares obligados?",
                "solucion": "Porque solo pueden multiplicarse dentro de una célula, usando los ribosomas y la energía de esta; no tienen otra forma de copiarse."
              },
              {
                "pregunta": "Según la fuente consultada, ¿entre qué tamaños se sitúan los viriones típicos?",
                "solucion": "Entre unos 20 y unos 900 nanómetros."
              },
              {
                "pregunta": "En la infección por un virus, ¿qué es el receptor?",
                "solucion": "La molécula de la superficie de la célula a la que se une de forma específica la proteína de superficie del virión."
              },
              {
                "pregunta": "¿Qué significa que un virus tiene tropismo por un tejido?",
                "solucion": "Que infecta preferentemente las células de ese tejido, porque son las que tienen el receptor al que puede unirse."
              },
              {
                "pregunta": "Ordena de menor a mayor tamaño: una célula humana, un virión típico y una bacteria típica.",
                "solucion": "Virión, bacteria, célula humana."
              }
            ],
            "Problemas con enunciado": [
              {
                "pregunta": "Un virión esférico mide 100 nanómetros de diámetro y una bacteria alargada mide 2000 nanómetros de largo. ¿Cuántos viriones puestos en fila, uno junto a otro, igualan la longitud de la bacteria?",
                "solucion": "2000 ÷ 100 = 20 viriones."
              },
              {
                "pregunta": "Íker, personaje ficticio, tiene gripe y dice: «Con un antibiótico se me pasaría antes». Sin dar ningún consejo médico, explica por qué un antibiótico no actúa sobre el virus de la gripe.",
                "solucion": "Los antibióticos actúan sobre bacterias, que son células con maquinaria propia. El virus de la gripe no es una célula: no tiene ribosomas ni metabolismo propio sobre los que el antibiótico pueda actuar. Los antibióticos no actúan sobre los virus."
              },
              {
                "pregunta": "En un foro se lee: «Los virus se reproducen en el agua de un vaso que lleva días en la mesa». Corrige la frase.",
                "solucion": "En el agua no hay células cuya maquinaria pueda usar el virus. Un virión podría permanecer allí un tiempo, pero no multiplicarse: solo se copia dentro de una célula."
              },
              {
                "pregunta": "Un virus que infecta las hojas de una planta entra en contacto con la piel de la persona que la riega y no la infecta. Da la explicación más directa con lo aprendido.",
                "solucion": "Las células humanas no tienen en su superficie el receptor al que se une ese virus, así que no hay unión ni entrada. Cada virus infecta solo a las especies y células con las que encaja."
              },
              {
                "pregunta": "La ficha de una partícula dice: forma de poliedro de veinte caras, 80 nanómetros de diámetro, genoma de ADN, sin envoltura, sin ribosomas, dibujada en verde. ¿Qué datos permiten afirmar que no es una célula y cuáles sobran para esa conclusión?",
                "solucion": "Lo que permite afirmarlo es que carece de ribosomas y que consiste en un genoma dentro de una cubierta, sin maquinaria propia. La forma, el color del dibujo y la ausencia de envoltura sobran; el tamaño apoya la idea, pero no la decide."
              },
              {
                "pregunta": "Te dicen solo esto: «Se ha observado una partícula de 300 nanómetros». ¿Puedes asegurar que es un virión? Indica qué dato falta.",
                "solucion": "No. El tamaño encaja con un virión, pero no basta: falta saber si tiene ribosomas y metabolismo propio y si puede dividirse por sí sola. Si no los tiene y solo se multiplica dentro de células, es un virión."
              },
              {
                "pregunta": "El virus de la gripe infecta células de las vías respiratorias, pero no las células musculares de la pierna, aunque todas pertenecen a la misma persona. ¿Cómo se explica?",
                "solucion": "Por tropismo: las células de las vías respiratorias tienen en su superficie el receptor al que se une el virus, y además son las que el virus encuentra al llegar por el aire; las del músculo de la pierna no ofrecen esa puerta de entrada."
              },
              {
                "pregunta": "Marcos, personaje ficticio, afirma que los viriones «se alimentan» del azúcar que queda en la encimera de la cocina. ¿Qué error comete?",
                "solucion": "Alimentarse exige metabolismo, y el virión no lo tiene. Fuera de una célula es una partícula inerte: ni consume nutrientes ni crece."
              },
              {
                "pregunta": "Con el microscopio óptico de un instituto se distinguen bacterias de unos 2000 nanómetros, pero no los viriones de un resfriado, de unas decenas de nanómetros. ¿Por qué?",
                "solucion": "Porque los viriones son decenas de veces más pequeños que esas bacterias y quedan por debajo de lo que un microscopio óptico corriente permite distinguir."
              },
              {
                "pregunta": "Una profesora compara el virión con una memoria portátil que guarda instrucciones y la célula con una fábrica con máquinas y electricidad. Di qué acierta la comparación y señala un límite.",
                "solucion": "Acierta en que el virión lleva información pero no máquinas ni energía, y en que es la célula quien ejecuta las instrucciones. Límite: una memoria se conecta a cualquier equipo compatible por decisión de alguien, mientras que el virión solo se une a células con el receptor adecuado y, además, las copias no se «graban»: se ensamblan con piezas fabricadas por la célula."
              }
            ]
          }
        },
        {
          "id": "innata",
          "title": "La inmunidad innata reconoce patrones",
          "summary": "Explicar qué barreras, señales y células forman la inmunidad innata, qué reconocen sus receptores y por qué su respuesta es rápida pero no específica.",
          "icon": "layers",
          "steps": [
            {
              "type": "explain",
              "title": "Observa y predice",
              "body": "Dani, un personaje ficticio, se clava una astilla sucia en un dedo. A las pocas horas la zona está roja, caliente, hinchada y le duele. Dani nunca había estado en contacto con los microbios que llevaba esa astilla.\n\nSi el cuerpo de Dani no conocía esos microbios, ¿cómo ha podido reaccionar tan pronto? ¿Qué crees que ha reconocido exactamente?",
              "notebook": {
                "model": "No ha reconocido a esos microbios en particular, sino rasgos moleculares que comparten muchos microbios distintos y que las células humanas sanas no presentan. Células defensivas que ya estaban en el tejido llevan receptores para esos rasgos. Al detectarlos liberan señales químicas que dilatan los vasos sanguíneos cercanos y los vuelven más permeables: llega más sangre (enrojecimiento y calor), sale líquido al tejido (hinchazón) y aparece dolor. Ese conjunto es la inflamación, una parte de la inmunidad innata, la defensa que no necesita un encuentro previo.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "Explora el esquema",
              "body": "Selecciona una parte del esquema para ver qué representa.",
              "widget": {
                "kind": "laminaBiomedica",
                "modelo": "innata",
                "inicio": 0
              }
            },
            {
              "type": "explain",
              "title": "Palabras de esta lección",
              "body": "**patógeno**. Microbio capaz de causar enfermedad: ciertos virus, bacterias, hongos y parásitos.\n\n**inmunidad innata**. Conjunto de defensas con las que se nace, que actúan pronto y de la misma manera frente a muchos microbios distintos.\n\n**mucosa**. Tejido húmedo que recubre por dentro la nariz, la boca, los pulmones y los tubos digestivo y urinario.\n\n**cilio**. Prolongación diminuta, parecida a un pelo, de la superficie de algunas células; en las vías respiratorias los cilios se mueven y arrastran el moco.\n\n**patrón molecular asociado a patógenos**. Estructura molecular común a muchos microbios, como la flagelina de los flagelos bacterianos o los ácidos nucleicos de los virus.\n\n**receptor de reconocimiento de patrones**. Molécula de las células defensivas que detecta patrones moleculares asociados a patógenos.\n\n**fagocito**. Célula que engulle y digiere microbios y restos celulares. Los principales son los macrófagos, los neutrófilos y las células dendríticas.\n\n**fagocitosis**. Proceso por el que un fagocito rodea una partícula, la mete en una bolsa interna y la digiere.\n\n**lisosoma**. Bolsa interna de la célula llena de enzimas digestivas.\n\n**interferón**. Proteína de aviso que liberan, entre otras, las células infectadas por un virus y que pone en estado de defensa a las células vecinas.\n\n**célula asesina natural**. Glóbulo blanco de la inmunidad innata que reconoce células anormales, como las infectadas por virus, y provoca su muerte.\n\n**apoptosis**. Muerte ordenada de una célula, que se desmantela sin derramar su contenido.\n\n**inflamación**. Respuesta local del tejido a una lesión o infección: enrojecimiento, calor, hinchazón y dolor, a veces con pérdida de función.\n\n**pirógeno**. Sustancia que hace subir la temperatura corporal al actuar sobre el hipotálamo."
            },
            {
              "type": "explain",
              "title": "Primero, no dejar entrar: las barreras",
              "body": "La primera defensa es que el microbio no llegue a las células. La piel intacta es una barrera física. Las mucosas —el tejido húmedo que recubre nariz, boca, pulmones y tubo digestivo— producen moco, que atrapa partículas; en las vías respiratorias, unas prolongaciones diminutas llamadas cilios empujan ese moco hacia fuera, mecanismo conocido como escalera mucociliar. Se suman barreras químicas: enzimas en las lágrimas, ácido en el estómago. Y reflejos como la tos. Todo esto actúa igual ante cualquier microbio y no requiere haberlo visto antes. Comprobación: clasifica como barrera física o química la piel, el ácido del estómago y el moco arrastrado por los cilios (física, química, física)."
            },
            {
              "type": "explain",
              "title": "Si entra, se reconoce por sus patrones",
              "body": "Cuando un microbio supera las barreras, como en el dedo de Dani, hay que detectarlo. Las células defensivas del tejido llevan receptores de reconocimiento de patrones. No están hechos para un microbio concreto: detectan patrones moleculares asociados a patógenos, estructuras comunes a muchos microbios y ausentes en las células humanas sanas. Ejemplos: el peptidoglucano de la pared bacteriana, la flagelina de los flagelos, el lipopolisacárido de ciertas bacterias y los ácidos nucleicos de los virus. Un grupo conocido de estos receptores son los receptores de tipo Toll. La consecuencia es doble: la respuesta es inmediata, porque los receptores ya están ahí, pero no distingue un microbio de otro que lleve el mismo patrón. Comprobación: dos bacterias distintas con flagelo, ¿necesitan receptores distintos para ser detectadas? No: la flagelina es el mismo patrón."
            },
            {
              "type": "explain",
              "title": "Reconocer para engullir: la fagocitosis",
              "body": "¿Qué hace la célula que ha reconocido un patrón? Si es un fagocito, se lo come. Los fagocitos principales son los macrófagos, que residen en los tejidos; los neutrófilos, que llegan por la sangre como refuerzo; y las células dendríticas. La fagocitosis tiene un orden: el fagocito rodea al microbio con prolongaciones de su membrana, lo encierra en una bolsa interna llamada fagosoma, y esta se fusiona con un lisosoma, otra bolsa cargada de enzimas digestivas. La bolsa resultante, el fagolisosoma, es donde el microbio se destruye. Las células dendríticas y los macrófagos, además, conservan fragmentos de lo digerido para mostrarlos a los linfocitos: son el puente con la inmunidad adaptativa de la lección siguiente. Comprobación: ordena fagolisosoma, reconocimiento, fagosoma (reconocimiento, fagosoma, fagolisosoma)."
            },
            {
              "type": "explain",
              "title": "Frente a los virus: interferones y células asesinas naturales",
              "body": "La fagocitosis sirve contra lo que está fuera de las células, pero un virus se multiplica dentro (lección anterior). Para eso la inmunidad innata tiene dos recursos. Primero, la alarma: una célula infectada por un virus libera interferones, proteínas que llegan a las células vecinas y las ponen en estado de defensa; estas fabrican proteínas antivíricas y frenan su propia fabricación de proteínas, de modo que, si el virus entra, encuentra una maquinaria poco útil. Segundo, la eliminación: las células asesinas naturales, un tipo de glóbulo blanco, patrullan y detectan células anormales. Una pista es que muchas células infectadas muestran en su superficie menos moléculas de identificación de las que muestra una célula sana. La célula asesina natural libera entonces perforina, que abre poros, y granzimas, que entran por ellos y provocan la apoptosis, una muerte ordenada de la célula. Comprobación: ¿a quién protege el interferón, a la célula que lo libera o a sus vecinas? Sobre todo a las vecinas."
            },
            {
              "type": "explain",
              "title": "Inflamación y fiebre: rápidas, pero iguales para todos",
              "body": "Las señales liberadas en los pasos anteriores tienen un efecto visible. Los vasos sanguíneos de la zona se dilatan y se vuelven más permeables: llega más sangre y salen al tejido líquido y fagocitos. De ahí los signos de la inflamación: enrojecimiento, calor, hinchazón y dolor, a veces con pérdida de función. La inflamación no es la infección, sino la respuesta que trae defensas al lugar e inicia la reparación. Si la respuesta es amplia, unas sustancias llamadas pirógenos actúan sobre el hipotálamo, la región del cerebro que regula la temperatura, y aparece la fiebre. Todo lo visto en esta lección comparte dos rasgos: es rápido y es inespecífico, es decir, actúa de forma parecida ante microbios distintos. La especificidad y la memoria pertenecen a la otra rama, la inmunidad adaptativa. Comprobación: explica el enrojecimiento del dedo de Dani con un cambio en los vasos (se dilatan y llega más sangre)."
            },
            {
              "type": "explain",
              "title": "¿Cómo corregirías esta idea?",
              "body": "Creer que la inflamación es lo mismo que la infección.",
              "notebook": {
                "model": "La infección es la presencia de un microbio que se multiplica; la inflamación es la respuesta del tejido, que también ocurre sin microbios, por ejemplo tras un golpe. El enrojecimiento y la hinchazón los causan los vasos dilatados y permeables, no el microbio directamente.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "¿Cómo corregirías esta idea?",
              "body": "Pensar que el cuerpo solo se defiende de microbios que ya conoce.",
              "notebook": {
                "model": "Eso es la inmunidad adaptativa. Antes y junto a ella actúa la innata, que reconoce patrones comunes a muchos microbios y responde desde el primer contacto, como en el dedo de Dani.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "¿Cómo corregirías esta idea?",
              "body": "Suponer que los fagocitos pueden eliminar un virus que ya está dentro de una célula engulléndolo.",
              "notebook": {
                "model": "El fagocito engulle lo que está fuera de las células. Contra el virus que ya se copia dentro, la respuesta innata usa otras dos vías: interferones que protegen a las células vecinas y células asesinas naturales que eliminan la célula infectada entera.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Una bacteria con flagelo atraviesa la piel por un pequeño corte en la mano de una persona que jamás estuvo expuesta a ella. Describe en orden qué ocurre hasta que un macrófago la destruye y qué notaría la persona en la zona.",
              "notebook": {
                "model": "Paso 1: la barrera ha fallado; el corte rompe la piel y la bacteria llega al tejido. Paso 2: reconocimiento; un macrófago del tejido detecta la flagelina del flagelo con un receptor de reconocimiento de patrones. No necesita conocer a esa bacteria: le basta el patrón. Paso 3: fagocitosis; el macrófago rodea la bacteria, la encierra en un fagosoma, este se fusiona con un lisosoma y en el fagolisosoma las enzimas la destruyen. Paso 4: señales; el macrófago libera sustancias que dilatan los vasos cercanos y los hacen más permeables, y por ellos llegan neutrófilos de refuerzo. Paso 5: lo que se nota; más sangre en la zona da enrojecimiento y calor, el líquido que sale da hinchazón, y aparece dolor. Conclusión: toda la secuencia es inmunidad innata, rápida y sin encuentro previo.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "mcq",
              "title": "Ponlo a prueba",
              "prompt": "¿Qué reconoce un receptor de reconocimiento de patrones?",
              "choices": [
                {
                  "t": "Un único microbio concreto que el cuerpo ya venció en el pasado.",
                  "why": "Eso describe la memoria de la inmunidad adaptativa. La innata no necesita un encuentro previo y responde igual la primera vez que la décima."
                },
                {
                  "t": "Una estructura molecular común a muchos microbios distintos, como la flagelina bacteriana o el ácido nucleico de un virus.",
                  "ok": true
                },
                {
                  "t": "Cualquier molécula, sea del propio cuerpo o ajena.",
                  "why": "Si respondiera a cualquier molécula atacaría sin cesar a los tejidos sanos. Los patrones son rasgos de los microbios que las células humanas sanas no presentan."
                }
              ],
              "explain": "La inmunidad innata reconoce categorías, no individuos: un mismo receptor detecta a todos los microbios que comparten un patrón. Por eso es inmediata y, a la vez, inespecífica."
            }
          ],
          "recap": [
            "La piel, las mucosas con su moco y sus cilios, y sustancias como el ácido del estómago son barreras que actúan igual ante cualquier microbio.",
            "Los receptores de reconocimiento de patrones detectan estructuras comunes a muchos microbios, no microbios concretos.",
            "Los fagocitos (macrófagos, neutrófilos y células dendríticas) engullen el microbio en un fagosoma que se fusiona con un lisosoma.",
            "Las células infectadas por virus liberan interferones que ponen en defensa a sus vecinas; las células asesinas naturales eliminan células infectadas con perforina y granzimas.",
            "La inflamación se debe a vasos dilatados y más permeables; la fiebre, a pirógenos que actúan sobre el hipotálamo.",
            "La inmunidad innata es rápida e inespecífica; la especificidad y la memoria son propias de la adaptativa."
          ],
          "practica": {
            "Ejercicios formales": [
              {
                "pregunta": "Nombra tres barreras de la inmunidad innata que actúan antes de que un microbio llegue a las células.",
                "solucion": "Por ejemplo: la piel intacta, el moco de las mucosas arrastrado por los cilios y el ácido del estómago. También valen las enzimas de las lágrimas o el reflejo de la tos."
              },
              {
                "pregunta": "¿Qué es la escalera mucociliar?",
                "solucion": "El mecanismo de las vías respiratorias por el que los cilios empujan hacia fuera el moco con las partículas y microbios que ha atrapado."
              },
              {
                "pregunta": "¿Qué es un patrón molecular asociado a patógenos? Da dos ejemplos.",
                "solucion": "Una estructura molecular común a muchos microbios y ausente en las células humanas sanas. Ejemplos: flagelina, peptidoglucano, lipopolisacárido o ácidos nucleicos de virus."
              },
              {
                "pregunta": "¿Qué es un fagocito? Nombra los tres principales.",
                "solucion": "Una célula que engulle y digiere microbios y restos. Los principales son los macrófagos, los neutrófilos y las células dendríticas."
              },
              {
                "pregunta": "¿Qué es un fagolisosoma y qué ocurre en él?",
                "solucion": "La bolsa que resulta de fusionarse el fagosoma, que contiene el microbio engullido, con un lisosoma; en ella las enzimas digestivas destruyen el microbio."
              },
              {
                "pregunta": "¿Qué células liberan interferones cuando hay una infección por virus y qué efecto tienen en las células vecinas?",
                "solucion": "Los liberan las células infectadas por el virus. Las vecinas fabrican proteínas antivíricas y reducen su fabricación de proteínas, con lo que al virus le resulta más difícil multiplicarse en ellas."
              },
              {
                "pregunta": "¿Qué hace una célula asesina natural con una célula infectada por un virus y con qué dos tipos de moléculas?",
                "solucion": "Le provoca la apoptosis, una muerte ordenada: la perforina abre poros en la célula y las granzimas entran por ellos y desencadenan esa muerte."
              },
              {
                "pregunta": "Enumera los signos de la inflamación.",
                "solucion": "Enrojecimiento, calor, hinchazón y dolor; a veces se añade un quinto, la pérdida o alteración de la función."
              },
              {
                "pregunta": "¿Qué dos cambios en los vasos sanguíneos explican los signos de la inflamación?",
                "solucion": "La dilatación de los vasos y el aumento de su permeabilidad."
              },
              {
                "pregunta": "¿Qué son los pirógenos y sobre qué parte del cuerpo actúan?",
                "solucion": "Sustancias que provocan fiebre; actúan sobre el hipotálamo, la región del cerebro que regula la temperatura corporal."
              }
            ],
            "Problemas con enunciado": [
              {
                "pregunta": "En una persona ficticia, el moco de las vías respiratorias es tan espeso que los cilios no consiguen moverlo. ¿Qué defensa falla y qué consecuencia cabe esperar?",
                "solucion": "Falla la escalera mucociliar: el moco sigue atrapando microbios, pero no se retira, así que estos permanecen más tiempo en las vías respiratorias y tienen más ocasiones de infectar."
              },
              {
                "pregunta": "Tras una quemadura extensa, el personal sanitario vigila de cerca el riesgo de infección de la zona. Explica por qué con lo aprendido sobre barreras.",
                "solucion": "La quemadura destruye la piel, que es la barrera física principal. Sin ella los microbios acceden directamente a los tejidos sin tener que superar ese primer obstáculo."
              },
              {
                "pregunta": "Una célula de la garganta acaba de ser infectada por un virus y está rodeada de células sanas. ¿Qué señal emite y cómo cambia eso lo que el virus encontrará en las vecinas?",
                "solucion": "Emite interferones. Las vecinas, avisadas, producen proteínas antivíricas y frenan su fabricación de proteínas; si el virus entra en ellas, encuentra una maquinaria mucho menos aprovechable."
              },
              {
                "pregunta": "Cierto virus hace que la célula infectada retire de su superficie buena parte de las moléculas de identificación que toda célula sana muestra. ¿Qué célula de la inmunidad innata puede detectar precisamente esa ausencia y qué hará?",
                "solucion": "La célula asesina natural. La falta de esas moléculas es una señal de anormalidad; libera perforina y granzimas y provoca la apoptosis de la célula infectada."
              },
              {
                "pregunta": "A una niña de seis años que pesa 20 kilogramos le pica un insecto; a los 30 minutos hay una zona roja y caliente de 3 centímetros alrededor de la picadura. ¿Qué rama de la inmunidad explica una reacción tan temprana? Indica qué datos del enunciado no hacen falta.",
                "solucion": "La inmunidad innata, en concreto la inflamación: vasos dilatados y más permeables. La pista útil es la rapidez (30 minutos) y los signos; la edad, el peso y los 3 centímetros no hacen falta."
              },
              {
                "pregunta": "Te dicen únicamente: «Una persona tiene fiebre». ¿Puedes deducir si la causa es un virus o una bacteria? Justifica.",
                "solucion": "No. La fiebre es una respuesta común e inespecífica, producida por pirógenos que actúan sobre el hipotálamo, y aparece con microbios muy distintos. Faltan datos; distinguir la causa corresponde a una valoración sanitaria."
              },
              {
                "pregunta": "Dos especies de bacterias muy diferentes entre sí tienen ambas flagelo. Un mismo macrófago detecta a las dos sin haberlas encontrado nunca. ¿Cómo es posible?",
                "solucion": "Porque su receptor de reconocimiento de patrones detecta la flagelina, un patrón que ambas comparten. Reconoce el patrón, no la especie."
              },
              {
                "pregunta": "Clasifica cada elemento como barrera, señal química o célula: piel, interferón, neutrófilo, ácido del estómago, célula asesina natural, moco.",
                "solucion": "Barreras: piel, ácido del estómago y moco. Señal química: interferón. Células: neutrófilo y célula asesina natural."
              },
              {
                "pregunta": "Un tobillo torcido, sin herida ni microbios, se hincha, se enrojece y duele. Un amigo dice: «Se te ha infectado». ¿Qué le responderías?",
                "solucion": "Que eso es inflamación, no infección. La inflamación es la respuesta del tejido a un daño y se produce también sin microbios; los signos se deben a los vasos dilatados y permeables."
              },
              {
                "pregunta": "Un mes después, Dani se clava otra astilla con los mismos microbios. Fijándote solo en la parte innata de la respuesta (barreras, receptores de patrones, fagocitos), ¿esperas que funcione de manera distinta a la primera vez?",
                "solucion": "No en lo esencial: la parte innata responde de forma parecida cada vez, porque reconoce patrones con receptores que ya estaban ahí. Lo que mejora con los encuentros repetidos es la respuesta adaptativa, gracias a la memoria."
              }
            ]
          }
        }
      ]
    },
    {
      "title": "Del modelo al caso",
      "lessons": [
        {
          "id": "linfocitos",
          "title": "Anticuerpos y linfocitos: la respuesta específica",
          "summary": "Explicar qué es un antígeno, cómo se une a él un anticuerpo y qué hace cada tipo de linfocito, distinguiendo lo que actúa sobre el virión libre de lo que actúa sobre la célula infectada.",
          "icon": "layers",
          "steps": [
            {
              "type": "explain",
              "title": "Observa y predice",
              "body": "Sara, un personaje ficticio, pasó el sarampión de niña y desde entonces su sangre contiene anticuerpos contra el virus del sarampión. De adulta enferma de gripe, que también es una infección por virus, igual que cualquier otra persona.\n\nSi Sara tiene anticuerpos contra un virus, ¿por qué no la protegen frente a otro virus? ¿Qué parte del virus crees que «mira» un anticuerpo?",
              "notebook": {
                "model": "Un anticuerpo no reconoce «virus» en general. Se une a una región pequeña y concreta de una molécula del microbio, y esa región es distinta en el virus del sarampión y en el de la gripe. Los anticuerpos de Sara encajan con el primero y no con el segundo. A diferencia de los receptores de patrones de la lección anterior, que detectan lo común a muchos microbios, los anticuerpos detectan lo particular de cada uno. La Organización Mundial de la Salud lo expresa así: los anticuerpos contra un patógeno no suelen proteger frente a otro, salvo que ambos sean muy parecidos.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "Explora el esquema",
              "body": "Selecciona una parte del esquema para ver qué representa.",
              "widget": {
                "kind": "laminaBiomedica",
                "modelo": "adaptativa",
                "inicio": 0
              }
            },
            {
              "type": "explain",
              "title": "Palabras de esta lección",
              "body": "**inmunidad adaptativa**. Rama de la defensa que responde de forma específica a cada microbio y guarda memoria de él. Sus células son los linfocitos.\n\n**antígeno**. Molécula, a menudo una proteína de la superficie de un microbio, que el sistema inmunitario reconoce de forma específica y que provoca la formación de anticuerpos.\n\n**epítopo**. Región pequeña de un antígeno a la que se une un anticuerpo o un receptor de linfocito.\n\n**anticuerpo**. Proteína en forma de Y, formada por cuatro cadenas, que se une de manera específica a un epítopo. También se llama inmunoglobulina.\n\n**región variable**. Extremo de cada brazo del anticuerpo, distinto de un anticuerpo a otro; es el sitio de unión al antígeno.\n\n**linfocito**. Tipo de glóbulo blanco responsable de la inmunidad adaptativa. Hay linfocitos B y linfocitos T.\n\n**linfocito B**. Linfocito que madura en la médula ósea y que, una vez activado, da lugar a las células que fabrican anticuerpos.\n\n**célula plasmática**. Célula derivada de un linfocito B activado, especializada en fabricar y secretar grandes cantidades de anticuerpo.\n\n**linfocito T**. Linfocito que madura en el timo. Reconoce fragmentos de antígeno mostrados en la superficie de otras células.\n\n**linfocito T citotóxico**. Linfocito T que reconoce células infectadas y provoca su muerte ordenada.\n\n**linfocito T colaborador**. Linfocito T que coordina la respuesta liberando citocinas que activan a otras células, entre ellas los linfocitos B.\n\n**citocina**. Proteína soluble con la que unas células envían señales a otras.\n\n**neutralización**. Bloqueo de un virus o de una toxina por anticuerpos que se le unen e impiden que se fije a las células.\n\n**opsonización**. Recubrimiento de un microbio por anticuerpos que lo señala para que los fagocitos lo engullan con más facilidad.\n\n**proliferación clonal**. Multiplicación de un linfocito activado en muchas células hijas con su misma especificidad."
            },
            {
              "type": "explain",
              "title": "Antígeno y epítopo: qué se reconoce",
              "body": "La inmunidad innata reconocía patrones comunes. La inmunidad adaptativa hace lo contrario: reconoce lo particular. Llamamos antígeno a una molécula —a menudo una proteína de la superficie de un virus, una bacteria u otra célula— que el sistema inmunitario reconoce de forma específica y que provoca la formación de anticuerpos. El reconocimiento no abarca la molécula entera, sino una región pequeña de ella, el epítopo. Un mismo antígeno puede tener varios epítopos distintos. Comprobación: en un virión con espículas, ¿qué sería el antígeno y qué el epítopo? El antígeno, la proteína de la espícula; el epítopo, una pequeña zona de su superficie."
            },
            {
              "type": "explain",
              "title": "El anticuerpo: una Y con dos sitios de unión iguales",
              "body": "Quien se une al epítopo es el anticuerpo, también llamado inmunoglobulina. Es una proteína formada por cuatro cadenas, dos largas (pesadas) y dos cortas (ligeras), dispuestas en forma de Y. La punta de cada brazo es la región variable: su forma cambia de un anticuerpo a otro y es la que encaja con un epítopo concreto. Los dos brazos de un mismo anticuerpo son idénticos, así que tiene dos sitios de unión para el mismo epítopo. El tronco de la Y es la región constante, que sirve de asidero a otras defensas. Un anticuerpo unido a su antígeno puede neutralizarlo, es decir, taparle la zona con la que se fijaría a la célula; puede señalarlo para que los fagocitos lo engullan mejor, lo que se llama opsonización; y puede unir varios microbios en grumos, o aglutinación. Comprobación: ¿qué parte del anticuerpo explica que el de Sara no sirva contra la gripe? La región variable."
            },
            {
              "type": "explain",
              "title": "Linfocitos B: de un reconocimiento a una fábrica de anticuerpos",
              "body": "¿Quién fabrica los anticuerpos? Los linfocitos B, glóbulos blancos que maduran en la médula ósea. Cada linfocito B lleva en su membrana anticuerpos de una sola especificidad, que le sirven de receptor; el conjunto de todos los linfocitos B cubre una variedad enorme de epítopos posibles. Cuando un antígeno encaja con el receptor de un linfocito B, y este recibe además la ayuda que veremos en el paso siguiente, ese linfocito se multiplica en muchas células idénticas: es la proliferación clonal. La mayoría se transforman en células plasmáticas, que secretan grandes cantidades de ese mismo anticuerpo; otras quedan como células de memoria, protagonistas de la próxima lección. Comprobación: si solo unos pocos linfocitos B reconocen un antígeno nuevo, ¿cómo se llega a tener mucho anticuerpo? Multiplicándose esos pocos y convirtiéndose en células plasmáticas."
            },
            {
              "type": "explain",
              "title": "Linfocitos T: ver lo que ocurre dentro de las células",
              "body": "Los anticuerpos circulan por la sangre y los líquidos del cuerpo; no entran en las células. Pero un virus se multiplica dentro. Para eso están los linfocitos T, que maduran en el timo, un órgano situado tras el esternón. Un linfocito T no se une a un antígeno suelto: reconoce pequeños fragmentos de proteínas que otra célula le muestra en su superficie, sujetos por unas moléculas presentadoras llamadas complejo principal de histocompatibilidad. Casi todas las células del cuerpo muestran así fragmentos de lo que fabrican; si una célula está infectada, entre ellos habrá fragmentos del virus. El linfocito T citotóxico cuyo receptor encaja con ese fragmento libera perforina y granzimas y provoca la apoptosis de la célula infectada. El otro gran tipo, el linfocito T colaborador, no mata: reconoce fragmentos que le presentan células dendríticas, macrófagos o linfocitos B y libera citocinas, proteínas de señal que activan a los linfocitos T citotóxicos y permiten a los linfocitos B convertirse en células plasmáticas. Comprobación: ¿qué linfocito T falta si los linfocitos B reconocen un antígeno pero apenas fabrican anticuerpo? El colaborador."
            },
            {
              "type": "explain",
              "title": "Reparto del trabajo y tiempo de espera",
              "body": "Junta los pasos anteriores. Los anticuerpos actúan sobre los viriones que están fuera de las células; los linfocitos T citotóxicos, sobre las células que ya los llevan dentro; los linfocitos T colaboradores coordinan a ambos. Esta respuesta es muy precisa, pero la primera vez es lenta, porque hay que encontrar los pocos linfocitos adecuados y multiplicarlos. Según el manual consultado, tras el primer contacto con un antígeno pasan unos 10 días sin que se detecte anticuerpo en la sangre; el primero en aparecer es la inmunoglobulina M, que alcanza su máximo hacia el día 14, y después predomina la inmunoglobulina G, la más abundante en la sangre, con su máximo hacia las tres semanas. Durante esa espera sostiene la defensa la inmunidad innata. Comprobación: ¿por qué no es una contradicción que alguien enferme aunque su inmunidad adaptativa funcione bien? Porque la primera respuesta tarda días en estar lista."
            },
            {
              "type": "explain",
              "title": "¿Cómo corregirías esta idea?",
              "body": "Creer que tener anticuerpos «contra un virus» protege frente a los virus en general.",
              "notebook": {
                "model": "Cada anticuerpo encaja con un epítopo concreto. Los de Sara se unen al virus del sarampión; el de la gripe tiene otros antígenos y pasa inadvertido para ellos. Solo hay protección cruzada cuando dos microbios comparten epítopos muy parecidos.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "¿Cómo corregirías esta idea?",
              "body": "Pensar que los anticuerpos entran en las células infectadas y matan allí al virus.",
              "notebook": {
                "model": "Los anticuerpos se quedan fuera: bloquean viriones libres. Del interior se ocupan los linfocitos T citotóxicos, que no persiguen al virus sino que eliminan la célula que lo fabrica.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "¿Cómo corregirías esta idea?",
              "body": "Confundir antígeno con anticuerpo.",
              "notebook": {
                "model": "El antígeno es lo reconocido y pertenece al microbio; el anticuerpo es quien reconoce y lo fabrica el propio organismo. Una ayuda: «anti-cuerpo» va contra algo; el antígeno es ese algo, lo que genera la respuesta.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Un virus entra por primera vez en el organismo de una persona ficticia. Al cabo de unos días, parte de los viriones circula libre por los líquidos del cuerpo y otra parte ya está dentro de células, que fabrican nuevos viriones. Explica qué componente de la inmunidad adaptativa actúa sobre cada parte y por qué uno solo no bastaría.",
              "notebook": {
                "model": "Paso 1: separa los dos escenarios, fuera y dentro de las células. Paso 2, fuera: los viriones libres exponen sus proteínas de superficie, que son antígenos. Los linfocitos B cuyo receptor encaja con un epítopo de esas proteínas se multiplican y dan células plasmáticas; los anticuerpos que secretan se unen a los viriones, los neutralizan al taparles la zona de unión al receptor celular y los señalan para los fagocitos. Paso 3, dentro: los anticuerpos no atraviesan la membrana. Las células infectadas muestran fragmentos del virus en su superficie; los linfocitos T citotóxicos que los reconocen les provocan la apoptosis y con ello se detiene la fabricación de viriones en esas células. Paso 4, coordinación: los linfocitos T colaboradores liberan las citocinas que ambos necesitan para activarse del todo. Paso 5, por qué hacen falta los dos: solo con anticuerpos, las células infectadas seguirían produciendo viriones; solo con linfocitos T citotóxicos, los viriones libres seguirían infectando células nuevas.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "mcq",
              "title": "Ponlo a prueba",
              "prompt": "Un virus ya ha entrado en una célula y se está copiando en su interior. ¿Qué componente de la inmunidad adaptativa puede eliminar ese foco?",
              "choices": [
                {
                  "t": "Los anticuerpos, que atraviesan la membrana y destruyen el virus dentro de la célula.",
                  "why": "Los anticuerpos circulan por la sangre y los líquidos y se unen a lo que está fuera de las células; no entran en la célula infectada a buscar al virus."
                },
                {
                  "t": "Un linfocito B, que engulle la célula infectada.",
                  "why": "El papel del linfocito B activado es dar células plasmáticas que secretan anticuerpos; no es la célula que mata a las infectadas."
                },
                {
                  "t": "Un linfocito T citotóxico que reconoce fragmentos del virus mostrados en la superficie de la célula y le provoca una muerte ordenada.",
                  "ok": true
                }
              ],
              "explain": "La célula infectada delata lo que lleva dentro al mostrar fragmentos del virus en su superficie. El linfocito T citotóxico lee esa señal y elimina la célula entera, con lo que deja de fabricar viriones."
            }
          ],
          "recap": [
            "Un antígeno es una molécula que el sistema inmunitario reconoce de forma específica; el epítopo es la pequeña región donde se produce la unión.",
            "Un anticuerpo es una proteína en Y de cuatro cadenas con dos sitios de unión idénticos en su región variable.",
            "Los anticuerpos neutralizan, opsonizan y aglutinan lo que está fuera de las células; no entran en ellas.",
            "Un linfocito B activado se multiplica y da células plasmáticas, que secretan anticuerpo, y células de memoria.",
            "Los linfocitos T citotóxicos eliminan células infectadas; los colaboradores coordinan la respuesta con citocinas.",
            "La primera respuesta adaptativa tarda: unos 10 días hasta detectar anticuerpo en la sangre, primero inmunoglobulina M y después inmunoglobulina G."
          ],
          "practica": {
            "Ejercicios formales": [
              {
                "pregunta": "¿Qué es un antígeno?",
                "solucion": "Una molécula, a menudo una proteína de la superficie de un microbio, que el sistema inmunitario reconoce de forma específica y que provoca la formación de anticuerpos."
              },
              {
                "pregunta": "¿A qué parte de una molécula reconocida por el sistema inmunitario se le da el nombre de epítopo?",
                "solucion": "A la región pequeña del antígeno a la que se une un anticuerpo o el receptor de un linfocito. Un mismo antígeno puede tener varios."
              },
              {
                "pregunta": "¿Cuántas cadenas forman un anticuerpo en Y y cuántos sitios de unión al antígeno tiene?",
                "solucion": "Cuatro cadenas, dos pesadas y dos ligeras; tiene dos sitios de unión idénticos."
              },
              {
                "pregunta": "¿Qué región del anticuerpo determina a qué epítopo se une?",
                "solucion": "La región variable, situada en la punta de cada brazo de la Y."
              },
              {
                "pregunta": "Nombra tres efectos que puede tener un anticuerpo al unirse a un microbio.",
                "solucion": "Neutralizarlo, impidiendo que se fije a las células; opsonizarlo, es decir, señalarlo para los fagocitos; y aglutinarlo, uniendo varios microbios en grumos."
              },
              {
                "pregunta": "¿Dónde maduran los linfocitos B y dónde los linfocitos T?",
                "solucion": "Los linfocitos B, en la médula ósea; los linfocitos T, en el timo."
              },
              {
                "pregunta": "¿Qué es una célula plasmática?",
                "solucion": "Una célula derivada de un linfocito B activado que fabrica y secreta grandes cantidades de anticuerpo."
              },
              {
                "pregunta": "¿Qué hace un linfocito T citotóxico al reconocer una célula infectada y con qué moléculas?",
                "solucion": "Provoca su apoptosis: libera perforina, que abre poros, y granzimas, que entran y desencadenan la muerte ordenada de la célula."
              },
              {
                "pregunta": "¿Cuál es la función de un linfocito T colaborador?",
                "solucion": "Coordinar la respuesta: libera citocinas que activan a los linfocitos T citotóxicos y ayudan a los linfocitos B a convertirse en células plasmáticas."
              },
              {
                "pregunta": "En una primera respuesta, ¿qué clase de anticuerpo aparece antes y cuál es la más abundante en la sangre?",
                "solucion": "Aparece antes la inmunoglobulina M; la más abundante en la sangre es la inmunoglobulina G."
              }
            ],
            "Problemas con enunciado": [
              {
                "pregunta": "Dos anticuerpos de distinta región variable se unen a la vez a la misma proteína de la espícula de un virus sin estorbarse. ¿Cómo es posible?",
                "solucion": "Cada uno se une a un epítopo distinto de la misma proteína. Un antígeno puede tener varios epítopos."
              },
              {
                "pregunta": "En una persona ficticia los linfocitos T colaboradores no funcionan. Sus linfocitos B son normales, pero casi no produce anticuerpos frente a un virus nuevo. Explica la relación.",
                "solucion": "Para multiplicarse y convertirse en células plasmáticas, los linfocitos B necesitan las citocinas de los linfocitos T colaboradores. Sin esa ayuda el reconocimiento ocurre, pero la fabricación de anticuerpo apenas arranca."
              },
              {
                "pregunta": "A una persona ficticia se le hace un análisis de sangre cuatro días después de su primer contacto con un virus y no se detectan anticuerpos contra él. ¿Significa eso que su inmunidad adaptativa no ha respondido?",
                "solucion": "No. En una primera respuesta hay un periodo de latencia de unos 10 días en el que los linfocitos se están seleccionando y multiplicando y todavía no se detecta anticuerpo en la sangre."
              },
              {
                "pregunta": "Una inmunoglobulina M circula como un conjunto de cinco unidades en forma de Y unidas entre sí y tiene una masa de unos 900 000 daltons. ¿Cuántos sitios de unión al antígeno tiene en total? Señala el dato que no necesitas.",
                "solucion": "Cada unidad en Y tiene 2 sitios; 5 × 2 = 10 sitios de unión. La masa en daltons no hace falta."
              },
              {
                "pregunta": "Te dicen solo esto: «Un linfocito se encuentra con una célula infectada por un virus». ¿Puedes asegurar que la destruirá? Indica qué información falta.",
                "solucion": "No. Falta saber qué tipo de linfocito es (solo el T citotóxico mata células infectadas) y si su receptor encaja con el fragmento de virus que esa célula muestra en su superficie."
              },
              {
                "pregunta": "Con el paso de los años, la proteína de superficie de un virus que circula entre la población cambia de forma natural justo en el epítopo al que se unían los anticuerpos de una persona. ¿Qué consecuencia tiene para esos anticuerpos?",
                "solucion": "Dejan de encajar bien o del todo, porque la unión depende de la forma del epítopo. La persona necesita una respuesta nueva frente al epítopo cambiado."
              },
              {
                "pregunta": "Asigna cada tarea a quien la realiza (anticuerpo, linfocito T citotóxico o linfocito T colaborador): bloquear una toxina que circula por la sangre; eliminar una célula del hígado infectada por un virus; enviar las señales que permiten a un linfocito B convertirse en célula plasmática.",
                "solucion": "Bloquear la toxina: anticuerpo. Eliminar la célula infectada: linfocito T citotóxico. Enviar las señales: linfocito T colaborador."
              },
              {
                "pregunta": "Un anticuerpo se une a la espícula de un virión exactamente en la zona con la que esta encajaría en el receptor de la célula. Explica, enlazando con la primera lección, por qué ese virión ya no puede infectar.",
                "solucion": "La infección empieza por la unión de la proteína de superficie al receptor. Con esa zona tapada por el anticuerpo no hay unión, y sin unión no hay entrada: el virión queda neutralizado."
              },
              {
                "pregunta": "Un macrófago engulle con mucha más eficacia una bacteria recubierta de anticuerpos que una sin recubrir. ¿Cómo se llama este efecto y qué parte del anticuerpo queda hacia fuera para que el macrófago se agarre?",
                "solucion": "Opsonización. Los brazos del anticuerpo se unen a la bacteria y el tronco de la Y, la región constante, queda hacia fuera y sirve de asidero al fagocito."
              },
              {
                "pregunta": "Entre los millones de linfocitos B distintos de una persona, solo unos pocos tienen un receptor que encaja con un antígeno recién llegado. ¿Qué proceso permite pasar de esos pocos a una cantidad útil de anticuerpo?",
                "solucion": "La proliferación clonal: los linfocitos B que encajan se multiplican en muchas células idénticas, y la mayoría se convierten en células plasmáticas que secretan ese anticuerpo."
              }
            ]
          }
        },
        {
          "id": "memoria",
          "title": "Memoria inmunitaria y vacunación",
          "summary": "Explicar por qué un segundo encuentro con un antígeno produce una respuesta más rápida y más intensa, cómo aprovecha eso una vacuna y qué significan inmunidad pasiva e inmunidad colectiva.",
          "icon": "layers",
          "steps": [
            {
              "type": "explain",
              "title": "Observa y predice",
              "body": "En un pueblo ficticio hay un brote de una enfermedad causada por un virus. Ana la pasó hace diez años. Su vecino Bruno nunca ha estado expuesto a ese virus ni vacunado contra él. Los dos se exponen el mismo día: Bruno pasa dos semanas enfermo y Ana no llega a notar nada.\n\nDiez años después, la cantidad de anticuerpos de Ana contra ese virus es mucho menor que justo después de su enfermedad. ¿Qué conserva entonces su organismo que no tiene el de Bruno?",
              "notebook": {
                "model": "Conserva células de memoria: linfocitos B y T que quedaron de la primera respuesta, viven mucho tiempo y ya son específicos para ese virus. Al reaparecer el antígeno no hay que buscar los linfocitos adecuados desde cero: las células de memoria se multiplican enseguida y la respuesta llega en pocos días, con más anticuerpo y de mejor ajuste, a menudo antes de que aparezcan síntomas. Bruno parte de cero y debe esperar a su primera respuesta, que tarda mucho más.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "Explora el esquema",
              "body": "Selecciona una parte del esquema para ver qué representa.",
              "widget": {
                "kind": "laminaBiomedica",
                "modelo": "adaptativa",
                "inicio": 2
              }
            },
            {
              "type": "explain",
              "title": "Palabras de esta lección",
              "body": "**respuesta primaria**. Respuesta adaptativa al primer contacto con un antígeno: lenta y de intensidad moderada.\n\n**respuesta secundaria**. Respuesta a un contacto posterior con el mismo antígeno: más rápida, más intensa y más duradera.\n\n**célula de memoria**. Linfocito B o T de vida larga que queda tras una respuesta y reconoce el mismo antígeno si vuelve a aparecer.\n\n**vacuna**. Preparado que presenta al sistema inmunitario un antígeno, o las instrucciones para que las propias células lo fabriquen, sin causar la enfermedad, de modo que se forme memoria.\n\n**inmunidad activa**. Protección que resulta de la respuesta del propio sistema inmunitario, tras una infección o tras una vacuna. Tarda en establecerse y dura mucho.\n\n**inmunidad pasiva**. Protección debida a anticuerpos fabricados por otro organismo, como los que la madre pasa al feto. Es inmediata y temporal.\n\n**dosis de refuerzo**. Dosis adicional de una vacuna que provoca una nueva respuesta para reforzar o prolongar la protección.\n\n**ácido ribonucleico mensajero**. Molécula de ARN que lleva las instrucciones para fabricar una proteína desde el material genético hasta los ribosomas.\n\n**toxoide**. Toxina bacteriana inactivada que ya no daña pero conserva los epítopos que el sistema inmunitario reconoce.\n\n**inmunidad colectiva**. Protección indirecta de las personas no inmunes cuando una proporción suficiente de la población es inmune y el microbio encuentra pocas personas a las que pasar.\n\n**umbral de inmunidad colectiva**. Proporción de población inmune a partir de la cual se obtiene esa protección indirecta; es distinta para cada enfermedad."
            },
            {
              "type": "explain",
              "title": "La segunda vez es distinta",
              "body": "En la lección anterior vimos que la primera respuesta adaptativa a un antígeno, la respuesta primaria, tarda: unos 10 días hasta que se detecta anticuerpo en la sangre. Si el mismo antígeno vuelve meses o años después, ocurre algo diferente, la respuesta secundaria. Según el manual consultado, la espera se acorta a unos pocos días, se produce mucho más anticuerpo, casi todo inmunoglobulina G, ese anticuerpo se une mejor al antígeno y su nivel se mantiene alto durante más tiempo. Comprobación: di tres diferencias entre la respuesta secundaria y la primaria (empieza antes, es más intensa y dura más)."
            },
            {
              "type": "explain",
              "title": "Lo que queda entre una y otra: células de memoria",
              "body": "¿Qué explica esa diferencia? Durante la respuesta primaria, no todos los linfocitos que se multiplican se gastan en combatir la infección. Una parte queda como células de memoria: linfocitos B y T de vida larga, ya específicos para ese antígeno y más numerosos que los que había al principio. Los anticuerpos de la primera respuesta van disminuyendo con el tiempo, pero las células de memoria persisten. Cuando el antígeno reaparece, se activan y se multiplican enseguida. Por eso Ana no enfermó: su respuesta secundaria fue más rápida que la multiplicación del virus. Comprobación: ¿la memoria inmunitaria consiste en anticuerpos guardados durante años? No principalmente: consiste en células capaces de volver a fabricarlos pronto."
            },
            {
              "type": "explain",
              "title": "La vacuna: un primer contacto sin la enfermedad",
              "body": "Si la memoria se forma en el primer contacto con el antígeno, la idea de la vacuna es provocar ese primer contacto sin el riesgo de pasar la enfermedad. Una vacuna presenta al sistema inmunitario un antígeno del microbio. El organismo responde como en una respuesta primaria y forma células de memoria; si más adelante llega el microbio verdadero, la respuesta será ya secundaria. Como es el propio organismo el que responde, se habla de inmunidad activa. De ahí salen dos consecuencias prácticas que recogen las autoridades sanitarias: la protección no es inmediata, porque tarda semanas en desarrollarse, y muchas vacunas necesitan varias dosis separadas en el tiempo, porque cada dosis vuelve a estimular la respuesta y refuerza la memoria. El número de dosis y las edades los fijan los calendarios oficiales de cada país. Comprobación: ¿qué tipo de respuesta, primaria o secundaria, busca provocar una segunda dosis? Secundaria."
            },
            {
              "type": "explain",
              "title": "Distintas vacunas, un mismo principio",
              "body": "Todas las vacunas enseñan un antígeno; cambia qué se enseña. Una vacuna atenuada contiene el microbio entero, vivo pero debilitado, que no causa la enfermedad en personas sanas: la respuesta es amplia y duradera, pero no es adecuada para algunas personas con el sistema inmunitario debilitado. Una vacuna inactivada contiene el microbio entero incapaz de multiplicarse: es más estable, pero la respuesta es más débil y suele requerir refuerzos. Una vacuna de subunidades contiene solo algunas moléculas del microbio, sus antígenos clave. Una vacuna de toxoide contiene una toxina bacteriana inactivada y prepara anticuerpos contra la toxina. Una vacuna de ácido ribonucleico mensajero (ARN mensajero) no lleva el antígeno, sino instrucciones para que las propias células fabriquen durante un tiempo una proteína del microbio; ese ARN mensajero no entra en el núcleo de la célula, no altera el ácido desoxirribonucleico (ADN), que es el material genético de la persona, y la célula lo degrada pronto. Tras cualquier vacuna pueden aparecer efectos leves y pasajeros, como dolor en el brazo o unas décimas de fiebre; los graves son raros, y la seguridad de las vacunas se vigila de forma continua. Comprobación: ¿cuál de estos tipos no contiene ninguna parte del microbio ya fabricada? La de ARN mensajero."
            },
            {
              "type": "explain",
              "title": "Protección prestada y protección compartida",
              "body": "Quedan dos ideas que suelen confundirse con la vacunación. La primera es la inmunidad pasiva: recibir anticuerpos ya hechos por otro organismo. El ejemplo natural son los anticuerpos que la madre pasa al feto a través de la placenta y al lactante con la leche. Protegen de inmediato, pero el bebé no ha fabricado nada ni tiene memoria, y esos anticuerpos desaparecen en unos meses. La segunda es la inmunidad colectiva: cuando una proporción suficiente de la población es inmune, el microbio encuentra pocas personas a las que pasar y quedan protegidas de forma indirecta quienes no pueden vacunarse, como algunas personas con el sistema inmunitario debilitado. Esa proporción, el umbral, depende de la enfermedad: según la Organización Mundial de la Salud, alrededor del 95 % para el sarampión y del 80 % para la poliomielitis. La misma organización defiende alcanzarla mediante la vacunación y no dejando que la enfermedad se extienda. Un dato de historia: en 1796 el médico inglés Edward Jenner comprobó que el contacto con la viruela de las vacas protegía de la viruela humana; de «vaca» viene la palabra vacuna. Comprobación: los anticuerpos maternos de un recién nacido, ¿son inmunidad activa o pasiva? Pasiva."
            },
            {
              "type": "explain",
              "title": "¿Cómo corregirías esta idea?",
              "body": "Creer que la protección de una vacuna es inmediata.",
              "notebook": {
                "model": "La vacuna no actúa por sí misma: pone en marcha una respuesta primaria, que necesita tiempo para seleccionar y multiplicar linfocitos. Las autoridades sanitarias hablan de semanas hasta que la protección se desarrolla.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "¿Cómo corregirías esta idea?",
              "body": "Pensar que una vacuna de ácido ribonucleico mensajero modifica el ADN de quien la recibe.",
              "notebook": {
                "model": "El ARN mensajero de la vacuna se queda fuera del núcleo, que es donde está el ADN, no lo altera, y la célula lo degrada pronto. Solo sirve de instrucción temporal para fabricar una proteína que el sistema inmunitario aprenderá a reconocer.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "¿Cómo corregirías esta idea?",
              "body": "Suponer que si casi todos están vacunados, vacunarse uno mismo ya no aporta nada.",
              "notebook": {
                "model": "La inmunidad colectiva solo existe mientras la proporción de personas inmunes se mantenga por encima del umbral, y este puede ser muy alto: alrededor del 95 % para el sarampión. Cada persona que cuenta con la protección ajena la reduce para quienes de verdad no pueden vacunarse.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Un municipio ficticio tiene 2000 habitantes. Para el sarampión, la Organización Mundial de la Salud sitúa el umbral de inmunidad colectiva en torno al 95 %. Suponiendo, para simplificar, que toda persona vacunada queda inmune y que nadie ha pasado la enfermedad: a) ¿cuántas personas inmunes hacen falta como mínimo?; b) si 60 personas no pueden vacunarse por motivos médicos y todas las demás se vacunan, ¿se alcanza el umbral?; c) ¿y si, además de esas 60, otras 100 personas deciden no vacunarse?",
              "notebook": {
                "model": "Paso 1: traduce el porcentaje a personas. El 95 % de 2000 es 0,95 × 2000 = 1900 personas inmunes como mínimo. Paso 2, apartado b: vacunados = 2000 − 60 = 1940. Como 1940 es mayor que 1900, se alcanza el umbral, con un margen de 40 personas; las 60 que no pueden vacunarse quedan protegidas de forma indirecta. Paso 3, apartado c: vacunados = 2000 − 60 − 100 = 1840. Como 1840 es menor que 1900, no se alcanza; faltan 60 personas. Paso 4: revisa la suposición. Ninguna vacuna protege al 100 % de los vacunados, así que en la realidad el margen es menor de lo calculado. Conclusión: con un umbral tan alto, la protección de quienes no pueden vacunarse depende de que casi todos los que sí pueden lo hagan.",
                "criteria": "Compara las razones de tu respuesta con las del ejemplo."
              }
            },
            {
              "type": "mcq",
              "title": "Ponlo a prueba",
              "prompt": "¿Por qué una vacuna protege frente a una infección futura?",
              "choices": [
                {
                  "t": "Porque provoca una respuesta primaria frente a un antígeno sin causar la enfermedad y deja células de memoria que responderán antes y con más fuerza.",
                  "ok": true
                },
                {
                  "t": "Porque deja en la sangre anticuerpos fabricados por otra persona, que duran toda la vida.",
                  "why": "Eso mezcla dos cosas. Recibir anticuerpos ajenos es inmunidad pasiva: protege de inmediato pero se pierde en semanas o meses. La vacuna produce inmunidad activa: el propio organismo fabrica los anticuerpos y la memoria."
                },
                {
                  "t": "Porque refuerza la piel y las mucosas para que el virus no pueda entrar.",
                  "why": "La vacuna no modifica las barreras de la inmunidad innata. Actúa sobre los linfocitos, que responden cuando el microbio ya ha entrado en el organismo."
                }
              ],
              "explain": "La vacuna adelanta el primer contacto con el antígeno. Lo que deja no es una barrera ni una reserva permanente de anticuerpos, sino células de memoria que convierten el encuentro con el microbio real en una respuesta secundaria."
            }
          ],
          "recap": [
            "La respuesta secundaria a un antígeno empieza en pocos días, produce más anticuerpo (sobre todo inmunoglobulina G) y dura más que la primaria.",
            "La diferencia se debe a las células de memoria, linfocitos B y T de vida larga que quedan tras la primera respuesta.",
            "Una vacuna provoca una respuesta primaria frente a un antígeno sin causar la enfermedad; produce inmunidad activa, que tarda semanas y puede requerir varias dosis.",
            "Las vacunas difieren en lo que muestran: microbio atenuado, microbio inactivado, subunidades, toxoide o instrucciones de ARN mensajero.",
            "La inmunidad pasiva son anticuerpos recibidos de otro organismo: inmediata, temporal y sin memoria propia.",
            "La inmunidad colectiva protege de forma indirecta a quienes no pueden vacunarse cuando se supera un umbral que depende de la enfermedad."
          ],
          "practica": {
            "Ejercicios formales": [
              {
                "pregunta": "En una respuesta primaria, ¿cuánto tiempo aproximado pasa hasta que se detecta anticuerpo en la sangre, según el manual consultado?",
                "solucion": "Unos 10 días."
              },
              {
                "pregunta": "Indica tres diferencias de la respuesta secundaria respecto de la primaria.",
                "solucion": "Empieza antes (en pocos días), produce más anticuerpo, sobre todo inmunoglobulina G y de mejor unión, y el nivel de anticuerpo se mantiene alto más tiempo."
              },
              {
                "pregunta": "¿Qué es una célula de memoria?",
                "solucion": "Un linfocito B o T de vida larga, específico para un antígeno ya encontrado, que se activa y se multiplica con rapidez si ese antígeno reaparece."
              },
              {
                "pregunta": "En términos generales, ¿qué le presenta una vacuna al sistema inmunitario?",
                "solucion": "Un antígeno del microbio, o las instrucciones para que las propias células lo fabriquen, sin causar la enfermedad."
              },
              {
                "pregunta": "¿En qué se diferencian la inmunidad activa y la pasiva?",
                "solucion": "En la activa responde el propio sistema inmunitario: tarda en establecerse, dura mucho y deja memoria. En la pasiva se reciben anticuerpos hechos por otro organismo: protege de inmediato, pero se pierde en semanas o meses."
              },
              {
                "pregunta": "Da un ejemplo natural de inmunidad pasiva.",
                "solucion": "Los anticuerpos que la madre transmite al feto a través de la placenta, o al lactante con la leche materna."
              },
              {
                "pregunta": "¿Cuál es el principio de una vacuna de ácido ribonucleico mensajero?",
                "solucion": "Aporta instrucciones para que las células de la persona fabriquen temporalmente una proteína del microbio; el sistema inmunitario la reconoce como antígeno y forma anticuerpos y memoria."
              },
              {
                "pregunta": "¿Qué es la inmunidad colectiva?",
                "solucion": "La protección indirecta de las personas no inmunes que se produce cuando una proporción suficiente de la población es inmune y el microbio apenas encuentra a quién pasar."
              },
              {
                "pregunta": "Según la Organización Mundial de la Salud, ¿qué umbral aproximado de inmunidad colectiva tienen el sarampión y la poliomielitis?",
                "solucion": "Alrededor del 95 % para el sarampión y del 80 % para la poliomielitis."
              },
              {
                "pregunta": "¿Por qué muchas vacunas se administran en varias dosis separadas en el tiempo?",
                "solucion": "Porque una sola dosis puede dar una protección parcial; cada dosis posterior vuelve a estimular la respuesta y permite que se formen anticuerpos duraderos y células de memoria."
              }
            ],
            "Problemas con enunciado": [
              {
                "pregunta": "Un colegio ficticio tiene 400 alumnos. Para cierta enfermedad el umbral de inmunidad colectiva es del 95 % y hay 372 alumnos inmunes. ¿Cuántos alumnos inmunes faltan para alcanzarlo?",
                "solucion": "El 95 % de 400 es 380. Faltan 380 − 372 = 8 alumnos."
              },
              {
                "pregunta": "Nora, personaje ficticio, recibió ayer la primera dosis de una vacuna y hoy cree que ya está protegida frente a ese virus. ¿Qué le explicarías sobre los tiempos de la respuesta?",
                "solucion": "Que la vacuna inicia una respuesta primaria, y esta necesita tiempo: la protección tarda semanas en desarrollarse. Al día siguiente todavía no hay anticuerpos ni memoria suficientes."
              },
              {
                "pregunta": "En la sangre de un bebé de dos meses se encuentran anticuerpos contra un virus con el que nunca ha tenido contacto y contra el que no ha sido vacunado. ¿De dónde proceden y qué pasará con ellos?",
                "solucion": "Proceden de la madre, que se los transmitió a través de la placenta: es inmunidad pasiva. El bebé no los fabrica ni tiene memoria frente a ese virus, y desaparecerán en los meses siguientes."
              },
              {
                "pregunta": "En una conversación alguien afirma: «La vacuna de ARN mensajero te cambia el ADN». Corrige la afirmación con dos hechos.",
                "solucion": "Uno: el ARN mensajero de la vacuna no entra en el núcleo de la célula, donde está el ADN, y no lo altera. Dos: la célula lo degrada pronto, después de usarlo como instrucción para fabricar una proteína del microbio."
              },
              {
                "pregunta": "Una mujer de 34 años recibe la segunda dosis de una vacuna en el brazo izquierdo, seis meses después de la primera. Sus anticuerpos suben en cuatro días, cuando tras la primera dosis tardaron dos semanas. Explica la diferencia e indica qué datos del enunciado no intervienen.",
                "solucion": "Tras la primera dosis quedaron células de memoria; la segunda dosis desencadena una respuesta secundaria, que es más rápida e intensa. La edad y el brazo no intervienen en la explicación."
              },
              {
                "pregunta": "Un titular dice: «El 85 % de la ciudad está vacunado: ya hay inmunidad colectiva». ¿Se puede aceptar la conclusión con ese único dato? Indica qué falta.",
                "solucion": "No. Falta saber de qué enfermedad se trata, porque el umbral cambia: un 85 % superaría el de la poliomielitis (alrededor del 80 %) pero no el del sarampión (alrededor del 95 %). También faltaría saber qué proporción de vacunados queda realmente inmune."
              },
              {
                "pregunta": "Leo, un niño ficticio, tiene el sistema inmunitario debilitado por una enfermedad y su equipo médico ha decidido que no puede recibir cierta vacuna. ¿Cómo le protege que sus compañeros de clase sí estén vacunados?",
                "solucion": "Si casi todos a su alrededor son inmunes, el virus apenas encuentra personas a las que pasar y es mucho menos probable que llegue hasta Leo. Es la protección indirecta de la inmunidad colectiva."
              },
              {
                "pregunta": "Alguien propone: «Para lograr inmunidad colectiva es mejor dejar que todo el mundo pase la enfermedad». ¿Cuál es la posición de la Organización Mundial de la Salud y qué razón biológica la apoya?",
                "solucion": "La organización defiende alcanzar la inmunidad colectiva mediante la vacunación y no mediante la exposición a la enfermedad. La razón: la vacuna genera memoria sin que la persona sufra la enfermedad y sus riesgos, mientras que la infección obliga a pasarla."
              },
              {
                "pregunta": "Al día siguiente de vacunarse, Pablo, personaje ficticio, tiene el brazo dolorido y unas décimas de fiebre, y piensa que la vacuna le ha contagiado la enfermedad. ¿Qué explicación general dan las autoridades sanitarias para esos síntomas?",
                "solucion": "Que son efectos leves y frecuentes que desaparecen en pocos días y que la respuesta inmunitaria puede acompañarse de cansancio o malestar pasajero. No equivalen a pasar la enfermedad. Si los síntomas preocupan, se consulta a un profesional sanitario."
              },
              {
                "pregunta": "Compara por su principio una vacuna atenuada y una inactivada: ¿cuál suele dar una respuesta más duradera, cuál suele necesitar dosis de refuerzo y cuál no es adecuada para algunas personas con el sistema inmunitario debilitado?",
                "solucion": "La atenuada, que contiene el microbio vivo debilitado, suele dar una respuesta más amplia y duradera, pero no es adecuada para algunas personas con el sistema inmunitario debilitado. La inactivada, cuyo microbio no puede multiplicarse, da una respuesta más débil y suele necesitar refuerzos."
              }
            ]
          }
        }
      ]
    }
  ],
  "examen": [
    {
      "pregunta": "Un periódico titula: «Descubren un microbio que resiste a todos los antibióticos conocidos: es un nuevo virus». Explica qué tiene de engañoso el titular.",
      "solucion": "Presenta como hallazgo algo que vale para todos los virus. Los antibióticos actúan sobre bacterias, que son células con maquinaria propia; un virus no tiene ribosomas ni metabolismo sobre los que puedan actuar. No es que este virus haya adquirido una resistencia: ningún virus es sensible a los antibióticos.",
      "leccion": "virion",
      "variante": "Aplicación razonada"
    },
    {
      "pregunta": "En el agua de un lago se describe una partícula de 700 nanómetros, tan grande como algunas bacterias. El informe añade que no tiene ribosomas y que solo aumenta de número dentro de amebas, nunca por sí sola. ¿Es una célula o un virus? Indica qué datos deciden la cuestión y cuál podría despistar.",
      "solucion": "Es un virus. Deciden la falta de ribosomas y que solo se multiplica dentro de una célula. El tamaño despista: es grande para un virión, pero el tamaño no define a un virus; lo define carecer de maquinaria propia.",
      "leccion": "virion",
      "variante": "Aplicación razonada"
    },
    {
      "pregunta": "Una persona llega a una isla remota y entra en contacto con una bacteria que no existe en ningún otro lugar. Durante las primeras horas, ¿puede su organismo hacer algo contra ella? Indica qué reconocería y con qué.",
      "solucion": "Sí. Aunque la bacteria sea nueva para esa persona, comparte con otras bacterias estructuras como el peptidoglucano o la flagelina. Los receptores de reconocimiento de patrones de los macrófagos las detectan y se ponen en marcha la fagocitosis y la inflamación. No hace falta un encuentro previo.",
      "leccion": "innata",
      "variante": "Aplicación razonada"
    },
    {
      "pregunta": "Imagina una sustancia que impidiera por completo que los vasos sanguíneos próximos a una herida se dilataran y se hicieran más permeables. Predice una consecuencia sobre el aspecto de la herida y otra sobre la defensa frente a los microbios que hayan entrado.",
      "solucion": "Aspecto: habría menos enrojecimiento, calor e hinchazón, porque esos signos se deben a la llegada de más sangre y a la salida de líquido. Defensa: llegarían menos neutrófilos y otras defensas desde la sangre al tejido, de modo que los microbios se contendrían peor. Los signos molestos forman parte de la respuesta útil.",
      "leccion": "innata",
      "variante": "Aplicación razonada"
    },
    {
      "pregunta": "En un caso ficticio, la sangre de un paciente contiene abundantes anticuerpos contra cierto virus y, sin embargo, células de su hígado infectadas por ese virus siguen fabricando viriones semana tras semana. ¿Qué parte de la respuesta puede estar fallando? Razona por qué los anticuerpos no resuelven la situación.",
      "solucion": "Puede estar fallando la eliminación de las células infectadas, tarea de los linfocitos T citotóxicos (o la ayuda que estos reciben de los linfocitos T colaboradores). Los anticuerpos se unen a los viriones cuando salen, pero no entran en las células, de modo que no detienen la fabricación en su interior.",
      "leccion": "linfocitos",
      "variante": "Aplicación razonada"
    },
    {
      "pregunta": "Dos virus de especies distintas tienen, por coincidencia, una región casi idéntica en una de sus proteínas de superficie. Una persona se recupera de la infección por el primero. ¿Qué cabe esperar de sus anticuerpos dirigidos a esa región si se encuentra con el segundo? ¿Y de los dirigidos a otras regiones?",
      "solucion": "Los anticuerpos dirigidos a la región compartida podrán unirse también al segundo virus, porque reconocen la forma de esa región y no la identidad del virus. Los dirigidos a regiones que el segundo virus no comparte no se unirán. La protección cruzada será, como mucho, parcial.",
      "leccion": "linfocitos",
      "variante": "Aplicación razonada"
    },
    {
      "pregunta": "Se describe con palabras una gráfica de anticuerpo en la sangre de un voluntario ficticio. Tras una primera inyección de un antígeno inofensivo, no se detecta anticuerpo hasta el día 10 y el máximo, modesto, llega a las tres semanas. Tras una segunda inyección idéntica ocho meses después, el anticuerpo sube al tercer día y alcanza un nivel diez veces mayor. Explica las dos diferencias.",
      "solucion": "La primera inyección produjo una respuesta lenta porque hubo que seleccionar y multiplicar los pocos linfocitos que reconocían el antígeno. De ella quedaron células de memoria, más numerosas y ya específicas. En la segunda inyección esas células se activaron enseguida: por eso la subida fue más temprana y por eso se alcanzó un nivel mucho mayor.",
      "leccion": "memoria",
      "variante": "Aplicación razonada"
    },
    {
      "pregunta": "En una residencia ficticia viven 120 personas. Para cierta enfermedad se necesita que al menos el 90 % sea inmune para que haya protección indirecta. Seis residentes no pueden vacunarse por motivos médicos y hay 105 vacunados; nadie ha pasado la enfermedad. Suponiendo que todos los vacunados quedan inmunes, ¿están protegidos indirectamente esos seis residentes? Si no, ¿puede llegar a conseguirse?",
      "solucion": "El 90 % de 120 es 108. Hay 105 inmunes, así que faltan 3 y todavía no hay protección indirecta. Sí puede conseguirse: quedan 120 − 6 − 105 = 9 personas sin vacunar que podrían hacerlo; con 3 de ellas se alcanza el mínimo. Como ninguna vacuna protege al 100 %, conviene superar ese mínimo con margen.",
      "leccion": "memoria",
      "variante": "Aplicación razonada"
    }
  ],
  "fuentes": [
    {
      "title": "NHGRI, Glosario parlante de términos genómicos y genéticos: Virus",
      "url": "https://www.genome.gov/es/genetics-glossary/Virus"
    },
    {
      "title": "NHGRI, Glosario parlante de términos genómicos y genéticos: Anticuerpo",
      "url": "https://www.genome.gov/es/genetics-glossary/Anticuerpo"
    },
    {
      "title": "NHGRI, Glosario parlante de términos genómicos y genéticos: Linfocito",
      "url": "https://www.genome.gov/es/genetics-glossary/Linfocito"
    },
    {
      "title": "OpenStax, Microbiology, 6.1 Viruses",
      "url": "https://openstax.org/books/microbiology/pages/6-1-viruses"
    },
    {
      "title": "OpenStax, Microbiology, 6.2 The Viral Life Cycle",
      "url": "https://openstax.org/books/microbiology/pages/6-2-the-viral-life-cycle"
    },
    {
      "title": "OpenStax, Biology 2e, 21.1 Viral Evolution, Morphology, and Classification",
      "url": "https://openstax.org/books/biology-2e/pages/21-1-viral-evolution-morphology-and-classification"
    },
    {
      "title": "OpenStax, Microbiology, 17.1 Physical Defenses",
      "url": "https://openstax.org/books/microbiology/pages/17-1-physical-defenses"
    },
    {
      "title": "OpenStax, Microbiology, 17.2 Chemical Defenses",
      "url": "https://openstax.org/books/microbiology/pages/17-2-chemical-defenses"
    },
    {
      "title": "OpenStax, Microbiology, 17.3 Cellular Defenses",
      "url": "https://openstax.org/books/microbiology/pages/17-3-cellular-defenses"
    },
    {
      "title": "OpenStax, Microbiology, 17.4 Pathogen Recognition and Phagocytosis",
      "url": "https://openstax.org/books/microbiology/pages/17-4-pathogen-recognition-and-phagocytosis"
    },
    {
      "title": "OpenStax, Microbiology, 17.5 Inflammation and Fever",
      "url": "https://openstax.org/books/microbiology/pages/17-5-inflammation-and-fever"
    },
    {
      "title": "OpenStax, Anatomy and Physiology 2e, 21.2 Barrier Defenses and the Innate Immune Response",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-2-barrier-defenses-and-the-innate-immune-response"
    },
    {
      "title": "OpenStax, Microbiology, 18.1 Overview of Specific Adaptive Immunity",
      "url": "https://openstax.org/books/microbiology/pages/18-1-overview-of-specific-adaptive-immunity"
    },
    {
      "title": "OpenStax, Microbiology, 18.2 Major Histocompatibility Complexes and Antigen-Presenting Cells",
      "url": "https://openstax.org/books/microbiology/pages/18-2-major-histocompatibility-complexes-and-antigen-presenting-cells"
    },
    {
      "title": "OpenStax, Microbiology, 18.3 T Lymphocytes and Cellular Immunity",
      "url": "https://openstax.org/books/microbiology/pages/18-3-t-lymphocytes-and-cellular-immunity"
    },
    {
      "title": "OpenStax, Microbiology, 18.4 B Lymphocytes and Humoral Immunity",
      "url": "https://openstax.org/books/microbiology/pages/18-4-b-lymphocytes-and-humoral-immunity"
    },
    {
      "title": "OpenStax, Microbiology, 18.5 Vaccines",
      "url": "https://openstax.org/books/microbiology/pages/18-5-vaccines"
    },
    {
      "title": "OpenStax, Anatomy and Physiology 2e, 21.3 The Adaptive Immune Response: T lymphocytes and Their Functional Types",
      "url": "https://openstax.org/books/anatomy-and-physiology-2e/pages/21-3-the-adaptive-immune-response-t-lymphocytes-and-their-functional-types"
    },
    {
      "title": "MedlinePlus en español, Enciclopedia médica: Respuesta inmunitaria",
      "url": "https://medlineplus.gov/spanish/ency/article/000821.htm"
    },
    {
      "title": "MedlinePlus Genetics, What are mRNA vaccines and how do they work?",
      "url": "https://medlineplus.gov/genetics/understanding/therapy/mrnavaccines/"
    },
    {
      "title": "CDC, Explaining How Vaccines Work",
      "url": "https://www.cdc.gov/vaccines/basics/explaining-how-vaccines-work.html"
    },
    {
      "title": "CDC, Possible Side Effects from Vaccines",
      "url": "https://www.cdc.gov/vaccines/basics/possible-side-effects.html"
    },
    {
      "title": "CDC, Healthy Habits: Antibiotic Do's and Don'ts",
      "url": "https://www.cdc.gov/antibiotic-use/about/index.html"
    },
    {
      "title": "OMS, ¿Cómo actúan las vacunas?",
      "url": "https://www.who.int/es/news-room/feature-stories/detail/how-do-vaccines-work"
    },
    {
      "title": "OMS, Vacunas e inmunización: ¿qué es la vacunación?",
      "url": "https://www.who.int/es/news-room/questions-and-answers/item/vaccines-and-immunization-what-is-vaccination"
    },
    {
      "title": "OMS, Inmunidad colectiva, confinamientos y COVID-19 (página de 2020 conservada como referencia)",
      "url": "https://www.who.int/es/news-room/questions-and-answers/item/herd-immunity-lockdowns-and-covid-19"
    }
  ]
};
