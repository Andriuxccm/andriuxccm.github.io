import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "probabilidad-aproximaciones",
  "title": "De Bernoulli a la aproximación normal",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "distributions",
  "level": "Avanzado",
  "tagline": "Comprobar el modelo binomial · Normal y corrección de continuidad · Elegir un modelo para una cola rara",
  "description": "Un control da éxito con probabilidad 0,3. Repites diez controles independientes con esa misma probabilidad. ¿Cuánto esperas obtener?",
  "chapters": [
    {
      "title": "De Bernoulli a la aproximación normal",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Comprobar el modelo binomial",
          "icon": "layers",
          "summary": "Un control da éxito con probabilidad 0,3. Repites diez controles independientes con esa misma probabilidad. ¿Cuánto esperas obtener?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Comprobar el modelo binomial",
              "body": "Un control da éxito con probabilidad 0,3. Repites diez controles independientes con esa misma probabilidad. ¿Cuánto esperas obtener?",
              "notebook": {
                "model": "Define X como número de éxitos. Es suma de diez indicadores con esperanza 0,3. E(X)=10·0,3=3. La desviación típica es √(10·0,3·0,7)=√2,1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Comprobar el modelo binomial",
              "kicker": "Cómo se resuelve",
              "body": "Una Bernoulli registra 0 o 1. Una binomial cuenta éxitos en n ensayos independientes con la misma probabilidad p."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Extraes tres cartas sin devolución y cuentas ases. ¿Es exactamente binomial?",
              "choices": [
                {
                  "t": "Sí, porque hay éxito o fracaso",
                  "why": "La probabilidad de sacar un as cambia con las extracciones."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Los ensayos no son independientes ni mantienen siempre la misma probabilidad condicional."
            }
          ],
          "recap": [
            "Una Bernoulli registra 0 o 1. Una binomial cuenta éxitos en n ensayos independientes con la misma probabilidad p."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Normal y corrección de continuidad",
          "icon": "layers",
          "summary": "Para 100 lanzamientos de una moneda equilibrada, quieres aproximar P(X≤54). ¿Dónde cortas una normal continua?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Normal y corrección de continuidad",
              "body": "Para 100 lanzamientos de una moneda equilibrada, quieres aproximar P(X≤54). ¿Dónde cortas una normal continua?",
              "notebook": {
                "model": "La media es 50 y la desviación típica 5. Con corrección de continuidad, incluye toda la barra centrada en 54: usa 54,5. El valor tipificado es (54,5−50)/5=0,9.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Normal y corrección de continuidad",
              "kicker": "Cómo se resuelve",
              "body": "Tipificar es restar la media y dividir por la desviación típica. La aproximación normal mejora cuando el número esperado de éxitos y fracasos es suficientemente grande."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para aproximar P(X≥55) con la misma corrección, ¿qué frontera inferior usas?",
              "choices": [
                {
                  "t": "54,5",
                  "ok": true
                },
                {
                  "t": "55,5",
                  "why": "55,5 excluiría la barra de 55."
                }
              ],
              "explain": "55 y los enteros superiores quedan a la derecha de 54,5."
            }
          ],
          "recap": [
            "Tipificar es restar la media y dividir por la desviación típica. La aproximación normal mejora cuando el número esperado de éxitos y fracasos es suficientemente grande."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Elegir un modelo para una cola rara",
          "icon": "layers",
          "summary": "Se hacen 20 pruebas independientes y la probabilidad de éxito es 0,01 en cada una. ¿Cómo calcularías la probabilidad de al menos un éxito?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Elegir un modelo para una cola rara",
              "body": "Se hacen 20 pruebas independientes y la probabilidad de éxito es 0,01 en cada una. ¿Cómo calcularías la probabilidad de al menos un éxito?",
              "notebook": {
                "model": "Usa el suceso complementario. La probabilidad de cero éxitos es 0,99²⁰. La pedida vale 1−0,99²⁰. Como el número esperado de éxitos es 0,2, la forma normal simétrica sería una mala aproximación.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Elegir un modelo para una cola rara",
              "kicker": "Cómo se resuelve",
              "body": "Los sucesos raros pueden producir una binomial muy asimétrica. La fórmula exacta del complemento evita sumar muchas posibilidades."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Sin independencia, pero con la misma probabilidad individual, ¿queda fijada la probabilidad de al menos un éxito?",
              "choices": [
                {
                  "t": "Sí: siempre es 1−0,99²⁰",
                  "why": "El producto de probabilidades presupone independencia."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Si todas las pruebas comparten siempre el mismo resultado, la probabilidad buscada es solo 0,01."
            }
          ],
          "recap": [
            "Los sucesos raros pueden producir una binomial muy asimétrica. La fórmula exacta del complemento evita sumar muchas posibilidades."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Pasar de una frontera a una probabilidad",
          "icon": "layers",
          "summary": "Pasar de una frontera a una probabilidad",
          "steps": [
            {
              "type": "explain",
              "title": "Pasar de una frontera a una probabilidad",
              "kicker": "Anticipa el primer paso",
              "body": "Una moneda equilibrada se lanza 100 veces. Estima la probabilidad de como máximo 54 caras usando Φ(0,9)=0,8159.",
              "notebook": {
                "model": "Define X con media 50 y desviación 5. Para incluir toda la barra de 54 usa 54,5. Tipifica: z=(54,5−50)/5=0,9. Φ(z) da el área a la izquierda; la aproximación es 0,8159.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Con la misma aproximación, ¿qué probabilidad hay de 55 caras o más?",
              "answer": 0.1841,
              "hint": "Los sucesos X≤54 y X≥55 se complementan.",
              "explain": "Resta 0,8159 de uno. Se usa la misma frontera 54,5."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "¿Qué expresión daría la probabilidad exacta de exactamente 50 caras y por qué usar una densidad normal en x=50 no basta?",
              "notebook": {
                "model": "La probabilidad binomial exacta es C(100,50)·(1/2)¹⁰⁰. Una densidad evaluada en un punto no es un área. Para aproximarla con normal se integra entre 49,5 y 50,5.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "Resta 0,8159 de uno. Se usa la misma frontera 54,5."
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
