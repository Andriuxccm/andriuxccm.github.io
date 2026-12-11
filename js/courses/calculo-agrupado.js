import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "calculo-agrupado",
  "title": "Sumas, restas y tablas que se pueden reconstruir",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "algebra",
  "level": "Básico",
  "tagline": "Reagrupar al sumar · Desagrupar al restar · Dobles, mitades y paridad",
  "description": "¿Cómo sumarías 47 y 28 con decenas y unidades?",
  "chapters": [
    {
      "title": "Sumas, restas y tablas que se pueden reconstruir",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Reagrupar al sumar",
          "icon": "layers",
          "summary": "¿Cómo sumarías 47 y 28 con decenas y unidades?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reagrupar al sumar",
              "body": "¿Cómo sumarías 47 y 28 con decenas y unidades?",
              "notebook": {
                "model": "Junta las unidades: 7+8=15. Cámbialas por una decena y cinco unidades. Las cuatro y dos decenas iniciales, junto con la nueva, hacen siete. Resultado: 75.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reagrupar al sumar",
              "kicker": "Cómo se resuelve",
              "body": "Reagrupar cambia diez unidades por una decena del mismo valor."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En 58+16, ¿qué resultado sale?",
              "choices": [
                {
                  "t": "64",
                  "why": "Las unidades suman 14. Es preciso contar también la decena nueva."
                },
                {
                  "t": "74",
                  "ok": true
                }
              ],
              "explain": "5 decenas+1 decena+1 llevada son 7 decenas; quedan 4 unidades."
            }
          ],
          "recap": [
            "Reagrupar cambia diez unidades por una decena del mismo valor."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Desagrupar al restar",
          "icon": "layers",
          "summary": "Para calcular 63−27, ¿cómo quitar siete unidades si solo ves tres sueltas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Desagrupar al restar",
              "body": "Para calcular 63−27, ¿cómo quitar siete unidades si solo ves tres sueltas?",
              "notebook": {
                "model": "Cambia una de las seis decenas por diez unidades. Quedan cinco decenas y trece unidades. Quita siete unidades y dos decenas. Quedan 36.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Desagrupar al restar",
              "kicker": "Cómo se resuelve",
              "body": "Desagrupar conserva el total. La suma inversa verifica la resta: 36+27=63."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Al calcular 402−18, ¿cuál es el resultado?",
              "answer": 384.0,
              "explain": "402 son cuatro centenas, cero decenas y dos unidades. Cambia una centena por diez decenas; cambia después una de esas diez por diez unidades. Quedan tres centenas, nueve decenas y doce unidades. Quita ocho unidades y una decena: quedan tres centenas, ocho decenas y cuatro unidades, es decir, 384. Comprueba 384+18=402.",
              "wrong": [
                {
                  "v": 394.0,
                  "why": "Para formar doce unidades hay que deshacer una centena y después una decena."
                }
              ]
            }
          ],
          "recap": [
            "Desagrupar conserva el total. La suma inversa verifica la resta: 36+27=63."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Dobles, mitades y paridad",
          "icon": "layers",
          "summary": "¿Cómo sabes si 14 fichas pueden repartirse por igual entre dos sin partir ninguna?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Dobles, mitades y paridad",
              "body": "¿Cómo sabes si 14 fichas pueden repartirse por igual entre dos sin partir ninguna?",
              "notebook": {
                "model": "Forma parejas. Salen siete parejas sin que sobre una. La mitad de 14 es 7 y el doble de 7 es 14.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Dobles, mitades y paridad",
              "kicker": "Cómo se resuelve",
              "body": "Par significa que se forman parejas sin resto. Un impar deja una unidad suelta."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Puedes repartir 17 cromos enteros entre dos dando lo mismo y sin sobrantes?",
              "choices": [
                {
                  "t": "Sí, ocho para cada uno",
                  "why": "Ocho y ocho solo usan dieciséis cromos."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Se forman ocho parejas y sobra uno."
            }
          ],
          "recap": [
            "Par significa que se forman parejas sin resto. Un impar deja una unidad suelta."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Reconstruir una tabla",
          "icon": "layers",
          "summary": "¿Cómo usarías 5·7 para calcular 6·7?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reconstruir una tabla",
              "body": "¿Cómo usarías 5·7 para calcular 6·7?",
              "notebook": {
                "model": "Dibuja cinco filas de siete y añade una fila más. 35+7=42. Si giras la cuadrícula aparecen siete filas de seis con el mismo total.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reconstruir una tabla",
              "kicker": "Cómo se resuelve",
              "body": "La conmutatividad intercambia factores y conserva el producto. La distributividad reparte un factor sobre una suma."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si sabes 8·5=40, ¿cómo hallas 8·7?",
              "choices": [
                {
                  "t": "40+8+8",
                  "ok": true
                },
                {
                  "t": "40+2",
                  "why": "Cada nueva columna contiene ocho elementos."
                }
              ],
              "explain": "8·(5+2)=40+16=56."
            }
          ],
          "recap": [
            "La conmutatividad intercambia factores y conserva el producto. La distributividad reparte un factor sobre una suma."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Multiplicar con varias cifras",
          "icon": "layers",
          "summary": "¿Cuántas pegatinas hay en 23 páginas de 14 pegatinas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Multiplicar con varias cifras",
              "body": "¿Cuántas pegatinas hay en 23 páginas de 14 pegatinas?",
              "notebook": {
                "model": "Separa 14 en 10 y 4. Calcula 23·10=230 y 23·4=92. La suma es 322.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Multiplicar con varias cifras",
              "kicker": "Cómo se resuelve",
              "body": "Un producto parcial corresponde a una parte de un factor. La posición decimal cuenta: la cifra 1 en 14 vale diez."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuál es 32·21?",
              "choices": [
                {
                  "t": "96",
                  "why": "Has tratado las dos decenas como dos unidades."
                },
                {
                  "t": "672",
                  "ok": true
                }
              ],
              "explain": "32·20+32=640+32=672."
            }
          ],
          "recap": [
            "Un producto parcial corresponde a una parte de un factor. La posición decimal cuenta: la cifra 1 en 14 vale diez."
          ]
        },
        {
          "id": "unidad-6",
          "title": "Estimar y comprobar una división",
          "icon": "layers",
          "summary": "¿Cuántos paquetes completos de 12 se pueden llenar con 275 cartas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Estimar y comprobar una división",
              "body": "¿Cuántos paquetes completos de 12 se pueden llenar con 275 cartas?",
              "notebook": {
                "model": "Estima con 240: caben al menos veinte. Quedan 35 y caben dos paquetes más. Hay 22 paquetes y sobran once cartas. Comprueba 12·22+11=275.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Estimar y comprobar una división",
              "kicker": "Cómo se resuelve",
              "body": "En una división entera, dividendo=divisor·cociente+resto. El resto es menor que el divisor."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Se propone 14 de cociente y 20 de resto para 230÷15. ¿Qué debes cambiar?",
              "choices": [
                {
                  "t": "Un paquete más: 15 y resto 5",
                  "ok": true
                },
                {
                  "t": "Nada porque 15·14+20=230",
                  "why": "La igualdad sirve, pero todavía puedes hacer un grupo de quince con el resto."
                }
              ],
              "explain": "230=15·15+5 y 5 es menor que 15."
            }
          ],
          "recap": [
            "En una división entera, dividendo=divisor·cociente+resto. El resto es menor que el divisor."
          ]
        },
        {
          "id": "unidad-7",
          "title": "Paréntesis y prioridades",
          "icon": "layers",
          "summary": "Compras tres bolsas. Cada bolsa tiene cuatro cuentas azules y dos verdes. ¿Qué expresión cuenta todas las cuentas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Paréntesis y prioridades",
              "body": "Compras tres bolsas. Cada bolsa tiene cuatro cuentas azules y dos verdes. ¿Qué expresión cuenta todas las cuentas?",
              "notebook": {
                "model": "Suma las cuentas de una bolsa: 4+2=6. Multiplica por tres. Los paréntesis indican que calculas primero el contenido de cada bolsa.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Paréntesis y prioridades",
              "kicker": "Cómo se resuelve",
              "body": "En 3·(4+2), el factor 3 multiplica a todo el grupo. En 3·4+2, solo multiplica al 4."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuál es el valor de 20−2·(3+4)?",
              "answer": 6.0,
              "explain": "3+4=7, 2·7=14 y 20−14=6.",
              "wrong": [
                {
                  "v": 126.0,
                  "why": "Después del paréntesis viene la multiplicación, antes de restar."
                }
              ]
            }
          ],
          "recap": [
            "En 3·(4+2), el factor 3 multiplica a todo el grupo. En 3·4+2, solo multiplica al 4."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Canjear atravesando ceros",
          "icon": "layers",
          "summary": "Canjear atravesando ceros",
          "steps": [
            {
              "type": "explain",
              "title": "Canjear atravesando ceros",
              "body": "En 503−26 faltan unidades. ¿De dónde puedes sacarlas si hay cero decenas?",
              "after": "Cambia una centena por diez decenas. De esas diez, cambia una por diez unidades. 503 queda como cuatro centenas, nueve decenas y trece unidades. Quita 2 decenas y 6 unidades: quedan 477."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Haz los canjes de 604−38. ¿Cuál es el resultado?",
              "answer": 566.0,
              "wrong": [
                {
                  "v": 576.0,
                  "why": "Después de abrir una decena quedan nueve decenas disponibles, no diez."
                }
              ],
              "explain": "Quedan 5 centenas, 9 decenas y 14 unidades antes de restar. Retira tres decenas y ocho unidades: 566."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Una clase compra 16 paquetes de 27 fichas. ¿Cuántas hay en total?",
              "answer": 432.0,
              "wrong": [
                {
                  "v": 162.0,
                  "why": "La cifra 1 de 16 representa diez paquetes completos."
                }
              ],
              "explain": "Separa 16=10+6. Calcula 270 y 162. Súmalos: 432."
            }
          ],
          "recap": [
            "Cambia una centena por diez decenas. De esas diez, cambia una por diez unidades. 503 queda como cuatro centenas, nueve decenas y trece unidades. Quita 2 decenas y 6 unidades: quedan 477."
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
