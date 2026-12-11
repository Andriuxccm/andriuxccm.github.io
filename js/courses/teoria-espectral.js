import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "teoria-espectral",
  "title": "Teoría espectral: observar, invertir y descomponer operadores",
  "subject": "math",
  "cover": "linalg",
  "tagline": "De las direcciones propias de una matriz al espectro continuo de un operador sobre funciones.",
  "description": "Investiga qué ocurre al intentar invertir A−λI. Un fallo de inversión puede dejar una dirección inmóvil o aparecer sin que exista un solo vector propio.",
  "lessons": [
    {
      "id": "propios",
      "title": "Qué direcciones conserva una transformación",
      "idea": "Un vector propio v≠0 cumple Av=λv. El escalar λ es su valor propio y el conjunto de sus vectores propios junto con el cero forma un subespacio propio. Supondremos espacios complejos, aunque los ejemplos iniciales sean reales.",
      "pregunta": "Al aplicar A(x,y)=(2x,3y), ¿todo vector conserva su dirección?",
      "opciones": [
        "No, los ejes son direcciones propias pero (1,1) pasa a (2,3).",
        "Sí, la matriz es diagonal."
      ],
      "diagnostico": "Las dos componentes se amplifican por factores distintos.",
      "pasos": [
        "Para (x,y) de valor propio 2, las ecuaciones son 2x=2x y 3y=2y. La segunda fuerza y=0. El primer eje es ese subespacio.",
        "Al probar λ=3 aparece el segundo eje. La suma de los dos subespacios reconstruye cualquier (x,y). Esta descomposición será útil para calcular funciones de A."
      ],
      "practica": "Para B(x,y)=(4x,4y), ¿qué direcciones son propias?",
      "respuesta": "Todas las direcciones.",
      "solucion": "Cada vector no nulo se multiplica por 4.",
      "reto": "Una matriz satisface Ae₁=e₂ y Ae₂=e₁. ¿Tiene vectores propios reales aunque ninguno de los dos ejes lo sea?",
      "modelo": "Sí. A(1,1)=(1,1) y A(1,−1)=−(1,−1). Los valores son 1 y −1.",
      "widget": {kind:'figure',w:360,h:175,label:'Un vector (1,1) y su imagen (2,3) por la matriz diagonal de entradas dos y tres.',draw:({s})=>[
 s('path',{d:'M50 145H325 M56 153V12',stroke:'var(--ink)',fill:'none'}),
 s('path',{d:'M56 145L116 105 M109 106L116 105L112 112',stroke:'var(--coral)','stroke-width':4,fill:'none'}),
 s('path',{d:'M56 145L176 25 M166 28L176 25L173 36',stroke:'var(--blue)','stroke-width':4,fill:'none'}),
 s('text',{x:127,y:113,fill:'var(--ink)',text:'(1,1)'}),s('text',{x:185,y:34,fill:'var(--ink)',text:'(2,3)'})]}
    },
    {
      "id": "resolvente",
      "actividades": [
        {
          "type": "numeric",
          "title": "¿Cuánto crece el error?",
          "prompt": "En R² con la norma euclídea, A es diagonal con entradas 2 y 5. ¿Cuál es la norma del operador inverso de A − 2,25I?",
          "answer": 4,
          "wrong": [
            {
              "v": 0.25,
              "why": "0,25 es la distancia al valor propio más cercano. El inverso amplifica por su recíproco."
            },
            {
              "v": -4,
              "why": "Una de las entradas diagonales del inverso es −4. La norma mide el factor máximo en valor absoluto."
            }
          ],
          "hint": "Resta 2,25 en cada entrada, invierte ambas y compara sus valores absolutos.",
          "explain": "A − 2,25I tiene entradas −0,25 y 2,75. El inverso multiplica las coordenadas por −4 y 4/11. Su mayor factor absoluto es 4 y se alcanza en la primera dirección."
        }
      ],
      "title": "Invertir cerca de una resonancia",
      "idea": "Para un operador acotado A en un espacio de Banach, el espectro es el conjunto de λ donde A−λI no tiene inversa acotada definida en todo el espacio. Fuera del espectro está el conjunto resolvente.",
      "pregunta": "¿Se puede invertir A−2I si A(x,y)=(2x,3y)?",
      "opciones": [
        "No, pierde la componente horizontal.",
        "Sí, porque 2 y 3 son distintos entre sí."
      ],
      "diagnostico": "A−2I transforma (x,y) en (0,y), así que muchas entradas tienen la misma salida.",
      "pasos": [
        "Con A diagonal (2,3) la inversa de A−λI divide las componentes por 2−λ y 3−λ. Para λ=1,99 la primera división multiplica por 100.",
        "Cerca de un valor propio, pequeñas perturbaciones en los datos pueden amplificarse mucho. En la norma euclídea la norma de esta inversa diagonal es el máximo de los dos factores absolutos."
      ],
      calculo: {"answer": 10},
      "practica": "Si λ=3,1 en este ejemplo, ¿qué tamaño tiene la amplificación máxima?",
      "respuesta": "10.",
      "solucion": "La componente vertical se divide entre −0,1. El otro factor tiene magnitud 1/1,1.",
      "reto": "Un sistema (A−2I)x=b con A=diag(2,5) tiene b=(0,6). ¿Hay solución única, ninguna o varias? ¿Qué cambia para b=(1,6)?",
      "modelo": "Primero queda 3x₂=6 y x₁ libre: hay infinitas soluciones. En el segundo aparece 0=1 en la primera componente y no hay solución."
    },
    {
      "id": "proyecciones",
      "title": "Medir cada componente espectral",
      "idea": "Para una matriz autoadjunta, el teorema espectral expresa A como suma de λPλ, donde Pλ es la proyección ortogonal sobre el subespacio de valor λ. En el caso complejo, autoadjunta significa igual a su transpuesta conjugada.",
      "pregunta": "Si A es una matriz real simétrica, ¿puedes elegir vectores propios ortonormales?",
      "opciones": [
        "Sí, existe una base ortonormal de vectores propios.",
        "Solo si todos los valores propios son distintos."
      ],
      "diagnostico": "Dentro de un subespacio con valor propio repetido también se puede elegir una base ortonormal.",
      "pasos": [
        "Para A(x,y)=(y,x), las direcciones (1,1) y (1,−1) son ortogonales. (4,2) se separa como (3,3)+(1,−1).",
        "La primera parte lleva valor 1 y la segunda −1. Tras aplicar A queda (3,3)−(1,−1)=(2,4). Para calcular A², ambas partes se multiplican por uno."
      ],
      "practica": "¿Cuál es la proyección de (2,6) sobre la dirección de valor 1 de esa matriz?",
      "respuesta": "(4,4).",
      "solucion": "El promedio de las dos coordenadas vale 4; el resto (−2,2) es perpendicular.",
      "reto": "Una matriz simétrica tiene solo los valores propios −1 y 1. ¿Puede A²v ser cero para algún vector v distinto de cero?",
      "modelo": "No. Cada componente espectral se multiplica por λ²=1. Se recupera v completo."
    },
    {
      "id": "continuo",
      "title": "Espectro sin vector propio",
      "idea": "En L² medimos el tamaño con la raíz de la integral del módulo al cuadrado. Mf=λf exige que f desaparezca donde x≠λ. Por eso este operador carece de valores propios.",
      "pregunta": "Para (Mf)(x)=xf(x) en L²[0,1], ¿basta concentrar una función en el único punto x=1/2 para obtener un vector no nulo en L²?",
      "opciones": [
        "No, un solo punto tiene medida cero.",
        "Sí, el valor de una función en un punto determina su norma L²."
      ],
      "diagnostico": "Las funciones se identifican en L² cuando coinciden salvo en un conjunto de medida cero.",
      "pasos": [
        "Para λ=1/2 elige funciones de norma 1 apoyadas en intervalos cada vez más cortos alrededor de 1/2. Si el radio es ε, la norma de (M−λI)f no supera ε.",
        "Una inversa acotada tendría que recuperar entradas de norma 1 a partir de salidas arbitrariamente pequeñas. Es imposible. En conjunto, el espectro es [0,1] y es continuo."
      ],
      "practica": "¿Se puede invertir M−2I de manera acotada?",
      "respuesta": "Sí.",
      "solucion": "Se divide por x−2 y en [0,1] su magnitud es al menos 1. La amplificación es como mucho 1.",
      "reto": "Una alumna concluye que λ=0 no pertenece al espectro de M porque Mf=0 solo admite f=0. ¿Qué falta en el argumento?",
      "modelo": "La inyectividad por sí sola no garantiza una inversa acotada sobre todo L². Vectores normalizados apoyados cerca de cero producen salidas casi nulas. Cero sí pertenece al espectro."
    },
    {
      "id": "compactos",
      "actividades": [
        {
          "type": "multi",
          "title": "¿Puede aparecer cero sin vector propio?",
          "prompt": "En el espacio de sucesiones de cuadrado sumable, T multiplica la coordenada n por 1/n. ¿Qué afirmaciones sobre 0 son válidas?",
          "choices": [
            {
              "t": "Está en el espectro de T.",
              "ok": true
            },
            {
              "t": "Ningún vector propio tiene valor propio 0.",
              "ok": true
            },
            {
              "t": "T tiene inversa acotada en todo el espacio.",
              "why": "Los vectores unitarios eₙ se reducen por un factor 1/n; recuperar su tamaño exigiría factores n sin cota."
            },
            {
              "t": "T envía a cero cada vector con solo un número finito de entradas no nulas.",
              "why": "Cada entrada se divide por un entero finito. Una entrada no nula sigue siendo no nula."
            }
          ],
          "explain": "Si Tx = 0, cada xₙ/n es cero y x = 0. Sin embargo, la norma de Teₙ es 1/n y tiende a cero. La inversión exigiría una amplificación sin cota. Así aparece espectro sin vector propio."
        }
      ],
      "title": "Valores que se acumulan en cero",
      "idea": "Un operador compacto lleva la bola unidad a un conjunto con clausura compacta. El teorema espectral para compactos autoadjuntos da una descomposición ortogonal en vectores propios, y los valores propios no nulos solo pueden acumularse en cero.",
      "pregunta": "En el espacio de sucesiones de cuadrado sumable, K multiplica la coordenada n por 1/n. ¿Alguna coordenada se multiplica por cero?",
      "opciones": [
        "No, los factores tienden a cero sin alcanzarlo.",
        "Sí, existe una última coordenada en el infinito."
      ],
      "diagnostico": "Los índices son naturales finitos y no existe un índice final.",
      "pasos": [
        "K se aproxima por truncaciones que conservan las primeras N coordenadas. El error en norma de operador es 1/(N+1), que tiende a cero; esto prueba compacidad.",
        "Los vectores básicos eₙ son propios con valores 1/n. Cero también está en el espectro: una inversa tendría que multiplicar por n, sin cota uniforme."
      ],
      calculo: {"answer": 0.1, "display": "1/10", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "¿Qué norma tiene el error si mantienes solo las primeras nueve coordenadas de K?",
      "respuesta": "1/10.",
      "solucion": "La coordenada omitida de mayor factor es la décima, y e₁₀ alcanza ese error.",
      "reto": "Un operador diagonal compacta las coordenadas multiplicando por 1/n². ¿Hay un procedimiento inverso estable en todo el espacio? ¿Puede una truncación a cinco coordenadas invertir los datos de esas cinco?",
      "modelo": "No hay inversa acotada global, pues se necesitarían factores n² sin límite. En las cinco primeras se pueden usar los factores 1,4,9,16,25, con amplificación máxima 25."
    }
  ]
});
