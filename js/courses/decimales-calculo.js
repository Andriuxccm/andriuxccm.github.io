import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "decimales-calculo",
  "title": "Operaciones decimales, redondeo y error",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "numbers",
  "level": "Básico",
  "tagline": "Sumar y restar con unidades comunes · Multiplicar y dividir por diez · Producto y cociente decimales",
  "description": "Una cuerda mide 1,8 m y otra 0,35 m. ¿Cuánto miden juntas?",
  "chapters": [
    {
      "title": "Operaciones decimales, redondeo y error",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Sumar y restar con unidades comunes",
          "icon": "layers",
          "summary": "Una cuerda mide 1,8 m y otra 0,35 m. ¿Cuánto miden juntas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Sumar y restar con unidades comunes",
              "body": "Una cuerda mide 1,8 m y otra 0,35 m. ¿Cuánto miden juntas?",
              "notebook": {
                "model": "Expresa ambas en centésimas de metro: 1,80 y 0,35. Alinea las comas y suma. Resultan 2,15 m.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Sumar y restar con unidades comunes",
              "kicker": "Cómo se resuelve",
              "body": "Las décimas se juntan con décimas y las centésimas con centésimas. Añadir ceros finales conserva el número."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuánto es 4−1,27?",
              "answer": 2.73,
              "explain": "Escribe 4,00. Cambia un entero por diez décimas y una de esas décimas por diez centésimas. Ahora tienes 3 enteros, 9 décimas y 10 centésimas. Quita 1 entero, 2 décimas y 7 centésimas: quedan 2,73. Comprueba 2,73+1,27=4.",
              "wrong": [
                {
                  "v": 3.27,
                  "why": "El resultado debe sumar 4 al juntarlo con 1,27."
                }
              ]
            }
          ],
          "recap": [
            "Las décimas se juntan con décimas y las centésimas con centésimas. Añadir ceros finales conserva el número."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Multiplicar y dividir por diez",
          "icon": "layers",
          "summary": "Una bolsa contiene 0,38 kg. ¿Cuánto pesan diez bolsas iguales?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Multiplicar y dividir por diez",
              "body": "Una bolsa contiene 0,38 kg. ¿Cuánto pesan diez bolsas iguales?",
              "notebook": {
                "model": "Cada cifra pasa a una posición de valor diez veces mayor. Diez bolsas pesan 3,8 kg. Cien bolsas pesan 38 kg.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Multiplicar y dividir por diez",
              "kicker": "Cómo se resuelve",
              "body": "Multiplicar por diez aumenta diez veces el valor de cada cifra. Dividir por diez hace el cambio inverso."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Diez botellas contienen 4,5 L en total. ¿Cuánto contiene cada una si son iguales?",
              "choices": [
                {
                  "t": "0,45 L",
                  "ok": true
                },
                {
                  "t": "45 L",
                  "why": "Al repartir en diez, cada botella contiene menos que todo el conjunto."
                }
              ],
              "explain": "4,5÷10=0,45 y 10·0,45=4,5."
            }
          ],
          "recap": [
            "Multiplicar por diez aumenta diez veces el valor de cada cifra. Dividir por diez hace el cambio inverso."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Producto y cociente decimales",
          "icon": "layers",
          "summary": "Medio kilogramo de arroz cuesta 1,20 €. ¿Cuánto cuesta 1,5 kg al mismo precio por kilo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Producto y cociente decimales",
              "body": "Medio kilogramo de arroz cuesta 1,20 €. ¿Cuánto cuesta 1,5 kg al mismo precio por kilo?",
              "notebook": {
                "model": "En 1,5 kg caben tres medios kilos. Tres veces 1,20 son 3,60 €. También puedes calcular el precio por kilo, 2,40 €, y multiplicarlo por 1,5.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Producto y cociente decimales",
              "kicker": "Cómo se resuelve",
              "body": "El cociente entre precio y cantidad da el precio unitario. Un factor menor que uno reduce un número positivo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Pagas 3,75 € por 1,5 kg. ¿Cuál es el precio por kilo?",
              "choices": [
                {
                  "t": "5,625 €/kg",
                  "why": "Para pasar de precio total a precio unitario se divide por la masa total."
                },
                {
                  "t": "2,50 €/kg",
                  "ok": true
                }
              ],
              "explain": "Piensa en diez compras idénticas. Pagarías 37,50 € por 15 kg. El precio por kilo sigue igual: son 2,50 €, porque 15·2,50=37,50. Multiplicar los dos términos del cociente por diez conserva su valor."
            }
          ],
          "recap": [
            "El cociente entre precio y cantidad da el precio unitario. Un factor menor que uno reduce un número positivo."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Redondear y estimar el error",
          "icon": "layers",
          "summary": "La cinta mide 2,47 m y te piden décimas de metro. ¿Qué valor das y cuánto difiere de la lectura?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Redondear y estimar el error",
              "body": "La cinta mide 2,47 m y te piden décimas de metro. ¿Qué valor das y cuánto difiere de la lectura?",
              "notebook": {
                "model": "Compara 2,4 y 2,5. El segundo queda más cerca de 2,47. Da 2,5 m. La diferencia es 0,03 m.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Redondear y estimar el error",
              "kicker": "Cómo se resuelve",
              "body": "En estos ejercicios, en caso de empate entre décimas positivas se elige la superior. El error absoluto es la distancia al valor de partida."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Un precio de 7,84 € redondeado al euro más próximo, ¿cuál es y qué error tiene?",
              "choices": [
                {
                  "t": "8 € y 0,16 €",
                  "ok": true
                },
                {
                  "t": "7 € y 0,84 €",
                  "why": "El entero más cercano es el que deja menor distancia."
                }
              ],
              "explain": "8−7,84=0,16."
            }
          ],
          "recap": [
            "En estos ejercicios, en caso de empate entre décimas positivas se elige la superior. El error absoluto es la distancia al valor de partida."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Conservar el cociente al quitar decimales",
          "icon": "layers",
          "summary": "Conservar el cociente al quitar decimales",
          "steps": [
            {
              "type": "explain",
              "title": "Conservar el cociente al quitar decimales",
              "body": "Una cuerda de 2,4 m se corta en tramos de 0,3 m. ¿Por qué puedes calcular 24÷3?",
              "after": "Expresa ambas medidas en decímetros: son 24 dm y 3 dm. La cuerda y cada tramo conservan su longitud. Caben ocho tramos. Multiplicar los dos números por diez conserva el cociente."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Un bidón guarda 3,6 litros. ¿Cuántas botellas de 0,45 L puedes llenar?",
              "answer": 8.0,
              "wrong": [
                {
                  "v": 80.0,
                  "why": "Has cambiado solo una de las dos cantidades de unidad."
                }
              ],
              "explain": "Pasa todo a centilitros: 360 entre 45 da ocho. Ocho botellas contienen 3,6 L."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "¿Qué operación conserva exactamente el resultado de 7,5÷0,25?",
              "choices": [
                {
                  "t": "75÷25",
                  "why": "En la segunda operación se multiplicó el primero por diez y el segundo por cien."
                },
                {
                  "t": "750÷25",
                  "ok": true
                }
              ],
              "explain": "Para que la relación se mantenga, multiplica ambos por el mismo número, aquí cien."
            }
          ],
          "recap": [
            "Expresa ambas medidas en decímetros: son 24 dm y 3 dm. La cuerda y cada tramo conservan su longitud. Caben ocho tramos. Multiplicar los dos números por diez conserva el cociente."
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
