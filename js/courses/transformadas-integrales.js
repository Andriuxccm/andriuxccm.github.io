import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "transformadas-integrales",
  "title": "Transformadas integrales: Laplace y Fourier",
  "subject": "math",
  "cover": "fourier",
  "tagline": "Pasa del tiempo a una representación donde las operaciones cambian de forma.",
  "description": "Aprende a comprobar convergencia, invertir expresiones racionales y distinguir una señal desplazada de una señal ensanchada.",
  "lessons": [
    {
      "id": "laplace",
      "title": "El peso que olvida el pasado lejano",
      "idea": "Para tiempos t≥0, la transformada de Laplace es F(s)=∫₀∞ f(t)exp(−st)dt cuando la integral converge. Trabajaremos primero con s real. El peso amortigua los tiempos lejanos cuando s es positivo.",
      "pregunta": "Si f(t)=1 y s crece desde 1 hasta 2, ¿qué pasa con la contribución de un mismo instante t>0?",
      "opciones": [
        "Disminuye.",
        "Aumenta."
      ],
      "diagnostico": "El exponente −st se hace más negativo.",
      "pasos": [
        "Multiplica f(t)=exp(3t) por exp(−st). Queda exp(−(s−3)t).",
        "Para s>3 la integral converge a 1/(s−3).",
        "En s=3 se integra la constante 1 hasta infinito. Para s<3 el integrando crece. La fórmula racional sola no indica el dominio de la integral."
      ],
      calculo: {"answer": 0.4, "display": "2/5", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "Para f(t)=2exp(−4t), ¿qué valor da la transformada en s=1?",
      "respuesta": "2/5.",
      "solucion": "El producto con el peso es 2exp(−5t). La integral en [0,∞) de exp(−5t) vale 1/5.",
      "reto": "La ficha de una señal exp(2t) anota F(0)=−1/2. ¿Puede obtenerse ese número por la integral unilateral de Laplace en s=0?",
      "modelo": "No. El integrando crece como exp(2t), así que la integral diverge. El valor −1/2 proviene de evaluar fuera de su región de convergencia la expresión racional 1/(s−2).",
      "widget": {kind:'graph',xmin:0,xmax:6,ymin:0,ymax:1.05,grid:1,gridY:.25,axes:{xlabel:'tiempo',ylabel:'peso'},params:{s:{min:.25,max:3,step:.25,value:1,label:'Parámetro s',color:'blue'}},curves:[{f:(t,p)=>Math.exp(-p.s*t),color:'blue'}]}
    },
    {
      "id": "inversa",
      "title": "Reconstruir una señal",
      "idea": "Por linealidad, la transformada de una suma es la suma de las transformadas. La tabla elemental incluye exp(at) ↔ 1/(s−a) en su región de convergencia.",
      "pregunta": "¿Qué transformación temporal corresponde a sumar 1/s y 1/(s+1)?",
      "opciones": [
        "Sumar las señales 1 y exp(−t).",
        "Multiplicar las señales."
      ],
      "diagnostico": "La integral es lineal en la señal.",
      "pasos": [
        "Para invertir 1/[s(s+2)], escribe A/s+B/(s+2).",
        "Multiplica por s(s+2): 1=A(s+2)+Bs. En s=0 obtienes A=1/2 y en s=−2 sale B=−1/2.",
        "La señal reconstruida es (1−exp(−2t))/2 para t≥0. Transformarla de nuevo comprueba la respuesta."
      ],
      "practica": "¿Qué señal corresponde a 3/[(s+1)(s+4)]?",
      "respuesta": "exp(−t)−exp(−4t).",
      "solucion": "La diferencia 1/(s+1)−1/(s+4) tiene numerador 3. Cada sumando vuelve a una exponencial diferente. La señal vale cero al empezar.",
      "reto": "Una señal causal tiene F(s)=(2s+5)/[(s+1)(s+2)] para s positivo. ¿Qué valor tiene la señal continua en t=0?",
      "modelo": "Los coeficientes de 1/(s+1) y 1/(s+2) son 3 y −1. La señal es 3exp(−t)−exp(−2t). Por tanto f(0)=2."
    },
    {
      "id": "memoria",
      actividades: [
        {
          "type": "mcq",
          "title": "Después de apagar la entrada",
          "prompt": "Un sistema tiene respuesta al impulso e⁻ᵗ para t≥0. Recibe entrada 1 solo entre los instantes 0 y 1. A tiempo t=2, ¿qué salida queda?",
          "choices": [
            {
              "t": "e⁻¹−e⁻²",
              "ok": true
            },
            {
              "t": "0",
              "why": "La entrada ya se apagó, pero el sistema conserva parte de la respuesta generada antes."
            },
            {
              "t": "1−e⁻²",
              "why": "Eso correspondería a mantener encendida la entrada desde 0 hasta 2."
            }
          ],
          "explain": "Solo contribuyen instantes τ entre 0 y 1. La salida es ∫₀¹ exp(−(2−τ)) dτ=exp(−2)(e−1)=e⁻¹−e⁻²."
        }
      ],
      "title": "Convolución y respuesta de un sistema",
      "idea": "Para dos señales causales, (f*g)(t)=∫₀ᵗ f(τ)g(t−τ)dτ. Cada tiempo pasado recibe un peso dependiente de cuánto tiempo ha transcurrido. Su transformada es el producto F(s)G(s) cuando las integrales lo permiten.",
      "pregunta": "Un sistema responde a cada impulso con exp(−t). Si envías entrada constante desde t=0, ¿la salida acumulada salta instantáneamente a 1?",
      "opciones": [
        "No, parte de cero.",
        "Sí, la entrada vale 1."
      ],
      "diagnostico": "La salida acumula contribuciones durante un intervalo que al inicio tiene longitud cero.",
      "pasos": [
        "Toma f=1 y g(t)=exp(−t). La salida es ∫₀ᵗ exp(−(t−τ))dτ.",
        "Sustituye u=t−τ y cambia los límites. Resulta ∫₀ᵗ exp(−u)du=1−exp(−t).",
        "En Laplace, (1/s)·1/(s+1)=1/[s(s+1)], con la misma inversa."
      ],
      calculo: {"answer": 0.6666666666666666, "display": "2/3", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "Con entrada constante 2 y núcleo exp(−3t), ¿a qué valor tiende la salida?",
      "respuesta": "2/3.",
      "solucion": "Integra 2exp(−3u) desde 0 hasta t. Sale 2(1−exp(−3t))/3. Cuando el tiempo crece, la exponencial se aproxima a cero.",
      "reto": "Un equipo afirma que la convolución causal de 1 con 1 es otra constante 1. ¿Qué predice ese equipo en t=3 y qué se debería observar?",
      "modelo": "El equipo predice 1. En realidad cada punto del intervalo [0,3] aporta 1 a la integral, así que la salida es 3. La función completa es t."
    },
    {
      "id": "fourier",
      "title": "Frecuencia, desplazamiento y escala",
      "idea": "Usaremos la convención F(ω)=∫ desde −∞ hasta ∞ de f(t)exp(−iωt)dt. ω es frecuencia angular. En cero, F(0) es el área con signo de la señal integrable.",
      "pregunta": "Un pulso rectangular de altura 1 ocupa [−1,1]. ¿Cuánto vale F(0)?",
      "opciones": [
        "2",
        "1"
      ],
      "diagnostico": "En frecuencia cero el peso vale uno y cuenta toda la anchura.",
      "pasos": [
        "Para ω distinto de cero, integra exp(−iωt) entre −1 y 1. Obtienes 2sen(ω)/ω.",
        "En ω=0 usa el área o el límite para obtener 2.",
        "Mover el pulso a la derecha a unidades multiplica la transformada por exp(−iωa). Su magnitud no cambia."
      ],
      "practica": "Si un pulso de altura 1 ocupa [−2,2], ¿cuál es la primera frecuencia angular positiva donde su transformada vale cero?",
      "respuesta": "π/2.",
      "solucion": "La integral da 2sen(2ω)/ω. El primer cero positivo cumple 2ω=π. Al doblar la anchura del pulso se reduce a la mitad la posición de ese primer cero.",
      "reto": "Dos pulsos idénticos ocupan [−1,1] y [2,4] por separado. Un detector solo registra la magnitud de la transformada en cada frecuencia. ¿Puede distinguir cuál de los pulsos recibió?",
      "modelo": "No. El segundo es el primero trasladado tres unidades. El factor exp(−3iω) tiene módulo 1 para toda frecuencia. Un detector que mida también la fase sí podría diferenciarlos."
    },
    {
      "id": "condiciones",
      "title": "Resolver una ecuación con datos iniciales",
      "idea": "Si f y su derivada satisfacen las condiciones habituales de convergencia y f es suave, la transformada unilateral de f′ es sF(s)−f(0). El término restado conserva la condición de arranque.",
      "pregunta": "Dos sistemas siguen y′=−2y pero empiezan en valores distintos. ¿Tendrán la misma salida?",
      "opciones": [
        "No, cada valor inicial multiplica su propia curva de decaimiento.",
        "Sí, porque tienen la misma ecuación."
      ],
      "diagnostico": "Sin una condición inicial, hay toda una familia C exp(−2t).",
      "pasos": [
        "Para y′+2y=1 y y(0)=3, transforma cada término: sY−3+2Y=1/s.",
        "Despeja Y=(3s+1)/[s(s+2)]. Separa Y=(1/2)/s+(5/2)/(s+2).",
        "Invierte: y(t)=1/2+(5/2)exp(−2t). Al principio da 3; al final se aproxima a 1/2."
      ],
      calculo: {"answer": 0.5, "display": "1/2", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "En la misma ecuación, ¿qué valor inicial mantiene constante la salida?",
      "respuesta": "1/2.",
      "solucion": "Si y es constante, su derivada vale cero. Sustituye 2y=1. En Laplace, el término transitorio desaparece cuando el inicio coincide con ese equilibrio.",
      "reto": "Una sonda satisface y′+4y=8, y(0)=−2. ¿En qué instante cruza por cero?",
      "modelo": "El equilibrio es 2 y la diferencia inicial respecto al equilibrio vale −4. La solución es 2−4exp(−4t), que verifica la ecuación y el inicio. En el cruce exp(−4t)=1/2. Sale t=log(2)/4."
    }
  ]
});
