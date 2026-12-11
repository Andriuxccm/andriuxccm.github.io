import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "derivacion-teoremas",
  "title": "Derivación implícita, concavidad y teoremas del valor medio",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "calculus",
  "level": "Avanzado",
  "tagline": "Producto y cociente · Derivar una relación implícita · Rolle y valor medio",
  "description": "Para h(x)=x²/(x+1), ¿cómo calculas la tasa instantánea en x=1?",
  "chapters": [
    {
      "title": "Derivación implícita, concavidad y teoremas del valor medio",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Producto y cociente",
          "icon": "layers",
          "summary": "Para h(x)=x²/(x+1), ¿cómo calculas la tasa instantánea en x=1?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Producto y cociente",
              "body": "Para h(x)=x²/(x+1), ¿cómo calculas la tasa instantánea en x=1?",
              "notebook": {
                "model": "Deriva el numerador y el denominador por separado. La regla del cociente da [2x(x+1)−x²]/(x+1)². En x=1 sale 3/4. El dominio excluye −1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Producto y cociente",
              "kicker": "Cómo se resuelve",
              "body": "La derivada de uv es u′v+uv′. La de u/v es (u′v−uv′)/v² donde v≠0."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué derivada tiene x·sen x?",
              "choices": [
                {
                  "t": "cos x",
                  "why": "Multiplicar derivadas omite las dos contribuciones del producto."
                },
                {
                  "t": "sen x+x cos x",
                  "ok": true
                }
              ],
              "explain": "Deriva primero x dejando sen x y luego sen x dejando x."
            }
          ],
          "recap": [
            "La derivada de uv es u′v+uv′. La de u/v es (u′v−uv′)/v² donde v≠0."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Derivar una relación implícita",
          "icon": "layers",
          "summary": "En x²+xy+y²=7, ¿cuál es la pendiente en (1,2)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Derivar una relación implícita",
              "body": "En x²+xy+y²=7, ¿cuál es la pendiente en (1,2)?",
              "notebook": {
                "model": "Trata y como función local de x. Deriva: 2x+y+xy′+2yy′=0. Agrupa y′(x+2y)=−2x−y. Sustituye: y′=−4/5.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Derivar una relación implícita",
              "kicker": "Cómo se resuelve",
              "body": "Una derivada implícita se obtiene diferenciando la relación sin despejar y. En este ejemplo debes poder dividir por x+2y."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Para x²+y²=25, ¿cuánto vale y′ en (4,3)?",
              "answer": -1.3333333333333333,
              "explain": "2x+2yy′=0 da y′=−x/y para y≠0.",
              "wrong": [
                {
                  "v": 1.3333333333333333,
                  "why": "Al pasar 2x al otro lado cambia el signo."
                }
              ]
            }
          ],
          "recap": [
            "Una derivada implícita se obtiene diferenciando la relación sin despejar y. En este ejemplo debes poder dividir por x+2y."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Rolle y valor medio",
          "icon": "layers",
          "summary": "¿Qué punto garantiza el teorema del valor medio para f(x)=x² en [1,3]?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Rolle y valor medio",
              "body": "¿Qué punto garantiza el teorema del valor medio para f(x)=x² en [1,3]?",
              "notebook": {
                "model": "La función es continua en el intervalo cerrado y derivable en el abierto. La pendiente secante es (9−1)/2=4. Iguala f′(c)=2c a 4. c=2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Rolle y valor medio",
              "kicker": "Cómo se resuelve",
              "body": "El teorema del valor medio garantiza un c interior con la pendiente secante. Rolle es el caso en que coinciden las alturas de los extremos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Permite Rolle concluir que la derivada del valor absoluto se anula en (−1,1)?",
              "choices": [
                {
                  "t": "Sí, porque las alturas de los extremos coinciden",
                  "why": "La igualdad de alturas es solo una hipótesis."
                },
                {
                  "t": "No, falta derivabilidad en cero",
                  "ok": true
                }
              ],
              "explain": "La gráfica tiene un vértice en cero y la derivada vale −1 o 1 fuera de él."
            }
          ],
          "recap": [
            "El teorema del valor medio garantiza un c interior con la pendiente secante. Rolle es el caso en que coinciden las alturas de los extremos."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Extremos e inflexión",
          "icon": "layers",
          "summary": "f(x)=x³ tiene f′(0)=0. ¿Hay un máximo o un mínimo en cero?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Extremos e inflexión",
              "body": "f(x)=x³ tiene f′(0)=0. ¿Hay un máximo o un mínimo en cero?",
              "notebook": {
                "model": "Calcula f′=3x². Su signo es positivo a ambos lados: la función sigue creciendo. En cambio, f″=6x cambia de signo. Hay inflexión con tangente horizontal.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Extremos e inflexión",
              "kicker": "Cómo se resuelve",
              "body": "Un punto crítico es un candidato. La monotonía se comprueba por el signo de f′ y la concavidad por el de f″ donde existan."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para x⁴, ¿qué ocurre en cero?",
              "choices": [
                {
                  "t": "Hay mínimo sin inflexión",
                  "ok": true
                },
                {
                  "t": "Hay inflexión porque f″(0)=0",
                  "why": "La segunda derivada debe cambiar la concavidad."
                }
              ],
              "explain": "x⁴≥0 y f″=12x² es positiva a ambos lados."
            }
          ],
          "recap": [
            "Un punto crítico es un candidato. La monotonía se comprueba por el signo de f′ y la concavidad por el de f″ donde existan."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Optimizar con extremos del dominio",
          "icon": "layers",
          "summary": "Un cartel rectangular tiene perímetro 20 m. ¿Qué dimensiones maximizan su área?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Optimizar con extremos del dominio",
              "body": "Un cartel rectangular tiene perímetro 20 m. ¿Qué dimensiones maximizan su área?",
              "notebook": {
                "model": "Escribe los lados x y 10−x, con 0<x<10. El área es 10x−x². La derivada 10−2x cambia de signo de positivo a negativo en 5. Ambos lados miden 5.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Optimizar con extremos del dominio",
              "kicker": "Cómo se resuelve",
              "body": "En un dominio restringido hay que comparar extremos permitidos y puntos críticos, además de interpretar las unidades."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si el ancho x está limitado a [1,3], ¿dónde se alcanza el máximo?",
              "choices": [
                {
                  "t": "En x=5",
                  "why": "El punto crítico queda fuera del intervalo permitido."
                },
                {
                  "t": "En x=3",
                  "ok": true
                }
              ],
              "explain": "La derivada es positiva en todo [1,3], así que gana el extremo derecho."
            }
          ],
          "recap": [
            "En un dominio restringido hay que comparar extremos permitidos y puntos críticos, además de interpretar las unidades."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Elegir una regla y decidir dónde se puede aplicar",
          "icon": "layers",
          "summary": "Elegir una regla y decidir dónde se puede aplicar",
          "steps": [
            {
              "type": "explain",
              "title": "Elegir una regla y decidir dónde se puede aplicar",
              "kicker": "Anticipa el primer paso",
              "body": "Un depósito tiene sección circular y satisface x²+y²=25. Cerca de (3,4), ¿cuánto cambia y por unidad de cambio en x?",
              "notebook": {
                "model": "Diferencia ambos lados suponiendo y función de x: 2x+2yy′=0. Si y≠0, y′=−x/y. En el punto vale −3/4. Es una tasa local, no una caída fija para cualquier incremento.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "En (−4,3), ¿cuál es la pendiente en forma de fracción?",
              "answer": 1.3333333333333333,
              "hint": "Conserva el signo de la abscisa en −x/y.",
              "explain": "−(−4)/3=4/3."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "En (5,0) la fórmula dividiría entre cero. ¿Debes concluir que falta recta tangente?",
              "notebook": {
                "model": "No. El radio es horizontal; la tangente es la vertical x=5 y no tiene pendiente finita. También puedes representar x en función de y cerca de ese punto.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "−(−4)/3=4/3."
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
