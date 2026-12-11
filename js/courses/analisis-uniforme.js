import { figurasEtapa } from '../topics/figuras-unidades-etapa.js';
export default {
  "id": "analisis-uniforme",
  "title": "Convergencia puntual y uniforme de funciones",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "limits",
  "level": "Avanzado",
  "tagline": "El orden de los cuantificadores · Derivar el límite",
  "description": "Estudia xⁿ en [0,1]. ¿Tiene límite para cada x?",
  "chapters": [
    {
      "title": "Convergencia puntual y uniforme de funciones",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "El orden de los cuantificadores",
          "icon": "layers",
          "summary": "Estudia xⁿ en [0,1]. ¿Tiene límite para cada x?",
          "steps": [
            {
              widget: figurasEtapa['analisis-uniforme'],
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "El orden de los cuantificadores",
              "body": "Estudia xⁿ en [0,1]. ¿Tiene límite para cada x?",
              "notebook": {
                "model": "Para 0≤x<1 las potencias tienden a cero. En 1 siempre valen 1. El límite puntual es discontinuo. Como cada potencia es continua, la convergencia no puede ser uniforme.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "El orden de los cuantificadores",
              "kicker": "Cómo se resuelve",
              "body": "En la convergencia uniforme, un mismo índice N garantiza el error pedido para todos los puntos del dominio."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿En [0,1/2] converge xⁿ uniformemente a cero?",
              "choices": [
                {
                  "t": "No, porque incluye muchos puntos",
                  "why": "La cantidad de puntos no impide una cota común."
                },
                {
                  "t": "Sí",
                  "ok": true
                }
              ],
              "explain": "Para todos ellos se cumple 0≤xⁿ≤(1/2)ⁿ."
            }
          ],
          "recap": [
            "En la convergencia uniforme, un mismo índice N garantiza el error pedido para todos los puntos del dominio."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Derivar el límite",
          "icon": "layers",
          "summary": "fₙ(x)=sen(nx)/n tiende uniformemente a cero en la recta. ¿Convergen sus derivadas a la derivada de la función límite, siquiera en x=0?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Derivar el límite",
              "body": "fₙ(x)=sen(nx)/n tiende uniformemente a cero en la recta. ¿Convergen sus derivadas a la derivada de la función límite, siquiera en x=0?",
              "notebook": {
                "model": "La amplitud de fₙ no supera 1/n. Al derivar desaparece ese divisor y queda cos(nx). En x=0 todas las derivadas valen 1, mientras que la derivada del límite es 0.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Derivar el límite",
              "kicker": "Cómo se resuelve",
              "body": "Convergencia uniforme de las funciones por sí sola no autoriza intercambiar derivación y límite."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si todas las fₙ son continuas y convergen uniformemente en [0,1], ¿puedes intercambiar integral y límite?",
              "choices": [
                {
                  "t": "Sí",
                  "ok": true
                },
                {
                  "t": "Nunca",
                  "why": "Acota el error de la integral usando el máximo error de las funciones."
                }
              ],
              "explain": "La diferencia entre integrales es a lo sumo la longitud del intervalo multiplicada por el error uniforme."
            }
          ],
          "recap": [
            "Convergencia uniforme de las funciones por sí sola no autoriza intercambiar derivación y límite."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Elegir un índice para todos los puntos",
          "icon": "layers",
          "summary": "Elegir un índice para todos los puntos",
          "steps": [
            {
              "type": "explain",
              "title": "En [0,1/2], ¿a partir de qué n basta para que xⁿ sea siempre menor que 0,01?",
              "body": "Busca el peor punto, x=1/2. En n=6 sale 1/64>0,01. En n=7 sale 1/128<0,01 y los términos posteriores decrecen. Sirve N=7.",
              "after": "Para convergencia uniforme, dado ε positivo debes elegir un solo N que funcione para todos los x del dominio y todos los n≥N."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Para ε=1/8 con desigualdad estricta en ese intervalo, ¿cuál es el menor N?",
              "choices": [
                {
                  "t": "4",
                  "ok": true
                },
                {
                  "t": "3",
                  "why": "En n=3 y x=1/2 la diferencia es exactamente 1/8."
                }
              ],
              "explain": "En n=3 el máximo es 1/8. En n=4 es 1/16 y desde ahí decrece, por lo que 4 es el menor índice bajo la desigualdad estricta."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "En [0,1), una compañera afirma que N=100 deja xⁿ por debajo de 1/2 para todo x. ¿Cómo la refutas?",
              "choices": [
                {
                  "t": "Elijo x=(3/4)^(1/100)",
                  "ok": true
                },
                {
                  "t": "Elijo x=0",
                  "why": "Un punto con error pequeño no refuta una cota universal."
                }
              ],
              "explain": "Para n=100 ese punto está en [0,1) y da 3/4. La misma construcción funciona para cualquier N positivo."
            }
          ],
          "recap": [
            "Para convergencia uniforme, dado ε positivo debes elegir un solo N que funcione para todos los x del dominio y todos los n≥N."
          ]
        }
      ]
    }
  ]
};
