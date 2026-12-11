import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-multidimensional",
  "title": "Diferencial, jacobiano y teoremas locales",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "multivariable",
  "level": "Avanzado",
  "tagline": "Límites dependientes del camino · Diferencial total y jacobiano · Función inversa e implícita",
  "description": "Estudia xy/(x²+y²) cuando (x,y) se acerca a (0,0).",
  "chapters": [
    {
      "title": "Diferencial, jacobiano y teoremas locales",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Límites dependientes del camino",
          "icon": "layers",
          "summary": "Estudia xy/(x²+y²) cuando (x,y) se acerca a (0,0).",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Límites dependientes del camino",
              "body": "Estudia xy/(x²+y²) cuando (x,y) se acerca a (0,0).",
              "notebook": {
                "model": "Sobre el eje x el valor es cero. Por y=x vale 1/2 para x distinto de cero. Dos caminos con límites diferentes descartan el límite total.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Límites dependientes del camino",
              "kicker": "Cómo se resuelve",
              "body": "Un límite en varias variables debe coincidir para toda aproximación al punto. Comprobar unos pocos caminos iguales no demuestra existencia."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si dos caminos dan el mismo valor, ¿queda probado el límite?",
              "choices": [
                {
                  "t": "Sí",
                  "why": "Podría fallar a lo largo de una curva aún no examinada."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Una prueba positiva requiere un control para todos los puntos cercanos."
            }
          ],
          "recap": [
            "Un límite en varias variables debe coincidir para toda aproximación al punto. Comprobar unos pocos caminos iguales no demuestra existencia."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Diferencial total y jacobiano",
          "icon": "layers",
          "summary": "Para F(x,y)=(x²+y,xy), ¿cómo aproximas el efecto de un desplazamiento pequeño en (1,2)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Diferencial total y jacobiano",
              "body": "Para F(x,y)=(x²+y,xy), ¿cómo aproximas el efecto de un desplazamiento pequeño en (1,2)?",
              "notebook": {
                "model": "Las filas de derivadas parciales son (2x,1) y (y,x). En (1,2) el jacobiano tiene filas (2,1) y (2,1). Multiplica esa matriz por el desplazamiento para obtener el cambio de primer orden.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Diferencial total y jacobiano",
              "kicker": "Cómo se resuelve",
              "body": "El diferencial es la aplicación lineal que aproxima el incremento con error de orden menor que la longitud del paso. El jacobiano es su matriz en coordenadas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para el desplazamiento con Δx=0 y Δy=0,01, ¿cuál es el primer incremento de salida?",
              "choices": [
                {
                  "t": "0,01",
                  "ok": true
                },
                {
                  "t": "0,02",
                  "why": "El coeficiente de Δy en la primera fila vale 1."
                }
              ],
              "explain": "ΔF₁≈2Δx+Δy=0,01."
            }
          ],
          "recap": [
            "El diferencial es la aplicación lineal que aproxima el incremento con error de orden menor que la longitud del paso. El jacobiano es su matriz en coordenadas."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Función inversa e implícita",
          "icon": "layers",
          "summary": "Para F(x,y)=x²+y²−1, ¿puedes despejar y como función diferenciable de x cerca de (0,1)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Función inversa e implícita",
              "body": "Para F(x,y)=x²+y²−1, ¿puedes despejar y como función diferenciable de x cerca de (0,1)?",
              "notebook": {
                "model": "La derivada parcial respecto a y es 2y y allí vale 2. El teorema implícito da una función local única cerca de ese punto. Su derivada es −x/y y vale cero en (0,1).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Función inversa e implícita",
              "kicker": "Cómo se resuelve",
              "body": "Para una ecuación escalar de clase C¹, una parcial no nula en la variable a despejar permite resolver localmente. Para invertir una aplicación cuadrada C¹, basta un jacobiano invertible en el punto."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En (1,0) sobre el mismo círculo, ¿qué variable permite despejar directamente el teorema?",
              "choices": [
                {
                  "t": "y como función de x",
                  "why": "La parcial respecto a y es cero allí."
                },
                {
                  "t": "x como función de y",
                  "ok": true
                }
              ],
              "explain": "La parcial respecto a x vale 2, por lo que funciona intercambiar los papeles."
            }
          ],
          "recap": [
            "Para una ecuación escalar de clase C¹, una parcial no nula en la variable a despejar permite resolver localmente. Para invertir una aplicación cuadrada C¹, basta un jacobiano invertible en el punto."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Invertir localmente un cambio de coordenadas",
          "icon": "layers",
          "summary": "Invertir localmente un cambio de coordenadas",
          "steps": [
            {
              "type": "explain",
              "title": "F(x,y)=(x+y,x−y). Si observas (u,v)=(7,1), ¿cómo recuperas el punto de origen?",
              "body": "Suma u+v=2x y resta u−v=2y. Obtienes x=4 e y=3. El determinante de la matriz de F es −2 y el cambio tiene inversa en todo el plano.",
              "after": "En el teorema inverso un jacobiano no singular garantiza inversa local para una aplicación C¹ entre espacios de la misma dimensión. La conclusión general es local."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Para G(x,y)=(x²,y), ¿en qué punto garantiza el teorema una inversa local?",
              "choices": [
                {
                  "t": "(1,0)",
                  "ok": true
                },
                {
                  "t": "(0,1)",
                  "why": "En ese punto el determinante 2x es cero."
                }
              ],
              "explain": "El determinante de DG es 2x. En (1,0) vale 2 y no se anula."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "G tiene determinante no nulo para x≠0. ¿Es inyectiva en todo ese dominio?",
              "choices": [
                {
                  "t": "No: (1,2) y (−1,2) dan la misma salida",
                  "ok": true
                },
                {
                  "t": "Sí, basta el determinante no nulo en todos esos puntos",
                  "why": "El criterio es local; no compara puntos lejanos o ramas distintas."
                }
              ],
              "explain": "Ambos dan (1,2). Restringirse a x>0 permite recuperar la rama positiva."
            }
          ],
          "recap": [
            "En el teorema inverso un jacobiano no singular garantiza inversa local para una aplicación C¹ entre espacios de la misma dimensión. La conclusión general es local."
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
