import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "asintotas-continuidad",
  "title": "Asíntotas y continuidad de funciones por tramos",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "limits",
  "level": "Avanzado",
  "tagline": "Agujero o asíntota vertical · Encontrar la asíntota oblicua · Ajustar un tramo",
  "description": "¿Qué ocurre cerca de x=1 en (x²−1)/(x−1)?",
  "chapters": [
    {
      "title": "Asíntotas y continuidad de funciones por tramos",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Agujero o asíntota vertical",
          "icon": "layers",
          "summary": "¿Qué ocurre cerca de x=1 en (x²−1)/(x−1)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Agujero o asíntota vertical",
              "body": "¿Qué ocurre cerca de x=1 en (x²−1)/(x−1)?",
              "notebook": {
                "model": "El dominio excluye 1. Para x≠1 simplifica a x+1. El límite es 2 por ambos lados y hay un agujero subsanable definiendo f(1)=2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Agujero o asíntota vertical",
              "kicker": "Cómo se resuelve",
              "body": "Una asíntota vertical exige un límite lateral infinito. Un denominador nulo por sí solo no basta para decidirlo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué ocurre en x=1 para 1/(x−1)?",
              "choices": [
                {
                  "t": "Hay un agujero subsanable",
                  "why": "Los cocientes crecen sin cota en magnitud al acercarse."
                },
                {
                  "t": "Hay asíntota vertical",
                  "ok": true
                }
              ],
              "explain": "A la derecha tiende a +∞ y a la izquierda a −∞."
            }
          ],
          "recap": [
            "Una asíntota vertical exige un límite lateral infinito. Un denominador nulo por sí solo no basta para decidirlo."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Encontrar la asíntota oblicua",
          "icon": "layers",
          "summary": "¿A qué recta se aproxima (x²+1)/x para valores grandes de x?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Encontrar la asíntota oblicua",
              "body": "¿A qué recta se aproxima (x²+1)/x para valores grandes de x?",
              "notebook": {
                "model": "Divide: x+1/x. La diferencia respecto a y=x vale 1/x y tiende a cero en ambos infinitos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Encontrar la asíntota oblicua",
              "kicker": "Cómo se resuelve",
              "body": "La recta y=mx+b es asíntota en un extremo si f(x)−(mx+b) tiende a cero allí. Para m=0 es horizontal."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuál es la asíntota de (2x²+3x+5)/x en el infinito?",
              "choices": [
                {
                  "t": "y=2x+3",
                  "ok": true
                },
                {
                  "t": "y=2x",
                  "why": "Con y=2x la diferencia tiende a 3, no a cero."
                }
              ],
              "explain": "Al dividir queda 2x+3+5/x."
            }
          ],
          "recap": [
            "La recta y=mx+b es asíntota en un extremo si f(x)−(mx+b) tiende a cero allí. Para m=0 es horizontal."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Ajustar un tramo",
          "icon": "layers",
          "summary": "Para x<2, f(x)=x². Para x≥2, f(x)=ax+1. ¿Qué valor de a hace continua la unión?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Ajustar un tramo",
              "body": "Para x<2, f(x)=x². Para x≥2, f(x)=ax+1. ¿Qué valor de a hace continua la unión?",
              "notebook": {
                "model": "El límite izquierdo es 4. Desde la derecha, el valor y el límite son 2a+1. Iguala: 2a+1=4; a=3/2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Ajustar un tramo",
              "kicker": "Cómo se resuelve",
              "body": "Para continuidad en un punto deben coincidir los dos límites laterales y el valor de la función."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si f vale 1 para x<0 y 3 para x>0, ¿basta elegir bien f(0) para hacerla continua?",
              "choices": [
                {
                  "t": "Sí, basta con 2",
                  "why": "Cambiar un valor puntual no altera los límites laterales."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Los límites 1 y 3 no coinciden entre sí."
            }
          ],
          "recap": [
            "Para continuidad en un punto deben coincidir los dos límites laterales y el valor de la función."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Localizar un cruce sin calcular su posición",
          "icon": "layers",
          "summary": "Un sensor continuo marca −1 a las 10:00 y 2 a las 11:00. ¿Qué valor tuvo necesariamente durante esa hora?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Localizar un cruce sin calcular su posición",
              "body": "Un sensor continuo marca −1 a las 10:00 y 2 a las 11:00. ¿Qué valor tuvo necesariamente durante esa hora?",
              "notebook": {
                "model": "Como la lectura es continua, al pasar de −1 a 2 tuvo que tomar los valores intermedios, incluido cero. No sabes la hora exacta ni el número de cruces.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Localizar un cruce sin calcular su posición",
              "kicker": "Cómo se resuelve",
              "body": "El teorema del valor intermedio exige continuidad en el intervalo. Un cambio de signo garantiza al menos un cero."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si solo conoces las mismas dos lecturas sin saber que la señal fue continua, ¿puedes garantizar un cero?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, por tener signos distintos",
                  "why": "Una señal con un salto puede pasar de −1 a 2 sin tomar cero."
                }
              ],
              "explain": "Construye el ejemplo que se mantiene en −1 media hora y salta directamente a 2."
            }
          ],
          "recap": [
            "El teorema del valor intermedio exige continuidad en el intervalo. Un cambio de signo garantiza al menos un cero."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Una discontinuidad removible y otra infinita en la misma gráfica",
          "icon": "layers",
          "summary": "Una discontinuidad removible y otra infinita en la misma gráfica",
          "steps": [
            {
              "type": "explain",
              "title": "Una discontinuidad removible y otra infinita en la misma gráfica",
              "kicker": "Anticipa el primer paso",
              "body": "Estudia f(x)=(x²−1)/[(x−1)(x−2)]. ¿Qué sucede en 1 y 2?",
              "notebook": {
                "model": "Excluye ambos puntos antes de factorizar. Para los demás x queda (x+1)/(x−2). En 1 el límite es −2: un hueco. En 2 el numerador tiende a 3 mientras el denominador cambia de signo: asíntota vertical.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "¿Qué valor deberías asignar a f(1) para lograr continuidad allí?",
              "answer": -2,
              "hint": "Evalúa la expresión simplificada en el lugar del hueco.",
              "explain": "(1+1)/(1−2)=−2; redefinir 1 no cambia el comportamiento en 2."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "¿Tiene también asíntota horizontal? Usa la diferencia con una constante para justificar tu respuesta.",
              "notebook": {
                "model": "(x+1)/(x−2)=1+3/(x−2). El segundo término tiende a cero en ambos infinitos. Por tanto y=1 es la asíntota horizontal.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "(1+1)/(1−2)=−2; redefinir 1 no cambia el comportamiento en 2."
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
