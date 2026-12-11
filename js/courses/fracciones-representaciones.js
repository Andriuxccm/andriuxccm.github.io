import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "fracciones-representaciones",
  "title": "Fracciones en la recta, en repartos y en productos",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "ratios",
  "level": "Básico",
  "tagline": "Parte de un todo y colección · Situar y comparar en la recta · Equivalencia y simplificación",
  "description": "Divides una torta en cuatro trozos desiguales. ¿Es cada uno un cuarto?",
  "chapters": [
    {
      "title": "Fracciones en la recta, en repartos y en productos",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Parte de un todo y colección",
          "icon": "layers",
          "summary": "Divides una torta en cuatro trozos desiguales. ¿Es cada uno un cuarto?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Parte de un todo y colección",
              "body": "Divides una torta en cuatro trozos desiguales. ¿Es cada uno un cuarto?",
              "notebook": {
                "model": "Compara sus tamaños. Una de cuatro piezas solo representa un cuarto si las cuatro partes son iguales en la magnitud que repartes. Para hallar un cuarto de doce fichas, haz cuatro grupos iguales de tres.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Parte de un todo y colección",
              "kicker": "Cómo se resuelve",
              "body": "Una fracción unitaria tiene numerador 1 y expresa una de las partes iguales de la unidad."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Ana come la mitad de una pizza de 200 g y Luis un tercio de otra de 450 g. ¿Quién come más masa?",
              "choices": [
                {
                  "t": "Ana",
                  "why": "Las pizzas no pesan lo mismo."
                },
                {
                  "t": "Luis",
                  "ok": true
                }
              ],
              "explain": "Ana come 100 g y Luis 150 g."
            }
          ],
          "recap": [
            "Una fracción unitaria tiene numerador 1 y expresa una de las partes iguales de la unidad."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Situar y comparar en la recta",
          "icon": "layers",
          "summary": "El segmento entre 0 y 1 tiene cuatro intervalos iguales. ¿Dónde queda 5/4?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Situar y comparar en la recta",
              "body": "El segmento entre 0 y 1 tiene cuatro intervalos iguales. ¿Dónde queda 5/4?",
              "notebook": {
                "model": "Cada salto de un intervalo vale un cuarto. Da cinco saltos desde cero. El cuarto llega a uno y queda otro cuarto. 5/4 es 1 y 1/4.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Situar y comparar en la recta",
              "kicker": "Cómo se resuelve",
              "body": "Una fracción impropia tiene numerador mayor o igual que su denominador. Un número mixto combina enteros con una fracción propia."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuál está más cerca de 1, 7/8 o 3/4?",
              "choices": [
                {
                  "t": "7/8",
                  "ok": true
                },
                {
                  "t": "3/4",
                  "why": "Compara lo que les falta para llegar a 1."
                }
              ],
              "explain": "Falta 1/8 a la primera y 1/4 a la segunda."
            }
          ],
          "recap": [
            "Una fracción impropia tiene numerador mayor o igual que su denominador. Un número mixto combina enteros con una fracción propia."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Equivalencia y simplificación",
          "icon": "layers",
          "summary": "Pinta tres de cuatro franjas iguales y divide ahora cada franja en dos. ¿Qué fracción queda pintada?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Equivalencia y simplificación",
              "body": "Pinta tres de cuatro franjas iguales y divide ahora cada franja en dos. ¿Qué fracción queda pintada?",
              "notebook": {
                "model": "El dibujo conserva la parte pintada. Seis de las ocho franjas están coloreadas. Por eso 3/4=6/8. Divide numerador y denominador por el mismo factor para volver atrás.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Equivalencia y simplificación",
              "kicker": "Cómo se resuelve",
              "body": "Dos fracciones equivalentes representan el mismo número. Simplificar conserva el valor y reduce los dos términos por un factor común."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuál equivale a 6/9?",
              "choices": [
                {
                  "t": "3/6",
                  "why": "Restar tres arriba y abajo cambia la proporción."
                },
                {
                  "t": "2/3",
                  "ok": true
                }
              ],
              "explain": "Divide ambos términos por 3."
            }
          ],
          "recap": [
            "Dos fracciones equivalentes representan el mismo número. Simplificar conserva el valor y reduce los dos términos por un factor común."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Reparto, razón y operador",
          "icon": "layers",
          "summary": "Tres barras iguales se reparten por igual entre cuatro personas. ¿Cuánto recibe cada una?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reparto, razón y operador",
              "body": "Tres barras iguales se reparten por igual entre cuatro personas. ¿Cuánto recibe cada una?",
              "notebook": {
                "model": "Divide cada barra en cuatro. Cada persona recibe un cuarto de cada una de las tres: tres cuartos de barra. Como cociente, 3÷4=3/4.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reparto, razón y operador",
              "kicker": "Cómo se resuelve",
              "body": "Una fracción puede expresar un reparto, una medida o un operador. Una razón compara cantidades y exige identificar el referente."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En una mezcla con dos vasos de zumo por tres de agua, ¿qué fracción de la mezcla es zumo?",
              "choices": [
                {
                  "t": "2/5",
                  "ok": true
                },
                {
                  "t": "2/3",
                  "why": "El 3 cuenta el agua, mientras que la mezcla contiene cinco vasos."
                }
              ],
              "explain": "Dos vasos de zumo divididos entre cinco vasos totales dan 2/5."
            }
          ],
          "recap": [
            "Una fracción puede expresar un reparto, una medida o un operador. Una razón compara cantidades y exige identificar el referente."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Multiplicar una parte de otra",
          "icon": "layers",
          "summary": "¿Cuánto es la mitad de dos tercios de una hoja?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Multiplicar una parte de otra",
              "body": "¿Cuánto es la mitad de dos tercios de una hoja?",
              "notebook": {
                "model": "Dobla la hoja en tres franjas iguales y marca dos. Parte todas las franjas en dos. La mitad de la zona marcada cubre dos de seis partes, es decir, un tercio de la hoja.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Multiplicar una parte de otra",
              "kicker": "Cómo se resuelve",
              "body": "Al multiplicar fracciones se multiplican entre sí los numeradores y entre sí los denominadores."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuánto es 3/4 de 2/3 de litro?",
              "choices": [
                {
                  "t": "5/7 de litro",
                  "why": "Aquí se toma una parte de otra, por lo que corresponde multiplicar."
                },
                {
                  "t": "1/2 de litro",
                  "ok": true
                }
              ],
              "explain": "3·2/(4·3)=6/12=1/2."
            }
          ],
          "recap": [
            "Al multiplicar fracciones se multiplican entre sí los numeradores y entre sí los denominadores."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Escoger la unidad en una proporción",
          "icon": "layers",
          "summary": "Escoger la unidad en una proporción",
          "steps": [
            {
              "type": "explain",
              "title": "Escoger la unidad en una proporción",
              "body": "Dos jarras idénticas guardan un litro cada una. Tomas tres cuartos de una y la mitad de la otra. ¿Qué parte del total inicial has tomado?",
              "after": "Primero usa una jarra como unidad: 3/4+2/4=5/4 de litro. El total inicial son 2 litros u ocho cuartos. Has tomado cinco de esos ocho cuartos: 5/8 del total."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Una mezcla contiene 3 vasos de leche y 2 de agua. ¿Qué fracción de toda la mezcla es agua?",
              "choices": [
                {
                  "t": "2/3",
                  "why": "2/3 compara el agua solo con la leche."
                },
                {
                  "t": "2/5",
                  "ok": true
                }
              ],
              "explain": "El entero de referencia son los cinco vasos de la mezcla."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Has usado tres cuartos de una bolsa y quedan 6 fichas. ¿Cuántas fichas había al principio?",
              "answer": 24.0,
              "wrong": [
                {
                  "v": 8.0,
                  "why": "Seis son el cuarto restante, no los tres cuartos usados."
                }
              ],
              "explain": "Una cuarta parte son seis. Cuatro partes de seis forman veinticuatro."
            }
          ],
          "recap": [
            "Primero usa una jarra como unidad: 3/4+2/4=5/4 de litro. El total inicial son 2 litros u ocho cuartos. Has tomado cinco de esos ocho cuartos: 5/8 del total."
          ]
        }
      ]
    }
  ]
};
for (const lesson of course.chapters[0].lessons) {
  const widget = escuelaFiguras[course.id]?.[lesson.id];
  if (widget) lesson.steps[0].widget = widget;
}
export default course;
