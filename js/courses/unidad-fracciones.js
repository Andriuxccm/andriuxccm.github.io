import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "unidad-fracciones",
  "title": "Fracciones: reconstruir la unidad y operar",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "ratios",
  "level": "Básico",
  "tagline": "Reconstruir el entero · Sumar con unidad común · Dividir como medida",
  "description": "Doce piezas son tres quintos de una caja. ¿Cuántas piezas contiene la caja llena?",
  "chapters": [
    {
      "title": "Fracciones: reconstruir la unidad y operar",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Reconstruir el entero",
          "icon": "layers",
          "summary": "Doce piezas son tres quintos de una caja. ¿Cuántas piezas contiene la caja llena?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reconstruir el entero",
              "body": "Doce piezas son tres quintos de una caja. ¿Cuántas piezas contiene la caja llena?",
              "notebook": {
                "model": "Reparte doce en los tres quintos conocidos. Cada quinto contiene cuatro. La caja entera tiene cinco grupos de cuatro: veinte piezas.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reconstruir el entero",
              "kicker": "Cómo se resuelve",
              "body": "La unidad es el entero de referencia. El denominador indica en cuántas partes iguales se divide."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Ocho litros son dos tercios de un depósito. ¿Cuánto cabe lleno?",
              "answer": 12.0,
              "explain": "Un tercio son cuatro litros. Tres tercios son doce.",
              "unit": "litros",
              "wrong": [
                {
                  "v": 24.0,
                  "why": "Ocho litros ocupan dos tercios, no un solo tercio."
                }
              ]
            }
          ],
          "recap": [
            "La unidad es el entero de referencia. El denominador indica en cuántas partes iguales se divide."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Sumar con unidad común",
          "icon": "layers",
          "summary": "¿Cuánto suman un medio y un tercio de la misma barra?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Sumar con unidad común",
              "body": "¿Cuánto suman un medio y un tercio de la misma barra?",
              "notebook": {
                "model": "Parte la barra en sextos. Un medio ocupa tres sextos y un tercio ocupa dos. Juntos son cinco sextos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Sumar con unidad común",
              "kicker": "Cómo se resuelve",
              "body": "Un denominador común expresa las porciones en unidades del mismo tamaño."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuánto es 3/4−1/6?",
              "answer": 0.5833333333333334,
              "explain": "3/4=9/12 y 1/6=2/12. La diferencia es 7/12.",
              "wrong": [
                {
                  "v": 1.0,
                  "why": "No restes por separado los numeradores y los denominadores."
                }
              ]
            }
          ],
          "recap": [
            "Un denominador común expresa las porciones en unidades del mismo tamaño."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Dividir como medida",
          "icon": "layers",
          "summary": "¿Cuántos vasos de un cuarto de litro llenas con un litro y medio?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Dividir como medida",
              "body": "¿Cuántos vasos de un cuarto de litro llenas con un litro y medio?",
              "notebook": {
                "model": "En un litro caben cuatro vasos. En medio litro caben otros dos. En total llenas seis.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Dividir como medida",
              "kicker": "Cómo se resuelve",
              "body": "Dividir por una fracción puede contar cuántas porciones de ese tamaño caben en una cantidad."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuántas porciones de 2/3 de metro salen de 4 metros?",
              "answer": 6.0,
              "explain": "Cuatro metros son doce tercios. Agrupa de dos en dos.",
              "wrong": [
                {
                  "v": 2.6666666666666665,
                  "why": "Multiplicar da una fracción de la tela y aquí buscas cuántas veces cabe una longitud."
                }
              ]
            }
          ],
          "recap": [
            "Dividir por una fracción puede contar cuántas porciones de ese tamaño caben en una cantidad."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Resolver un reparto con la unidad desconocida",
          "icon": "layers",
          "summary": "Resolver un reparto con la unidad desconocida",
          "steps": [
            {
              "type": "explain",
              "title": "Resolver un reparto con la unidad desconocida",
              "body": "Una cinta roja ocupa tres octavos de un rollo y mide 9 m. ¿Cómo encuentras cinco octavos?",
              "after": "Reparte los 9 m entre los tres octavos conocidos. Un octavo son 3 m. Cinco octavos miden 5·3=15 m. Comprueba que el rollo mediría 24 m."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Dos quintos de un depósito contienen 14 litros. ¿Cuántos litros quedan por añadir para llenarlo?",
              "answer": 21.0,
              "wrong": [
                {
                  "v": 35.0,
                  "why": "35 es la capacidad completa, pero parte ya está llena."
                }
              ],
              "explain": "Cada quinto son 7 litros. Faltan tres quintos, o sea 21 litros."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Una persona bebe un tercio de su jarra y otra un medio de la suya. ¿Quién bebe más litros?",
              "choices": [
                {
                  "t": "Siempre quien bebe un medio",
                  "why": "Un medio de una jarra pequeña puede ser menor que un tercio de otra grande."
                },
                {
                  "t": "Hace falta conocer las capacidades",
                  "ok": true
                }
              ],
              "explain": "Con jarras iguales gana el medio. Con jarras de 6 L y 2 L, un tercio de 6 L supera a la mitad de 2 L."
            }
          ],
          "recap": [
            "Reparte los 9 m entre los tres octavos conocidos. Un octavo son 3 m. Cinco octavos miden 5·3=15 m. Comprueba que el rollo mediría 24 m."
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
