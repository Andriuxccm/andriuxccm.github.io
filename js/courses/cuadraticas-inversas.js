import { figurasEtapa } from '../topics/figuras-unidades-etapa.js';
export default {
  "id": "cuadraticas-inversas",
  "title": "Construir ecuaciones cuadráticas y detectar datos insuficientes",
  "stage": "ESO",
  "standalone": true,
  "subject": "math",
  "cover": "quadratics",
  "level": "Intermedio",
  "tagline": "De raíces a coeficientes · Un área con un dato oculto · Parámetros y discriminante",
  "description": "Las raíces son 2 y −3. ¿Determinan una única ecuación de segundo grado?",
  "chapters": [
    {
      "title": "Construir ecuaciones cuadráticas y detectar datos insuficientes",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "De raíces a coeficientes",
          "icon": "layers",
          "summary": "Las raíces son 2 y −3. ¿Determinan una única ecuación de segundo grado?",
          "steps": [
            {
              widget: figurasEtapa['cuadraticas-inversas'],
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "De raíces a coeficientes",
              "body": "Las raíces son 2 y −3. ¿Determinan una única ecuación de segundo grado?",
              "notebook": {
                "model": "Escribe a(x−2)(x+3)=0 para cualquier a distinto de cero. Si además fijan a=1, el polinomio es x²+x−6.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "De raíces a coeficientes",
              "kicker": "Cómo se resuelve",
              "body": "Una ecuación mónica tiene coeficiente principal 1. Dos raíces y el coeficiente principal fijan el polinomio."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Con raíces 1 y 4 y coeficiente principal 2, ¿cuál es el polinomio?",
              "choices": [
                {
                  "t": "2x²−5x+4",
                  "why": "El factor 2 multiplica todos los términos."
                },
                {
                  "t": "2x²−10x+8",
                  "ok": true
                }
              ],
              "explain": "Desarrolla 2(x−1)(x−4)."
            }
          ],
          "recap": [
            "Una ecuación mónica tiene coeficiente principal 1. Dos raíces y el coeficiente principal fijan el polinomio."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Un área con un dato oculto",
          "icon": "layers",
          "summary": "El largo de un huerto supera al ancho en 3 m. El área es 40 m². ¿Cómo hallarías el ancho?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Un área con un dato oculto",
              "body": "El largo de un huerto supera al ancho en 3 m. El área es 40 m². ¿Cómo hallarías el ancho?",
              "notebook": {
                "model": "Llama x al ancho. Plantea x(x+3)=40. Factoriza (x+8)(x−5)=0. Solo 5 m es una longitud válida.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Un área con un dato oculto",
              "kicker": "Cómo se resuelve",
              "body": "Una raíz algebraica debe cumplir las restricciones de la magnitud que representa."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Solo sabes que el área de un rectángulo es 40 m². ¿Queda fijado el ancho?",
              "choices": [
                {
                  "t": "No, por ejemplo 4 y 5 pueden servir",
                  "ok": true
                },
                {
                  "t": "Sí, siempre √40",
                  "why": "Eso supone que el huerto es cuadrado."
                }
              ],
              "explain": "4·10 y 5·8 son dos pares compatibles."
            }
          ],
          "recap": [
            "Una raíz algebraica debe cumplir las restricciones de la magnitud que representa."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Parámetros y discriminante",
          "icon": "layers",
          "summary": "¿Para qué valor de k tiene una raíz doble x²−6x+k=0?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Parámetros y discriminante",
              "body": "¿Para qué valor de k tiene una raíz doble x²−6x+k=0?",
              "notebook": {
                "model": "Completa el cuadrado: (x−3)²=9−k. La raíz es doble si el segundo miembro es cero. Por tanto k=9.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Parámetros y discriminante",
              "kicker": "Cómo se resuelve",
              "body": "En ax²+bx+c=0, con a≠0, el discriminante es Δ=b²−4ac. Si Δ>0 hay dos raíces reales distintas. Si Δ=0 hay una doble. Si Δ<0 no hay raíces reales."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si k=10 en ese ejemplo, ¿qué ocurre?",
              "choices": [
                {
                  "t": "Dos raíces reales",
                  "why": "Un cuadrado real no puede valer −1."
                },
                {
                  "t": "Ninguna raíz real",
                  "ok": true
                }
              ],
              "explain": "(x−3)²=−1 carece de solución real."
            }
          ],
          "recap": [
            "En ax²+bx+c=0, con a≠0, el discriminante es Δ=b²−4ac. Si Δ>0 hay dos raíces reales distintas. Si Δ=0 hay una doble. Si Δ<0 no hay raíces reales."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Clasificar una familia desde su gráfica y sus coeficientes",
          "icon": "layers",
          "summary": "Clasificar una familia desde su gráfica y sus coeficientes",
          "steps": [
            {
              "type": "explain",
              "title": "Clasificar una familia desde su gráfica y sus coeficientes",
              "kicker": "Anticipa el primer paso",
              "body": "En x²+4x+k=0, ¿qué ocurre al aumentar k?",
              "notebook": {
                "model": "Completa el cuadrado: (x+2)²=4−k. Para k<4 hay dos raíces; para k=4 coinciden en −2; para k>4 ninguna real. El discriminante Δ=16−4k tiene el mismo signo que 4−k.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "¿Para qué valor de c tiene una sola raíz real 2x²−12x+c=0?",
              "answer": 18,
              "hint": "El discriminante b²−4ac debe valer cero.",
              "explain": "144−8c=0 da c=18. La ecuación es 2(x−3)²=0."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Una parábola pasa por (1,0) y (5,0). ¿Basta para decidir su altura en x=3? Si además pasa por (0,10), calcúlala.",
              "notebook": {
                "model": "Es y=a(x−1)(x−5). Las raíces no fijan a. El nuevo punto da 10=5a, luego a=2. Al poner x=3 sale y=−8.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "144−8c=0 da c=18. La ecuación es 2(x−3)²=0."
          ]
        }
      ]
    }
  ]
};
