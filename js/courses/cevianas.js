import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "cevianas",
  "title": "Cevianas, concurrencia y transversal de Menelao",
  "cover": "geometry",
  "subject": "math",
  "tagline": "¿Dónde colocar tres cortes para que tres rectas se encuentren?",
  "description": "Empieza partiendo un lado de un triángulo. Pasa de áreas y proporciones a condiciones que deciden concurrencia y alineación, incluso con puntos fuera del triángulo.",
  capitulos:{
        "primero": "De una razón de segmentos a Ceva",
        "segundo": "Alineación y comprobación del dibujo",
        "corte": 3
      },
  level:"Intermedio",
  stage:"Bachillerato de Ciencias",
  "lessons": [
    {
      "id": "partir",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "D está en BC y BD/DC=2/3. Si DC mide 12 cm, ¿cuántos centímetros mide el lado BC completo?",
        "answer": 20.0,
        "wrong": [
          {
            "v": 8.0,
            "why": "Ocho centímetros es la parte BD. El enunciado pide el lado entero."
          }
        ],
        "explain": "Si tres partes equivalen a 12, una parte vale 4. BD mide 8 y BC mide 8+12=20."
      }],
      "title": "Una razón no es una longitud",
      "idea": "Una razón BD/DC compara dos longitudes en el mismo orden. Para recuperar las longitudes a partir del total, suma primero el número de partes.",
      "pregunta": "Un punto D divide un segmento BC de 15 cm de modo que BD:DC=2:3. ¿BD es 2 cm?",
      "opciones": [
        "No, BD mide 6 cm.",
        "Sí, la razón da los centímetros."
      ],
      "diagnostico": "Los números de la razón cuentan partes iguales y falta el tamaño de cada parte.",
      "pasos": [
        "Aquí hay 2+3=5 partes. Cada una mide 15/5=3 cm.",
        "BD contiene dos partes y mide 6 cm. DC contiene tres y mide 9 cm. Al dividir 6 entre 9 se recupera 2/3."
      ],
      calculo: {"answer": 8, "unit": "cm"},
      "practica": "En un lado de 14 cm, BD/DC=3/4. ¿Cuánto mide DC?",
      "respuesta": "8 cm.",
      "solucion": "Son siete partes de 2 cm y DC contiene cuatro.",
      "reto": "D está dentro de BC. Solo sabes que BD/DC=5/2. ¿Se puede hallar la longitud de BC? Expresa todas las posibilidades.",
      "modelo": "No hay una escala absoluta. Si una parte vale t>0, BD=5t, DC=2t y BC=7t. Cualquier t positivo cumple la razón."
    },
    {
      "id": "areas",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Los triángulos ABD y ADC comparten altura sobre BC. Si el primero ocupa 15 cm² y BD es tres veces DC, ¿qué área tiene ADC en cm²?",
        "answer": 5.0,
        "wrong": [
          {
            "v": 45.0,
            "why": "La base de ADC es la más corta. Con la misma altura, su área también es menor."
          }
        ],
        "explain": "La razón de las áreas es BD/DC=3. Divide 15 entre tres."
      }],
      "title": "Comparar dos triángulos con vértice común",
      "idea": "Una ceviana une un vértice con un punto del lado opuesto o de su prolongación. Cuando D está dentro de BC, las áreas de ABD y ADC están en la razón BD/DC.",
      "pregunta": "A está fuera de la recta BC. Al unir A con un punto D de BC, ¿qué tienen igual los triángulos ABD y ADC?",
      "opciones": [
        "La altura desde A a la recta BC.",
        "Sus dos bases."
      ],
      "diagnostico": "Las bases están en la misma recta, así que la distancia perpendicular desde A coincide.",
      "pasos": [
        "Con BD=3 y DC=5, las áreas se reparten como 3:5. Con un área total de 40, cada parte vale 5.",
        "Las áreas son 15 y 25. Mover A paralelamente a BC conserva ambas áreas porque conserva la altura."
      ],
      calculo: {"answer": 0.6666666666666666, "display": "2/3", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "Si el área ABD vale 12 y el área ADC vale 18, ¿cuál es BD/DC?",
      "respuesta": "2/3.",
      "solucion": "El cociente de áreas es 12/18 y se cancela la altura común.",
      "reto": "Dos triángulos tienen bases 4 y 6 en rectas paralelas distintas y comparten el vértice A. ¿Basta para afirmar que sus áreas guardan razón 2:3?",
      "modelo": "No. Las alturas podrían diferir. El cociente real es 4h₁/(6h₂). Haría falta saber que las alturas son iguales."
    },
    {
      "id": "ceva",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Tres cevianas interiores concurren. Siguiendo el orden BD/DC, CE/EA, AF/FB, conoces las razones 2 y 4. ¿Cuánto vale la tercera?",
        "answer": 0.125,
        "wrong": [
          {
            "v": 8.0,
            "why": "El producto de las tres razones debe ser 1. Los dos valores conocidos ya dan 8."
          }
        ],
        "explain": "Para compensar el producto 8, la tercera razón vale 1/8."
      }],
      widget: {kind:'figure',w:320,h:180,label:'Tres medianas de un triángulo que pasan por su baricentro.',draw:({s})=>[
 s('path',{d:'M50 145L270 145L130 25Z',fill:'none',stroke:'var(--blue)','stroke-width':4}),
 ...['M50 145L200 85','M270 145L90 85','M130 25L160 145'].map(d=>s('path',{d,fill:'none',stroke:'var(--teal)','stroke-width':3})),
 s('circle',{cx:150,cy:105,r:6,fill:'var(--coral)'})]},
      "title": "Tres rectas y un punto común",
      "idea": "En un triángulo no degenerado, sitúa D en BC, E en CA y F en AB, todos interiores a sus lados. El teorema de Ceva dice que AD, BE y CF son concurrentes exactamente cuando (BD/DC)(CE/EA)(AF/FB)=1.",
      "pregunta": "Las medianas unen cada vértice con el punto medio del lado opuesto. ¿Se encuentran las tres?",
      "opciones": [
        "Sí.",
        "No necesariamente."
      ],
      "diagnostico": "Cada punto medio da razón uno y las tres razones satisfacen la condición de concurrencia.",
      "pasos": [
        "Mantén el orden alrededor del triángulo. Si las dos primeras razones son 2 y 3, su producto es 6.",
        "Para que el producto total valga 1 necesitas AF/FB=1/6. Sobre AB hay siete partes y AF corresponde a una."
      ],
      calculo: {"answer": 0.5, "display": "1/2", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "Si BD/DC=4/3 y CE/EA=3/2, ¿qué valor requiere AF/FB?",
      "respuesta": "1/2.",
      "solucion": "Las primeras razones producen 2. La última debe compensarlo.",
      "reto": "Una estructura triangular tiene BC dividido 2:1, CA dividido 3:2 y AB de 12 m. ¿A qué distancia de A debe colocarse F para que las tres barras AD, BE y CF se crucen en un solo punto?",
      "modelo": "Las primeras razones dan 3. Por tanto AF/FB=1/3, que reparte 12 en 3 y 9. F debe quedar a 3 m de A."
    },
    {
      "id": "menelao",
      "title": "Tres cortes sobre una sola recta",
      "idea": "Menelao se refiere a tres puntos alineados en las rectas laterales. Con segmentos dirigidos y las razones BD/DC, CE/EA y AF/FB, la condición es que el producto sea −1. Un corte exterior aporta razón negativa.",
      "pregunta": "Una recta cruza el interior de un triángulo por dos lados sin pasar por un vértice. ¿Puede cortar también el interior del tercer lado?",
      "opciones": [
        "No.",
        "Sí, porque hay tres rectas laterales."
      ],
      "diagnostico": "Un triángulo es convexo. Al entrar y salir ya se atravesaron los dos extremos del segmento interior.",
      "pasos": [
        "Pon B en 0 y C en 1 sobre un eje orientado. Si D está en 2, BD=2 y DC=−1. La razón dirigida vale −2.",
        "Con CE/EA=1 y AF/FB=1/2, el producto es −1. La condición identifica alineación de los cortes, no concurrencia de tres cevianas."
      ],
      calculo: {"answer": -1.5, "display": "−3/2", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "Dos cortes tienen razones dirigidas 2 y 1/3. ¿Qué razón debe tener el tercero para la alineación?",
      "respuesta": "−3/2.",
      "solucion": "El producto de los dos primeros es 2/3. Sale una razón negativa porque el corte es exterior.",
      "reto": "Sobre AB, A tiene coordenada 0 y B coordenada 1. Los otros dos cortes tienen razones dirigidas 1/2 y 1. ¿Dónde corta AB la recta que los une?",
      "modelo": "Se necesita AF/FB=−2. Con coordenada x, x/(1−x)=−2 da x=2, en la prolongación más allá de B."
    },
    {
      "id": "diagnostico",
      "title": "Elegir qué propiedad se está comprobando",
      "idea": "La concurrencia trata de rectas que pasan por un punto. La colinealidad trata de puntos que pertenecen a una recta. Antes de calcular conviene identificar qué objetos se han medido.",
      "pregunta": "Un informe solo da tres razones positivas sin indicar los puntos ni si están dentro de los lados. ¿Puedes reconstruir unívocamente la figura?",
      "opciones": [
        "No.",
        "Sí, las tres razones positivas fijan siempre el dibujo."
      ],
      "diagnostico": "Hay que conocer qué segmentos se comparan, su orden y si se usaron longitudes o segmentos dirigidos.",
      "pasos": [
        "En un triángulo no degenerado, toma los tres puntos medios. Los productos de sus razones dirigidas dan +1 y las tres medianas se cruzan.",
        "Sin embargo, esos tres puntos medios forman otro triángulo. No están alineados. El signo y la pregunta geométrica distinguen las situaciones."
      ],
      "practica": "Una dibujante invierte solo una de tres razones en la fórmula de Ceva. ¿Cuándo no cambia el valor del producto si las tres razones son positivas?",
      "respuesta": "Cuando la razón invertida vale 1.",
      "solucion": "Para r>0 solo r=1 cumple r=1/r.",
      "reto": "En una figura se anotan BD/DC=2, CE/EA=1/2 y AF/FB=1, con cortes interiores. Se afirma tanto que las cevianas concurren como que los cortes están alineados. ¿Qué afirmación sobrevive?",
      "modelo": "El producto dirigido es +1, así que las cevianas concurren. No cumple la condición −1 para que los cortes estén alineados."
    }
  ]
});
