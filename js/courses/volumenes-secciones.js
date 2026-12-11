import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "volumenes-secciones",
  "title": "Cuerpos compuestos, secciones y unidades de volumen",
  "stage": "ESO",
  "standalone": true,
  "subject": "math",
  "cover": "solids",
  "level": "Intermedio",
  "tagline": "Hacer un hueco · Secciones paralelas a la base · Separar dimensiones visibles y ocultas",
  "description": "Un bloque de 10 por 8 por 5 cm tiene un agujero cilíndrico de radio 1 cm que lo atraviesa a lo largo de los 5 cm. ¿Qué volumen de material queda?",
  "chapters": [
    {
      "title": "Cuerpos compuestos, secciones y unidades de volumen",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Hacer un hueco",
          "icon": "layers",
          "summary": "Un bloque de 10 por 8 por 5 cm tiene un agujero cilíndrico de radio 1 cm que lo atraviesa a lo largo de los 5 cm. ¿Qué volumen de material queda?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Hacer un hueco",
              "body": "Un bloque de 10 por 8 por 5 cm tiene un agujero cilíndrico de radio 1 cm que lo atraviesa a lo largo de los 5 cm. ¿Qué volumen de material queda?",
              "notebook": {
                "model": "Calcula 10·8·5=400 cm³. El cilindro retirado tiene base π·1² y altura 5, así que resta 5π cm³. El resultado es 400−5π cm³.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Hacer un hueco",
              "kicker": "Cómo se resuelve",
              "body": "El volumen de un prisma o cilindro recto es área de base por altura. En un sólido compuesto separa trozos sin contarlos dos veces."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Un depósito cúbico tiene lado interior de 20 cm. ¿Cuántos litros caben?",
              "answer": 8.0,
              "explain": "20³=8000 cm³; divide entre 1000.",
              "wrong": [
                {
                  "v": 80.0,
                  "why": "Mil centímetros cúbicos equivalen a un litro."
                }
              ]
            }
          ],
          "recap": [
            "El volumen de un prisma o cilindro recto es área de base por altura. En un sólido compuesto separa trozos sin contarlos dos veces."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Secciones paralelas a la base",
          "icon": "layers",
          "summary": "Cortas un cono a mitad de camino entre el vértice y la base con un plano paralelo a la base. ¿Qué parte del área de la base tiene la sección?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Secciones paralelas a la base",
              "body": "Cortas un cono a mitad de camino entre el vértice y la base con un plano paralelo a la base. ¿Qué parte del área de la base tiene la sección?",
              "notebook": {
                "model": "Los triángulos del corte axial son semejantes. Al alcanzar la mitad de la altura desde la punta, el radio es la mitad. El área es un cuarto de la original.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Secciones paralelas a la base",
              "kicker": "Cómo se resuelve",
              "body": "En un cono o pirámide, un corte paralelo a la base genera una figura semejante. El factor de longitud se mide desde el vértice."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué fracción del volumen del cono original ocupa la pequeña punta separada por ese corte?",
              "choices": [
                {
                  "t": "1/8",
                  "ok": true
                },
                {
                  "t": "1/2",
                  "why": "El volumen escala con tres dimensiones."
                }
              ],
              "explain": "Eleva 1/2 al cubo."
            }
          ],
          "recap": [
            "En un cono o pirámide, un corte paralelo a la base genera una figura semejante. El factor de longitud se mide desde el vértice."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Separar dimensiones visibles y ocultas",
          "icon": "layers",
          "summary": "Una caja se ve como un rectángulo de 6 por 4 cm en su vista frontal. ¿Puedes saber cuánto cabe dentro si es un prisma rectangular de paredes despreciables?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Separar dimensiones visibles y ocultas",
              "body": "Una caja se ve como un rectángulo de 6 por 4 cm en su vista frontal. ¿Puedes saber cuánto cabe dentro si es un prisma rectangular de paredes despreciables?",
              "notebook": {
                "model": "La profundidad falta. Con profundidad 2 el volumen sería 48 cm³. Con profundidad 5 sería 120 cm³. Ambas vistas frontales son idénticas.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Separar dimensiones visibles y ocultas",
              "kicker": "Cómo se resuelve",
              "body": "Una proyección plana pierde información de profundidad. Una segunda vista o una medida adicional puede recuperarla."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si además la vista lateral muestra un rectángulo de altura 4 y profundidad 3 cm, ¿cuál es el volumen?",
              "choices": [
                {
                  "t": "24 cm³",
                  "why": "24 es el área frontal, falta la profundidad."
                },
                {
                  "t": "72 cm³",
                  "ok": true
                }
              ],
              "explain": "6·4·3=72."
            }
          ],
          "recap": [
            "Una proyección plana pierde información de profundidad. Una segunda vista o una medida adicional puede recuperarla."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Del dibujo exterior a la capacidad útil",
          "icon": "layers",
          "summary": "Del dibujo exterior a la capacidad útil",
          "steps": [
            {
              "type": "explain",
              "title": "Del dibujo exterior a la capacidad útil",
              "kicker": "Anticipa el primer paso",
              "body": "Una caja rectangular mide exteriormente 30×20×15 cm y tiene paredes de 1 cm en cada una de sus seis caras. ¿Cuál es su capacidad interior?",
              "notebook": {
                "model": "Descuenta dos espesores por dimensión. Quedan 28×18×13=6552 cm³. Como 1 litro son 1000 cm³, la capacidad es 6,552 litros.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Un cubo hueco cerrado tiene arista exterior de 12 cm y espesor de 1 cm. ¿Cuántos litros caben dentro?",
              "answer": 1,
              "hint": "Resta el espesor de las dos caras opuestas antes de elevar al cubo.",
              "explain": "La arista interior mide 10 cm. El volumen interior es 1000 cm³, un litro."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Con un dibujo que solo indica 30×20×15 cm y no indica si son medidas interiores, ¿se conoce la capacidad exacta?",
              "notebook": {
                "model": "Si son interiores, caben 9 litros; con paredes de 1 cm y medidas exteriores caben 6,552. Ambas lecturas son compatibles con una etiqueta ambigua. Hace falta precisión sobre el interior o el espesor.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "La arista interior mide 10 cm. El volumen interior es 1000 cm³, un litro."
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
