import {actividadesPrevias} from '../topics/actividades-fisica-previas.js';
import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "sistemas-complejos",
  "title": "Sistemas complejos y fenómenos colectivos",
  "cover": "graphs",
  "subject": "physics",
  "tagline": "De reglas locales sencillas a agrupamientos, umbrales y avalanchas.",
  "description": "Experimenta con vecinos en una red, sigue cómo crece una perturbación y distingue transición colectiva de sensibilidad a las condiciones iniciales.",
  "lessons": [
    {
      "id": "vecinos",
      widget: {kind:'figure',w:400,h:200,label:'Cuatro nodos en un ciclo, con colores alternos A y B.',draw:({s})=>[
 s('path',{d:'M130 42 H270 V158 H130 Z',fill:'none',stroke:'var(--ink)','stroke-width':3}),
 ...[[130,42,'A'],[270,42,'B'],[270,158,'A'],[130,158,'B']].flatMap(([x,y,t])=>[s('circle',{cx:x,cy:y,r:23,fill:t==='A'?'var(--blue)':'var(--coral)'}),s('text',{x,y:y+6,'text-anchor':'middle',fill:'var(--ink)','font-size':18,text:t})])]},
      "title": "Reglas locales en una red",
      "idea": "Una red o grafo describe quién interactúa con quién. Una regla local usa únicamente los estados vecinos. Actualizar a la vez significa que todos leen el estado antiguo antes de escribir el nuevo.",
      "pregunta": "Cuatro agentes forman un anillo. Cada uno copia el color mayoritario de sus dos vecinos y conserva su color en caso de empate. En un patrón alterno, ¿al actualizarlos simultáneamente se vuelven todos del mismo color?",
      "opciones": [
        "No, todos invierten su color.",
        "Sí, una mayoría siempre crea consenso."
      ],
      "diagnostico": "Cada agente ve dos vecinos iguales entre sí y opuestos a él. No hay mayoría global impuesta.",
      "pasos": [
        "Marca el anillo A,B,A,B. Los vecinos de cada A son B, así que los dos A pasan a B. Los B siguen el mismo razonamiento en sentido contrario.",
        "Queda B,A,B,A. En la siguiente ronda vuelve A,B,A,B. La regla produce un ciclo colectivo de período dos."
      ],
      "practica": "Si los cuatro agentes parten A,A,A,A, ¿qué ocurre?",
      "respuesta": "El patrón permanece fijo.",
      "solucion": "Cada uno recibe dos votos A en cada ronda.",
      "reto": "Tres agentes en triángulo parten A,A,B. En cada ronda todos adoptan simultáneamente el color mayoritario de sus dos vecinos y conservan el suyo si hay empate. ¿Qué estado se alcanza y en cuántas rondas?",
      "modelo": "Cada A ve un empate y conserva A. El B ve dos A y cambia. Queda A,A,A tras una ronda y a partir de ahí permanece fijo."
    },
    {
      "id": "umbral",
      "title": "Un puente en una red",
      "idea": "Una componente es un conjunto de nodos alcanzables entre sí. En percolación, enlaces o sitios pueden quedar ocupados con cierta probabilidad p. La conectividad a larga distancia depende de la estructura y de p.",
      "pregunta": "Dos grupos muy conectados comparten un solo enlace. ¿Puede cortar ese enlace separar a todos los miembros de un grupo de los del otro?",
      "opciones": [
        "Sí.",
        "No, porque cada grupo tiene muchos enlaces."
      ],
      "diagnostico": "Muchos enlaces internos no crean una ruta alternativa entre grupos.",
      "pasos": [
        "Dibuja una cadena de tres enlaces. Para conectar sus extremos se necesitan los tres. Con independencia y p=1/2, la probabilidad es 1/8.",
        "Dos enlaces alternativos independientes entre los mismos extremos dan otro resultado: solo fallas si ambos faltan, así que la probabilidad de conexión es 1−(1/2)²=3/4."
      ],
      calculo: {"answer": 0.6561},
      "practica": "Cuatro enlaces independientes en serie están abiertos con probabilidad 0,9. ¿Qué probabilidad hay de conexión?",
      "respuesta": "0,6561.",
      "solucion": "0,9⁴=0,6561. La cuenta cambiaría si compartieran una causa de fallo.",
      "reto": "Una red une dos terminales mediante dos rutas independientes. Una tiene dos enlaces en serie y otra uno solo. Los tres enlaces funcionan independientemente con probabilidad 1/2 cada uno. ¿Con qué probabilidad se comunican?",
      "modelo": "La primera ruta funciona con 1/4 y la segunda con 1/2. Fallan ambas con (3/4)(1/2)=3/8. La conexión tiene probabilidad 5/8."
    },
    {
      "id": "ramificacion",
      "actividades": actividadesPrevias["sistemas-complejos"]["ramificacion"],
      "title": "Una perturbación que se propaga",
      "idea": "Si las activaciones son independientes, sin solapes ni agotamiento, el número esperado en la generación n es Z₀Rⁿ. R es la media de nuevos elementos por elemento activo.",
      "pregunta": "En un modelo cada elemento activado activa en promedio 0,8 elementos nuevos. ¿Garantiza eso que cada avalancha disminuya desde su primer paso?",
      "opciones": [
        "No.",
        "Sí, el promedio es inferior a uno."
      ],
      "diagnostico": "El promedio entre repeticiones no fija el resultado de una sola avalancha.",
      "pasos": [
        "Desde 100 elementos con R=0,8 se esperan 80 en la primera generación y 64 en la segunda.",
        "Un R superior a uno permite crecimiento promedio temprano. Los recursos finitos o la repetición de vecinos pueden frenar el crecimiento en una red real."
      ],
      calculo: {"answer": 7.2},
      "practica": "Con 5 activos y R=1,2, ¿cuántos se esperan dos generaciones más tarde?",
      "respuesta": "7,2.",
      "solucion": "5 × 1,2²=7,2 es una esperanza. Un recuento individual siempre será entero.",
      "reto": "Un informe observa 3, 5 y 4 activos en tres generaciones y declara demostrado que cada activo genera en promedio más de uno nuevo. ¿Está justificada la conclusión?",
      "modelo": "No. Una única realización corta fluctúa y ni siquiera crece en cada paso. Se necesitan más datos, una regla de estimación y comprobar solapes o agotamiento."
    },
    {
      "id": "sensibilidad",
      "title": "Un pronóstico con horizonte",
      "idea": "La sensibilidad describe cómo crece una pequeña diferencia inicial bajo la misma regla. El crecimiento exponencial local limita la predicción aunque la regla sea determinista.",
      "pregunta": "Dos estados iniciales casi iguales evolucionan con una separación que se duplica en cada iteración. ¿Cuánto tarda en crecer de 0,001 a 0,008?",
      "opciones": [
        "Tres iteraciones.",
        "Ocho iteraciones."
      ],
      "diagnostico": "Tras cada paso se multiplica por dos: 0,002; 0,004; 0,008.",
      "pasos": [
        "En el rango donde vale δₙ≈δ₀·2ⁿ, una tolerancia de 0,016 se alcanza desde 0,001 tras cuatro pasos.",
        "Si reduces el error inicial a la mitad, ganas un paso antes de alcanzar el mismo umbral. Fuera del rango pequeño la relación puede dejar de valer."
      ],
      calculo: {"answer": 0.054},
      "practica": "Con factor 3 y error inicial 0,002, ¿qué separación estimas tras tres pasos?",
      "respuesta": "0,054.",
      "solucion": "0,002 × 3³=0,054 siempre que siga vigente la aproximación local.",
      "reto": "Al refinar el paso temporal, dos simulaciones dejan de separarse tan deprisa. ¿Es la divergencia inicial prueba suficiente de caos físico?",
      "modelo": "No. La discretización puede introducir divergencia espuria. Conviene comprobar convergencia temporal y estudiar perturbaciones pequeñas con la misma dinámica física."
    },
    {
      "id": "experimento",
      "title": "Distinguir un patrón de un efecto de tamaño",
      "idea": "Para estudiar un umbral se define una familia de redes, una regla de ocupación y un observable. Un ejemplo es la fracción de nodos en la mayor componente. El experimento debe repetirse con diferentes tamaños y sorteos independientes.",
      "pregunta": "Una red de cien nodos pasa bruscamente de casi desconectada a conectada al abrir un enlace. ¿Eso fija un umbral universal?",
      "opciones": [
        "No, puede ser un efecto de ese tamaño o realización.",
        "Sí, un salto brusco identifica por sí solo el umbral universal."
      ],
      "diagnostico": "Un grafo finito tiene enlaces concretos que pueden ser puentes. Su salto no describe todos los tamaños ni todas las redes.",
      "pasos": [
        "Con 40 nodos y componente mayor de 12, la fracción es 0,30. Con 400 nodos y componente de 80, la fracción es 0,20 aunque la componente contiene más nodos.",
        "Comparar fracciones a igual probabilidad p y promediar muchas realizaciones evita confundir crecimiento por tamaño con conectividad macroscópica. Conserva también la dispersión de los resultados."
      ],
      "practica": "Una red de 100 nodos tiene 50 en su mayor componente, y otra de 1000 tiene 300. ¿Cuál tiene mayor fracción conectada en su componente principal?",
      "respuesta": "La primera.",
      "solucion": "Las fracciones son 0,50 y 0,30. Para interpretar la tendencia hace falta saber si las redes y las condiciones son comparables.",
      "reto": "Un informe compara una red de 100 nodos con p=0,3 y otra de 1000 con p=0,5 y atribuye toda la diferencia al tamaño. Propón un diseño que permita separar los dos efectos.",
      "modelo": "Para cada tamaño ensaya la misma serie de valores de p y varias realizaciones aleatorias. Mantén la misma familia de grafos y definición de componente. A p fijo compara tamaños; a tamaño fijo compara p. Informa de variación entre realizaciones."
    }
  ]
});
