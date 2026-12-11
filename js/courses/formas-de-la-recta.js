import { figures, figurasTransferencia } from './_ampliacion-figuras.js';
import { finalAnalitica } from './_retos-analitica.js';
const course = {
  "id": "formas-de-la-recta",
  "title": "Todas las formas de la ecuación de la recta",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "vectors",
  "level": "Intermedio",
  "tagline": "Vectorial y paramétricas · Continua y casos verticales · Punto-pendiente y explícita",
  "description": "Sal de (2,1) y avanza repetidamente el vector (3,−2). ¿Qué puntos recorres si el paso puede ser fraccionario o negativo?",
  "chapters": [
    {
      "title": "Todas las formas de la ecuación de la recta",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Vectorial y paramétricas",
          "icon": "layers",
          "summary": "Sal de (2,1) y avanza repetidamente el vector (3,−2). ¿Qué puntos recorres si el paso puede ser fraccionario o negativo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Vectorial y paramétricas",
              "body": "Sal de (2,1) y avanza repetidamente el vector (3,−2). ¿Qué puntos recorres si el paso puede ser fraccionario o negativo?",
              "notebook": {
                "model": "Un paso da (5,−1). Con t pasos el punto es (2,1)+t(3,−2). Separa coordenadas: x=2+3t e y=1−2t.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Vectorial y paramétricas",
              "kicker": "Cómo se resuelve",
              "body": "El punto fija la posición, el vector director marca el rumbo y el parámetro real t recorre la recta entera."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué vector dirige x=4−t, y=3+2t?",
              "choices": [
                {
                  "t": "(4,3)",
                  "why": "Has elegido el punto obtenido para t=0."
                },
                {
                  "t": "(−1,2)",
                  "ok": true
                }
              ],
              "explain": "Al aumentar t una unidad, x baja 1 e y sube 2."
            }
          ],
          "recap": [
            "El punto fija la posición, el vector director marca el rumbo y el parámetro real t recorre la recta entera."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Continua y casos verticales",
          "icon": "layers",
          "summary": "¿Cómo puedes eliminar t de x=2+3t e y=1−2t?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Continua y casos verticales",
              "body": "¿Cómo puedes eliminar t de x=2+3t e y=1−2t?",
              "notebook": {
                "model": "Despeja t en cada ecuación e iguala: (x−2)/3=(y−1)/(−2). Si una componente directriz vale cero, conserva la coordenada constante.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Continua y casos verticales",
              "kicker": "Cómo se resuelve",
              "body": "La forma continua iguala dos expresiones del parámetro. Una componente cero impide dividir por ella."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Por (3,2) pasa una recta con dirección (0,5). ¿Qué ecuación tiene?",
              "choices": [
                {
                  "t": "x=3",
                  "ok": true
                },
                {
                  "t": "y=2",
                  "why": "La segunda coordenada sí cambia con el parámetro."
                }
              ],
              "explain": "La primera componente de la dirección vale cero, así que x permanece fija."
            }
          ],
          "recap": [
            "La forma continua iguala dos expresiones del parámetro. Una componente cero impide dividir por ella."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Punto-pendiente y explícita",
          "icon": "layers",
          "summary": "Una recta pasa por (2,5) y (4,11). ¿Cómo describes su altura al alejarte de x=2?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Punto-pendiente y explícita",
              "body": "Una recta pasa por (2,5) y (4,11). ¿Cómo describes su altura al alejarte de x=2?",
              "notebook": {
                "model": "El cambio vertical es 6 y el horizontal 2. La pendiente es 3. Escribe y−5=3(x−2). Desarrolla para obtener y=3x−1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Punto-pendiente y explícita",
              "kicker": "Cómo se resuelve",
              "body": "En y=mx+b, m es la pendiente y b la altura donde x vale cero."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Por (−1,4) pasa una recta de pendiente 2. ¿Cuál es su forma explícita?",
              "choices": [
                {
                  "t": "y=2x+4",
                  "why": "4 es la altura en x=−1, no en cero."
                },
                {
                  "t": "y=2x+6",
                  "ok": true
                }
              ],
              "explain": "Escribe y−4=2(x+1) y suma 4."
            }
          ],
          "recap": [
            "En y=mx+b, m es la pendiente y b la altura donde x vale cero."
          ]
        },
        {
          "id": "unidad-4",
          "title": "General y normal",
          "icon": "layers",
          "summary": "¿Qué dirección puedes seguir sin salir de 2x+3y−6=0?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "General y normal",
              "body": "¿Qué dirección puedes seguir sin salir de 2x+3y−6=0?",
              "notebook": {
                "model": "Un desplazamiento (3,−2) cambia el miembro izquierdo en 2·3+3·(−2)=0. El vector (2,3) es perpendicular a esa dirección.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "General y normal",
              "kicker": "Cómo se resuelve",
              "body": "En Ax+By+C=0, (A,B) es un vector normal no nulo; (B,−A) es director. Dividir por √(A²+B²) proporciona un normal unitario."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuál es un normal unitario para 3x+4y−10=0?",
              "choices": [
                {
                  "t": "(3/5,4/5)",
                  "ok": true
                },
                {
                  "t": "(4/5,−3/5)",
                  "why": "Ese vector es director y recorre la recta."
                }
              ],
              "explain": "La longitud de (3,4) es 5. Dividir por 5 conserva su dirección y da longitud 1."
            }
          ],
          "recap": [
            "En Ax+By+C=0, (A,B) es un vector normal no nulo; (B,−A) es director. Dividir por √(A²+B²) proporciona un normal unitario."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Segmentaria e interceptos",
          "icon": "layers",
          "summary": "Una recta corta los ejes en (6,0) y (0,3). ¿Cómo escribir ambos cortes directamente?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Segmentaria e interceptos",
              "body": "Una recta corta los ejes en (6,0) y (0,3). ¿Cómo escribir ambos cortes directamente?",
              "notebook": {
                "model": "Usa x/6+y/3=1. Al fijar y=0 recuperas x=6, y al fijar x=0 sale y=3. Multiplicar por 6 da x+2y=6.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Segmentaria e interceptos",
              "kicker": "Cómo se resuelve",
              "body": "La forma segmentaria x/a+y/b=1 usa interceptos finitos no nulos. No sirve de esta forma para rectas que pasan por el origen."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué recta corta los ejes en (−4,0) y (0,2)?",
              "choices": [
                {
                  "t": "x/4+y/2=1",
                  "why": "Comprueba qué valor de x sale al poner y=0."
                },
                {
                  "t": "−x/4+y/2=1",
                  "ok": true
                }
              ],
              "explain": "Al sustituir cualquiera de los dos puntos se obtiene 1."
            }
          ],
          "recap": [
            "La forma segmentaria x/a+y/b=1 usa interceptos finitos no nulos. No sirve de esta forma para rectas que pasan por el origen."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "De dos observaciones a una recta en forma normal",
          "icon": "layers",
          "summary": "De dos observaciones a una recta en forma normal",
          "steps": [
            {
              "type": "explain",
              "title": "De dos observaciones a una recta en forma normal",
              "kicker": "Anticipa el primer paso",
              "body": "Una senda pasa por (0,5) y (4,2). ¿Cómo expresar su distancia al origen en la ecuación misma?",
              "notebook": {
                "model": "Un director es (4,−3) y un normal es (3,4). Sustituir (0,5) da 3x+4y=20. Divide por 5, longitud del normal: (3/5)x+(4/5)y=4. El normal ya tiene longitud 1 y 4 es la distancia al origen.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "¿Qué distancia al origen tiene la recta 12x+5y=52?",
              "answer": 4,
              "hint": "Normaliza los tres coeficientes, no solo el término independiente.",
              "explain": "La longitud de (12,5) es 13. El miembro derecho es 52/13=4."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Por (1,−2) y (1,4) pasa una senda. Escríbela en dos formas diferentes y explica si tiene ordenada en el origen.",
              "notebook": {
                "model": "La diferencia es (0,6). Sirven (x,y)=(1,−2)+t(0,6) y x−1=0. Al ser vertical y distinta del eje vertical nunca pasa por x=0: no tiene ordenada en el origen.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "La longitud de (12,5) es 13. El miembro derecho es 52/13=4."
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
