import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "geofisica",
  "title": "Geofísica del interior terrestre",
  "cover": "earthquakes",
  "subject": "physics",
  "tagline": "Qué revelan las ondas, la gravedad y el calor sobre una Tierra que no podemos abrir.",
  "description": "Empieza cronometrando un eco en una capa de roca. Después compara modelos del subsuelo y decide qué medición permitiría distinguirlos.",
  "lessons": [
    {
      "id": "ecos",
      "actividades": actividadesPrevias["geofisica"]["ecos"],
      widget: {kind:'figure',w:450,h:185,label:'Un pulso baja verticalmente hasta una interfaz y el eco regresa por el mismo camino. Las flechas se separan en el dibujo para distinguirlas.',draw:({s})=>[
 s('rect',{x:25,y:50,width:400,height:87,fill:'var(--blue)',opacity:0.16}),s('rect',{x:25,y:137,width:400,height:39,fill:'var(--amber)',opacity:0.35}),
 s('path',{d:'M218 56V133m-6 -9l6 9 6 -9M232 133V56m-6 10l6 -10 6 10',fill:'none',stroke:'var(--coral)','stroke-width':4}),
 s('text',{x:225,y:36,'text-anchor':'middle',fill:'var(--ink)',text:'emisor y receptor'}),
 s('text',{x:40,y:161,fill:'var(--ink)',text:'interfaz'})]},
      "title": "Profundidad a partir de un eco",
      "idea": "Una interfaz es una frontera entre materiales. En una capa uniforme, una incidencia vertical permite escribir t=2d/v. t es el tiempo de ida y vuelta, d la profundidad y v la rapidez de propagación.",
      "pregunta": "Una onda baja hasta una interfaz horizontal y regresa al emisor. Si recorre 6 km en total, ¿a qué profundidad está la interfaz?",
      "opciones": [
        "3 km.",
        "6 km."
      ],
      "diagnostico": "El recorrido incluye la bajada y la subida.",
      "pasos": [
        "Una onda viaja a 4 km/s y vuelve tras 1,5 s. Su recorrido completo mide 4 × 1,5=6 km.",
        "Al dividir ese recorrido entre dos sale d=3 km. Si la frontera está inclinada, la interpretación vertical requiere revisar la geometría."
      ],
      calculo: {"answer": 2, "unit": "km"},
      "practica": "En otra capa a 5 km/s, el eco vuelve tras 0,8 s. ¿Qué profundidad indica?",
      "respuesta": "2 km.",
      "solucion": "El camino de ida y vuelta es 4 km. La bajada es la mitad.",
      "reto": "Dos perfiles registran un eco a los 2 s. En uno la capa mide 3 km y en el otro 4 km. ¿Pueden ser compatibles ambos resultados con reflexión vertical?",
      "modelo": "Sí, si las velocidades son distintas. Idas y vueltas de 6 y 8 km en 2 s corresponden respectivamente a 3 y 4 km/s."
    },
    {
      "id": "cizalla",
      "title": "Qué puede atravesar una onda",
      "idea": "Una onda P comprime y expande el medio en la dirección de propagación. Una onda S de cuerpo implica fuerzas de cizalla, que resisten el deslizamiento relativo entre capas. Un líquido ideal no sostiene cizalla estática.",
      "pregunta": "Al agitar una cuerda lateralmente, ¿cada punto de la cuerda tiene que viajar hasta el extremo con la perturbación?",
      "opciones": [
        "No, puede oscilar cerca de su posición inicial.",
        "Sí, la materia debe avanzar con el pulso."
      ],
      "diagnostico": "La perturbación transporta energía y se propaga mientras los elementos de la cuerda oscilan.",
      "pasos": [
        "Una red observa ondas P que pasan por el núcleo externo, mientras las ondas S directas de cuerpo no lo atraviesan como ondas S.",
        "Al combinar muchas trayectorias y fases sísmicas, la transmisión y las zonas de sombra apoyan un núcleo externo líquido. Una estación silenciosa, por sí sola, da información insuficiente."
      ],
      "practica": "Un alumno dice que un líquido es incapaz de transmitir sonido porque carece de rigidez de cizalla. ¿Qué propiedad ha pasado por alto?",
      "respuesta": "La resistencia a la compresión.",
      "solucion": "El agua sí transmite ondas de presión. Las ondas P y S exigen propiedades diferentes.",
      "reto": "Dos estaciones no detectan una fase S esperada. ¿Basta para declarar líquida toda la roca entre ellas? Justifica qué más comprobarías.",
      "modelo": "Una ausencia aislada puede depender de la geometría, la amplitud emitida, el ruido o la atenuación. Compara fases P y S por múltiples trayectorias y comprueba la sensibilidad y posición de los instrumentos."
    },
    {
      "id": "gravedad",
      "title": "Una anomalía con varias causas",
      "idea": "Una anomalía de gravedad es la diferencia entre la medición corregida y un modelo de referencia. Puede revelar contrastes de densidad. Interpretarla es un problema inverso: partir del efecto para buscar sus causas.",
      "pregunta": "Dos cuerpos son esféricos y tienen igual masa. A igual distancia de sus centros y por fuera de ambos, ¿difiere el campo gravitatorio por tener radios distintos?",
      "opciones": [
        "No, si la distribución en cada cuerpo es esféricamente simétrica.",
        "Sí, el radio mayor lo garantiza."
      ],
      "diagnostico": "Desde fuera, una distribución esférica ejerce el mismo campo que su masa total concentrada en el centro.",
      "pasos": [
        "Para una masa compacta idealizada como puntual, la magnitud de su contribución es Gm/r². G es la constante gravitatoria, m la masa y r la distancia.",
        "Multiplicar la masa por 4 y duplicar r deja igual el campo en un punto situado sobre la fuente. Una sola medida no determina a la vez masa y profundidad."
      ],
      "practica": "Un modelo tiene masa 9m a distancia 3r y otro masa m a r en la misma dirección. ¿Los distingue una sola medición puntual del campo?",
      "respuesta": "No, en la aproximación puntual.",
      "solucion": "Ambos dan Gm/r². Un perfil sobre varios puntos puede distinguir la forma espacial de la anomalía.",
      "reto": "Un mapa de anomalías contiene un máximo. El equipo propone perforar justo allí porque asegura que la profundidad queda determinada por ese valor. ¿Qué dato adicional pedirías?",
      "modelo": "El máximo aislado puede corresponder a distintas profundidades y contrastes de densidad. La anchura del perfil, las medidas sísmicas o una estimación independiente de densidad ayudan a restringirlas."
    },
    {
      "id": "calor",
      "title": "Leer un sondeo térmico",
      "idea": "En una dimensión, la ley de Fourier dice q=−k dT/dz. q es el flujo por unidad de área, k la conductividad y dT/dz el gradiente según el eje z elegido. El signo menos marca el sentido opuesto al aumento de temperatura.",
      "pregunta": "En un terreno donde la temperatura aumenta hacia abajo, ¿hacia dónde viaja por conducción el calor?",
      "opciones": [
        "Hacia arriba.",
        "Hacia abajo."
      ],
      "diagnostico": "La conducción lleva energía desde las regiones más calientes hacia las más frías.",
      "pasos": [
        "Con z hacia abajo, un aumento de 30 K en 1000 m da +0,03 K/m. Con k=2,5 W/(m·K) resulta q=−0,075 W/m².",
        "El signo indica dirección ascendente y la magnitud equivale a 75 mW/m². Este cálculo supone que la ley conductiva local describe el transporte que quieres estimar."
      ],
      calculo: {"answer": 37.5, "unit": "mW/m²"},
      "practica": "Otra roca tiene el mismo gradiente y la mitad de conductividad. ¿Cuál es la magnitud del flujo conductivo?",
      "respuesta": "37,5 mW/m².",
      "solucion": "Al fijar el gradiente, el flujo es proporcional a k.",
      "reto": "Dos sondeos tienen idéntico gradiente térmico. ¿Puedes afirmar que el mismo flujo total de calor asciende en ambos?",
      "modelo": "Hace falta conocer la conductividad para comparar siquiera el flujo por conducción. El movimiento de agua también podría transportar calor y cambiar el flujo total."
    },
{
  "id": "inversion",
  "title": "Diseñar una medición que distinga dos capas",
  "idea": "La identificabilidad pregunta si dos modelos diferentes pueden dar las mismas observaciones. Una segunda observación es valiosa cuando sus predicciones difieren entre esos modelos.",
  "pregunta": "Una sola medida de eco admite dos combinaciones de profundidad y velocidad. ¿Te ayudaría repetir mil veces en idénticas condiciones si los datos fueran exactos?",
  "opciones": [
    "No: seguiría habiendo una sola relación independiente.",
    "Sí: la repetición permite separar profundidad y velocidad."
  ],
  "diagnostico": "La repetición reduce dispersión, pero no aporta una relación geométrica diferente.",
  "pasos": [
    "Un eco vertical de ida y vuelta dura 2 s. Una capa de 3 km a 3 km/s y otra de 5 km a 5 km/s producen ese tiempo.",
    "Un sondeo independiente mide el espesor. Si indica 3 km selecciona el primer modelo en este ejemplo y permite estimar la velocidad; si indica 4 km, ninguno de los dos candidatos encaja exactamente."
  ],
  "practica": "¿Qué otra medida, además del espesor, resolvería esta ambigüedad en una capa uniforme?",
  "respuesta": "Una medición independiente de la rapidez de propagación en la capa.",
  "solucion": "Con v conocida, d=vt/2 ya tiene una única incógnita.",
  "reto": "Se mide un espesor de entre 3,8 y 4,2 km y un eco vertical entre 1,9 y 2,1 s en una capa uniforme. ¿Es compatible v=5 km/s con esos intervalos?",
  "modelo": "A esa rapidez el menor espesor compatible con el eco sería 5 × 1,9/2=4,75 km. Supera incluso los 4,2 km medidos. Los intervalos descartan ese valor dentro del modelo."
}
  ]
});
