import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "sistemas-inecuaciones",
  "title": "Inecuaciones, tablas de signos y regiones",
  "stage": "ESO B",
  "standalone": true,
  "subject": "math",
  "cover": "balance",
  "level": "Intermedio",
  "tagline": "Dividir por un negativo · Una tabla de signos · Dibujar una región",
  "description": "¿Qué temperaturas cumplen −2T<6?",
  "chapters": [
    {
      "title": "Inecuaciones, tablas de signos y regiones",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Dividir por un negativo",
          "icon": "layers",
          "summary": "¿Qué temperaturas cumplen −2T<6?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Dividir por un negativo",
              "body": "¿Qué temperaturas cumplen −2T<6?",
              "notebook": {
                "model": "Divide por −2 e invierte el sentido: T>−3. Comprueba con T=0 y con T=−4.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Dividir por un negativo",
              "kicker": "Cómo se resuelve",
              "body": "Multiplicar por un negativo invierte el orden. Un extremo abierto excluye la igualdad."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué valores cumplen 5−3x≥11?",
              "choices": [
                {
                  "t": "x≥−2",
                  "why": "Al dividir entre −3 hay que invertir la desigualdad."
                },
                {
                  "t": "x≤−2",
                  "ok": true
                }
              ],
              "explain": "Resta 5 y divide −3x≥6 por −3."
            }
          ],
          "recap": [
            "Multiplicar por un negativo invierte el orden. Un extremo abierto excluye la igualdad."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Una tabla de signos",
          "icon": "layers",
          "summary": "¿Dónde es (x−2)(x+1)≤0?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Una tabla de signos",
              "body": "¿Dónde es (x−2)(x+1)≤0?",
              "notebook": {
                "model": "Marca los ceros −1 y 2. Prueba un punto en cada intervalo: en −2 el producto es positivo, en 0 negativo y en 3 positivo. Incluye los ceros.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Una tabla de signos",
              "kicker": "Cómo se resuelve",
              "body": "Una tabla de signos divide la recta por los ceros y los valores excluidos. Entre ellos el signo de cada factor continuo no cambia si no se anula."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Dónde es (x−1)/(x+2)≥0?",
              "choices": [
                {
                  "t": "En (−∞,−2) y en [1,∞)",
                  "ok": true
                },
                {
                  "t": "En (−∞,−2] y en [1,∞)",
                  "why": "El denominador se anula en −2."
                }
              ],
              "explain": "El cociente es positivo en los extremos y cero en 1. Excluye −2."
            }
          ],
          "recap": [
            "Una tabla de signos divide la recta por los ceros y los valores excluidos. Entre ellos el signo de cada factor continuo no cambia si no se anula."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Dibujar una región",
          "icon": "layers",
          "summary": "Tu pedido contiene x cajas pequeñas e y grandes. Hay sitio para 8 cajas y necesitas al menos 2 grandes. ¿Qué condiciones dibujas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Dibujar una región",
              "body": "Tu pedido contiene x cajas pequeñas e y grandes. Hay sitio para 8 cajas y necesitas al menos 2 grandes. ¿Qué condiciones dibujas?",
              "notebook": {
                "model": "Usa x+y≤8, y≥2 y x,y≥0. Dibuja las fronteras. Prueba un punto a cada lado. Como son cajas, los pedidos posibles tienen coordenadas enteras.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Dibujar una región",
              "kicker": "Cómo se resuelve",
              "body": "Una región factible reúne los puntos que cumplen simultáneamente todas las restricciones."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Es posible pedir 6 pequeñas y 3 grandes?",
              "choices": [
                {
                  "t": "Sí, porque hay al menos dos grandes",
                  "why": "Aún debes comprobar el límite de espacio."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "6+3=9 supera 8."
            }
          ],
          "recap": [
            "Una región factible reúne los puntos que cumplen simultáneamente todas las restricciones."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Resolver una restricción de diseño",
          "icon": "layers",
          "summary": "Una parcela rectangular mide x metros de ancho y 10−x de largo. Necesitas al menos 21 m². ¿Qué anchuras sirven?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Resolver una restricción de diseño",
              "body": "Una parcela rectangular mide x metros de ancho y 10−x de largo. Necesitas al menos 21 m². ¿Qué anchuras sirven?",
              "notebook": {
                "model": "Exige 0<x<10. Plantea x(10−x)≥21. Reordena a (x−3)(x−7)≤0. La tabla de signos da 3≤x≤7 y todo el intervalo respeta las longitudes.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Resolver una restricción de diseño",
              "kicker": "Cómo se resuelve",
              "body": "En problemas geométricos la solución algebraica debe intersectarse con el dominio físico."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Con el mismo modelo, ¿se pueden alcanzar 26 m²?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, haciendo x muy grande",
                  "why": "El largo se reduce al crecer el ancho."
                }
              ],
              "explain": "El área es 25−(x−5)² y nunca supera 25."
            }
          ],
          "recap": [
            "En problemas geométricos la solución algebraica debe intersectarse con el dominio físico."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Trazar y comprobar una región de pedidos",
          "icon": "layers",
          "summary": "Trazar y comprobar una región de pedidos",
          "steps": [
            {
              "type": "explain",
              "title": "Trazar y comprobar una región de pedidos",
              "kicker": "Anticipa el primer paso",
              "body": "Pide x cajas de 2 kg e y de 1 kg, máximo 6 kg y al menos una de cada. ¿Qué región debes dibujar?",
              "notebook": {
                "model": "Dibuja 2x+y=6 por (0,6) y (3,0). El origen satisface la desigualdad inferior 2x+y≤6, por lo que conservas ese lado. Interseca con x≥1 e y≥1. Por tratarse de cajas conserva solo puntos de coordenadas enteras.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Si pides dos cajas de 2 kg, ¿cuántas cajas de 1 kg caben como máximo?",
              "answer": 2,
              "hint": "Sustituye x=2 en 2x+y≤6.",
              "explain": "4+y≤6 da y≤2. Dos cajas satisfacen también el mínimo de una."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Un compañero dibuja el borde x+y=4 con trazo continuo para x+y<4. Pon un contraejemplo y explica el cambio.",
              "notebook": {
                "model": "(1,3) queda sobre la frontera y su suma vale exactamente 4, así que debe excluirse. Dibuja la frontera discontinua y escoge el lado que contiene, por ejemplo, (1,1).",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "4+y≤6 da y≤2. Dos cajas satisfacen también el mínimo de una."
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
