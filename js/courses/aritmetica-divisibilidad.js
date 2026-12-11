import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "aritmetica-divisibilidad",
  "title": "Múltiplos, divisores y elección entre MCD y mcm",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "numbers",
  "level": "Básico",
  "tagline": "Factorizar y agrupar · Coincidencias periódicas",
  "description": "Quieres hacer lotes iguales usando 18 peras y 24 manzanas sin que sobre fruta. ¿Cuál es el mayor número de lotes?",
  "chapters": [
    {
      "title": "Múltiplos, divisores y elección entre MCD y mcm",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Factorizar y agrupar",
          "icon": "layers",
          "summary": "Quieres hacer lotes iguales usando 18 peras y 24 manzanas sin que sobre fruta. ¿Cuál es el mayor número de lotes?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Factorizar y agrupar",
              "body": "Quieres hacer lotes iguales usando 18 peras y 24 manzanas sin que sobre fruta. ¿Cuál es el mayor número de lotes?",
              "notebook": {
                "model": "Busca un número que divida ambos totales. 18=2·3² y 24=2³·3. La parte común es 2·3=6. Cada lote lleva 3 peras y 4 manzanas.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Factorizar y agrupar",
              "kicker": "Cómo se resuelve",
              "body": "MCD es el máximo común divisor. Para hallarlo por factorización se toman los factores comunes con su menor exponente."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuántos lotes iguales como máximo salen de 12 peras y 20 manzanas?",
              "answer": 4.0,
              "explain": "12 y 20 son divisibles por 4 y no comparten un divisor mayor.",
              "wrong": [
                {
                  "v": 60.0,
                  "why": "60 no divide los dos totales."
                }
              ]
            }
          ],
          "recap": [
            "MCD es el máximo común divisor. Para hallarlo por factorización se toman los factores comunes con su menor exponente."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Coincidencias periódicas",
          "icon": "layers",
          "summary": "Dos campanas suenan juntas ahora. Una suena cada 6 minutos y otra cada 8. ¿Cuándo coinciden de nuevo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Coincidencias periódicas",
              "body": "Dos campanas suenan juntas ahora. Una suena cada 6 minutos y otra cada 8. ¿Cuándo coinciden de nuevo?",
              "notebook": {
                "model": "Enumera 6, 12, 18, 24 y 8, 16, 24. La primera coincidencia posterior es a los 24 minutos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Coincidencias periódicas",
              "kicker": "Cómo se resuelve",
              "body": "mcm es el mínimo común múltiplo positivo. En la factorización reúne todos los primos con su exponente máximo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Dos autobuses salen juntos y repiten cada 10 y 15 minutos. ¿Primera coincidencia posterior?",
              "choices": [
                {
                  "t": "30 minutos",
                  "ok": true
                },
                {
                  "t": "5 minutos",
                  "why": "Cinco es un divisor y aún no ha vuelto ninguno."
                }
              ],
              "explain": "30 es el menor múltiplo positivo común."
            }
          ],
          "recap": [
            "mcm es el mínimo común múltiplo positivo. En la factorización reúne todos los primos con su exponente máximo."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Escoger entre una división común y una coincidencia",
          "icon": "layers",
          "summary": "Escoger entre una división común y una coincidencia",
          "steps": [
            {
              "type": "explain",
              "title": "Escoger entre una división común y una coincidencia",
              "body": "Quieres hacer ramos iguales con 30 flores rojas y 42 blancas usando todas. ¿Cómo construyes los factores?",
              "after": "30=2·15=2·3·5. Para 42, divide por 2 y queda 21=3·7. En ambos encuentras el 2 y el 3. Con 2·3=6 ramos cada uno lleva 5 rojas y 7 blancas."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Dos señales repiten ciclos de 9 y 12 segundos. Acaban de coincidir. ¿Cuántos segundos pasan hasta su siguiente coincidencia?",
              "answer": 36.0,
              "wrong": [
                {
                  "v": 3.0,
                  "why": "Tres es un divisor común. La próxima señal simultánea debe completar ciclos de ambas."
                }
              ],
              "explain": "Múltiplos de 9: 9, 18, 27, 36. Los de 12 incluyen 12, 24, 36."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Con 9 rosas y 12 claveles formas el mayor número de ramos idénticos sin sobras. ¿Cuántos ramos haces?",
              "answer": 3.0,
              "wrong": [
                {
                  "v": 36.0,
                  "why": "36 ramos exigirían más flores de cada clase de las disponibles."
                }
              ],
              "explain": "Divide ambos totales por 3. Cada ramo contiene 3 rosas y 4 claveles. Ningún divisor mayor divide los dos totales."
            }
          ],
          "recap": [
            "30=2·15=2·3·5. Para 42, divide por 2 y queda 21=3·7. En ambos encuentras el 2 y el 3. Con 2·3=6 ramos cada uno lleva 5 rojas y 7 blancas."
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
