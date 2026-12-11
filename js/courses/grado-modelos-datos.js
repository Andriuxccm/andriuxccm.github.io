import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-modelos-datos",
  "title": "Modelos lineales generalizados, ANOVA y validación temporal",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "statistics",
  "level": "Avanzado",
  "tagline": "Regresión logística · ANOVA y diseño · Series temporales y fuga de información",
  "description": "Un modelo predice log(p/(1−p))=a+bx. ¿Qué cambia al aumentar x una unidad?",
  "chapters": [
    {
      "title": "Modelos lineales generalizados, ANOVA y validación temporal",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Regresión logística",
          "icon": "layers",
          "summary": "Un modelo predice log(p/(1−p))=a+bx. ¿Qué cambia al aumentar x una unidad?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Regresión logística",
              "body": "Un modelo predice log(p/(1−p))=a+bx. ¿Qué cambia al aumentar x una unidad?",
              "notebook": {
                "model": "El logaritmo de las odds sube b. Al aplicar exponencial, las odds se multiplican por eᵇ. La variación en probabilidad depende del punto de partida.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Regresión logística",
              "kicker": "Cómo se resuelve",
              "body": "Las odds son p/(1−p). La función de enlace logit conecta una probabilidad con un predictor lineal sin permitir probabilidades fuera de [0,1]."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si p=1/2 y las odds se duplican, ¿qué nueva probabilidad resulta?",
              "choices": [
                {
                  "t": "1",
                  "why": "Duplicar odds no duplica la probabilidad."
                },
                {
                  "t": "2/3",
                  "ok": true
                }
              ],
              "explain": "Las odds pasan de 1 a 2. Resuelve p/(1−p)=2."
            }
          ],
          "recap": [
            "Las odds son p/(1−p). La función de enlace logit conecta una probabilidad con un predictor lineal sin permitir probabilidades fuera de [0,1]."
          ]
        },
        {
          "id": "unidad-2",
          "title": "ANOVA y diseño",
          "icon": "layers",
          "summary": "Tres clases prueban tres métodos distintos, uno por clase. Las medias difieren. ¿Permite eso aislar el efecto del método?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "ANOVA y diseño",
              "body": "Tres clases prueban tres métodos distintos, uno por clase. Las medias difieren. ¿Permite eso aislar el efecto del método?",
              "notebook": {
                "model": "Método y clase cambian juntos. La diferencia podría deberse a estudiantes, profesorado u horario. Asignar métodos al azar a suficientes unidades comparables mejora la identificación.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "ANOVA y diseño",
              "kicker": "Cómo se resuelve",
              "body": "ANOVA descompone variabilidad entre grupos y dentro de grupos. Un contraste sobre medias no elimina por sí solo confusión causada por el diseño."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si se asigna el tratamiento a clases enteras, ¿la unidad de aleatorización es el alumno?",
              "choices": [
                {
                  "t": "No, es la clase",
                  "ok": true
                },
                {
                  "t": "Sí, si hay muchas notas",
                  "why": "Observar a muchos alumnos no equivale a asignar independientemente a cada uno."
                }
              ],
              "explain": "La inferencia tiene que respetar la agrupación del diseño."
            }
          ],
          "recap": [
            "ANOVA descompone variabilidad entre grupos y dentro de grupos. Un contraste sobre medias no elimina por sí solo confusión causada por el diseño."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Series temporales y fuga de información",
          "icon": "layers",
          "summary": "Quieres pronosticar ventas del mes siguiente. ¿Por qué un reparto aleatorio de meses puede resultar engañoso?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Series temporales y fuga de información",
              "body": "Quieres pronosticar ventas del mes siguiente. ¿Por qué un reparto aleatorio de meses puede resultar engañoso?",
              "notebook": {
                "model": "La muestra de entrenamiento podría incluir meses posteriores a los que intentas predecir. Estima parámetros y transformaciones solo con el pasado, evalúa en el siguiente tramo y desplaza ese corte para repetir.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Series temporales y fuga de información",
              "kicker": "Cómo se resuelve",
              "body": "La validación de origen móvil respeta el orden temporal. Las características deben poder calcularse con información disponible en el instante de predicción."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Puedes usar como predictor la media móvil centrada que incluye la venta del mes posterior al objetivo?",
              "choices": [
                {
                  "t": "Sí, porque suaviza el ruido",
                  "why": "Ese dato no existe cuando se emite la predicción."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Usa una ventana retrospectiva que termine en la fecha disponible."
            }
          ],
          "recap": [
            "La validación de origen móvil respeta el orden temporal. Las características deben poder calcularse con información disponible en el instante de predicción."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Calcular la variabilidad entre y dentro de grupos",
          "icon": "layers",
          "summary": "Calcular la variabilidad entre y dentro de grupos",
          "steps": [
            {
              "type": "explain",
              "title": "Dos grupos independientes tienen valores (1,3) y (5,7). ¿Cómo se separa la variación total?",
              "body": "Las medias son 2 y 6 y la global es 4. Dentro se suman cuatro cuadrados de desviaciones de magnitud 1: suma 4. Entre se obtiene 2(2−4)²+2(6−4)²=16. La suma total es 20.",
              "after": "En un ANOVA de un factor con g grupos y N observaciones, divide la suma entre por g−1 y la interna por N−g antes de formar F. El contraste clásico presupone independencia, normalidad de errores y varianza común."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "¿Cuánto da el estadístico F en este ejemplo?",
              "choices": [
                {
                  "t": "8",
                  "ok": true
                },
                {
                  "t": "4",
                  "why": "16/4 usa sumas sin dividir por sus grados de libertad."
                }
              ],
              "explain": "La media cuadrática entre grupos es 16/(2−1)=16 y la interna es 4/(4−2)=2. El cociente es 8."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "¿Basta este cálculo para atribuir causalmente a un tratamiento la diferencia de medias si los grupos se autoseleccionaron?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, un F grande demuestra causalidad",
                  "why": "La selección puede confundir tratamiento y características previas."
                }
              ],
              "explain": "F resume variación relativa. La interpretación causal requiere justificar el diseño o supuestos adicionales."
            }
          ],
          "recap": [
            "En un ANOVA de un factor con g grupos y N observaciones, divide la suma entre por g−1 y la interna por N−g antes de formar F. El contraste clásico presupone independencia, normalidad de errores y varianza común."
          ]
        }
      ]
    }
  ]
};
for (const lesson of course.chapters[0].lessons) {
  const widget = gradoFiguras[course.id]?.[lesson.id];
  if (widget) lesson.steps[0].widget = widget;
}
export default course;
