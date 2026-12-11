import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "areas-y-solidos",
  "title": "Áreas por descomposición, superficies y volumen",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "solids",
  "level": "Básico",
  "tagline": "Cuadritos frente a bordes · Recortar y recomponer · Superficies con huecos",
  "description": "Un rectángulo ocupa tres filas de cuatro cuadrados de lado un centímetro. ¿Cuánto mide dentro y cuánto alrededor?",
  "chapters": [
    {
      "title": "Áreas por descomposición, superficies y volumen",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Cuadritos frente a bordes",
          "icon": "layers",
          "summary": "Un rectángulo ocupa tres filas de cuatro cuadrados de lado un centímetro. ¿Cuánto mide dentro y cuánto alrededor?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Cuadritos frente a bordes",
              "body": "Un rectángulo ocupa tres filas de cuatro cuadrados de lado un centímetro. ¿Cuánto mide dentro y cuánto alrededor?",
              "notebook": {
                "model": "Cuenta 3·4=12 cuadrados de un centímetro cuadrado. El borde tiene lados 3,4,3,4 cm: suma 14 cm.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Cuadritos frente a bordes",
              "kicker": "Cómo se resuelve",
              "body": "El área cuenta unidades cuadradas de superficie. El perímetro mide longitud del contorno."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Un rectángulo de 2 por 6 cm y otro de 3 por 4 cm, ¿tienen igual perímetro?",
              "choices": [
                {
                  "t": "Sí, porque tienen igual área",
                  "why": "Contar doce cuadrados no determina la longitud del borde."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Ambos tienen 12 cm², pero los perímetros son 16 y 14 cm."
            }
          ],
          "recap": [
            "El área cuenta unidades cuadradas de superficie. El perímetro mide longitud del contorno."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Recortar y recomponer",
          "icon": "layers",
          "summary": "Un paralelogramo tiene base 6 cm, altura perpendicular 4 cm y lado inclinado 5 cm. ¿Qué longitud usas con la base para hallar el área?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Recortar y recomponer",
              "body": "Un paralelogramo tiene base 6 cm, altura perpendicular 4 cm y lado inclinado 5 cm. ¿Qué longitud usas con la base para hallar el área?",
              "notebook": {
                "model": "Recorta un triángulo de un extremo y muévelo al otro. Se forma un rectángulo de la misma base y altura. El área es 6·4=24 cm².",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Recortar y recomponer",
              "kicker": "Cómo se resuelve",
              "body": "La altura h es perpendicular a la base b. El paralelogramo tiene área b·h y el triángulo de la misma base y altura tiene área b·h/2."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Un triángulo de área 18 cm² tiene base 6 cm. ¿Cuál es la altura?",
              "choices": [
                {
                  "t": "6 cm",
                  "ok": true
                },
                {
                  "t": "3 cm",
                  "why": "Antes de dividir por la base debes deshacer la división entre dos."
                }
              ],
              "explain": "Dos triángulos iguales llenan un paralelogramo de área 36 cm². Divide esa área entre la base de 6 cm: la altura es 6 cm. Comprueba 6·6/2=18 cm²."
            }
          ],
          "recap": [
            "La altura h es perpendicular a la base b. El paralelogramo tiene área b·h y el triángulo de la misma base y altura tiene área b·h/2."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Superficies con huecos",
          "icon": "layers",
          "summary": "Una habitación rectangular mide 5 por 4 m y tiene un hueco rectangular de 2 por 1 m que no se pavimenta. ¿Cuánto se pavimenta?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Superficies con huecos",
              "body": "Una habitación rectangular mide 5 por 4 m y tiene un hueco rectangular de 2 por 1 m que no se pavimenta. ¿Cuánto se pavimenta?",
              "notebook": {
                "model": "El rectángulo completo tiene área 20 m². El hueco ocupa 2 m². Resta: hacen falta 18 m² de pavimento.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Superficies con huecos",
              "kicker": "Cómo se resuelve",
              "body": "Para descomponer un área, suma partes sin solapamiento o resta un hueco de una figura mayor."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Un terreno de 8 por 5 m lleva un estanque de 3 por 2 m. ¿Qué superficie queda libre?",
              "choices": [
                {
                  "t": "35 m²",
                  "why": "El estanque ocupa seis cuadrados de un metro."
                },
                {
                  "t": "34 m²",
                  "ok": true
                }
              ],
              "explain": "8·5−3·2=40−6=34 m²."
            }
          ],
          "recap": [
            "Para descomponer un área, suma partes sin solapamiento o resta un hueco de una figura mayor."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Prismas, pirámides y desarrollos",
          "icon": "layers",
          "summary": "Una caja de base triangular tiene otra cara triangular igual y tres rectángulos. ¿Qué sólido puedes montar?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Prismas, pirámides y desarrollos",
              "body": "Una caja de base triangular tiene otra cara triangular igual y tres rectángulos. ¿Qué sólido puedes montar?",
              "notebook": {
                "model": "En el desarrollo plano, pliega los tres rectángulos para rodear una base triangular. La otra base cierra el extremo. Resulta un prisma triangular.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Prismas, pirámides y desarrollos",
              "kicker": "Cómo se resuelve",
              "body": "Un prisma tiene dos bases poligonales iguales y paralelas. Una pirámide tiene una base y caras triangulares que llegan a un vértice común."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "¿Qué desarrollo corresponde a una pirámide de base cuadrada?",
              "choices": [
                {
                  "t": "Un cuadrado con un triángulo en cada lado",
                  "ok": true
                },
                {
                  "t": "Dos cuadrados unidos por cuatro rectángulos",
                  "why": "El segundo desarrollo forma un prisma."
                }
              ],
              "explain": "Las cuatro caras laterales triangulares se encuentran en una punta."
            }
          ],
          "recap": [
            "Un prisma tiene dos bases poligonales iguales y paralelas. Una pirámide tiene una base y caras triangulares que llegan a un vértice común."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Superficie y volumen",
          "icon": "layers",
          "summary": "Una caja cerrada mide 2, 3 y 4 dm. ¿Cuánto cartón cubre sus caras y cuánto cabe dentro si desprecias el grosor?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Superficie y volumen",
              "body": "Una caja cerrada mide 2, 3 y 4 dm. ¿Cuánto cartón cubre sus caras y cuánto cabe dentro si desprecias el grosor?",
              "notebook": {
                "model": "Hay tres pares de caras: 2·3, 2·4 y 3·4. El área total es 2(6+8+12)=52 dm². Dentro caben 2·3·4=24 dm³ o 24 L.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Superficie y volumen",
              "kicker": "Cómo se resuelve",
              "body": "El volumen cuenta unidades cúbicas. Un decímetro cúbico equivale a un litro. La superficie cuenta unidades cuadradas."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Un cubo hueco por arriba de lado 2 dm, ¿qué área de material tiene si solo cuenta una cara de cada pared y base?",
              "choices": [
                {
                  "t": "24 dm²",
                  "why": "La tapa quitaría o añadiría una cara de 4 dm²."
                },
                {
                  "t": "20 dm²",
                  "ok": true
                }
              ],
              "explain": "Cinco caras por 4 dm² son 20 dm²."
            }
          ],
          "recap": [
            "El volumen cuenta unidades cúbicas. Un decímetro cúbico equivale a un litro. La superficie cuenta unidades cuadradas."
          ]
        },
        {
          "id": "unidad-6",
          "title": "Circunferencia y círculo",
          "icon": "layers",
          "summary": "Una rueda tiene radio 3 cm. ¿Qué cálculo da la distancia de una vuelta por su borde?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Circunferencia y círculo",
              "body": "Una rueda tiene radio 3 cm. ¿Qué cálculo da la distancia de una vuelta por su borde?",
              "notebook": {
                "model": "El diámetro mide 6 cm. Si rodeas varias ruedas con un hilo y divides la longitud del hilo por el diámetro de cada rueda, obtienes aproximadamente 3,14 en todas. A esa razón la llamamos pi y la escribimos π. La longitud del borde es π veces el diámetro, o sea 6π cm. El área del disco interior es π·3²=9π cm².",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Circunferencia y círculo",
              "kicker": "Cómo se resuelve",
              "body": "r es el radio, distancia del centro al borde. d=2r es el diámetro. La longitud es 2πr y el área es πr²."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Se duplica el radio de una tapa circular. ¿Qué ocurre con su área?",
              "choices": [
                {
                  "t": "Se multiplica por cuatro",
                  "ok": true
                },
                {
                  "t": "Se duplica",
                  "why": "El área depende del cuadrado del radio."
                }
              ],
              "explain": "π(2r)²=4πr². El contorno sí se duplica."
            }
          ],
          "recap": [
            "r es el radio, distancia del centro al borde. d=2r es el diámetro. La longitud es 2πr y el área es πr²."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Deducir base, altura y área de un triángulo",
          "icon": "layers",
          "summary": "Deducir base, altura y área de un triángulo",
          "steps": [
            {
              "type": "explain",
              "title": "Deducir base, altura y área de un triángulo",
              "body": "Recorta dos triángulos iguales de base 8 cm y altura 3 cm. ¿Qué área ocupan juntos?",
              "after": "Gira una copia y une los dos por un lado para obtener un paralelogramo. Su base sigue siendo 8 y su altura 3. Área conjunta 24 cm². Cada triángulo ocupa la mitad: 12 cm²."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Un triángulo ocupa 30 cm² y su altura es 5 cm. ¿Cuántos centímetros mide la base?",
              "answer": 12.0,
              "wrong": [
                {
                  "v": 6.0,
                  "why": "30÷5 daría la base de un rectángulo con esa área. Primero duplica la del triángulo."
                }
              ],
              "explain": "Dos copias cubren 60 cm². Divide entre 5 para obtener una base de 12 cm."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Sabes que un triángulo tiene lados de 6 y 8 cm. ¿Puedes calcular su área multiplicándolos y dividiendo por dos sin otro dato?",
              "choices": [
                {
                  "t": "Sí, con dos lados cualesquiera",
                  "why": "El segundo lado no siempre es la altura perpendicular al primero."
                },
                {
                  "t": "Solo si sabes que son perpendiculares",
                  "ok": true
                }
              ],
              "explain": "Si cambias el ángulo entre los lados, la altura y el área pueden cambiar aun conservando ambas longitudes."
            }
          ],
          "recap": [
            "Gira una copia y une los dos por un lado para obtener un paralelogramo. Su base sigue siendo 8 y su altura 3. Área conjunta 24 cm². Cada triángulo ocupa la mitad: 12 cm²."
          ]
        }
      ]
    }
  ]
};
for (const lesson of course.chapters[0].lessons) {
  const widget = escuelaFiguras[course.id]?.[lesson.id];
  if (widget) lesson.steps[0].widget = widget;
}
export default course;
