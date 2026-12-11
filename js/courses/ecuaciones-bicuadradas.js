import { figures, figurasTransferencia } from './_ampliacion-figuras.js';
import { finalAnalitica } from './_retos-analitica.js';
const course = {
  "id": "ecuaciones-bicuadradas",
  "title": "Ecuaciones bicuadradas",
  "stage": "ESO",
  "standalone": true,
  "subject": "math",
  "cover": "quadratics",
  "level": "Intermedio",
  "tagline": "Cambiar de incógnita · Cero y valores negativos · Construir un modelo",
  "description": "En x⁴−5x²+4=0, ¿qué bloque aparece dos veces?",
  "chapters": [
    {
      "title": "Ecuaciones bicuadradas",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Cambiar de incógnita",
          "icon": "layers",
          "summary": "En x⁴−5x²+4=0, ¿qué bloque aparece dos veces?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cambiar de incógnita",
              "body": "En x⁴−5x²+4=0, ¿qué bloque aparece dos veces?",
              "notebook": {
                "model": "Llama t a x². Entonces x⁴=t². Factoriza t²−5t+4=(t−1)(t−4). De t=1 o 4 salen x=−2, −1, 1, 2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cambiar de incógnita",
              "kicker": "Cómo se resuelve",
              "body": "Una bicuadrada tiene forma ax⁴+bx²+c=0, con a distinto de cero. En los reales, t=x² siempre es no negativo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué soluciones tiene x⁴−10x²+9=0?",
              "choices": [
                {
                  "t": "1 y 9",
                  "why": "Esos son los valores de t. Todavía tienes que recuperar x."
                },
                {
                  "t": "−3, −1, 1 y 3",
                  "ok": true
                }
              ],
              "explain": "Los factores en t son (t−1)(t−9). Cada valor positivo da dos raíces opuestas."
            }
          ],
          "recap": [
            "Una bicuadrada tiene forma ax⁴+bx²+c=0, con a distinto de cero. En los reales, t=x² siempre es no negativo."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Cero y valores negativos",
          "icon": "layers",
          "summary": "¿Cuántas soluciones reales distintas tiene x⁴+4x²=0?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cero y valores negativos",
              "body": "¿Cuántas soluciones reales distintas tiene x⁴+4x²=0?",
              "notebook": {
                "model": "Factoriza x²(x²+4). El primer factor da x=0. El segundo exigiría x²=−4, imposible en los reales.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cero y valores negativos",
              "kicker": "Cómo se resuelve",
              "body": "Una raíz repetida cuenta una sola vez cuando piden soluciones distintas. Los valores negativos de t no dan raíces reales."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuántas soluciones reales distintas da x⁴−9x²=0?",
              "choices": [
                {
                  "t": "Tres",
                  "ok": true
                },
                {
                  "t": "Cuatro",
                  "why": "Las dos escrituras +0 y −0 nombran el mismo número."
                }
              ],
              "explain": "x²(x−3)(x+3)=0, con soluciones −3, 0 y 3."
            }
          ],
          "recap": [
            "Una raíz repetida cuenta una sola vez cuando piden soluciones distintas. Los valores negativos de t no dan raíces reales."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Construir un modelo",
          "icon": "layers",
          "summary": "Un cuadrado tiene lado x. Su área A cumple A²−13A+36=0. ¿Qué lados puede tener?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Construir un modelo",
              "body": "Un cuadrado tiene lado x. Su área A cumple A²−13A+36=0. ¿Qué lados puede tener?",
              "notebook": {
                "model": "Factoriza (A−4)(A−9)=0. Las áreas son 4 y 9. Sus lados son 2 y 3, porque una longitud debe ser positiva.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Construir un modelo",
              "kicker": "Cómo se resuelve",
              "body": "Una restricción del enunciado puede descartar raíces que sí resuelven la ecuación algebraica."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Un cuadrado de lado x cumple x⁴−17x²+16=0. ¿Qué longitudes sirven?",
              "choices": [
                {
                  "t": "−4, −1, 1 y 4",
                  "why": "Una longitud no admite valores negativos."
                },
                {
                  "t": "1 y 4",
                  "ok": true
                }
              ],
              "explain": "Las áreas posibles son 1 y 16. Sus raíces positivas dan los dos lados."
            }
          ],
          "recap": [
            "Una restricción del enunciado puede descartar raíces que sí resuelven la ecuación algebraica."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "¿Cuántas alturas admite el modelo?",
          "icon": "layers",
          "summary": "¿Cuántas alturas admite el modelo?",
          "steps": [
            {
              "type": "explain",
              "title": "¿Cuántas alturas admite el modelo?",
              "kicker": "Anticipa el primer paso",
              "body": "Resuelve x⁴−7x²+10=0 sin que un tanteo oculte raíces.",
              "notebook": {
                "model": "Escribe t=x². Dos números de suma 7 y producto 10 son 2 y 5. Por eso t²−7t+10=(t−2)(t−5). Cada t positivo da dos raíces: ±√2 y ±√5.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "¿Cuántas raíces reales distintas tiene x⁴−6x²+9=0?",
              "answer": 2,
              "hint": "La cuadrática en t tiene una raíz doble positiva.",
              "explain": "(t−3)²=0 da solo t=3, que corresponde a x=√3 y x=−√3."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Un rectángulo tiene lados x² y x²−3 en metros, con x positivo. Su área es 4 m². Halla x y explica qué restricciones empleas.",
              "notebook": {
                "model": "Impón x²>3 y x>0. Con t=x² queda t(t−3)=4, es decir (t−4)(t+1)=0. Solo t=4 es admisible. Sale x=2, y los lados 4 y 1 verifican el área.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "(t−3)²=0 da solo t=3, que corresponde a x=√3 y x=−√3."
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
