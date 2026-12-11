import { figures, figurasTransferencia } from './_ampliacion-figuras.js';
import { finalAnalitica } from './_retos-analitica.js';
const course = {
  "id": "circunferencia-tres-puntos",
  "title": "Ecuación de una circunferencia que pasa por tres puntos",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "conics",
  "level": "Intermedio",
  "tagline": "Encontrar el centro con mediatrices · Resolver desde la forma general · Cuándo faltan datos",
  "description": "¿Qué circunferencia pasa por A=(0,0), B=(4,0) y C=(0,6)?",
  "chapters": [
    {
      "title": "Ecuación de una circunferencia que pasa por tres puntos",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Encontrar el centro con mediatrices",
          "icon": "layers",
          "summary": "¿Qué circunferencia pasa por A=(0,0), B=(4,0) y C=(0,6)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Encontrar el centro con mediatrices",
              "body": "¿Qué circunferencia pasa por A=(0,0), B=(4,0) y C=(0,6)?",
              "notebook": {
                "model": "La mediatriz de AB es x=2 y la de AC es y=3. Su cruce es el centro (2,3). El radio al cuadrado es 2²+3²=13. Escribe (x−2)²+(y−3)²=13.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Encontrar el centro con mediatrices",
              "kicker": "Cómo se resuelve",
              "body": "La mediatriz contiene los puntos equidistantes de los extremos del segmento. Dos mediatrices determinan el circuncentro de tres puntos no alineados."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué ecuación pasa por (0,0), (6,0) y (0,8)?",
              "choices": [
                {
                  "t": "(x−3)²+(y−4)²=5",
                  "why": "El miembro derecho es el cuadrado del radio."
                },
                {
                  "t": "(x−3)²+(y−4)²=25",
                  "ok": true
                }
              ],
              "explain": "Las mediatrices dan centro (3,4). La distancia al origen es 5."
            }
          ],
          "recap": [
            "La mediatriz contiene los puntos equidistantes de los extremos del segmento. Dos mediatrices determinan el circuncentro de tres puntos no alineados."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Resolver desde la forma general",
          "icon": "layers",
          "summary": "¿Cómo hallar la circunferencia por (1,0), (0,1) y (2,1) mediante un sistema?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Resolver desde la forma general",
              "body": "¿Cómo hallar la circunferencia por (1,0), (0,1) y (2,1) mediante un sistema?",
              "notebook": {
                "model": "Usa x²+y²+Dx+Ey+F=0. Los dos primeros puntos dan D+F=−1 y E+F=−1. El tercero da 2D+E+F=−5. Resta la segunda ecuación a la tercera: D=−2. Luego E=−2 y F=1. Queda (x−1)²+(y−1)²=1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Resolver desde la forma general",
              "kicker": "Cómo se resuelve",
              "body": "D, E y F son los tres coeficientes que se obtienen sustituyendo las coordenadas de los tres puntos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué ecuación pasa por (1,0), (0,1) y (−1,0)?",
              "choices": [
                {
                  "t": "x²+y²=1",
                  "ok": true
                },
                {
                  "t": "x²+y²=x+y",
                  "why": "En (−1,0) la segunda igualdad daría 1=−1."
                }
              ],
              "explain": "Los tres puntos quedan a distancia 1 del origen; sustitúyelos para verificar."
            }
          ],
          "recap": [
            "D, E y F son los tres coeficientes que se obtienen sustituyendo las coordenadas de los tres puntos."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Cuándo faltan datos",
          "icon": "layers",
          "summary": "¿Puedes encontrar una circunferencia por (0,0), (2,0) y (4,0)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cuándo faltan datos",
              "body": "¿Puedes encontrar una circunferencia por (0,0), (2,0) y (4,0)?",
              "notebook": {
                "model": "Las mediatrices de los dos segmentos contiguos son x=1 y x=3. No se cruzan: los tres puntos alineados no admiten una circunferencia.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cuándo faltan datos",
              "kicker": "Cómo se resuelve",
              "body": "Tres puntos distintos no alineados determinan una única circunferencia. Con solo dos puntos distintos hay infinitas posibles."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Te dan A=(0,0), B=(4,0) y de nuevo A. ¿Cuántas circunferencias encajan?",
              "choices": [
                {
                  "t": "Ninguna",
                  "why": "Repetir un punto no crea una condición independiente."
                },
                {
                  "t": "Infinitas",
                  "ok": true
                }
              ],
              "explain": "Cualquier centro en x=2 tiene la misma distancia a A y B."
            }
          ],
          "recap": [
            "Tres puntos distintos no alineados determinan una única circunferencia. Con solo dos puntos distintos hay infinitas posibles."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Tres puntos sin segmentos horizontales ni verticales",
          "icon": "layers",
          "summary": "Tres puntos sin segmentos horizontales ni verticales",
          "steps": [
            {
              "type": "explain",
              "title": "Tres puntos sin segmentos horizontales ni verticales",
              "kicker": "Anticipa el primer paso",
              "body": "Halla la circunferencia por (3,1), (2,2) y (0,−2).",
              "notebook": {
                "model": "Usa x²+y²+Dx+Ey+F=0. Las tres ecuaciones son 3D+E+F=−10, 2D+2E+F=−8 y −2E+F=−4. Restando la segunda de la primera sale D−E=−2. Restando la tercera de la segunda, 2D+4E=−4. Luego E=0, D=−2 y F=−4: (x−1)²+y²=5.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Para la circunferencia por (4,0), (2,2) y (0,0), ¿cuánto vale F en x²+y²+Dx+Ey+F=0?",
              "answer": 0,
              "hint": "Sustituye primero el punto que elimina más términos.",
              "explain": "Al sustituir (0,0) solo queda F=0."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Completa esa segunda ecuación y da centro y radio. Verifica los tres puntos.",
              "notebook": {
                "model": "(4,0) da D=−4 y (2,2) da E=0. Completar el cuadrado deja (x−2)²+y²=4, centro (2,0), radio 2. Los tres están a dos unidades del centro.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "Al sustituir (0,0) solo queda F=0."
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
