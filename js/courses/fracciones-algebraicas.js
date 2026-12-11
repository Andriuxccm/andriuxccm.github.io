import { figures } from './_ampliacion-figuras.js';
import { finalAnalitica } from './_retos-analitica.js';
const course = {
  "id": "fracciones-algebraicas",
  "title": "Fracciones algebraicas y ecuaciones racionales",
  "stage": "ESO",
  "standalone": true,
  "subject": "math",
  "cover": "balance",
  "level": "Intermedio",
  "tagline": "Valores excluidos · Eliminar denominadores · Una ecuación sin solución",
  "description": "¿Vale siempre (x²−1)/(x−1)=x+1?",
  "chapters": [
    {
      "title": "Fracciones algebraicas y ecuaciones racionales",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Valores excluidos",
          "icon": "layers",
          "summary": "¿Vale siempre (x²−1)/(x−1)=x+1?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Valores excluidos",
              "body": "¿Vale siempre (x²−1)/(x−1)=x+1?",
              "notebook": {
                "model": "El numerador es (x−1)(x+1). Cancela x−1 solo donde ese factor no vale cero. En x=1 la primera expresión carece de valor.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Valores excluidos",
              "kicker": "Cómo se resuelve",
              "body": "El dominio reúne los valores permitidos. Anota los ceros de los denominadores antes de simplificar."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuál es el dominio de (x²−4)/(x+2)?",
              "choices": [
                {
                  "t": "Todos los reales",
                  "why": "La simplificación no recupera el punto donde inicialmente se dividía por cero."
                },
                {
                  "t": "Todos los reales salvo −2",
                  "ok": true
                }
              ],
              "explain": "Cancela x+2 y conserva la restricción x≠−2."
            }
          ],
          "recap": [
            "El dominio reúne los valores permitidos. Anota los ceros de los denominadores antes de simplificar."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Eliminar denominadores",
          "icon": "layers",
          "summary": "¿Cómo resolverías 2/x=3/(x+1)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Eliminar denominadores",
              "body": "¿Cómo resolverías 2/x=3/(x+1)?",
              "notebook": {
                "model": "Excluye 0 y −1. Multiplica ambos miembros por x(x+1). Queda 2(x+1)=3x, de donde x=2. Comprueba que ambos cocientes valen 1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Eliminar denominadores",
              "kicker": "Cómo se resuelve",
              "body": "El denominador común contiene todos los factores necesarios para eliminar las divisiones."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Resuelve 1/x+1/(2x)=3/4.",
              "choices": [
                {
                  "t": "x=2",
                  "ok": true
                },
                {
                  "t": "x=1",
                  "why": "Con x=1 la suma vale 1,5 y no 0,75."
                }
              ],
              "explain": "Como 1/x=2/(2x), sumar 1/(2x) deja 3/(2x)=3/4. Multiplica en cruz y comprueba x=2."
            }
          ],
          "recap": [
            "El denominador común contiene todos los factores necesarios para eliminar las divisiones."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Una ecuación sin solución",
          "icon": "layers",
          "summary": "¿Qué ocurre al resolver (x+1)/(x−1)=2/(x−1)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Una ecuación sin solución",
              "body": "¿Qué ocurre al resolver (x+1)/(x−1)=2/(x−1)?",
              "notebook": {
                "model": "Anota x≠1. Si multiplicas por x−1 obtienes x+1=2. El único candidato es 1, que estaba excluido.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Una ecuación sin solución",
              "kicker": "Cómo se resuelve",
              "body": "Verifica las restricciones aunque el cálculo produzca un único candidato."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué soluciones tiene (x²−4)/(x−2)=4?",
              "choices": [
                {
                  "t": "x=2",
                  "why": "El denominador original vale cero para ese candidato."
                },
                {
                  "t": "Ninguna",
                  "ok": true
                }
              ],
              "explain": "Simplificar da x+2=4, pero el dominio excluye 2."
            }
          ],
          "recap": [
            "Verifica las restricciones aunque el cálculo produzca un único candidato."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Problemas de tiempo y tasa",
          "icon": "layers",
          "summary": "Una máquina tarda 6 horas en terminar un trabajo. Con otra tarda 4 horas. ¿Cuánto tarda la segunda sola?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Problemas de tiempo y tasa",
              "body": "Una máquina tarda 6 horas en terminar un trabajo. Con otra tarda 4 horas. ¿Cuánto tarda la segunda sola?",
              "notebook": {
                "model": "En una hora las dos hacen 1/4 del trabajo y la primera hace 1/6. La segunda hace 1/4−1/6=1/12. Tarda 12 horas.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Problemas de tiempo y tasa",
              "kicker": "Cómo se resuelve",
              "body": "Una tasa expresa trabajo por unidad de tiempo. Se suman las tasas cuando trabajan a la vez a ritmo constante."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Una bomba llena un depósito en 3 h y ambas lo llenan en 2 h. ¿Cuánto tarda la otra?",
              "answer": 6.0,
              "explain": "Su tasa es 1/2−1/3=1/6 del depósito por hora.",
              "unit": "h",
              "wrong": [
                {
                  "v": 1.0,
                  "why": "Restar duraciones no da el tiempo de la segunda bomba."
                }
              ]
            }
          ],
          "recap": [
            "Una tasa expresa trabajo por unidad de tiempo. Se suman las tasas cuando trabajan a la vez a ritmo constante."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Sumar, multiplicar y dividir conservando el dominio",
          "icon": "layers",
          "summary": "Sumar, multiplicar y dividir conservando el dominio",
          "steps": [
            {
              "type": "explain",
              "title": "Sumar, multiplicar y dividir conservando el dominio",
              "kicker": "Anticipa el primer paso",
              "body": "¿Cómo se suma 1/(x−1)+2/(x+1)?",
              "notebook": {
                "model": "Excluye −1 y 1. Multiplica la primera fracción arriba y abajo por x+1 y la segunda por x−1. Suma numeradores: x+1+2x−2=3x−1. El resultado es (3x−1)/(x²−1).",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Para x=3, ¿cuánto vale esa suma?",
              "answer": 1,
              "hint": "Calcula ambas fracciones originales para comprobar tu total.",
              "explain": "En 3 son 1/2 y 2/4. Su suma es 1, igual a (9−1)/(9−1)."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "¿En qué dominio se puede dividir (x²−1)/(x−1) entre (x+1)/x? Simplifica y explica todas las exclusiones.",
              "notebook": {
                "model": "Excluye x=1 por el primer denominador y 0 por el segundo. El divisor tampoco puede valer cero, así que excluye −1. Multiplica por x/(x+1), factoriza y queda x en ese dominio.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "En 3 son 1/2 y 2/4. Su suma es 1, igual a (9−1)/(9−1)."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = figures[course.id];
course.chapters[0].lessons.push(finalAnalitica(course.id));
export default course;
