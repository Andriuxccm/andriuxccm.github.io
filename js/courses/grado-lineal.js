import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-lineal",
  "title": "Álgebra lineal: núcleo, cociente, dualidad y forma canónica",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "linalg",
  "level": "Avanzado",
  "tagline": "Núcleo, imagen y rango · Cociente y suma directa · Cambio de base y dual",
  "description": "La aplicación T(x,y,z)=(x+y,z) va de tres a dos dimensiones. ¿Qué entradas se pierden por completo?",
  "chapters": [
    {
      "title": "Álgebra lineal: núcleo, cociente, dualidad y forma canónica",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Núcleo, imagen y rango",
          "icon": "layers",
          "summary": "La aplicación T(x,y,z)=(x+y,z) va de tres a dos dimensiones. ¿Qué entradas se pierden por completo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Núcleo, imagen y rango",
              "body": "La aplicación T(x,y,z)=(x+y,z) va de tres a dos dimensiones. ¿Qué entradas se pierden por completo?",
              "notebook": {
                "model": "Iguala la salida a (0,0): z=0 e y=−x. El núcleo es la recta generada por (1,−1,0). Cualquier salida (a,b) se obtiene con (a,0,b), luego la imagen tiene dimensión 2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Núcleo, imagen y rango",
              "kicker": "Cómo se resuelve",
              "body": "La nulidad es la dimensión del núcleo. El teorema rango–nulidad expresa dimensión del dominio igual a rango más nulidad en dimensión finita."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si una aplicación de dimensión 5 tiene núcleo de dimensión 2, ¿cuál es su rango?",
              "choices": [
                {
                  "t": "2",
                  "why": "La dimensión del núcleo cuenta direcciones anuladas."
                },
                {
                  "t": "3",
                  "ok": true
                }
              ],
              "explain": "Resta 2 a la dimensión 5 del dominio."
            }
          ],
          "recap": [
            "La nulidad es la dimensión del núcleo. El teorema rango–nulidad expresa dimensión del dominio igual a rango más nulidad en dimensión finita."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Cociente y suma directa",
          "icon": "layers",
          "summary": "Identifica en el plano los puntos cuya diferencia sea horizontal. ¿Cómo describirías cada clase?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cociente y suma directa",
              "body": "Identifica en el plano los puntos cuya diferencia sea horizontal. ¿Cómo describirías cada clase?",
              "notebook": {
                "model": "Los puntos comparten coordenada y. Cada recta horizontal es una clase y el cociente se identifica con una recta. La recta vertical selecciona un representante por clase.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cociente y suma directa",
              "kicker": "Cómo se resuelve",
              "body": "V=U⊕W significa que todo vector se escribe de manera única como u+w con u en U y w en W. El cociente V/U identifica diferencias que pertenecen a U."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Descomponen el plano en suma directa dos rectas idénticas por el origen?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, porque sus dimensiones suman dos",
                  "why": "Coinciden, así que los vectores que generan siguen en una recta."
                }
              ],
              "explain": "La intersección debe ser solo el vector cero y la suma debe cubrir todo el plano."
            }
          ],
          "recap": [
            "V=U⊕W significa que todo vector se escribe de manera única como u+w con u en U y w en W. El cociente V/U identifica diferencias que pertenecen a U."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Cambio de base y dual",
          "icon": "layers",
          "summary": "En la base b₁=(1,1), b₂=(1,−1), ¿cuáles son las coordenadas del vector (4,2)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cambio de base y dual",
              "body": "En la base b₁=(1,1), b₂=(1,−1), ¿cuáles son las coordenadas del vector (4,2)?",
              "notebook": {
                "model": "Plantea (a+b,a−b)=(4,2). Al sumar sale 2a=6 y al restar 2b=2. Las coordenadas son (3,1).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cambio de base y dual",
              "kicker": "Cómo se resuelve",
              "body": "La base dual consta de funcionales que extraen cada coordenada respecto de la base elegida. Aquí el primero envía (x,y) a (x+y)/2."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuánto vale el segundo funcional dual en (6,2)?",
              "answer": 2.0,
              "explain": "El segundo es (x−y)/2 y da 2.",
              "wrong": [
                {
                  "v": 4.0,
                  "why": "4 es la primera coordenada en esta base."
                }
              ]
            }
          ],
          "recap": [
            "La base dual consta de funcionales que extraen cada coordenada respecto de la base elegida. Aquí el primero envía (x,y) a (x+y)/2."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Cuando no hay base de autovectores",
          "icon": "layers",
          "summary": "La matriz tiene filas (1,1) y (0,1). Su único autovalor es 1. ¿Es diagonalizable?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cuando no hay base de autovectores",
              "body": "La matriz tiene filas (1,1) y (0,1). Su único autovalor es 1. ¿Es diagonalizable?",
              "notebook": {
                "model": "Resta la identidad y resuelve el núcleo. Resulta y=0, una sola dirección propia. Una base del plano exigiría dos autovectores independientes.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cuando no hay base de autovectores",
              "kicker": "Cómo se resuelve",
              "body": "Un bloque de Jordan conserva el autovalor en la diagonal y enlaza vectores generalizados cuando faltan autovectores ordinarios."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Tiene la identidad 2×2 el mismo problema por repetir el autovalor 1?",
              "choices": [
                {
                  "t": "No, todo vector no nulo es propio",
                  "ok": true
                },
                {
                  "t": "Sí, todo autovalor doble impide diagonalizar",
                  "why": "Repetir un autovalor no determina la dimensión de su espacio propio."
                }
              ],
              "explain": "La identidad admite cualquier base de autovectores."
            }
          ],
          "recap": [
            "Un bloque de Jordan conserva el autovalor en la diagonal y enlaza vectores generalizados cuando faltan autovectores ordinarios."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Completar una cadena de Jordan",
          "icon": "layers",
          "summary": "Completar una cadena de Jordan",
          "steps": [
            {
              "type": "explain",
              "title": "Sea T(x,y)=(x+y,y). Para e₁=(1,0), busca v con (T−I)v=e₁.",
              "body": "Calcula (T−I)(a,b)=(b,0), así que b=1 y a puede elegirse cero. T(e₂)=e₂+e₁. En la base (e₁,e₂) se ve la diagonal 1 y el enlace superior.",
              "after": "Un vector propio cumple (T−λI)v=0. Un vector generalizado puede anularse solo después de aplicar una potencia mayor."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "¿Cuál es (T−I)²e₂?",
              "choices": [
                {
                  "t": "El vector cero",
                  "ok": true
                },
                {
                  "t": "e₁",
                  "why": "Una primera aplicación ya da e₁, que pertenece al núcleo."
                }
              ],
              "explain": "Aplicar T−I una vez lleva e₂ a e₁; aplicarlo otra vez a un vector del núcleo da cero."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Si solo sabes que una matriz real 2×2 tiene polinomio característico (t−1)², ¿sabes si se diagonaliza?",
              "choices": [
                {
                  "t": "No: la identidad y este bloque tienen el mismo polinomio",
                  "ok": true
                },
                {
                  "t": "Sí, toda raíz repetida lo impide",
                  "why": "La identidad tiene una base completa de autovectores."
                }
              ],
              "explain": "Hay que determinar la dimensión del núcleo de T−I; dos direcciones independientes bastan."
            }
          ],
          "recap": [
            "Un vector propio cumple (T−λI)v=0. Un vector generalizado puede anularse solo después de aplicar una potencia mayor."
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
