import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "puente-demostraciones",
  "title": "Taller de demostración, definiciones y contraejemplos",
  "stage": "Puente universitario",
  "standalone": true,
  "subject": "math",
  "cover": "logic",
  "level": "Avanzado",
  "tagline": "Una definición con dos condiciones · Contraposición y recíproco · Inducción fuerte",
  "description": "Para ser mínimo de A, un número debe pertenecer a A y no superar a ninguno de sus elementos. ¿Por qué 0 no es mínimo de (0,1)?",
  "chapters": [
    {
      "title": "Taller de demostración, definiciones y contraejemplos",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Una definición con dos condiciones",
          "icon": "layers",
          "summary": "Para ser mínimo de A, un número debe pertenecer a A y no superar a ninguno de sus elementos. ¿Por qué 0 no es mínimo de (0,1)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Una definición con dos condiciones",
              "body": "Para ser mínimo de A, un número debe pertenecer a A y no superar a ninguno de sus elementos. ¿Por qué 0 no es mínimo de (0,1)?",
              "notebook": {
                "model": "0 cumple la comparación con todos sus elementos, pero 0 no pertenece al intervalo. De hecho ningún miembro es mínimo: para cada a del intervalo, a/2 también pertenece y es menor.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Una definición con dos condiciones",
              "kicker": "Cómo se resuelve",
              "body": "Un contraejemplo a una condición necesaria puede mantener todas las demás. El ínfimo exige ser la mayor cota inferior y puede quedar fuera del conjunto."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Tiene mínimo el conjunto de números reales x con 2≤x<3?",
              "choices": [
                {
                  "t": "No, porque falta 3",
                  "why": "El extremo que falta es el superior; para el mínimo interesa el inferior."
                },
                {
                  "t": "Sí, 2",
                  "ok": true
                }
              ],
              "explain": "2 pertenece y ningún elemento es menor que 2."
            }
          ],
          "recap": [
            "Un contraejemplo a una condición necesaria puede mantener todas las demás. El ínfimo exige ser la mayor cota inferior y puede quedar fuera del conjunto."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Contraposición y recíproco",
          "icon": "layers",
          "summary": "Para n entero, si n² es par, ¿cómo probar que n es par sin extraer una raíz?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Contraposición y recíproco",
              "body": "Para n entero, si n² es par, ¿cómo probar que n es par sin extraer una raíz?",
              "notebook": {
                "model": "Demuestra la contraposición. Si n es impar, escríbelo 2k+1. Su cuadrado es 2(2k²+2k)+1 y es impar. Por tanto n² par obliga a n par.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Contraposición y recíproco",
              "kicker": "Cómo se resuelve",
              "body": "La contraposición de P implica Q es «si no Q, entonces no P». El recíproco intercambia hipótesis y conclusión y exige prueba propia."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuál es la contraposición de «si es múltiplo de 4, es par»?",
              "choices": [
                {
                  "t": "Si es impar, no es múltiplo de 4",
                  "ok": true
                },
                {
                  "t": "Si es par, es múltiplo de 4",
                  "why": "Ese es el recíproco; 6 lo refuta."
                }
              ],
              "explain": "Negamos conclusión e hipótesis e invertimos el orden."
            }
          ],
          "recap": [
            "La contraposición de P implica Q es «si no Q, entonces no P». El recíproco intercambia hipótesis y conclusión y exige prueba propia."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Inducción fuerte",
          "icon": "layers",
          "summary": "¿Por qué todo entero n≥2 puede descomponerse en factores primos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Inducción fuerte",
              "body": "¿Por qué todo entero n≥2 puede descomponerse en factores primos?",
              "notebook": {
                "model": "2 es primo. Supón resueltos los enteros desde 2 hasta n−1. Si n es primo, ya está. Si es compuesto, escribe n=ab con 2≤a,b<n. Aplica la hipótesis a ambos factores y reúne sus descomposiciones.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Inducción fuerte",
              "kicker": "Cómo se resuelve",
              "body": "En la inducción fuerte se permite usar todos los casos menores ya cubiertos. Una prueba de existencia no prueba por sí sola unicidad."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Por qué bastan las hipótesis para los dos factores de un número compuesto?",
              "choices": [
                {
                  "t": "Porque ambos factores son necesariamente primos",
                  "why": "Por ejemplo 36=4·9 usa dos factores compuestos."
                },
                {
                  "t": "Porque ambos son menores que él y al menos 2",
                  "ok": true
                }
              ],
              "explain": "El paso inductivo solo necesita que estén dentro del intervalo ya demostrado."
            }
          ],
          "recap": [
            "En la inducción fuerte se permite usar todos los casos menores ya cubiertos. Una prueba de existencia no prueba por sí sola unicidad."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Calcular exactamente y contrastar",
          "icon": "layers",
          "summary": "Quieres comprobar con un ordenador la conjetura de que 1+3+…+(2n−1)=n². ¿Cómo separarías experimentación y prueba?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Calcular exactamente y contrastar",
              "body": "Quieres comprobar con un ordenador la conjetura de que 1+3+…+(2n−1)=n². ¿Cómo separarías experimentación y prueba?",
              "notebook": {
                "model": "En una hoja escribe n en A1 y genera los primeros n impares; suma la columna y compara con A1². En Python contrasta sum(range(1,2*n,2)) con n**2. En un sistema simbólico desarrolla n²+(2n+1)−(n+1)²: da cero y justifica el paso inductivo, con base n=1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Calcular exactamente y contrastar",
              "kicker": "Cómo se resuelve",
              "body": "Un caso de prueba detecta fallos para entradas concretas. Una identidad algebraica con sus hipótesis puede justificar infinitos casos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Un programa da igualdad hasta n=10000. ¿Qué necesitas para concluir que vale para todo n positivo?",
              "choices": [
                {
                  "t": "Justificar el caso inicial y el paso de n a n+1",
                  "ok": true
                },
                {
                  "t": "Añadir un cero más al límite de pruebas",
                  "why": "Un límite finito sigue dejando casos abiertos."
                }
              ],
              "explain": "La identidad del paso y el principio de inducción extienden el resultado a todos los enteros positivos."
            }
          ],
          "recap": [
            "Un caso de prueba detecta fallos para entradas concretas. Una identidad algebraica con sus hipótesis puede justificar infinitos casos."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Demostrar existencia y unicidad por separado",
          "icon": "layers",
          "summary": "Demostrar existencia y unicidad por separado",
          "steps": [
            {
              "type": "explain",
              "title": "¿Por qué hay exactamente un real x con 3x+2=11?",
              "body": "Para existencia propone x=3 y comprueba la igualdad. Para unicidad, si u y v la cumplen entonces 3u+2=3v+2. Restar y dividir por 3 da u=v.",
              "after": "Existencia pide al menos un objeto. Unicidad afirma que dos objetos cualesquiera que cumplan la condición deben coincidir."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "¿Sustituir x=2 en x²=4 demuestra que hay una única solución real?",
              "choices": [
                {
                  "t": "No, solo prueba existencia",
                  "ok": true
                },
                {
                  "t": "Sí, si la sustitución da 4",
                  "why": "También −2 da 4."
                }
              ],
              "explain": "Comprobar el candidato 2 sí exhibe una solución. El candidato −2 cumple también la ecuación y refuta la unicidad."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Para cada real b, ¿cuál es el dato que falta al afirmar que ax=b tiene exactamente una solución para todo b?",
              "choices": [
                {
                  "t": "Que a sea distinto de cero",
                  "ok": true
                },
                {
                  "t": "Que b sea positivo",
                  "why": "Si a≠0, b puede tener cualquier signo."
                }
              ],
              "explain": "Con a=0, b=0 da muchas soluciones y b≠0 ninguna. Con a≠0 el candidato b/a existe y es único."
            }
          ],
          "recap": [
            "Existencia pide al menos un objeto. Unicidad afirma que dos objetos cualesquiera que cumplan la condición deben coincidir."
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
