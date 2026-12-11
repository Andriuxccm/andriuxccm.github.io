import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-campos",
  "title": "Integrales orientadas y formas diferenciales",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "vectorcalc",
  "level": "Avanzado",
  "tagline": "Potencial y dependencia del camino · Elegir la orientación en Stokes · Formas y cambio de variables",
  "description": "El campo F(x,y)=(2x,2y) acompaña una trayectoria de (0,0) a (1,2). ¿Importa cómo llegas?",
  "chapters": [
    {
      "title": "Integrales orientadas y formas diferenciales",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Potencial y dependencia del camino",
          "icon": "layers",
          "summary": "El campo F(x,y)=(2x,2y) acompaña una trayectoria de (0,0) a (1,2). ¿Importa cómo llegas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Potencial y dependencia del camino",
              "body": "El campo F(x,y)=(2x,2y) acompaña una trayectoria de (0,0) a (1,2). ¿Importa cómo llegas?",
              "notebook": {
                "model": "Reconoce F como gradiente de φ=x²+y². La integral de línea del campo es φ(1,2)−φ(0,0)=5 para toda curva suave a trozos con esos extremos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Potencial y dependencia del camino",
              "kicker": "Cómo se resuelve",
              "body": "Un campo conservativo admite un potencial. Invertir el sentido de una integral de línea cambia su signo."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Cuánto vale la integral de F alrededor de un camino cerrado?",
              "answer": 0.0,
              "explain": "El potencial final coincide con el inicial.",
              "wrong": [
                {
                  "v": 5.0,
                  "why": "El valor 5 correspondía a dos extremos distintos."
                }
              ]
            }
          ],
          "recap": [
            "Un campo conservativo admite un potencial. Invertir el sentido de una integral de línea cambia su signo."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Elegir la orientación en Stokes",
          "icon": "layers",
          "summary": "Un disco horizontal tiene normal hacia arriba. ¿Cómo recorres su borde para usar Stokes?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Elegir la orientación en Stokes",
              "body": "Un disco horizontal tiene normal hacia arriba. ¿Cómo recorres su borde para usar Stokes?",
              "notebook": {
                "model": "Mirando desde arriba, recorre la circunferencia en sentido antihorario. Con la mano derecha los dedos siguen el borde cuando el pulgar apunta hacia la normal. Cambiar solo el sentido de recorrido invierte la circulación.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Elegir la orientación en Stokes",
              "kicker": "Cómo se resuelve",
              "body": "Stokes relaciona la circulación en el borde con el flujo del rotacional a través de la superficie usando orientaciones compatibles."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si inviertes a la vez la normal y el recorrido del borde, ¿sigue cumpliéndose la igualdad?",
              "choices": [
                {
                  "t": "Sí",
                  "ok": true
                },
                {
                  "t": "No",
                  "why": "Ambos miembros cambian de signo."
                }
              ],
              "explain": "Se conserva la orientación relativa entre superficie y borde."
            }
          ],
          "recap": [
            "Stokes relaciona la circulación en el borde con el flujo del rotacional a través de la superficie usando orientaciones compatibles."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Formas y cambio de variables",
          "icon": "layers",
          "summary": "En la forma de área dx∧dy, ¿qué ocurre al intercambiar x e y?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Formas y cambio de variables",
              "body": "En la forma de área dx∧dy, ¿qué ocurre al intercambiar x e y?",
              "notebook": {
                "model": "La base ordenada (primero x, después y) cambia de orientación. El producto exterior es alternante y dy∧dx=−dx∧dy. Una transformación lineal multiplica el área orientada por su determinante.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Formas y cambio de variables",
              "kicker": "Cómo se resuelve",
              "body": "Una 1-forma evalúa vectores tangentes linealmente. Una 2-forma alternante mide áreas orientadas; su valor en dos vectores iguales es cero."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué vale dx∧dx?",
              "choices": [
                {
                  "t": "Una longitud al cuadrado",
                  "why": "El producto exterior exige dos direcciones independientes."
                },
                {
                  "t": "Cero",
                  "ok": true
                }
              ],
              "explain": "Intercambiar los dos factores idénticos cambia el signo y solo cero satisface esa igualdad sobre los reales."
            }
          ],
          "recap": [
            "Una 1-forma evalúa vectores tangentes linealmente. Una 2-forma alternante mide áreas orientadas; su valor en dos vectores iguales es cero."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Igualar circulación y flujo con orientación",
          "icon": "layers",
          "summary": "Igualar circulación y flujo con orientación",
          "steps": [
            {
              "type": "explain",
              "title": "F(x,y,z)=(−y,x,0). ¿Qué circulación produce sobre el borde del disco unidad recorrido en sentido antihorario visto desde arriba?",
              "body": "Parametriza r(t)=(cos t,sen t,0). Calcula F(r) y r′: coinciden y tienen longitud 1. Integra su producto escalar de 0 a 2π y obtén 2π. El rotacional es (0,0,2), cuyo flujo hacia arriba sobre el disco también es 2π.",
              "after": "Stokes relaciona la integral de línea con el flujo del rotacional para un campo suave sobre un entorno de una superficie orientada con su borde compatible."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Si el disco tiene radio 2 y la misma orientación, ¿qué flujo sale?",
              "choices": [
                {
                  "t": "8π",
                  "ok": true
                },
                {
                  "t": "4π",
                  "why": "El área se multiplica por cuatro; el rotacional sigue teniendo magnitud 2."
                }
              ],
              "explain": "El rotacional tiene componente normal 2 y el disco de radio dos tiene área 4π, por lo que el flujo es 8π."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Una persona obtiene −2π en el círculo unidad y +2π en el disco. ¿Qué convención comprobarías primero?",
              "choices": [
                {
                  "t": "Si recorrió el borde en sentido horario con normal hacia arriba",
                  "ok": true
                },
                {
                  "t": "Si el radio cambió de signo",
                  "why": "El radio es una longitud no negativa."
                }
              ],
              "explain": "Invertir solo una orientación produce precisamente esa discrepancia."
            }
          ],
          "recap": [
            "Stokes relaciona la integral de línea con el flujo del rotacional para un campo suave sobre un entorno de una superficie orientada con su borde compatible."
          ]
        }
      ]
    }
  ]
};
for (const lesson of course.chapters[0].lessons) {
  const widget = gradoFiguras[course.id]?.[lesson.id];
  if (widget) lesson.steps[0].widget = widget;
}
export default course;
