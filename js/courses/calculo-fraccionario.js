import {cursoRama} from '../topics/curso-rama.js';

const course=cursoRama({
  "id": "calculo-fraccionario",
  "title": "Integrales y derivadas de orden fraccionario",
  "cover": "integrals",
  "tagline": "Cómo modelar un efecto que depende de todo el pasado.",
  "description": "Construye una integral de orden medio, aprende qué significa componer órdenes y distingue dos definiciones de derivada fraccionaria mediante datos iniciales.",
  "subject": "math",
  "lessons": [
    {
      "id": "memoria",
      "title": "Un promedio con memoria",
      "idea": "Para α>0, la integral izquierda de Riemann y Liouville desde cero es Iᵅf(t)=∫₀ᵗ(t−s)^(α−1)f(s)ds/Γ(α). s recorre el pasado; t es el instante de evaluación; Γ es la función gamma. Para α=1 recuperas la integral ordinaria.",
      "pregunta": "En una cantidad acumulada con pesos mayores para tiempos recientes, ¿cuentan igual dos impulsos de la misma área situados en momentos distintos?",
      "opciones": [
        "No.",
        "Sí, las áreas son iguales."
      ],
      "diagnostico": "La ponderación multiplica las áreas por factores que dependen del tiempo transcurrido.",
      "pasos": [
        "Con α=1/2, el peso sin normalizar es 1/√(t−s). A distancia temporal 1 pesa 1; a distancia 4 pesa 1/2.",
        "El peso crece cerca de t, pero su integral sobre el último intervalo de longitud h es 2√h. La singularidad es integrable para señales acotadas."
      ],
      "practica": "Con α=1/2, ¿un dato de hace nueve segundos recibe más o menos peso que uno de hace un segundo?",
      "respuesta": "Un tercio del peso.",
      "solucion": "Compara 1/√9 con 1/√1.",
      "reto": "Dos señales acotadas coinciden durante el último segundo pero una valió 1 y la otra 0 durante todo el intervalo anterior de observación. ¿Tienen necesariamente igual I¹ᐟ² al final?",
      "modelo": "No. La parte anterior sigue aportando una integral positiva de la diferencia. Coincidir recientemente no borra el historial desde el origen elegido.",
      "widget": {kind:'figure',w:450,h:165,label:"Peso relativo de una observación pasada en la integral de orden medio.",draw:({s})=>[[0, 0, "hace 1 s"], [1, 0, "hace 4 s"], [2, 0, "hace 9 s"], [0, 1, "1"], [1, 1, "1/2"], [2, 1, "1/3"]].flatMap(([col,row,text])=>[s('rect',{x:18+col*140,y:18+(1-row)*70,width:126,height:52,rx:9,fill:row?'var(--teal-soft)':'var(--blue-soft)',stroke:row?'var(--teal)':'var(--blue)','stroke-width':2}),s('text',{x:81+col*140,y:51+(1-row)*70,'text-anchor':'middle',fill:'var(--ink)','font-size':18,text})])}
    },
    {
      "id": "potencias",
      "title": "Calcular una media integral",
      "idea": "Para β>−1 se cumple Iᵅ(tᵝ)=Γ(β+1)t^(β+α)/Γ(β+α+1). La gamma generaliza los factoriales con Γ(x+1)=xΓ(x), Γ(1)=1 y Γ(1/2)=√π.",
      "pregunta": "¿Debe I¹ᐟ² de la función constante 1 ser otra constante igual a 1?",
      "opciones": [
        "No, crece con t.",
        "Sí, derivar o integrar una constante da la misma constante."
      ],
      "diagnostico": "El intervalo integrado se amplía con t.",
      "pasos": [
        "Con β=0 y α=1/2, el factor es 1/Γ(3/2)=2/√π y la potencia es √t.",
        "Para una constante c, multiplica por c gracias a la linealidad. El resultado depende de la unidad elegida para el tiempo."
      ],
      "practica": "¿Qué da I¹ᐟ²(3) en t=4?",
      "respuesta": "12/√π.",
      "solucion": "Sustituye c=3 y √4=2 en 2c√t/√π.",
      "reto": "Una señal es f(t)=√t para t≥0. ¿Qué función resulta de integrarla con orden medio desde cero?",
      "modelo": "Con β=1/2 y α=1/2 queda Γ(3/2)t/Γ(2)=√π t/2. Al llegar a t=0 se anula."
    },
    {
      "id": "componer",
      "actividades": [
        {
          "type": "numeric",
          "title": "Dos memorias y una rampa",
          "prompt": "Desde el mismo origen t = 0 se aplican sucesivamente I de orden 1/4 e I de orden 3/4 a f(t) = 3t. ¿Qué valor tiene la salida en t = 2?",
          "answer": 6,
          "wrong": [
            {
              "v": 3,
              "why": "3 es el valor medio de la rampa en [0,2]. Una integral ordinaria da el área, que incluye la longitud del intervalo."
            },
            {
              "v": 12,
              "why": "Multiplicar la altura final 6 por la base 2 daría un rectángulo. La rampa crece desde cero."
            }
          ],
          "hint": "Suma los órdenes y examina qué operación representa el resultado.",
          "explain": "Los órdenes suman 1 y comparten el origen. Por tanto se obtiene la integral ordinaria de 3t entre 0 y 2: (3/2)·2² = 6."
        }
      ],
      "title": "Dos medios órdenes",
      "idea": "La ley de semigrupo dice IᵅIᵝf=I^(α+β)f para órdenes positivos y condiciones adecuadas, por ejemplo una señal continua en un intervalo finito y el mismo extremo inicial.",
      "pregunta": "Para una señal continua y el mismo origen, ¿dos integraciones de orden medio recuperan la integral de primer orden?",
      "opciones": [
        "Sí.",
        "No, el orden siempre se multiplica."
      ],
      "diagnostico": "La composición combina núcleos de memoria; bajo esas condiciones los órdenes se suman.",
      "pasos": [
        "Primero I¹ᐟ²1=2√t/√π. Luego I¹ᐟ²√t=√π t/2. Al multiplicar los factores queda t.",
        "Coincide con ∫₀ᵗ1 ds. Si la segunda operación se inicia más tarde, el historial cambia y esta comprobación ya no se aplica tal cual."
      ],
      calculo: {"answer": 1.0833333333333333, "display": "13/12", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "¿Qué orden resulta al componer I¹ᐟ³ e I³ᐟ⁴ con el mismo origen?",
      "respuesta": "13/12.",
      "solucion": "Suma 1/3+3/4=(4+9)/12.",
      "reto": "Dos equipos dicen haber aplicado dos integraciones de orden medio a una constante uno. El primero usa cero como origen en ambas; el segundo reinicia la segunda operación en t=1. ¿Deben coincidir en t=1?",
      "modelo": "No. La primera composición vale 1 en t=1. La segunda integral se extiende sobre un intervalo de longitud cero en ese instante y vale cero."
    },
    {
      "id": "derivadas",
      "actividades": [
        {
          "type": "multi",
          "title": "El valor inicial importa",
          "prompt": "Para una señal constante f(t) = 5 iniciada en cero, compara las derivadas de orden 1/2 en t > 0. ¿Qué afirmaciones son ciertas?",
          "choices": [
            {
              "t": "La de Caputo vale cero para todo t > 0.",
              "ok": true
            },
            {
              "t": "La de Riemann–Liouville disminuye al aumentar t.",
              "ok": true
            },
            {
              "t": "La de Riemann–Liouville también es constante y vale 5.",
              "why": "La integral de orden medio de 5 es proporcional a √t. Al derivarla aparece 1/√t."
            },
            {
              "t": "Las dos derivadas coinciden solo por tener idéntico orden.",
              "why": "Una definición deriva antes de integrar y la otra después. El valor inicial distinto de cero importa."
            }
          ],
          "explain": "Para Caputo se comienza con f′ = 0. Para Riemann–Liouville se integra primero y luego se deriva 10√t/√π, obteniendo 5/√(πt)."
        }
      ],
      "title": "Dos definiciones, dos respuestas iniciales",
      "idea": "Para 0<α<1, Caputo define Dᵅ_C f=I^(1−α)f′. Riemann y Liouville definen Dᵅ_RL f=(d/dt)I^(1−α)f. El orden de esas dos operaciones puede importar.",
      "pregunta": "Si una función constante no ha cambiado desde t=0, ¿su derivada de Caputo de orden medio vale cero?",
      "opciones": [
        "Sí.",
        "No, todas las derivadas fraccionarias de una constante son no nulas."
      ],
      "diagnostico": "Caputo integra la derivada ordinaria, que es cero para una constante.",
      "pasos": [
        "Para f=1 y α=1/2, Caputo da I¹ᐟ²0=0. Riemann y Liouville dan la derivada de 2√t/√π, es decir, 1/√(πt) para t>0.",
        "Para f diferenciable con regularidad suficiente, la diferencia RL menos Caputo es f(0)t^(−α)/Γ(1−α). Si f(0)=0 coinciden."
      ],
      "practica": "En f(t)=t y α=1/2, ¿qué da Caputo?",
      "respuesta": "2√t/√π.",
      "solucion": "Deriva primero para obtener 1 y aplica la media integral.",
      "reto": "A t=4, un cálculo de orden medio devuelve 3/(2√π) para una señal constante de valor 3 iniciada en cero. ¿Es compatible con alguna de las dos definiciones?",
      "modelo": "Es la derivada de Riemann y Liouville para t>0: 3/√(πt). La de Caputo daría cero. El dato inicial afecta a esta comparación."
    },
    {
      "id": "modelo",
      "title": "Leer unidades y un experimento",
      "idea": "La ecuación de relajación fraccionaria permite memoria. Para u(0)=u₀, orden 0<α≤1 y k positivo, su solución es u₀Eᵅ(−ktᵅ), con Eᵅ(z)=Σ zⁿ/Γ(1+αn). Cuando α=1 se recupera la exponencial.",
      "pregunta": "Si Dᵅ_Cu=−ku y el tiempo está en segundos, ¿tiene k necesariamente unidades de s⁻¹?",
      "opciones": [
        "Solo si α=1.",
        "Sí, toda tasa tiene unidades de s⁻¹."
      ],
      "diagnostico": "La derivada de orden α aporta un factor temporal s^(−α).",
      "pasos": [
        "Revisa primero el argumento ktᵅ: debe carecer de unidades. Si α=1/2, k se mide en s^(−1/2).",
        "Para t pequeño, los dos primeros términos son u₀[1−ktᵅ/Γ(1+α)]. Si el ajuste incluye tiempos grandes, esos dos términos pueden dejar de aproximar bien."
      ],
      "practica": "En α=1, ¿qué serie aparece?",
      "respuesta": "La exponencial.",
      "solucion": "Γ(1+n)=n! da E¹(z)=exp(z).",
      "reto": "Dos ensayos con el mismo k expresado en las unidades adecuadas y α=1/2 tienen tiempos t y 9t. ¿Por qué factor cambia la magnitud del argumento de Eᵅ? ¿Implica eso que se triplica u?",
      "modelo": "El argumento cambia por 9^(1/2)=3. La función Eᵅ no es lineal en su argumento; no se deduce una triplicación de la señal."
    }
  ]
});
course.examen.push({
  "leccion": "componer",
  "pregunta": "Con origen cero se aplican dos integrales de orden medio a f(t)=2t. ¿Qué valor tiene el resultado en t=3?",
  "respuesta": 9,
  "solucion": "Con la misma base temporal, ambos órdenes suman uno. La integral de 2t desde 0 hasta 3 es 9.",
  "variante": "Cálculo independiente"
});
export default course;
