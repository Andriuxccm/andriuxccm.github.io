import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "medidas-cotidianas",
  "title": "Medir con regla, balanza, reloj y calendario",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "units",
  "level": "Básico",
  "tagline": "Leer una regla desplazada · Elegir la magnitud y el instrumento · Leer escalas y estimar precisión",
  "description": "El lápiz empieza en la marca 2 cm y termina en la marca 9 cm. ¿Qué longitud tiene?",
  "chapters": [
    {
      "title": "Medir con regla, balanza, reloj y calendario",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Leer una regla desplazada",
          "icon": "layers",
          "summary": "El lápiz empieza en la marca 2 cm y termina en la marca 9 cm. ¿Qué longitud tiene?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Leer una regla desplazada",
              "body": "El lápiz empieza en la marca 2 cm y termina en la marca 9 cm. ¿Qué longitud tiene?",
              "notebook": {
                "model": "Cuenta los intervalos entre las dos marcas o resta 9−2. Recorre siete centímetros.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Leer una regla desplazada",
              "kicker": "Cómo se resuelve",
              "body": "La longitud es la diferencia entre las lecturas final e inicial. Medir desde cero convierte la lectura final en la longitud."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Una cinta empieza en 4 cm y termina en 11 cm. ¿Qué anotas?",
              "choices": [
                {
                  "t": "11 cm",
                  "why": "La lectura inicial no está en cero."
                },
                {
                  "t": "7 cm",
                  "ok": true
                }
              ],
              "explain": "11−4=7 cm."
            }
          ],
          "recap": [
            "La longitud es la diferencia entre las lecturas final e inicial. Medir desde cero convierte la lectura final en la longitud."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Elegir la magnitud y el instrumento",
          "icon": "layers",
          "summary": "¿Cómo compararías lo que cabe en dos jarras de formas distintas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Elegir la magnitud y el instrumento",
              "body": "¿Cómo compararías lo que cabe en dos jarras de formas distintas?",
              "notebook": {
                "model": "Llena una con agua y viértela en la otra, o usa la misma jarra graduada para ambas. Lee mililitros o litros. Ser más alta no garantiza que contenga más.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Elegir la magnitud y el instrumento",
              "kicker": "Cómo se resuelve",
              "body": "Capacidad es lo que cabe. Masa se mide con una balanza y longitud con una regla o cinta métrica."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para comparar la masa de una pluma y una piedra, ¿qué usarías?",
              "choices": [
                {
                  "t": "Una balanza",
                  "ok": true
                },
                {
                  "t": "Una regla",
                  "why": "El tamaño que mide una regla no determina la masa."
                }
              ],
              "explain": "Compara en gramos con la misma balanza."
            }
          ],
          "recap": [
            "Capacidad es lo que cabe. Masa se mide con una balanza y longitud con una regla o cinta métrica."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Leer escalas y estimar precisión",
          "icon": "layers",
          "summary": "Entre 100 y 200 mL hay cinco espacios iguales. ¿Qué lectura marca la segunda rayita después de 100?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Leer escalas y estimar precisión",
              "body": "Entre 100 y 200 mL hay cinco espacios iguales. ¿Qué lectura marca la segunda rayita después de 100?",
              "notebook": {
                "model": "Cada espacio vale (200−100)/5=20 mL. Avanza dos espacios: 140 mL.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Leer escalas y estimar precisión",
              "kicker": "Cómo se resuelve",
              "body": "La resolución de una escala está relacionada con su menor división. Una estimación razonable respeta esa precisión."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "La balanza solo muestra gramos enteros y marca 24. ¿Qué lectura puedes afirmar?",
              "choices": [
                {
                  "t": "24,000 g exactos",
                  "why": "Los ceros añadidos afirmarían una precisión que la balanza no muestra."
                },
                {
                  "t": "24 g según esa balanza",
                  "ok": true
                }
              ],
              "explain": "Registra su lectura con la resolución disponible."
            }
          ],
          "recap": [
            "La resolución de una escala está relacionada con su menor división. Una estimación razonable respeta esa precisión."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Leer un reloj",
          "icon": "layers",
          "summary": "El minutero apunta al 6 y la aguja corta está entre el 8 y el 9. ¿Qué hora es?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Leer un reloj",
              "body": "El minutero apunta al 6 y la aguja corta está entre el 8 y el 9. ¿Qué hora es?",
              "notebook": {
                "model": "Cuenta cinco minutos por cada número hasta el 6: treinta minutos. La aguja corta ya pasó el 8 y todavía no llegó al 9. Son las ocho y media.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Leer un reloj",
              "kicker": "Cómo se resuelve",
              "body": "En un reloj de doce horas, el minutero da una vuelta en 60 minutos. En la hora entera señala el 12."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "El minutero apunta al 3 y la aguja corta acaba de pasar el 7. ¿Qué hora es?",
              "choices": [
                {
                  "t": "7:15",
                  "ok": true
                },
                {
                  "t": "3:07",
                  "why": "La aguja larga señala minutos, no horas."
                }
              ],
              "explain": "Tres marcas de cinco minutos suman quince."
            }
          ],
          "recap": [
            "En un reloj de doce horas, el minutero da una vuelta en 60 minutos. En la hora entera señala el 12."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Usar un calendario",
          "icon": "layers",
          "summary": "Hoy es 29 de abril. ¿Qué fecha será tres días después?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Usar un calendario",
              "body": "Hoy es 29 de abril. ¿Qué fecha será tres días después?",
              "notebook": {
                "model": "Avanza un día cada vez: 30 de abril, 1 de mayo, 2 de mayo. El día de hoy es la salida y no cuenta como avance.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Usar un calendario",
              "kicker": "Cómo se resuelve",
              "body": "Los meses tienen longitudes distintas. Para medir días transcurridos se cuentan cambios de fecha."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si hoy es viernes, ¿qué día será dentro de diez días?",
              "choices": [
                {
                  "t": "Domingo",
                  "why": "Tras siete días vuelves a viernes y todavía quedan tres pasos."
                },
                {
                  "t": "Lunes",
                  "ok": true
                }
              ],
              "explain": "Viernes más una semana es viernes; después vienen sábado, domingo y lunes."
            }
          ],
          "recap": [
            "Los meses tienen longitudes distintas. Para medir días transcurridos se cuentan cambios de fecha."
          ]
        },
        {
          "id": "unidad-6",
          "title": "Euros y cambio con monedas",
          "icon": "layers",
          "summary": "Una entrada cuesta 2,35 €. Tienes dos monedas de 1 €, una de 20 céntimos, una de 10 y una de 5. ¿Alcanzan?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Euros y cambio con monedas",
              "body": "Una entrada cuesta 2,35 €. Tienes dos monedas de 1 €, una de 20 céntimos, una de 10 y una de 5. ¿Alcanzan?",
              "notebook": {
                "model": "Las monedas grandes dan 2 €. Las pequeñas suman 35 céntimos. Juntas dan el precio exacto.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Euros y cambio con monedas",
              "kicker": "Cómo se resuelve",
              "body": "Un euro equivale a 100 céntimos. Conviene usar la misma unidad antes de sumar."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Algo cuesta 85 céntimos y pagas con 1 €. ¿Qué cambio corresponde?",
              "choices": [
                {
                  "t": "15 céntimos",
                  "ok": true
                },
                {
                  "t": "25 céntimos",
                  "why": "Completa de 85 a 100, no de 75 a 100."
                }
              ],
              "explain": "85+15=100 céntimos."
            }
          ],
          "recap": [
            "Un euro equivale a 100 céntimos. Conviene usar la misma unidad antes de sumar."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Leer una segunda escala y contrastar la precisión",
          "icon": "layers",
          "summary": "Leer una segunda escala y contrastar la precisión",
          "steps": [
            {
              "type": "explain",
              "title": "Leer una segunda escala y contrastar la precisión",
              "body": "Una jarra señala 0, 100 y 200 mL. Entre 100 y 200 hay cuatro espacios iguales. ¿Cuánto vale un espacio?",
              "after": "Resta los valores extremos: hay 100 mL de diferencia. Divide por cuatro espacios: cada uno son 25 mL. No cuentes las cinco rayas como cinco espacios."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Entre 200 y 300 mL hay cinco espacios iguales. El agua alcanza la tercera marca después de 200. ¿Cuántos mililitros lees?",
              "answer": 260.0,
              "wrong": [
                {
                  "v": 240.0,
                  "why": "La tercera marca exige avanzar tres espacios desde 200."
                }
              ],
              "explain": "Cada espacio vale (300−200)÷5=20. Añade 3·20 a 200."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Un objeto cae entre las marcas 6 y 7 cm de una regla sin divisiones más pequeñas. ¿Qué puedes afirmar con seguridad?",
              "choices": [
                {
                  "t": "Mide exactamente 6,5 cm",
                  "why": "Estar entre las marcas no fija el punto medio."
                },
                {
                  "t": "Mide entre 6 y 7 cm",
                  "ok": true
                }
              ],
              "explain": "Para dar décimas de centímetro necesitas más marcas o declarar que haces una estimación."
            }
          ],
          "recap": [
            "Resta los valores extremos: hay 100 mL de diferencia. Divide por cuatro espacios: cada uno son 25 mL. No cuentes las cinco rayas como cinco espacios."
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
