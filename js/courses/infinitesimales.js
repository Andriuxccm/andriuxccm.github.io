import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "infinitesimales",
  "title": "Análisis no estándar e infinitesimales",
  "cover": "limits",
  "subject": "math",
  "tagline": "Qué significa trabajar con una cantidad menor que cualquier real positivo estándar.",
  "description": "Construye el vocabulario de hiperreales y parte estándar. Úsalo para estudiar pendientes, continuidad, sumas y casos en los que una división deja de tener sentido.",
  capitulos:{
        "primero": "Escala, parte estándar y derivada",
        "segundo": "Continuidad y acumulación",
        "corte": 3
      },
  "lessons": [
    {
      "id": "escala",
      "title": "Más pequeño que cualquier umbral estándar",
      "idea": "En una extensión hiperreal, un infinitesimal ε cumple que su magnitud es menor que cualquier real positivo estándar. Puede ser distinto de cero. Un hiperentero infinito H es mayor que todo entero estándar positivo.",
      "pregunta": "¿Es 10⁻¹⁰⁰ un infinitesimal positivo en el sentido no estándar?",
      "opciones": [
        "No, sigue siendo un real positivo estándar.",
        "Sí, porque es demasiado pequeño para verlo."
      ],
      "diagnostico": "Hay reales positivos menores, por ejemplo 10⁻¹⁰¹.",
      "pasos": [
        "Si H es positivo e infinito, 1/H es positivo y menor que 1/n para todo entero estándar positivo n.",
        "Multiplicar ε por un real estándar fijo conserva su carácter infinitesimal. Multiplicarlo por una cantidad infinita requiere estudiar el producto."
      ],
      "practica": "Si ε=1/H, ¿qué clase de número es Hε?",
      "respuesta": "Es exactamente 1.",
      "solucion": "La multiplicación cancela H. El resultado ya no es infinitesimal.",
      "reto": "Un alumno afirma que «infinito por infinitesimal» siempre da uno. Con ε=1/H y H positivo infinito, da dos contraejemplos.",
      "modelo": "2Hε=2 y Hε²=1/H. El segundo puede escribirse H por el infinitesimal ε². Las clases por sí solas no fijan el resultado."
    },
    {
      "id": "sombra",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Sea ε un infinitesimal positivo. ¿Qué número real es la parte estándar de (6+ε)/(2+ε)?",
        "answer": 3.0,
        "wrong": [
          {
            "v": 0.0,
            "why": "Solo la perturbación es infinitesimal. El numerador y el denominador están cerca de 6 y 2."
          }
        ],
        "explain": "La parte estándar respeta el cociente porque la parte estándar del denominador es 2, que es distinta de cero. Sale 6/2=3."
      }],
      "title": "Tomar la parte estándar",
      "idea": "Cada hiperreal finito está infinitamente cerca de un único real estándar. Ese real se llama su parte estándar, st(x). Aquí finito significa acotado en magnitud por algún real estándar.",
      "pregunta": "Dos hiperreales finitos difieren en un infinitesimal. ¿Pueden tener distinta parte estándar?",
      "opciones": [
        "No.",
        "Sí, siempre que sean distintos."
      ],
      "diagnostico": "La parte estándar descarta precisamente una diferencia infinitesimal.",
      "pasos": [
        "Para ε infinitesimal, st(3+ε)=3. El hiperreal 3+ε puede ser distinto de 3 antes de tomar st.",
        "Al evaluar (4+ε)/(2+ε) el denominador tiene parte estándar 2, así que puedes tomar la parte estándar del cociente para obtener 2."
      ],
      "practica": "¿Tiene un hiperentero positivo infinito parte estándar real?",
      "respuesta": "No.",
      "solucion": "No está infinitamente cerca de ningún real estándar.",
      "reto": "Una estudiante escribe st(ε/ε)=st(ε)/st(ε) para ε no nulo infinitesimal. Identifica el fallo y evalúa el lado izquierdo.",
      "modelo": "La regla del cociente exige parte estándar del denominador distinta de cero. Antes de tomar st el cociente vale 1; su parte estándar es 1."
    },
    {
      "id": "pendiente",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Para f(x)=x², en x=4 el cociente de incrementos con ε distinto de cero se reduce a 8+ε. ¿Cuál es la pendiente en ese punto?",
        "answer": 8.0,
        "wrong": [
          {
            "v": 16.0,
            "why": "16 es la altura de la curva. La pendiente procede de la razón entre los cambios de altura y posición."
          }
        ],
        "explain": "El incremento de altura es 8ε+ε². Al dividir por ε y tomar la parte estándar de 8+ε se obtiene 8."
      }],
      widget: {kind:'graph',xmin:1.5,xmax:4.4,ymin:1,ymax:19,grid:.5,gridY:4,axes:{xlabel:'x',ylabel:'y'},params:{h:{min:.05,max:1.2,step:.05,value:.65,label:'Incremento real h',color:'teal'}},curves:[{f:x=>x*x,color:'blue'},{f:(x,p)=>9+(6+p.h)*(x-3),color:'coral'}],points:[{x:()=>3,y:()=>9,color:'blue'},{x:p=>3+p.h,y:p=>(3+p.h)**2,color:'teal'}],label:'Secantes con incrementos reales positivos. El control ilustra la aproximación sin representar un infinitesimal no estándar.'},
      "title": "Una secante infinitamente corta",
      "idea": "Para f derivable, la derivada en un punto estándar a es la parte estándar de [f(a+ε)−f(a)]/ε para cualquier infinitesimal no nulo ε. El resultado debe ser independiente de la elección.",
      "pregunta": "Para hallar la pendiente de x² en x=3, ¿podrías sustituir directamente un incremento cero en el cociente incremental?",
      "opciones": [
        "No, aparecería 0/0.",
        "Sí, porque el incremento debe ser lo más pequeño posible."
      ],
      "diagnostico": "Un incremento infinitesimal no nulo permite dividir antes de tomar la parte estándar.",
      "pasos": [
        "Para f(x)=x², expande (3+ε)²=9+6ε+ε². Resta 9 y divide por ε, que todavía no es cero.",
        "El cociente es 6+ε. Su parte estándar vale 6, la pendiente buscada."
      ],
      calculo: {"answer": 4},
      "practica": "¿Cuál es la pendiente de x²+2x en x=1?",
      "respuesta": "4.",
      "solucion": "El cociente incremental se reduce a 2·1+2+ε. La parte estándar vale 4.",
      "reto": "Para el valor absoluto en cero, ¿da el mismo resultado usar un incremento positivo y uno negativo?",
      "modelo": "El cociente vale +1 por la derecha y −1 por la izquierda. Sus partes estándar difieren, luego no hay derivada en cero."
    },
    {
      "id": "continuidad",
      "title": "Puntos cercanos y control uniforme",
      "idea": "La continuidad en un punto estándar a conserva la cercanía infinitesimal a ese punto. La continuidad uniforme exige que todo par de puntos hiperreales infinitamente cercanos del dominio ampliado tenga imágenes infinitamente cercanas.",
      "pregunta": "Si una función es continua en cada real de la recta, ¿se sigue que un único control de error sirve en toda la recta?",
      "opciones": [
        "No, puede depender de dónde estés.",
        "Sí, porque todos los puntos ya están cubiertos."
      ],
      "diagnostico": "Elegir la escala después de elegir el punto es distinto de elegirla para todos los puntos a la vez.",
      "pasos": [
        "En f(x)=x², toma H infinito positivo y K=H+1/H. La diferencia K−H es infinitesimal.",
        "Pero K²−H²=2+1/H², que tiene parte estándar 2. Es un contraejemplo a la continuidad uniforme en toda la recta."
      ],
      "practica": "En el intervalo [0,1], ¿puede ocurrir lo mismo con x²?",
      "respuesta": "No.",
      "solucion": "Allí la diferencia de cuadrados es (x−y)(x+y) y el segundo factor está acotado por 2.",
      "reto": "Un informe concluye que f(x)=3x falla en continuidad uniforme porque admite entradas infinitas en la recta ampliada. ¿Cómo evalúas su razonamiento?",
      "modelo": "La distancia entre las imágenes es tres veces la distancia entre entradas, incluso cerca de un punto infinito. Una diferencia infinitesimal sigue siendo infinitesimal. El tamaño de la entrada aislada no demuestra el fallo."
    },
    {
      "id": "area",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Un rectángulo de base 3 y altura 2 se divide en H franjas iguales para un entero hipernatural infinito H. ¿Cuál es la parte estándar de la suma de las áreas de todas las franjas?",
        "answer": 6.0,
        "wrong": [
          {
            "v": 0.0,
            "why": "Cada franja tiene área infinitesimal. Hay H franjas, y su suma puede ser un real positivo."
          }
        ],
        "explain": "Cada franja aporta 2·3/H. La suma de H términos iguales da exactamente 6 antes de tomar la parte estándar."
      }],
      "title": "Sumar un número hiperfinito de rectángulos",
      "idea": "Divide [0,1] en H trozos iguales con H hiperentero positivo infinito. La suma hiperfinita usa las mismas identidades de sumación finita por transferencia. Para una función continua la parte estándar de la suma de áreas da la integral.",
      "pregunta": "Si cada rectángulo tiene anchura infinitesimal, ¿debe ser infinitesimal el área total?",
      "opciones": [
        "No si hay un número hiperfinito infinito de rectángulos.",
        "Sí, cualquiera que sea su número."
      ],
      "diagnostico": "Hay que tener en cuenta el número de términos.",
      "pasos": [
        "Con f(x)=x, usando extremos derechos, las áreas son k/H². La suma es H(H+1)/(2H²)=(1+1/H)/2.",
        "Con extremos izquierdos resulta (1−1/H)/2. Las sumas difieren en un infinitesimal y ambas tienen parte estándar 1/2."
      ],
      calculo: {"answer": 1},
      "practica": "Con f(x)=2x sobre el mismo intervalo, ¿qué área sale?",
      "respuesta": "1.",
      "solucion": "Se duplican todas las alturas y por tanto las sumas y su parte estándar.",
      "reto": "La suma de rectángulos derechos para f(x)=x vale algo mayor que 1/2. ¿Contradice eso que la integral sea exactamente 1/2?",
      "modelo": "No. La suma hiperfinita y la integral son objetos distintos. El exceso es 1/(2H) y desaparece al tomar la parte estándar."
    }
  ]
});
