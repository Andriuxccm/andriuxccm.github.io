import {cursoRama} from '../topics/curso-rama.js';

const course=cursoRama({
  "id": "fracciones-continuas-generalizadas",
  "title": "Fracciones continuas generalizadas",
  "cover": "contfrac",
  "subject": "math",
  "tagline": "Numeradores variables, convergentes, equivalencias y límites.",
  "description": "Empieza con una calculadora que trunca una expresión anidada. Averigua cuándo dos escrituras distintas producen los mismos convergentes y qué evidencia hace falta antes de anunciar un límite.",
  "lessons": [
    {
      "id": "niveles",
      "title": "Desmontar un piso cada vez",
      "pregunta": "En 1+2/(3+4/5), ¿la última división modifica todo el denominador de 2?",
      "opciones": [
        "Sí.",
        "No, el denominador de 2 siempre es 3."
      ],
      "diagnostico": "El paréntesis incorpora 4/5 al denominador antes de dividir 2.",
      "idea": "La forma generalizada empieza por b₀ y añade a₁ dividido por b₁+a₂/(b₂+…). Cada a es un numerador parcial, cada b un denominador parcial. En la forma simple los numeradores parciales son uno.",
      "pasos": [
        "Empieza por dentro. 3+4/5=19/5. Dividir 2 por esa cantidad equivale a multiplicar 2 por 5/19.",
        "Suma el entero inicial: 1+10/19=29/19. Comprueba que el resultado está entre 1 y 1+2/3."
      ],
      "practica": "Calcula 2+3/(1+2/3). ¿Qué cambiaría si leyéramos la expresión sin los paréntesis?",
      "respuesta": "Vale 19/5.",
      "solucion": "El denominador es 5/3 y la fracción exterior 9/5. Si agrupas de otra forma estarás evaluando otra expresión.",
      "reto": "Un dispositivo anuncia 5/3 para 1+2/(3+6/2). ¿Ha usado todos los niveles?",
      "modelo": "El denominador completo es 6 y el resultado es 4/3. El valor 5/3 corresponde a cortar después del primer denominador 3.",
      widget: {kind:'figure',w:400,h:170,label:'Una expresión anidada con numeradores 2 y 4 y denominadores parciales 3 y 5.',draw:({s})=>[
 s('text',{x:58,y:85,text:'1 +',fill:'var(--ink)','font-size':28}),s('text',{x:195,y:45,text:'2',fill:'var(--blue)','font-size':28}),
 s('path',{d:'M125 58H310M210 105H283',stroke:'var(--ink)','stroke-width':3}),s('text',{x:141,y:113,text:'3 +',fill:'var(--ink)','font-size':27}),s('text',{x:239,y:93,text:'4',fill:'var(--teal)','font-size':27}),s('text',{x:239,y:142,text:'5',fill:'var(--teal)','font-size':27})]}
    },
    {
      "id": "recurrencia",
      "title": "Construir convergentes hacia delante",
      "pregunta": "Si solo conoces el cociente reducido del último convergente, ¿contiene siempre toda la información necesaria para aplicar una recurrencia de dos términos?",
      "opciones": [
        "No. También importa el convergente anterior y la escala de sus pares.",
        "Sí, el último cociente lo determina todo."
      ],
      "diagnostico": "La recurrencia combina numeradores y denominadores de dos niveles previos, con su normalización consistente.",
      "idea": "Un convergente es la expresión cortada tras un nivel. Inicializa A₋₁=1, A₀=b₀, B₋₁=0 y B₀=1. Para n≥1, Aₙ=bₙAₙ₋₁+aₙAₙ₋₂ y Bₙ=bₙBₙ₋₁+aₙBₙ₋₂. Si Bₙ no es cero, el convergente es Aₙ/Bₙ.",
      "pasos": [
        "Para 1+2/(3+4/5), empieza con (A₀,B₀)=(1,1). El primer paso da (3·1+2·1,3·1+2·0)=(5,3).",
        "En el segundo obtienes (5·5+4·1,5·3+4·1)=(29,19). Conserva ambos pares al avanzar para no perder sus escalas."
      ],
      "practica": "Con b₀=2, a₁=3, b₁=2, a₂=1 y b₂=4, ¿cuál es el segundo convergente?",
      "respuesta": "30/9=10/3.",
      "solucion": "Los pares son (2,1), (7,2) y (4·7+2,4·2+1).",
      "reto": "Para un registro con b₀=0, los dos primeros niveles son a₁=2, b₁=4 y a₂=3, b₂=2. ¿Qué cociente completo debe mostrar la pantalla?",
      "modelo": "Vale 2/(4+3/2)=4/11. La recurrencia da (2,4) y (4,11); reducir el primer par antes de combinar sin ajustar los coeficientes produciría otra respuesta."
    },
    {
      "id": "equivalencia",
      "actividades": [
        {
          "type": "numeric",
          "title": "Reconstruye el coeficiente perdido",
          "prompt": "Una familia 3/(5+2/u) se reescribe como 12/(20+k/u) para todo u positivo. ¿Qué valor de k conserva la fracción?",
          "answer": 8,
          "wrong": [
            {
              "v": 2,
              "why": "Se ha escalado solo el primer sumando del denominador. La cola también forma parte de él."
            },
            {
              "v": 4,
              "why": "4 es el factor por el que se ha multiplicado el numerador. Aplícalo al antiguo coeficiente de la cola."
            }
          ],
          "hint": "El cociente no cambia si se multiplica el denominador completo por el mismo factor que el numerador.",
          "explain": "12/3 = 4. El denominador anterior se convierte en 4(5+2/u) = 20+8/u."
        }
      ],
      "title": "Cambiar la escritura sin cambiar el valor",
      "pregunta": "¿Tienen siempre el mismo valor 2/(3+t) y 4/(6+t)?",
      "opciones": [
        "No, salvo casos particulares.",
        "Sí, se han duplicado el 2 y el 3."
      ],
      "diagnostico": "En la segunda fracción solo una parte del denominador se ha duplicado.",
      "idea": "Una transformación de equivalencia puede cambiar los coeficientes parciales conservando todos los convergentes. Si escalas un denominador compuesto, escala también toda su cola.",
      "pasos": [
        "Escribe 2/(3+4/5). Multiplica arriba y abajo por 2. Queda 4/(6+8/5). Las dos expresiones valen 10/19.",
        "Al cortar tras el primer nivel también coinciden: 2/3=4/6. La escala ha afectado al numerador de la siguiente fracción para conservar la cola."
      ],
      calculo: {"answer": 15},
      "practica": "Completa 3/(2+5/7)=9/(6+k/7). ¿Qué vale k?",
      "respuesta": "15.",
      "solucion": "Se multiplicó el denominador completo por 3. Por eso también hay que triplicar 5.",
      "reto": "Un editor sustituye 5/(4+3/2) por 10/(8+3/2) y dice que las dos primeras truncaciones son iguales. Comprueba la afirmación.",
      "modelo": "Al cortar tras 4 u 8 salen 5/4 y 10/8, iguales. Con el segundo nivel salen 10/11 y 20/19, diferentes. Para conservarlo necesitaría 6/2 en la nueva cola."
    },
    {
      "id": "limite",
      "actividades": [
        {
          "type": "multi",
          "title": "Una cola positiva",
          "prompt": "Se parte de x₀ = 4 y se repite xₙ₊₁ = 3+4/xₙ. ¿Qué afirmaciones están justificadas?",
          "choices": [
            {
              "t": "La sucesión de este enunciado permanece en 4.",
              "ok": true
            },
            {
              "t": "−1 también satisface la ecuación de punto fijo.",
              "ok": true
            },
            {
              "t": "Al existir dos puntos fijos, la sucesión alterna entre ellos.",
              "why": "Sustituye el valor inicial: 3+4/4 vuelve a ser 4 en el primer paso."
            },
            {
              "t": "Cualquier sucesión converge solo porque la ecuación de punto fijo tiene solución.",
              "why": "La ecuación da candidatos a límite. El comportamiento de las iteraciones requiere un argumento adicional."
            }
          ],
          "explain": "Los candidatos resuelven x²−3x−4 = (x−4)(x+1) = 0. Como el valor inicial ya es 4, la sucesión es constante por sustitución repetida."
        }
      ],
      "title": "Un punto fijo no basta",
      "pregunta": "Si una cola infinita constante pudiera satisfacer x=2+3/x, ¿cuántas raíces da al principio esa ecuación?",
      "opciones": [
        "Dos.",
        "Una, porque la fracción representa un único número."
      ],
      "diagnostico": "La ecuación cuadrática conserva candidatos que quizá no sean límites de los convergentes.",
      "idea": "Si los convergentes positivos de 2+3/(2+3/(…)) convergen, su límite satisface x²−2x−3=0. Esa condición por sí sola no prueba la convergencia.",
      "pasos": [
        "Los candidatos son 3 y −1. Al iniciar en 2 los iterados siguen en el intervalo entre 2 y 3,5. El candidato negativo queda excluido.",
        "Para x,y≥2 se cumple abs((2+3/x)−(2+3/y))=3 abs(x−y)/(xy)≤(3/4) abs(x−y). Cada paso reduce las diferencias. Comparar directamente con el punto fijo 3 demuestra convergencia."
      ],
      calculo: {"answer": 0.5625, "display": "9/16", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "Si el error al inicio es 1, ¿qué cota da esta comparación a los dos pasos?",
      "respuesta": "9/16.",
      "solucion": "Se aplica el factor máximo 3/4 dos veces. El error real puede ser menor.",
      "reto": "Alguien resuelve x=1/x, obtiene el candidato positivo 1 y declara que empezar en 2 y repetir el recíproco converge a 1. ¿Es correcto?",
      "modelo": "No. Los iterados alternan entre 2 y 1/2. Un punto fijo positivo puede existir sin atraer la trayectoria elegida."
    },
    {
      "id": "singularidad",
      "title": "Detectar un corte imposible",
      "pregunta": "¿Se puede tratar 1/(2−4/2) como un número real muy grande pero finito?",
      "opciones": [
        "No.",
        "Sí, si se redondea el cero."
      ],
      "diagnostico": "El denominador exacto vale cero. Redondearlo alteraría el problema.",
      "idea": "Cuando hay numeradores parciales negativos pueden aparecer cancelaciones. Conviene distinguir un denominador nulo en un corte de una afirmación sobre toda una familia.",
      "pasos": [
        "En 1/(2−4/x) con x cercano a 2, multiplicar arriba y abajo por x da x/(2x−4), para x no nulo y x distinto de 2.",
        "Con x=2,1 sale 10,5; con x=1,9 sale −9,5. Cerca del dato crítico, pequeñas variaciones cambian incluso el signo."
      ],
      "practica": "¿Qué da la expresión en x=3 y por qué no puedes fiarte de extrapolar ese valor a x=2?",
      "respuesta": "3/2 y en x=2 no está definida.",
      "solucion": "El denominador 2−4/3 vale 2/3. Al acercarse a 2 se acerca a cero.",
      "reto": "Un sensor entrega x entre 1,99 y 2,01 para la expresión 1/(2−4/x). ¿Se puede certificar un intervalo finito que contenga todos los valores definidos producidos por ese sensor?",
      "modelo": "No. Hay valores admisibles arbitrariamente cercanos a 2 por ambos lados y la magnitud puede crecer sin límite. El propio dato x=2 tampoco produce un valor real."
    }
  ]
});

course.examen.push(
{
  "leccion": "recurrencia",
  "pregunta": "En 3+4/(5+6/7), ¿cuánto vale el denominador del resultado expresado como fracción irreducible?",
  "solucion": "La parte interior es 41/7. La expresión completa vale 3+28/41=151/41. El máximo común divisor de 151 y 41 es 1, por lo que el denominador es 41.",
  "variante": "Cálculo",
  "respuesta": 41,
  "tol": 1e-06
},
{
  "leccion": "singularidad",
  "pregunta": "Un registro guarda las truncaciones iniciales 1 y 2 de una expresión anidada. ¿Determinan por sí solas la tercera truncación? Da dos continuaciones distintas.",
  "solucion": "Toma b₀=1, a₁=1, b₁=1. Una continuación da 1+1/(1+1/1)=3/2 y otra 1+1/(1+2/1)=4/3. Ambas conservan las dos primeras truncaciones.",
  "variante": "Justificación"
}
);
export default course;
