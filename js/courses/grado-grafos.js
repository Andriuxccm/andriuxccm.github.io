import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-grafos",
  "title": "Conectividad, cortes y flujos en redes",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "graphs",
  "level": "Avanzado",
  "tagline": "Detectar un puente · Certificar un flujo máximo · Existencia de emparejamiento",
  "description": "Un triángulo ABC se une al vértice D solo mediante CD. ¿Qué arista desconecta el grafo si la borras?",
  "chapters": [
    {
      "title": "Conectividad, cortes y flujos en redes",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Detectar un puente",
          "icon": "layers",
          "summary": "Un triángulo ABC se une al vértice D solo mediante CD. ¿Qué arista desconecta el grafo si la borras?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Detectar un puente",
              "body": "Un triángulo ABC se une al vértice D solo mediante CD. ¿Qué arista desconecta el grafo si la borras?",
              "notebook": {
                "model": "Al borrar CD, D queda aislado. Al borrar un lado del triángulo queda otro camino entre sus extremos. Solo CD es puente.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Detectar un puente",
              "kicker": "Cómo se resuelve",
              "body": "Un puente es una arista cuya supresión aumenta el número de componentes conexas de un grafo no dirigido."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Puede una arista de un ciclo ser puente?",
              "choices": [
                {
                  "t": "Sí, si el ciclo tiene más de tres vértices",
                  "why": "Tras borrarla, el resto del ciclo sigue conectando sus extremos."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Todo camino que usaba esa arista puede desviarse por el ciclo restante."
            }
          ],
          "recap": [
            "Un puente es una arista cuya supresión aumenta el número de componentes conexas de un grafo no dirigido."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Certificar un flujo máximo",
          "icon": "layers",
          "summary": "De s salen dos arcos hacia a y b de capacidades 3 y 2. Desde a y b llegan a t arcos de capacidad 4 cada uno. ¿Cuál es el flujo máximo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Certificar un flujo máximo",
              "body": "De s salen dos arcos hacia a y b de capacidades 3 y 2. Desde a y b llegan a t arcos de capacidad 4 cada uno. ¿Cuál es el flujo máximo?",
              "notebook": {
                "model": "Envía 3 por a y 2 por b. Es factible y vale 5. El corte que separa s tiene capacidad 5: ningún flujo puede superar esa cifra.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Certificar un flujo máximo",
              "kicker": "Cómo se resuelve",
              "body": "Un flujo respeta capacidades y conservación en los vértices intermedios. Un corte da una cota superior; igualar esa cota certifica optimalidad."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si el arco b→t baja a capacidad 1, ¿cuánto puedes enviar?",
              "answer": 4.0,
              "explain": "Envía 3 por a y 1 por b. El corte con s y b en el lado de origen tiene capacidad 4.",
              "wrong": [
                {
                  "v": 5.0,
                  "why": "Una unidad que llega a b ya no puede salir."
                }
              ]
            }
          ],
          "recap": [
            "Un flujo respeta capacidades y conservación en los vértices intermedios. Un corte da una cota superior; igualar esa cota certifica optimalidad."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Existencia de emparejamiento",
          "icon": "layers",
          "summary": "Tres alumnas quieren proyectos distintos. Dos de ellas solo admiten el mismo proyecto. ¿Puede cada una conseguir uno?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Existencia de emparejamiento",
              "body": "Tres alumnas quieren proyectos distintos. Dos de ellas solo admiten el mismo proyecto. ¿Puede cada una conseguir uno?",
              "notebook": {
                "model": "Para ese par, el conjunto de proyectos vecinos tiene tamaño uno. No alcanza para asignar proyectos diferentes a ambas, sin importar qué acepte la tercera.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Existencia de emparejamiento",
              "kicker": "Cómo se resuelve",
              "body": "El teorema de Hall garantiza un emparejamiento que cubra una parte finita del grafo bipartito si todo subconjunto de esa parte tiene al menos tantos vecinos como miembros."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Basta que cada persona acepte al menos un proyecto?",
              "choices": [
                {
                  "t": "Sí",
                  "why": "Podrían aceptar todas únicamente el mismo proyecto."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Hay que verificar también los subconjuntos con varias personas."
            }
          ],
          "recap": [
            "El teorema de Hall garantiza un emparejamiento que cubra una parte finita del grafo bipartito si todo subconjunto de esa parte tiene al menos tantos vecinos como miembros."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Construir un emparejamiento y un certificado",
          "icon": "layers",
          "summary": "Construir un emparejamiento y un certificado",
          "steps": [
            {
              "type": "explain",
              "title": "Ana acepta X o Y, Bea solo X y Cris Y o Z. ¿Cómo das un proyecto distinto a cada una?",
              "body": "Empieza con Bea→X porque no tiene alternativa. A Ana le queda Y. Cris puede tomar Z. Comprueba los tres: cada persona recibe un proyecto aceptado y nadie repite.",
              "after": "Si una asignación parcial bloquea a alguien, un camino alternante alterna aristas libres con aristas del emparejamiento para liberar una plaza."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Si empiezas erróneamente con Ana→X y Cris→Y, ¿qué reasignación admite a Bea?",
              "choices": [
                {
                  "t": "Cris→Z, Ana→Y y Bea→X",
                  "ok": true
                },
                {
                  "t": "Mantener a Ana en X y dar X a Bea",
                  "why": "La segunda opción infringe la capacidad de un proyecto."
                }
              ],
              "explain": "Reasigna Cris a Z, libera Y para Ana y libera así X para Bea. Al final los tres proyectos son distintos."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Se elimina Z de la lista de Cris y se conserva todo lo demás. ¿Qué descarta cualquier solución?",
              "choices": [
                {
                  "t": "Las tres personas solo tienen dos proyectos vecinos",
                  "ok": true
                },
                {
                  "t": "Ana tiene dos proyectos disponibles",
                  "why": "Tener dos alternativas individuales no impide un bloqueo global."
                }
              ],
              "explain": "El subconjunto de las tres personas tiene solo X e Y por vecinos y viola la condición de Hall."
            }
          ],
          "recap": [
            "Si una asignación parcial bloquea a alguien, un camino alternante alterna aristas libres con aristas del emparejamiento para liberar una plaza."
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
