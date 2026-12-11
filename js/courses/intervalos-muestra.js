import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "intervalos-muestra",
  "title": "Muestreo, margen de error y tamaño muestral",
  "stage": "Bachillerato de Ciencias Sociales",
  "standalone": true,
  "subject": "math",
  "cover": "inference",
  "level": "Avanzado",
  "tagline": "Variabilidad de la media · Nivel de confianza · Determinar cuántas observaciones",
  "description": "Si las observaciones son independientes con desviación típica 12, ¿cuál es la desviación de su media en muestras de 36?",
  "chapters": [
    {
      "title": "Muestreo, margen de error y tamaño muestral",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Variabilidad de la media",
          "icon": "layers",
          "summary": "Si las observaciones son independientes con desviación típica 12, ¿cuál es la desviación de su media en muestras de 36?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Variabilidad de la media",
              "body": "Si las observaciones son independientes con desviación típica 12, ¿cuál es la desviación de su media en muestras de 36?",
              "notebook": {
                "model": "Las varianzas de las 36 observaciones independientes se suman. Dividir la suma por 36 divide su desviación por 36. Queda 12/√36=2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Variabilidad de la media",
              "kicker": "Cómo se resuelve",
              "body": "El error estándar describe la variación de un estimador de una muestra a otra. Para la media de observaciones independientes e idénticamente distribuidas es σ/√n."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Qué error estándar obtendrías con 144 observaciones de la misma población?",
              "answer": 1.0,
              "explain": "12/√144=1.",
              "wrong": [
                {
                  "v": 0.5,
                  "why": "Cuadruplicar el tamaño divide el error por dos, no por cuatro."
                }
              ]
            }
          ],
          "recap": [
            "El error estándar describe la variación de un estimador de una muestra a otra. Para la media de observaciones independientes e idénticamente distribuidas es σ/√n."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Nivel de confianza",
          "icon": "layers",
          "summary": "En un modelo normal con σ conocida, una muestra tiene media 50 y error estándar 2. Con valor crítico 1,96, ¿qué intervalo resulta?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Nivel de confianza",
              "body": "En un modelo normal con σ conocida, una muestra tiene media 50 y error estándar 2. Con valor crítico 1,96, ¿qué intervalo resulta?",
              "notebook": {
                "model": "El margen es 1,96·2=3,92. Resta y suma a la media: [46,08;53,92]. Un procedimiento así cubre el parámetro en el 95 % de las repeticiones bajo los supuestos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Nivel de confianza",
              "kicker": "Cómo se resuelve",
              "body": "Un intervalo de confianza cuantifica la incertidumbre del estimador. No se interpreta como el rango que contiene el 95 % de las observaciones individuales."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Un intervalo de confianza estrecho elimina el sesgo de una encuesta voluntaria?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí",
                  "why": "Un margen pequeño describe variación muestral bajo el modelo."
                }
              ],
              "explain": "La autoselección puede desplazar sistemáticamente las respuestas."
            }
          ],
          "recap": [
            "Un intervalo de confianza cuantifica la incertidumbre del estimador. No se interpreta como el rango que contiene el 95 % de las observaciones individuales."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Determinar cuántas observaciones",
          "icon": "layers",
          "summary": "Con σ=10, valor crítico 1,96 y margen máximo de 2, ¿qué tamaño exige la fórmula de la media?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Determinar cuántas observaciones",
              "body": "Con σ=10, valor crítico 1,96 y margen máximo de 2, ¿qué tamaño exige la fórmula de la media?",
              "notebook": {
                "model": "Exige 1,96·10/√n≤2. Resulta √n≥9,8 y n≥96,04. Redondea hacia arriba: 97.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Determinar cuántas observaciones",
              "kicker": "Cómo se resuelve",
              "body": "Al diseñar una muestra hay que especificar parámetro, precisión, nivel de confianza y un modelo de variabilidad."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si quieres reducir el margen a la mitad con igual σ y nivel, ¿qué debes hacer con n?",
              "choices": [
                {
                  "t": "Duplicarlo",
                  "why": "El margen depende de la raíz cuadrada del tamaño."
                },
                {
                  "t": "Multiplicarlo por cuatro",
                  "ok": true
                }
              ],
              "explain": "Para duplicar √n necesitas cuadruplicar n."
            }
          ],
          "recap": [
            "Al diseñar una muestra hay que especificar parámetro, precisión, nivel de confianza y un modelo de variabilidad."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Elegir información suficiente",
          "icon": "layers",
          "summary": "Quieres fijar un tamaño muestral para estimar una media con confianza dada. Solo conoces el margen de error objetivo. ¿Basta?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Elegir información suficiente",
              "body": "Quieres fijar un tamaño muestral para estimar una media con confianza dada. Solo conoces el margen de error objetivo. ¿Basta?",
              "notebook": {
                "model": "Para el diseño basado en una normal con σ conocida, n depende también de σ y del valor crítico. Dos poblaciones con variabilidad distinta exigen tamaños distintos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Elegir información suficiente",
              "kicker": "Cómo se resuelve",
              "body": "Un cálculo de tamaño muestral es condicional a un diseño y a supuestos sobre la variación poblacional."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Con igual precisión y confianza, una población tiene σ doble que otra. ¿Qué razón de tamaños ideales se necesita antes de redondear?",
              "choices": [
                {
                  "t": "4",
                  "ok": true
                },
                {
                  "t": "2",
                  "why": "La desviación aparece al cuadrado al despejar n."
                }
              ],
              "explain": "n=(zσ/E)²: duplicar σ multiplica el tamaño por cuatro."
            }
          ],
          "recap": [
            "Un cálculo de tamaño muestral es condicional a un diseño y a supuestos sobre la variación poblacional."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Distinguir un intervalo para media de otro para proporción",
          "icon": "layers",
          "summary": "Distinguir un intervalo para media de otro para proporción",
          "steps": [
            {
              "type": "explain",
              "title": "Distinguir un intervalo para media de otro para proporción",
              "kicker": "Anticipa el primer paso",
              "body": "De 400 respuestas independientes, 100 eligen A. Aproxima al 95 % un intervalo normal para la proporción usando z=1,96.",
              "notebook": {
                "model": "La estimación es p̂=0,25. Su error estándar estimado es √(0,25·0,75/400)≈0,02165. Suma y resta 1,96 veces ese valor: aproximadamente [0,208; 0,292]. Hay suficientes éxitos y fracasos para esa aproximación.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Al planificar sin estimación previa y con margen 0,05, usa p=0,5 y z=1,96. ¿Cuál es el tamaño mínimo entero?",
              "answer": 385,
              "hint": "Evalúa z²·p(1−p)/E² y redondea hacia arriba.",
              "explain": "1,96²·0,25/0,05²=384,16, luego hacen falta 385 bajo esos supuestos."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Una encuesta solo entre socios obtiene ese tamaño. ¿Puedes trasladar sin más el intervalo a toda la ciudad?",
              "notebook": {
                "model": "No. El margen considera la variación del muestreo en el modelo; el marco excluye a quienes no son socios. Necesitas una muestra representativa de la población objetivo.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "1,96²·0,25/0,05²=384,16, luego hacen falta 385 bajo esos supuestos."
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
