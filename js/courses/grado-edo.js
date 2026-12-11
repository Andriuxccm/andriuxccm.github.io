import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-edo",
  "title": "Existencia, unicidad y problemas de contorno en EDO",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "diffeq",
  "level": "Avanzado",
  "tagline": "Existencia frente a unicidad · Segundo orden y contorno · Sistemas y estabilidad lineal",
  "description": "En y′=2√abs(y), y(0)=0, ¿queda determinado el futuro?",
  "chapters": [
    {
      "title": "Existencia, unicidad y problemas de contorno en EDO",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Existencia frente a unicidad",
          "icon": "layers",
          "summary": "En y′=2√abs(y), y(0)=0, ¿queda determinado el futuro?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Existencia frente a unicidad",
              "body": "En y′=2√abs(y), y(0)=0, ¿queda determinado el futuro?",
              "notebook": {
                "model": "La solución constante cero sirve. También sirve y=t² para t≥0: su derivada es 2t y el lado derecho es 2t. Dos soluciones al mismo dato demuestran falta de unicidad hacia delante.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Existencia frente a unicidad",
              "kicker": "Cómo se resuelve",
              "body": "Continuidad del campo aporta existencia local bajo hipótesis estándar. Una condición local de Lipschitz respecto a y basta para unicidad; esta raíz no la cumple en cero."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En y′=2y, y(0)=0, ¿puede una solución empezar a crecer espontáneamente?",
              "choices": [
                {
                  "t": "Sí, porque en el ejemplo anterior podía",
                  "why": "El nuevo campo es Lipschitz respecto a y."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "La fórmula y=Ce^(2t) obliga a C=0."
            }
          ],
          "recap": [
            "Continuidad del campo aporta existencia local bajo hipótesis estándar. Una condición local de Lipschitz respecto a y basta para unicidad; esta raíz no la cumple en cero."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Segundo orden y contorno",
          "icon": "layers",
          "summary": "Resuelve y″+y=0 con y(0)=0 e y(π)=0.",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Segundo orden y contorno",
              "body": "Resuelve y″+y=0 con y(0)=0 e y(π)=0.",
              "notebook": {
                "model": "La solución general es A cos t+B sen t. El primer extremo obliga a A=0. El segundo se cumple para cualquier B. Hay infinitas soluciones.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Segundo orden y contorno",
              "kicker": "Cómo se resuelve",
              "body": "En un problema de contorno los datos se fijan en puntos distintos. Dos condiciones no garantizan una solución única."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Y si se impone y(0)=0 e y(π)=1?",
              "choices": [
                {
                  "t": "No hay solución",
                  "ok": true
                },
                {
                  "t": "Una solución con B=1",
                  "why": "sen π vale cero independientemente de B."
                }
              ],
              "explain": "La primera condición fuerza que toda solución candidata valga cero también en π."
            }
          ],
          "recap": [
            "En un problema de contorno los datos se fijan en puntos distintos. Dos condiciones no garantizan una solución única."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Sistemas y estabilidad lineal",
          "icon": "layers",
          "summary": "En x′=−x e y′=2y, ¿qué trayectorias convergen al origen cuando aumenta t?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Sistemas y estabilidad lineal",
              "body": "En x′=−x e y′=2y, ¿qué trayectorias convergen al origen cuando aumenta t?",
              "notebook": {
                "model": "Separa cada ecuación: x=x₀e^(−t), y=y₀e^(2t). Solo si y₀=0 desaparece la dirección creciente. El eje x es estable y el origen es un punto silla.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Sistemas y estabilidad lineal",
              "kicker": "Cómo se resuelve",
              "body": "Los autovalores de la matriz de un sistema lineal describen crecimiento y decrecimiento mediante sus partes reales."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Converge al origen la trayectoria que empieza con x₀=0 e y₀=0,01?",
              "choices": [
                {
                  "t": "Sí, porque empieza muy cerca",
                  "why": "Cualquier componente inicial positiva en la dirección inestable crece."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "y(t)=0,01e^(2t) termina saliendo de todo entorno pequeño."
            }
          ],
          "recap": [
            "Los autovalores de la matriz de un sistema lineal describen crecimiento y decrecimiento mediante sus partes reales."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Verificar unicidad y encontrar soluciones retardadas",
          "icon": "layers",
          "summary": "Verificar unicidad y encontrar soluciones retardadas",
          "steps": [
            {
              "type": "explain",
              "title": "En y′=2√abs(y), y(0)=0, ¿puedes construir una solución que permanezca inmóvil hasta t=1?",
              "body": "Pon y(t)=0 para 0≤t≤1 e y(t)=(t−1)² para t>1. A ambos lados de 1 la derivada tiende a cero. La función satisface la ecuación en cada tramo y también en la unión.",
              "after": "Una función es localmente Lipschitz respecto de y si las diferencias de sus valores quedan acotadas por una constante por la diferencia de las entradas en una vecindad."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Para g(y)=2√y en y≥0, ¿qué ocurre con el cociente (g(y)−g(0))/y cuando y baja a cero?",
              "choices": [
                {
                  "t": "Crece sin cota",
                  "ok": true
                },
                {
                  "t": "Tiende a cero",
                  "why": "Simplifica 2√y/y=2/√y."
                }
              ],
              "explain": "Para y>0 el cociente incremental en cero es 2/√y, que puede superar cualquier constante tomando y suficientemente pequeño."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "¿La ausencia de una hipótesis suficiente de unicidad demuestra por sí sola que necesariamente hay dos soluciones?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí",
                  "why": "Un criterio suficiente puede fallar sin decidir la conclusión."
                }
              ],
              "explain": "En este ejemplo la no unicidad se prueba exhibiendo soluciones distintas con el mismo dato, no solo señalando la falta de Lipschitz."
            }
          ],
          "recap": [
            "Una función es localmente Lipschitz respecto de y si las diferencias de sus valores quedan acotadas por una constante por la diferencia de las entradas en una vecindad."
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
export default course;
