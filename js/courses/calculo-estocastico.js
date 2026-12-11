import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "calculo-estocastico",
  "title": "Cálculo estocástico: del ruido a las ecuaciones de Itô",
  "subject": "math",
  "cover": "randomwalks",
  "tagline": "Cómo sumar pequeños cambios aleatorios sin conocer de antemano el siguiente paso.",
  "description": "Empieza con un paseo de pasos independientes. Investiga cómo cambian las reglas de integración cuando la trayectoria tiene variación cuadrática, y resuelve una ecuación con ruido multiplicativo.",
  "lessons": [
    {
      "id": "incrementos",
      "title": "Construir un reloj para el ruido",
      "idea": "Un movimiento browniano estándar B parte de cero, tiene trayectorias continuas e incrementos independientes. En un intervalo de duración h, el incremento sigue una normal de media cero y varianza h. La varianza mide la media del cuadrado de la desviación respecto de la media.",
      "pregunta": "Si sumas n pasos independientes de media cero, ¿debes dividir el tamaño de cada paso por n o por √n para que la varianza final sea constante?",
      "opciones": [
        "Por √n.",
        "Por n."
      ],
      "diagnostico": "Al multiplicar el paso por un factor, la varianza se multiplica por el cuadrado de ese factor.",
      "pasos": [
        "Para imitar un segundo con 4 pasos equiprobables de signo ±, toma tamaño 1/2. Cada paso tiene varianza 1/4 y los cuatro suman varianza 1.",
        "Con 100 pasos, el tamaño adecuado es 1/10. La distribución del paseo discreto aún no es exactamente normal. Lo que coincide en este cálculo es su varianza final."
      ],
      calculo: {"answer": 0.5, "display": "1/2", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "En un intervalo total de 3 segundos repartido en 12 pasos, ¿qué tamaño necesita cada salto simétrico?",
      "respuesta": "1/2.",
      "solucion": "La duración del paso es 3/12=1/4. Su tamaño es √(1/4).",
      "reto": "Un simulador suma 400 incrementos independientes e iguales en distribución, cada uno toma ±0,1. ¿Con qué duración browniana concuerda la varianza del desplazamiento total?",
      "modelo": "Cada varianza es 0,01 y el total es 4. La duración equivalente para un browniano estándar es 4. Esto no establece igualdad exacta de distribuciones.",
      "widget": {kind:'figure',w:360,h:160,label:'Ejemplo de cuatro pasos, cada uno de tamaño medio: sube, sube, baja y baja.',draw:({s})=>[
 s('path',{d:'M28 115H333 M38 145V18',stroke:'var(--ink)',fill:'none'}),
 s('path',{d:'M40 115L108 80L176 45L244 80L312 115',fill:'none',stroke:'var(--blue)','stroke-width':4}),
 ...[[40,115],[108,80],[176,45],[244,80],[312,115]].map(([cx,cy])=>s('circle',{cx,cy,r:5,fill:'var(--teal)'})),
 s('text',{x:155,y:151,fill:'var(--ink)',text:'cuatro pasos'})]}
    },
    {
      "id": "cuadratica",
      "title": "Sumar cuadrados antes de pasar al límite",
      "idea": "La variación cuadrática se obtiene sumando incrementos al cuadrado y afinando una partición. En un browniano estándar sobre [0,T], para particiones deterministas de malla que tiende a cero, esas sumas convergen en probabilidad a T.",
      "pregunta": "Si todos los incrementos de un paseo valen ±1/√n, ¿qué suma dan sus cuadrados tras n pasos?",
      "opciones": [
        "1.",
        "0 porque se compensan los signos."
      ],
      "diagnostico": "Los cuadrados pierden el signo.",
      "pasos": [
        "En la recta suave x(t)=t sobre [0,1], cada uno de n incrementos iguales mide 1/n. La suma de sus cuadrados vale 1/n y tiende a cero.",
        "En el paseo reescalado la suma da 1 para cada n. Para el browniano real los cuadrados individuales son aleatorios: la convergencia describe el total, no exige igualdad exacta en cada partición."
      ],
      calculo: {"answer": 18},
      "practica": "¿Qué variación cuadrática tiene 3B sobre [0,2]?",
      "respuesta": "18.",
      "solucion": "El factor 3 se eleva al cuadrado y la variación de B en 2 unidades de tiempo es 2.",
      "reto": "Dos registros observados durante 5 s tienen el mismo desplazamiento final. Uno sigue x(t)=2t y el otro modela 2B partiendo de cero. ¿Qué valor de variación cuadrática distingue las hipótesis en el límite?",
      "modelo": "La recta tiene variación cuadrática cero. Para 2B el valor es 4·5=20. El desplazamiento final por sí solo no contiene esa información."
    },
    {
      "id": "previsible",
      "actividades": [
        {
          "type": "numeric",
          "title": "El resultado de una estrategia",
          "prompt": "Al inicio de dos tramos, en orden, mantienes 2 unidades y después −3 unidades. Los incrementos observados son −0,5 y +0,25. ¿Cuál es la ganancia total?",
          "answer": -1.75,
          "wrong": [
            {
              "v": 0.25,
              "why": "Revisa el signo del primer producto. Una posición positiva pierde cuando baja el proceso."
            },
            {
              "v": -0.25,
              "why": "La segunda posición es negativa y el segundo incremento es positivo. Ambos tramos producen pérdidas."
            }
          ],
          "hint": "Multiplica cada posición por el incremento de su propio tramo antes de sumar.",
          "explain": "En el primer tramo ganas 2·(−0,5) = −1. En el segundo, (−3)·0,25 = −0,75. La suma es −1,75. Una ganancia realizada puede ser negativa aunque su esperanza sea cero."
        }
      ],
      "title": "Decidir antes del siguiente salto",
      "idea": "Para pesos constantes por tramos, la integral de Itô suma Hₖ(Bₖ₊₁−Bₖ). Hₖ representa la exposición elegida al comenzar el tramo. Con pesos adaptados de segundo momento adecuado, la integral tiene media cero.",
      "pregunta": "Para una suma de Itô, ¿puedes elegir el peso del próximo incremento mirando primero si ha sido positivo?",
      "opciones": [
        "No, el peso debe depender solo de la información disponible al comienzo del tramo.",
        "Sí, porque se usa el mismo conjunto de incrementos."
      ],
      "diagnostico": "Escoger tras ver el signo cambia la dependencia entre peso e incremento.",
      "pasos": [
        "En dos tramos de duración 1 elige pesos fijos 2 y −1. Si observas incrementos 0,3 y −0,4, la suma realizada vale 2·0,3+(−1)(−0,4)=1.",
        "La isometría de Itô da E[(∫H dB)²]=E[∫H²dt]. En el ejemplo el valor es 4+1=5, distinto del cuadrado de una única realización."
      ],
      calculo: {"answer": 19},
      "practica": "El peso vale 3 durante dos segundos y 1 durante un segundo. ¿Cuál es la varianza de la integral?",
      "respuesta": "19.",
      "solucion": "Es 9·2+1·1. Los incrementos de intervalos separados son independientes.",
      "reto": "Una persona toma como peso el signo del siguiente incremento, otra usa el signo del anterior. ¿Cuál puede ajustarse a una estrategia de Itô con observación ordinaria y por qué?",
      "modelo": "La segunda conoce el peso al empezar el tramo. La primera necesita información futura y transforma cada término en un valor absoluto; no satisface esa condición."
    },
    {
      "id": "formula",
      "actividades": [
        {
          "type": "mcq",
          "title": "El término que persiste",
          "prompt": "B es un browniano estándar. En un instante B vale −2 y estudias f(B) = B³. ¿Qué coeficientes tiene su diferencial en ese instante?",
          "choices": [
            {
              "t": "12 delante de dB y −6 delante de dt.",
              "ok": true
            },
            {
              "t": "12 delante de dB y 0 delante de dt.",
              "why": "Has conservado la primera derivada, pero el ruido browniano aporta también la mitad de la segunda."
            },
            {
              "t": "−6 delante de dB y 12 delante de dt.",
              "why": "El factor del ruido es la pendiente de la función en −2. La curvatura contribuye al término temporal."
            }
          ],
          "explain": "f′(x) = 3x² y f″(x) = 6x. Evaluando la primera en −2 sale 12. La mitad de la segunda en −2 es −6."
        }
      ],
      "title": "De dónde sale el término de Itô",
      "idea": "Para f dos veces continuamente derivable, la fórmula de Itô para B estándar es df(B)=f′(B)dB+½f″(B)dt. El término nuevo recoge la variación cuadrática.",
      "pregunta": "¿Basta la regla ordinaria d(B²)=2B dB si la integral se interpreta en el sentido de Itô?",
      "opciones": [
        "No, falta un término dt.",
        "Sí, el cuadrado se deriva siempre igual."
      ],
      "diagnostico": "En una suma de incrementos aparece también el cuadrado del cambio y su suma no desaparece.",
      "pasos": [
        "En un paso, (B+ΔB)²−B²=2BΔB+(ΔB)². Suma a lo largo del intervalo. El último término converge a su duración.",
        "Partiendo de B₀=0, resulta Bₜ²=2∫₀ᵗBₛdBₛ+t. Así la integral se recupera del valor final y del tiempo."
      ],
      calculo: {"answer": 2.5},
      "practica": "A tiempo 4 se observa B₄=−3. ¿Qué valor toma ∫₀⁴BₛdBₛ?",
      "respuesta": "2,5.",
      "solucion": "La identidad da (9−4)/2=2,5.",
      "reto": "Un programa afirma que Bₜ² es una martingala para B estándar con B₀=0. ¿Qué dice su esperanza y qué corrección natural se obtiene?",
      "modelo": "E[Bₜ²]=t, que cambia con el tiempo. Bₜ²−t es una martingala porque equivale a la integral 2∫B dB."
    },
    {
      "id": "multiplicativo",
      "title": "Resolver un crecimiento con ruido",
      "idea": "En dX=μXdt+σXdB, μ determina la deriva relativa y σ la escala del ruido relativo. Para X₀>0, la solución es positiva. Trabajar con log X convierte la multiplicación en suma.",
      "pregunta": "Si la amplitud del ruido es proporcional a X, ¿se duplica también esa amplitud al duplicar X?",
      "opciones": [
        "Sí.",
        "No, el símbolo dB ya fija por completo la amplitud."
      ],
      "diagnostico": "El coeficiente que multiplica dB convierte una misma fluctuación en incrementos de distinto tamaño.",
      "pasos": [
        "Para f(x)=log x, f′=1/x y f″=−1/x². El término de Itô contiene σ²X², de modo que d(log X)=(μ−σ²/2)dt+σdB.",
        "Integra y exponencia: Xₜ=X₀ exp[(μ−σ²/2)t+σBₜ]. Si σ=0 se recupera el crecimiento exponencial determinista."
      ],
      calculo: {"answer": 2},
      "practica": "Con X₀=2, μ=1/2, σ=1 y B₂=0, ¿cuál es X₂?",
      "respuesta": "2.",
      "solucion": "La deriva logarítmica es 1/2−1/2=0 y también el valor observado del término aleatorio es cero.",
      "reto": "Dos modelos tienen X₀=1, μ=0 y σ=2. Uno propone exp(2Bₜ); el otro exp(2Bₜ−2t). ¿Cuál satisface dX=2X dB?",
      "modelo": "El segundo. Al aplicar Itô al primero aparece una deriva positiva 2Xdt; el factor exp(−2t) la cancela."
    }
  ]
});
