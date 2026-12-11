import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-dinamica",
  "title": "Iteraciones, bifurcaciones y límites de la linealización",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "fractals",
  "level": "Avanzado",
  "tagline": "Estabilidad de un punto fijo · Cuando el criterio no decide · Bifurcación silla-nodo",
  "description": "Para la iteración xₙ₊₁=(xₙ+2)/2, ¿adónde van los puntos?",
  "chapters": [
    {
      "title": "Iteraciones, bifurcaciones y límites de la linealización",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Estabilidad de un punto fijo",
          "icon": "layers",
          "summary": "Para la iteración xₙ₊₁=(xₙ+2)/2, ¿adónde van los puntos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Estabilidad de un punto fijo",
              "body": "Para la iteración xₙ₊₁=(xₙ+2)/2, ¿adónde van los puntos?",
              "notebook": {
                "model": "Resuelve x=(x+2)/2: x=2. Resta 2 a ambos lados de la iteración. El error siguiente es la mitad del anterior. Todos los puntos convergen a 2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Estabilidad de un punto fijo",
              "kicker": "Cómo se resuelve",
              "body": "Un punto fijo satisface f(x)=x. Es atractivo si los puntos cercanos se aproximan a él al iterar."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si en una iteración el error se multiplica por −1/2, ¿qué ocurre?",
              "choices": [
                {
                  "t": "Crece porque cambia de signo",
                  "why": "La magnitud del multiplicador es menor que 1."
                },
                {
                  "t": "Alterna de lado y decrece",
                  "ok": true
                }
              ],
              "explain": "Tras n pasos el error es (−1/2)ⁿ veces el inicial."
            }
          ],
          "recap": [
            "Un punto fijo satisface f(x)=x. Es atractivo si los puntos cercanos se aproximan a él al iterar."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Cuando el criterio no decide",
          "icon": "layers",
          "summary": "En x′=−x³, la derivada del campo en 0 vale cero. ¿Es estable el equilibrio?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cuando el criterio no decide",
              "body": "En x′=−x³, la derivada del campo en 0 vale cero. ¿Es estable el equilibrio?",
              "notebook": {
                "model": "Si x>0 su derivada es negativa, y si x<0 la derivada es positiva. Las trayectorias se acercan a 0. En x′=x³, con la misma derivada en cero, las trayectorias se alejan.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cuando el criterio no decide",
              "kicker": "Cómo se resuelve",
              "body": "Una linealización con autovalor de parte real cero puede ser inconcluyente. Los términos de orden superior deciden en estos ejemplos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Basta conocer f′(0)=0 para afirmar estabilidad de un equilibrio en x′=f(x)?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí",
                  "why": "Los dos campos cúbicos dan resultados opuestos."
                }
              ],
              "explain": "Examina signos u otro criterio como una función de Lyapunov."
            }
          ],
          "recap": [
            "Una linealización con autovalor de parte real cero puede ser inconcluyente. Los términos de orden superior deciden en estos ejemplos."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Bifurcación silla-nodo",
          "icon": "layers",
          "summary": "Para x′=a−x², ¿cómo cambia el número de equilibrios al aumentar a a través de cero?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Bifurcación silla-nodo",
              "body": "Para x′=a−x², ¿cómo cambia el número de equilibrios al aumentar a a través de cero?",
              "notebook": {
                "model": "Los equilibrios resuelven x²=a. Si a<0 no hay reales, si a=0 hay uno y si a>0 hay dos. Para a>0 la derivada −2x indica que el positivo es estable y el negativo inestable.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Bifurcación silla-nodo",
              "kicker": "Cómo se resuelve",
              "body": "Una bifurcación es un cambio cualitativo de la dinámica al variar un parámetro. Aquí nacen un equilibrio estable y otro inestable."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para a=4, ¿cuál atrae a los puntos cercanos?",
              "choices": [
                {
                  "t": "x=−2",
                  "why": "La derivada en −2 es positiva."
                },
                {
                  "t": "x=2",
                  "ok": true
                }
              ],
              "explain": "En x=2 la derivada del campo es −4 y las flechas cercanas apuntan hacia el equilibrio."
            }
          ],
          "recap": [
            "Una bifurcación es un cambio cualitativo de la dinámica al variar un parámetro. Aquí nacen un equilibrio estable y otro inestable."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Distinguir un ciclo de un punto fijo",
          "icon": "layers",
          "summary": "Distinguir un ciclo de un punto fijo",
          "steps": [
            {
              "type": "explain",
              "title": "En los reales, itera f(x)=1−x empezando en 0,2. ¿Qué órbita ves?",
              "body": "La primera imagen es 0,8 y la siguiente 0,2. Como f(f(x))=x, se repite indefinidamente. El punto inicial no es fijo, luego su periodo mínimo es dos.",
              "after": "Un punto tiene periodo mínimo dos si f²(x)=x pero f(x)≠x. La estabilidad de un ciclo se estudia con el retorno tras una vuelta completa."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "¿Cuál es la excepción fija en este sistema?",
              "choices": [
                {
                  "t": "1/2",
                  "ok": true
                },
                {
                  "t": "1",
                  "why": "Resuelve x=1−x antes de clasificar."
                }
              ],
              "explain": "Resolver 1−x=x da x=1/2. En ese caso una sola iteración devuelve el punto inicial."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Si desplazas ligeramente el punto inicial, ¿la órbita perturbada converge al ciclo original tras muchas vueltas?",
              "choices": [
                {
                  "t": "No, la separación tras dos pasos se conserva",
                  "ok": true
                },
                {
                  "t": "Sí, todo ciclo atrae",
                  "why": "Ser periódico describe repetición y no implica atracción."
                }
              ],
              "explain": "Como f² es la identidad, tras cada vuelta se recupera el error inicial."
            }
          ],
          "recap": [
            "Un punto tiene periodo mínimo dos si f²(x)=x pero f(x)≠x. La estabilidad de un ciclo se estudia con el retorno tras una vuelta completa."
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
