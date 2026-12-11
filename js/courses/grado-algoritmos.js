import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-algoritmos",
  "title": "Demostrar algoritmos y medir su coste",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "algorithms",
  "level": "Avanzado",
  "tagline": "Invariante y terminación · Coste temporal y espacial · Experimentos aleatorizados reproducibles",
  "description": "Un algoritmo suma una lista recorriéndola con un acumulador inicial cero. ¿Qué debes demostrar sobre el valor tras k iteraciones?",
  "chapters": [
    {
      "title": "Demostrar algoritmos y medir su coste",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Invariante y terminación",
          "icon": "layers",
          "summary": "Un algoritmo suma una lista recorriéndola con un acumulador inicial cero. ¿Qué debes demostrar sobre el valor tras k iteraciones?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Invariante y terminación",
              "body": "Un algoritmo suma una lista recorriéndola con un acumulador inicial cero. ¿Qué debes demostrar sobre el valor tras k iteraciones?",
              "notebook": {
                "model": "El invariante afirma que el acumulador contiene la suma de los primeros k elementos. Es cierto para k=0. Añadir el siguiente preserva la afirmación para k+1. Al terminar k=n, obtienes la suma completa.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Invariante y terminación",
              "kicker": "Cómo se resuelve",
              "body": "La corrección parcial justifica el resultado si se termina. Una variante entera no negativa que disminuye puede demostrar terminación."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si un bucle conserva su invariante pero nunca avanza el índice, ¿se ha probado corrección total?",
              "choices": [
                {
                  "t": "Sí",
                  "why": "Mantener una propiedad no garantiza llegar al final."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Añade una prueba de terminación, por ejemplo que n−k disminuye en cada iteración."
            }
          ],
          "recap": [
            "La corrección parcial justifica el resultado si se termina. Una variante entera no negativa que disminuye puede demostrar terminación."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Coste temporal y espacial",
          "icon": "layers",
          "summary": "Una búsqueda binaria parte de 1024 candidatos ordenados y tras cada comparación descarta aproximadamente la mitad. ¿Por qué su coste crece logarítmicamente?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Coste temporal y espacial",
              "body": "Una búsqueda binaria parte de 1024 candidatos ordenados y tras cada comparación descarta aproximadamente la mitad. ¿Por qué su coste crece logarítmicamente?",
              "notebook": {
                "model": "Después de k reducciones quedan unos 1024/2ᵏ candidatos. Diez reducciones bastan para pasar a uno; puede quedar una comprobación final según implementación. Un bucle iterativo guarda solo unos índices.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Coste temporal y espacial",
              "kicker": "Cómo se resuelve",
              "body": "La notación O describe una cota asintótica de recursos respecto del tamaño de entrada. Tiempo y memoria se analizan por separado."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Puede aplicarse sin más la búsqueda binaria a una lista desordenada?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, mientras haya un punto medio",
                  "why": "La comparación ya no permite descartar una mitad completa."
                }
              ],
              "explain": "La prueba de corrección usa la monotonía del orden."
            }
          ],
          "recap": [
            "La notación O describe una cota asintótica de recursos respecto del tamaño de entrada. Tiempo y memoria se analizan por separado."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Experimentos aleatorizados reproducibles",
          "icon": "layers",
          "summary": "Dos simulaciones de muestreo dan medias distintas con el mismo código. ¿Cómo haces que la comparación sea interpretable?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Experimentos aleatorizados reproducibles",
              "body": "Dos simulaciones de muestreo dan medias distintas con el mismo código. ¿Cómo haces que la comparación sea interpretable?",
              "notebook": {
                "model": "Registra semilla, generador, tamaño muestral y versión del entorno. Repite con varias semillas para estimar la variabilidad. Compara también con un caso pequeño cuyo valor exacto conozcas.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Experimentos aleatorizados reproducibles",
              "kicker": "Cómo se resuelve",
              "body": "Reproducibilidad permite reconstruir el experimento. Un resultado repetible con una sola semilla puede seguir siendo sesgado."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Basta fijar una semilla para demostrar que el algoritmo genera la distribución correcta?",
              "choices": [
                {
                  "t": "Sí",
                  "why": "Repetir exactamente un error no corrige su distribución."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Justifica la ley del generador y contrasta sus consecuencias en varios casos."
            }
          ],
          "recap": [
            "Reproducibilidad permite reconstruir el experimento. Un resultado repetible con una sola semilla puede seguir siendo sesgado."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Calcular coste esperado de una búsqueda aleatoria",
          "icon": "layers",
          "summary": "Calcular coste esperado de una búsqueda aleatoria",
          "steps": [
            {
              "type": "explain",
              "title": "Hay n fichas y una está marcada. Si eliges una al azar, la devuelves y repites independientemente, ¿cuántas elecciones esperas hacer hasta acertar?",
              "body": "La probabilidad de acierto por intento es p=1/n. Sea E la espera media. Gastas un intento y, si fallas, vuelves al mismo problema: E=1+(1−p)E. Despeja E=1/p=n.",
              "after": "El coste esperado promedia sobre la aleatoriedad del algoritmo. El peor caso y la posibilidad de establecer una cota determinista son preguntas distintas."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Con cuatro fichas, ¿qué probabilidad hay de fallar las dos primeras elecciones?",
              "choices": [
                {
                  "t": "9/16",
                  "ok": true
                },
                {
                  "t": "1/2",
                  "why": "Cada fallo vale 3/4 y los dos intentos con reposición son independientes."
                }
              ],
              "explain": "La probabilidad de fallar un intento es 3/4. Con reposición independiente, dos fallos tienen probabilidad (3/4)²=9/16."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "¿Garantiza E=4 encontrar la ficha en los primeros cuatro intentos?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí",
                  "why": "La media no es un tope."
                }
              ],
              "explain": "La probabilidad de cuatro fallos seguidos es (3/4)⁴, que es positiva."
            }
          ],
          "recap": [
            "El coste esperado promedia sobre la aleatoriedad del algoritmo. El peor caso y la posibilidad de establecer una cota determinista son preguntas distintas."
          ]
        },
        {
          "id": "proyecto-razonado",
          "icon": "layers",
          "summary": "Tres decisiones que requieren prueba y medición",
          "title": "Tres decisiones que requieren prueba y medición",
          "steps": [
            {
              "type": "explain",
              "title": "¿Sirve la búsqueda cuando hay repetidos?",
              "body": "En una lista ordenada [2,4,4,4,7] se pide el primer índice con valor al menos 4, empezando en 0. Compara escanear desde el principio con buscar por mitades. Para la segunda estrategia usa [lo,hi) con lo=0 y hi=n y m=⌊(lo+hi)/2⌋. Si a[m]<4 avanza lo=m+1 y en otro caso baja hi=m. Traza el algoritmo y prueba el caso de una lista vacía.",
              "notebook": {
                "model": "El primer m es 2, luego hi=2. El segundo es 1, luego hi=1. El tercero es 0 y a[0]=2, así que lo=1. Devuelve 1. Mantén todos los índices menores que lo por debajo del umbral y todos los mayores o iguales a hi por encima o iguales. Cada comparación acorta el intervalo. Con lista vacía lo=hi=0 y devuelve n como posición de inserción. Un escaneo también es correcto y en el peor caso revisa n elementos, frente a O(log n) comparaciones por mitades con acceso indexado.",
                "criteria": "Comprueba el primer repetido, enuncia qué se sabe a ambos lados, demuestra terminación y distingue comparaciones de coste de acceso."
              }
            },
            {
              "type": "explain",
              "title": "¿Qué harías si la memoria es escasa?",
              "body": "Recibes [4,1,4,2,1] y quieres decidir si hay repetidos. Compara usar un conjunto con ordenar y examinar vecinos. Recorre ambas estrategias, indica qué garantía de tiempo puedes ofrecer si el conjunto es una tabla hash y qué harías si debes conservar el orden original.",
              "notebook": {
                "model": "Con conjunto lees 4 y 1 como nuevos y detectas el segundo 4. Con ordenación obtienes [1,1,2,4,4] y los vecinos revelan la repetición. Una tabla hash con operaciones de coste esperado constante permite tiempo esperado O(n) y espacio adicional O(n). Con ordenación por montículo in situ tienes O(n log n) en el peor caso y O(1) adicional, pero cambias el orden. Para preservarlo puedes ordenar una copia, a costa de O(n) de memoria.",
                "criteria": "Explica por qué basta mirar vecinos tras ordenar, separa coste esperado y peor caso y justifica qué opción conserva el dato original."
              }
            },
            {
              "type": "explain",
              "title": "¿Una implementación escala mejor?",
              "body": "Para tamaños n=100,200,400 un programa A hace 5100,20200,80400 comparaciones y B hace 700,1600,3600. Ambos devuelven el mismo resultado en esos tres casos. Compara los factores al duplicar n, propone un modelo de trabajo para cada uno y diseña una prueba de corrección independiente.",
              "notebook": {
                "model": "Los cocientes de A son aproximadamente 3,96 y 3,98, compatibles con coste cuadrático. Los de B son 2,29 y 2,25, compatibles con crecimiento algo superior al lineal como n log n. Tres puntos no demuestran una clase asintótica. Analiza el código para justificar una cota. Para comprobar resultados, genera casos pequeños que puedas resolver por enumeración y contrasta con esa referencia, incluyendo entradas vacías y repetidas. Registra generador, semilla y contadores.",
                "criteria": "Calcula los cocientes, presenta los modelos como hipótesis y explica cómo distinguirías una prueba de corrección de un experimento de rendimiento."
              }
            }
          ],
          "recap": [
            "Comprueba el primer repetido, enuncia qué se sabe a ambos lados, demuestra terminación y distingue comparaciones de coste de acceso.",
            "Explica por qué basta mirar vecinos tras ordenar, separa coste esperado y peor caso y justifica qué opción conserva el dato original.",
            "Calcula los cocientes, presenta los modelos como hipótesis y explica cómo distinguirías una prueba de corrección de un experimento de rendimiento."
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
