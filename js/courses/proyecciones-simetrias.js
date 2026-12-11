import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "proyecciones-simetrias",
  "title": "Proyecciones y simetrías en el plano",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "vectors",
  "level": "Intermedio",
  "tagline": "Proyectar sobre una dirección · Reflejar en una recta desplazada · Reconstruir el eje con un par de puntos",
  "description": "¿Cuál es la proyección del vector u=(3,1) sobre v=(1,1)?",
  "chapters": [
    {
      "title": "Proyecciones y simetrías en el plano",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Proyectar sobre una dirección",
          "icon": "layers",
          "summary": "¿Cuál es la proyección del vector u=(3,1) sobre v=(1,1)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Proyectar sobre una dirección",
              "body": "¿Cuál es la proyección del vector u=(3,1) sobre v=(1,1)?",
              "notebook": {
                "model": "Busca λv de forma que el resto u−λv sea perpendicular a v. Impón producto escalar cero: λ=(u·v)/(v·v)=4/2=2. La proyección es (2,2).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Proyectar sobre una dirección",
              "kicker": "Cómo se resuelve",
              "body": "La dirección v debe ser distinta de cero para que v·v sea positivo. La proyección vectorial es un vector paralelo a esa dirección. El error perpendicular permite comprobar el cálculo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué vector queda como resto en este ejemplo?",
              "choices": [
                {
                  "t": "(−1,1)",
                  "why": "El resto se obtiene restando la proyección al vector original."
                },
                {
                  "t": "(1,−1)",
                  "ok": true
                }
              ],
              "explain": "(3,1)−(2,2)=(1,−1), cuyo producto con (1,1) es cero."
            }
          ],
          "recap": [
            "La dirección v debe ser distinta de cero para que v·v sea positivo. La proyección vectorial es un vector paralelo a esa dirección. El error perpendicular permite comprobar el cálculo."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Reflejar en una recta desplazada",
          "icon": "layers",
          "summary": "¿Dónde queda P=(3,1) al reflejarlo en la recta y=x+2?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reflejar en una recta desplazada",
              "body": "¿Dónde queda P=(3,1) al reflejarlo en la recta y=x+2?",
              "notebook": {
                "model": "La perpendicular por P es y=−x+4. Se corta con y=x+2 en H=(1,3). Desde H repite el desplazamiento P→H: el simétrico es 2H−P=(−1,5).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reflejar en una recta desplazada",
              "kicker": "Cómo se resuelve",
              "body": "El eje de simetría es la mediatriz entre un punto y su imagen. El pie de la proyección es su punto medio."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuál es el simétrico de (1,4) respecto de la recta vertical x=3?",
              "choices": [
                {
                  "t": "(5,4)",
                  "ok": true
                },
                {
                  "t": "(−1,4)",
                  "why": "La distancia se mide al eje x=3, no al eje de ordenadas."
                }
              ],
              "explain": "El pie es (3,4). Avanza otros dos hacia la derecha."
            }
          ],
          "recap": [
            "El eje de simetría es la mediatriz entre un punto y su imagen. El pie de la proyección es su punto medio."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Reconstruir el eje con un par de puntos",
          "icon": "layers",
          "summary": "Una simetría axial lleva A=(1,2) a B=(5,4). ¿Puedes recuperar el eje?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reconstruir el eje con un par de puntos",
              "body": "Una simetría axial lleva A=(1,2) a B=(5,4). ¿Puedes recuperar el eje?",
              "notebook": {
                "model": "El eje pasa por el punto medio (3,3) y es perpendicular a B−A=(4,2). Usa ese vector como normal: 4(x−3)+2(y−3)=0, o 2x+y=9.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reconstruir el eje con un par de puntos",
              "kicker": "Cómo se resuelve",
              "body": "Si un punto se transforma en otro distinto mediante una simetría axial, el eje es la mediatriz del segmento que los une."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si solo sabes que A se refleja en sí mismo, ¿queda determinado el eje?",
              "choices": [
                {
                  "t": "Sí, el eje es necesariamente vertical",
                  "why": "El punto fijo puede pertenecer a ejes de cualquier dirección."
                },
                {
                  "t": "No, cualquier recta por A lo fija",
                  "ok": true
                }
              ],
              "explain": "Repetir el mismo punto impone pertenencia al eje, pero no fija una dirección."
            }
          ],
          "recap": [
            "Si un punto se transforma en otro distinto mediante una simetría axial, el eje es la mediatriz del segmento que los une."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Proyectar sin un eje horizontal",
          "icon": "layers",
          "summary": "Proyectar sin un eje horizontal",
          "steps": [
            {
              "type": "explain",
              "title": "Proyectar sin un eje horizontal",
              "kicker": "Anticipa el primer paso",
              "body": "Para P=(4,0), busca su pie sobre la recta que pasa por A=(1,0) con director v=(1,2).",
              "notebook": {
                "model": "Resta el punto base: u=P−A=(3,0). Con v≠0, el factor de proyección es (u·v)/(v·v)=3/5. El pie es H=A+(3/5)v=(8/5,6/5). Comprueba que (P−H)·v=0.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Para P=(5,2) proyectado sobre la recta por (1,0) con director (1,1), ¿cuánto vale la abscisa del pie?",
              "answer": 4,
              "hint": "Proyecta el desplazamiento (4,2) y suma de nuevo el punto base.",
              "explain": "El factor es (4+2)/2=3. El pie es (1,0)+3(1,1)=(4,3)."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "En ese segundo caso, ¿qué punto es el simétrico y cómo compruebas el resultado sin rehacer la proyección?",
              "notebook": {
                "model": "P′=2H−P=(3,4). H es el punto medio de P y P′; el segmento entre ambos tiene director (−2,2), perpendicular a (1,1). Ambas propiedades fijan la reflexión.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "El factor es (4+2)/2=3. El pie es (1,0)+3(1,1)=(4,3)."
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
