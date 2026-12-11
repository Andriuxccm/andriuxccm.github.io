import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-defensa",
  "title": "Defender un modelo y comunicar incertidumbre",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "statistics",
  "level": "Avanzado",
  "tagline": "Identificabilidad · Sensibilidad y exposición",
  "description": "Modelas una medición como y=ab con dos parámetros desconocidos. Si observas y=12 sin error, ¿puedes estimar a y b por separado?",
  "chapters": [
    {
      "title": "Defender un modelo y comunicar incertidumbre",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Identificabilidad",
          "icon": "layers",
          "summary": "Modelas una medición como y=ab con dos parámetros desconocidos. Si observas y=12 sin error, ¿puedes estimar a y b por separado?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Identificabilidad",
              "body": "Modelas una medición como y=ab con dos parámetros desconocidos. Si observas y=12 sin error, ¿puedes estimar a y b por separado?",
              "notebook": {
                "model": "Las parejas (3,4) y (2,6) producen la misma observación. Identificas el producto, pero para separar ambos parámetros necesitas un dato independiente o una restricción justificada.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Identificabilidad",
              "kicker": "Cómo se resuelve",
              "body": "Un parámetro es identificable respecto de un modelo si distintas elecciones no generan las mismas observaciones o la misma distribución observable."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Resuelve la ambigüedad repetir cien veces exactamente la misma medición sin error?",
              "choices": [
                {
                  "t": "Sí, por el tamaño muestral",
                  "why": "Esas repeticiones no introducen una relación nueva entre a y b."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Necesitas cambiar el diseño o incorporar información independiente."
            }
          ],
          "recap": [
            "Un parámetro es identificable respecto de un modelo si distintas elecciones no generan las mismas observaciones o la misma distribución observable."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Sensibilidad y exposición",
          "icon": "layers",
          "summary": "Una estimación depende de una tasa r tomada de otra población. ¿Cómo presentarla en una defensa?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Sensibilidad y exposición",
              "body": "Una estimación depende de una tasa r tomada de otra población. ¿Cómo presentarla en una defensa?",
              "notebook": {
                "model": "Expón cómo obtuviste la tasa y qué semejanza entre poblaciones asumes. Recalcula con valores plausibles inferiores y superiores. Si cambia la conclusión, identifica ese supuesto como decisivo.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Sensibilidad y exposición",
              "kicker": "Cómo se resuelve",
              "body": "El análisis de sensibilidad evalúa cómo varía la conclusión con supuestos o parámetros. La incertidumbre del modelo incluye elecciones estructurales además del error de medida."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Dos modelos obtienen el mismo ajuste histórico y predicciones futuras opuestas. ¿Qué dato buscarías?",
              "choices": [
                {
                  "t": "Una observación nueva en una condición donde difieran",
                  "ok": true
                },
                {
                  "t": "Más copias del mismo gráfico de ajuste",
                  "why": "Repetir la presentación no discrimina entre predicciones."
                }
              ],
              "explain": "Diseña un contraste que pueda distinguir las explicaciones rivales y documenta sus supuestos."
            }
          ],
          "recap": [
            "El análisis de sensibilidad evalúa cómo varía la conclusión con supuestos o parámetros. La incertidumbre del modelo incluye elecciones estructurales además del error de medida."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Defender un resultado con análisis de sensibilidad",
          "icon": "layers",
          "summary": "Defender un resultado con análisis de sensibilidad",
          "steps": [
            {
              "type": "explain",
              "title": "Un modelo predice demanda D=120r y solo justificas que 0,8≤r≤1,2. Dispones de 130 plazas. ¿Puedes asegurar que bastarán?",
              "body": "Calcula los extremos: D varía entre 96 y 144. Hay escenarios viables y otros con demanda superior a 130. El umbral es r=130/120=13/12. Presenta el intervalo y el supuesto en lugar de una única cifra.",
              "after": "El umbral de decisión es el valor donde cambia la conclusión. Una defensa debe distinguir datos medidos, supuestos, rango plausible y evidencia que reduciría la incertidumbre."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "¿Cuántas plazas bastarían para todos los valores de r admitidos por el modelo?",
              "choices": [
                {
                  "t": "144",
                  "ok": true
                },
                {
                  "t": "120",
                  "why": "120 corresponde solo al escenario central."
                }
              ],
              "explain": "La predicción mayor se alcanza en r=1,2 y da 120·1,2=144."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Si das un intervalo más estrecho sin aportar datos nuevos, ¿has demostrado que desaparece el riesgo?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, si el nuevo máximo cabe",
                  "why": "Cambiar una hipótesis no aporta evidencia."
                }
              ],
              "explain": "Documenta una fuente o un diseño de medición que respalde el intervalo y explica qué conclusión se sostiene con el rango original."
            }
          ],
          "recap": [
            "El umbral de decisión es el valor donde cambia la conclusión. Una defensa debe distinguir datos medidos, supuestos, rango plausible y evidencia que reduciría la incertidumbre."
          ]
        },
        {
          "id": "proyecto-razonado",
          "icon": "layers",
          "summary": "Defiende una conclusión ante tres objeciones",
          "title": "Defiende una conclusión ante tres objeciones",
          "steps": [
            {
              "type": "explain",
              "title": "¿Cuánto respaldo tiene una previsión?",
              "body": "Deja por escrito una defensa de tres frases. Con los mismos datos de entrenamiento, dos modelos pronostican las ventas de tres días reservados. Las ventas reales son (10,12,10), A predice (8,12,12) y B predice (10,11,12). Cada unidad de error absoluto cuesta lo mismo. Calcula el error medio de cada modelo y explica qué concluirías ante quien afirma «B siempre será mejor».",
              "notebook": {
                "model": "Los errores absolutos de A son 2,0,2 y su media 4/3. Los de B son 0,1,2 y su media 1. B gana en estos días bajo el coste indicado. A gana el segundo día, así que los propios datos refutan la superioridad diaria universal. Para estimar rendimiento futuro conviene otra ventana temporal con días representativos.",
                "criteria": "Presenta las dos medias en unidades de ventas, incluye el contraejemplo del segundo día y delimita el alcance de tu conclusión."
              }
            },
            {
              "type": "explain",
              "title": "¿Qué parámetro podrían rebatirte?",
              "body": "Una exposición sostiene que una máquina tiene coste fijo a y coste por unidad b. Solo se observó un lote de 10 unidades con coste total 70. Compara los modelos (a,b)=(20,5) y (40,3). Propón una sola medición adicional, predice lo que diría cada modelo y señala un posible problema con la prueba.",
              "notebook": {
                "model": "Los dos dan 70 para 10 unidades. Con un lote de 20, el primero predice 120 y el segundo 100. Una medición de ese lote los separaría con datos exactos. Repetir un lote de 10 ayuda a estudiar el ruido, pero no identifica a y b por separado. Si el coste por unidad cambia con el volumen, la prueba también cuestiona el modelo lineal.",
                "criteria": "Sustituye ambos pares, ofrece una medición discriminante con dos predicciones y explica qué hipótesis necesitas conservar."
              }
            },
            {
              "type": "explain",
              "title": "¿Cómo cambia la decisión con un ahorro incierto?",
              "body": "Un sistema A cuesta 48 horas de instalación y ahorra 3 horas por semana. B cuesta 18 y ahorra 1 hora semanal. El proyecto dura 20 semanas, sin descuentos. Al preparar la defensa descubres que el ahorro de A podría ser de tan solo 2 horas. Compara las decisiones y calcula el ahorro semanal que las deja empatadas.",
              "notebook": {
                "model": "El ahorro neto de B es 20·1−18=2 horas. Con 3 horas semanales A da 60−48=12 y supera a B. Con 2 da 40−48=−8 y conviene B. Si s es el ahorro de A, el empate requiere 20s−48=2, es decir s=2,5 horas por semana. Una medición piloto del ahorro semanal reduce la incertidumbre decisiva.",
                "criteria": "Usa la misma fecha y unidad, calcula los dos escenarios y comunica el umbral junto a una medición que pueda informar la decisión."
              }
            }
          ],
          "recap": [
            "Presenta las dos medias en unidades de ventas, incluye el contraejemplo del segundo día y delimita el alcance de tu conclusión.",
            "Sustituye ambos pares, ofrece una medición discriminante con dos predicciones y explica qué hipótesis necesitas conservar.",
            "Usa la misma fecha y unidad, calcula los dos escenarios y comunica el umbral junto a una medición que pueda informar la decisión."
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
