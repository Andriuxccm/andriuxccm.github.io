import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "porcentajes-proporciones",
  "title": "Razón, porcentaje, descuentos y escala",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "ratios",
  "level": "Básico",
  "tagline": "Una parte escrita de tres maneras · Precio inicial, descuento y precio final · Proporcionalidad y tarifa fija",
  "description": "Hay 25 casillas pintadas en una cuadrícula de 100. ¿Qué fracción y qué decimal describen la parte pintada?",
  "chapters": [
    {
      "title": "Razón, porcentaje, descuentos y escala",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Una parte escrita de tres maneras",
          "icon": "layers",
          "summary": "Hay 25 casillas pintadas en una cuadrícula de 100. ¿Qué fracción y qué decimal describen la parte pintada?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Una parte escrita de tres maneras",
              "body": "Hay 25 casillas pintadas en una cuadrícula de 100. ¿Qué fracción y qué decimal describen la parte pintada?",
              "notebook": {
                "model": "25 de cada 100 es 25/100. Divide arriba y abajo por 25 para obtener 1/4. Como decimal son 0,25 y como porcentaje 25 %.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Una parte escrita de tres maneras",
              "kicker": "Cómo se resuelve",
              "body": "Un porcentaje indica cuántas partes corresponden a cada cien partes de la unidad."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Qué porcentaje representa 3/5?",
              "answer": 60.0,
              "explain": "Multiplica ambos términos por 20 para obtener 60/100.",
              "unit": "%",
              "wrong": [
                {
                  "v": 35.0,
                  "why": "Se necesita una fracción equivalente con denominador 100."
                }
              ]
            }
          ],
          "recap": [
            "Un porcentaje indica cuántas partes corresponden a cada cien partes de la unidad."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Precio inicial, descuento y precio final",
          "icon": "layers",
          "summary": "Un libro de 40 € tiene un descuento del 15 %. ¿Cuánto pagas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Precio inicial, descuento y precio final",
              "body": "Un libro de 40 € tiene un descuento del 15 %. ¿Cuánto pagas?",
              "notebook": {
                "model": "El 10 % son 4 € y el 5 % son 2 €. El descuento total es 6 €. Resta al precio inicial y pagas 34 €.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Precio inicial, descuento y precio final",
              "kicker": "Cómo se resuelve",
              "body": "El porcentaje se aplica al precio de referencia. El importe descontado y el precio final son dos cantidades distintas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Tras descontar el 20 %, pagas 24 €. ¿Cuál era el precio inicial?",
              "choices": [
                {
                  "t": "30 €",
                  "ok": true
                },
                {
                  "t": "28,80 €",
                  "why": "Sumar un 20 % del precio final usa una base menor que la original."
                }
              ],
              "explain": "De cada 100 partes del precio se pagan 80. Dibuja cinco grupos de 20: los 24 € pagados corresponden a cuatro grupos. Un grupo vale 24÷4=6 €. El precio entero son cinco grupos: 5·6=30 €. Comprueba que al restarle 6 € quedan 24 €."
            }
          ],
          "recap": [
            "El porcentaje se aplica al precio de referencia. El importe descontado y el precio final son dos cantidades distintas."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Proporcionalidad y tarifa fija",
          "icon": "layers",
          "summary": "Cuatro bolsas iguales cuestan 6 €. Si no hay coste fijo ni descuentos, ¿cuánto cuestan diez?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Proporcionalidad y tarifa fija",
              "body": "Cuatro bolsas iguales cuestan 6 €. Si no hay coste fijo ni descuentos, ¿cuánto cuestan diez?",
              "notebook": {
                "model": "Una bolsa cuesta 6÷4=1,5 €. Multiplica el precio unitario por diez para obtener 15 €.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Proporcionalidad y tarifa fija",
              "kicker": "Cómo se resuelve",
              "body": "Dos magnitudes son directamente proporcionales cuando una se obtiene de la otra multiplicando por una constante."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Un taxi cobra 3 € de inicio y 1 € por kilómetro. ¿Al doblar los kilómetros se dobla el precio?",
              "choices": [
                {
                  "t": "Sí",
                  "why": "La parte fija se cobra una sola vez."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Dos kilómetros cuestan 5 € y cuatro cuestan 7 €, no 10 €."
            }
          ],
          "recap": [
            "Dos magnitudes son directamente proporcionales cuando una se obtiene de la otra multiplicando por una constante."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Planos a escala",
          "icon": "layers",
          "summary": "Un plano a escala 1:200 muestra una pared de 3 cm. ¿Cuánto mide de verdad?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Planos a escala",
              "body": "Un plano a escala 1:200 muestra una pared de 3 cm. ¿Cuánto mide de verdad?",
              "notebook": {
                "model": "Un centímetro del plano corresponde a 200 cm reales. Multiplica 3·200=600 cm y pasa a metros: 6 m.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Planos a escala",
              "kicker": "Cómo se resuelve",
              "body": "Una escala 1:n expresa una relación de longitudes en la misma unidad. Para dibujar una distancia real se divide por n."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "A escala 1:500, ¿cuánto dibujas para una calle de 20 m?",
              "answer": 4.0,
              "explain": "20 m=2000 cm. En el plano son 2000÷500=4 cm.",
              "unit": "cm",
              "wrong": [
                {
                  "v": 40.0,
                  "why": "Primero convierte los metros a centímetros."
                }
              ]
            }
          ],
          "recap": [
            "Una escala 1:n expresa una relación de longitudes en la misma unidad. Para dibujar una distancia real se divide por n."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Reconstruir el precio y comprobar la base",
          "icon": "layers",
          "summary": "Reconstruir el precio y comprobar la base",
          "steps": [
            {
              "type": "explain",
              "title": "Reconstruir el precio y comprobar la base",
              "body": "Tras un descuento del 25 %, un juego cuesta 18 €. ¿Cómo dibujarías el precio de antes?",
              "after": "El precio inicial ocupa cuatro cuartos. Se paga solo tres: tres cuartos valen 18 €. Cada cuarto vale 6 €. Vuelve a juntar cuatro: el precio de antes era 24 €."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Una chaqueta rebajada un 10 % cuesta 54 €. ¿Cuánto costaba antes, en euros?",
              "answer": 60.0,
              "wrong": [
                {
                  "v": 59.4,
                  "why": "Añadir el 10 % de 54 usa el precio final como base."
                }
              ],
              "explain": "Nueve décimas valen 54 €. Una décima vale 6 € y diez décimas valen 60 €."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Una tienda sube un precio un 20 % y después lo baja un 20 %. ¿Vuelve siempre al precio inicial?",
              "choices": [
                {
                  "t": "Sí, porque los porcentajes coinciden",
                  "why": "La segunda variación se aplica sobre el precio ya aumentado."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Prueba con 100 €. Sube a 120 € y baja 24 €, hasta 96 €."
            }
          ],
          "recap": [
            "El precio inicial ocupa cuatro cuartos. Se paga solo tres: tres cuartos valen 18 €. Cada cuarto vale 6 €. Vuelve a juntar cuatro: el precio de antes era 24 €."
          ]
        }
      ]
    }
  ]
};
for (const lesson of course.chapters[0].lessons) {
  const widget = escuelaFiguras[course.id]?.[lesson.id];
  if (widget) lesson.steps[0].widget = widget;
}
export default course;
