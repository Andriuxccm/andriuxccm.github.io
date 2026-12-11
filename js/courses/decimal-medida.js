import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "decimal-medida",
  "title": "Valor posicional, dinero y medida",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "units",
  "level": "Básico",
  "tagline": "El papel del cero · Comparar importes · Unidades de área y volumen",
  "description": "¿Qué cambia al pasar de 25 a 205?",
  "chapters": [
    {
      "title": "Valor posicional, dinero y medida",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "El papel del cero",
          "icon": "layers",
          "summary": "¿Qué cambia al pasar de 25 a 205?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "El papel del cero",
              "body": "¿Qué cambia al pasar de 25 a 205?",
              "notebook": {
                "model": "Descompón: 25 son dos decenas y cinco unidades. En 205 hay dos centenas, cero decenas y cinco unidades.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "El papel del cero",
              "kicker": "Cómo se resuelve",
              "body": "El valor posicional depende del lugar de la cifra. El cero puede reservar una posición."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuántas decenas completas caben en 205?",
              "answer": 20.0,
              "explain": "Dos centenas equivalen a veinte decenas.",
              "wrong": [
                {
                  "v": 0.0,
                  "why": "La cifra de las decenas es cero, pero las centenas también contienen decenas."
                }
              ]
            }
          ],
          "recap": [
            "El valor posicional depende del lugar de la cifra. El cero puede reservar una posición."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Comparar importes",
          "icon": "layers",
          "summary": "¿Qué precio es mayor: 2,5 € o 2,45 €?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Comparar importes",
              "body": "¿Qué precio es mayor: 2,5 € o 2,45 €?",
              "notebook": {
                "model": "Escribe ambos en céntimos: 250 y 245. La primera cantidad supera a la segunda en cinco céntimos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Comparar importes",
              "kicker": "Cómo se resuelve",
              "body": "Una décima equivale a diez centésimas. Añadir un cero al final de la parte decimal conserva el valor."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué número queda entre 0,4 y 0,41?",
              "choices": [
                {
                  "t": "0,405",
                  "ok": true
                },
                {
                  "t": "0,45",
                  "why": "0,45 es mayor que 0,41."
                }
              ],
              "explain": "Escribe 0,400 y 0,410; 0,405 queda entre ambos."
            }
          ],
          "recap": [
            "Una décima equivale a diez centésimas. Añadir un cero al final de la parte decimal conserva el valor."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Unidades de área y volumen",
          "icon": "layers",
          "summary": "Si un cuadrado mide un metro por lado, ¿cuántos cuadrados de un centímetro caben?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Unidades de área y volumen",
              "body": "Si un cuadrado mide un metro por lado, ¿cuántos cuadrados de un centímetro caben?",
              "notebook": {
                "model": "En la figura, cada una de las cien casillas grandes mide 1 dm por lado. Imagina que amplías una: contiene diez filas de diez cuadrados de 1 cm de lado. Hay 100 casillas grandes y cada una contiene 100 cuadrados pequeños. También puedes contarlos directamente: en la fila de un metro caben cien cuadrados pequeños y hay cien filas. En total caben 10 000 cuadrados de un centímetro de lado.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Unidades de área y volumen",
              "kicker": "Cómo se resuelve",
              "body": "Para áreas el factor de longitud se eleva al cuadrado. Para volúmenes se eleva al cubo."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuántos cubos de 1 dm de lado forman un cubo de 1 m de lado?",
              "answer": 1000.0,
              "explain": "En cada capa caben 10·10 y hay diez capas.",
              "wrong": [
                {
                  "v": 100.0,
                  "why": "100 solo llena una capa."
                }
              ]
            }
          ],
          "recap": [
            "Para áreas el factor de longitud se eleva al cuadrado. Para volúmenes se eleva al cubo."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Duraciones y cambio",
          "icon": "layers",
          "summary": "Una actividad empieza a las 9:45 y dura 50 minutos. ¿A qué hora termina?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Duraciones y cambio",
              "body": "Una actividad empieza a las 9:45 y dura 50 minutos. ¿A qué hora termina?",
              "notebook": {
                "model": "Avanza 15 minutos hasta las 10:00. Restan 35 minutos. Termina a las 10:35.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Duraciones y cambio",
              "kicker": "Cómo se resuelve",
              "body": "Una hora contiene 60 minutos. En los euros, una unidad contiene 100 céntimos."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Pagas 5 € por algo que cuesta 3,65 €. ¿Cuánto te devuelven?",
              "answer": 1.35,
              "explain": "Suma 35 céntimos para llegar a 4 € y otro euro para llegar a 5 €.",
              "unit": "€",
              "wrong": [
                {
                  "v": 1.45,
                  "why": "De 3,65 a 4 faltan 35 céntimos."
                }
              ]
            }
          ],
          "recap": [
            "Una hora contiene 60 minutos. En los euros, una unidad contiene 100 céntimos."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Ampliar una cuadrícula y una escala decimal",
          "icon": "layers",
          "summary": "Ampliar una cuadrícula y una escala decimal",
          "steps": [
            {
              "type": "explain",
              "title": "Ampliar una cuadrícula y una escala decimal",
              "body": "Dibuja un cuadrado de un decímetro de lado. ¿Cuántos cuadrados de un centímetro caben?",
              "after": "Diez cuadrados caben en cada fila y hay diez filas: son cien. Si apilas diez capas de ese tamaño y un centímetro de alto, formas un cubo de un decímetro de lado con mil cubitos."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Una plancha mide 2 dm por 1 dm. ¿Cuántos cuadrados de 1 cm de lado cubren su superficie?",
              "answer": 200.0,
              "wrong": [
                {
                  "v": 20.0,
                  "why": "Veinte cuenta las columnas; cada columna tiene diez cuadrados."
                }
              ],
              "explain": "Convierte todos los lados: 20 cm por 10 cm son 200 cm²."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "En una recta se divide el intervalo de 0,62 a 0,63 en diez partes iguales. ¿Cuál es la primera marca después de 0,62?",
              "choices": [
                {
                  "t": "0,63",
                  "why": "0,63 es la décima marca, al final del intervalo."
                },
                {
                  "t": "0,621",
                  "ok": true
                }
              ],
              "explain": "Una parte vale 0,001. Desde 0,620 avanzas a 0,621."
            }
          ],
          "recap": [
            "Diez cuadrados caben en cada fila y hay diez filas: son cien. Si apilas diez capas de ese tamaño y un centímetro de alto, formas un cubo de un decímetro de lado con mil cubitos."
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
