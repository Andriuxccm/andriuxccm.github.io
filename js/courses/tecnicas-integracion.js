import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "tecnicas-integracion",
  "title": "Integración por sustitución, partes y fracciones simples",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "integrals",
  "level": "Avanzado",
  "tagline": "Sustitución con límites · Integrar por partes · Descomponer una función racional",
  "description": "Calcula la integral de 2x·e^(x²) entre 0 y 1. ¿Qué expresión se repite al derivar?",
  "chapters": [
    {
      "title": "Integración por sustitución, partes y fracciones simples",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Sustitución con límites",
          "icon": "layers",
          "summary": "Calcula la integral de 2x·e^(x²) entre 0 y 1. ¿Qué expresión se repite al derivar?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Sustitución con límites",
              "body": "Calcula la integral de 2x·e^(x²) entre 0 y 1. ¿Qué expresión se repite al derivar?",
              "notebook": {
                "model": "Elige u=x² y du=2x dx. Los límites pasan de x=0,1 a u=0,1. Integra eᵘ y evalúa: e−1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Sustitución con límites",
              "kicker": "Cómo se resuelve",
              "body": "La sustitución invierte la regla de la cadena. En una integral definida hay que transformar también los límites si se evalúa en la variable nueva."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué valor tiene la integral de 2x/(1+x²) entre 0 y 1?",
              "choices": [
                {
                  "t": "ln 1",
                  "why": "El límite superior en u=1+x² es 2."
                },
                {
                  "t": "ln 2",
                  "ok": true
                }
              ],
              "explain": "Los nuevos extremos son 1 y 2; integrar 1/u da ln 2−ln 1."
            }
          ],
          "recap": [
            "La sustitución invierte la regla de la cadena. En una integral definida hay que transformar también los límites si se evalúa en la variable nueva."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Integrar por partes",
          "icon": "layers",
          "summary": "¿Cómo integras x·eˣ sin adivinar una primitiva?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Integrar por partes",
              "body": "¿Cómo integras x·eˣ sin adivinar una primitiva?",
              "notebook": {
                "model": "Elige u=x y dv=eˣ dx. Entonces du=dx y v=eˣ. Usa ∫u dv=uv−∫v du. Sale xeˣ−eˣ+C. Derivar devuelve xeˣ.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Integrar por partes",
              "kicker": "Cómo se resuelve",
              "body": "Integración por partes invierte la regla del producto. Busca una elección que simplifique la integral restante."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuál es una primitiva de x cos x?",
              "choices": [
                {
                  "t": "x sen x+cos x",
                  "ok": true
                },
                {
                  "t": "x sen x−cos x",
                  "why": "Deriva el candidato y comprueba el término sobrante."
                }
              ],
              "explain": "Usa u=x y dv=cos x dx. Resta la integral de sen x, obteniendo +cos x."
            }
          ],
          "recap": [
            "Integración por partes invierte la regla del producto. Busca una elección que simplifique la integral restante."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Descomponer una función racional",
          "icon": "layers",
          "summary": "¿Cómo integras 1/[x(x+1)] en x>0?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Descomponer una función racional",
              "body": "¿Cómo integras 1/[x(x+1)] en x>0?",
              "notebook": {
                "model": "Busca A/x+B/(x+1). Al multiplicar por x(x+1) queda 1=A(x+1)+Bx. Compara coeficientes: A=1 y B=−1. La primitiva es ln x−ln(x+1)+C.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Descomponer una función racional",
              "kicker": "Cómo se resuelve",
              "body": "Las fracciones simples separan factores del denominador. La descomposición se verifica recombinando las fracciones."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En x>1, ¿qué descomposición tiene 2/(x²−1)?",
              "choices": [
                {
                  "t": "1/(x−1)+1/(x+1)",
                  "why": "La suma produce numerador 2x."
                },
                {
                  "t": "1/(x−1)−1/(x+1)",
                  "ok": true
                }
              ],
              "explain": "Al restar queda (x+1)−(x−1)=2."
            }
          ],
          "recap": [
            "Las fracciones simples separan factores del denominador. La descomposición se verifica recombinando las fracciones."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Área entre curvas y valor medio",
          "icon": "layers",
          "summary": "Entre x=0 y x=1, ¿qué área separa y=x e y=x²?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Área entre curvas y valor medio",
              "body": "Entre x=0 y x=1, ¿qué área separa y=x e y=x²?",
              "notebook": {
                "model": "Ambas se cruzan en los extremos. Dentro del intervalo x≥x². Integra la superior menos la inferior: [x²/2−x³/3] de 0 a 1 da 1/6.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Área entre curvas y valor medio",
              "kicker": "Cómo se resuelve",
              "body": "El valor medio de una función en [a,b] es la integral dividida entre b−a. El área geométrica exige separar intervalos al cambiar el signo de la diferencia."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuál es el valor medio de x² en [0,3]?",
              "answer": 3.0,
              "explain": "La integral vale [x³/3] de 0 a 3, que es 9. Divide por 3.",
              "wrong": [
                {
                  "v": 9.0,
                  "why": "9 es la integral, aún falta dividir entre la longitud del intervalo."
                }
              ]
            }
          ],
          "recap": [
            "El valor medio de una función en [a,b] es la integral dividida entre b−a. El área geométrica exige separar intervalos al cambiar el signo de la diferencia."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Área cuando las curvas cambian de orden",
          "icon": "layers",
          "summary": "Entre −1 y 1, ¿qué área separa y=x e y=0?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Área cuando las curvas cambian de orden",
              "body": "Entre −1 y 1, ¿qué área separa y=x e y=0?",
              "notebook": {
                "model": "Entre −1 y 0 la recta está debajo del eje; entre 0 y 1 está encima. Cada región es un triángulo de área 1/2. El área total es 1, aunque la integral de x sea cero.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Área cuando las curvas cambian de orden",
              "kicker": "Cómo se resuelve",
              "body": "Si las curvas intercambian su orden, divide el dominio en los cortes y suma áreas positivas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué área geométrica hay entre y=x e y=0 desde −2 hasta 1?",
              "choices": [
                {
                  "t": "−1,5",
                  "why": "La integral con signo cancela parte de la superficie."
                },
                {
                  "t": "2,5",
                  "ok": true
                }
              ],
              "explain": "A la izquierda hay un triángulo de área 2 y a la derecha otro de área 0,5."
            }
          ],
          "recap": [
            "Si las curvas intercambian su orden, divide el dominio en los cortes y suma áreas positivas."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Decidir entre acumulación neta, área y valor medio",
          "icon": "layers",
          "summary": "Decidir entre acumulación neta, área y valor medio",
          "steps": [
            {
              "type": "explain",
              "title": "Decidir entre acumulación neta, área y valor medio",
              "kicker": "Anticipa el primer paso",
              "body": "Una bomba tiene caudal neto f(t)=2t−2 durante tres horas. ¿Cuál es el cambio de volumen y cuál es el caudal medio?",
              "notebook": {
                "model": "Una primitiva es t²−2t. Evalúa de 0 a 3: 3 unidades de volumen. Divide entre las tres horas: caudal medio 1 unidad/h. Un valor negativo indicaba salida.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "¿Qué volumen total pasa en cualquiera de los dos sentidos durante esas tres horas?",
              "answer": 5,
              "hint": "Parte el intervalo en t=1, donde el caudal cambia de signo.",
              "explain": "De 0 a 1 sale 1 unidad. De 1 a 3 entran 4. El total que pasó es 1+4=5, aunque el cambio neto sea 3."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Con solo conocer el total neto y la duración, ¿puedes saber el caudal de la bomba exactamente a las dos horas?",
              "notebook": {
                "model": "No. Tanto el flujo constante 1 como 2t−2 dan el mismo neto en tres horas. En t=2 valen respectivamente 1 y 2.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "De 0 a 1 sale 1 unidad. De 1 a 3 entran 4. El total que pasó es 1+4=5, aunque el cambio neto sea 3."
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
