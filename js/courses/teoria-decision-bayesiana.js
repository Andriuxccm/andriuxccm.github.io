import {cursoRama} from '../topics/curso-rama.js';

const course=cursoRama({
  "id": "teoria-decision-bayesiana",
  "title": "Teoría de decisión bayesiana",
  "cover": "probability",
  "tagline": "Elegir bien cuando equivocarse cuesta cantidades distintas.",
  "description": "Usa un pedido de entradas para pasar de probabilidades a decisiones. Contrasta umbrales, reglas de estimación, información adicional y sensibilidad a los supuestos.",
  "subject": "math",
  "lessons": [
    {
      "id": "perdidas",
      "title": "Una probabilidad no fija una decisión",
      "idea": "Un estado es una situación posible, una acción es lo que puedes hacer y L(a,θ) es la pérdida al tomar la acción a si el estado real es θ. La pérdida esperada pondera esos costes por su probabilidad.",
      "pregunta": "Una avería tiene probabilidad 0,1. ¿Basta ese número para decidir si paras una máquina?",
      "opciones": [
        "No, hace falta saber qué cuesta cada decisión.",
        "Sí, siempre se ignora lo menos probable."
      ],
      "diagnostico": "Un error infrecuente puede ser muy costoso.",
      "pasos": [
        "Si parar cuesta siempre 3 y seguir cuesta 0 sin avería y 50 con avería, parar cuesta en promedio 3. Seguir cuesta 0,1·50=5.",
        "Se elige parar. Si la pérdida por avería fuera solo 10, seguir tendría pérdida media 1 y la acción cambiaría con la misma probabilidad."
      ],
      "practica": "Con probabilidad 0,2 de avería, coste de parar 6 y pérdida al seguir con avería 20, ¿qué acción prefieres?",
      "respuesta": "Seguir.",
      "solucion": "La pérdida media de seguir es 4 frente a 6. El resultado depende de los costes supuestos.",
      "reto": "Una encargada toma siempre la decisión correspondiente al estado más probable. ¿En qué supuesto básico sobre las pérdidas binarias se justifica esa regla?",
      "modelo": "Si los aciertos cuestan cero y ambos errores tienen el mismo coste positivo, minimizar pérdida equivale a maximizar la probabilidad de acertar. Con pérdidas asimétricas el umbral puede cambiar.",
      "widget": {kind:'figure',w:450,h:165,label:"Pérdidas de parar o seguir en los dos estados de la máquina.",draw:({s})=>[[0, 1, "Estado"], [1, 1, "Parar"], [2, 1, "Seguir"], [0, 0, "Avería"], [1, 0, "3"], [2, 0, "50"]].flatMap(([col,row,text])=>[s('rect',{x:18+col*140,y:18+(1-row)*70,width:126,height:52,rx:9,fill:row?'var(--teal-soft)':'var(--blue-soft)',stroke:row?'var(--teal)':'var(--blue)','stroke-width':2}),s('text',{x:81+col*140,y:51+(1-row)*70,'text-anchor':'middle',fill:'var(--ink)','font-size':18,text})])}
    },
    {
      "id": "posterior",
      "title": "Actualizar con una señal",
      "idea": "La probabilidad previa describe el estado antes de observar. La verosimilitud es la probabilidad de los datos bajo un estado. Bayes multiplica previa por verosimilitud y divide entre la probabilidad total de los datos.",
      "pregunta": "Una alarma detecta casi todas las averías. Si una avería es muy rara, ¿todo aviso implica casi con certeza una avería?",
      "opciones": [
        "No, importan las falsas alarmas y la frecuencia previa.",
        "Sí, basta con conocer la sensibilidad."
      ],
      "diagnostico": "La sensibilidad condiciona el aviso a la avería. La pregunta invierte ese condicionamiento.",
      "pasos": [
        "En 1000 piezas hay en promedio 10 defectuosas. Una señal detecta el 90 % de ellas y marca el 10 % de las sanas. Se esperan 9 avisos verdaderos y 99 falsos.",
        "Entre los avisos la fracción defectuosa esperada es 9/(9+99)=1/12. Esta probabilidad posterior entra en la comparación de pérdidas."
      ],
      "practica": "Si retirar una pieza cuesta 1 y dejar pasar una defectuosa cuesta 24, ¿qué elegirías ante ese aviso con ese modelo?",
      "respuesta": "Retirar.",
      "solucion": "El coste de dejarla pasar tiene esperanza 24/12=2, mayor que 1.",
      "reto": "Dos fábricas tienen el mismo sensor con iguales probabilidades de detección y falsa alarma. ¿Tendrán necesariamente idéntica probabilidad de defecto tras un aviso?",
      "modelo": "No. Las tasas previas de defecto pueden diferir. El mismo cociente de verosimilitudes multiplica razones previas distintas."
    },
    {
      "id": "umbral",
      "actividades": [
        {
          "type": "numeric",
          "title": "Fija el punto de indiferencia",
          "prompt": "Una falsa alarma cuesta 3 unidades y omitir un defecto cuesta 9. Los aciertos cuestan cero. ¿Para qué probabilidad posterior de defecto cuestan lo mismo las dos decisiones?",
          "answer": 0.25,
          "wrong": [
            {
              "v": 0.75,
              "why": "Se intercambiaron los costes. Omitir el defecto es el error caro, por eso la alarma se justifica ya con probabilidad menor que la mitad."
            },
            {
              "v": 0.3333333333,
              "why": "3/9 es una razón de costes. La probabilidad de indiferencia se obtiene igualando los dos riesgos completos."
            }
          ],
          "hint": "La falsa alarma cuesta 3 cuando no hay defecto. La omisión cuesta 9 cuando sí lo hay.",
          "explain": "Si p es la probabilidad de defecto, los riesgos son 3(1−p) y 9p. Igualarlos da 3 = 12p, de donde p = 1/4."
        }
      ],
      "title": "Dónde cambia la acción",
      "idea": "Sea p la probabilidad posterior de defecto. Si los aciertos cuestan cero, declarar defecto tiene pérdida F(1−p) por falsas alarmas y declarar sano tiene pérdida Mp por defectos omitidos. F y M son los costes respectivos.",
      "pregunta": "Si una falsa alarma cuesta mucho más que pasar por alto una avería, ¿necesitas en general más evidencia para declarar avería?",
      "opciones": [
        "Sí, al mantener lo demás fijo.",
        "No, declarar avería se vuelve más atractivo."
      ],
      "diagnostico": "Aumentar el coste de declarar erróneamente favorece ser más exigente.",
      "pasos": [
        "Se declara defecto cuando F(1−p)<Mp. Reagrupa F<(F+M)p para obtener el umbral p>F/(F+M).",
        "Con F=2 y M=8 el umbral es 0,2. Para p=0,3 los costes son 1,4 y 2,4. En la igualdad ambas acciones empatan."
      ],
      calculo: {"answer": 0.5, "display": "1/2", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "Si F=M>0, ¿qué umbral sale?",
      "respuesta": "1/2.",
      "solucion": "Los costes de los dos errores pesan igual.",
      "reto": "Una política declara defecto por encima de probabilidad 0,8, con aciertos gratuitos y costes constantes. ¿Puedes reconstruir exactamente los dos costes de error?",
      "modelo": "Solo su razón: F/(F+M)=0,8 exige F=4M. Multiplicar ambos por cualquier constante positiva conserva el umbral."
    },
    {
      "id": "estimar",
      "actividades": [
        {
          "type": "multi",
          "title": "Una misma tabla, dos predicciones",
          "prompt": "El parámetro vale 0 con probabilidad 0,6 y 10 con probabilidad 0,4. Puedes declarar cualquier número real. ¿Qué afirmaciones son correctas?",
          "choices": [
            {
              "t": "Con pérdida cuadrática, la mejor declaración es 4.",
              "ok": true
            },
            {
              "t": "Con pérdida absoluta, la mejor declaración es 0.",
              "ok": true
            },
            {
              "t": "Con pérdida por desacierto exacto, 4 es mejor que 0.",
              "why": "El parámetro nunca toma el valor 4. Declarar 0 acierta con probabilidad 0,6."
            },
            {
              "t": "Con pérdida absoluta, cualquier punto entre 0 y 10 es óptimo.",
              "why": "Esto ocurriría con probabilidades iguales. Entre 0 y 10 el riesgo es 0,6a + 0,4(10−a) = 4+0,2a."
            }
          ],
          "explain": "La media es 0,6·0+0,4·10 = 4. La mediana es 0 porque más de la mitad de la masa está en ese punto. Las funciones de pérdida determinan qué característica conviene estimar."
        }
      ],
      "title": "Media, mediana o moda",
      "idea": "Si eliges un número a y pagas (a−θ)², minimizar la pérdida posterior media lleva a la media posterior. Con pérdida absoluta se obtiene una mediana. En una distribución discreta, con pérdida uno por cualquier desacierto exacto se elige una moda.",
      "pregunta": "Una cantidad desconocida vale 0 con probabilidad 0,8 y 10 con probabilidad 0,2. ¿Su media coincide con el valor más probable?",
      "opciones": [
        "No: la media vale 2 y la moda es 0.",
        "Sí, ambas valen 0."
      ],
      "diagnostico": "La media pondera la magnitud de cada valor y la moda solo su probabilidad.",
      "pasos": [
        "En el ejemplo, la acción 2 tiene pérdida cuadrática 0,8·4+0,2·64=16. La acción 0 tiene pérdida 0,2·100=20.",
        "Con pérdida absoluta, la acción 2 cuesta 0,8·2+0,2·8=3,2 y la acción 0 cuesta 2. La mejor elección cambia al cambiar el criterio."
      ],
      "practica": "Si θ vale 1 o 5 con igual probabilidad, ¿hay una sola acción óptima para pérdida absoluta?",
      "respuesta": "No. Cualquier a entre 1 y 5 minimiza.",
      "solucion": "Las dos distancias suman 4 en ese intervalo y la pérdida esperada vale 2.",
      "reto": "Un informe promete que publicar la media de una distribución discreta siempre maximiza la probabilidad de acertar exactamente. ¿Qué contraejemplo basta?",
      "modelo": "Con masas 0,8 en 0 y 0,2 en 10, la media es 2, que tiene probabilidad cero. Anunciar 0 acierta con probabilidad 0,8."
    },
    {
      "id": "informacion",
      "title": "Cuánto vale medir antes de decidir",
      "idea": "El valor esperado de la información es la pérdida óptima sin señal menos la pérdida óptima esperada al poder reaccionar a la señal. Para comprarla compara esa reducción con su precio.",
      "pregunta": "Si una nueva medición es gratuita y puedes ignorarla, ¿puede aumentar la mínima pérdida esperada antes de verla?",
      "opciones": [
        "No, bajo el mismo modelo.",
        "Sí, toda señal añade ruido y obliga a cambiar de acción."
      ],
      "diagnostico": "La regla antigua sigue disponible: basta con ignorar la señal.",
      "pasos": [
        "Dos estados equiprobables. Adivinar correctamente cuesta 0 y equivocarse cuesta 10. Sin señal, cualquier elección tiene pérdida media 5.",
        "Una señal simétrica acierta con probabilidad 0,8 en cada estado. Con esas previas, seguir la señal cuesta en promedio 2. La mejora vale 3 antes de pagar por medir."
      ],
      "practica": "Si esa medición cuesta 4, ¿conviene comprarla?",
      "respuesta": "No.",
      "solucion": "Costaría 4+2=6 frente a 5 sin medir.",
      "reto": "En un problema binario con aciertos gratuitos, la mejor acción actual tiene pérdida esperada 7. Un vendedor pide 9 por información perfecta del estado. ¿Necesitas más datos para rechazar la oferta si solo importa la pérdida monetaria esperada?",
      "modelo": "No. Aun eliminando toda la pérdida de decisión ahorrarías como máximo 7. Pagar 9 deja el coste total por encima del óptimo actual."
    }
  ]
});
course.examen.push({
  "leccion": "informacion",
  "pregunta": "La pérdida esperada mínima sin medir es 18. Con una señal gratuita, el promedio de los costes óptimos posteriores es 11. ¿Cuál es el precio máximo de esa medición para no empeorar el coste total?",
  "respuesta": 7,
  "solucion": "El ahorro esperado es 18−11=7. A ese precio hay indiferencia.",
  "variante": "Cálculo independiente"
});
export default course;
