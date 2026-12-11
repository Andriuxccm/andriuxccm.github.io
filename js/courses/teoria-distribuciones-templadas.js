import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "teoria-distribuciones-templadas",
  "title": "Distribuciones templadas y transformada de Fourier",
  "subject": "math",
  "cover": "fourier",
  "tagline": "Cómo describir impulsos y espectros de señales que no se integran en toda la recta.",
  "description": "Descubre qué puede medir una función de prueba, interpreta la derivada de un salto y calcula la transformada de un pulso puntual y de una onda sin fin.",
  "lessons": [
    {
      "id": "schwartz",
      "title": "Probar con una ventana que desaparece deprisa",
      "idea": "El espacio de Schwartz S(R) contiene las funciones suaves φ para las que el supremo de la magnitud de xᵐφ⁽ⁿ⁾(x) es finito para todos los enteros m,n≥0. m controla la cola y n el orden de derivada.",
      "pregunta": "¿Es suficiente que una función tienda a cero en el infinito para que sea de Schwartz?",
      "opciones": [
        "No, debe ser suave y decaer junto a sus derivadas más deprisa que las potencias inversas.",
        "Sí, cualquier decaimiento sirve."
      ],
      "diagnostico": "Un decaimiento como 1/x² deja de ser pequeño al multiplicarlo por x³.",
      "pasos": [
        "La gaussiana φ(x)=exp(−x²) sigue siendo exponencialmente decreciente tras multiplicarla por cualquier polinomio. Sus derivadas son polinomios por esa misma gaussiana.",
        "En cambio ψ(x)=1/(1+x²) es suave, pero x³ψ(x) crece en magnitud. Un solo par de índices que falle basta para excluirla."
      ],
      "practica": "¿Una función suave que es exactamente cero fuera de [−3,3] pertenece a S(R)?",
      "respuesta": "Sí.",
      "solucion": "Cada derivada es continua con soporte compacto. Multiplicarla por una potencia sigue dando una función acotada.",
      "reto": "Una ventana es exp(−x) para x≥0 y exp(x) para x<0. Tiene colas exponenciales. ¿Pertenece a S(R)?",
      "modelo": "No. En cero sus derivadas laterales valen 1 y −1. Falla la suavidad, aunque el decaimiento en el infinito sea rápido.",
      "widget": {kind:'graph',xmin:-3,xmax:3,ymin:0,ymax:1.2,grid:1,gridY:0.25,axes:{xlabel:'x',ylabel:'ventana'},curves:[{f:x=>Math.exp(-x*x),color:'blue'},{f:x=>1/(1+x*x),color:'coral'}],label:'Dos ventanas suaves centradas en cero. La gaussiana azul tiene colas más rápidas que la función racional coral.'}
    },
    {
      "id": "duales",
      "actividades": [
        {
          "type": "numeric",
          "title": "Dos impulsos, una lectura",
          "prompt": "Un sensor es T = 3δ₋₁ − 2δ₂. Para una ventana φ con φ(−1) = 4 y φ(2) = −3, ¿cuánto vale ⟨T,φ⟩?",
          "answer": 18,
          "wrong": [
            {
              "v": 6,
              "why": "El segundo impulso tiene peso negativo y la ventana también es negativa en 2. Su contribución es positiva."
            },
            {
              "v": -7,
              "why": "Las posiciones indican dónde leer la ventana. Multiplica los valores leídos por los pesos 3 y −2."
            }
          ],
          "hint": "Cada delta lee un valor de la ventana en la posición indicada.",
          "explain": "El primer impulso aporta 3·4 = 12. El segundo aporta (−2)·(−3) = 6. Por linealidad la lectura es 18."
        }
      ],
      "title": "Una señal definida por lo que responde",
      "idea": "Una distribución templada T es una aplicación lineal continua sobre S(R). Escribimos ⟨T,φ⟩ para su lectura. Continuidad significa aquí que se controla con un número finito de cotas de Schwartz.",
      "pregunta": "Una sonda δₐ devuelve la lectura de la ventana en el punto a. ¿Qué devuelve para 2φ+ψ?",
      "opciones": [
        "2φ(a)+ψ(a).",
        "φ(2a)+ψ(a)."
      ],
      "diagnostico": "La linealidad actúa sobre las funciones de entrada, no sobre la posición de la sonda.",
      "pasos": [
        "Para δₐ se tiene ⟨δₐ,φ⟩=φ(a). Su magnitud no supera el supremo de la magnitud de φ, de modo que está controlada por una sola cota.",
        "Una señal de crecimiento polinómico que sea localmente integrable define otra distribución por ⟨T,φ⟩=∫fφ. La rapidez de decaimiento de φ compensa la cola de f."
      ],
      calculo: {"answer": 7},
      "practica": "Una fuente es 2δ₋₁−δ₂. Para φ con φ(−1)=3 y φ(2)=−1, ¿qué lectura entrega?",
      "respuesta": "7.",
      "solucion": "Las dos aportaciones son 2·3 y −(−1).",
      "reto": "Dos sensores devuelven respectivamente φ(0) y φ(1). Coinciden para una ventana con ambos valores iguales. ¿Has demostrado que son la misma distribución?",
      "modelo": "No. Una ventana suave con soporte pequeño cerca de cero puede valer 1 allí y 0 en 1. Para igualdad deben coincidir en todas las ventanas."
    },
    {
      "id": "derivada",
      "title": "Derivar aunque la señal salte",
      "idea": "La derivada de T se define por ⟨T′,φ⟩=−⟨T,φ′⟩. El signo viene de integrar por partes y se aplica incluso si T carece de valores puntuales.",
      "pregunta": "¿Puede detectarse el salto de una función mediante su derivada distribuida aunque su derivada clásica sea cero a cada lado?",
      "opciones": [
        "Sí.",
        "No, los dos lados tienen pendiente cero."
      ],
      "diagnostico": "Integrar por partes conserva el término de frontera que produce el salto.",
      "pasos": [
        "Para el escalón H que vale 0 a la izquierda de cero y 1 a la derecha, ⟨H′,φ⟩=−∫₀∞φ′=φ(0). Así H′=δ₀.",
        "El valor elegido para H justo en cero no altera la integral. Un salto de altura A en a aporta Aδₐ."
      ],
      "practica": "Una señal salta de 3 a −2 en x=4 y es constante a ambos lados. ¿Cuál es su derivada distribuida?",
      "respuesta": "−5δ₄.",
      "solucion": "La altura final menos la inicial es −5.",
      "reto": "Un pulso vale 2 entre 1 y 4 y cero fuera. ¿Qué lectura da su derivada si φ(1)=5 y φ(4)=1?",
      "modelo": "Hay un salto +2 en 1 y −2 en 4. La lectura es 2·5−2·1=8."
    },
    {
      "id": "frecuencia",
      "actividades": [
        {
          "type": "multi",
          "title": "La fase revela un desplazamiento",
          "prompt": "Usa la convención con exp(−2πixξ). Una señal es δ₁. ¿Qué lecturas de su transformada son correctas?",
          "choices": [
            {
              "t": "En ξ = 0 vale 1.",
              "ok": true
            },
            {
              "t": "En ξ = 1/2 vale −1.",
              "ok": true
            },
            {
              "t": "En ξ = 1/4 vale +i.",
              "why": "Con el signo negativo de esta convención, un cuarto de vuelta da −i."
            },
            {
              "t": "En ξ = 2 vale 0.",
              "why": "El desplazamiento cambia la fase. Una exponencial imaginaria pura tiene módulo uno en toda frecuencia real."
            }
          ],
          "explain": "Al evaluar la exponencial en x = 1 queda exp(−2πiξ). Para ξ = 0, 1/4, 1/2 y 2 obtenemos 1, −i, −1 y 1."
        }
      ],
      "title": "El espectro de un impulso",
      "idea": "Usamos Ff(ξ)=∫f(x)exp(−2πixξ)dx. Para distribuciones definimos ⟨FT,φ⟩=⟨T,Fφ⟩ con emparejamiento lineal. La transformada lleva S en S y por ello la definición tiene sentido.",
      "pregunta": "Si mueves un impulso sin cambiar su intensidad, ¿cambia la magnitud de su transformada?",
      "opciones": [
        "No, cambia la fase.",
        "Sí, el impulso pierde energía por alejarse del origen."
      ],
      "diagnostico": "Una traslación se traduce en un factor complejo de módulo uno.",
      "pasos": [
        "Para T=δ₀ sale (Fφ)(0)=∫φ(ξ)dξ. Es la distribución asociada a la función constante 1.",
        "Para δₐ aparece (Fφ)(a), y por tanto Fδₐ(ξ)=exp(−2πiaξ). En frecuencia cero todos esos impulsos unitarios valen 1."
      ],
      calculo: {"answer": -1},
      "practica": "¿Qué valor tiene la transformada de δ₂ en ξ=1/4?",
      "respuesta": "−1.",
      "solucion": "La fase es −2π·2/4=−π y su exponencial vale −1.",
      "reto": "Una fuente es δ₁−δ₋₁. ¿Puede desaparecer su componente de frecuencia cero sin desaparecer la fuente?",
      "modelo": "Sí. Las dos transformadas valen 1 en cero y se restan. Una ventana espacial que separe 1 de −1 sigue distinguiendo las dos contribuciones."
    },
    {
      "id": "ondas",
      "title": "Frecuencias puntuales y ecuaciones",
      "idea": "Con la convención de los 2π, la transformada de exp(2πiax) es δₐ. Derivar en espacio equivale a multiplicar en frecuencia por 2πiξ.",
      "pregunta": "Una onda cosenoidal en toda la recta no es absolutamente integrable. ¿Se puede asignar un espectro en este marco?",
      "opciones": [
        "Sí, un par de impulsos en frecuencia para frecuencia no nula.",
        "No, todas las transformadas exigen una integral ordinaria convergente."
      ],
      "diagnostico": "El emparejamiento con ventanas de Schwartz admite señales acotadas sin integral absoluta sobre toda la recta.",
      "pasos": [
        "Como cos(2πax) es la semisuma de las dos exponenciales, su transformada es (δₐ+δ₋ₐ)/2.",
        "La segunda derivada multiplica por −4π²ξ². En el soporte de esos dos impulsos vale −4π²a². Así se recupera la ecuación de oscilación del coseno."
      ],
      "practica": "¿Dónde están los impulsos de la transformada de 3cos(6πx) y cuál es su peso?",
      "respuesta": "En −3 y +3, con peso 3/2 cada uno.",
      "solucion": "Compara 6πx con 2πax para obtener a=3. El coeficiente 3 se reparte entre ambas exponenciales.",
      "reto": "Se afirma que la señal constante 2 resuelve T′=δ₀ sobre toda la recta. ¿Qué prueba con ventanas decide si es cierto?",
      "modelo": "Su derivada devuelve −2∫φ′=0 a cualquier ventana. Escoge una ventana con φ(0)=1: δ₀ devuelve 1. Por tanto no satisface la ecuación."
    }
  ]
});
