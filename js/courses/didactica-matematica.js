import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "didactica-matematica",
  "title": "Didáctica: interpretar errores y diseñar tareas",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "logic",
  "level": "Avanzado",
  "tagline": "Un error con dos explicaciones · Retirar la ayuda · Leer la producción de un alumno",
  "description": "Una alumna dice que 1/8 es mayor que 1/4. ¿Qué le pedirías para conocer su razonamiento?",
  "chapters": [
    {
      "title": "Didáctica: interpretar errores y diseñar tareas",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Un error con dos explicaciones",
          "icon": "layers",
          "summary": "Una alumna dice que 1/8 es mayor que 1/4. ¿Qué le pedirías para conocer su razonamiento?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Un error con dos explicaciones",
              "body": "Una alumna dice que 1/8 es mayor que 1/4. ¿Qué le pedirías para conocer su razonamiento?",
              "notebook": {
                "model": "Pídele que dibuje ambas fracciones usando dos tiras iguales y explique qué representa el 8. Puedes distinguir si compara como números naturales o si ha usado unidades distintas.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Un error con dos explicaciones",
              "kicker": "Cómo se resuelve",
              "body": "Una pregunta diagnóstica permite separar hipótesis sobre el razonamiento del alumno."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué tarea distingue mejor un problema con la unidad de uno con la comparación de denominadores?",
              "choices": [
                {
                  "t": "Repetir veinte veces 1/8 frente a 1/4",
                  "why": "Repetir el mismo par aporta poca información nueva sobre la unidad elegida."
                },
                {
                  "t": "Comparar primero porciones de tiras iguales y luego porciones de tiras distintas",
                  "ok": true
                }
              ],
              "explain": "Cambiar solo el entero permite observar si el criterio del alumno responde a ese cambio."
            }
          ],
          "recap": [
            "Una pregunta diagnóstica permite separar hipótesis sobre el razonamiento del alumno."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Retirar la ayuda",
          "icon": "layers",
          "summary": "Un alumno resuelve áreas cuando ve «multiplica base por altura». ¿Cómo compruebas si sabe escoger qué hacer?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Retirar la ayuda",
              "body": "Un alumno resuelve áreas cuando ve «multiplica base por altura». ¿Cómo compruebas si sabe escoger qué hacer?",
              "notebook": {
                "model": "Presenta un plano donde se pide césped y otro donde se pide valla. Mantén dimensiones similares y retira el nombre de la operación. Pide justificar las unidades finales.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Retirar la ayuda",
              "kicker": "Cómo se resuelve",
              "body": "La transferencia se observa al usar una idea en una situación nueva. El diseño debe separar elección del método y ejecución del cálculo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué respuesta indica comprensión al pedir longitud de valla?",
              "choices": [
                {
                  "t": "Sumar los lados y expresar el resultado en metros",
                  "ok": true
                },
                {
                  "t": "Dar el producto de los lados en metros cuadrados",
                  "why": "Eso calcula la superficie interior."
                }
              ],
              "explain": "La valla recorre el contorno, no cubre el terreno."
            }
          ],
          "recap": [
            "La transferencia se observa al usar una idea en una situación nueva. El diseño debe separar elección del método y ejecución del cálculo."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Leer la producción de un alumno",
          "icon": "layers",
          "summary": "Un niño cuenta ocho botones correctamente y, al separarlos, dice que ahora hay más. ¿Qué actividad distingue un fallo de conteo de uno de conservación?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Leer la producción de un alumno",
              "body": "Un niño cuenta ocho botones correctamente y, al separarlos, dice que ahora hay más. ¿Qué actividad distingue un fallo de conteo de uno de conservación?",
              "notebook": {
                "model": "Pídele que empareje los botones con ocho casillas antes de moverlos y que repita el emparejamiento después. Observa si percibe que no se ha añadido ni retirado ninguno.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Leer la producción de un alumno",
              "kicker": "Cómo se resuelve",
              "body": "La conservación del número consiste en reconocer la misma cantidad tras reorganizar objetos. Recitar la serie numérica es otra habilidad."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué cambio aísla mejor esa dificultad?",
              "choices": [
                {
                  "t": "Añadir dos botones mientras se separan",
                  "why": "Cambiar cantidad y disposición a la vez impide saber a cuál responde el alumno."
                },
                {
                  "t": "Reordenar la misma colección manteniendo sus objetos",
                  "ok": true
                }
              ],
              "explain": "Al conservar todos los objetos, una diferencia percibida proviene de cómo se interpreta su disposición."
            }
          ],
          "recap": [
            "La conservación del número consiste en reconocer la misma cantidad tras reorganizar objetos. Recitar la serie numérica es otra habilidad."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Diseñar una pregunta que discrimine",
          "icon": "layers",
          "summary": "Diseñar una pregunta que discrimine",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "Un alumno afirma que 0,35>0,4 porque 35>4. ¿Qué hipótesis merece una prueba?",
              "notebook": {
                "model": "Puede estar leyendo la parte decimal como un entero. También puede comparar cantidades medidas en distintas unidades. Pídele situar ambos números en la misma recta de 0 a 1 y explicar los pasos. Observa qué significa cada cifra para él.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "¿Qué pareja separa mejor comparar la longitud de escritura de comparar el valor posicional?",
              "choices": [
                {
                  "t": "0,63 y 0,42",
                  "why": "La segunda pareja mantiene igual número de cifras y ambos criterios pueden coincidir."
                },
                {
                  "t": "0,50 y 0,5",
                  "ok": true
                }
              ],
              "explain": "Los primeros numerales tienen distinto número de cifras y representan igual número."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "El alumno corrige su respuesta tras ver tu recta. Diseña una prueba posterior que distinga imitación de transferencia.",
              "notebook": {
                "model": "Retira la recta y usa 1,09 y 1,1 en litros, con la misma unidad. Pide justificar la comparación y producir una cantidad intermedia, como 1,095. Una explicación en centésimas o milésimas y el nuevo ejemplo aportan evidencias distintas de repetir la corrección.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "Los primeros numerales tienen distinto número de cifras y representan igual número."
          ]
        },
        {
          "id": "proyecto-razonado",
          "icon": "layers",
          "summary": "Diagnóstico, intervención y comprobación en el aula",
          "title": "Diagnóstico, intervención y comprobación en el aula",
          "steps": [
            {
              "type": "explain",
              "title": "¿Qué causa puede tener la respuesta 2/6?",
              "body": "Un alumno escribe 1/3+1/3=2/6. Compara dos hipótesis: suma numeradores y denominadores por una regla inventada, o cambió el entero de referencia al unir dos dibujos. Diseña dos preguntas que separen las hipótesis, una intervención breve y una tarea posterior sin dibujo.",
              "notebook": {
                "model": "Entrega una única tira dividida en tres partes y pide sombrear un tercio y después otro. Pregunta después qué fracción representan dos tercios de una tira respecto de dos tiras iguales juntas. En el primer caso son 2/3 y en el segundo 2/6 del nuevo total. Pide nombrar el entero en cada frase. Retira el dibujo y pregunta por 2/5+1/5 de una misma botella. Espera 3/5 y una explicación de por qué el tamaño de las partes se mantiene.",
                "criteria": "Cambia una condición cada vez, anticipa qué razonamiento revelaría cada respuesta y diseña un caso nuevo que el alumno deba explicar."
              }
            },
            {
              "type": "explain",
              "title": "¿Qué corrección conservarías?",
              "body": "Una niña calcula 32−17 y escribe 25 porque resta la cifra menor de la mayor en cada columna. Un docente propone memorizar «pedir prestado» y otro propone canjear una decena por diez unidades. Prepara la intervención y una actividad para distinguir comprensión de repetición.",
              "notebook": {
                "model": "Representa 32 con 3 decenas y 2 unidades. Cambia una decena por 10 unidades: tienes 2 decenas y 12 unidades. Retira 1 decena y 7 unidades para obtener 15. Compara con 38−14, donde las unidades bastan y el canje es opcional. Al retirar las fichas plantea 41−26 y pide justificar por qué el canje conserva 41. Ambas cuentas con canje dan 15, pero se valoran la representación y la explicación.",
                "criteria": "Explica la conservación del valor, usa un contraste con y sin canje y recoge una justificación que no dependa de repetir una consigna."
              }
            },
            {
              "type": "explain",
              "title": "¿Hay evidencia de transferencia?",
              "body": "Tras una clase, 18 de 20 estudiantes resuelven el mismo rectángulo de la demostración y 9 de 20 comparan correctamente dos terrenos de igual perímetro. Tras otra intervención, los aciertos son 17 y 14. Interpreta ambas medidas sin saber quién acertó cada ítem y diseña la comprobación siguiente.",
              "notebook": {
                "model": "En el ítem repetido la proporción pasa de 90 % a 85 %. En el de transferencia sube de 45 % a 70 %, un aumento de 25 puntos porcentuales. Los totales no revelan qué alumnos cambiaron ni prueban por sí solos que la intervención causara la mejora. Guarda respuestas emparejadas, usa terrenos nuevos, pide justificar con dimensiones concretas y define antes los criterios para distinguir perímetro y superficie.",
                "criteria": "Diferencia puntos porcentuales de cambio relativo, separa transferencia y repetición, y menciona una limitación de los recuentos agregados."
              }
            }
          ],
          "recap": [
            "Cambia una condición cada vez, anticipa qué razonamiento revelaría cada respuesta y diseña un caso nuevo que el alumno deba explicar.",
            "Explica la conservación del valor, usa un contraste con y sin canje y recoge una justificación que no dependa de repetir una consigna.",
            "Diferencia puntos porcentuales de cambio relativo, separa transferencia y repetición, y menciona una limitación de los recuentos agregados."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
