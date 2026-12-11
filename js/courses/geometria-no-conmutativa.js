import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "geometria-no-conmutativa",
  "title": "Geometría no conmutativa: de dos puntos a una distancia espectral",
  "subject": "math",
  "cover": "linalg",
  "tagline": "Funciones como coordenadas, estados positivos, conmutadores y una métrica obtenida de un operador.",
  "description": "Reconstruye un espacio de dos puntos a partir de sus observables. Después investiga qué cambia al sustituir las funciones por matrices cuyo orden de multiplicación importa.",
  "lessons": [
    {
      "id": "funciones",
      "title": "Reconstruir dos puntos a partir de sus lecturas",
      "idea": "Una función compleja sobre dos puntos se identifica con un par (a,b). La suma y el producto operan por componentes, la unidad es (1,1) y la involución conjuga ambas componentes. Este es un ejemplo de álgebra de funciones.",
      "pregunta": "Una función asigna a P el valor 2 y a Q el valor 5. Otra asigna 3 y 1. ¿Qué valores toma su producto punto a punto?",
      "opciones": [
        "6 y 5.",
        "5 y 6 por sumar las lecturas."
      ],
      "diagnostico": "Aquí producto punto a punto significa multiplicar los dos valores del mismo lugar.",
      "pasos": [
        "Las funciones eP=(1,0) y eQ=(0,1) satisfacen eP²=eP, eQ²=eQ y eP·eQ=0. Son indicadores de los dos puntos.",
        "Cualquier función (a,b) se escribe aeP+beQ. Evaluarla en P es quedarse con a. La evaluación conserva sumas, productos y unidad: es un carácter."
      ],
      "practica": "¿Qué pares satisfacen f²=f en esta álgebra?",
      "respuesta": "(0,0), (1,0), (0,1) y (1,1).",
      "solucion": "Cada componente z cumple z²=z, luego vale cero o uno.",
      "reto": "Un supuesto carácter envía tanto eP como eQ al número 1. ¿Puede conservar la multiplicación y la unidad?",
      "modelo": "No. El producto eP·eQ es cero y debe ir a cero, pero las imágenes propuestas tienen producto 1. Además su suma enviaría la unidad a 2.",
      "widget": {kind:'figure',w:360,h:160,label:'Una función toma el valor dos en P y el valor cinco en Q.',draw:({s})=>[
 s('circle',{cx:85,cy:90,r:19,fill:'var(--blue)'}),s('circle',{cx:275,cy:90,r:19,fill:'var(--teal)'}),
 ...[[85,45,'f(P) = 2'],[275,45,'f(Q) = 5'],[85,138,'P'],[275,138,'Q']].map(([x,y,text])=>s('text',{x,y,text,'text-anchor':'middle',fill:'var(--ink)'}))]}
    },
    {
      "id": "matrices",
      "title": "Permitir que importe el orden",
      "idea": "Las matrices complejas 2×2 forman un álgebra con involución dada por la transpuesta conjugada. A diferencia de las funciones escalares, sus productos pueden depender del orden. El conmutador es [A,B]=AB−BA.",
      "pregunta": "Toma dos operaciones P(x,y)=(x,0) y S(x,y)=(y,x). Sobre (1,0), ¿dan igual resultado P tras S y S tras P?",
      "opciones": [
        "No.",
        "Sí, porque ambas operaciones son lineales."
      ],
      "diagnostico": "La linealidad controla sumas; no obliga a dos operadores distintos a conmutar.",
      "pasos": [
        "Sobre (1,0), PS produce (0,0) mientras que SP produce (0,1). Por tanto el conmutador aplicado a ese vector da (0,−1).",
        "Ningún álgebra de funciones escalares con producto punto a punto puede reproducir esa multiplicación mediante un isomorfismo, pues en las funciones siempre vale fg=gf."
      ],
      "practica": "¿Conmuta la identidad con S?",
      "respuesta": "Sí.",
      "solucion": "IS y SI reproducen S sobre cualquier vector.",
      "reto": "Una matriz diagonal diag(a,b) conmuta con el intercambio S. ¿Qué relación deben cumplir a y b?",
      "modelo": "DS(x,y)=(ay,bx) y SD(x,y)=(by,ax). Coinciden para todo vector exactamente cuando a=b."
    },
    {
      "id": "estados",
      "actividades": [
        {
          "type": "numeric",
          "title": "Reconstruye la mezcla",
          "prompt": "Un estado de dos puntos asigna peso p a P y 1−p a Q. Una función vale −2 en P y 6 en Q. La lectura media es 4. ¿Qué valor tiene p?",
          "answer": 0.25,
          "wrong": [
            {
              "v": 0.75,
              "why": "0,75 es el peso del punto que da la lectura 6. Se pide el peso de P."
            },
            {
              "v": 0.5,
              "why": "Una mezcla por mitades daría la media de −2 y 6, que es 2."
            }
          ],
          "hint": "Escribe la lectura como suma de los dos valores ponderados.",
          "explain": "−2p + 6(1−p) = 4 se reduce a 6−8p = 4. Por tanto p = 1/4 y el peso de Q es 3/4."
        }
      ],
      "title": "Lecturas positivas y mezclas",
      "idea": "Un estado es una aplicación lineal ω que vale uno en la unidad y cumple ω(a* a)≥0. En el espacio de dos puntos, ω(f)=pf(P)+(1−p)f(Q) con 0≤p≤1. Para matrices, un ejemplo es ω(A)=Tr(ρA) con ρ positiva y traza uno.",
      "pregunta": "Para una lectura media de dos puntos con pesos 1/4 y 3/4, ¿puede una función no negativa producir un valor medio negativo?",
      "opciones": [
        "No, ambos pesos son no negativos.",
        "Sí, si las dos lecturas son distintas."
      ],
      "diagnostico": "Los pesos positivos conservan la no negatividad.",
      "pasos": [
        "Con ρ diagonal de entradas 1/4 y 3/4 y A diagonal de entradas 4 y 8, la traza de ρA es 1+6=7.",
        "Para la proyección diag(1,0) la lectura es 1/4. Su cuadrado es la misma proyección, así que la lectura del cuadrado también es 1/4. El cuadrado de la lectura sería 1/16: el estado no es multiplicativo."
      ],
      calculo: {"answer": 2},
      "practica": "Con pesos iguales, ¿qué valor tiene la lectura de diag(−2,6)?",
      "respuesta": "2.",
      "solucion": "Es la media de −2 y 6. Un observable autoadjunto puede tener lecturas negativas; la positividad se exige sobre los elementos positivos.",
      "reto": "Alguien propone ω(a,b)=1,2a−0,2b. Respeta las sumas y vale 1 en la unidad. ¿Define un estado?",
      "modelo": "No. La función positiva (0,1) obtendría lectura −0,2, lo que contradice la positividad."
    },
    {
      "id": "distancia",
      "actividades": [
        {
          "type": "multi",
          "title": "Lecturas permitidas por el acoplamiento",
          "prompt": "El modelo de dos puntos tiene |m| = 3. La norma de [D,f] es 3|f(P)−f(Q)| y se admiten normas de hasta 1. ¿Qué pares de lecturas se admiten?",
          "choices": [
            {
              "t": "(0, 1/3)",
              "ok": true
            },
            {
              "t": "(7, 7)",
              "ok": true
            },
            {
              "t": "(0, 3)",
              "why": "La diferencia vale 3 y produce norma 9."
            },
            {
              "t": "(1, 1/2)",
              "why": "La diferencia es 1/2 y produce norma 3/2, por encima del límite."
            }
          ],
          "explain": "La diferencia máxima admisible es 1/3. Las lecturas iguales siempre tienen diferencia cero, incluso si su valor común es grande."
        }
      ],
      "title": "Obtener una distancia de dos observables",
      "idea": "En un ejemplo de triple espectral, el álgebra actúa por matrices diagonales sobre C² y D intercambia los dos componentes multiplicados por m real no nulo. La fórmula de distancia toma el supremo de la diferencia absoluta de lecturas entre funciones reales con norma de [D,f]≤1.",
      "pregunta": "Si una función puede cambiar como máximo 3 unidades entre P y Q, ¿qué valor máximo puede alcanzar la diferencia de sus lecturas en esos puntos?",
      "opciones": [
        "3, si hay una función que alcanza la cota.",
        "No hay máximo porque se puede sumar una constante arbitraria."
      ],
      "diagnostico": "Una constante desplaza ambos valores por igual y deja intacta la diferencia.",
      "pasos": [
        "Para f=diag(a,b), el conmutador tiene elementos fuera de la diagonal m(b−a) y m(a−b). Su norma es el valor absoluto de m(b−a).",
        "La condición equivale a que la diferencia entre a y b sea como máximo 1/abs(m). Se alcanza eligiendo a=0, b=1/abs(m). Esa es la distancia espectral."
      ],
      calculo: {"answer": 0.25, "display": "1/4", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "Si m=4 en las unidades elegidas, ¿cuál es la distancia?",
      "respuesta": "1/4.",
      "solucion": "La cota sobre el cambio de la función es inversamente proporcional al acoplamiento m.",
      "reto": "Dos modelos usan el mismo álgebra de dos puntos pero acoplamientos 2 y 5. ¿Determina el álgebra por sí sola cuál de los modelos tiene menor distancia?",
      "modelo": "No. El álgebra es idéntica. La elección de D determina las distancias 1/2 y 1/5; el segundo modelo tiene menor distancia."
    },
    {
      "id": "estados-distancia",
      "title": "Separar estados y diagnosticar desconexión",
      "idea": "Para ωp y ωq, la diferencia de lectura es (p−q)(a−b). Si las funciones admisibles satisfacen abs(a−b)≤1/abs(m), la separación máxima es abs(p−q)/abs(m). Los extremos p=0 y p=1 recuperan los puntos.",
      "pregunta": "Dos estados tienen pesos p y q en P. Si coinciden esos pesos, ¿puede alguna función sobre los dos puntos distinguir sus lecturas?",
      "opciones": [
        "No.",
        "Sí, si la función toma valores muy grandes."
      ],
      "diagnostico": "El otro peso es también igual, pues ambos estados están normalizados.",
      "pasos": [
        "Con p=1/4, q=3/4 y m=2, la distancia resulta (1/2)/2=1/4. Las constantes nunca contribuyen a separar estados.",
        "Si m=0, todos los conmutadores se anulan. Para p≠q se pueden escoger diferencias a−b arbitrariamente grandes. El supremo es infinito: el operador ha dejado de conectar esos puntos."
      ],
      calculo: {"answer": 0.2},
      "practica": "Con m=3, ¿cuánto distan los estados p=0,2 y q=0,8?",
      "respuesta": "0,2.",
      "solucion": "La diferencia de pesos es 0,6; al dividir por 3 sale 0,2.",
      "reto": "Se mide distancia 0,1 entre dos estados y se sabe que p−q=0,4. ¿Qué parte del acoplamiento real m queda determinada y cuál no?",
      "modelo": "Su magnitud es 0,4/0,1=4. El signo no queda fijado porque la norma del conmutador solo detecta la magnitud."
    }
  ]
});
