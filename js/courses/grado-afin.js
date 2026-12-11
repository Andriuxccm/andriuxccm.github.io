import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-afin",
  "title": "Geometría afín, proyectiva y cuádricas",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "perspective",
  "level": "Avanzado",
  "tagline": "Puntos y desplazamientos · Coordenadas homogéneas · Clasificar por secciones",
  "description": "Si trasladas el origen, ¿cambia la diferencia de coordenadas entre dos puntos?",
  "chapters": [
    {
      "title": "Geometría afín, proyectiva y cuádricas",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Puntos y desplazamientos",
          "icon": "layers",
          "summary": "Si trasladas el origen, ¿cambia la diferencia de coordenadas entre dos puntos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Puntos y desplazamientos",
              "body": "Si trasladas el origen, ¿cambia la diferencia de coordenadas entre dos puntos?",
              "notebook": {
                "model": "Ambas coordenadas cambian por el mismo vector. En B−A ese vector se cancela. El punto medio (A+B)/2 también se transforma como un punto porque sus pesos suman uno.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Puntos y desplazamientos",
              "kicker": "Cómo se resuelve",
              "body": "Una combinación afín de puntos tiene coeficientes cuya suma es 1. Una transformación afín invertible preserva rectas y razones de segmentos dirigidos sobre una misma recta."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Conserva toda transformación afín invertible las longitudes?",
              "choices": [
                {
                  "t": "Sí",
                  "why": "Estirar horizontalmente por un factor 2 es una transformación afín."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Conservan las distancias las isometrías, una clase más restringida."
            }
          ],
          "recap": [
            "Una combinación afín de puntos tiene coeficientes cuya suma es 1. Una transformación afín invertible preserva rectas y razones de segmentos dirigidos sobre una misma recta."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Coordenadas homogéneas",
          "icon": "layers",
          "summary": "En el plano proyectivo real, ¿(2,4,2) representa un punto diferente de (1,2,1)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Coordenadas homogéneas",
              "body": "En el plano proyectivo real, ¿(2,4,2) representa un punto diferente de (1,2,1)?",
              "notebook": {
                "model": "Divide las tres coordenadas por 2. Las ternas proporcionales no nulas representan el mismo punto. Con última coordenada no nula se normaliza a 1 y se leen coordenadas afines.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Coordenadas homogéneas",
              "kicker": "Cómo se resuelve",
              "body": "Un punto homogéneo es una clase de vectores no nulos proporcionales. Los de última coordenada cero son puntos del infinito de esta carta."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Dónde se encuentran en el plano proyectivo las rectas afines y=1 e y=2?",
              "choices": [
                {
                  "t": "En [1:0:0]",
                  "ok": true
                },
                {
                  "t": "En [0:0:0]",
                  "why": "La terna nula no representa ningún punto."
                }
              ],
              "explain": "Homogeneiza y=z e y=2z. Se deduce z=y=0 y x distinto de cero."
            }
          ],
          "recap": [
            "Un punto homogéneo es una clase de vectores no nulos proporcionales. Los de última coordenada cero son puntos del infinito de esta carta."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Clasificar por secciones",
          "icon": "layers",
          "summary": "¿Qué superficie describe x²+y²−z²=1?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Clasificar por secciones",
              "body": "¿Qué superficie describe x²+y²−z²=1?",
              "notebook": {
                "model": "A altura z fija, la sección es una circunferencia con radio √(1+z²). Siempre existe y alcanza su radio mínimo en z=0. El conjunto es un hiperboloide de una hoja.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Clasificar por secciones",
              "kicker": "Cómo se resuelve",
              "body": "Una cuádrica se describe por una ecuación polinómica de grado dos en tres coordenadas. Las secciones revelan su forma y sus componentes."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué cambia en z²−x²−y²=1?",
              "choices": [
                {
                  "t": "Queda una esfera",
                  "why": "Al fijar z=0 se exigiría una suma de cuadrados negativa."
                },
                {
                  "t": "No hay puntos para −1<z<1 y aparecen dos hojas",
                  "ok": true
                }
              ],
              "explain": "Las secciones existen para z≥1 o z≤−1 y separan la superficie en dos partes."
            }
          ],
          "recap": [
            "Una cuádrica se describe por una ecuación polinómica de grado dos en tres coordenadas. Las secciones revelan su forma y sus componentes."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Intercambiar puntos y rectas en el plano proyectivo",
          "icon": "layers",
          "summary": "Intercambiar puntos y rectas en el plano proyectivo",
          "steps": [
            {
              "type": "explain",
              "title": "Dos puntos homogéneos P=[1:0:1] y Q=[0:1:1] determinan una recta con ecuación ax+by+cz=0. ¿Cuáles pueden ser sus coeficientes?",
              "body": "Sustituye P: a+c=0. Sustituye Q: b+c=0. Elige a=b=1,c=−1. La terna [1:1:−1] determina la misma recta al multiplicarla por un escalar no nulo.",
              "after": "La condición ax+by+cz=0 expresa incidencia. Los papeles de las coordenadas de un punto y los coeficientes de una recta son simétricos en esa condición."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "¿Pertenece el punto [1:−1:0] a esa recta?",
              "choices": [
                {
                  "t": "Sí",
                  "ok": true
                },
                {
                  "t": "No, porque su última coordenada es cero",
                  "why": "Un punto del infinito también puede satisfacer una ecuación homogénea."
                }
              ],
              "explain": "Sustituye las coordenadas homogéneas en x+y−z: 1−1−0=0."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "¿Determinan dos ternas de recta proporcionales un único punto de intersección?",
              "choices": [
                {
                  "t": "No, describen la misma recta",
                  "ok": true
                },
                {
                  "t": "Sí, todo par de ternas da un solo punto",
                  "why": "Hace falta que representen rectas distintas."
                }
              ],
              "explain": "Sus ecuaciones son equivalentes y todos los puntos de la recta las cumplen."
            }
          ],
          "recap": [
            "La condición ax+by+cz=0 expresa incidencia. Los papeles de las coordenadas de un punto y los coeficientes de una recta son simétricos en esa condición."
          ]
        }
      ]
    }
  ]
};
for (const lesson of course.chapters[0].lessons) {
  const widget = gradoFiguras[course.id]?.[lesson.id];
  if (widget) lesson.steps[0].widget = widget;
}
export default course;
