import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "geometria-simplectica",
  "title": "Geometría simpléctica",
  "cover": "rotation",
  "subject": "math",
  "tagline": "Sigue una nube de estados y descubre qué conserva el movimiento de Hamilton.",
  "description": "Empieza en el plano posición-momento. Construye una forma simpléctica, calcula flujos y corchetes de Poisson y descubre en cuatro dimensiones por qué conservar volumen no basta.",
  "lessons": [
    {
      "id": "estado",
      widget: {kind:'figure',w:320,h:170,label:'En el plano posición-momento dos estados están a la misma posición, uno por encima del eje y el otro por debajo. Sus momentos tienen signos opuestos.',draw:({s})=>[
 s('path',{d:'M30 83h251m-10 -5l10 5l-10 5 M80 148V14m-5 10l5 -10l5 10',fill:'none',stroke:'var(--ink)','stroke-width':2}),s('text',{x:282,y:95,fill:'var(--ink)',text:'q'}),s('text',{x:61,y:22,fill:'var(--ink)',text:'p'}),s('path',{d:'M169 39v87',stroke:'var(--teal)','stroke-dasharray':'4 4'}),...[[39,'+p'],[126,'−p']].flatMap(([y,t])=>[s('circle',{cx:169,cy:y,r:6,fill:'var(--coral)'}),s('text',{x:181,y:y+4,fill:'var(--ink)',text:t})])
]},
      "title": "Un punto incluye posición y momento",
      "idea": "En un sistema con un grado de libertad, q representa posición y p momento lineal. Un punto del plano de fases guarda ambos datos. Para masa constante m en mecánica newtoniana, p=mv donde v es la velocidad.",
      "pregunta": "Dos carros iguales pasan por la misma marca en sentidos opuestos y a igual rapidez no nula. ¿Tienen el mismo punto de fase?",
      "opciones": [
        "No, tienen momentos opuestos",
        "Sí, los dos tienen la misma posición"
      ],
      "diagnostico": "Guardar solo la posición olvida cómo se mueve el carro. En la coordenada p aparece el signo de su velocidad.",
      "pasos": [
        "Un carro de 2 kg se encuentra en q=1 m y se mueve a 3 m/s. Su momento es 6 kg·m/s.",
        "Su punto de fase es (1,6). Si inviertes la velocidad en ese instante, el punto pasa a (1,−6).",
        "Una nube con 1≤q≤2 y 4≤p≤7 tiene área de fase 1·3=3 en unidades de posición por momento."
      ],
      "practica": "Con m=4 kg, ¿qué punto de fase corresponde a q=−2 m y v=0,5 m/s?",
      "respuesta": "(−2,2) en las unidades anteriores.",
      "solucion": "El momento es 4·0,5=2 kg·m/s. El signo de q no determina el de p.",
      "reto": "Un registro solo conserva q=3 m y energía cinética 8 J para una masa de 1 kg. ¿Cuántos puntos de fase encajan en una dimensión?",
      "modelo": "La energía cinética es p²/(2m), de modo que p²=16 y p puede ser +4 o −4 kg·m/s. Hay dos puntos de fase."
    },
    {
      "id": "forma",
      "title": "Usar pares de flechas para medir área",
      "idea": "En coordenadas canónicas la forma simpléctica es ω=dq∧dp. Asigna a u=(a,b), v=(c,d) el área orientada ad−bc. Una forma simpléctica es cerrada y no degenerada. En este plano la fórmula constante es cerrada; no degenerada significa que toda flecha no nula se detecta al emparejarla con alguna otra.",
      "pregunta": "Si u=(1,2), ¿puede ser ω(u,u) distinto de cero?",
      "opciones": [
        "No",
        "Sí, porque u tiene longitud positiva"
      ],
      "diagnostico": "Es una medida orientada de área entre dos flechas. Dos flechas iguales no abren un paralelogramo.",
      "pasos": [
        "Con u=(1,2), v=(0,1), resulta 1·1−2·0=1.",
        "Intercambia las flechas: ω(v,u)=−1. El cuadrilátero es el mismo y cambia su orientación.",
        "Para cualquier u=(a,b) no nula elige v=(−b,a). Obtienes a²+b²>0 y por tanto u ha sido detectada."
      ],
      calculo: {"answer": 7},
      "practica": "¿Qué valor toma ω en u=(2,1) y v=(−1,3)?",
      "respuesta": "7.",
      "solucion": "El determinante es 2·3−1·(−1)=7.",
      "reto": "Un sensor mide ω(u,v) para toda v y siempre lee cero. ¿Qué puedes concluir si la forma es la canónica? ¿Y si fuera la forma idénticamente nula?",
      "modelo": "Por no degeneración de la canónica se sigue u=0. Si la forma fuera nula, cualquier u produciría cero y la medida no daría esa información."
    },
    {
      "id": "canonicas",
      actividades: [
        {
          "type": "mcq",
          "title": "Completa una transformación",
          "prompt": "En un plano con coordenadas q,p, una transformación lineal envía (q,p) a (3q+p, q+bp). ¿Qué valor de b conserva el área orientada?",
          "choices": [
            {
              "t": "1",
              "why": "Con ese valor el área orientada se multiplica por dos."
            },
            {
              "t": "2/3",
              "ok": true
            },
            {
              "t": "1/3",
              "why": "El término fuera de la diagonal aporta −1 al determinante. Con b=1/3 el determinante se anula."
            }
          ],
          "explain": "Las imágenes de los ejes son (3,1) y (1,b). Su área orientada es 3b−1. Exigir 3b−1=1 da b=2/3."
        }
      ],
      "title": "Cambiar de coordenadas sin perder la forma",
      "idea": "Una transformación simpléctica preserva ω para cada par de vectores tangentes. En el plano, una transformación lineal lo hace exactamente si su determinante es +1.",
      "pregunta": "¿Es simpléctica la transformación (q,p)↦(2q,p/2)?",
      "opciones": [
        "Sí",
        "No, cambia las longitudes"
      ],
      "diagnostico": "Los largos de los lados cambian pero el área orientada se multiplica por 2·(1/2)=1.",
      "pasos": [
        "Aplica la transformación a los lados del cuadrado unidad y obtén un rectángulo de ancho 2 y alto 1/2.",
        "El determinante de la matriz diagonal es +1, así que para cualquier par el área orientada se conserva.",
        "La reflexión (q,p)↦(q,−p) conserva el área ordinaria pero su determinante −1 invierte la orientación."
      ],
      "practica": "La cizalla (q,p)↦(q+3p,p), ¿es simpléctica?",
      "respuesta": "Sí.",
      "solucion": "Su matriz tiene filas (1,3) y (0,1). El determinante es 1·1−3·0=1.",
      "reto": "En cuatro coordenadas ordenadas como (q₁,p₁,q₂,p₂), una transformación las multiplica respectivamente por 2,1,1/2,1. La forma mide la suma de las áreas orientadas de cada pareja. ¿Se preservan el volumen y la forma?",
      "modelo": "El determinante total es 1 y conserva el volumen. Pero el par de vectores unitarios q₁,p₁ tenía área simpléctica 1 y ahora tiene 2. La forma no se preserva."
    },
    {
      "id": "hamilton",
      "title": "Un campo de velocidades desde la energía",
      "idea": "Para un sistema canónico, el hamiltoniano H(q,p) genera el movimiento. Las ecuaciones son q̇=∂H/∂p y ṗ=−∂H/∂q. El punto encima indica tasa temporal; una derivada parcial deja fija la otra coordenada.",
      "pregunta": "Para H=(p²+q²)/2, en (q,p)=(1,0) ¿hacia dónde empieza a moverse el punto?",
      "opciones": [
        "Hacia p decreciente",
        "Hacia q creciente"
      ],
      "diagnostico": "Aquí q̇=p=0 y ṗ=−q=−1. La tangente inicial es vertical hacia abajo.",
      "pasos": [
        "Deriva H respecto de p y obtén p. Deriva respecto de q y obtén q.",
        "Las ecuaciones quedan q̇=p y ṗ=−q. Desde (1,0) la solución q=cos t, p=−sen t satisface ambas y el dato inicial.",
        "La energía queda constante ya que q²+p²=1. El punto gira por la circunferencia de nivel H=1/2."
      ],
      "practica": "Para H=p²/(2m) con m constante positiva, ¿puede cambiar p?",
      "respuesta": "No. Se mantiene constante y q avanza a velocidad p/m.",
      "solucion": "H es independiente de q, así que ṗ=0. Su derivada parcial respecto a p es p/m.",
      "reto": "Un oscilador tiene H=p²/2+2q². En el estado (1,0), ¿cuánto valen q̇ y ṗ y qué energía toma durante su movimiento?",
      "modelo": "q̇=p=0 y ṗ=−4q=−4 al inicio. Su energía inicial vale 2 y permanece en 2 porque H no depende del tiempo y genera el flujo."
    },
    {
      "id": "poisson",
      "title": "Preguntar qué magnitudes se conservan",
      "idea": "El corchete de Poisson de dos funciones es {F,G}=Fq·Gp−Fp·Gq, donde los subíndices indican derivadas parciales. Si F no depende explícitamente del tiempo, su tasa de cambio en el movimiento de H es {F,H}.",
      "pregunta": "¿Por qué {H,H}=0 para cualquier H suave?",
      "opciones": [
        "Los dos productos de derivadas son iguales y se restan",
        "Porque todas las derivadas de H se anulan"
      ],
      "diagnostico": "Los factores pueden ser distintos de cero. La cancelación ocurre al restar Hq·Hp y Hp·Hq.",
      "pasos": [
        "Para F=q, tienes Fq=1 y Fp=0. Por tanto {q,H}=Hp, recuperando la primera ecuación de Hamilton.",
        "Para F=p obtienes {p,H}=−Hq. Con H=p²/2+q²/2 sale −q.",
        "Un observable sin dependencia temporal explícita queda conservado a lo largo de todas las trayectorias si su corchete con H se anula en todo el espacio."
      ],
      "practica": "Para el oscilador H=(p²+q²)/2 y F=q²+p², ¿es F constante?",
      "respuesta": "Sí.",
      "solucion": "Fq=2q y Fp=2p. Sale {F,H}=2qp−2pq=0. También F=2H.",
      "reto": "Una estudiante observa que para el oscilador y F=q el corchete vale cero en (1,0). Concluye que q se conserva siempre. ¿Sostiene esa conclusión el cálculo?",
      "modelo": "No. El corchete es p y solo se anula donde p=0. Desde (1,0) el momento empieza a bajar y q=cos t varía. Una derivada instantánea nula no garantiza constancia."
    }
  ]
});
