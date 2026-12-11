import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "optimos-regiones",
  "title": "Programación lineal: óptimos múltiples y problemas inviables",
  "stage": "Bachillerato de Ciencias Sociales",
  "standalone": true,
  "subject": "math",
  "cover": "optimization",
  "level": "Intermedio",
  "tagline": "Óptimos en toda una arista · Inviable o sin cota · Elegir entre solución fraccionaria y entera",
  "description": "Puedes fabricar x e y unidades continuas con x≥0, y≥0 y x+y≤6. Ganas 2x+2y. ¿Dónde maximizas el beneficio?",
  "chapters": [
    {
      "title": "Programación lineal: óptimos múltiples y problemas inviables",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Óptimos en toda una arista",
          "icon": "layers",
          "summary": "Puedes fabricar x e y unidades continuas con x≥0, y≥0 y x+y≤6. Ganas 2x+2y. ¿Dónde maximizas el beneficio?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Óptimos en toda una arista",
              "body": "Puedes fabricar x e y unidades continuas con x≥0, y≥0 y x+y≤6. Ganas 2x+2y. ¿Dónde maximizas el beneficio?",
              "notebook": {
                "model": "La función es 2(x+y). Cualquier punto con x+y=6 alcanza 12. Por ejemplo (0,6),(3,3),(6,0). Todos los demás puntos dan menos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Óptimos en toda una arista",
              "kicker": "Cómo se resuelve",
              "body": "Una función objetivo lineal puede maximizarse en toda una arista cuando sus rectas de nivel son paralelas a esa arista."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si el beneficio pasa a 3x+2y, ¿dónde se alcanza el máximo?",
              "choices": [
                {
                  "t": "En toda la arista x+y=6",
                  "why": "Con el mismo total, sustituir y por x aumenta el beneficio."
                },
                {
                  "t": "En (6,0)",
                  "ok": true
                }
              ],
              "explain": "Sobre la arista y=6−x, el beneficio vale 12+x."
            }
          ],
          "recap": [
            "Una función objetivo lineal puede maximizarse en toda una arista cuando sus rectas de nivel son paralelas a esa arista."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Inviable o sin cota",
          "icon": "layers",
          "summary": "Un pedido exige x+y≥10 y tu capacidad solo admite x+y≤8. ¿Existe una combinación posible?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Inviable o sin cota",
              "body": "Un pedido exige x+y≥10 y tu capacidad solo admite x+y≤8. ¿Existe una combinación posible?",
              "notebook": {
                "model": "Compara las dos condiciones. Ningún número real puede ser a la vez al menos 10 y como máximo 8. La región factible está vacía.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Inviable o sin cota",
              "kicker": "Cómo se resuelve",
              "body": "Un problema inviable no tiene puntos factibles. Un objetivo sin cota puede crecer indefinidamente en puntos factibles."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Maximizar x+y con x≥0 e y≥0 sin más restricciones es…",
              "choices": [
                {
                  "t": "Factible y sin máximo finito",
                  "ok": true
                },
                {
                  "t": "Inviable",
                  "why": "El origen ya cumple las dos restricciones."
                }
              ],
              "explain": "(t,0) es factible para todo t≥0 y el objetivo alcanza cualquier t."
            }
          ],
          "recap": [
            "Un problema inviable no tiene puntos factibles. Un objetivo sin cota puede crecer indefinidamente en puntos factibles."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Elegir entre solución fraccionaria y entera",
          "icon": "layers",
          "summary": "Una tanda x usa 2 kg y ganas 5 € por tanda. Hay 5 kg. ¿Cuál es el óptimo si solo puedes fabricar tandas completas?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Elegir entre solución fraccionaria y entera",
              "body": "Una tanda x usa 2 kg y ganas 5 € por tanda. Hay 5 kg. ¿Cuál es el óptimo si solo puedes fabricar tandas completas?",
              "notebook": {
                "model": "La relajación continua permite x=2,5 y 12,5 €. La restricción entera exige x≤2: prepara dos y ganas 10 €. Queda 1 kg sin usar.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Elegir entre solución fraccionaria y entera",
              "kicker": "Cómo se resuelve",
              "body": "Una variable entera solo toma valores enteros. En varias dimensiones, redondear cada coordenada por separado puede incumplir restricciones."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si x e y son enteros no negativos y x+y≤3, ¿es válido redondear (1,5;1,5) a (2,2)?",
              "choices": [
                {
                  "t": "Sí, cada coordenada queda cerca",
                  "why": "Debes volver a comprobar la restricción conjunta."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "2+2 supera la capacidad 3."
            }
          ],
          "recap": [
            "Una variable entera solo toma valores enteros. En varias dimensiones, redondear cada coordenada por separado puede incumplir restricciones."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Certificar un óptimo sin confundir la frontera",
          "icon": "layers",
          "summary": "Certificar un óptimo sin confundir la frontera",
          "steps": [
            {
              "type": "explain",
              "title": "Certificar un óptimo sin confundir la frontera",
              "kicker": "Anticipa el primer paso",
              "body": "Un taller elige cantidades reales x,y≥0 con x+y≤5 y 2x+y≤8. Gana 3x+2y. ¿Dónde maximiza?",
              "notebook": {
                "model": "Enumera vértices factibles: (0,0),(4,0),(3,2),(0,5). El cruce sale restando las dos fronteras. Los beneficios respectivos son 0,12,13,10. El máximo es 13 en (3,2).",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Con las mismas restricciones y objetivo 2x+y, ¿cuál es el beneficio máximo?",
              "answer": 8,
              "hint": "Observa que el objetivo coincide con un miembro de una restricción.",
              "explain": "2x+y≤8 da una cota alcanzable, por ejemplo en (4,0) y (3,2)."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "¿Es única la elección que logra ese segundo máximo? Describe todas las cantidades posibles.",
              "notebook": {
                "model": "No. Sobre y=8−2x impones y≥0 y x+y≤5. Resulta 3≤x≤4. Todo ese segmento es óptimo en el modelo continuo.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "2x+y≤8 da una cota alcanzable, por ejemplo en (4,0) y (3,2)."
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
