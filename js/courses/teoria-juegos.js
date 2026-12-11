import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "teoria-juegos",
  "title": "Teoría de juegos: mejores respuestas y estrategias mixtas",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "games",
  "level": "Avanzado",
  "tagline": "Buscar un equilibrio · Hacer indiferente al rival · Comparar estabilidad y bienestar",
  "description": "Dos jugadores eligen A o B y ambos ganan 1 si coinciden y 0 si no. ¿Es (A,A) estable ante una desviación individual?",
  "chapters": [
    {
      "title": "Teoría de juegos: mejores respuestas y estrategias mixtas",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Buscar un equilibrio",
          "icon": "layers",
          "summary": "Dos jugadores eligen A o B y ambos ganan 1 si coinciden y 0 si no. ¿Es (A,A) estable ante una desviación individual?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Buscar un equilibrio",
              "body": "Dos jugadores eligen A o B y ambos ganan 1 si coinciden y 0 si no. ¿Es (A,A) estable ante una desviación individual?",
              "notebook": {
                "model": "Cambiar solo a B reduce el pago del que cambia de 1 a 0. Ninguno puede mejorar unilateralmente. (B,B) también cumple esa propiedad.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Buscar un equilibrio",
              "kicker": "Cómo se resuelve",
              "body": "En un equilibrio de Nash cada estrategia es una mejor respuesta frente a las demás."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En (A,B), ¿hay equilibrio?",
              "choices": [
                {
                  "t": "Sí, porque los pagos son iguales",
                  "why": "Importa si alguien puede mejorar cambiando solo su elección."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Cualquiera puede pasar a la opción del otro y ganar 1."
            }
          ],
          "recap": [
            "En un equilibrio de Nash cada estrategia es una mejor respuesta frente a las demás."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Hacer indiferente al rival",
          "icon": "layers",
          "summary": "En cara o cruz, uno gana 1 al coincidir y pierde 1 al diferir. El rival elige cara con probabilidad p. ¿Qué pago esperado da elegir cara?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Hacer indiferente al rival",
              "body": "En cara o cruz, uno gana 1 al coincidir y pierde 1 al diferir. El rival elige cara con probabilidad p. ¿Qué pago esperado da elegir cara?",
              "notebook": {
                "model": "Multiplica cada pago por su probabilidad: p−(1−p)=2p−1. Elegir cruz da el opuesto. Para hacer indiferentes ambas elecciones se requiere p=1/2. En la versión de suma cero, el rival gana lo que pierde el primero. Si el primer jugador también sortea cara y cruz por mitades, ambas respuestas del rival dan pago esperado cero. Así se comprueban las dos mejores respuestas.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Hacer indiferente al rival",
              "kicker": "Cómo se resuelve",
              "body": "Una estrategia mixta es una distribución sobre acciones. En equilibrio, las acciones usadas con probabilidad positiva tienen el mismo pago esperado frente al rival."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si p=3/4, ¿qué pago esperado da elegir cara?",
              "choices": [
                {
                  "t": "1/2",
                  "ok": true
                },
                {
                  "t": "3/4",
                  "why": "3/4 es la probabilidad de ganar, no el pago esperado incluyendo pérdidas."
                }
              ],
              "explain": "3/4−1/4=1/2."
            }
          ],
          "recap": [
            "Una estrategia mixta es una distribución sobre acciones. En equilibrio, las acciones usadas con probabilidad positiva tienen el mismo pago esperado frente al rival."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Comparar estabilidad y bienestar",
          "icon": "layers",
          "summary": "En un juego simétrico, cooperar ambos da 3 a cada uno y desertar ambos da 1. Si solo uno deserta obtiene 4 y el otro 0. ¿Qué elegiría cada uno mediante una comparación individual?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Comparar estabilidad y bienestar",
              "body": "En un juego simétrico, cooperar ambos da 3 a cada uno y desertar ambos da 1. Si solo uno deserta obtiene 4 y el otro 0. ¿Qué elegiría cada uno mediante una comparación individual?",
              "notebook": {
                "model": "Frente a cooperar, desertar da 4 en lugar de 3. Frente a desertar, da 1 en lugar de 0. Desertar es estrictamente dominante y ambos desertando es un equilibrio.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Comparar estabilidad y bienestar",
              "kicker": "Cómo se resuelve",
              "body": "Una estrategia es estrictamente dominante si mejora el pago frente a cualquier acción rival en la comparación con cada alternativa."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Es ese equilibrio eficiente en el sentido de Pareto?",
              "choices": [
                {
                  "t": "Sí, porque nadie mejora desviándose solo",
                  "why": "La eficiencia de Pareto compara también cambios conjuntos."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Al cooperar ambos, los dos pasan de 1 a 3, así que hay una mejora de Pareto."
            }
          ],
          "recap": [
            "Una estrategia es estrictamente dominante si mejora el pago frente a cualquier acción rival en la comparación con cada alternativa."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "El reparto que deja indiferente al adversario",
          "icon": "layers",
          "summary": "El reparto que deja indiferente al adversario",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "En un juego de suma cero, la fila de arriba cobra 2 contra izquierda y 0 contra derecha. La de abajo cobra 0 contra izquierda y 1 contra derecha. Si columnas elige izquierda con probabilidad q, ¿cuándo empatan las filas?",
              "notebook": {
                "model": "Los pagos esperados son 2q y 1−q. Igualarlos da 3q=1, de modo que q=1/3 y el valor esperado de cada fila es 2/3.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "Si filas elige arriba con probabilidad p, ¿cuánto debe valer p para que columnas sea indiferente?",
              "choices": [
                {
                  "t": "1/3",
                  "ok": true
                },
                {
                  "t": "2/3",
                  "why": "La probabilidad de usar la fila de abajo es 1−p."
                }
              ],
              "explain": "Columnas minimiza los pagos de filas. Compara 2p con 1−p y obtiene p=1/3."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "Si columnas juega izquierda con probabilidad 1/2 y filas mantiene la mezcla anterior, ¿sigue habiendo equilibrio?",
              "notebook": {
                "model": "Con q=1/2 los pagos de las filas son 1 y 1/2. Filas mejora eligiendo siempre arriba, así que la pareja no es equilibrio. En la pareja anterior ambas partes estaban indiferentes entre las acciones disponibles.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "Columnas minimiza los pagos de filas. Compara 2p con 1−p y obtiene p=1/3."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
