import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-logica",
  "title": "Conjuntos cociente, órdenes y modelos lógicos",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "logic",
  "level": "Avanzado",
  "tagline": "Clases de equivalencia · Orden parcial · Verdad en un modelo",
  "description": "Agrupa los enteros según su resto al dividir entre 3. ¿Pertenecen −1 y 5 al mismo grupo?",
  "chapters": [
    {
      "title": "Conjuntos cociente, órdenes y modelos lógicos",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Clases de equivalencia",
          "icon": "layers",
          "summary": "Agrupa los enteros según su resto al dividir entre 3. ¿Pertenecen −1 y 5 al mismo grupo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Clases de equivalencia",
              "body": "Agrupa los enteros según su resto al dividir entre 3. ¿Pertenecen −1 y 5 al mismo grupo?",
              "notebook": {
                "model": "Resta: 5−(−1)=6 es múltiplo de 3. Ambos están en la clase de 2. Cada entero pertenece a exactamente una de las tres clases.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Clases de equivalencia",
              "kicker": "Cómo se resuelve",
              "body": "Una relación de equivalencia es reflexiva, simétrica y transitiva. El conjunto cociente reúne sus clases en lugar de sus elementos individuales."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿La regla [n] ↦ n da el mismo resultado para cualquier representante entero de la clase?",
              "choices": [
                {
                  "t": "Sí, porque los representantes son enteros",
                  "why": "Compartir clase no implica ser el mismo entero."
                },
                {
                  "t": "No, puede cambiar al sustituir 2 por 5",
                  "ok": true
                }
              ],
              "explain": "Una función bien definida debe producir la misma salida con cualquier representante de la clase."
            }
          ],
          "recap": [
            "Una relación de equivalencia es reflexiva, simétrica y transitiva. El conjunto cociente reúne sus clases en lugar de sus elementos individuales."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Orden parcial",
          "icon": "layers",
          "summary": "Con la divisibilidad como orden en {1,2,3,6}, ¿cuál es la menor cota superior de 2 y 3?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Orden parcial",
              "body": "Con la divisibilidad como orden en {1,2,3,6}, ¿cuál es la menor cota superior de 2 y 3?",
              "notebook": {
                "model": "Las cotas superiores deben ser múltiplos de ambos. En este conjunto solo 6 lo es. Análogamente 1 es la mayor cota inferior.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Orden parcial",
              "kicker": "Cómo se resuelve",
              "body": "Un orden parcial requiere reflexividad, antisimetría y transitividad. Dos elementos pueden ser incomparables."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Son comparables 2 y 3 en este orden?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, porque 2<3",
                  "why": "Aquí comparar significa dividir, no preceder numéricamente."
                }
              ],
              "explain": "Ni 2 divide a 3 ni 3 divide a 2."
            }
          ],
          "recap": [
            "Un orden parcial requiere reflexividad, antisimetría y transitividad. Dos elementos pueden ser incomparables."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Verdad en un modelo",
          "icon": "layers",
          "summary": "Considera la frase «para todo x existe y tal que y<x». ¿Es verdadera tanto en los enteros como en los naturales?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Verdad en un modelo",
              "body": "Considera la frase «para todo x existe y tal que y<x». ¿Es verdadera tanto en los enteros como en los naturales?",
              "notebook": {
                "model": "En los enteros toma y=x−1. En los naturales el menor elemento carece de predecesor menor. Cambiar el dominio altera la verdad de la misma fórmula.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Verdad en un modelo",
              "kicker": "Cómo se resuelve",
              "body": "La sintaxis fija las expresiones permitidas. Un modelo interpreta sus símbolos y su dominio; la semántica determina entonces si una fórmula es verdadera."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Basta encontrar un modelo donde una frase es falsa para descartar que sea válida en todos los modelos?",
              "choices": [
                {
                  "t": "No, hacen falta infinitos",
                  "why": "Negar una afirmación universal exige un solo contraejemplo."
                },
                {
                  "t": "Sí",
                  "ok": true
                }
              ],
              "explain": "Ese modelo exhibe exactamente el fallo de validez universal."
            }
          ],
          "recap": [
            "La sintaxis fija las expresiones permitidas. Un modelo interpreta sus símbolos y su dominio; la semántica determina entonces si una fórmula es verdadera."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Numerabilidad y diagonal",
          "icon": "layers",
          "summary": "Si alguien enumera sucesiones infinitas de ceros y unos en filas, ¿cómo construir una ausente?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Numerabilidad y diagonal",
              "body": "Si alguien enumera sucesiones infinitas de ceros y unos en filas, ¿cómo construir una ausente?",
              "notebook": {
                "model": "En la posición n elige el bit opuesto al de la fila n en su columna n. La nueva sucesión difiere de cada fila al menos en esa posición.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Numerabilidad y diagonal",
              "kicker": "Cómo se resuelve",
              "body": "Numerable significa que se puede enumerar mediante números naturales. La diagonalización contradice cualquier supuesta enumeración de todas las sucesiones binarias."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Se aplica esta prueba sin cambios a las cadenas binarias finitas?",
              "choices": [
                {
                  "t": "No, la nueva diagonal es infinita",
                  "ok": true
                },
                {
                  "t": "Sí, basta que haya infinitas cadenas",
                  "why": "Las cadenas finitas pueden ordenarse primero por longitud."
                }
              ],
              "explain": "El objeto construido debe pertenecer al conjunto que se pretende enumerar."
            }
          ],
          "recap": [
            "Numerable significa que se puede enumerar mediante números naturales. La diagonalización contradice cualquier supuesta enumeración de todas las sucesiones binarias."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Comprobar que una operación desciende al cociente",
          "icon": "layers",
          "summary": "Comprobar que una operación desciende al cociente",
          "steps": [
            {
              "type": "explain",
              "title": "En las clases módulo 4, ¿depende [a+b] de los representantes?",
              "body": "Si a cambia a a+4r y b a b+4s, la suma cambia en 4(r+s). Ambas sumas están en la misma clase. Esto sirve para todos los representantes.",
              "after": "Una operación está bien definida en el cociente si reemplazar argumentos por equivalentes produce resultados equivalentes."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "¿Cuál regla da un entero independiente del representante de [a] módulo 4?",
              "choices": [
                {
                  "t": "El resto entre 0 y 3 al dividir a por 4",
                  "ok": true
                },
                {
                  "t": "El entero a tal como se escribió",
                  "why": "1 y 5 representan la misma clase y son enteros diferentes."
                }
              ],
              "explain": "Todo entero tiene un único resto entre cero y tres módulo cuatro. En cambio la clase de 1 también está representada por 5."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Alguien propone [a]↦[a/2] entre clases enteras módulo 4 y la restringe a representantes pares. ¿Basta esa restricción?",
              "choices": [
                {
                  "t": "No, 2 y 6 producen clases distintas",
                  "ok": true
                },
                {
                  "t": "Sí, toda mitad de un par es entera",
                  "why": "Ser entero garantiza que la expresión se puede escribir, pero falta independencia de representante."
                }
              ],
              "explain": "[2]=[6], mientras que [1]≠[3]. La propuesta no define la función declarada."
            }
          ],
          "recap": [
            "Una operación está bien definida en el cociente si reemplazar argumentos por equivalentes produce resultados equivalentes."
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
