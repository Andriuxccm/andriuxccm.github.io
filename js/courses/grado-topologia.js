import { laboratorios, retoFinal, examenAdicional } from '../topics/laboratorio-topologia-general.js';
import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-topologia",
  base:"topology",
  "title": "Topología: abiertos, frontera, cocientes y compacidad",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "topology",
  "level": "Avanzado",
  "tagline": "Frontera frente a pertenencia · Compacidad mediante cubiertas · Cociente, producto y conexión",
  "description": "Experimenta con intervalos, cubiertas y rectángulos. Pega los extremos de un intervalo para investigar qué cambia al formar una circunferencia.",
  "chapters": [
    {
      "title": "Topología: abiertos, frontera, cocientes y compacidad",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Frontera frente a pertenencia",
          "icon": "layers",
          "summary": "En la recta usual, determina interior, adherencia y frontera de [0,1).",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Frontera frente a pertenencia",
              "body": "En la recta usual, determina interior, adherencia y frontera de [0,1).",
              "notebook": {
                "model": "Los puntos interiores admiten un pequeño intervalo contenido en el conjunto: forman (0,1). El cierre añade 1 y da [0,1]. La frontera contiene 0 y 1 porque cada entorno de cualquiera toca el conjunto y su complemento.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Frontera frente a pertenencia",
              "kicker": "Cómo se resuelve",
              "body": "Un abierto contiene un entorno de cada uno de sus puntos. La frontera es el cierre menos el interior y puede contener puntos tanto dentro como fuera del conjunto."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Es 1 interior a [0,1] en la topología usual de la recta?",
              "choices": [
                {
                  "t": "Sí, pertenece",
                  "why": "Pertenecer no garantiza que exista un intervalo abierto contenido en el conjunto."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Todo entorno de 1 contiene números mayores que 1."
            }
          ],
          "recap": [
            "Un abierto contiene un entorno de cada uno de sus puntos. La frontera es el cierre menos el interior y puede contener puntos tanto dentro como fuera del conjunto."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Compacidad mediante cubiertas",
          "icon": "layers",
          "summary": "Cubre (0,1) con los intervalos (1/n,1), para enteros n≥2. ¿Puede una selección finita cubrir todo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Compacidad mediante cubiertas",
              "body": "Cubre (0,1) con los intervalos (1/n,1), para enteros n≥2. ¿Puede una selección finita cubrir todo?",
              "notebook": {
                "model": "En una selección finita toma el índice mayor N. La unión queda dentro de (1/N,1). El punto 1/(2N) sigue descubierto.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Compacidad mediante cubiertas",
              "kicker": "Cómo se resuelve",
              "body": "Un espacio es compacto si cada cubierta abierta posee una subcubierta finita. En los espacios euclídeos, cerrado y acotado equivale a compacto."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Es compacto [0,1] con la topología usual?",
              "choices": [
                {
                  "t": "Sí",
                  "ok": true
                },
                {
                  "t": "No, porque tiene infinitos puntos",
                  "why": "La definición pide una subcubierta finita, no un número finito de puntos."
                }
              ],
              "explain": "En la recta es cerrado y acotado."
            }
          ],
          "recap": [
            "Un espacio es compacto si cada cubierta abierta posee una subcubierta finita. En los espacios euclídeos, cerrado y acotado equivale a compacto."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Cociente, producto y conexión",
          "icon": "layers",
          "summary": "Pega los dos extremos del intervalo [0,1] sin identificar puntos interiores. ¿Qué espacio obtienes?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cociente, producto y conexión",
              "body": "Pega los dos extremos del intervalo [0,1] sin identificar puntos interiores. ¿Qué espacio obtienes?",
              "notebook": {
                "model": "La aplicación t↦(cos 2πt,sen 2πt) da una vuelta completa a la circunferencia. Coincide justo en los extremos y produce una biyección continua desde el cociente a la circunferencia. El origen compacto y el destino Hausdorff garantizan que es un homeomorfismo.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cociente, producto y conexión",
              "kicker": "Cómo se resuelve",
              "body": "La topología cociente declara abierto un conjunto cuando su preimagen por la proyección es abierta. Hausdorff significa que puntos distintos admiten entornos disjuntos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Sigue siendo conexa la imagen continua de un intervalo?",
              "choices": [
                {
                  "t": "Solo si la función es inyectiva",
                  "why": "La conexión no exige que cada punto tenga una preimagen única."
                },
                {
                  "t": "Sí",
                  "ok": true
                }
              ],
              "explain": "Una separación de la imagen induciría una separación del intervalo por preimágenes."
            }
          ],
          "recap": [
            "La topología cociente declara abierto un conjunto cuando su preimagen por la proyección es abierta. Hausdorff significa que puntos distintos admiten entornos disjuntos."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Entornos en un producto",
          "icon": "layers",
          "summary": "Entornos en un producto",
          "steps": [
            {
              "type": "explain",
              "title": "En R×R con la topología producto, ¿cómo demuestras que (0,1)×(2,4) es abierto?",
              "body": "Elige un punto (a,b) del rectángulo. Las cuatro distancias a sus bordes son positivas. Toma la mitad de la menor. Mover cada coordenada menos que esa cantidad mantiene el punto dentro.",
              "after": "Una base del producto de dos espacios está formada por U×V con U y V abiertos en sus respectivos factores."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "¿Es abierta en R² la recta R×{0}?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, el primer factor es todo R",
                  "why": "La segunda coordenada no admite variaciones alrededor de cero."
                }
              ],
              "explain": "Cualquier rectángulo abierto alrededor de (a,0) contiene puntos cuya segunda coordenada no es cero."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "¿Puede un mismo subconjunto R×{0} ser abierto al tomar como espacio ambiente esa propia recta?",
              "choices": [
                {
                  "t": "Sí",
                  "ok": true
                },
                {
                  "t": "No, el dibujo sigue teniendo anchura cero",
                  "why": "La definición de abierto usa el espacio ambiente elegido."
                }
              ],
              "explain": "Todo espacio es abierto en sí mismo. Los entornos relativos no obligan a abandonar la recta."
            }
          ],
          "recap": [
            "Una base del producto de dos espacios está formada por U×V con U y V abiertos en sus respectivos factores."
          ]
        }
      ]
    }
  ]
};
for (const lesson of course.chapters[0].lessons) {
  const widget = gradoFiguras[course.id]?.[lesson.id];
  if (widget) lesson.steps[0].widget = widget;
}
for (const chapter of course.chapters) {
  for (const lesson of chapter.lessons) {
    const activities = laboratorios[lesson.id];
    if (activities) lesson.steps.unshift(...activities);
  }
}
course.chapters[1].lessons.push(retoFinal);
course.examenAdicional = examenAdicional;
export default course;
