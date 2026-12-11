import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "financiera-valoracion",
  "title": "Matemática financiera: flujos, réplica y sensibilidad",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "ratios",
  "level": "Avanzado",
  "tagline": "Comparar flujos fechados · Replicar en dos escenarios · Sensibilidad al plazo",
  "description": "Un activo cierto paga 5 al final del primer año y 105 al final del segundo. En un modelo con tasa anual efectiva constante del 5 %, ¿cuánto valen ambos pagos hoy?",
  "chapters": [
    {
      "title": "Matemática financiera: flujos, réplica y sensibilidad",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Comparar flujos fechados",
          "icon": "layers",
          "summary": "Un activo cierto paga 5 al final del primer año y 105 al final del segundo. En un modelo con tasa anual efectiva constante del 5 %, ¿cuánto valen ambos pagos hoy?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Comparar flujos fechados",
              "body": "Un activo cierto paga 5 al final del primer año y 105 al final del segundo. En un modelo con tasa anual efectiva constante del 5 %, ¿cuánto valen ambos pagos hoy?",
              "notebook": {
                "model": "Descuenta cada flujo hasta la misma fecha. El primero vale 5/1,05. El segundo vale 105/1,05². La suma es exactamente 100.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Comparar flujos fechados",
              "kicker": "Cómo se resuelve",
              "body": "El valor actual de un flujo cierto en el año t al tipo efectivo constante i es el flujo dividido por (1+i)ᵗ. La potencia cuenta periodos de capitalización."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si el primer pago pasara de 5 a 0 y todo lo demás siguiera igual, ¿en cuánto bajaría el valor actual?",
              "choices": [
                {
                  "t": "5",
                  "why": "El cambio afecta a un pago futuro, no a dinero entregado hoy."
                },
                {
                  "t": "5/1,05",
                  "ok": true
                }
              ],
              "explain": "Descuenta un periodo la diferencia de 5."
            }
          ],
          "recap": [
            "El valor actual de un flujo cierto en el año t al tipo efectivo constante i es el flujo dividido por (1+i)ᵗ. La potencia cuenta periodos de capitalización."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Replicar en dos escenarios",
          "icon": "layers",
          "summary": "En un modelo de un periodo y tasa cero, una acción vale hoy 100 y mañana vale 120 o 80. Un contrato paga 20 en el primer escenario y 0 en el segundo. ¿Qué cartera reproduce sus pagos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Replicar en dos escenarios",
              "body": "En un modelo de un periodo y tasa cero, una acción vale hoy 100 y mañana vale 120 o 80. Un contrato paga 20 en el primer escenario y 0 en el segundo. ¿Qué cartera reproduce sus pagos?",
              "notebook": {
                "model": "Si compras a acciones y mantienes b en efectivo, necesitas 120a+b=20 y 80a+b=0. Resta: 40a=20, así que a=1/2 y b=−40. El coste actual es 50−40=10.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Replicar en dos escenarios",
              "kicker": "Cómo se resuelve",
              "body": "La réplica iguala los pagos en cada escenario. En este modelo sin fricciones, con préstamo y venta permitidos, ausencia de arbitraje implica el mismo precio para pagos idénticos."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si el pago sube a 40 en el escenario alto y sigue en 0 en el bajo, ¿cuánto cuesta la cartera que replica?",
              "answer": 20.0,
              "explain": "Duplica toda la cartera anterior. Su coste pasa de 10 a 20.",
              "wrong": [
                {
                  "v": 40.0,
                  "why": "Confundes el pago en un escenario con el coste actual de replicar ambos escenarios."
                }
              ]
            }
          ],
          "recap": [
            "La réplica iguala los pagos en cada escenario. En este modelo sin fricciones, con préstamo y venta permitidos, ausencia de arbitraje implica el mismo precio para pagos idénticos."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Sensibilidad al plazo",
          "icon": "layers",
          "summary": "Dos pagos ciertos de 100 vencen dentro de uno y dos años respectivamente. Si el tipo aumenta del 0 % al 10 %, ¿cuál pierde más valor actual?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Sensibilidad al plazo",
              "body": "Dos pagos ciertos de 100 vencen dentro de uno y dos años respectivamente. Si el tipo aumenta del 0 % al 10 %, ¿cuál pierde más valor actual?",
              "notebook": {
                "model": "El primero baja de 100 a 100/1,1. El segundo baja a 100/1,1². El segundo pierde más porque se descuenta durante más periodos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Sensibilidad al plazo",
              "kicker": "Cómo se resuelve",
              "body": "La sensibilidad del valor actual al tipo depende de cuándo llegan los flujos. Para comparar, hay que fijar los pagos, los plazos y cómo cambian los tipos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si el flujo se paga hoy, ¿qué efecto tiene sobre su valor actual ese cambio del tipo?",
              "choices": [
                {
                  "t": "El mismo que sobre un flujo a un año",
                  "why": "La fecha del pago determina el exponente del factor de descuento."
                },
                {
                  "t": "Ninguno",
                  "ok": true
                }
              ],
              "explain": "Para t=0 el factor es 1 con cualquiera de los dos tipos."
            }
          ],
          "recap": [
            "La sensibilidad del valor actual al tipo depende de cuándo llegan los flujos. Para comparar, hay que fijar los pagos, los plazos y cómo cambian los tipos."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Precios de descuento distintos según el plazo",
          "icon": "layers",
          "summary": "Precios de descuento distintos según el plazo",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "Un pago cierto de 1 dentro de un año vale hoy 0,95 y uno de 1 dentro de dos años vale hoy 0,88. ¿Cuánto vale una cartera con flujos ciertos de 20 y 100 en esas dos fechas?",
              "notebook": {
                "model": "Separa cada flujo por vencimiento. Veinte unidades del primero valen 19 y cien del segundo valen 88. Sumando ambos precios obtienes 107 en el modelo lineal sin fricciones.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "Si el segundo pago sube a 110 y el primero permanece igual, ¿en cuánto sube el precio?",
              "choices": [
                {
                  "t": "9,5",
                  "why": "El incremento ocurre al final del segundo año."
                },
                {
                  "t": "8,8",
                  "ok": true
                }
              ],
              "explain": "Multiplica las diez unidades adicionales por el factor 0,88."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "Otro instrumento paga 20 al año y 100 a dos años solo en uno de dos escenarios. ¿Bastan los dos factores de descuento para valorarlo por réplica?",
              "notebook": {
                "model": "Los factores dados fijan precios de pagos ciertos. Falta conocer precios o pagos de instrumentos que distingan los dos escenarios para construir una cartera replicante. Descontar 100 como si fuera seguro cuenta también el escenario donde no se paga.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "Multiplica las diez unidades adicionales por el factor 0,88."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
