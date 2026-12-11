import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-edp-debiles",
  "title": "Clasificación de EDP y formulación débil",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "diffeq",
  "level": "Avanzado",
  "tagline": "Clasificar la parte principal · De Poisson a la forma débil",
  "description": "En dos variables, ¿cómo distingues uₓₓ+uᵧᵧ=0 de uₓₓ−uᵧᵧ=0?",
  "chapters": [
    {
      "title": "Clasificación de EDP y formulación débil",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Clasificar la parte principal",
          "icon": "layers",
          "summary": "En dos variables, ¿cómo distingues uₓₓ+uᵧᵧ=0 de uₓₓ−uᵧᵧ=0?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Clasificar la parte principal",
              "body": "En dos variables, ¿cómo distingues uₓₓ+uᵧᵧ=0 de uₓₓ−uᵧᵧ=0?",
              "notebook": {
                "model": "Escribe A uₓₓ+2B uₓᵧ+C uᵧᵧ. En ambas B=0. En la primera B²−AC=−1 y es elíptica. En la segunda es 1 y es hiperbólica.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Clasificar la parte principal",
              "kicker": "Cómo se resuelve",
              "body": "El signo de B²−AC clasifica localmente la parte principal no nula: negativo elíptica, cero parabólica y positivo hiperbólica."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué tipo tiene uₓₓ+2uₓᵧ+uᵧᵧ=0?",
              "choices": [
                {
                  "t": "Hiperbólica",
                  "why": "El coeficiente central es 2B, por lo que B=1."
                },
                {
                  "t": "Parabólica",
                  "ok": true
                }
              ],
              "explain": "B²−AC=1−1=0."
            }
          ],
          "recap": [
            "El signo de B²−AC clasifica localmente la parte principal no nula: negativo elíptica, cero parabólica y positivo hiperbólica."
          ]
        },
        {
          "id": "unidad-2",
          "title": "De Poisson a la forma débil",
          "icon": "layers",
          "summary": "Para −u″=f en (0,1), con u=0 en los extremos, ¿por qué multiplicar por una función de prueba v que también se anula en los extremos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "De Poisson a la forma débil",
              "body": "Para −u″=f en (0,1), con u=0 en los extremos, ¿por qué multiplicar por una función de prueba v que también se anula en los extremos?",
              "notebook": {
                "model": "Integra −u″v y aplica integración por partes. El término de borde se anula y queda integral de u′v′ igual a integral de fv. La nueva identidad solo requiere una derivada débil de u.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "De Poisson a la forma débil",
              "kicker": "Cómo se resuelve",
              "body": "Una solución débil satisface una identidad integrada para todas las funciones de prueba admisibles. Así se reduce la regularidad exigida."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Basta verificar la identidad para una única v elegida a conveniencia?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí",
                  "why": "Una sola integral puede anular errores por cancelación."
                }
              ],
              "explain": "La cuantificación sobre todas las pruebas es lo que caracteriza la ecuación débil."
            }
          ],
          "recap": [
            "Una solución débil satisface una identidad integrada para todas las funciones de prueba admisibles. Así se reduce la regularidad exigida."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Comprobar una identidad débil con pruebas concretas",
          "icon": "layers",
          "summary": "Comprobar una identidad débil con pruebas concretas",
          "steps": [
            {
              "type": "explain",
              "title": "Para −u″=2 en (0,1) y u(0)=u(1)=0, usa u=x(1−x) como candidato. ¿Cumple el problema fuerte?",
              "body": "Deriva: u′=1−2x y u″=−2. Los valores extremos son cero. Para una prueba suave v con extremos cero, integra por partes y obtén ∫u′v′=∫2v, ambas integrales en (0,1).",
              "after": "La formulación débil exige que u cumpla la condición de borde y la identidad para toda prueba admisible. En el modelo energético se toman u y v en H¹₀(0,1)."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Con v=x(1−x), ¿cuánto vale ∫2v entre 0 y 1?",
              "choices": [
                {
                  "t": "1/3",
                  "ok": true
                },
                {
                  "t": "2/3",
                  "why": "Integra 2x−2x² entre los dos extremos."
                }
              ],
              "explain": "Calcula [x²−2x³/3] entre 0 y 1: 1−2/3=1/3."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Si solo se permite la prueba idénticamente nula, ¿distingue la identidad al candidato correcto?",
              "choices": [
                {
                  "t": "No, ambos miembros valen cero para todo candidato",
                  "ok": true
                },
                {
                  "t": "Sí, prueba al menos un caso válido",
                  "why": "Una prueba vacía de información no caracteriza la ecuación."
                }
              ],
              "explain": "La cuantificación sobre todas las pruebas permite detectar errores que se cancelan en una elección aislada."
            }
          ],
          "recap": [
            "La formulación débil exige que u cumpla la condición de borde y la identidad para toda prueba admisible. En el modelo energético se toman u y v en H¹₀(0,1)."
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
