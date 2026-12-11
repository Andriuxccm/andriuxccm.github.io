import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "trigonometria-ambigua",
  "title": "Trigonometría: ramas, ángulo mitad y caso ambiguo",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "trig",
  "level": "Avanzado",
  "tagline": "El valor inverso y las soluciones · Elegir el signo del ángulo mitad · Dos triángulos con los mismos datos",
  "description": "Si sen θ=1/2 y 0≤θ<2π, ¿basta con la tecla arcsen?",
  "chapters": [
    {
      "title": "Trigonometría: ramas, ángulo mitad y caso ambiguo",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "El valor inverso y las soluciones",
          "icon": "layers",
          "summary": "Si sen θ=1/2 y 0≤θ<2π, ¿basta con la tecla arcsen?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "El valor inverso y las soluciones",
              "body": "Si sen θ=1/2 y 0≤θ<2π, ¿basta con la tecla arcsen?",
              "notebook": {
                "model": "La tecla da π/6 en su rama principal. El seno tiene el mismo valor en el segundo cuadrante: π−π/6=5π/6. Para soluciones generales añade 2kπ a cada familia.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "El valor inverso y las soluciones",
              "kicker": "Cómo se resuelve",
              "body": "Una función trigonométrica inversa elige una rama. La ecuación original puede tener más ángulos por simetría y periodicidad."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuántas soluciones de cos θ=0 hay en [0,2π)?",
              "choices": [
                {
                  "t": "Una",
                  "why": "arccos devuelve solo el valor principal."
                },
                {
                  "t": "Dos",
                  "ok": true
                }
              ],
              "explain": "Los puntos superior e inferior de la circunferencia unidad tienen coordenada x=0: π/2 y 3π/2."
            }
          ],
          "recap": [
            "Una función trigonométrica inversa elige una rama. La ecuación original puede tener más ángulos por simetría y periodicidad."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Elegir el signo del ángulo mitad",
          "icon": "layers",
          "summary": "Sabes que cos θ=−1/2 y que π<θ<3π/2. ¿Qué signo tiene cos(θ/2)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Elegir el signo del ángulo mitad",
              "body": "Sabes que cos θ=−1/2 y que π<θ<3π/2. ¿Qué signo tiene cos(θ/2)?",
              "notebook": {
                "model": "La mitad de θ queda entre π/2 y 3π/4. Está en el segundo cuadrante. Usa cos²(θ/2)=(1+cos θ)/2=1/4 y elige −1/2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Elegir el signo del ángulo mitad",
              "kicker": "Cómo se resuelve",
              "body": "La raíz cuadrada principal da la magnitud. El cuadrante del ángulo mitad fija el signo de su coseno o seno."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Con la misma θ, ¿cuál es sen(θ/2)?",
              "choices": [
                {
                  "t": "√3/2",
                  "ok": true
                },
                {
                  "t": "−√3/2",
                  "why": "El ángulo mitad está en el segundo cuadrante, donde el seno es positivo."
                }
              ],
              "explain": "sen²(θ/2)=(1−cos θ)/2=3/4."
            }
          ],
          "recap": [
            "La raíz cuadrada principal da la magnitud. El cuadrante del ángulo mitad fija el signo de su coseno o seno."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Dos triángulos con los mismos datos",
          "icon": "layers",
          "summary": "Si A=30°, a=6 y b=10, ¿queda fijado el ángulo B? Las minúsculas son los lados opuestos.",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Dos triángulos con los mismos datos",
              "body": "Si A=30°, a=6 y b=10, ¿queda fijado el ángulo B? Las minúsculas son los lados opuestos.",
              "notebook": {
                "model": "Aplica sen B=b sen A/a=5/6. Un ángulo agudo y su suplementario tienen ese seno. Son aproximadamente 56,44° y 123,56°. Ambos suman con A menos de 180°.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Dos triángulos con los mismos datos",
              "kicker": "Cómo se resuelve",
              "body": "En el caso lado-lado-ángulo, al aplicar el teorema del seno debes comprobar la posibilidad suplementaria y que el tercer ángulo sea positivo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si A=30°, a=4 y b=10, ¿cuántos triángulos cumplen los datos?",
              "choices": [
                {
                  "t": "Dos",
                  "why": "Antes de buscar dos ángulos comprueba el rango del seno."
                },
                {
                  "t": "Ninguno",
                  "ok": true
                }
              ],
              "explain": "sen B=10·0,5/4=1,25 es imposible."
            }
          ],
          "recap": [
            "En el caso lado-lado-ángulo, al aplicar el teorema del seno debes comprobar la posibilidad suplementaria y que el tercer ángulo sea positivo."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Dos ángulos y una misma área",
          "icon": "layers",
          "summary": "Dos lados de un triángulo miden 6 y 10 y el seno del ángulo comprendido vale 1/2. ¿Necesitas distinguir 30° y 150° para calcular el área?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Dos ángulos y una misma área",
              "body": "Dos lados de un triángulo miden 6 y 10 y el seno del ángulo comprendido vale 1/2. ¿Necesitas distinguir 30° y 150° para calcular el área?",
              "notebook": {
                "model": "Ambos ángulos producen la misma altura respecto a la base. El área es (6·10/2)·(1/2)=15. El tercer lado sí cambia porque su cálculo usa el coseno.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Dos ángulos y una misma área",
              "kicker": "Cómo se resuelve",
              "body": "Elegir entre soluciones suplementarias depende de qué magnitud pide el problema."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si además te dan que el ángulo comprendido es obtuso, ¿queda determinado el tercer lado?",
              "choices": [
                {
                  "t": "Sí, usando 150° en el teorema del coseno",
                  "ok": true
                },
                {
                  "t": "No: 30° y 150° siguen siendo posibles",
                  "why": "Solo una de esas opciones es obtusa."
                }
              ],
              "explain": "El dato obliga a C=150°, y c²=6²+10²−2·6·10·cos C fija la longitud."
            }
          ],
          "recap": [
            "Elegir entre soluciones suplementarias depende de qué magnitud pide el problema."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Escoger entre ninguna, una o dos construcciones",
          "icon": "layers",
          "summary": "Escoger entre ninguna, una o dos construcciones",
          "steps": [
            {
              "type": "explain",
              "title": "Escoger entre ninguna, una o dos construcciones",
              "kicker": "Anticipa el primer paso",
              "body": "Con A=30°, b=10 y a variable, ¿cuándo podría existir un triángulo?",
              "notebook": {
                "model": "Por el teorema del seno, sen B=5/a. Si a<5 es imposible. Con a=5, B=90°. Con 5<a<10, B y su suplementario dejan espacio para A. Para a≥10, solo la rama aguda da un triángulo no degenerado.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Para A=30°, b=10 y a=5, ¿cuánto mide B en grados?",
              "answer": 90,
              "hint": "Cuando el seno vale 1 sus dos ramas coinciden.",
              "explain": "sen B=5/5=1 y el único ángulo interior posible es 90°."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Con a=10 en lugar de 5, alguien propone B=30° o 150°. ¿Qué decisión tomas?",
              "notebook": {
                "model": "sen B=1/2 da ambos candidatos algebraicos. Pero 150°+30°=180° dejaría cero para el tercero. Solo B=30° forma un triángulo.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "sen B=5/5=1 y el único ángulo interior posible es 90°."
          ]
        }
      ]
    }
  ]
};
for (const lesson of course.chapters[0].lessons) {
  const widget = secundariaFiguras[course.id]?.[lesson.id];
  if (widget) lesson.steps[0].widget = widget;
}
export default course;
