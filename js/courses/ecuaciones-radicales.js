import { figures, figurasTransferencia } from './_ampliacion-figuras.js';
import { finalAnalitica } from './_retos-analitica.js';
const course = {
  "id": "ecuaciones-radicales",
  "title": "Ecuaciones con radicales",
  "stage": "ESO",
  "standalone": true,
  "subject": "math",
  "cover": "balance",
  "level": "Intermedio",
  "tagline": "Aislar la raíz · Descartar soluciones extrañas · Dos radicales",
  "description": "¿Qué número cumple √(x+5)+1=4?",
  "chapters": [
    {
      "title": "Ecuaciones con radicales",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Aislar la raíz",
          "icon": "layers",
          "summary": "¿Qué número cumple √(x+5)+1=4?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Aislar la raíz",
              "body": "¿Qué número cumple √(x+5)+1=4?",
              "notebook": {
                "model": "Resta 1. Ahora √(x+5)=3. Eleva los dos miembros al cuadrado, resta 5 y sale x=4. Comprueba: √9+1=4.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Aislar la raíz",
              "kicker": "Cómo se resuelve",
              "body": "El radicando es la expresión dentro de la raíz. La raíz cuadrada real exige radicando no negativo y devuelve un valor no negativo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Resuelve 2√(x−1)=6.",
              "choices": [
                {
                  "t": "x=4",
                  "why": "Después de dividir entre 2 queda una raíz igual a 3. Aún hay que elevar al cuadrado."
                },
                {
                  "t": "x=10",
                  "ok": true
                }
              ],
              "explain": "√(x−1)=3 da x−1=9. Con 10 se obtiene 2·3=6."
            }
          ],
          "recap": [
            "El radicando es la expresión dentro de la raíz. La raíz cuadrada real exige radicando no negativo y devuelve un valor no negativo."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Descartar soluciones extrañas",
          "icon": "layers",
          "summary": "Al resolver √(x+2)=x aparecen 2 y −1. ¿Sirven ambos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Descartar soluciones extrañas",
              "body": "Al resolver √(x+2)=x aparecen 2 y −1. ¿Sirven ambos?",
              "notebook": {
                "model": "La raíz es no negativa, así que x debe ser no negativo. Al cuadrar resulta x²−x−2=0. Sustituye: √4=2, mientras que √1 no es −1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Descartar soluciones extrañas",
              "kicker": "Cómo se resuelve",
              "body": "Una solución extraña satisface una ecuación transformada y falla en la original. Elevar al cuadrado puede introducirla."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué soluciones tiene √(x+6)=x?",
              "choices": [
                {
                  "t": "Solo 3",
                  "ok": true
                },
                {
                  "t": "3 y −2",
                  "why": "Para −2 el primer miembro es 2 y el segundo es −2."
                }
              ],
              "explain": "x²−x−6=(x−3)(x+2). Solo 3 cumple la ecuación original."
            }
          ],
          "recap": [
            "Una solución extraña satisface una ecuación transformada y falla en la original. Elevar al cuadrado puede introducirla."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Dos radicales",
          "icon": "layers",
          "summary": "Resuelve √(x+5)−√x=1. ¿Qué raíz aislarías primero?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Dos radicales",
              "body": "Resuelve √(x+5)−√x=1. ¿Qué raíz aislarías primero?",
              "notebook": {
                "model": "Exige x≥0. Escribe √(x+5)=1+√x. Al cuadrar, x+5=1+2√x+x. Queda √x=2. Para x=4 se verifica 3−2=1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Dos radicales",
              "kicker": "Cómo se resuelve",
              "body": "Al elevar una suma al cuadrado aparece el término doble: (a+b)²=a²+2ab+b²."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuál es la solución de √(x+8)−√x=2?",
              "choices": [
                {
                  "t": "4",
                  "why": "Con 4 la diferencia es √12−2, que no vale 2."
                },
                {
                  "t": "1",
                  "ok": true
                }
              ],
              "explain": "Aísla la primera raíz y cuadra: x+8=x+4+4√x. Por tanto √x=1."
            }
          ],
          "recap": [
            "Al elevar una suma al cuadrado aparece el término doble: (a+b)²=a²+2ab+b²."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Resolver y comprobar todos los candidatos",
          "icon": "layers",
          "summary": "Resolver y comprobar todos los candidatos",
          "steps": [
            {
              "type": "explain",
              "title": "Resolver y comprobar todos los candidatos",
              "kicker": "Anticipa el primer paso",
              "body": "Un segmento mide √(2x+3) y otro x. ¿Cuándo coinciden sus longitudes?",
              "notebook": {
                "model": "Exige x≥0. Cuadra ambos miembros: x²−2x−3=(x−3)(x+1)=0. −1 no es una longitud válida. En 3 se comprueba √9=3.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "¿Qué longitud x satisface √(3x+4)=x?",
              "answer": 4,
              "hint": "Examina el signo de cada raíz de x²−3x−4.",
              "explain": "(x−4)(x+1)=0. −1 se descarta y 4 cumple √16=4."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "¿Tiene el mismo conjunto de soluciones √(3x+4)=−x? Compruébalo sin empezar otra cuadrática.",
              "notebook": {
                "model": "Al cuadrar salen los mismos candidatos, pero ahora x≤0. En −1 ambos miembros valen 1. En 4 no coinciden. La nueva solución es solo −1.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "(x−4)(x+1)=0. −1 se descarta y 4 cumple √16=4."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = figures[course.id];
course.chapters[0].lessons.push(finalAnalitica(course.id));
course.chapters.at(-1).lessons[0].steps[0].widget = figurasTransferencia[course.id];
export default course;
