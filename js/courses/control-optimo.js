import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "control-optimo",
  "title": "Control óptimo: coste, estado y restricciones",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "control",
  "level": "Avanzado",
  "tagline": "Un control de tiempo mínimo · Cambiar el objetivo · Viabilidad antes de optimizar",
  "description": "Un móvil cumple x′=u, con −1≤u≤1. Parte de 0 y debe llegar a 3. ¿Cuál es el menor tiempo?",
  "chapters": [
    {
      "title": "Control óptimo: coste, estado y restricciones",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Un control de tiempo mínimo",
          "icon": "layers",
          "summary": "Un móvil cumple x′=u, con −1≤u≤1. Parte de 0 y debe llegar a 3. ¿Cuál es el menor tiempo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Un control de tiempo mínimo",
              "body": "Un móvil cumple x′=u, con −1≤u≤1. Parte de 0 y debe llegar a 3. ¿Cuál es el menor tiempo?",
              "notebook": {
                "model": "En tiempo T el avance no supera T. Para avanzar 3 hace falta T≥3. El control u=1 durante 3 unidades alcanza esa cota.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Un control de tiempo mínimo",
              "kicker": "Cómo se resuelve",
              "body": "El estado x describe la posición. El control u es la decisión permitida y el coste aquí es el tiempo."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si la velocidad permitida es de −2 a 2, ¿cuál es el menor tiempo para el mismo viaje?",
              "choices": [
                {
                  "t": "6",
                  "why": "Una mayor velocidad máxima reduce el tiempo necesario."
                },
                {
                  "t": "1,5",
                  "ok": true
                }
              ],
              "explain": "La cota es 3/2 y se alcanza manteniendo u=2."
            }
          ],
          "recap": [
            "El estado x describe la posición. El control u es la decisión permitida y el coste aquí es el tiempo."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Cambiar el objetivo",
          "icon": "layers",
          "summary": "Fija ahora T=3 y pide avanzar 3 con coste igual a la integral de u², permitiendo velocidades hasta 2. ¿Conviene concentrar todo el esfuerzo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cambiar el objetivo",
              "body": "Fija ahora T=3 y pide avanzar 3 con coste igual a la integral de u², permitiendo velocidades hasta 2. ¿Conviene concentrar todo el esfuerzo?",
              "notebook": {
                "model": "La velocidad media necesaria es 1. Expande u²=(u−1)²+2(u−1)+1. Entre 0 y 3, la integral de u−1 vale cero porque el avance total es 3. Queda el coste 3 más la integral de (u−1)², que siempre es no negativa. u=1 cuesta 3.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cambiar el objetivo",
              "kicker": "Cómo se resuelve",
              "body": "Dos problemas con la misma dinámica pueden tener controles óptimos diferentes al cambiar el coste o las restricciones."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué cuesta viajar a 2 durante 1,5 unidades y parar el resto?",
              "choices": [
                {
                  "t": "6",
                  "ok": true
                },
                {
                  "t": "3",
                  "why": "La energía usa velocidad al cuadrado."
                }
              ],
              "explain": "2²·1,5=6, aunque se llega al mismo destino."
            }
          ],
          "recap": [
            "Dos problemas con la misma dinámica pueden tener controles óptimos diferentes al cambiar el coste o las restricciones."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Viabilidad antes de optimizar",
          "icon": "layers",
          "summary": "Se parte de x=0 con x′=u y −2≤u≤2. Si el destino es x=5 en dos unidades de tiempo, ¿qué control óptimo elegirías?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Viabilidad antes de optimizar",
              "body": "Se parte de x=0 con x′=u y −2≤u≤2. Si el destino es x=5 en dos unidades de tiempo, ¿qué control óptimo elegirías?",
              "notebook": {
                "model": "El avance máximo es la integral del límite superior de velocidad: 2·2=4. El destino queda fuera del conjunto alcanzable. No existe un control admisible para ese requisito.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Viabilidad antes de optimizar",
              "kicker": "Cómo se resuelve",
              "body": "El conjunto alcanzable reúne estados que se pueden obtener en el tiempo dado respetando las restricciones."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si amplías el plazo a tres unidades, ¿existe una trayectoria admisible hasta 5?",
              "choices": [
                {
                  "t": "No, pues 5 supera la velocidad máxima",
                  "why": "Compara la velocidad necesaria con la máxima, no la posición final con la velocidad."
                },
                {
                  "t": "Sí, con u=5/3 constante",
                  "ok": true
                }
              ],
              "explain": "Durante tres unidades, 5/3 produce desplazamiento 5 y es menor que 2."
            }
          ],
          "recap": [
            "El conjunto alcanzable reúne estados que se pueden obtener en el tiempo dado respetando las restricciones."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Un límite de velocidad que cambia",
          "icon": "layers",
          "summary": "Un límite de velocidad que cambia",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "Durante la primera hora la velocidad máxima es 1 y durante la segunda es 3. Si sales de 0, ¿a qué distancia máxima llegas en dos horas?",
              "notebook": {
                "model": "Integra cada cota por separado. La primera hora aporta como máximo 1 y la segunda 3. La cota 4 se alcanza manteniendo ambas velocidades máximas.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "¿Puedes recorrer 3 unidades yendo a velocidad constante durante las dos horas?",
              "choices": [
                {
                  "t": "Sí, porque 1,5 es menor que el máximo de la segunda hora",
                  "why": "La cota debe cumplirse en cada instante."
                },
                {
                  "t": "No, necesitarías 1,5 en la primera hora",
                  "ok": true
                }
              ],
              "explain": "La velocidad media necesaria es 3/2 y excede la primera cota. Un viaje por tramos a 1 y 2 sí llega."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "¿En qué instante más temprano puedes alcanzar 2,5 unidades si ambas velocidades son no negativas?",
              "notebook": {
                "model": "Durante la primera hora avanzas como máximo 1. Faltan 1,5, que a velocidad 3 requieren media hora. Se llega en 1,5 horas, y la cota anterior descarta cualquier llegada más temprana.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "La velocidad media necesaria es 3/2 y excede la primera cota. Un viaje por tramos a 1 y 2 sí llega."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
