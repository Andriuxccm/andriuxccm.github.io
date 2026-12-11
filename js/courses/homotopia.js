import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "homotopia",
  "title": "Homotopía: deformar sin cortar",
  "cover": "topology",
  "subject": "math",
  "tagline": "Del camino de una cuerda al grado de una aplicación entre círculos.",
  "description": "Trabaja con homotopías explícitas, extremos fijos, retracciones y clases de lazos. Comprueba en cada deformación que todos los puntos siguen en el espacio permitido.",
  "lessons": [
    {
      "id": "caminos",
      widget: {kind:'figure',w:320,h:155,label:'Cuatro caminos comparten los extremos A y B. Desde una curva alta hasta el segmento recto, los puntos intermedios se mueven juntos.',draw:({s})=>[
 ...[15,46,77,105].map((y,i)=>s('path',{d:'M40 105Q150 '+y+' 270 105',fill:'none',stroke:'var(--'+['blue','violet','teal','coral'][i]+')','stroke-width':3})),...[[40,'A'],[270,'B']].flatMap(([x,n])=>[s('circle',{cx:x,cy:105,r:5,fill:'var(--ink)'}),s('text',{x:x-5,y:130,fill:'var(--ink)',text:n})])
]},
      "title": "Una película que deforma un camino",
      "idea": "Una homotopía H(s,t) es una familia continua de aplicaciones. La variable s recorre el camino; el tiempo t muestra cómo pasa del camino inicial al final.",
      "pregunta": "Una cuerda une A con B sobre una mesa sin obstáculos. ¿Pueden variar sus puntos interiores manteniendo quietos A y B?",
      "opciones": [
        "Sí",
        "No, fijar los extremos fija toda la cuerda"
      ],
      "diagnostico": "Se fijan dos valores, en s=0 y s=1. Los puntos entre ellos todavía pueden moverse.",
      "pasos": [
        "Dos caminos f,g recorren la mesa con los mismos extremos. Empareja sus puntos con el mismo valor de s.",
        "Construye H(s,t)=(1−t)f(s)+tg(s). Para t=0 recuperas f; para t=1 obtienes g.",
        "Cada punto viaja por un segmento. Como la mesa es convexa, los segmentos permanecen en la mesa y ambos extremos siguen fijos."
      ],
      "practica": "En el semiplano y>0, ¿sigue sirviendo la interpolación de dos caminos que se mantienen en y>0?",
      "respuesta": "Sí.",
      "solucion": "Cada altura intermedia es un promedio ponderado de dos alturas positivas. Nunca alcanza cero.",
      "reto": "En el plano sin el origen, ¿se puede usar siempre la interpolación recta entre mapas constantes de valores (1,0) y (−1,0)? ¿Son esos mapas homotópicos?",
      "modelo": "La interpolación recta cruza el origen cuando t=1/2. Sí son homotópicos: mueve todos los puntos juntos por el semicírculo (cos πt, sen πt), que nunca pasa por cero."
    },
    {
      "id": "contracciones",
      "title": "Cuándo se puede encoger todo un espacio",
      "idea": "Un espacio es contráctil si su identidad se puede deformar continuamente en una aplicación constante dentro del propio espacio. La deformación debe mover a la vez todos sus puntos.",
      "pregunta": "En un disco lleno centrado en cero, ¿la fórmula H(x,t)=(1−t)x encoge todo hasta el centro?",
      "opciones": [
        "Sí",
        "Solo encoge los puntos de la frontera"
      ],
      "diagnostico": "La multiplicación afecta al radio de cada punto. Si su radio era r, durante el proceso es (1−t)r.",
      "pasos": [
        "En t=0 cada punto está en su posición inicial.",
        "Para 0≤t≤1 todos los radios están entre cero y el inicial, luego permanecen en el disco.",
        "En t=1 todos los puntos llegan a cero. La misma fórmula aplicada al círculo aislado se sale del espacio desde el primer instante intermedio."
      ],
      "practica": "Un conjunto tiene forma de estrella desde un punto p: para todo x contiene el segmento de x a p. ¿Qué contracción propones?",
      "respuesta": "H(x,t)=(1−t)x+tp.",
      "solucion": "Esta fórmula recorre cada segmento permitido. Empieza en x y acaba en p para todo x.",
      "reto": "Una aplicación continua lleva un disco a otro espacio y dibuja en el borde una curva cerrada. ¿Puede esa curva contraerse en el espacio de destino?",
      "modelo": "Sí. Primero contrae los puntos del borde dentro del disco y después aplica la aplicación continua. La composición produce una contracción en el destino."
    },
    {
      "id": "retracto",
      actividades: [
        {
          "type": "mcq",
          "title": "Comprueba los puntos fijos",
          "prompt": "En el cilindro S¹×[0,1] quieres deformar toda la superficie sobre el borde inferior sin mover ese borde. ¿Qué regla sirve durante 0≤t≤1? H lleva el punto (u,h) a la posición indicada.",
          "choices": [
            {
              "t": "(u,h−t)",
              "why": "Con h=0 y t positivo la altura se vuelve negativa. El recorrido saldría del cilindro."
            },
            {
              "t": "(u,t·h)",
              "why": "Al empezar llevaría todos los puntos al borde; en t=0 se debe empezar en el punto original."
            },
            {
              "t": "(u,(1−t)h)",
              "ok": true
            }
          ],
          "explain": "En t=0 se conserva (u,h) y en t=1 queda (u,0). La altura permanece entre 0 y 1 y, cuando h=0, el punto queda fijo todo el tiempo."
        }
      ],
      "title": "Quedarse con un esqueleto",
      "idea": "Una retracción r de X en A deja fijo cada punto de A y lleva todos los puntos a A. En una retracción por deformación fuerte se llega a r moviendo puntos dentro de X y dejando fijo A en todo instante.",
      "pregunta": "En un anillo de radios 1 y 2 proyectas cada punto sobre el círculo de radio 1 siguiendo su radio. ¿Qué pasa con los puntos que ya tienen radio 1?",
      "opciones": [
        "Permanecen fijos",
        "Se trasladan también una unidad hacia dentro"
      ],
      "diagnostico": "La proyección fija el radio final en 1. Para un punto que ya está allí, no hay desplazamiento.",
      "pasos": [
        "Si r es el radio inicial, hazlo variar como (1−t)r+t manteniendo el ángulo.",
        "Todos los radios del recorrido se quedan entre 1 y 2. En t=1 todos valen 1.",
        "El anillo tiene así el tipo de homotopía de un círculo. La fórmula no necesita elegir globalmente un valor numérico del ángulo: conserva simplemente la dirección del vector."
      ],
      "practica": "¿Funcionaría la misma proyección radial desde todo el disco lleno hacia su borde?",
      "respuesta": "No.",
      "solucion": "La dirección del centro no está definida. Las proyecciones de puntos cercanos al centro en direcciones distintas tampoco convergen al mismo punto.",
      "reto": "Un plano al que se ha quitado el origen y un círculo unidad tienen distinto tamaño. ¿Puedes construir una deformación del primero sobre el segundo que conserve los puntos del círculo?",
      "modelo": "Para x≠0 usa H(x,t)=((1−t)+t/‖x‖)x. El factor es positivo. Fija ‖x‖=1 y termina en x/‖x‖. El agujero permanece fuera en todos los instantes."
    },
    {
      "id": "lazos",
      "title": "Contar vueltas con extremos fijos",
      "idea": "Un lazo basado empieza y termina en un punto marcado. Las clases de esos lazos por homotopía con extremos fijos forman el grupo fundamental. En un círculo se clasifican por un entero: las vueltas netas.",
      "pregunta": "Un lazo da tres vueltas antihorarias y dos horarias. ¿Cuál es su entero en el círculo?",
      "opciones": [
        "1",
        "5"
      ],
      "diagnostico": "Las vueltas en sentidos opuestos tienen signos opuestos. El entero registra orientación.",
      "pasos": [
        "Escoge como positiva la orientación antihoraria. Desenrolla el ángulo sin reiniciarlo al pasar por el punto inicial.",
        "En una vuelta el incremento es 2π. Con tres positivas y dos negativas queda 2π.",
        "Divide por 2π para obtener 1. En un círculo dos lazos con el mismo punto base y el mismo entero son homotópicos con ese punto fijo."
      ],
      "practica": "Un camino da media vuelta y deshace exactamente la media vuelta. ¿Su número de vueltas es 1?",
      "respuesta": "Es cero.",
      "solucion": "La ida aporta +1/2 y la vuelta −1/2. El recorrido se puede encoger retirando a la vez cada tramo y su regreso.",
      "reto": "Dos lazos basados en un anillo tienen números de vueltas −2 y +3. Se recorre primero el segundo al revés y después el primero. ¿Puede contraerse el resultado en el anillo?",
      "modelo": "Su vuelta neta es −3−2=−5. El anillo se retrae sobre el círculo y esa clase no se puede contraer."
    },
    {
      "id": "grado",
      "title": "Distinguir aplicaciones por su grado",
      "idea": "El grado de una aplicación continua del círculo al círculo cuenta cuántas vueltas recorre su imagen cuando el punto inicial da una vuelta positiva. Es un entero invariante bajo homotopía.",
      "pregunta": "La aplicación z↦z² sobre los números complejos de módulo 1, ¿cuántas vueltas da en la imagen por cada vuelta de entrada?",
      "opciones": [
        "Dos",
        "Cuatro"
      ],
      "diagnostico": "Escribe z=exp(iθ). Su cuadrado es exp(2iθ), con el doble de ángulo.",
      "pasos": [
        "Con θ de 0 a 2π, el ángulo 2θ va de 0 a 4π. El grado es 2.",
        "La conjugación compleja cambia θ a −θ y tiene grado −1.",
        "Al componer aplicaciones los grados se multiplican: una vuelta de la primera imagen genera tantas vueltas de la segunda por cada vuelta intermedia."
      ],
      "practica": "¿Puede deformarse la identidad del círculo en la aplicación constante dentro del círculo?",
      "respuesta": "No.",
      "solucion": "La identidad tiene grado 1; la constante tiene grado 0. Un entero distinto impide esa homotopía.",
      "reto": "Una máquina recibe un punto del círculo, invierte el sentido angular, y luego triplica el ángulo. Otra da tres vueltas positivas por cada vuelta de entrada. ¿Pueden conectarse por una deformación continua de aplicaciones al círculo?",
      "modelo": "La primera tiene grado (−1)·3=−3. La segunda tiene grado +3. Sus grados distintos lo impiden."
    }
  ]
});
