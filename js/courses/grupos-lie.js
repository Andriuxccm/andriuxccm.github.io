import { esquemaAlgebra } from '../topics/esquemas-algebra.js';
import { cursoRama } from '../topics/curso-rama.js';

export default cursoRama({
  "id": "grupos-lie",
  "title": "Grupos de Lie y grupos topológicos",
  "subject": "math",
  "cover": "rotation",
  "tagline": "Simetrías continuas, tangentes, exponencial y corchete de matrices.",
  "description": "Aprende cómo un movimiento diminuto puede generar una familia entera de simetrías. Empieza con una rueda y acaba distinguiendo movimientos que conmutan de movimientos que solo lo parecen cerca de la identidad.",
  "lessons": [
    {
      widget: esquemaAlgebra('grupos-lie'),
      "id": "continuidad",
      "title": "Mover una simetría poco a poco",
      "idea": "Un grupo tiene una operación asociativa, identidad e inversos. Si además multiplicar e invertir son continuos tienes un grupo topológico. Un grupo de Lie posee una estructura de variedad suave de dimensión finita y ambas operaciones son suaves.",
      "pregunta": "Una rueda circular acepta cualquier ángulo de giro. ¿Dos giros muy cercanos a un cuarto de vuelta pueden estar muy cerca entre sí?",
      "opciones": [
        "Sí; la posición final cambia continuamente con el ángulo.",
        "No, cualquier par de giros distintos está separado por al menos 90°."
      ],
      "diagnostico": "Esa restricción corresponde a las simetrías de giro de un cuadrado, no a las del círculo.",
      "pasos": [
        "Mide el giro mediante su ángulo, identificando valores que difieren en 360°.",
        "Para componer suma los ángulos y para invertir cambia el signo. Ambas operaciones varían de forma suave sobre el círculo.",
        "Los giros de un cuadrado también forman un grupo de Lie si les das la topología discreta, pero de dimensión cero: no hay pequeños giros no triviales permitidos."
      ],
      "practica": "En el círculo, ¿qué giro representa el inverso de 350° en el intervalo de 0° a menos de 360°?",
      "respuesta": "10°",
      "solucion": "Al componer se llega a 360°, el mismo giro que la identidad. El salto de los números 359 a 0 no rompe la continuidad sobre el círculo.",
      "reto": "Las potencias de un giro de 120° forman un subgrupo del círculo. ¿Cuántos elementos tiene? ¿Qué dimensión tiene con la topología heredada?",
      "modelo": "Aparecen 0°, 120° y 240° y después se repiten. Cada elemento está aislado dentro del subgrupo, así que tiene dimensión cero."
    },
    {
      "id": "tangente",
      "title": "La velocidad en la identidad",
      "idea": "Una curva de simetrías R(t) que parte de la identidad tiene una velocidad inicial R′(0). El conjunto de tangentes a un grupo de Lie en la identidad es el espacio vectorial de su álgebra de Lie.",
      "pregunta": "Al girar el punto (1,0) muy despacio en sentido antihorario, ¿hacia dónde apunta su velocidad inicial?",
      "opciones": [
        "Hacia arriba, en la dirección (0,1).",
        "Hacia la derecha, en la dirección del radio."
      ],
      "diagnostico": "La distancia al centro permanece constante; una velocidad radial saliente la aumentaría al primer orden.",
      "pasos": [
        "Para ángulo t en radianes el punto es (cos t,sen t). Su derivada en cero es (0,1).",
        "La rotación completa actúa como R(t)(x,y)=(x cos t−y sen t,x sen t+y cos t).",
        "Al derivar en cero obtienes J(x,y)=(−y,x). Es el generador infinitesimal de ese giro; multiplicar t por una velocidad ω multiplica el generador por ω."
      ],
      "practica": "¿Qué velocidad tiene al inicio el punto (0,2) si el ángulo crece a 3 radianes por segundo?",
      "respuesta": "(−6,0)",
      "solucion": "J(0,2)=(−2,0), y la velocidad angular multiplica por 3.",
      "reto": "Una familia de matrices ortogonales cumple R(0)=I y R(t)ᵀR(t)=I. ¿Qué igualdad debe cumplir su velocidad A=R′(0)?",
      "modelo": "Deriva ambos lados en cero. La regla del producto da AᵀI+IᵀA=0, es decir, Aᵀ=−A. Las velocidades son matrices antisimétricas."
    },
    {
      "id": "exponencial",
      actividades: [
        {
          "type": "numeric",
          "title": "Compón dos instantes",
          "prompt": "La aplicación N manda (x,y) a (y,0), y N²=0. Si primero aplicas exp(2N) y luego exp(3N) a (0,1), ¿cuánto vale la primera coordenada final?",
          "answer": 5,
          "wrong": [
            {
              "v": 6,
              "why": "Los dos tiempos se suman. El término que contendría su producto multiplica a N², que vale cero."
            },
            {
              "v": 3,
              "why": "Ese sería el resultado al aplicar solo el segundo movimiento al vector inicial."
            }
          ],
          "explain": "La serie exponencial queda I+tN. En el primer tramo (0,1) pasa a (2,1). En el segundo, a (2+3·1,1)=(5,1)."
        }
      ],
      "title": "Recuperar el movimiento",
      "idea": "Para una matriz A se define exp(tA)=I+tA+(tA)²/2!+… . Esta curva parte de I, tiene velocidad inicial A y satisface exp(sA)exp(tA)=exp((s+t)A).",
      "pregunta": "Si el generador es la matriz cero, ¿la exponencial es la matriz cero?",
      "opciones": [
        "No, es I.",
        "Sí, todos los términos se anulan."
      ],
      "diagnostico": "Solo se anulan los términos de grado positivo. La identidad es el término constante.",
      "pasos": [
        "Para J(x,y)=(−y,x), J²=−I, J³=−J y J⁴=I.",
        "Agrupa en la serie los términos pares: dan I cos(t). Los impares dan J sen(t).",
        "Así exp(tJ) es precisamente la rotación por t radianes. La misma rotación corresponde a varios valores de t."
      ],
      "practica": "Si N(x,y)=(y,0), ¿cuánto es exp(tN)?",
      "respuesta": "I+tN",
      "solucion": "Aplicar N dos veces da cero. Por eso desaparecen los términos de orden dos y mayores.",
      "reto": "En el plano, J(x,y)=(−y,x). Las curvas exp(tJ) y exp(3tJ) parten de la identidad I. ¿Cuánto tarda cada curva en regresar por primera vez a I después de t=0?",
      "modelo": "Para exp(tJ) el ángulo es t y tarda 2π. Para exp(3tJ) es 3t y tarda 2π/3. El tiempo mide el parámetro de la curva."
    },
    {
      "id": "corchete",
      "title": "Detectar un orden que importa",
      "idea": "En un grupo de matrices, el corchete del álgebra de Lie es [A,B]=AB−BA. Resume la primera desviación conjunta del orden de dos movimientos pequeños. El grupo puede tener elementos no conmutativos.",
      "pregunta": "Si A y B son matrices diagonales, ¿qué vale [A,B]?",
      "opciones": [
        "Cero.",
        "La diagonal de AB."
      ],
      "diagnostico": "Ambos productos tienen las mismas entradas y al restarlos se anulan.",
      "pasos": [
        "Sea A=diag(1,0) y sea B(x,y)=(y,0).",
        "AB(x,y)=(y,0), pero BA(x,y)=(0,0), de modo que [A,B]=B.",
        "En exp(tA)exp(sB)−exp(sB)exp(tA), los términos lineales se cancelan. El término mixto de menor grado es ts[A,B]."
      ],
      "practica": "Para los mismos A y B, ¿qué vale [B,A]?",
      "respuesta": "−B",
      "solucion": "Invertir el orden de los factores invierte el signo de su diferencia.",
      "reto": "Sean A(x,y)=(y,0) y B(x,y)=(0,x). Calcula el corchete y decide si sus movimientos infinitesimales conmutan.",
      "modelo": "AB(x,y)=(x,0) y BA(x,y)=(0,y). El corchete es (x,−y), que no es el operador cero. Hay un efecto del orden al nivel infinitesimal."
    },
    {
      "id": "recubrimiento",
      "title": "Pasar de lo local a lo global",
      "idea": "Un homomorfismo continuo respeta la operación. El mapa de la recta de ángulos al círculo envía t a la rotación por t radianes. Cerca de cero cada pequeño giro tiene un único pequeño ángulo, aunque globalmente se repitan.",
      "pregunta": "Si dos grupos tienen la misma dimensión y la misma regla infinitesimal, ¿deben ser globalmente iguales?",
      "opciones": [
        "No; la recta aditiva y el círculo difieren en sus vueltas.",
        "Sí, conocer una pequeña vecindad fija toda la topología."
      ],
      "diagnostico": "Sobre la recta no se identifican t y t+2π. En el círculo representan el mismo giro.",
      "pasos": [
        "Suma dos ángulos en la recta y luego toma la rotación: obtienes lo mismo que componer los giros.",
        "La imagen cubre todo el círculo. El núcleo son los ángulos que dan identidad, múltiplos enteros de 2π.",
        "Al identificar t con t+2πk obtienes el círculo como cociente de la recta. Localmente el álgebra de Lie de ambos es una recta con corchete cero."
      ],
      "practica": "En el círculo, el mapa que duplica cada ángulo, ¿cuántas preimágenes tiene la identidad?",
      "respuesta": "Dos",
      "solucion": "Los ángulos de partida son 0 y π módulo 2π. Ambos dan una vuelta entera o ninguna tras duplicar.",
      "reto": "Un sensor solo registra la orientación final de una rueda en un instante. ¿Puede reconstruir el total de vueltas desde una orientación inicial conocida?",
      "modelo": "Solo obtiene el cambio angular módulo 2π. Los valores que difieren en un número entero de vueltas comparten la lectura; un historial continuo adicional puede distinguirlos."
    }
  ]
});
