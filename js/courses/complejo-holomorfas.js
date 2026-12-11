import { figurasEtapa } from '../topics/figuras-unidades-etapa.js';
export default {
  "id": "complejo-holomorfas",
  "title": "Análisis complejo: holomorfía, integrales y residuos",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "complex",
  "level": "Avanzado",
  "tagline": "Derivada independiente de la dirección · Un polo en el contorno interior",
  "description": "Para f(z)=conjugado de z, compara el cociente incremental en cero por el eje real y el imaginario.",
  "chapters": [
    {
      "title": "Análisis complejo: holomorfía, integrales y residuos",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Derivada independiente de la dirección",
          "icon": "layers",
          "summary": "Para f(z)=conjugado de z, compara el cociente incremental en cero por el eje real y el imaginario.",
          "steps": [
            {
              widget: figurasEtapa['complejo-holomorfas'],
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Derivada independiente de la dirección",
              "body": "Para f(z)=conjugado de z, compara el cociente incremental en cero por el eje real y el imaginario.",
              "notebook": {
                "model": "Para h real, conjugado(h)/h=1. Para h imaginario puro es −1. No existe un límite único y no hay derivada compleja.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Derivada independiente de la dirección",
              "kicker": "Cómo se resuelve",
              "body": "Una función holomorfa es derivable en sentido complejo en un abierto. Las ecuaciones de Cauchy–Riemann enlazan las derivadas de sus partes real e imaginaria."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para f(z)=z², ¿qué derivada da el cociente en z?",
              "choices": [
                {
                  "t": "2 veces el conjugado de z",
                  "why": "Expande (z+h)² antes de dividir por h."
                },
                {
                  "t": "2z",
                  "ok": true
                }
              ],
              "explain": "El cociente es 2z+h, cuyo límite es 2z por cualquier dirección."
            }
          ],
          "recap": [
            "Una función holomorfa es derivable en sentido complejo en un abierto. Las ecuaciones de Cauchy–Riemann enlazan las derivadas de sus partes real e imaginaria."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Un polo dentro del círculo",
          "icon": "layers",
          "summary": "Integra 1/z sobre la circunferencia unidad recorrida en sentido antihorario.",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Un polo dentro del círculo",
              "body": "Integra 1/z sobre la circunferencia unidad recorrida en sentido antihorario.",
              "notebook": {
                "model": "Parametriza z=e^(it), con 0≤t≤2π. Entonces dz=i e^(it) dt y el integrando se reduce a i dt. La integral es 2πi.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Un polo dentro del círculo",
              "kicker": "Cómo se resuelve",
              "body": "El residuo es el coeficiente de (z−a)⁻¹ en la serie de Laurent en torno a a. Para una curva simple cerrada en sentido antihorario, sin singularidades sobre ella, la integral de una función holomorfa salvo polos interiores es 2πi multiplicado por la suma de sus residuos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué integral da 2/z sobre la misma curva en sentido horario?",
              "choices": [
                {
                  "t": "−4πi",
                  "ok": true
                },
                {
                  "t": "4πi",
                  "why": "Invertir la orientación cambia el signo."
                }
              ],
              "explain": "Multiplica por el factor 2 y por −1 al invertir el recorrido."
            }
          ],
          "recap": [
            "El residuo es el coeficiente de (z−a)⁻¹ en la serie de Laurent en torno a a. Para una curva simple cerrada en sentido antihorario, sin singularidades sobre ella, la integral de una función holomorfa salvo polos interiores es 2πi multiplicado por la suma de sus residuos."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Comprobar Cauchy–Riemann",
          "icon": "layers",
          "summary": "Comprobar Cauchy–Riemann",
          "steps": [
            {
              "type": "explain",
              "title": "Para z=x+iy y f(z)=z², ¿qué condiciones enlazan las partes real e imaginaria?",
              "body": "Desarrolla: u=x²−y² y v=2xy. Calcula uₓ=2x=vᵧ y uᵧ=−2y=−vₓ. Estas parciales son continuas y satisfacen las dos identidades en el plano.",
              "after": "Para u y v de clase C¹ en un abierto, uₓ=vᵧ y uᵧ=−vₓ allí permiten concluir holomorfía. Una igualdad verificada en un punto no prueba holomorfía en un entorno."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Para f(z)=conjugado de z, ¿qué condición falla?",
              "choices": [
                {
                  "t": "uₓ=vᵧ, pues 1 no es −1",
                  "ok": true
                },
                {
                  "t": "uᵧ=−vₓ, pues allí ambos son cero",
                  "why": "Una igualdad entre dos ceros sí se cumple."
                }
              ],
              "explain": "Para u=x y v=−y se tiene uₓ=1, vᵧ=−1 y uᵧ=vₓ=0."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "¿Es holomorfa en algún entorno del origen la función f(z)=x²+y²?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, porque las cuatro parciales valen cero en el origen",
                  "why": "Holomorfía en un entorno exige las condiciones en todos sus puntos."
                }
              ],
              "explain": "Aquí v=0. Las dos condiciones exigen 2x=0 y 2y=0 simultáneamente. Solo se cumplen en el origen."
            }
          ],
          "recap": [
            "Para u y v de clase C¹ en un abierto, uₓ=vᵧ y uᵧ=−vₓ allí permiten concluir holomorfía. Una igualdad verificada en un punto no prueba holomorfía en un entorno."
          ]
        }
      ]
    }
  ]
};
