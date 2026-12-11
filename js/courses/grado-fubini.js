import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-fubini",
  "title": "Medidas producto, Fubini y espacios Lᵖ",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "integrals",
  "level": "Avanzado",
  "tagline": "Integrar una sección · Igualdad casi en todas partes · Convergencia monótona",
  "description": "En el cuadrado [0,1]² toma el triángulo 0≤y≤x≤1. ¿Cuál es la integral de su indicador?",
  "chapters": [
    {
      "title": "Medidas producto, Fubini y espacios Lᵖ",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Integrar una sección",
          "icon": "layers",
          "summary": "En el cuadrado [0,1]² toma el triángulo 0≤y≤x≤1. ¿Cuál es la integral de su indicador?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Integrar una sección",
              "body": "En el cuadrado [0,1]² toma el triángulo 0≤y≤x≤1. ¿Cuál es la integral de su indicador?",
              "notebook": {
                "model": "Fija x. La sección vertical mide x. Integra x de 0 a 1 y obtienes 1/2. En orden inverso la sección horizontal mide 1−y y da la misma integral.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Integrar una sección",
              "kicker": "Cómo se resuelve",
              "body": "Tonelli permite intercambiar integrales para funciones medibles no negativas bajo las hipótesis habituales de producto sigma-finito. Fubini lo permite para funciones integrables en valor absoluto."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué debes comprobar para usar Fubini directamente con una función que cambia de signo?",
              "choices": [
                {
                  "t": "Solo que exista un cálculo iterado",
                  "why": "Un solo orden de integración no garantiza integrabilidad absoluta."
                },
                {
                  "t": "Que la integral de su valor absoluto sea finita",
                  "ok": true
                }
              ],
              "explain": "El control absoluto descarta una cancelación problemática entre las partes positiva y negativa."
            }
          ],
          "recap": [
            "Tonelli permite intercambiar integrales para funciones medibles no negativas bajo las hipótesis habituales de producto sigma-finito. Fubini lo permite para funciones integrables en valor absoluto."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Igualdad casi en todas partes",
          "icon": "layers",
          "summary": "Dos funciones en [0,1] coinciden excepto en el punto 1/2. ¿La norma L² de su diferencia las distingue?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Igualdad casi en todas partes",
              "body": "Dos funciones en [0,1] coinciden excepto en el punto 1/2. ¿La norma L² de su diferencia las distingue?",
              "notebook": {
                "model": "La diferencia es cero fuera de un conjunto de medida cero. Elevar al cuadrado e integrar da cero. Por eso los elementos de L² son clases de funciones iguales casi en todas partes.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Igualdad casi en todas partes",
              "kicker": "Cómo se resuelve",
              "body": "Para 1≤p<∞ la norma Lᵖ es la raíz p-ésima de la integral de abs(f)ᵖ. La norma L∞ usa el supremo esencial."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "La función que vale 100 solo en un punto y cero en los demás, ¿qué norma L∞ tiene para medida de Lebesgue?",
              "answer": 0.0,
              "explain": "Al ignorar el punto excepcional de medida cero queda la función cero.",
              "wrong": [
                {
                  "v": 100.0,
                  "why": "100 es el supremo puntual, no el esencial."
                }
              ]
            }
          ],
          "recap": [
            "Para 1≤p<∞ la norma Lᵖ es la raíz p-ésima de la integral de abs(f)ᵖ. La norma L∞ usa el supremo esencial."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Convergencia monótona",
          "icon": "layers",
          "summary": "Las funciones fₙ son las indicadoras de [0,1−1/n] en [0,1]. ¿Cómo se comportan sus integrales?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Convergencia monótona",
              "body": "Las funciones fₙ son las indicadoras de [0,1−1/n] en [0,1]. ¿Cómo se comportan sus integrales?",
              "notebook": {
                "model": "Los intervalos crecen con n. Los valores aumentan hacia la indicadora de [0,1). Las integrales son 1−1/n y tienden a 1, que es la integral del límite.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Convergencia monótona",
              "kicker": "Cómo se resuelve",
              "body": "El teorema de convergencia monótona relaciona el límite creciente de funciones medibles no negativas con el límite de sus integrales, incluso si es infinito."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Necesitas una cota integrable común para usar este teorema en una sucesión creciente no negativa?",
              "choices": [
                {
                  "t": "Sí, siempre",
                  "why": "Esa condición distingue al teorema de convergencia dominada."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "La propia monotonía creciente junto con la no negatividad permite el paso al límite."
            }
          ],
          "recap": [
            "El teorema de convergencia monótona relaciona el límite creciente de funciones medibles no negativas con el límite de sus integrales, incluso si es infinito."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Verificar las hipótesis antes de cambiar el orden",
          "icon": "layers",
          "summary": "Verificar las hipótesis antes de cambiar el orden",
          "steps": [
            {
              "type": "explain",
              "title": "En (0,1)², f(x,y)=x−y. ¿Por qué puedes integrar primero en cualquiera de las variables?",
              "body": "Es medible y su valor absoluto está acotado por 1 en un cuadrado de medida finita. Es absolutamente integrable. Al integrar en y obtienes x−1/2 y su integral en x es cero.",
              "after": "Tonelli trata funciones medibles no negativas, incluso con integral infinita. Para una función con signos, la integrabilidad absoluta es una hipótesis suficiente de Fubini en estos espacios."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Para g(x,y)=1/x en el mismo cuadrado, ¿qué afirma Tonelli?",
              "choices": [
                {
                  "t": "Ambos órdenes dan infinito",
                  "ok": true
                },
                {
                  "t": "La integral debe ser finita",
                  "why": "La no negatividad no impone finitud."
                }
              ],
              "explain": "La integral de 1/x en (0,1) diverge. El integrando es medible no negativo y ambos órdenes tienen el mismo valor ampliado infinito."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Una función con signos tiene un orden iterado finito. ¿Qué información adicional permitiría invocar aquí Fubini sin riesgo?",
              "choices": [
                {
                  "t": "Una cota finita para la integral de su valor absoluto",
                  "ok": true
                },
                {
                  "t": "Que una sección concreta dé cero",
                  "why": "Una sección no controla el tamaño de toda la función."
                }
              ],
              "explain": "Comprueba integrabilidad absoluta en el producto. Un valor iterado aislado no basta para justificar el intercambio mediante Fubini."
            }
          ],
          "recap": [
            "Tonelli trata funciones medibles no negativas, incluso con integral infinita. Para una función con signos, la integrabilidad absoluta es una hipótesis suficiente de Fubini en estos espacios."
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
