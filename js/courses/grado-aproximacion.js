import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-aproximacion",
  "title": "Aproximación numérica, estabilidad y discretización",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "numerics",
  "level": "Avanzado",
  "tagline": "Cancelación y reformulación · Splines e interpolación por tramos · Derivación y tamaño del paso",
  "description": "Para x positivo muy grande, ¿cómo evaluar √(x²+1)−x sin restar dos números casi iguales?",
  "chapters": [
    {
      "title": "Aproximación numérica, estabilidad y discretización",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Cancelación y reformulación",
          "icon": "layers",
          "summary": "Para x positivo muy grande, ¿cómo evaluar √(x²+1)−x sin restar dos números casi iguales?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cancelación y reformulación",
              "body": "Para x positivo muy grande, ¿cómo evaluar √(x²+1)−x sin restar dos números casi iguales?",
              "notebook": {
                "model": "Multiplica por el conjugado. El numerador se reduce a 1 y queda 1/(√(x²+1)+x). Las dos expresiones son idénticas en aritmética exacta, pero la segunda evita la resta de números próximos. Para magnitudes extremas también debes evitar el desbordamiento de x².",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cancelación y reformulación",
              "kicker": "Cómo se resuelve",
              "body": "La estabilidad describe cómo un algoritmo transmite errores de redondeo. El condicionamiento describe la sensibilidad del problema mismo ante cambios de datos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cambia el condicionamiento matemático del problema al usar la expresión equivalente?",
              "choices": [
                {
                  "t": "Sí, porque los resultados numéricos pueden mejorar",
                  "why": "La elección del algoritmo puede cambiar la estabilidad incluso para el mismo problema."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "La función exacta y su sensibilidad a perturbaciones de x permanecen iguales."
            }
          ],
          "recap": [
            "La estabilidad describe cómo un algoritmo transmite errores de redondeo. El condicionamiento describe la sensibilidad del problema mismo ante cambios de datos."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Splines e interpolación por tramos",
          "icon": "layers",
          "summary": "Tienes muchas medidas en abscisas distintas. ¿Por qué una spline cúbica puede ser preferible a un único polinomio de grado alto?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Splines e interpolación por tramos",
              "body": "Tienes muchas medidas en abscisas distintas. ¿Por qué una spline cúbica puede ser preferible a un único polinomio de grado alto?",
              "notebook": {
                "model": "Ajusta un cúbico por intervalo. Impón que el valor y las dos primeras derivadas coincidan en los nudos interiores. Añade condiciones en los extremos, por ejemplo segundas derivadas nulas para una spline natural.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Splines e interpolación por tramos",
              "kicker": "Cómo se resuelve",
              "body": "Una spline cúbica interpolante reproduce los datos. Las condiciones de continuidad y de frontera determinan los coeficientes de los tramos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Garantiza interpolar exactamente todas las medidas que se predice mejor si los datos contienen ruido?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí",
                  "why": "La interpolación reproduce también el ruido observado."
                }
              ],
              "explain": "Contrasta el error en datos reservados y considera aproximación con suavizado."
            }
          ],
          "recap": [
            "Una spline cúbica interpolante reproduce los datos. Las condiciones de continuidad y de frontera determinan los coeficientes de los tramos."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Derivación y tamaño del paso",
          "icon": "layers",
          "summary": "Aproximas f′(x) por (f(x+h)−f(x))/h. ¿Es siempre mejor hacer h lo más pequeño posible?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Derivación y tamaño del paso",
              "body": "Aproximas f′(x) por (f(x+h)−f(x))/h. ¿Es siempre mejor hacer h lo más pequeño posible?",
              "notebook": {
                "model": "Para f suave, el error de truncamiento tiende a disminuir con h. Pero la resta entre valores cercanos pierde precisión y dividir entre h amplifica el error de evaluación. Busca equilibrio entre ambos efectos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Derivación y tamaño del paso",
              "kicker": "Cómo se resuelve",
              "body": "La diferencia centrada, (f(x+h)−f(x−h))/(2h), suele tener error de truncamiento de orden h² cuando hay suficientes derivadas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si domina el truncamiento de orden dos, ¿cómo cambia el error al dividir h por dos?",
              "choices": [
                {
                  "t": "Se reduce siempre exactamente a cero",
                  "why": "Orden dos describe el comportamiento principal y no elimina los otros errores."
                },
                {
                  "t": "Se reduce aproximadamente a la cuarta parte",
                  "ok": true
                }
              ],
              "explain": "El factor asociado a h² pasa a (h/2)²."
            }
          ],
          "recap": [
            "La diferencia centrada, (f(x+h)−f(x−h))/(2h), suele tener error de truncamiento de orden h² cuando hay suficientes derivadas."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Una malla para el calor",
          "icon": "layers",
          "summary": "En un esquema explícito del calor 1D, el nuevo valor interior es r veces cada vecino más (1−2r) veces el valor central. ¿Qué pasa con r=0,6?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Una malla para el calor",
              "body": "En un esquema explícito del calor 1D, el nuevo valor interior es r veces cada vecino más (1−2r) veces el valor central. ¿Qué pasa con r=0,6?",
              "notebook": {
                "model": "El peso central es −0,2. Si el centro vale 1 y los vecinos cero, el nuevo valor es negativo. La actualización deja de ser un promedio y puede amplificar oscilaciones.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Una malla para el calor",
              "kicker": "Cómo se resuelve",
              "body": "Para difusividad κ, r=κΔt/(Δx)². En la malla uniforme convencional, r≤1/2 asegura la condición usual de estabilidad del esquema explícito del calor en una dimensión."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si reduces Δx a la mitad y quieres mantener r, ¿qué haces con Δt?",
              "choices": [
                {
                  "t": "Dividirlo entre cuatro",
                  "ok": true
                },
                {
                  "t": "Dividirlo entre dos",
                  "why": "El espaciado entra al cuadrado."
                }
              ],
              "explain": "El denominador se divide por cuatro, así que el numerador también debe dividirse por cuatro."
            }
          ],
          "recap": [
            "Para difusividad κ, r=κΔt/(Δx)². En la malla uniforme convencional, r≤1/2 asegura la condición usual de estabilidad del esquema explícito del calor en una dimensión."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Construir una spline natural sobre tres datos",
          "icon": "layers",
          "summary": "Construir una spline natural sobre tres datos",
          "steps": [
            {
              "type": "explain",
              "title": "Interpola (0,0), (1,1), (2,0) con una spline cúbica natural. ¿Qué condiciones impone la simetría en el nudo central?",
              "body": "Reflejar los datos respecto de x=1 deja el problema igual. La spline natural única es simétrica, así que s′(1)=0. En [0,1], s(0)=s″(0)=0 dan s=ax+bx³. De a+b=1 y a+3b=0 salen a=3/2 y b=−1/2. Usa la reflexión para [1,2].",
              "after": "Una spline natural interpola los datos, mantiene valor, primera y segunda derivadas en los nudos y tiene segunda derivada nula en ambos extremos."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "¿Cuánto vale s(1/2) en esa construcción?",
              "choices": [
                {
                  "t": "11/16",
                  "ok": true
                },
                {
                  "t": "1/2",
                  "why": "La interpolación lineal daría 1/2, pero aquí la curva tiene un término cúbico."
                }
              ],
              "explain": "Sustituye x=1/2 en 3x/2−x³/2: 3/4−1/16=11/16."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Un compañero impone derivada primera cero en ambos extremos por ser «natural». ¿Es correcto?",
              "choices": [
                {
                  "t": "No: se anula la segunda derivada",
                  "ok": true
                },
                {
                  "t": "Sí",
                  "why": "Confunde condiciones naturales y condiciones sobre pendientes."
                }
              ],
              "explain": "En esta solución s′(0)=3/2 y se satisfacen correctamente s″(0)=s″(2)=0."
            }
          ],
          "recap": [
            "Una spline natural interpola los datos, mantiene valor, primera y segunda derivadas en los nudos y tiene segunda derivada nula en ambos extremos."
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
