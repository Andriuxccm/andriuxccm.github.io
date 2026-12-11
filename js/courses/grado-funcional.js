import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-funcional",
  "title": "Normas, operadores y análisis armónico",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "fourier",
  "level": "Avanzado",
  "tagline": "De norma a espacio completo · Norma de un operador y dual · Convolución y transformadas",
  "description": "Los polinomios en [0,1] con norma del supremo aproximan eˣ mediante sus polinomios de Taylor. ¿Son completos como espacio normado?",
  "chapters": [
    {
      "title": "Normas, operadores y análisis armónico",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "De norma a espacio completo",
          "icon": "layers",
          "summary": "Los polinomios en [0,1] con norma del supremo aproximan eˣ mediante sus polinomios de Taylor. ¿Son completos como espacio normado?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "De norma a espacio completo",
              "body": "Los polinomios en [0,1] con norma del supremo aproximan eˣ mediante sus polinomios de Taylor. ¿Son completos como espacio normado?",
              "notebook": {
                "model": "Los polinomios de Taylor convergen uniformemente a eˣ y por tanto forman una sucesión de Cauchy. Su límite no es un polinomio, de modo que falta un límite dentro del espacio.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "De norma a espacio completo",
              "kicker": "Cómo se resuelve",
              "body": "Un espacio de Banach es normado y completo. Un espacio de Hilbert es completo para la norma inducida por un producto escalar."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Es el espacio de funciones continuas en [0,1] con norma del supremo un Banach?",
              "choices": [
                {
                  "t": "No, porque tiene dimensión infinita",
                  "why": "La dimensión infinita no impide completitud."
                },
                {
                  "t": "Sí",
                  "ok": true
                }
              ],
              "explain": "Una sucesión de Cauchy uniforme tiene límite uniforme, y el límite uniforme de continuas es continuo."
            }
          ],
          "recap": [
            "Un espacio de Banach es normado y completo. Un espacio de Hilbert es completo para la norma inducida por un producto escalar."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Norma de un operador y dual",
          "icon": "layers",
          "summary": "En las funciones continuas con norma del supremo, toma T(f)=f(0). ¿Cuál es la norma de T?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Norma de un operador y dual",
              "body": "En las funciones continuas con norma del supremo, toma T(f)=f(0). ¿Cuál es la norma de T?",
              "notebook": {
                "model": "Se cumple abs(f(0))≤sup abs(f), así que la norma es a lo sumo 1. La función constante 1 alcanza ese cociente. La norma vale exactamente 1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Norma de un operador y dual",
              "kicker": "Cómo se resuelve",
              "body": "El dual continuo contiene los funcionales lineales acotados. La norma del operador es el supremo del tamaño de la salida sobre la bola unitaria."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si S(f)=3f(0), ¿cuánto vale su norma?",
              "answer": 3.0,
              "explain": "La misma función constante alcanza ahora el valor 3.",
              "wrong": [
                {
                  "v": 1.0,
                  "why": "Multiplicar la salida por 3 escala la cota óptima."
                }
              ]
            }
          ],
          "recap": [
            "El dual continuo contiene los funcionales lineales acotados. La norma del operador es el supremo del tamaño de la salida sobre la bola unitaria."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Convolución y transformadas",
          "icon": "layers",
          "summary": "Una señal discreta es (1,2) y un filtro tiene pesos (1,1), con cero fuera de ambos soportes. ¿Cuál es su convolución?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Convolución y transformadas",
              "body": "Una señal discreta es (1,2) y un filtro tiene pesos (1,1), con cero fuera de ambos soportes. ¿Cuál es su convolución?",
              "notebook": {
                "model": "Para cada posición suma productos con índices que den esa posición. En 0 sale 1; en 1, 1+2=3; en 2, 2. El resultado es (1,3,2).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Convolución y transformadas",
              "kicker": "Cómo se resuelve",
              "body": "La convolución combina desplazamientos ponderados. Con la convención usual, transformar una convolución por Fourier equivale a multiplicar transformadas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué hace convolucionar con un impulso unitario situado en el índice 0?",
              "choices": [
                {
                  "t": "Suma todos sus valores en una constante",
                  "why": "Solo contribuye un término a cada posición."
                },
                {
                  "t": "Deja la señal igual",
                  "ok": true
                }
              ],
              "explain": "El impulso selecciona la muestra original sin desplazarla."
            }
          ],
          "recap": [
            "La convolución combina desplazamientos ponderados. Con la convención usual, transformar una convolución por Fourier equivale a multiplicar transformadas."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Transformada de Laplace",
          "icon": "layers",
          "summary": "Calcula la transformada de la función constante 1 en t≥0 para s real positivo.",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Transformada de Laplace",
              "body": "Calcula la transformada de la función constante 1 en t≥0 para s real positivo.",
              "notebook": {
                "model": "Integra e^(−st) desde 0 hasta infinito. La primitiva es −e^(−st)/s. El término en infinito desaparece y queda 1/s.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Transformada de Laplace",
              "kicker": "Cómo se resuelve",
              "body": "La transformada de Laplace integra la señal multiplicada por un peso exponencial. La región de convergencia forma parte del resultado."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué transformada tiene e^(at) para s>a reales?",
              "choices": [
                {
                  "t": "1/(s−a)",
                  "ok": true
                },
                {
                  "t": "1/(s+a)",
                  "why": "Multiplica los exponentes correctamente: −st+at=−(s−a)t."
                }
              ],
              "explain": "Vuelve al caso de la constante sustituyendo s por s−a."
            }
          ],
          "recap": [
            "La transformada de Laplace integra la señal multiplicada por un peso exponencial. La región de convergencia forma parte del resultado."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Proyectar una función en un espacio de Hilbert",
          "icon": "layers",
          "summary": "Proyectar una función en un espacio de Hilbert",
          "steps": [
            {
              "type": "explain",
              "title": "En L²[0,1], aproxima f(t)=t por una constante c minimizando la integral de (t−c)². ¿Qué constante eliges?",
              "body": "El error debe ser ortogonal a la función constante 1. Integra (t−c)·1: 1/2−c=0. Luego c=1/2. Al sumar una desviación d al candidato, el error cuadrático aumenta en d².",
              "after": "En este espacio el producto escalar real es la integral del producto. La proyección ortogonal sobre un subespacio cerrado minimiza la distancia."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Si f(t)=2t+1, ¿qué constante minimiza el error cuadrático?",
              "choices": [
                {
                  "t": "2",
                  "ok": true
                },
                {
                  "t": "1",
                  "why": "El valor en t=0 no representa por sí solo todos los puntos del intervalo."
                }
              ],
              "explain": "El promedio de 2t+1 en el intervalo unidad es su integral: [t²+t] desde 0 hasta 1 da 2."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Una colección de vectores unitarios es ortogonal. ¿Basta para llamarla base ortonormal de todo el espacio?",
              "choices": [
                {
                  "t": "No, su espacio generado debe ser denso",
                  "ok": true
                },
                {
                  "t": "Sí, basta con ser ortogonales",
                  "why": "Un solo vector unitario del plano también cumple esas condiciones."
                }
              ],
              "explain": "La base debe permitir aproximar cualquier elemento mediante combinaciones de sus vectores."
            }
          ],
          "recap": [
            "En este espacio el producto escalar real es la integral del producto. La proyección ortogonal sobre un subespacio cerrado minimiza la distancia."
          ]
        }
      ]
    }
  ]
};
for (const lesson of course.chapters[0].lessons) {
  const widget = gradoFiguras[course.id]?.[lesson.id];
  if (widget) lesson.steps[0].widget = widget;
}
export default course;
