import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "planificacion-redes",
  "title": "Planificación de proyectos y rutas en redes",
  "stage": "Bachillerato General",
  "standalone": true,
  "subject": "math",
  "cover": "graphs",
  "level": "Intermedio",
  "tagline": "Duración del camino crítico · Rutas y costes de transbordo · Cuando los recursos rompen la planificación",
  "description": "Una actividad A dura 3 días y B dura 5. Se pueden hacer en paralelo. C dura 2 y necesita ambas terminadas. ¿Cuándo termina el proyecto como muy pronto?",
  "chapters": [
    {
      "title": "Planificación de proyectos y rutas en redes",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Duración del camino crítico",
          "icon": "layers",
          "summary": "Una actividad A dura 3 días y B dura 5. Se pueden hacer en paralelo. C dura 2 y necesita ambas terminadas. ¿Cuándo termina el proyecto como muy pronto?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Duración del camino crítico",
              "body": "Una actividad A dura 3 días y B dura 5. Se pueden hacer en paralelo. C dura 2 y necesita ambas terminadas. ¿Cuándo termina el proyecto como muy pronto?",
              "notebook": {
                "model": "Dibuja dos ramas que confluyen en C. Espera al máximo de 3 y 5: C comienza el día 5 y termina el 7. El camino B,C fija la duración.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Duración del camino crítico",
              "kicker": "Cómo se resuelve",
              "body": "El camino crítico es una cadena de dependencias cuya duración determina la fecha más temprana de finalización con recursos suficientes."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si A pasa a durar 4 días, ¿cambia la fecha final?",
              "choices": [
                {
                  "t": "Sí, pasa al día 8",
                  "why": "A termina todavía antes que B."
                },
                {
                  "t": "No, sigue siendo el día 7",
                  "ok": true
                }
              ],
              "explain": "La rama más larga sigue midiendo 5+2."
            }
          ],
          "recap": [
            "El camino crítico es una cadena de dependencias cuya duración determina la fecha más temprana de finalización con recursos suficientes."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Rutas y costes de transbordo",
          "icon": "layers",
          "summary": "Un viaje directo tarda 25 min. Otra ruta tiene dos tramos de 9 y 10 min y un transbordo que dura 8 min. ¿Cuál llega antes?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Rutas y costes de transbordo",
              "body": "Un viaje directo tarda 25 min. Otra ruta tiene dos tramos de 9 y 10 min y un transbordo que dura 8 min. ¿Cuál llega antes?",
              "notebook": {
                "model": "Suma todos los costes temporales: 9+8+10=27. El trayecto directo tarda dos minutos menos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Rutas y costes de transbordo",
              "kicker": "Cómo se resuelve",
              "body": "Un grafo ponderado asigna un coste a cada conexión. Una regla de transbordo puede añadir un coste al cambiar de línea."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si desconoces la espera del transbordo, ¿cuándo mejora la segunda ruta a la directa?",
              "choices": [
                {
                  "t": "Cuando espera menos de 6 min",
                  "ok": true
                },
                {
                  "t": "Siempre que espere como máximo 6 min",
                  "why": "Con seis minutos hay empate, no mejora."
                }
              ],
              "explain": "19+t<25 exige t<6."
            }
          ],
          "recap": [
            "Un grafo ponderado asigna un coste a cada conexión. Una regla de transbordo puede añadir un coste al cambiar de línea."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Cuando los recursos rompen la planificación",
          "icon": "layers",
          "summary": "A y B duran 3 y 5 días; C dura 2 y requiere ambas. Esta vez A y B necesitan la misma máquina, que solo procesa una tarea cada vez. ¿Bastan 7 días?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cuando los recursos rompen la planificación",
              "body": "A y B duran 3 y 5 días; C dura 2 y requiere ambas. Esta vez A y B necesitan la misma máquina, que solo procesa una tarea cada vez. ¿Bastan 7 días?",
              "notebook": {
                "model": "No pueden ejecutarse en paralelo. A y B ocupan la máquina durante 3+5=8 días. Después se hace C durante dos días más. El mínimo pasa a 10.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cuando los recursos rompen la planificación",
              "kicker": "Cómo se resuelve",
              "body": "Los límites de recursos añaden restricciones a las relaciones de precedencia."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si solo una de las dos primeras tareas usa la máquina y las dos tienen personal disponible, ¿cuál es el mínimo?",
              "choices": [
                {
                  "t": "10 días",
                  "why": "El recurso ya no obliga a ejecutarlas en serie."
                },
                {
                  "t": "7 días",
                  "ok": true
                }
              ],
              "explain": "Las ramas en paralelo terminan el día 5 y C acaba el día 7."
            }
          ],
          "recap": [
            "Los límites de recursos añaden restricciones a las relaciones de precedencia."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Cuando el camino más corto depende de una espera",
          "icon": "layers",
          "summary": "Cuando el camino más corto depende de una espera",
          "steps": [
            {
              "type": "explain",
              "title": "Cuando el camino más corto depende de una espera",
              "kicker": "Anticipa el primer paso",
              "body": "En una red A→B cuesta 4 min, B→D cuesta 6, A→C cuesta 3 y C→D cuesta 8. En B hay una espera w≥0. ¿Qué camino es mejor?",
              "notebook": {
                "model": "La ruta por B suma 10+w y por C suma 11. Si w<1 conviene B, si w=1 empatan y si w>1 conviene C. La comparación debe incluir todas las aristas y la espera.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Con w=3, ¿cuánto tarda la ruta más rápida en minutos?",
              "answer": 11,
              "hint": "Compara 10+3 con la alternativa.",
              "explain": "La ruta por B tarda 13 y por C tarda 11."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Si solo sabes 0≤w≤2, ¿hay una elección óptima garantizada para cada valor posible de la espera?",
              "notebook": {
                "model": "No: w=0 favorece B y w=2 favorece C. Si buscas minimizar el peor tiempo, C garantiza 11 frente al peor de B, 12. Es otro criterio y conviene declararlo.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "La ruta por B tarda 13 y por C tarda 11."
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
