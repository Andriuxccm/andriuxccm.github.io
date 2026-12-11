import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "operadores",
  "title": "Análisis de operadores en espacios normados",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "linalg",
  "level": "Avanzado",
  "tagline": "Medir amplificación · Distinguir sucesiones y operadores · Reconocer el espectro en dimensión finita",
  "description": "En el plano euclídeo T(x,y)=(3x,y). ¿Cuál es la máxima longitud de la imagen de un vector unitario?",
  "chapters": [
    {
      "title": "Análisis de operadores en espacios normados",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Medir amplificación",
          "icon": "layers",
          "summary": "En el plano euclídeo T(x,y)=(3x,y). ¿Cuál es la máxima longitud de la imagen de un vector unitario?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Medir amplificación",
              "body": "En el plano euclídeo T(x,y)=(3x,y). ¿Cuál es la máxima longitud de la imagen de un vector unitario?",
              "notebook": {
                "model": "El cuadrado de la longitud resultante es 9x²+y²≤9(x²+y²)=9. En (1,0) alcanza 9. La máxima longitud es 3.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Medir amplificación",
              "kicker": "Cómo se resuelve",
              "body": "La norma de un operador lineal acotado es el supremo de la longitud de Tx para vectores de norma uno."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Para S(x,y)=(0,2y), ¿cuánto vale su norma?",
              "answer": 2.0,
              "explain": "La cota 2 se alcanza en (0,1).",
              "wrong": [
                {
                  "v": 4.0,
                  "why": "Has calculado la longitud al cuadrado."
                }
              ]
            }
          ],
          "recap": [
            "La norma de un operador lineal acotado es el supremo de la longitud de Tx para vectores de norma uno."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Distinguir sucesiones y operadores",
          "icon": "layers",
          "summary": "En las sucesiones de cuadrado sumable, desplaza cada término una posición a la derecha y pon cero delante. ¿Qué ocurre con la norma?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Distinguir sucesiones y operadores",
              "body": "En las sucesiones de cuadrado sumable, desplaza cada término una posición a la derecha y pon cero delante. ¿Qué ocurre con la norma?",
              "notebook": {
                "model": "La suma de los cuadrados sigue siendo la misma. El desplazamiento es una isometría lineal de norma uno.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Distinguir sucesiones y operadores",
              "kicker": "Cómo se resuelve",
              "body": "Una isometría conserva distancias. La sobreyectividad exige además que cada elemento del codominio tenga preimagen."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Tiene preimagen la sucesión (1,0,0,…) bajo ese desplazamiento?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, la misma sucesión",
                  "why": "Toda salida empieza por cero."
                }
              ],
              "explain": "Por tanto, el desplazamiento conserva la norma sin ser sobreyectivo."
            }
          ],
          "recap": [
            "Una isometría conserva distancias. La sobreyectividad exige además que cada elemento del codominio tenga preimagen."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Reconocer el espectro en dimensión finita",
          "icon": "layers",
          "summary": "En R², T(x,y)=(3x,y). ¿Cuándo deja de ser invertible T−λI?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reconocer el espectro en dimensión finita",
              "body": "En R², T(x,y)=(3x,y). ¿Cuándo deja de ser invertible T−λI?",
              "notebook": {
                "model": "La matriz es diagonal, con entradas 3−λ y 1−λ. Su determinante se anula para λ=3 o λ=1. En esos casos hay un vector propio no nulo.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reconocer el espectro en dimensión finita",
              "kicker": "Cómo se resuelve",
              "body": "Fija el cuerpo escalar, aquí R. En dimensión finita λ pertenece al espectro si la matriz T−λI carece de inversa, exactamente cuando hay un vector propio no nulo para ese λ. I es la identidad."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para λ=2, ¿es invertible T−2I?",
              "choices": [
                {
                  "t": "No, porque 2 está entre los autovalores",
                  "why": "El intervalo entre dos autovalores no tiene por qué pertenecer al espectro."
                },
                {
                  "t": "Sí",
                  "ok": true
                }
              ],
              "explain": "La matriz diagonal tiene entradas 1 y −1. Ambas admiten inverso."
            }
          ],
          "recap": [
            "Fija el cuerpo escalar, aquí R. En dimensión finita λ pertenece al espectro si la matriz T−λI carece de inversa, exactamente cuando hay un vector propio no nulo para ese λ. I es la identidad."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Una norma que nunca se alcanza",
          "icon": "layers",
          "summary": "Una norma que nunca se alcanza",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "En las sucesiones reales de cuadrado sumable, T multiplica la coordenada n por n/(n+1), para n≥1. ¿Qué cota superior tiene su norma?",
              "notebook": {
                "model": "Cada peso es menor que 1. Al sumar cuadrados obtienes ‖Tx‖≤‖x‖. El vector unitario apoyado en la posición n se transforma en un vector de longitud n/(n+1), que se aproxima a 1. Por tanto ‖T‖=1.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "¿Existe un vector unitario cuya imagen tenga longitud 1?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, porque la norma del operador vale 1",
                  "why": "El supremo de longitudes no exige que se alcance."
                }
              ],
              "explain": "Cada coordenada no nula sufre una pérdida estricta al cuadrarla y la suma total también disminuye."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "En R³ toma los tres primeros pesos de T con la norma euclídea. ¿Cambia el resultado?",
              "notebook": {
                "model": "Los pesos son 1/2, 2/3 y 3/4. Toda longitud se amplifica a lo sumo por 3/4. El tercer vector de la base alcanza esa cota, así que ahora hay máximo y vale 3/4.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "Cada coordenada no nula sufre una pérdida estricta al cuadrarla y la suma total también disminuye."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
