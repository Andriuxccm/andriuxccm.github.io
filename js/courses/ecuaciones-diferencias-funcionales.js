import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "ecuaciones-diferencias-funcionales",
  "title": "Ecuaciones en diferencias y funcionales",
  "subject": "math",
  "cover": "diffeq",
  "tagline": "Descubre qué reglas determinan una sucesión o incluso una función entera.",
  "description": "Resuelve modelos discretos, estudia cuándo conservan su equilibrio y decide qué hipótesis hacen única una función.",
  "lessons": [
    {
      "id": "primer-orden",
      "title": "Cambios proporcionales con una entrada fija",
      "idea": "Una ecuación en diferencias relaciona valores de una sucesión en índices enteros. En xₙ₊₁=axₙ+b, a multiplica el estado actual y b es la aportación en cada paso.",
      "pregunta": "Una máquina conserva media carga y añade 6 unidades por turno. Si contiene 12, ¿qué ocurrirá?",
      "opciones": [
        "Se queda en 12.",
        "Pasa a 18."
      ],
      "diagnostico": "Primero se conserva solo la mitad de la carga antigua.",
      "pasos": [
        "Un equilibrio L satisface L=L/2+6; por tanto L=12.",
        "Resta L a ambos lados: xₙ₊₁−12=(xₙ−12)/2.",
        "Desde x₀=4, la desviación inicial es −8. Tras n pasos vale −8/2ⁿ y el estado vale 12−8/2ⁿ."
      ],
      "practica": "Desde x₀=20, ¿en qué primer turno la máquina alcanza una distancia del equilibrio de 1 unidad o menos?",
      "respuesta": "En el tercer turno.",
      "solucion": "Al inicio la desviación es 8. Tras cada actualización se reduce a la mitad. Las distancias son 4, 2 y 1 en los turnos 1, 2 y 3.",
      "reto": "En un recipiente, cada turno queda un tercio del contenido y entran 8 litros. Después de dos turnos hay 13 litros. ¿Cuántos había inicialmente?",
      "modelo": "La regla hacia atrás es xₙ=3(xₙ₊₁−8). El turno anterior tenía 15 litros. El inicial tenía 21. Comprueba: 21→15→13.",
      "widget": {kind:'graph',xmin:0,xmax:7,ymin:0,ymax:22,grid:1,gridY:4,axes:{xlabel:'turno n',ylabel:'estado'},params:{x:{min:0,max:20,step:1,value:4,label:'Estado inicial',color:'blue'}},points:Array.from({length:8},(_,n)=>({x:()=>n,y:p=>12+(p.x-12)/2**n,color:'blue'})),curves:[{f:()=>12,color:'teal'}]}
    },
    {
      "id": "segundo-orden",
      "title": "Cuando hacen falta dos datos",
      "idea": "En una regla de segundo orden, el término siguiente puede depender de los dos anteriores. Para coeficientes constantes se ensayan sucesiones rⁿ. Los valores que funcionan son raíces de la ecuación característica.",
      "pregunta": "Si xₙ₊₂=3xₙ₊₁−2xₙ, ¿basta conocer x₀ para fijar todos los términos?",
      "opciones": [
        "No, también hace falta x₁.",
        "Sí, la regla solo tiene dos coeficientes."
      ],
      "diagnostico": "La primera actualización calcula x₂ a partir de dos estados.",
      "pasos": [
        "Para probar rⁿ se llega a r²=3r−2. Factoriza (r−1)(r−2)=0.",
        "Los modos son 1 y 2ⁿ. Una solución es A+B·2ⁿ; estos dos modos independientes abarcan los datos iniciales.",
        "Con x₀=3 y x₁=5 resulta A+B=3 y A+2B=5, luego B=2 y A=1."
      ],
      "practica": "Con la misma regla y x₀=x₁=4, ¿cómo es xₙ?",
      "respuesta": "Es constante e igual a 4.",
      "solucion": "Al restar las dos condiciones A+B=4 y A+2B=4 sale B=0. El único modo presente es el constante. Sustituye 4 en la regla para verificarlo.",
      "reto": "Una sucesión cumple yₙ₊₂=4yₙ₊₁−4yₙ. Alguien propone que todas sus soluciones son A·2ⁿ. ¿Explica eso y₀=0 e y₁=2? Encuentra una solución.",
      "modelo": "La propuesta fuerza A=0 y fallaría en y₁. La raíz 2 es doble. La sucesión yₙ=n·2ⁿ tiene los datos pedidos. Al sustituir, el lado derecho es [2(n+1)−n]·2ⁿ⁺²=(n+2)·2ⁿ⁺²."
    },
    {
      "id": "estabilidad",
      actividades: [
        {
          "type": "mcq",
          "title": "Lee el multiplicador en los datos",
          "prompt": "Una recurrencia xₙ₊₁=L+a(xₙ−L) tiene equilibrio L=10. Dos valores sucesivos son 14 y 8. Si se mantiene la regla, ¿cuál será el siguiente valor?",
          "choices": [
            {
              "t": "−1",
              "why": "La nueva desviación es +1. El dato pedido es la posición respecto del origen, no la desviación respecto de 10."
            },
            {
              "t": "11",
              "ok": true
            },
            {
              "t": "9",
              "why": "La desviación debe cambiar de signo otra vez, pues a es negativo. El nuevo valor queda por encima de 10."
            }
          ],
          "explain": "Las dos primeras desviaciones son 4 y −2, así que a=−1/2. La siguiente desviación vale (−1/2)(−2)=1 y la posición vale 10+1=11."
        }
      ],
      "title": "Un equilibrio puede atraer, repeler u oscilar",
      "idea": "Para una actualización afín, la desviación respecto al equilibrio se multiplica por a. El signo decide si cambia de lado; su magnitud decide si crece.",
      "pregunta": "Una desviación pasa de +8 a −4 y luego a +2. ¿Se está alejando del equilibrio?",
      "opciones": [
        "No, alterna y se acerca.",
        "Sí, porque cruza el equilibrio."
      ],
      "diagnostico": "La distancia es la magnitud de la desviación. Está pasando de 8 a 4 a 2.",
      "pasos": [
        "Para xₙ₊₁=−0,5xₙ+9, resuelve L=−0,5L+9 y obtén L=6.",
        "Si empiezas en 10, la desviación es 4 y luego −2. Las primeras posiciones son 10,4,7.",
        "Cuando el multiplicador tiene magnitud 1, la distancia puede conservarse y no hay atracción."
      ],
      "practica": "Para xₙ₊₁=12−xₙ con x₀=2, ¿cuáles son los valores visitados?",
      "respuesta": "2 y 10.",
      "solucion": "El equilibrio es 6 y el multiplicador es −1. La desviación alterna entre −4 y +4 sin encogerse.",
      "reto": "Un controlador lineal tiene equilibrio 50. Una desviación inicial de 3 pasa a −6 en el turno siguiente. ¿Cuándo superará por primera vez una distancia de 20 si la regla no cambia?",
      "modelo": "El multiplicador es −2. Las distancias son 3, 6, 12 y 24. Supera 20 en el tercer turno."
    },
    {
      "id": "funcionales",
      "title": "Una identidad para todos los argumentos",
      "idea": "Una ecuación funcional relaciona valores de una misma función en varios puntos. Para la aditividad, f(x+y)=f(x)+f(y). El dominio y la regularidad son parte del problema.",
      "pregunta": "Si la aditividad vale en todos los reales, ¿puede f(0) ser distinto de cero?",
      "opciones": [
        "No.",
        "Sí, puede elegirse libremente."
      ],
      "diagnostico": "Pon x=y=0. La igualdad resultante es f(0)=2f(0).",
      "pasos": [
        "Repite una suma para obtener f(nx)=nf(x) cuando n es entero positivo; usa f(−x)=−f(x) para extenderlo.",
        "Para un racional m/n, aplica la regla a n copias de m/n. Sale f(m/n)=(m/n)f(1).",
        "Si f es continua en cero, la aditividad da continuidad en todo punto. Aproximar por racionales extiende entonces la fórmula a todos los reales."
      ],
      calculo: {"answer": -10},
      "practica": "Una función aditiva en los reales cumple f(3)=12. Sin suponer continuidad, ¿cuánto vale f(−5/2)?",
      "respuesta": "−10.",
      "solucion": "Primero f(1)=4. La aditividad fija f sobre todos los racionales. Multiplica −5/2 por 4. La continuidad solo sería necesaria para el paso general a los irracionales.",
      "reto": "Dos algoritmos producen funciones continuas que cumplen g(x+1)=g(x)+2 y g(0)=0. ¿Tienen que producir lo mismo en x=1/4?",
      "modelo": "No. g(x)=2x y h(x)=2x+sen(2πx) cumplen la misma regla y el mismo origen porque el seno tiene período 1. En x=1/4 dan 1/2 y 3/2. La regla de desplazamiento no exige aditividad para todo par."
    },
    {
      "id": "forzamiento",
      "title": "Recurrencias con una entrada que cambia",
      "idea": "Una recurrencia no homogénea recibe una entrada en cada turno. En yₙ₊₁−yₙ=bₙ, el cambio neto después de varios turnos es la suma de las entradas.",
      "pregunta": "Si los incrementos de una puntuación son 1, 2 y 3, ¿cuánto añade el tercer turno por sí solo?",
      "opciones": [
        "3 unidades.",
        "6 unidades."
      ],
      "diagnostico": "El aumento del turno es 3. Se obtiene 6 al sumar los tres aumentos.",
      "pasos": [
        "Para yₙ₊₁−yₙ=n+1 y y₀=2, escribe por separado las igualdades de los primeros turnos.",
        "Al sumarlas, cada término interior aparece una vez a cada lado. Queda yₙ−2=1+2+…+n=n(n+1)/2.",
        "Comprueba la fórmula restando yₙ de yₙ₊₁: aparece n+1, como exige la regla."
      ],
      calculo: {"answer": 104},
      "practica": "Un marcador comienza en 4 y en el turno k suma 2k−1 para k=1,2,… ¿Qué marca después del décimo turno?",
      "respuesta": "104.",
      "solucion": "La suma de los diez primeros impares es 100. Puedes obtenerla como 2(1+…+10)−10=100. Añade los 4 iniciales.",
      "reto": "Una sucesión cumple yₙ₊₁=2yₙ+2ⁿ y empieza en cero. ¿Cuál es el valor en el cuarto turno? ¿Cómo expresarías yₙ?",
      "modelo": "Los valores son 0,1,4,12,32. Para ver la regla divide el estado del turno n por 2ⁿ: la nueva sucesión suma 1/2 en cada paso. Por tanto yₙ=n·2ⁿ/2, que da 32 para n=4."
    }
  ]
});
