import { secundariaFiguras } from './_secundaria-figuras.js';
const course = {
  "id": "progresiones-inversas",
  "title": "Progresiones: reconstruir términos y sumas",
  "stage": "ESO",
  "standalone": true,
  "subject": "math",
  "cover": "series",
  "level": "Intermedio",
  "tagline": "Reconstruir una progresión aritmética · Reconstruir una progresión geométrica · Comparar crecimientos sin etiquetas",
  "description": "En una fila de gradas, la tercera tiene 18 asientos y la séptima 30. Si cada fila añade lo mismo, ¿cuántos hay en la primera?",
  "chapters": [
    {
      "title": "Progresiones: reconstruir términos y sumas",
      "lessons": [
        {
          "id": "unidad-1",
          "title": "Reconstruir una progresión aritmética",
          "icon": "layers",
          "summary": "En una fila de gradas, la tercera tiene 18 asientos y la séptima 30. Si cada fila añade lo mismo, ¿cuántos hay en la primera?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reconstruir una progresión aritmética",
              "body": "En una fila de gradas, la tercera tiene 18 asientos y la séptima 30. Si cada fila añade lo mismo, ¿cuántos hay en la primera?",
              "notebook": {
                "model": "Entre las filas 3 y 7 hay cuatro saltos. El aumento por salto es (30−18)/4=3. Retrocede dos saltos desde la tercera: 18−6=12.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reconstruir una progresión aritmética",
              "kicker": "Cómo se resuelve",
              "body": "Con primer término a₁ y diferencia d, aₙ=a₁+(n−1)d. La suma de n términos es n(a₁+aₙ)/2."
            },
            {
              "type": "numeric",
              "title": "Resuelve un caso nuevo",
              "prompt": "Si la primera fila tiene 12 asientos y la última 30, ¿cuántos asientos suman las primeras siete filas?",
              "answer": 147.0,
              "explain": "7(12+30)/2=147.",
              "wrong": [
                {
                  "v": 126.0,
                  "why": "No todas las filas tienen tantos asientos como la tercera."
                }
              ]
            }
          ],
          "recap": [
            "Con primer término a₁ y diferencia d, aₙ=a₁+(n−1)d. La suma de n términos es n(a₁+aₙ)/2."
          ]
        },
        {
          "id": "unidad-2",
          "title": "Reconstruir una progresión geométrica",
          "icon": "layers",
          "summary": "Una progresión geométrica de términos positivos tiene a₂=6 y a₄=54. ¿Qué factor la genera?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Reconstruir una progresión geométrica",
              "body": "Una progresión geométrica de términos positivos tiene a₂=6 y a₄=54. ¿Qué factor la genera?",
              "notebook": {
                "model": "Entre el segundo y cuarto término hay dos multiplicaciones por r. Entonces 6r²=54 da r²=9. Como los términos son positivos, r=3 y a₁=2.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Reconstruir una progresión geométrica",
              "kicker": "Cómo se resuelve",
              "body": "La razón geométrica multiplica términos consecutivos. Si no se conoce el signo, un salto de longitud par puede dejar dos razones posibles."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si se permiten términos negativos y solo se dan a₂=6 y a₄=54, ¿queda r fijada?",
              "choices": [
                {
                  "t": "No, puede valer 3 o −3",
                  "ok": true
                },
                {
                  "t": "Sí, tiene que ser 3",
                  "why": "Al elevar al cuadrado pierdes el signo."
                }
              ],
              "explain": "Con r=−3, el tercer término sería −18 y el cuarto volvería a 54."
            }
          ],
          "recap": [
            "La razón geométrica multiplica términos consecutivos. Si no se conoce el signo, un salto de longitud par puede dejar dos razones posibles."
          ]
        },
        {
          "id": "unidad-3",
          "title": "Comparar crecimientos sin etiquetas",
          "icon": "layers",
          "summary": "Dos huchas empiezan con 8 monedas. En cada ronda a una se le añaden 4 y el contenido de la otra se multiplica por 1,5. ¿Cuándo supera por primera vez la segunda a la primera?",
          "steps": [
            {
              "type": "explain",
              "kicker": "Antes de empezar",
              "title": "Comparar crecimientos sin etiquetas",
              "body": "Dos huchas empiezan con 8 monedas. En cada ronda a una se le añaden 4 y el contenido de la otra se multiplica por 1,5. ¿Cuándo supera por primera vez la segunda a la primera?",
              "notebook": {
                "model": "Tras una ronda ambas tienen 12. Tras dos, la primera tiene 16 y la segunda 18. La primera superación llega en la segunda ronda.",
                "criteria": "Contrasta los pasos con tu respuesta."
              }
            },
            {
              "type": "explain",
              "title": "Comparar crecimientos sin etiquetas",
              "kicker": "Cómo se resuelve",
              "body": "Un primer incremento igual no basta para distinguir crecimiento aditivo de multiplicativo. Hace falta observar una segunda variación."
            },
            {
              "type": "mcq",
              "title": "Pruébalo en otro caso",
              "prompt": "Si dos registros solo muestran 8 y 12 en tiempos consecutivos, ¿permiten elegir entre esos dos modelos?",
              "choices": [
                {
                  "t": "Sí, siempre se sumaron cuatro",
                  "why": "También podría haberse multiplicado por 1,5."
                },
                {
                  "t": "No",
                  "ok": true
                }
              ],
              "explain": "Ambas reglas reproducen los dos valores. La siguiente lectura permite contrastar predicciones."
            }
          ],
          "recap": [
            "Un primer incremento igual no basta para distinguir crecimiento aditivo de multiplicativo. Hace falta observar una segunda variación."
          ]
        }
      ]
    },
    {
      "title": "Práctica de transferencia",
      "lessons": [
        {
          "id": "problemas-de-transferencia",
          "title": "Sumar una progresión sin sumar todos los términos",
          "icon": "layers",
          "summary": "Sumar una progresión sin sumar todos los términos",
          "steps": [
            {
              "type": "explain",
              "title": "Sumar una progresión sin sumar todos los términos",
              "kicker": "Anticipa el primer paso",
              "body": "Una pieza cuesta 3 € la primera semana y duplica su valor cada semana. ¿Qué suma dan sus primeros cuatro valores?",
              "notebook": {
                "model": "Escribe S=3+6+12+24. Multiplica por 2 y resta S: 2S−S=48−3. Sale 45. En general Sₙ=a₁(rⁿ−1)/(r−1) para r≠1; si r=1, Sₙ=na₁.",
                "criteria": "Contrasta los pasos y la comprobación."
              }
            },
            {
              "type": "numeric",
              "title": "Resuelve y comprueba",
              "prompt": "Si a₁=2 y r=3, ¿cuánto suman los primeros cuatro términos?",
              "answer": 80,
              "hint": "Incluye el primer término antes de las tres multiplicaciones posteriores.",
              "explain": "2+6+18+54=80. También 2(3⁴−1)/(3−1)=80."
            },
            {
              "type": "explain",
              "title": "Decide qué se puede deducir",
              "body": "Una persona conoce solo el primer y último valor, 3 y 24. ¿Puede usar la fórmula sin saber el número de términos o la razón?",
              "notebook": {
                "model": "No. Podrían ser solo 3 y 24 con razón 8 y suma 27, o cuatro términos con razón 2 y suma 45. Hace falta otro dato.",
                "criteria": "Compara la conclusión y las condiciones que empleaste."
              }
            }
          ],
          "recap": [
            "2+6+18+54=80. También 2(3⁴−1)/(3−1)=80."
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
