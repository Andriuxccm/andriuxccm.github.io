import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "estadistica-bidimensional",
  "title": "Distribuciones bidimensionales, covarianza y regresión",
  "stage": "Bachillerato de Ciencias Sociales",
  "standalone": true,
  "subject": "math",
  "cover": "statistics",
  "level": "Intermedio",
  "tagline": "Marginal y condicionada · Calcular covarianza · Interpretar una recta de ajuste",
  "description": "De 30 clientes, 12 compran en tienda y 18 en línea. Renuevan 9 de tienda y 6 en línea. ¿Qué proporción renueva entre quienes compraron en tienda?",
  "chapters": [
    {
      "title": "Distribuciones bidimensionales, covarianza y regresión",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Marginal y condicionada",
          "icon": "layers",
          "summary": "De 30 clientes, 12 compran en tienda y 18 en línea. Renuevan 9 de tienda y 6 en línea. ¿Qué proporción renueva entre quienes compraron en tienda?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Marginal y condicionada",
              "body": "De 30 clientes, 12 compran en tienda y 18 en línea. Renuevan 9 de tienda y 6 en línea. ¿Qué proporción renueva entre quienes compraron en tienda?",
              "notebook": {
                "model": "Restringe el denominador a los 12 de tienda: 9/12=0,75. La proporción total de renovaciones sería (9+6)/30=0,5.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Marginal y condicionada",
              "kicker": "Cómo se resuelve",
              "body": "La distribución marginal suma sobre la otra variable. La condicionada recalcula las proporciones dentro del grupo elegido."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Entre quienes renovaron, ¿qué fracción había comprado en tienda?",
              "choices": [
                {
                  "t": "9/12",
                  "why": "Ahora el grupo de referencia reúne a todos los que renovaron."
                },
                {
                  "t": "9/15",
                  "ok": true
                }
              ],
              "explain": "Los renovados son quince y nueve proceden de tienda."
            }
          ],
          "recap": [
            "La distribución marginal suma sobre la otra variable. La condicionada recalcula las proporciones dentro del grupo elegido."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Calcular covarianza",
          "icon": "layers",
          "summary": "Tres parejas de datos son (1,2),(2,2),(3,5). ¿Qué signo tiene su asociación lineal?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Calcular covarianza",
              "body": "Tres parejas de datos son (1,2),(2,2),(3,5). ¿Qué signo tiene su asociación lineal?",
              "notebook": {
                "model": "Las medias son 2 y 3. Los productos de desvíos valen 1, 0 y 2. La covarianza poblacional es (1+0+2)/3=1: positiva.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Calcular covarianza",
              "kicker": "Cómo se resuelve",
              "body": "La covarianza mide cómo varían conjuntamente las dos variables y depende de las unidades. La correlación divide por ambas desviaciones típicas si son positivas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si cambias x de metros a centímetros, ¿qué pasa con la correlación?",
              "choices": [
                {
                  "t": "Se conserva",
                  "ok": true
                },
                {
                  "t": "Se multiplica por 100",
                  "why": "La desviación de x también se multiplica por 100."
                }
              ],
              "explain": "El factor positivo se cancela al normalizar."
            }
          ],
          "recap": [
            "La covarianza mide cómo varían conjuntamente las dos variables y depende de las unidades. La correlación divide por ambas desviaciones típicas si son positivas."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Interpretar una recta de ajuste",
          "icon": "layers",
          "summary": "Una recta ajustada en el rango de 10 a 30 anuncios es ventas=20+3·anuncios. Para 15 anuncios se observan 70 ventas. ¿Cuál es el residuo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Interpretar una recta de ajuste",
              "body": "Una recta ajustada en el rango de 10 a 30 anuncios es ventas=20+3·anuncios. Para 15 anuncios se observan 70 ventas. ¿Cuál es el residuo?",
              "notebook": {
                "model": "Predice 20+45=65. Resta predicción al valor observado: 70−65=5 ventas.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Interpretar una recta de ajuste",
              "kicker": "Cómo se resuelve",
              "body": "El residuo es observado menos predicho. Interpolar usa el rango estudiado. Extrapolar prolonga el modelo más allá de él."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿La recta garantiza 320 ventas con 100 anuncios?",
              "choices": [
                {
                  "t": "Sí: basta sustituir 100",
                  "why": "La sustitución produce una predicción, no una garantía."
                },
                {
                  "t": "No: sería extrapolar",
                  "ok": true
                }
              ],
              "explain": "100 queda fuera del rango 10 a 30 y la relación podría cambiar."
            }
          ],
          "recap": [
            "El residuo es observado menos predicho. Interpolar usa el rango estudiado. Extrapolar prolonga el modelo más allá de él."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Una media oculta dos tendencias",
          "icon": "layers",
          "summary": "Dos tiendas tienen tasas de renovación del 20 % y el 80 %. ¿Es 50 % la tasa conjunta?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Una media oculta dos tendencias",
              "body": "Dos tiendas tienen tasas de renovación del 20 % y el 80 %. ¿Es 50 % la tasa conjunta?",
              "notebook": {
                "model": "Necesitas el tamaño de cada grupo. Si hay igual número de clientes, sí. Con 90 en la primera y 10 en la segunda, renuevan 18+8=26 de 100.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Una media oculta dos tendencias",
              "kicker": "Cómo se resuelve",
              "body": "Agregar proporciones implica ponderar por los denominadores. Correlaciones y tendencias agregadas pueden diferir de las internas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Con 10 clientes en la primera y 90 en la segunda, ¿qué tasa conjunta sale?",
              "choices": [
                {
                  "t": "74 %",
                  "ok": true
                },
                {
                  "t": "50 %",
                  "why": "Los grupos ya no pesan lo mismo."
                }
              ],
              "explain": "Renuevan 2+72=74 de 100."
            }
          ],
          "recap": [
            "Agregar proporciones implica ponderar por los denominadores. Correlaciones y tendencias agregadas pueden diferir de las internas."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Construir una recta de regresión desde pares de datos",
          "icon": "layers",
          "summary": "Construir una recta de regresión desde pares de datos",
          "steps": [
            {
              "type": "explain",
              "title": "Construir una recta de regresión desde pares de datos",
              "kicker": "Anticipa el primer paso",
              "body": "Para (1,2),(2,2),(3,5) ya sabes que las medias son 2 y 3 y la covarianza poblacional es 1. ¿Cómo obtienes la recta de mínimos cuadrados de y sobre x?",
              "notebook": {
                "model": "La varianza poblacional de x es (1+0+1)/3=2/3. La pendiente es cov(x,y)/var(x)=3/2. La recta pasa por el punto de medias: y−3=(3/2)(x−2), luego y=1,5x.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "¿Cuánto predice ese ajuste en x=2,5?",
              "answer": 3.75,
              "hint": "Sustituye en la recta ajustada, no en una de las observaciones.",
              "explain": "1,5·2,5=3,75. La predicción queda dentro del rango de x medido."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Si todas las abscisas fueran iguales a 2, ¿podrías determinar la pendiente de esta manera? Justifica geométricamente.",
              "notebook": {
                "model": "La varianza de x sería cero. Muchas rectas pasando por (2, media de y) dan las mismas predicciones para todos los datos. No hay información sobre el cambio de y con x.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "1,5·2,5=3,75. La predicción queda dentro del rango de x medido."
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
