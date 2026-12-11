import { escuelaFiguras } from './_escuela-figuras.js';
const course = {
  "id": "datos-primaria",
  "title": "De pictogramas y tablas a promedios y frecuencias",
  "stage": "Primaria",
  "standalone": true,
  "subject": "math",
  "cover": "statistics",
  "level": "Básico",
  "tagline": "Elegir una pregunta y registrar · Leer pictogramas y barras · Media, moda y rango",
  "description": "Quieres saber qué fruta prefiere la clase entre manzana y pera. ¿Qué harías para comparar los recuentos?",
  "chapters": [
    {
      "title": "De pictogramas y tablas a promedios y frecuencias",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Elegir una pregunta y registrar",
          "icon": "layers",
          "summary": "Quieres saber qué fruta prefiere la clase entre manzana y pera. ¿Qué harías para comparar los recuentos?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Elegir una pregunta y registrar",
              "body": "Quieres saber qué fruta prefiere la clase entre manzana y pera. ¿Qué harías para comparar los recuentos?",
              "notebook": {
                "model": "Haz la misma pregunta a cada alumno y reserva una casilla por persona. Marca una única respuesta y cuenta las marcas de cada fruta. Indica si alguna persona no responde.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Elegir una pregunta y registrar",
              "kicker": "Cómo se resuelve",
              "body": "Un recuento empieza por decidir qué se observa, a quién y cómo se evita contar dos veces a la misma persona."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Hay 8 personas y un registro de 9 votos, uno como máximo por persona. ¿Qué haces primero?",
              "choices": [
                {
                  "t": "Anunciar el resultado sin revisar",
                  "why": "El total supera el máximo de respuestas posibles."
                },
                {
                  "t": "Revisar si hay una respuesta duplicada",
                  "ok": true
                }
              ],
              "explain": "Contrasta el registro con los participantes y corrige el recuento antes de comparar."
            }
          ],
          "recap": [
            "Un recuento empieza por decidir qué se observa, a quién y cómo se evita contar dos veces a la misma persona."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Leer pictogramas y barras",
          "icon": "layers",
          "summary": "Un pictograma usa una bicicleta dibujada por cada cuatro alumnos. Hay tres bicicletas para el grupo A. ¿Cuántos alumnos representa?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Leer pictogramas y barras",
              "body": "Un pictograma usa una bicicleta dibujada por cada cuatro alumnos. Hay tres bicicletas para el grupo A. ¿Cuántos alumnos representa?",
              "notebook": {
                "model": "Lee la leyenda: un símbolo son cuatro. Multiplica tres símbolos por cuatro. El grupo A tiene doce alumnos.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Leer pictogramas y barras",
              "kicker": "Cómo se resuelve",
              "body": "La leyenda da el significado de cada símbolo. La escala de un eje indica cuánto cambia el valor entre marcas."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Un gráfico de barras marca 0, 5, 10, 15. La barra llega a la tercera marca contando desde el cero. ¿Qué valor representa?",
              "answer": 10.0,
              "explain": "Las tres primeras marcas son 0, 5 y 10.",
              "wrong": [
                {
                  "v": 15.0,
                  "why": "El cero es la primera marca; has contado un intervalo de más."
                }
              ]
            }
          ],
          "recap": [
            "La leyenda da el significado de cada símbolo. La escala de un eje indica cuánto cambia el valor entre marcas."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Media, moda y rango",
          "icon": "layers",
          "summary": "Recoges estas cantidades de hojas: 2, 3, 3 y 8. ¿Cómo las resumirías?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Media, moda y rango",
              "body": "Recoges estas cantidades de hojas: 2, 3, 3 y 8. ¿Cómo las resumirías?",
              "notebook": {
                "model": "La media reparte el total en partes iguales: 16÷4=4. La moda es 3 porque se repite más. El rango es 8−2=6.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Media, moda y rango",
              "kicker": "Cómo se resuelve",
              "body": "Media, moda y rango responden a preguntas diferentes: reparto equilibrado, valor más repetido y distancia entre extremos."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "En 1, 1, 4 y 6, ¿cuál es la media?",
              "choices": [
                {
                  "t": "1",
                  "why": "1 es la moda. Para la media cuentan todos los valores."
                },
                {
                  "t": "3",
                  "ok": true
                }
              ],
              "explain": "Suma 12 y divide entre cuatro observaciones."
            }
          ],
          "recap": [
            "Media, moda y rango responden a preguntas diferentes: reparto equilibrado, valor más repetido y distancia entre extremos."
          ]
        },
        {
          "id": "unidad-4",
          "title": "Mediana y valores extremos",
          "icon": "layers",
          "summary": "Cinco recorridos duran 10, 11, 12, 13 y 54 minutos. ¿Cuál es el tiempo central una vez ordenados?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Mediana y valores extremos",
              "body": "Cinco recorridos duran 10, 11, 12, 13 y 54 minutos. ¿Cuál es el tiempo central una vez ordenados?",
              "notebook": {
                "model": "Tacha el menor y el mayor, luego los dos extremos siguientes. Queda 12. La media sería 100÷5=20 y sube por el recorrido de 54.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Mediana y valores extremos",
              "kicker": "Cómo se resuelve",
              "body": "La mediana es el valor central de los datos ordenados. Con un número par de datos numéricos se promedian los dos centrales."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Para 2, 4, 8 y 30, ¿cuál es la mediana?",
              "choices": [
                {
                  "t": "6",
                  "ok": true
                },
                {
                  "t": "11",
                  "why": "11 es la media de estos cuatro números."
                }
              ],
              "explain": "Los valores centrales son 4 y 8; su media es 6."
            }
          ],
          "recap": [
            "La mediana es el valor central de los datos ordenados. Con un número par de datos numéricos se promedian los dos centrales."
          ]
        },
        {
          "id": "unidad-5",
          "title": "Comparar distribuciones",
          "icon": "layers",
          "summary": "Dos equipos anotan 4,4,4,4 y 1,3,5,7 tantos. ¿Tener la misma media los hace igual de regulares?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Comparar distribuciones",
              "body": "Dos equipos anotan 4,4,4,4 y 1,3,5,7 tantos. ¿Tener la misma media los hace igual de regulares?",
              "notebook": {
                "model": "Ambos suman 16 en cuatro partidos y tienen media 4. El primero siempre marca 4; el segundo va de 1 a 7. El rango permite detectar esa diferencia.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Comparar distribuciones",
              "kicker": "Cómo se resuelve",
              "body": "Una distribución indica cómo se reparten los datos. Compararla requiere mirar tanto el centro como la dispersión."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Clase A: 6 de 10 vienen en bus. Clase B: 8 de 20. ¿En cuál es mayor la proporción?",
              "choices": [
                {
                  "t": "B",
                  "why": "Contar solo los ocho viajeros olvida los distintos tamaños de clase."
                },
                {
                  "t": "A",
                  "ok": true
                }
              ],
              "explain": "6/10=60 % y 8/20=40 %. La frecuencia relativa permite comparar."
            }
          ],
          "recap": [
            "Una distribución indica cómo se reparten los datos. Compararla requiere mirar tanto el centro como la dispersión."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Elegir qué medida contesta la pregunta",
          "icon": "layers",
          "summary": "Elegir qué medida contesta la pregunta",
          "steps": [
            {
              "type": "explain",
              "title": "Elegir qué medida contesta la pregunta",
              "body": "Una tienda vendió 2, 2, 2, 3 y 16 cuadernos en cinco días. ¿Cuántos vendería cada día un reparto uniforme y cuánto vendió en el día central al ordenar?",
              "after": "Suma 25 y divide entre cinco para el reparto uniforme: la media es 5. En la lista ordenada el valor central es 2, que es la mediana. Se repite más el 2, que es también la moda."
            },
            {
              "type": "mcq",
              "title": "Elige y justifica",
              "prompt": "Para comprar el modelo de cuaderno que más alumnos piden, ¿qué medida usarías?",
              "choices": [
                {
                  "t": "La media de los nombres de los modelos",
                  "why": "Los nombres se pueden contar, pero no sumar y dividir."
                },
                {
                  "t": "La moda del modelo pedido",
                  "ok": true
                }
              ],
              "explain": "Cuenta cuántos alumnos eligen cada modelo y busca la frecuencia máxima."
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Cuatro equipos logran 3, 5, 5 y 11 puntos. ¿Cuál es su rango?",
              "answer": 8.0,
              "wrong": [
                {
                  "v": 6.0,
                  "why": "6 es la media: 24 puntos entre cuatro equipos."
                }
              ],
              "explain": "Resta el valor menor al mayor: 11−3=8. El rango compara los dos extremos."
            }
          ],
          "recap": [
            "Suma 25 y divide entre cinco para el reparto uniforme: la media es 5. En la lista ordenada el valor central es 2, que es la mediana. Se repite más el 2, que es también la moda."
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
