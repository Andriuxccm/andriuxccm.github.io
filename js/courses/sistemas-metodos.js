import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "sistemas-metodos",
  "title": "Sistemas: elegir entre sustitución, igualación y reducción",
  "stage": "ESO",
  "standalone": true,
  "subject": "math",
  "cover": "balance",
  "level": "Intermedio",
  "tagline": "Sustituir una relación · Igualar dos fórmulas · Eliminar una incógnita",
  "description": "Dos entradas cuestan 18 € en total. Una cuesta 4 € más que la otra. ¿Cuánto vale la barata?",
  "chapters": [
    {
      "title": "Sistemas: elegir entre sustitución, igualación y reducción",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Sustituir una relación",
          "icon": "layers",
          "summary": "Dos entradas cuestan 18 € en total. Una cuesta 4 € más que la otra. ¿Cuánto vale la barata?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Sustituir una relación",
              "body": "Dos entradas cuestan 18 € en total. Una cuesta 4 € más que la otra. ¿Cuánto vale la barata?",
              "notebook": {
                "model": "Llama x al precio menor. El mayor es x+4. Sustituye en la suma: x+(x+4)=18; 2x=14 y x=7.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Sustituir una relación",
              "kicker": "Cómo se resuelve",
              "body": "Sustituir consiste en reemplazar una incógnita por una expresión de igual valor. La solución debe satisfacer las dos ecuaciones."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si la suma es 30 y la diferencia es 6, ¿cuánto vale la entrada cara?",
              "answer": 18.0,
              "explain": "La pequeña cuesta (30−6)/2=12 y la grande cuesta 18.",
              "unit": "€",
              "wrong": [
                {
                  "v": 12.0,
                  "why": "12 € es la entrada barata."
                }
              ]
            }
          ],
          "recap": [
            "Sustituir consiste en reemplazar una incógnita por una expresión de igual valor. La solución debe satisfacer las dos ecuaciones."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Igualar dos fórmulas",
          "icon": "layers",
          "summary": "Una tarifa cuesta 4+2x y otra 10+x. ¿Para qué consumo cuestan lo mismo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Igualar dos fórmulas",
              "body": "Una tarifa cuesta 4+2x y otra 10+x. ¿Para qué consumo cuestan lo mismo?",
              "notebook": {
                "model": "Llama y al coste de ambas. Iguala las dos expresiones: 4+2x=10+x, de donde x=6. Entonces y=16.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Igualar dos fórmulas",
              "kicker": "Cómo se resuelve",
              "body": "En igualación se despeja la misma incógnita en las dos relaciones y se igualan los resultados."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Las rectas y=3x−2 e y=x+4 se cruzan en…",
              "choices": [
                {
                  "t": "(3,7)",
                  "ok": true
                },
                {
                  "t": "(7,3)",
                  "why": "Al igualar se obtiene la abscisa. Sustituye para recuperar la ordenada."
                }
              ],
              "explain": "3x−2=x+4 da x=3 y luego y=7."
            }
          ],
          "recap": [
            "En igualación se despeja la misma incógnita en las dos relaciones y se igualan los resultados."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Eliminar una incógnita",
          "icon": "layers",
          "summary": "En 2x+3y=13 y 3x−3y=12, ¿qué operación simplifica más el sistema?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Eliminar una incógnita",
              "body": "En 2x+3y=13 y 3x−3y=12, ¿qué operación simplifica más el sistema?",
              "notebook": {
                "model": "Suma las filas. Los términos en y se anulan. Resulta 5x=25 y x=5. Sustituye: 10+3y=13 y y=1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Eliminar una incógnita",
              "kicker": "Cómo se resuelve",
              "body": "Reducción combina ecuaciones para anular una incógnita. Puedes multiplicar una fila entera por un número distinto de cero."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si 2x+y=7 y x+y=4, ¿qué valor tiene x?",
              "answer": 3.0,
              "explain": "Al restar la segunda fila a la primera queda x=3.",
              "wrong": [
                {
                  "v": 11.0,
                  "why": "Sumar los miembros derechos no elimina la y."
                }
              ]
            }
          ],
          "recap": [
            "Reducción combina ecuaciones para anular una incógnita. Puedes multiplicar una fila entera por un número distinto de cero."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Determinar si los datos bastan",
          "icon": "layers",
          "summary": "Dos abonos de adulto y uno infantil cuestan 25 €. Cuatro de adulto y dos infantiles cuestan 50 €. ¿Puedes conocer ambos precios?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Determinar si los datos bastan",
              "body": "Dos abonos de adulto y uno infantil cuestan 25 €. Cuatro de adulto y dos infantiles cuestan 50 €. ¿Puedes conocer ambos precios?",
              "notebook": {
                "model": "La segunda compra duplica la primera. Si el adulto cuesta 10 €, el infantil cuesta 5 €. Si cuesta 9 €, el infantil cuesta 7 €. Ambas parejas satisfacen todo.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Determinar si los datos bastan",
              "kicker": "Cómo se resuelve",
              "body": "Las ecuaciones dependientes pueden describir la misma recta. Dos enunciados numéricos no garantizan dos condiciones independientes."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si las mismas compras costaran 25 € y 51 €, ¿cuántas parejas de precios habría?",
              "choices": [
                {
                  "t": "Ninguna",
                  "ok": true
                },
                {
                  "t": "Una",
                  "why": "Duplicar cantidades con precios fijos debe duplicar el coste."
                }
              ],
              "explain": "La primera fija forzosamente la segunda compra en 50 €."
            }
          ],
          "recap": [
            "Las ecuaciones dependientes pueden describir la misma recta. Dos enunciados numéricos no garantizan dos condiciones independientes."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Fabricar coeficientes opuestos y decidir el método",
          "icon": "layers",
          "summary": "Fabricar coeficientes opuestos y decidir el método",
          "steps": [
            {
              "type": "explain",
              "title": "Fabricar coeficientes opuestos y decidir el método",
              "kicker": "Anticipa el primer paso",
              "body": "Resuelve 2x+3y=11 y 3x+2y=9 sin despejar ninguna fracción.",
              "notebook": {
                "model": "Multiplica toda la primera fila por 3 y la segunda por −2. Obtienes 6x+9y=33 y −6x−4y=−18. Suma: 5y=15, luego y=3. Sustituye: 2x+9=11 da x=1.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "En 3x+2y=16 y 2x−3y=−11, ¿cuánto vale y?",
              "answer": 5,
              "hint": "Multiplica la primera por 2 y la segunda por −3 para eliminar x.",
              "explain": "6x+4y=32 y −6x+9y=33. Suma: 13y=65. Con y=5 sale x=2."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Un informe entrega x+y=8 y 3x+3y=24 para dos precios. ¿Qué información adicional permitiría fijar ambos? Da un ejemplo.",
              "notebook": {
                "model": "La segunda fila repite la primera. Una relación independiente, como x−y=2, permite sumar a x+y=8 y da x=5, y=3. Una tercera copia del total no añade información.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "6x+4y=32 y −6x+9y=33. Suma: 13y=65. Con y=5 sale x=2."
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
