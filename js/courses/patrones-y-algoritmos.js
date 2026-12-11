import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "patrones-y-algoritmos",
  "title": "Patrones, incógnitas y pensamiento computacional",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "coding",
  "level": "Básico",
  "tagline": "Patrón repetitivo o creciente · Datos ocultos y operaciones inversas · Cambios con signo y coordenadas",
  "description": "Compara rojo, azul, rojo, azul con 2, 4, 6, 8. ¿Cómo explicarías cada regla?",
  "chapters": [
    {
      "title": "Patrones, incógnitas y pensamiento computacional",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Patrón repetitivo o creciente",
          "icon": "layers",
          "summary": "Compara rojo, azul, rojo, azul con 2, 4, 6, 8. ¿Cómo explicarías cada regla?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Patrón repetitivo o creciente",
              "body": "Compara rojo, azul, rojo, azul con 2, 4, 6, 8. ¿Cómo explicarías cada regla?",
              "notebook": {
                "model": "El primer patrón repite el bloque rojo-azul. El segundo crece al sumar dos a cada término. Siguiendo esas reglas vienen rojo y 10.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Patrón repetitivo o creciente",
              "kicker": "Cómo se resuelve",
              "body": "Una regla explica cómo se construye una secuencia. Con pocos términos pueden existir varias reglas compatibles."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Dibujas un cuadrado más en cada nueva fila. Si la primera fila tiene 1, ¿cuántos tiene la sexta?",
              "answer": 6.0,
              "explain": "Tras la primera fila hay cinco aumentos: 1+5=6.",
              "wrong": [
                {
                  "v": 12.0,
                  "why": "Cada fila añade uno, no dos."
                }
              ]
            }
          ],
          "recap": [
            "Una regla explica cómo se construye una secuencia. Con pocos términos pueden existir varias reglas compatibles."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Datos ocultos y operaciones inversas",
          "icon": "layers",
          "summary": "Pienso un número, lo triplico y sumo 4. Obtengo 19. ¿Cómo lo recuperas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Datos ocultos y operaciones inversas",
              "body": "Pienso un número, lo triplico y sumo 4. Obtengo 19. ¿Cómo lo recuperas?",
              "notebook": {
                "model": "Deshaz primero el último paso: 19−4=15. Deshaz el triple: 15÷3=5. Comprueba 3·5+4=19.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Datos ocultos y operaciones inversas",
              "kicker": "Cómo se resuelve",
              "body": "Una incógnita ocupa el lugar de un dato desconocido. Las operaciones inversas deshacen una transformación en orden contrario."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Duplico un número y luego resto 3. Obtengo 11. ¿Qué número era?",
              "choices": [
                {
                  "t": "7",
                  "ok": true
                },
                {
                  "t": "4",
                  "why": "Para deshacer restar tres debes sumar tres."
                }
              ],
              "explain": "(11+3)÷2=7."
            }
          ],
          "recap": [
            "Una incógnita ocupa el lugar de un dato desconocido. Las operaciones inversas deshacen una transformación en orden contrario."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Cambios con signo y coordenadas",
          "icon": "layers",
          "summary": "Partes de (−2,1) en una cuadrícula. Avanzas tres unidades a la derecha y dos abajo. ¿Adónde llegas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cambios con signo y coordenadas",
              "body": "Partes de (−2,1) en una cuadrícula. Avanzas tres unidades a la derecha y dos abajo. ¿Adónde llegas?",
              "notebook": {
                "model": "Cambia primero la coordenada horizontal: −2+3=1. La vertical baja: 1−2=−1. Llegas a (1,−1).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cambios con signo y coordenadas",
              "kicker": "Cómo se resuelve",
              "body": "En (x,y), x indica el desplazamiento horizontal desde el origen e y el vertical. Los enteros negativos indican el sentido opuesto al positivo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Un ascensor parte de la planta −2 y sube cinco plantas. ¿Dónde termina?",
              "choices": [
                {
                  "t": "7",
                  "why": "Subir desde debajo de cero obliga a pasar por cero."
                },
                {
                  "t": "3",
                  "ok": true
                }
              ],
              "explain": "Cuenta −1, 0, 1, 2, 3."
            }
          ],
          "recap": [
            "En (x,y), x indica el desplazamiento horizontal desde el origen e y el vertical. Los enteros negativos indican el sentido opuesto al positivo."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Potencias como producto repetido",
          "icon": "layers",
          "summary": "Cada casilla de un tablero se divide en cuatro y vuelves a dividir cada casilla nueva en cuatro. Si empezaste con una, ¿cuántas tienes?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Potencias como producto repetido",
              "body": "Cada casilla de un tablero se divide en cuatro y vuelves a dividir cada casilla nueva en cuatro. Si empezaste con una, ¿cuántas tienes?",
              "notebook": {
                "model": "Primero hay 4 y luego 4·4=16. Si repites una tercera vez, 4·4·4=64.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Potencias como producto repetido",
              "kicker": "Cómo se resuelve",
              "body": "En 4³ la base 4 es el factor y el exponente 3 indica cuántas veces aparece en el producto."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué representa 2⁴?",
              "choices": [
                {
                  "t": "2·2·2·2=16",
                  "ok": true
                },
                {
                  "t": "2·4=8",
                  "why": "El exponente cuenta factores, no multiplica directamente la base."
                }
              ],
              "explain": "Duplica cuatro veces partiendo de 1."
            }
          ],
          "recap": [
            "En 4³ la base 4 es el factor y el exponente 3 indica cuántas veces aparece en el producto."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Secuencias, bucles y condiciones",
          "icon": "layers",
          "summary": "En un tablero una ficha tiene delante dos casillas libres y luego un muro. La regla dice «mientras la casilla siguiente esté libre, avanza una». ¿Qué hará?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Secuencias, bucles y condiciones",
              "body": "En un tablero una ficha tiene delante dos casillas libres y luego un muro. La regla dice «mientras la casilla siguiente esté libre, avanza una». ¿Qué hará?",
              "notebook": {
                "model": "Mira, avanza, vuelve a mirar. Después de dos avances ve el muro y para. Solo se ejecuta la instrucción mientras se cumple la condición.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Secuencias, bucles y condiciones",
              "kicker": "Cómo se resuelve",
              "body": "Un algoritmo es una secuencia precisa de instrucciones. Un bucle repite pasos; una condición decide si se ejecutan."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para dibujar un cuadrado con una tortuga, repites cuatro veces «avanza, gira 90°». Si sustituyes 90° por 0°, ¿qué ocurre?",
              "choices": [
                {
                  "t": "Dibuja el mismo cuadrado",
                  "why": "Con giro cero la dirección nunca cambia."
                },
                {
                  "t": "Traza una línea recta",
                  "ok": true
                }
              ],
              "explain": "Sigue los dos primeros pasos para localizar el fallo antes de repetir los cuatro."
            }
          ],
          "recap": [
            "Un algoritmo es una secuencia precisa de instrucciones. Un bucle repite pasos; una condición decide si se ejecutan."
          ]
        },
        {
          "id": "unidad-6",
          "title": "Depurar en un ejemplo pequeño",
          "icon": "layers",
          "summary": "Una receta para sumar de 1 a 3 dice: «Empieza en 1, añade 2 y añade 2». ¿Dónde está el primer error?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Depurar en un ejemplo pequeño",
              "body": "Una receta para sumar de 1 a 3 dice: «Empieza en 1, añade 2 y añade 2». ¿Dónde está el primer error?",
              "notebook": {
                "model": "Anota el total después de cada orden: 1, 3, 5. El último número que había que añadir era 3. Al corregirlo, el total es 6.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Depurar en un ejemplo pequeño",
              "kicker": "Cómo se resuelve",
              "body": "Depurar consiste en localizar el primer paso que deja de cumplir la regla prevista y probar de nuevo con datos verificables."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Una instrucción pide ordenar longitudes de menor a mayor y produce 2, 5, 4, 7. ¿Qué pareja revela el error?",
              "choices": [
                {
                  "t": "5 y 4",
                  "ok": true
                },
                {
                  "t": "2 y 5",
                  "why": "2 seguido de 5 ya cumple el criterio ascendente."
                }
              ],
              "explain": "Al comparar vecinos, el primer descenso es de 5 a 4."
            }
          ],
          "recap": [
            "Depurar consiste en localizar el primer paso que deja de cumplir la regla prevista y probar de nuevo con datos verificables."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Dar instrucciones y probar el caso límite",
          "icon": "layers",
          "summary": "Dar instrucciones y probar el caso límite",
          "steps": [
            {
              "type": "explain",
              "title": "Dar instrucciones y probar el caso límite",
              "body": "Quieres que una ficha avance hasta la pared sin chocar. ¿Qué debe comprobar antes de moverse?",
              "after": "Antes de cada paso mira la casilla siguiente. Si está libre, avanza y repite. Si no está libre, detente. Pruébalo también empezando justo delante de la pared."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Al inicio hay cuatro casillas libres y después una pared. ¿Cuántos pasos hará la ficha con esa regla?",
              "answer": 4.0,
              "wrong": [
                {
                  "v": 5.0,
                  "why": "Entrar en la quinta casilla significaría chocar contra la pared."
                }
              ],
              "explain": "Tras cuatro avances, la comprobación detecta pared y termina antes de moverse otra vez."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Programas «avanza y después comprueba la pared». Si hay una pared justo delante al empezar, ¿cuál es el primer error?",
              "choices": [
                {
                  "t": "No dar dos pasos seguidos",
                  "why": "Un segundo paso agravaría el choque."
                },
                {
                  "t": "Moverse antes de comprobar",
                  "ok": true
                }
              ],
              "explain": "Guardar primero un caso límite permite detectar que la comprobación debe preceder a cada movimiento."
            }
          ],
          "recap": [
            "Antes de cada paso mira la casilla siguiente. Si está libre, avanza y repite. Si no está libre, detente. Pruébalo también empezando justo delante de la pared."
          ]
        }
      ]
    }
  ]
};
for (const lesson of course.chapters[0].lessons) {
  const widget = escuelaFiguras[course.id]?.[lesson.id];
  if (widget) lesson.steps[0].widget = widget;
}
export default course;
