import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "complejos-celulares",
  "title": "Variedades y complejos celulares",
  "cover": "topology",
  "subject": "math",
  "tagline": "De pegar extremos de un alambre a detectar agujeros y torsión.",
  "description": "Construye espacios con piezas de varias dimensiones. Aprende a registrar sus pegados, calcular bordes y distinguir una superficie de un espacio con ramificaciones.",
  "lessons": [
    {
      "id": "pegados",
      widget: {kind:'figure',w:320,h:170,label:'Un segmento tiene dos extremos. Una flecha muestra cómo se juntan en un único punto de un lazo.',draw:({s})=>[
 s('path',{d:'M24 89L115 89 M137 89h30m-10 -7l10 7l-10 7',fill:'none',stroke:'var(--blue)','stroke-width':4}),
 s('circle',{cx:235,cy:88,r:45,fill:'none',stroke:'var(--blue)','stroke-width':5}),
 ...[[24,89],[115,89],[235,133]].map(([x,y])=>s('circle',{cx:x,cy:y,r:7,fill:'var(--coral)'}))
]},
      "title": "Del alambre al círculo",
      "idea": "Una celda abierta de dimensión 0 es un punto. Una de dimensión 1 se parece al interior de un segmento. Al construir un complejo celular se decide a qué puntos se pegan sus extremos.",
      "pregunta": "Pegas entre sí los dos extremos de un alambre sin cortar su interior. ¿Cuántas celdas bastan para representar el resultado?",
      "opciones": [
        "Un punto y una celda de dimensión 1",
        "Dos puntos y ninguna celda de dimensión 1"
      ],
      "diagnostico": "Los extremos coinciden tras pegarlos. El resto del alambre sigue siendo un arco abierto.",
      "pasos": [
        "Llama v al punto que reúne los extremos. Llama a al interior del alambre.",
        "Al recorrer a regresas al mismo v. Esa información se escribe como un bucle en v.",
        "Puedes subdividir el círculo con otro vértice. Tendrá dos arcos y dos vértices, pero seguirá siendo el mismo espacio."
      ],
      "practica": "¿Qué construyes si pegas los extremos de dos alambres al mismo único punto y no identificas sus interiores?",
      "respuesta": "Una figura de ocho.",
      "solucion": "Cada alambre aporta un lazo, y ambos se encuentran únicamente en el vértice.",
      "reto": "Un collar se fabrica con tres arcos consecutivos que cierran el recorrido. ¿Cuántas celdas de cada dimensión hay si las tres uniones se marcan como vértices? ¿Qué pasa al borrar dos marcas?",
      "modelo": "Primero hay tres vértices y tres arcos abiertos. Luego un vértice y un arco cuyo principio y fin coinciden. El collar sigue siendo un círculo."
    },
    {
      "id": "discos",
      "title": "Pegar un disco cambia los lazos",
      "idea": "Una celda de dimensión 2 se adjunta especificando dónde cae cada punto de su borde circular. La forma de recorrer el borde puede cambiar el espacio.",
      "pregunta": "Un lazo rodea un círculo de alambre. Si cubres su interior con una película que ocupa un disco completo, ¿puedes contraer ese lazo sobre la nueva superficie?",
      "opciones": [
        "Sí, reduciendo su radio dentro de la película",
        "No, el alambre original sigue ahí"
      ],
      "diagnostico": "La contracción puede atravesar el interior del disco añadido. El espacio disponible para mover el lazo ha cambiado.",
      "pasos": [
        "Representa el círculo por un punto y un arco que regresa al punto.",
        "Pega el borde de un disco siguiendo una vuelta al círculo. La película rellena el lazo.",
        "Compara con pegar todo el borde del disco en un único punto aislado. Ese segundo cociente forma una esfera, pues el borde entero se colapsa."
      ],
      "practica": "Dos películas en forma de disco se pegan por todo su contorno, una encima y otra debajo. ¿Qué superficie cerrada forman?",
      "respuesta": "Una esfera topológica.",
      "solucion": "Cada película hace de hemisferio y ambos se unen por el ecuador.",
      "reto": "En un dibujo de alambre aparecen dos lazos unidos por un solo vértice. Se rellena exactamente uno con una membrana. ¿Cuántos lazos independientes quedan sin rellenar?",
      "modelo": "Uno. El disco relleno puede contraerse a su punto de unión, dejando el otro círculo intacto."
    },
    {
      "id": "euler",
      actividades: [
        {
          "type": "numeric",
          "title": "Retira una cara",
          "prompt": "En la superficie de un cubo quitas el interior de una única cara cuadrada y dejas todos los vértices y aristas. ¿Cuál es la característica de Euler de lo que queda?",
          "answer": 1,
          "wrong": [
            {
              "v": 2,
              "why": "Dos corresponde a la superficie cerrada con seis caras. Has quitado una cara."
            },
            {
              "v": 0,
              "why": "Solo se retira el interior de la cara. Las cuatro aristas del contorno siguen presentes."
            }
          ],
          "explain": "Quedan 8 vértices, 12 aristas y 5 caras. Por tanto χ=8−12+5=1."
        }
      ],
      "title": "Contar con signos alternos",
      "idea": "En un complejo celular finito de dimensión dos, la característica de Euler es χ=V−E+F. V es el número de vértices, E el de aristas y F el de caras.",
      "pregunta": "Divides una arista en dos añadiendo un vértice. ¿Cambia χ?",
      "opciones": [
        "No",
        "Aumenta en 1"
      ],
      "diagnostico": "El nuevo vértice añade 1 a V y partir la arista añade 1 a E. Sus aportaciones se cancelan.",
      "pasos": [
        "Para la superficie de un tetraedro cuenta 4 vértices, 6 aristas y 4 caras.",
        "Sustituye: χ=4−6+4=2.",
        "Si subdivides una cara triangular uniendo un punto interior con los tres vértices, añades 1 vértice, 3 aristas y 2 caras netas. El cambio total es 1−3+2=0."
      ],
      calculo: {"answer": 1},
      "practica": "¿Cuál es χ de un disco triangular relleno con sus tres vértices y tres lados?",
      "respuesta": "1.",
      "solucion": "Hay una cara. Entonces χ=3−3+1=1. Para el contorno solo, faltaría la cara y daría cero.",
      "reto": "Un mosaico cubre una esfera sin huecos. Tiene 12 vértices y 30 aristas y todas las caras son discos. ¿Cuántas caras tiene?",
      "modelo": "La característica de la esfera es 2, así que 12−30+F=2. Resultan 20 caras."
    },
    {
      "id": "cadenas",
      "title": "Cuándo una vuelta es borde",
      "idea": "Una cadena entera asigna coeficientes con signo a las celdas. Un ciclo tiene borde cero. Dos ciclos representan la misma clase de homología cuando su diferencia es borde de una cadena superior.",
      "pregunta": "Si una arista a empieza y termina en el mismo vértice v, ¿qué borde tiene?",
      "opciones": [
        "v−v=0",
        "2v porque hay dos extremos"
      ],
      "diagnostico": "El punto final lleva signo positivo y el inicial signo negativo. El signo conserva el sentido del recorrido.",
      "pasos": [
        "En un único lazo a, las cadenas de aristas son na para enteros n. Todas son ciclos.",
        "Si pegas una cara cuyo contorno da dos vueltas en el mismo sentido, el borde de esa cara es 2a. Las sumas de caras tienen por bordes los múltiplos pares de a.",
        "Al identificar ciclos que difieren en un borde quedan dos clases, par e impar. La clase de a no es cero, pero duplicarla sí da cero. Eso es torsión."
      ],
      "practica": "Si la misma cara diese tres vueltas en vez de dos, ¿cuántas clases distintas quedarían?",
      "respuesta": "Tres.",
      "solucion": "Los bordes serían los múltiplos de 3a. Los ciclos se distinguen por el resto 0, 1 o 2 al dividir su coeficiente entre 3.",
      "reto": "Una arista forma un lazo. El contorno de una cara recorre el lazo una vez en cada sentido. ¿Qué relación entera introduce en el primer grupo de homología?",
      "modelo": "Su borde es a−a=0. No impone que un múltiplo no nulo sea cero. Los ciclos na siguen distinguiéndose por todos los enteros."
    },
    {
      "id": "variedades",
      "title": "¿Cómo se ve el espacio desde cerca?",
      "idea": "Una variedad de dimensión 1 sin borde tiene alrededor de cada punto un entorno parecido a un intervalo abierto. En dimensión 2, el modelo local es un disco abierto.",
      "pregunta": "¿La figura de ocho es una variedad de dimensión 1 en su punto de cruce?",
      "opciones": [
        "No",
        "Sí, porque solo se construyó con arcos"
      ],
      "diagnostico": "Al retirar el cruce de un entorno pequeño quedan cuatro ramas. Al retirar el centro de un intervalo solo quedan dos.",
      "pasos": [
        "Escoge un punto ordinario de una arista. Un pequeño tramo a ambos lados forma un intervalo.",
        "Escoge el vértice donde se unen dos bucles. Un entorno pequeño tiene cuatro brazos. Retirar el vértice los separa en cuatro componentes.",
        "El número de componentes se conserva bajo homeomorfismos. Por tanto ese entorno no puede ser un intervalo. Ser un complejo celular y ser una variedad son condiciones diferentes."
      ],
      "practica": "¿La superficie de un cubo es una variedad topológica de dimensión 2 en una esquina?",
      "respuesta": "Sí.",
      "solucion": "Las tres caras forman un abanico alrededor de la esquina que puede desplegarse, cambiando ángulos, hasta dar un disco. La condición es topológica.",
      "reto": "Tres hojas que son semidiscos se pegan por el mismo diámetro. ¿Qué le ocurre a un pequeño corte transversal a lo largo del diámetro interior? Compáralo con el pegado de solo dos hojas.",
      "modelo": "Con tres hojas aparecen tres brazos en la sección transversal: hay una línea de ramificación. Dos hojas producen dos brazos y forman localmente un disco alrededor de un punto interior de la costura."
    }
  ]
});
