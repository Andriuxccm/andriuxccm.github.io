import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "armonico-euclideo",
  "title": "Análisis armónico en el espacio euclídeo",
  "cover": "fourier",
  "subject": "math",
  "tagline": "Pulsos, frecuencias, convolución y difusión en la recta y el plano.",
  "description": "Empieza con un pulso rectangular en una pantalla. Descubre qué detecta una frecuencia, cómo se filtra una señal y qué cambios introduce la escala espacial.",
  "lessons": [
    {
      "id": "pulso",
      "title": "Un pulso aislado",
      "idea": "La transformada de Fourier reúne la contribución de cada frecuencia. Usaremos F(ξ)=∫ f(x) exp(−2πiξx) dx. x es posición, ξ son ciclos por unidad de longitud e i²=−1.",
      "pregunta": "¿Una señal que solo vale uno entre −1 y 1 puede repetirse cada segundo en toda la recta?",
      "opciones": [
        "No, es un pulso aislado.",
        "Sí, por tener anchura finita."
      ],
      "diagnostico": "Repetirla crearía copias donde ahora vale cero.",
      "pasos": [
        "En frecuencia cero el factor exponencial vale uno. La integral mide el área con signo del pulso.",
        "Para altura 1 entre −1 y 1, F(0)=2. Una parte negativa restaría área."
      ],
      calculo: {"answer": 4},
      "practica": "Una señal vale 3 en [0,2] y −2 en [2,3], salvo extremos sin influencia en el área. ¿Cuál es su componente cero?",
      "respuesta": "4.",
      "solucion": "Las dos áreas aportan 6 y −2.",
      "reto": "Un detector solo devuelve F(0)=0. ¿Implica eso que nunca hubo señal? Construye un ejemplo.",
      "modelo": "No. Un pulso de altura 1 en [0,1] y otro de altura −1 en [1,2] tienen área total cero aunque la señal no sea nula."
    },
    {
      "id": "fase",
      "title": "Mover el pulso",
      "idea": "En la recta, g(x)=f(x−a) representa una traslación de a. En frecuencia G(ξ)=exp(−2πiξa)F(ξ). El factor tiene módulo uno y cambia la fase.",
      "pregunta": "Si desplazas una señal tres metros, ¿cambia el área bajo ella?",
      "opciones": [
        "No.",
        "Sí, se triplica."
      ],
      "diagnostico": "Desplazar conserva anchura y altura.",
      "pasos": [
        "Para a=1 y ξ=1/2, el factor vale exp(−πi)=−1. La componente cambia de signo.",
        "Para ξ=1 se completa una vuelta y el factor vale 1. La misma traslación afecta de forma distinta a cada frecuencia."
      ],
      calculo: {"answer": -1},
      "practica": "Con a=2 y ξ=1/4, ¿por qué factor se multiplica esa componente?",
      "respuesta": "−1.",
      "solucion": "El producto ξa es media vuelta.",
      "reto": "Dos señales tienen idéntico módulo de Fourier en cada frecuencia. ¿Puedes asegurar que sus pulsos están centrados en el mismo sitio?",
      "modelo": "No. Una señal trasladada tiene el mismo módulo porque solo cambia la fase. Hace falta más información para localizar el centro."
    },
    {
      "id": "filtro",
      actividades: [
        {
          "type": "numeric",
          "title": "Cambia la altura del pulso",
          "prompt": "Un pulso f vale 3 en [0,2] y otro g vale 2 en [0,1]. Ambos valen cero fuera. ¿Qué valor toma la convolución en x=1/2?",
          "answer": 3,
          "wrong": [
            {
              "v": 0.5,
              "why": "Esa es la longitud de solape. El integrando vale 3·2 en esa zona."
            },
            {
              "v": 6,
              "why": "Seis es la altura del producto en el solape. Su anchura es solo media unidad."
            }
          ],
          "explain": "Se requiere 0≤t≤2 y 0≤1/2−t≤1, así que el solape es [0,1/2]. La integral del producto constante 6 vale 6·1/2=3."
        }
      ],
      widget: {kind:'graph',xmin:-1,xmax:3,ymin:-0.2,ymax:1.4,grid:1,gridY:0.5,axes:{xlabel:'x',ylabel:'solape'},params:{centro:{min:0,max:2,step:0.1,value:0.5,label:'Posición del segundo pulso',color:'coral'}},curves:[{f:x=>Math.max(0,1-Math.abs(x-1)),color:'blue'}],points:[{x:p=>p.centro,y:p=>Math.max(0,1-Math.abs(p.centro-1)),color:'coral'}],label:'Altura de la convolución de dos pulsos según el desplazamiento.'},
      "title": "Combinar señales vecinas",
      "idea": "La convolución suma copias desplazadas y ponderadas de una señal. En la recta (f∗g)(x)=∫f(t)g(x−t)dt. El filtro g determina cuánto pesa cada vecino.",
      "pregunta": "Si un filtro promedia dos medidas iguales de 7, ¿qué devuelve?",
      "opciones": [
        "7.",
        "14."
      ],
      "diagnostico": "Una media divide por la suma de los pesos.",
      "pasos": [
        "Toma dos pulsos de altura 1 apoyados en [0,1]. En x=1/2, las condiciones 0≤t≤1 y 0≤1/2−t≤1 se solapan sobre longitud 1/2.",
        "En x=1 el solape mide 1. En x=3/2 vuelve a medir 1/2. Así aparece un triángulo al convolucionar los dos rectángulos."
      ],
      calculo: {"answer": 0},
      "practica": "¿Qué valor tiene esa convolución en x=3?",
      "respuesta": "0.",
      "solucion": "No hay ningún t en [0,1] tal que 3−t también esté en [0,1].",
      "reto": "Dos pulsos unidad están apoyados en [0,2] y [0,1]. ¿Cuánto vale su convolución en x=1,5 y en x=2,5?",
      "modelo": "En el primer caso, t debe estar en [0,5;1,5], de longitud 1. En el segundo, en [1,5;2], de longitud 0,5. Esos son los dos valores."
    },
    {
      "id": "escalas",
      "title": "Agrandar una imagen",
      "idea": "Escalar una señal cambia sus frecuencias. Para g(x)=f(2x) en una dimensión, G(ξ)=F(ξ/2)/2. En dos dimensiones, comprimir ambos ejes introduce el factor de área 1/4.",
      "pregunta": "Expandes una imagen duplicando las distancias horizontales y verticales. ¿Cuánto aumenta el área de un píxel ideal?",
      "opciones": [
        "Se multiplica por cuatro.",
        "Se multiplica por dos."
      ],
      "diagnostico": "Cambian dos dimensiones independientes.",
      "pasos": [
        "Un pulso f de anchura 2 y altura 1 pasa a anchura 1 en g. Su componente cero baja de 2 a 1.",
        "Una ondulación de período 2 pasa a período 1: cabe el doble de ciclos por metro. El detalle se comprime en espacio y se ensancha en frecuencia."
      ],
      calculo: {"answer": 4},
      "practica": "En el plano, la señal indicadora de un cuadrado de lado 4 pasa a g(x,y)=f(2x,2y). ¿Qué vale G(0,0)?",
      "respuesta": "4.",
      "solucion": "El nuevo cuadrado tiene lado 2 y área 4.",
      "reto": "Una cámara ensancha una figura de altura luminosa constante por un factor 3 solo en horizontal. ¿Cómo cambian la integral total y una frecuencia horizontal del patrón?",
      "modelo": "La integral se triplica por el aumento de área. El período horizontal se triplica y su frecuencia se divide entre 3. La escala vertical se conserva."
    },
{
  "id": "difusion",
  "title": "Ver el calor en frecuencias",
  "idea": "En la ecuación del calor uₜ=κuₓₓ, u es temperatura, t es tiempo, x es posición y κ>0 es difusividad. Una componente de frecuencia espacial ξ en una barra sin extremos decae con factor exp(−4π²κξ²t).",
  "pregunta": "Una barra comienza con ondulaciones térmicas de dos longitudes distintas. En una barra homogénea, ¿cuál se borra antes al difundirse el calor?",
  "opciones": [
    "La de longitud de onda más corta.",
    "La de longitud de onda más larga."
  ],
  "diagnostico": "Las oscilaciones rápidas tienen mayor curvatura espacial para la misma amplitud.",
  "pasos": [
    "Una oscilación de frecuencia doble tiene cuatro veces el coeficiente de decaimiento. A igual tiempo su factor de amplitud es la cuarta potencia del factor de la primera.",
    "Para frecuencia cero el factor es 1. En este modelo se conserva la componente constante mientras se suavizan las diferencias."
  ],
  "practica": "Al cabo de un intervalo el modo de frecuencia ξ conserva 1/2 de su amplitud. ¿Qué fracción conserva el modo de frecuencia 2ξ?",
  "respuesta": "1/16.",
  "solucion": "El segundo factor es (1/2)⁴.",
  "reto": "En una simulación sin fuentes, con frontera periódica y κ constante positiva, el valor medio crece mientras se atenúan los modos rápidos. ¿Encajan ambos efectos en el modelo ideal?",
  "modelo": "El suavizado de modos rápidos sí. La media corresponde a frecuencia cero y debe conservarse. Su aumento exige revisar la discretización, los datos o la presencia de una fuente."
}
  ]
});
