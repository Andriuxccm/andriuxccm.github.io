import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "epiciclos",
  "title": "Epiciclos y movimiento aparente",
  "cover": "circular",
  "subject": "physics",
  "tagline": "¿Cómo puede un planeta parecer que retrocede?",
  "description": "Construye una órbita con dos ruedas imaginarias. Aprende a calcular su posición, a distinguir velocidad y dirección aparente y a decidir qué observación separa dos modelos.",
  capitulos:{
        "primero": "Sumar movimientos circulares",
        "segundo": "Interpretar lo que se observa",
        "corte": 3
      },
  level:"Intermedio",
  stage:"Bachillerato de Ciencias",
  "lessons": [
    {
      "id": "vectores",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Un punto está en (5,4) y el centro de la rueda pequeña está en (2,0). ¿Cuánto mide el radio de esa rueda?",
        "answer": 5.0,
        "wrong": [
          {
            "v": 7.0,
            "why": "Las dos componentes forman un ángulo recto. Sumar sus longitudes mediría un camino que gira en la esquina."
          }
        ],
        "explain": "Desde el centro hasta el punto avanzas 3 a la derecha y 4 hacia arriba. La distancia recta cumple r²=9+16=25."
      }],
      widget: {kind:'graph',equal:true,xmin:-7,xmax:7,ymin:-7,ymax:7,grid:2,axes:{xlabel:'x',ylabel:'y'},params:{t:{min:0,max:6.28,step:.02,value:.7,label:'Fase del centro (rad)',color:'teal'}},curves:[{param:{t0:0,t1:2*Math.PI,x:t=>4*Math.cos(t),y:t=>4*Math.sin(t)},color:'blue'},{param:{t0:0,t1:2*Math.PI,x:(s,p)=>4*Math.cos(p.t)+2*Math.cos(s),y:(s,p)=>4*Math.sin(p.t)+2*Math.sin(s)},color:'teal'}],points:[{x:p=>4*Math.cos(p.t),y:p=>4*Math.sin(p.t),color:'blue'},{x:p=>4*Math.cos(p.t)+2*Math.cos(3*p.t),y:p=>4*Math.sin(p.t)+2*Math.sin(3*p.t),color:'coral'}],label:'El centro azul describe el deferente, y el punto coral se sitúa en el epiciclo verde.'},
      "title": "Una rueda sobre otra",
      "idea": "El deferente es el círculo que recorre el centro del epiciclo. El planeta del modelo recorre el círculo pequeño. Para localizarlo se suman dos desplazamientos, cada uno referido a su propio origen.",
      "pregunta": "El centro de una rueda pequeña está a 5 unidades a la derecha del origen. Un punto está 2 unidades a la izquierda de ese centro. ¿Dónde está el punto?",
      "opciones": [
        "A 3 unidades a la derecha del origen.",
        "A 7 unidades a la derecha del origen."
      ],
      "diagnostico": "El segundo desplazamiento apunta a la izquierda y lleva signo negativo.",
      "pasos": [
        "Pon el centro en (5,0). Si el segundo radio apunta hacia arriba y mide 2, su desplazamiento es (0,2).",
        "Suma las componentes correspondientes: (5,0)+(0,2)=(5,2). Ese punto no está a distancia 7 del origen. La distancia es √29."
      ],
      "practica": "Un centro está en (0,4) y el segundo radio apunta tres unidades a la izquierda. ¿Dónde está el planeta?",
      "respuesta": "En (−3,4).",
      "solucion": "Los desplazamientos son (0,4) y (−3,0).",
      "reto": "Una observadora mide el punto (6,2). Cree conocer el centro del epiciclo en (2,−1). ¿Qué radio exige esa observación?",
      "modelo": "El vector desde el centro al punto es (4,3). Su longitud es 5. Una sola posición no determina el período de giro."
    },
    {
      "id": "vueltas",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "La fase crece 45 grados cada día. En doce días, ¿cuántas vueltas completas o fraccionarias recorre?",
        "answer": 1.5,
        "wrong": [
          {
            "v": 12.0,
            "why": "Un día aquí cubre solo un octavo de vuelta."
          }
        ],
        "explain": "En doce días barre 540°. Una vuelta tiene 360°, por lo que 540/360=1,5."
      }],
      "title": "Los ángulos no son distancias",
      "idea": "La velocidad angular ω mide radianes por unidad de tiempo. Un punto en un círculo de radio R tiene rapidez Rω. En el modelo sencillo, cada radio gira con su velocidad angular respecto de ejes fijos.",
      "pregunta": "Dos puntos completan una vuelta en el mismo tiempo, pero uno gira al doble de radio. ¿Recorren igual distancia?",
      "opciones": [
        "El de mayor radio recorre el doble.",
        "Sí, ambos hacen una vuelta."
      ],
      "diagnostico": "La longitud de una circunferencia aumenta con el radio.",
      "pasos": [
        "Un deferente de radio 4 completa su vuelta en 8 días. Su centro recorre 8π unidades, a rapidez π por día.",
        "Un epiciclo de radio 1 que gira en 1 día aporta una rapidez 2π por día. Su contribución al movimiento puede ser mayor aunque sea la rueda pequeña."
      ],
      "practica": "Un círculo de radio 2 gira en 4 días. ¿Cuál es la rapidez de su extremo?",
      "respuesta": "π unidades por día.",
      "solucion": "La distancia por vuelta es 4π y el tiempo 4 días.",
      "reto": "Una tabla da las mismas rapideces lineales a dos radios de longitudes 3 y 12. ¿Cómo se relacionan los períodos?",
      "modelo": "El radio de longitud 12 tiene una circunferencia cuatro veces mayor. A igual rapidez necesita cuatro veces el período."
    },
    {
      "id": "retrogrado",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Observas un planeta en tres momentos consecutivos con longitudes aparentes 102°, 100° y 97°. Con el este como sentido positivo, ¿qué desplazamiento angular neto observas en grados?",
        "answer": -5.0,
        "wrong": [
          {
            "v": 5.0,
            "why": "El ángulo disminuye. Conserva el signo para describir la dirección."
          }
        ],
        "explain": "Compara la última posición con la primera. Desplazamiento=97°−102°=−5°. La velocidad media además necesitaría el intervalo temporal."
      }],
      "title": "Detectar un retroceso desde el observador",
      "idea": "Lo observado es la dirección de la línea que une observador y planeta. En el eje horizontal positivo, el signo de la velocidad vertical indica el sentido instantáneo del giro aparente.",
      "pregunta": "Una luz está a la derecha de un observador y en ese instante se mueve hacia abajo. ¿Su ángulo aumenta o disminuye si el sentido positivo es antihorario?",
      "opciones": [
        "Disminuye.",
        "Aumenta."
      ],
      "diagnostico": "Desde el eje horizontal positivo, bajar significa girar en sentido horario.",
      "pasos": [
        "En ese instante, el centro del epiciclo sube a 2 unidades/día. El movimiento relativo del punto aporta 3 unidades/día hacia abajo. La suma vertical es −1.",
        "Si la distancia horizontal instantánea es 4, la velocidad angular aparente es −1/4 radianes por día: velocidad transversal dividida por distancia."
      ],
      "practica": "En el eje positivo, las velocidades verticales son +5 y −2. ¿Hay retroceso si el sentido habitual es antihorario?",
      "respuesta": "No, la suma es +3.",
      "solucion": "La dirección aún aumenta, aunque más lentamente que la del centro.",
      "reto": "Desde el origen se ve un punto en (8,0) con velocidad (−4,2). ¿Retrocede en ángulo o solo se acerca?",
      "modelo": "Se acerca porque la componente radial es −4. La dirección crece a 2/8 radianes por unidad de tiempo. Acercarse no implica retroceder en ángulo."
    },
    {
      "id": "comparar",
      "title": "Cambiar el punto de vista",
      "idea": "Para pasar de coordenadas solares a coordenadas vistas desde la Tierra, resta el vector de la Tierra al del otro planeta en el mismo instante. Esta resta se puede representar como suma de dos vectores giratorios si ambos movimientos son circulares.",
      "pregunta": "Si dos planetas se mueven en el mismo sentido alrededor del Sol, ¿puede uno parecer retroceder visto desde el otro?",
      "opciones": [
        "Sí, también se mueve el observador.",
        "No, el signo del giro alrededor del Sol fija lo observado."
      ],
      "diagnostico": "Lo que ve el observador depende de la posición relativa.",
      "pasos": [
        "Si la Tierra está en (1,0) y Marte en (1,2), el vector visible es (0,2). Ambos números están medidos desde el mismo origen solar.",
        "Dos modelos pueden producir exactamente la misma dirección observada con distintas descripciones geométricas. Para compararlos hacen falta predicciones que difieran."
      ],
      "practica": "La Tierra está en (0,1) y el planeta en (2,1). ¿Qué vector se observa?",
      "respuesta": "El vector (2,0).",
      "solucion": "Resta componente a componente. El planeta está directamente a la derecha.",
      "reto": "Una tabla predice bien todos los ángulos medidos. ¿Ha fijado con ello las distancias a los planetas?",
      "modelo": "No. Una dirección es una semirrecta con infinitas distancias posibles. Una paralaje desde otra posición conocida podría aportar información."
    },
    {
      "id": "limites",
      "title": "Poner a prueba una geometría del cielo",
      "idea": "Los epiciclos son construcciones geométricas. Explicar una secuencia angular no establece qué fuerza actúa. Las fases de Venus permiten contrastar geometrías concretas porque registran qué fracción de su hemisferio iluminado vemos.",
      "pregunta": "Si dos modelos coinciden en cada observación de una noche, ¿tienen que coincidir el año siguiente?",
      "opciones": [
        "No, pueden extrapolar de manera distinta.",
        "Sí, la coincidencia inicial garantiza el futuro."
      ],
      "diagnostico": "Pasar por unos datos no fija por sí solo la ley del movimiento.",
      "pasos": [
        "Imagina una esfera iluminada por el Sol. Vista desde la Tierra, la cara iluminada ocupa casi todo el disco si Venus está más allá del Sol y ligeramente apartado en ángulo.",
        "Una geometría que mantiene siempre a Venus entre la Tierra y el Sol no reproduce toda la sucesión observada de fases. Otras geometrías con Venus alrededor del Sol sí pueden reproducirla, incluso si describen la Tierra de modo distinto."
      ],
      "practica": "¿Observar una fase gibosa identifica por sí sola el movimiento absoluto de la Tierra?",
      "respuesta": "No.",
      "solucion": "Excluye ciertas posiciones relativas de Venus, pero más de un modelo permite la geometría observada.",
      "reto": "Un equipo conserva un ajuste angular perfecto añadiendo un círculo. Otro modelo predice además una fase de Venus antes de observarla. ¿Qué observación permitiría compararlos si el primero predice una fase diferente?",
      "modelo": "Mide la fase en la fecha acordada. El ángulo por sí solo no los separa. La fracción iluminada sí contrasta predicciones distintas."
    }
  ]
});
