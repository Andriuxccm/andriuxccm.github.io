import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "estadistica-agrupada",
  "title": "Histogramas, cuartiles y diagramas de caja",
  "stage": "ESO A",
  "standalone": true,
  "subject": "math",
  "cover": "statistics",
  "level": "Intermedio",
  "tagline": "Frecuencias y anchos desiguales · Cuartiles y caja · Dos distribuciones con igual media",
  "description": "En [0,10) hay 20 observaciones y en [10,30) hay 20. Si el área de cada barra representa el recuento, ¿deben tener igual altura?",
  "chapters": [
    {
      "title": "Histogramas, cuartiles y diagramas de caja",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Frecuencias y anchos desiguales",
          "icon": "layers",
          "summary": "En [0,10) hay 20 observaciones y en [10,30) hay 20. Si el área de cada barra representa el recuento, ¿deben tener igual altura?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Frecuencias y anchos desiguales",
              "body": "En [0,10) hay 20 observaciones y en [10,30) hay 20. Si el área de cada barra representa el recuento, ¿deben tener igual altura?",
              "notebook": {
                "model": "Divide frecuencia entre anchura. Las alturas son 20/10=2 y 20/20=1. La segunda barra es el doble de ancha y la mitad de alta.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Frecuencias y anchos desiguales",
              "kicker": "Cómo se resuelve",
              "body": "La densidad de frecuencia da observaciones por unidad del eje horizontal. El área de la barra representa la frecuencia."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Una clase de ancho 4 y altura 3 contiene…",
              "choices": [
                {
                  "t": "7 observaciones",
                  "why": "El área se obtiene multiplicando anchura por altura."
                },
                {
                  "t": "12 observaciones",
                  "ok": true
                }
              ],
              "explain": "4·3=12."
            }
          ],
          "recap": [
            "La densidad de frecuencia da observaciones por unidad del eje horizontal. El área de la barra representa la frecuencia."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Cuartiles y caja",
          "icon": "layers",
          "summary": "Ordena 1,2,3,4,5,6,7,8. Si tomas las medianas de ambas mitades como cuartiles, ¿dónde va la caja?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cuartiles y caja",
              "body": "Ordena 1,2,3,4,5,6,7,8. Si tomas las medianas de ambas mitades como cuartiles, ¿dónde va la caja?",
              "notebook": {
                "model": "La mediana global es 4,5. La mitad baja tiene mediana 2,5 y la alta 6,5. Dibuja la caja de 2,5 a 6,5 y una raya en 4,5.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cuartiles y caja",
              "kicker": "Cómo se resuelve",
              "body": "El intervalo entre Q1 y Q3 delimita la parte central de la distribución. El recorrido intercuartílico es la longitud de ese intervalo, Q3−Q1."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Con Q1=7 y Q3=12, ¿cuánto mide la caja?",
              "answer": 5.0,
              "explain": "12−7=5.",
              "wrong": [
                {
                  "v": 19.0,
                  "why": "La anchura de un intervalo es la diferencia entre extremos."
                }
              ]
            }
          ],
          "recap": [
            "El intervalo entre Q1 y Q3 delimita la parte central de la distribución. El recorrido intercuartílico es la longitud de ese intervalo, Q3−Q1."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Dos distribuciones con igual media",
          "icon": "layers",
          "summary": "Compara 4,4,4 y 2,4,6. ¿Cuál tiene más dispersión?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Dos distribuciones con igual media",
              "body": "Compara 4,4,4 y 2,4,6. ¿Cuál tiene más dispersión?",
              "notebook": {
                "model": "Ambas medias valen 4. En la primera todos los desvíos son cero. En la segunda son −2,0,2; sus cuadrados suman 8. La varianza poblacional es 8/3.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Dos distribuciones con igual media",
              "kicker": "Cómo se resuelve",
              "body": "La varianza poblacional promedia desviaciones cuadráticas. Su raíz, la desviación típica, tiene las unidades originales."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si añades 10 a todos los datos, ¿qué ocurre con la desviación típica?",
              "choices": [
                {
                  "t": "Aumenta en 10",
                  "why": "También aumenta la media en 10 y los desvíos se conservan."
                },
                {
                  "t": "Se conserva",
                  "ok": true
                }
              ],
              "explain": "Restar la nueva media a cada nuevo dato deja las mismas diferencias."
            }
          ],
          "recap": [
            "La varianza poblacional promedia desviaciones cuadráticas. Su raíz, la desviación típica, tiene las unidades originales."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Qué se pierde al agrupar",
          "icon": "layers",
          "summary": "Solo sabes que tres personas tardaron entre 10 y menos de 20 minutos. ¿Cuál es la media exacta?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Qué se pierde al agrupar",
              "body": "Solo sabes que tres personas tardaron entre 10 y menos de 20 minutos. ¿Cuál es la media exacta?",
              "notebook": {
                "model": "Podrían haber tardado 11,11,11 o bien 18,18,18. Las frecuencias de clase coinciden y las medias difieren. Usar la marca 15 da una estimación.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Qué se pierde al agrupar",
              "kicker": "Cómo se resuelve",
              "body": "La marca de clase es el punto medio del intervalo. Reemplazar cada dato por su marca suele perder información."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Dos clases tienen marcas 5 y 15 y frecuencias 1 y 3. ¿Cuál es la media estimada por marcas?",
              "choices": [
                {
                  "t": "12,5",
                  "ok": true
                },
                {
                  "t": "10",
                  "why": "Hay tres observaciones representadas por 15 frente a una por 5."
                }
              ],
              "explain": "(5+3·15)/4=12,5."
            }
          ],
          "recap": [
            "La marca de clase es el punto medio del intervalo. Reemplazar cada dato por su marca suele perder información."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Dibujar una caja completa y detectar un atípico",
          "icon": "layers",
          "summary": "Dibujar una caja completa y detectar un atípico",
          "steps": [
            {
              "type": "explain",
              "title": "Dibujar una caja completa y detectar un atípico",
              "kicker": "Anticipa el primer paso",
              "body": "Para 1,2,3,4,5,6,7,20 usa medianas de las dos mitades. ¿Dónde llega cada bigote si aplicas la regla de 1,5 veces el RIC?",
              "notebook": {
                "model": "Q1=2,5 y Q3=6,5. El RIC es su diferencia: 4. Las vallas son 2,5−6=−3,5 y 6,5+6=12,5. Los bigotes llegan a los datos extremos dentro de ellas, 1 y 7. El 20 se dibuja aparte.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Si Q1=10 y Q3=18, ¿cuánto vale la valla superior con esa regla?",
              "answer": 30,
              "hint": "Primero calcula la anchura Q3−Q1.",
              "explain": "El RIC vale 8 y la valla 18+1,5·8=30."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "¿Un diagrama de caja determina la media exacta? Da dos series que mantengan los mismos cuartiles y bigotes con esta convención.",
              "notebook": {
                "model": "Con nueve datos y mitades que excluyen la mediana usa 0,1,3,4,5,6,8,9,10 y 0,1,3,4,5,7,8,9,10. Q1=2, Q3=8,5 y mediana 5 se conservan; no hay atípicos y las medias difieren en 1/9.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "El RIC vale 8 y la valla 18+1,5·8=30."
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
