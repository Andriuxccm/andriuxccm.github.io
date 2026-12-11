import {cursoRama} from '../topics/curso-rama.js';

const course=cursoRama({
  "id": "teoria-wavelets",
  "title": "Bancos de filtros y ondículas de Daubechies",
  "cover": "fourier",
  "tagline": "Cómo suavizar y conservar detalles con filtros de más de dos coeficientes.",
  "description": "Después de Haar, estudia dos canales de análisis, submuestreo, ortogonalidad por traslaciones y momentos nulos. Reconstruye una señal y comprueba el efecto de los bordes.",
  "subject": "math",
  "lessons": [
    {
      "id": "canales",
      "title": "Dos salidas a media frecuencia",
      "idea": "Un banco de análisis pasa la señal por un filtro de aproximación h y otro de detalle g. Submuestrear por dos conserva solo posiciones alternas. Contar igual cantidad de coeficientes es necesario en este diseño, pero no garantiza poder reconstruir.",
      "pregunta": "Una señal periódica de ocho muestras alimenta dos filtros. Si conservas una salida de cada dos en ambos canales, ¿cuántos coeficientes resultan en total?",
      "opciones": [
        "Ocho.",
        "Cuatro."
      ],
      "diagnostico": "Cada canal conserva cuatro salidas y hay dos canales.",
      "pasos": [
        "Con convención de correlación, a[k]=Σh[n]x[2k+n] y d[k]=Σg[n]x[2k+n]. Para señal periódica los índices fuera del bloque vuelven por el otro extremo.",
        "Si eliges los mismos filtros para ambos canales, a y d serán duplicados. Podrías perder información aunque la cuenta total siga dando ocho."
      ],
      "practica": "En longitud 16, ¿cuántas aproximaciones y detalles da la primera etapa periódica?",
      "respuesta": "Ocho de cada uno.",
      "solucion": "Se conservan las posiciones iniciales pares de cada filtro.",
      "reto": "Dos filtros de análisis son idénticos y producen cada uno 16 coeficientes de una señal de 32 muestras. ¿Puedes garantizar reconstrucción exacta para toda señal?",
      "modelo": "No. Las dos listas son iguales, así que hay como máximo 16 combinaciones lineales independientes. Hace falta que entre ambos canales distingan 32 grados de libertad.",
      "widget": {kind:'figure',w:450,h:165,label:"La separación en dos canales conserva el número de coeficientes tras submuestrear.",draw:({s})=>[[0, 1, "8 datos"], [1, 1, "filtro h"], [2, 1, "4 aprox."], [0, 0, "8 datos"], [1, 0, "filtro g"], [2, 0, "4 detalles"]].flatMap(([col,row,text])=>[s('rect',{x:18+col*140,y:18+(1-row)*70,width:126,height:52,rx:9,fill:row?'var(--teal-soft)':'var(--blue-soft)',stroke:row?'var(--teal)':'var(--blue)','stroke-width':2}),s('text',{x:81+col*140,y:51+(1-row)*70,'text-anchor':'middle',fill:'var(--ink)','font-size':18,text})])}
    },
    {
      "id": "ortogonal",
      "title": "Reconstruir con la matriz transpuesta",
      "idea": "Para un filtro real h, ortogonalidad respecto a traslaciones pares significa Σh[n]h[n−2k]=0 para k no nulo y 1 para k=0. Estas identidades separan las filas de un canal. También deben encajar las del otro canal.",
      "pregunta": "Si las filas de una matriz cuadrada de análisis son ortonormales, ¿qué operación recupera la señal?",
      "opciones": [
        "Multiplicar los coeficientes por la matriz transpuesta.",
        "Volver a ordenar los coeficientes sin mezclarlos."
      ],
      "diagnostico": "Una transformación ortogonal tiene inversa igual a su transpuesta.",
      "pasos": [
        "Para h=(1,1)/√2, las filas con inicio en 0 y 2 no se solapan. Con cuatro coeficientes sí puede haber solape, pero sus contribuciones pueden cancelarse.",
        "Con h=(a,b,c,d) y extensión cero, el producto interior con su traslación de dos muestras es ac+bd. Un resultado cero permite solape sin perder ortogonalidad."
      ],
      "practica": "¿Cumple h=(1,1,1,1)/2 la ortogonalidad bajo traslación de dos muestras?",
      "respuesta": "No.",
      "solucion": "Su norma es 1, pero ac+bd=1/2. Normalizar no basta.",
      "reto": "Un análisis periódico de longitud 8 se describe mediante una matriz cuadrada A y cumple AAᵀ=I. Un fallo borra el coeficiente de valor −3 y deja el resto intacto. ¿Cuál es la norma del error tras reconstruir?",
      "modelo": "Vale 3. La diferencia en coeficientes tiene una sola entrada de magnitud 3 y la transformación inversa ortogonal conserva la norma."
    },
    {
      "id": "momentos",
      "actividades": [
        {
          "type": "multi",
          "title": "Detectar pendientes sin confundirlas con saltos",
          "prompt": "Se aplica una ventana de coeficientes (1,−2,1) a tres muestras consecutivas mediante el producto escalar. ¿En cuáles da exactamente cero?",
          "choices": [
            {
              "t": "(−2, 1, 4)",
              "ok": true
            },
            {
              "t": "(5, 5, 5)",
              "ok": true
            },
            {
              "t": "(2, 3, 5)",
              "why": "El detalle vale 2−6+5 = 1: la segunda subida es mayor que la primera."
            },
            {
              "t": "(4, 4, 1)",
              "why": "El detalle vale 4−8+1 = −3. El descenso en la última muestra rompe la pendiente constante."
            }
          ],
          "explain": "El detalle es x₀−2x₁+x₂. Es cero cuando el incremento de la primera a la segunda muestra coincide con el de la segunda a la tercera."
        }
      ],
      "title": "Un detalle que ignora una recta",
      "idea": "Un momento nulo de orden cero significa Σg[n]=0. Si también Σn g[n]=0, el filtro anula cualquier tendencia lineal x[m]=A+Bm cuando la ventana cae dentro de esa tendencia.",
      "pregunta": "Un filtro g tiene coeficientes que suman cero. ¿Qué salida produce ante una señal constante lejos del borde?",
      "opciones": [
        "Cero.",
        "La propia constante."
      ],
      "diagnostico": "La constante sale de la suma y multiplica por cero.",
      "pasos": [
        "Como ejemplo de diferencias toma g=(1,−2,1). Su suma es 0 y la suma ponderada 0·1+1·(−2)+2·1 también es 0.",
        "Con (4,7,10) el detalle es 4−14+10=0. Con (4,7,11) sale 1. Este ejemplo enseña anulación; por sí solo no constituye un banco ortonormal completo."
      ],
      "practica": "Aplica esa ventana a (1,4,9). ¿Qué revela?",
      "respuesta": "Da 2.",
      "solucion": "La segunda diferencia no desaparece porque las muestras siguen una cuadrática.",
      "reto": "En una señal finita estrictamente lineal, un filtro con dos momentos nulos da detalle distinto de cero únicamente al final del registro. ¿Es imprescindible que el instrumento haya fallado?",
      "modelo": "No. Si el filtro se extiende por encima del borde, una extensión periódica o por ceros puede romper la tendencia. Comprueba el convenio de borde antes de interpretar el pico."
    },
    {
      "id": "db2",
      "title": "Comprobar el filtro de cuatro coeficientes",
      "idea": "En una convención del filtro db2, los coeficientes de h son (1+√3,3+√3,3−√3,1−√3)/(4√2). El filtro de detalle se toma como g=(h₃,−h₂,h₁,−h₀). Los subíndices empiezan en cero.",
      "pregunta": "¿Una ondícula con soporte más largo puede detectar curvatura sin responder a una tendencia lineal?",
      "opciones": [
        "Sí, si satisface las condiciones de momentos.",
        "No, cualquier solape introduce tendencia."
      ],
      "diagnostico": "Los signos y pesos pueden cancelar tanto constantes como rectas.",
      "pasos": [
        "Escribe el numerador de Σg: (1−√3)−(3−√3)+(3+√3)−(1+√3)=0. El denominador común conserva el cero.",
        "El de Σn g[n] es −(3−√3)+2(3+√3)−3(1+√3)=0. Estos dos resultados explican los dos momentos nulos en el interior."
      ],
      "practica": "Para la señal constante c, ¿qué aproximación entrega h en cada posición interior?",
      "respuesta": "√2 c.",
      "solucion": "La suma de los numeradores de h es 8. Dividir por 4√2 da √2. En la normalización ortogonal los coeficientes de aproximación no son medias aritméticas ordinarias.",
      "reto": "Dos manuales presentan el filtro db2 con sus coeficientes en órdenes opuestos. ¿Demuestra eso que uno es erróneo? ¿Qué deberías comparar para aplicar sus tablas?",
      "modelo": "Puede tratarse de convolución frente a correlación o del orden de análisis y síntesis. Comprueba la definición con índices, la fase de submuestreo y la pareja de filtros antes de combinar tablas."
    },
    {
      "id": "escalas",
      "actividades": [
        {
          "type": "numeric",
          "title": "Conservar el detalle fino",
          "prompt": "Una descomposición periódica de 128 muestras divide solo la rama de aproximaciones durante cuatro niveles. Se guardan todos los detalles de nivel 1 y la aproximación de nivel 4. ¿Cuántos coeficientes se conservan?",
          "answer": 72,
          "wrong": [
            {
              "v": 68,
              "why": "Tras cuatro divisiones 128 pasa a 8, no a 4. Súmalo a los 64 detalles del primer nivel."
            },
            {
              "v": 16,
              "why": "16 es el total de aproximaciones y detalles del cuarto nivel. Aquí se conservan los detalles más finos."
            }
          ],
          "hint": "Cuenta por separado qué longitud tiene cada uno de los dos bloques guardados.",
          "explain": "El primer nivel produce 128/2 = 64 detalles. En la banda de aproximación quedan 128/2⁴ = 8. Son bloques disjuntos y suman 72."
        }
      ],
      "title": "Elegir dónde detener la descomposición",
      "idea": "Cada etapa divide el número de aproximaciones por dos en bloques periódicos de longitud adecuada. El índice de escala y el de posición permiten localizar un cambio. Un banco de paquetes de ondículas puede dividir también otras ramas.",
      "pregunta": "Tras una etapa de un análisis multirresolución usual, ¿a qué rama vuelves a aplicar el banco?",
      "opciones": [
        "A las aproximaciones.",
        "Solo a los detalles."
      ],
      "diagnostico": "En la pirámide habitual los detalles se almacenan y la aproximación vuelve a descomponerse.",
      "pasos": [
        "Con 32 muestras y tres niveles resultan 16, 8 y 4 detalles y quedan 4 aproximaciones. En total 32 coeficientes.",
        "En una base ortonormal se puede medir la energía descartada sumando cuadrados de los coeficientes eliminados. Esto mide el error global pero no la máxima desviación local."
      ],
      calculo: {"answer": 0.5},
      "practica": "Si descartas detalles de energía total 0,25 y conservas todo lo demás, ¿qué norma euclídea tiene el error?",
      "respuesta": "0,5.",
      "solucion": "La energía es la norma al cuadrado.",
      "reto": "Un fichero de longitud 64 conserva la aproximación del nivel 3 y todos los detalles de niveles 2 y 3. ¿Cuántos coeficientes se han descartado y qué información falta?",
      "modelo": "Faltan los 32 detalles del primer nivel. Quedan 16+8+8=32 coeficientes. Se pierde la contribución de la escala más fina; sin sus valores no puede determinarse la magnitud exacta del error."
    }
  ]
});
course.examen.push({
  "leccion": "escalas",
  "pregunta": "Una señal periódica de 128 muestras se descompone en cuatro niveles diádicos. ¿Cuántos coeficientes quedan en la aproximación más gruesa?",
  "respuesta": 8,
  "solucion": "Al dividir cuatro veces entre dos se pasa de 128 a 64, 32, 16 y 8 aproximaciones.",
  "variante": "Cálculo independiente"
});
export default course;
