import { practicasManipulables } from './_practica-manipulable.js';
import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-analisis-real",
  "title": "Completitud, compacidad y control del error",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "limits",
  "level": "Avanzado",
  "tagline": "Supremo sin máximo · Sucesiones de Cauchy · Continuidad uniforme y compacidad",
  "description": "Las fracciones racionales positivas con cuadrado menor que 2 forman un conjunto acotado. ¿Cuál es su supremo en los reales?",
  "chapters": [
    {
      "title": "Completitud, compacidad y control del error",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Supremo sin máximo",
          "icon": "layers",
          "summary": "Las fracciones racionales positivas con cuadrado menor que 2 forman un conjunto acotado. ¿Cuál es su supremo en los reales?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Supremo sin máximo",
              "body": "Las fracciones racionales positivas con cuadrado menor que 2 forman un conjunto acotado. ¿Cuál es su supremo en los reales?",
              "notebook": {
                "model": "√2 acota el conjunto. Si propones un límite menor, la densidad de los racionales proporciona una fracción entre ese límite y √2, cuyo cuadrado aún es menor que 2. Ningún racional del conjunto alcanza el supremo.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Supremo sin máximo",
              "kicker": "Cómo se resuelve",
              "body": "La completitud de los reales garantiza supremo para todo subconjunto no vacío acotado superiormente. No requiere que el supremo pertenezca al conjunto."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuál es el supremo de [0,3)?",
              "choices": [
                {
                  "t": "El último decimal menor que 3",
                  "why": "Entre cualquier candidato menor que 3 y el propio 3 hay otro número."
                },
                {
                  "t": "3",
                  "ok": true
                }
              ],
              "explain": "3 es cota superior y ninguna menor lo es."
            }
          ],
          "recap": [
            "La completitud de los reales garantiza supremo para todo subconjunto no vacío acotado superiormente. No requiere que el supremo pertenezca al conjunto."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Sucesiones de Cauchy",
          "icon": "layers",
          "summary": "Trunca √2 a n decimales y llama aₙ al resultado. ¿Cómo controlas la distancia de dos términos tardíos sin conocer los decimales futuros?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Sucesiones de Cauchy",
              "body": "Trunca √2 a n decimales y llama aₙ al resultado. ¿Cómo controlas la distancia de dos términos tardíos sin conocer los decimales futuros?",
              "notebook": {
                "model": "Para m≥n los términos tienen los primeros n decimales iguales. Su diferencia es menor que 10 elevado a −n. Para una tolerancia positiva escoge n con ese error menor que la tolerancia.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Sucesiones de Cauchy",
              "kicker": "Cómo se resuelve",
              "body": "Una sucesión de Cauchy tiene términos arbitrariamente próximos entre sí a partir de cierto índice. En un espacio completo converge en el propio espacio."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Esta sucesión formada por racionales tiene límite racional?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, porque los términos son racionales",
                  "why": "La completitud depende del espacio considerado."
                }
              ],
              "explain": "Su límite real es √2, que no pertenece a los racionales."
            }
          ],
          "recap": [
            "Una sucesión de Cauchy tiene términos arbitrariamente próximos entre sí a partir de cierto índice. En un espacio completo converge en el propio espacio."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Continuidad uniforme y compacidad",
          "icon": "layers",
          "summary": "¿Es uniforme la continuidad de f(x)=x² en [0,2]?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Continuidad uniforme y compacidad",
              "body": "¿Es uniforme la continuidad de f(x)=x² en [0,2]?",
              "notebook": {
                "model": "Factoriza la diferencia de cuadrados. Para x,y del intervalo, abs(x²−y²)≤4 abs(x−y). Una distancia menor que ε/4 basta para todos los puntos simultáneamente.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Continuidad uniforme y compacidad",
              "kicker": "Cómo se resuelve",
              "body": "Continuidad uniforme significa que δ depende de ε y no del punto. Toda función continua en un espacio métrico compacto es uniformemente continua."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Sirve la misma cota 4 en toda la recta?",
              "choices": [
                {
                  "t": "Sí, el polinomio es continuo",
                  "why": "La suma x+y ya no está acotada por 4."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Por ejemplo entre 10 y 10+h la diferencia es h(20+h)."
            }
          ],
          "recap": [
            "Continuidad uniforme significa que δ depende de ε y no del punto. Toda función continua en un espacio métrico compacto es uniformemente continua."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Resto de Taylor",
          "icon": "layers",
          "summary": "Aproxima eˣ por 1+x en x=0,1. ¿Cómo acotas el error sin dar por exacto el polinomio?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Resto de Taylor",
              "body": "Aproxima eˣ por 1+x en x=0,1. ¿Cómo acotas el error sin dar por exacto el polinomio?",
              "notebook": {
                "model": "El resto de orden uno es eᶜ x²/2 para algún c entre 0 y 0,1. Como eᶜ<2, el error queda por debajo de 0,01.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Resto de Taylor",
              "kicker": "Cómo se resuelve",
              "body": "El resto de Taylor cuantifica el error local con una cota para una derivada de orden superior en el intervalo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Con idéntica cota de la segunda derivada, si reduces x a la mitad, ¿qué ocurre con la cota del error lineal?",
              "choices": [
                {
                  "t": "Se divide por cuatro",
                  "ok": true
                },
                {
                  "t": "Se divide por dos",
                  "why": "La estimación contiene el cuadrado de x."
                }
              ],
              "explain": "(x/2)²=x²/4."
            }
          ],
          "recap": [
            "El resto de Taylor cuantifica el error local con una cota para una derivada de orden superior en el intervalo."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Fijar un resto de Taylor antes de aproximar",
          "icon": "layers",
          "summary": "Fijar un resto de Taylor antes de aproximar",
          "steps": [
            {
              "type": "explain",
              "title": "Quieres aproximar cos(x) por 1 cerca del origen con error no mayor que 0,005. ¿Qué radio puedes garantizar?",
              "body": "Usa Taylor de grado uno: f(0)=1 y f′(0)=0. El resto es f″(c)x²/2 y abs(f″)≤1. Basta x²/2≤0,005. Así abs(x)≤0,1 garantiza la petición.",
              "after": "Para una función suficientemente derivable, una cota M de la derivada de orden n+1 da error a lo sumo M·abs(x−a)^(n+1)/(n+1)! alrededor de a."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Si solo sabes abs(f″)≤4 y abs(x−a)=0,1, ¿qué cota lineal obtienes?",
              "choices": [
                {
                  "t": "0,02",
                  "ok": true
                },
                {
                  "t": "0,2",
                  "why": "Debe aparecer el cuadrado de la distancia y dividirse por 2."
                }
              ],
              "explain": "M·h²/2=4·0,1²/2=0,02."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Dos funciones tienen la misma tangente en a. ¿Puedes asegurar el mismo error en todo un intervalo usando únicamente esa tangente?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, la recta aproximante coincide",
                  "why": "Los valores y primeras derivadas en un punto no controlan la curvatura cercana."
                }
              ],
              "explain": "Las funciones cero y K(x−a)² comparten tangente, pero el error de la segunda crece con K."
            }
          ],
          "recap": [
            "Para una función suficientemente derivable, una cota M de la derivada de orden n+1 da error a lo sumo M·abs(x−a)^(n+1)/(n+1)! alrededor de a."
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
course.chapters.find(ch => ch.lessons[0]?.id === 'problemas-de-transferencia').lessons[0].steps.push(practicasManipulables[course.id]);
export default course;
