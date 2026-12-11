import { figurasEtapa } from '../topics/figuras-unidades-etapa.js';
export default {
  "id": "finanzas-cuotas",
  "title": "Capitalización, cuotas y amortización",
  "stage": "Bachillerato de Ciencias Sociales",
  "standalone": true,
  "subject": "math",
  "cover": "ratios",
  "level": "Intermedio",
  "tagline": "Actualizar capitales · Separar interés y amortización · Cuotas iguales",
  "description": "Con un interés anual del 5 %, ¿qué capital actual equivale a recibir 105 dentro de un año?",
  "chapters": [
    {
      "title": "Capitalización, cuotas y amortización",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Actualizar capitales",
          "icon": "layers",
          "summary": "Con un interés anual del 5 %, ¿qué capital actual equivale a recibir 105 dentro de un año?",
          "steps": [
            {
              widget: figurasEtapa['finanzas-cuotas'],
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Actualizar capitales",
              "body": "Con un interés anual del 5 %, ¿qué capital actual equivale a recibir 105 dentro de un año?",
              "notebook": {
                "model": "Busca C tal que 1,05C=105. Divide para obtener 100. Compara capitales siempre en la misma fecha.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Actualizar capitales",
              "kicker": "Cómo se resuelve",
              "body": "El valor actual de un cobro futuro F dentro de n periodos es F/(1+i)ⁿ. La tasa i corresponde a un periodo."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuánto valen hoy 121 pagaderos en dos años con tasa anual del 10 %?",
              "answer": 100.0,
              "explain": "121/(1,1²)=100.",
              "wrong": [
                {
                  "v": 99.0,
                  "why": "El descuento compuesto se calcula dividiendo por el factor acumulado."
                }
              ]
            }
          ],
          "recap": [
            "El valor actual de un cobro futuro F dentro de n periodos es F/(1+i)ⁿ. La tasa i corresponde a un periodo."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Separar interés y amortización",
          "icon": "layers",
          "summary": "Una deuda de 1000 tiene interés del 2 % por periodo. Al final pagas 120. ¿En cuánto baja el principal?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Separar interés y amortización",
              "body": "Una deuda de 1000 tiene interés del 2 % por periodo. Al final pagas 120. ¿En cuánto baja el principal?",
              "notebook": {
                "model": "Primero se devengan 20 de interés. Del pago de 120, quedan 100 para amortizar. El nuevo saldo es 900.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Separar interés y amortización",
              "kicker": "Cómo se resuelve",
              "body": "El principal es el capital pendiente. La cuota incluye los intereses del periodo y el capital amortizado."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Empiezas el periodo con 900 € de deuda. Se devenga un interés del 2 % y al final pagas 120 €. ¿Cuánto capital amortizas con ese pago?",
              "answer": 102.0,
              "explain": "El interés es 18 y 120−18=102.",
              "wrong": [
                {
                  "v": 100.0,
                  "why": "Los intereses ahora se calculan sobre 900."
                }
              ]
            }
          ],
          "recap": [
            "El principal es el capital pendiente. La cuota incluye los intereses del periodo y el capital amortizado."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Cuotas iguales",
          "icon": "layers",
          "summary": "Una deuda de 210 debe desaparecer con dos cuotas iguales al final de cada periodo al 10 %. ¿Cómo planteas la cuota C?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cuotas iguales",
              "body": "Una deuda de 210 debe desaparecer con dos cuotas iguales al final de cada periodo al 10 %. ¿Cómo planteas la cuota C?",
              "notebook": {
                "model": "Tras el primer periodo queda 231−C. Tras el segundo queda 1,1(231−C)−C. Iguala a cero. Sale 254,1/2,1=121.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cuotas iguales",
              "kicker": "Cómo se resuelve",
              "body": "En una anualidad vencida cada pago sucede al final del periodo. El último saldo sirve para comprobar el cálculo."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Empiezas con una deuda de 210 €. Al final del primer periodo se añade un 10 % de interés y pagas una cuota de 121 €. ¿Cuánto debes justo después del pago?",
              "answer": 110.0,
              "explain": "210·1,1−121=110. Un periodo después, 110·1,1=121 cubre la última cuota.",
              "wrong": [
                {
                  "v": 89.0,
                  "why": "Primero se devenga interés."
                }
              ]
            }
          ],
          "recap": [
            "En una anualidad vencida cada pago sucede al final del periodo. El último saldo sirve para comprobar el cálculo."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Construir una cuota para cualquier número de periodos",
          "icon": "layers",
          "summary": "Construir una cuota para cualquier número de periodos",
          "steps": [
            {
              "type": "explain",
              "title": "Construir una cuota para cualquier número de periodos",
              "kicker": "Anticipa el primer paso",
              "body": "Una deuda D devenga interés i por periodo y se pagan n cuotas iguales C al final de cada periodo. ¿Cómo obtienes C?",
              "notebook": {
                "model": "El valor actual de los pagos debe ser D. Suma C/(1+i)+…+C/(1+i)ⁿ. Es una progresión geométrica: D=C[1−(1+i)⁻ⁿ]/i si i≠0. Despeja C=Di/[1−(1+i)⁻ⁿ]. Para i=0, reparte D entre n. Supón tasa constante y ausencia de gastos.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Sin interés, ¿qué cuota cancela 780 € en 12 pagos iguales?",
              "answer": 65,
              "hint": "La fórmula con i en el denominador no se sustituye directamente en cero.",
              "explain": "780/12=65 €. Comprueba que 12·65=780."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Un préstamo de 210 € tiene tasa del 10 % por periodo y dos cuotas vencidas iguales. Si el primer pago se adelanta al comienzo y el segundo sigue al final del segundo periodo, ¿se mantiene la cuota?",
              "notebook": {
                "model": "No. El primer pago conserva íntegro su valor actual: 210=C+C/1,1². Sale C=210·121/221, unos 114,98 €. Pagar antes reduce la cuota respecto de 121 €.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "780/12=65 €. Comprueba que 12·65=780."
          ]
        }
      ]
    }
  ]
};
