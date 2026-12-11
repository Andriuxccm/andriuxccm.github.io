import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-combinatoria",
  "title": "Recuentos dobles y funciones generadoras",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "counting",
  "level": "Avanzado",
  "tagline": "Contar marcando un miembro · Coeficientes y restricciones · Multinomiales y repetición",
  "description": "De n personas eliges un equipo de k y designas a una portavoz. ¿Qué dos órdenes de elección dan la misma cuenta?",
  "chapters": [
    {
      "title": "Recuentos dobles y funciones generadoras",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Contar marcando un miembro",
          "icon": "layers",
          "summary": "De n personas eliges un equipo de k y designas a una portavoz. ¿Qué dos órdenes de elección dan la misma cuenta?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Contar marcando un miembro",
              "body": "De n personas eliges un equipo de k y designas a una portavoz. ¿Qué dos órdenes de elección dan la misma cuenta?",
              "notebook": {
                "model": "Se puede elegir el equipo y después una de sus k integrantes. También se puede elegir primero una portavoz entre n y completar el equipo con k−1 de las otras n−1. Ambas rutas cuentan los mismos equipos marcados.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Contar marcando un miembro",
              "kicker": "Cómo se resuelve",
              "body": "Un doble conteo demuestra una identidad al enumerar el mismo conjunto de dos formas."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Con 5 personas, equipos de 3 y portavoz, ¿cuántas posibilidades hay?",
              "answer": 30.0,
              "explain": "Hay 10 equipos y 3 posibles portavoces por equipo.",
              "wrong": [
                {
                  "v": 10.0,
                  "why": "10 cuenta los equipos sin marcar portavoz."
                }
              ]
            }
          ],
          "recap": [
            "Un doble conteo demuestra una identidad al enumerar el mismo conjunto de dos formas."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Coeficientes y restricciones",
          "icon": "layers",
          "summary": "¿Cuántas parejas ordenadas de enteros (a,b) con 0≤a,b≤2 suman 3?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Coeficientes y restricciones",
              "body": "¿Cuántas parejas ordenadas de enteros (a,b) con 0≤a,b≤2 suman 3?",
              "notebook": {
                "model": "Forma (1+x+x²)². Elegir xᵃ en un factor y xᵇ en el otro produce x^(a+b). El coeficiente de x³ es 2: (1,2) y (2,1).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Coeficientes y restricciones",
              "kicker": "Cómo se resuelve",
              "body": "Una función generadora codifica una sucesión en sus coeficientes. Multiplicar combina elecciones independientes sumando sus tamaños."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para tres dados de valores 0 o 1, ¿qué coeficiente de (1+x)³ cuenta suma 2?",
              "choices": [
                {
                  "t": "El de x², que vale 3",
                  "ok": true
                },
                {
                  "t": "El de x³, que vale 1",
                  "why": "El exponente buscado es la suma objetivo, no el número de dados."
                }
              ],
              "explain": "Las elecciones son 110, 101 y 011."
            }
          ],
          "recap": [
            "Una función generadora codifica una sucesión en sus coeficientes. Multiplicar combina elecciones independientes sumando sus tamaños."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Multinomiales y repetición",
          "icon": "layers",
          "summary": "¿Cuántas ordenaciones distintas tiene AABBC?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Multinomiales y repetición",
              "body": "¿Cuántas ordenaciones distintas tiene AABBC?",
              "notebook": {
                "model": "Hay 5! órdenes si distingues las copias. Intercambiar las dos A o las dos B no cambia la palabra visible. Divide 120 entre 2! y entre 2!: salen 30.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Multinomiales y repetición",
              "kicker": "Cómo se resuelve",
              "body": "El coeficiente multinomial divide el factorial total por cada factorial de multiplicidad."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuántas palabras distintas se forman con AAABC?",
              "answer": 20.0,
              "explain": "5!/3!=20.",
              "wrong": [
                {
                  "v": 60.0,
                  "why": "Las tres A se pueden permutar de 6 maneras sin cambiar la palabra."
                }
              ]
            }
          ],
          "recap": [
            "El coeficiente multinomial divide el factorial total por cada factorial de multiplicidad."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Traducir un reparto a coeficientes",
          "icon": "layers",
          "summary": "Traducir un reparto a coeficientes",
          "steps": [
            {
              "type": "explain",
              "title": "Dos cajas distintas admiten de 0 a 3 fichas enteras cada una. ¿Cuántas distribuciones ponen cuatro fichas entre ambas?",
              "body": "Asocia 1+x+x²+x³ a cada caja. En su producto busca x⁴. Las elecciones son (1,3), (2,2) y (3,1), así que el coeficiente vale 3.",
              "after": "El exponente registra la cantidad; el coeficiente cuenta las elecciones que producen esa cantidad. Etiquetar las cajas mantiene el orden."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Si la primera caja exige al menos dos fichas, ¿qué distribuciones quedan?",
              "choices": [
                {
                  "t": "Dos: (2,2) y (3,1)",
                  "ok": true
                },
                {
                  "t": "Una: (2,2)",
                  "why": "La primera admite también tres."
                }
              ],
              "explain": "El primer componente debe valer 2 o 3 y el segundo completa la suma a 4."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Se olvida indicar si las dos cajas se distinguen. ¿Está determinado el número de repartos de cuatro fichas con la restricción inicial?",
              "choices": [
                {
                  "t": "No: hay tres etiquetados y dos sin etiquetas",
                  "ok": true
                },
                {
                  "t": "Sí, siempre tres",
                  "why": "Sin etiquetas (1,3) y (3,1) representan el mismo reparto."
                }
              ],
              "explain": "Aclara la identidad de las cajas antes de usar el producto o de identificar casos por simetría."
            }
          ],
          "recap": [
            "El exponente registra la cantidad; el coeficiente cuenta las elecciones que producen esa cantidad. Etiquetar las cajas mantiene el orden."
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
