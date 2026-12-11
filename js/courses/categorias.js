import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "categorias",
  "title": "Teoría de categorías: flechas, composición y productos",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "functions",
  "level": "Avanzado",
  "tagline": "Componer con tipos · El producto por su propiedad · La composición bajo un funtor",
  "description": "f lleva A a B y g lleva B a C. ¿Qué recorrido empieza en A y acaba en C?",
  "chapters": [
    {
      "title": "Teoría de categorías: flechas, composición y productos",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Componer con tipos",
          "icon": "layers",
          "summary": "f lleva A a B y g lleva B a C. ¿Qué recorrido empieza en A y acaba en C?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Componer con tipos",
              "body": "f lleva A a B y g lleva B a C. ¿Qué recorrido empieza en A y acaba en C?",
              "notebook": {
                "model": "Primero aplica f y después g. Se escribe g∘f. La escritura obliga a comprobar dónde empieza y termina cada flecha.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Componer con tipos",
              "kicker": "Cómo se resuelve",
              "body": "Una categoría tiene objetos, flechas, identidades y composición asociativa. La identidad deja la flecha igual al componer por el lado adecuado."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si h va de C a D, ¿qué expresión coincide con h∘(g∘f)?",
              "choices": [
                {
                  "t": "(f∘g)∘h",
                  "why": "Invertir el recorrido puede hacer que la composición ni siquiera esté definida."
                },
                {
                  "t": "(h∘g)∘f",
                  "ok": true
                }
              ],
              "explain": "La asociatividad cambia la agrupación y mantiene el orden de las flechas."
            }
          ],
          "recap": [
            "Una categoría tiene objetos, flechas, identidades y composición asociativa. La identidad deja la flecha igual al componer por el lado adecuado."
          ]
        },
        {
          "id": "unidad-2",
          "title": "El producto por su propiedad",
          "icon": "layers",
          "summary": "Dados f:X→A y g:X→B en conjuntos, ¿cómo creas una flecha X→A×B que conserve ambos datos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "El producto por su propiedad",
              "body": "Dados f:X→A y g:X→B en conjuntos, ¿cómo creas una flecha X→A×B que conserve ambos datos?",
              "notebook": {
                "model": "A cada x envíalo a (f(x),g(x)). Proyectar la primera coordenada devuelve f y proyectar la segunda devuelve g. Es la única elección con esas dos propiedades.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "El producto por su propiedad",
              "kicker": "Cómo se resuelve",
              "body": "Una propiedad universal especifica una construcción mediante la existencia y unicidad de una flecha con ciertas composiciones."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si dos flechas al mismo producto tienen iguales ambas proyecciones, ¿coinciden?",
              "choices": [
                {
                  "t": "Sí",
                  "ok": true
                },
                {
                  "t": "No necesariamente",
                  "why": "En un producto, las dos componentes fijan la flecha."
                }
              ],
              "explain": "Es la unicidad de la flecha inducida por el mismo par de componentes."
            }
          ],
          "recap": [
            "Una propiedad universal especifica una construcción mediante la existencia y unicidad de una flecha con ciertas composiciones."
          ]
        },
        {
          "id": "unidad-3",
          "title": "La composición bajo un funtor",
          "icon": "layers",
          "summary": "A cada conjunto X asígnale su conjunto de partes y a cada función f asígnale la imagen directa de subconjuntos. ¿Qué ocurre con la imagen de un subconjunto S al componer f y g?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "La composición bajo un funtor",
              "body": "A cada conjunto X asígnale su conjunto de partes y a cada función f asígnale la imagen directa de subconjuntos. ¿Qué ocurre con la imagen de un subconjunto S al componer f y g?",
              "notebook": {
                "model": "Primero forma f(S) y después g(f(S)). Un elemento pertenece a ese resultado exactamente cuando es g(f(s)) para algún s de S. Se obtiene la misma imagen que con g∘f.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "La composición bajo un funtor",
              "kicker": "Cómo se resuelve",
              "body": "Un funtor covariante respeta las identidades y el orden de composición de las flechas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para las preimágenes, ¿en qué orden se toman si partes de un subconjunto de la llegada de g∘f?",
              "choices": [
                {
                  "t": "Primero por f y luego por g",
                  "why": "El subconjunto inicial pertenece al espacio de llegada de g."
                },
                {
                  "t": "Primero por g y luego por f",
                  "ok": true
                }
              ],
              "explain": "La preimagen de T por g∘f consta de los x para los que f(x) está en la preimagen de T por g."
            }
          ],
          "recap": [
            "Un funtor covariante respeta las identidades y el orden de composición de las flechas."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Vuelta al punto de partida por dos flechas",
          "icon": "layers",
          "summary": "Vuelta al punto de partida por dos flechas",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "En conjuntos, A={a,b} y B={0,1,2}. Envía a a 0 y b a 1 mediante f. ¿Puedes construir g:B→A con g∘f igual a la identidad?",
              "notebook": {
                "model": "Fija g(0)=a y g(1)=b. En el punto 2 puedes escoger a o b. Por tanto hay dos inversas por la izquierda.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "¿Puede alguna de esas funciones satisfacer también f∘g=id de B?",
              "choices": [
                {
                  "t": "Sí, porque g∘f ya es identidad",
                  "why": "El orden de la composición determina el conjunto sobre el que actúa."
                },
                {
                  "t": "No, pues 2 queda fuera de la imagen de f",
                  "ok": true
                }
              ],
              "explain": "Para cualquier g, f(g(2)) es 0 o 1 y nunca es 2."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "Dos flechas entre conjuntos finitos tienen composiciones identidad en ambos órdenes. ¿Podrían tener dominios de tamaños distintos?",
              "notebook": {
                "model": "La identidad g∘f implica que f es inyectiva, pues g recupera el argumento. La identidad f∘g implica que f es sobreyectiva, pues cada y es f(g(y)). Es una biyección y los tamaños finitos coinciden.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "Para cualquier g, f(g(2)) es 0 o 1 y nunca es 2."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
