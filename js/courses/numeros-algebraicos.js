import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "numeros-algebraicos",
  "title": "Teoría algebraica y analítica de números",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "primes",
  "level": "Avanzado",
  "tagline": "La norma gaussiana · Productos sobre primos · Distinguir un resultado exacto de una estimación",
  "description": "Los enteros gaussianos tienen forma a+bi con a y b enteros. ¿Por qué 2 se puede factorizar allí?",
  "chapters": [
    {
      "title": "Teoría algebraica y analítica de números",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "La norma gaussiana",
          "icon": "layers",
          "summary": "Los enteros gaussianos tienen forma a+bi con a y b enteros. ¿Por qué 2 se puede factorizar allí?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "La norma gaussiana",
              "body": "Los enteros gaussianos tienen forma a+bi con a y b enteros. ¿Por qué 2 se puede factorizar allí?",
              "notebook": {
                "model": "Multiplica (1+i)(1−i). Los términos i se cancelan y queda 1−i²=2. Cada factor tiene norma 2 y no es una unidad.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "La norma gaussiana",
              "kicker": "Cómo se resuelve",
              "body": "La norma gaussiana N(a+bi)=a²+b² es multiplicativa. Una unidad tiene norma 1."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Qué norma tiene (2+i)(1+i)?",
              "answer": 10.0,
              "explain": "Las normas son 5 y 2.",
              "wrong": [
                {
                  "v": 7.0,
                  "why": "Las normas se multiplican cuando los números se multiplican."
                }
              ]
            }
          ],
          "recap": [
            "La norma gaussiana N(a+bi)=a²+b² es multiplicativa. Una unidad tiene norma 1."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Productos sobre primos",
          "icon": "layers",
          "summary": "En el producto de 1+1/p²+1/p⁴+… sobre los primos, ¿cómo aparece 1/36?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Productos sobre primos",
              "body": "En el producto de 1+1/p²+1/p⁴+… sobre los primos, ¿cómo aparece 1/36?",
              "notebook": {
                "model": "Factoriza 6=2·3. Elige 1/2² del factor de 2 y 1/3² del de 3. En los demás elige 1. La factorización única impide contar dos veces el mismo entero.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Productos sobre primos",
              "kicker": "Cómo se resuelve",
              "body": "Para s real mayor que 1, el producto de Euler expresa la serie de 1/nˢ como producto de factores geométricos sobre los primos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cómo aparece el término 1/16 para s=2?",
              "choices": [
                {
                  "t": "Con el segundo exponente no nulo del factor de 2",
                  "ok": true
                },
                {
                  "t": "Con dos factores de primos distintos",
                  "why": "4 solo tiene el factor primo 2."
                }
              ],
              "explain": "4=2² y 1/4²=1/2⁴."
            }
          ],
          "recap": [
            "Para s real mayor que 1, el producto de Euler expresa la serie de 1/nˢ como producto de factores geométricos sobre los primos."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Distinguir un resultado exacto de una estimación",
          "icon": "layers",
          "summary": "Para x=10 hay cuatro primos menores o iguales que x. ¿Qué predice comparar π(x) con x/ln(x)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Distinguir un resultado exacto de una estimación",
              "body": "Para x=10 hay cuatro primos menores o iguales que x. ¿Qué predice comparar π(x) con x/ln(x)?",
              "notebook": {
                "model": "En este caso 10/ln(10) vale aproximadamente 4,34. La comparación ofrece una aproximación. El teorema de los números primos afirma que el cociente de ambas cantidades tiende a 1 cuando x tiende a infinito.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Distinguir un resultado exacto de una estimación",
              "kicker": "Cómo se resuelve",
              "body": "π(x) cuenta primos hasta x y ln es el logaritmo natural. La equivalencia asintótica controla el error relativo en el límite."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿De ese teorema se deduce que π(x)−x/ln(x) tiende a cero?",
              "choices": [
                {
                  "t": "Sí",
                  "why": "Un cociente que tiende a uno no obliga a que la diferencia tienda a cero."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Compara x+√x con x: su cociente tiende a 1 y la diferencia crece."
            }
          ],
          "recap": [
            "π(x) cuenta primos hasta x y ln es el logaritmo natural. La equivalencia asintótica controla el error relativo en el límite."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Una norma para descartar y para probar",
          "icon": "layers",
          "summary": "Una norma para descartar y para probar",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "¿Se puede descomponer el entero gaussiano 1+2i en dos factores no unitarios?",
              "notebook": {
                "model": "Su norma es 1²+2²=5. Las normas de factores no nulos no unitarios son enteros mayores que uno. Como 5 es primo en los enteros, no hay dos normas posibles para ese producto.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "La norma de 3 es 9. ¿Basta la composición de 9 para concluir que 3 se factoriza en los enteros gaussianos?",
              "choices": [
                {
                  "t": "Sí, porque 9=3·3",
                  "why": "Ser una norma requiere representación como suma de dos cuadrados enteros."
                },
                {
                  "t": "No, harían falta factores de norma 3",
                  "ok": true
                }
              ],
              "explain": "Los cuadrados módulo 4 son 0 o 1, por lo que a²+b² nunca vale 3. Así, 3 no se descompone en dos no unidades."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "En el producto de Euler para s=2 conservas solo los primos 2 y 3. ¿Aparece 1/100? ¿Y 1/144?",
              "notebook": {
                "model": "Los términos son 1/n² con n=2ᵃ3ᵇ. Para n=10 falta el primo 5, así que 1/100 no aparece. Para n=12=2²·3 aparecen los factores 1/16 y 1/9, cuyo producto es 1/144.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "Los cuadrados módulo 4 son 0 o 1, por lo que a²+b² nunca vale 3. Así, 3 no se descompone en dos no unidades."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
