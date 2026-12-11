import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "representaciones",
  "title": "Teoría de representaciones: acciones por matrices",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "linalg",
  "level": "Avanzado",
  "tagline": "Representar una simetría · Subespacios invariantes · El carácter de una simetría",
  "description": "El grupo de dos elementos consta de e y s, con s²=e. ¿Puede representarse por la matriz diagonal con entradas 1 y −1?",
  "chapters": [
    {
      "title": "Teoría de representaciones: acciones por matrices",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Representar una simetría",
          "icon": "layers",
          "summary": "El grupo de dos elementos consta de e y s, con s²=e. ¿Puede representarse por la matriz diagonal con entradas 1 y −1?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Representar una simetría",
              "body": "El grupo de dos elementos consta de e y s, con s²=e. ¿Puede representarse por la matriz diagonal con entradas 1 y −1?",
              "notebook": {
                "model": "Al aplicarla dos veces, cada coordenada recupera su signo inicial. Su cuadrado es la identidad. Envía e a la identidad y s a esa matriz.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Representar una simetría",
              "kicker": "Cómo se resuelve",
              "body": "Una representación asigna transformaciones lineales invertibles a los elementos del grupo respetando el producto."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En dimensión uno real, ¿puede s enviarse a 2?",
              "choices": [
                {
                  "t": "Sí, porque 2 es invertible",
                  "why": "También debe cumplirse que su cuadrado sea 1."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "2²=4 incumple la relación del grupo."
            }
          ],
          "recap": [
            "Una representación asigna transformaciones lineales invertibles a los elementos del grupo respetando el producto."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Subespacios invariantes",
          "icon": "layers",
          "summary": "En R², s(x,y)=(x,−y). ¿Qué ocurre con cada eje?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Subespacios invariantes",
              "body": "En R², s(x,y)=(x,−y). ¿Qué ocurre con cada eje?",
              "notebook": {
                "model": "El eje x queda fijo punto por punto y el eje y cambia de signo pero se conserva como conjunto. Son dos subrepresentaciones de dimensión uno.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Subespacios invariantes",
              "kicker": "Cómo se resuelve",
              "body": "Un subespacio es invariante si todas las transformaciones del grupo llevan sus vectores al propio subespacio."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Es invariante la recta y=x bajo esa reflexión?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, porque pasa por el origen",
                  "why": "Pasar por el origen basta para ser subespacio, no para ser invariante."
                }
              ],
              "explain": "El vector (1,1) se envía a (1,−1), fuera de la recta."
            }
          ],
          "recap": [
            "Un subespacio es invariante si todas las transformaciones del grupo llevan sus vectores al propio subespacio."
          ]
        },
        {
          "id": "unidad-3",
          "title": "El carácter de una simetría",
          "icon": "layers",
          "summary": "La reflexión (x,y)↦(x,−y) actúa sobre el plano real. ¿Cuál es su carácter en esa reflexión?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "El carácter de una simetría",
              "body": "La reflexión (x,y)↦(x,−y) actúa sobre el plano real. ¿Cuál es su carácter en esa reflexión?",
              "notebook": {
                "model": "En los ejes usuales la matriz diagonal tiene entradas 1 y −1. La traza suma esas entradas y da cero.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "El carácter de una simetría",
              "kicker": "Cómo se resuelve",
              "body": "El carácter de una representación en un elemento del grupo es la traza de su matriz. La traza se conserva al cambiar de base."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si añades una coordenada z que la reflexión deja fija, ¿cuál es ahora la traza?",
              "choices": [
                {
                  "t": "3",
                  "why": "Tres es la dimensión; el signo de cada entrada diagonal también cuenta."
                },
                {
                  "t": "1",
                  "ok": true
                }
              ],
              "explain": "Las entradas son 1, −1 y 1, cuya suma es 1."
            }
          ],
          "recap": [
            "El carácter de una representación en un elemento del grupo es la traza de su matriz. La traza se conserva al cambiar de base."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Una reflexión escrita en otra base",
          "icon": "layers",
          "summary": "Una reflexión escrita en otra base",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "La simetría S intercambia las coordenadas del plano. Calcula su matriz en la base usual y descubre dos direcciones invariantes.",
              "notebook": {
                "model": "Las columnas son S(1,0)=(0,1) y S(0,1)=(1,0). La suma (1,1) queda fija y la diferencia (1,−1) cambia de signo. En esa nueva base la matriz es diagonal con entradas 1 y −1.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "¿Qué traza da S en las dos bases?",
              "choices": [
                {
                  "t": "Cero en las dos",
                  "ok": true
                },
                {
                  "t": "Dos en la base de vectores propios",
                  "why": "La segunda diagonal contiene −1 y su contribución también cuenta."
                }
              ],
              "explain": "La matriz inicial tiene diagonal cero. La nueva tiene traza 1−1=0."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "¿Basta conocer traza cero para asegurar que una matriz real de tamaño dos representa al generador de un grupo de orden dos?",
              "notebook": {
                "model": "Prueba la rotación de un cuarto de vuelta. Su matriz tiene diagonal cero, pero aplicarla dos veces da −I. La traza sola no verifica la relación S²=I.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "La matriz inicial tiene diagonal cero. La nueva tiene traza 1−1=0."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
