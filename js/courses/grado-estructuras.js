import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-estructuras",
  "title": "Acciones de grupos, cocientes, anillos e ideales",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "groups",
  "level": "Avanzado",
  "tagline": "Órbita y estabilizador · Núcleo y primer isomorfismo · Ideales y cuerpos",
  "description": "Las ocho simetrías de un cuadrado actúan sobre sus vértices. ¿Cuántas dejan fijo un vértice concreto?",
  "chapters": [
    {
      "title": "Acciones de grupos, cocientes, anillos e ideales",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Órbita y estabilizador",
          "icon": "layers",
          "summary": "Las ocho simetrías de un cuadrado actúan sobre sus vértices. ¿Cuántas dejan fijo un vértice concreto?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Órbita y estabilizador",
              "body": "Las ocho simetrías de un cuadrado actúan sobre sus vértices. ¿Cuántas dejan fijo un vértice concreto?",
              "notebook": {
                "model": "La órbita tiene cuatro vértices. Por órbita–estabilizador, el tamaño del estabilizador es 8/4=2: la identidad y la reflexión en la diagonal que pasa por ese vértice.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Órbita y estabilizador",
              "kicker": "Cómo se resuelve",
              "body": "Una acción relaciona elementos de un grupo con transformaciones del conjunto. La órbita enumera destinos; el estabilizador reúne elementos que dejan fijo un punto."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si un grupo finito de orden 12 tiene una órbita de tamaño 3, ¿cuál es el orden del estabilizador?",
              "choices": [
                {
                  "t": "9",
                  "why": "La relación entre ambos tamaños es multiplicativa."
                },
                {
                  "t": "4",
                  "ok": true
                }
              ],
              "explain": "12 dividido entre 3 da 4."
            }
          ],
          "recap": [
            "Una acción relaciona elementos de un grupo con transformaciones del conjunto. La órbita enumera destinos; el estabilizador reúne elementos que dejan fijo un punto."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Núcleo y primer isomorfismo",
          "icon": "layers",
          "summary": "La aplicación que asigna a un entero su paridad es un homomorfismo aditivo. ¿Qué identifica el cociente por su núcleo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Núcleo y primer isomorfismo",
              "body": "La aplicación que asigna a un entero su paridad es un homomorfismo aditivo. ¿Qué identifica el cociente por su núcleo?",
              "notebook": {
                "model": "El núcleo son los enteros pares. Dos enteros tienen la misma paridad cuando su diferencia es par. Quedan dos clases con la suma módulo 2, iguales a la imagen.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Núcleo y primer isomorfismo",
              "kicker": "Cómo se resuelve",
              "body": "El primer teorema de isomorfía identifica el grupo cociente por el núcleo con la imagen del homomorfismo. Un núcleo siempre es normal."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para la reducción de enteros módulo 5, ¿cuál es el núcleo?",
              "choices": [
                {
                  "t": "Los múltiplos de 5",
                  "ok": true
                },
                {
                  "t": "Los cinco restos",
                  "why": "Los restos describen la imagen y las clases, no los elementos que van a cero."
                }
              ],
              "explain": "n va a cero módulo 5 exactamente si 5 divide a n."
            }
          ],
          "recap": [
            "El primer teorema de isomorfía identifica el grupo cociente por el núcleo con la imagen del homomorfismo. Un núcleo siempre es normal."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Ideales y cuerpos",
          "icon": "layers",
          "summary": "¿Por qué los múltiplos de 3 forman un ideal de los enteros?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Ideales y cuerpos",
              "body": "¿Por qué los múltiplos de 3 forman un ideal de los enteros?",
              "notebook": {
                "model": "Son cerrados bajo resta y multiplicar cualquiera por un entero sigue dando un múltiplo de 3. En el anillo cociente quedan las clases 0,1,2. Cada clase no nula tiene inverso multiplicativo.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Ideales y cuerpos",
              "kicker": "Cómo se resuelve",
              "body": "Un ideal absorbe la multiplicación por elementos del anillo. En un cuerpo cada elemento no nulo es invertible."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Es un cuerpo el anillo de restos módulo 6?",
              "choices": [
                {
                  "t": "Sí, porque tiene identidad",
                  "why": "Tener identidad no garantiza inversos para los elementos no nulos."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Las clases no nulas 2 y 3 se multiplican y dan 0; por ejemplo 2 no tiene inverso."
            }
          ],
          "recap": [
            "Un ideal absorbe la multiplicación por elementos del anillo. En un cuerpo cada elemento no nulo es invertible."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Construir un cociente de polinomios",
          "icon": "layers",
          "summary": "Construir un cociente de polinomios",
          "steps": [
            {
              "type": "explain",
              "title": "En R[x] identifica polinomios que tienen igual valor en 2. ¿Qué polinomios representan al cero?",
              "body": "Divide p por x−2 y escribe p=(x−2)q+r con r constante. Al evaluar en 2 resulta r=p(2). Por tanto la clase cero contiene exactamente los múltiplos de x−2.",
              "after": "Evaluar en 2 es un homomorfismo de anillos. Su núcleo es el ideal (x−2), y el cociente se identifica con su imagen R."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "¿Son equivalentes x² y 4 en ese cociente?",
              "choices": [
                {
                  "t": "Sí",
                  "ok": true
                },
                {
                  "t": "No, tienen grados distintos",
                  "why": "La equivalencia depende de evaluar en 2, no de coincidir como polinomios."
                }
              ],
              "explain": "x² y 4 toman el mismo valor en 2 y su diferencia es múltiplo de x−2."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Si se sustituye el ideal por (x²), ¿la clase de x es invertible?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, porque x no es el polinomio cero",
                  "why": "Su cuadrado es cero en el cociente, lo cual impide que sea una unidad no nula."
                }
              ],
              "explain": "Si x tuviera inverso, también x² lo tendría. Cero no es invertible en este anillo."
            }
          ],
          "recap": [
            "Evaluar en 2 es un homomorfismo de anillos. Su núcleo es el ideal (x−2), y el cociente se identifica con su imagen R."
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
