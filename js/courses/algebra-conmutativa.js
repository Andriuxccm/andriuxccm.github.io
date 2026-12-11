import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "algebra-conmutativa",
  "title": "Álgebra conmutativa: ideales, cocientes y localización",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "groups",
  "level": "Avanzado",
  "tagline": "Un ideal primo · Permitir denominadores · El cociente que conserva restos",
  "description": "En los enteros, 2·3 pertenece al ideal de los múltiplos de 6. ¿Pertenece algún factor a ese ideal?",
  "chapters": [
    {
      "title": "Álgebra conmutativa: ideales, cocientes y localización",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Un ideal primo",
          "icon": "layers",
          "summary": "En los enteros, 2·3 pertenece al ideal de los múltiplos de 6. ¿Pertenece algún factor a ese ideal?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Un ideal primo",
              "body": "En los enteros, 2·3 pertenece al ideal de los múltiplos de 6. ¿Pertenece algún factor a ese ideal?",
              "notebook": {
                "model": "Ninguno de los dos es múltiplo de 6. El producto está dentro y sus factores fuera. El ideal (6) no es primo.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Un ideal primo",
              "kicker": "Cómo se resuelve",
              "body": "Un ideal primo es propio y, cuando contiene un producto, contiene al menos uno de los factores."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En los enteros módulo 6, ¿pueden dos clases no nulas dar producto cero?",
              "choices": [
                {
                  "t": "No, nunca",
                  "why": "En este cociente hay divisores de cero."
                },
                {
                  "t": "Sí, las clases de 2 y 3",
                  "ok": true
                }
              ],
              "explain": "2·3=6 representa la clase cero."
            }
          ],
          "recap": [
            "Un ideal primo es propio y, cuando contiene un producto, contiene al menos uno de los factores."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Permitir denominadores",
          "icon": "layers",
          "summary": "Localiza los enteros en el primo (3). ¿Qué fracciones quedan permitidas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Permitir denominadores",
              "body": "Localiza los enteros en el primo (3). ¿Qué fracciones quedan permitidas?",
              "notebook": {
                "model": "Los denominadores pueden ser enteros no divisibles por 3. Así 1/2 está incluido. Ninguna fracción equivalente a 1/3 tiene un denominador permitido.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Permitir denominadores",
              "kicker": "Cómo se resuelve",
              "body": "Una unidad es un elemento que tiene inverso multiplicativo en el anillo. Localizar permite que los elementos elegidos pasen a tener ese inverso. En un primo se invierte su complemento."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Es 5 una unidad en esta localización?",
              "choices": [
                {
                  "t": "Sí",
                  "ok": true
                },
                {
                  "t": "No",
                  "why": "Su inverso puede tener denominador 5."
                }
              ],
              "explain": "1/5 es una fracción permitida y 5·(1/5)=1."
            }
          ],
          "recap": [
            "Una unidad es un elemento que tiene inverso multiplicativo en el anillo. Localizar permite que los elementos elegidos pasen a tener ese inverso. En un primo se invierte su complemento."
          ]
        },
        {
          "id": "unidad-3",
          "title": "El cociente que conserva restos",
          "icon": "layers",
          "summary": "En el anillo de polinomios reales, identifica qué representa la clase de x² en el cociente por el ideal (x²+1).",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "El cociente que conserva restos",
              "body": "En el anillo de polinomios reales, identifica qué representa la clase de x² en el cociente por el ideal (x²+1).",
              "notebook": {
                "model": "En el cociente x²+1 representa el cero. Por tanto x² representa la misma clase que −1. Dividir por x²+1 permite representar cualquier clase por un resto de grado menor que dos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "El cociente que conserva restos",
              "kicker": "Cómo se resuelve",
              "body": "Dos elementos definen una misma clase módulo un ideal si su diferencia pertenece al ideal."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En ese cociente, ¿qué clase representa x³+x?",
              "choices": [
                {
                  "t": "La clase de x",
                  "why": "Factoriza la expresión antes de reducir."
                },
                {
                  "t": "Cero",
                  "ok": true
                }
              ],
              "explain": "x³+x=x(x²+1) pertenece al ideal."
            }
          ],
          "recap": [
            "Dos elementos definen una misma clase módulo un ideal si su diferencia pertenece al ideal."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Lo que cambia al invertir un entero",
          "icon": "layers",
          "summary": "Lo que cambia al invertir un entero",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "En los enteros permites denominadores que sean potencias de 2. ¿Es una unidad el número 2? ¿Y el 3?",
              "notebook": {
                "model": "El inverso de 2 se escribe 1/2 y es admisible. Si 3 tuviera inverso m/2ᵏ, entonces 3m=2ᵏ. El lado derecho carece de factor 3, así que es imposible.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "¿Permanece propio el ideal generado por 2 en ese anillo?",
              "choices": [
                {
                  "t": "Sí, todos sus elementos son pares",
                  "why": "El factor 1/2 también pertenece al nuevo anillo."
                },
                {
                  "t": "No, contiene al 1",
                  "ok": true
                }
              ],
              "explain": "1=2·(1/2) pertenece al ideal y multiplicar 1 por cualquier elemento da todo el anillo."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "En el mismo anillo, ¿puede una fracción con numerador 3 y denominador 8 convertirse en una unidad? Justifica sin ensayar fracciones.",
              "notebook": {
                "model": "Ser unidad exigiría (3/8)(m/2ᵏ)=1, o sea 3m=2ᵏ⁺³. Ninguna potencia de 2 es divisible por 3. El denominador ya es unidad y no puede eliminar esa obstrucción.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "1=2·(1/2) pertenece al ideal y multiplicar 1 por cualquier elemento da todo el anillo."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
