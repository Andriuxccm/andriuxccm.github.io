import { esquemaAlgebra } from '../topics/esquemas-algebra.js';
import { cursoRama } from '../topics/curso-rama.js';

export default cursoRama({
  "id": "teoria-k",
  "title": "Teoría K: diferencias estables de espacios",
  "subject": "math",
  "cover": "topology",
  "tagline": "Grupos de Grothendieck, fibrados, clases reducidas y proyectivos.",
  "description": "¿Por qué tiene sentido restar dos espacios vectoriales aunque no puedas quitar uno del otro? Construye la teoría K de un punto y de espacios sencillos a partir de sumas directas.",
  "lessons": [
    {
      widget: esquemaAlgebra('teoria-k'),
      "id": "diferencias",
      "title": "Construir una resta formal",
      "idea": "La suma directa reúne dos espacios vectoriales conservando sus coordenadas por separado. Sus dimensiones se suman. Para restar formalmente representa un entero por un par (a,b) de dimensiones y lee a−b.",
      "pregunta": "¿Cambiaría la diferencia formal de (5,2) si añades una recta en ambos lados?",
      "opciones": [
        "No, se transforma en (6,3).",
        "Sí, aumenta una unidad."
      ],
      "diagnostico": "Ambos términos aumentan por igual.",
      "pasos": [
        "Considera pares de naturales y declara (a,b) equivalente a (c,d) cuando a+d=c+b.",
        "Así (1,3) y (2,4) representan el mismo entero −2.",
        "Suma por componentes y cambia el orden de un par para obtener su inverso. Has construido el grupo de Grothendieck de los naturales."
      ],
      "practica": "¿Qué par representa la suma de (3,1) y (2,5)? ¿Cuál es su valor?",
      "respuesta": "(5,6), de valor −1",
      "solucion": "Suma las primeras entradas entre sí y luego las segundas. Cualquier par con diferencia −1 representa la misma clase.",
      "reto": "Un alumno afirma que el elemento representado por (0,4) es imposible porque no existe un espacio de dimensión negativa. ¿Qué objeto sí existe?",
      "modelo": "Existe el par de espacios de dimensiones 0 y 4 y su clase en el grupo de diferencias. Su rango virtual es −4 aunque ninguna dimensión ordinaria sea negativa."
    },
    {
      "id": "fibrados",
      "title": "Espacios que varían con el punto",
      "idea": "Un fibrado vectorial asigna un espacio vectorial a cada punto de una base. En cada entorno pequeño se ve como un producto del entorno por un espacio fijo. El producto puede dejar de existir al mirar toda la base.",
      "pregunta": "Compara una banda cilíndrica y una de Möbius como modelos de rectas sobre un círculo. ¿Se distinguen mirando solo un arco pequeño?",
      "opciones": [
        "No; en ese arco ambos modelos parecen un producto.",
        "Sí; la torsión se ve obligatoriamente en cada punto."
      ],
      "diagnostico": "La diferencia aparece al cerrar la vuelta y comparar las identificaciones de los extremos.",
      "pasos": [
        "Imagina una flecha no nula en cada recta. En un cilindro puedes elegir la misma dirección al recorrer una vuelta.",
        "En la banda de Möbius una coordenada t al principio se identifica con −t al final. Para que la elección sea continua, la coordenada debe pasar por cero.",
        "Una recta trivial admite una sección continua siempre no nula. La recta de Möbius no, por lo que ambos fibrados no son isomorfos."
      ],
      "practica": "Sobre dos puntos aislados, ¿puedes elegir dimensiones de fibra 1 y 3?",
      "respuesta": "Sí",
      "solucion": "El rango solo tiene que ser localmente constante; cada punto aislado es un entorno. No hay un camino que conecte ambos puntos.",
      "reto": "Un fibrado real tiene rango uno sobre un intervalo y posee una sección s continua que nunca vale cero. ¿Cómo construirías una coordenada en cada recta?",
      "modelo": "En el punto x todo vector se escribe de manera única como t·s(x). Esto proporciona la trivialización (x,t)↦t·s(x). La continuidad de la coordenada inversa se verifica en cualquier carta local."
    },
    {
      "id": "estable",
      actividades: [
        {
          "type": "mcq",
          "title": "Deshaz una suma estable",
          "prompt": "Sobre dos puntos aislados, la suma de una clase virtual X con (3,1) tiene rangos (1,4). ¿Qué par corresponde a X?",
          "choices": [
            {
              "t": "(−2,3)",
              "ok": true
            },
            {
              "t": "(2,−3)",
              "why": "Con esos signos la suma sería (5,−2). Comprueba volviendo a sumar."
            },
            {
              "t": "No existe X, porque el primer rango sería negativo.",
              "why": "Las diferencias formales pueden tener rango negativo aunque un espacio vectorial ordinario tenga dimensión no negativa."
            }
          ],
          "explain": "Resta por separado en cada punto. Resulta (1−3,4−1)=(−2,3). Al añadir (3,1) recuperas (1,4)."
        }
      ],
      "title": "Igualdad después de sumar",
      "idea": "En KO⁰(X), la teoría K real sobre una base compacta, se forman diferencias de fibrados reales. La igualdad [E]−[F]=[G]−[H] significa que, tras añadir un mismo fibrado T, E⊕H⊕T es isomorfo a G⊕F⊕T.",
      "pregunta": "Si dos clases tienen rangos virtuales distintos en un punto, ¿pueden ser iguales?",
      "opciones": [
        "No; sumar la misma fibra en ambos lados conserva la diferencia de rangos.",
        "Sí; basta añadir un espacio grande."
      ],
      "diagnostico": "Agregar el mismo número a dos dimensiones desiguales no las iguala.",
      "pasos": [
        "En un punto todos los espacios reales de igual dimensión son isomorfos. Por eso KO⁰ de un punto es Z.",
        "Para una base con dos puntos aislados hay una dimensión independiente en cada uno; sale Z×Z.",
        "La pareja de rangos (−1,3) puede realizarse como diferencia (0,3)−(1,0)."
      ],
      "practica": "¿Cuál es la clase de (3,1)−(1,4) sobre dos puntos?",
      "respuesta": "(2,−3)",
      "solucion": "En cada componente se restan sus propias dimensiones.",
      "reto": "Dos fibrados reales sobre un círculo tienen el mismo rango. ¿Ese dato demuestra que son isomorfos?",
      "modelo": "No. La recta trivial y la de Möbius tienen rango uno, pero solo la primera admite una sección continua sin ceros. El rango por sí solo pierde cómo se pegan las fibras."
    },
    {
      "id": "reducida",
      "title": "Separar rango y torsión",
      "idea": "En una base conexa con punto elegido, el grupo reducido es el núcleo de la aplicación que toma el rango virtual en ese punto. Una clase de rango cero puede contener información geométrica.",
      "pregunta": "Si L es la recta de Möbius y 1 es la recta trivial, ¿qué rango virtual tiene [L]−[1]?",
      "opciones": [
        "Cero.",
        "Dos, pues intervienen dos rectas."
      ],
      "diagnostico": "La diferencia toma un rango con signo negativo.",
      "pasos": [
        "El pegado de L cambia el signo de su coordenada. En L⊕L el pegado en el plano es −I, un giro de 180°.",
        "A lo largo de la vuelta puedes girar el marco continuamente de I a −I. El marco encaja al cierre, por lo que L⊕L es trivial de rango dos.",
        "Así 2([L]−[1])=0. La clase individual no es cero: si L⊕T y 1⊕T fueran isomorfos, sus líneas determinantes darían L⊗det(T)≅det(T); al tensorizar por la línea dual se obtendría L trivial. Aquí det(T) es la línea de volúmenes orientados de T."
      ],
      "practica": "Si x=[L]−[1], ¿cuánto es 5x?",
      "respuesta": "x",
      "solucion": "Como 2x=0, cuatro copias suman cero y queda una.",
      "reto": "En la teoría K compleja de dos puntos aislados, una clase se indica por su rango virtual entero en cada punto. Elige el primero como punto base. ¿Qué clases forman el grupo reducido y a qué grupo se parece?",
      "modelo": "Evaluar en el primero envía (a,b) a a. El núcleo consta de (0,b), una copia de Z. El rango en el punto no elegido sigue siendo libre."
    },
    {
      "id": "proyectivos",
      "title": "De fibrados a módulos proyectivos",
      "idea": "El grupo algebraico K₀(R) toma diferencias de módulos proyectivos finitamente generados. Un proyectivo de este tipo aparece como sumando directo de un módulo libre finito. Una proyección P con P²=P separa imagen y núcleo.",
      "pregunta": "La proyección P(x,y)=(x,0) sobre un plano, ¿qué dos piezas separa?",
      "opciones": [
        "El eje horizontal como imagen y el vertical como núcleo.",
        "Dos copias del mismo eje horizontal."
      ],
      "diagnostico": "El núcleo contiene los vectores que terminan en cero.",
      "pasos": [
        "Todo vector se descompone como Pv+(v−Pv). La segunda pieza va al núcleo porque P²=P.",
        "Para el anillo R=ℝ×ℝ, los elementos e=(1,0) y f=(0,1) satisfacen e²=e, f²=f, ef=0 y e+f=1.",
        "El módulo R es la suma directa de eR y fR. En K₀ eso da [R]=[eR]+[fR]; cada módulo sobre este producto se separa en sus dos componentes."
      ],
      "practica": "Si un módulo tiene dimensiones de componentes (2,1), ¿es libre sobre ℝ×ℝ?",
      "respuesta": "No",
      "solucion": "Un módulo libre de rango n tiene componentes de dimensiones (n,n). Sin embargo (2,1) sí es proyectivo al ser suma de copias de eR y fR.",
      "reto": "En K₀(ℝ×ℝ), un módulo proyectivo P tiene componentes de dimensiones (3,2). ¿Qué módulo proyectivo debes añadirle para que la suma sea libre de rango 3?",
      "modelo": "El libre de rango 3 tiene dimensiones (3,3). Falta (0,1), representado por fR. Al añadirlo ambas componentes tienen dimensión 3."
    }
  ]
});
