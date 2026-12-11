import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "porcentajes-modelos",
  "title": "Mezclas, repartos y comparación de ofertas",
  "stage": "ESO A",
  "standalone": true,
  "subject": "math",
  "cover": "ratios",
  "level": "Intermedio",
  "tagline": "Deshacer un porcentaje · Mezclar concentraciones · Repartir y contrastar tarifas",
  "description": "Un abrigo cuesta 72 € tras descontar el 20 %. ¿Cuál era su precio?",
  "chapters": [
    {
      "title": "Mezclas, repartos y comparación de ofertas",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Deshacer un porcentaje",
          "icon": "layers",
          "summary": "Un abrigo cuesta 72 € tras descontar el 20 %. ¿Cuál era su precio?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Deshacer un porcentaje",
              "body": "Un abrigo cuesta 72 € tras descontar el 20 %. ¿Cuál era su precio?",
              "notebook": {
                "model": "Tras el descuento queda el 80 % del original. Escribe 0,8P=72. Divide por 0,8: P=90 €. Comprueba que el descuento fue 18 €.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Deshacer un porcentaje",
              "kicker": "Cómo se resuelve",
              "body": "En un cambio porcentual, el factor multiplicador actúa sobre la cantidad inicial. Para deshacerlo se divide por ese factor."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Un precio sube un 25 % hasta 100 €. ¿Cuánto valía antes?",
              "answer": 80.0,
              "explain": "1,25·80=100.",
              "unit": "€",
              "wrong": [
                {
                  "v": 75.0,
                  "why": "Restar el 25 % del precio final usa una base distinta."
                }
              ]
            }
          ],
          "recap": [
            "En un cambio porcentual, el factor multiplicador actúa sobre la cantidad inicial. Para deshacerlo se divide por ese factor."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Mezclar concentraciones",
          "icon": "layers",
          "summary": "Mezclas dos litros de una bebida con 10 % de zumo y un litro con 40 %. ¿Qué porcentaje obtienes, suponiendo volúmenes aditivos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Mezclar concentraciones",
              "body": "Mezclas dos litros de una bebida con 10 % de zumo y un litro con 40 %. ¿Qué porcentaje obtienes, suponiendo volúmenes aditivos?",
              "notebook": {
                "model": "Calcula el zumo puro: 0,2+0,4=0,6 litros. Divide por el volumen final de 3 litros. La proporción es 20 %.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Mezclar concentraciones",
              "kicker": "Cómo se resuelve",
              "body": "Una media ponderada multiplica cada proporción por la cantidad de mezcla a la que corresponde."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuántos litros al 40 % añades a 2 litros al 10 % para llegar al 25 %?",
              "answer": 2.0,
              "explain": "Resuelve 0,2+0,4x=0,25(2+x). Sale x=2.",
              "wrong": [
                {
                  "v": 1.0,
                  "why": "Con un litro la proporción solo llega al 20 %."
                }
              ]
            }
          ],
          "recap": [
            "Una media ponderada multiplica cada proporción por la cantidad de mezcla a la que corresponde."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Repartir y contrastar tarifas",
          "icon": "layers",
          "summary": "Tres personas aportan 2, 3 y 5 horas. Si reparten 60 € en proporción a las horas, ¿cuánto recibe la segunda?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Repartir y contrastar tarifas",
              "body": "Tres personas aportan 2, 3 y 5 horas. Si reparten 60 € en proporción a las horas, ¿cuánto recibe la segunda?",
              "notebook": {
                "model": "Suma 10 horas. Cada hora pesa 60/10=6 €. La segunda recibe 3·6=18 €.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Repartir y contrastar tarifas",
              "kicker": "Cómo se resuelve",
              "body": "En el reparto proporcional se usa el peso de cada parte dividido por la suma de pesos. Una cuota fija en una tarifa rompe la proporcionalidad directa con el consumo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Un plan cobra 6 € fijos más 2 €/GB. Otro cobra 3 €/GB. ¿A partir de qué consumo resulta estrictamente más barato el primero?",
              "choices": [
                {
                  "t": "Desde 6 GB inclusive",
                  "why": "A 6 GB ambos valen 18 €."
                },
                {
                  "t": "Más de 6 GB",
                  "ok": true
                }
              ],
              "explain": "6+2x<3x equivale a x>6."
            }
          ],
          "recap": [
            "En el reparto proporcional se usa el peso de cada parte dividido por la suma de pesos. Una cuota fija en una tarifa rompe la proporcionalidad directa con el consumo."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Una mezcla con un dato perdido",
          "icon": "layers",
          "summary": "Has preparado 4 litros de mezcla al 25 % con una bebida al 10 % y otra de concentración desconocida. ¿Puedes deducir cuántos litros de la primera usaste?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Una mezcla con un dato perdido",
              "body": "Has preparado 4 litros de mezcla al 25 % con una bebida al 10 % y otra de concentración desconocida. ¿Puedes deducir cuántos litros de la primera usaste?",
              "notebook": {
                "model": "Se necesita un litro de zumo puro en total. Si usas 2 litros de la primera, la otra debe ser al 40 %. Si usas 1 litro de la primera, los otros 3 pueden ser al 30 %. Ambos casos encajan.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Una mezcla con un dato perdido",
              "kicker": "Cómo se resuelve",
              "body": "Para comprobar si falta un dato, construye dos repartos compatibles con las condiciones y con respuestas diferentes."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si se precisa que la segunda bebida era al 30 %, ¿cuánto se usó de la primera?",
              "answer": 1.0,
              "explain": "0,1x+0,3(4−x)=1 da x=1.",
              "unit": "litro"
            }
          ],
          "recap": [
            "Para comprobar si falta un dato, construye dos repartos compatibles con las condiciones y con respuestas diferentes."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Distinguir cuota fija, reparto proporcional y porcentaje",
          "icon": "layers",
          "summary": "Distinguir cuota fija, reparto proporcional y porcentaje",
          "steps": [
            {
              "type": "explain",
              "title": "Distinguir cuota fija, reparto proporcional y porcentaje",
              "kicker": "Anticipa el primer paso",
              "body": "Una cooperativa cobra 15 € fijos más 3 € por caja. Otra cobra 5 € por caja. ¿Cuándo compensa la primera?",
              "notebook": {
                "model": "Llama x al número de cajas. Compara 15+3x<5x. De 15<2x sale x>7,5. Al ser x entero, desde 8 cajas. La cuota fija hace que el primer coste no sea proporcional.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Con 10 cajas y las mismas tarifas, ¿cuántos euros ahorra la primera?",
              "answer": 5,
              "hint": "Calcula ambos costes totales, incluidos los 15 fijos.",
              "explain": "La primera cobra 45 y la segunda 50. La diferencia es 5 €."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Se reparte ese ahorro en proporción a 2 y 3 cajas. Luego ambas personas aportan el doble de cajas. ¿Cambian sus porcentajes de reparto?",
              "notebook": {
                "model": "Las partes iniciales eran 2/5 y 3/5. Las nuevas son 4/10 y 6/10, las mismas. Si cambia el ahorro total sí pueden cambiar los importes en euros.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "La primera cobra 45 y la segunda 50. La diferencia es 5 €."
          ]
        }
      ]
    }
  ]
};
for (const lesson of course.chapters[0].lessons) {
  const widget = secundariaFiguras[course.id]?.[lesson.id];
  if (widget) lesson.steps[0].widget = widget;
}
export default course;
