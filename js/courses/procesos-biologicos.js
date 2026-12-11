import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "procesos-biologicos",
  "title": "Biomatemática de crecimiento, transporte y muestreo",
  "cover": "populations",
  "subject": "math",
  "tagline": "¿Qué se puede averiguar de un organismo o una población con unas pocas medidas?",
  "description": "Pasa de dibujar ramificaciones a estimar poblaciones y comparar modelos de transporte. Aprende a separar el resultado matemático de las hipótesis que lo hacen interpretable.",
  "lessons": [
    {
      "id": "ramas",
      widget: {kind:'figure',w:400,h:180,label:'Tres bifurcaciones sucesivas llevan de una punta a dos, cuatro y ocho.',draw:({s})=>Array.from({length:3},(_,level)=>Array.from({length:2**level},(_,i)=>[-1,1].map(side=>{const x=(i+0.5)*400/(2**level),y=18+level*48;return s('line',{x1:x,y1:y,x2:x+side*100/(2**level),y2:y+48,stroke:'var(--teal)','stroke-width':4})}))).flat(2)},
      "title": "Contar una red que se bifurca",
      "idea": "Un modelo de ramificación distingue el número de puntas activas de la suma de todos los nodos anteriores. Si cada punta produce b sucesoras, el nivel n contiene bⁿ puntas desde una inicial.",
      "pregunta": "Un brote da dos puntas y cada punta vuelve a dividirse en dos. Tras tres rondas completas, ¿cuántas puntas nuevas hay en el último nivel?",
      "opciones": [
        "Ocho.",
        "Seis."
      ],
      "diagnostico": "Cada ronda duplica todas las puntas activas.",
      "pasos": [
        "Para b=2, los cuatro primeros niveles contienen 1, 2, 4 y 8 nodos.",
        "Sumar niveles hasta el tercero da 15 nodos en el árbol, mientras que solo 8 quedan en la frontera activa."
      ],
      calculo: {"answer": 48},
      "practica": "Un árbol comienza con tres brotes y cada uno se bifurca en cuatro rondas. ¿Cuántas puntas activas quedan?",
      "respuesta": "48.",
      "solucion": "Cada brote inicial produce 2⁴=16 puntas y hay tres brotes iniciales.",
      "reto": "Una foto muestra 32 puntas. ¿Demuestra que hubo cinco rondas de bifurcación desde un único brote?",
      "modelo": "No sin conocer las condiciones iniciales y la regla. También podrían ser dos brotes tras cuatro rondas. Las ramas que no se dividen añaden otras posibilidades."
    },
    {
      "id": "escala",
      "title": "Intercambiar a través de una superficie",
      "idea": "Para lado L, el área A es 6L² y el volumen V es L³. El cociente A/V=6/L mide cuánta frontera de intercambio corresponde a cada unidad de interior.",
      "pregunta": "La longitud de todas las aristas de una célula cúbica se duplica. ¿Se duplica también la superficie disponible por unidad de volumen?",
      "opciones": [
        "No, cae a la mitad.",
        "Sí, porque las caras han crecido."
      ],
      "diagnostico": "El volumen crece más rápidamente que la superficie.",
      "pasos": [
        "Una célula de lado 2 µm tiene A/V=3 µm⁻¹. A lado 4 µm el cociente cae a 1,5 µm⁻¹.",
        "La tasa de intercambio total solo escala con A si se mantiene el flujo por unidad de área. Nombrar ese supuesto evita extrapolar demasiado."
      ],
      "practica": "Dos esferas semejantes tienen radios en proporción 3 a 1. ¿Cómo cambia la superficie por unidad de volumen en la mayor?",
      "respuesta": "Se divide entre tres.",
      "solucion": "En formas semejantes, A/V es inversamente proporcional a la escala lineal.",
      "reto": "Dos células tienen igual volumen. Una presenta numerosos pliegues en la membrana. ¿Puedes asegurar a partir del volumen que las dos tienen el mismo límite de intercambio?",
      "modelo": "No. Los pliegues pueden aumentar el área disponible. También importan la permeabilidad y los gradientes que impulsan el intercambio."
    },
    {
      "id": "captura",
      actividades: [
        {
          "type": "numeric",
          "title": "Comprueba el efecto de perder marcas",
          "prompt": "Se marcan 24 individuos de una población cerrada. Antes de tomar una segunda muestra, exactamente la mitad pierde su marca. En la nueva muestra de 20 se ven 3 marcas. Con mezcla uniforme y la misma probabilidad de captura, ¿qué población estimas teniendo en cuenta las marcas que quedan?",
          "answer": 80,
          "wrong": [
            {
              "v": 160,
              "why": "Ese cálculo usaría las 24 marcas originales. En la segunda muestra solo eran visibles 12 en toda la población."
            },
            {
              "v": 40,
              "why": "Al perder la mitad de las marcas hay que ajustar cuántos individuos siguen identificables, sin reducir otra vez la proporción observada."
            }
          ],
          "explain": "Quedan 12 individuos con marca visible. La fracción 3/20 de la muestra estima 12/N, de donde N≈12·20/3=80."
        }
      ],
      "title": "Inferir una población de marcas",
      "idea": "En captura y recaptura se compara la fracción de marcas en la muestra con M/N en la población. M es el número marcado inicialmente y N el tamaño total desconocido. La igualdad es una aproximación estadística.",
      "pregunta": "Marcas a 20 individuos y los devuelves. Una segunda muestra de 10 incluye 5 marcas. Si la mezcla es buena, ¿esperas una población cercana a 40 o a 200?",
      "opciones": [
        "A 40.",
        "A 200."
      ],
      "diagnostico": "Cinco entre diez sugieren que cerca de la mitad de la población lleva marca.",
      "pasos": [
        "En el ejemplo, 5/10≈20/N. Despejando N resulta aproximadamente 40. El resultado depende del azar del muestreo.",
        "Si las marcas dificultan una segunda captura, aparecen menos marcas y este cálculo puede sobreestimar N. También se presupone que no se pierden marcas y que la población permanece cerrada."
      ],
      calculo: {"answer": 100},
      "practica": "Se marcan 30, después se observan 12 marcas en 40 capturas. ¿Qué estimación simple obtienes?",
      "respuesta": "100.",
      "solucion": "La fracción 12/40=0,3 debe aproximar 30/N. Sale N≈100.",
      "reto": "Hay cero marcas en la segunda muestra. ¿Establece eso que la población es infinita?",
      "modelo": "No. La estimación simple implica división por cero y deja de ser utilizable. Una muestra pequeña o una mezcla incompleta pueden explicar el resultado en una población finita."
    },
    {
      "id": "transporte",
      "title": "Comparar difusión y transporte dirigido",
      "idea": "En transporte dirigido la distancia es vt, con rapidez v y tiempo t. En difusión libre unidimensional la distancia cuadrática media típica es √(2Dt), donde D es el coeficiente de difusión.",
      "pregunta": "Una partícula viaja en línea recta a rapidez constante. Al duplicar el tiempo, ¿cómo cambia su desplazamiento?",
      "opciones": [
        "Se duplica.",
        "Se multiplica por la raíz de dos."
      ],
      "diagnostico": "La raíz cuadrada del tiempo caracteriza una escala difusiva, no el movimiento rectilíneo uniforme.",
      "pasos": [
        "A v=1 µm/s, recorrer 10 µm lleva 10 s. Para D=1 µm²/s, alcanzar 10 µm como desplazamiento cuadrático medio típico requiere 50 s.",
        "La segunda duración se refiere a una escala estadística sobre muchas trayectorias. No fija la hora de llegada individual a una frontera."
      ],
      "practica": "Al pasar de una distancia de 10 a 20 µm con las mismas constantes, ¿cómo cambian ambos tiempos típicos?",
      "respuesta": "El dirigido se duplica. El difusivo se cuadruplica.",
      "solucion": "t=L/v escala como L y t=L²/(2D) como L².",
      "reto": "Una sola partícula tarda 20 s en llegar a una diana. ¿Basta para decidir si el mecanismo fue dirigido o difusivo?",
      "modelo": "No. Necesitas datos como muchas trayectorias a varias distancias, sus orientaciones y cómo escalan los desplazamientos con el tiempo. Una sola llegada encaja en más de un modelo."
    },
{
  "id": "etapas",
  "title": "Predecir una población con dos etapas de vida",
  "idea": "En un modelo por etapas, el estado es un vector (J,A) con juveniles y adultos. Una matriz actualiza las cantidades esperadas por período. Cada entrada mide cuántos individuos de la etapa de llegada aporta uno de la etapa de origen.",
  "pregunta": "Dos poblaciones tienen diez individuos, pero una solo tiene juveniles y la otra solo adultos fértiles. ¿Determina el total sus nacimientos del próximo período?",
  "opciones": [
    "No, también importa la composición por etapas.",
    "Sí, ambos totales son diez."
  ],
  "diagnostico": "La reproducción depende aquí de la cantidad de adultos.",
  "pasos": [
    "Supón que cada adulto produce en promedio 2 juveniles; la mitad de los juveniles pasa a adulta y tres cuartas partes de los adultos sobrevive. Entonces J nuevo=2A y A nuevo=0,5J+0,75A.",
    "Con 12 juveniles y 8 adultos resultan 16 juveniles y 12 adultos esperados. Los coeficientes representan valores medios y el modelo no exige esos mismos recuentos en una única realización."
  ],
  "practica": "Con 20 adultos y ningún juvenil, ¿cuál es la proyección para el período siguiente?",
  "respuesta": "40 juveniles y 15 adultos esperados.",
  "solucion": "Los nacimientos dependen de los 20 adultos y la supervivencia adulta aporta 0,75 × 20.",
  "reto": "Un recuento espera 30 juveniles nuevos y 16 adultos en el siguiente período. Con nacimientos medios 2 por adulto, supervivencia adulta 0,8 y maduración juvenil 0,5, ¿qué estado inicial reproduce la proyección?",
  "modelo": "Los 30 nacimientos implican 15 adultos iniciales. De ellos sobreviven en promedio 12. Los cuatro adultos restantes proceden de ocho juveniles iniciales. El vector es (8,15)."
}
  ]
});
