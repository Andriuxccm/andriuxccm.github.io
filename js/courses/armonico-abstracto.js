import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "armonico-abstracto",
  "title": "Análisis armónico abstracto",
  "subject": "math",
  "cover": "fourier",
  "tagline": "Descompón señales sobre grupos finitos y sobre el círculo.",
  "description": "Empieza siguiendo cuatro luces en una rueda y llega a caracteres, convolución y conservación de la energía.",
  "lessons": [
    {
      "id": "caracteres",
      "title": "Una vuelta en cuatro pasos",
      "idea": "En el grupo cíclico de cuatro posiciones se suma módulo 4. Un carácter es una función χ con valores complejos de módulo 1 que cumple χ(a+b)=χ(a)χ(b).",
      "pregunta": "Si el valor de un paso es i, ¿qué valor corresponde a dos pasos?",
      "opciones": [
        "−1",
        "2i"
      ],
      "diagnostico": "Se multiplican las fases: i·i=−1.",
      "pasos": [
        "Con χ(0)=1, escribe los valores de χ(n)=iⁿ para n=0,1,2,3. Sale 1,i,−1,−i.",
        "Un cuarto paso multiplica por i y devuelve 1. La rueda encaja porque i⁴=1.",
        "En un grupo cíclico de N posiciones, la fase u de un paso debe satisfacer uᴺ=1."
      ],
      "practica": "¿Puede −1 ser la fase de un paso en una rueda de tres posiciones?",
      "respuesta": "No.",
      "solucion": "Después de tres pasos debe recuperarse el valor de cero, que es 1. Pero (−1)³=−1. La propuesta no respeta la identificación de tres pasos con cero.",
      "reto": "Una rueda tiene seis posiciones. Una propuesta asigna al paso la fase exp(2πi/3). ¿Es un carácter válido, y distingue todas las posiciones?",
      "modelo": "Sí, su sexta potencia es 1. No distingue todas: después de tres pasos ya se recupera 1. Las posiciones 0 y 3 comparten valor, igual que 1 y 4.",
      "widget": {kind:'figure',w:320,h:180,label:'Cuatro fases en la circunferencia unidad, recorridas en sentido antihorario.',draw:({s})=>[s('circle',{cx:155,cy:90,r:60,fill:'none',stroke:'var(--blue)','stroke-width':3}),...[[215,90,'1',235,96],[155,30,'i',155,20],[95,90,'−1',64,96],[155,150,'−i',155,173]].flatMap(([cx,cy,t,x,y])=>[s('circle',{cx,cy,r:6,fill:'var(--teal)'}),s('text',{x,y,text:t,fill:'var(--ink)','text-anchor':'middle','font-size':18})])]}
    },
    {
      "id": "coeficientes",
      "title": "Extraer patrones por ortogonalidad",
      "idea": "Sobre una rueda de N posiciones se define el producto interno promediando f(n) por el conjugado de g(n). Los distintos caracteres son ortogonales. Cada promedio con un carácter extrae su coeficiente.",
      "pregunta": "Las luces tienen valores 3,1,3,1. ¿Qué valor queda si las promedias sin pesos?",
      "opciones": [
        "2",
        "4"
      ],
      "diagnostico": "Hay cuatro entradas. Divide la suma 8 entre cuatro.",
      "pasos": [
        "El carácter alternante es 1,−1,1,−1.",
        "Multiplica entrada a entrada: 3,−1,3,−1. La media es 1.",
        "Reconstruye: 2 más una copia del patrón alternante da exactamente 3,1,3,1."
      ],
      calculo: {"answer": -2},
      "practica": "Para las luces 1,5,1,5, ¿cuál es el coeficiente del patrón alternante?",
      "respuesta": "−2.",
      "solucion": "La media con los signos alternos es (1−5+1−5)/4. El resultado negativo indica que las posiciones impares recibieron más luz.",
      "reto": "Solo la posición 0 de una rueda de cuatro luces tiene valor 4. ¿Cuáles son sus cuatro coeficientes con la normalización por promedio?",
      "modelo": "Todos valen 1. Cada carácter y su conjugado valen 1 en la posición 0. En la suma solo sobrevive la contribución 4, que se divide entre 4."
    },
    {
      "id": "convolucion",
      actividades: [
        {
          "type": "numeric",
          "title": "Cruza el cierre de la rueda",
          "prompt": "Cuatro luces, numeradas de 0 a 3, tienen valores (1,2,4,8). Cada nueva luz toma el promedio de su valor anterior y el de su vecina inmediatamente anterior en la rueda. ¿Qué valor queda en la posición 0?",
          "answer": 4.5,
          "wrong": [
            {
              "v": 1.5,
              "why": "El 2 es el valor de la vecina siguiente, en posición 1. La vecina anterior a 0 está en posición 3."
            },
            {
              "v": 0.5,
              "why": "Antes de 0 la rueda continúa por 3. El valor de esa vecina cuenta en el promedio."
            }
          ],
          "explain": "En índices módulo 4, −1 corresponde a 3. Se promedian 1 y 8, por lo que queda 9/2."
        }
      ],
      "title": "Un filtro que respeta los giros",
      "idea": "En este curso el filtro circular usa suma ordinaria: (f*g)(n)=Σ f(n−j)g(j). Se resta módulo N. El núcleo g describe el peso de cada desplazamiento.",
      "pregunta": "Si g tiene peso 1 solo en j=1, ¿qué valor aparece en la posición n?",
      "opciones": [
        "El valor anterior f(n−1).",
        "El valor f(1) en todas las posiciones."
      ],
      "diagnostico": "El único sumando conservado usa la entrada n−1; esa entrada varía con n.",
      "pasos": [
        "Pon pesos 1/2 en j=0 y j=1 para promediar cada luz con su vecina anterior.",
        "Si f alterna 1,−1, cada salida es cero. Si es constante, queda intacta.",
        "Para un carácter χ, la salida es χ(n) multiplicado por Σ g(j)conjugado(χ(j)). Los caracteres son modos propios del filtro."
      ],
      "practica": "En la rueda f=(8,0,0,0), aplica el filtro de dos pesos iguales. ¿Qué luces se encienden?",
      "respuesta": "Las posiciones 0 y 1 con intensidad 4.",
      "solucion": "En n=0 se promedian f(0)=8 y f(3)=0. En n=1 se promedian f(1)=0 y f(0)=8. Las otras dos parejas contienen solo ceros.",
      "reto": "Un filtro tiene pesos a en j=0 y b en j=1. Conserva toda señal constante y reduce a la mitad el patrón alternante sin invertirlo. ¿Qué pesos tiene?",
      "modelo": "Conservar las constantes exige a+b=1. Para el patrón alternante el vecino cambia el signo, así que a−b=1/2. Al resolver sale a=3/4 y b=1/4."
    },
    {
      "id": "haar",
      "title": "Del grupo finito al círculo",
      "idea": "Un promedio invariante por traslaciones recibe el nombre de promedio de Haar. En un grupo finito es el promedio uniforme. En el círculo es la integral respecto a dθ/(2π) entre cero y 2π.",
      "pregunta": "Giras una rueda sin cambiar sus intensidades. ¿Qué propiedad debe tener su intensidad media si ningún punto tiene privilegio?",
      "opciones": [
        "Ser invariante por el giro.",
        "Aumentar con el ángulo."
      ],
      "diagnostico": "Girar solo permuta qué luz ocupa cada posición.",
      "pasos": [
        "En el círculo, los caracteres son exp(ikθ) para enteros k, de modo que al sumar 2π al ángulo recuperan su valor.",
        "La integral normalizada de exp(ikθ) vale cero si k≠0 y uno para k=0.",
        "Para una suma de caracteres, la energía media, que es el promedio del módulo al cuadrado, suma los cuadrados de los módulos de sus coeficientes."
      ],
      calculo: {"answer": 13},
      "practica": "Una señal vale 3+2exp(iθ). ¿Cuál es su energía media en el círculo?",
      "respuesta": "13.",
      "solucion": "Los coeficientes de los caracteres de orden 0 y 1 son 3 y 2. La ortogonalidad elimina términos cruzados al promediar. Queda 9+4.",
      "reto": "Una señal contiene solo el término constante 1 y el carácter exp(2iθ) con coeficiente desconocido. Su energía media es 10. ¿Queda determinado el coeficiente?",
      "modelo": "Su módulo debe valer 3 porque 1+|a|²=10. La fase no queda fijada: 3 y 3i son dos coeficientes distintos compatibles."
    },
    {
      "id": "no-conmutativo",
      "title": "Cuando los giros y los reflejos no conmutan",
      "idea": "En un grupo no conmutativo, el orden de las operaciones importa. Una representación asigna matrices a sus elementos y convierte la composición de operaciones en producto de matrices.",
      "pregunta": "En un triángulo equilátero, ¿puede una rotación seguida de una reflexión llevar un vértice a otro lugar que las mismas operaciones en el orden inverso?",
      "opciones": [
        "Sí, pueden cambiar el resultado.",
        "No, todas las simetrías conmutan."
      ],
      "diagnostico": "Numera los vértices 1, 2 y 3. Una reflexión intercambia dos de ellos y puede cambiar cuál es el siguiente tras una rotación.",
      "pasos": [
        "Llama R al giro que lleva 1→2→3→1 y S a la reflexión que intercambia 2 y 3 y deja fijo 1.",
        "Si primero giras y luego reflejas, el vértice 1 termina en 3. Si primero reflejas y luego giras, termina en 2.",
        "Un carácter de una dimensión da números que siempre conmutan. En cambio, las matrices de permutación sobre tres coordenadas registran en qué vértice acabó cada punto."
      ],
      "practica": "¿Basta un carácter escalar para distinguir SR de RS si las composiciones actúan de derecha a izquierda?",
      "respuesta": "No.",
      "solucion": "Aunque SR y RS puedan ser elementos distintos, χ(SR)=χ(S)χ(R)=χ(R)χ(S)=χ(RS). En armónico no conmutativo se emplean representaciones matriciales y los coeficientes de Fourier pueden ser matrices.",
      "reto": "En un triángulo con vértices 1, 2 y 3, el giro R lleva 1→2→3→1. La reflexión S intercambia 2 y 3 y deja fijo 1. Una luz empieza en el vértice 2. El operador A aplica S y luego R, y B aplica R y luego S. ¿Qué observación distingue A de B?",
      "modelo": "Con A, 2 pasa a 3 por S y a 1 por R. Con B, 2 pasa a 3 por R y vuelve a 2 por S. Basta comprobar si la luz termina en el vértice 1 o en el 2."
    }
  ]
});
