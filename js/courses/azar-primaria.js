import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "azar-primaria",
  "title": "Azar: de lo posible a la probabilidad",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "probability",
  "level": "Básico",
  "tagline": "Posible, imposible o seguro · Contar resultados equiprobables · Frecuencia experimental y predicción",
  "description": "Una bolsa contiene solo tres bolas verdes y una roja. Sin mirar, ¿qué puedes decir de sacar una azul?",
  "chapters": [
    {
      "title": "Azar: de lo posible a la probabilidad",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Posible, imposible o seguro",
          "icon": "layers",
          "summary": "Una bolsa contiene solo tres bolas verdes y una roja. Sin mirar, ¿qué puedes decir de sacar una azul?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Posible, imposible o seguro",
              "body": "Una bolsa contiene solo tres bolas verdes y una roja. Sin mirar, ¿qué puedes decir de sacar una azul?",
              "notebook": {
                "model": "No hay bolas azules, así que es imposible. Sacar una verde es posible y sacar una roja o verde es seguro.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Posible, imposible o seguro",
              "kicker": "Cómo se resuelve",
              "body": "Un suceso seguro ocurre en todos los resultados posibles. Un suceso imposible no ocurre en ninguno."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Es seguro que la primera bola sea verde?",
              "choices": [
                {
                  "t": "Sí, porque hay más verdes",
                  "why": "Una sola bola roja hace posible un resultado distinto."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Tener mayor probabilidad no significa estar garantizado."
            }
          ],
          "recap": [
            "Un suceso seguro ocurre en todos los resultados posibles. Un suceso imposible no ocurre en ninguno."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Contar resultados equiprobables",
          "icon": "layers",
          "summary": "Un dado equilibrado de seis caras tiene los números del 1 al 6. ¿Qué probabilidad hay de obtener un número mayor que 4?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Contar resultados equiprobables",
              "body": "Un dado equilibrado de seis caras tiene los números del 1 al 6. ¿Qué probabilidad hay de obtener un número mayor que 4?",
              "notebook": {
                "model": "Lista los resultados favorables: 5 y 6. Entre seis caras igualmente probables hay dos favorables. La fracción es 2/6=1/3.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Contar resultados equiprobables",
              "kicker": "Cómo se resuelve",
              "body": "Con resultados elementales equiprobables, la probabilidad es favorables dividido entre posibles."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Una ruleta tiene una zona roja que ocupa tres cuartos del disco y una azul de un cuarto. ¿Son igual de probables por tener dos colores?",
              "choices": [
                {
                  "t": "No, el rojo es más probable",
                  "ok": true
                },
                {
                  "t": "Sí, una mitad para cada color",
                  "why": "Contar etiquetas solo sirve si los resultados tienen igual probabilidad."
                }
              ],
              "explain": "Con giro uniforme la probabilidad corresponde a la fracción del ángulo total."
            }
          ],
          "recap": [
            "Con resultados elementales equiprobables, la probabilidad es favorables dividido entre posibles."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Frecuencia experimental y predicción",
          "icon": "layers",
          "summary": "Una moneda equilibrada da siete caras en diez lanzamientos. ¿Tiene que salir cruz en el siguiente?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Frecuencia experimental y predicción",
              "body": "Una moneda equilibrada da siete caras en diez lanzamientos. ¿Tiene que salir cruz en el siguiente?",
              "notebook": {
                "model": "La frecuencia observada de cara es 7/10. En el modelo de lanzamientos independientes, el siguiente tiene la misma probabilidad de cara y de cruz. Los resultados anteriores no obligan a compensar ya.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Frecuencia experimental y predicción",
              "kicker": "Cómo se resuelve",
              "body": "La frecuencia absoluta cuenta los casos observados y la relativa los divide por el número de ensayos. La probabilidad describe el modelo del experimento."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Dos grupos obtienen 12 caras en 20 tiradas y 15 en 30. ¿Cuál observó mayor frecuencia relativa de cara?",
              "choices": [
                {
                  "t": "El segundo",
                  "why": "El segundo tiene más caras y también más ensayos."
                },
                {
                  "t": "El primero",
                  "ok": true
                }
              ],
              "explain": "12/20=0,6 y 15/30=0,5."
            }
          ],
          "recap": [
            "La frecuencia absoluta cuenta los casos observados y la relativa los divide por el número de ensayos. La probabilidad describe el modelo del experimento."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Diseñar y comparar juegos",
          "icon": "layers",
          "summary": "En un dado equilibrado, Ana gana con 1 o 2 y Dani gana con 3, 4, 5 o 6. ¿Es un juego justo si el premio es el mismo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Diseñar y comparar juegos",
              "body": "En un dado equilibrado, Ana gana con 1 o 2 y Dani gana con 3, 4, 5 o 6. ¿Es un juego justo si el premio es el mismo?",
              "notebook": {
                "model": "Ana gana en dos de seis resultados y Dani en cuatro. Para igualar sus probabilidades puedes asignar tres caras a cada uno. Después prueba muchas rondas y compara frecuencias.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Diseñar y comparar juegos",
              "kicker": "Cómo se resuelve",
              "body": "Si el premio es igual para ambos, un reparto justo de este tipo asigna la misma probabilidad de ganar a cada jugador."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Dos monedas equilibradas e independientes: ganas si salen dos caras. ¿Es tan probable como que salga una cara y una cruz en cualquier orden?",
              "choices": [
                {
                  "t": "No, una de cada puede salir en dos órdenes",
                  "ok": true
                },
                {
                  "t": "Sí, son dos descripciones",
                  "why": "Cuenta resultados ordenados igualmente probables."
                }
              ],
              "explain": "Cara-cara es uno de cuatro. Cara-cruz y cruz-cara son dos de cuatro."
            }
          ],
          "recap": [
            "Si el premio es igual para ambos, un reparto justo de este tipo asigna la misma probabilidad de ganar a cada jugador."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Construir el espacio de resultados",
          "icon": "layers",
          "summary": "Construir el espacio de resultados",
          "steps": [
            {
              "type": "explain",
              "title": "Construir el espacio de resultados",
              "body": "Lanzas una moneda roja y una azul. ¿Qué parejas pueden aparecer?",
              "after": "Escribe C para cara y X para cruz. Si la roja da cara, quedan CC y CX. Si da cruz, quedan XC y XX. Con monedas equilibradas e independientes las cuatro parejas son igual de probables."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Ganas si las monedas muestran lo mismo. ¿Qué probabilidad tienes?",
              "choices": [
                {
                  "t": "1/4",
                  "why": "Tanto CC como XX cuentan."
                },
                {
                  "t": "1/2",
                  "ok": true
                }
              ],
              "explain": "Hay dos parejas favorables entre las cuatro equiprobables."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Sabes que las dos monedas están pegadas y giran juntas. ¿Puedes usar sin más la tabla de cuatro casos equiprobables?",
              "choices": [
                {
                  "t": "Sí, porque cada moneda tiene dos caras",
                  "why": "La independencia se pierde cuando ambas giran juntas."
                },
                {
                  "t": "No, falta conocer cómo está unida una a la otra",
                  "ok": true
                }
              ],
              "explain": "Por ejemplo, si están orientadas siempre igual solo se verán resultados iguales."
            }
          ],
          "recap": [
            "Escribe C para cara y X para cruz. Si la roja da cara, quedan CC y CX. Si da cruz, quedan XC y XX. Con monedas equilibradas e independientes las cuatro parejas son igual de probables."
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
