import {cursoRama} from '../topics/curso-rama.js';

const course=cursoRama({
  "id": "cohomologia-haces",
  "title": "Cohomología de haces",
  "cover": "topology",
  "tagline": "Cuándo una colección de datos locales describe un objeto global.",
  "description": "Comienza con dos mapas que se solapan. Aprende a restringir secciones, comprobar el pegado y medir una obstrucción con cociclos y cobordes.",
  "subject": "math",
  "lessons": [
    {
      "id": "secciones",
      "title": "Dos mapas de la misma calle",
      "idea": "Una sección sobre un abierto U es un dato definido en U. Restringirla a V⊂U significa conservar solo la parte en V. Un prehaz organiza estas restricciones y exige que restringir en etapas dé el mismo resultado.",
      "pregunta": "Dos mapas dan temperaturas distintas al mismo punto y al mismo instante. ¿Pueden ser restricciones exactas de una sola función?",
      "opciones": [
        "No.",
        "Sí, basta con que cada mapa sea continuo."
      ],
      "diagnostico": "Una función global debe asignar un único valor al punto común.",
      "pasos": [
        "Toma la función f(x)=x² en la recta. Restringir primero a (−2,2) y luego a (0,1) da la misma fórmula en (0,1) que restringir directamente.",
        "Las secciones no siempre son números. Pueden ser funciones continuas, campos de vectores o soluciones locales de una ecuación."
      ],
      "practica": "¿Dos funciones distintas en un intervalo pueden tener iguales restricciones a un subintervalo?",
      "respuesta": "Sí.",
      "solucion": "Pueden diferir fuera del subintervalo.",
      "reto": "Dos secciones coinciden sobre un solo abierto de una cubierta. ¿Cuándo fuerza eso que dos funciones globales coincidan por todas partes?",
      "modelo": "Se necesita cubrir todo el dominio con regiones de coincidencia. Una sola región deja puntos sin comprobar, salvo que haya hipótesis adicionales como continuación analítica."
    },
    {
      "id": "pegado",
      "title": "Comprobar todas las costuras",
      "idea": "Un haz añade una regla de pegado único: si las secciones locales de una cubierta coinciden en los solapamientos, existe exactamente una sección global que las restringe a ellas.",
      "pregunta": "Si dos funciones continuas coinciden en el solapamiento de sus dominios abiertos, ¿define su unión una función continua?",
      "opciones": [
        "Sí.",
        "Solo cuando son constantes."
      ],
      "diagnostico": "La continuidad se puede comprobar en entornos abiertos de cada punto.",
      "pasos": [
        "Sobre U=(−2,1) toma f(x)=x; sobre V=(0,2) toma g(x)=x para x≤1 y g(x)=2x−1 para x≥1. Ambas son continuas y coinciden en (0,1).",
        "Puedes usar f en U y g en V. En el solapamiento la elección no cambia el valor. La unión cubre (−2,2)."
      ],
      "practica": "¿Dos secciones constantes con valores diferentes pueden pegarse como función localmente constante en dos abiertos disjuntos?",
      "respuesta": "Sí.",
      "solucion": "El solapamiento está vacío. El valor puede diferir en componentes disjuntas.",
      "reto": "Una regla solo permite funciones constantes sobre cualquier abierto no vacío. En dos abiertos disjuntos se escogen 1 y 2. ¿Cumple esa regla el axioma de haz?",
      "modelo": "No. Son datos compatibles en la intersección vacía, pero no existe una única constante sobre la unión que tome ambos valores. El haz de funciones localmente constantes sí los admite."
    },
    {
      "id": "diferencias",
      "actividades": [
        {
          "type": "numeric",
          "title": "La orientación del tercer salto",
          "prompt": "Tres cartas se encuentran en un punto. Unas lecturas locales producen g₁₂ = 7 y g₂₃ = −4, con gᵢⱼ = sⱼ−sᵢ. ¿Qué valor debe tener g₃₁?",
          "answer": -3,
          "wrong": [
            {
              "v": 3,
              "why": "3 es el salto de 1 a 3. La pregunta recorre esa unión en el sentido inverso."
            },
            {
              "v": -11,
              "why": "Los cambios ya llevan signo. El segundo salto disminuye la lectura en cuatro."
            }
          ],
          "hint": "Recorre 1→2→3→1. Debes volver con la lectura inicial.",
          "explain": "Los dos primeros pasos suman 7−4 = 3, de modo que del tercero al primero hay que restar 3. La suma del ciclo es cero."
        }
      ],
      "title": "Medir incompatibilidades en solapamientos",
      "idea": "Para una cubierta y secciones aditivas, una 0-cocadena asigna sᵢ a cada abierto. Su coborde en la pareja i,j es (δs)ᵢⱼ=sⱼ−sᵢ tras restringir al solapamiento. Las diferencias de diferencias se cancelan en una intersección triple.",
      "pregunta": "Tres relojes indican a, b y c. ¿Pueden sus diferencias orientadas b−a, c−b y a−c sumar algo distinto de cero?",
      "opciones": [
        "No.",
        "Sí, si se cambia la hora de uno."
      ],
      "diagnostico": "Cada lectura aparece una vez con cada signo.",
      "pasos": [
        "En tres abiertos con intersección triple y secciones constantes 1,4,9, los saltos orientados son 3,5 y −8. La suma alrededor del triángulo es cero.",
        "Una asignación gᵢⱼ con g₁₂+g₂₃−g₁₃=0 sobre el triple se llama 1-cociclo. Todo coborde cumple la regla. La cohomología pregunta por el recíproco global."
      ],
      calculo: {"answer": -3},
      "practica": "Si g₁₂=2 y g₂₃=−5 en el triple, ¿qué g₁₃ exige la compatibilidad?",
      "respuesta": "−3.",
      "solucion": "La igualdad es g₁₃=g₁₂+g₂₃.",
      "reto": "Hay un punto que pertenece a tres cartas y se anotan saltos g₁₂=4, g₂₃=3 y g₁₃=6 allí. ¿Puede una elección de niveles locales explicar esos tres saltos?",
      "modelo": "No. Tendría que cumplirse 4+3=6 al sumar diferencias de niveles. La incompatibilidad ya aparece en ese punto."
    },
    {
      "id": "circulo",
      "actividades": [
        {
          "type": "multi",
          "title": "Cambia las alturas locales",
          "prompt": "Tres arcos cubren una circunferencia, sus solapamientos por parejas son conexos y la triple intersección está vacía. Se anotan los saltos en el orden 1→2, 2→3, 3→1. ¿Qué ternas pueden eliminarse ajustando una constante en cada arco?",
          "choices": [
            {
              "t": "(2, −5, 3)",
              "ok": true
            },
            {
              "t": "(0, 0, 0)",
              "ok": true
            },
            {
              "t": "(2, −5, −3)",
              "why": "La suma orientada es −6. Los cambios de constantes dejan esa suma igual."
            },
            {
              "t": "(1, 1, 1)",
              "why": "Una vuelta acumula 3. Cambiar los niveles locales modifica los saltos por diferencias que suman cero."
            }
          ],
          "explain": "Se necesita suma cero. También basta: en (2,−5,3), las alturas 0, 2 y −3 tienen esas diferencias. Restar esas alturas elimina los saltos."
        }
      ],
      "title": "Una vuelta que no puede corregirse",
      "idea": "Cubre una circunferencia con tres arcos cuyas intersecciones por parejas son conexas y no vacías, sin triple intersección. Para el haz localmente constante con valores reales los datos en cada solapamiento se reducen a un número. Todos los triples de saltos son cociclos para esta cubierta.",
      "pregunta": "En un circuito cerrado de tres estaciones, ¿pueden los tres aumentos orientados valer 1 si cada estación tiene una única altura?",
      "opciones": [
        "No.",
        "Sí, basta con elevar todas por igual."
      ],
      "diagnostico": "La suma de diferencias de alturas reales debe volver a cero.",
      "pasos": [
        "Orienta las aristas 1→2→3→1. Si los saltos son (2,1,−3), elige s₁=0, s₂=2, s₃=3. El salto de vuelta es −3. Es un coborde.",
        "Con (2,1,0) la suma es 3. Cambiar niveles locales solo añade diferencias cuya suma es cero. Queda una clase no trivial. Para esta buena cubierta el grupo H¹ de la circunferencia es una copia de R."
      ],
      "practica": "¿Representan (1,1,1) y (0,3,0) la misma clase?",
      "respuesta": "Sí.",
      "solucion": "Su diferencia suma cero, así que es un coborde en esta cubierta.",
      "reto": "En esa cubierta circular sin intersección triple se dan saltos (5,−2,−1). ¿Es posible retirarlos todos cambiando el nivel elegido en cada arco?",
      "modelo": "No. El total orientado es 2. Toda corrección por niveles tiene total cero y conserva ese 2.",
      "widget": {kind:'figure',w:450,h:165,label:"Tres cartas solapadas en ciclo y los saltos de nivel en las intersecciones.",draw:({s})=>[[0, 0, "A → B"], [1, 1, "B → C"], [2, 0, "C → A"], [0, 1, "+2"], [1, 0, "+1"], [2, 1, "−3"]].flatMap(([col,row,text])=>[s('rect',{x:18+col*140,y:18+(1-row)*70,width:126,height:52,rx:9,fill:row?'var(--teal-soft)':'var(--blue-soft)',stroke:row?'var(--teal)':'var(--blue)','stroke-width':2}),s('text',{x:81+col*140,y:51+(1-row)*70,'text-anchor':'middle',fill:'var(--ink)','font-size':18,text})])}
    },
    {
      "id": "exactitud",
      "title": "Por qué fallan las soluciones globales",
      "idea": "El mapa u↦exp(2πiu) lleva funciones reales continuas a funciones continuas con valores en el círculo. Localmente existen argumentos. Su núcleo son las funciones continuas con valores enteros, que son localmente constantes.",
      "pregunta": "Cada punto de una circunferencia tiene un entorno con un ángulo continuo en radianes. ¿Se deduce que hay un único ángulo real continuo sobre toda la circunferencia que represente cada punto?",
      "opciones": [
        "No.",
        "Sí, solo hay que elegir el origen de ángulos."
      ],
      "diagnostico": "Las ramas pueden diferir por vueltas enteras en las costuras.",
      "pasos": [
        "Considera la aplicación identidad del círculo. Al parametrizar una vuelta por t entre 0 y 1, un argumento continuo en vueltas tendría que crecer en una unidad del inicio al final.",
        "Como los extremos representan el mismo punto, una función global real debería dar el mismo valor en ambos. El salto entero mide la obstrucción. Esto ejemplifica por qué resolver localmente no garantiza resolver globalmente."
      ],
      "practica": "¿Admite argumento global la aplicación constante de valor 1?",
      "respuesta": "Sí.",
      "solucion": "La función real constante cero se envía al valor 1.",
      "reto": "La función f(exp(2πit))=exp(4πit) da dos vueltas. ¿Podría escribirse como exp(2πig) con g real y continua en todo el círculo?",
      "modelo": "Al levantarla sobre el intervalo, g(t)−2t sería entero y continuo y por tanto constante. Su cambio total sería 2. Pero g debería volver al mismo valor en el punto de partida. Es imposible."
    }
  ]
});
course.examen.push({
  "leccion": "circulo",
  "pregunta": "Tres cartas cubren un círculo, se solapan por parejas de forma conexa y no hay triple intersección. Los saltos en la orientación 1→2→3→1 son −2, 7 y −1. ¿Cuánto vale el período orientado?",
  "respuesta": 4,
  "solucion": "La suma orientada es −2+7−1=4. Cambiar niveles en las cartas no altera esa suma.",
  "variante": "Cálculo independiente"
});
export default course;
