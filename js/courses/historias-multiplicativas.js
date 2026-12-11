import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "historias-multiplicativas",
  "title": "Problemas de multiplicación, división y restos",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "numbers",
  "level": "Básico",
  "tagline": "Distinguir veces y unidades · Repartir el sobrante según el objeto · Elegir la unidad en una comparación de precios",
  "description": "Una planta mide 7 cm y otra mide el triple. ¿Cuánto mide la segunda?",
  "chapters": [
    {
      "title": "Problemas de multiplicación, división y restos",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Distinguir veces y unidades",
          "icon": "layers",
          "summary": "Una planta mide 7 cm y otra mide el triple. ¿Cuánto mide la segunda?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Distinguir veces y unidades",
              "body": "Una planta mide 7 cm y otra mide el triple. ¿Cuánto mide la segunda?",
              "notebook": {
                "model": "El triple son tres grupos iguales de 7 cm. Calcula 7+7+7=21. «Tres centímetros más» habría dado 10 cm.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Distinguir veces y unidades",
              "kicker": "Cómo se resuelve",
              "body": "Un factor de comparación dice cuántas veces cabe una cantidad en otra. No tiene unidad; el resultado conserva la unidad de la longitud."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Un árbol de 24 m mide cuatro veces lo que mide un poste. ¿Cuánto mide el poste?",
              "answer": 6.0,
              "explain": "24÷4=6. Cuatro veces seis son veinticuatro.",
              "unit": "m",
              "wrong": [
                {
                  "v": 20.0,
                  "why": "Restar cuatro metros interpreta como diferencia lo que es un factor."
                }
              ]
            }
          ],
          "recap": [
            "Un factor de comparación dice cuántas veces cabe una cantidad en otra. No tiene unidad; el resultado conserva la unidad de la longitud."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Repartir el sobrante según el objeto",
          "icon": "layers",
          "summary": "Se reparten por igual 11 barras de pan entre cuatro personas. Se permite cortar el pan. ¿Cuánto recibe cada una?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Repartir el sobrante según el objeto",
              "body": "Se reparten por igual 11 barras de pan entre cuatro personas. Se permite cortar el pan. ¿Cuánto recibe cada una?",
              "notebook": {
                "model": "Entrega dos barras a cada persona. Quedan tres. Parte cada una de las tres en cuatro trozos iguales y da un trozo de cada barra a cada persona. A cada una le corresponden dos barras y tres cuartos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Repartir el sobrante según el objeto",
              "kicker": "Cómo se resuelve",
              "body": "Si el objeto se puede partir, el resto del reparto puede expresarse como fracción del divisor."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si se trata de 11 lápices que deben mantenerse enteros, ¿qué reparto igualitario puedes hacer entre cuatro?",
              "choices": [
                {
                  "t": "Dos a cada uno y tres sobrantes",
                  "ok": true
                },
                {
                  "t": "Dos y tres cuartos a cada uno",
                  "why": "Un lápiz debe seguir entero en este encargo."
                }
              ],
              "explain": "Cuatro grupos de dos utilizan ocho. Conserva los tres sobrantes."
            }
          ],
          "recap": [
            "Si el objeto se puede partir, el resto del reparto puede expresarse como fracción del divisor."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Elegir la unidad en una comparación de precios",
          "icon": "layers",
          "summary": "Pagas 12 € por 3 cuadernos iguales. ¿Qué cálculo permite saber cuánto costarán 5 al mismo precio unitario?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Elegir la unidad en una comparación de precios",
              "body": "Pagas 12 € por 3 cuadernos iguales. ¿Qué cálculo permite saber cuánto costarán 5 al mismo precio unitario?",
              "notebook": {
                "model": "Divide primero 12 entre 3. Un cuaderno cuesta 4 €. Multiplica ese precio por 5 y obtienes 20 €. Comprueba que cinco deben costar más que tres.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Elegir la unidad en una comparación de precios",
              "kicker": "Cómo se resuelve",
              "body": "El paso por la unidad encuentra el valor de uno antes de calcular otro grupo. Supone que el precio por unidad permanece fijo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Pagas 15 € por dos juguetes de precios distintos. ¿Cuánto costarán cinco del primero?",
              "choices": [
                {
                  "t": "37,50 €",
                  "why": "Dividir 15 entre dos obtiene el precio medio, que puede diferir del precio del primero."
                },
                {
                  "t": "Falta saber el precio del primero",
                  "ok": true
                }
              ],
              "explain": "Precios de 5 y 10 o de 7 y 8 cumplen el total y dan costes distintos para cinco unidades."
            }
          ],
          "recap": [
            "El paso por la unidad encuentra el valor de uno antes de calcular otro grupo. Supone que el precio por unidad permanece fijo."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Reconstruir una distribución rectangular",
          "icon": "layers",
          "summary": "Con 42 plantas completas una parcela rectangular de siete filas iguales sin huecos. ¿Cuántas plantas hay en cada fila?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reconstruir una distribución rectangular",
              "body": "Con 42 plantas completas una parcela rectangular de siete filas iguales sin huecos. ¿Cuántas plantas hay en cada fila?",
              "notebook": {
                "model": "Divide el total por el número de filas: 42÷7=6. Recorre mentalmente las siete filas de seis para comprobar el total.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reconstruir una distribución rectangular",
              "kicker": "Cómo se resuelve",
              "body": "Un mismo total rectangular admite distintas disposiciones. Conocer una dimensión permite deducir la otra si todas las filas son iguales."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Una persona cuenta 42 plantas y sabe que forman un rectángulo, pero desconoce el número de filas. ¿Puede saber las columnas?",
              "choices": [
                {
                  "t": "No, por ejemplo 6 o 14 son posibles",
                  "ok": true
                },
                {
                  "t": "Sí, siempre 6",
                  "why": "El total por sí solo no fija una de las dimensiones."
                }
              ],
              "explain": "7·6 y 3·14 cuentan las mismas 42 plantas con columnas distintas."
            }
          ],
          "recap": [
            "Un mismo total rectangular admite distintas disposiciones. Conocer una dimensión permite deducir la otra si todas las filas son iguales."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Cuando el resto cambia la decisión",
          "icon": "layers",
          "summary": "Cuando el resto cambia la decisión",
          "steps": [
            {
              "type": "explain",
              "title": "Cuando el resto cambia la decisión",
              "body": "Un viaje de ida necesita transportar 35 personas. Hay furgonetas de ocho plazas para pasajeros. ¿Bastan cuatro?",
              "after": "Cuatro llevan 32 personas. Todavía quedan tres, que necesitan una quinta furgoneta. El resto obliga a añadir un vehículo."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Con 35 flores preparas ramos completos de ocho flores. ¿Cuántos ramos completos vendes?",
              "answer": 4.0,
              "wrong": [
                {
                  "v": 5.0,
                  "why": "Las tres flores sobrantes no forman un ramo de ocho."
                }
              ],
              "explain": "Cuatro ramos usan 32 flores; el resto se guarda."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Solo te dicen «hay 35 unidades y grupos de ocho». ¿Puedes decidir si se debe contestar cuatro o cinco grupos?",
              "choices": [
                {
                  "t": "Siempre se añade un grupo",
                  "why": "En el caso de flores no se puede vender el ramo incompleto como completo."
                },
                {
                  "t": "Falta saber qué significa grupo y qué pide la historia",
                  "ok": true
                }
              ],
              "explain": "Transportar todas las personas y vender solo ramos completos dan respuestas distintas al mismo cálculo."
            }
          ],
          "recap": [
            "Cuatro llevan 32 personas. Todavía quedan tres, que necesitan una quinta furgoneta. El resto obliga a añadir un vehículo."
          ]
        }
      ]
    }
  ]
};
for (const lesson of course.chapters[0].lessons) {
  const widget = escuelaFiguras[course.id]?.[lesson.id];
  if (widget) lesson.steps[0].widget = widget;
}
export default course;
