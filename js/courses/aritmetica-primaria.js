import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "aritmetica-primaria",
  "title": "Problemas de suma, resta, multiplicación y división",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "numbers",
  "level": "Básico",
  "tagline": "Resultado, cambio o inicio · Comparar e igualar · Reparto y agrupamiento",
  "description": "Regalas 3 cromos y conservas 5. ¿Cuántos tenías?",
  "chapters": [
    {
      "title": "Problemas de suma, resta, multiplicación y división",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Resultado, cambio o inicio",
          "icon": "layers",
          "summary": "Regalas 3 cromos y conservas 5. ¿Cuántos tenías?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Resultado, cambio o inicio",
              "body": "Regalas 3 cromos y conservas 5. ¿Cuántos tenías?",
              "notebook": {
                "model": "Dibuja los 5 que conservas. Vuelve a poner los 3 que diste. Tenías 8. Comprueba: 8−3=5.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Resultado, cambio o inicio",
              "kicker": "Cómo se resuelve",
              "body": "El dato desconocido puede ser el inicio, el cambio o el resultado. Una resta en la historia puede requerir una suma para recuperar el inicio."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Entran 4 niños y ahora hay 11. ¿Cuántos había?",
              "answer": 7.0,
              "explain": "Quita de 11 los cuatro recién llegados.",
              "wrong": [
                {
                  "v": 15.0,
                  "why": "11 ya incluye a los cuatro que entraron."
                }
              ]
            }
          ],
          "recap": [
            "El dato desconocido puede ser el inicio, el cambio o el resultado. Una resta en la historia puede requerir una suma para recuperar el inicio."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Comparar e igualar",
          "icon": "layers",
          "summary": "Lola tiene 12 canicas y Ana 8. ¿Cuántas más necesita Ana para igualarla?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Comparar e igualar",
              "body": "Lola tiene 12 canicas y Ana 8. ¿Cuántas más necesita Ana para igualarla?",
              "notebook": {
                "model": "Empareja ocho con ocho. Quedan cuatro sin emparejar. Añadir cuatro a la colección pequeña iguala las cantidades.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Comparar e igualar",
              "kicker": "Cómo se resuelve",
              "body": "La diferencia mide cuánto separa dos cantidades."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si Lola le pasa canicas a Ana, ¿cuántas debe pasar para quedar iguales?",
              "answer": 2.0,
              "explain": "Tras pasar dos, ambas tienen diez.",
              "wrong": [
                {
                  "v": 4.0,
                  "why": "Al pasar una, una colección baja y la otra sube."
                }
              ]
            }
          ],
          "recap": [
            "La diferencia mide cuánto separa dos cantidades."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Reparto y agrupamiento",
          "icon": "layers",
          "summary": "Hay 24 galletas. ¿Qué cambia entre repartirlas entre 6 niños y preparar bolsas de 6 galletas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reparto y agrupamiento",
              "body": "Hay 24 galletas. ¿Qué cambia entre repartirlas entre 6 niños y preparar bolsas de 6 galletas?",
              "notebook": {
                "model": "En el reparto conoces los grupos y buscas cuánto recibe cada uno. En las bolsas conoces cuántas van en cada grupo y buscas cuántos grupos caben. Ambas divisiones dan 4.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reparto y agrupamiento",
              "kicker": "Cómo se resuelve",
              "body": "Dividendo es el total, divisor es la cantidad por la que divides y cociente es el resultado."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Con 28 lápices haces estuches de 7. ¿Qué representa el 4?",
              "choices": [
                {
                  "t": "Los lápices por estuche",
                  "why": "Ya sabes cuántos lápices van en cada estuche."
                },
                {
                  "t": "El número de estuches",
                  "ok": true
                }
              ],
              "explain": "Cuatro grupos de siete completan 28."
            }
          ],
          "recap": [
            "Dividendo es el total, divisor es la cantidad por la que divides y cociente es el resultado."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Interpretar el resto",
          "icon": "layers",
          "summary": "Viajan 26 personas y cada coche lleva 4. ¿Cuántos coches hacen falta?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Interpretar el resto",
              "body": "Viajan 26 personas y cada coche lleva 4. ¿Cuántos coches hacen falta?",
              "notebook": {
                "model": "Seis coches llevan 24 y quedan dos personas. Para que viajen todas hace falta un séptimo coche.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Interpretar el resto",
              "kicker": "Cómo se resuelve",
              "body": "El resto es lo que queda tras formar todos los grupos completos. El contexto decide qué hacer con él."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Con 26 cuentas, ¿cuántos collares completos de cuatro cuentas puedes vender?",
              "answer": 6.0,
              "explain": "6·4=24 y quedan dos.",
              "wrong": [
                {
                  "v": 7.0,
                  "why": "Las dos cuentas sobrantes no forman otro collar completo."
                }
              ]
            }
          ],
          "recap": [
            "El resto es lo que queda tras formar todos los grupos completos. El contexto decide qué hacer con él."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Combinaciones y filas",
          "icon": "layers",
          "summary": "Hay tres camisetas y dos pantalones. ¿Cuántos conjuntos con una prenda de cada tipo puedes formar?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Combinaciones y filas",
              "body": "Hay tres camisetas y dos pantalones. ¿Cuántos conjuntos con una prenda de cada tipo puedes formar?",
              "notebook": {
                "model": "Para cada camiseta hay dos pantalones posibles. Organiza las parejas en tres filas de dos. Hay seis.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Combinaciones y filas",
              "kicker": "Cómo se resuelve",
              "body": "El principio del producto cuenta elecciones sucesivas cuando cada opción inicial admite el mismo número de continuaciones."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuántas parejas de un sabor y un cono hay con 4 sabores y 3 conos distintos?",
              "answer": 12.0,
              "explain": "Cada uno de los cuatro sabores admite tres conos.",
              "wrong": [
                {
                  "v": 7.0,
                  "why": "Sumar cuenta tipos de artículos sueltos."
                }
              ]
            }
          ],
          "recap": [
            "El principio del producto cuenta elecciones sucesivas cuando cada opción inicial admite el mismo número de continuaciones."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Elegir una operación sin una palabra pista",
          "icon": "layers",
          "summary": "Elegir una operación sin una palabra pista",
          "steps": [
            {
              "type": "explain",
              "title": "Elegir una operación sin una palabra pista",
              "body": "En la despensa había cajas de seis vasos. Se rompieron cuatro vasos y quedaron ocho. ¿Cuántas cajas había si todas estaban llenas?",
              "after": "Reconstruye primero los vasos de antes: 8+4=12. Solo ahora usa los seis vasos por caja: 12÷6=2. Comprueba vaciando dos cajas y quitando cuatro."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Había bolsas llenas de cinco mandarinas. Se comieron tres y quedan 17. ¿Cuántas bolsas había?",
              "answer": 4.0,
              "wrong": [
                {
                  "v": 14.0,
                  "why": "Restar otra vez no reconstruye las que se comieron."
                }
              ],
              "explain": "Antes había 17+3=20 mandarinas. Cuatro bolsas de cinco contienen veinte."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Solo sabes que quedan 17 mandarinas y que cada bolsa empezó con cinco. ¿Cuántas bolsas se abrieron?",
              "choices": [
                {
                  "t": "Siempre cuatro",
                  "why": "También podrían haber sido cinco bolsas si se retiraron ocho."
                },
                {
                  "t": "Falta saber cuántas mandarinas se retiraron",
                  "ok": true
                }
              ],
              "explain": "Cuatro bolsas menos tres y cinco bolsas menos ocho acaban con las mismas 17 mandarinas."
            }
          ],
          "recap": [
            "Reconstruye primero los vasos de antes: 8+4=12. Solo ahora usa los seis vasos por caja: 12÷6=2. Comprueba vaciando dos cajas y quitando cuatro."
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
