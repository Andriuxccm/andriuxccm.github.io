import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "variaciones",
  "title": "Cálculo de variaciones y condiciones de extremo",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "curves",
  "level": "Avanzado",
  "tagline": "Variar una trayectoria · Leer Euler–Lagrange · Elegir variaciones permisibles",
  "description": "Entre funciones con derivada continua, y(0)=0 e y(1)=1, ¿cuál minimiza la integral de (y′)²?",
  "chapters": [
    {
      "title": "Cálculo de variaciones y condiciones de extremo",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Variar una trayectoria",
          "icon": "layers",
          "summary": "Entre funciones con derivada continua, y(0)=0 e y(1)=1, ¿cuál minimiza la integral de (y′)²?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Variar una trayectoria",
              "body": "Entre funciones con derivada continua, y(0)=0 e y(1)=1, ¿cuál minimiza la integral de (y′)²?",
              "notebook": {
                "model": "La integral de y′ vale 1. Por Cauchy–Schwarz, la integral de (y′)² es al menos 1. La igualdad pide pendiente constante: y=x alcanza la cota.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Variar una trayectoria",
              "kicker": "Cómo se resuelve",
              "body": "Un funcional asigna un número a una función. Los extremos fijos limitan las variaciones admisibles."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si el extremo final pasa a 2, ¿cuál es el valor mínimo?",
              "answer": 4.0,
              "explain": "La recta y=2x tiene pendiente 2 y la integral vale 4.",
              "wrong": [
                {
                  "v": 2.0,
                  "why": "La energía contiene la pendiente al cuadrado."
                }
              ]
            }
          ],
          "recap": [
            "Un funcional asigna un número a una función. Los extremos fijos limitan las variaciones admisibles."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Leer Euler–Lagrange",
          "icon": "layers",
          "summary": "Para el integrando L=(y′)², ¿qué ecuación satisface una trayectoria estacionaria suave?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Leer Euler–Lagrange",
              "body": "Para el integrando L=(y′)², ¿qué ecuación satisface una trayectoria estacionaria suave?",
              "notebook": {
                "model": "La derivada de L respecto de y es cero; respecto de y′ es 2y′. Si L depende de t, y e y′, Euler–Lagrange iguala ∂L/∂y con la derivada respecto a t de ∂L/∂y′ a lo largo de la curva. Aquí el lado izquierdo es 0 y el derecho 2y″, de modo que y″=0. Los candidatos son rectas.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Leer Euler–Lagrange",
              "kicker": "Cómo se resuelve",
              "body": "Una condición necesaria identifica candidatos. Para concluir mínimo puedes comparar valores o probar una cota que se alcance."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si la primera variación se anula, ¿queda probado por sí solo un mínimo?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí",
                  "why": "Una condición estacionaria también puede describir otros extremos o puntos silla."
                }
              ],
              "explain": "Hay que estudiar más información sobre el funcional y el conjunto admisible."
            }
          ],
          "recap": [
            "Una condición necesaria identifica candidatos. Para concluir mínimo puedes comparar valores o probar una cota que se alcance."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Elegir variaciones permisibles",
          "icon": "layers",
          "summary": "Si los valores y(0) e y(1) están fijados y pruebas y+εη, ¿qué debe cumplir η?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Elegir variaciones permisibles",
              "body": "Si los valores y(0) e y(1) están fijados y pruebas y+εη, ¿qué debe cumplir η?",
              "notebook": {
                "model": "Sustituye ambos extremos. Para que el valor se conserve para cualquier ε, η(0) y η(1) deben ser cero. La función η(t)=t(1−t) es un ejemplo.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Elegir variaciones permisibles",
              "kicker": "Cómo se resuelve",
              "body": "Una variación admisible respeta las restricciones al modificar la trayectoria."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si solo fijas y(0), ¿qué debes exigir a η en los extremos?",
              "choices": [
                {
                  "t": "η(0)=η(1)=0 necesariamente",
                  "why": "Has impuesto una restricción que el problema no exige."
                },
                {
                  "t": "η(0)=0 y η(1) puede ser libre",
                  "ok": true
                }
              ],
              "explain": "La variación conserva el dato inicial. El análisis del extremo libre puede dar una condición natural al estudiar estacionariedad."
            }
          ],
          "recap": [
            "Una variación admisible respeta las restricciones al modificar la trayectoria."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Soltar el extremo de una trayectoria",
          "icon": "layers",
          "summary": "Soltar el extremo de una trayectoria",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "Minimiza la integral de (y′−2)² en [0,1] con y(0)=0 y extremo final libre. ¿Qué curva ensayarías?",
              "notebook": {
                "model": "El integrando es no negativo. Para conseguir cero en todo el intervalo hace falta y′=2. Integra y aplica y(0)=0, obteniendo y=2t. Al estar libre el extremo final, esta curva es admisible.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "Si además exiges y(1)=1, ¿sigue siendo alcanzable el coste cero?",
              "choices": [
                {
                  "t": "Sí, porque la misma ecuación de Euler–Lagrange sigue vigente",
                  "why": "La candidata de coste cero termina en 2."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "El extremo cambia el conjunto de curvas sobre el que se minimiza."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "Calcula el mínimo con ambos extremos fijados en 0 y 1. Justifica por qué ninguna curva suave mejora la candidata.",
              "notebook": {
                "model": "La integral de y′−2 vale 1−2=−1. En un intervalo de longitud uno, Cauchy–Schwarz da integral de (y′−2)² al menos 1. La recta y=t hace constante la diferencia y alcanza 1.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "El extremo cambia el conjunto de curvas sobre el que se minimiza."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
