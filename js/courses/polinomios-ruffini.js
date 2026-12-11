import { figurasEtapa } from '../topics/figuras-unidades-etapa.js';
export default {
  "id": "polinomios-ruffini",
  "title": "División de polinomios, Ruffini y teorema del resto",
  "stage": "ESO",
  "standalone": true,
  "subject": "math",
  "cover": "quadratics",
  "level": "Intermedio",
  "tagline": "Evaluar antes de dividir · Ruffini con términos ausentes",
  "description": "¿Es x−2 factor de x³−3x−2?",
  "chapters": [
    {
      "title": "División de polinomios, Ruffini y teorema del resto",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Evaluar antes de dividir",
          "icon": "layers",
          "summary": "¿Es x−2 factor de x³−3x−2?",
          "steps": [
            {
              widget: figurasEtapa['polinomios-ruffini'],
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Evaluar antes de dividir",
              "body": "¿Es x−2 factor de x³−3x−2?",
              "notebook": {
                "model": "Sustituye 2. Sale 8−6−2=0. El resto de dividir por x−2 es cero y la división es exacta.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Evaluar antes de dividir",
              "kicker": "Cómo se resuelve",
              "body": "El teorema del resto dice que al dividir P(x) por x−a, el resto es P(a)."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Qué resto deja x²+3x+1 al dividir por x+1?",
              "answer": -1.0,
              "explain": "1−3+1=−1.",
              "wrong": [
                {
                  "v": 5.0,
                  "why": "El divisor es x−(−1). Sustituye −1."
                }
              ]
            }
          ],
          "recap": [
            "El teorema del resto dice que al dividir P(x) por x−a, el resto es P(a)."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Ruffini con términos ausentes",
          "icon": "layers",
          "summary": "Divide x³−3x−2 entre x−2.",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Ruffini con términos ausentes",
              "body": "Divide x³−3x−2 entre x−2.",
              "notebook": {
                "model": "Escribe 1, 0, −3, −2. Baja 1. Multiplica por 2 y suma a la siguiente columna: 2. Repite: 1 y luego 0. El cociente es x²+2x+1 y el resto es cero.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Ruffini con términos ausentes",
              "kicker": "Cómo se resuelve",
              "body": "En la regla de Ruffini cada columna representa un grado. El coeficiente cero guarda el lugar de un término ausente."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué cociente da (x³−1)/(x−1)?",
              "choices": [
                {
                  "t": "x²+x+1",
                  "ok": true
                },
                {
                  "t": "x²−1",
                  "why": "Multiplica tu cociente por x−1 para comprobarlo."
                }
              ],
              "explain": "Con coeficientes 1,0,0,−1 y raíz 1 salen 1,1,1 y resto 0."
            }
          ],
          "recap": [
            "En la regla de Ruffini cada columna representa un grado. El coeficiente cero guarda el lugar de un término ausente."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "División larga, Ruffini y reconstrucción del dividendo",
          "icon": "layers",
          "summary": "División larga, Ruffini y reconstrucción del dividendo",
          "steps": [
            {
              "type": "explain",
              "title": "División larga, Ruffini y reconstrucción del dividendo",
              "kicker": "Anticipa el primer paso",
              "body": "Divide x³+2x²−x+5 por x²+1. ¿Cómo localizas el primer término?",
              "notebook": {
                "model": "Divide los términos principales: x³/x²=x. Resta x(x²+1) y queda 2x²−2x+5. Divide de nuevo: 2. Resta 2(x²+1); queda −2x+3 de grado menor que 2. Cociente x+2. Verifica multiplicando divisor por cociente y sumando resto.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "¿Qué resto deja x³−2x+5 al dividir por x−2?",
              "answer": 9,
              "hint": "Escribe coeficientes 1,0,−2,5. El último valor de Ruffini es el resto.",
              "explain": "Baja 1. Multiplica por 2 y suma a cada columna: 2, 2, 9. El cociente es x²+2x+2. Comprueba P(2)=9."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Solo conoces divisor x−2 y resto 9. ¿Puedes recuperar un único polinomio cúbico mónico?",
              "notebook": {
                "model": "No. Elige dos cocientes mónicos de grado dos, por ejemplo x² y x²+1. Los dividendos (x−2)x²+9 y (x−2)(x²+1)+9 son diferentes y cumplen los datos.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "Baja 1. Multiplica por 2 y suma a cada columna: 2, 2, 9. El cociente es x²+2x+2. Comprueba P(2)=9."
          ]
        }
      ]
    }
  ]
};
