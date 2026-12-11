import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "historias-suma-resta",
  "title": "Problemas de suma y resta con datos ocultos",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "balance",
  "level": "Básico",
  "tagline": "Reunir partes y reconstruir una parte · Comparación con referencia oculta · Dos cambios y un dato irrelevante",
  "description": "En una mochila caben un cuaderno de 40 hojas y otro de 25. Si ambos están completos, ¿cuántas hojas llevas?",
  "chapters": [
    {
      "title": "Problemas de suma y resta con datos ocultos",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Reunir partes y reconstruir una parte",
          "icon": "layers",
          "summary": "En una mochila caben un cuaderno de 40 hojas y otro de 25. Si ambos están completos, ¿cuántas hojas llevas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reunir partes y reconstruir una parte",
              "body": "En una mochila caben un cuaderno de 40 hojas y otro de 25. Si ambos están completos, ¿cuántas hojas llevas?",
              "notebook": {
                "model": "Une las dos partes: 40+20+5=65. Para comprobar, aparta las 25 del segundo cuaderno; deben quedar 40.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reunir partes y reconstruir una parte",
              "kicker": "Cómo se resuelve",
              "body": "El total reúne partes que no se cuentan dos veces. Si conoces total y una de dos partes, la otra es la diferencia."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Los dos cuadernos suman 80 hojas. Uno tiene 35. ¿Cuántas tiene el otro?",
              "answer": 45.0,
              "explain": "Resta 35 al total. Comprueba 35+45=80.",
              "wrong": [
                {
                  "v": 115.0,
                  "why": "80 ya incluye el contenido de ambos."
                }
              ]
            }
          ],
          "recap": [
            "El total reúne partes que no se cuentan dos veces. Si conoces total y una de dos partes, la otra es la diferencia."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Comparación con referencia oculta",
          "icon": "layers",
          "summary": "Eva tiene 9 piezas, tres menos que Dani. ¿Cuántas tiene Dani?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Comparación con referencia oculta",
              "body": "Eva tiene 9 piezas, tres menos que Dani. ¿Cuántas tiene Dani?",
              "notebook": {
                "model": "Dibuja las nueve de Eva y alarga la fila para que Dani tenga tres más. Obtienes doce. Comprueba que 12−3=9.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Comparación con referencia oculta",
              "kicker": "Cómo se resuelve",
              "body": "La referencia es la cantidad con la que comparas. Antes de operar, decide quién tiene más aunque leas la palabra «menos»."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Nora tiene 14, cuatro más que Leo. ¿Cuántas tiene Leo?",
              "answer": 10.0,
              "explain": "14−4=10. Nora tiene cuatro más que diez.",
              "wrong": [
                {
                  "v": 18.0,
                  "why": "La cantidad de Leo debe quedar por debajo de la de Nora."
                }
              ]
            }
          ],
          "recap": [
            "La referencia es la cantidad con la que comparas. Antes de operar, decide quién tiene más aunque leas la palabra «menos»."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Dos cambios y un dato irrelevante",
          "icon": "layers",
          "summary": "En una excursión viajan 24 personas en un autobús de 40 plazas. En una parada bajan cinco y suben ocho. ¿Cuántas personas siguen el viaje?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Dos cambios y un dato irrelevante",
              "body": "En una excursión viajan 24 personas en un autobús de 40 plazas. En una parada bajan cinco y suben ocho. ¿Cuántas personas siguen el viaje?",
              "notebook": {
                "model": "Empieza por las personas que viajan, no por las plazas. Tras bajar cinco quedan 19. Cuando entran ocho hay 27. El dato de capacidad sirve para comprobar que caben.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Dos cambios y un dato irrelevante",
              "kicker": "Cómo se resuelve",
              "body": "En una historia con cambios sucesivos, cada resultado intermedio pasa a ser la nueva cantidad inicial."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Después de bajar tres y subir siete, un autobús lleva 20 personas. ¿Cuántas había justo antes de la parada?",
              "answer": 16.0,
              "explain": "Deshaz los sucesos al revés: 20−7+3=16.",
              "wrong": [
                {
                  "v": 24.0,
                  "why": "El cambio total en la parada fue un aumento de cuatro."
                }
              ]
            }
          ],
          "recap": [
            "En una historia con cambios sucesivos, cada resultado intermedio pasa a ser la nueva cantidad inicial."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Distinguir deducible de insuficiente",
          "icon": "layers",
          "summary": "En dos cajas hay 18 piezas. ¿Cuántas hay en la primera?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Distinguir deducible de insuficiente",
              "body": "En dos cajas hay 18 piezas. ¿Cuántas hay en la primera?",
              "notebook": {
                "model": "Podrían ser 8 y 10, o 9 y 9. Ambas distribuciones cumplen el total. Hace falta conocer una parte o una relación entre ellas.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Distinguir deducible de insuficiente",
              "kicker": "Cómo se resuelve",
              "body": "Un dato es insuficiente cuando hay dos respuestas diferentes que respetan todo el enunciado."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si además se sabe que hay dos piezas más en la primera que en la segunda, ¿cuántas hay en la primera?",
              "answer": 10.0,
              "explain": "Retira las dos de ventaja. Quedan 16 para repartir por igual. La primera recupera sus dos: 8+2=10.",
              "wrong": [
                {
                  "v": 9.0,
                  "why": "Si hubiera 9 en cada caja, no existiría la diferencia de dos."
                }
              ]
            }
          ],
          "recap": [
            "Un dato es insuficiente cuando hay dos respuestas diferentes que respetan todo el enunciado."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Rastrear una historia con un dato perdido",
          "icon": "layers",
          "summary": "Rastrear una historia con un dato perdido",
          "steps": [
            {
              "type": "explain",
              "title": "Rastrear una historia con un dato perdido",
              "body": "El martes se prestan 8 libros y se devuelven 3. Al cerrar hay 27 en la estantería. ¿Cómo vuelves al principio?",
              "after": "Deshaz primero la devolución: antes de ella había 24. Deshaz después los ocho préstamos: al abrir había 32. Comprueba 32−8+3=27."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Una caja recibe 9 fichas, luego pierde 4 y termina con 18. ¿Cuántas había al principio?",
              "answer": 13.0,
              "wrong": [
                {
                  "v": 23.0,
                  "why": "Has aplicado el cambio de +5 en el mismo sentido otra vez."
                }
              ],
              "explain": "Deshaz la pérdida sumando 4 y después quita las 9 recién recibidas: 18+4−9=13."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Dos cajas reúnen 18 fichas. Tras pasar dos de la primera a la segunda, quedan iguales. ¿Cuántas tenía la primera?",
              "choices": [
                {
                  "t": "10",
                  "why": "Al transferir una ficha, una caja baja y la otra sube."
                },
                {
                  "t": "11",
                  "ok": true
                }
              ],
              "explain": "Al final ambas tienen nueve. Deshaz la transferencia y suma dos a la primera: 11 y 7 al principio."
            }
          ],
          "recap": [
            "Deshaz primero la devolución: antes de ella había 24. Deshaz después los ocho préstamos: al abrir había 32. Comprueba 32−8+3=27."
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
