import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "topologia-algebraica",
  "title": "Topología algebraica: ciclos, bordes y agujeros",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "topology",
  "level": "Avanzado",
  "tagline": "Contar con una triangulación · Un ciclo que es un borde · Contar los agujeros de un grafo",
  "description": "Dibuja solo el borde de un triángulo. ¿Qué cambia en V−E+F al rellenarlo?",
  "chapters": [
    {
      "title": "Topología algebraica: ciclos, bordes y agujeros",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Contar con una triangulación",
          "icon": "layers",
          "summary": "Dibuja solo el borde de un triángulo. ¿Qué cambia en V−E+F al rellenarlo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Contar con una triangulación",
              "body": "Dibuja solo el borde de un triángulo. ¿Qué cambia en V−E+F al rellenarlo?",
              "notebook": {
                "model": "El borde tiene tres vértices, tres aristas y ninguna cara. Su característica de Euler es cero. Rellenarlo añade una cara y el resultado pasa a uno.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Contar con una triangulación",
              "kicker": "Cómo se resuelve",
              "body": "V, E y F cuentan vértices, aristas y caras. Una subdivisión compatible conserva la característica de Euler."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si divides una arista añadiendo un vértice, ¿cambia la característica?",
              "choices": [
                {
                  "t": "Aumenta en uno",
                  "why": "Contaste el vértice y olvidaste la arista adicional."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "V y E aumentan uno a la vez."
            }
          ],
          "recap": [
            "V, E y F cuentan vértices, aristas y caras. Una subdivisión compatible conserva la característica de Euler."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Un ciclo que es un borde",
          "icon": "layers",
          "summary": "Recorre una vez el borde del triángulo. ¿Representa un agujero cuando incluyes la cara?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Un ciclo que es un borde",
              "body": "Recorre una vez el borde del triángulo. ¿Representa un agujero cuando incluyes la cara?",
              "notebook": {
                "model": "Dale a cada arista el sentido en que caminas. Al sumar esas tres aristas, las entradas y salidas se cancelan en cada vértice. Esa suma tiene borde cero y por eso es un ciclo. Con la cara incluida, el ciclo es su borde y su clase de homología es cero.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Un ciclo que es un borde",
              "kicker": "Cómo se resuelve",
              "body": "La primera homología identifica ciclos que difieren en el borde de una cadena de caras."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Dos caras triangulares de una malla recorren su arista común en sentidos opuestos. ¿Qué queda en el borde de su suma?",
              "choices": [
                {
                  "t": "El contorno exterior",
                  "ok": true
                },
                {
                  "t": "También la arista común dos veces",
                  "why": "Los signos de esa arista son opuestos."
                }
              ],
              "explain": "Suma los bordes orientados; la arista interior se cancela."
            }
          ],
          "recap": [
            "La primera homología identifica ciclos que difieren en el borde de una cadena de caras."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Contar los agujeros de un grafo",
          "icon": "layers",
          "summary": "Un grafo conexo tiene seis vértices y siete aristas. ¿Cuántos ciclos independientes contiene?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Contar los agujeros de un grafo",
              "body": "Un grafo conexo tiene seis vértices y siete aristas. ¿Cuántos ciclos independientes contiene?",
              "notebook": {
                "model": "Elige un árbol que conecte los seis vértices. Usa cinco aristas. Cada una de las otras dos cierra un ciclo independiente. El primer número de Betti es 2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Contar los agujeros de un grafo",
              "kicker": "Cómo se resuelve",
              "body": "Para un grafo finito con V vértices, E aristas y c componentes conexas, el primer número de Betti es E−V+c."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Un grafo formado por dos triángulos disjuntos, sin sus caras, ¿qué primer número de Betti tiene?",
              "choices": [
                {
                  "t": "1",
                  "why": "La fórmula para una sola componente no se aplica al grafo entero."
                },
                {
                  "t": "2",
                  "ok": true
                }
              ],
              "explain": "Hay seis aristas, seis vértices y dos componentes. Cada triángulo aporta un ciclo."
            }
          ],
          "recap": [
            "Para un grafo finito con V vértices, E aristas y c componentes conexas, el primer número de Betti es E−V+c."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Una diagonal y dos rellenos",
          "icon": "layers",
          "summary": "Una diagonal y dos rellenos",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "Dibuja los cuatro lados de un cuadrado y una diagonal. ¿Cuántas vueltas independientes quedan antes de rellenar?",
              "notebook": {
                "model": "Marca tres aristas que conecten los cuatro vértices sin cerrar una vuelta. Sobran dos aristas. Cada una cierra un ciclo independiente, de modo que E−V+1=5−4+1=2.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "Rellenas solo una de las dos regiones triangulares. ¿Cuántos ciclos independientes quedan en la primera homología?",
              "choices": [
                {
                  "t": "Dos",
                  "why": "El borde de la nueva cara pasa a representar cero."
                },
                {
                  "t": "Uno",
                  "ok": true
                }
              ],
              "explain": "El ciclo alrededor del otro hueco sigue sin ser borde. El ciclo exterior representa la misma clase que ese ciclo, con orientación compatible."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "En una figura conexa cuentas seis vértices y siete aristas. ¿Bastan los datos para hallar el primer número de Betti si puede haber caras rellenas?",
              "notebook": {
                "model": "El esqueleto tiene 7−6+1=2 ciclos independientes. Hace falta conocer qué ciclos son bordes de caras. Por ejemplo, subdivide dos aristas del cuadrado con diagonal. Sus cifras pasan a seis y siete y puedes dejar ambos triángulos huecos o rellenar uno sin cambiar esas cuentas.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "El ciclo alrededor del otro hueco sigue sin ser borde. El ciclo exterior representa la misma clase que ese ciclo, con orientación compatible."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
