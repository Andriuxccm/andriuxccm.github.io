import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "sistemas-no-lineales",
  "title": "Sistemas no lineales y parámetros",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "quadratics",
  "level": "Avanzado",
  "tagline": "Sustituir una parábola · Usar suma y producto · Discutir una intersección",
  "description": "Busca los puntos comunes de y=x² e y=x+2. ¿Por qué pueden ser dos?",
  "chapters": [
    {
      "title": "Sistemas no lineales y parámetros",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Sustituir una parábola",
          "icon": "layers",
          "summary": "Busca los puntos comunes de y=x² e y=x+2. ¿Por qué pueden ser dos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Sustituir una parábola",
              "body": "Busca los puntos comunes de y=x² e y=x+2. ¿Por qué pueden ser dos?",
              "notebook": {
                "model": "Iguala alturas: x²−x−2=0 se factoriza como (x−2)(x+1)=0. Sustituye cada abscisa en y=x+2. Obtienes (2,4) y (−1,1).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Sustituir una parábola",
              "kicker": "Cómo se resuelve",
              "body": "Resolver un sistema no lineal significa satisfacer simultáneamente las ecuaciones. Cada abscisa candidata necesita su ordenada."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Dónde se cortan y=x² e y=4?",
              "choices": [
                {
                  "t": "Solo en (2,4)",
                  "why": "Olvidaste la raíz negativa."
                },
                {
                  "t": "En (−2,4) y (2,4)",
                  "ok": true
                }
              ],
              "explain": "x²=4 admite dos valores reales."
            }
          ],
          "recap": [
            "Resolver un sistema no lineal significa satisfacer simultáneamente las ecuaciones. Cada abscisa candidata necesita su ordenada."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Usar suma y producto",
          "icon": "layers",
          "summary": "Dos números suman 7 y su producto vale 10. ¿Cómo averiguarlos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Usar suma y producto",
              "body": "Dos números suman 7 y su producto vale 10. ¿Cómo averiguarlos?",
              "notebook": {
                "model": "Sea x uno y 7−x el otro. Sustituye en x(7−x)=10. Resulta x²−7x+10=(x−2)(x−5). Los números son 2 y 5.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Usar suma y producto",
              "kicker": "Cómo se resuelve",
              "body": "Las raíces de t²−St+P son dos números con suma S y producto P. Si se piden pares ordenados, intercambiar números distintos crea otra solución."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Existen dos números reales de suma 4 y producto 5?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, 1 y 5",
                  "why": "1+5 no vale 4."
                }
              ],
              "explain": "t²−4t+5=(t−2)²+1 nunca se anula en los reales."
            }
          ],
          "recap": [
            "Las raíces de t²−St+P son dos números con suma S y producto P. Si se piden pares ordenados, intercambiar números distintos crea otra solución."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Discutir una intersección",
          "icon": "layers",
          "summary": "Para y=x² e y=2x+k, ¿cuándo hay exactamente un punto común?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Discutir una intersección",
              "body": "Para y=x² e y=2x+k, ¿cuándo hay exactamente un punto común?",
              "notebook": {
                "model": "Completa el cuadrado: (x−1)²=k+1. Hay un único valor de x si k=−1, dos si k>−1 y ninguno si k<−1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Discutir una intersección",
              "kicker": "Cómo se resuelve",
              "body": "Discutir con un parámetro es repartir sus posibles valores en casos y justificar las fronteras."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para y=x² e y=−2x+k con k=0, ¿cuántas intersecciones hay?",
              "choices": [
                {
                  "t": "Una",
                  "why": "Comprueba también x=−2."
                },
                {
                  "t": "Dos",
                  "ok": true
                }
              ],
              "explain": "x²+2x=x(x+2)=0."
            }
          ],
          "recap": [
            "Discutir con un parámetro es repartir sus posibles valores en casos y justificar las fronteras."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Recuperar parámetros con datos geométricos",
          "icon": "layers",
          "summary": "Una parábola y=x² y una recta horizontal encierran dos cortes con abscisas separadas por 6. ¿Qué recta es?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Recuperar parámetros con datos geométricos",
              "body": "Una parábola y=x² y una recta horizontal encierran dos cortes con abscisas separadas por 6. ¿Qué recta es?",
              "notebook": {
                "model": "Si y=k con k>0, los cortes ocurren en −√k y √k. Su separación es 2√k. Igualar a 6 da k=9. Comprueba los puntos (−3,9) y (3,9).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Recuperar parámetros con datos geométricos",
              "kicker": "Cómo se resuelve",
              "body": "Usar una simetría permite traducir una distancia entre soluciones en una ecuación para un parámetro."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si solo sabes que hay dos intersecciones, ¿se determina la altura de la horizontal?",
              "choices": [
                {
                  "t": "No: cualquier k>0 sirve",
                  "ok": true
                },
                {
                  "t": "Sí: debe ser k=1",
                  "why": "k=4 también genera dos intersecciones."
                }
              ],
              "explain": "Dos cortes exigen que x²=k tenga dos raíces reales distintas."
            }
          ],
          "recap": [
            "Usar una simetría permite traducir una distancia entre soluciones en una ecuación para un parámetro."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Dos medidas de un rectángulo",
          "icon": "layers",
          "summary": "Dos medidas de un rectángulo",
          "steps": [
            {
              "type": "explain",
              "title": "Dos medidas de un rectángulo",
              "kicker": "Anticipa el primer paso",
              "body": "El perímetro de un rectángulo es 20 m y el área 21 m². ¿Qué dimensiones admite?",
              "notebook": {
                "model": "Llama x e y a los lados. De 2(x+y)=20 sale y=10−x. Sustituye en xy=21 para obtener x²−10x+21=(x−3)(x−7)=0. Los lados son 3 y 7.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Si el mismo perímetro encierra 24 m², ¿cuánto mide el lado mayor?",
              "answer": 6,
              "hint": "Busca dos números cuya suma sea 10 y producto 24.",
              "explain": "(x−4)(x−6)=0 da lados 4 y 6."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Sin cambiar el perímetro, ¿se podría encerrar un área de 26 m²? Justifícalo antes de intentar dibujarlo.",
              "notebook": {
                "model": "x(10−x)=25−(x−5)²≤25. Por eso 26 no se alcanza en ese modelo, sea cual sea el lado elegido.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "(x−4)(x−6)=0 da lados 4 y 6."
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
