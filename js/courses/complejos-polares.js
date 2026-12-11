import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "complejos-polares",
  "title": "Forma polar, De Moivre y raíces complejas",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "complex",
  "level": "Avanzado",
  "tagline": "Determinar el argumento · Potencias de De Moivre · Repartir las raíces",
  "description": "Ubica z=−1+i en el plano. ¿Qué distancia y qué giro lo identifican?",
  "chapters": [
    {
      "title": "Forma polar, De Moivre y raíces complejas",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Determinar el argumento",
          "icon": "layers",
          "summary": "Ubica z=−1+i en el plano. ¿Qué distancia y qué giro lo identifican?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Determinar el argumento",
              "body": "Ubica z=−1+i en el plano. ¿Qué distancia y qué giro lo identifican?",
              "notebook": {
                "model": "El punto (−1,1) está en el segundo cuadrante. Su módulo es √2 y un argumento es 3π/4. Añadir vueltas enteras conserva el punto.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Determinar el argumento",
              "kicker": "Cómo se resuelve",
              "body": "En a+bi, a es la parte real y b la parte imaginaria. El módulo es √(a²+b²). Un argumento es el ángulo medido desde el eje real positivo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué argumento corresponde a −1−i entre 0 y 2π?",
              "choices": [
                {
                  "t": "π/4",
                  "why": "La tangente coincide, pero el punto está en el tercer cuadrante."
                },
                {
                  "t": "5π/4",
                  "ok": true
                }
              ],
              "explain": "El ángulo de referencia es π/4. Súmalo a π."
            }
          ],
          "recap": [
            "En a+bi, a es la parte real y b la parte imaginaria. El módulo es √(a²+b²). Un argumento es el ángulo medido desde el eje real positivo."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Potencias de De Moivre",
          "icon": "layers",
          "summary": "¿Cuánto es (1+i)⁴ sin desarrollar cuatro paréntesis?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Potencias de De Moivre",
              "body": "¿Cuánto es (1+i)⁴ sin desarrollar cuatro paréntesis?",
              "notebook": {
                "model": "El módulo es √2 y el argumento π/4. Eleva el módulo a 4 y multiplica el argumento por 4. Obtienes módulo 4 y argumento π: el valor es −4.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Potencias de De Moivre",
              "kicker": "Cómo se resuelve",
              "body": "De Moivre establece (r(cos θ+i sen θ))ⁿ=rⁿ(cos nθ+i sen nθ) para enteros n, con z≠0 si n es negativo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Un complejo tiene módulo 2 y argumento π/3. ¿Cuál es su cubo?",
              "choices": [
                {
                  "t": "−8",
                  "ok": true
                },
                {
                  "t": "8",
                  "why": "El ángulo triplicado es π, no una vuelta completa."
                }
              ],
              "explain": "El módulo es 2³ y el argumento es π."
            }
          ],
          "recap": [
            "De Moivre establece (r(cos θ+i sen θ))ⁿ=rⁿ(cos nθ+i sen nθ) para enteros n, con z≠0 si n es negativo."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Repartir las raíces",
          "icon": "layers",
          "summary": "¿Cuántas raíces cúbicas distintas tiene −8 y dónde se encuentran?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Repartir las raíces",
              "body": "¿Cuántas raíces cúbicas distintas tiene −8 y dónde se encuentran?",
              "notebook": {
                "model": "El módulo de cada raíz es 2. Usa los argumentos (π+2kπ)/3 con k=0,1,2. Salen π/3, π y 5π/3: un triángulo equilátero en el círculo de radio 2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Repartir las raíces",
              "kicker": "Cómo se resuelve",
              "body": "Para un número distinto de cero, las n raíces n-ésimas complejas se separan por un ángulo de 2π/n."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué ángulo separa raíces cuartas consecutivas de 16?",
              "choices": [
                {
                  "t": "π/4",
                  "why": "Reparte una vuelta completa de 2π entre cuatro."
                },
                {
                  "t": "π/2",
                  "ok": true
                }
              ],
              "explain": "Los argumentos son 0, π/2, π y 3π/2."
            }
          ],
          "recap": [
            "Para un número distinto de cero, las n raíces n-ésimas complejas se separan por un ángulo de 2π/n."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Recuperar un giro a partir de su potencia",
          "icon": "layers",
          "summary": "Un operador multiplica números complejos por z. Al aplicarlo dos veces equivale a multiplicar por −4. ¿Qué operadores pueden ser?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Recuperar un giro a partir de su potencia",
              "body": "Un operador multiplica números complejos por z. Al aplicarlo dos veces equivale a multiplicar por −4. ¿Qué operadores pueden ser?",
              "notebook": {
                "model": "Resuelve z²=−4. El módulo de z es 2. Dos ángulos duplicados pueden dar π módulo 2π: π/2 y 3π/2. Los operadores son 2i y −2i.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Recuperar un giro a partir de su potencia",
              "kicker": "Cómo se resuelve",
              "body": "Conocer la composición de una rotación y escala consigo misma puede dejar varios giros compatibles."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si además el punto 1 pasa al semiplano superior tras una sola aplicación, ¿qué operador sirve?",
              "choices": [
                {
                  "t": "2i",
                  "ok": true
                },
                {
                  "t": "−2i",
                  "why": "Al multiplicar 1 por −2i se llega al semiplano inferior."
                }
              ],
              "explain": "El signo de la parte imaginaria distingue las dos raíces."
            }
          ],
          "recap": [
            "Conocer la composición de una rotación y escala consigo misma puede dejar varios giros compatibles."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Recuperar ángulos y módulos de una potencia",
          "icon": "layers",
          "summary": "Recuperar ángulos y módulos de una potencia",
          "steps": [
            {
              "type": "explain",
              "title": "Recuperar ángulos y módulos de una potencia",
              "kicker": "Anticipa el primer paso",
              "body": "Un número z cumple z³=8i. ¿Cómo obtienes todos los candidatos?",
              "notebook": {
                "model": "El módulo r cumple r³=8, luego r=2. Un argumento de 8i es π/2. Divide π/2+2kπ entre 3, para k=0,1,2. Los argumentos son π/6, 5π/6 y 3π/2.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "¿Cuántas de esas raíces tienen parte real estrictamente positiva?",
              "answer": 1,
              "hint": "Observa el coseno en cada uno de los tres ángulos.",
              "explain": "Solo π/6 tiene coseno positivo. En 5π/6 es negativo y en 3π/2 es cero."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Te dicen que una raíz está en el semiplano superior. ¿Eso selecciona una sola de las tres? ¿Qué condición lo haría?",
              "notebook": {
                "model": "No: π/6 y 5π/6 tienen seno positivo. Añadir que la parte real es positiva selecciona π/6.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "Solo π/6 tiene coseno positivo. En 5π/6 es negativo y en 3π/2 es cero."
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
