import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "transformaciones-cuadricula",
  "title": "Simetrías, giros, traslaciones y mosaicos",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "tilings",
  "level": "Básico",
  "tagline": "Reflejar en una cuadrícula · Trasladar y girar · Cubrir sin huecos",
  "description": "Una ficha está dos cuadros a la izquierda de un espejo vertical. ¿Dónde dibujas su reflejo?",
  "chapters": [
    {
      "title": "Simetrías, giros, traslaciones y mosaicos",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Reflejar en una cuadrícula",
          "icon": "layers",
          "summary": "Una ficha está dos cuadros a la izquierda de un espejo vertical. ¿Dónde dibujas su reflejo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reflejar en una cuadrícula",
              "body": "Una ficha está dos cuadros a la izquierda de un espejo vertical. ¿Dónde dibujas su reflejo?",
              "notebook": {
                "model": "Cuenta dos cuadros hasta el eje. Sigue otros dos al otro lado a la misma altura. Así ambos puntos quedan a igual distancia perpendicular del eje.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reflejar en una cuadrícula",
              "kicker": "Cómo se resuelve",
              "body": "Une el punto y su reflejo con una línea recta. El espejo corta esa línea por la mitad y forma un ángulo recto con ella. Por eso se llama mediatriz de ese segmento cuando el punto está fuera del eje."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Un punto está en el propio eje. ¿Dónde queda su reflejo?",
              "choices": [
                {
                  "t": "A una casilla del eje",
                  "why": "Su distancia al eje ya es cero."
                },
                {
                  "t": "En el mismo punto",
                  "ok": true
                }
              ],
              "explain": "El eje conserva cada uno de sus puntos."
            }
          ],
          "recap": [
            "Une el punto y su reflejo con una línea recta. El espejo corta esa línea por la mitad y forma un ángulo recto con ella. Por eso se llama mediatriz de ese segmento cuando el punto está fuera del eje."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Trasladar y girar",
          "icon": "layers",
          "summary": "Mueves un triángulo tres casillas a la derecha y una arriba. ¿Qué haces con cada vértice?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Trasladar y girar",
              "body": "Mueves un triángulo tres casillas a la derecha y una arriba. ¿Qué haces con cada vértice?",
              "notebook": {
                "model": "Aplica el mismo desplazamiento a los tres. Une los vértices nuevos en el mismo orden. La figura conserva forma, tamaño y orientación.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Trasladar y girar",
              "kicker": "Cómo se resuelve",
              "body": "Una traslación mueve todos los puntos por el mismo vector. En un giro todos giran el mismo ángulo alrededor de un centro."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Una flecha que mira al norte gira un cuarto de vuelta en sentido horario. ¿Adónde apunta?",
              "choices": [
                {
                  "t": "Al este",
                  "ok": true
                },
                {
                  "t": "Al oeste",
                  "why": "Sigue el sentido de las agujas del reloj."
                }
              ],
              "explain": "Desde las doce un cuarto de vuelta horario llega a las tres."
            }
          ],
          "recap": [
            "Una traslación mueve todos los puntos por el mismo vector. En un giro todos giran el mismo ángulo alrededor de un centro."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Cubrir sin huecos",
          "icon": "layers",
          "summary": "¿Pueden cuatro cuadrados iguales reunirse alrededor de un vértice sin dejar hueco?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cubrir sin huecos",
              "body": "¿Pueden cuatro cuadrados iguales reunirse alrededor de un vértice sin dejar hueco?",
              "notebook": {
                "model": "Cada esquina mide 90°. Cuatro esquinas suman 360°, una vuelta completa. Al continuar por filas, cubres el plano.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cubrir sin huecos",
              "kicker": "Cómo se resuelve",
              "body": "Un mosaico cubre una región sin dejar huecos ni superponer piezas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuántos triángulos equiláteros de ángulo 60° llenan una vuelta alrededor de un punto?",
              "choices": [
                {
                  "t": "Cuatro",
                  "why": "Cuatro ángulos de 60° solo suman 240°."
                },
                {
                  "t": "Seis",
                  "ok": true
                }
              ],
              "explain": "Divide 360° entre 60° para obtener seis."
            }
          ],
          "recap": [
            "Un mosaico cubre una región sin dejar huecos ni superponer piezas."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Girar alrededor de un centro",
          "icon": "layers",
          "summary": "Girar alrededor de un centro",
          "steps": [
            {
              "type": "explain",
              "title": "Girar alrededor de un centro",
              "body": "Una ficha está dos casillas al norte de un punto fijo. Hazla girar un cuarto de vuelta en sentido horario.",
              "after": "Sujeta el centro. Imagina la ficha en el 12 de un reloj y muévela hacia el 3. Termina dos casillas al este: la distancia al centro se conserva."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Una ficha está tres casillas al este. Tras un cuarto de vuelta horario alrededor del mismo centro, ¿dónde queda?",
              "choices": [
                {
                  "t": "Tres casillas al norte",
                  "why": "Desde las tres, las agujas avanzan hacia las seis."
                },
                {
                  "t": "Tres casillas al sur",
                  "ok": true
                }
              ],
              "explain": "El giro conserva la distancia tres y lleva este a sur."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Sabes que un dibujo se gira 90° en sentido horario. ¿Puedes situar exactamente su imagen sin saber el centro?",
              "choices": [
                {
                  "t": "Sí, siempre queda en el mismo sitio relativo a la hoja",
                  "why": "Prueba a sujetar el papel por esquinas distintas al girarlo."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "La misma abertura alrededor de centros diferentes lleva el punto a posiciones diferentes."
            }
          ],
          "recap": [
            "Sujeta el centro. Imagina la ficha en el 12 de un reloj y muévela hacia el 3. Termina dos casillas al este: la distancia al centro se conserva."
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
