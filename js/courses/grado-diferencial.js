import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-diferencial",
  base:"grado-multidimensional",
  "title": "Geometría diferencial: curvatura, superficies y geodésicas",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "curves",
  "level": "Avanzado",
  "tagline": "Longitud y curvatura · Plano tangente y primera forma · Curvaturas principales y geodésicas",
  "description": "Recorre una circunferencia de radio R>0 mediante γ(t)=(R cos t,R sen t). ¿Cómo obtener su longitud y curvatura?",
  "chapters": [
    {
      "title": "Geometría diferencial: curvatura, superficies y geodésicas",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Longitud y curvatura",
          "icon": "layers",
          "summary": "Recorre una circunferencia de radio R>0 mediante γ(t)=(R cos t,R sen t). ¿Cómo obtener su longitud y curvatura?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Longitud y curvatura",
              "body": "Recorre una circunferencia de radio R>0 mediante γ(t)=(R cos t,R sen t). ¿Cómo obtener su longitud y curvatura?",
              "notebook": {
                "model": "La velocidad tiene norma R. Integra de 0 a 2π para obtener 2πR. La tangente unitaria gira un radián cuando recorres R unidades de arco, de modo que la curvatura es 1/R.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Longitud y curvatura",
              "kicker": "Cómo se resuelve",
              "body": "La longitud de arco integra la rapidez. La curvatura es la norma de la derivada de la tangente unitaria respecto de la longitud de arco."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si duplicas el radio, ¿qué ocurre con la curvatura?",
              "choices": [
                {
                  "t": "Se duplica",
                  "why": "Una curva de mayor radio gira más suavemente."
                },
                {
                  "t": "Se reduce a la mitad",
                  "ok": true
                }
              ],
              "explain": "Sustituye R por 2R en 1/R."
            }
          ],
          "recap": [
            "La longitud de arco integra la rapidez. La curvatura es la norma de la derivada de la tangente unitaria respecto de la longitud de arco."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Plano tangente y primera forma",
          "icon": "layers",
          "summary": "En X(u,v)=(u,v,u²+v²), ¿qué plano tangente hay en el origen?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Plano tangente y primera forma",
              "body": "En X(u,v)=(u,v,u²+v²), ¿qué plano tangente hay en el origen?",
              "notebook": {
                "model": "Las derivadas parciales en (0,0) son (1,0,0) y (0,1,0). Sus combinaciones lineales abarcan el plano z=0. Sus productos escalares dan coeficientes 1,0,1 para medir longitudes infinitesimales.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Plano tangente y primera forma",
              "kicker": "Cómo se resuelve",
              "body": "La primera forma fundamental mide longitudes y ángulos de vectores tangentes mediante esos productos escalares. La segunda mide cómo se curva la superficie en la dirección normal."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Cerca del origen, ¿qué longitud infinitesimal al cuadrado corresponde al paso (du,dv) en ese punto?",
              "choices": [
                {
                  "t": "du²+dv²",
                  "ok": true
                },
                {
                  "t": "du²−dv²",
                  "why": "La métrica euclídea inducida da longitudes cuadradas no negativas."
                }
              ],
              "explain": "La base tangente en el origen es ortonormal."
            }
          ],
          "recap": [
            "La primera forma fundamental mide longitudes y ángulos de vectores tangentes mediante esos productos escalares. La segunda mide cómo se curva la superficie en la dirección normal."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Curvaturas principales y geodésicas",
          "icon": "layers",
          "summary": "Enrolla una hoja plana sobre un cilindro de radio R sin estirarla. ¿Cómo puede parecer curvada y tener curvatura de Gauss cero?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Curvaturas principales y geodésicas",
              "body": "Enrolla una hoja plana sobre un cilindro de radio R sin estirarla. ¿Cómo puede parecer curvada y tener curvatura de Gauss cero?",
              "notebook": {
                "model": "En la dirección del eje las generatrices son rectas y la curvatura normal es cero. En la dirección circular su magnitud es 1/R. El producto de ambas curvaturas principales es cero.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Curvaturas principales y geodésicas",
              "kicker": "Cómo se resuelve",
              "body": "Una geodésica tiene aceleración tangencial nula si se parametriza por arco. Localmente, desarrollar el cilindro en el plano lleva sus geodésicas a rectas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué corresponde a una línea recta oblicua en la hoja al enrollarla uniformemente sobre el cilindro?",
              "choices": [
                {
                  "t": "Siempre una circunferencia",
                  "why": "Solo una dirección particular se cierra sin avanzar sobre el eje."
                },
                {
                  "t": "Una hélice geodésica",
                  "ok": true
                }
              ],
              "explain": "La recta avanza a la vez alrededor del cilindro y en la dirección axial, conservando la geometría local."
            }
          ],
          "recap": [
            "Una geodésica tiene aceleración tangencial nula si se parametriza por arco. Localmente, desarrollar el cilindro en el plano lleva sus geodésicas a rectas."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Torsión de una hélice",
          "icon": "layers",
          "summary": "Torsión de una hélice",
          "steps": [
            {
              "type": "explain",
              "title": "Para γ(t)=(cos t,sen t,t), calcula la torsión en t=0.",
              "body": "Allí γ′=(0,1,1), γ″=(−1,0,0) y γ‴=(0,−1,0). El producto vectorial γ′×γ″ es (0,−1,1). Su producto escalar con γ‴ vale 1 y su norma al cuadrado es 2. La torsión es 1/2.",
              "after": "Para una curva regular suficientemente derivable con γ′×γ″ no nulo, la torsión es (γ′×γ″)·γ‴ dividido por la norma al cuadrado de γ′×γ″."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Para un arco de circunferencia en el plano xy, ¿qué torsión se obtiene?",
              "choices": [
                {
                  "t": "Cero",
                  "ok": true
                },
                {
                  "t": "El inverso del radio",
                  "why": "El inverso del radio es la curvatura."
                }
              ],
              "explain": "Las tres derivadas de la parametrización plana viven en el plano. El producto vectorial de las dos primeras es normal al plano y su producto escalar con la tercera es cero."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "¿Puedes usar esa misma fórmula sin condiciones en una recta parametrizada a velocidad constante?",
              "choices": [
                {
                  "t": "No, el denominador se anula",
                  "ok": true
                },
                {
                  "t": "Sí, siempre da un cociente 0/1",
                  "why": "La segunda derivada es cero y también lo es el producto vectorial."
                }
              ],
              "explain": "La fórmula de Frenet usada no está definida cuando se pierde la dirección normal principal."
            }
          ],
          "recap": [
            "Para una curva regular suficientemente derivable con γ′×γ″ no nulo, la torsión es (γ′×γ″)·γ‴ dividido por la norma al cuadrado de γ′×γ″."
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
