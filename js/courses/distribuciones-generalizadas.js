import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "distribuciones-generalizadas",
  "title": "Teoría de distribuciones: delta y derivada débil",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "fourier",
  "level": "Avanzado",
  "tagline": "Evaluar una prueba · Derivar un salto · La derivada de una delta",
  "description": "Una distribución δₐ devuelve el valor de una función de prueba en a. Si φ(2)=7, ¿cuánto vale δ₂ aplicada a φ?",
  "chapters": [
    {
      "title": "Teoría de distribuciones: delta y derivada débil",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Evaluar una prueba",
          "icon": "layers",
          "summary": "Una distribución δₐ devuelve el valor de una función de prueba en a. Si φ(2)=7, ¿cuánto vale δ₂ aplicada a φ?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Evaluar una prueba",
              "body": "Una distribución δₐ devuelve el valor de una función de prueba en a. Si φ(2)=7, ¿cuánto vale δ₂ aplicada a φ?",
              "notebook": {
                "model": "Lee el subíndice para elegir el punto. Evalúa allí la función. El resultado es 7.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Evaluar una prueba",
              "kicker": "Cómo se resuelve",
              "body": "Una función de prueba en este contexto es suave y de soporte compacto. Una distribución es un funcional lineal continuo en ese espacio."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si φ(0)=3 y ψ(0)=4, ¿cuánto vale δ₀ aplicada a 2φ−ψ?",
              "answer": 2.0,
              "explain": "La linealidad da 2·3−4=2.",
              "wrong": [
                {
                  "v": 10.0,
                  "why": "Conserva el signo negativo de ψ."
                }
              ]
            }
          ],
          "recap": [
            "Una función de prueba en este contexto es suave y de soporte compacto. Una distribución es un funcional lineal continuo en ese espacio."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Derivar un salto",
          "icon": "layers",
          "summary": "El escalón H vale cero a la izquierda de cero y uno a la derecha. ¿Qué derivada tiene como distribución?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Derivar un salto",
              "body": "El escalón H vale cero a la izquierda de cero y uno a la derecha. ¿Qué derivada tiene como distribución?",
              "notebook": {
                "model": "Por definición H′ actúa sobre φ como menos la integral de Hφ′. Integra desde cero hasta el final del soporte. Queda φ(0). Así H′=δ₀.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Derivar un salto",
              "kicker": "Cómo se resuelve",
              "body": "En la derivada distribucional se traslada la derivada a la función de prueba y aparece un signo menos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué derivada distribucional tiene 3H(x−2)?",
              "choices": [
                {
                  "t": "3δ₂",
                  "ok": true
                },
                {
                  "t": "δ₃",
                  "why": "La altura fija el factor; la ubicación fija el subíndice."
                }
              ],
              "explain": "El salto de altura 3 sucede en x=2."
            }
          ],
          "recap": [
            "En la derivada distribucional se traslada la derivada a la función de prueba y aparece un signo menos."
          ]
        },
        {
          "id": "unidad-3",
          "title": "La derivada de una delta",
          "icon": "layers",
          "summary": "Una prueba suave φ tiene φ′(2)=−3. ¿Cómo actúa δ′₂ sobre ella?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "La derivada de una delta",
              "body": "Una prueba suave φ tiene φ′(2)=−3. ¿Cómo actúa δ′₂ sobre ella?",
              "notebook": {
                "model": "Traslada la derivada a la prueba cambiando el signo. Evalúa en 2: −φ′(2)=3. No hace falta conocer φ(2).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "La derivada de una delta",
              "kicker": "Cómo se resuelve",
              "body": "La derivada de una distribución T se define por T′(φ)=−T(φ′)."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si ψ es constante cerca de 2, ¿qué valor da δ′₂(ψ)?",
              "choices": [
                {
                  "t": "El valor constante ψ(2)",
                  "why": "Eso correspondería a δ₂, sin derivar."
                },
                {
                  "t": "Cero",
                  "ok": true
                }
              ],
              "explain": "La derivada de ψ cerca de 2 es cero y la distribución evalúa precisamente esa derivada."
            }
          ],
          "recap": [
            "La derivada de una distribución T se define por T′(φ)=−T(φ′)."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Dos saltos con signos distintos",
          "icon": "layers",
          "summary": "Dos saltos con signos distintos",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "Una señal vale 3 entre 1 y 4 y cero fuera. ¿Qué distribución expresa su derivada?",
              "notebook": {
                "model": "Escribe la señal como 3H(x−1)−3H(x−4), salvo en los extremos, que no afectan a la distribución. Deriva cada término. Sale 3δ₁−3δ₄.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "Si φ(1)=2 y φ(4)=5, ¿cuánto da la derivada aplicada a φ?",
              "choices": [
                {
                  "t": "−9",
                  "ok": true
                },
                {
                  "t": "21",
                  "why": "El salto en 4 es descendente."
                }
              ],
              "explain": "Calcula 3·2−3·5=−9."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "Solo conoces la derivada 3δ₁−3δ₄. ¿Puedes recuperar la señal de partida de manera única?",
              "notebook": {
                "model": "Sumar cualquier constante conserva esa derivada, así que falta fijar una referencia. Si añades que la señal era cero antes de 1 y constante por tramos, sube a 3 en 1 y baja a cero en 4. Los valores puntuales en los saltos siguen siendo invisibles para la distribución.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "Calcula 3·2−3·5=−9."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
