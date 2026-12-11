import { figures } from './_ampliacion-figuras.js';
import { finalAnalitica } from './_retos-analitica.js';
const course = {
  "id": "racionalizacion",
  "title": "Racionalización de denominadores",
  "stage": "ESO",
  "standalone": true,
  "subject": "math",
  "cover": "powers",
  "level": "Intermedio",
  "tagline": "Un denominador con raíz · Usar el conjugado · Raíces de índice mayor",
  "description": "Un cuadrado tiene área 2. Un rectángulo de la misma altura tiene área 1. ¿Cómo escribirías su anchura sin dividir entre una raíz?",
  "chapters": [
    {
      "title": "Racionalización de denominadores",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Un denominador con raíz",
          "icon": "layers",
          "summary": "Un cuadrado tiene área 2. Un rectángulo de la misma altura tiene área 1. ¿Cómo escribirías su anchura sin dividir entre una raíz?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Un denominador con raíz",
              "body": "Un cuadrado tiene área 2. Un rectángulo de la misma altura tiene área 1. ¿Cómo escribirías su anchura sin dividir entre una raíz?",
              "notebook": {
                "model": "El lado del cuadrado mide √2. La anchura es 1/√2. Multiplica arriba y abajo por √2. El denominador pasa a 2 y queda √2/2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Un denominador con raíz",
              "kicker": "Cómo se resuelve",
              "body": "Racionalizar es obtener una fracción equivalente con denominador racional. Multiplicar por √2/√2 conserva su valor porque ese cociente vale 1."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué expresión equivale a 6/√3?",
              "choices": [
                {
                  "t": "6√3",
                  "why": "Has cambiado solo el numerador. También debes multiplicar el denominador."
                },
                {
                  "t": "2√3",
                  "ok": true
                }
              ],
              "explain": "6√3/3 se simplifica a 2√3."
            }
          ],
          "recap": [
            "Racionalizar es obtener una fracción equivalente con denominador racional. Multiplicar por √2/√2 conserva su valor porque ese cociente vale 1."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Usar el conjugado",
          "icon": "layers",
          "summary": "¿Por qué multiplicar 1/(3+√5) por (3−√5)/(3−√5)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Usar el conjugado",
              "body": "¿Por qué multiplicar 1/(3+√5) por (3−√5)/(3−√5)?",
              "notebook": {
                "model": "Desarrolla el producto de abajo. El producto es 9−3√5+3√5−5. Los dos términos con raíz se cancelan y queda 4. Arriba queda 3−√5.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Usar el conjugado",
              "kicker": "Cómo se resuelve",
              "body": "El conjugado de a+b es a−b en este producto. La identidad (a+b)(a−b)=a²−b² elimina el término cruzado."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Racionaliza 2/(√7−1).",
              "choices": [
                {
                  "t": "(√7+1)/3",
                  "ok": true
                },
                {
                  "t": "(√7−1)/3",
                  "why": "Repetir el signo no elimina el término cruzado."
                }
              ],
              "explain": "El producto de los denominadores es 7−1=6. Simplifica 2(√7+1)/6."
            }
          ],
          "recap": [
            "El conjugado de a+b es a−b en este producto. La identidad (a+b)(a−b)=a²−b² elimina el término cruzado."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Raíces de índice mayor",
          "icon": "layers",
          "summary": "¿Qué factor necesita ∛2 para convertirse en un entero?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Raíces de índice mayor",
              "body": "¿Qué factor necesita ∛2 para convertirse en un entero?",
              "notebook": {
                "model": "Busca un cubo: 2·4=8. Multiplica por ∛4. Como ∛8=2, resulta 1/∛2=∛4/2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Raíces de índice mayor",
              "kicker": "Cómo se resuelve",
              "body": "El índice indica cuántas veces aparece el mismo factor en la potencia que deshace la raíz."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cómo racionalizas 3/∛9?",
              "choices": [
                {
                  "t": "Multiplico arriba y abajo por ∛9",
                  "why": "9·9=81 y 81 no es un cubo entero."
                },
                {
                  "t": "Multiplico arriba y abajo por ∛3",
                  "ok": true
                }
              ],
              "explain": "9·3=27, así que el denominador pasa a 3 y el resultado es ∛3."
            }
          ],
          "recap": [
            "El índice indica cuántas veces aparece el mismo factor en la potencia que deshace la raíz."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Elegir un factor que conserve la fracción",
          "icon": "layers",
          "summary": "Elegir un factor que conserve la fracción",
          "steps": [
            {
              "type": "explain",
              "title": "Elegir un factor que conserve la fracción",
              "kicker": "Anticipa el primer paso",
              "body": "¿Cómo escribir 3/(√7−2) sin raíz en el denominador?",
              "notebook": {
                "model": "Desarrolla (√7−2)(√7+2): sale 7+2√7−2√7−4=3. Multiplica también el numerador por √7+2. Cancela el factor 3 y queda √7+2.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "En 4/(√5+1)=a+b√5, ¿cuánto vale a?",
              "answer": -1,
              "hint": "El conjugado es √5−1; comprueba el signo del término independiente.",
              "explain": "El denominador pasa a 5−1=4. Tras cancelar queda √5−1."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Un alumno multiplica 1/(√x+1) por (√x−1)/(√x−1). ¿Qué valor de su dominio ha dejado fuera sin querer?",
              "notebook": {
                "model": "En x=1 la expresión original vale 1/2 y el factor introducido es 0/0. Para x≥0 distinto de 1 se obtiene (√x−1)/(x−1); conserva el caso x=1 por separado.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "El denominador pasa a 5−1=4. Tras cancelar queda √5−1."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = figures[course.id];
course.chapters[0].lessons.push(finalAnalitica(course.id));
export default course;
