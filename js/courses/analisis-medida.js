import { figurasEtapa } from '../topics/figuras-unidades-etapa.js';
export default {
  "id": "analisis-medida",
  "title": "Medida, integral de Lebesgue y convergencia",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "integrals",
  "level": "Avanzado",
  "tagline": "De intervalos a conjuntos medibles · Integrar por niveles · Límites e integrales",
  "description": "¿Por qué exigir que una familia de sucesos sea cerrada bajo complementos y uniones numerables?",
  "chapters": [
    {
      "title": "Medida, integral de Lebesgue y convergencia",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "De intervalos a conjuntos medibles",
          "icon": "layers",
          "summary": "¿Por qué exigir que una familia de sucesos sea cerrada bajo complementos y uniones numerables?",
          "steps": [
            {
              widget: figurasEtapa['analisis-medida'],
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "De intervalos a conjuntos medibles",
              "body": "¿Por qué exigir que una familia de sucesos sea cerrada bajo complementos y uniones numerables?",
              "notebook": {
                "model": "Si puedes preguntar si ocurre A debes poder preguntar si no ocurre. Para describir si alguna de una sucesión de observaciones cumple una condición necesitas unirlas. Una sigma-álgebra incluye el espacio entero y esas operaciones.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "De intervalos a conjuntos medibles",
              "kicker": "Cómo se resuelve",
              "body": "Una medida asigna un tamaño no negativo y es aditiva en uniones numerables disjuntas. La medida del vacío es cero."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En la recta con medida de Lebesgue, ¿cuánto mide el conjunto de los racionales?",
              "choices": [
                {
                  "t": "Una cantidad positiva por ser denso",
                  "why": "Densidad describe cercanía a los puntos, no longitud."
                },
                {
                  "t": "Cero",
                  "ok": true
                }
              ],
              "explain": "Enumera los racionales. Cada singleton mide cero y la unión es numerable."
            }
          ],
          "recap": [
            "Una medida asigna un tamaño no negativo y es aditiva en uniones numerables disjuntas. La medida del vacío es cero."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Integrar por niveles",
          "icon": "layers",
          "summary": "Una función vale 3 en [0,2) y 1 en [2,5]. ¿Cuál es su integral?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Integrar por niveles",
              "body": "Una función vale 3 en [0,2) y 1 en [2,5]. ¿Cuál es su integral?",
              "notebook": {
                "model": "Multiplica cada valor por la medida de su conjunto. El primer tramo aporta 3·2 y el segundo 1·3. La integral vale 9.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Integrar por niveles",
              "kicker": "Cómo se resuelve",
              "body": "Una función simple medible toma finitos valores. Su integral suma valor por medida en los conjuntos de nivel disjuntos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "La indicadora de los racionales en [0,1], ¿qué integral de Lebesgue tiene?",
              "choices": [
                {
                  "t": "0",
                  "ok": true
                },
                {
                  "t": "1",
                  "why": "Que haya racionales en cada intervalo no les da medida positiva."
                }
              ],
              "explain": "Solo contribuye el conjunto donde vale 1, que tiene medida cero."
            }
          ],
          "recap": [
            "Una función simple medible toma finitos valores. Su integral suma valor por medida en los conjuntos de nivel disjuntos."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Límites e integrales",
          "icon": "layers",
          "summary": "En (0,1), fₙ vale n en (0,1/n) y cero fuera. ¿Se conserva la integral al pasar al límite puntual?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Límites e integrales",
              "body": "En (0,1), fₙ vale n en (0,1/n) y cero fuera. ¿Se conserva la integral al pasar al límite puntual?",
              "notebook": {
                "model": "Cada x positivo acaba fuera del intervalo y el límite puntual es cero. Cada integral, sin embargo, es n·(1/n)=1. Un pico cada vez más alto concentra el área.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Límites e integrales",
              "kicker": "Cómo se resuelve",
              "body": "La convergencia dominada permite intercambiar límite e integral si hay convergencia casi en todas partes y una misma cota absoluta integrable."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si gₙ converge puntualmente a 0 y todas satisfacen abs(gₙ)≤2 en [0,1], ¿a dónde tienden sus integrales, suponiendo que son medibles?",
              "choices": [
                {
                  "t": "No se puede determinar",
                  "why": "La constante 2 es integrable en un intervalo de longitud finita."
                },
                {
                  "t": "A cero",
                  "ok": true
                }
              ],
              "explain": "La misma función dominante 2 sirve para toda la sucesión."
            }
          ],
          "recap": [
            "La convergencia dominada permite intercambiar límite e integral si hay convergencia casi en todas partes y una misma cota absoluta integrable."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Construir una medida con información agrupada",
          "icon": "layers",
          "summary": "Construir una medida con información agrupada",
          "steps": [
            {
              "type": "explain",
              "title": "Solo puedes distinguir cara roja R={a,b} de cara azul B={c} en un espacio de tres resultados. ¿Qué sucesos puedes describir?",
              "body": "Incluye el vacío y el espacio total. Añade R y su complemento B. Unir miembros de esta lista o tomar sus complementos no produce nada nuevo: la sigma-álgebra generada tiene cuatro miembros.",
              "after": "Un átomo de una sigma-álgebra finita es un bloque medible que no contiene un subconjunto medible propio no vacío."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Si asignas medida 0,7 a R y 0,3 a B, ¿qué medida tiene el total?",
              "choices": [
                {
                  "t": "1",
                  "ok": true
                },
                {
                  "t": "0,21",
                  "why": "Al ser disjuntos se suman medidas, no se multiplican."
                }
              ],
              "explain": "La unión es disjunta y agota los tres resultados, de modo que 0,7+0,3=1."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "¿Puedes deducir la probabilidad individual de a a partir de esos dos datos?",
              "choices": [
                {
                  "t": "No: hay repartos distintos dentro de R",
                  "ok": true
                },
                {
                  "t": "Sí, necesariamente 0,35",
                  "why": "Eso presupone que los dos resultados son equiprobables."
                }
              ],
              "explain": "Asignar 0,2 a a y 0,5 a b o invertir esas asignaciones conserva los mismos valores en todos los sucesos observables."
            }
          ],
          "recap": [
            "Un átomo de una sigma-álgebra finita es un bloque medible que no contiene un subconjunto medible propio no vacío."
          ]
        }
      ]
    }
  ]
};
