import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "angulos-y-poligonos",
  "title": "Construcción de ángulos y clasificación de polígonos",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "geometry",
  "level": "Básico",
  "tagline": "Medir y construir un ángulo · Triángulos por lados y ángulos · Cuadriláteros y nombres inclusivos",
  "description": "¿Cómo dibujas un ángulo de 60° con un transportador?",
  "chapters": [
    {
      "title": "Construcción de ángulos y clasificación de polígonos",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Medir y construir un ángulo",
          "icon": "layers",
          "summary": "¿Cómo dibujas un ángulo de 60° con un transportador?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Medir y construir un ángulo",
              "body": "¿Cómo dibujas un ángulo de 60° con un transportador?",
              "notebook": {
                "model": "Dibuja una semirrecta. Centra el transportador en su origen. Alinea la semirrecta con el cero. Lee desde ese cero hasta 60°, marca un punto y únelo al origen.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Medir y construir un ángulo",
              "kicker": "Cómo se resuelve",
              "body": "La amplitud depende del giro entre las semirrectas. Agrandar sus lados dibujados conserva el ángulo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Lees 60° desde el cero que coincide con la semirrecta y 120° en la otra escala. ¿Cuál usas?",
              "choices": [
                {
                  "t": "120°",
                  "why": "La escala contraria parte del otro lado del transportador."
                },
                {
                  "t": "60°",
                  "ok": true
                }
              ],
              "explain": "Comprueba que el ángulo construido es menor que uno recto."
            }
          ],
          "recap": [
            "La amplitud depende del giro entre las semirrectas. Agrandar sus lados dibujados conserva el ángulo."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Triángulos por lados y ángulos",
          "icon": "layers",
          "summary": "Un triángulo tiene dos lados iguales y un ángulo de 90°. ¿Qué dos nombres puedes darle?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Triángulos por lados y ángulos",
              "body": "Un triángulo tiene dos lados iguales y un ángulo de 90°. ¿Qué dos nombres puedes darle?",
              "notebook": {
                "model": "Dos lados iguales lo hacen isósceles. El ángulo recto lo hace rectángulo. Son clasificaciones por características distintas.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Triángulos por lados y ángulos",
              "kicker": "Cómo se resuelve",
              "body": "Por sus lados, un triángulo puede ser equilátero, isósceles o escaleno. Por sus ángulos puede ser acutángulo, rectángulo u obtusángulo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Un triángulo de lados 3, 4 y 5 tiene un ángulo recto. ¿Es escaleno o isósceles?",
              "choices": [
                {
                  "t": "Escaleno",
                  "ok": true
                },
                {
                  "t": "Isósceles",
                  "why": "Revisa la igualdad de los lados por separado del tipo de ángulo."
                }
              ],
              "explain": "Sus tres longitudes son distintas."
            }
          ],
          "recap": [
            "Por sus lados, un triángulo puede ser equilátero, isósceles o escaleno. Por sus ángulos puede ser acutángulo, rectángulo u obtusángulo."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Cuadriláteros y nombres inclusivos",
          "icon": "layers",
          "summary": "¿Puede un cuadrado ser un rectángulo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cuadriláteros y nombres inclusivos",
              "body": "¿Puede un cuadrado ser un rectángulo?",
              "notebook": {
                "model": "Comprueba la condición de rectángulo: tiene cuatro ángulos rectos. El cuadrado los tiene; además, sus cuatro lados son iguales.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cuadriláteros y nombres inclusivos",
              "kicker": "Cómo se resuelve",
              "body": "Llamamos rectángulo a un cuadrilátero con cuatro ángulos rectos y rombo al que tiene los cuatro lados iguales. El cuadrado cumple ambas condiciones."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Basta saber que un cuadrilátero tiene cuatro lados iguales para asegurar que es cuadrado?",
              "choices": [
                {
                  "t": "Sí, cualquier rombo es cuadrado",
                  "why": "Comprueba también los ángulos."
                },
                {
                  "t": "No, podría tener ángulos que no fueran rectos",
                  "ok": true
                }
              ],
              "explain": "Un rombo inclinado puede tener cuatro lados iguales y dos ángulos agudos."
            }
          ],
          "recap": [
            "Llamamos rectángulo a un cuadrilátero con cuatro ángulos rectos y rombo al que tiene los cuatro lados iguales. El cuadrado cumple ambas condiciones."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Perímetro con un dato ausente",
          "icon": "layers",
          "summary": "Una parcela triangular tiene perímetro 24 m. Dos lados miden 7 m y 9 m. ¿Cuánto mide el tercero?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Perímetro con un dato ausente",
              "body": "Una parcela triangular tiene perímetro 24 m. Dos lados miden 7 m y 9 m. ¿Cuánto mide el tercero?",
              "notebook": {
                "model": "Suma 7+9=16. Resta esa parte al contorno completo: 24−16=8. Comprueba 7+9+8=24.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Perímetro con un dato ausente",
              "kicker": "Cómo se resuelve",
              "body": "El perímetro es la longitud del contorno. Se suman longitudes expresadas en la misma unidad."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Solo conoces el perímetro de 24 m. ¿Se sabe cuánto mide cada lado?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, siempre 8 m",
                  "why": "Dividir en tres partes iguales presupone que los tres lados son iguales."
                }
              ],
              "explain": "Los lados 8,8,8 y los lados 7,8,9 son compatibles."
            }
          ],
          "recap": [
            "El perímetro es la longitud del contorno. Se suman longitudes expresadas en la misma unidad."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Elegir la escala y clasificar un triángulo",
          "icon": "layers",
          "summary": "Elegir la escala y clasificar un triángulo",
          "steps": [
            {
              "type": "explain",
              "title": "Elegir la escala y clasificar un triángulo",
              "body": "Dibuja un rayo que salga de un punto hacia la izquierda. Para formar 120°, ¿dónde pones el cero del transportador?",
              "after": "Pon el centro en el punto. Haz coincidir el rayo con la marca cero de la escala que comienza a la izquierda. Recorre esa escala hasta 120°. Marca, une y comprueba que la abertura supera un cuarto de vuelta."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Un triángulo tiene ángulos de 105°, 40° y 35°. ¿Cómo lo llamas según sus ángulos?",
              "choices": [
                {
                  "t": "Acutángulo",
                  "why": "Acutángulo exige que sus tres ángulos sean menores que 90°."
                },
                {
                  "t": "Obtusángulo",
                  "ok": true
                }
              ],
              "explain": "Basta el ángulo de 105°, mayor que 90°, para que sea obtusángulo."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Un triángulo tiene lados de 5, 5 y 6 cm. ¿Qué puedes afirmar directamente contando los lados iguales?",
              "choices": [
                {
                  "t": "Es rectángulo",
                  "why": "La condición de dos lados iguales no fija un ángulo de 90°."
                },
                {
                  "t": "Es isósceles",
                  "ok": true
                }
              ],
              "explain": "Clasificar por lados y clasificar por ángulos son decisiones diferentes."
            }
          ],
          "recap": [
            "Pon el centro en el punto. Haz coincidir el rayo con la marca cero de la escala que comienza a la izquierda. Recorre esa escala hasta 120°. Marca, une y comprueba que la abertura supera un cuarto de vuelta."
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
