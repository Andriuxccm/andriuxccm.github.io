import { gradoFiguras } from './_grado-figuras.js';
const course = {
  "id": "grado-ortonormal",
  "title": "Ortogonalización y factorizaciones de matrices",
  "stage": "Grado",
  "standalone": true,
  "subject": "math",
  "cover": "linalg",
  "level": "Avanzado",
  "tagline": "Gram–Schmidt y QR · Forma cuadrática y teorema espectral · Condicionamiento y valores singulares",
  "description": "¿Cómo conviertes u=(1,0) y v=(1,1) en direcciones ortogonales que generen el mismo plano?",
  "chapters": [
    {
      "title": "Ortogonalización y factorizaciones de matrices",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Gram–Schmidt y QR",
          "icon": "layers",
          "summary": "¿Cómo conviertes u=(1,0) y v=(1,1) en direcciones ortogonales que generen el mismo plano?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Gram–Schmidt y QR",
              "body": "¿Cómo conviertes u=(1,0) y v=(1,1) en direcciones ortogonales que generen el mismo plano?",
              "notebook": {
                "model": "Toma e₁=u. Quita a v su proyección sobre e₁: (1,1)−(1,0)=(0,1). Normaliza para obtener e₂. Las columnas ortonormales forman Q; sus coeficientes al reconstruir u y v forman una R triangular superior.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Gram–Schmidt y QR",
              "kicker": "Cómo se resuelve",
              "body": "Gram–Schmidt elimina las componentes en direcciones ya elegidas. Si el resto es cero, el nuevo vector era dependiente."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si en vez de v eliges (3,0), ¿qué aparece después de restar su proyección?",
              "choices": [
                {
                  "t": "Una segunda dirección unitaria",
                  "why": "La proyección ya es el vector entero."
                },
                {
                  "t": "El vector cero",
                  "ok": true
                }
              ],
              "explain": "No se puede normalizar cero; los vectores iniciales son dependientes."
            }
          ],
          "recap": [
            "Gram–Schmidt elimina las componentes en direcciones ya elegidas. Si el resto es cero, el nuevo vector era dependiente."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Forma cuadrática y teorema espectral",
          "icon": "layers",
          "summary": "La forma q(x,y)=2x²+2xy+2y² tiene matriz simétrica con diagonal 2 y fuera de diagonal 1. ¿Qué direcciones desacoplan la forma?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Forma cuadrática y teorema espectral",
              "body": "La forma q(x,y)=2x²+2xy+2y² tiene matriz simétrica con diagonal 2 y fuera de diagonal 1. ¿Qué direcciones desacoplan la forma?",
              "notebook": {
                "model": "Multiplica por (1,1) y por (1,−1). Obtienes tres veces el primero y una vez el segundo. Normaliza ambos vectores. En sus coordenadas la forma se escribe 3u²+v².",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Forma cuadrática y teorema espectral",
              "kicker": "Cómo se resuelve",
              "body": "Una matriz simétrica real admite una base ortonormal de autovectores. Sus autovalores determinan el signo de su forma cuadrática."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si los autovalores son 2 y −1, ¿qué signo tiene la forma?",
              "choices": [
                {
                  "t": "Puede tomar los dos signos",
                  "ok": true
                },
                {
                  "t": "Siempre positivo",
                  "why": "Prueba el vector propio del autovalor negativo."
                }
              ],
              "explain": "En cada dirección propia unitaria el valor es su autovalor."
            }
          ],
          "recap": [
            "Una matriz simétrica real admite una base ortonormal de autovectores. Sus autovalores determinan el signo de su forma cuadrática."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Condicionamiento y valores singulares",
          "icon": "layers",
          "summary": "La matriz diagonal A tiene entradas 1 y 0,001. Para resolver Ax=b, ¿qué efecto tiene un error de 0,001 en la segunda coordenada de b?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Condicionamiento y valores singulares",
              "body": "La matriz diagonal A tiene entradas 1 y 0,001. Para resolver Ax=b, ¿qué efecto tiene un error de 0,001 en la segunda coordenada de b?",
              "notebook": {
                "model": "La segunda coordenada de x se obtiene dividiendo por 0,001. Un error de 0,001 en b₂ produce un error de 1 en x₂.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Condicionamiento y valores singulares",
              "kicker": "Cómo se resuelve",
              "body": "En norma euclídea, el número de condición de una matriz invertible es el cociente entre sus valores singulares máximo y mínimo. Aquí vale 1000."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si ambas entradas diagonales pasan a valer 0,001, ¿cuál es el número de condición?",
              "choices": [
                {
                  "t": "1000",
                  "why": "Ambas direcciones reciben la misma escala."
                },
                {
                  "t": "1",
                  "ok": true
                }
              ],
              "explain": "Los dos valores singulares coinciden y su cociente es 1."
            }
          ],
          "recap": [
            "En norma euclídea, el número de condición de una matriz invertible es el cociente entre sus valores singulares máximo y mínimo. Aquí vale 1000."
          ]
        },
        {
          "id": "unidad-4",
          "title": "LU y pivoteo",
          "icon": "layers",
          "summary": "En una matriz con filas (0,1) y (1,1), ¿por qué falla el primer paso de eliminación sin intercambio?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "LU y pivoteo",
              "body": "En una matriz con filas (0,1) y (1,1), ¿por qué falla el primer paso de eliminación sin intercambio?",
              "notebook": {
                "model": "El primer pivote sería cero. Intercambia las filas y usa 1 como pivote. La matriz permutada permite continuar aunque la original ya era invertible.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "LU y pivoteo",
              "kicker": "Cómo se resuelve",
              "body": "En PA=LU, P registra intercambios, L los multiplicadores y U la forma triangular superior. Una diagonal inicial nula no prueba singularidad."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si dos filas son idénticas, ¿puede un intercambio volver invertible la matriz?",
              "choices": [
                {
                  "t": "No",
                  "ok": true
                },
                {
                  "t": "Sí",
                  "why": "El intercambio conserva la dependencia."
                }
              ],
              "explain": "En cualquier orden la diferencia de las dos filas es cero."
            }
          ],
          "recap": [
            "En PA=LU, P registra intercambios, L los multiplicadores y U la forma triangular superior. Una diagonal inicial nula no prueba singularidad."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Construir QR con columnas oblicuas",
          "icon": "layers",
          "summary": "Construir QR con columnas oblicuas",
          "steps": [
            {
              "type": "explain",
              "title": "Ortonormaliza u=(1,1) y v=(1,0). ¿Qué parte del segundo vector queda tras quitar su proyección?",
              "body": "e₁=(1,1)/√2. El coeficiente v·e₁ es 1/√2. Resta (1/2,1/2) a v y obtén (1/2,−1/2), con norma 1/√2. Por tanto e₂=(1,−1)/√2.",
              "after": "En A=QR, las columnas de Q son ortonormales y rᵢⱼ es el producto escalar de eᵢ con la columna j para i≤j."
            },
            {
              "type": "mcq",
              "title": "Comprueba el paso decisivo",
              "prompt": "¿Cuáles son las dos entradas de la segunda columna de R?",
              "choices": [
                {
                  "t": "1/√2 y 1/√2",
                  "ok": true
                },
                {
                  "t": "1 y 0",
                  "why": "Esas últimas son las coordenadas canónicas de v, no sus coordenadas en Q."
                }
              ],
              "explain": "Proyecta (1,0) sobre ambos vectores unitarios: el primer producto y el segundo valen 1/√2."
            },
            {
              "type": "mcq",
              "title": "Resuelve otro caso",
              "prompt": "Si cambias v por (2,2), ¿puede normalizarse el segundo resto para fabricar otra columna por este mismo procedimiento?",
              "choices": [
                {
                  "t": "No, el resto es cero",
                  "ok": true
                },
                {
                  "t": "Sí, basta con dividirlo por 2",
                  "why": "La proyección ya reconstruye v completo."
                }
              ],
              "explain": "Las columnas son dependientes. Completar una base ortonormal del plano requiere escoger otra dirección independiente."
            }
          ],
          "recap": [
            "En A=QR, las columnas de Q son ortonormales y rᵢⱼ es el producto escalar de eᵢ con la columna j para i≤j."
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
