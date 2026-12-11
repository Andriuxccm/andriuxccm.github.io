import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "geometria-espacio",
  "title": "Rectas, planos, ángulos y distancias en el espacio",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "vectors",
  "level": "Avanzado",
  "tagline": "Plano por tres puntos · Corte de una recta con un plano · Rectas que se cruzan sin cortarse",
  "description": "¿Qué plano pasa por A=(1,0,0), B=(0,1,0) y C=(0,0,1)?",
  "chapters": [
    {
      "title": "Rectas, planos, ángulos y distancias en el espacio",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Plano por tres puntos",
          "icon": "layers",
          "summary": "¿Qué plano pasa por A=(1,0,0), B=(0,1,0) y C=(0,0,1)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Plano por tres puntos",
              "body": "¿Qué plano pasa por A=(1,0,0), B=(0,1,0) y C=(0,0,1)?",
              "notebook": {
                "model": "Los vectores B−A=(−1,1,0) y C−A=(−1,0,1) son independientes. Su producto vectorial es (1,1,1), normal al plano. Impón que pase por A: x+y+z=1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Plano por tres puntos",
              "kicker": "Cómo se resuelve",
              "body": "Un plano con normal n=(a,b,c) y punto P se escribe n·(X−P)=0. Tres puntos alineados no determinan un plano único."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué plano pasa por (2,1,0) con normal (0,1,0)?",
              "choices": [
                {
                  "t": "x=2",
                  "why": "El normal fija la coordenada y."
                },
                {
                  "t": "y=1",
                  "ok": true
                }
              ],
              "explain": "El producto escalar con X−P es y−1."
            }
          ],
          "recap": [
            "Un plano con normal n=(a,b,c) y punto P se escribe n·(X−P)=0. Tres puntos alineados no determinan un plano único."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Corte de una recta con un plano",
          "icon": "layers",
          "summary": "La recta X=(1,0,2)+t(1,2,−1) llega al plano z=0. ¿En qué punto?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Corte de una recta con un plano",
              "body": "La recta X=(1,0,2)+t(1,2,−1) llega al plano z=0. ¿En qué punto?",
              "notebook": {
                "model": "Sustituye z=2−t. Al igualar a cero sale t=2. Recupera x=3 e y=4. El corte es (3,4,0).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Corte de una recta con un plano",
              "kicker": "Cómo se resuelve",
              "body": "Si n·v≠0, una recta de dirección v corta al plano de normal n en un punto. Si n·v=0 comprueba si el punto inicial pertenece al plano."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "La recta (0,1,2)+t(1,0,0), respecto del plano y=1, está…",
              "choices": [
                {
                  "t": "Contenida en él",
                  "ok": true
                },
                {
                  "t": "Paralela sin intersección",
                  "why": "El punto de salida pertenece al plano."
                }
              ],
              "explain": "La coordenada y vale 1 para todo t."
            }
          ],
          "recap": [
            "Si n·v≠0, una recta de dirección v corta al plano de normal n en un punto. Si n·v=0 comprueba si el punto inicial pertenece al plano."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Rectas que se cruzan sin cortarse",
          "icon": "layers",
          "summary": "La primera recta es el eje x. La segunda es (0,1,1)+s(0,1,0). ¿Se cortan?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Rectas que se cruzan sin cortarse",
              "body": "La primera recta es el eje x. La segunda es (0,1,1)+s(0,1,0). ¿Se cortan?",
              "notebook": {
                "model": "Las direcciones no son paralelas. El eje x tiene z=0 y la segunda siempre tiene z=1. No comparten punto: son rectas que se cruzan en el espacio sin ser coplanarias.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Rectas que se cruzan sin cortarse",
              "kicker": "Cómo se resuelve",
              "body": "La distancia entre dos rectas alabeadas es la longitud del segmento perpendicular común."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Qué distancia separa esas rectas?",
              "answer": 1.0,
              "explain": "La segunda contiene (0,0,1). El segmento al origen es perpendicular a ambas y mide 1."
            }
          ],
          "recap": [
            "La distancia entre dos rectas alabeadas es la longitud del segmento perpendicular común."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Proyectar y reflejar un punto",
          "icon": "layers",
          "summary": "Proyecta P=(1,2,4) sobre el plano z=1 y encuentra su simétrico.",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Proyectar y reflejar un punto",
              "body": "Proyecta P=(1,2,4) sobre el plano z=1 y encuentra su simétrico.",
              "notebook": {
                "model": "Sigue la normal (0,0,1): el pie H=(1,2,1) queda a distancia 3. Continúa esa misma distancia para obtener P′=(1,2,−2). Comprueba que H es el punto medio.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Proyectar y reflejar un punto",
              "kicker": "Cómo se resuelve",
              "body": "Para un plano n·X=d, el pie es H=P−[(n·P−d)/(n·n)]n. La reflexión es 2H−P."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Qué distancia hay entre (0,0,0) y el plano x+2y+2z=6?",
              "answer": 2.0,
              "explain": "Divide el valor absoluto de 0−6 por √(1+4+4)=3.",
              "wrong": [
                {
                  "v": 6.0,
                  "why": "El normal no es unitario: su longitud es 3."
                }
              ]
            }
          ],
          "recap": [
            "Para un plano n·X=d, el pie es H=P−[(n·P−d)/(n·n)]n. La reflexión es 2H−P."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Ángulos y volumen",
          "icon": "layers",
          "summary": "Dos planos tienen normales (1,0,0) y (1,1,0). ¿Qué ángulo agudo forman?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Ángulos y volumen",
              "body": "Dos planos tienen normales (1,0,0) y (1,1,0). ¿Qué ángulo agudo forman?",
              "notebook": {
                "model": "Calcula el coseno del ángulo entre normales: su producto escalar es 1 y el producto de longitudes es √2. El ángulo agudo es 45°.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Ángulos y volumen",
              "kicker": "Cómo se resuelve",
              "body": "Para el ángulo agudo entre una recta y un plano se usa el seno con director y normal. El producto mixto u·(v×w) da, en valor absoluto, el volumen del paralelepípedo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué volumen tiene el tetraedro con aristas desde un mismo vértice (2,0,0), (0,3,0) y (0,0,4)?",
              "choices": [
                {
                  "t": "24",
                  "why": "24 es el volumen del paralelepípedo completo."
                },
                {
                  "t": "4",
                  "ok": true
                }
              ],
              "explain": "El producto mixto vale 24; el tetraedro ocupa un sexto, 4."
            }
          ],
          "recap": [
            "Para el ángulo agudo entre una recta y un plano se usa el seno con director y normal. El producto mixto u·(v×w) da, en valor absoluto, el volumen del paralelepípedo."
          ]
        },
        {
          "id": "unidad-6",
          "title": "Cruce de planos y datos redundantes",
          "icon": "layers",
          "summary": "Dos paredes siguen los planos x+y=2 y 2x+2y=4. ¿Se puede determinar una recta única de unión?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cruce de planos y datos redundantes",
              "body": "Dos paredes siguen los planos x+y=2 y 2x+2y=4. ¿Se puede determinar una recta única de unión?",
              "notebook": {
                "model": "La segunda ecuación equivale a la primera. Los planos coinciden y comparten todos sus puntos. Dos ecuaciones proporcionales no fijan una arista.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cruce de planos y datos redundantes",
              "kicker": "Cómo se resuelve",
              "body": "Dos planos con normales no paralelas se cortan en una recta. Con normales paralelas revisa si son coincidentes o disjuntos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Los planos x+y=2 y x−y=0 se cortan en…",
              "choices": [
                {
                  "t": "La recta (1,1,t) con t real",
                  "ok": true
                },
                {
                  "t": "Solo el punto (1,1,0)",
                  "why": "Las ecuaciones no restringen la coordenada z."
                }
              ],
              "explain": "Sumar y restar fija x=y=1. z puede tomar cualquier valor."
            }
          ],
          "recap": [
            "Dos planos con normales no paralelas se cortan en una recta. Con normales paralelas revisa si son coincidentes o disjuntos."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Medir una separación en el espacio mediante una proyección",
          "icon": "layers",
          "summary": "Medir una separación en el espacio mediante una proyección",
          "steps": [
            {
              "type": "explain",
              "title": "Medir una separación en el espacio mediante una proyección",
              "kicker": "Anticipa el primer paso",
              "body": "Las rectas por A=(0,0,0) y B=(1,2,3) tienen direcciones u=(1,1,0) y v=(0,1,1). ¿Cómo mides su distancia?",
              "notebook": {
                "model": "Un normal a las dos direcciones es u×v=(1,−1,1), comprobable por productos escalares cero. Proyecta B−A sobre ese normal unitario: la distancia es abs(1−2+3)/√3=2/√3. La fórmula requiere u×v distinto de cero.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "¿Cuál es el cuadrado de esa distancia?",
              "answer": 1.3333333333333333,
              "hint": "Eleva al cuadrado el cociente, incluido su denominador.",
              "explain": "(2/√3)²=4/3."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Si las direcciones fueran iguales, ¿podrías aplicar la misma fórmula? Explica otra vía.",
              "notebook": {
                "model": "El producto vectorial sería cero y no existiría ese normal unitario. Proyecta B−A sobre u y resta esa proyección: la norma del residuo da la separación. Si el residuo es cero, las rectas coinciden.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "(2/√3)²=4/3."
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
