import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "exponenciales-ecuaciones",
  "title": "Ecuaciones exponenciales y elección de base",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "functions",
  "level": "Intermedio",
  "tagline": "Igualar bases · Reconocer una cuadrática oculta · Un modelo con término fijo",
  "description": "¿Cómo resolverías 8^(x−1)=4 sin logaritmos?",
  "chapters": [
    {
      "title": "Ecuaciones exponenciales y elección de base",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Igualar bases",
          "icon": "layers",
          "summary": "¿Cómo resolverías 8^(x−1)=4 sin logaritmos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Igualar bases",
              "body": "¿Cómo resolverías 8^(x−1)=4 sin logaritmos?",
              "notebook": {
                "model": "Escribe 8=2³ y 4=2². Queda 2^(3x−3)=2². La función exponencial de base 2 es inyectiva: 3x−3=2 y x=5/3.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Igualar bases",
              "kicker": "Cómo se resuelve",
              "body": "En aˣ, una base positiva distinta de 1 permite igualar exponentes cuando las potencias son iguales."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué solución tiene 9^(x+1)=27?",
              "choices": [
                {
                  "t": "3/2",
                  "why": "3/2 es el valor de x+1, no el de x."
                },
                {
                  "t": "1/2",
                  "ok": true
                }
              ],
              "explain": "Usa base 3. Entonces 2(x+1)=3."
            }
          ],
          "recap": [
            "En aˣ, una base positiva distinta de 1 permite igualar exponentes cuando las potencias son iguales."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Reconocer una cuadrática oculta",
          "icon": "layers",
          "summary": "Resuelve 4ˣ−5·2ˣ+4=0. ¿Qué expresión conviene sustituir?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reconocer una cuadrática oculta",
              "body": "Resuelve 4ˣ−5·2ˣ+4=0. ¿Qué expresión conviene sustituir?",
              "notebook": {
                "model": "Llama t=2ˣ, que es positiva. Como 4ˣ=t², factoriza (t−1)(t−4)=0. Vuelve a la variable inicial: 2ˣ=1 o 4 da x=0 o 2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reconocer una cuadrática oculta",
              "kicker": "Cómo se resuelve",
              "body": "La sustitución exponencial convierte ciertas ecuaciones en polinómicas. El valor auxiliar tiene que pertenecer al recorrido de la exponencial."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Al sustituir t=3ˣ resultan t=−1 y t=9. ¿Qué soluciones reales de x hay?",
              "choices": [
                {
                  "t": "Solo x=2",
                  "ok": true
                },
                {
                  "t": "x=−1 y x=2",
                  "why": "3ˣ nunca toma valores negativos."
                }
              ],
              "explain": "La única ecuación auxiliar posible es 3ˣ=9."
            }
          ],
          "recap": [
            "La sustitución exponencial convierte ciertas ecuaciones en polinómicas. El valor auxiliar tiene que pertenecer al recorrido de la exponencial."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Un modelo con término fijo",
          "icon": "layers",
          "summary": "Un sensor marca S(t)=10+2·3ᵗ. ¿Cuándo alcanzará 40 unidades?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Un modelo con término fijo",
              "body": "Un sensor marca S(t)=10+2·3ᵗ. ¿Cuándo alcanzará 40 unidades?",
              "notebook": {
                "model": "Resta primero el nivel de fondo: 30=2·3ᵗ. Divide por 2 para obtener 3ᵗ=15. Toma logaritmos: t=ln(15)/ln(3), entre 2 y 3.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Un modelo con término fijo",
              "kicker": "Cómo se resuelve",
              "body": "Para despejar el exponente hay que aislar la potencia antes de tomar logaritmos. El nivel de fondo cambia el objetivo alcanzable."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En S(t)=10+2·3ᵗ, con t real, ¿puede alcanzar exactamente 10?",
              "choices": [
                {
                  "t": "Sí, en t=0",
                  "why": "En t=0 el término exponencial vale 2."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "2·3ᵗ es estrictamente positivo para todo t finito."
            }
          ],
          "recap": [
            "Para despejar el exponente hay que aislar la potencia antes de tomar logaritmos. El nivel de fondo cambia el objetivo alcanzable."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Determinar una tasa desconocida",
          "icon": "layers",
          "summary": "Un cultivo modelado por N(t)=N₀·aᵗ tiene 12 unidades en t=1 y 48 en t=3. ¿Cuál es el factor positivo a por periodo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Determinar una tasa desconocida",
              "body": "Un cultivo modelado por N(t)=N₀·aᵗ tiene 12 unidades en t=1 y 48 en t=3. ¿Cuál es el factor positivo a por periodo?",
              "notebook": {
                "model": "Divide la segunda lectura por la primera. N₀ se cancela y queda a²=4. La raíz positiva da a=2. Recupera N₀=6.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Determinar una tasa desconocida",
              "kicker": "Cómo se resuelve",
              "body": "El cociente entre dos observaciones separadas k periodos determina aᵏ, suponiendo un factor constante y lecturas positivas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si solo conocieras la lectura 48 en t=3, ¿podrías determinar la tasa sin N₀?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, basta con la raíz cúbica de 48",
                  "why": "Eso presupone N₀=1."
                }
              ],
              "explain": "N₀=6 y a=2 encajan, al igual que N₀=48 y a=1."
            }
          ],
          "recap": [
            "El cociente entre dos observaciones separadas k periodos determina aᵏ, suponiendo un factor constante y lecturas positivas."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Escoger la base o las observaciones que faltan",
          "icon": "layers",
          "summary": "Escoger la base o las observaciones que faltan",
          "steps": [
            {
              "type": "explain",
              "title": "Escoger la base o las observaciones que faltan",
              "kicker": "Anticipa el primer paso",
              "body": "Un índice sigue I(t)=5+Caᵗ. Sabes I(0)=8 e I(2)=32. ¿Qué parámetros obtienes?",
              "notebook": {
                "model": "Quita primero el fondo fijo 5. En t=0 queda C=3. En t=2 da 27=3a², luego a²=9. Como una base exponencial real continua es positiva, a=3.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "¿Qué valor predice en t=1?",
              "answer": 14,
              "hint": "Recupera el término fijo al final.",
              "explain": "5+3·3=14."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Solo se saben I(0)=8 e I(2)=32, sin el dato del fondo fijo. Demuestra que la base no queda determinada.",
              "notebook": {
                "model": "I(t)=8·2ᵗ cumple ambas lecturas, y también 5+3·3ᵗ. Sus bases son 2 y 3; para elegir hace falta otra lectura o un supuesto sobre el fondo.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "5+3·3=14."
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
