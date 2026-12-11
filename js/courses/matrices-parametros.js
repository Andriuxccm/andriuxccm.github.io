import { figurasEtapa } from '../topics/figuras-unidades-etapa.js';
export default {
  "id": "matrices-parametros",
  "title": "Gauss, rango y discusión de sistemas con parámetros",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "linalg",
  "level": "Avanzado",
  "tagline": "Reducir sin perder un caso · Rouché–Frobenius · Elegir la regla de Cramer",
  "description": "Estudia x+y=2, x+ay=3. ¿Qué pasa al restar las dos filas?",
  "chapters": [
    {
      "title": "Gauss, rango y discusión de sistemas con parámetros",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Reducir sin perder un caso",
          "icon": "layers",
          "summary": "Estudia x+y=2, x+ay=3. ¿Qué pasa al restar las dos filas?",
          "steps": [
            {
              widget: figurasEtapa['matrices-parametros'],
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reducir sin perder un caso",
              "body": "Estudia x+y=2, x+ay=3. ¿Qué pasa al restar las dos filas?",
              "notebook": {
                "model": "Resta la primera ecuación a la segunda. Queda (a−1)y=1. Si a≠1, y=1/(a−1) y x=2−y. Para a=1 queda 0=1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reducir sin perder un caso",
              "kicker": "Cómo se resuelve",
              "body": "Un pivote permite despejar una incógnita. Si contiene un parámetro, estudia cuándo se anula antes de dividir."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En x+y=2, x+ay=2 con a=1, ¿cuántas soluciones hay?",
              "choices": [
                {
                  "t": "Ninguna",
                  "why": "La resta da 0=0, no 0=1."
                },
                {
                  "t": "Infinitas",
                  "ok": true
                }
              ],
              "explain": "Las ecuaciones coinciden y cualquier pareja con x+y=2 sirve."
            }
          ],
          "recap": [
            "Un pivote permite despejar una incógnita. Si contiene un parámetro, estudia cuándo se anula antes de dividir."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Rouché–Frobenius",
          "icon": "layers",
          "summary": "¿Qué revela la fila (0,0 ∣ 5) al reducir una matriz ampliada?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Rouché–Frobenius",
              "body": "¿Qué revela la fila (0,0 ∣ 5) al reducir una matriz ampliada?",
              "notebook": {
                "model": "La parte de coeficientes tiene una fila nula. La ampliada conserva un pivote en la última columna. La ecuación 0=5 hace imposible el sistema.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Rouché–Frobenius",
              "kicker": "Cómo se resuelve",
              "body": "El rango cuenta pivotes. Hay solución si el rango de la matriz de coeficientes y el de la ampliada coinciden. Si además igualan el número de incógnitas, es única."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Tres incógnitas y ambos rangos iguales a 2: ¿qué hay?",
              "choices": [
                {
                  "t": "Infinitas soluciones con un parámetro libre",
                  "ok": true
                },
                {
                  "t": "Una única solución",
                  "why": "Dos pivotes no determinan tres incógnitas."
                }
              ],
              "explain": "Queda una incógnita libre porque 3−2=1."
            }
          ],
          "recap": [
            "El rango cuenta pivotes. Hay solución si el rango de la matriz de coeficientes y el de la ampliada coinciden. Si además igualan el número de incógnitas, es única."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Elegir la regla de Cramer",
          "icon": "layers",
          "summary": "Para 2x+y=5, x−y=1, ¿cómo recuperar x con determinantes?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Elegir la regla de Cramer",
              "body": "Para 2x+y=5, x−y=1, ¿cómo recuperar x con determinantes?",
              "notebook": {
                "model": "Para una matriz con filas (a,b) y (c,d), el determinante es ad−bc. Aquí vale 2·(−1)−1·1=−3. Al sustituir la primera columna por (5,1) sale 5·(−1)−1·1=−6. Su cociente da x=2 y luego y=1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Elegir la regla de Cramer",
              "kicker": "Cómo se resuelve",
              "body": "Cramer se aplica a sistemas cuadrados con determinante no nulo. Cada incógnita usa el reemplazo de su propia columna."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si el determinante de coeficientes vale cero, ¿puedes concluir que no hay solución?",
              "choices": [
                {
                  "t": "Sí, siempre",
                  "why": "Un sistema de dos ecuaciones idénticas es compatible."
                },
                {
                  "t": "No, hay que estudiar los rangos",
                  "ok": true
                }
              ],
              "explain": "Determinante cero descarta una solución única en un sistema cuadrado. Puede haber ninguna o infinitas."
            }
          ],
          "recap": [
            "Cramer se aplica a sistemas cuadrados con determinante no nulo. Cada incógnita usa el reemplazo de su propia columna."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Calcular rangos y resolver por dos procedimientos",
          "icon": "layers",
          "summary": "Calcular rangos y resolver por dos procedimientos",
          "steps": [
            {
              "type": "explain",
              "title": "Calcular rangos y resolver por dos procedimientos",
              "kicker": "Anticipa el primer paso",
              "body": "Compara el sistema x+y=4, 2x+2y=b. ¿Qué indican sus matrices?",
              "notebook": {
                "model": "En la matriz ampliada resta dos veces la fila uno a la segunda. Queda [0,0 ∣ b−8]. El rango de coeficientes es 1. Si b=8 el ampliado también es 1 y queda libre una variable. Si b≠8 el ampliado es 2 y aparece contradicción.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Usa Cramer en 3x+y=7, x−y=1. ¿Cuánto vale y?",
              "answer": 1,
              "hint": "Para y sustituye la segunda columna y calcula ad−bc en numerador y denominador.",
              "explain": "El determinante original es −3−1=−4. Al poner (7,1) en la segunda columna queda 3−7=−4. El cociente es 1; entonces x=2."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Un informe dice solo «la matriz de coeficientes tiene rango 2» en un sistema de tres incógnitas. ¿Garantiza infinitas soluciones?",
              "notebook": {
                "model": "También necesitas el rango ampliado. Con rango ampliado 2 hay una variable libre; con rango 3 aparece una contradicción. El rango de coeficientes por sí solo no permite decidir.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "El determinante original es −3−1=−4. Al poner (7,1) en la segunda columna queda 3−7=−4. El cociente es 1; entonces x=2."
          ]
        }
      ]
    }
  ]
};
