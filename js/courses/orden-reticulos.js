import { esquemaAlgebra } from '../topics/esquemas-algebra.js';
import { cursoRama } from '../topics/curso-rama.js';

export default cursoRama({
  "id": "orden-reticulos",
  "title": "Orden parcial y retículos",
  "subject": "math",
  "cover": "graphs",
  "tagline": "Divisibilidad, diagramas de Hasse, cotas y leyes de los retículos.",
  "description": "¿Cómo ordenarías varias llaves si unas abren más puertas que otras y algunas abren puertas distintas? Aprende a comparar, construir un retículo y reconocer cuándo falla una de sus leyes.",
  "lessons": [
    {
      widget: esquemaAlgebra('orden-reticulos'),
      "id": "comparar",
      "title": "Comparar sin ordenar en fila",
      "idea": "En un orden parcial, cada elemento se compara consigo mismo; si dos se preceden mutuamente son iguales; y las comparaciones se encadenan. Puede haber parejas incomparables.",
      "pregunta": "Si «a precede a b» significa «a divide a b», ¿cuál de 2 y 3 precede al otro?",
      "opciones": [
        "Ninguno.",
        "El 2, por ser menor."
      ],
      "diagnostico": "Ser menor en tamaño no basta: 3 dividido entre 2 no es entero.",
      "pasos": [
        "Lista los divisores positivos de 6: 1, 2, 3 y 6.",
        "Traza una flecha hacia arriba cuando divides al siguiente sin intermediarios. Así aparece el diagrama de Hasse.",
        "1 queda abajo, luego 2 y 3 a la misma altura, y arriba 6. Una cadena ascendente representa una comparación."
      ],
      "practica": "En los divisores de 12, ¿qué divisores cubren directamente al 2?",
      "respuesta": "4 y 6",
      "solucion": "También 12 es múltiplo de 2, pero entre ellos hay divisores intermedios.",
      "reto": "En los subconjuntos de {a,b,c}, ordenados por inclusión, ¿qué elementos cubren a {b}?",
      "modelo": "Hay que añadir exactamente un elemento. Los dos cubrimientos son {a,b} y {b,c}; el conjunto entero tiene intermediarios."
    },
    {
      "id": "cotas",
      "title": "Buscar la mejor cota",
      "idea": "Una cota superior queda por encima de todos los elementos elegidos. El supremo es la menor de esas cotas; el ínfimo es la mayor de las cotas inferiores.",
      "pregunta": "Entre los divisores de 24, ¿es 24 la única cota superior de 3 y 4?",
      "opciones": [
        "No; 12 también lo es.",
        "Sí, porque es el mayor divisor."
      ],
      "diagnostico": "Una cota puede ser menor que el máximo y seguir siendo múltiplo de ambos.",
      "pasos": [
        "Anota las cotas superiores comunes de 3 y 4: 12 y 24.",
        "12 divide a las dos, por lo que es la menor cota superior.",
        "Para las cotas inferiores, busca divisores comunes. Solo hay uno, 1, así que es el ínfimo."
      ],
      "practica": "Halla el ínfimo y el supremo de 4 y 6 entre los divisores de 24.",
      "respuesta": "2 y 12",
      "solucion": "Los divisores comunes máximos dan 2 y el menor múltiplo común es 12. Se comparan por divisibilidad.",
      "reto": "En el orden por inclusión, ¿qué conjunto es el supremo de {a,b} y {b,c}? ¿Y el ínfimo?",
      "modelo": "Toda cota superior contiene a, b y c; su unión es la menor de ellas. Una cota inferior solo puede contener b; la mayor es {b}."
    },
    {
      "id": "reticulo",
      actividades: [
        {
          "type": "mcq",
          "title": "Reconoce lo que falta",
          "prompt": "En un orden hay dos elementos incomparables a y b, y dos cotas superiores incomparables r y s. Añades u con a≤u, b≤u, u≤r y u≤s. Entre esos cinco elementos, ¿cuál es ahora el supremo de a y b?",
          "choices": [
            {
              "t": "r",
              "why": "La cota u queda por debajo de r y también domina a y b. El supremo es la menor cota superior."
            },
            {
              "t": "No existe porque r y s siguen siendo incomparables.",
              "why": "Las cotas superiores pueden ser incomparables entre sí. Basta que haya una que preceda a todas."
            },
            {
              "t": "u",
              "ok": true
            }
          ],
          "explain": "Las cotas superiores comunes son u, r y s. Al quedar debajo de las otras dos, u es el supremo."
        }
      ],
      "title": "Cuando falta la mejor cota",
      "idea": "Un retículo tiene ínfimo y supremo para cada pareja. Tener elementos por encima de la pareja aún deja abierta la pregunta de si existe el menor.",
      "pregunta": "Hay dos mínimos p, q y dos máximos r, s. Cada mínimo precede a cada máximo. ¿Tienen p y q un supremo?",
      "opciones": [
        "No; r y s son cotas superiores incomparables.",
        "Sí, cualquiera de r y s."
      ],
      "diagnostico": "El supremo ha de estar por debajo de todas las cotas superiores. Ninguna de las dos cumple eso.",
      "pasos": [
        "Dibuja dos puntos abajo y dos arriba; une cada inferior con cada superior.",
        "Para la pareja inferior marca las cotas comunes r y s.",
        "Para escoger r habría que tener r≤s, relación ausente. El mismo obstáculo impide escoger s."
      ],
      "practica": "Quita 6 del conjunto de divisores de 6. ¿Qué ocurre con la pareja 2 y 3?",
      "respuesta": "Pierde el supremo",
      "solucion": "En {1,2,3} ningún elemento es múltiplo de ambos.",
      "reto": "En el orden usual de los enteros, ¿hace falta un máximo de todo el conjunto para que sea retículo?",
      "modelo": "No. Cada pareja a,b tiene mínimo y máximo entre ambos; esos son el ínfimo y el supremo de esa pareja."
    },
    {
      "id": "leyes",
      "title": "Distributividad y contraejemplos",
      "idea": "Escribe ∧ para ínfimo y ∨ para supremo. En un retículo distributivo se cumple a∧(b∨c)=(a∧b)∨(a∧c) y su ley dual.",
      "pregunta": "En subconjuntos, si una ficha está en A y además en B o C, ¿está en A∩B o en A∩C?",
      "opciones": [
        "Sí, por las dos posibilidades de pertenencia.",
        "Solo si pertenece a los tres."
      ],
      "diagnostico": "La unión admite estar en un solo conjunto de la pareja.",
      "pasos": [
        "Toma el retículo con fondo 0, techo 1 y tres elementos a,b,c incomparables entre ambos.",
        "Dos elementos del medio distintos tienen supremo 1 e ínfimo 0.",
        "Así a∧(b∨c)=a, mientras que (a∧b)∨(a∧c)=0. Una igualdad fallida descarta distributividad."
      ],
      "practica": "Con A={1,2}, B={2,3} y C={1}, calcula ambos lados de la ley.",
      "respuesta": "Ambos son {1,2}",
      "solucion": "B∪C={1,2,3}. En el lado derecho aparecen {2} y {1}, cuya unión da {1,2}.",
      "reto": "Un retículo tiene mínimo 0, máximo 1 y, entre ambos, exactamente tres elementos a, b y c mutuamente incomparables. En este retículo, un complemento de a debe dar 0 al tomar ínfimo y 1 al tomar supremo con a. ¿Cuántos complementos tiene a?",
      "modelo": "Los otros dos intermedios, b y c, cumplen ambos requisitos; 0 y 1 fallan uno y a falla ambos. Tiene dos complementos."
    }
  ]
});
