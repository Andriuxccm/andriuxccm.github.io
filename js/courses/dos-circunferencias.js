import { figures, figurasTransferencia, ejesDePotencia } from './_ampliacion-figuras.js';
import { finalAnalitica } from './_retos-analitica.js';
const course = {
  "id": "dos-circunferencias",
  "title": "Posición relativa de dos circunferencias",
  "stage": "Bachillerato de Ciencias",
  "standalone": true,
  "subject": "math",
  "cover": "circles",
  "level": "Intermedio",
  "tagline": "Comparar centros y radios · Tangencia interior y coincidencia · Clasificar desde las ecuaciones",
  "description": "Dos aros de radios 5 y 2 tienen centros separados 8 unidades. ¿Pueden tocarse?",
  "chapters": [
    {
      "title": "Posición relativa de dos circunferencias",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Comparar centros y radios",
          "icon": "layers",
          "summary": "Dos aros de radios 5 y 2 tienen centros separados 8 unidades. ¿Pueden tocarse?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Comparar centros y radios",
              "body": "Dos aros de radios 5 y 2 tienen centros separados 8 unidades. ¿Pueden tocarse?",
              "notebook": {
                "model": "La mayor distancia que cubren hacia el otro centro es 5+2=7. Falta una unidad. Si la distancia fuera 7, se tocarían exteriormente.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Comparar centros y radios",
              "kicker": "Cómo se resuelve",
              "body": "Sea d la distancia entre centros y R≥r los radios. Cuando d supera R+r son exteriores; si d=R+r son tangentes exteriores. Si R−r<d<R+r el aro menor atraviesa el mayor en dos puntos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Dos circunferencias tienen radios 5 y 2 y sus centros distan 6 unidades. ¿Cuántos puntos comparten?",
              "choices": [
                {
                  "t": "Ninguno",
                  "why": "La separación está por debajo de la suma y por encima de la diferencia."
                },
                {
                  "t": "Dos",
                  "ok": true
                }
              ],
              "explain": "3<6<7, por lo que las circunferencias son secantes."
            }
          ],
          "recap": [
            "Sea d la distancia entre centros y R≥r los radios. Cuando d supera R+r son exteriores; si d=R+r son tangentes exteriores. Si R−r<d<R+r el aro menor atraviesa el mayor en dos puntos."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Tangencia interior y coincidencia",
          "icon": "layers",
          "summary": "Con radios 5 y 2, acerca los centros hasta dejarlos a distancia 3. ¿Qué ocurre?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Tangencia interior y coincidencia",
              "body": "Con radios 5 y 2, acerca los centros hasta dejarlos a distancia 3. ¿Qué ocurre?",
              "notebook": {
                "model": "El punto más alejado de la circunferencia pequeña queda a 3+2=5 del centro grande. Toca por dentro. Si acercas más los centros queda enteramente dentro.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Tangencia interior y coincidencia",
              "kicker": "Cómo se resuelve",
              "body": "Para d=R−r>0 hay tangencia interior. Para d<R−r no hay cortes. Centros y radios iguales dan circunferencias coincidentes."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Centros iguales y radios 3 y 5: ¿cuántos puntos comunes hay?",
              "choices": [
                {
                  "t": "Ninguno",
                  "ok": true
                },
                {
                  "t": "Infinitos",
                  "why": "Para coincidir también deben tener igual radio."
                }
              ],
              "explain": "Todos los puntos de cada circunferencia están a una distancia distinta del centro común."
            }
          ],
          "recap": [
            "Para d=R−r>0 hay tangencia interior. Para d<R−r no hay cortes. Centros y radios iguales dan circunferencias coincidentes."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Clasificar desde las ecuaciones",
          "icon": "layers",
          "summary": "Clasifica x²+y²=9 y (x−4)²+y²=4.",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Clasificar desde las ecuaciones",
              "body": "Clasifica x²+y²=9 y (x−4)²+y²=4.",
              "notebook": {
                "model": "Los centros son (0,0) y (4,0); sus radios son 3 y 2. La distancia 4 queda entre 1 y 5. Hay dos intersecciones.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Clasificar desde las ecuaciones",
              "kicker": "Cómo se resuelve",
              "body": "Para hallar los cortes, resta las ecuaciones desarrolladas. La diferencia elimina x² e y² y deja la recta que contiene los puntos comunes si existen dos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿En qué punto se tocan x²+y²=9 y (x−5)²+y²=4?",
              "choices": [
                {
                  "t": "(2,0)",
                  "why": "Ese punto no está a distancia 3 del primer centro."
                },
                {
                  "t": "(3,0)",
                  "ok": true
                }
              ],
              "explain": "d=5=3+2. Desde el origen avanza 3 hacia el otro centro."
            },
            {
              "type": "explain",
              "title": "Dos medidas para un mismo punto",
              "widget": ejesDePotencia.radiosIguales,
              "body": "Dibuja dos circunferencias de radio 5, una con centro en (0,0) y otra en (6,0). Antes de calcular, ¿en qué recta buscarías los puntos que están igual de lejos de los centros?",
              "notebook": {
                "model": "Los centros están sobre el eje horizontal. Los puntos de la vertical x=3 quedan a igual distancia de ambos. Por ejemplo, (3,1) queda a √10 de cada centro aunque no esté en ninguna circunferencia.",
                "criteria": "Usa un punto de la recta para justificar la igualdad de distancias."
              }
            },
            {
              "type": "explain",
              "title": "Qué mide la potencia de un punto",
              "widget": ejesDePotencia.potenciaIgual,
              "body": "Para un punto P y una circunferencia de centro C y radio r, su **potencia** es $PC^2-r^2$. Aquí PC es la distancia del punto al centro. La potencia vale cero sobre el borde, es negativa dentro y positiva fuera.\n\nEl **eje radical** de dos circunferencias con centros distintos reúne los puntos con la misma potencia respecto a ambas. Restar las dos expresiones cancela los términos cuadrados de x e y y da una recta. Los puntos de corte, si existen, están en ella porque ambas potencias valen cero."
            },
            {
              "type": "numeric",
              "title": "Localiza la recta con radios distintos",
              "prompt": "Las circunferencias son $x^2+y^2=25$ y $(x-6)^2+y^2=13$. ¿Qué coordenada x tienen todos los puntos de su eje radical?",
              "answer": 4,
              "tol": 1e-05,
              "wrong": [
                {
                  "v": 3,
                  "why": "El punto medio iguala distancias a los centros. Como los radios son distintos, hay que igualar las potencias."
                }
              ],
              "explain": "Iguala $x^2+y^2-25=(x-6)^2+y^2-13$. Al desarrollar, desaparecen los cuadrados y queda $-25=-12x+23$, de donde $x=4$. Para hallar los cortes, añade la condición de potencia cero. Así, $16+y^2=25$ da los puntos (4,3) y (4,−3)."
            },
            {
              "type": "explain",
              "title": "Cuando los bordes nunca se tocan",
              "widget": ejesDePotencia.sinCortes,
              "body": "Dos circunferencias de radio 1 tienen centros en (0,0) y (8,0). Una compañera dice que su eje radical tiene que pasar por un punto común de los bordes. ¿Qué predicción puedes contrastar aquí?",
              "notebook": {
                "model": "La recta x=4 sigue siendo el eje radical. En (4,0), por ejemplo, las dos potencias valen 16−1=15. Para que (4,y) esté en la primera circunferencia haría falta 16+y²=1, imposible en los reales. Tener potencias iguales y tener ambas potencias nulas son dos condiciones diferentes.",
                "criteria": "Da un punto de igual potencia y comprueba si pertenece a alguno de los bordes."
              }
            }
          ],
          "recap": [
            "Para hallar los cortes, resta las ecuaciones desarrolladas. La diferencia elimina x² e y² y deja la recta que contiene los puntos comunes si existen dos."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "De la clasificación a los puntos de corte",
          "icon": "layers",
          "summary": "De la clasificación a los puntos de corte",
          "steps": [
            {
              "type": "explain",
              "title": "De la clasificación a los puntos de corte",
              "kicker": "Anticipa el primer paso",
              "body": "Las circunferencias x²+y²=25 y (x−6)²+y²=25 se cortan. ¿Dónde?",
              "notebook": {
                "model": "Para radios R y r y distancia d de centros, dos cortes requieren R−r<d<R+r con R≥r. Aquí 0<6<10. Resta las ecuaciones desarrolladas: 12x−36=0. Con x=3 sale y²=16. Los puntos son (3,4) y (3,−4).",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Dos círculos de radios 7 y 3 tienen centros a distancia 4. ¿Cuántos puntos de contacto hay?",
              "answer": 1,
              "hint": "Compara también con la diferencia, no solo con la suma.",
              "explain": "4=7−3. La pequeña toca por dentro y hay un único punto."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Las dos circunferencias de radio 5 tienen centros separados 6. ¿Cuánto mide su cuerda común sin calcular sus dos extremos por separado?",
              "notebook": {
                "model": "El punto medio queda a 3 unidades de cada centro por simetría. Media cuerda mide √(25−9)=4. La cuerda completa mide 8.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "4=7−3. La pequeña toca por dentro y hay un único punto."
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
