import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "combinatoria-avanzada",
  "title": "Combinatoria avanzada: funciones generadoras y conteo doble",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "counting",
  "level": "Avanzado",
  "tagline": "Leer un coeficiente · Contar incidencias · Estrellas y barras con límites",
  "description": "Tienes cualquier número de fichas de 1 y 2. ¿Cuántas combinaciones sin orden suman 4?",
  "chapters": [
    {
      "title": "Combinatoria avanzada: funciones generadoras y conteo doble",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Leer un coeficiente",
          "icon": "layers",
          "summary": "Tienes cualquier número de fichas de 1 y 2. ¿Cuántas combinaciones sin orden suman 4?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Leer un coeficiente",
              "body": "Tienes cualquier número de fichas de 1 y 2. ¿Cuántas combinaciones sin orden suman 4?",
              "notebook": {
                "model": "Elige cero, una o dos fichas de 2 y completa con 4, 2 o 0 fichas de 1. Hay tres combinaciones.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Leer un coeficiente",
              "kicker": "Cómo se resuelve",
              "body": "En una función generadora ordinaria, el coeficiente de xⁿ cuenta los objetos de tamaño n. Para estas fichas el producto es (1+x+x²+…)(1+x²+x⁴+…). Cada elección de un término de cada factor representa una combinación de fichas. Para x⁴ contribuyen x⁴·1, x²·x² y 1·x⁴."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuántas combinaciones de esas fichas suman 5?",
              "answer": 3.0,
              "explain": "Con cero, una o dos fichas de 2 se completa el resto con unos.",
              "wrong": [
                {
                  "v": 5.0,
                  "why": "Importa el número de fichas de cada clase, no su orden."
                }
              ]
            }
          ],
          "recap": [
            "En una función generadora ordinaria, el coeficiente de xⁿ cuenta los objetos de tamaño n. Para estas fichas el producto es (1+x+x²+…)(1+x²+x⁴+…). Cada elección de un término de cada factor representa una combinación de fichas. Para x⁴ contribuyen x⁴·1, x²·x² y 1·x⁴."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Contar incidencias",
          "icon": "layers",
          "summary": "En un grafo simple con 8 aristas, suma los grados de todos los vértices. ¿Qué total sale?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Contar incidencias",
              "body": "En un grafo simple con 8 aristas, suma los grados de todos los vértices. ¿Qué total sale?",
              "notebook": {
                "model": "Cuenta cada pareja formada por una arista y uno de sus extremos. Cada arista aporta dos parejas: hay 16. Al agrupar por vértice obtienes la suma de grados.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Contar incidencias",
              "kicker": "Cómo se resuelve",
              "body": "El conteo doble calcula el tamaño del mismo conjunto de dos maneras para obtener una identidad."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Es posible que un grafo finito tenga exactamente tres vértices de grado impar?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí",
                  "why": "Tres sumandos impares hacen impar el total de grados."
                }
              ],
              "explain": "La suma de grados es par, de modo que el número de sumandos impares debe ser par."
            }
          ],
          "recap": [
            "El conteo doble calcula el tamaño del mismo conjunto de dos maneras para obtener una identidad."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Estrellas y barras con límites",
          "icon": "layers",
          "summary": "Quedan seis fichas iguales para repartir entre tres cajas diferentes. ¿Cuántos repartos hay con al menos una en cada caja?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Estrellas y barras con límites",
              "body": "Quedan seis fichas iguales para repartir entre tres cajas diferentes. ¿Cuántos repartos hay con al menos una en cada caja?",
              "notebook": {
                "model": "Pon primero una ficha en cada caja. Quedan tres fichas y dos separadores para delimitar las cajas. Elige dos posiciones de separador entre cinco: hay diez repartos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Estrellas y barras con límites",
              "kicker": "Cómo se resuelve",
              "body": "Una restricción inferior se elimina reservando primero el mínimo exigido. Las cajas conservan su identidad aunque estén vacías."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuántos repartos de seis fichas tienen al menos dos en cada una de tres cajas?",
              "answer": 1.0,
              "explain": "Solo queda el reparto (2,2,2).",
              "wrong": [
                {
                  "v": 10.0,
                  "why": "Reservar dos fichas por caja consume las seis."
                }
              ]
            }
          ],
          "recap": [
            "Una restricción inferior se elimina reservando primero el mínimo exigido. Las cajas conservan su identidad aunque estén vacías."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Un reparto con tope superior",
          "icon": "layers",
          "summary": "Un reparto con tope superior",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "Ocho fichas iguales se reparten entre tres cajas distintas y la primera admite como máximo dos. ¿Cómo contar sin repetir?",
              "notebook": {
                "model": "Sin tope hay (10·9)/2=45 repartos por estrellas y barras. En los prohibidos reserva tres fichas en la primera caja. Repartir las cinco restantes da (7·6)/2=21. Quedan 24 casos.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "¿Qué factor de la función generadora corresponde a esa primera caja?",
              "choices": [
                {
                  "t": "1+x+x²",
                  "ok": true
                },
                {
                  "t": "1+x²",
                  "why": "Falta la elección de una ficha."
                }
              ],
              "explain": "Los exponentes permitidos son 0, 1 y 2. El coeficiente de x⁸ del producto con las series de las otras dos cajas cuenta el reparto."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "Ahora la primera y la segunda cajas admiten como máximo dos fichas cada una. ¿Cuántos repartos hay?",
              "notebook": {
                "model": "Cada una de esas dos cajas puede recibir 0, 1 o 2, con 3·3=9 pares. Su suma nunca supera 4, así que la tercera recibe una cantidad no negativa determinada por el par. Todos los pares dan un reparto distinto.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "Los exponentes permitidos son 0, 1 y 2. El coeficiente de x⁸ del producto con las series de las otras dos cajas cuenta el reparto."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
