import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "ecuaciones-integrales",
  "title": "Ecuaciones integrales",
  "subject": "math",
  "cover": "integrals",
  "tagline": "Encuentra la función escondida dentro de una integral.",
  "description": "Compara ecuaciones con memoria, observaciones acumuladas y compatibilidad. Descubre cuándo hay una solución, muchas o ninguna.",
  "lessons": [
    {
      "id": "reconocer",
      "title": "¿Dónde está la incógnita?",
      "idea": "En una ecuación integral se busca una función que aparece dentro de una integral. El núcleo K(x,t) determina cuánto influye el valor desconocido en t sobre la observación en x.",
      "pregunta": "Un sensor solo registra la cantidad acumulada entre el inicio y cada instante x. ¿Puede depender su lectura de lo que ocurra después de x?",
      "opciones": [
        "No, solo acumula hasta x.",
        "Sí, incluye automáticamente todo el futuro."
      ],
      "diagnostico": "El límite superior de integración es x.",
      "pasos": [
        "Escribe la lectura como g(x)=∫₀ˣ y(t)dt. Es una ecuación de Volterra de primera especie: el extremo superior depende de x y la incógnita está dentro de la integral.",
        "Si y es continua, al derivar obtienes y(x)=g′(x).",
        "También hace falta g(0)=0. Al derivar se perdería esa condición si no se comprobase."
      ],
      "practica": "Un sensor ideal informa g(x)=x²+2x en x≥0. ¿Qué tasa continua produjo esa lectura?",
      "respuesta": "y(x)=2x+2.",
      "solucion": "La lectura vale cero en el origen y la derivada es 2x+2. Verifica la candidata integrando desde cero hasta x. Recuperas x²+2x.",
      "reto": "Una máquina anuncia que ∫₀ˣ y(t)dt=1+x³ para todo x≥0 y que y es continua. ¿Qué diagnóstico harías?",
      "modelo": "En x=0 la integral vale cero y el lado derecho vale uno. Aunque la derivada sugeriría y=3x², esa tasa solo reconstruye x³. Haría falta modelar por separado un valor inicial.",
      "widget": {kind:'graph',xmin:0,xmax:2,ymin:0,ymax:8,grid:.5,gridY:2,axes:{xlabel:'tiempo',ylabel:'cantidad acumulada'},curves:[{f:x=>x*x+2*x,color:'blue'}],params:{a:{min:0,max:2,step:.1,value:1,label:'Instante observado',color:'teal'}},points:[{x:p=>p.a,y:p=>p.a*p.a+2*p.a,color:'teal'}],readout:p=>'La tasa instantánea en el punto marcado es '+(2*p.a+2).toFixed(1)+'.'}
    },
    {
      "id": "volterra",
      "title": "Una salida que recuerda sus propios valores",
      "idea": "Una ecuación de segunda especie contiene la incógnita tanto fuera como dentro de la integral. En y(x)=1+∫₀ˣ y(t)dt, el valor en el origen ya está fijado.",
      "pregunta": "¿Cuánto debe valer y(0)?",
      "opciones": [
        "1",
        "0"
      ],
      "diagnostico": "La integral se anula pero todavía queda el término independiente 1.",
      "pasos": [
        "Con una función continua, deriva para obtener y′=y.",
        "La familia de soluciones de la ecuación diferencial es Ceˣ. La condición y(0)=1 fija C=1.",
        "Comprueba integrando exp(t): 1+exp(x)−1=exp(x)."
      ],
      "practica": "¿Qué función satisface y(x)=3−2∫₀ˣ y(t)dt?",
      "respuesta": "3exp(−2x).",
      "solucion": "En cero debe valer 3. La derivada satisface y′=−2y. Integra la propuesta y comprueba que 3−2·[3(1−exp(−2x))/2] coincide con la función.",
      "reto": "Un proceso continuo parte con término de entrada x y satisface y(x)=x+∫₀ˣ y(t)dt. ¿Cuánto vale y(log 2), con logaritmo natural?",
      "modelo": "Al derivar sale y′=1+y y en cero y=0. Si v=1+y, entonces v′=v y v(0)=1. Así y=exp(x)−1 y en log 2 vale 1."
    },
    {
      "id": "fredholm",
      actividades: [
        {
          "type": "mcq",
          "title": "Descarta un dato imposible",
          "prompt": "Un informe afirma que en [0,1] existe una función continua y que cumple y(x)=1+∫₀¹ y(t)dt para todo x. ¿Qué ocurre al comprobar el informe?",
          "choices": [
            {
              "t": "La solución es y=1.",
              "why": "Si y=1 la integral vale 1 y el lado derecho vale 2."
            },
            {
              "t": "Cualquier función constante sirve.",
              "why": "Con y=c la condición exige c=1+c, imposible para cualquier número c."
            },
            {
              "t": "La ecuación carece de solución.",
              "ok": true
            }
          ],
          "explain": "Llama A a la integral. La ecuación exige y=1+A constante. Al integrar esa constante sobre un intervalo de longitud 1 se obtiene A=1+A, una contradicción."
        }
      ],
      "title": "Un único número resume el efecto del núcleo",
      "idea": "En una ecuación de Fredholm los límites de la integral son fijos. Si el núcleo es un producto de una función de x y otra de t, la parte integral se puede resumir mediante un coeficiente desconocido.",
      "pregunta": "En y(x)=1+x∫₀¹ y(t)dt, ¿la integral cambia al variar x?",
      "opciones": [
        "No, es el mismo número para todos los puntos.",
        "Sí, porque delante hay una x."
      ],
      "diagnostico": "La x exterior multiplica al resultado de la integral y no modifica sus límites ni su integrando.",
      "pasos": [
        "Llama A al valor de la integral. La ecuación exige y(x)=1+Ax.",
        "Integra en [0,1] esta expresión: A=1+A/2. Se obtiene A=2.",
        "Sustituye: y=1+2x. Su integral vale 2, por lo que satisface la definición de A."
      ],
      calculo: {"answer": 1.5, "display": "3/2", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "Si y(x)=2+x∫₀¹ t·y(t)dt, ¿cuál es el coeficiente de x?",
      "respuesta": "3/2.",
      "solucion": "Pon B=∫₀¹ t·y(t)dt y sustituye y(t)=2+Bt. Al integrar 2t+Bt² se obtiene B=1+B/3, de donde B=3/2.",
      "reto": "Una función satisface y(x)=x−2∫₀¹ y(t)dt. Se mide en x=1. ¿Qué resultado debería verse?",
      "modelo": "Si A es su integral, entonces A=1/2−2A y A=1/6. Se sigue y(1)=1−1/3=2/3."
    },
    {
      "id": "resonancia",
      "title": "Compatibilidad, unicidad y aproximación",
      "idea": "Un parámetro puede anular el coeficiente que permitiría despejar la incógnita. En ese caso hay que comprobar por separado si la ecuación es contradictoria o si deja libertad.",
      "pregunta": "En el cálculo de un coeficiente A, aparece A=A+1. ¿Qué significa?",
      "opciones": [
        "La ecuación es incompatible.",
        "Cada A sirve."
      ],
      "diagnostico": "Al restar A queda 0=1. Una identidad que admitiría cualquier A sería A=A.",
      "pasos": [
        "Estudia y(x)=g(x)+λ∫₀¹ y(t)dt. Al integrar resulta (1−λ)A=∫₀¹ g.",
        "Si λ≠1, A queda fijado. Si λ=1, el promedio de g tiene que ser cero.",
        "Cuando λ=1 y ese promedio es cero, y=g+C funciona para cualquier constante C."
      ],
      "practica": "En λ=1, decide cuántas soluciones hay para g(x)=2x−1 en [0,1].",
      "respuesta": "Infinitas.",
      "solucion": "La integral de 2x−1 entre cero y uno vale cero. Por tanto y(x)=2x−1+C satisface la relación para cualquier C. Sustituye la expresión para verificarlo.",
      "reto": "En todo [0,1] se exige y(x)=3+λ∫₀¹ y(t)dt. Con λ=0,99 un equipo dice obtener 300. Otro cree que con λ=1 se obtiene cualquier constante. ¿Qué informes son correctos?",
      "modelo": "La solución debe ser constante C. Para λ=0,99 la relación C=3+0,99C da C=300. Con λ=1 exigiría C=3+C y no hay solución. La cercanía al valor singular vuelve muy sensible el cálculo."
    },
    {
      "id": "iteraciones",
      "title": "Aproximaciones sucesivas y error",
      "idea": "Para y=g+Ty puedes partir de g y repetir la operación g+Ty. Si la distancia entre dos resultados se reduce por un factor fijo q<1 en cada aplicación, las iteraciones convergen a la solución única.",
      "pregunta": "Una regla reduce a la cuarta parte cualquier diferencia de entrada. Dos candidatas distan 8 antes de actualizarse. ¿Cuánto pueden distar tras dos pasos?",
      "opciones": [
        "Como máximo 1/2.",
        "Como máximo 4."
      ],
      "diagnostico": "Aplica el factor dos veces. Primero la distancia es como máximo 2 y después como máximo 1/2.",
      "pasos": [
        "Toma y(x)=1+(1/4)∫₀¹ y(t)dt y empieza con la constante 1.",
        "Las siguientes aproximaciones constantes son 1,25 y 1,3125. Los incrementos forman la serie 1/4, 1/16,…",
        "Tras obtener 1,3125, el error restante es la suma desde 1/64 en adelante: (1/64)/(1−1/4)=1/48. La solución exacta es 4/3."
      ],
      calculo: {"answer": 0.1},
      "practica": "Si una iteración contractiva de factor máximo 1/2 acaba de cambiar en 0,1, ¿qué error máximo queda en la última aproximación?",
      "respuesta": "0,1.",
      "solucion": "Los cambios futuros son como máximo 0,05, 0,025 y así sucesivamente. Su suma es 0,05/(1−1/2)=0,1.",
      "reto": "Un cálculo constante itera yₙ₊₁=1+2yₙ desde y₀=0. Después de varios pasos crece sin freno. ¿Demuestra eso que la ecuación integral y(x)=1+2∫₀¹ y(t)dt carece de solución?",
      "modelo": "No. La ecuación exige una constante C=1+2C, de donde C=−1. La iteración elegida multiplica el error por 2 y se aleja de ese punto fijo. Convergencia de un algoritmo y existencia de solución son cuestiones diferentes."
    }
  ]
});
