import { practicasManipulables } from './_practica-manipulable.js';
import { figures, figurasTransferencia } from './_ampliacion-figuras.js';
import { finalAnalitica } from './_retos-analitica.js';
const course = {
  "id": "recta-circunferencia",
  "title": "Posición relativa de una recta y una circunferencia",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "circles",
  "level": "Intermedio",
  "tagline": "Contar intersecciones · Rectas oblicuas · Familias con parámetro",
  "description": "Una rueda de radio 5 tiene centro en el origen. ¿En cuántos puntos la corta y=3?",
  "chapters": [
    {
      "title": "Posición relativa de una recta y una circunferencia",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Contar intersecciones",
          "icon": "layers",
          "summary": "Una rueda de radio 5 tiene centro en el origen. ¿En cuántos puntos la corta y=3?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Contar intersecciones",
              "body": "Una rueda de radio 5 tiene centro en el origen. ¿En cuántos puntos la corta y=3?",
              "notebook": {
                "model": "La distancia del centro a la recta es 3, menor que 5. Sustituye y=3 en x²+y²=25. Queda x²=16 y los cortes son (−4,3) y (4,3).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Contar intersecciones",
              "kicker": "Cómo se resuelve",
              "body": "Una secante corta en dos puntos. Una tangente toca en uno. Una exterior no tiene puntos comunes."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para esa rueda, ¿qué es y=−5?",
              "choices": [
                {
                  "t": "Exterior",
                  "why": "Usa la distancia absoluta al centro."
                },
                {
                  "t": "Tangente",
                  "ok": true
                }
              ],
              "explain": "La distancia es 5, igual al radio. El único punto es (0,−5)."
            }
          ],
          "recap": [
            "Una secante corta en dos puntos. Una tangente toca en uno. Una exterior no tiene puntos comunes."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Rectas oblicuas",
          "icon": "layers",
          "summary": "En x²+y²=4, ¿cómo clasificas 3x+4y=11 sin resolver una cuadrática?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Rectas oblicuas",
              "body": "En x²+y²=4, ¿cómo clasificas 3x+4y=11 sin resolver una cuadrática?",
              "notebook": {
                "model": "La distancia de (x₀,y₀) a Ax+By+C=0 es abs(Ax₀+By₀+C)/√(A²+B²), con (A,B) distinto de (0,0). Aquí el numerador es abs(3·0+4·0−11)=11 y el denominador es √(3²+4²)=5. Como supera el radio 2, la recta es exterior.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Rectas oblicuas",
              "kicker": "Cómo se resuelve",
              "body": "Compara la distancia perpendicular d con el radio r: d menor, igual o mayor que r distingue los tres casos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para la misma circunferencia, ¿qué ocurre con 3x+4y=9?",
              "choices": [
                {
                  "t": "Dos cortes",
                  "ok": true
                },
                {
                  "t": "Ningún corte",
                  "why": "El número 9 se divide por la longitud del normal antes de compararlo con 2."
                }
              ],
              "explain": "9/5 es menor que 2."
            }
          ],
          "recap": [
            "Compara la distancia perpendicular d con el radio r: d menor, igual o mayor que r distingue los tres casos."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Familias con parámetro",
          "icon": "layers",
          "summary": "¿Para qué k es tangente 3x+4y=k a x²+y²=9?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Familias con parámetro",
              "body": "¿Para qué k es tangente 3x+4y=k a x²+y²=9?",
              "notebook": {
                "model": "El radio es 3. La distancia al origen es el valor absoluto de k dividido por 5. Al igualarla a 3 obtienes k=15 o k=−15.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Familias con parámetro",
              "kicker": "Cómo se resuelve",
              "body": "Al sustituir la recta en la circunferencia, dos, una o ninguna raíz real indican los puntos de corte."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuándo es secante y=k a la circunferencia de centro (0,2) y radio 1?",
              "choices": [
                {
                  "t": "Si 1≤k≤3",
                  "why": "En los extremos solo hay un punto común."
                },
                {
                  "t": "Si 1<k<3",
                  "ok": true
                }
              ],
              "explain": "La separación vertical debe ser estrictamente menor que 1."
            }
          ],
          "recap": [
            "Al sustituir la recta en la circunferencia, dos, una o ninguna raíz real indican los puntos de corte."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Decidir desde los coeficientes y hallar los cortes",
          "icon": "layers",
          "summary": "Decidir desde los coeficientes y hallar los cortes",
          "steps": [
            {
              "type": "explain",
              "title": "Decidir desde los coeficientes y hallar los cortes",
              "kicker": "Anticipa el primer paso",
              "body": "El lago (x−2)²+(y−1)²=4 y el camino 3x+4y=20 aparecen en un plano. ¿Se tocan?",
              "notebook": {
                "model": "Centro (2,1), radio 2 y normal (3,4) de longitud 5. La distancia al centro es la diferencia absoluta entre 3·2+4·1 y 20, dividida por 5: vale 2. Es tangente.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Cambia el camino a 3x+4y=15. ¿Cuántos puntos del borde atraviesa?",
              "answer": 2,
              "hint": "Compara la nueva distancia con el radio, no con el radio al cuadrado.",
              "explain": "La distancia es (15−10)/5=1 y el radio vale 2. Hay dos cortes."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Un sendero horizontal pasa por el centro del lago. Da los dos puntos de corte y comprueba su separación.",
              "notebook": {
                "model": "Su ecuación es y=1. Al sustituir queda (x−2)²=4. Los puntos son (0,1) y (4,1), separados por cuatro unidades, el diámetro.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "La distancia es (15−10)/5=1 y el radio vale 2. Hay dos cortes."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = figures[course.id];
course.chapters[0].lessons.push(finalAnalitica(course.id));
course.chapters.at(-1).lessons[0].steps[0].widget = figurasTransferencia[course.id];
course.chapters.find(ch => ch.lessons[0]?.id === 'problemas-de-transferencia').lessons[0].steps.push(practicasManipulables[course.id]);
export default course;
