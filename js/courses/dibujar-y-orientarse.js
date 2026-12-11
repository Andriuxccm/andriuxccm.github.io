import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "dibujar-y-orientarse",
  "title": "Líneas, figuras, planos y recorridos",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "geometry",
  "level": "Básico",
  "tagline": "Líneas abiertas y cerradas · Puntos, segmentos y semirrectas · Formas y cuerpos",
  "description": "Dibuja una cuerda cuyos dos extremos se juntan. ¿Puedes recorrer el trazo hasta volver al principio sin dar media vuelta?",
  "chapters": [
    {
      "title": "Líneas, figuras, planos y recorridos",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Líneas abiertas y cerradas",
          "icon": "layers",
          "summary": "Dibuja una cuerda cuyos dos extremos se juntan. ¿Puedes recorrer el trazo hasta volver al principio sin dar media vuelta?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Líneas abiertas y cerradas",
              "body": "Dibuja una cuerda cuyos dos extremos se juntan. ¿Puedes recorrer el trazo hasta volver al principio sin dar media vuelta?",
              "notebook": {
                "model": "Sigue el trazo con el dedo. Al cerrar el lazo se llega al punto de partida. Si separas los extremos, el trazo queda abierto.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Líneas abiertas y cerradas",
              "kicker": "Cómo se resuelve",
              "body": "Una línea cerrada termina donde empieza. Una línea poligonal está formada por segmentos unidos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Tiene que tener esquinas una línea cerrada?",
              "choices": [
                {
                  "t": "Sí, siempre tiene vértices",
                  "why": "Una curva suave también puede volver al inicio."
                },
                {
                  "t": "No, una circunferencia es cerrada",
                  "ok": true
                }
              ],
              "explain": "Sigue el contorno de una moneda: vuelves al inicio sin encontrar esquinas."
            }
          ],
          "recap": [
            "Una línea cerrada termina donde empieza. Una línea poligonal está formada por segmentos unidos."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Puntos, segmentos y semirrectas",
          "icon": "layers",
          "summary": "Dos chinchetas sujetan un hilo tirante. ¿Qué representa el tramo entre ellas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Puntos, segmentos y semirrectas",
              "body": "Dos chinchetas sujetan un hilo tirante. ¿Qué representa el tramo entre ellas?",
              "notebook": {
                "model": "Cada chincheta marca un punto. El hilo entre las dos tiene dos extremos y representa un segmento. Si se prolonga idealmente por ambos lados representa una recta.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Puntos, segmentos y semirrectas",
              "kicker": "Cómo se resuelve",
              "body": "La recta se prolonga indefinidamente en dos sentidos. La semirrecta tiene origen y se prolonga en un solo sentido."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Un dibujo muestra una línea recta con un punto de inicio y una flecha en el otro lado. ¿Qué representa?",
              "choices": [
                {
                  "t": "Una semirrecta",
                  "ok": true
                },
                {
                  "t": "Un segmento",
                  "why": "La flecha indica que continúa más allá del dibujo."
                }
              ],
              "explain": "Hay un único extremo y una dirección de prolongación."
            }
          ],
          "recap": [
            "La recta se prolonga indefinidamente en dos sentidos. La semirrecta tiene origen y se prolonga en un solo sentido."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Formas y cuerpos",
          "icon": "layers",
          "summary": "Apoya un cubo sobre una hoja y perfila su base. ¿Qué dibujas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Formas y cuerpos",
              "body": "Apoya un cubo sobre una hoja y perfila su base. ¿Qué dibujas?",
              "notebook": {
                "model": "La cara que apoya es cuadrada. Su borde deja cuatro segmentos que forman un cuadrado. El cubo entero ocupa espacio por encima de la hoja.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Formas y cuerpos",
              "kicker": "Cómo se resuelve",
              "body": "Una figura plana tiene dos dimensiones. Un cuerpo tiene volumen. Un vértice de un polígono es donde se unen dos lados consecutivos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si dibujas el borde de la base circular de un bote cilíndrico, ¿qué queda en el papel?",
              "choices": [
                {
                  "t": "Una esfera",
                  "why": "Una esfera ocupa volumen. Solo has trazado un borde plano."
                },
                {
                  "t": "Una circunferencia",
                  "ok": true
                }
              ],
              "explain": "El borde de un círculo es su circunferencia."
            }
          ],
          "recap": [
            "Una figura plana tiene dos dimensiones. Un cuerpo tiene volumen. Un vértice de un polígono es donde se unen dos lados consecutivos."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Paralelas, perpendiculares y ángulos",
          "icon": "layers",
          "summary": "Una calle va de norte a sur y otra de este a oeste. ¿Qué ángulo forman al cruzarse?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Paralelas, perpendiculares y ángulos",
              "body": "Una calle va de norte a sur y otra de este a oeste. ¿Qué ángulo forman al cruzarse?",
              "notebook": {
                "model": "Imagina las dos líneas como una cruz. Un cuarto de vuelta lleva de una a otra. Ese ángulo mide 90 grados.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Paralelas, perpendiculares y ángulos",
              "kicker": "Cómo se resuelve",
              "body": "Dos rectas perpendiculares forman ángulos rectos. Dos rectas paralelas distintas del mismo plano no se cortan al prolongarlas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Dos lados opuestos de un rectángulo, ¿cómo son?",
              "choices": [
                {
                  "t": "Paralelos",
                  "ok": true
                },
                {
                  "t": "Perpendiculares",
                  "why": "Los lados contiguos sí forman 90 grados."
                }
              ],
              "explain": "Los opuestos siguen la misma dirección y están separados."
            }
          ],
          "recap": [
            "Dos rectas perpendiculares forman ángulos rectos. Dos rectas paralelas distintas del mismo plano no se cortan al prolongarlas."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Leer un plano",
          "icon": "layers",
          "summary": "En una cuadrícula el banco está dos casillas al este y una al norte de la fuente. Desde la fuente, ¿cómo llegas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Leer un plano",
              "body": "En una cuadrícula el banco está dos casillas al este y una al norte de la fuente. Desde la fuente, ¿cómo llegas?",
              "notebook": {
                "model": "Busca la flecha N. Aquí señala hacia arriba: mirando el plano así, el este queda a la derecha y el sur abajo. Avanza dos casillas al este y una al norte. Acabas en el banco.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Leer un plano",
              "kicker": "Cómo se resuelve",
              "body": "Los puntos cardinales conservan su dirección aunque la persona se dé la vuelta. Izquierda y derecha dependen de hacia dónde mira."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para llegar al banco caminaste primero dos casillas al este y después una al norte. Quieres regresar a la fuente por el mismo camino. ¿Cuál es tu primer movimiento?",
              "choices": [
                {
                  "t": "Otra casilla al norte",
                  "why": "Para deshacer el último movimiento debes invertir su dirección."
                },
                {
                  "t": "Una casilla al sur",
                  "ok": true
                }
              ],
              "explain": "Deshaz norte con sur y después este con oeste."
            }
          ],
          "recap": [
            "Los puntos cardinales conservan su dirección aunque la persona se dé la vuelta. Izquierda y derecha dependen de hacia dónde mira."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Cambiar de referencia en un plano",
          "icon": "layers",
          "summary": "Cambiar de referencia en un plano",
          "steps": [
            {
              "type": "explain",
              "title": "Cambiar de referencia en un plano",
              "body": "En tu hoja el norte está arriba. Un árbol queda una casilla al sur y tres al oeste de una casa. Recorre ese camino con el dedo.",
              "after": "Sur es abajo en este plano. Oeste es izquierda. Desde la casa baja una casilla y avanza tres a la izquierda. Para volver por el mismo camino recorre primero tres hacia el este y después una al norte."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "El norte de un plano apunta a la derecha de la hoja. ¿Hacia qué lado de la hoja queda el este?",
              "choices": [
                {
                  "t": "Hacia la derecha",
                  "why": "La flecha derecha ya indica norte. Desde norte hasta este hay un cuarto de vuelta en sentido horario."
                },
                {
                  "t": "Hacia abajo",
                  "ok": true
                }
              ],
              "explain": "Gira la hoja hasta poner el norte arriba y compara ambos sentidos."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Solo te dicen «gira a la izquierda» y no sabes hacia dónde mira quien camina. ¿Queda fijado el punto cardinal al que irá?",
              "choices": [
                {
                  "t": "Siempre irá al oeste",
                  "why": "Quien mira al sur tiene el este a su izquierda."
                },
                {
                  "t": "No, depende de hacia dónde miraba",
                  "ok": true
                }
              ],
              "explain": "Prueba mirando al norte y después al sur: la referencia del cuerpo cambia."
            }
          ],
          "recap": [
            "Sur es abajo en este plano. Oeste es izquierda. Desde la casa baja una casilla y avanza tres a la izquierda. Para volver por el mismo camino recorre primero tres hacia el este y después una al norte."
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
