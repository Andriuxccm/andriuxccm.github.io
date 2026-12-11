import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "repartos-elecciones",
  "title": "Repartos, cuotas y votación",
  "stage": "Bachillerato General",
  "standalone": true,
  "subject": "math",
  "cover": "voting",
  "level": "Intermedio",
  "tagline": "Repartir unidades indivisibles · Mayoría o pluralidad · Decidir si una elección está determinada",
  "description": "Se reparten 5 plazas entre grupos con pesos 47,32,21 usando mayores restos. ¿Quién obtiene la última plaza?",
  "chapters": [
    {
      "title": "Repartos, cuotas y votación",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Repartir unidades indivisibles",
          "icon": "layers",
          "summary": "Se reparten 5 plazas entre grupos con pesos 47,32,21 usando mayores restos. ¿Quién obtiene la última plaza?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Repartir unidades indivisibles",
              "body": "Se reparten 5 plazas entre grupos con pesos 47,32,21 usando mayores restos. ¿Quién obtiene la última plaza?",
              "notebook": {
                "model": "Las cuotas se calculan multiplicando 5 por la fracción de votos de cada grupo. Por ejemplo, 5·47/100=2,35. Las otras cuotas son 1,60 y 1,05. Asigna sus partes enteras: 2,1,1. Queda una plaza y el mayor resto es 0,60. El resultado es 2,2,1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Repartir unidades indivisibles",
              "kicker": "Cómo se resuelve",
              "body": "Una cuota ideal puede ser fraccionaria. El método de mayores restos completa las partes enteras en orden descendente de restos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Con cuotas 3,1; 0,95 y 0,95 para cinco plazas, ¿qué asignación resulta?",
              "choices": [
                {
                  "t": "4,1,0",
                  "why": "Los dos restos de 0,95 superan al resto de 0,1 y quedan dos plazas."
                },
                {
                  "t": "3,1,1",
                  "ok": true
                }
              ],
              "explain": "Tras dar tres a la primera opción quedan dos, una para cada resto de 0,95."
            }
          ],
          "recap": [
            "Una cuota ideal puede ser fraccionaria. El método de mayores restos completa las partes enteras en orden descendente de restos."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Mayoría o pluralidad",
          "icon": "layers",
          "summary": "En una elección sin segunda vuelta con tres opciones, A obtiene 41, B 35 y C 24 votos. ¿Qué gana A?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Mayoría o pluralidad",
              "body": "En una elección sin segunda vuelta con tres opciones, A obtiene 41, B 35 y C 24 votos. ¿Qué gana A?",
              "notebook": {
                "model": "A tiene más votos que cada otra opción. Sobre cien votos no supera cincuenta, así que tiene pluralidad sin mayoría absoluta.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Mayoría o pluralidad",
              "kicker": "Cómo se resuelve",
              "body": "La mayoría absoluta exige más de la mitad. La regla de pluralidad elige la opción más votada. La regla concreta puede cambiar el resultado."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si hay segunda vuelta entre A y B y los 24 votantes de C prefieren a B, ¿quién gana si todos repiten voto salvo esa transferencia?",
              "choices": [
                {
                  "t": "B con 59",
                  "ok": true
                },
                {
                  "t": "A con 41",
                  "why": "Los votos de la segunda vuelta se vuelven a contar."
                }
              ],
              "explain": "B suma 35+24 y supera los 41 de A."
            }
          ],
          "recap": [
            "La mayoría absoluta exige más de la mitad. La regla de pluralidad elige la opción más votada. La regla concreta puede cambiar el resultado."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Decidir si una elección está determinada",
          "icon": "layers",
          "summary": "En primera vuelta A obtiene 40 votos, B 35 y C 25. Si pasan A y B y todos vuelven a votar, ¿conoces ya el ganador?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Decidir si una elección está determinada",
              "body": "En primera vuelta A obtiene 40 votos, B 35 y C 25. Si pasan A y B y todos vuelven a votar, ¿conoces ya el ganador?",
              "notebook": {
                "model": "Si los 25 apoyan a A, A gana 65 a 35. Si todos apoyan a B, B gana 60 a 40. Falta conocer las preferencias de quienes votaron C incluso si A y B conservan sus votos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Decidir si una elección está determinada",
              "kicker": "Cómo se resuelve",
              "body": "Los resultados agregados de una primera preferencia no fijan el orden completo de preferencias."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si A y B conservan sus votos y los 25 de C se reparten entre ambas, ¿cuántos de esos 25 necesita B como mínimo para ganar?",
              "answer": 16.0,
              "explain": "Si B recibe t, compara 35+t con 40+25−t. Se exige t>15.",
              "wrong": [
                {
                  "v": 6.0,
                  "why": "Los votos de C que no van a B se suman a A."
                }
              ]
            }
          ],
          "recap": [
            "Los resultados agregados de una primera preferencia no fijan el orden completo de preferencias."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Detectar un empate que requiere una regla",
          "icon": "layers",
          "summary": "Detectar un empate que requiere una regla",
          "steps": [
            {
              "type": "explain",
              "title": "Detectar un empate que requiere una regla",
              "kicker": "Anticipa el primer paso",
              "body": "Reparte tres plazas entre grupos A, B y C con 50, 25 y 25 votos por mayores restos. ¿Está determinado el resultado?",
              "notebook": {
                "model": "Las cuotas son 1,5; 0,75; 0,75. Asigna una a A. Las otras dos corresponden a B y C, por tener los dos restos mayores; aquí su empate no cambia el reparto.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Si hay dos plazas y votos 50,25,25, ¿cuántas plazas recibe A con seguridad?",
              "answer": 1,
              "hint": "Calcula las cuotas antes de repartir el resto.",
              "explain": "Las cuotas son 1; 0,5; 0,5. A ya tiene una y la otra queda en disputa entre B y C."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Con esas dos plazas, ¿qué dato falta para decidir el reparto completo? Propón una regla que lo determine.",
              "notebook": {
                "model": "Los restos de B y C empatan para una sola plaza. Necesitas un desempate anunciado, por ejemplo prioridad alfabética o sorteo. Con prioridad alfabética el reparto es A=1, B=1, C=0.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "Las cuotas son 1; 0,5; 0,5. A ya tiene una y la otra queda en disputa entre B y C."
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
