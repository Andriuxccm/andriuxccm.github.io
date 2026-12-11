import { figurasEtapa } from '../topics/figuras-unidades-etapa.js';
export default {
  "id": "decisiones-modelos",
  "title": "Decisiones con datos, costes y criterios",
  "stage": "Bachillerato General",
  "standalone": true,
  "subject": "math",
  "cover": "optimization",
  "level": "Intermedio",
  "tagline": "Coste marginal · Elegir con dos criterios",
  "description": "Un taller tiene coste C(q)=100+2q+q². ¿Qué cuesta exactamente pasar de 3 a 4 piezas?",
  "chapters": [
    {
      "title": "Decisiones con datos, costes y criterios",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Coste marginal",
          "icon": "layers",
          "summary": "Un taller tiene coste C(q)=100+2q+q². ¿Qué cuesta exactamente pasar de 3 a 4 piezas?",
          "steps": [
            {
              widget: figurasEtapa['decisiones-modelos'],
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Coste marginal",
              "body": "Un taller tiene coste C(q)=100+2q+q². ¿Qué cuesta exactamente pasar de 3 a 4 piezas?",
              "notebook": {
                "model": "Calcula ambos costes y réstalos: C(4)=124 y C(3)=115. El cambio exacto es 9. La derivada C′(3)=8 describe una tasa instantánea.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Coste marginal",
              "kicker": "Cómo se resuelve",
              "body": "Coste marginal es la derivada del coste respecto de la cantidad. Puede aproximar el cambio de producir una unidad."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si C(q)=40+3q, ¿cuál es el coste de pasar de 8 a 9 unidades?",
              "answer": 3.0,
              "explain": "C(9)−C(8)=67−64=3.",
              "wrong": [
                {
                  "v": 67.0,
                  "why": "67 sería el coste total de 9 unidades."
                }
              ]
            }
          ],
          "recap": [
            "Coste marginal es la derivada del coste respecto de la cantidad. Puede aproximar el cambio de producir una unidad."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Elegir con dos criterios",
          "icon": "layers",
          "summary": "A tarda 20 min y cuesta 4 €. B tarda 30 min y cuesta 2 €. ¿Puedes declarar una mejor sin más datos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Elegir con dos criterios",
              "body": "A tarda 20 min y cuesta 4 €. B tarda 30 min y cuesta 2 €. ¿Puedes declarar una mejor sin más datos?",
              "notebook": {
                "model": "A ahorra tiempo y B ahorra dinero. Hace falta especificar cuánto se valora cada minuto o imponer un presupuesto. Ninguna mejora los dos criterios a la vez.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Elegir con dos criterios",
              "kicker": "Cómo se resuelve",
              "body": "Una opción domina a otra si es al menos tan buena en todo y mejor en algún criterio."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "C tarda 35 min y cuesta 3 €. ¿Qué opción domina a C?",
              "choices": [
                {
                  "t": "B",
                  "ok": true
                },
                {
                  "t": "A",
                  "why": "A tarda menos pero cuesta más que C."
                }
              ],
              "explain": "B mejora tanto tiempo como precio."
            }
          ],
          "recap": [
            "Una opción domina a otra si es al menos tan buena en todo y mejor en algún criterio."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Separar coste total, extra y criterio de elección",
          "icon": "layers",
          "summary": "Separar coste total, extra y criterio de elección",
          "steps": [
            {
              "type": "explain",
              "title": "Separar coste total, extra y criterio de elección",
              "kicker": "Anticipa el primer paso",
              "body": "Una imprenta cobra C(q)=30+q² por q lotes. ¿Cuánto cuesta añadir el quinto lote?",
              "notebook": {
                "model": "Compara dos totales: C(5)−C(4)=55−46=9. Para medir una tasa local, calcula [C(4+h)−C(4)]/h=8+h. Cuando h se aproxima a cero sale 8; para un lote entero h=1 sale 9.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "En esa misma imprenta, ¿cuánto cuesta añadir el sexto lote?",
              "answer": 11,
              "hint": "Resta el coste de cinco lotes al de seis lotes.",
              "explain": "66−55=11. Derivar en 5 daría 10, una aproximación."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Una entrega rápida cuesta 3 € más y ahorra 12 minutos. Si valoras tu tiempo a v euros por hora, ¿cuándo interesa pagarla?",
              "notebook": {
                "model": "El ahorro vale (12/60)v=0,2v. Compensa si 0,2v>3, es decir v>15 €/h. A 15 hay empate. Sin valorar el tiempo no se decide.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "66−55=11. Derivar en 5 daría 10, una aproximación."
          ]
        }
      ]
    }
  ]
};
