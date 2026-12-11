import { esquemaAlgebra } from '../topics/esquemas-algebra.js';
import { cursoRama } from '../topics/curso-rama.js';

export default cursoRama({
  "id": "algebras-no-asociativas",
  "title": "Álgebras no asociativas",
  "subject": "math",
  "cover": "vectors",
  "tagline": "Paréntesis, producto vectorial, álgebras de Lie y producto de Jordan.",
  "description": "¿Qué cambia cuando una operación depende de dónde pongas los paréntesis? Experimenta con flechas en tres dimensiones y descubre las identidades que organizan otros tipos de álgebra.",
  "lessons": [
    {
      widget: esquemaAlgebra('algebras-no-asociativas'),
      "id": "asociador",
      "title": "Medir qué cambian los paréntesis",
      "idea": "Un álgebra real es un espacio vectorial con un producto bilineal: en cada entrada por separado respeta las sumas y las multiplicaciones por números. El asociador (ab)c−a(bc) mide la diferencia de agrupamiento.",
      "pregunta": "Si dos productos coinciden para una terna de vectores, ¿ya sabes que el álgebra es asociativa?",
      "opciones": [
        "No, debe ocurrir para todas las ternas.",
        "Sí, basta un ejemplo que funcione."
      ],
      "diagnostico": "Un ejemplo puede refutar una ley universal si falla; comprobarla exige un argumento que alcance todas las entradas.",
      "pasos": [
        "En una base de dos vectores a,b define aa=b, ab=a, ba=0 y bb=0. Extiende la tabla distribuyendo el producto sobre sumas.",
        "Para la terna a,a,a se obtiene (aa)a=ba=0.",
        "Del otro lado a(aa)=ab=a. El asociador vale −a y la operación no es asociativa."
      ],
      "practica": "En esa tabla, calcula (a+b)a y a(a+b).",
      "respuesta": "b y b+a",
      "solucion": "La primera expresión es aa+ba=b+0. La segunda es aa+ab=b+a.",
      "reto": "En otra tabla, aa=b y todos los productos que contienen b valen cero. ¿Es asociativa en el espacio generado por a,b?",
      "modelo": "Sí. Cada producto de dos vectores es múltiplo de b. Por tanto ambos agrupamientos de cualquier producto triple valen cero."
    },
    {
      "id": "vectorial",
      "title": "Seguir la orientación de tres ejes",
      "idea": "En el espacio tridimensional orientado, i,j,k son vectores unitarios de los ejes. El producto vectorial se indica con ×. En el orden cíclico i,j,k, el producto de dos consecutivos da el siguiente.",
      "pregunta": "Si i×j=k, ¿cuánto vale j×i?",
      "opciones": [
        "−k.",
        "k."
      ],
      "diagnostico": "Invertir el orden cambia la orientación y el signo.",
      "pasos": [
        "Recorre el ciclo i→j→k→i. Además i×i=j×j=k×k=0.",
        "Calcula (i×j)×j: primero k y luego k×j=−i.",
        "En i×(j×j), el interior vale cero y el resultado es cero. La diferencia demuestra que el producto no es asociativo."
      ],
      "practica": "¿Cuánto es (i+j)×k?",
      "respuesta": "i−j",
      "solucion": "Por bilinealidad es i×k+j×k. El primer término es −j y el segundo i.",
      "reto": "En una base ortonormal de orientación positiva (i,j,k), para u=i y v=k, compara (u×u)×v con u×(u×v).",
      "modelo": "A la izquierda aparece u×u=0. A la derecha i×k=−j y luego i×(−j)=−k. Las expresiones difieren."
    },
    {
      "id": "lie",
      actividades: [
        {
          "type": "mcq",
          "title": "Lee el orden del corchete",
          "prompt": "En un álgebra de Lie real, [u,v]=w y [u,w]=z. ¿Cuál es [[v,u],u]?",
          "choices": [
            {
              "t": "−z",
              "why": "Primero inviertes u y v. Después inviertes w y u. Se producen dos cambios de signo."
            },
            {
              "t": "Cero",
              "why": "La regla [u,u]=0 solo se aplica cuando las dos entradas del mismo corchete coinciden."
            },
            {
              "t": "z",
              "ok": true
            }
          ],
          "explain": "[v,u]=−w. Por linealidad [−w,u]=−[w,u]. La antisimetría da [w,u]=−[u,w]=−z. El resultado es z."
        }
      ],
      "title": "Reconocer la identidad de Jacobi",
      "idea": "Un álgebra de Lie usa un producto bilineal [x,y], llamado corchete, con [x,x]=0 y la identidad de Jacobi: [x,[y,z]]+[y,[z,x]]+[z,[x,y]]=0.",
      "pregunta": "En un álgebra de matrices, ¿puede el corchete [A,B]=AB−BA detectar que dos transformaciones no conmutan?",
      "opciones": [
        "Sí, un corchete distinto de cero lo detecta.",
        "No, siempre es cero por asociatividad."
      ],
      "diagnostico": "Las matrices pueden no conmutar aunque su producto ordinario sea asociativo.",
      "pasos": [
        "Nota primero que [A,A]=AA−AA=0.",
        "Expande [A,[B,C]] en cuatro términos: ABC−ACB−BCA+CBA.",
        "Añade las dos expansiones que se obtienen al rotar A,B,C. Cada uno de los seis órdenes aparece una vez con signo positivo y una con negativo. Esa cancelación demuestra Jacobi."
      ],
      "practica": "Si D=diag(1,0) y N envía (x,y) a (y,0), calcula [D,N].",
      "respuesta": "N",
      "solucion": "DN=N porque la imagen de N es horizontal; ND=0 porque D elimina la coordenada que lee N. La diferencia es N.",
      "reto": "Si [A,B]=C y C conmuta con A y con B, ¿cuánto valen [A,[A,B]] y [[B,A],B]?",
      "modelo": "El primero es [A,C]=0; el segundo es [−C,B]=0. El corchete interior puede ser distinto de cero aunque los dos anidados se anulen."
    },
    {
      "id": "jordan",
      "title": "Simetrizar un producto",
      "idea": "Para matrices reales define A∘B=(AB+BA)/2. Es el producto de Jordan. La media borra la distinción entre intercambiar A y B, pero puede quedar diferencia al reagrupar tres factores.",
      "pregunta": "¿A cuánto equivale A∘A?",
      "opciones": [
        "A², el cuadrado matricial ordinario.",
        "La matriz cero."
      ],
      "diagnostico": "Aquí se suman dos copias de A² y después se divide entre dos.",
      "pasos": [
        "Toma P=diag(1,0) y N con primera fila (0,1) y segunda fila cero. Ya que PN=N y NP=0, P∘N=N/2.",
        "Por tanto (P∘P)∘N=N/2, pero P∘(P∘N)=N/4.",
        "Las potencias de una sola matriz sí se comportan como las ordinarias, ya que las potencias de esa matriz conmutan."
      ],
      "practica": "Si A y B conmutan, ¿cuánto vale A∘B?",
      "respuesta": "AB",
      "solucion": "Ambos sumandos son AB y la media los devuelve. Esto también explica por qué las matrices diagonales tienen producto de Jordan asociativo entre sí.",
      "reto": "Si dos matrices reales son simétricas, ¿su producto de Jordan también es simétrico? Justifica la respuesta.",
      "modelo": "La traspuesta de AB es BA cuando A y B son simétricas. Al trasponer AB+BA se intercambian los dos sumandos. Su media queda igual, aunque AB por separado pueda no ser simétrica."
    }
  ]
});
