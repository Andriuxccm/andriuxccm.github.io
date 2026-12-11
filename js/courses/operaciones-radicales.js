import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "operaciones-radicales",
  "title": "Operaciones con radicales y exponentes racionales",
  "stage": "ESO B",
  "standalone": true,
  "subject": "math",
  "cover": "powers",
  "level": "Intermedio",
  "tagline": "Extraer factores · Reducir radicales semejantes · Exponentes y signos",
  "description": "¿Cómo puedes saber si √72 y 6√2 representan la misma longitud sin aproximarlas?",
  "chapters": [
    {
      "title": "Operaciones con radicales y exponentes racionales",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Extraer factores",
          "icon": "layers",
          "summary": "¿Cómo puedes saber si √72 y 6√2 representan la misma longitud sin aproximarlas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Extraer factores",
              "body": "¿Cómo puedes saber si √72 y 6√2 representan la misma longitud sin aproximarlas?",
              "notebook": {
                "model": "Descompón 72=36·2. Para factores no negativos puedes separar la raíz del producto. √36·√2=6√2. Al cuadrar ambas longitudes recuperas 72.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Extraer factores",
              "kicker": "Cómo se resuelve",
              "body": "El índice de una raíz indica la potencia que la deshace. El radicando queda dentro del signo radical. Extraer un factor exige encontrar una potencia completa del índice adecuado."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuánto es ∛(54)?",
              "choices": [
                {
                  "t": "9∛2",
                  "why": "Buscas un cubo entero, no un cuadrado."
                },
                {
                  "t": "3∛2",
                  "ok": true
                }
              ],
              "explain": "54=27·2 y ∛27=3."
            }
          ],
          "recap": [
            "El índice de una raíz indica la potencia que la deshace. El radicando queda dentro del signo radical. Extraer un factor exige encontrar una potencia completa del índice adecuado."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Reducir radicales semejantes",
          "icon": "layers",
          "summary": "¿Cómo restarías √50−√8 sin usar la calculadora?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reducir radicales semejantes",
              "body": "¿Cómo restarías √50−√8 sin usar la calculadora?",
              "notebook": {
                "model": "Extrae cuadrados: √50=5√2 y √8=2√2. Resta los coeficientes: (5−2)√2=3√2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reducir radicales semejantes",
              "kicker": "Cómo se resuelve",
              "body": "Dos radicales son semejantes si tienen el mismo índice y el mismo radicando una vez simplificados. La suma no se reparte dentro de una raíz."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuánto vale √12+√27?",
              "choices": [
                {
                  "t": "5√3",
                  "ok": true
                },
                {
                  "t": "√39",
                  "why": "La raíz de una suma no es en general la suma de las raíces."
                }
              ],
              "explain": "√12=2√3 y √27=3√3."
            }
          ],
          "recap": [
            "Dos radicales son semejantes si tienen el mismo índice y el mismo radicando una vez simplificados. La suma no se reparte dentro de una raíz."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Exponentes y signos",
          "icon": "layers",
          "summary": "¿Cómo calculas 16^(−3/4) sin aproximar?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Exponentes y signos",
              "body": "¿Cómo calculas 16^(−3/4) sin aproximar?",
              "notebook": {
                "model": "Primero toma la cuarta raíz de 16, que es 2. Eleva a 3 para obtener 8. El signo negativo del exponente indica tomar el recíproco: 1/8.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Exponentes y signos",
              "kicker": "Cómo se resuelve",
              "body": "Para base positiva, a^(p/q) es la raíz q-ésima de a elevada a p, con q positivo. Un exponente negativo exige una base no nula."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué expresión vale siempre √(x²) para x real?",
              "choices": [
                {
                  "t": "x",
                  "why": "Si x=−3, la raíz principal de 9 es 3."
                },
                {
                  "t": "El valor absoluto de x",
                  "ok": true
                }
              ],
              "explain": "√(x²) es la magnitud no negativa cuyo cuadrado es x²."
            }
          ],
          "recap": [
            "Para base positiva, a^(p/q) es la raíz q-ésima de a elevada a p, con q positivo. Un exponente negativo exige una base no nula."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Revisar el dominio antes de simplificar",
          "icon": "layers",
          "summary": "¿Para todo x real puedes reemplazar √(x−1)·√(x−1) por x−1?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Revisar el dominio antes de simplificar",
              "body": "¿Para todo x real puedes reemplazar √(x−1)·√(x−1) por x−1?",
              "notebook": {
                "model": "Como números reales, las raíces originales existen si x≥1. En ese dominio el producto vale x−1. La expresión simplificada por sí sola estaría definida también para x<1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Revisar el dominio antes de simplificar",
              "kicker": "Cómo se resuelve",
              "body": "Toda simplificación debe conservar el dominio en el que tenían sentido las operaciones originales."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Al simplificar √(x−2)·√(x+2), ¿qué restricción inicial conservas?",
              "choices": [
                {
                  "t": "x≥2",
                  "ok": true
                },
                {
                  "t": "x≤−2 o x≥2",
                  "why": "Un producto de radicandos positivo no hace que existan por separado las dos raíces reales."
                }
              ],
              "explain": "Necesitas x−2≥0 y x+2≥0 simultáneamente."
            }
          ],
          "recap": [
            "Toda simplificación debe conservar el dominio en el que tenían sentido las operaciones originales."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Escoger el signo y respetar las restricciones",
          "icon": "layers",
          "summary": "Escoger el signo y respetar las restricciones",
          "steps": [
            {
              "type": "explain",
              "title": "Escoger el signo y respetar las restricciones",
              "kicker": "Anticipa el primer paso",
              "body": "¿Es √(9x²) igual a 3x para todos los x reales?",
              "notebook": {
                "model": "Es √9·√(x²)=3·abs(x). La raíz cuadrada principal nunca es negativa. Para x=−2 da 6, mientras 3x daría −6. Para x≥0 sí coincide con 3x.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Si x=−3, ¿cuánto vale √(4x⁴)?",
              "answer": 18,
              "hint": "x² es no negativo incluso cuando x es negativo.",
              "explain": "√(4x⁴)=2x² y 2·9=18."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "¿Se puede tratar ∛(x³) con el mismo valor absoluto? Contrasta x=−2 con el caso cuadrado.",
              "notebook": {
                "model": "No. La raíz cúbica real conserva el signo: ∛(−8)=−2 y ∛(x³)=x. El valor absoluto aparece al recuperar la raíz principal de índice par.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "√(4x⁴)=2x² y 2·9=18."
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
