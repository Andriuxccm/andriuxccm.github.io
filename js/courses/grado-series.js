import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-series",
  "title": "Series absolutas, condicionales y de potencias",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "series",
  "level": "Avanzado",
  "tagline": "Convergencia absoluta y condicional · Radio y extremos",
  "description": "¿Cómo se comporta 1−1/2+1/3−1/4+…?",
  "chapters": [
    {
      "title": "Series absolutas, condicionales y de potencias",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Convergencia absoluta y condicional",
          "icon": "layers",
          "summary": "¿Cómo se comporta 1−1/2+1/3−1/4+…?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Convergencia absoluta y condicional",
              "body": "¿Cómo se comporta 1−1/2+1/3−1/4+…?",
              "notebook": {
                "model": "Las magnitudes decrecen a cero y los signos alternan. El criterio de Leibniz da convergencia. La suma de magnitudes es la serie armónica, que diverge; por ello la convergencia es condicional.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Convergencia absoluta y condicional",
              "kicker": "Cómo se resuelve",
              "body": "Una serie converge absolutamente si converge la serie de valores absolutos. Para una alternada de términos decrecientes a cero, el primer término omitido acota el error."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "¿Qué cota superior da el criterio de Leibniz para el error al detener la serie tras 100 términos? Puedes introducir una fracción.",
              "answer": 0.009900990099009901,
              "explain": "Sustituye el índice del primer término que falta.",
              "wrong": [
                {
                  "v": 0.0001,
                  "why": "La estimación de Leibniz procede del siguiente término."
                }
              ]
            }
          ],
          "recap": [
            "Una serie converge absolutamente si converge la serie de valores absolutos. Para una alternada de términos decrecientes a cero, el primer término omitido acota el error."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Radio y extremos",
          "icon": "layers",
          "summary": "Determina dónde converge la serie de xⁿ/n para n≥1.",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Radio y extremos",
              "body": "Determina dónde converge la serie de xⁿ/n para n≥1.",
              "notebook": {
                "model": "El criterio del cociente da convergencia absoluta para abs(x)<1 y divergencia para abs(x)>1. En x=1 sale la armónica divergente y en x=−1 una armónica alternada convergente.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Radio y extremos",
              "kicker": "Cómo se resuelve",
              "body": "El radio de convergencia delimita un intervalo abierto. Cada extremo requiere un estudio independiente."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "La serie de xⁿ/n² en x=1, ¿converge?",
              "choices": [
                {
                  "t": "Sí, absolutamente",
                  "ok": true
                },
                {
                  "t": "No, por estar en el borde",
                  "why": "El radio no decide el comportamiento de sus extremos."
                }
              ],
              "explain": "La serie de 1/n² converge por ser una serie p con p>1."
            }
          ],
          "recap": [
            "El radio de convergencia delimita un intervalo abierto. Cada extremo requiere un estudio independiente."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Elegir cuántos términos bastan",
          "icon": "layers",
          "summary": "Elegir cuántos términos bastan",
          "steps": [
            {
              "type": "explain",
              "title": "La serie alternada tiene magnitudes 1/n². ¿Cuántos términos bastan para garantizar un error máximo de 0,01 con Leibniz?",
              "body": "Comprueba que las magnitudes son decrecientes y tienden a cero. Si sumas N términos, el primer omitido es 1/(N+1)². Impón 1/(N+1)²≤0,01. El menor N certificado por esa cota es 9.",
              "after": "Una cota certifica una tolerancia. El error concreto puede ser menor que la cota, y otro método puede permitir menos términos."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "Para una tolerancia estrictamente menor que 0,01, ¿cuál es el menor N que da una cota estrictamente menor que 0,01?",
              "choices": [
                {
                  "t": "10",
                  "ok": true
                },
                {
                  "t": "9",
                  "why": "Con nueve términos la cota es exactamente 0,01."
                }
              ],
              "explain": "Diez términos dejan primero omitido 1/11²=1/121, por debajo de 0,01. Con nueve la cota todavía es 0,01."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "¿Puedes aplicar la misma regla del primer omitido directamente a la serie positiva de 1/n²?",
              "choices": [
                {
                  "t": "No: falta la alternancia",
                  "ok": true
                },
                {
                  "t": "Sí, porque también converge",
                  "why": "La convergencia no proporciona ese control particular del resto."
                }
              ],
              "explain": "Para la positiva puedes estimar la cola comparándola con una integral; la primera cantidad omitida no acota por arriba la suma de toda la cola."
            }
          ],
          "recap": [
            "Una cota certifica una tolerancia. El error concreto puede ser menor que la cota, y otro método puede permitir menos términos."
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
