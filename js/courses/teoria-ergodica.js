import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "teoria-ergodica",
  "title": "Teoría ergódica y promedios en el tiempo",
  "cover": "rotation",
  "subject": "math",
  "tagline": "¿Qué puede aprender un observador que recorre un sistema siguiendo una sola trayectoria?",
  "description": "Investiga órbitas finitas, medidas invariantes, ergodicidad, mezcla y recurrencia. Aprende cuándo una muestra temporal representa al conjunto de estados.",
  "lessons": [
    {
      "id": "orbitas",
      widget: {kind:'figure',w:320,h:170,label:'Seis estaciones numeradas alrededor de un reloj. Los saltos desde cero enlazan las estaciones pares y cierran un triángulo.',draw:({s})=>{
 const puntos=Array.from({length:6},(_,i)=>[148+65*Math.sin(i*Math.PI/3),85-65*Math.cos(i*Math.PI/3)]);
 return [s('polygon',{points:[0,2,4].map(i=>puntos[i].join(',')).join(' '),fill:'none',stroke:'var(--blue)','stroke-width':3}),...puntos.flatMap(([x,y],i)=>[s('circle',{cx:x,cy:y,r:12,fill:i%2?'var(--card)':'var(--teal)',stroke:'var(--ink)','stroke-width':1}),s('text',{x,y:y+4,'text-anchor':'middle',fill:'var(--ink)',text:String(i)})])];
}},
      "title": "Un paseo sobre un reloj",
      "idea": "Una dinámica T da el estado siguiente. La órbita inicial x, T(x), T(T(x))… es el registro de los estados visitados. Una órbita es periódica si vuelve al inicio después de un número positivo de pasos.",
      "pregunta": "En un reloj de seis marcas empiezas en 0 y avanzas dos cada vez. ¿Visitarás el 1?",
      "opciones": [
        "No",
        "Sí, recorres el reloj entero"
      ],
      "diagnostico": "Las marcas visitadas son pares. Al cruzar la marca 6 regresas a 0 y empiezas el mismo ciclo.",
      "pasos": [
        "Escribe las marcas como 0,1,2,3,4,5 y reduce cada suma módulo 6.",
        "Desde 0 obtienes 0,2,4,0. El primer regreso tarda 3 pasos.",
        "Desde 1 aparece otro ciclo: 1,3,5,1. El espacio contiene dos órbitas distintas."
      ],
      calculo: {"answer": 8},
      "practica": "¿Cuál es el período al avanzar 3 marcas en un reloj de 8?",
      "respuesta": "8.",
      "solucion": "Desde 0 se pasa por 3,6,1,4,7,2,5 y de nuevo 0. No hay un regreso anterior.",
      "reto": "Un robot recorre 12 puestos circulares dando saltos de 8. Empieza en el puesto 1. ¿Qué puestos revisita y cada cuánto?",
      "modelo": "La órbita es 1,9,5,1. Repite esos tres puestos cada tres saltos."
    },
    {
      "id": "medida",
      "title": "Una distribución que se conserva",
      "idea": "Una medida de probabilidad reparte peso total 1 entre los estados. Es invariante si, al mover todas las fichas un paso, la distribución resultante coincide con la inicial.",
      "pregunta": "Si hay una ficha en cada puesto y T permuta los puestos, ¿cambia la distribución uniforme tras un paso?",
      "opciones": [
        "No",
        "Sí, cambian de sitio todas las fichas"
      ],
      "diagnostico": "Cada puesto recibe exactamente la ficha de su predecesor. Se conserva el reparto aunque cambie la identidad de la ficha.",
      "pasos": [
        "Supón que T envía A a B, B a A y C a sí mismo.",
        "Los pesos (0,2; 0,2; 0,6) se transforman en (0,2; 0,2; 0,6).",
        "En cambio (0,1; 0,3; 0,6) se transforma en (0,3; 0,1; 0,6). Para invariancia hace falta igualar A y B, no necesariamente C."
      ],
      "practica": "En un ciclo de tres puestos A→B→C→A, ¿qué pesos invariantes puede haber si deben sumar uno?",
      "respuesta": "1/3 en cada puesto.",
      "solucion": "Cada nuevo peso debe igualar al del predecesor. Los tres son iguales y su suma es uno.",
      "reto": "En un mapa A→B, B→B, C→C, propón todas las distribuciones invariantes.",
      "modelo": "A no recibe masa, así que debe tener peso cero. B y C pueden recibir cualesquiera pesos no negativos cuya suma sea uno. Mover fichas una vez los conserva."
    },
    {
      "id": "promedios",
      actividades: [
        {
          "type": "numeric",
          "title": "Distingue registro y órbita",
          "prompt": "Una máquina vuelve a su estado inicial cada cuatro pasos. Sus lecturas por vuelta son 0, 0, 0 y 8. Un sensor toma una lectura cada dos pasos empezando en el primer 0. ¿A qué valor tiende la media del registro del sensor?",
          "answer": 0,
          "wrong": [
            {
              "v": 2,
              "why": "Dos es la media si se registran los cuatro estados. El sensor solo alcanza el primero y el tercero."
            },
            {
              "v": 4,
              "why": "El valor 8 aparece en el cuarto estado. Con este punto de partida y este intervalo nunca entra en el registro."
            }
          ],
          "explain": "Enumera los estados observados: primero, tercero, primero, tercero… Todos dan 0. Cambiar el muestreo altera la sucesión observada."
        }
      ],
      "title": "El promedio de un viajero",
      "idea": "Un observable f asigna un número a cada estado. El promedio temporal de n lecturas se calcula sumando los n valores desde el instante inicial y dividiendo entre n. El promedio espacial pondera todos los estados según su medida.",
      "pregunta": "Un sensor recorre dos estados con temperaturas 10 y 30 alternativamente. ¿Qué promedio registra en 100 lecturas?",
      "opciones": [
        "20",
        "30 porque es la temperatura final si empieza en 10"
      ],
      "diagnostico": "El promedio cuenta todas las visitas. Cada temperatura aparece cincuenta veces.",
      "pasos": [
        "Para una vuelta completa suma 10+30=40 y divide entre 2.",
        "Si hay n=2k lecturas, hay k vueltas completas y el promedio es exactamente 20.",
        "Si empiezas en 10 y tomas 2k+1 lecturas, hay una lectura extra de 10. El promedio (40k+10)/(2k+1) tiende igualmente a 20."
      ],
      calculo: {"answer": 4},
      "practica": "Otra órbita tiene temperaturas 0,3,9 y regresa al principio. ¿Cuál es la media en 300 lecturas?",
      "respuesta": "4.",
      "solucion": "Cada vuelta aporta 12 en tres lecturas. Cien vueltas reúnen 1200, que dividido entre 300 da 4.",
      "reto": "Un viajero ve 5 y 7 alternadamente. Un archivo asegura que la media del sistema entero es 10. ¿Pueden ser ciertos ambos datos?",
      "modelo": "Sí. El viajero puede permanecer en una órbita con media 6 mientras otra órbita tiene media 14. Una distribución con mitad de masa en cada órbita da media 10."
    },
    {
      "id": "ergodicidad",
      "title": "¿Puede una sola trayectoria representar al conjunto?",
      "idea": "Un conjunto es invariante si pertenecer a él antes o después del paso da el mismo resultado. Con una medida invariante, hay ergodicidad si cada conjunto invariante tiene probabilidad 0 o 1.",
      "pregunta": "En el reloj de seis marcas con saltos de dos y distribución uniforme, ¿es invariante el conjunto de marcas pares?",
      "opciones": [
        "Sí, y su probabilidad es 1/2",
        "No, porque cada marca se mueve"
      ],
      "diagnostico": "Las marcas individuales se mueven, pero ninguna trayectoria cambia de paridad.",
      "pasos": [
        "Los pares 0,2,4 pesan tres sextos.",
        "El conjunto y su complemento son invariantes. Como ambos tienen peso positivo, la dinámica con esa medida no es ergódica.",
        "Si restringes toda la masa a los tres pares por igual, solo un ciclo tiene peso positivo. La misma regla sí resulta ergódica con esa medida."
      ],
      "practica": "En un reloj uniforme de cinco puestos, avanzas dos marcas. ¿Es ergódico?",
      "respuesta": "Sí.",
      "solucion": "Desde 0 visitas 2,4,1,3 y vuelves a 0. Un conjunto invariante que incluya un puesto debe incluirlos todos.",
      "reto": "Dos ciclos tienen igual número de marcas. Se fija una medida uniforme en cada ciclo y se reparten las masas totales como p y 1−p. ¿Para qué valores es ergódica esa medida?",
      "modelo": "Para p=0 o p=1. Si ambos ciclos tienen masa positiva, uno de ellos ya es un conjunto invariante de medida estrictamente intermedia."
    },
    {
      "id": "mezcla",
      "title": "Regresar, ser típico y perder memoria",
      "idea": "En una dinámica que conserva una probabilidad, casi todos los puntos de un conjunto de medida positiva regresan a él. La mezcla exige algo más: a tiempos grandes, conocer el conjunto inicial deja de ayudar a predecir la pertenencia a otro conjunto.",
      "pregunta": "Un reloj de dos puestos alterna A y B. Con masa uniforme, ¿olvida que empezó en A?",
      "opciones": [
        "No, la paridad del tiempo determina su estado",
        "Sí, porque su promedio temporal coincide con el espacial"
      ],
      "diagnostico": "Que el promedio coincida no impide predecir exactamente dónde está la ficha en cada tiempo par.",
      "pasos": [
        "El ciclo único es ergódico. El conjunto A tiene probabilidad 1/2.",
        "La probabilidad conjunta de empezar en A y estar en A tras n pasos vale 1/2 si n es par y 0 si es impar.",
        "Para mezcla debería tender a (1/2)·(1/2)=1/4. Como oscila, este sistema es recurrente y ergódico, pero no mezclante."
      ],
      calculo: {"answer": 0.25, "display": "1/4", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "En cada paso de un proceso se lanza una moneda justa independiente y se anota el resultado. ¿Qué probabilidad hay de cara al inicio y cara diez pasos después?",
      "respuesta": "1/4.",
      "solucion": "Las dos observaciones son independientes. Multiplica 1/2 por 1/2. En un ciclo determinista conocer el inicio puede seguir influyendo en la predicción.",
      "reto": "Un mecanismo determinista recorre cuatro estados en ciclo con tiempo de un segundo por paso. ¿Asegura la visita igual de frecuente a todos los estados que esté mezclando? Justifica con un estado concreto.",
      "modelo": "No. Para el estado 0 la probabilidad conjunta de empezar y acabar en él vale 1/4 tras un múltiplo de cuatro segundos y cero en los demás. No converge a 1/16."
    }
  ]
});
