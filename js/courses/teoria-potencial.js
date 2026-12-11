import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "teoria-potencial",
  "title": "Teoría del potencial",
  "subject": "math",
  "cover": "diffeq",
  "tagline": "Del equilibrio térmico a los problemas de contorno.",
  "description": "Investiga qué información del borde determina el interior de una región y qué cambia al introducir una fuente.",
  "lessons": [
    {
      "id": "equilibrio",
      "title": "Una varilla entre dos depósitos",
      "idea": "En una varilla homogénea en equilibrio sin fuentes, cada temperatura interior equilibra las temperaturas vecinas. El extremo izquierdo y el derecho actúan como frontera.",
      "pregunta": "Los extremos de una varilla uniforme están a 10 y 30 grados. ¿Qué temperatura esperas exactamente en el centro, sin fuentes?",
      "opciones": [
        "20 grados",
        "40 grados"
      ],
      "diagnostico": "Suma las temperaturas y reparte entre las dos, porque la distancia a cada extremo es igual.",
      "pasos": [
        "Dibuja el eje x desde 0 hasta 4. Marca 10 en el inicio y 30 en el final.",
        "La pendiente uniforme vale (30−10)/4=5 grados por unidad. La función es u(x)=10+5x.",
        "Comprueba en x=1: u(1)=15 es la media de u(0)=10 y u(2)=20."
      ],
      calculo: {"answer": 26, "unit": "grados"},
      "practica": "Una varilla mide 6 unidades. Sus extremos están a 18 y 42 grados. ¿Cuánto marca x=2?",
      "respuesta": "26 grados.",
      "solucion": "El aumento es (42−18)/6=4 grados por unidad. Dos unidades añaden 8 a 18. El resultado queda entre las temperaturas de los extremos.",
      "reto": "Un sensor en x=2 marca 15 grados y otro en x=5 marca 6. La varilla va de x=0 a x=6 y está en equilibrio uniforme sin fuentes. ¿Cuáles son sus temperaturas extremas?",
      "modelo": "La pendiente es (6−15)/(5−2)=−3. Al volver dos unidades desde la primera lectura obtenemos 21. Al avanzar una desde la segunda obtenemos 3.",
      "widget": {kind:'graph',xmin:0,xmax:4,ymin:0,ymax:40,grid:1,gridY:10,axes:{xlabel:'posición',ylabel:'temperatura'},params:{b:{min:10,max:40,step:5,value:30,label:'Temperatura en el extremo derecho',color:'coral'}},curves:[{f:(x,p)=>10+(p.b-10)*x/4,color:'blue'}]}
    },
    {
      "id": "laplaciano",
      "title": "Equilibrio en dos direcciones",
      "idea": "El laplaciano Δu=uₓₓ+uᵧᵧ suma la curvatura de una función en dos direcciones perpendiculares. Una función dos veces derivable es armónica si Δu=0.",
      "pregunta": "Para u(x,y)=x²−y², ¿se refuerzan o se compensan las dos curvaturas?",
      "opciones": [
        "Se compensan.",
        "Se refuerzan."
      ],
      "diagnostico": "En dirección x la parábola abre hacia arriba y en dirección y hacia abajo.",
      "pasos": [
        "Deriva dos veces en x dejando y fijo. Obtienes 2.",
        "Deriva dos veces en y dejando x fijo. Obtienes −2.",
        "Suma: 2−2=0 en todos los puntos. La función es armónica aunque no sea lineal."
      ],
      "practica": "¿Para qué valor de b es armónica la función 3x²+by²+7x?",
      "respuesta": "b=−3.",
      "solucion": "La derivada segunda respecto a x vale 6; el término lineal desaparece. La derivada segunda respecto a y vale 2b. La condición 6+2b=0 da −3.",
      "reto": "Una propuesta para la temperatura sin fuentes es u=x²y−y³/3. ¿Es compatible con el equilibrio en el interior?",
      "modelo": "Al derivar dos veces en x sale 2y. Al derivar dos veces en y sale −2y. La suma es cero en toda la región. Los valores impuestos en el borde todavía deben concordar."
    },
    {
      "id": "bordes",
      actividades: [
        {
          "type": "numeric",
          "title": "Recupera una temperatura de borde",
          "prompt": "Un disco está en equilibrio sin fuentes. Un tercio del borde está a 18 °C y el resto a una misma temperatura desconocida. El centro está a 30 °C. ¿Cuál es esa temperatura, en grados Celsius?",
          "answer": 36,
          "wrong": [
            {
              "v": 42,
              "why": "Ese valor daría media 30 si ambos tramos midieran lo mismo. Aquí el tramo desconocido ocupa dos tercios."
            },
            {
              "v": 24,
              "why": "Si toda la frontera estuviera entre 18 y 24 grados, su promedio no podría ser 30."
            }
          ],
          "explain": "En el centro los pesos son las fracciones de circunferencia. Resuelve 30=18/3+2T/3. Al restar 6 y multiplicar por 3/2 resulta T=36."
        }
      ],
      "title": "Media y principio del máximo",
      "idea": "En un disco, el valor de una función armónica en el centro coincide con el promedio de los valores en toda la circunferencia. Cada arco cuenta según su longitud.",
      "pregunta": "La mitad de un borde circular se mantiene a 50 grados y la otra mitad a 10. En equilibrio sin fuentes, ¿cuánto hay en el centro?",
      "opciones": [
        "30 grados",
        "50 grados"
      ],
      "diagnostico": "El arco caliente y el frío tienen el mismo peso al mirar desde el centro.",
      "pasos": [
        "Asigna peso 1/2 a cada semicircunferencia.",
        "Calcula 50/2+10/2=30.",
        "Para otro punto interior los arcos suelen pesar distinto. Un máximo interior estricto tampoco es compatible con ser armónica."
      ],
      calculo: {"answer": 24, "unit": "grados"},
      "practica": "Un cuarto del borde está a 60 grados y el resto a 12. ¿Cuánto hay en el centro?",
      "respuesta": "24 grados.",
      "solucion": "Los pesos son 1/4 y 3/4. Multiplica 60 por 1/4 y 12 por 3/4. Suma 15+9. Los puntos aislados de unión de los arcos no alteran la media.",
      "reto": "En una placa sin fuentes, dos perfiles continuos hasta el borde son armónicos y tienen los mismos valores allí. ¿Pueden diferir en el interior de un disco?",
      "modelo": "Resta los perfiles. La diferencia es armónica y vale cero en todo el borde. Aplicar el principio del máximo a la diferencia y a su opuesta obliga a que sea simultáneamente ≤0 y ≥0 en todo el disco."
    },
    {
      "id": "fuentes",
      "title": "Fuente, flujo y datos de contorno",
      "idea": "Con la convención −Δu=f, la función f describe la fuente. Un dato de Dirichlet fija el valor en el borde y uno de Neumann fija la derivada normal exterior.",
      "pregunta": "En una barra, ¿cambia la pendiente si se suma 7 al perfil entero de temperaturas?",
      "opciones": [
        "No, ambas curvas son paralelas.",
        "Sí, aumenta en 7."
      ],
      "diagnostico": "La constante desaparece al derivar.",
      "pasos": [
        "Para −u″=2 integra u″=−2 y obtén u′=−2x+A.",
        "Integra otra vez: u=−x²+Ax+B. Con u(0)=u(1)=0 se obtiene B=0 y A=1.",
        "En cambio las derivadas por sí solas no fijan B. Hace falta un nivel de referencia para fijar la constante."
      ],
      calculo: {"answer": 0.5, "display": "1/2", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "En [0,2] se exige −u″=1 y u(0)=u(2)=0. ¿Cuánto vale u(1)?",
      "respuesta": "1/2.",
      "solucion": "Integra dos veces: u=−x²/2+Ax+B. El primer extremo da B=0 y el segundo A=1. Al sustituir x=1 obtienes 1/2. Al derivar dos veces recuperas −u″=1.",
      "reto": "En una barra de longitud 3 se anuncian −u″=2, u′(0)=1 y u′(3)=1. ¿Puede ser cierto? Las dos derivadas están medidas hacia la derecha.",
      "modelo": "No. Si u″=−2, la pendiente cambia −6 al recorrer tres unidades. Debería terminar en −5. Cambiar el nivel absoluto de temperatura no corrige esta incompatibilidad."
    },
    {
      "id": "radial",
      "title": "Un anillo y dos bordes",
      "idea": "En un anillo plano, una temperatura que solo depende del radio r es radial. Sin fuentes, su ecuación es u″(r)+u′(r)/r=0. El segundo término aparece porque las circunferencias tienen más longitud cuanto mayor es r.",
      "pregunta": "El calor atraviesa concéntricamente dos circunferencias de radios 1 y 2 sin fuentes entre ellas. ¿En cuál se reparte el mismo flujo total sobre más longitud?",
      "opciones": [
        "En la exterior.",
        "En la interior."
      ],
      "diagnostico": "La longitud es 2πr. Doblar r dobla la longitud disponible para el mismo flujo.",
      "pasos": [
        "Multiplica la ecuación por r. Obtienes ru″+u′=0, que dice que la derivada de ru′ vale cero.",
        "Por tanto ru′=A y u=A log r+B. Aquí log es natural y r se expresa en una unidad fijada.",
        "Con u(1)=0 y u(4)=100 sale B=0 y A=100/log 4. En r=2 se alcanza 50."
      ],
      "practica": "Si el anillo tiene radios 2 y 8, y en los bordes se miden 10 y 70 grados, ¿dónde se miden 40?",
      "respuesta": "En r=4.",
      "solucion": "En cada incremento igual de log r la temperatura sube lo mismo. Los intervalos de 2 a 4 y de 4 a 8 tienen la misma razón de radios, así que corresponden a dos aumentos iguales de 30 grados.",
      "reto": "Una simulación asigna u(r)=5 log r+20 a un disco completo de radio 2 y asegura que la temperatura es finita en todo punto y no hay fuentes. ¿Aceptas la solución?",
      "modelo": "En el anillo r>0 cumple la ecuación sin fuentes, pero al acercarse r a cero la función tiende a menos infinito. No es una temperatura finita en todo el disco. Una solución radial armónica regular hasta el centro exigiría A=0."
    }
  ]
});
