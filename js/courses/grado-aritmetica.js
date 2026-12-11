import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-aritmetica",
  "title": "Bézout, congruencias y extensiones de cuerpos",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "numbers",
  "level": "Avanzado",
  "tagline": "Bézout y ecuaciones diofánticas · Teorema chino del resto · Extender el cuerpo",
  "description": "¿Admite 18x+30y=6 una solución entera?",
  "chapters": [
    {
      "title": "Bézout, congruencias y extensiones de cuerpos",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Bézout y ecuaciones diofánticas",
          "icon": "layers",
          "summary": "¿Admite 18x+30y=6 una solución entera?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Bézout y ecuaciones diofánticas",
              "body": "¿Admite 18x+30y=6 una solución entera?",
              "notebook": {
                "model": "Euclides da 30−18=12 y 18−12=6. Sustituye: 6=2·18−30. Así x=2 e y=−1 sirven. El mismo procedimiento construye una combinación para cualquier múltiplo del MCD.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Bézout y ecuaciones diofánticas",
              "kicker": "Cómo se resuelve",
              "body": "Una ecuación ax+by=c con enteros a y b no ambos nulos admite solución entera si y solo si el máximo común divisor divide a c."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿La admite 18x+30y=4?",
              "choices": [
                {
                  "t": "Sí, porque hay dos incógnitas",
                  "why": "Solo se permiten enteros y toda combinación es múltiplo de 6."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "El máximo común divisor 6 no divide a 4."
            }
          ],
          "recap": [
            "Una ecuación ax+by=c con enteros a y b no ambos nulos admite solución entera si y solo si el máximo común divisor divide a c."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Teorema chino del resto",
          "icon": "layers",
          "summary": "Busca n con resto 2 módulo 3 y resto 1 módulo 5.",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Teorema chino del resto",
              "body": "Busca n con resto 2 módulo 3 y resto 1 módulo 5.",
              "notebook": {
                "model": "Escribe n=2+3k. Módulo 5 se exige 3k≡4. Como 2 es inverso de 3 módulo 5, k≡8≡3. Sale n≡11 módulo 15.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Teorema chino del resto",
              "kicker": "Cómo se resuelve",
              "body": "Con módulos coprimos, el sistema tiene una clase de solución módulo su producto. Si no son coprimos, primero se debe comprobar compatibilidad."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Pueden cumplirse n≡0 módulo 4 y n≡1 módulo 6?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, siempre por el teorema chino",
                  "why": "Los módulos tienen MCD 2 y los restos tienen distinta paridad."
                }
              ],
              "explain": "La primera condición exige n par y la segunda n impar."
            }
          ],
          "recap": [
            "Con módulos coprimos, el sistema tiene una clase de solución módulo su producto. Si no son coprimos, primero se debe comprobar compatibilidad."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Extender el cuerpo",
          "icon": "layers",
          "summary": "¿Qué elementos necesitas al añadir √2 al cuerpo de los racionales?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Extender el cuerpo",
              "body": "¿Qué elementos necesitas al añadir √2 al cuerpo de los racionales?",
              "notebook": {
                "model": "Las expresiones a+b√2 con a y b racionales son estables bajo suma y producto, ya que (√2)²=2. Para invertir una expresión no nula multiplica por su conjugado y divide por a²−2b². Ese denominador no se anula salvo a=b=0.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Extender el cuerpo",
              "kicker": "Cómo se resuelve",
              "body": "El grado de una extensión finita es su dimensión vectorial sobre el cuerpo inicial. Aquí una base es {1,√2}, por lo que el grado es 2."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué valores puede tomar la imagen de √2 bajo un automorfismo que fija los racionales?",
              "choices": [
                {
                  "t": "Cualquier número real",
                  "why": "El automorfismo debe preservar la ecuación x²=2."
                },
                {
                  "t": "√2 o −√2",
                  "ok": true
                }
              ],
              "explain": "Los dos valores son sus únicas raíces; cambiar el signo de √2 conserva las operaciones."
            }
          ],
          "recap": [
            "El grado de una extensión finita es su dimensión vectorial sobre el cuerpo inicial. Aquí una base es {1,√2}, por lo que el grado es 2."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Cuerpo finito de cuatro elementos",
          "icon": "layers",
          "summary": "En el cuerpo de dos elementos, ¿tiene raíz x²+x+1?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cuerpo finito de cuatro elementos",
              "body": "En el cuerpo de dos elementos, ¿tiene raíz x²+x+1?",
              "notebook": {
                "model": "Sustituye 0 y 1. Ambos dan 1 módulo 2. Al ser cuadrático sin raíces es irreducible. El cociente por ese polinomio es un cuerpo con elementos 0,1,α,1+α.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cuerpo finito de cuatro elementos",
              "kicker": "Cómo se resuelve",
              "body": "En el cociente se impone α²+α+1=0. En característica dos, sumar y restar coinciden."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "En ese cuerpo, ¿cuánto vale α(α+1)?",
              "answer": 1.0,
              "explain": "α²+α=(α+1)+α=1.",
              "wrong": [
                {
                  "v": 0.0,
                  "why": "Si el producto de dos elementos no nulos fuera cero, no sería un cuerpo."
                }
              ]
            }
          ],
          "recap": [
            "En el cociente se impone α²+α+1=0. En característica dos, sumar y restar coinciden."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Describir todas las soluciones enteras",
          "icon": "layers",
          "summary": "Describir todas las soluciones enteras",
          "steps": [
            {
              "type": "explain",
              "title": "Partiendo de 18·2+30·(−1)=6, ¿cómo obtienes todas las parejas enteras de 18x+30y=6?",
              "body": "Divide por 6 para obtener 3x+5y=1. Resta la solución conocida: 3(x−2)=−5(y+1). Como 3 y 5 son coprimos, x−2=5t. Sustituye para hallar y=−1−3t con t entero.",
              "after": "La coprimalidad después de dividir por el MCD permite demostrar que la familia parametrizada contiene todas las soluciones."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "¿Qué pareja da t=−1?",
              "choices": [
                {
                  "t": "x=−3, y=2",
                  "ok": true
                },
                {
                  "t": "x=−3, y=−4",
                  "why": "Al sustituir t negativo el término −3t se vuelve positivo."
                }
              ],
              "explain": "Con t=−1, x=2−5=−3 e y=−1+3=2. En la ecuación original dan −54+60=6."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "¿Hay una solución con x≥0 e y≥0?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, porque sí hay soluciones enteras",
                  "why": "Permitir enteros negativos cambia el problema."
                }
              ],
              "explain": "x=2+5t≥0 obliga a t≥0, mientras que y=−1−3t≥0 obliga a t≤−1."
            }
          ],
          "recap": [
            "La coprimalidad después de dividir por el MCD permite demostrar que la familia parametrizada contiene todas las soluciones."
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
