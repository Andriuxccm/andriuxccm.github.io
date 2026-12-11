import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "muestreo-azar",
  "title": "Elegir un diseño de muestreo y distinguir independencia",
  "stage": "ESO A",
  "standalone": true,
  "subject": "math",
  "cover": "probability",
  "level": "Intermedio",
  "tagline": "Elegir una muestra · Con o sin reemplazo · Cruzar condiciones en una tabla",
  "description": "Una escuela quiere conocer la opinión de todo el alumnado y entrevista solo a quienes salen de la biblioteca. ¿Qué grupo queda infrarrepresentado?",
  "chapters": [
    {
      "title": "Elegir un diseño de muestreo y distinguir independencia",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Elegir una muestra",
          "icon": "layers",
          "summary": "Una escuela quiere conocer la opinión de todo el alumnado y entrevista solo a quienes salen de la biblioteca. ¿Qué grupo queda infrarrepresentado?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Elegir una muestra",
              "body": "Una escuela quiere conocer la opinión de todo el alumnado y entrevista solo a quienes salen de la biblioteca. ¿Qué grupo queda infrarrepresentado?",
              "notebook": {
                "model": "Los estudiantes que no frecuentan la biblioteca tienen menor opción de ser elegidos. Obtén una lista completa y sortea estudiantes de cada curso en proporción a su tamaño.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Elegir una muestra",
              "kicker": "Cómo se resuelve",
              "body": "La población es el grupo sobre el que se quiere concluir. Un muestreo estratificado divide la población en grupos y selecciona personas dentro de cada uno."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Duplicar el número de entrevistas a la salida de la biblioteca, ¿garantiza eliminar el sesgo?",
              "choices": [
                {
                  "t": "Sí, una muestra grande siempre es representativa",
                  "why": "El procedimiento sigue seleccionando el mismo tipo de estudiante."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "El tamaño afecta a la variabilidad, pero no corrige por sí mismo la selección."
            }
          ],
          "recap": [
            "La población es el grupo sobre el que se quiere concluir. Un muestreo estratificado divide la población en grupos y selecciona personas dentro de cada uno."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Con o sin reemplazo",
          "icon": "layers",
          "summary": "Una bolsa contiene 3 bolas rojas y 2 azules. Sacas dos sin devolver. Si la primera fue roja, ¿cómo cambia la probabilidad de otra roja?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Con o sin reemplazo",
              "body": "Una bolsa contiene 3 bolas rojas y 2 azules. Sacas dos sin devolver. Si la primera fue roja, ¿cómo cambia la probabilidad de otra roja?",
              "notebook": {
                "model": "Al principio es 3/5. Quedan dos rojas y dos azules, así que pasa a 2/4. Para dos rojas seguidas multiplica 3/5 por 2/4 y obtienes 3/10.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Con o sin reemplazo",
              "kicker": "Cómo se resuelve",
              "body": "La probabilidad condicionada incorpora información previa. Dos sucesos son independientes cuando saber que ocurrió uno no cambia la probabilidad del otro, si la condición tiene probabilidad positiva."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Qué probabilidad hay de dos rojas si devuelves y mezclas la primera antes de repetir?",
              "answer": 0.36,
              "explain": "Al restablecer la bolsa, cada extracción tiene probabilidad 3/5 y ambas son independientes.",
              "wrong": [
                {
                  "v": 0.3,
                  "why": "3/10 corresponde a extraer sin reposición."
                }
              ]
            }
          ],
          "recap": [
            "La probabilidad condicionada incorpora información previa. Dos sucesos son independientes cuando saber que ocurrió uno no cambia la probabilidad del otro, si la condición tiene probabilidad positiva."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Cruzar condiciones en una tabla",
          "icon": "layers",
          "summary": "De 40 personas, 16 usan tren, 10 usan bici y 4 usan ambos. ¿Cuántas usan al menos uno?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cruzar condiciones en una tabla",
              "body": "De 40 personas, 16 usan tren, 10 usan bici y 4 usan ambos. ¿Cuántas usan al menos uno?",
              "notebook": {
                "model": "Suma 16+10 y resta las 4 personas contadas dos veces. Son 22 personas. Las 18 restantes no usan ninguno.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cruzar condiciones en una tabla",
              "kicker": "Cómo se resuelve",
              "body": "La unión cuenta los que cumplen una condición, la otra o ambas. La intersección se cuenta una sola vez."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Sin saber cuántas usan ambos, ¿quedaría fijado el número que usa al menos uno?",
              "choices": [
                {
                  "t": "Sí, siempre 26",
                  "why": "Con solapamiento, sumar duplica a algunas personas."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Si nadie usa ambos serían 26. Con cuatro en ambos son 22."
            }
          ],
          "recap": [
            "La unión cuenta los que cumplen una condición, la otra o ambas. La intersección se cuenta una sola vez."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Separar selección de alumnado y selección de objetos",
          "icon": "layers",
          "summary": "Separar selección de alumnado y selección de objetos",
          "steps": [
            {
              "type": "explain",
              "title": "Separar selección de alumnado y selección de objetos",
              "kicker": "Anticipa el primer paso",
              "body": "Un centro tiene 90 alumnos de un curso y 30 de otro. Se desea una muestra estratificada proporcional de tamaño 16. ¿Cuántos elegirías al azar en cada curso?",
              "notebook": {
                "model": "El total es 120. Los pesos son 3/4 y 1/4. Multiplica por 16: sortea 12 del primero y 4 del segundo en sus listas completas.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Si se seleccionan dos nombres consecutivos sin devolución de una lista con 4 de un grupo y 6 de otro, ¿qué probabilidad hay de que ambos sean del primer grupo?",
              "answer": 0.13333333333333333,
              "hint": "Tras el primer éxito quedan tres de ese grupo entre nueve nombres.",
              "explain": "(4/10)(3/9)=12/90=2/15."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "¿Seleccionar a las cuatro primeras personas que contesten en cada grupo mantiene la aleatoriedad de la selección estratificada?",
              "notebook": {
                "model": "No. La estratificación separa los grupos, pero dentro de cada uno la rapidez de respuesta puede introducir sesgo. Sortea en cada lista y documenta la no respuesta.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "(4/10)(3/9)=12/90=2/15."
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
