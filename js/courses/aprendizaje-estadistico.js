import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "aprendizaje-estadistico",
  "title": "Aprendizaje estadístico: validación, pérdida y regularización",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "ml",
  "level": "Avanzado",
  "tagline": "Separar entrenamiento y evaluación · Penalizar complejidad · Separar precisión global y error por clase",
  "description": "Un hospital ficticio aporta varias mediciones por persona. ¿Por qué una partición aleatoria de filas puede exagerar el rendimiento en personas nuevas?",
  "chapters": [
    {
      "title": "Aprendizaje estadístico: validación, pérdida y regularización",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Separar entrenamiento y evaluación",
          "icon": "layers",
          "summary": "Un hospital ficticio aporta varias mediciones por persona. ¿Por qué una partición aleatoria de filas puede exagerar el rendimiento en personas nuevas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Separar entrenamiento y evaluación",
              "body": "Un hospital ficticio aporta varias mediciones por persona. ¿Por qué una partición aleatoria de filas puede exagerar el rendimiento en personas nuevas?",
              "notebook": {
                "model": "Una persona puede quedar en entrenamiento y prueba. El modelo puede reconocer características individuales. Para esa pregunta divide por persona antes de entrenar.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Separar entrenamiento y evaluación",
              "kicker": "Cómo se resuelve",
              "body": "La unidad de separación debe corresponder al tipo de observación nueva sobre la que se desea generalizar."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si quieres predecir meses futuros, ¿cómo repartirías las observaciones?",
              "choices": [
                {
                  "t": "Elegir al azar filas mezclando meses pasados y futuros",
                  "why": "La mezcla usa información futura que no estaría disponible en el momento real."
                },
                {
                  "t": "Entrenar con meses anteriores y evaluar en posteriores",
                  "ok": true
                }
              ],
              "explain": "Respeta el orden temporal y ajusta todas las transformaciones solo en entrenamiento."
            }
          ],
          "recap": [
            "La unidad de separación debe corresponder al tipo de observación nueva sobre la que se desea generalizar."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Penalizar complejidad",
          "icon": "layers",
          "summary": "Dos modelos tienen errores de entrenamiento 2 y 1, con penalizaciones 1 y 4. Si el criterio suma error y penalización, ¿cuál eliges?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Penalizar complejidad",
              "body": "Dos modelos tienen errores de entrenamiento 2 y 1, con penalizaciones 1 y 4. Si el criterio suma error y penalización, ¿cuál eliges?",
              "notebook": {
                "model": "Los totales son 3 y 5. Con ese criterio se prefiere el primero. Valida la elección en datos separados.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Penalizar complejidad",
              "kicker": "Cómo se resuelve",
              "body": "La regularización añade un coste por complejidad. Su peso controla cuánto influye esa penalización."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si el peso de la penalización pasa a cero, ¿cuál gana según ese criterio?",
              "choices": [
                {
                  "t": "El segundo",
                  "ok": true
                },
                {
                  "t": "El primero",
                  "why": "Con peso cero ya no cuenta la penalización."
                }
              ],
              "explain": "Solo se comparan los errores 2 y 1."
            }
          ],
          "recap": [
            "La regularización añade un coste por complejidad. Su peso controla cuánto influye esa penalización."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Separar precisión global y error por clase",
          "icon": "layers",
          "summary": "Entre cien casos, noventa son de clase A. Un clasificador responde siempre A. ¿Qué dos resultados obtienes?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Separar precisión global y error por clase",
              "body": "Entre cien casos, noventa son de clase A. Un clasificador responde siempre A. ¿Qué dos resultados obtienes?",
              "notebook": {
                "model": "Acierta 90 de 100, así que su exactitud global es 90 %. No acierta ninguno de los diez de clase B: la sensibilidad para B es 0 %.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Separar precisión global y error por clase",
              "kicker": "Cómo se resuelve",
              "body": "La sensibilidad de una clase es la fracción de sus elementos reales que se detectan. La métrica elegida debe reflejar el objetivo de predicción."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si el objetivo exige detectar la clase B y el coste de omitirla es alto, ¿basta con la exactitud global para elegir el modelo?",
              "choices": [
                {
                  "t": "Sí, al superar el 50 %",
                  "why": "La proporción de la clase mayoritaria puede esconder por completo el fallo que importa."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Compara errores por clase y costes en datos reservados."
            }
          ],
          "recap": [
            "La sensibilidad de una clase es la fracción de sus elementos reales que se detectan. La métrica elegida debe reflejar el objetivo de predicción."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Cambiar el umbral según el coste",
          "icon": "layers",
          "summary": "Cambiar el umbral según el coste",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "En validación, A produce dos falsos negativos y diez falsos positivos. B produce cinco falsos negativos y uno positivo falso. Cada omisión cuesta cuatro unidades y cada falsa alarma una. ¿Qué modelo elegirías?",
              "notebook": {
                "model": "Multiplica cada tipo de error por su coste. A cuesta 2·4+10=18 y B cuesta 5·4+1=21. A minimiza el coste observado.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "Si cada error cuesta una unidad, ¿cuál eliges?",
              "choices": [
                {
                  "t": "B",
                  "ok": true
                },
                {
                  "t": "A",
                  "why": "Al igualar costes cuenta el número total de errores."
                }
              ],
              "explain": "A tiene 12 errores y B tiene 6."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "El coste de omisión es c y el de falsa alarma es 1. Encuentra el punto de cambio y explica cómo evaluar la elección de forma independiente.",
              "notebook": {
                "model": "Iguala 2c+10=5c+1. Obtienes c=3. Para c>3 conviene A y para c<3 conviene B según esta validación. Fija el coste y el umbral con los datos de validación y mide el resultado final en un conjunto reservado.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "A tiene 12 errores y B tiene 6."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
