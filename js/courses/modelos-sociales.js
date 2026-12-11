import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "modelos-sociales",
  "title": "Coste, ingreso, demanda y beneficio en contexto",
  "stage": "Bachillerato de Ciencias Sociales",
  "standalone": true,
  "subject": "math",
  "cover": "calculus",
  "level": "Intermedio",
  "tagline": "Del precio a los ingresos · Acumular un flujo · Punto de equilibrio con dos soluciones",
  "description": "Vendes q unidades a precio p(q)=20−q y tu coste es C(q)=4q+15. ¿Qué expresión modela el beneficio?",
  "chapters": [
    {
      "title": "Coste, ingreso, demanda y beneficio en contexto",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Del precio a los ingresos",
          "icon": "layers",
          "summary": "Vendes q unidades a precio p(q)=20−q y tu coste es C(q)=4q+15. ¿Qué expresión modela el beneficio?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Del precio a los ingresos",
              "body": "Vendes q unidades a precio p(q)=20−q y tu coste es C(q)=4q+15. ¿Qué expresión modela el beneficio?",
              "notebook": {
                "model": "Multiplica cantidad por precio para los ingresos: I(q)=20q−q². Resta los costes: B(q)=−q²+16q−15. Si el precio debe ser no negativo, 0≤q≤20.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Del precio a los ingresos",
              "kicker": "Cómo se resuelve",
              "body": "El coste fijo es independiente de las ventas. El ingreso es precio por cantidad. El beneficio es ingreso menos coste."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué cantidad maximiza el beneficio del ejemplo?",
              "choices": [
                {
                  "t": "16",
                  "why": "El coeficiente 16 no da por sí solo el máximo."
                },
                {
                  "t": "8",
                  "ok": true
                }
              ],
              "explain": "B′(q)=16−2q se anula en 8. La derivada cambia de positiva a negativa allí."
            }
          ],
          "recap": [
            "El coste fijo es independiente de las ventas. El ingreso es precio por cantidad. El beneficio es ingreso menos coste."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Acumular un flujo",
          "icon": "layers",
          "summary": "Una tienda recibe pedidos a razón de r(t)=4+2t pedidos por hora en las primeras tres horas. ¿Cuántos pedidos predice el modelo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Acumular un flujo",
              "body": "Una tienda recibe pedidos a razón de r(t)=4+2t pedidos por hora en las primeras tres horas. ¿Cuántos pedidos predice el modelo?",
              "notebook": {
                "model": "Suma el flujo mediante la integral entre 0 y 3: [4t+t²] da 12+9=21 pedidos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Acumular un flujo",
              "kicker": "Cómo se resuelve",
              "body": "Integrar una tasa respecto al tiempo obtiene una cantidad acumulada. Las unidades pasan de pedidos/hora a pedidos."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si ya había cinco pedidos pendientes y no se despacha ninguno, ¿cuántos hay al final?",
              "answer": 26.0,
              "explain": "Suma los 21 nuevos a los cinco iniciales.",
              "wrong": [
                {
                  "v": 21.0,
                  "why": "La integral solo cuenta las nuevas llegadas."
                }
              ]
            }
          ],
          "recap": [
            "Integrar una tasa respecto al tiempo obtiene una cantidad acumulada. Las unidades pasan de pedidos/hora a pedidos."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Punto de equilibrio con dos soluciones",
          "icon": "layers",
          "summary": "Los ingresos menos los costes dan B(q)=−q²+6q−5. ¿Para qué producción hay beneficio estrictamente positivo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Punto de equilibrio con dos soluciones",
              "body": "Los ingresos menos los costes dan B(q)=−q²+6q−5. ¿Para qué producción hay beneficio estrictamente positivo?",
              "notebook": {
                "model": "Factoriza B(q)=−(q−1)(q−5). Los puntos de equilibrio son 1 y 5. Prueba q=3: B(3)=4>0. El beneficio es positivo entre ambos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Punto de equilibrio con dos soluciones",
              "kicker": "Cómo se resuelve",
              "body": "Un punto de equilibrio es una cantidad donde ingreso y coste coinciden. Al pedir unidades enteras hay que discretizar el intervalo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Con unidades enteras, ¿qué producciones generan beneficio positivo?",
              "choices": [
                {
                  "t": "1, 2, 3, 4 y 5",
                  "why": "En 1 y 5 el beneficio es cero."
                },
                {
                  "t": "2, 3 y 4",
                  "ok": true
                }
              ],
              "explain": "Los enteros estrictamente entre las raíces son 2, 3 y 4."
            }
          ],
          "recap": [
            "Un punto de equilibrio es una cantidad donde ingreso y coste coinciden. Al pedir unidades enteras hay que discretizar el intervalo."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Interpretar una tarifa a tramos y sus límites",
          "icon": "layers",
          "summary": "Interpretar una tarifa a tramos y sus límites",
          "steps": [
            {
              "type": "explain",
              "title": "Interpretar una tarifa a tramos y sus límites",
              "kicker": "Anticipa el primer paso",
              "body": "Un proveedor cobra 20 € hasta 10 horas incluidas y 3 € por cada hora adicional. ¿Cuál es la expresión del coste para h>10?",
              "notebook": {
                "model": "Separa la parte fija y solo las horas que exceden diez: C(h)=20+3(h−10). En h=10 da 20, así que encaja con el primer tramo. Cobrar 3h duplicaría las primeras horas.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "¿Cuánto cuesta contratar 14 horas?",
              "answer": 32,
              "hint": "El recargo solo afecta a cuatro horas.",
              "explain": "20+3·4=32 €."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Otro plan cuesta 2 € por hora desde la primera. Encuentra las horas h≥0 con idéntico coste y verifica el tramo.",
              "notebook": {
                "model": "En 0≤h≤10, 2h=20 da h=10. En h>10, 2h=20+3(h−10) vuelve a dar 10, que no pertenece a ese tramo. La única igualdad es a las diez horas.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "20+3·4=32 €."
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
