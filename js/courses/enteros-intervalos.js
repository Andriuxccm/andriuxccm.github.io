import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "enteros-intervalos",
  "title": "Números reales, recta e intervalos",
  "stage": "ESO",
  "standalone": true,
  "subject": "math",
  "cover": "numbers",
  "level": "Básico",
  "tagline": "Opuestos y distancias · Unir e intersectar · Fracciones generatrices",
  "description": "Un ascensor está en −3 y sube hasta 2. ¿Cuántas plantas recorre?",
  "chapters": [
    {
      "title": "Números reales, recta e intervalos",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Opuestos y distancias",
          "icon": "layers",
          "summary": "Un ascensor está en −3 y sube hasta 2. ¿Cuántas plantas recorre?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Opuestos y distancias",
              "body": "Un ascensor está en −3 y sube hasta 2. ¿Cuántas plantas recorre?",
              "notebook": {
                "model": "Avanza tres plantas hasta cero y otras dos hasta 2. Recorre cinco. El desplazamiento es 2−(−3)=5.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Opuestos y distancias",
              "kicker": "Cómo se resuelve",
              "body": "El opuesto cambia el signo. El valor absoluto mide la distancia al cero. La distancia entre dos puntos es el valor absoluto de su diferencia."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué números están a distancia 3 del número −1?",
              "choices": [
                {
                  "t": "−3 y 3",
                  "why": "Esas posiciones se miden desde el cero."
                },
                {
                  "t": "−4 y 2",
                  "ok": true
                }
              ],
              "explain": "Retrocede tres unidades desde −1 o avanza tres."
            }
          ],
          "recap": [
            "El opuesto cambia el signo. El valor absoluto mide la distancia al cero. La distancia entre dos puntos es el valor absoluto de su diferencia."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Unir e intersectar",
          "icon": "layers",
          "summary": "Una máquina admite temperaturas desde 0 incluido hasta 8 excluido. Una pieza exige más de 5 y como máximo 10. ¿Cuándo cumplen ambas condiciones?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Unir e intersectar",
              "body": "Una máquina admite temperaturas desde 0 incluido hasta 8 excluido. Una pieza exige más de 5 y como máximo 10. ¿Cuándo cumplen ambas condiciones?",
              "notebook": {
                "model": "Dibuja [0,8) y (5,10]. Conserva la parte común: (5,8). Ni 5 ni 8 valen.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Unir e intersectar",
              "kicker": "Cómo se resuelve",
              "body": "La intersección exige ambas condiciones. La unión acepta al menos una. El corchete incluye el extremo y el paréntesis lo excluye."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuál es la unión de [0,3) y [3,4]?",
              "choices": [
                {
                  "t": "[0,4]",
                  "ok": true
                },
                {
                  "t": "[0,3) junto con (3,4]",
                  "why": "El segundo intervalo sí contiene el 3."
                }
              ],
              "explain": "Cada punto desde 0 hasta 4 pertenece a alguno de los dos intervalos."
            }
          ],
          "recap": [
            "La intersección exige ambas condiciones. La unión acepta al menos una. El corchete incluye el extremo y el paréntesis lo excluye."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Fracciones generatrices",
          "icon": "layers",
          "summary": "El decimal 0,1666… repite solo el 6. ¿Cómo recuperas una fracción exacta?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Fracciones generatrices",
              "body": "El decimal 0,1666… repite solo el 6. ¿Cómo recuperas una fracción exacta?",
              "notebook": {
                "model": "Llama x al número. Escribe 10x=1,666… y 100x=16,666…; al restar desaparece la cola. Queda 90x=15 y x=1/6.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Fracciones generatrices",
              "kicker": "Cómo se resuelve",
              "body": "El período es el bloque que se repite indefinidamente. El anteperíodo es la parte decimal anterior a las repeticiones."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué fracción representa 0,272727…?",
              "choices": [
                {
                  "t": "27/100",
                  "why": "27/100 termina tras dos cifras."
                },
                {
                  "t": "3/11",
                  "ok": true
                }
              ],
              "explain": "100x−x=27 y 27/99=3/11."
            }
          ],
          "recap": [
            "El período es el bloque que se repite indefinidamente. El anteperíodo es la parte decimal anterior a las repeticiones."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Reconocer un irracional",
          "icon": "layers",
          "summary": "¿Puedes concluir que √2 es racional porque una calculadora muestra 1,41421356?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reconocer un irracional",
              "body": "¿Puedes concluir que √2 es racional porque una calculadora muestra 1,41421356?",
              "notebook": {
                "model": "La pantalla muestra una aproximación. Si √2=a/b en términos mínimos, a²=2b² es par. El cuadrado de un impar es impar, así que a es par. Sustituye a=2k: 4k²=2b² implica b²=2k². Por la misma razón b también es par. Eso contradice haber simplificado.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reconocer un irracional",
              "kicker": "Cómo se resuelve",
              "body": "Un racional es cociente de dos enteros con denominador distinto de cero. Su desarrollo decimal termina o acaba siendo periódico."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Es racional √0,09?",
              "choices": [
                {
                  "t": "Sí, vale 3/10",
                  "ok": true
                },
                {
                  "t": "No, porque lleva un radical",
                  "why": "Una raíz de un cuadrado racional sí es racional."
                }
              ],
              "explain": "(3/10)²=9/100."
            }
          ],
          "recap": [
            "Un racional es cociente de dos enteros con denominador distinto de cero. Su desarrollo decimal termina o acaba siendo periódico."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Describir todas las soluciones",
          "icon": "layers",
          "summary": "Una temperatura debe quedar a menos de 2 grados de 3 y ser al menos 2. ¿Cómo expresas toda la zona permitida?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Describir todas las soluciones",
              "body": "Una temperatura debe quedar a menos de 2 grados de 3 y ser al menos 2. ¿Cómo expresas toda la zona permitida?",
              "notebook": {
                "model": "La distancia exige 1<T<5. Interseca con T≥2. Queda [2,5). Comprueba los extremos: 2 dista uno, mientras 5 dista dos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Describir todas las soluciones",
              "kicker": "Cómo se resuelve",
              "body": "Traducir una distancia a intervalo permite combinar condiciones de procedencias distintas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué números reales están a lo sumo a 1 de −2 y además son menores que −2?",
              "choices": [
                {
                  "t": "(−3,−1]",
                  "why": "El punto −3 cumple la distancia y el límite superior viene de la segunda condición."
                },
                {
                  "t": "[−3,−2)",
                  "ok": true
                }
              ],
              "explain": "Intersecta [−3,−1] con (−∞,−2)."
            }
          ],
          "recap": [
            "Traducir una distancia a intervalo permite combinar condiciones de procedencias distintas."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Distinguir número exacto, aproximación y conjunto permitido",
          "icon": "layers",
          "summary": "Distinguir número exacto, aproximación y conjunto permitido",
          "steps": [
            {
              "type": "explain",
              "title": "Distinguir número exacto, aproximación y conjunto permitido",
              "kicker": "Anticipa el primer paso",
              "body": "¿Por qué no puede ser racional √3?",
              "notebook": {
                "model": "Supón √3=a/b con enteros sin factor común. Los cuadrados dejan resto 0 o 1 al dividir por 3; por tanto 3 divide a si divide a a². De a²=3b² sale a=3k y b²=3k², que obliga también a que 3 divida a b. Contradicción.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Un valor periódico x=0,1252525… satisface 1000x−10x=124. ¿Cuál es el denominador de su fracción irreducible?",
              "answer": 495,
              "hint": "La resta elimina los dígitos periódicos. Simplifica por 2.",
              "explain": "990x=124; x=124/990=62/495."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Un dato debe distar de 1 como máximo 3, y estar fuera de (0,2). Describe todos los valores, incluidos los extremos.",
              "notebook": {
                "model": "La distancia da [−2,4]. Al quitar (0,2), quedan [−2,0] y [2,4]. Comprueba que 0 y 2 no pertenecían al intervalo abierto retirado.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "990x=124; x=124/990=62/495."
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
