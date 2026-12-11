import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "topologia-diferencial",
  "title": "Topología diferencial: valores regulares y nivel",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "topology",
  "level": "Avanzado",
  "tagline": "Un nivel regular · Cambiar de carta · Puntos y valores críticos",
  "description": "Para f(x,y)=x²+y², ¿es regular el valor 1?",
  "chapters": [
    {
      "title": "Topología diferencial: valores regulares y nivel",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Un nivel regular",
          "icon": "layers",
          "summary": "Para f(x,y)=x²+y², ¿es regular el valor 1?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Un nivel regular",
              "body": "Para f(x,y)=x²+y², ¿es regular el valor 1?",
              "notebook": {
                "model": "Calcula el gradiente (2x,2y). En el nivel 1 nunca es cero. El diferencial tiene rango uno y el nivel es una curva suave.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Un nivel regular",
              "kicker": "Cómo se resuelve",
              "body": "Un valor es regular si el diferencial es sobreyectivo en cada punto de su preimagen."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Es regular el valor 0 para f?",
              "choices": [
                {
                  "t": "Sí, porque su nivel tiene un solo punto",
                  "why": "Cuenta el rango del diferencial, no los puntos."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "El único punto es el origen, donde el gradiente se anula."
            }
          ],
          "recap": [
            "Un valor es regular si el diferencial es sobreyectivo en cada punto de su preimagen."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Cambiar de carta",
          "icon": "layers",
          "summary": "En la circunferencia unidad, ¿puedes despejar y como función suave de x cerca de (0,1)?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cambiar de carta",
              "body": "En la circunferencia unidad, ¿puedes despejar y como función suave de x cerca de (0,1)?",
              "notebook": {
                "model": "La derivada de x²+y²−1 respecto de y vale 2 en ese punto. En la semicircunferencia superior puedes escribir y=√(1−x²).",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cambiar de carta",
              "kicker": "Cómo se resuelve",
              "body": "Una carta asigna coordenadas locales. Diferentes cartas pueden ser necesarias en una misma variedad."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Cerca de (1,0), ¿qué coordenada conviene despejar?",
              "choices": [
                {
                  "t": "x en función de y",
                  "ok": true
                },
                {
                  "t": "y en función de x para toda la vecindad",
                  "why": "Hay dos puntos cercanos con la misma x y valores opuestos de y."
                }
              ],
              "explain": "La derivada respecto de x es 2, así que x=√(1−y²) describe ese arco."
            }
          ],
          "recap": [
            "Una carta asigna coordenadas locales. Diferentes cartas pueden ser necesarias en una misma variedad."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Puntos y valores críticos",
          "icon": "layers",
          "summary": "En la esfera unidad de R³ observa la función altura h(x,y,z)=z. ¿Dónde se anula su diferencial sobre la superficie?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Puntos y valores críticos",
              "body": "En la esfera unidad de R³ observa la función altura h(x,y,z)=z. ¿Dónde se anula su diferencial sobre la superficie?",
              "notebook": {
                "model": "En los polos todos los vectores tangentes son horizontales y la variación de altura es cero. En los demás puntos hay una dirección tangente en la que la altura cambia.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Puntos y valores críticos",
              "kicker": "Cómo se resuelve",
              "body": "Un punto crítico pertenece al dominio. Un valor crítico es la imagen de algún punto crítico. La dirección que se prueba debe ser tangente al dominio."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué clase de nivel de h es el ecuador h=0?",
              "choices": [
                {
                  "t": "Nivel crítico porque es horizontal",
                  "why": "El diferencial se prueba en todas las direcciones tangentes a la esfera, no solo en las tangentes al ecuador."
                },
                {
                  "t": "Nivel regular",
                  "ok": true
                }
              ],
              "explain": "En cada punto del ecuador puedes moverte sobre la esfera hacia el norte cambiando la altura."
            }
          ],
          "recap": [
            "Un punto crítico pertenece al dominio. Un valor crítico es la imagen de algún punto crítico. La dirección que se prueba debe ser tangente al dominio."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Un mismo nivel con rangos distintos",
          "icon": "layers",
          "summary": "Un mismo nivel con rangos distintos",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "Para F(x,y)=xy estudia los puntos del nivel cero antes de dibujarlo. ¿Qué forma tiene?",
              "notebook": {
                "model": "Un producto se anula si una coordenada es cero. El nivel es la unión de los ejes. El gradiente es (y,x). En (0,2) vale (2,0), mientras que en (0,0) se anula.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "¿Es cero un valor regular de F?",
              "choices": [
                {
                  "t": "No, basta el fallo en el origen",
                  "ok": true
                },
                {
                  "t": "Sí, porque hay puntos regulares en el nivel",
                  "why": "La definición exige sobreyectividad en cada punto de la fibra."
                }
              ],
              "explain": "En el origen, el diferencial es la aplicación nula de R² a R."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "Considera G(x,y)=x². El nivel cero es una recta suave. ¿Demuestra eso que cero es un valor regular de G?",
              "notebook": {
                "model": "En la recta x=0 el gradiente (2x,0) vale cero en todos sus puntos. El nivel resulta suave como conjunto por otra descripción, x=0. El criterio de valor regular es suficiente para obtener un nivel suave, pero el aspecto del nivel no prueba que ese valor sea regular.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "En el origen, el diferencial es la aplicación nula de R² a R."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
