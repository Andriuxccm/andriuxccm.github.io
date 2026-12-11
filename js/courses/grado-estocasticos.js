import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-estocasticos",
  "title": "Procesos de Poisson, colas, martingalas y difusión",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "randomwalks",
  "level": "Avanzado",
  "tagline": "Contar llegadas o medir espera · De una cola vacía al equilibrio · Martingalas e información",
  "description": "Un proceso de Poisson homogéneo tiene tasa 3 por hora. ¿Qué probabilidad hay de esperar más de 20 minutos hasta la primera llegada?",
  "chapters": [
    {
      "title": "Procesos de Poisson, colas, martingalas y difusión",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Contar llegadas o medir espera",
          "icon": "layers",
          "summary": "Un proceso de Poisson homogéneo tiene tasa 3 por hora. ¿Qué probabilidad hay de esperar más de 20 minutos hasta la primera llegada?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Contar llegadas o medir espera",
              "body": "Un proceso de Poisson homogéneo tiene tasa 3 por hora. ¿Qué probabilidad hay de esperar más de 20 minutos hasta la primera llegada?",
              "notebook": {
                "model": "20 minutos son 1/3 de hora. Esperar más equivale a cero llegadas en ese intervalo. Su media es 3·(1/3)=1. La probabilidad es e elevado a −1.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Contar llegadas o medir espera",
              "kicker": "Cómo se resuelve",
              "body": "Un proceso de Poisson tiene incrementos independientes con recuento Poisson de media tasa por duración. Los tiempos entre llegadas son exponenciales."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué media tiene el número de llegadas en 40 minutos con la misma tasa?",
              "choices": [
                {
                  "t": "120",
                  "why": "Primero expresa el tiempo en horas."
                },
                {
                  "t": "2",
                  "ok": true
                }
              ],
              "explain": "3·(2/3)=2."
            }
          ],
          "recap": [
            "Un proceso de Poisson tiene incrementos independientes con recuento Poisson de media tasa por duración. Los tiempos entre llegadas son exponenciales."
          ]
        },
        {
          "id": "unidad-2",
          "title": "De una cola vacía al equilibrio",
          "icon": "layers",
          "summary": "En una cola M/M/1 las llegadas tienen tasa λ y el único servidor atiende con tasa μ. Si λ=2 y μ=3, ¿qué fracción de tiempo permanece vacío a largo plazo?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "De una cola vacía al equilibrio",
              "body": "En una cola M/M/1 las llegadas tienen tasa λ y el único servidor atiende con tasa μ. Si λ=2 y μ=3, ¿qué fracción de tiempo permanece vacío a largo plazo?",
              "notebook": {
                "model": "La razón de ocupación es ρ=λ/μ=2/3. Las probabilidades estacionarias son proporcionales a ρ elevado al número de clientes. Normalizar la serie geométrica da P(0)=1−ρ=1/3.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "De una cola vacía al equilibrio",
              "kicker": "Cómo se resuelve",
              "body": "El modelo M/M/1 estándar supone llegadas Poisson, tiempos de servicio exponenciales independientes y un servidor. La distribución estacionaria requiere λ<μ."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Puedes aplicar P(0)=1−ρ con λ=5 y μ=4?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, da −1/4",
                  "why": "Una probabilidad negativa señala que fallan las hipótesis de equilibrio."
                }
              ],
              "explain": "La razón supera uno y la serie geométrica estacionaria no se puede normalizar."
            }
          ],
          "recap": [
            "El modelo M/M/1 estándar supone llegadas Poisson, tiempos de servicio exponenciales independientes y un servidor. La distribución estacionaria requiere λ<μ."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Martingalas e información",
          "icon": "layers",
          "summary": "En un paseo aleatorio con pasos independientes ±1 equiprobables, ¿qué esperas para la posición siguiente si conoces todo el pasado?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Martingalas e información",
              "body": "En un paseo aleatorio con pasos independientes ±1 equiprobables, ¿qué esperas para la posición siguiente si conoces todo el pasado?",
              "notebook": {
                "model": "Es posición actual más el siguiente paso. Condicionado al pasado, el paso tiene media cero, así que la esperanza condicional es la posición actual.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Martingalas e información",
              "kicker": "Cómo se resuelve",
              "body": "Una martingala es un proceso integrable adaptado cuya esperanza condicional futura a un paso coincide con el presente. El movimiento browniano estándar tiene además trayectorias continuas e incrementos normales de varianza igual al tiempo transcurrido."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para un movimiento browniano estándar, ¿qué varianza tiene B(5)−B(2)?",
              "choices": [
                {
                  "t": "7",
                  "why": "Son valores del mismo proceso; el incremento depende de la duración."
                },
                {
                  "t": "3",
                  "ok": true
                }
              ],
              "explain": "El intervalo dura 5−2=3."
            }
          ],
          "recap": [
            "Una martingala es un proceso integrable adaptado cuya esperanza condicional futura a un paso coincide con el presente. El movimiento browniano estándar tiene además trayectorias continuas e incrementos normales de varianza igual al tiempo transcurrido."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Comprobar una martingala con un proceso compensado",
          "icon": "layers",
          "summary": "Comprobar una martingala con un proceso compensado",
          "steps": [
            {
              "type": "explain",
              "title": "Sea Sₙ un paseo que parte de 0 y suma un paso independiente ±1 equiprobable. ¿Cuál es la esperanza condicional de Sₙ₊₁² dado el pasado?",
              "body": "Escribe Sₙ₊₁=Sₙ+Z. Al cuadrar aparecen Sₙ²+2SₙZ+Z². Condicionado al pasado, Sₙ está fijado, E[Z]=0 y Z²=1. Sale Sₙ²+1.",
              "after": "Una martingala adaptada e integrable satisface que la esperanza condicional del siguiente valor coincide con el presente. El pasado se representa mediante una filtración."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "¿Cuál de estos dos procesos es martingala bajo estas hipótesis?",
              "choices": [
                {
                  "t": "Sₙ²−n",
                  "ok": true
                },
                {
                  "t": "Sₙ²+n",
                  "why": "El cuadrado gana en promedio una unidad por paso; hay que restarla."
                }
              ],
              "explain": "A un paso, la esperanza condicional de Sₙ₊₁²−(n+1) es Sₙ²+1−n−1=Sₙ²−n."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Si los pasos tienen probabilidad 3/4 de ser +1, ¿sirve la misma cancelación del término cruzado?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí, porque Z² aún vale 1",
                  "why": "La media de Z ya no es cero."
                }
              ],
              "explain": "Ahora E[Z]=1/2 y queda un término adicional Sₙ en la esperanza condicional del cuadrado."
            }
          ],
          "recap": [
            "Una martingala adaptada e integrable satisface que la esperanza condicional del siguiente valor coincide con el presente. El pasado se representa mediante una filtración."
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
