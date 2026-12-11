import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-laurent",
  "title": "Cauchy, Laurent y aplicaciones conformes",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "complex",
  "level": "Avanzado",
  "tagline": "Fórmula integral de Cauchy · Serie de Laurent y región · Conformidad local",
  "description": "Si f(z)=z²+1, calcula la integral de f(z)/(z−1) sobre la circunferencia de radio 2 centrada en 0 con orientación positiva.",
  "chapters": [
    {
      "title": "Cauchy, Laurent y aplicaciones conformes",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Fórmula integral de Cauchy",
          "icon": "layers",
          "summary": "Si f(z)=z²+1, calcula la integral de f(z)/(z−1) sobre la circunferencia de radio 2 centrada en 0 con orientación positiva.",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Fórmula integral de Cauchy",
              "body": "Si f(z)=z²+1, calcula la integral de f(z)/(z−1) sobre la circunferencia de radio 2 centrada en 0 con orientación positiva.",
              "notebook": {
                "model": "La función f es holomorfa dentro y sobre el contorno, y el punto 1 queda dentro. La fórmula da 2πi por f(1). Como f(1)=2, resulta 4πi.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Fórmula integral de Cauchy",
              "kicker": "Cómo se resuelve",
              "body": "La fórmula integral reconstruye el valor de una función holomorfa a partir de sus valores en un contorno adecuado. La posición del punto respecto al contorno importa."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si cambias el centro del denominador de 1 a 3 en esa integral, ¿qué valor resulta?",
              "answer": 0.0,
              "explain": "El integrando ahora es holomorfo sobre el disco entero; su integral cerrada es cero."
            }
          ],
          "recap": [
            "La fórmula integral reconstruye el valor de una función holomorfa a partir de sus valores en un contorno adecuado. La posición del punto respecto al contorno importa."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Serie de Laurent y región",
          "icon": "layers",
          "summary": "Desarrolla 1/(z−1) alrededor de 0 cuando abs(z)<1.",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Serie de Laurent y región",
              "body": "Desarrolla 1/(z−1) alrededor de 0 cuando abs(z)<1.",
              "notebook": {
                "model": "Escribe −1/(1−z). Usa la serie geométrica: −(1+z+z²+…). En cambio para abs(z)>1 saca 1/z y desarrolla en potencias de 1/z. La región cambia el desarrollo.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Serie de Laurent y región",
              "kicker": "Cómo se resuelve",
              "body": "Una serie de Laurent puede contener exponentes negativos y converge en una corona. El centro por sí solo no fija la corona."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En la región abs(z)>1, ¿cuál es el primer término del desarrollo de 1/(z−1)?",
              "choices": [
                {
                  "t": "1/z",
                  "ok": true
                },
                {
                  "t": "−1",
                  "why": "−1 corresponde al desarrollo interior."
                }
              ],
              "explain": "Escribe (1/z)/(1−1/z) y desarrolla como serie geométrica."
            }
          ],
          "recap": [
            "Una serie de Laurent puede contener exponentes negativos y converge en una corona. El centro por sí solo no fija la corona."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Conformidad local",
          "icon": "layers",
          "summary": "La aplicación z↦z² manda rectas que pasan por cero a rayos con el doble de ángulo. ¿Es conforme en el origen?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Conformidad local",
              "body": "La aplicación z↦z² manda rectas que pasan por cero a rayos con el doble de ángulo. ¿Es conforme en el origen?",
              "notebook": {
                "model": "Su derivada vale 2z. En un punto no nulo el primer orden es multiplicar por un número complejo no nulo, una rotación seguida de dilatación. En 0 la derivada se anula y se duplican ángulos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Conformidad local",
              "kicker": "Cómo se resuelve",
              "body": "Una función holomorfa con derivada no nula conserva localmente ángulos orientados. La condición local no impone inyectividad global."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Es z↦eᶻ conforme localmente pero no inyectiva en todo el plano?",
              "choices": [
                {
                  "t": "No, una función conforme local debe ser inyectiva globalmente",
                  "why": "Compara z y z+2πi."
                },
                {
                  "t": "Sí",
                  "ok": true
                }
              ],
              "explain": "La derivada eᶻ nunca vale cero, pero la periodicidad da entradas distintas con la misma salida."
            }
          ],
          "recap": [
            "Una función holomorfa con derivada no nula conserva localmente ángulos orientados. La condición local no impone inyectividad global."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Clasificar singularidades usando el desarrollo",
          "icon": "layers",
          "summary": "Clasificar singularidades usando el desarrollo",
          "steps": [
            {
              "type": "explain",
              "title": "Alrededor de 0, eᶻ=1+z+z²/2+… ¿Qué singularidad tiene (eᶻ−1)/z?",
              "body": "Resta el término constante y divide por z. Queda 1+z/2+… sin potencias negativas. Extiende la función dando el valor 1 en 0. La singularidad es removible.",
              "after": "Un número finito positivo de potencias negativas en la parte principal indica un polo. Infinitas potencias negativas indican una singularidad esencial aislada."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "¿Qué tipo tiene e^(1/z) en 0?",
              "choices": [
                {
                  "t": "Esencial",
                  "ok": true
                },
                {
                  "t": "Polo de orden uno",
                  "why": "El exponente contiene 1/z, pero la expansión completa contiene potencias negativas de todo orden."
                }
              ],
              "explain": "El desarrollo 1+1/z+1/(2z²)+… contiene infinitos términos de exponente negativo."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "¿Puedes concluir que una singularidad es removible porque su residuo vale cero?",
              "choices": [
                {
                  "t": "No: 1/z² es un contraejemplo",
                  "ok": true
                },
                {
                  "t": "Sí: residuo cero elimina toda la parte principal",
                  "why": "Solo controla el coeficiente de 1/z."
                }
              ],
              "explain": "1/z² tiene residuo cero y un polo de orden dos."
            }
          ],
          "recap": [
            "Un número finito positivo de potencias negativas en la parte principal indica un polo. Infinitas potencias negativas indican una singularidad esencial aislada."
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
