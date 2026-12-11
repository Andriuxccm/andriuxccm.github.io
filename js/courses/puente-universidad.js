import { figurasEtapa } from '../topics/figuras-unidades-etapa.js';
export default {
  "id": "puente-universidad",
  "title": "Notación, definiciones y demostración",
  "stage": "Puente universitario",
  "standalone": true,
  "subject": "math",
  "cover": "logic",
  "level": "Avanzado",
  "tagline": "Leer una suma · Negar cuantificadores · Demostrar con la definición",
  "description": "¿Cuál es el valor de Σ desde i=1 hasta 3 de (i+a), si a=2?",
  "chapters": [
    {
      "title": "Notación, definiciones y demostración",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Leer una suma",
          "icon": "layers",
          "summary": "¿Cuál es el valor de Σ desde i=1 hasta 3 de (i+a), si a=2?",
          "steps": [
            {
              widget: figurasEtapa['puente-universidad'],
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Leer una suma",
              "body": "¿Cuál es el valor de Σ desde i=1 hasta 3 de (i+a), si a=2?",
              "notebook": {
                "model": "Escribe los tres sumandos: (1+2)+(2+2)+(3+2)=12. Solo cambia el índice i.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Leer una suma",
              "kicker": "Cómo se resuelve",
              "body": "El índice está ligado por el sumatorio. El parámetro a queda libre hasta que se fija su valor."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si cambias el nombre i por j en todo el sumatorio, ¿cambia el resultado?",
              "choices": [
                {
                  "t": "Sí",
                  "why": "La letra ligada solo sirve para recorrer los mismos índices."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Los tres sumandos siguen siendo los mismos."
            }
          ],
          "recap": [
            "El índice está ligado por el sumatorio. El parámetro a queda libre hasta que se fija su valor."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Negar cuantificadores",
          "icon": "layers",
          "summary": "Niega «para todo entero n existe un entero m mayor que n».",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Negar cuantificadores",
              "body": "Niega «para todo entero n existe un entero m mayor que n».",
              "notebook": {
                "model": "Para negar una afirmación universal busca un caso donde falle. El fallo sería: existe un entero n tal que ningún entero m es mayor que n.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Negar cuantificadores",
              "kicker": "Cómo se resuelve",
              "body": "Al negar, para todo cambia a existe y existe cambia a para todo. También se niega la condición final."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cómo refutas «todos los enteros positivos son impares»?",
              "choices": [
                {
                  "t": "Con un entero positivo par",
                  "ok": true
                },
                {
                  "t": "Con muchos enteros positivos impares",
                  "why": "Más ejemplos favorables no refutan la afirmación."
                }
              ],
              "explain": "El 2 cumple la hipótesis y contradice la conclusión."
            }
          ],
          "recap": [
            "Al negar, para todo cambia a existe y existe cambia a para todo. También se niega la condición final."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Demostrar con la definición",
          "icon": "layers",
          "summary": "¿Cómo demostrarías que sumar dos impares da un par?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Demostrar con la definición",
              "body": "¿Cómo demostrarías que sumar dos impares da un par?",
              "notebook": {
                "model": "Escribe los impares como 2a+1 y 2b+1 con a y b enteros. Su suma es 2(a+b+1). El paréntesis es entero, luego la suma es par.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Demostrar con la definición",
              "kicker": "Cómo se resuelve",
              "body": "Una prueba directa parte de las hipótesis y alcanza la conclusión. Un ejemplo por sí solo no prueba una afirmación universal."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué prueba que el producto de dos impares es impar?",
              "choices": [
                {
                  "t": "Comprobar 3·5 y 5·7",
                  "why": "Dos comprobaciones dejan infinitos casos abiertos."
                },
                {
                  "t": "Escribirlo como 2(2ab+a+b)+1",
                  "ok": true
                }
              ],
              "explain": "Desarrolla (2a+1)(2b+1) y reconoce la definición de impar."
            }
          ],
          "recap": [
            "Una prueba directa parte de las hipótesis y alcanza la conclusión. Un ejemplo por sí solo no prueba una afirmación universal."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Imágenes, preimágenes y dominio",
          "icon": "layers",
          "summary": "Para f(x)=x² en los reales, ¿qué números llegan a 4?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Imágenes, preimágenes y dominio",
              "body": "Para f(x)=x² en los reales, ¿qué números llegan a 4?",
              "notebook": {
                "model": "Resuelve x²=4. Tanto 2 como −2 llegan a 4. La preimagen del conjunto {4} contiene ambos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Imágenes, preimágenes y dominio",
              "kicker": "Cómo se resuelve",
              "body": "Una función inyectiva nunca manda dos entradas distintas a la misma salida. Es sobreyectiva si alcanza todo su codominio."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si f va de los reales no negativos a los reales no negativos, ¿es biyectiva?",
              "choices": [
                {
                  "t": "Sí",
                  "ok": true
                },
                {
                  "t": "No, porque −2 y 2 tienen igual cuadrado",
                  "why": "−2 queda fuera de este dominio."
                }
              ],
              "explain": "Cada salida y≥0 tiene exactamente una preimagen: √y."
            }
          ],
          "recap": [
            "Una función inyectiva nunca manda dos entradas distintas a la misma salida. Es sobreyectiva si alcanza todo su codominio."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Parámetros antes de dividir",
          "icon": "layers",
          "summary": "¿Cuántas soluciones tiene ax=b según a y b?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Parámetros antes de dividir",
              "body": "¿Cuántas soluciones tiene ax=b según a y b?",
              "notebook": {
                "model": "Si a≠0, divide y obtén x=b/a. Si a=0, queda 0=b: todo x sirve si b=0 y ninguno si b≠0.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Parámetros antes de dividir",
              "kicker": "Cómo se resuelve",
              "body": "Un parámetro fija un miembro de una familia de ecuaciones. Dividir por un parámetro exige estudiar por separado cuándo vale cero."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué ocurre en (a−1)x=2 cuando a=1?",
              "choices": [
                {
                  "t": "Una solución x=0",
                  "why": "El lado izquierdo vale cero para todo x."
                },
                {
                  "t": "Ninguna solución",
                  "ok": true
                }
              ],
              "explain": "Sustituye a=1 antes de intentar dividir: queda 0=2."
            }
          ],
          "recap": [
            "Un parámetro fija un miembro de una familia de ecuaciones. Dividir por un parámetro exige estudiar por separado cuándo vale cero."
          ]
        },
        {
          "id": "unidad-6",
          "title": "Verificar un cálculo",
          "icon": "layers",
          "summary": "Una hoja devuelve 0,333333 al dividir 1 entre 3. ¿Prueba eso que la fracción tiene seis decimales?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Verificar un cálculo",
              "body": "Una hoja devuelve 0,333333 al dividir 1 entre 3. ¿Prueba eso que la fracción tiene seis decimales?",
              "notebook": {
                "model": "Multiplica la cifra mostrada por 3 y obtienes 0,999999. Distingue el valor exacto, el valor almacenado y el formato visible.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Verificar un cálculo",
              "kicker": "Cómo se resuelve",
              "body": "El error absoluto es la distancia entre la aproximación y el valor exacto. Los cálculos de coma flotante pueden introducir redondeo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cómo pruebas un algoritmo que calcula raíces cuadradas reales?",
              "choices": [
                {
                  "t": "Con 0, cuadrados perfectos, números positivos no cuadrados y entradas fuera del dominio",
                  "ok": true
                },
                {
                  "t": "Solo con 4 y 9",
                  "why": "Ambos casos pertenecen a la misma familia fácil."
                }
              ],
              "explain": "Prueba los bordes y verifica que el resultado al cuadrado aproxima el dato dentro de la tolerancia."
            }
          ],
          "recap": [
            "El error absoluto es la distancia entre la aproximación y el valor exacto. Los cálculos de coma flotante pueden introducir redondeo."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Índices, productos y condiciones ocultas",
          "icon": "layers",
          "summary": "Índices, productos y condiciones ocultas",
          "steps": [
            {
              "type": "explain",
              "title": "¿Qué representa ∏ desde j=1 hasta 3 de (a+j) si a=2?",
              "body": "Escribe las tres expresiones con el mismo parámetro 2. Obtienes 3·4·5=60. Si cambias el nombre j por k en el índice y el factor, vuelven a salir los mismos tres números.",
              "after": "∏ multiplica un factor por cada valor del índice y Σ suma un término por cada valor. El índice queda ligado y el parámetro queda libre."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "En Σ desde i=1 hasta 2 de (i+a), ¿qué se conserva al escribir j en lugar de i en los dos lugares?",
              "choices": [
                {
                  "t": "El valor para cada a",
                  "ok": true
                },
                {
                  "t": "Solo el valor cuando a=j",
                  "why": "La j del sumatorio recorre los índices y no fija el parámetro a."
                }
              ],
              "explain": "Cambiar de nombre el índice conserva la lista de sumandos si se cambia cada aparición ligada y se deja libre el parámetro a."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Un programa calcula 2·3·4 para a=1 y otro devuelve 2+3+4. ¿Qué operación coincide con el producto y qué valor da?",
              "choices": [
                {
                  "t": "El primero, 24",
                  "ok": true
                },
                {
                  "t": "El segundo, 9",
                  "why": "Haz la expansión antes de elegir una operación."
                }
              ],
              "explain": "∏(1+j) para j=1,2,3 multiplica 2, 3 y 4. El valor 9 corresponde al sumatorio."
            }
          ],
          "recap": [
            "∏ multiplica un factor por cada valor del índice y Σ suma un término por cada valor. El índice queda ligado y el parámetro queda libre."
          ]
        }
      ]
    }
  ]
};
