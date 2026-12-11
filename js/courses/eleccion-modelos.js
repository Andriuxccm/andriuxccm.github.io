import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "eleccion-modelos",
  "title": "Elegir un modelo y justificar su dominio",
  "stage": "ESO B",
  "standalone": true,
  "subject": "math",
  "cover": "functions",
  "level": "Intermedio",
  "tagline": "Cómo crecen los datos · Dominio de una composición · Una función inversa",
  "description": "Para x=0,1,2,3 observas y=3,6,12,24. ¿Qué modelo sencillo sugiere la tabla?",
  "chapters": [
    {
      "title": "Elegir un modelo y justificar su dominio",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Cómo crecen los datos",
          "icon": "layers",
          "summary": "Para x=0,1,2,3 observas y=3,6,12,24. ¿Qué modelo sencillo sugiere la tabla?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cómo crecen los datos",
              "body": "Para x=0,1,2,3 observas y=3,6,12,24. ¿Qué modelo sencillo sugiere la tabla?",
              "notebook": {
                "model": "Las diferencias 3,6,12 cambian, pero la razón entre valores consecutivos siempre es 2. Propón y=3·2ˣ. Verifica los cuatro datos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cómo crecen los datos",
              "kicker": "Cómo se resuelve",
              "body": "En una función afín los incrementos son constantes para pasos iguales. En una exponencial lo son los factores multiplicativos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Una tabla da 5,8,11,14 en instantes consecutivos. ¿Qué modelo sencillo propones?",
              "choices": [
                {
                  "t": "Exponencial",
                  "why": "Los cocientes consecutivos son distintos."
                },
                {
                  "t": "Afín",
                  "ok": true
                }
              ],
              "explain": "La primera diferencia vale siempre 3."
            }
          ],
          "recap": [
            "En una función afín los incrementos son constantes para pasos iguales. En una exponencial lo son los factores multiplicativos."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Dominio de una composición",
          "icon": "layers",
          "summary": "Una máquina calcula √u y recibe u=5−x. ¿Qué valores de x entran?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Dominio de una composición",
              "body": "Una máquina calcula √u y recibe u=5−x. ¿Qué valores de x entran?",
              "notebook": {
                "model": "Exige 5−x≥0. Se obtiene x≤5. Todos dan una salida real y las salidas posibles van desde cero en adelante.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Dominio de una composición",
              "kicker": "Cómo se resuelve",
              "body": "El dominio es el conjunto de entradas permitidas. El recorrido reúne los valores que realmente se alcanzan."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuál es el dominio de 1/√(5−x)?",
              "choices": [
                {
                  "t": "x<5",
                  "ok": true
                },
                {
                  "t": "x≤5",
                  "why": "En x=5 hay una división entre cero."
                }
              ],
              "explain": "La raíz debe existir y ser distinta de cero: 5−x>0."
            }
          ],
          "recap": [
            "El dominio es el conjunto de entradas permitidas. El recorrido reúne los valores que realmente se alcanzan."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Una función inversa",
          "icon": "layers",
          "summary": "En grados de un sensor y=2x+3. Si conoces la lectura y, ¿cómo recuperar x?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Una función inversa",
              "body": "En grados de un sensor y=2x+3. Si conoces la lectura y, ¿cómo recuperar x?",
              "notebook": {
                "model": "Invierte las operaciones en orden: resta 3 y divide entre 2. La regla inversa es (y−3)/2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Una función inversa",
              "kicker": "Cómo se resuelve",
              "body": "Una función tiene inversa sobre su imagen si cada salida procede de una sola entrada. Restringir el dominio puede hacerla invertible."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para invertir y=x² con x≤0, ¿qué expresión recupera x?",
              "choices": [
                {
                  "t": "√y",
                  "why": "La raíz principal es no negativa y el dominio elegido pide la rama no positiva."
                },
                {
                  "t": "−√y",
                  "ok": true
                }
              ],
              "explain": "La rama negativa devuelve el punto inicial para cada x≤0."
            }
          ],
          "recap": [
            "Una función tiene inversa sobre su imagen si cada salida procede de una sola entrada. Restringir el dominio puede hacerla invertible."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Cuánta información aporta una tabla",
          "icon": "layers",
          "summary": "Un depósito contiene 10 litros en el minuto 0 y 20 en el minuto 1. ¿Se puede deducir que tendrá 30 litros en el minuto 2?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cuánta información aporta una tabla",
              "body": "Un depósito contiene 10 litros en el minuto 0 y 20 en el minuto 1. ¿Se puede deducir que tendrá 30 litros en el minuto 2?",
              "notebook": {
                "model": "Un modelo afín que añade 10 por minuto predice 30. Uno que duplica cada minuto predice 40. Ambos reproducen las dos observaciones.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cuánta información aporta una tabla",
              "kicker": "Cómo se resuelve",
              "body": "Un conjunto finito de datos puede admitir varios modelos. Hace falta un supuesto o una observación que los distinga."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si el enunciado añade que entra agua a caudal constante y no hay salidas, ¿cuál es entonces la predicción al minuto 2?",
              "choices": [
                {
                  "t": "30 litros",
                  "ok": true
                },
                {
                  "t": "40 litros",
                  "why": "La duplicación cambiaría la cantidad añadida en cada minuto."
                }
              ],
              "explain": "Un caudal constante de 10 litros por minuto añade otros 10."
            }
          ],
          "recap": [
            "Un conjunto finito de datos puede admitir varios modelos. Hace falta un supuesto o una observación que los distinga."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Elegir un modelo y buscar una lectura que lo distinga",
          "icon": "layers",
          "summary": "Elegir un modelo y buscar una lectura que lo distinga",
          "steps": [
            {
              "type": "explain",
              "title": "Elegir un modelo y buscar una lectura que lo distinga",
              "kicker": "Anticipa el primer paso",
              "body": "Al pasar de x=0 a x=2, y pasa de 4 a 16. ¿Qué predicen una regla afín y una exponencial en x=1?",
              "notebook": {
                "model": "La afín avanza 12 en dos unidades: y=4+6x y en 1 da 10. En la exponencial 4a²=16, así que a=2 si la base es positiva y en 1 da 8. Pide esa lectura intermedia.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Si en x=1 obtienes 10 y adoptas el modelo afín anterior, ¿qué predice en x=3?",
              "answer": 22,
              "hint": "La pendiente es por unidad de x.",
              "explain": "4+6·3=22. Es una extrapolación condicionada al modelo."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Con tres mediciones coincidentes con la recta, ¿has probado que todos los datos futuros serán afines?",
              "notebook": {
                "model": "No. Por ejemplo y=4+6x+x(x−1)(x−2) coincide en 0,1 y 2, pero toma otro valor en 3. Hace falta un supuesto sobre el proceso.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "4+6·3=22. Es una extrapolación condicionada al modelo."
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
