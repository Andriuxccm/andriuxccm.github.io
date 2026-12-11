export default {
  "id": "equilibrio-viga",
  "title": "Equilibrio de una viga simplemente apoyada",
  "standalone": true,
  "subject": "engineering",
  "stage": "Estática",
  "level": "Intermedio",
  "cover": "forces",
  "tagline": "Desplaza una carga sobre una viga y calcula cómo se reparte su peso entre los apoyos.",
  "description": "Dibujar el diagrama de cuerpo libre de una viga apoyada en un apoyo articulado fijo y en un apoyo móvil, distinguiendo cargas y reacciones. Calcular el momento de una fuerza respecto a un punto, con su unidad y su signo, y explicar por qué depende del punto elegido.",
  "palabrasClave": [
    "viga",
    "estática",
    "reacción",
    "momento",
    "estructuras"
  ],
  "chapters": [
    {
      "title": "Estática · Fundamentos",
      "lessons": [
        {
          "id": "que-sostiene-a-la-viga-cargas-apoyos-y-diagrama-de-cuerpo-libre",
          "title": "Qué sostiene a la viga: cargas, apoyos y diagrama de cuerpo libre",
          "summary": "Distinguir las cargas de las reacciones, reconocer qué fuerza puede dar cada tipo de apoyo, dibujar el diagrama de cuerpo libre de una viga simplemente apoyada y usar que las reacciones suman lo mismo que las cargas.",
          "icon": "layers",
          "steps": [
            {
              "type": "explain",
              "title": "Observa y predice",
              "body": "Una persona de 600 N está sobre un tablón de 4 m. El peso del tablón es despreciable. Una báscula en cada extremo mide qué fuerza transmite el tablón al apoyo.\n\n| Posición de la persona | Báscula A | Báscula B |\n| --- | --- | --- |\n| Sobre A | 600 N | 0 N |\n| A 1 m de A | 450 N | 150 N |\n| Centro | 300 N | 300 N |\n\n(1) Suma las dos lecturas en cada posición: ¿qué observas? (2) ¿Qué báscula marca más: la que está más cerca de la persona o la que está más lejos? (3) Si la persona se coloca justo encima de B, ¿qué marcará cada báscula?",
              "notebook": {
                "model": "(1) La suma es siempre 600 N, el peso de la persona: 300 + 300, 450 + 150 y 600 + 0. (2) Marca más la báscula más cercana. (3) Encima de B: A marca 0 N y B marca 600 N. La suma constante se explica en esta lección; el reparto exacto (por qué 450 y 150 y no 400 y 200) necesita una idea nueva, el momento, que llega en la lección 2.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Una viga es una pieza larga que recibe fuerzas atravesadas a su longitud y las lleva hasta sus apoyos.",
              "body": "Un tablón entre dos caballetes, la balda de una estantería o el tablero de una pasarela son vigas: piezas mucho más largas que anchas, colocadas en horizontal, que sostienen cosas situadas entre sus apoyos. La distancia entre los dos apoyos se llama luz y se escribe L. En este curso la viga se trata como un sólido rígido: se supone que no se deforma de manera apreciable.\n\n**viga**. Pieza alargada que soporta fuerzas perpendiculares a su longitud y las transmite a sus apoyos.\n\n**luz (L)**. Distancia entre los dos apoyos de la viga. Se mide en metros (m).\n\n**sólido rígido**. Modelo de un cuerpo que no cambia de forma ni de tamaño cuando recibe fuerzas.\n\nSeñala en cualquier figura los dos apoyos y mide la distancia entre ellos: esa es la luz, aunque la pieza sea más larga y sobresalga por algún lado."
            },
            {
              "type": "explain",
              "title": "Las cargas son las fuerzas que la viga tiene que sostener; se miden en newtons.",
              "body": "Una carga es una fuerza que actúa sobre la viga: el peso de una persona, de una caja o de la propia viga. Una carga puntual es la que se aplica en una zona tan pequeña que se puede tratar como si actuara en un punto; se escribe P. Si el dato es una masa m en kilogramos, hay que convertirla en peso: peso = m · g, con g = 9,8 m/s² (el valor que se usa en todo el curso). Así, una caja de 10 kg pesa 10 · 9,8 = 98 N.\n\n**carga**. Fuerza exterior que actúa sobre la viga y que esta debe transmitir a los apoyos.\n\n**carga puntual (P)**. Carga que se considera aplicada en un solo punto. Unidad: newton (N).\n\n**peso**. Fuerza con que la Tierra atrae a un cuerpo; vale la masa por g y se mide en newtons.\n\nComprueba la unidad: una carga debe quedar en newtons. Si en un cálculo de fuerzas aparecen kilogramos, falta multiplicar por 9,8 m/s²."
            },
            {
              "type": "explain",
              "title": "Los apoyos responden con reacciones: fuerzas que el apoyo hace sobre la viga.",
              "body": "La viga empuja hacia abajo sobre cada apoyo y cada apoyo empuja hacia arriba sobre la viga con una fuerza del mismo valor. A la fuerza que el apoyo hace sobre la viga se le llama reacción. En las básculas de la observación, la lectura de cada báscula es el valor de la reacción en ese apoyo. Las reacciones de los apoyos A y B se escriben R_A y R_B. No se conocen de antemano: son las incógnitas del problema y se ajustan solas al valor necesario para que la viga no se mueva.\n\n**apoyo**. Elemento que sostiene la viga e impide alguno de sus movimientos.\n\n**reacción (R_A, R_B)**. Fuerza que un apoyo ejerce sobre la viga. Unidad: newton (N).\n\nPregunta siempre «¿quién hace la fuerza y sobre quién?». Reacción: el apoyo sobre la viga. Si la frase es «la viga sobre el apoyo», estás describiendo la fuerza opuesta, que no se dibuja sobre la viga."
            },
            {
              "type": "explain",
              "title": "Cada tipo de apoyo solo puede dar ciertas reacciones: el móvil, una; el articulado fijo, dos.",
              "body": "Un apoyo móvil (de rodillo) deja que la viga se deslice a lo largo y gire, y solo impide que atraviese la superficie en la que descansa: su reacción es una única fuerza perpendicular a esa superficie, vertical si el suelo es horizontal. Un apoyo articulado fijo impide que la viga se desplace en cualquier dirección, pero la deja girar: su reacción puede tener una parte vertical y otra horizontal, y no da momento. Una viga simplemente apoyada tiene un apoyo articulado fijo y un apoyo móvil. Si todas las cargas son verticales, la parte horizontal de la reacción del apoyo fijo vale cero y quedan dos incógnitas: R_A y R_B, ambas verticales.\n\n**apoyo móvil (de rodillo)**. Apoyo que solo da una reacción, perpendicular a la superficie sobre la que rueda.\n\n**apoyo articulado fijo**. Apoyo que impide el desplazamiento en cualquier dirección y permite el giro; su reacción tiene hasta dos componentes, vertical y horizontal.\n\n**viga simplemente apoyada**. Viga sostenida por un apoyo articulado fijo y un apoyo móvil.\n\nImagina que empujas la viga de lado. Si un apoyo puede oponerse a ese empuje, es fijo; si la viga rodaría sobre él, es móvil. Cuenta las incógnitas: una en el móvil y dos en el fijo."
            },
            {
              "type": "explain",
              "title": "El diagrama de cuerpo libre muestra la viga sola con todas las fuerzas que actúan sobre ella.",
              "body": "Para analizar la viga se dibuja aislada: se quitan los apoyos y los objetos que sostiene y, en su lugar, se dibuja la fuerza que cada uno hace sobre la viga. Quedan la barra, una flecha hacia abajo por cada carga (en el punto donde actúa) y una flecha por cada reacción (en el punto de su apoyo), cada una con su símbolo o su valor, y las distancias acotadas. No se dibujan las fuerzas que la viga hace sobre otros cuerpos.\n\n**diagrama de cuerpo libre**. Dibujo de un cuerpo aislado en el que aparecen todas las fuerzas exteriores que actúan sobre él, y solo esas.\n\nRepasa el diagrama con esta lista: ¿hay una flecha por cada objeto que toca la viga y otra por su peso si no es despreciable?, ¿cada flecha tiene nombre o valor?, ¿están acotadas las distancias?, ¿ha desaparecido el dibujo de los apoyos?"
            },
            {
              "type": "explain",
              "title": "Si la viga no se mueve, las fuerzas hacia arriba suman lo mismo que las fuerzas hacia abajo.",
              "body": "Un cuerpo en reposo que sigue en reposo está en equilibrio, y la primera condición para ello es que la suma de todas las fuerzas sea cero. Con fuerzas verticales y tomando como positivas las que apuntan hacia arriba: R_A + R_B − (suma de las cargas) = 0, es decir, R_A + R_B = suma de las cargas. Por eso las dos básculas sumaban siempre 600 N. Esta ecuación da la suma de las reacciones, pero no cuánto corresponde a cada una: hay dos incógnitas y una sola ecuación.\n\n**equilibrio**. Situación de un cuerpo cuyo estado de reposo no cambia.\n\n**primera condición de equilibrio**. La suma de todas las fuerzas que actúan sobre el cuerpo es cero.\n\nSuma las reacciones y suma las cargas: los dos totales deben coincidir. En la observación inicial, 450 + 150 = 600. Si no coinciden, falta una fuerza en el diagrama o hay un error de cálculo."
            },
            {
              "type": "explain",
              "title": "W = m · g",
              "body": "El peso de un objeto es su masa multiplicada por la aceleración de la gravedad. Convierte un dato en kilogramos en una fuerza en newtons.\n\n- **W**. Peso del objeto. (N)\n- **m**. Masa del objeto. (kg)\n- **g**. Aceleración de la gravedad; en este curso, 9,8. (m/s² (equivale a N/kg))\n\nEl objeto está cerca de la superficie de la Tierra.\nEl dato es una masa (kg), no un peso ya expresado en newtons.\n\nSi el dato ya está en newtons, multiplicar otra vez por 9,8 da un resultado casi diez veces mayor. Tampoco vale con este valor de g fuera de la Tierra."
            },
            {
              "type": "explain",
              "title": "R_A + R_B = ΣP",
              "body": "Primera condición de equilibrio para una viga con cargas verticales: las dos reacciones juntas valen lo mismo que todas las cargas juntas.\n\n- **R_A, R_B**. Reacciones verticales en los apoyos A y B (positivas hacia arriba). (N)\n- **ΣP**. Suma de todas las cargas verticales hacia abajo, incluido el peso de la viga si no es despreciable. (N)\n\nLa viga está en equilibrio (en reposo y sin empezar a moverse).\nTodas las cargas son verticales.\nSolo hay dos apoyos.\n\nSi la viga se está moviendo o acelerando (por ejemplo, un tablón que cae o alguien que salta sobre él), la suma de fuerzas no es cero. Si hay cargas inclinadas, hay que añadir otra ecuación para las fuerzas horizontales (lección 5)."
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Una viga de 20 kg sostiene una caja de 35 kg. La báscula del apoyo A marca 300 N. ¿Cuánto marca la del apoyo B?",
              "notebook": {
                "model": "Los datos son masas: hay que pasarlas a pesos. Peso total = (20 + 35) kg · 9,8 m/s² = 55 · 9,8 = 539 N. Primera condición: R_A + R_B = 539 N. Como R_A = 300 N, R_B = 539 − 300 = 239 N. Comprobación: 300 + 239 = 539 N, igual al peso total; la unidad es el newton.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Una viga de peso despreciable descansa en un apoyo articulado fijo A y en un apoyo móvil B sobre suelo horizontal. Sostiene una carga vertical de 800 N. Describe su diagrama de cuerpo libre y di cuántas incógnitas tiene.",
              "notebook": {
                "model": "Se dibuja la barra sola. Carga: una flecha hacia abajo de 800 N en el punto donde actúa. Apoyo móvil B: una flecha vertical R_B. Apoyo fijo A: una flecha vertical R_A y, en principio, otra horizontal H_A. Son tres incógnitas. Como ninguna carga empuja de lado, nada exige una fuerza horizontal: H_A = 0. Quedan dos incógnitas, R_A y R_B, y de momento una sola relación: R_A + R_B = 800 N. Comprobación del diagrama: una flecha por la carga, una por cada reacción posible, y los apoyos ya no aparecen dibujados.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "mcq",
              "title": "Pon a prueba las dos explicaciones",
              "prompt": "¿Qué afirmación se sostiene con lo que acabas de observar?",
              "choices": [
                {
                  "t": "Cada apoyo aguanta siempre la mitad de la carga.",
                  "why": "Mira la segunda fila de la observación inicial: con la persona a 1 m de A, las básculas marcan 450 N y 150 N. Solo la suma es fija (600 N); el reparto depende de dónde esté la carga."
                },
                {
                  "t": "Las cargas son las fuerzas que la viga tiene que sostener; se miden en newtons.",
                  "ok": true
                }
              ],
              "explain": "Una carga es una fuerza que actúa sobre la viga: el peso de una persona, de una caja o de la propia viga. Una carga puntual es la que se aplica en una zona tan pequeña que se puede tratar como si actuara en un punto; se escribe P. Si el dato es una masa m en kilogramos, hay que convertirla en peso: peso = m · g, con g = 9,8 m/s² (el valor que se usa en todo el curso). Así, una caja de 10 kg pesa 10 · 9,8 = 98 N."
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "En el diagrama de cuerpo libre se dibujan, sobre la viga, dos flechas hacia abajo en cada apoyo («la fuerza de la viga sobre el apoyo»).\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Esa fuerza existe, pero actúa sobre el apoyo, no sobre la viga. En el diagrama de la viga solo van las fuerzas que recibe la viga: en cada apoyo, la reacción, que apunta hacia arriba.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "Sumar «35 + 20 = 55» y responder que las reacciones suman 55 N.\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "55 es una masa en kilogramos. Las reacciones son fuerzas: multiplica por 9,8 m/s² para obtener 539 N. Comprueba siempre que el resultado de una fuerza lleva newtons.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«Con R_A + R_B = 800 N ya puedo calcular cada reacción.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Cuenta incógnitas y ecuaciones: dos incógnitas y una ecuación. Los pares 400 y 400, 600 y 200 o 100 y 700 la cumplen por igual. Hace falta una segunda ecuación, que depende de la posición de la carga.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            }
          ],
          "recap": [
            "Cargas: fuerzas que la viga sostiene. Reacciones: fuerzas de los apoyos sobre la viga.",
            "Apoyo móvil: una reacción perpendicular a su superficie. Apoyo articulado fijo: hasta dos componentes, sin momento.",
            "El diagrama de cuerpo libre muestra la viga sola con todas las fuerzas que recibe.",
            "Con cargas verticales en equilibrio: R_A + R_B = suma de las cargas. Falta una segunda ecuación para repartirlas."
          ],
          "practica": {
            "Ejercicios formales": [
              {
                "pregunta": "¿Qué dos apoyos tiene una viga simplemente apoyada?",
                "solucion": "Un apoyo articulado fijo y un apoyo móvil (de rodillo). El primero impide el desplazamiento en cualquier dirección; el segundo solo en la dirección perpendicular a la superficie en que descansa."
              },
              {
                "pregunta": "¿Cuánto pesa, en newtons, un saco de 12 kg? Usa g = 9,8 m/s².",
                "solucion": "W = m · g = 12 kg · 9,8 m/s² = 117,6 N."
              },
              {
                "pregunta": "Clasifica como carga o como reacción: (a) el peso de una maceta sobre una balda; (b) la fuerza de la escuadra izquierda sobre la balda; (c) el peso de la propia balda; (d) la fuerza de la escuadra derecha sobre la balda.",
                "solucion": "Cargas: (a) y (c). Reacciones: (b) y (d). Las cargas son lo que la balda tiene que sostener; las reacciones, lo que los apoyos hacen sobre ella."
              },
              {
                "pregunta": "¿Cuántas componentes de reacción puede dar un apoyo móvil y en qué dirección?",
                "solucion": "Una sola, perpendicular a la superficie sobre la que rueda; vertical si esa superficie es horizontal."
              },
              {
                "pregunta": "¿Cuántas componentes de reacción puede dar un apoyo articulado fijo? ¿Puede impedir que la viga gire?",
                "solucion": "Dos: una vertical y una horizontal. No impide el giro: no da momento de reacción."
              },
              {
                "pregunta": "Una viga de peso despreciable sostiene dos cargas verticales de 400 N y 250 N. ¿Cuánto suman sus dos reacciones?",
                "solucion": "R_A + R_B = ΣP = 400 + 250 = 650 N."
              },
              {
                "pregunta": "En la viga anterior, la reacción en A vale 380 N. ¿Cuánto vale la reacción en B?",
                "solucion": "R_B = 650 − 380 = 270 N. Comprobación: 380 + 270 = 650 N."
              },
              {
                "pregunta": "«La reacción en A es la fuerza que la viga hace sobre el apoyo A.»",
                "solucion": "Falso. La reacción es la fuerza que el apoyo A hace sobre la viga. La fuerza de la viga sobre el apoyo vale lo mismo y tiene sentido contrario, pero actúa sobre el apoyo y no se dibuja en el diagrama de la viga."
              },
              {
                "pregunta": "En un diagrama de cuerpo libre de una viga, ¿qué se dibuja en el lugar de cada apoyo?",
                "solucion": "La reacción (o reacciones) que ese apoyo puede dar: una flecha vertical en el apoyo móvil; una vertical y, si hay empujes laterales, una horizontal en el apoyo fijo. El dibujo del apoyo desaparece."
              },
              {
                "pregunta": "En un diagrama hay una barra horizontal con una flecha continua hacia abajo rotulada «500 N» a 1 m del extremo izquierdo y dos flechas discontinuas hacia arriba, una en cada extremo, sin valor. ¿Qué representa cada flecha y qué puedes afirmar sobre las dos de los extremos?",
                "solucion": "La flecha continua es una carga de 500 N; las discontinuas son las reacciones R_A y R_B. Puedes afirmar que R_A + R_B = 500 N. Sus valores individuales aún no se pueden obtener con lo visto en esta lección."
              }
            ],
            "Problemas con enunciado": [
              {
                "pregunta": "Un pintor de 72 kg trabaja sobre un tablón de 18 kg apoyado en dos básculas que marcan en newtons. ¿Cuánto suman las dos lecturas?",
                "solucion": "Masa total: 72 + 18 = 90 kg. Peso total: 90 · 9,8 = 882 N. Las lecturas suman 882 N, esté donde esté el pintor."
              },
              {
                "pregunta": "En la situación anterior, la báscula A marca 520 N. ¿Cuánto marca la báscula B?",
                "solucion": "R_B = 882 − 520 = 362 N. Comprobación: 520 + 362 = 882 N."
              },
              {
                "pregunta": "Un tablón de 3 m de largo pesa 150 N y sostiene un cubo de 90 N. Está apoyado en sus extremos. ¿Cuánto suman las reacciones?",
                "solucion": "R_A + R_B = 150 + 90 = 240 N. La longitud del tablón no hace falta para la suma."
              },
              {
                "pregunta": "Una carga de 500 N descansa sobre una viga de 4 m apoyada en sus extremos. ¿Cuánto vale la reacción en A?",
                "solucion": "No se puede calcular con estos datos. Falta la posición de la carga (y saber si el peso de la viga es despreciable). Solo se puede afirmar que, si la viga no pesa, R_A + R_B = 500 N."
              },
              {
                "pregunta": "En una pasarela metálica, uno de los dos apoyos es fijo y el otro permite que el extremo se deslice. Si la pasarela se alarga un poco en verano, ¿qué ocurriría con dos apoyos fijos y qué ocurre con uno móvil?",
                "solucion": "Con dos apoyos fijos, la pasarela no podría alargarse libremente y aparecerían fuerzas horizontales grandes entre ella y los apoyos. Con un apoyo móvil, ese extremo se desplaza un poco y no aparece fuerza horizontal: el apoyo móvil solo da reacción perpendicular a su superficie."
              },
              {
                "pregunta": "Dos básculas de baño bajo los extremos de una tabla cargada marcan 31 kg y 24 kg. Expresa cada reacción en newtons e indica el peso total que sostienen.",
                "solucion": "Las básculas de baño muestran kilogramos, pero miden fuerza. R_A = 31 · 9,8 = 303,8 N; R_B = 24 · 9,8 = 235,2 N. Peso total: 303,8 + 235,2 = 539 N (corresponde a 55 kg)."
              },
              {
                "pregunta": "Para un tablón con una persona encima, Irati dibuja este diagrama de cuerpo libre del tablón: el peso de la persona hacia abajo, «la fuerza de los pies sobre el tablón» hacia abajo, el peso del tablón hacia abajo y dos reacciones hacia arriba. ¿Qué sobra?",
                "solucion": "Ha contado dos veces la misma carga. Sobre el tablón, la persona solo ejerce una fuerza: la de sus pies, que en reposo vale lo mismo que su peso. Debe quedar una sola flecha por la persona, otra por el peso del tablón y las dos reacciones."
              },
              {
                "pregunta": "Una balda descansa sobre dos escuadras atornilladas a la pared y sostiene libros y una lámpara. Enumera las cargas y las reacciones de la balda.",
                "solucion": "Cargas: el peso de los libros, el peso de la lámpara y el peso de la propia balda. Reacciones: la fuerza hacia arriba de cada una de las dos escuadras sobre la balda."
              },
              {
                "pregunta": "El extremo de una viga empuja hacia abajo sobre un pilar con 300 N. ¿Qué fuerza aparece en el diagrama de cuerpo libre de la viga en ese extremo, con qué valor y con qué sentido?",
                "solucion": "La reacción del pilar sobre la viga: 300 N hacia arriba. Es la pareja de la fuerza de la viga sobre el pilar (mismo valor, sentido contrario), y es la única de las dos que actúa sobre la viga."
              },
              {
                "pregunta": "Una ráfaga de viento empuja una viga a lo largo de su eje con 200 N hacia la derecha. La viga tiene un apoyo fijo en A y uno móvil en B y no se mueve. ¿Qué apoyo equilibra ese empuje, con qué fuerza y en qué sentido?",
                "solucion": "El apoyo fijo A, con una fuerza horizontal de 200 N hacia la izquierda. El apoyo móvil no puede dar fuerza horizontal: solo perpendicular a la superficie sobre la que rueda."
              }
            ]
          }
        },
        {
          "id": "el-momento-de-una-fuerza-por-que-importa-donde-se-aplica",
          "title": "El momento de una fuerza: por qué importa dónde se aplica",
          "summary": "Calcular el momento de una fuerza respecto a un punto, con su unidad y su signo, y enunciar la segunda condición de equilibrio.",
          "icon": "layers",
          "steps": [
            {
              "type": "explain",
              "title": "Observa y predice",
              "body": "Una persona de 600 N cruza un tablón de 4 m. Compara la distancia al apoyo izquierdo A con la lectura en el derecho B.\n\n| Distancia a A (m) | Fuerza en B (N) |\n| --- | --- |\n| 0 | 0 |\n| 1 | 150 |\n| 2 | 300 |\n| 3 | 450 |\n| 4 | 600 |\n\n(1) ¿Qué marcará la báscula B si la persona se coloca a 2,5 m de A? (2) Multiplica en cada fila la lectura de B por 4 m y compárala con 600 N multiplicado por a. ¿Qué observas?",
              "notebook": {
                "model": "(1) La lectura sube 150 N por cada metro: a 2,5 m marcará 375 N. (2) Los dos productos coinciden en todas las filas: 150 · 4 = 600 · 1 = 600; 300 · 4 = 600 · 2 = 1200; 450 · 4 = 600 · 3 = 1800. Lo que se iguala no son las fuerzas, sino el producto de cada fuerza por su distancia al apoyo A. Ese producto se llama momento.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "El momento de una fuerza respecto a un punto mide su tendencia a hacer girar el cuerpo alrededor de ese punto.",
              "body": "El momento se obtiene multiplicando el valor de la fuerza por la distancia desde el punto hasta la línea a lo largo de la cual actúa la fuerza: M = F · d. Con la fuerza en newtons y la distancia en metros, el momento se mide en newton por metro (N·m). La misma fuerza produce más momento cuanto más lejos del punto actúa. En física se le llama también torque.\n\n**momento de una fuerza (M)**. Producto de una fuerza por su distancia perpendicular a un punto; mide la tendencia de la fuerza a producir giro alrededor de ese punto. Unidad: N·m.\n\n**torque**. Otro nombre del momento de una fuerza.\n\nComprueba la unidad del resultado: N·m. Si te quedan newtons, has olvidado la distancia; si te quedan N·cm, no has pasado la distancia a metros."
            },
            {
              "type": "explain",
              "title": "La distancia que cuenta es el brazo: la distancia perpendicular del punto a la línea de acción de la fuerza.",
              "body": "La línea de acción es la recta que prolonga la flecha de la fuerza. El brazo es la distancia más corta desde el punto hasta esa recta, y se mide en perpendicular a ella. En una viga horizontal con cargas verticales es muy sencillo: el brazo de cada fuerza es la distancia horizontal entre el punto y la fuerza. Si la fuerza está inclinada, solo su parte perpendicular a la viga produce momento respecto a un punto de la viga.\n\n**línea de acción**. Recta sobre la que actúa una fuerza, en la dirección de su flecha.\n\n**brazo (d)**. Distancia perpendicular desde el punto de referencia hasta la línea de acción de la fuerza. Unidad: m.\n\nEn el dibujo, prolonga la flecha de la fuerza con una regla y traza desde el punto la perpendicular a esa recta: su longitud es el brazo. En una viga horizontal con fuerza vertical debe coincidir con la cota horizontal."
            },
            {
              "type": "explain",
              "title": "El momento tiene sentido de giro, y se indica con un signo: positivo el antihorario, negativo el horario.",
              "body": "Dos fuerzas pueden tender a girar la viga en sentidos opuestos alrededor del mismo punto. Para sumarlas se asigna un signo: en este curso, el momento es positivo si la fuerza, actuando sola, haría girar la viga en sentido contrario a las agujas del reloj alrededor del punto, y negativo si la haría girar en el sentido de las agujas. Regla práctica para momentos respecto a A, el apoyo izquierdo: una fuerza hacia abajo situada a la derecha de A da momento negativo (horario); una fuerza hacia arriba situada a la derecha de A da momento positivo (antihorario).\n\n**sentido antihorario**. Sentido de giro contrario al de las agujas del reloj; en este curso, momento positivo.\n\n**sentido horario**. Sentido de giro de las agujas del reloj; en este curso, momento negativo.\n\nClava mentalmente la viga con un alfiler en el punto de referencia y deja actuar solo esa fuerza: mira hacia dónde giraría la viga. No memorices «abajo es negativo»: depende de a qué lado del punto esté la fuerza."
            },
            {
              "type": "explain",
              "title": "El momento depende del punto elegido, y una fuerza que pasa por el punto no da momento.",
              "body": "Una misma fuerza tiene momentos distintos respecto a puntos distintos, porque cambia el brazo y puede cambiar el sentido. Por eso se escribe siempre respecto a qué punto se calcula: M_A es un momento respecto a A. Si la línea de acción de una fuerza pasa por el punto, su brazo es cero y su momento es cero. Esto será muy útil: al tomar momentos respecto al apoyo A, la reacción R_A desaparece de la cuenta.\n\n**punto de referencia (centro de momentos)**. Punto respecto al cual se calculan los momentos.\n\nCalcula el momento de una misma carga respecto a A y respecto a B: deben salir brazos distintos y, si la carga está entre ambos, signos opuestos."
            },
            {
              "type": "explain",
              "title": "Los momentos de varias fuerzas respecto a un mismo punto se suman con su signo.",
              "body": "El efecto de giro total respecto a un punto es la suma de los momentos de todas las fuerzas respecto a ese punto, cada uno con su signo. Se escribe ΣM_A. Solo se pueden sumar momentos calculados respecto al mismo punto.\n\n**momento resultante (ΣM)**. Suma, con sus signos, de los momentos de todas las fuerzas respecto a un mismo punto.\n\nHaz una tabla con una fila por fuerza y cuatro columnas: valor, brazo, sentido de giro y momento con signo. Suma la última columna."
            },
            {
              "type": "explain",
              "title": "Segunda condición de equilibrio: la suma de los momentos respecto a cualquier punto es cero.",
              "body": "Para que un cuerpo no empiece a girar, los momentos que tienden a girarlo en un sentido deben compensar a los que tienden a girarlo en el otro: ΣM = 0. Si el cuerpo está en equilibrio, esto se cumple respecto a cualquier punto que se elija. En el tablón: respecto a A, la persona a 2,5 m da −600 · 2,5 = −1500 N·m y la reacción en B da +R_B · 4. Para que sumen cero, R_B · 4 = 1500, luego R_B = 375 N, lo que predecía la tabla.\n\n**segunda condición de equilibrio**. La suma de los momentos de todas las fuerzas respecto a cualquier punto es cero.\n\nCon las lecturas de la tabla inicial, comprueba cualquier fila respecto a A: +R_B · 4 − 600 · a = 0. Para a = 3 m: 450 · 4 − 600 · 3 = 1800 − 1800 = 0."
            },
            {
              "type": "explain",
              "title": "M = F · d",
              "body": "El momento de una fuerza respecto a un punto es el valor de la fuerza por su brazo. Al valor se le añade el signo según el sentido de giro.\n\n- **M**. Momento de la fuerza respecto al punto elegido; positivo si es antihorario, negativo si es horario. (N·m)\n- **F**. Valor de la fuerza. (N)\n- **d**. Brazo: distancia perpendicular del punto a la línea de acción. (m)\n\nd es la distancia perpendicular a la línea de acción, no cualquier distancia al punto de aplicación.\nFuerza y punto están en el mismo plano (el del dibujo).\nUnidades coherentes: N y m.\n\nSi la fuerza no es perpendicular a la viga y se usa como brazo la distancia a lo largo de la viga, el resultado es demasiado grande: hay que usar solo la parte perpendicular de la fuerza (F · sen del ángulo que forma con la viga) o el brazo perpendicular real."
            },
            {
              "type": "explain",
              "title": "ΣM = 0",
              "body": "Segunda condición de equilibrio: respecto a cualquier punto, los momentos antihorarios compensan exactamente a los horarios.\n\n- **ΣM**. Suma con signo de los momentos de todas las fuerzas del diagrama de cuerpo libre respecto a un mismo punto. (N·m)\n\nEl cuerpo está en equilibrio (ni empieza a moverse ni empieza a girar).\nSe incluyen todas las fuerzas del diagrama de cuerpo libre.\nTodos los momentos se calculan respecto al mismo punto y con el mismo convenio de signos.\n\nSi el cuerpo está girando cada vez más deprisa (una puerta que se abre de un empujón, un tablón que vuelca), la suma de momentos no es cero. Tampoco se cumple si falta alguna fuerza en el diagrama."
            },
            {
              "type": "explain",
              "title": "Mueve una carga de diez kilonewtons",
              "body": "Sitúa la carga a 1,5 m de A. Antes de moverla, predice qué apoyo hará más fuerza. Comprueba después qué ocurre si la sitúas a 4,5 m.",
              "notebook": {
                "model": "A 1,5 m, B sostiene 10 × 1,5 / 6 = 2,5 kN y A sostiene 7,5 kN. Al llevar la carga a 4,5 m las reacciones se intercambian.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              },
              "widget": {
                "kind": "viga"
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Una carga de 200 N actúa hacia abajo sobre una viga horizontal, 1,5 m a la derecha del apoyo A. Calcula su momento respecto a A.",
              "notebook": {
                "model": "Valor: M = F · d = 200 N · 1,5 m = 300 N·m. Sentido: con la viga clavada en A, una fuerza hacia abajo a la derecha de A la haría girar en sentido horario; el signo es negativo. M_A = −300 N·m. Comprobación: la unidad es N·m y el brazo es la distancia horizontal porque la fuerza es vertical.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "En el tablón de 4 m, con la persona de 600 N a 2,5 m de A y R_B = 375 N, comprueba la segunda condición respecto a A y respecto a B.",
              "notebook": {
                "model": "Respecto a A: la persona da −600 · 2,5 = −1500 N·m; R_B da +375 · 4 = +1500 N·m; R_A pasa por A y da 0. Suma: 0. Respecto a B: R_A vale 600 − 375 = 225 N y está 4 m a la izquierda de B; hacia arriba y a la izquierda de B gira en sentido horario: −225 · 4 = −900 N·m. La persona está 1,5 m a la izquierda de B; hacia abajo y a la izquierda de B gira en sentido antihorario: +600 · 1,5 = +900 N·m. R_B da 0. Suma: 0. La condición se cumple respecto a los dos puntos.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Se tira de una viga con una cuerda que forma 30° con la viga, con una fuerza de 100 N aplicada a 2 m del punto A. ¿Qué momento produce respecto a A? (sen 30° = 0,5)",
              "notebook": {
                "model": "Solo cuenta la parte de la fuerza perpendicular a la viga: 100 N · sen 30° = 100 · 0,5 = 50 N. Momento: 50 N · 2 m = 100 N·m. El signo depende de hacia qué lado tire la cuerda. Comprobación: es la mitad de lo que produciría la misma fuerza aplicada en perpendicular (200 N·m), como corresponde a sen 30° = 0,5.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "mcq",
              "title": "Pon a prueba las dos explicaciones",
              "prompt": "¿Qué afirmación se sostiene con lo que acabas de observar?",
              "choices": [
                {
                  "t": "La distancia que cuenta es el brazo: la distancia perpendicular del punto a la línea de acción de la fuerza.",
                  "ok": true
                },
                {
                  "t": "Una fuerza hacia abajo siempre da momento negativo.",
                  "why": "El signo depende del lado. Clava la viga en el punto y deja actuar la fuerza: hacia abajo a la derecha del punto gira en sentido horario (negativo); hacia abajo a la izquierda del punto gira en sentido antihorario (positivo). Repite el ejemplo 2 respecto a B."
                }
              ],
              "explain": "La línea de acción es la recta que prolonga la flecha de la fuerza. El brazo es la distancia más corta desde el punto hasta esa recta, y se mide en perpendicular a ella. En una viga horizontal con cargas verticales es muy sencillo: el brazo de cada fuerza es la distancia horizontal entre el punto y la fuerza. Si la fuerza está inclinada, solo su parte perpendicular a la viga produce momento respecto a un punto de la viga."
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "Calcular 200 N · 50 = 10 000 N·m para una fuerza de 200 N a 50 cm.\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "El brazo debe ir en metros: 50 cm = 0,50 m. M = 200 · 0,50 = 100 N·m. Un resultado cien veces mayor de lo razonable suele ser una distancia sin convertir.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "Sumar un momento calculado respecto a A con otro calculado respecto a B.\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Los momentos solo se pueden sumar si están referidos al mismo punto. Elige un punto, escríbelo como subíndice (M_A) y calcula todos los momentos respecto a él.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "Incluir el momento de R_A al tomar momentos respecto a A, usando la luz como brazo.\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "La línea de acción de R_A pasa por A: su brazo es cero y su momento respecto a A es cero. Esa es precisamente la ventaja de elegir A como punto de referencia.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            }
          ],
          "recap": [
            "Momento = fuerza × brazo; el brazo es la distancia perpendicular del punto a la línea de acción. Unidad: N·m.",
            "Signo: antihorario positivo, horario negativo. Depende del lado en que esté la fuerza respecto al punto.",
            "Una fuerza cuya línea de acción pasa por el punto no da momento.",
            "Segunda condición de equilibrio: la suma de momentos respecto a cualquier punto es cero."
          ],
          "practica": {
            "Ejercicios formales": [
              {
                "pregunta": "¿Cómo se calcula el momento de una fuerza respecto a un punto y en qué unidad se mide?",
                "solucion": "Multiplicando el valor de la fuerza por su brazo (la distancia perpendicular del punto a la línea de acción): M = F · d. Se mide en newton por metro (N·m) y lleva signo según el sentido de giro."
              },
              {
                "pregunta": "Una fuerza de 150 N actúa en perpendicular a una viga, a 2 m del punto O. ¿Cuál es el valor de su momento respecto a O?",
                "solucion": "M = 150 N · 2 m = 300 N·m."
              },
              {
                "pregunta": "Una fuerza hacia abajo actúa sobre una viga horizontal, a la derecha del punto de referencia. ¿Qué sentido de giro produce y qué signo tiene su momento?",
                "solucion": "Sentido horario; signo negativo. Con la viga clavada en el punto, su extremo derecho bajaría."
              },
              {
                "pregunta": "Una fuerza hacia arriba actúa a la derecha del punto de referencia. ¿Qué sentido de giro produce y qué signo tiene su momento?",
                "solucion": "Sentido antihorario; signo positivo. El extremo derecho subiría."
              },
              {
                "pregunta": "¿Cuánto vale el momento de una fuerza respecto a un punto por el que pasa su línea de acción?",
                "solucion": "Cero, porque su brazo es cero."
              },
              {
                "pregunta": "Una carga de 400 N actúa hacia abajo, 0,75 m a la derecha del apoyo A. Calcula M_A con su signo.",
                "solucion": "Valor: 400 · 0,75 = 300 N·m. Hacia abajo a la derecha de A: horario. M_A = −300 N·m."
              },
              {
                "pregunta": "La misma carga de 400 N está sobre una viga de luz 3 m, así que queda 2,25 m a la izquierda del apoyo B. Calcula su momento respecto a B, con su signo.",
                "solucion": "Valor: 400 · 2,25 = 900 N·m. Hacia abajo a la izquierda de B: antihorario. M_B = +900 N·m. La misma fuerza tiene otro momento respecto a otro punto."
              },
              {
                "pregunta": "Respecto a un punto, tres fuerzas dan momentos de +1200 N·m, −450 N·m y −750 N·m. ¿Cuánto vale la suma? ¿Se cumple la segunda condición de equilibrio?",
                "solucion": "1200 − 450 − 750 = 0 N·m. Sí se cumple: los momentos antihorarios compensan a los horarios."
              },
              {
                "pregunta": "¿A qué distancia de un punto debe actuar, en perpendicular, una fuerza de 240 N para producir un momento de 600 N·m?",
                "solucion": "d = M / F = 600 N·m / 240 N = 2,5 m."
              },
              {
                "pregunta": "En un diagrama, dos cargas verticales actúan a la derecha de A: 300 N a 2 m y 500 N a 1 m. ¿Cuál produce mayor momento respecto a A?",
                "solucion": "La de 300 N: 300 · 2 = 600 N·m frente a 500 · 1 = 500 N·m. Una fuerza menor puede dar más momento si su brazo es mayor."
              }
            ],
            "Problemas con enunciado": [
              {
                "pregunta": "En un balancín, una niña que pesa 300 N se sienta a 1,2 m del eje. ¿A qué distancia del eje, al otro lado, debe sentarse su hermano, que pesa 400 N, para que el balancín quede en equilibrio?",
                "solucion": "Los momentos respecto al eje deben compensarse: 300 · 1,2 = 400 · d, luego d = 360 / 400 = 0,9 m."
              },
              {
                "pregunta": "Para aflojar una tuerca hace falta un momento de 90 N·m. ¿Qué fuerza perpendicular hay que hacer en el extremo de una llave de 0,30 m? ¿Y si se alarga el mango hasta 0,45 m?",
                "solucion": "Con 0,30 m: F = 90 / 0,30 = 300 N. Con 0,45 m: F = 90 / 0,45 = 200 N. Con más brazo, menos fuerza para el mismo momento."
              },
              {
                "pregunta": "Sobre un tablón de 5 m de largo y 4 cm de grosor, una persona de 700 N está de pie a 2 m del apoyo izquierdo A. ¿Qué momento produce su peso respecto a A?",
                "solucion": "Valor: 700 · 2 = 1400 N·m; hacia abajo a la derecha de A: M_A = −1400 N·m. La longitud y el grosor del tablón no intervienen."
              },
              {
                "pregunta": "Una fuerza de 250 N actúa sobre una viga. ¿Cuál es su momento respecto al apoyo A?",
                "solucion": "No se puede calcular. Faltan el brazo (a qué distancia de A actúa), la dirección de la fuerza respecto a la viga y su sentido, que determina el signo."
              },
              {
                "pregunta": "Leire empuja un tablón con 80 N, formando un ángulo de 30° con el tablón, en un punto situado a 1,5 m del apoyo A. ¿Qué momento produce respecto a A? (sen 30° = 0,5)",
                "solucion": "Parte perpendicular: 80 · 0,5 = 40 N. Momento: 40 N · 1,5 m = 60 N·m. El signo depende de si empuja hacia arriba o hacia abajo."
              },
              {
                "pregunta": "Un nadador de 650 N está de pie en el extremo de un trampolín, a 3 m del punto A donde el trampolín está sujeto. Calcula el momento de su peso respecto a A e interprétalo.",
                "solucion": "M_A = −650 · 3 = −1950 N·m (horario, si el nadador está a la derecha de A). Es la tendencia a girar que la sujeción del trampolín debe compensar para que no bascule."
              },
              {
                "pregunta": "En una viga con dos reacciones desconocidas, R_A y R_B, ¿por qué conviene tomar momentos respecto a A y no respecto al centro de la viga?",
                "solucion": "Porque la línea de acción de R_A pasa por A y su momento es cero: en la ecuación ΣM_A = 0 solo queda una incógnita, R_B. Respecto al centro aparecerían las dos incógnitas en la misma ecuación. La condición se cumple en cualquier punto; se elige el que simplifica el cálculo."
              },
              {
                "pregunta": "Unax calcula el momento de una carga de 200 N que actúa a 50 cm de un apoyo y obtiene 10 000 N·m. ¿Qué ha hecho mal y cuál es el resultado correcto?",
                "solucion": "Ha multiplicado por 50 sin pasar los centímetros a metros. 50 cm = 0,50 m; M = 200 · 0,50 = 100 N·m."
              },
              {
                "pregunta": "Dos operarios llevan entre los dos una barra ligera de 3 m, uno en cada extremo. De la barra cuelga un bulto de 480 N a 1 m del operario A. Tomando momentos respecto a la mano de A, ¿qué fuerza hace hacia arriba el operario B?",
                "solucion": "Respecto a A: +F_B · 3 − 480 · 1 = 0, luego F_B = 480 / 3 = 160 N. La fuerza de A no aparece porque pasa por el punto de referencia."
              },
              {
                "pregunta": "Una misma carga hacia abajo de 100 N se coloca primero 1 m a la derecha de un punto O y después 1 m a la izquierda de O. Compara los dos momentos respecto a O.",
                "solucion": "Tienen el mismo valor (100 N·m) y signos opuestos: a la derecha, horario (−100 N·m); a la izquierda, antihorario (+100 N·m). El signo depende del lado, no solo del sentido de la fuerza."
              }
            ]
          }
        }
      ]
    },
    {
      "title": "Estática · Aplicaciones",
      "lessons": [
        {
          "id": "las-dos-condiciones-juntas-reacciones-con-una-carga-puntual",
          "title": "Las dos condiciones juntas: reacciones con una carga puntual",
          "summary": "Obtener las dos reacciones de una viga simplemente apoyada con una carga puntual, comprobarlas con una ecuación no utilizada y resolver el problema inverso.",
          "icon": "layers",
          "steps": [
            {
              "type": "explain",
              "title": "Observa y predice",
              "body": "Un tablón ligero de luz L = 4 m sobre dos básculas. Una carga de 800 N está a 1 m de A, es decir, a un cuarto de la luz desde A y a tres cuartos desde B. Tres propuestas de lecturas: (a) A: 400 N, B: 400 N. (b) A: 600 N, B: 200 N. (c) A: 200 N, B: 600 N.\n\nSin fórmulas todavía, descarta dos propuestas usando lo que sabes: que las lecturas suman la carga, que el apoyo más cercano carga más y que los momentos respecto a A deben sumar cero.",
              "notebook": {
                "model": "Las tres suman 800 N, así que la suma no decide. La (a) falla porque la carga no está en el centro. La (c) da más carga al apoyo más lejano. Queda la (b). Comprobación con momentos respecto a A: la carga da −800 · 1 = −800 N·m y la reacción en B da +200 · 4 = +800 N·m; suman cero. La carga está tres veces más cerca de A que de B, y A recibe tres veces más que B.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Se prepara el diagrama de cuerpo libre con las dos distancias de la carga: a hasta A y b hasta B.",
              "body": "Se dibuja la viga sola con la carga P hacia abajo y las reacciones R_A y R_B hacia arriba. La posición de la carga se da con dos cotas: a, la distancia de la carga al apoyo A, y b, la distancia de la carga al apoyo B. Las dos suman la luz: a + b = L. Basta conocer una de ellas y la luz.\n\n**a**. Distancia horizontal de la carga al apoyo A, en metros.\n\n**b**. Distancia horizontal de la carga al apoyo B, en metros; b = L − a.\n\nSuma las dos cotas: debe salir la luz. Si a + b no es L, alguna distancia está medida desde otro punto."
            },
            {
              "type": "explain",
              "title": "Tomar momentos respecto a A elimina R_A y da R_B.",
              "body": "Respecto a A: R_A no da momento; la carga P, hacia abajo y a una distancia a a la derecha de A, da −P · a; la reacción R_B, hacia arriba y a una distancia L a la derecha de A, da +R_B · L. Segunda condición: R_B · L − P · a = 0. Despejando: R_B = P · a / L.\n\nUnidades: (N · m) / m = N. Y orden de magnitud: como a es menor o igual que L, R_B no puede superar a P."
            },
            {
              "type": "explain",
              "title": "La suma de fuerzas da la otra reacción.",
              "body": "Primera condición: R_A + R_B = P, luego R_A = P − R_B. Sustituyendo el valor de R_B y usando que L − a = b, queda R_A = P · b / L. Las dos fórmulas son simétricas: cada reacción es la carga multiplicada por la distancia de la carga al otro apoyo y dividida entre la luz.\n\nLas dos reacciones deben ser positivas y sumar P."
            },
            {
              "type": "explain",
              "title": "El resultado se comprueba con una ecuación que no se ha usado: los momentos respecto a B.",
              "body": "Que las reacciones sumen P no garantiza que estén bien: valores intercambiados también suman P. La comprobación fiable es una ecuación independiente. Respecto a B: R_A, hacia arriba y a la izquierda de B, da −R_A · L; la carga, hacia abajo y a la izquierda de B, da +P · b. Debe cumplirse P · b − R_A · L = 0.\n\nCalcula por separado R_A · L y P · b: deben dar el mismo número de N·m. Si no coinciden, revisa cuál de las distancias has usado en cada fórmula."
            },
            {
              "type": "explain",
              "title": "La carga se reparte en proporción inversa a las distancias: el apoyo más cercano recibe más.",
              "body": "Dividiendo las dos fórmulas: R_A / R_B = b / a. Si la carga está tres veces más cerca de A que de B, A recibe el triple que B. Casos límite: carga en el centro (a = b), mitad para cada apoyo; carga justo sobre A (a = 0), todo para A y nada para B; carga justo sobre B (a = L), todo para B. Entre esos extremos, R_B crece en línea recta con a.\n\nAntes de calcular, decide qué apoyo recibirá más. Si el resultado dice lo contrario, has intercambiado a y b."
            },
            {
              "type": "explain",
              "title": "Las mismas ecuaciones resuelven el problema inverso: de las reacciones a la carga y su posición.",
              "body": "Si se conocen las dos reacciones (por ejemplo, las lecturas de dos básculas) y la luz, la suma da la carga, P = R_A + R_B, y la ecuación de momentos da su posición: a = R_B · L / P. Así se puede localizar una carga sin verla.\n\nCon el resultado, vuelve a calcular las reacciones en sentido directo: deben salir las lecturas de partida."
            },
            {
              "type": "explain",
              "title": "R_B = P · a / L",
              "body": "La reacción en el apoyo B es la fracción a/L de la carga: la parte de la luz que separa la carga del otro apoyo, A.\n\n- **R_B**. Reacción vertical en el apoyo B. (N)\n- **P**. Carga puntual vertical hacia abajo. (N)\n- **a**. Distancia horizontal de la carga al apoyo A. (m)\n- **L**. Luz: distancia entre los apoyos A y B. (m)\n\nViga horizontal en equilibrio sobre dos apoyos, A y B.\nUna sola carga, vertical, situada entre los apoyos o sobre uno de ellos.\nPeso de la viga despreciable (si no lo es, se trata como una carga más: lección 4).\na y L en la misma unidad.\n\nCon varias cargas o con peso propio apreciable da solo la parte de la reacción debida a esa carga. Con la carga fuera del tramo entre apoyos sigue siendo válida si a se mide desde A con su signo, pero entonces la otra reacción puede salir negativa (lección 5). No vale si la carga está inclinada ni si hay más de dos apoyos."
            },
            {
              "type": "explain",
              "title": "R_A = P · b / L",
              "body": "La reacción en el apoyo A es la fracción b/L de la carga. Equivale a R_A = P − R_B.\n\n- **R_A**. Reacción vertical en el apoyo A. (N)\n- **b**. Distancia horizontal de la carga al apoyo B; b = L − a. (m)\n- **P, L**. Carga puntual y luz, como en la fórmula anterior. (N, m)\n\nLas mismas que para R_B = P · a / L.\n\nEn los mismos casos que la fórmula anterior."
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Una viga de peso despreciable y luz 6 m sostiene una carga de 900 N a 2 m del apoyo A. Calcula las reacciones y compruébalas.",
              "notebook": {
                "model": "Datos: P = 900 N, a = 2 m, L = 6 m, b = 6 − 2 = 4 m. Previsión: la carga está más cerca de A, así que R_A será mayor. Momentos respecto a A: R_B · 6 − 900 · 2 = 0, luego R_B = 1800 / 6 = 300 N. Suma de fuerzas: R_A = 900 − 300 = 600 N. Comprobación con momentos respecto a B: R_A · L = 600 · 6 = 3600 N·m y P · b = 900 · 4 = 3600 N·m; coinciden. R_A es el doble de R_B, como b es el doble de a.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Una caja de 120 kg descansa sobre una viga ligera de luz 5 m, a 3,5 m del apoyo A. Calcula las reacciones.",
              "notebook": {
                "model": "El dato es una masa: P = 120 kg · 9,8 m/s² = 1176 N. R_B = P · a / L = 1176 · 3,5 / 5 = 823,2 N. R_A = 1176 − 823,2 = 352,8 N. Comprobación: la carga está más cerca de B y R_B es mayor; respecto a B, R_A · L = 352,8 · 5 = 1764 N·m y P · b = 1176 · 1,5 = 1764 N·m.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Bajo un tablón ligero de luz 3 m, la báscula A marca 420 N y la báscula B marca 180 N. Hay un solo objeto sobre el tablón. ¿Cuánto pesa y dónde está?",
              "notebook": {
                "model": "Peso: P = R_A + R_B = 420 + 180 = 600 N. Posición: de R_B = P · a / L se despeja a = R_B · L / P = 180 · 3 / 600 = 0,9 m desde A. Comprobación directa: con P = 600 N y a = 0,9 m, R_B = 600 · 0,9 / 3 = 180 N y R_A = 420 N; el objeto está más cerca de A, que es la báscula que marca más.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "mcq",
              "title": "Pon a prueba las dos explicaciones",
              "prompt": "¿Qué afirmación se sostiene con lo que acabas de observar?",
              "choices": [
                {
                  "t": "Para una carga de 800 N a 1 m de A en una viga de 4 m: «R_A = 800 · 1 / 4 = 200 N y R_B = 600 N».",
                  "why": "Mira el dibujo: la carga está pegada a A y tu resultado da más fuerza al apoyo lejano. La reacción de un apoyo lleva la distancia al otro apoyo: R_A = P · b / L = 800 · 3 / 4 = 600 N. La comprobación con momentos respecto a B lo detecta: 200 · 4 no es igual a 800 · 3."
                },
                {
                  "t": "Tomar momentos respecto a A elimina R_A y da R_B.",
                  "ok": true
                }
              ],
              "explain": "Respecto a A: R_A no da momento; la carga P, hacia abajo y a una distancia a a la derecha de A, da −P · a; la reacción R_B, hacia arriba y a una distancia L a la derecha de A, da +R_B · L. Segunda condición: R_B · L − P · a = 0. Despejando: R_B = P · a / L."
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«R_B = P · a = 900 · 2 = 1800 N.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "900 · 2 = 1800 es un momento y se mide en N·m, no en N. Falta dividir entre el brazo de R_B, que es la luz: 1800 N·m / 6 m = 300 N. Una reacción mayor que la carga total es una señal de alarma.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "Dar por buenas unas reacciones porque «suman la carga».\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "La suma no distingue 600 y 200 de 200 y 600 ni de 400 y 400. Añade la comprobación de momentos respecto al otro apoyo: solo los valores correctos la cumplen.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«R_B = 120 · 3,5 / 5 = 84 N» para una caja de 120 kg.\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "120 es una masa en kilogramos; 84 sería «kilogramos», no newtons. Convierte primero: P = 120 · 9,8 = 1176 N, y entonces R_B = 823,2 N.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            }
          ],
          "recap": [
            "Momentos respecto a A: R_B = P · a / L. Suma de fuerzas: R_A = P − R_B = P · b / L.",
            "La reacción de cada apoyo lleva la distancia de la carga al otro apoyo.",
            "Comprobación independiente: momentos respecto a B, R_A · L = P · b.",
            "Problema inverso: P = R_A + R_B y a = R_B · L / P."
          ],
          "practica": {
            "Ejercicios formales": [
              {
                "pregunta": "Viga ligera de luz 4 m con una carga de 1000 N a 1 m de A. Calcula R_A y R_B.",
                "solucion": "R_B = P · a / L = 1000 · 1 / 4 = 250 N. R_A = 1000 − 250 = 750 N. Comprobación respecto a B: 750 · 4 = 3000 N·m y 1000 · 3 = 3000 N·m."
              },
              {
                "pregunta": "Una carga de 640 N actúa en el centro de una viga ligera simplemente apoyada. ¿Cuánto vale cada reacción?",
                "solucion": "En el centro a = b = L/2, así que cada reacción es la mitad: R_A = R_B = 320 N, sea cual sea la luz."
              },
              {
                "pregunta": "Viga ligera de luz 8 m con una carga de 2400 N a 6 m de A. Calcula las reacciones.",
                "solucion": "R_B = 2400 · 6 / 8 = 1800 N. R_A = 2400 − 1800 = 600 N. La carga está más cerca de B y R_B es mayor."
              },
              {
                "pregunta": "¿Cuánto vale cada reacción si la carga P está exactamente encima del apoyo A?",
                "solucion": "a = 0, luego R_B = P · 0 / L = 0 y R_A = P. Toda la carga baja directamente por el apoyo A."
              },
              {
                "pregunta": "Viga ligera de luz 5 m con una carga de 500 N situada a 2 m del apoyo B. Calcula R_A y R_B.",
                "solucion": "b = 2 m, a = 3 m. R_A = P · b / L = 500 · 2 / 5 = 200 N. R_B = P · a / L = 500 · 3 / 5 = 300 N. Suma: 500 N."
              },
              {
                "pregunta": "En una viga ligera de luz 4 m, una carga de 600 N produce una reacción en B de 150 N. ¿A qué distancia de A está la carga?",
                "solucion": "a = R_B · L / P = 150 · 4 / 600 = 1 m."
              },
              {
                "pregunta": "Una carga está a 1 m de A y a 3 m de B. ¿Qué apoyo recibe más y cuántas veces más?",
                "solucion": "El apoyo A, el más cercano. R_A / R_B = b / a = 3 / 1: recibe el triple que B."
              },
              {
                "pregunta": "Para una carga de 800 N a 1,5 m de A en una viga ligera de 4 m, alguien propone R_A = 300 N y R_B = 500 N. Compruébalo.",
                "solucion": "La suma es correcta (800 N), pero los momentos respecto a A no: R_B · L = 500 · 4 = 2000 N·m frente a P · a = 800 · 1,5 = 1200 N·m. Es incorrecto: los valores están intercambiados. Lo correcto es R_B = 1200 / 4 = 300 N y R_A = 500 N."
              },
              {
                "pregunta": "Un objeto de 50 kg está en el centro de una viga ligera de 3 m. Calcula las reacciones en newtons.",
                "solucion": "P = 50 · 9,8 = 490 N. En el centro, cada apoyo recibe la mitad: R_A = R_B = 245 N."
              },
              {
                "pregunta": "Viga ligera de luz 4,8 m con una carga de 2 kN a 1,2 m de A. Calcula las reacciones en kilonewtons y en newtons.",
                "solucion": "R_B = 2 · 1,2 / 4,8 = 0,5 kN = 500 N. R_A = 2 − 0,5 = 1,5 kN = 1500 N. Se puede trabajar en kN siempre que todas las fuerzas estén en kN."
              }
            ],
            "Problemas con enunciado": [
              {
                "pregunta": "Ane y Mikel llevan una barra ligera de 3 m, cada uno por un extremo. De la barra cuelga un bulto de 450 N a 1 m de Ane. ¿Qué fuerza hace cada uno?",
                "solucion": "La barra es una viga con apoyos en las manos. Ane es el apoyo más cercano: R_Ane = 450 · 2 / 3 = 300 N. R_Mikel = 450 · 1 / 3 = 150 N. Suman 450 N."
              },
              {
                "pregunta": "Una persona de 750 N cruza una pasarela de luz 10 m. Cuando está a 2 m del estribo A, ¿cuánto aumenta la reacción de cada estribo por su presencia?",
                "solucion": "R_B aumenta 750 · 2 / 10 = 150 N y R_A aumenta 750 − 150 = 600 N. Estos valores se suman a las reacciones debidas al peso de la pasarela."
              },
              {
                "pregunta": "Un pintor de 820 N está de pie sobre un tablón ligero de 4 m de luz y 30 cm de ancho, a 1 m del apoyo B. Calcula las reacciones.",
                "solucion": "b = 1 m, a = 3 m. R_A = 820 · 1 / 4 = 205 N. R_B = 820 · 3 / 4 = 615 N. El ancho del tablón no interviene."
              },
              {
                "pregunta": "Una carga de 900 N descansa sobre una viga ligera de 6 m de luz. ¿Cuánto valen las reacciones?",
                "solucion": "No se puede calcular: falta la posición de la carga. Solo se sabe que suman 900 N. Con la distancia a un apoyo quedarían determinadas."
              },
              {
                "pregunta": "Una persona está de pie sobre un tablón ligero de 2,4 m de luz. Las básculas de los extremos marcan 540 N (A) y 180 N (B). ¿Cuánto pesa la persona y a qué distancia de A está?",
                "solucion": "P = 540 + 180 = 720 N. a = R_B · L / P = 180 · 2,4 / 720 = 0,6 m. Está a 0,6 m de A, el apoyo que marca más."
              },
              {
                "pregunta": "En un ejercicio de clase se fija que el apoyo B de una viga ligera de 4 m no debe recibir más de 1000 N. Si la carga es de 1600 N, ¿hasta qué distancia de A puede colocarse?",
                "solucion": "R_B = 1600 · a / 4 ≤ 1000, luego a ≤ 1000 · 4 / 1600 = 2,5 m. Puede estar como máximo a 2,5 m de A. (Ejercicio de cálculo, no un criterio para estructuras reales.)"
              },
              {
                "pregunta": "Una maceta de 8 kg está sobre una balda ligera de 1,2 m de luz, a 0,3 m del soporte A. ¿Qué fuerza hace cada soporte?",
                "solucion": "P = 8 · 9,8 = 78,4 N. R_B = 78,4 · 0,3 / 1,2 = 19,6 N. R_A = 78,4 − 19,6 = 58,8 N."
              },
              {
                "pregunta": "Julen resuelve una carga de 600 N a 1 m de A en una viga ligera de 5 m y obtiene R_A = 120 N y R_B = 480 N. Explícale cómo puede descubrir él mismo el error.",
                "solucion": "Por ejemplo: «Mira el dibujo antes de operar: la carga está junto a A, así que A debe recibir más. Luego comprueba con momentos respecto a B: R_A · 5 debe igualar a 600 · 4 = 2400 N·m, y 120 · 5 = 600. Has puesto la distancia a en la reacción de A; le corresponde b». Lo correcto: R_A = 480 N, R_B = 120 N."
              },
              {
                "pregunta": "Una persona de 700 N camina despacio por un tablón ligero desde A hasta B. Describe cómo cambia la reacción en B y calcula su valor cuando la persona ha recorrido tres cuartos de la luz.",
                "solucion": "R_B = P · a / L crece en línea recta desde 0 N (persona sobre A) hasta 700 N (persona sobre B). A tres cuartos de la luz, R_B = 700 · 0,75 = 525 N y R_A = 175 N."
              },
              {
                "pregunta": "En otro ejercicio se pide que el apoyo A de una viga ligera de 4 m no reciba más de 500 N con una carga de 800 N. ¿A qué distancia mínima de A debe estar la carga?",
                "solucion": "R_A = 800 · b / 4 ≤ 500, luego b ≤ 2,5 m, es decir, a = 4 − b ≥ 1,5 m. La carga debe estar al menos a 1,5 m de A."
              }
            ]
          }
        },
        {
          "id": "varias-cargas-peso-propio-y-carga-repartida",
          "title": "Varias cargas, peso propio y carga repartida",
          "summary": "Calcular las reacciones cuando hay varias cargas puntuales, peso propio y cargas uniformemente repartidas, usando la resultante equivalente y sabiendo para qué no sirve.",
          "icon": "layers",
          "steps": [
            {
              "type": "explain",
              "title": "Observa y predice",
              "body": "Una balda ligera de luz 1,2 m sobre dos soportes con sensores de fuerza. Primera foto: la balda está llena de libros iguales, de extremo a extremo, que pesan 120 N en total; los sensores marcan 60 N y 60 N. Segunda foto: se retiran los libros de la mitad derecha; quedan 60 N de libros que ocupan desde A hasta el centro (0,6 m).\n\nEn la segunda foto: (1) ¿Cuánto suman las dos lecturas? (2) ¿Marcarán 30 N y 30 N? (3) Si tuvieras que sustituir esos libros por un solo paquete de 60 N que produjera las mismas lecturas, ¿dónde lo pondrías?",
              "notebook": {
                "model": "(1) Suman 60 N. (2) No: los libros están en la mitad izquierda, así que A recibe más. (3) En el centro del tramo que ocupan los libros, a 0,3 m de A. Con ese paquete: R_B = 60 · 0,3 / 1,2 = 15 N y R_A = 45 N. Esas son las lecturas reales: para calcular reacciones, una carga repartida de manera uniforme equivale a una sola fuerza, igual al peso total, colocada en el centro del tramo cargado.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Con varias cargas, los momentos de todas se suman en la misma ecuación.",
              "body": "Si hay varias cargas P₁, P₂, … a distancias x₁, x₂, … del apoyo A, la ecuación de momentos respecto a A es R_B · L − P₁ · x₁ − P₂ · x₂ − … = 0. Despejando: R_B = (P₁ · x₁ + P₂ · x₂ + …) / L. Después, R_A = (suma de las cargas) − R_B. Es lo mismo que calcular la reacción que produce cada carga por separado y sumar los resultados.\n\n**x (posición)**. Distancia de una carga al apoyo A, medida hacia la derecha, en metros.\n\nMomentos respecto a B con las distancias de cada carga a B: R_A · L debe igualar la suma de P · (L − x) de todas las cargas."
            },
            {
              "type": "explain",
              "title": "El peso de la propia viga es una carga más, aplicada en su centro de gravedad.",
              "body": "Cuando el peso de la viga no es despreciable, se añade al diagrama de cuerpo libre como una fuerza hacia abajo situada en el centro de gravedad de la viga. Si la viga es uniforme (igual en toda su longitud), el centro de gravedad está en su punto medio. Una viga uniforme apoyada en sus extremos reparte su propio peso a partes iguales entre los dos apoyos.\n\n**peso propio**. Peso de la viga misma.\n\n**centro de gravedad**. Punto en el que se puede considerar aplicado todo el peso de un cuerpo.\n\n**viga uniforme**. Viga con la misma sección y el mismo material en toda su longitud.\n\nCalcula las reacciones de la viga sola, sin cargas: en una viga uniforme apoyada en los extremos deben salir iguales, la mitad del peso cada una."
            },
            {
              "type": "explain",
              "title": "Una carga repartida se describe con la fuerza por cada metro de viga, w, en N/m.",
              "body": "Muchos pesos no están en un punto, sino extendidos: libros en una balda, nieve en un tejado, el peso propio. Se describen con la carga por unidad de longitud, w, que dice cuántos newtons actúan sobre cada metro de viga. Si w vale lo mismo en todo el tramo cargado, la carga es uniformemente repartida. Ejemplo: 120 N de libros iguales a lo largo de 1,2 m son w = 120 / 1,2 = 100 N/m.\n\n**carga repartida**. Carga que actúa extendida a lo largo de un tramo de la viga.\n\n**carga por unidad de longitud (w)**. Fuerza que actúa sobre cada metro de viga. Unidad: N/m.\n\n**carga uniformemente repartida**. Carga repartida cuya w es la misma en todo el tramo cargado.\n\nMira las unidades: w se da en N/m (o kN/m). Si un dato viene en N, es una fuerza total, no una carga por metro."
            },
            {
              "type": "explain",
              "title": "Para calcular reacciones, una carga uniformemente repartida equivale a una sola fuerza: su total, en el centro del tramo cargado.",
              "body": "La fuerza total de una carga uniforme es W = w · ℓ, donde ℓ es la longitud del tramo cargado. Esa fuerza total, colocada en el punto medio del tramo, produce el mismo momento respecto a cualquier punto que la carga repartida real, y por tanto las mismas reacciones. A esa fuerza única se le llama resultante equivalente.\n\n**resultante equivalente**. Fuerza única que produce la misma suma de fuerzas y el mismo momento que una carga repartida.\n\n**ℓ**. Longitud del tramo de viga sobre el que actúa la carga repartida, en metros.\n\nDivide mentalmente la carga en dos mitades iguales: cada mitad tiene su propio centro, y los momentos de las dos mitades respecto a A suman lo mismo que el del total colocado en el centro del tramo."
            },
            {
              "type": "explain",
              "title": "Si la carga ocupa solo una parte de la viga, la resultante va en el centro de esa parte, no en el centro de la viga.",
              "body": "Para un tramo cargado que empieza en x₁ y termina en x₂ (medidos desde A), la longitud es ℓ = x₂ − x₁, la fuerza total es W = w · ℓ y su posición es el punto medio del tramo: x_W = (x₁ + x₂) / 2. Con W y x_W se calcula como con cualquier carga puntual: R_B = W · x_W / L.\n\nMarca en el dibujo el principio y el final del tramo cargado y señala su punto medio: la flecha de la resultante debe estar ahí. Si la carga está toda en la mitad izquierda, la resultante no puede estar en el centro de la viga."
            },
            {
              "type": "explain",
              "title": "La resultante equivalente sirve para las reacciones, no para saber cómo se dobla la viga.",
              "body": "Sustituir una carga repartida por su resultante no cambia las fuerzas exteriores, y por eso da las reacciones correctas. Pero lo que ocurre dentro de la viga sí cambia: la misma fuerza total concentrada en un punto dobla la viga más que extendida. Además, la regla «en el centro del tramo» solo vale si la carga es uniforme; si w varía a lo largo del tramo (por ejemplo, arena amontonada más alta en un lado), la resultante se sitúa en otro punto, desplazado hacia donde la carga es mayor.\n\nPregúntate qué te piden. Si son reacciones en los apoyos, puedes usar la resultante. Si es cuánto se hunde o dónde puede romperse la viga, no: eso es materia de «Vigas» (materials--beams) y de un curso posterior sobre esfuerzos internos."
            },
            {
              "type": "explain",
              "title": "R_B = (P₁ · x₁ + P₂ · x₂ + …) / L ;  R_A = ΣP − R_B",
              "body": "Con varias cargas verticales, la reacción en B es la suma de los momentos de todas las cargas respecto a A dividida entre la luz; la reacción en A es lo que falta hasta el total de cargas.\n\n- **P₁, P₂, …**. Cargas verticales hacia abajo (puntuales, peso propio o resultantes equivalentes). (N)\n- **x₁, x₂, …**. Distancia de cada carga al apoyo A. (m)\n- **L**. Luz entre apoyos. (m)\n- **ΣP**. Suma de todas las cargas. (N)\n- **R_A, R_B**. Reacciones verticales en A y en B. (N)\n\nViga horizontal en equilibrio sobre dos apoyos.\nTodas las cargas son verticales.\nTodas las posiciones se miden desde el mismo apoyo, A.\nEstán incluidas todas las cargas, también el peso propio si no es despreciable.\n\nSi hay más de dos apoyos, si alguna carga está inclinada o si la viga no está en equilibrio. Si alguna reacción resulta negativa, el resultado solo es válido si el apoyo puede sujetar la viga hacia abajo (lección 5)."
            },
            {
              "type": "explain",
              "title": "W = w · ℓ ;  x_W = (x₁ + x₂) / 2",
              "body": "Resultante equivalente de una carga uniformemente repartida: su valor es la carga por metro multiplicada por la longitud del tramo cargado, y actúa en el punto medio de ese tramo.\n\n- **W**. Fuerza total de la carga repartida. (N)\n- **w**. Carga por unidad de longitud. (N/m)\n- **ℓ**. Longitud del tramo cargado; ℓ = x₂ − x₁. (m)\n- **x₁, x₂**. Posiciones, desde A, donde empieza y donde termina el tramo cargado. (m)\n- **x_W**. Posición de la resultante equivalente, desde A. (m)\n\nLa carga es uniforme: w es constante en todo el tramo.\nSe usa solo para calcular fuerzas exteriores (reacciones).\n\nSi w no es constante, el valor total sigue siendo el área bajo el dibujo de la carga, pero la posición ya no es el punto medio. Y nunca sirve para calcular la deformación o los esfuerzos dentro de la viga."
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Una viga ligera de luz 6 m sostiene 300 N a 2 m de A y 900 N a 4 m de A. Calcula las reacciones y compruébalas.",
              "notebook": {
                "model": "Momentos respecto a A: R_B · 6 − 300 · 2 − 900 · 4 = 0, luego R_B = (600 + 3600) / 6 = 4200 / 6 = 700 N. Suma de fuerzas: R_A = (300 + 900) − 700 = 500 N. Comprobación respecto a B, con las distancias a B (4 m y 2 m): R_A · 6 = 3000 N·m; 300 · 4 + 900 · 2 = 1200 + 1800 = 3000 N·m. Coinciden.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Una viga uniforme de 40 kg y luz 5 m, apoyada en sus extremos, sostiene una carga de 500 N a 1 m de A. Calcula las reacciones.",
              "notebook": {
                "model": "Peso propio: 40 · 9,8 = 392 N, aplicado en el centro, x = 2,5 m. R_B = (392 · 2,5 + 500 · 1) / 5 = (980 + 500) / 5 = 1480 / 5 = 296 N. R_A = (392 + 500) − 296 = 892 − 296 = 596 N. Comprobación por partes: el peso propio da 196 N a cada apoyo; la carga da 500 · 4 / 5 = 400 N a A y 100 N a B; totales, 596 N y 296 N.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Una viga ligera de luz 8 m sostiene una carga uniforme de 150 N/m solo en su mitad derecha, de x = 4 m a x = 8 m. Calcula las reacciones.",
              "notebook": {
                "model": "Tramo cargado: ℓ = 8 − 4 = 4 m. Resultante: W = 150 N/m · 4 m = 600 N. Posición: x_W = (4 + 8) / 2 = 6 m. R_B = 600 · 6 / 8 = 450 N. R_A = 600 − 450 = 150 N. Comprobación: la carga está en la mitad de B y R_B es mayor; respecto a B, R_A · 8 = 1200 N·m y W · 2 = 1200 N·m.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "mcq",
              "title": "Pon a prueba las dos explicaciones",
              "prompt": "¿Qué afirmación se sostiene con lo que acabas de observar?",
              "choices": [
                {
                  "t": "El peso de la propia viga es una carga más, aplicada en su centro de gravedad.",
                  "ok": true
                },
                {
                  "t": "Sumar las cargas (300 + 900 = 1200 N) y repartirlas a partes iguales: 600 N cada apoyo.",
                  "why": "Las cargas no están colocadas de forma simétrica: la mayor está más cerca de B. Escribe la ecuación de momentos con cada carga en su posición: R_B = (300 · 2 + 900 · 4) / 6 = 700 N."
                }
              ],
              "explain": "Cuando el peso de la viga no es despreciable, se añade al diagrama de cuerpo libre como una fuerza hacia abajo situada en el centro de gravedad de la viga. Si la viga es uniforme (igual en toda su longitud), el centro de gravedad está en su punto medio. Una viga uniforme apoyada en sus extremos reparte su propio peso a partes iguales entre los dos apoyos."
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "Colocar la resultante de una carga que ocupa de x = 4 m a x = 8 m en el centro de la viga, x = 4 m.\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Va en el centro del tramo cargado, no de la viga: (4 + 8) / 2 = 6 m. En x = 4 m ni siquiera hay carga a su izquierda; la resultante debe quedar dentro del tramo cargado y en su mitad.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "Tomar w = 150 N/m como si fuera una fuerza de 150 N.\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "150 N/m son 150 newtons por cada metro. El total depende de cuántos metros estén cargados: W = 150 N/m · 4 m = 600 N. Si las unidades no quedan en newtons, falta multiplicar por la longitud.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "Ignorar el peso de la viga cuando el enunciado lo da.\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Si el enunciado da la masa o el peso de la viga, es una carga más: dibújala en el centro de gravedad. Señal de aviso al comprobar: las reacciones no suman todo lo que pesa el conjunto.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            }
          ],
          "recap": [
            "Varias cargas: R_B = (suma de P · x) / L; R_A = suma de cargas − R_B.",
            "El peso propio de una viga uniforme actúa en su centro.",
            "Carga uniforme: W = w · ℓ en el punto medio del tramo cargado.",
            "La resultante equivalente vale para las reacciones, no para la deformación; si la carga no es uniforme, no va en el punto medio."
          ],
          "practica": {
            "Ejercicios formales": [
              {
                "pregunta": "Una viga ligera de luz 5 m soporta una carga uniforme de 200 N/m en toda su longitud. Calcula la resultante, su posición y las reacciones.",
                "solucion": "W = 200 · 5 = 1000 N, en el centro, x = 2,5 m. Por simetría, R_A = R_B = 500 N (R_B = 1000 · 2,5 / 5 = 500 N)."
              },
              {
                "pregunta": "Viga ligera de luz 4 m con 200 N a 1 m de A y 600 N a 3 m de A. Calcula las reacciones.",
                "solucion": "R_B = (200 · 1 + 600 · 3) / 4 = (200 + 1800) / 4 = 500 N. R_A = 800 − 500 = 300 N. Comprobación respecto a B: 300 · 4 = 1200 y 200 · 3 + 600 · 1 = 1200 N·m."
              },
              {
                "pregunta": "Viga ligera de luz 10 m con tres cargas: 100 N a 2 m, 300 N a 5 m y 200 N a 9 m de A. Calcula las reacciones.",
                "solucion": "R_B = (100 · 2 + 300 · 5 + 200 · 9) / 10 = (200 + 1500 + 1800) / 10 = 350 N. R_A = 600 − 350 = 250 N."
              },
              {
                "pregunta": "¿Cuál es la fuerza total de una carga uniforme de 80 N/m que actúa sobre un tramo de 2,5 m? ¿Dónde se coloca su resultante?",
                "solucion": "W = 80 · 2,5 = 200 N, en el punto medio del tramo cargado."
              },
              {
                "pregunta": "Una carga uniforme ocupa el tramo de x = 1 m a x = 4 m. ¿En qué posición actúa su resultante?",
                "solucion": "x_W = (1 + 4) / 2 = 2,5 m desde A."
              },
              {
                "pregunta": "Unos libros iguales que pesan en total 360 N ocupan toda una balda de 1,2 m. ¿Cuál es la carga por unidad de longitud?",
                "solucion": "w = 360 N / 1,2 m = 300 N/m."
              },
              {
                "pregunta": "Una viga uniforme de luz 6 m pesa 900 N y está apoyada en sus extremos, sin más cargas. ¿Cuánto vale cada reacción?",
                "solucion": "El peso actúa en el centro: R_A = R_B = 450 N."
              },
              {
                "pregunta": "A la viga anterior se le añade una carga de 1200 N en el centro. ¿Cuánto vale cada reacción?",
                "solucion": "Total: 900 + 1200 = 2100 N, todo aplicado en el centro. R_A = R_B = 1050 N."
              },
              {
                "pregunta": "Viga ligera de luz 6 m con una carga uniforme de 100 N/m desde A hasta el centro (de x = 0 a x = 3 m). Calcula las reacciones.",
                "solucion": "W = 100 · 3 = 300 N en x_W = 1,5 m. R_B = 300 · 1,5 / 6 = 75 N. R_A = 300 − 75 = 225 N."
              },
              {
                "pregunta": "«Como la resultante equivalente da las mismas reacciones, también sirve para calcular cuánto se dobla la viga.»",
                "solucion": "Falso. La resultante conserva las fuerzas exteriores y por eso da las reacciones, pero no la forma en que la carga actúa dentro de la viga: la misma fuerza concentrada en un punto la dobla más que repartida."
              }
            ],
            "Problemas con enunciado": [
              {
                "pregunta": "Una balda ligera de luz 0,9 m sostiene 180 N de libros repartidos uniformemente en toda su longitud y una lámpara de 30 N a 0,15 m del soporte B. Calcula la fuerza en cada soporte.",
                "solucion": "Libros: W = 180 N en x = 0,45 m. Lámpara: 30 N en x = 0,9 − 0,15 = 0,75 m. R_B = (180 · 0,45 + 30 · 0,75) / 0,9 = (81 + 22,5) / 0,9 = 115 N. R_A = 210 − 115 = 95 N."
              },
              {
                "pregunta": "Una pasarela uniforme de luz 12 m tiene un peso propio de 3 kN/m. Dos personas, de 0,8 kN y 0,7 kN, están a 3 m y a 9 m del estribo A. Calcula las reacciones en kN.",
                "solucion": "Peso propio: 3 · 12 = 36 kN en x = 6 m. R_B = (36 · 6 + 0,8 · 3 + 0,7 · 9) / 12 = (216 + 2,4 + 6,3) / 12 = 18,725 kN. R_A = 37,5 − 18,725 = 18,775 kN. Las personas apenas modifican el reparto frente al peso propio."
              },
              {
                "pregunta": "Una viga de madera de pino de luz 5 m, de peso despreciable, recibe una carga uniforme de nieve de 400 N/m en toda su longitud. Calcula las reacciones.",
                "solucion": "W = 400 · 5 = 2000 N en el centro. R_A = R_B = 1000 N. El tipo de madera no interviene en las reacciones."
              },
              {
                "pregunta": "Sobre una parte de una viga ligera de 6 m de luz actúa una carga uniforme de 250 N/m. ¿Cuánto valen las reacciones?",
                "solucion": "No se puede calcular: falta saber qué tramo está cargado (dónde empieza y dónde termina). Sin su longitud no se conoce el total, y sin su posición no se conoce el reparto."
              },
              {
                "pregunta": "Un camión está parado sobre un puente de luz 20 m. Su eje delantero transmite 30 kN a 4 m del estribo A y su eje trasero, 50 kN a 8 m de A. ¿Cuánto aumenta la reacción de cada estribo por el camión?",
                "solucion": "R_B = (30 · 4 + 50 · 8) / 20 = (120 + 400) / 20 = 26 kN. R_A = 80 − 26 = 54 kN. El camión está en la mitad de A y carga más ese estribo."
              },
              {
                "pregunta": "Ejercicio de clase: un tablón uniforme de luz 3 m pesa 120 N. Un pintor de 700 N está a 1 m de A y un bote de 80 N a 2,5 m de A. Calcula las reacciones.",
                "solucion": "R_B = (120 · 1,5 + 700 · 1 + 80 · 2,5) / 3 = (180 + 700 + 200) / 3 = 360 N. R_A = 900 − 360 = 540 N. Comprobación respecto a B: 540 · 3 = 1620 y 120 · 1,5 + 700 · 2 + 80 · 0,5 = 180 + 1400 + 40 = 1620 N·m."
              },
              {
                "pregunta": "Una viga ligera de luz 6 m lleva una carga uniforme en toda su longitud. Cada apoyo recibe 750 N. ¿Cuánto vale la carga por unidad de longitud?",
                "solucion": "W = 750 + 750 = 1500 N. w = W / ℓ = 1500 / 6 = 250 N/m."
              },
              {
                "pregunta": "Nerea calcula una viga ligera de 6 m con 100 N/m de x = 0 a x = 3 m y coloca la resultante de 300 N en x = 3 m. Obtiene 150 N en cada apoyo. Escribe una indicación que le permita corregirse.",
                "solucion": "Por ejemplo: «El total está bien, 300 N. Ahora mira dónde hay carga: solo en la mitad izquierda. ¿Puede repartirse por igual? La resultante va en el centro del tramo cargado, x = 1,5 m». Con eso: R_B = 300 · 1,5 / 6 = 75 N y R_A = 225 N."
              },
              {
                "pregunta": "Un depósito de 1 m de largo que pesa 2000 N, lleno de manera uniforme, descansa sobre una viga ligera de luz 4 m ocupando el tramo de x = 0,5 m a x = 1,5 m. Calcula las reacciones.",
                "solucion": "Resultante: 2000 N en x_W = (0,5 + 1,5) / 2 = 1,0 m. R_B = 2000 · 1,0 / 4 = 500 N. R_A = 1500 N."
              },
              {
                "pregunta": "Sobre una balda se pueden colocar 600 N de dos maneras: un solo objeto en el centro o libros repartidos uniformemente de extremo a extremo. Compara las reacciones en los soportes y di si las dos situaciones son iguales para la balda.",
                "solucion": "Las reacciones son iguales en los dos casos: 300 N en cada soporte, porque el total y la posición de su centro coinciden. Para la balda no es lo mismo: la carga concentrada en el centro la dobla más que la repartida. Eso no lo dicen las reacciones."
              }
            ]
          }
        },
        {
          "id": "comprobar-casos-limite-y-cuando-el-modelo-deja-de-servir",
          "title": "Comprobar, casos límite y cuándo el modelo deja de servir",
          "summary": "Comprobar un resultado con una ecuación independiente, resolver vigas con voladizo, interpretar una reacción negativa y reconocer los casos que el modelo de dos apoyos y cargas verticales no resuelve.",
          "icon": "layers",
          "steps": [
            {
              "type": "explain",
              "title": "Observa y predice",
              "body": "Un tablón uniforme de 4 m de largo que pesa 300 N descansa sobre dos básculas: A bajo su extremo izquierdo y B a 3 m de A, de modo que 1 m de tablón sobresale más allá de B. Una persona de 600 N se coloca en tres posiciones. Justo sobre B: A marca 100 N y B marca 800 N. A 0,25 m más allá de B: A marca 50 N y B marca 850 N. A 0,5 m más allá de B: A marca 0 N y B marca 900 N.\n\n(1) ¿Cuánto baja la lectura de A por cada 0,25 m que avanza la persona? (2) ¿Qué ocurrirá si da un paso más, hasta 0,75 m más allá de B? (3) ¿Cómo puede B marcar más de 600 N?",
              "notebook": {
                "model": "(1) Baja 50 N cada 0,25 m. (2) Siguiendo la tendencia, A debería marcar −50 N: el apoyo tendría que tirar del tablón hacia abajo. Una báscula solo puede empujar hacia arriba, así que no puede dar esa fuerza: el extremo A se levanta y el tablón vuelca girando sobre B. (3) B sostiene también el peso del tablón: en la tercera posición marca 900 N, la persona más el tablón entero, porque A ya no sostiene nada.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Un resultado se da por bueno cuando supera una comprobación independiente y una revisión de sentido común.",
              "body": "Rutina de comprobación en cuatro puntos. Primero: las reacciones suman lo mismo que las cargas. Segundo: se cumple la ecuación de momentos respecto a un punto que no se usó para resolver (normalmente el otro apoyo). Tercero: el apoyo más cercano a las cargas mayores recibe más. Cuarto: las unidades son newtons para las fuerzas y metros para las distancias. La primera comprobación sola no basta, porque valores intercambiados también suman lo correcto.\n\n**ecuación independiente**. Ecuación de equilibrio que no se ha utilizado para obtener el resultado y que, por tanto, sirve para comprobarlo.\n\nAplica los cuatro puntos a un resultado deliberadamente intercambiado (por ejemplo, 700 N y 500 N en lugar de 500 N y 700 N): supera el primero y falla el segundo."
            },
            {
              "type": "explain",
              "title": "Una carga situada en un voladizo se trata con las mismas ecuaciones, midiendo su posición desde A.",
              "body": "Un voladizo es la parte de la viga que sobresale más allá de un apoyo. Una carga colocada ahí no está entre los apoyos, pero la ecuación de momentos respecto a A no cambia: R_B · L − P · x = 0, con x medido desde A. Si el voladizo está a la derecha de B, x es mayor que la luz L y resulta R_B mayor que P. Si la carga está a la izquierda de A, su momento respecto a A cambia de signo.\n\n**voladizo**. Tramo de viga que sobresale más allá de un apoyo y cuyo extremo queda libre.\n\nCon una carga en el voladizo derecho, R_B debe salir mayor que la carga. Comprueba con momentos respecto a B, donde la carga del voladizo y las cargas interiores giran en sentidos opuestos."
            },
            {
              "type": "explain",
              "title": "Una reacción negativa significa que el apoyo tendría que tirar hacia abajo; si solo puede empujar, la viga se despega y vuelca.",
              "body": "Las reacciones se dibujaron hacia arriba. Si al resolver una sale negativa, su sentido real es el contrario al supuesto: hacia abajo. Un apoyo en el que la viga simplemente descansa no puede tirar de ella, así que el equilibrio calculado no es posible: la viga se levanta de ese apoyo y vuelca. Si el apoyo sujeta la viga (está atornillada o anclada), el resultado es válido y el valor indica con cuánta fuerza debe retenerla. La situación límite, justo antes del vuelco, es aquella en la que esa reacción vale exactamente cero.\n\n**vuelco**. Giro de la viga alrededor de un apoyo cuando el otro apoyo deja de sostenerla.\n\n**anclaje**. Unión que permite a un apoyo retener la viga también hacia abajo.\n\nPara hallar el límite de vuelco alrededor de B, iguala a cero R_A: quedan solo los momentos respecto a B de las cargas de un lado y de otro, que deben ser iguales."
            },
            {
              "type": "explain",
              "title": "El equilibrio en el plano da tres ecuaciones: con más reacciones desconocidas que ecuaciones, no basta; con menos, la viga no está sujeta.",
              "body": "Para un sólido rígido en el plano hay tres ecuaciones de equilibrio independientes: suma de fuerzas horizontales, suma de fuerzas verticales y suma de momentos. La viga simplemente apoyada tiene exactamente tres reacciones desconocidas (dos en el apoyo fijo y una en el móvil): se dice que es estáticamente determinada. Si se añade un tercer apoyo hay más incógnitas que ecuaciones: es estáticamente indeterminada, y el reparto depende de cómo se deforma la viga, algo que este modelo no contempla. Si, al contrario, los dos apoyos son móviles, nada puede oponerse a un empuje horizontal: la viga es inestable.\n\n**estáticamente determinada (isostática)**. Estructura cuyas reacciones pueden calcularse usando solo las ecuaciones de equilibrio.\n\n**estáticamente indeterminada (hiperestática)**. Estructura con más reacciones desconocidas que ecuaciones de equilibrio.\n\n**inestable**. Estructura cuyos apoyos no impiden todos sus movimientos posibles.\n\nCuenta las reacciones desconocidas (una por cada apoyo móvil, dos por cada apoyo fijo) y compáralas con tres. Con cargas solo verticales, cuenta las reacciones verticales y compáralas con dos."
            },
            {
              "type": "explain",
              "title": "Una carga inclinada se descompone: la parte vertical se reparte como siempre y la parte horizontal la equilibra el apoyo fijo.",
              "body": "Una fuerza inclinada equivale a dos fuerzas, llamadas componentes: una vertical y otra horizontal. La componente vertical se trata como una carga vertical más. La componente horizontal actúa a lo largo de la viga; solo el apoyo fijo puede oponerse a ella, con una reacción horizontal H_A del mismo valor y sentido contrario. La tercera ecuación, suma de fuerzas horizontales igual a cero, da H_A. Si la fuerza se aplica sobre el eje de la viga, su componente horizontal no da momento respecto a los apoyos.\n\n**componentes de una fuerza**. Fuerzas, una horizontal y otra vertical, que juntas equivalen a la fuerza original.\n\n**H_A**. Componente horizontal de la reacción en el apoyo articulado fijo A. Unidad: N.\n\nLas dos componentes deben reconstruir la fuerza: (componente horizontal)² + (componente vertical)² = (fuerza)². Y H_A debe tener sentido contrario al de la componente horizontal de la carga."
            },
            {
              "type": "explain",
              "title": "Las reacciones dicen qué fuerza hace cada apoyo, no si la viga o los apoyos resisten.",
              "body": "Todo el curso trata la viga como un sólido rígido. Con ese modelo se obtiene qué fuerza llega a cada apoyo, que es el primer paso de cualquier cálculo de estructuras. No se obtiene cuánto se dobla la viga, qué esfuerzos soporta por dentro ni si se rompe: eso depende del material, de la forma de la sección y de cómo se distribuye la carga. Tampoco se obtiene si el apoyo, su fijación o el terreno aguantan. Por eso estos cálculos no bastan para decidir si una estructura real es segura.\n\nAnte una pregunta, clasifícala: «¿qué fuerza hace el apoyo?» se responde con este curso; «¿aguantará?», «¿cuánto se hunde?» o «¿dónde rompe?» no. Para esas, el siguiente paso es «Vigas» (materials--beams) y un curso de esfuerzos internos."
            },
            {
              "type": "explain",
              "title": "ΣF_x = 0 ;  ΣF_y = 0 ;  ΣM = 0",
              "body": "Las tres ecuaciones de equilibrio de un sólido rígido en el plano. Para la viga simplemente apoyada: H_A equilibra las componentes horizontales de las cargas; R_A + R_B equilibra las componentes verticales; y los momentos respecto a cualquier punto suman cero.\n\n- **ΣF_x**. Suma de las componentes horizontales de todas las fuerzas, incluida H_A. (N)\n- **ΣF_y**. Suma de las componentes verticales de todas las fuerzas (positivas hacia arriba), incluidas R_A y R_B. (N)\n- **ΣM**. Suma de los momentos de todas las fuerzas respecto a un mismo punto (antihorario positivo). (N·m)\n\nLa viga está en equilibrio.\nTodas las fuerzas están en el plano del dibujo.\nHay como máximo tres reacciones desconocidas.\n\nCon más de tres reacciones desconocidas (por ejemplo, tres apoyos, o dos apoyos fijos con cargas horizontales) las ecuaciones siguen cumpliéndose, pero no bastan para hallar cada reacción. Con apoyos que no impiden todos los movimientos, no hay equilibrio posible ante ciertas cargas."
            },
            {
              "type": "explain",
              "title": "R_A ≥ 0  y  R_B ≥ 0",
              "body": "Condición para que una viga que solo descansa sobre sus apoyos no se despegue de ninguno. El límite de vuelco alrededor de un apoyo se obtiene igualando a cero la reacción del otro.\n\n- **R_A, R_B**. Reacciones verticales calculadas con las ecuaciones de equilibrio, positivas hacia arriba. (N)\n\nLos apoyos solo pueden empujar la viga hacia arriba (la viga está posada, no anclada).\nLas reacciones se han calculado suponiendo que la viga no se mueve.\n\nSi el apoyo está anclado y puede tirar de la viga hacia abajo, una reacción negativa es un resultado válido. Si la carga se aplica de golpe (un salto), el vuelco puede producirse antes de lo que indica este cálculo en reposo."
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Una viga ligera tiene sus apoyos A y B separados 4 m y sobresale 1 m más allá de B. Sostiene 900 N a 2 m de A y 300 N en el extremo del voladizo. Calcula las reacciones y compruébalas.",
              "notebook": {
                "model": "Posiciones desde A: 2 m y 5 m. Momentos respecto a A: R_B · 4 − 900 · 2 − 300 · 5 = 0, luego R_B = (1800 + 1500) / 4 = 825 N. Suma de fuerzas: R_A = 1200 − 825 = 375 N. Comprobación respecto a B: la carga de 900 N, 2 m a la izquierda de B, da +1800 N·m; la de 300 N, 1 m a la derecha de B, da −300 N·m; R_A, 4 m a la izquierda y hacia arriba, da −375 · 4 = −1500 N·m. Suma: 1800 − 300 − 1500 = 0. Las dos reacciones son positivas: la viga no se despega.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "En el tablón de la observación inicial (uniforme, 4 m, 300 N, apoyos en su extremo izquierdo y a 3 m de él), ¿hasta qué distancia más allá de B puede avanzar una persona de 600 N sin que el tablón vuelque?",
              "notebook": {
                "model": "En el límite, R_A = 0 y solo cuentan los momentos respecto a B. El peso del tablón actúa en su centro, a 2 m de A, es decir, 1 m a la izquierda de B: 300 · 1 = 300 N·m en sentido antihorario. La persona, a una distancia d a la derecha de B: 600 · d en sentido horario. Igualando: 600 · d = 300, luego d = 0,5 m. Coincide con la tabla: a 0,5 m la báscula A marca 0 N. Es un cálculo en reposo y sin margen: sirve para entender el fenómeno, no para decidir hasta dónde se puede pisar un tablón real.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Sobre el centro de una viga ligera de luz 4 m actúa una fuerza inclinada de 500 N cuyas componentes son 400 N hacia abajo y 300 N hacia la derecha. Calcula todas las reacciones.",
              "notebook": {
                "model": "Comprobación de las componentes: 300² + 400² = 90 000 + 160 000 = 250 000 = 500². Vertical: 400 N en el centro, a partes iguales: R_A = R_B = 200 N. Horizontal: solo el apoyo fijo A puede equilibrarla: H_A = 300 N hacia la izquierda. La componente horizontal actúa a lo largo del eje de la viga y no da momento respecto a A ni a B. Comprobación: fuerzas verticales, 200 + 200 − 400 = 0; fuerzas horizontales, 300 − 300 = 0.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "mcq",
              "title": "Pon a prueba las dos explicaciones",
              "prompt": "¿Qué afirmación se sostiene con lo que acabas de observar?",
              "choices": [
                {
                  "t": "Para una carga de 1000 N situada 1 m más allá de B en una viga de luz 5 m: «R_B = 1000 · 1 / 5 = 200 N».",
                  "why": "La ecuación de momentos respecto a A necesita la distancia a A: 5 + 1 = 6 m. R_B = 1000 · 6 / 5 = 1200 N. Señal de aviso: una carga en el voladizo carga el apoyo vecino con más que su propio peso, nunca con menos."
                },
                {
                  "t": "Una carga situada en un voladizo se trata con las mismas ecuaciones, midiendo su posición desde A.",
                  "ok": true
                }
              ],
              "explain": "Un voladizo es la parte de la viga que sobresale más allá de un apoyo. Una carga colocada ahí no está entre los apoyos, pero la ecuación de momentos respecto a A no cambia: R_B · L − P · x = 0, con x medido desde A. Si el voladizo está a la derecha de B, x es mayor que la luz L y resulta R_B mayor que P. Si la carga está a la izquierda de A, su momento respecto a A cambia de signo."
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«Me sale R_A = −200 N; como una fuerza no puede ser negativa, tomo 200 N.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "El signo es información: la reacción real apunta hacia abajo. Pregúntate si ese apoyo puede tirar de la viga. Si está anclado, debe retenerla con 200 N; si la viga solo descansa en él, se levantará y volcará.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "En una viga con tres apoyos y una carga de 900 N: «300 N a cada apoyo».\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Comprueba si es la única posibilidad: busca otro trío de valores que también cumpla la suma de fuerzas y la de momentos. Si hay varios, el equilibrio no decide. El reparto real depende de cómo se deforma la viga y de la altura exacta de los apoyos.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«Las reacciones salen 500 N y 700 N, así que la viga aguanta.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Las reacciones salen igual para una viga de acero que para una de cartón: el cálculo no usa ni el material ni la sección. Solo dicen qué fuerza llega a cada apoyo. Si la viga resiste o cuánto se dobla es otra pregunta, que este curso no responde.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            }
          ],
          "recap": [
            "Comprobar siempre: suma de reacciones, momentos respecto a otro punto, apoyo más cargado y unidades.",
            "Carga en voladizo: mismas ecuaciones con x medido desde A; el apoyo vecino recibe más que la carga.",
            "Reacción negativa: el apoyo tendría que tirar hacia abajo; sin anclaje, la viga vuelca. Límite: reacción igual a cero.",
            "Tres ecuaciones en el plano: tres incógnitas como máximo. Con tres apoyos el equilibrio no basta; con dos apoyos móviles la viga es inestable.",
            "Carga inclinada: la parte horizontal la equilibra el apoyo fijo.",
            "Las reacciones no dicen si la viga resiste: no sirven por sí solas para decidir sobre una estructura real."
          ],
          "practica": {
            "Ejercicios formales": [
              {
                "pregunta": "Al resolver una viga, una reacción que se había dibujado hacia arriba resulta negativa. ¿Qué significa?",
                "solucion": "Que su sentido real es el contrario: el apoyo tendría que tirar de la viga hacia abajo. Solo es posible si el apoyo la retiene (anclaje); si la viga solo descansa en él, se despega y vuelca."
              },
              {
                "pregunta": "Viga ligera de luz 4 m con 400 N a 1 m de A y 800 N a 3 m de A. Se propone R_A = 700 N y R_B = 500 N. Aplica la rutina de comprobación.",
                "solucion": "La suma es correcta (1200 N). Momentos respecto a A: R_B · 4 = 2000 N·m, pero 400 · 1 + 800 · 3 = 2800 N·m: no se cumple. Además, la carga mayor está cerca de B y la propuesta da más a A. Lo correcto: R_B = 2800 / 4 = 700 N y R_A = 500 N."
              },
              {
                "pregunta": "Una viga ligera tiene sus apoyos separados 5 m y sobresale más allá de B. Una carga de 1000 N actúa 1 m más allá de B. Calcula las reacciones.",
                "solucion": "Posición desde A: 6 m. R_B = 1000 · 6 / 5 = 1200 N. R_A = 1000 − 1200 = −200 N: el apoyo A debe retener la viga hacia abajo con 200 N. Comprobación respecto a B: R_A · 5 = −1000 N·m compensa a la carga, 1000 · 1 = 1000 N·m."
              },
              {
                "pregunta": "¿Cuántas ecuaciones de equilibrio independientes hay para un sólido rígido en el plano y cuántas reacciones desconocidas tiene una viga simplemente apoyada?",
                "solucion": "Tres ecuaciones (fuerzas horizontales, fuerzas verticales y momentos) y tres reacciones (H_A y R_A en el apoyo fijo, R_B en el móvil). Por eso se pueden calcular todas."
              },
              {
                "pregunta": "Una viga con cargas verticales descansa sobre tres apoyos. ¿Pueden hallarse las tres reacciones verticales solo con las ecuaciones de equilibrio?",
                "solucion": "No. Con cargas verticales solo hay dos ecuaciones útiles (fuerzas verticales y momentos) para tres incógnitas. La viga es estáticamente indeterminada."
              },
              {
                "pregunta": "Sobre una viga simplemente apoyada actúa una fuerza de 260 N cuyas componentes son 240 N hacia abajo y 100 N hacia la izquierda. ¿Qué reacción horizontal aparece y en qué apoyo?",
                "solucion": "En el apoyo articulado fijo: H_A = 100 N hacia la derecha. El apoyo móvil no da reacción horizontal. (Comprobación de las componentes: 100² + 240² = 67 600 = 260².)"
              },
              {
                "pregunta": "Un tablón uniforme de 300 N tiene su centro 1 m por dentro del apoyo B y sobresale más allá de él. ¿Hasta qué distancia de B puede colocarse en el voladizo una carga de 500 N antes del vuelco?",
                "solucion": "En el límite R_A = 0 y los momentos respecto a B se igualan: 500 · d = 300 · 1, luego d = 0,6 m."
              },
              {
                "pregunta": "«En una viga en equilibrio con cargas verticales, una de las reacciones puede ser mayor que la suma de todas las cargas.»",
                "solucion": "Verdadero, si la otra reacción es negativa (apoyo anclado y carga en un voladizo). La suma de las dos reacciones sigue siendo igual a la suma de las cargas: por ejemplo, 1200 N y −200 N para una carga de 1000 N."
              },
              {
                "pregunta": "Una viga descansa sobre dos apoyos móviles y recibe un pequeño empuje horizontal. ¿Qué ocurre y por qué?",
                "solucion": "La viga se desplaza: ningún apoyo móvil puede dar una reacción horizontal, así que la suma de fuerzas horizontales no puede ser cero. Es inestable; hace falta que uno de los apoyos sea fijo."
              },
              {
                "pregunta": "Nombra dos cosas que el cálculo de reacciones no permite saber.",
                "solucion": "Por ejemplo: cuánto se dobla la viga y si se rompe (dependen del material y de la sección); y si los apoyos, sus fijaciones o el terreno soportan las fuerzas que reciben."
              }
            ],
            "Problemas con enunciado": [
              {
                "pregunta": "Un trampolín ligero de 3,0 m está anclado en su extremo A y pasa sobre un apoyo B situado a 1,2 m de A. Una saltadora de 700 N está quieta en el extremo libre. Calcula las fuerzas en B y en A.",
                "solucion": "Posición de la saltadora desde A: 3,0 m. R_B = 700 · 3,0 / 1,2 = 1750 N hacia arriba. R_A = 700 − 1750 = −1050 N: el anclaje tira del trampolín hacia abajo con 1050 N. Comprobación respecto a B: 1050 · 1,2 = 1260 N·m y 700 · 1,8 = 1260 N·m."
              },
              {
                "pregunta": "Ejercicio de clase: un tablón uniforme de 5 m que pesa 250 N está posado sobre dos caballetes, uno bajo su extremo izquierdo y otro a 4 m de él. ¿A qué distancia más allá del segundo caballete estaría el límite de vuelco para una persona de 800 N?",
                "solucion": "El centro del tablón está a 2,5 m del extremo, es decir, 1,5 m por dentro del caballete B. Límite: 800 · d = 250 · 1,5 = 375 N·m, luego d = 0,47 m (0,469 m). Es un límite teórico en reposo, sin margen de seguridad: no es una indicación para pisar un tablón real."
              },
              {
                "pregunta": "Un tablón posado sobre dos apoyos sobresale 1 m más allá del apoyo B. ¿Puede una persona de 700 N llegar hasta el extremo sin que vuelque?",
                "solucion": "No se puede saber con estos datos. Faltan el peso del tablón y la posición de su centro de gravedad respecto a B (o su longitud total y si es uniforme), además de cualquier otra carga situada entre los apoyos. Con ellos se compararían los momentos respecto a B."
              },
              {
                "pregunta": "Una viga ligera con apoyos separados 6 m sobresale 1,5 m más allá de B. En el extremo del voladizo cuelga una carga de 2 kN. Calcula las reacciones e indica qué debe cumplir el apoyo A.",
                "solucion": "Posición desde A: 7,5 m. R_B = 2 · 7,5 / 6 = 2,5 kN. R_A = 2 − 2,5 = −0,5 kN. El apoyo A debe retener la viga hacia abajo con 0,5 kN (anclaje o contrapeso); si la viga solo estuviera posada, se levantaría de A."
              },
              {
                "pregunta": "Una viga uniforme de luz 4 m pesa 500 N. Una cuerda atada a su centro tira de ella con 200 N, hacia arriba y hacia la derecha, formando 60° con la horizontal. Calcula todas las reacciones. (sen 60° = 0,866; cos 60° = 0,5)",
                "solucion": "Componentes de la cuerda: vertical, 200 · 0,866 = 173,2 N hacia arriba; horizontal, 200 · 0,5 = 100 N hacia la derecha. Carga vertical neta en el centro: 500 − 173,2 = 326,8 N hacia abajo; a partes iguales, R_A = R_B = 163,4 N. Horizontal: H_A = 100 N hacia la izquierda, en el apoyo fijo."
              },
              {
                "pregunta": "En una práctica, las cargas colocadas sobre una viga suman 2000 N, pero los sensores de los dos apoyos suman 2600 N. La viga está en reposo. ¿Qué explicación es la más probable?",
                "solucion": "Falta una carga de 600 N en la lista: lo más probable es el peso propio de la viga (unos 61 kg). En reposo las reacciones suman siempre todas las cargas, así que la diferencia es una fuerza no contada."
              },
              {
                "pregunta": "Una viga ligera de 12 cm de canto tiene sus apoyos separados 4 m y sobresale 1 m más allá de B. En el extremo del voladizo actúa una carga de 600 N. Calcula las reacciones.",
                "solucion": "Posición desde A: 5 m. R_B = 600 · 5 / 4 = 750 N. R_A = 600 − 750 = −150 N (A debe sujetar la viga hacia abajo). El canto de la viga no interviene en las reacciones."
              },
              {
                "pregunta": "Sobre una tabla ligera posada en dos apoyos hay un saco de 300 N situado 1,5 m por dentro del apoyo B y una caja de 450 N situada 1,0 m más allá de B, en el voladizo. ¿Está la tabla a punto de volcar? ¿Cuánto vale la reacción en B?",
                "solucion": "Momentos respecto a B: saco, 300 · 1,5 = 450 N·m; caja, 450 · 1,0 = 450 N·m. Son iguales: R_A = 0, la tabla está justo en el límite de vuelco. Toda la carga recae en B: R_B = 750 N."
              },
              {
                "pregunta": "Una viga de 4 m descansa sobre tres apoyos, en x = 0, 2 y 4 m, y sostiene 900 N justo en el centro. Tres personas proponen como reacciones (0, 900, 0), (450, 0, 450) y (300, 300, 300) newtons. ¿Cuáles cumplen el equilibrio? ¿Qué se deduce?",
                "solucion": "Las tres suman 900 N. Momentos respecto al primer apoyo (la carga da 900 · 2 = 1800 N·m): 900 · 2 = 1800; 450 · 4 = 1800; 300 · 2 + 300 · 4 = 1800. Las tres cumplen las dos ecuaciones. Se deduce que el equilibrio no basta para decidir: la viga es estáticamente indeterminada y el reparto real depende de su deformación y de los apoyos."
              },
              {
                "pregunta": "Sara calcula que los dos soportes de una balda reciben 200 N y 250 N, y lee que cada soporte admite 400 N. Concluye que la balda es segura. ¿Qué le falta por considerar?",
                "solucion": "Solo ha comprobado la fuerza en los soportes. No ha comprobado si la balda resiste y cuánto se dobla con esa carga, ni si las fijaciones a la pared y la propia pared aguantan, ni los márgenes de seguridad. El cálculo de reacciones es un primer paso, no una garantía."
              }
            ]
          }
        }
      ]
    }
  ],
  "examen": [
    {
      "pregunta": "Para un estudio de posturas, una persona se tumba inmóvil sobre una tabla ligera de 2,0 m colocada sobre dos básculas, una bajo cada extremo. La cabeza queda sobre el extremo A. La báscula A marca 380 N y la báscula B marca 320 N. ¿Cuánto pesa la persona y a qué distancia de la cabeza está su centro de gravedad?",
      "variante": "Aplicación razonada",
      "solucion": "Peso: 380 + 320 = 700 N. Momentos respecto a A, con el peso a una distancia x de A: 320 · 2,0 − 700 · x = 0, luego x = 640 / 700 = 0,91 m (0,914 m) desde la cabeza. Coherente: la báscula A marca más y el centro de gravedad queda más cerca de A que el centro de la tabla (1,0 m).\n\n**Criterios de corrección**\n1 punto: peso total, 700 N, como suma de lecturas.\n2 puntos: ecuación de momentos correcta con la posición como incógnita.\n1 punto: 0,91 m desde la cabeza, con unidad y comentario de coherencia (más cerca de A).",
      "leccion": "el-momento-de-una-fuerza-por-que-importa-donde-se-aplica"
    },
    {
      "pregunta": "Un carro con su carga pesa 12 kN y puede desplazarse por una viga carril de 10 m apoyada en dos pilares, A y B. En el ejercicio se fija que el pilar B no debe recibir del carro más de 9 kN. ¿Hasta qué distancia del pilar A puede acercarse el carro al pilar B? No tengas en cuenta el peso de la viga.",
      "variante": "Aplicación razonada",
      "solucion": "Reacción en B debida al carro: R_B = 12 · a / 10, con a la distancia del carro a A. Condición: 12 · a / 10 ≤ 9, luego a ≤ 7,5 m. El carro puede situarse hasta 7,5 m de A (a 2,5 m de B). Comprobación: en a = 7,5 m, R_B = 9 kN y R_A = 3 kN.\n\n**Criterios de corrección**\n2 puntos: expresión de la reacción en B en función de la posición del carro.\n1 punto: planteamiento de la condición límite.\n1 punto: 7,5 m desde A (o 2,5 m de B), con unidad.",
      "leccion": "las-dos-condiciones-juntas-reacciones-con-una-carga-puntual"
    },
    {
      "pregunta": "Una balda ligera de 1,6 m descansa en dos soportes, A y B, situados en sus extremos. Desde A hasta 0,5 m hay libros que cargan 240 N por metro. Desde 1,0 m hasta el extremo B hay carpetas que cargan 150 N por metro. El tramo central está vacío. ¿Qué fuerza hace cada soporte?",
      "variante": "Aplicación razonada",
      "solucion": "Libros: 240 N/m · 0,5 m = 120 N, en el centro de su tramo, x = 0,25 m. Carpetas: tramo de 1,0 a 1,6 m, 0,6 m de largo; 150 · 0,6 = 90 N en x = 1,3 m. Momentos respecto a A: R_B · 1,6 = 120 · 0,25 + 90 · 1,3 = 30 + 117 = 147 N·m, luego R_B = 91,9 N (91,875 N). R_A = 210 − 91,875 = 118,1 N (118,125 N). Comprobación respecto a B: 118,125 · 1,6 = 189 N·m y 120 · 1,35 + 90 · 0,3 = 162 + 27 = 189 N·m.\n\n**Criterios de corrección**\n1 punto: totales de cada carga, 120 N y 90 N.\n1 punto: posiciones de las resultantes, 0,25 m y 1,3 m.\n1 punto: ecuación de momentos y R_B = 91,9 N.\n1 punto: R_A = 118,1 N y alguna comprobación.",
      "leccion": "varias-cargas-peso-propio-y-carga-repartida"
    },
    {
      "pregunta": "Un tablón uniforme de 200 N descansa sobre un apoyo articulado fijo A y un apoyo móvil B, sobre suelo horizontal, y sostiene una caja de 500 N. Un compañero dibuja el diagrama de cuerpo libre del tablón con estas flechas: (1) 500 N hacia abajo en la posición de la caja; (2) en A, una flecha hacia arriba «R_A» y otra hacia abajo «fuerza del tablón sobre el apoyo»; (3) en B, una flecha hacia arriba «R_B» y una flecha horizontal «H_B». No hay más flechas. Señala los tres errores, explica cada uno e indica cuánto deben sumar R_A y R_B.",
      "variante": "Aplicación razonada",
      "solucion": "Error 1: falta el peso propio del tablón, 200 N hacia abajo en su centro (el tablón es uniforme). Error 2: la «fuerza del tablón sobre el apoyo» actúa sobre el apoyo, no sobre el tablón; no pertenece a este diagrama (en A solo va la reacción del apoyo sobre el tablón). Error 3: un apoyo móvil sobre suelo horizontal solo da reacción vertical; H_B no puede existir. La componente horizontal solo podría aparecer en el apoyo fijo A, y con cargas verticales vale cero. Suma de reacciones: R_A + R_B = 500 + 200 = 700 N.\n\n**Criterios de corrección**\n1 punto por cada error identificado y explicado (peso propio ausente; fuerza que actúa sobre otro cuerpo; reacción horizontal imposible en el apoyo móvil).\n1 punto: suma de reacciones, 700 N.",
      "leccion": "que-sostiene-a-la-viga-cargas-apoyos-y-diagrama-de-cuerpo-libre"
    },
    {
      "pregunta": "Un tablón uniforme de 3,0 m que pesa 180 N está posado, sin sujeción, sobre dos apoyos situados a 0,5 m de cada extremo. (a) Un niño de 300 N se sienta en el extremo derecho: ¿se mantiene el tablón apoyado en los dos apoyos? (b) ¿Y si se sienta ahí un adulto de 800 N? (c) ¿Cuál es el mayor peso que puede colocarse en ese extremo sin que el tablón se levante? Es un cálculo teórico, en reposo.",
      "variante": "Aplicación razonada",
      "solucion": "Posiciones desde el apoyo izquierdo A: luz L = 2,0 m; centro del tablón a 1,0 m; extremo derecho a 2,5 m (0,5 m más allá de B). (a) R_B = (180 · 1,0 + 300 · 2,5) / 2,0 = 930 / 2 = 465 N; R_A = 480 − 465 = 15 N. Es positiva: sigue apoyado en los dos, aunque A casi no carga. (b) R_B = (180 + 800 · 2,5) / 2,0 = 1090 N; R_A = 980 − 1090 = −110 N. Sin sujeción, el apoyo A no puede tirar hacia abajo: el tablón se levanta de A y vuelca sobre B. (c) Límite R_A = 0: momentos respecto a B, 180 · 1,0 = W · 0,5, luego W = 360 N.\n\n**Criterios de corrección**\n1 punto: geometría correcta (luz de 2,0 m, centro a 1,0 m de A, extremo 0,5 m más allá de B).\n1 punto: (a) R_A = 15 N, sigue apoyado.\n1 punto: (b) R_A = −110 N interpretado como despegue y vuelco, no como error.\n1 punto: (c) 360 N con la condición R_A = 0.",
      "leccion": "comprobar-casos-limite-y-cuando-el-modelo-deja-de-servir"
    },
    {
      "pregunta": "Un bulto de 600 N está sobre una tabla ligera de 5 m apoyada por sus extremos en dos básculas. La báscula A marca exactamente el doble que la báscula B. ¿Dónde está el bulto?",
      "variante": "Aplicación razonada",
      "solucion": "R_A + R_B = 600 N y R_A = 2 · R_B, luego 3 · R_B = 600: R_B = 200 N y R_A = 400 N. Posición: a = R_B · L / P = 200 · 5 / 600 = 1,67 m desde A (un tercio de la luz). Coherente: el bulto está dos veces más cerca de A que de B (1,67 m frente a 3,33 m) y A recibe el doble.\n\n**Criterios de corrección**\n2 puntos: reacciones de 400 N y 200 N a partir de las dos condiciones.\n1 punto: ecuación de momentos para la posición.\n1 punto: 1,67 m desde A (o un tercio de la luz).",
      "leccion": "las-dos-condiciones-juntas-reacciones-con-una-carga-puntual"
    },
    {
      "pregunta": "Un banco largo se modela como una viga ligera de 4 m sobre tres apoyos, en x = 0 m, x = 2 m y x = 4 m. Una persona de 900 N se sienta en x = 1 m. Itziar afirma que las fuerzas en los apoyos son 450 N, 450 N y 0 N. Jon afirma que son 675 N, 0 N y 225 N. ¿Quién tiene razón? Justifica tu respuesta con cálculos.",
      "variante": "Aplicación razonada",
      "solucion": "Ninguno puede demostrarlo. Las dos propuestas suman 900 N. Momentos respecto al primer apoyo (la carga da 900 · 1 = 900 N·m): Itziar, 450 · 2 + 0 · 4 = 900 N·m; Jon, 0 · 2 + 225 · 4 = 900 N·m. Ambas cumplen las dos ecuaciones de equilibrio, igual que otras muchas (por ejemplo, 600 N, 150 N y 150 N). Hay tres reacciones verticales desconocidas y solo dos ecuaciones: el banco es estáticamente indeterminado. El reparto real depende de cómo se deforma el banco y de la altura exacta de los apoyos, y no puede obtenerse solo con el equilibrio.\n\n**Criterios de corrección**\n1 punto: comprueba la suma de fuerzas de las dos propuestas.\n1 punto: comprueba los momentos de las dos propuestas.\n2 puntos: concluye que el equilibrio no decide (más incógnitas que ecuaciones) y que hace falta información sobre la deformación. Elegir a una de las dos personas: como máximo 2 puntos en total.",
      "leccion": "comprobar-casos-limite-y-cuando-el-modelo-deja-de-servir"
    },
    {
      "pregunta": "Una viga uniforme de 80 kg y 4 m de luz, apoyada en sus extremos A y B, sostiene un motor de 150 kg situado a 1 m del apoyo B. ¿Qué fuerza hace cada apoyo?",
      "variante": "Aplicación razonada",
      "solucion": "Pesos: viga, 80 · 9,8 = 784 N en el centro (x = 2 m); motor, 150 · 9,8 = 1470 N en x = 4 − 1 = 3 m. R_B = (784 · 2 + 1470 · 3) / 4 = (1568 + 4410) / 4 = 1494,5 N. R_A = 2254 − 1494,5 = 759,5 N. Comprobación respecto a B: 759,5 · 4 = 3038 N·m y 784 · 2 + 1470 · 1 = 3038 N·m.\n\n**Criterios de corrección**\n1 punto: conversión de las dos masas a pesos (784 N y 1470 N).\n1 punto: peso propio en el centro y motor a 3 m de A.\n1 punto: R_B = 1494,5 N.\n1 punto: R_A = 759,5 N y comprobación.",
      "leccion": "varias-cargas-peso-propio-y-carga-repartida"
    },
    {
      "pregunta": "Un cable tira del centro de una viga ligera simplemente apoyada de 6 m de luz, hacia abajo y hacia la derecha, con 1000 N y formando 30° con la vertical. El apoyo A es articulado fijo y el B es móvil. Calcula todas las fuerzas que hacen los apoyos. (sen 30° = 0,5; cos 30° = 0,866)",
      "variante": "Aplicación razonada",
      "solucion": "Componentes del tirón: vertical, 1000 · cos 30° = 866 N hacia abajo; horizontal, 1000 · sen 30° = 500 N hacia la derecha. La componente vertical actúa en el centro: R_A = R_B = 433 N hacia arriba. La horizontal la equilibra el apoyo fijo: H_A = 500 N hacia la izquierda. El apoyo móvil B no da fuerza horizontal. Comprobación: 433 + 433 = 866 N; 866² + 500² ≈ 1000².\n\n**Criterios de corrección**\n1 punto: componentes de 866 N y 500 N, bien asignadas (el ángulo se da respecto a la vertical).\n1 punto: R_A = R_B = 433 N.\n1 punto: H_A = 500 N en el apoyo fijo, con su sentido.\n1 punto: afirma que B no da fuerza horizontal.",
      "leccion": "comprobar-casos-limite-y-cuando-el-modelo-deja-de-servir"
    },
    {
      "pregunta": "Un tablón uniforme de 4 m descansa por sus extremos en dos básculas. Con una persona de pie justo sobre la báscula A, las lecturas son 820 N en A y 120 N en B. ¿Qué marcará cada báscula cuando la persona esté a 3 m de A?",
      "variante": "Aplicación razonada",
      "solucion": "Con la persona sobre A, su peso baja entero por A; la báscula B solo recibe la mitad del peso del tablón: tablón = 2 · 120 = 240 N. Persona = 820 − 120 = 700 N. Con la persona a 3 m de A: R_B = (240 · 2 + 700 · 3) / 4 = (480 + 2100) / 4 = 645 N. R_A = 940 − 645 = 295 N. Comprobación: por partes, tablón 120 + 120; persona 175 a A y 525 a B.\n\n**Criterios de corrección**\n1 punto: peso del tablón, 240 N, razonado.\n1 punto: peso de la persona, 700 N.\n1 punto: ecuación de momentos con las dos cargas.\n1 punto: 295 N en A y 645 N en B.",
      "leccion": "varias-cargas-peso-propio-y-carga-repartida"
    }
  ],
  "fuentes": [
    {
      "title": "Física universitaria volumen 1, §12.1 Condiciones para el equilibrio estático",
      "url": "https://openstax.org/books/f%C3%ADsica-universitaria-volumen-1/pages/12-1-condiciones-para-el-equilibrio-estatico"
    },
    {
      "title": "Física universitaria volumen 1, §12.2 Ejemplos de equilibrio estático",
      "url": "https://openstax.org/books/f%C3%ADsica-universitaria-volumen-1/pages/12-2-ejemplos-de-equilibrio-estatico"
    },
    {
      "title": "University Physics Volume 1, §12.1 Conditions for Static Equilibrium",
      "url": "https://openstax.org/books/university-physics-volume-1/pages/12-1-conditions-for-static-equilibrium"
    },
    {
      "title": "Engineering Statics: Open and Interactive, §4.1 Moment of Force",
      "url": "https://engineeringstatics.org/moment-of-force.html"
    },
    {
      "title": "Engineering Statics: Open and Interactive, §5.2 Free-Body Diagrams",
      "url": "https://engineeringstatics.org/Chapter_05-free-body-diagrams.html"
    },
    {
      "title": "Engineering Statics: Open and Interactive, §5.3 Equations of Equilibrium y §5.4 2D Rigid Body Equilibrium",
      "url": "https://engineeringstatics.org/Chapter_05-2d-rigid-body-equilibrium.html"
    },
    {
      "title": "Engineering Statics: Open and Interactive, §5.6 Stability and Determinacy",
      "url": "https://engineeringstatics.org/Chapter_05-stability-and-determinacy.html"
    },
    {
      "title": "Engineering Statics: Open and Interactive, §7.8 Distributed Loads",
      "url": "https://engineeringstatics.org/distributed-loads.html"
    }
  ]
};
