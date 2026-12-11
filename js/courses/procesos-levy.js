import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "procesos-levy",
  "title": "Procesos de Lévy: ruido continuo y saltos",
  "subject": "math",
  "cover": "randomwalks",
  "tagline": "De las llegadas aleatorias a la ley de los incrementos, el exponente característico y la medida de saltos.",
  "description": "Vas a comparar dos caminos que parten de cero: uno cambia continuamente y otro a saltos. ¿Qué observaciones comparten y qué medición permitiría distinguirlos?",
  "lessons": [
    {
      "id": "ley",
      "title": "Una regla para cada intervalo",
      "idea": "Un proceso de Lévy parte de cero, tiene incrementos independientes en intervalos disjuntos, distribuciones de incrementos que solo dependen de la duración y continuidad en probabilidad. Esta última exige que cambios mayores que cualquier umbral fijo sean cada vez menos probables en un intervalo que se acorta.",
      "pregunta": "En un contador con llegadas de Poisson a tasa constante, ¿importa para el número de llegadas que un intervalo de dos minutos empiece a las tres o a las cinco?",
      "opciones": [
        "No, si la tasa se mantiene y ambos intervalos tienen igual duración.",
        "Sí, porque el contador total ya lleva más tiempo funcionando."
      ],
      "diagnostico": "El incremento del contador es el número nuevo de llegadas; el valor total sí depende del tiempo transcurrido.",
      "pasos": [
        "Si la tasa es 2 por minuto, cualquier intervalo de duración 3 minutos tiene un incremento de media 6. Dos intervalos que no se solapan dan recuentos independientes.",
        "La probabilidad de al menos un salto en h minutos es 1−exp(−2h). Tiende a cero al reducir h, aunque las trayectorias individuales sí presentan saltos."
      ],
      "practica": "¿Xₜ=t² tiene incrementos estacionarios para t≥0?",
      "respuesta": "No.",
      "solucion": "Xₜ₊ₕ−Xₜ=2th+h² depende del instante inicial t.",
      "reto": "Una señal es Xₜ=tZ, donde Z vale +1 o −1 al azar una sola vez al inicio. ¿Qué propiedad falla aunque cada incremento de longitud 1 tenga la misma distribución?",
      "modelo": "Los incrementos de intervalos sucesivos de longitud 1 son todos el mismo Z. Conocer el primero fija el segundo, así que falla la independencia.",
      "widget": {kind:'figure',w:360,h:160,label:'Un contador parte de cero y sube una unidad en cada una de tres llegadas separadas.',draw:({s})=>[
 s('path',{d:'M30 130H335 M40 140V18',stroke:'var(--ink)',fill:'none'}),
 s('path',{d:'M40 130H105V100H223V70H259V40H326',stroke:'var(--teal)','stroke-width':4,fill:'none'}),
 s('text',{x:255,y:151,fill:'var(--ink)',text:'tiempo'}),s('text',{x:50,y:28,fill:'var(--ink)',text:'recuento'})]}
    },
    {
      "id": "compuesto",
      "actividades": [
        {
          "type": "numeric",
          "title": "Saltos de tamaño fijo, número aleatorio",
          "prompt": "Un contador registra saltos de +3 con tasa 2 por minuto. Se observa durante 5 minutos y empieza en cero. ¿Cuál es la varianza de su valor final?",
          "answer": 90,
          "wrong": [
            {
              "v": 30,
              "why": "30 es el valor esperado. La varianza de 3N es nueve veces la de N."
            },
            {
              "v": 0,
              "why": "El tamaño de cada salto es fijo, pero cuántos saltos ocurren sigue siendo aleatorio."
            }
          ],
          "hint": "El número de saltos es Poisson. Su media y su varianza coinciden.",
          "explain": "La cuenta N tiene varianza 2·5 = 10. El valor observado es 3N, cuya varianza es 3²·10 = 90."
        }
      ],
      "title": "Cuando una llegada trae una cantidad aleatoria",
      "idea": "En un proceso de Poisson compuesto, Xₜ es la suma de Nₜ saltos independientes J. Nₜ tiene distribución de Poisson de media λt y es independiente de los tamaños. λ es la tasa de llegadas.",
      "pregunta": "Si en una hora entran tres paquetes, ¿su masa total queda fijada por el número tres?",
      "opciones": [
        "Solo si también se conocen las masas o hay una regla que las determine.",
        "Sí, el número de llegadas siempre fija el tamaño total."
      ],
      "diagnostico": "El contador y la carga que trae cada llegada son datos diferentes.",
      "pasos": [
        "Si cada salto vale 1 o 3 con igual probabilidad, E[J]=2 y E[J²]=5. Con λ=4 por hora, en t=2 horas la suma tiene media λtE[J]=16.",
        "La varianza es λtE[J²]=40. Incluye la fluctuación del número de saltos; usar solo la varianza de J perdería esa aportación."
      ],
      calculo: {"answer": 90},
      "practica": "Con λ=2 por minuto y saltos siempre de tamaño 3, ¿cuál es la varianza en 5 minutos?",
      "respuesta": "90.",
      "solucion": "La suma es 3N y N tiene varianza 10. Escalar por 3 multiplica la varianza por 9.",
      "reto": "Un sensor da saltos +2 o −2 con igual probabilidad a tasa 3 por segundo. En cuatro segundos, ¿qué media y qué varianza predices para el desplazamiento total?",
      "modelo": "E[J]=0 y E[J²]=4. Con λt=12 salen media cero y varianza 48. Una media nula no implica ausencia de movimiento."
    },
    {
      "id": "exponente",
      "title": "Cómo se componen las leyes de intervalos",
      "idea": "La función característica φₜ(u)=E[exp(iuXₜ)] describe la ley de Xₜ. Para un proceso de Lévy cumple φₛ₊ₜ=φₛφₜ. Podemos escribir φₜ=exp(tψ), con ψ el exponente característico y ψ(0)=0.",
      "pregunta": "Si X e Y son independientes, ¿qué ocurre con el promedio de exp(iu(X+Y))?",
      "opciones": [
        "Es el producto de los promedios asociados a X e Y.",
        "Siempre es la suma de los dos promedios."
      ],
      "diagnostico": "La exponencial convierte sumas en productos; la independencia permite factorizar la esperanza.",
      "pasos": [
        "Para un proceso de Poisson compuesto, ψ(u)=λ(E[exp(iuJ)]−1). Si J vale +1 o −1 equiprobablemente, la media exponencial es cos u.",
        "Con λ=2 resulta ψ(π)=2(−1−1)=−4. Tras medio segundo, φ₀,₅(π)=exp(−2). La convención aquí usa signo positivo ante tψ."
      ],
      calculo: {"answer": 0.512},
      "practica": "Si φ₁(u)=0,8 en una frecuencia y el proceso tiene incrementos estacionarios e independientes, ¿cuánto vale φ₃(u)?",
      "respuesta": "0,512.",
      "solucion": "Tres intervalos unitarios multiplican sus factores: 0,8³=0,512.",
      "reto": "Dos series de mediciones arrojan exactamente φ₁(π)=1/2 y φ₂(π)=1/2. ¿Son compatibles con la misma ley de Lévy partiendo de cero?",
      "modelo": "No. El valor teórico a dos unidades tendría que ser (1/2)²=1/4. Si fueran estimaciones muestrales habría que examinar su incertidumbre."
    },
    {
      "id": "medida",
      "actividades": [
        {
          "type": "multi",
          "title": "Leer un mapa de saltos",
          "prompt": "Una medida de Lévy asigna toda su masa a dos tamaños: masa 4 en −1 y masa 1 en +2. ¿Qué afirmaciones son correctas?",
          "choices": [
            {
              "t": "En dos segundos se esperan ocho saltos negativos.",
              "ok": true
            },
            {
              "t": "Se esperan cinco saltos por segundo en total.",
              "ok": true
            },
            {
              "t": "Todos los segundos hay exactamente un salto positivo.",
              "why": "Una intensidad es una media por unidad de tiempo. El número realizado fluctúa."
            },
            {
              "t": "Los saltos negativos tienen tamaño −4.",
              "why": "El tamaño es la posición −1. La masa 4 indica la intensidad de esas llegadas."
            }
          ],
          "explain": "La intensidad de cada tamaño se lee en su masa. Las tasas de categorías disjuntas se suman, y multiplicar la tasa por el tiempo da la cuenta esperada."
        }
      ],
      "title": "Cuántos saltos de cada tamaño",
      "idea": "La medida de Lévy ν describe la intensidad por unidad de tiempo de los saltos según su tamaño. Carece de masa en cero y cumple ∫min(1,x²)ν(dx)<∞. Sobre un conjunto separado de cero, tν(A) es el número esperado de saltos en A durante t.",
      "pregunta": "¿Puede un proceso realizar infinitos saltos pequeños en un intervalo finito y aun así tener una ley bien definida?",
      "opciones": [
        "Sí, si la intensidad de los pequeños saltos cumple la condición adecuada.",
        "No, cualquier intensidad infinita impide definir el proceso."
      ],
      "diagnostico": "La condición pesa los saltos muy pequeños por el cuadrado de su tamaño.",
      "pasos": [
        "Para saltos +1 y −1 a tasa total 6, equiprobables, ν asigna 3 a cada punto. En 2 unidades de tiempo se esperan 6 positivos.",
        "Como ejemplo de actividad infinita toma densidad ν(dx)=dx/x sobre (0,1). La integral de 1/x diverge pero la de x²/x vale 1/2. Es una medida de Lévy válida."
      ],
      calculo: {"answer": 2},
      "practica": "Si la tasa de saltos mayores que 5 es 0,2 por hora, ¿cuántos se esperan en diez horas?",
      "respuesta": "2.",
      "solucion": "Multiplica esa intensidad por el tiempo. El valor es una esperanza, no un recuento garantizado.",
      "reto": "Un modelo propone ν(dx)=dx/x³ en (0,1) y cero fuera. ¿Es admisible como medida de Lévy?",
      "modelo": "No. La integral ponderada de pequeños saltos es ∫₀¹dx/x, que diverge."
    },
    {
      "id": "componentes",
      "title": "Separar deriva, difusión y saltos",
      "idea": "La fórmula de Lévy-Khintchine separa deriva, parte gaussiana y contribución de saltos en el exponente. Para saltos compuestos y componentes independientes puede escribirse ψ(u)=ibu−σ²u²/2+λ(E exp(iuJ)−1), con b deriva por unidad de tiempo.",
      "pregunta": "Una gráfica muestreada a intervalos parece suave. ¿Demuestra que el proceso no tiene saltos?",
      "opciones": [
        "No; podrían quedar entre mediciones o ser más pequeños que la resolución.",
        "Sí; la continuidad se demuestra uniendo las muestras."
      ],
      "diagnostico": "La línea que une dos medidas es una interpolación y no describe necesariamente lo ocurrido entre ellas.",
      "pasos": [
        "En Xₜ=bt+σBₜ+∑J, la media es bt+λtE[J] y la varianza es σ²t+λtE[J²] si existen esos momentos. B denota browniano estándar.",
        "Con b=1, σ=2, λ=3 y saltos ±1 equiprobables, en t=2 salen media 2 y varianza (4+3)·2=14."
      ],
      "practica": "Un browniano estándar y un proceso de Poisson compuesto con saltos ±1 equiprobables y tasa 1 tienen igual varianza para cada t. ¿Son la misma ley?",
      "respuesta": "No.",
      "solucion": "El proceso de saltos tiene probabilidad positiva de no moverse en un intervalo. El browniano tiene incremento normal continuo sin masa puntual.",
      "reto": "Un equipo solo conoce media 0 y varianza 4t en todos los tiempos. Da dos procesos de Lévy distintos compatibles y una medición que los distinga.",
      "modelo": "Sirven 2Bₜ y el Poisson compuesto de tasa 4 con saltos ±1 equiprobables. La distribución del incremento distingue una ley normal de otra concentrada en enteros."
    }
  ]
});
