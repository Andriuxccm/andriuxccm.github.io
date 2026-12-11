import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "trigonometria-terreno",
  "title": "Dos triángulos para medir alturas y distancias",
  "stage": "ESO B",
  "standalone": true,
  "subject": "math",
  "cover": "trig",
  "level": "Intermedio",
  "tagline": "Elegir una razón según los datos · Observar desde dos posiciones · Corregir la altura del instrumento",
  "description": "Una escalera de 5 m alcanza una ventana a 4 m sobre el suelo. Respecto al ángulo con el suelo, ¿qué dos lados conoces?",
  "chapters": [
    {
      "title": "Dos triángulos para medir alturas y distancias",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Elegir una razón según los datos",
          "icon": "layers",
          "summary": "Una escalera de 5 m alcanza una ventana a 4 m sobre el suelo. Respecto al ángulo con el suelo, ¿qué dos lados conoces?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Elegir una razón según los datos",
              "body": "Una escalera de 5 m alcanza una ventana a 4 m sobre el suelo. Respecto al ángulo con el suelo, ¿qué dos lados conoces?",
              "notebook": {
                "model": "La escalera, enfrente del ángulo recto, es hipotenusa. La altura es el cateto opuesto al ángulo del suelo. Usa sen θ=4/5 y θ=arcsen(4/5).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Elegir una razón según los datos",
              "kicker": "Cómo se resuelve",
              "body": "Los nombres opuesto y adyacente dependen del ángulo elegido. La hipotenusa se identifica por el ángulo recto."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si conoces la altura y la distancia horizontal y buscas el ángulo del suelo, ¿qué razón usas?",
              "choices": [
                {
                  "t": "Seno",
                  "why": "Para el seno necesitarías la hipotenusa."
                },
                {
                  "t": "Tangente",
                  "ok": true
                }
              ],
              "explain": "tan θ=altura/distancia horizontal."
            }
          ],
          "recap": [
            "Los nombres opuesto y adyacente dependen del ángulo elegido. La hipotenusa se identifica por el ángulo recto."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Observar desde dos posiciones",
          "icon": "layers",
          "summary": "Dos observadores sobre terreno horizontal miran la cima de una torre. El más próximo ve 45° y el más lejano, en la misma línea y a 20 m detrás, ve 30°. Si se mide desde el suelo, ¿cómo hallar la altura?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Observar desde dos posiciones",
              "body": "Dos observadores sobre terreno horizontal miran la cima de una torre. El más próximo ve 45° y el más lejano, en la misma línea y a 20 m detrás, ve 30°. Si se mide desde el suelo, ¿cómo hallar la altura?",
              "notebook": {
                "model": "Llama d a la distancia del primero al pie y h a la altura. tan 45°=h/d implica h=d. Por la otra visual, tan 30°=h/(d+20). Sustituye d=h: √3·h=h+20. Sale h=20/(√3−1) metros.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Observar desde dos posiciones",
              "kicker": "Cómo se resuelve",
              "body": "Un problema con dos triángulos necesita identificar qué longitud comparten y cómo se relacionan los otros lados."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Te dan los dos ángulos, pero no la distancia entre observadores. ¿Se puede recuperar una única altura?",
              "choices": [
                {
                  "t": "No, pueden escalarse ambas distancias y la altura",
                  "ok": true
                },
                {
                  "t": "Sí, cada ángulo determina un triángulo único",
                  "why": "Los ángulos determinan formas semejantes, no el tamaño."
                }
              ],
              "explain": "Multiplicar todas las longitudes por 2 conserva los dos ángulos."
            }
          ],
          "recap": [
            "Un problema con dos triángulos necesita identificar qué longitud comparten y cómo se relacionan los otros lados."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Corregir la altura del instrumento",
          "icon": "layers",
          "summary": "Un instrumento situado a 1,5 m sobre suelo horizontal apunta a una cima con ángulo de elevación 45°. La base está a 8 m en horizontal. ¿Qué altura obtiene?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Corregir la altura del instrumento",
              "body": "Un instrumento situado a 1,5 m sobre suelo horizontal apunta a una cima con ángulo de elevación 45°. La base está a 8 m en horizontal. ¿Qué altura obtiene?",
              "notebook": {
                "model": "La tangente proporciona la diferencia de altura entre el instrumento y la cima: 8·tan 45°=8 m. Añade 1,5 m hasta el suelo. La altura es 9,5 m.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Corregir la altura del instrumento",
              "kicker": "Cómo se resuelve",
              "body": "La línea horizontal de referencia pasa por el instrumento. El cateto vertical mide un desnivel respecto a esa línea."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si desconoces la altura del instrumento y solo tienes el ángulo y los 8 m, ¿qué sí puedes calcular?",
              "choices": [
                {
                  "t": "La altura total sobre el suelo",
                  "why": "Falta la distancia vertical entre el suelo y el origen de la visual."
                },
                {
                  "t": "El desnivel respecto al instrumento",
                  "ok": true
                }
              ],
              "explain": "Con los dos datos se determina 8·tan 45°, pero no el sumando que lleva al nivel del suelo."
            }
          ],
          "recap": [
            "La línea horizontal de referencia pasa por el instrumento. El cateto vertical mide un desnivel respecto a esa línea."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Dos observaciones con el instrumento elevado",
          "icon": "layers",
          "summary": "Dos observaciones con el instrumento elevado",
          "steps": [
            {
              "type": "explain",
              "title": "Dos observaciones con el instrumento elevado",
              "kicker": "Anticipa el primer paso",
              "body": "Desde dos marcas separadas 12 m en terreno horizontal los ángulos de elevación a la misma cima son 45° y 30°. El instrumento está a 2 m en ambas. ¿Qué representan los catetos?",
              "notebook": {
                "model": "Sea H la altura respecto del instrumento y d la distancia de la marca cercana. H=d y H=(d+12)/√3. Sale H=12/(√3−1). La altura sobre el suelo es H+2. Sumar los dos metros antes de usar la tangente cambiaría el triángulo.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Una observación a 45° desde 7 m en horizontal usa un instrumento a 1,8 m. ¿Cuántos metros mide el objeto?",
              "answer": 8.8,
              "hint": "La tangente mide el desnivel respecto a la lente.",
              "explain": "7·tan45°+1,8=8,8 m."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Si las dos marcas están a cotas diferentes y solo se conoce su distancia horizontal, ¿se puede usar el mismo H para ambos triángulos?",
              "notebook": {
                "model": "No. Cada visual empieza a una cota diferente. Hace falta el desnivel entre los instrumentos para relacionar sus dos catetos verticales.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "7·tan45°+1,8=8,8 m."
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
