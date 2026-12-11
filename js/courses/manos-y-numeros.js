import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "manos-y-numeros",
  "title": "Colecciones, posiciones y primeros recorridos",
  "stage": "Entrada a la escuela",
  "standalone": true,
  "subject": "math",
  "cover": "numbers",
  "level": "Básico",
  "tagline": "Ver una cantidad de un vistazo · Entregar exactamente una cantidad · Ordenar con un punto de partida común",
  "description": "Mira estos puntos: ● ● arriba y ● debajo. ¿Qué número dirías antes de contarlos?",
  "chapters": [
    {
      "title": "Colecciones, posiciones y primeros recorridos",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Ver una cantidad de un vistazo",
          "icon": "layers",
          "summary": "Mira estos puntos: ● ● arriba y ● debajo. ¿Qué número dirías antes de contarlos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Ver una cantidad de un vistazo",
              "body": "Mira estos puntos: ● ● arriba y ● debajo. ¿Qué número dirías antes de contarlos?"
            },
            {
              "type": "explain",
              "title": "Ver una cantidad de un vistazo",
              "kicker": "Cómo se resuelve",
              "body": "Arriba ves una pareja. El punto de abajo añade uno. Dos y uno hacen tres. Levanta tres dedos para representar la misma cantidad.",
              "after": "Una cantidad se puede mostrar con objetos, dedos, puntos, palabras o una cifra."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Una tarjeta muestra dos parejas de puntos. ¿Qué cifra pondrías debajo?",
              "choices": [
                {
                  "t": "2",
                  "why": "Dos es el número de parejas. Cada pareja contiene dos puntos."
                },
                {
                  "t": "4",
                  "ok": true
                }
              ],
              "explain": "Dos puntos y otros dos forman cuatro."
            }
          ],
          "recap": [
            "Una cantidad se puede mostrar con objetos, dedos, puntos, palabras o una cifra."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Entregar exactamente una cantidad",
          "icon": "layers",
          "summary": "Te piden cuatro fichas de una caja llena. ¿Cómo sabes cuándo parar?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Entregar exactamente una cantidad",
              "body": "Te piden cuatro fichas de una caja llena. ¿Cómo sabes cuándo parar?"
            },
            {
              "type": "explain",
              "title": "Entregar exactamente una cantidad",
              "kicker": "Cómo se resuelve",
              "body": "Mueve una ficha cada vez a un montón nuevo. Al moverlas di uno, dos, tres, cuatro. Detente al decir cuatro. Recuenta solo el montón nuevo.",
              "after": "Contar exige una palabra por objeto. La última palabra da el total de la colección."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Has apartado tres tapones y te piden cinco. ¿Cuántos añades?",
              "choices": [
                {
                  "t": "Dos",
                  "ok": true
                },
                {
                  "t": "Cinco",
                  "why": "Los tres que ya apartaste también cuentan."
                }
              ],
              "explain": "Añade uno para llegar a cuatro y otro para llegar a cinco."
            }
          ],
          "recap": [
            "Contar exige una palabra por objeto. La última palabra da el total de la colección."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Ordenar con un punto de partida común",
          "icon": "layers",
          "summary": "Tres cintas se apoyan a distintas alturas. ¿Cómo encuentras la más larga?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Ordenar con un punto de partida común",
              "body": "Tres cintas se apoyan a distintas alturas. ¿Cómo encuentras la más larga?"
            },
            {
              "type": "explain",
              "title": "Ordenar con un punto de partida común",
              "kicker": "Cómo se resuelve",
              "body": "Coloca un extremo de cada cinta en la misma línea. Estíralas sin tirar de ellas. La que llega más lejos es la más larga. Ordena las otras dos igual.",
              "after": "Ordenar por una magnitud es colocar los objetos de menor a mayor o al revés según esa característica."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "De derecha a izquierda ves un vaso, una taza y un plato. ¿Qué objeto está entre los otros dos?",
              "choices": [
                {
                  "t": "El vaso",
                  "why": "El vaso está en un extremo."
                },
                {
                  "t": "La taza",
                  "ok": true
                }
              ],
              "explain": "La taza tiene un objeto a cada lado."
            }
          ],
          "recap": [
            "Ordenar por una magnitud es colocar los objetos de menor a mayor o al revés según esa característica."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Dar y seguir un recorrido",
          "icon": "layers",
          "summary": "Estás delante de una silla mirando hacia la puerta. Te piden poner una pelota debajo de la silla. ¿Dónde la dejarás?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Dar y seguir un recorrido",
              "body": "Estás delante de una silla mirando hacia la puerta. Te piden poner una pelota debajo de la silla. ¿Dónde la dejarás?"
            },
            {
              "type": "explain",
              "title": "Dar y seguir un recorrido",
              "kicker": "Cómo se resuelve",
              "body": "Busca el asiento y pon la pelota entre el suelo y el asiento. Comprueba agachándote para ver dónde quedó.",
              "after": "Dentro, debajo y detrás describen posiciones respecto de otro objeto. Cerca y lejos requieren un lugar de referencia."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Sales de un aro, rodeas una caja y vuelves a entrar en el aro. ¿Dónde acabas?",
              "choices": [
                {
                  "t": "Dentro del aro",
                  "ok": true
                },
                {
                  "t": "Detrás de la caja",
                  "why": "Rodear la caja fue un paso intermedio."
                }
              ],
              "explain": "La última instrucción fija la posición final."
            }
          ],
          "recap": [
            "Dentro, debajo y detrás describen posiciones respecto de otro objeto. Cerca y lejos requieren un lugar de referencia."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Antes, después y cuánto dura",
          "icon": "layers",
          "summary": "Dos canciones empiezan a la vez. La primera termina y la segunda sigue. ¿Cuál dura más?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Antes, después y cuánto dura",
              "body": "Dos canciones empiezan a la vez. La primera termina y la segunda sigue. ¿Cuál dura más?"
            },
            {
              "type": "explain",
              "title": "Antes, después y cuánto dura",
              "kicker": "Cómo se resuelve",
              "body": "Recuerda el mismo comienzo. Cuando la primera acaba, la segunda todavía ocupa más tiempo. Por eso dura más.",
              "after": "La duración es el tiempo transcurrido entre el comienzo y el final."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Dos cuentos terminan a la vez. El cuento del gato empezó antes. ¿Cuál duró más?",
              "choices": [
                {
                  "t": "Duran igual",
                  "why": "Coincidir al terminar no significa que empezaran juntos."
                },
                {
                  "t": "El del gato",
                  "ok": true
                }
              ],
              "explain": "El cuento del gato ya estaba en marcha cuando empezó el otro."
            }
          ],
          "recap": [
            "La duración es el tiempo transcurrido entre el comienzo y el final."
          ]
        },
        {
          "id": "unidad-6",
          "title": "Inventar una regla",
          "icon": "layers",
          "summary": "Haz un collar con esta regla: una cuenta grande y dos pequeñas. Ya tienes grande, pequeña, pequeña, grande. ¿Qué pondrías ahora?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Inventar una regla",
              "body": "Haz un collar con esta regla: una cuenta grande y dos pequeñas. Ya tienes grande, pequeña, pequeña, grande. ¿Qué pondrías ahora?"
            },
            {
              "type": "explain",
              "title": "Inventar una regla",
              "kicker": "Cómo se resuelve",
              "body": "Encuentra dónde empieza de nuevo el grupo. La última cuenta es la primera del segundo grupo. Ahora vienen las dos pequeñas.",
              "after": "Para inventar un patrón hay que elegir un bloque y repetirlo en el mismo orden."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué regla produce palma, palma, salto, palma, palma, salto?",
              "choices": [
                {
                  "t": "Repetir dos palmas y un salto",
                  "ok": true
                },
                {
                  "t": "Alternar siempre una palma y un salto",
                  "why": "Dos palmas contiguas incumplen la alternancia de una y uno."
                }
              ],
              "explain": "El bloque de tres acciones produce exactamente la secuencia."
            }
          ],
          "recap": [
            "Para inventar un patrón hay que elegir un bloque y repetirlo en el mismo orden."
          ]
        },
        {
          "id": "unidad-7",
          "title": "Clasificar con dos pistas",
          "icon": "layers",
          "summary": "Hay un círculo rojo, un cuadrado rojo y un círculo azul. ¿Qué pieza es a la vez roja y redonda?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Clasificar con dos pistas",
              "body": "Hay un círculo rojo, un cuadrado rojo y un círculo azul. ¿Qué pieza es a la vez roja y redonda?"
            },
            {
              "type": "explain",
              "title": "Clasificar con dos pistas",
              "kicker": "Cómo se resuelve",
              "body": "Separa primero las piezas rojas. Entre ellas busca la que tenga borde redondo. Queda el círculo rojo.",
              "after": "Un objeto puede pertenecer a dos grupos a la vez. Para cumplir dos pistas deben cumplirse las dos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si añades un cuadrado azul y buscas piezas cuadradas, ¿cuál sobra entre dos cuadrados y un círculo?",
              "choices": [
                {
                  "t": "El cuadrado azul",
                  "why": "El color no forma parte de esta regla."
                },
                {
                  "t": "El círculo",
                  "ok": true
                }
              ],
              "explain": "El círculo carece de los lados y las esquinas de los cuadrados."
            }
          ],
          "recap": [
            "Un objeto puede pertenecer a dos grupos a la vez. Para cumplir dos pistas deben cumplirse las dos."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Inventar un patrón y explicar un recorrido",
          "icon": "layers",
          "summary": "Inventar un patrón y explicar un recorrido",
          "steps": [
            {
              "type": "explain",
              "title": "Inventar un patrón y explicar un recorrido",
              "body": "Elige un sonido con las manos y otro con los pies. Inventa un trozo corto y repítelo tres veces.",
              "after": "Una posibilidad es pie, pie, palma. Repite exactamente ese grupo tres veces. Pide a alguien que diga qué viene después y compruébalo repitiendo el grupo una vez más. Puedes inventar otro."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Quieres repetir «salto, palma, salto». Ya has hecho salto, palma, salto, salto. ¿Qué toca?",
              "choices": [
                {
                  "t": "Salto",
                  "why": "El cuarto movimiento empezó ya el grupo siguiente."
                },
                {
                  "t": "Palma",
                  "ok": true
                }
              ],
              "explain": "Di el bloque lentamente y señala la segunda posición de la segunda vuelta."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Sales de una caja dibujada en el suelo, rodeas una silla y terminas fuera de la caja. Quieres acabar dentro. ¿Qué orden añadirías?",
              "choices": [
                {
                  "t": "Rodea otra vez la silla",
                  "why": "Dar una vuelta a la silla no indica entrar en la caja."
                },
                {
                  "t": "Entra en la caja",
                  "ok": true
                }
              ],
              "explain": "Mira la caja como referencia y cruza su borde hacia dentro."
            }
          ],
          "recap": [
            "Una posibilidad es pie, pie, palma. Repite exactamente ese grupo tres veces. Pide a alguien que diga qué viene después y compruébalo repitiendo el grupo una vez más. Puedes inventar otro."
          ]
        }
      ]
    }
  ]
};
for (const lesson of course.chapters[0].lessons) {
  const widget = escuelaFiguras[course.id]?.[lesson.id];
  if (widget) lesson.steps[0].widget = widget;
}
export default course;
