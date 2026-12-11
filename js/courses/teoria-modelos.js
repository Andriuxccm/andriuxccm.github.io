import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "teoria-modelos",
  "title": "Teoría de modelos",
  "cover": "logic",
  "subject": "math",
  "tagline": "¿Cómo sabe una fórmula de qué mundo está hablando?",
  "description": "Interpreta un lenguaje en redes finitas, construye contraejemplos y llega a la compacidad y a los modelos no estándar. Bastan nociones de conjuntos y divisibilidad.",
  "lessons": [
    {
      "id": "estructura",
      widget: {kind:'figure',w:320,h:125,label:'Tres nodos A, B y C. Una flecha va de A a B y otra de B a C. De C no parte ninguna.',draw:({s})=>[
 ...[82,177].map(x=>s('path',{d:'M'+x+' 60h54m-11 -7l11 7l-11 7',fill:'none',stroke:'var(--blue)','stroke-width':3})),
 ...['A','B','C'].flatMap((t,i)=>[s('circle',{cx:59+i*95,cy:60,r:18,fill:'var(--teal-soft)',stroke:'var(--teal)','stroke-width':3}),s('text',{x:59+i*95,y:66,'text-anchor':'middle',fill:'var(--ink)',text:t})])
]},
      "title": "El mismo alfabeto, dos mundos",
      "idea": "Un lenguaje fija símbolos, por ejemplo una relación binaria R. Una estructura elige un conjunto de objetos y qué pares cumplen R. Un modelo de una oración es una estructura donde esa oración se cumple.",
      "pregunta": "En una red con A→B y B→C como únicas flechas, ¿es verdad «cada nodo tiene una salida»?",
      "opciones": [
        "No, C carece de salida",
        "Sí, hay flechas en la red"
      ],
      "diagnostico": "Que exista alguna flecha no garantiza una salida para todos los nodos. Mira a C.",
      "pasos": [
        "Traduce la oración como ∀x ∃y R(x,y). El símbolo ∀ exige revisar cada x y ∃ pide al menos un y para ese x.",
        "En A sirve B y en B sirve C. Para C no hay testigo y la oración falla.",
        "Añade C→A. Ahora cada nodo tiene un sucesor, aunque no hay un solo sucesor común a todos."
      ],
      "practica": "¿En esa nueva red triangular vale ∃y ∀x R(x,y)?",
      "respuesta": "No.",
      "solucion": "Cada nodo recibe una sola flecha. Ninguno recibe de todos. Cambiar el orden de los cuantificadores cambia lo que se pide.",
      "reto": "Una red tiene nodos 1,2 y solo las flechas 1→2 y 2→2. Decide si cada nodo tiene salida y si hay un nodo que recibe de todos.",
      "modelo": "Ambas afirmaciones valen. El nodo 2 sirve como destino desde cualquier nodo, incluido él mismo."
    },
    {
      "id": "teorias",
      "title": "Qué fuerza un conjunto de axiomas",
      "idea": "Una teoría es un conjunto de oraciones. Una consecuencia lógica debe valer en todos sus modelos. Para refutar una supuesta consecuencia basta construir un modelo de los axiomas donde falle.",
      "pregunta": "Si R es simétrica, ¿tiene que ser reflexiva?",
      "opciones": [
        "No, una arista en los dos sentidos puede carecer de bucles",
        "Sí, al invertir el sentido se obtiene un bucle"
      ],
      "diagnostico": "La simetría intercambia las dos posiciones del mismo par. Por sí sola nunca exige R(a,a).",
      "pasos": [
        "Usa dos nodos a,b y declara R(a,b) y R(b,a) como únicos pares verdaderos.",
        "Comprueba la simetría par por par. Cada flecha tiene su inversa.",
        "La reflexividad exigiría R(a,a) y R(b,b). Ambas faltan, así que los axiomas de simetría no implican reflexividad."
      ],
      "practica": "¿Una relación reflexiva tiene que ser simétrica? Da una estructura finita que decida la pregunta.",
      "respuesta": "No; dos bucles y una flecha entre nodos en un solo sentido bastan.",
      "solucion": "Conserva R(a,a) y R(b,b). Añade R(a,b) y omite R(b,a). Siguen presentes todos los bucles.",
      "reto": "Una relación cumple que es transitiva y que hay una flecha desde a hasta b y otra desde b hasta c. ¿Puede fallar R(a,c)? ¿Se deduce R(c,a)?",
      "modelo": "R(a,c) es obligatoria por transitividad. La inversa puede faltar: la relación formada solo por a→b, b→c y a→c ya es transitiva."
    },
    {
      "id": "isomorfismos",
      actividades: [
        {
          "type": "mcq",
          "title": "Comprueba una propuesta de renombrado",
          "prompt": "Una red tiene solo A→B y B→C. Otra tiene solo 1→3 y 3→2. ¿Qué cambio de nombres respeta exactamente las flechas?",
          "choices": [
            {
              "t": "A↦1, B↦3, C↦2",
              "ok": true
            },
            {
              "t": "A↦2, B↦3, C↦1",
              "why": "A→B obligaría a encontrar 2→3, que no está en la segunda red."
            },
            {
              "t": "A↦1, B↦2, C↦3",
              "why": "A→B pasaría a 1→2, una flecha ausente."
            }
          ],
          "explain": "B recibe y emite una flecha, como el nodo 3. El origen A corresponde a 1 y el destino C a 2. La biyección transforma las dos flechas exactamente en las indicadas."
        }
      ],
      "title": "Renombrar sin cambiar la estructura",
      "idea": "Un isomorfismo es una biyección que conserva e identifica las relaciones en ambos sentidos. También debe respetar constantes y funciones si forman parte del lenguaje.",
      "pregunta": "Cambias los nombres A,B,C de un ciclo dirigido a 7,9,2 conservando las flechas. ¿Puede una oración escrita solo con R e igualdad detectar el cambio?",
      "opciones": [
        "No",
        "Sí, los números son mayores que las letras"
      ],
      "diagnostico": "El lenguaje no contiene nombres ni un orden para esos rótulos. Una biyección que respete las flechas transporta cualquier testigo.",
      "pasos": [
        "Envía A a 7, B a 9 y C a 2. La flecha A→B corresponde a 7→9.",
        "Comprueba cada flecha y también que un par sin flecha siga sin flecha.",
        "Las condiciones atómicas se preservan. Para ∃ transportas el testigo con la biyección; para ∀ haces la comprobación en todos los objetos del otro mundo."
      ],
      "practica": "Dos estructuras tienen tres nodos cada una. En una todos tienen bucle y en la otra solo dos. ¿Pueden ser isomorfas?",
      "respuesta": "No.",
      "solucion": "La oración ∀x R(x,x) vale solo en la primera. Ninguna biyección que preserve R puede convertir tres bucles en dos.",
      "reto": "Una red es un ciclo dirigido de cuatro nodos; otra son dos parejas separadas con flechas en ambos sentidos dentro de cada pareja. Cada nodo tiene una entrada y una salida. ¿Podrían ser isomorfas?",
      "modelo": "No. En la segunda hay dos nodos distintos con flechas en ambos sentidos entre ellos. En el ciclo dirigido de longitud cuatro, ninguna arista vuelve inmediatamente sobre sí misma."
    },
    {
      "id": "definibilidad",
      "title": "Lo que un lenguaje puede distinguir",
      "idea": "Un automorfismo es un isomorfismo de una estructura consigo misma. Un conjunto definible sin parámetros por una fórmula con una variable queda fijo como conjunto bajo todo automorfismo.",
      "pregunta": "En un triángulo dirigido sin etiquetas, ¿puede una fórmula señalar un único vértice concreto sin nombrarlo?",
      "opciones": [
        "No",
        "Sí, elige el de arriba en el dibujo"
      ],
      "diagnostico": "La posición en la página no pertenece al lenguaje. Girar el ciclo mueve cualquier nodo al siguiente y conserva todas las flechas.",
      "pasos": [
        "Supón que una fórmula φ señala solo A.",
        "La rotación que lleva A a B es un automorfismo. Tiene que conservar la verdad de φ.",
        "Entonces también señala B, una contradicción. Si añades una constante c interpretada por A, la fórmula x=c sí lo señala."
      ],
      "practica": "En la cadena A→B→C, ¿cómo puedes señalar A sin nombrarlo?",
      "respuesta": "Con la fórmula «x no tiene ninguna flecha entrante».",
      "solucion": "A es el único nodo que cumple ¬∃y R(y,x). La dirección de las flechas forma parte de la estructura.",
      "reto": "En un lenguaje que solo tiene igualdad, el universo contiene cuatro elementos y no hay constantes. ¿Puede definirse sin parámetros un conjunto con exactamente dos de ellos?",
      "modelo": "No. Cualquier permutación es un automorfismo. Puedes intercambiar un miembro del supuesto conjunto con un elemento exterior, lo que contradice su invariancia."
    },
    {
      "id": "compacidad",
      "title": "De pruebas finitas a un modelo infinito",
      "idea": "El teorema de compacidad de la lógica de primer orden dice que una teoría tiene modelo si cada parte finita tiene modelo. No asegura que el mismo modelo finito sirva para todas esas partes.",
      "pregunta": "Si para cada n añades «hay al menos n objetos», ¿puede una estructura finita cumplir la teoría entera?",
      "opciones": [
        "No",
        "Sí, basta elegir el mayor de todos los n"
      ],
      "diagnostico": "Ningún entero es el mayor de todos los naturales. Una estructura de tamaño k falla para n=k+1.",
      "pasos": [
        "Una sublista finita solo llega hasta algún número N. Un conjunto de tamaño N satisface esas condiciones.",
        "La teoría completa tiene modelos infinitos. Para ver algo más fuerte, añade al lenguaje de los naturales un símbolo c y las condiciones c>0, c>1, c>2… junto a todas las oraciones verdaderas de la aritmética usual.",
        "Cada fragmento finito se realiza con un natural suficientemente grande. Compacidad da un modelo de todo el conjunto: contiene un elemento mayor que cada numeral estándar."
      ],
      "practica": "En ese modelo, ¿afirma la teoría que c sea mayor que absolutamente todos los elementos del modelo?",
      "respuesta": "No.",
      "solucion": "Solo hay una condición por cada numeral estándar. El propio c+1 sigue siendo mayor que c.",
      "reto": "Alguien propone una teoría de primer orden cuyos modelos son exactamente todos los grafos finitos y que admite grafos arbitrariamente grandes. ¿Puede funcionar?",
      "modelo": "Añade una oración por n que exija al menos n vértices. Cada subfamilia finita tiene un modelo de la teoría propuesta lo bastante grande. Por compacidad hay un modelo infinito que también satisface la teoría, contradicción."
    }
  ]
});
