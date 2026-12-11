import { figures, figurasTransferencia } from './_ampliacion-figuras.js';
import { finalAnalitica } from './_retos-analitica.js';
const course = {
  "id": "tangentes-circunferencia",
  "title": "Ecuaciones de las rectas tangentes a una circunferencia",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "circles",
  "level": "Intermedio",
  "tagline": "Tangente en un punto de la circunferencia · Dos tangentes desde un punto exterior · Una tangente vertical",
  "description": "En x²+y²=25, ¿cuál es la ecuación de la tangente en (3,4)?",
  "chapters": [
    {
      "title": "Ecuaciones de las rectas tangentes a una circunferencia",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Tangente en un punto de la circunferencia",
          "icon": "layers",
          "summary": "En x²+y²=25, ¿cuál es la ecuación de la tangente en (3,4)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Tangente en un punto de la circunferencia",
              "body": "En x²+y²=25, ¿cuál es la ecuación de la tangente en (3,4)?",
              "notebook": {
                "model": "El radio es el vector (3,4). Úsalo como normal a la recta: 3(x−3)+4(y−4)=0. Desarrolla: 3x+4y=25.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Tangente en un punto de la circunferencia",
              "kicker": "Cómo se resuelve",
              "body": "Si C es el centro y P el punto de contacto, el vector P−C es normal a la tangente. Así se incluyen las verticales sin dividir por una pendiente."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para centro (2,1) y punto de contacto (5,1), ¿cuál es la tangente?",
              "choices": [
                {
                  "t": "y=1",
                  "why": "y=1 sigue la dirección del radio."
                },
                {
                  "t": "x=5",
                  "ok": true
                }
              ],
              "explain": "El radio es horizontal, así que la tangente es vertical y pasa por x=5."
            }
          ],
          "recap": [
            "Si C es el centro y P el punto de contacto, el vector P−C es normal a la tangente. Así se incluyen las verticales sin dividir por una pendiente."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Dos tangentes desde un punto exterior",
          "icon": "layers",
          "summary": "Desde P=(5,0), busca las tangentes a x²+y²=9. ¿Qué condición identifica sus pendientes?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Dos tangentes desde un punto exterior",
              "body": "Desde P=(5,0), busca las tangentes a x²+y²=9. ¿Qué condición identifica sus pendientes?",
              "notebook": {
                "model": "La familia por P es y=m(x−5), además de la vertical x=5. La vertical queda a distancia 5 y no sirve. En las demás exige que la distancia al origen sea el radio: 5·abs(m)/√(1+m²)=3. Al cuadrar y multiplicar por 1+m², resulta 25m²=9(1+m²). Resta 9m² para obtener 16m²=9. Las dos rectas son y=±(3/4)(x−5).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Dos tangentes desde un punto exterior",
              "kicker": "Cómo se resuelve",
              "body": "abs(m) es el valor absoluto de m. Exigir distancia del centro igual al radio garantiza un único punto de contacto."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Desde (0,5) a la misma circunferencia, ¿qué dos rectas son tangentes?",
              "choices": [
                {
                  "t": "y=5±4x/3",
                  "ok": true
                },
                {
                  "t": "y=5±3x/4",
                  "why": "Intercambiar los ejes cambia la magnitud de las pendientes."
                }
              ],
              "explain": "Para y=mx+5 la distancia del origen es 5/√(1+m²). Al igualarla a 3 sale m=±4/3."
            }
          ],
          "recap": [
            "abs(m) es el valor absoluto de m. Exigir distancia del centro igual al radio garantiza un único punto de contacto."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Una tangente vertical",
          "icon": "layers",
          "summary": "Desde (3,4) buscas tangentes a x²+y²=9. ¿Qué solución perderías si escribes solo y−4=m(x−3)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Una tangente vertical",
              "body": "Desde (3,4) buscas tangentes a x²+y²=9. ¿Qué solución perderías si escribes solo y−4=m(x−3)?",
              "notebook": {
                "model": "La vertical x=3 pasa por el punto exterior y toca en (3,0). Para las restantes exige (4−3m)²=9(1+m²). Al desarrollar sale m=7/24. La otra es y−4=(7/24)(x−3).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Una tangente vertical",
              "kicker": "Cómo se resuelve",
              "body": "Un haz de rectas con pendiente finita deja fuera la vertical. Compruébala por separado o usa una ecuación general."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Desde (0,0), ¿cuántas tangentes reales salen a x²+y²=9?",
              "choices": [
                {
                  "t": "Dos",
                  "why": "Dos tangentes requieren que el punto sea exterior."
                },
                {
                  "t": "Ninguna",
                  "ok": true
                }
              ],
              "explain": "Toda recta que pasa por el centro corta la circunferencia en dos puntos."
            }
          ],
          "recap": [
            "Un haz de rectas con pendiente finita deja fuera la vertical. Compruébala por separado o usa una ecuación general."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Reconstruir las dos rectas sin perder una vertical",
          "icon": "layers",
          "summary": "Reconstruir las dos rectas sin perder una vertical",
          "steps": [
            {
              "type": "explain",
              "title": "Reconstruir las dos rectas sin perder una vertical",
              "kicker": "Anticipa el primer paso",
              "body": "Desde (4,3), ¿qué tangentes salen a x²+y²=16?",
              "notebook": {
                "model": "Comprueba primero x=4, tangente en (4,0). Para y−3=m(x−4), el centro dista abs(3−4m)/√(1+m²). Iguala a 4 y cuadra: 9−24m+16m²=16+16m², luego m=−7/24. Son x=4 e y−3=(−7/24)(x−4).",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "El centro es (−1,3) y el punto de contacto es (3,6). Escribe la tangente como 4x+3y=k. ¿Qué valor toma k?",
              "answer": 30,
              "hint": "El vector del centro al contacto es (4,3); sustituye el propio contacto.",
              "explain": "4·3+3·6=30 y el normal coincide con el radio."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Desde (0,13) a x²+y²=25, escribe las dos ecuaciones completas. ¿Aparece una vertical?",
              "notebook": {
                "model": "La vertical x=0 pasa por el centro. Para y=mx+13 exige 13/√(1+m²)=5, así que m²=144/25. Las rectas son y=13+(12/5)x e y=13−(12/5)x.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "4·3+3·6=30 y el normal coincide con el radio."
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
