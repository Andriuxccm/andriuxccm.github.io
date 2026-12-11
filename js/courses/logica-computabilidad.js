import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "logica-computabilidad",
  "title": "Lógica y computabilidad: lenguajes y decisiones",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "computability",
  "level": "Avanzado",
  "tagline": "Aceptar o decidir · Forma y significado · Especificar cuándo termina un buscador",
  "description": "Un procedimiento enumera pruebas formales. Si buscas una prueba concreta por su conclusión, ¿qué ocurre cuando existe en ese sistema?",
  "chapters": [
    {
      "title": "Lógica y computabilidad: lenguajes y decisiones",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Aceptar o decidir",
          "icon": "layers",
          "summary": "Un procedimiento enumera pruebas formales. Si buscas una prueba concreta por su conclusión, ¿qué ocurre cuando existe en ese sistema?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Aceptar o decidir",
              "body": "Un procedimiento enumera pruebas formales. Si buscas una prueba concreta por su conclusión, ¿qué ocurre cuando existe en ese sistema?",
              "notebook": {
                "model": "Con una enumeración efectiva exhaustiva, su prueba acaba apareciendo. Si no hay prueba, esperar no produce por sí mismo una respuesta negativa.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Aceptar o decidir",
              "kicker": "Cómo se resuelve",
              "body": "Un reconocedor termina aceptando los casos positivos. Un decisor termina con la respuesta correcta en todos los casos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si tanto un lenguaje como su complemento tienen reconocedores, ¿puedes construir un decisor?",
              "choices": [
                {
                  "t": "No, porque uno puede tardar para siempre",
                  "why": "Solo necesitas que termine el reconocedor correspondiente al caso real."
                },
                {
                  "t": "Sí, alternando pasos de ambos",
                  "ok": true
                }
              ],
              "explain": "Simula ambos en paralelo por turnos. Exactamente uno acabará aceptando."
            }
          ],
          "recap": [
            "Un reconocedor termina aceptando los casos positivos. Un decisor termina con la respuesta correcta en todos los casos."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Forma y significado",
          "icon": "layers",
          "summary": "En lógica de primer orden, ¿es «existe un elemento mayor que todos los demás» verdadero sin elegir un modelo del orden?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Forma y significado",
              "body": "En lógica de primer orden, ¿es «existe un elemento mayor que todos los demás» verdadero sin elegir un modelo del orden?",
              "notebook": {
                "model": "En un conjunto finito totalmente ordenado no vacío existe máximo. En los enteros con el orden usual no existe. La verdad de esta frase depende de la interpretación.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Forma y significado",
              "kicker": "Cómo se resuelve",
              "body": "La sintaxis fija las fórmulas bien formadas. La semántica establece cuándo una estructura satisface una fórmula."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Tener un modelo convierte automáticamente una fórmula en válida en toda estructura?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí",
                  "why": "Un solo modelo solo prueba satisfacibilidad."
                }
              ],
              "explain": "Para validez debe cumplirse en cada estructura del lenguaje."
            }
          ],
          "recap": [
            "La sintaxis fija las fórmulas bien formadas. La semántica establece cuándo una estructura satisface una fórmula."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Especificar cuándo termina un buscador",
          "icon": "layers",
          "summary": "Un procedimiento prueba n=0,1,2,… hasta encontrar un entero no negativo que satisfaga P(n). Suponiendo que evaluar cada P(n) termina, ¿qué garantía falta para que siempre devuelva un testigo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Especificar cuándo termina un buscador",
              "body": "Un procedimiento prueba n=0,1,2,… hasta encontrar un entero no negativo que satisfaga P(n). Suponiendo que evaluar cada P(n) termina, ¿qué garantía falta para que siempre devuelva un testigo?",
              "notebook": {
                "model": "Hace falta que exista algún n adecuado para cada entrada permitida. Si el menor testigo es m, el procedimiento llegará a él en m+1 pruebas. Sin testigo puede seguir indefinidamente.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Especificar cuándo termina un buscador",
              "kicker": "Cómo se resuelve",
              "body": "Una prueba de terminación debe cubrir todas las entradas del dominio especificado."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para P(n) dada por n²=2, ¿acaba este buscador con un testigo?",
              "choices": [
                {
                  "t": "Sí, al superar n=2",
                  "why": "El algoritmo descrito solo para al hallar una igualdad."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Ningún entero tiene cuadrado 2 y no se ha añadido una condición para rechazar la búsqueda."
            }
          ],
          "recap": [
            "Una prueba de terminación debe cubrir todas las entradas del dominio especificado."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Buscar con una cota certificada",
          "icon": "layers",
          "summary": "Buscar con una cota certificada",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "Para cada entrada de tamaño m quieres saber si hay un testigo entre 0 y m². Comprobar un candidato siempre termina. ¿Cómo decides sí o no?",
              "notebook": {
                "model": "Ensaya los m²+1 candidatos. Detente al primer éxito. Si todos fallan, devuelve no. La cota es parte del enunciado y garantiza terminar incluso en entradas negativas.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "Si la cota m² viene solo de experimentos anteriores, ¿puedes usarla para demostrar una respuesta negativa al problema sin cota?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, si has probado muchas entradas",
                  "why": "Un contraejemplo puede tener su primer testigo después de m²."
                }
              ],
              "explain": "La corrección del rechazo requiere demostrar que ninguna entrada positiva necesita un testigo posterior."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "Tienes un reconocedor de afirmaciones positivas y otro de negativas. ¿Por qué ejecutarlos por turnos en vez de esperar a que el primero termine?",
              "notebook": {
                "model": "Si la entrada es negativa, el primer reconocedor podría no terminar y bloquear al segundo. Alterna un paso de cada uno. En cada entrada uno de los dos acepta en tiempo finito y su identidad determina la respuesta.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "La corrección del rechazo requiere demostrar que ninguna entrada positiva necesita un testigo posterior."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
