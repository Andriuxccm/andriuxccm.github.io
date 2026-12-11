import { especialidadFiguras } from './_especialidad-figuras.js';
const course = {
  "id": "criptografia-matematica",
  "title": "Criptografía matemática: congruencias y reversibilidad",
  "stage": "Especializaciones",
  "standalone": true,
  "subject": "math",
  "cover": "numbers",
  "level": "Avanzado",
  "tagline": "Invertir una multiplicación modular · Componer permutaciones · Determinar cuántas preimágenes hay",
  "description": "En aritmética módulo 7, ¿puedes recuperar x si conoces 3x?",
  "chapters": [
    {
      "title": "Criptografía matemática: congruencias y reversibilidad",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Invertir una multiplicación modular",
          "icon": "layers",
          "summary": "En aritmética módulo 7, ¿puedes recuperar x si conoces 3x?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Invertir una multiplicación modular",
              "body": "En aritmética módulo 7, ¿puedes recuperar x si conoces 3x?",
              "notebook": {
                "model": "Busca un inverso de 3. Como 3·5=15 deja resto 1, multiplica la salida por 5 y reduce módulo 7.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Invertir una multiplicación modular",
              "kicker": "Cómo se resuelve",
              "body": "Un elemento a tiene inverso módulo n exactamente cuando su máximo común divisor con n es 1."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Es reversible multiplicar por 2 en los residuos módulo 8?",
              "choices": [
                {
                  "t": "Sí, basta dividir por 2",
                  "why": "0 y 4 tienen la misma imagen, el residuo 0."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Como el MCD de 2 y 8 es 2, la aplicación pierde información."
            }
          ],
          "recap": [
            "Un elemento a tiene inverso módulo n exactamente cuando su máximo común divisor con n es 1."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Componer permutaciones",
          "icon": "layers",
          "summary": "En un alfabeto de cinco símbolos numerados, transforma x en 2x+1 módulo 5. ¿Cómo deshaces la operación?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Componer permutaciones",
              "body": "En un alfabeto de cinco símbolos numerados, transforma x en 2x+1 módulo 5. ¿Cómo deshaces la operación?",
              "notebook": {
                "model": "Primero resta 1 al resultado. Después multiplica por 3, que es el inverso de 2 módulo 5. Recuperas 3(y−1) módulo 5.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Componer permutaciones",
              "kicker": "Cómo se resuelve",
              "body": "Una permutación es una biyección de un conjunto en sí mismo. Ser reversible por sí solo no mide la seguridad de un cifrado."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si el resultado fue 2, ¿qué entrada pasó por esa regla?",
              "choices": [
                {
                  "t": "3",
                  "ok": true
                },
                {
                  "t": "2",
                  "why": "Comprueba sustituyendo el candidato en la regla original."
                }
              ],
              "explain": "2·3+1=7 y su resto al dividir por 5 es 2."
            }
          ],
          "recap": [
            "Una permutación es una biyección de un conjunto en sí mismo. Ser reversible por sí solo no mide la seguridad de un cifrado."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Determinar cuántas preimágenes hay",
          "icon": "layers",
          "summary": "Considera la aplicación x↦4x sobre los residuos módulo 10. ¿Cuántas entradas se transforman en 2?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Determinar cuántas preimágenes hay",
              "body": "Considera la aplicación x↦4x sobre los residuos módulo 10. ¿Cuántas entradas se transforman en 2?",
              "notebook": {
                "model": "Resuelve 4x≡2 módulo 10. Divide ecuación y módulo por 2: 2x≡1 módulo 5. El inverso de 2 es 3, así que x≡3 módulo 5. En módulo 10 las dos entradas son 3 y 8.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Determinar cuántas preimágenes hay",
              "kicker": "Cómo se resuelve",
              "body": "La congruencia ax≡b módulo n tiene soluciones si el MCD de a y n divide a b. Cuando existen, el número de clases solución es ese MCD."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Cuántas entradas se transforman en 1 usando la misma aplicación?",
              "choices": [
                {
                  "t": "Dos",
                  "why": "El MCD es 2 y debe dividir el término de la derecha."
                },
                {
                  "t": "Ninguna",
                  "ok": true
                }
              ],
              "explain": "Todos los restos que produce 4x módulo 10 son pares."
            }
          ],
          "recap": [
            "La congruencia ax≡b módulo n tiene soluciones si el MCD de a y n divide a b. Cuando existen, el número de clases solución es ese MCD."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Componer dos reglas afines sobre un reloj",
          "icon": "layers",
          "summary": "Componer dos reglas afines sobre un reloj",
          "steps": [
            {
              "type": "explain",
              "title": "Predice y comprueba",
              "body": "En los residuos módulo 11 aplica f(x)=3x+2 y después g(y)=2y+4. ¿Qué regla resume ambas?",
              "notebook": {
                "model": "Sustituye y por 3x+2. Resulta 6x+8 módulo 11. El inverso de 6 es 2 porque 6·2 deja resto 1. Para recuperar x de z, calcula 2(z−8) y reduce.",
                "criteria": "Contrasta tus pasos y las condiciones usadas."
              }
            },
            {
              "type": "mcq",
              "title": "Comprueba tu decisión",
              "prompt": "Si z=4, ¿cuál era la entrada?",
              "choices": [
                {
                  "t": "3",
                  "ok": true
                },
                {
                  "t": "8",
                  "why": "Prueba el candidato en 6x+8 y reduce módulo 11."
                }
              ],
              "explain": "2(4−8)=−8, que equivale a 3 módulo 11. La comprobación da 26≡4."
            },
            {
              "type": "explain",
              "title": "Resuelve y justifica",
              "body": "En módulo 12, otra pareja de reglas da como composición 6x+8. ¿Cuántas entradas producen 2? ¿Cuántas producen 3?",
              "notebook": {
                "model": "Para obtener 2 se requiere 6x≡6 módulo 12. Sirve cualquier residuo impar, seis entradas. Para 3 se necesita 6x≡7, imposible porque 6x solo da restos 0 o 6. El mismo polinomio puede perder reversibilidad al cambiar el módulo.",
                "criteria": "Comprueba la conclusión y el argumento que la sostiene."
              }
            }
          ],
          "recap": [
            "2(4−8)=−8, que equivale a 3 módulo 11. La comprobación da 26≡4."
          ]
        }
      ]
    }
  ]
};
course.chapters[0].lessons[0].steps[0].widget = especialidadFiguras[course.id];
export default course;
