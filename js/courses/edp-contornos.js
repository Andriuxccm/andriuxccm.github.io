import { figurasEtapa } from '../topics/figuras-unidades-etapa.js';
export default {
  "id": "edp-contornos",
  "title": "EDP: transporte, calor, ondas y contorno",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "diffeq",
  "level": "Avanzado",
  "tagline": "Seguir una característica · Calor y modos · Distinguir condiciones iniciales",
  "description": "Un perfil de altura u₀(x) se desplaza a la derecha a velocidad 2 sin deformarse. ¿Qué valor llega al punto x en el instante t?",
  "chapters": [
    {
      "title": "EDP: transporte, calor, ondas y contorno",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Seguir una característica",
          "icon": "layers",
          "summary": "Un perfil de altura u₀(x) se desplaza a la derecha a velocidad 2 sin deformarse. ¿Qué valor llega al punto x en el instante t?",
          "steps": [
            {
              widget: figurasEtapa['edp-contornos'],
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Seguir una característica",
              "body": "Un perfil de altura u₀(x) se desplaza a la derecha a velocidad 2 sin deformarse. ¿Qué valor llega al punto x en el instante t?",
              "notebook": {
                "model": "Retrocede la distancia 2t. El valor observado partió de x−2t. Así u(x,t)=u₀(x−2t) satisface uₜ+2uₓ=0 para un perfil diferenciable.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Seguir una característica",
              "kicker": "Cómo se resuelve",
              "body": "Una característica es una curva del espacio-tiempo a lo largo de la cual la ecuación se simplifica."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si u₀(x)=x², ¿cuánto vale u(5,2)?",
              "answer": 1.0,
              "explain": "(5−2·2)²=1.",
              "wrong": [
                {
                  "v": 81.0,
                  "why": "Para rastrear la procedencia retrocede, no avances."
                }
              ]
            }
          ],
          "recap": [
            "Una característica es una curva del espacio-tiempo a lo largo de la cual la ecuación se simplifica."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Calor y modos",
          "icon": "layers",
          "summary": "Una barra ocupa [0,π], con extremos a temperatura cero y perfil inicial sen(x). Para uₜ=uₓₓ, ¿cómo cambia ese perfil?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Calor y modos",
              "body": "Una barra ocupa [0,π], con extremos a temperatura cero y perfil inicial sen(x). Para uₜ=uₓₓ, ¿cómo cambia ese perfil?",
              "notebook": {
                "model": "Prueba u=A(t)sen(x). Derivar dos veces en x devuelve −A sen(x). Entonces A′=−A y A(0)=1. La solución es e^(−t)sen(x).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Calor y modos",
              "kicker": "Cómo se resuelve",
              "body": "Separar variables consiste en buscar una solución como producto de una función espacial y una temporal que respeten los datos de contorno."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para sen(2x), ¿cómo decae la amplitud?",
              "choices": [
                {
                  "t": "e^(−4t)",
                  "ok": true
                },
                {
                  "t": "e^(−2t)",
                  "why": "La segunda derivada introduce dos factores 2."
                }
              ],
              "explain": "La amplitud cumple A′=−4A."
            }
          ],
          "recap": [
            "Separar variables consiste en buscar una solución como producto de una función espacial y una temporal que respeten los datos de contorno."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Distinguir condiciones iniciales",
          "icon": "layers",
          "summary": "Una cuerda cumple uₜₜ=c²uₓₓ. ¿Basta con dar su forma inicial para predecir su movimiento?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Distinguir condiciones iniciales",
              "body": "Una cuerda cumple uₜₜ=c²uₓₓ. ¿Basta con dar su forma inicial para predecir su movimiento?",
              "notebook": {
                "model": "Dos cuerdas pueden empezar rectas y tener velocidades iniciales distintas. La segunda derivada temporal exige indicar también la velocidad inicial, además de fijar las condiciones en los extremos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Distinguir condiciones iniciales",
              "kicker": "Cómo se resuelve",
              "body": "Un dato inicial se prescribe en un instante. Un dato de frontera se prescribe en el borde espacial."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En el problema estacionario u″=0 en [0,1] con u(0)=2 y u(1)=5, ¿cuál es la solución?",
              "choices": [
                {
                  "t": "u(x)=2+5x",
                  "why": "Comprueba el extremo derecho."
                },
                {
                  "t": "u(x)=2+3x",
                  "ok": true
                }
              ],
              "explain": "u″=0 obliga a una función afín. Las dos condiciones fijan ordenada y pendiente."
            }
          ],
          "recap": [
            "Un dato inicial se prescribe en un instante. Un dato de frontera se prescribe en el borde espacial."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Reconstruir una onda desde sus datos iniciales",
          "icon": "layers",
          "summary": "Reconstruir una onda desde sus datos iniciales",
          "steps": [
            {
              "type": "explain",
              "title": "Una cuerda en [0,π] con extremos fijos cumple uₜₜ=4uₓₓ. Si empieza con perfil sen(x) y velocidad cero, ¿qué amplitud tendrá?",
              "body": "Prueba u=A(t)sen(x), que respeta los extremos. Queda A″=−4A. Escribe A=C cos(2t)+D sen(2t). De A(0)=1 sale C=1; de A′(0)=0 sale D=0.",
              "after": "Para una onda de segundo orden la posición y la velocidad iniciales fijan dos constantes independientes."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Con los mismos extremos, perfil cero y velocidad inicial 2sen(x), ¿qué amplitud sale?",
              "choices": [
                {
                  "t": "sen(2t)",
                  "ok": true
                },
                {
                  "t": "2sen(2t)",
                  "why": "Derivar introduce un factor 2 adicional."
                }
              ],
              "explain": "Para A=C cos(2t)+D sen(2t) el desplazamiento nulo impone C=0 y la velocidad inicial impone 2D=2."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Si solo conoces el perfil inicial sen(x), ¿queda fijada la posición en t=π/4?",
              "choices": [
                {
                  "t": "No, depende de D",
                  "ok": true
                },
                {
                  "t": "Sí, siempre es cero",
                  "why": "Solo sabes que C=1. En ese instante sen(2t)=1."
                }
              ],
              "explain": "Las amplitudes cos(2t) y cos(2t)+sen(2t) tienen el mismo perfil inicial y allí dan 0 y 1."
            }
          ],
          "recap": [
            "Para una onda de segundo orden la posición y la velocidad iniciales fijan dos constantes independientes."
          ]
        }
      ]
    }
  ]
};
