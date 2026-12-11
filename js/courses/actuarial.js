import { practicasManipulables } from './_practica-manipulable.js';
import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "actuarial",
  "title": "Matemática actuarial: riesgo, prima y reservas",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "probability",
  "level": "Avanzado",
  "tagline": "Valorar un pago contingente · Agrupar riesgos · Calcular una reserva prospectiva",
  "description": "Un contrato paga 100 al final de un año si ocurre un suceso de probabilidad 0,1. Con tasa cero, ¿cuál es su coste medio bajo este modelo?",
  "chapters": [
    {
      "title": "Matemática actuarial: riesgo, prima y reservas",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Valorar un pago contingente",
          "icon": "layers",
          "summary": "Un contrato paga 100 al final de un año si ocurre un suceso de probabilidad 0,1. Con tasa cero, ¿cuál es su coste medio bajo este modelo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Valorar un pago contingente",
              "body": "Un contrato paga 100 al final de un año si ocurre un suceso de probabilidad 0,1. Con tasa cero, ¿cuál es su coste medio bajo este modelo?",
              "notebook": {
                "model": "Multiplica cada pago por su probabilidad: 100·0,1+0·0,9=10. En este ejercicio se omiten gastos y márgenes.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Valorar un pago contingente",
              "kicker": "Cómo se resuelve",
              "body": "La prima pura se basa en el valor esperado actualizado de las prestaciones bajo las hipótesis del modelo."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si la tasa por periodo es 5 % y el pago contingente es 105 con probabilidad 0,2, ¿cuál es el valor actual esperado?",
              "answer": 20.0,
              "explain": "0,2·105/1,05=20.",
              "wrong": [
                {
                  "v": 21.0,
                  "why": "21 es el pago esperado futuro; aún hay que actualizarlo."
                }
              ]
            }
          ],
          "recap": [
            "La prima pura se basa en el valor esperado actualizado de las prestaciones bajo las hipótesis del modelo."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Agrupar riesgos",
          "icon": "layers",
          "summary": "Dos contratos independientes pagan 1 con probabilidad 0,5 cada uno. ¿Qué distribución tiene el total?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Agrupar riesgos",
              "body": "Dos contratos independientes pagan 1 con probabilidad 0,5 cada uno. ¿Qué distribución tiene el total?",
              "notebook": {
                "model": "Enumera 00, 01, 10, 11. Los cuatro son equiprobables. Los totales 0, 1 y 2 tienen probabilidades 1/4, 1/2 y 1/4.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Agrupar riesgos",
              "kicker": "Cómo se resuelve",
              "body": "La independencia permite multiplicar probabilidades conjuntas. Riesgos con la misma media pueden tener distinta variabilidad conjunta."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si ambos pagos se activan siempre por el mismo suceso, ¿cuál es la probabilidad de pagar 2?",
              "choices": [
                {
                  "t": "1/2",
                  "ok": true
                },
                {
                  "t": "1/4",
                  "why": "Ahora ambos riesgos coinciden y no son independientes."
                }
              ],
              "explain": "Basta con que ocurra el único suceso, cuya probabilidad es 1/2."
            }
          ],
          "recap": [
            "La independencia permite multiplicar probabilidades conjuntas. Riesgos con la misma media pueden tener distinta variabilidad conjunta."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Calcular una reserva prospectiva",
          "icon": "layers",
          "summary": "En la fecha de valoración queda una prestación cierta de 120 y una prima cierta de 30, ambas pagaderas dentro de un año. ¿Qué reserva neta corresponde a una tasa efectiva anual del 5 %?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Calcular una reserva prospectiva",
              "body": "En la fecha de valoración queda una prestación cierta de 120 y una prima cierta de 30, ambas pagaderas dentro de un año. ¿Qué reserva neta corresponde a una tasa efectiva anual del 5 %?",
              "notebook": {
                "model": "El flujo neto futuro para quien asume la prestación es 120−30=90. Descuenta un periodo: la reserva es 90/1,05, aproximadamente 85,71.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Calcular una reserva prospectiva",
              "kicker": "Cómo se resuelve",
              "body": "La reserva prospectiva es el valor actual esperado de prestaciones pendientes menos el de primas futuras, bajo las hipótesis adoptadas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si la prima de 30 ya se cobró antes de la fecha de valoración, ¿cuál es la reserva prospectiva de la prestación pendiente?",
              "choices": [
                {
                  "t": "90/1,05",
                  "why": "La prima ya cobrada no forma parte de los flujos futuros."
                },
                {
                  "t": "120/1,05",
                  "ok": true
                }
              ],
              "explain": "Solo queda descontar 120. Los activos disponibles pertenecen a una cuenta distinta de la reserva calculada."
            }
          ],
          "recap": [
            "La reserva prospectiva es el valor actual esperado de prestaciones pendientes menos el de primas futuras, bajo las hipótesis adoptadas."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Una franquicia cambia el pago",
          "icon": "layers",
          "summary": "Una franquicia cambia el pago",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "Una pérdida L vale 0, 50 o 150 con probabilidades 0,6, 0,3 y 0,1. El contrato paga max(L−50,0). Con tasa cero, calcula la prima pura.",
              "notebook": {
                "model": "Construye primero la tabla de pagos. Para 0 y 50 el pago es 0. Para 150 es 100. Multiplica 100 por 0,1 y obtienes 10.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "Con un límite máximo de 60 sobre ese pago, ¿cuánto vale la nueva prima pura?",
              "choices": [
                {
                  "t": "6",
                  "ok": true
                },
                {
                  "t": "60",
                  "why": "60 es un pago condicionado a la pérdida alta."
                }
              ],
              "explain": "Se paga 60 solo con probabilidad 0,1 y el resto de pagos siguen siendo cero."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "Si solo sabes que la pérdida media es 30, ¿puedes calcular la prima con franquicia 50? Construye dos distribuciones.",
              "notebook": {
                "model": "Una pérdida cierta de 30 genera pago cero. Otra que valga 100 con probabilidad 0,3 y cero el resto también tiene media 30, pero paga 50 con probabilidad 0,3 y su prima es 15. El promedio de pérdidas no determina el de pagos truncados.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "Se paga 60 solo con probabilidad 0,1 y el resto de pagos siguen siendo cero."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
course.chapters.find(ch => ch.lessons[0]?.id === 'problemas-de-transferencia').lessons[0].steps.push(practicasManipulables[course.id]);
export default course;
