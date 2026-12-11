import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "geometria-razonamiento",
  "title": "Semejanza, centros y demostración geométrica",
  "stage": "ESO B",
  "standalone": true,
  "subject": "math",
  "cover": "geometry",
  "level": "Intermedio",
  "tagline": "Tales y su recíproco · Elegir el centro correcto · Homotecia y volumen",
  "description": "En el triángulo ABC, D está en AB y E en AC. AD/AB=AE/AC=2/3. ¿Qué relación hay entre DE y BC?",
  "chapters": [
    {
      "title": "Semejanza, centros y demostración geométrica",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Tales y su recíproco",
          "icon": "layers",
          "summary": "En el triángulo ABC, D está en AB y E en AC. AD/AB=AE/AC=2/3. ¿Qué relación hay entre DE y BC?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Tales y su recíproco",
              "body": "En el triángulo ABC, D está en AB y E en AC. AD/AB=AE/AC=2/3. ¿Qué relación hay entre DE y BC?",
              "notebook": {
                "model": "El ángulo en A es común y los dos lados que lo encierran son proporcionales. Los triángulos ADE y ABC son semejantes; sus ángulos correspondientes son iguales. Por tanto DE es paralela a BC.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Tales y su recíproco",
              "kicker": "Cómo se resuelve",
              "body": "La semejanza conserva ángulos y multiplica longitudes por un factor. La congruencia requiere además factor 1."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si BC mide 12 cm, ¿cuánto mide DE?",
              "answer": 8.0,
              "explain": "Multiplica 12 por 2/3.",
              "unit": "cm",
              "wrong": [
                {
                  "v": 18.0,
                  "why": "DE es el lado del triángulo reducido."
                }
              ]
            }
          ],
          "recap": [
            "La semejanza conserva ángulos y multiplica longitudes por un factor. La congruencia requiere además factor 1."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Elegir el centro correcto",
          "icon": "layers",
          "summary": "Tres pueblos forman un triángulo. ¿Dónde construirías una fuente a igual distancia de los tres centros urbanos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Elegir el centro correcto",
              "body": "Tres pueblos forman un triángulo. ¿Dónde construirías una fuente a igual distancia de los tres centros urbanos?",
              "notebook": {
                "model": "Traza dos mediatrices de segmentos entre pueblos. Cada mediatriz impone igual distancia a dos puntos. Su intersección cumple las tres igualdades.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Elegir el centro correcto",
              "kicker": "Cómo se resuelve",
              "body": "El circuncentro equidista de los vértices. El incentro, cruce de bisectrices, equidista de los lados. Las medianas se cruzan en el baricentro y las alturas en el ortocentro."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para colocar un círculo tangente a los tres lados de un triángulo, ¿qué centro usas?",
              "choices": [
                {
                  "t": "Incentro",
                  "ok": true
                },
                {
                  "t": "Baricentro",
                  "why": "El cruce de medianas no impone distancia igual a las tres rectas."
                }
              ],
              "explain": "Los puntos de cada bisectriz equidistan de los dos lados del ángulo."
            }
          ],
          "recap": [
            "El circuncentro equidista de los vértices. El incentro, cruce de bisectrices, equidista de los lados. Las medianas se cruzan en el baricentro y las alturas en el ortocentro."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Homotecia y volumen",
          "icon": "layers",
          "summary": "Un modelo reproduce una caja multiplicando todas sus longitudes por 3. ¿Por cuánto se multiplica el volumen?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Homotecia y volumen",
              "body": "Un modelo reproduce una caja multiplicando todas sus longitudes por 3. ¿Por cuánto se multiplica el volumen?",
              "notebook": {
                "model": "Escribe las nuevas dimensiones 3a,3b,3c. Su producto es 27abc. Cada cara, en cambio, multiplica su área por 9.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Homotecia y volumen",
              "kicker": "Cómo se resuelve",
              "body": "Una homotecia de centro O y factor k lleva P a O+k(P−O). Las longitudes escalan por el valor absoluto de k."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Dos sólidos semejantes tienen volúmenes 8 y 64. ¿Cuál es la razón de sus áreas, grande sobre pequeña?",
              "choices": [
                {
                  "t": "8",
                  "why": "El ocho es la razón de los volúmenes."
                },
                {
                  "t": "4",
                  "ok": true
                }
              ],
              "explain": "La razón lineal es la raíz cúbica de 8, que vale 2. El área escala por 2²."
            }
          ],
          "recap": [
            "Una homotecia de centro O y factor k lleva P a O+k(P−O). Las longitudes escalan por el valor absoluto de k."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Probar semejanza sin fiarse del dibujo",
          "icon": "layers",
          "summary": "Dos triángulos tienen lados 3,4,5 y 6,8,11. El dibujo parece una ampliación. ¿Lo es?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Probar semejanza sin fiarse del dibujo",
              "body": "Dos triángulos tienen lados 3,4,5 y 6,8,11. El dibujo parece una ampliación. ¿Lo es?",
              "notebook": {
                "model": "Compara lados correspondientes en orden. Los dos primeros cocientes son 2, pero 11/5 no vale 2. Un solo factor no transforma los tres lados.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Probar semejanza sin fiarse del dibujo",
              "kicker": "Cómo se resuelve",
              "body": "El criterio de semejanza por tres lados exige proporcionalidad en los tres pares correspondientes."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si el último lado del segundo triángulo estuviera borrado y solo conoces 6 y 8, ¿puedes asegurar semejanza?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, basta con esos dos cocientes",
                  "why": "Necesitarías el ángulo comprendido o el tercer lado para fijar la forma."
                }
              ],
              "explain": "Con 10 como tercer lado sí funciona; con 11 no."
            }
          ],
          "recap": [
            "El criterio de semejanza por tres lados exige proporcionalidad en los tres pares correspondientes."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Construir un centro y usar una semejanza con orientación",
          "icon": "layers",
          "summary": "Construir un centro y usar una semejanza con orientación",
          "steps": [
            {
              "type": "explain",
              "title": "Construir un centro y usar una semejanza con orientación",
              "kicker": "Anticipa el primer paso",
              "body": "Para O=(1,1), P=(3,2) y factor k=−2, ¿dónde queda la imagen?",
              "notebook": {
                "model": "El desplazamiento O→P es (2,1). Multiplícalo por −2: (−4,−2). Súmalo a O: la imagen es (−3,−1). El signo cambia de semirrecta y la distancia al centro se duplica.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Un triángulo de área 7 cm² sufre esa homotecia. ¿Cuántos cm² tiene la imagen?",
              "answer": 28,
              "hint": "Cada longitud se multiplica por 2 incluso si k es negativo.",
              "explain": "La base y la altura se duplican; el área se multiplica por 4."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Quieres que una placa triangular de densidad uniforme se sostenga en equilibrio horizontal sobre un punto. ¿Qué centro construirías en un modelo ideal?",
              "notebook": {
                "model": "El baricentro. Une cada vértice con el punto medio del lado opuesto: son medianas. El cruce de dos ya lo fija. Una mediatriz buscaría equidistancia a vértices, que corresponde a otra tarea.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "La base y la altura se duplican; el área se multiplica por 4."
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
