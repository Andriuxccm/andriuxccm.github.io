import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "dimension-fractal",
  "title": "Geometría fractal y dimensión de Hausdorff",
  "cover": "fractals",
  "subject": "math",
  "tagline": "Compara reglas, cuadrados y cubiertas de tamaño variable para medir un conjunto.",
  "description": "Construye polvo de Cantor y curvas autosimilares. Aprende a estimar dimensiones, justificar cotas y reconocer cuándo una imagen pixelada admite explicaciones distintas.",
  "lessons": [
    {
      "id": "escala",
      widget: {kind:'figure',w:320,h:160,label:'Tres rejillas cubren el mismo cuadrado con una, cuatro y dieciséis casillas al reducir a la mitad el lado de cada casilla.',draw:({s})=>[1,2,4].flatMap((n,i)=>{
 const x=19+99*i,y=39,w=78;
 return [s('rect',{x,y,width:w,height:w,fill:'var(--blue-soft)',stroke:'var(--blue)','stroke-width':2}),...Array.from({length:n-1},(_,j)=>{
 const a=(j+1)*w/n;return s('path',{d:'M'+(x+a)+' '+y+'v'+w+'M'+x+' '+(y+a)+'h'+w,stroke:'var(--teal)','stroke-width':2});
 }),s('text',{x:x+w/2,y:y+w+22,'text-anchor':'middle',fill:'var(--ink)',text:n*n+' '+(n===1?'casilla':'casillas')})];
})},
      "title": "Contar cuántas reglas hacen falta",
      "idea": "Si usas intervalos de longitud ε para cubrir un segmento unidad, el número necesario crece aproximadamente como 1/ε. En el cuadrado unidad, los cuadrados de lado ε crecen como (1/ε)². El exponente describe la dimensión de caja cuando el límite existe.",
      "pregunta": "Al pasar de una malla de lado 1/4 a otra de lado 1/8 sobre un cuadrado unidad, ¿por cuánto crece el número de casillas necesarias?",
      "opciones": [
        "Por cuatro",
        "Por dos"
      ],
      "diagnostico": "Cada casilla se divide en dos en horizontal y dos en vertical. El producto da cuatro.",
      "pasos": [
        "Con ε=1/4 el cuadrado necesita 16 casillas; con 1/8 necesita 64.",
        "Define N(ε) como el menor número de cajas de ese tamaño que lo cubren. Para escalas recíprocas enteras, N=(1/ε)².",
        "El cociente log N/log(1/ε) vale 2 en esas escalas. Si hay límite cuando ε tiende a cero, es la dimensión de caja."
      ],
      calculo: {"answer": 1},
      "practica": "Un segmento unidad se cubre con intervalos de longitud 1/16 y 1/32. ¿Qué exponente predicen esos dos recuentos?",
      "respuesta": "1.",
      "solucion": "Los recuentos son 16 y 32, respectivamente. Duplicar 1/ε duplica N, como la primera potencia.",
      "reto": "En tres imágenes de una nube los tamaños de las casillas se reducen por un factor 3 en cada salto y los recuentos son 5,45,405. ¿Qué exponente sugieren? ¿Prueban que ese sea el límite?",
      "modelo": "Cada salto multiplica N por 9=3². Sugiere exponente 2 en ese rango. Tres imágenes no determinan lo que sucederá a escalas arbitrariamente pequeñas."
    },
    {
      "id": "cantor",
      "title": "Quitar el tercio central",
      "idea": "En el conjunto ternario de Cantor se parte de [0,1], se quita el tercio central abierto y se repite en los dos intervalos que quedan. El conjunto límite contiene los puntos que sobreviven a todos los pasos.",
      "pregunta": "Tras dos rondas, ¿cuántos intervalos quedan y cuánto mide cada uno?",
      "opciones": [
        "Cuatro intervalos de longitud 1/9",
        "Tres intervalos de longitud 1/6"
      ],
      "diagnostico": "Cada intervalo produce dos hijos; el tamaño de cada hijo es un tercio del anterior.",
      "pasos": [
        "Tras n rondas hay 2ⁿ intervalos, cada uno de longitud 3⁻ⁿ. La longitud total es (2/3)ⁿ y tiende a cero.",
        "Para compensar dos copias reducidas por 1/3 busca un exponente d con 2·(1/3)ᵈ=1.",
        "Resulta d=log 2/log 3≈0,631. Aquí las copias están separadas y el teorema de autosimilitud identifica este valor con la dimensión de Hausdorff."
      ],
      calculo: {"answer": 0.5, "display": "1/2", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "Si se conservan los dos cuartos extremos con la misma regla en cada ronda, ¿qué dimensión tiene el conjunto límite?",
      "respuesta": "1/2.",
      "solucion": "Las dos copias de escala 1/4 están separadas. Satisface 2·4⁻ᵈ=1, es decir, 4ᵈ=2.",
      "reto": "Una persona dice que si la longitud del polvo de Cantor es cero, el conjunto debe estar vacío. ¿Puedes dar puntos que sobrevivan y explicar su recuento?",
      "modelo": "Los extremos 0 y 1 sobreviven siempre. También los puntos con una expansión ternaria que emplea solo 0 y 2 forman el conjunto: cada cifra elige izquierda o derecha. Hay incontables elecciones infinitas aunque la longitud total tienda a cero."
    },
    {
      "id": "hausdorff",
      actividades: [
        {
          "type": "numeric",
          "title": "Divide una cubierta",
          "prompt": "Cada intervalo de una cubierta se sustituye por cuatro intervalos de un cuarto de su longitud. Para s=1/2, ¿por qué factor se multiplica el coste de esta cubierta?",
          "answer": 2,
          "wrong": [
            {
              "v": 4,
              "why": "Hay cuatro trozos, pero cada uno cuesta menos que el inicial."
            },
            {
              "v": 0.5,
              "why": "Ese es el factor para un solo trozo. Hay que sumar cuatro aportaciones."
            }
          ],
          "explain": "Un intervalo de diámetro d costaba √d. Los cuatro juntos cuestan 4√(d/4)=2√d. El mismo factor se aplica a la suma de toda la cubierta."
        }
      ],
      "title": "El coste de una cubierta",
      "idea": "Para un exponente s>0, cubre un conjunto con piezas de diámetro a lo sumo δ y suma diámetroˢ. El diámetro es la mayor separación posible dentro de una pieza, entendida como supremo. Se toma el menor coste posible como ínfimo y después se deja δ bajar a cero. Así se construye la medida de Hausdorff salvo una normalización.",
      "pregunta": "Si cubres [0,1] con n intervalos de longitud 1/n, ¿qué ocurre con el coste cuando s=2?",
      "opciones": [
        "Tiende a cero",
        "Siempre vale uno"
      ],
      "diagnostico": "El coste es n·(1/n)²=1/n. El exponente se aplica antes de sumar los intervalos.",
      "pasos": [
        "En general esa cubierta cuesta n¹⁻ˢ. Para s>1 se hace tan pequeña como quieras, lo que da una cota superior para la dimensión.",
        "Para s=1 cualquier cubierta por intervalos de [0,1] tiene suma de longitudes al menos 1. También se puede alcanzar 1.",
        "Si 0<s<1 y cada longitud d≤δ, entonces dˢ≥d·δˢ⁻¹. La suma crece sin límite al hacer δ pequeña. El umbral es 1."
      ],
      "practica": "Una cubierta concreta tiene coste enorme para un exponente s. ¿Prueba que la medida de Hausdorff es enorme?",
      "respuesta": "No.",
      "solucion": "La definición toma el ínfimo de los costes de todas las cubiertas admisibles. Necesitarías una cota inferior válida para todas.",
      "reto": "Un conjunto se cubre para cada n con 3ⁿ piezas de diámetro 4⁻ⁿ. ¿Qué puedes asegurar para el exponente s=1? ¿Conoces ya su dimensión exacta?",
      "modelo": "El coste no supera (3/4)ⁿ y tiende a cero. La medida para s=1 es cero. Más generalmente hay cota superior log 3/log 4 para la dimensión; sin cota inferior u otras hipótesis no se obtiene igualdad."
    },
    {
      "id": "autosimilitud",
      "title": "Copias de distinto tamaño y solapamientos",
      "idea": "Para similitudes contractivas de razones rᵢ que satisfacen la condición de conjunto abierto, la dimensión del atractor resuelve la suma de rᵢᵈ igual a 1. La condición permite meter las imágenes de un abierto apropiado dentro de él sin que se solapen sus interiores.",
      "pregunta": "Dos instrucciones idénticas dibujan exactamente la misma copia. ¿Se deben contar como dos piezas separadas para justificar la dimensión con esa regla?",
      "opciones": [
        "No",
        "Sí, aparecen dos veces en la lista"
      ],
      "diagnostico": "Duplicar una instrucción deja el dibujo igual. Antes de aplicar el teorema comprueba el solapamiento.",
      "pasos": [
        "Imagina dos subintervalos disjuntos de escalas 1/4 y 1/16. Sus copias pueden situarse en extremos contrarios de [0,1].",
        "Escribe (1/4)ᵈ+(1/16)ᵈ=1. Llama t=(1/4)ᵈ. Entonces t+t²=1.",
        "La raíz positiva es t=(√5−1)/2. Recupera d=−log(t)/log(4), aproximadamente 0,347."
      ],
      "practica": "Una curva de Koch está formada por cuatro copias de razón 1/3 y cumple la condición de conjunto abierto. ¿Cuál es su dimensión?",
      "respuesta": "log 4/log 3, aproximadamente 1,262.",
      "solucion": "La dimensión resuelve 4·3⁻ᵈ=1. La curva ocupa más detalle a pequeña escala que un segmento liso.",
      "reto": "Un programa repite dos veces la instrucción x↦x/3, empezando cada vez desde el mismo conjunto sin añadir traslación. ¿Qué atractor resulta y por qué la predicción log 2/log 3 falla?",
      "modelo": "Tras muchas rondas los intervalos se contraen hasta {0}. Las dos imágenes coinciden en cada ronda. No representan dos piezas separadas y el atractor tiene dimensión cero."
    },
    {
      "id": "distincion",
      "title": "Dos nociones de dimensión que pueden discrepar",
      "idea": "Una cubierta de Hausdorff puede asignar diámetros diminutos a puntos distintos. La dimensión de caja obliga a contar cajas de una escala común. Los racionales de [0,1] son un caso donde las dos medidas de complejidad discrepan.",
      "pregunta": "Con una malla fija, ¿una casilla abierta dentro de [0,1] puede quedar enteramente libre de números racionales?",
      "opciones": [
        "No",
        "Sí, porque los racionales se pueden enumerar"
      ],
      "diagnostico": "Entre dos reales distintos siempre hay un racional. Ser numerable y ser denso son propiedades compatibles.",
      "pasos": [
        "Enumera los racionales q₁,q₂,… Para s>0 y un coste deseado η, cubre qₖ con un intervalo de diámetro a lo sumo (η/2ᵏ) elevado a 1/s, reducido aún más si hace falta para respetar δ.",
        "La suma de los costes no supera η. Como η es arbitrario, la dimensión de Hausdorff es cero.",
        "A resolución fija, un recubrimiento finito por cajas cerradas que contenga todos los racionales contiene también su cierre [0,1]. Por eso su dimensión de caja es 1."
      ],
      "practica": "¿Qué dimensión de Hausdorff tiene cualquier conjunto finito de puntos?",
      "respuesta": "Cero.",
      "solucion": "Para cada s positivo puedes rodear la cantidad finita de puntos con intervalos o bolas tan pequeños que el coste total se acerque a cero.",
      "reto": "Un sensor registra puntos de una lista numerable densa en un cuadrado. ¿Qué dimensión tiene esa lista según Hausdorff y qué dimensión sugiere el recuento ideal de cajas de toda la lista?",
      "modelo": "La enumeración permite cubiertas con coste arbitrariamente pequeño para todo s>0, de modo que Hausdorff da 0. La densidad hace que las cajas a una escala común deban cubrir el cuadrado en el límite del cierre, de modo que caja da 2."
    }
  ]
});
