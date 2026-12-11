import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "errores-medicion",
  "title": "Aproximación, error absoluto y relativo",
  "stage": "ESO A",
  "standalone": true,
  "subject": "math",
  "cover": "units",
  "level": "Intermedio",
  "tagline": "Comparar precisiones · Qué permite el redondeo · Decidir con datos redondeados",
  "description": "Dos mediciones se desvían 1 cm. Una longitud real es 10 cm y la otra 100 cm. ¿Son igual de precisas en proporción?",
  "chapters": [
    {
      "title": "Aproximación, error absoluto y relativo",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Comparar errores relativos",
          "icon": "layers",
          "summary": "Dos mediciones se desvían 1 cm. Una longitud real es 10 cm y la otra 100 cm. ¿Tienen el mismo error relativo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Comparar errores relativos",
              "body": "Dos mediciones se desvían 1 cm. Una longitud real es 10 cm y la otra 100 cm. ¿Tienen el mismo error relativo?",
              "notebook": {
                "model": "Divide el error entre la longitud real: 1/10=10 % y 1/100=1 %. El mismo centímetro pesa más en la pieza corta.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Comparar errores relativos",
              "kicker": "Cómo se resuelve",
              "body": "Error absoluto es la distancia entre valor aproximado y real. El error relativo divide esa distancia por el valor absoluto del real, si es distinto de cero."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Se anotan 19,8 kg para una masa de 20 kg. ¿Cuál es el error relativo?",
              "choices": [
                {
                  "t": "0,2 %",
                  "why": "0,2 kg es el error absoluto."
                },
                {
                  "t": "1 %",
                  "ok": true
                }
              ],
              "explain": "0,2/20=0,01, equivalente al 1 %."
            }
          ],
          "recap": [
            "Error absoluto es la distancia entre valor aproximado y real. El error relativo divide esa distancia por el valor absoluto del real, si es distinto de cero."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Qué permite el redondeo",
          "icon": "layers",
          "summary": "Una longitud positiva se muestra como 3,2 m redondeada a décimas. Con la regla de redondear los empates hacia arriba, ¿qué originales son posibles?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Qué permite el redondeo",
              "body": "Una longitud positiva se muestra como 3,2 m redondeada a décimas. Con la regla de redondear los empates hacia arriba, ¿qué originales son posibles?",
              "notebook": {
                "model": "El límite inferior es 3,15 y entra. El superior es 3,25 y se redondea a 3,3, por lo que queda fuera. La longitud pertenece a [3,15; 3,25).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Qué permite el redondeo",
              "kicker": "Cómo se resuelve",
              "body": "La resolución es el salto entre valores mostrados. Redondear al múltiplo más cercano deja un error absoluto a lo sumo igual a medio salto."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Una báscula redondea al kilogramo más próximo. ¿Qué cota tiene el error de redondeo?",
              "choices": [
                {
                  "t": "0,5 kg",
                  "ok": true
                },
                {
                  "t": "1 kg",
                  "why": "El cambio entre números mostrados es 1 kg, pero el umbral está a mitad."
                }
              ],
              "explain": "La mitad de una unidad es medio kilogramo."
            }
          ],
          "recap": [
            "La resolución es el salto entre valores mostrados. Redondear al múltiplo más cercano deja un error absoluto a lo sumo igual a medio salto."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Decidir con datos redondeados",
          "icon": "layers",
          "summary": "Dos piezas deben encajar si una mide menos que la otra. Ambas aparecen como 4,2 cm a décimas. ¿Puedes asegurar que son iguales?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Decidir con datos redondeados",
              "body": "Dos piezas deben encajar si una mide menos que la otra. Ambas aparecen como 4,2 cm a décimas. ¿Puedes asegurar que son iguales?",
              "notebook": {
                "model": "Dos longitudes distintas pueden redondear a 4,2. Por ejemplo, 4,16 y 4,23. La pantalla no determina el orden. Mide con resolución mayor o pide los valores originales.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Decidir con datos redondeados",
              "kicker": "Cómo se resuelve",
              "body": "El intervalo de medición representa valores compatibles con la lectura. Si dos intervalos se solapan, el orden puede quedar indeterminado."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Con la misma regla de redondeo, ¿puede una pieza indicada como 4,1 ser mayor que otra indicada como 4,3?",
              "choices": [
                {
                  "t": "Sí, siempre que los redondeos sean opuestos",
                  "why": "La imprecisión máxima combinada no salva dos décimas de separación."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "La primera está por debajo de 4,15 y la segunda alcanza al menos 4,25."
            }
          ],
          "recap": [
            "El intervalo de medición representa valores compatibles con la lectura. Si dos intervalos se solapan, el orden puede quedar indeterminado."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Exactitud, repetición y propagación del redondeo",
          "icon": "layers",
          "summary": "Exactitud, repetición y propagación del redondeo",
          "steps": [
            {
              "type": "explain",
              "title": "Exactitud, repetición y propagación del redondeo",
              "kicker": "Anticipa el primer paso",
              "body": "Una regla con sesgo da siempre 10,4 cm para una pieza que mide 10,0 cm. ¿Qué puedes concluir?",
              "notebook": {
                "model": "Las repeticiones son muy próximas entre sí: alta precisión. El error absoluto es 0,4 cm y el relativo es 0,4/10=4 %. Repetir no elimina un sesgo fijo.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "La referencia vale 80 g y la balanza marca 78,4 g. ¿Qué porcentaje de error absoluto respecto a la referencia hay?",
              "answer": 2,
              "hint": "Divide primero 1,6 g entre 80 g y después multiplica por 100.",
              "explain": "(80−78,4)/80=0,02, equivalente al 2 %."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Dos longitudes positivas redondeadas al metro más próximo son 5 m y 7 m. ¿Su suma real es necesariamente 12 m? Usa empates hacia arriba.",
              "notebook": {
                "model": "Las longitudes pertenecen a [4,5; 5,5) y [6,5; 7,5). Su suma pertenece a [11; 13). La suma indicada 12 es una estimación; por ejemplo 4,8+6,8=11,6.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "(80−78,4)/80=0,02, equivalente al 2 %."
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
