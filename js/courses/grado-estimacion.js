import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-estimacion",
  "title": "Estimadores, verosimilitud y potencia de contrastes",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "inference",
  "level": "Avanzado",
  "tagline": "Método de los momentos · Máxima verosimilitud y sesgo · Errores y potencia",
  "description": "Una variable uniforme en [0,θ] tiene media θ/2. Si la media muestral es 3, ¿qué estimación da el método de momentos?",
  "chapters": [
    {
      "title": "Estimadores, verosimilitud y potencia de contrastes",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Método de los momentos",
          "icon": "layers",
          "summary": "Una variable uniforme en [0,θ] tiene media θ/2. Si la media muestral es 3, ¿qué estimación da el método de momentos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Método de los momentos",
              "body": "Una variable uniforme en [0,θ] tiene media θ/2. Si la media muestral es 3, ¿qué estimación da el método de momentos?",
              "notebook": {
                "model": "Iguala la media teórica con la observada: θ/2=3. Despeja θ=6. Si un dato observado es mayor que 6, ese ajuste por momentos queda fuera del soporte compatible con la muestra.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Método de los momentos",
              "kicker": "Cómo se resuelve",
              "body": "El método de los momentos iguala momentos teóricos y muestrales para resolver los parámetros. Un estimador debe interpretarse junto a las restricciones del modelo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si la muestra es 1,1,7, ¿cuál es la estimación por momentos de θ?",
              "choices": [
                {
                  "t": "7",
                  "why": "7 es el máximo observado; corresponde aquí a otro criterio."
                },
                {
                  "t": "6",
                  "ok": true
                }
              ],
              "explain": "La media es 3. Multiplica por 2 para obtener 6 y advierte que no contiene al dato 7."
            }
          ],
          "recap": [
            "El método de los momentos iguala momentos teóricos y muestrales para resolver los parámetros. Un estimador debe interpretarse junto a las restricciones del modelo."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Máxima verosimilitud y sesgo",
          "icon": "layers",
          "summary": "En una muestra i.i.d. uniforme sobre [0,θ], ¿por qué el máximo observado M maximiza la verosimilitud?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Máxima verosimilitud y sesgo",
              "body": "En una muestra i.i.d. uniforme sobre [0,θ], ¿por qué el máximo observado M maximiza la verosimilitud?",
              "notebook": {
                "model": "Si θ<M, la muestra tiene densidad conjunta cero. Para θ≥M la densidad es θ elevado a −n, que decrece con θ. Se maximiza en M. En promedio, M queda por debajo de θ.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Máxima verosimilitud y sesgo",
              "kicker": "Cómo se resuelve",
              "body": "Un estimador insesgado tiene esperanza igual al parámetro. Consistencia significa acercarse al parámetro con el tamaño muestral y no exige insesgadez para cada tamaño."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Puede M ser sesgado para n finito y consistente?",
              "choices": [
                {
                  "t": "Sí",
                  "ok": true
                },
                {
                  "t": "No",
                  "why": "El sesgo de cada muestra no fija el comportamiento asintótico."
                }
              ],
              "explain": "Para 0<ε<θ, la probabilidad de M≤θ−ε es ((θ−ε)/θ)ⁿ y tiende a cero."
            }
          ],
          "recap": [
            "Un estimador insesgado tiene esperanza igual al parámetro. Consistencia significa acercarse al parámetro con el tamaño muestral y no exige insesgadez para cada tamaño."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Errores y potencia",
          "icon": "layers",
          "summary": "En un contraste, un umbral más exigente para rechazar deja menos de la cola de la distribución nula dentro de la región de rechazo. ¿Qué suele pasar para una alternativa fija?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Errores y potencia",
              "body": "En un contraste, un umbral más exigente para rechazar deja menos de la cola de la distribución nula dentro de la región de rechazo. ¿Qué suele pasar para una alternativa fija?",
              "notebook": {
                "model": "Disminuye la probabilidad de falso positivo. Con la misma muestra y regiones anidadas también disminuye la probabilidad de detectar la alternativa verdadera. Ambas se calculan bajo distribuciones distintas.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Errores y potencia",
              "kicker": "Cómo se resuelve",
              "body": "Error tipo I es rechazar una nula verdadera. Error tipo II es no rechazarla bajo una alternativa concreta. La potencia es uno menos la probabilidad del tipo II."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si bajo cierta alternativa β=0,20, ¿cuál es la potencia?",
              "choices": [
                {
                  "t": "0,20",
                  "why": "0,20 cuenta los casos de detección fallida."
                },
                {
                  "t": "0,80",
                  "ok": true
                }
              ],
              "explain": "La potencia suma los casos en que sí se rechaza bajo esa alternativa."
            }
          ],
          "recap": [
            "Error tipo I es rechazar una nula verdadera. Error tipo II es no rechazarla bajo una alternativa concreta. La potencia es uno menos la probabilidad del tipo II."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Comparar dos estimadores insesgados",
          "icon": "layers",
          "summary": "Comparar dos estimadores insesgados",
          "steps": [
            {
              "type": "explain",
              "title": "Supón X₁ y X₂ independientes, con la misma media μ y varianza 4. ¿Qué varianza tienen X₁ y el promedio (X₁+X₂)/2 como estimadores de μ?",
              "body": "Ambos tienen esperanza μ por linealidad. La varianza del promedio es (4+4)/4=2 por independencia. La del primero es 4. En este par, el promedio tiene menor variabilidad.",
              "after": "La comparación por varianzas corresponde aquí a estimadores insesgados del mismo parámetro bajo el mismo modelo."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Si X₂=X₁ exactamente, ¿qué varianza tendría ese promedio?",
              "choices": [
                {
                  "t": "4",
                  "ok": true
                },
                {
                  "t": "2",
                  "why": "La independencia ya no se cumple."
                }
              ],
              "explain": "Si X₂=X₁, el promedio es exactamente X₁ y su varianza permanece en 4."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "¿Puedes declarar mejor cualquier estimador que tenga menor varianza, aunque ignore los datos y devuelva una constante?",
              "choices": [
                {
                  "t": "No, también cuenta el sesgo",
                  "ok": true
                },
                {
                  "t": "Sí, la constante tiene varianza cero",
                  "why": "La constante puede estar lejos del parámetro."
                }
              ],
              "explain": "El error cuadrático medio suma la varianza y el cuadrado del sesgo. Comparar solo varianzas exige controlar el sesgo."
            }
          ],
          "recap": [
            "La comparación por varianzas corresponde aquí a estimadores insesgados del mismo parámetro bajo el mismo modelo."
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
