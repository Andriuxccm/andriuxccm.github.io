import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "geometria-algebraica",
  "title": "Geometría algebraica: ceros, componentes y singularidades",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "conics",
  "level": "Avanzado",
  "tagline": "Del polinomio al conjunto · Detectar un punto singular · Cuerpo de definición",
  "description": "¿Dónde se anula xy en el plano real?",
  "chapters": [
    {
      "title": "Geometría algebraica: ceros, componentes y singularidades",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Del polinomio al conjunto",
          "icon": "layers",
          "summary": "¿Dónde se anula xy en el plano real?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Del polinomio al conjunto",
              "body": "¿Dónde se anula xy en el plano real?",
              "notebook": {
                "model": "Un producto de números reales vale cero si alguno de los factores vale cero. Los ceros son el eje x y el eje y, incluida su intersección.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Del polinomio al conjunto",
              "kicker": "Cómo se resuelve",
              "body": "Un conjunto algebraico afín es el conjunto de ceros comunes de una familia de polinomios."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Dónde se anula (x−1)y?",
              "choices": [
                {
                  "t": "Solo en (1,0)",
                  "why": "Basta con que se anule uno de los factores."
                },
                {
                  "t": "En la unión de x=1 e y=0",
                  "ok": true
                }
              ],
              "explain": "Cada punto de cualquiera de las dos rectas satisface la ecuación."
            }
          ],
          "recap": [
            "Un conjunto algebraico afín es el conjunto de ceros comunes de una familia de polinomios."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Detectar un punto singular",
          "icon": "layers",
          "summary": "La curva y²=x³ pasa por el origen. ¿Sirve allí el criterio habitual de gradiente no nulo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Detectar un punto singular",
              "body": "La curva y²=x³ pasa por el origen. ¿Sirve allí el criterio habitual de gradiente no nulo?",
              "notebook": {
                "model": "Escribe F=y²−x³. Su gradiente (−3x²,2y) se anula en el origen. Para esta curva reducida ese punto es singular.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Detectar un punto singular",
              "kicker": "Cómo se resuelve",
              "body": "Para una curva plana reducida en característica cero, los puntos singulares anulan la ecuación y sus dos derivadas parciales."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para xy=0, ¿qué punto es singular?",
              "choices": [
                {
                  "t": "Solo (0,0)",
                  "ok": true
                },
                {
                  "t": "Todo el eje y",
                  "why": "Fuera del origen una de las parciales es no nula."
                }
              ],
              "explain": "El gradiente (y,x) solo se anula en el origen."
            }
          ],
          "recap": [
            "Para una curva plana reducida en característica cero, los puntos singulares anulan la ecuación y sus dos derivadas parciales."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Cuerpo de definición",
          "icon": "layers",
          "summary": "¿Da el mismo conjunto de soluciones x²+1=0 en los reales y en los complejos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cuerpo de definición",
              "body": "¿Da el mismo conjunto de soluciones x²+1=0 en los reales y en los complejos?",
              "notebook": {
                "model": "En los reales, x² nunca vale −1. En los complejos, i y −i tienen ese cuadrado. Especificar el cuerpo cambia el conjunto de puntos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cuerpo de definición",
              "kicker": "Cómo se resuelve",
              "body": "El cuerpo de base fija los coeficientes y, cuando buscas sus puntos racionales, los valores permitidos para las coordenadas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuántas parejas reales resuelven x²+y²=0?",
              "choices": [
                {
                  "t": "Infinitas",
                  "why": "En los reales los dos cuadrados son no negativos."
                },
                {
                  "t": "Una",
                  "ok": true
                }
              ],
              "explain": "Los dos deben valer cero. En cambio en los complejos, por ejemplo, (1,i) también satisface la ecuación."
            }
          ],
          "recap": [
            "El cuerpo de base fija los coeficientes y, cuando buscas sus puntos racionales, los valores permitidos para las coordenadas."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "La ecuación elegida para un mismo conjunto",
          "icon": "layers",
          "summary": "La ecuación elegida para un mismo conjunto",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "Compara y=0 con y²=0 sobre los reales. ¿Dibujan la misma recta?",
              "notebook": {
                "model": "En ambas ecuaciones los puntos son (x,0). El gradiente de y es (0,1). El de y² es (0,2y) y vale cero sobre toda la recta. La segunda ecuación lleva un factor repetido.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "¿Qué operación permite usar el criterio usual de singularidad para la curva reducida definida por (x−y)²=0?",
              "choices": [
                {
                  "t": "Tomar la ecuación reducida x−y=0",
                  "ok": true
                },
                {
                  "t": "Declarar singular toda la diagonal",
                  "why": "El gradiente puede anularse debido al factor repetido."
                }
              ],
              "explain": "La diagonal tiene un solo factor geométrico y su ecuación reducida posee gradiente (1,−1)."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "Estudia la unión de x=0 e y=1. ¿Dónde es singular como curva plana reducida?",
              "notebook": {
                "model": "Escribe F=x(y−1). Calcula el gradiente (y−1,x). Se anula solo en (0,1), que pertenece a ambas rectas. En cualquier otro punto de la curva hay una única rama suave.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "La diagonal tiene un solo factor geométrico y su ecuación reducida posee gradiente (1,−1)."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
