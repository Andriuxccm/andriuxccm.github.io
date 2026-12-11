import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "optimizacion-discreta",
  "title": "Optimización discreta: relajaciones y cotas",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "optimization",
  "level": "Avanzado",
  "tagline": "Relajar una restricción entera · Programación dinámica · Certificar un óptimo sin enumerarlo todo",
  "description": "Maximiza x con 2x≤5, x≥0 y x entero. ¿Qué información da permitir valores reales?",
  "chapters": [
    {
      "title": "Optimización discreta: relajaciones y cotas",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Relajar una restricción entera",
          "icon": "layers",
          "summary": "Maximiza x con 2x≤5, x≥0 y x entero. ¿Qué información da permitir valores reales?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Relajar una restricción entera",
              "body": "Maximiza x con 2x≤5, x≥0 y x entero. ¿Qué información da permitir valores reales?",
              "notebook": {
                "model": "El máximo real es 2,5. Es una cota superior del máximo entero. El entero 2 es factible y ningún entero mayor cabe, luego es óptimo.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Relajar una restricción entera",
              "kicker": "Cómo se resuelve",
              "body": "Una relajación amplía el conjunto factible. En maximización su óptimo es una cota superior."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En minimización, ¿qué cota da quitar la exigencia de integralidad?",
              "choices": [
                {
                  "t": "Superior",
                  "why": "Ampliar las opciones puede reducir el mínimo."
                },
                {
                  "t": "Inferior",
                  "ok": true
                }
              ],
              "explain": "Toda solución entera continúa disponible en el problema relajado."
            }
          ],
          "recap": [
            "Una relajación amplía el conjunto factible. En maximización su óptimo es una cota superior."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Programación dinámica",
          "icon": "layers",
          "summary": "Tienes capacidad 3 y dos artículos de pesos 2 y 3 con valores 3 y 4. Solo puedes usar una vez cada uno. ¿Qué elegirías?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Programación dinámica",
              "body": "Tienes capacidad 3 y dos artículos de pesos 2 y 3 con valores 3 y 4. Solo puedes usar una vez cada uno. ¿Qué elegirías?",
              "notebook": {
                "model": "Ambos juntos pesan 5. Por separado caben, y el de peso 3 vale más. La solución es ese artículo.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Programación dinámica",
              "kicker": "Cómo se resuelve",
              "body": "Un estado puede guardar el mejor valor usando los primeros i artículos y capacidad restante w. Se compara excluir o incluir el último."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si aparece otra pieza de peso 1 y valor 2, ¿cuál es ahora el máximo con capacidad 3?",
              "choices": [
                {
                  "t": "5",
                  "ok": true
                },
                {
                  "t": "4",
                  "why": "La pieza nueva puede completar el hueco del primer artículo."
                }
              ],
              "explain": "Peso 2 más peso 1 da valor 3+2=5."
            }
          ],
          "recap": [
            "Un estado puede guardar el mejor valor usando los primeros i artículos y capacidad restante w. Se compara excluir o incluir el último."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Certificar un óptimo sin enumerarlo todo",
          "icon": "layers",
          "summary": "En maximización con valores objetivos enteros tienes una solución factible de valor 7. Una relajación proporciona cota superior 7,8. ¿Está certificado el óptimo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Certificar un óptimo sin enumerarlo todo",
              "body": "En maximización con valores objetivos enteros tienes una solución factible de valor 7. Una relajación proporciona cota superior 7,8. ¿Está certificado el óptimo?",
              "notebook": {
                "model": "Toda solución entera tiene valor entero menor o igual que 7,8. Su valor no puede superar 7. La solución existente alcanza ese límite.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Certificar un óptimo sin enumerarlo todo",
              "kicker": "Cómo se resuelve",
              "body": "En ramificación y acotación, una cota certificada puede descartar una rama si no permite superar la mejor solución factible."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si la cota superior de otra instancia fuera 8,2 y la mejor solución conocida valiera 7, ¿quedaría certificada?",
              "choices": [
                {
                  "t": "Sí, porque la diferencia es pequeña",
                  "why": "La cota aún admite un valor entero mejor."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Todavía podría existir una solución con valor 8."
            }
          ],
          "recap": [
            "En ramificación y acotación, una cota certificada puede descartar una rama si no permite superar la mejor solución factible."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Una tabla que recuerda las decisiones",
          "icon": "layers",
          "summary": "Una tabla que recuerda las decisiones",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "Una mochila admite peso 4 y hay piezas únicas A=(peso 2, valor 3) y B=(peso 3, valor 5). ¿Cómo calculas el máximo usando solo las primeras i piezas?",
              "notebook": {
                "model": "Sea V(i,w) el mejor valor con las primeras i piezas y capacidad w. Si B cabe, compara V(1,4) con 5+V(1,1). La primera opción vale 3 y la segunda 5. Gana B. Si una pieza no cabe, conserva el valor de la fila anterior.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "Al añadir C=(1,2), ¿qué casilla anterior necesitas para evaluar la opción que incluye C con capacidad 4?",
              "choices": [
                {
                  "t": "V(3,3)",
                  "why": "Consultar la fila nueva puede volver a usar C, que es única."
                },
                {
                  "t": "V(2,3)",
                  "ok": true
                }
              ],
              "explain": "Al incluir C restas su peso y excluyes esa pieza de las decisiones pendientes. Obtienes 2+5=7."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "Para la misma mochila, alguien dice que una cota superior de 7,9 demuestra que puede conseguir valor 7. ¿Qué falta?",
              "notebook": {
                "model": "El objetivo es entero, por lo que esa cota garantiza como máximo 7. También se necesita una selección factible de valor 7. Aquí B y C pesan 4 y suman 7. Cota y selección juntas certifican la solución.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "Al incluir C restas su peso y excluyes esa pieza de las decisiones pendientes. Obtienes 2+5=7."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
