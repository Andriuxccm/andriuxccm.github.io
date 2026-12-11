import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "materia-condensada",
  "title": "Física de la materia condensada",
  "cover": "solids",
  "subject": "physics",
  "tagline": "De una fila de átomos al transporte de carga y las transiciones colectivas.",
  "description": "Descubre cómo un patrón espacial deja huellas en la luz dispersada, en las vibraciones del cristal y en los estados electrónicos disponibles.",
  "lessons": [
    {
      "id": "red",
      "actividades": actividadesPrevias["materia-condensada"]["red"],
      widget: {kind:'figure',w:410,h:175,label:'Tres hileras de cinco átomos en una red con separación horizontal constante a.',draw:({s})=>[
 ...Array.from({length:15},(_,i)=>s('circle',{cx:85+60*(i%5),cy:35+40*Math.floor(i/5),r:10,fill:'var(--teal)'})),
 s('path',{d:'M85 139v10m0 -5h60m0 -5v10',stroke:'var(--ink)',fill:'none','stroke-width':2}),
 s('text',{x:115,y:163,'text-anchor':'middle',fill:'var(--ink)',text:'a'})]},
      "title": "La distancia que se repite",
      "idea": "Una red cristalina se repite mediante traslaciones. En difracción, ondas dispersadas por planos separados d pueden interferir constructivamente cuando 2d sen θ=nλ. θ es el ángulo con el plano y n un entero positivo.",
      "pregunta": "En una cadena perfecta los átomos están en 0, a, 2a y 3a. Un desplazamiento de a, lejos de los bordes, ¿reproduce el mismo entorno?",
      "opciones": [
        "Sí.",
        "No, porque cada átomo tiene una coordenada distinta."
      ],
      "diagnostico": "La simetría compara entornos físicos, no etiquetas de posición.",
      "pasos": [
        "Con λ=0,2 nm y d=0,2 nm, para n=1 se requiere sen θ=0,5, es decir, θ=30°.",
        "El máximo n físicamente posible cumple nλ≤2d. Un ángulo admisible no garantiza una intensidad grande: también influyen los átomos dentro de la celda."
      ],
      "practica": "Con d=0,15 nm y λ=0,2 nm, ¿es geométricamente posible el segundo orden?",
      "respuesta": "No.",
      "solucion": "Para n=2 se necesitaría sen θ=0,4/0,3, mayor que uno.",
      "reto": "Un cristal produce un máximo de difracción con radiación de longitud de onda 0,1 nm a un ángulo de 30° medido respecto a los planos. ¿Fija por sí sola el espaciado entre planos si desconoces el orden?",
      "modelo": "No. Como 2 sen 30°=1, d=n·0,1 nm. Tanto 0,1 nm en primer orden como 0,2 nm en segundo orden encajan."
    },
    {
      "id": "vibraciones",
      "title": "Cómo se mueve una cadena",
      "idea": "En una cadena homogénea, los modos normales son patrones que oscilan con una frecuencia propia. Para masas m y muelles k separados a, ω(q)=2√(k/m)·abs(sen(qa/2)). q mide cómo varía la fase de átomo a átomo.",
      "pregunta": "Si todos los átomos de una cadena ideal de muelles se desplazan exactamente lo mismo, ¿se estiran los muelles internos?",
      "opciones": [
        "No.",
        "Sí, porque los átomos cambian de posición."
      ],
      "diagnostico": "El alargamiento depende de la diferencia entre posiciones vecinas.",
      "pasos": [
        "Para q=0 todos se mueven juntos y ω=0 en la cadena libre. Para q=π/a los vecinos oscilan en oposición y ω=2√(k/m).",
        "Si cuadruplicas m manteniendo k y q, la frecuencia se reduce a la mitad. Al cuantizar una vibración, cada cuanto de energía ℏω recibe el nombre de fonón."
      ],
      "practica": "¿Qué ocurre con la frecuencia del modo q=π/a si k se multiplica por nueve?",
      "respuesta": "Se triplica.",
      "solucion": "El factor √k cambia por √9=3.",
      "reto": "Un modo de cadena cambia su frecuencia máxima de 8 a 4 unidades al variar solo la especie atómica. Suponiendo k igual, ¿qué factor de masa explica el cambio?",
      "modelo": "Para el máximo, ω es proporcional a 1/√m. Reducir ω a la mitad exige cuadruplicar m."
    },
    {
      "id": "bandas",
      "title": "Estados que pueden transportar carga",
      "idea": "Una banda es un intervalo de energías electrónicas permitidas en un sólido extenso. Una banda llena separada por una brecha de la siguiente suele impedir conducción a temperatura cero en un cristal ideal sin otros portadores.",
      "pregunta": "Un electrón en una banda completamente llena intenta cambiar a un estado cercano ya ocupado con el mismo espín. ¿Puede hacerlo libremente?",
      "opciones": [
        "No.",
        "Sí, porque la banda contiene muchos electrones."
      ],
      "diagnostico": "El principio de exclusión impide ocupar otra vez el mismo estado cuántico completo.",
      "pasos": [
        "En un modelo elemental, una brecha de 2 eV exige al menos 2 eV para promover un electrón desde el borde de valencia al de conducción.",
        "Al promoverlo queda un hueco. Tanto el electrón móvil como el hueco pueden contribuir al transporte. El umbral energético es una condición necesaria; las reglas de transición y el momento pueden importar."
      ],
      "practica": "¿Basta un fotón de 1,5 eV para salvar esa brecha ideal de 2 eV en un proceso de un fotón desde el borde?",
      "respuesta": "No.",
      "solucion": "Le faltan 0,5 eV bajo las hipótesis del problema.",
      "reto": "Dos sólidos tienen igual brecha medida. ¿Puedes afirmar que tienen la misma conductividad a temperatura ambiente?",
      "modelo": "No. Influyen dopaje, densidad y movilidad de portadores, defectos y estructura de bandas. La brecha por sí sola no determina la conductividad."
    },
    {
      "id": "orden",
      "title": "Muchos imanes pequeños",
      "idea": "Un parámetro de orden resume una organización colectiva. Para espines ±1, m=(N↑−N↓)/N. El valor cero puede ocultar un patrón alterno ordenado o una mezcla desordenada.",
      "pregunta": "Una red tiene 70 espines hacia arriba y 30 hacia abajo, todos de igual momento. ¿Es cero su magnetización neta en ese eje?",
      "opciones": [
        "No, hay un exceso de 40 hacia arriba.",
        "Sí, porque existen ambas orientaciones."
      ],
      "diagnostico": "Contar las dos direcciones no basta. Importa su diferencia.",
      "pasos": [
        "Con 70 y 30 resulta m=0,4. Si inviertes todos los espines pasa a −0,4 aunque el grado de alineamiento siga igual.",
        "En una cadena perfectamente alterna con igual número de signos, m=0 pero cada par vecino tiene producto −1. La correlación vecinal revela orden antiferromagnético."
      ],
      "practica": "En una cadena periódica con todos los espines hacia arriba, ¿qué valen m y el producto de vecinos?",
      "respuesta": "Ambos valen +1.",
      "solucion": "Todas las contribuciones tienen signo positivo.",
      "reto": "Dos configuraciones dan m=0. En la primera todo par vecino tiene signos opuestos. En la segunda los signos son independientes con probabilidades iguales. ¿Qué medida distinguiría los patrones?",
      "modelo": "El promedio de los productos vecinos vale −1 en la primera, y su esperanza es 0 en la segunda. En una muestra finita ese segundo promedio puede fluctuar."
    },
    {
      "id": "transporte",
      "title": "Cuántas causas puede ocultar una resistencia",
      "idea": "En una barra uniforme óhmica, R=ρL/A. ρ es resistividad, L longitud entre puntos de medida y A sección. En una medida a dos terminales, una resistencia de contacto puede sumarse al resultado.",
      "pregunta": "Dos barras del mismo material y temperatura tienen distinta longitud. ¿Tiene que coincidir su resistencia medida?",
      "opciones": [
        "No, la geometría importa.",
        "Sí, la resistencia solo depende del material."
      ],
      "diagnostico": "La resistividad es propiedad del material bajo condiciones especificadas. La resistencia también depende de la forma y los contactos.",
      "pasos": [
        "Con A=1 mm² y distancias 1 y 3 cm se miden 2 y 4 Ω. Si los contactos aportan lo mismo en ambos ensayos, la pendiente es (4−2)/(3−1)=1 Ω/cm.",
        "La recta extrapola a 1 Ω de intercepto. La resistividad vale pendiente por A: 100 Ω/m × 10⁻⁶ m²=10⁻⁴ Ω·m. La extrapolación depende del modelo de contactos constante."
      ],
      calculo: {"answer": 5, "unit": "Ω"},
      "practica": "En esas condiciones, ¿qué resistencia se espera a 4 cm?",
      "respuesta": "5 Ω.",
      "solucion": "La contribución volumétrica sería 4 Ω y la contribución fija 1 Ω.",
      "reto": "Una película a dos terminales parece mostrar un aumento de resistencia al enfriarse. ¿Qué medidas distinguirían un cambio del material de uno en los contactos?",
      "modelo": "Separaría la inyección de corriente de la lectura de tensión mediante cuatro terminales, o compararía diferentes longitudes y el intercepto a cada temperatura. Mantendría sección, corriente y temperatura controladas y comprobaría que la respuesta sea óhmica."
    }
  ]
});
