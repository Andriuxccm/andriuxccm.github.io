import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-probabilidad",
  "title": "Variables aleatorias, transformaciones y teoremas límite",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "distributions",
  "level": "Avanzado",
  "tagline": "De distribución a densidad · Covarianza e independencia · Ley de los grandes números y TCL",
  "description": "Una variable X uniforme en [0,1] se transforma en Y=X². ¿Sigue siendo uniforme?",
  "chapters": [
    {
      "title": "Variables aleatorias, transformaciones y teoremas límite",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "De distribución a densidad",
          "icon": "layers",
          "summary": "Una variable X uniforme en [0,1] se transforma en Y=X². ¿Sigue siendo uniforme?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "De distribución a densidad",
              "body": "Una variable X uniforme en [0,1] se transforma en Y=X². ¿Sigue siendo uniforme?",
              "notebook": {
                "model": "Para 0≤y≤1, Y≤y equivale a X≤√y. Así Fᵧ(y)=√y. Su derivada en el interior es 1/(2√y), con más masa cerca de cero.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "De distribución a densidad",
              "kicker": "Cómo se resuelve",
              "body": "La función de distribución F(y) es la probabilidad de obtener un valor menor o igual que y. Cuando hay densidad, se recupera integrando la densidad hasta y."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuánto vale P(Y≤1/4)?",
              "answer": 0.5,
              "explain": "X²≤1/4 equivale a X≤1/2 porque X es no negativa.",
              "wrong": [
                {
                  "v": 0.25,
                  "why": "La variable transformada no conserva la uniformidad."
                }
              ]
            }
          ],
          "recap": [
            "La función de distribución F(y) es la probabilidad de obtener un valor menor o igual que y. Cuando hay densidad, se recupera integrando la densidad hasta y."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Covarianza e independencia",
          "icon": "layers",
          "summary": "Sea X uniforme en −1,0,1 e Y=X². ¿Pueden depender teniendo covarianza cero?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Covarianza e independencia",
              "body": "Sea X uniforme en −1,0,1 e Y=X². ¿Pueden depender teniendo covarianza cero?",
              "notebook": {
                "model": "E[X]=0 y E[XY]=E[X³]=0 por simetría. La covarianza es cero. Sin embargo, conocer X determina Y. Por ejemplo, dado X=0 sabemos que Y=0.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Covarianza e independencia",
              "kicker": "Cómo se resuelve",
              "body": "La independencia factoriza las probabilidades conjuntas. Con segundos momentos finitos implica covarianza cero; la implicación inversa falla."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si una pareja tiene covarianza no nula y segundos momentos finitos, ¿puede ser independiente?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, si la dependencia no es lineal",
                  "why": "La independencia obliga a covarianza cero."
                }
              ],
              "explain": "Es la contraposición de la implicación válida."
            }
          ],
          "recap": [
            "La independencia factoriza las probabilidades conjuntas. Con segundos momentos finitos implica covarianza cero; la implicación inversa falla."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Ley de los grandes números y TCL",
          "icon": "layers",
          "summary": "Una moneda equilibrada da 1 por cara y 0 por cruz. ¿Qué describen dos teoremas distintos sobre su media muestral?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Ley de los grandes números y TCL",
              "body": "Una moneda equilibrada da 1 por cara y 0 por cruz. ¿Qué describen dos teoremas distintos sobre su media muestral?",
              "notebook": {
                "model": "Con lanzamientos independientes, la media se acerca a 1/2 por la ley de los grandes números. El teorema central del límite describe la forma aproximadamente normal de sus fluctuaciones tras centrar y escalar.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Ley de los grandes números y TCL",
              "kicker": "Cómo se resuelve",
              "body": "Para observaciones i.i.d. de varianza σ² finita y positiva, el error estándar de la media es σ/√n. El TCL concierne al error estandarizado."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Al multiplicar n por cuatro, ¿qué ocurre con el error estándar?",
              "choices": [
                {
                  "t": "Se divide por cuatro",
                  "why": "El tamaño aparece bajo una raíz."
                },
                {
                  "t": "Se divide por dos",
                  "ok": true
                }
              ],
              "explain": "σ/√(4n)=(σ/√n)/2."
            }
          ],
          "recap": [
            "Para observaciones i.i.d. de varianza σ² finita y positiva, el error estándar de la media es σ/√n. El TCL concierne al error estandarizado."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Transformaciones con dos preimágenes",
          "icon": "layers",
          "summary": "Transformaciones con dos preimágenes",
          "steps": [
            {
              "type": "explain",
              "title": "Ahora X es uniforme en [−1,1] e Y=X². ¿Cuánto vale P(Y≤1/4)?",
              "body": "La desigualdad equivale a −1/2≤X≤1/2. Ese intervalo mide 1 dentro de un soporte de longitud 2; la probabilidad es 1/2. Para 0≤y≤1 la longitud favorable es 2√y y Fᵧ(y)=√y.",
              "after": "Una transformación no inyectiva puede exigir recoger varias ramas de la preimagen. Normalizar por la longitud total es válido en una uniforme."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Si en cambio Y=abs(X), ¿cuál es P(Y≤1/4)?",
              "choices": [
                {
                  "t": "1/4",
                  "ok": true
                },
                {
                  "t": "1/2",
                  "why": "El intervalo favorable mide 1/2 y el soporte total mide 2."
                }
              ],
              "explain": "El suceso es −1/4≤X≤1/4. Su longitud es 1/2 y su probabilidad es esa longitud dividida por 2."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "¿Conoces la distribución de X solo por saber que X² tiene esta distribución?",
              "choices": [
                {
                  "t": "No; se ha perdido información del signo",
                  "ok": true
                },
                {
                  "t": "Sí, elevar al cuadrado es invertible",
                  "why": "Las entradas opuestas tienen la misma imagen."
                }
              ],
              "explain": "Un X no negativo uniforme en [0,1] y el X simétrico del ejemplo producen la misma distribución de los cuadrados."
            }
          ],
          "recap": [
            "Una transformación no inyectiva puede exigir recoger varias ramas de la preimagen. Normalizar por la longitud total es válido en una uniforme."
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
