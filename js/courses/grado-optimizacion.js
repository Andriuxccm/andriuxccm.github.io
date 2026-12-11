import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-optimizacion",
  "title": "Convexidad, dualidad y programación entera",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "optimization",
  "level": "Avanzado",
  "tagline": "Certificado de optimalidad · Restricciones y condiciones de optimalidad · Relajación y decisión entera",
  "description": "Maximiza 3x+2y sujeto a x+y≤4, x≤2 y x,y≥0. ¿Cómo certificar un óptimo sin enumerar todos los puntos?",
  "chapters": [
    {
      "title": "Convexidad, dualidad y programación entera",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Certificado de optimalidad",
          "icon": "layers",
          "summary": "Maximiza 3x+2y sujeto a x+y≤4, x≤2 y x,y≥0. ¿Cómo certificar un óptimo sin enumerar todos los puntos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Certificado de optimalidad",
              "body": "Maximiza 3x+2y sujeto a x+y≤4, x≤2 y x,y≥0. ¿Cómo certificar un óptimo sin enumerar todos los puntos?",
              "notebook": {
                "model": "Escribe 3x+2y=2(x+y)+x≤2·4+2=10. El punto (2,2) cumple ambas restricciones y alcanza 10. Cota superior y candidato coinciden.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Certificado de optimalidad",
              "kicker": "Cómo se resuelve",
              "body": "En programación lineal, una combinación apropiada de restricciones produce una cota dual. Alcanzarla con una solución factible certifica el óptimo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Tener una cota superior de 10 demuestra por sí solo que el óptimo vale 10?",
              "choices": [
                {
                  "t": "Sí",
                  "why": "El conjunto factible podría no alcanzar la cota elegida."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Falta una solución factible con valor 10 u otro argumento de igualdad."
            }
          ],
          "recap": [
            "En programación lineal, una combinación apropiada de restricciones produce una cota dual. Alcanzarla con una solución factible certifica el óptimo."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Restricciones y condiciones de optimalidad",
          "icon": "layers",
          "summary": "Minimiza (x−3)² con x≤1. ¿Por qué resolver solo f′(x)=0 falla?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Restricciones y condiciones de optimalidad",
              "body": "Minimiza (x−3)² con x≤1. ¿Por qué resolver solo f′(x)=0 falla?",
              "notebook": {
                "model": "El punto crítico libre es x=3, fuera del conjunto. La función disminuye hasta 3, así que el minimizador es x=1 y el valor mínimo es (1−3)²=4. Para L=(x−3)²+λ(x−1), la estacionariedad en x=1 da λ=4, compatible con λ≥0.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Restricciones y condiciones de optimalidad",
              "kicker": "Cómo se resuelve",
              "body": "En las condiciones de Karush–Kuhn–Tucker, la factibilidad, la estacionariedad, el signo de los multiplicadores y la holgura complementaria se estudian juntos. Con convexidad e hipótesis adecuadas permiten certificar optimalidad."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si la restricción x≤1 es estricta en un candidato, ¿qué debe valer su multiplicador bajo estas condiciones?",
              "choices": [
                {
                  "t": "Cero",
                  "ok": true
                },
                {
                  "t": "Uno",
                  "why": "La holgura complementaria exige λ(x−1)=0."
                }
              ],
              "explain": "Como x−1 no vale cero, su factor λ debe anularse."
            }
          ],
          "recap": [
            "En las condiciones de Karush–Kuhn–Tucker, la factibilidad, la estacionariedad, el signo de los multiplicadores y la holgura complementaria se estudian juntos. Con convexidad e hipótesis adecuadas permiten certificar optimalidad."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Relajación y decisión entera",
          "icon": "layers",
          "summary": "Maximiza x+y sujeto a 2x+2y≤3 y x,y enteros no negativos. ¿Qué cambia si permites valores reales?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Relajación y decisión entera",
              "body": "Maximiza x+y sujeto a 2x+2y≤3 y x,y enteros no negativos. ¿Qué cambia si permites valores reales?",
              "notebook": {
                "model": "La relajación da un valor máximo de 1,5. En enteros, la suma es entera y no supera 1,5, luego no supera 1. El punto (1,0) alcanza 1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Relajación y decisión entera",
              "kicker": "Cómo se resuelve",
              "body": "La relajación lineal amplía el conjunto factible y proporciona una cota superior para maximización. En problemas enteros, redondear una solución continua necesita verificación."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En x+y≤1,2, ¿sirve redondear (0,6;0,6) al entero más cercano en cada coordenada?",
              "choices": [
                {
                  "t": "Sí, siempre conserva las desigualdades",
                  "why": "Redondear ambas coordenadas puede aumentar demasiado su suma."
                },
                {
                  "t": "No, (1,1) viola la restricción",
                  "ok": true
                }
              ],
              "explain": "Verifica la restricción original: 1+1 supera 1,2."
            }
          ],
          "recap": [
            "La relajación lineal amplía el conjunto factible y proporciona una cota superior para maximización. En problemas enteros, redondear una solución continua necesita verificación."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Formular un problema de transporte y certificar el coste",
          "icon": "layers",
          "summary": "Formular un problema de transporte y certificar el coste",
          "steps": [
            {
              "type": "explain",
              "title": "Dos almacenes tienen 2 y 1 cajas. Dos tiendas necesitan 1 y 2 cajas. Costes por unidad de A a las tiendas: 1 y 3; de B: 4 y 1. ¿Qué envío conviene?",
              "body": "Llama t al envío B→primera tienda. Los balances obligan a B→segunda=1−t, A→primera=1−t, A→segunda=1+t. Con 0≤t≤1 el coste es (1−t)+3(1+t)+4t+(1−t)=5+5t. Se minimiza en t=0.",
              "after": "Cada variable es una cantidad enviada por una ruta. Las restricciones garantizan oferta, demanda y no negatividad. La función objetivo pondera los envíos por costes unitarios."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Si t=1, ¿cuál es el coste total?",
              "choices": [
                {
                  "t": "10",
                  "ok": true
                },
                {
                  "t": "5",
                  "why": "El envío desde B hacia la primera tienda sustituye rutas más económicas."
                }
              ],
              "explain": "Sustituye t=1 en 5+5t. El plan cuesta 10 y sigue siendo factible."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Si la demanda sube a cuatro cajas y la oferta sigue siendo tres, ¿basta encarecer una ruta para cumplirla?",
              "choices": [
                {
                  "t": "No, el modelo es infactible",
                  "ok": true
                },
                {
                  "t": "Sí, el óptimo usará la ruta cara",
                  "why": "Los costes no crean capacidad."
                }
              ],
              "explain": "Al sumar los balances, cuatro unidades de demanda superan a tres de oferta. Hace falta suministro adicional o permitir demanda no atendida y modelar su coste."
            }
          ],
          "recap": [
            "Cada variable es una cantidad enviada por una ruta. Las restricciones garantizan oferta, demanda y no negatividad. La función objetivo pondera los envíos por costes unitarios."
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
