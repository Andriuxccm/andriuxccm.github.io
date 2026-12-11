import { figures, figurasTransferencia } from './_ampliacion-figuras.js';
import { finalAnalitica } from './_retos-analitica.js';
const course = {
  "id": "distancia-paralelas",
  "title": "Distancia entre dos rectas paralelas",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "geometry",
  "level": "Intermedio",
  "tagline": "Medir perpendicularmente · Normalizar y calcular · Reconstruir una paralela",
  "description": "Dos senderos horizontales siguen y=2 e y=7. Si caminas en diagonal, ¿recorres la distancia mínima?",
  "chapters": [
    {
      "title": "Distancia entre dos rectas paralelas",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Medir perpendicularmente",
          "icon": "layers",
          "summary": "Dos senderos horizontales siguen y=2 e y=7. Si caminas en diagonal, ¿recorres la distancia mínima?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Medir perpendicularmente",
              "body": "Dos senderos horizontales siguen y=2 e y=7. Si caminas en diagonal, ¿recorres la distancia mínima?",
              "notebook": {
                "model": "Una vertical une puntos con la misma x y recorre 5. Un desplazamiento horizontal adicional crea una hipotenusa mayor.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Medir perpendicularmente",
              "kicker": "Cómo se resuelve",
              "body": "La distancia entre dos rectas paralelas es la longitud del segmento perpendicular que las une."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuál es la distancia entre x=−3 y x=2?",
              "choices": [
                {
                  "t": "1",
                  "why": "Las rectas quedan a ambos lados de cero."
                },
                {
                  "t": "5",
                  "ok": true
                }
              ],
              "explain": "El desplazamiento horizontal es 2−(−3)=5."
            }
          ],
          "recap": [
            "La distancia entre dos rectas paralelas es la longitud del segmento perpendicular que las une."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Normalizar y calcular",
          "icon": "layers",
          "summary": "Calcula la separación entre 3x+4y=2 y 6x+8y=24.",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Normalizar y calcular",
              "body": "Calcula la separación entre 3x+4y=2 y 6x+8y=24.",
              "notebook": {
                "model": "Divide la segunda ecuación por 2. Ahora los miembros izquierdos coinciden. La diferencia de constantes es 10 y la longitud del normal es 5. La separación es 2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Normalizar y calcular",
              "kicker": "Cómo se resuelve",
              "body": "Para un mismo normal (A,B), la distancia entre Ax+By=c y Ax+By=k es la diferencia absoluta de c y k dividida por √(A²+B²)."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Qué distancia separa 5x+12y=7 de 10x+24y=66?",
              "answer": 2.0,
              "explain": "Divide la segunda por 2. La diferencia 33−7=26 se divide por 13.",
              "wrong": [
                {
                  "v": 26.0,
                  "why": "26 es la diferencia de constantes tras normalizar. Falta dividir por la longitud del normal."
                }
              ]
            }
          ],
          "recap": [
            "Para un mismo normal (A,B), la distancia entre Ax+By=c y Ax+By=k es la diferencia absoluta de c y k dividida por √(A²+B²)."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Reconstruir una paralela",
          "icon": "layers",
          "summary": "Buscas una recta paralela a 3x+4y=10 y a distancia 2. ¿Queda determinada?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reconstruir una paralela",
              "body": "Buscas una recta paralela a 3x+4y=10 y a distancia 2. ¿Queda determinada?",
              "notebook": {
                "model": "Escribe 3x+4y=k. La diferencia entre k y 10 debe ser 2·5=10. Por tanto k=0 o k=20. Una recta queda a cada lado.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reconstruir una paralela",
              "kicker": "Cómo se resuelve",
              "body": "Una distancia sin signo no especifica el lado. Un punto adicional puede elegir la solución."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuántas rectas paralelas a y=2 quedan a distancia 3 y por encima de ella?",
              "choices": [
                {
                  "t": "Dos, y=5 e y=−1",
                  "why": "La segunda queda por debajo."
                },
                {
                  "t": "Una, y=5",
                  "ok": true
                }
              ],
              "explain": "La condición de posición selecciona y=2+3."
            }
          ],
          "recap": [
            "Una distancia sin signo no especifica el lado. Un punto adicional puede elegir la solución."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Deducir la distancia sin memorizarla",
          "icon": "layers",
          "summary": "Deducir la distancia sin memorizarla",
          "steps": [
            {
              "type": "explain",
              "title": "Deducir la distancia sin memorizarla",
              "kicker": "Anticipa el primer paso",
              "body": "¿De dónde sale el divisor 5 entre las paralelas 3x+4y=1 y 3x+4y=11?",
              "notebook": {
                "model": "El normal unitario es (3/5,4/5). Avanzar s unidades sobre ese normal cambia 3x+4y en 3·3s/5+4·4s/5=5s. La diferencia es 10, por tanto 5s=10 y la distancia es 2.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Dos franjas son 4x−3y=2 y −8x+6y=16. ¿Cuánto distan?",
              "answer": 2,
              "hint": "Divide la segunda ecuación por −2, incluido el término de la derecha.",
              "explain": "La segunda se convierte en 4x−3y=−8. Los niveles difieren en 10 y el normal mide 5."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Buscas una separación de 3 desde 4x−3y=2. ¿Se determina la otra recta? Si contiene (2,−3), elígela.",
              "notebook": {
                "model": "Los niveles posibles son 2±15, o sea 17 y −13. En (2,−3) la expresión vale 8+9=17. La recta requerida es 4x−3y=17.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "La segunda se convierte en 4x−3y=−8. Los niveles difieren en 10 y el normal mide 5."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = figures[course.id];
course.chapters[0].lessons.push(finalAnalitica(course.id));
course.chapters.at(-1).lessons[0].steps[0].widget = figurasTransferencia[course.id];
export default course;
