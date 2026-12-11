import {cursoRama} from '../topics/curso-rama.js';

const course=cursoRama({
  "id": "teoria-analitica-primos",
  "title": "Teoría analítica de los números primos",
  "cover": "primes",
  "subject": "math",
  "tagline": "De los factores primos a las sumas ponderadas, los productos de Euler y sus límites.",
  "description": "Cuenta primos y también potencias de primos. Entiende por qué un mismo problema aritmético puede convertirse en una pregunta sobre funciones de una variable real o compleja.",
  "lessons": [
    {
      "id": "pesos",
      "title": "Contar primos sin contar todos por igual",
      "pregunta": "¿Debe 8 contribuir a la suma de von Mangoldt aunque 8 no sea primo?",
      "opciones": [
        "Sí, es una potencia de 2.",
        "No, solo cuentan los números primos."
      ],
      "diagnostico": "La definición incluye todas las potencias positivas de un único primo.",
      "idea": "La función Λ(n), leída «lambda de n», vale ln p si n=pᵏ con p primo y k entero positivo. Vale cero en cualquier otro entero positivo. ln es el logaritmo natural.",
      "pasos": [
        "Hasta 6, contribuyen 2,3,4,5. Los pesos son ln2, ln3, ln2 y ln5. El 6 no es una potencia de un solo primo.",
        "La suma acumulada ψ(6) es ln(2×3×2×5)=ln60. Para interpretar una suma de logaritmos puedes reunir los factores en un producto."
      ],
      "practica": "¿Cuánto aumenta ψ al pasar de 7 a 9, incluyendo 8 y 9?",
      "respuesta": "ln6.",
      "solucion": "8 aporta ln2 y 9 aporta ln3. Sus pesos suman ln6.",
      "reto": "Un algoritmo asigna a 16 el peso ln16 y a 12 el peso ln2 porque es par. ¿Son correctas ambas reglas?",
      "modelo": "No. 16=2⁴ debe aportar ln2 y 12=2²×3 debe aportar cero. El peso depende de que haya un único primo base.",
      widget: {kind:'figure',w:400,h:170,label:'Pesos de la función de von Mangoldt para los enteros del dos al nueve. El seis carece de barra. El ocho y el nueve tienen el peso de sus primos base.',draw:({s})=>[2,3,2,5,1,7,2,3].flatMap((base,i)=>{const ht=50*Math.log(base);return [s('rect',{x:25+i*45,y:130-ht,width:25,height:ht,fill:[2,6,7].includes(i)?'var(--teal)':'var(--blue)'}),s('text',{x:37+i*45,y:152,'text-anchor':'middle',fill:'var(--ink)',text:''+(i+2)})]})}
    },
    {
      "id": "identidad",
      "actividades": [
        {
          "type": "numeric",
          "title": "Cuenta qué divisores pesan",
          "prompt": "Para n = 108, ¿cuántos divisores dan un término distinto de cero en la suma de von Mangoldt sobre sus divisores?",
          "answer": 5,
          "wrong": [
            {
              "v": 2,
              "why": "Has contado las bases primas. Sus potencias también aportan."
            },
            {
              "v": 12,
              "why": "108 tiene doce divisores en total. Los divisores con varias bases primas y el 1 aportan cero."
            }
          ],
          "hint": "Descompón en potencias de primos y enumera los divisores que son potencias de un único primo.",
          "explain": "108 = 2²·3³. Los únicos que aportan son 2, 4, 3, 9 y 27. Cada potencia contribuye con el logaritmo de su primo base."
        }
      ],
      "title": "Reconstruir el logaritmo a partir de divisores",
      "pregunta": "Entre los divisores de 12, ¿aportan peso tanto 2 como 4?",
      "opciones": [
        "Sí.",
        "No, se cuentan como el mismo divisor."
      ],
      "diagnostico": "Son divisores diferentes, aunque ambos aporten ln2.",
      "idea": "La identidad Σ_{d que divide n} Λ(d)=ln n resume la factorización única. Para cada pᵃ presente en n, los divisores p,p²,…,pᵃ aportan ln p una vez por cada exponente desde 1 hasta a.",
      "pasos": [
        "Factoriza 12=2²×3. Sus divisores con peso son 2,4,3. Juntos dan 2ln2+ln3.",
        "Combina los logaritmos y sale ln(2²×3)=ln12. Los demás divisores no añaden ningún peso."
      ],
      "practica": "Para n=18, ¿qué divisores aportan y cuál es el resultado?",
      "respuesta": "2, 3 y 9 aportan ln18 en total.",
      "solucion": "La potencia más alta de 3 es 3². Cuenta ln3 dos veces y ln2 una.",
      "reto": "La suma de los pesos de todos los divisores de un entero es ln72. Solo aparecen las bases primas 2 y 3. ¿Cuántas contribuciones no nulas hay?",
      "modelo": "72=2³×3². Contribuyen los tres divisores 2,4,8 y los dos divisores 3,9. Son cinco contribuciones."
    },
    {
      "id": "euler",
      "title": "Leer el producto de Euler",
      "pregunta": "En el producto de las series geométricas de los primos 2 y 3, ¿aparece un término que corresponda al entero 12?",
      "opciones": [
        "Sí, tomando 2² y 3.",
        "No, porque 12 no es primo."
      ],
      "diagnostico": "El producto forma también números compuestos mediante elecciones de potencias.",
      "idea": "Para s real mayor que 1, ζ(s)=Σₙ≥₁ n⁻ˢ es la función zeta. Factorizar cada entero de manera única permite escribirla como producto sobre primos de (1−p⁻ˢ)⁻¹. La convergencia absoluta justifica reorganizar la suma.",
      "pasos": [
        "En s=2, el factor de 2 es 1+1/4+1/16+…=4/3. El de 3 es 1+1/9+1/81+…=9/8.",
        "Su producto es 3/2. Reúne exactamente los términos 1/n² para n=2ᵃ3ᵇ, con exponentes enteros no negativos. Falta, por ejemplo, 1/25."
      ],
      calculo: {"answer": 1.0416666666666667, "display": "25/24", "placeholder": "Fracción o decimal", "tol": 5e-05},
      "practica": "¿Qué factor incluirías para añadir todas las potencias de 5 en s=2?",
      "respuesta": "25/24.",
      "solucion": "La razón geométrica es 1/25, así que el factor vale 1/(1−1/25).",
      "reto": "Una pantalla muestra para s=2 el producto de los factores de 2,3,5. ¿Contiene 1/900 y 1/49? ¿Y es ya ζ(2) exacta?",
      "modelo": "900=2²×3²×5², así que 1/900 sí está. 49 usa el primo 7 y su término falta. El producto finito es menor que la suma completa."
    },
    {
      "id": "chebyshev",
      "title": "Separar los primos de sus potencias",
      "pregunta": "Si θ(x) suma ln p para primos p≤x y ψ(x) cuenta también las potencias superiores, ¿cuál puede ser mayor?",
      "opciones": [
        "ψ(x) puede superar a θ(x).",
        "θ(x) siempre es mayor."
      ],
      "diagnostico": "Los pesos extra son positivos y pertenecen a ψ.",
      "idea": "Las funciones de Chebyshev relacionan dos formas de contar. Se cumple ψ(x)=θ(x)+θ(√x)+θ(x^(1/3))+…, hasta que las raíces bajan de 2.",
      "pasos": [
        "Para x=10 las potencias no primas que aparecen son 4,8,9. La diferencia ψ−θ vale 2ln2+ln3=ln12.",
        "El término θ(√10) cuenta 2 y 3 por sus cuadrados. θ(10^(1/3)) cuenta 2 por su cubo. Ya no hay cuartas potencias hasta 10."
      ],
      "practica": "¿Cambia ψ−θ al pasar de 10 a 11? ¿Y al pasar de 15 a 16?",
      "respuesta": "No en el primer salto y aumenta en ln2 en el segundo.",
      "solucion": "11 es primo y suben las dos sumas por igual. 16=2⁴ solo añade peso extra a ψ.",
      "reto": "Un archivo de todas las potencias superiores de primo hasta 25 incluye 4,8,9,16,25 y además 24. ¿Qué diferencia produciría retirar el dato equivocado si se le había asignado ln2?",
      "modelo": "24 contiene 2 y 3, por lo que su peso correcto es cero. Eliminarlo reduce la suma en ln2. Los otros cinco datos sí son potencias superiores."
    },
    {
      "id": "asintotica",
      "actividades": [
        {
          "type": "multi",
          "title": "Diagnostica una equivalencia",
          "prompt": "Dos contadores hipotéticos, A(n) = n y B(n) = n + √n, se comparan al crecer n. ¿Cuáles de estas afirmaciones son ciertas?",
          "choices": [
            {
              "t": "B(n)/A(n) tiende a 1.",
              "ok": true
            },
            {
              "t": "La diferencia B(n)−A(n) crece sin cota.",
              "ok": true
            },
            {
              "t": "El error absoluto tiende a cero.",
              "why": "B(n)−A(n) es √n y crece."
            },
            {
              "t": "El error relativo (B−A)/A vale 1 para todo n.",
              "why": "Al dividir √n entre n se obtiene 1/√n."
            }
          ],
          "explain": "El cociente es 1+1/√n, que tiende a uno. La diferencia es √n. Este ejemplo separa el significado de una equivalencia asintótica de una cota sobre errores absolutos."
        }
      ],
      "title": "Qué garantiza una equivalencia asintótica",
      "pregunta": "Si π(x)/(x/ln x) tiende a uno, ¿se garantiza que π(x) y x/ln x difieran por menos de una unidad a partir de algún punto?",
      "opciones": [
        "No.",
        "Sí, porque su cociente tiende a uno."
      ],
      "diagnostico": "Un error pequeño en proporción puede seguir siendo grande en valor absoluto.",
      "idea": "El teorema de los números primos afirma π(x)~x/ln x. Aquí π(x) cuenta primos hasta x y el símbolo ~ expresa que el cociente tiende a uno. De forma equivalente ψ(x)~x. Estas afirmaciones no exigen que cada intervalo corto tenga un primo.",
      "pasos": [
        "Para ver la diferencia, compara dos funciones sencillas: x y x+√x. Su cociente tiende a uno porque √x/x tiende a cero.",
        "En cambio la diferencia √x crece. Para obtener una cota numérica garantizada en un x concreto hace falta un teorema con error explícito o contar directamente."
      ],
      "practica": "¿Puede una tabla finita verificar por sí sola el límite del teorema para todos los x?",
      "respuesta": "No.",
      "solucion": "Una lista finita solo comprueba el rango cubierto. El límite es una afirmación sobre toda la cola.",
      "reto": "Un programa da x/ln x=1000 como pronóstico para un umbral y afirma que hay «exactamente 1000 primos». ¿Qué justificaría ese salto?",
      "modelo": "Ni la equivalencia asintótica ni que el pronóstico sea entero fijan la cuenta exacta. Haría falta una cuenta certificada o cotas que dejen un único entero posible."
    }
  ]
});

course.examen.push(
{
  "leccion": "chebyshev",
  "pregunta": "Para x=20, ¿cuál es el valor exacto de exp(ψ(x)−θ(x))? θ suma ln p para primos y ψ añade el mismo peso también por cada potencia superior de primo.",
  "solucion": "Las potencias superiores hasta 20 son 4,8,9 y 16. Sus bases son 2,2,3 y 2. La exponencial convierte la suma de logaritmos en el producto 2×2×3×2=24.",
  "variante": "Cálculo",
  "respuesta": 24,
  "tol": 1e-06
},
{
  "leccion": "euler",
  "pregunta": "Un investigador conserva los factores de Euler correspondientes a todos los primos hasta 19 en s=2. Dice que el producto contiene 1/121 pero no 1/46. ¿Son correctas ambas partes?",
  "solucion": "Sí. El número 121 es 11², de modo que está en el factor geométrico de 11. El número 46=2×23 requiere el factor del primo 23, ausente.",
  "variante": "Justificación"
}
);
export default course;
