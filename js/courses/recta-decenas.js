import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "recta-decenas",
  "title": "De la recta numérica a las primeras igualdades",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "numbers",
  "level": "Básico",
  "tagline": "Leer, escribir y ordenar naturales · Agrupar por decenas · Completar diez para sumar",
  "description": "En la recta, veinte está a la izquierda de veintitrés. ¿Qué cifras escribirías en las dos marcas intermedias?",
  "chapters": [
    {
      "title": "De la recta numérica a las primeras igualdades",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Leer, escribir y ordenar naturales",
          "icon": "layers",
          "summary": "En la recta, veinte está a la izquierda de veintitrés. ¿Qué números escribirías en las dos marcas intermedias?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Leer, escribir y ordenar naturales",
              "body": "En la recta, veinte está a la izquierda de veintitrés. ¿Qué números escribirías en las dos marcas intermedias?",
              "notebook": {
                "model": "Avanza de uno en uno: 20, 21, 22, 23. Escribe 21 y 22. Al caminar hacia la derecha con marcas de una unidad crece el número.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Leer, escribir y ordenar naturales",
              "kicker": "Cómo se resuelve",
              "body": "Una recta numérica ordena los números mediante marcas igualmente espaciadas para pasos iguales."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué número está entre 39 y 41?",
              "choices": [
                {
                  "t": "30",
                  "why": "Desde 39 avanza una unidad, sin saltar nueve lugares."
                },
                {
                  "t": "40",
                  "ok": true
                }
              ],
              "explain": "Al pasar de 39 a 40 completas una nueva decena."
            }
          ],
          "recap": [
            "Una recta numérica ordena los números mediante marcas igualmente espaciadas para pasos iguales."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Agrupar por decenas",
          "icon": "layers",
          "summary": "Hay 17 palitos. Si atas un paquete de diez, ¿cómo lees lo que queda?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Agrupar por decenas",
              "body": "Hay 17 palitos. Si atas un paquete de diez, ¿cómo lees lo que queda?",
              "notebook": {
                "model": "Aparta diez para la decena. Quedan siete unidades. Un paquete y siete sueltos forman diecisiete: 17.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Agrupar por decenas",
              "kicker": "Cómo se resuelve",
              "body": "Una decena equivale a diez unidades. Diez decenas forman una centena."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuántas unidades forman 3 decenas y 4 unidades?",
              "answer": 34.0,
              "explain": "Cuenta 10, 20, 30 y añade 4.",
              "wrong": [
                {
                  "v": 7.0,
                  "why": "Una decena pesa diez unidades en el recuento."
                }
              ]
            }
          ],
          "recap": [
            "Una decena equivale a diez unidades. Diez decenas forman una centena."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Completar diez para sumar",
          "icon": "layers",
          "summary": "Tienes ocho fichas y llegan cinco. ¿Cómo aprovecharías una bandeja de diez huecos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Completar diez para sumar",
              "body": "Tienes ocho fichas y llegan cinco. ¿Cómo aprovecharías una bandeja de diez huecos?",
              "notebook": {
                "model": "Pon dos de las cinco con las ocho. La bandeja se llena y sobran tres de las nuevas. Diez más tres son trece.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Completar diez para sumar",
              "kicker": "Cómo se resuelve",
              "body": "Los sumandos son las cantidades que juntas. Puedes descomponer uno sin cambiar el total."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para calcular 9+6 pasando por diez, ¿cómo separas las seis?",
              "choices": [
                {
                  "t": "2 y 4",
                  "why": "Con nueve hace falta una para llegar exactamente a diez."
                },
                {
                  "t": "1 y 5",
                  "ok": true
                }
              ],
              "explain": "9+1=10 y 10+5=15."
            }
          ],
          "recap": [
            "Los sumandos son las cantidades que juntas. Puedes descomponer uno sin cambiar el total."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Entender el signo igual",
          "icon": "layers",
          "summary": "¿Qué número falta en 8+4=□+5?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Entender el signo igual",
              "body": "¿Qué número falta en 8+4=□+5?",
              "notebook": {
                "model": "El primer lado vale 12. Busca cuánto tienes que sumar a 5 para obtener 12: siete. Comprueba 7+5=12.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Entender el signo igual",
              "kicker": "Cómo se resuelve",
              "body": "El signo igual dice que los dos lados tienen el mismo valor. El hueco puede estar en cualquiera de ellos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En □−3=9, ¿qué pones en el hueco?",
              "choices": [
                {
                  "t": "12",
                  "ok": true
                },
                {
                  "t": "6",
                  "why": "Si empiezas con 6 y quitas 3 quedan 3."
                }
              ],
              "explain": "Reconstruye el inicio: 9+3=12."
            }
          ],
          "recap": [
            "El signo igual dice que los dos lados tienen el mismo valor. El hueco puede estar en cualquiera de ellos."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Cambiar la pregunta de una historia",
          "icon": "layers",
          "summary": "En una parada había siete personas y ahora hay once. Solo han llegado personas. ¿Cuántas han llegado?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cambiar la pregunta de una historia",
              "body": "En una parada había siete personas y ahora hay once. Solo han llegado personas. ¿Cuántas han llegado?",
              "notebook": {
                "model": "Representa siete marcas. Dibuja las que faltan hasta once y cuenta las nuevas. Son cuatro: 7+4=11.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cambiar la pregunta de una historia",
              "kicker": "Cómo se resuelve",
              "body": "El cambio es la diferencia entre la cantidad final y la inicial cuando solo se añaden o solo se quitan elementos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En una caja había diez fichas. Se sacan algunas y quedan seis. ¿Qué pregunta responde 10−6?",
              "choices": [
                {
                  "t": "Cuántas había al principio",
                  "why": "El número inicial ya se conoce."
                },
                {
                  "t": "Cuántas se sacaron",
                  "ok": true
                }
              ],
              "explain": "Se retiraron 4, pues 10−4=6."
            }
          ],
          "recap": [
            "El cambio es la diferencia entre la cantidad final y la inicial cuando solo se añaden o solo se quitan elementos."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Leer los huecos sin confundir cifras y números",
          "icon": "layers",
          "summary": "Leer los huecos sin confundir cifras y números",
          "steps": [
            {
              "type": "explain",
              "title": "Leer los huecos sin confundir cifras y números",
              "body": "Una recta tiene las marcas 27, una vacía, otra vacía y 30. ¿Qué escribirías?",
              "after": "Cada paso suma uno. Di 27, 28, 29, 30 y escribe 28 y 29. El número 28 se escribe con dos cifras: 2 y 8."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Al avanzar tres pasos de una unidad llegas a 52. ¿De qué número saliste?",
              "answer": 49.0,
              "wrong": [
                {
                  "v": 55.0,
                  "why": "Conoces la llegada. Para recuperar la salida, retrocede."
                }
              ],
              "explain": "Cuenta hacia atrás desde 52: 51, 50, 49. Comprueba pasando de 49 a 52."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "En otra recta ves marcas consecutivas en 20, un hueco y 24. Los pasos son iguales. ¿Qué marca falta?",
              "choices": [
                {
                  "t": "21",
                  "why": "Dos pasos iguales cubren cuatro unidades. Cada paso vale dos."
                },
                {
                  "t": "22",
                  "ok": true
                }
              ],
              "explain": "20+2=22 y 22+2=24. Comprueba la escala antes de contar."
            }
          ],
          "recap": [
            "Cada paso suma uno. Di 27, 28, 29, 30 y escribe 28 y 29. El número 28 se escribe con dos cifras: 2 y 8."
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
