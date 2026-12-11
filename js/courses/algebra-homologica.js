import { esquemaAlgebra } from '../topics/esquemas-algebra.js';
import { cursoRama } from '../topics/curso-rama.js';

export default cursoRama({
  "id": "algebra-homologica",
  "title": "Álgebra homológica",
  "subject": "math",
  "cover": "topology",
  "tagline": "Complejos de cadenas, homología, exactitud, aplicaciones inducidas y torsión.",
  "description": "Empieza con flechas en un triángulo. Descubre qué recorridos forman ciclos, cuáles son bordes y por qué algunas operaciones pierden información de una sucesión exacta.",
  "lessons": [
    {
      widget: esquemaAlgebra('algebra-homologica'),
      "id": "frontera",
      "title": "El borde de un recorrido",
      "idea": "Una cadena de aristas es una suma con coeficientes enteros de segmentos orientados. Su borde ∂ es la suma de los puntos de llegada menos los de partida, contando multiplicidades.",
      "pregunta": "Si recorres A→B y luego B→C, ¿aparece B en el borde total?",
      "opciones": [
        "No; una llegada y una salida se cancelan.",
        "Sí, porque pasaste por B."
      ],
      "diagnostico": "La cadena recuerda el paso por B. El borde solo conserva el balance de extremos.",
      "pasos": [
        "Para la arista AB orientada hacia B, escribe ∂AB=B−A.",
        "Suma ∂AB y ∂BC: (B−A)+(C−B)=C−A.",
        "Si añades CA, el borde total es cero. Una cadena con borde cero se llama ciclo."
      ],
      "practica": "Calcula el borde de 2AB−AC, con aristas dirigidas del primer vértice al segundo.",
      "respuesta": "2B−A−C",
      "solucion": "Expande 2(B−A)−(C−A) y reúne vértices.",
      "reto": "Dos aristas distintas e y f van de P a Q. Una cadena vale ae+bf. ¿Cuándo es un ciclo, si P y Q son distintos?",
      "modelo": "El borde es (a+b)(Q−P). Se anula exactamente si b=−a. Todos los ciclos son múltiplos de e−f."
    },
    {
      "id": "cociente",
      "title": "Distinguir ciclos de bordes",
      "idea": "En un complejo las aplicaciones de borde consecutivas cumplen ∂∂=0. En grado n, los ciclos forman el núcleo del borde que sale y los bordes la imagen del que entra. La homología Hₙ es el cociente ciclos/bordes.",
      "pregunta": "Al pegar una cara triangular sobre todo el contorno AB+BC+CA, ¿sigue ese contorno siendo un ciclo?",
      "opciones": [
        "Sí, pero pasa a ser además un borde.",
        "No, al pegar la cara aparecen extremos."
      ],
      "diagnostico": "El contorno sigue cerrado. Lo nuevo es una cara de la que ahora es borde.",
      "pasos": [
        "Sin cara, los ciclos de la red triangular son los múltiplos de su vuelta orientada.",
        "No hay bordes de caras; por tanto H₁ se identifica con los enteros, una copia por número de vueltas.",
        "Al añadir una cara cuyo borde es una vuelta, todos los ciclos son bordes y H₁ pasa a cero."
      ],
      "practica": "Un complejo tiene un vértice, un lazo e y una cara de borde 3e. ¿Cuántas clases distintas tiene H₁?",
      "respuesta": "Tres",
      "solucion": "Todos los múltiplos de e son ciclos. Se identifican los que difieren en un múltiplo de 3e, dando Z/3Z.",
      "reto": "En otro complejo los ciclos son todos los pares (a,b) de enteros y los bordes son los múltiplos de (1,0). ¿Qué registra la homología?",
      "modelo": "La coordenada a se puede modificar arbitrariamente añadiendo un borde. La b permanece fija y admite cualquier entero. La homología es una copia de Z."
    },
    {
      "id": "exactitud",
      actividades: [
        {
          "type": "mcq",
          "title": "Encuentra una clase perdida",
          "prompt": "En ℝ→ℝ³→ℝ la primera flecha envía t a (t,t,0) y la segunda envía (x,y,z) a z. ¿Cuál de estos vectores representa una clase de homología no nula en el medio?",
          "choices": [
            {
              "t": "(0,0,1)",
              "why": "La segunda flecha lo envía a 1. Para representar una clase tiene que estar en el núcleo."
            },
            {
              "t": "(1,0,0)",
              "ok": true
            },
            {
              "t": "(1,1,0)",
              "why": "Este vector procede de t=1. Una imagen representa la clase cero."
            }
          ],
          "explain": "(1,0,0) cae en el núcleo porque z=0. Carece de preimagen por la primera flecha, porque no tiene sus dos primeras coordenadas iguales."
        }
      ],
      "title": "Qué significa llegar al núcleo",
      "idea": "Una sucesión A→B→C es exacta en B cuando la imagen de A coincide con el núcleo de la flecha que sale de B. Tener solo imagen contenida en el núcleo define la condición de complejo, más débil.",
      "pregunta": "La composición de dos flechas vale cero. ¿Demuestra eso la exactitud en el medio?",
      "opciones": [
        "No, quizá falten elementos del núcleo por alcanzar.",
        "Sí, porque todo lo que llega se anula."
      ],
      "diagnostico": "Aún falta demostrar que todo lo que se anula llega por la primera flecha.",
      "pasos": [
        "Mira Z→Z→Z/2Z, primero multiplicar por 2 y después tomar el resto módulo 2.",
        "Las imágenes de la primera son los enteros pares. Los elementos que anula la segunda son también todos los pares.",
        "Como la primera es inyectiva y la segunda sobreyectiva, al añadir ceros en los extremos obtienes una sucesión exacta corta."
      ],
      "practica": "Si ahora la primera flecha multiplica por 4, ¿qué ocurre en el medio?",
      "respuesta": "Ya no hay exactitud",
      "solucion": "El núcleo sigue siendo 2Z pero la imagen solo es 4Z. El entero 2 pertenece al núcleo y no a la imagen.",
      "reto": "En Z→Z→Z/6Z la primera flecha multiplica por 18 y la segunda toma el resto módulo 6. ¿Qué homología hay en el medio?",
      "modelo": "Los ciclos son 6Z y los bordes 18Z. Las clases tienen representantes 0, 6 y 12. La homología es cíclica de orden tres."
    },
    {
      "id": "inducidas",
      "title": "Transportar clases de ciclos",
      "idea": "Una aplicación de cadenas conmuta con los bordes. Por eso lleva ciclos a ciclos y bordes a bordes. Puede entonces actuar sobre las clases de homología.",
      "pregunta": "Si dos ciclos se diferencian en el borde de una cara, ¿puede una aplicación de cadenas enviarlos a clases distintas?",
      "opciones": [
        "No, sus imágenes también difieren en un borde.",
        "Sí, basta con estirar una de las aristas."
      ],
      "diagnostico": "La condición de conmutar con ∂ transforma su diferencia en el borde de la imagen de la cara.",
      "pasos": [
        "En el complejo con H₁=Z/3Z anterior, considera enviar e a 2e y la cara F a 2F.",
        "Comprueba la compatibilidad: ∂(2F)=6e y la imagen de ∂F=3e también es 6e.",
        "Por ello en H₁ la clase de una vuelta pasa al resto 2, y la de dos vueltas al resto 1."
      ],
      "practica": "En ese mismo complejo, ¿puedes enviar e a e y F a 0 y conservar los bordes?",
      "respuesta": "No",
      "solucion": "La imagen de ∂F sería 3e como cadena, mientras que el borde de 0 es 0. La comprobación se hace sobre cadenas antes de tomar clases.",
      "reto": "En un complejo con H₁=Z/4Z una aplicación induce multiplicación por 2. Indica qué clases tienen imagen cero y qué clases aparecen como imágenes.",
      "modelo": "Los restos 0 y 2 se envían a cero. Las imágenes de los cuatro restos son 0,2,0,2, de modo que la imagen es {0,2}."
    },
    {
      "id": "tensor",
      "title": "Detectar una pérdida de exactitud",
      "idea": "Tensorizar un grupo abeliano M con Z/nZ produce M/nM: permite calcular como si n veces cualquier elemento fuera cero. A veces una flecha inyectiva pierde esa propiedad al tensorizar.",
      "pregunta": "Multiplicar por 2 en Z es inyectivo. ¿También lo es multiplicar por 2 en Z/2Z?",
      "opciones": [
        "No, los dos restos se envían a cero.",
        "Sí, porque la fórmula es la misma."
      ],
      "diagnostico": "La fórmula permanece, pero ahora 2 representa cero.",
      "pasos": [
        "Parte de la resolución 0→Z→Z→Z/2Z→0, con flecha central multiplicar por 2.",
        "Tensoriza sus dos copias libres de Z con Z/2Z. El mapa resultante Z/2Z→Z/2Z vale cero.",
        "El núcleo que aparece es todo Z/2Z. En esta resolución calcula Tor₁(Z/2Z,Z/2Z), una forma de medir esa pérdida."
      ],
      "practica": "Si en esa misma resolución tensorizas con Z/3Z, ¿qué núcleo aparece en el mapa de multiplicación por 2?",
      "respuesta": "Solo cero",
      "solucion": "Módulo 3 las imágenes de 0,1,2 son 0,2,1. El mapa sigue siendo inyectivo y ese Tor₁ se anula.",
      "reto": "La resolución de Z/4Z tiene flecha multiplicar por 4 entre dos copias de Z. ¿Qué grupo aparece en el grado uno tras tensorizar con Z/6Z?",
      "modelo": "En el nuevo mapa 4x=0 módulo 6 para x=0 y x=3. El núcleo tiene dos elementos y es isomorfo a Z/2Z."
    }
  ]
});
