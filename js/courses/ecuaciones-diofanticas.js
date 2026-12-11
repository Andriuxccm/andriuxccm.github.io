import {cursoRama} from '../topics/curso-rama.js';

const course=cursoRama({
  "id": "ecuaciones-diofanticas",
  "title": "Ecuaciones diofánticas y soluciones enteras",
  "cover": "primes",
  "subject": "math",
  "tagline": "Divisibilidad, familias completas de soluciones y obstáculos locales.",
  "description": "Un reparto puede admitir muchas soluciones reales y ninguna entera. Aprende a decidir existencia, contar soluciones con restricciones y distinguir una comprobación modular de una prueba de existencia.",
  "lessons": [
    {
      "id": "obstaculo",
      "title": "Cuándo es imposible reunir un total",
      "pregunta": "¿Puedes reunir 31 unidades sumando o restando paquetes de 6 y de 10?",
      "opciones": [
        "No.",
        "Sí, con bastantes paquetes."
      ],
      "diagnostico": "Toda combinación entera de dos números pares sigue siendo par.",
      "idea": "Una ecuación diofántica busca soluciones enteras. Para ax+by=c, con a y b enteros no ambos nulos, el máximo común divisor d de a y b debe dividir c. Además esa condición basta si se permiten enteros de ambos signos.",
      "pasos": [
        "Para 6x+10y=14, d=2 divide a 14. Divide todo por 2: 3x+5y=7.",
        "Una solución es x=−1, y=2. Comprueba −6+20=14. Las cantidades negativas son válidas en la ecuación entera, pero podrían no servir como número de paquetes comprados."
      ],
      "practica": "¿Puede cumplirse 14x+21y=40 con x e y enteros?",
      "respuesta": "No.",
      "solucion": "El máximo común divisor es 7 y 40 no es múltiplo de 7.",
      "reto": "Una tienda vende vales de 6 y 10. Un cliente quiere pagar exactamente 14, sin cambio ni devoluciones. ¿Basta la divisibilidad por 2 para asegurar la compra?",
      "modelo": "No, aquí los coeficientes deben ser no negativos. Con un vale de 10 sobran 4; sin él, 14 no es múltiplo de 6. Dos vales de 10 ya superan 14."
    },
    {
      "id": "bezout",
      "title": "Encontrar una primera solución",
      "pregunta": "Si 26=1×19+7, ¿se puede expresar 7 mediante 26 y 19 con coeficientes enteros?",
      "opciones": [
        "Sí, 7=26−19.",
        "No, hace falta una división decimal."
      ],
      "diagnostico": "El resto se obtiene restando un múltiplo entero.",
      "idea": "Una identidad de Bézout escribe el máximo común divisor como combinación entera. Seguir las divisiones de Euclides y deshacer los restos construye una solución.",
      "pasos": [
        "Para 26 y 19 obtienes restos 7,5,2,1. Escribe 1=5−2·2 y sustituye 2=7−5. Así 1=3·5−2·7.",
        "Sustituye 5=19−2·7 y 7=26−19. Sale 1=11·19−8·26. Multiplicar los dos coeficientes por 3 da una combinación para 3."
      ],
      "practica": "¿Qué enteros satisfacen 26x+19y=3 siguiendo esta identidad?",
      "respuesta": "x=−24, y=33.",
      "solucion": "26·(−24)+19·33=−624+627=3.",
      "reto": "Un registro afirma 35x+22y=1 con x=−5 e y=8. ¿Es válido? ¿Cómo obtendrías con él una representación de 12?",
      "modelo": "−175+176=1. Multiplica los coeficientes por 12 para obtener x=−60, y=96. La misma combinación ahora vale 12."
    },
    {
      "id": "familia",
      "actividades": [
        {
          "type": "numeric",
          "title": "Un recuento con límites",
          "prompt": "Una tienda necesita exactamente 84 piezas, en cajas de 6 o de 9. Ambas cantidades de cajas deben ser enteras y estrictamente positivas. ¿Cuántas parejas de cantidades sirven?",
          "answer": 4,
          "wrong": [
            {
              "v": 5,
              "why": "Una de las cinco parejas no negativas usa cero cajas de 9, lo que incumple el pedido."
            },
            {
              "v": 9,
              "why": "No sirve cualquier cantidad de cajas de 9: el resto debe ser divisible por 6."
            }
          ],
          "hint": "Divide la ecuación entre 3 y observa la paridad de la cantidad de cajas de 9.",
          "explain": "2x+3y = 28 exige y par. Como x e y son positivos, y puede valer 2, 4, 6 u 8; los correspondientes x son 11, 8, 5 y 2."
        }
      ],
      "title": "Recorrer todas las posibilidades",
      "pregunta": "Si añades cinco cajas de 3 unidades, ¿cuántas cajas de 5 debes quitar para conservar el total?",
      "opciones": [
        "Tres.",
        "Cinco."
      ],
      "diagnostico": "Se añaden 15 unidades, que equivalen a tres cajas de 5.",
      "idea": "Desde una solución de ax+by=c se obtienen todas como x=x₀+(b/d)t, y=y₀−(a/d)t, donde t es entero y d=mcd(a,b). El paso mínimo sale de dividir a y b por su divisor común.",
      "pasos": [
        "Para 3x+5y=30 toma (10,0). Puedes recorrer la familia como x=10−5t, y=3t. Con x,y≥0, t solo puede ser 0,1 o 2.",
        "Las soluciones son (10,0),(5,3),(0,6). Si dos representaciones difieren, sus diferencias cumplen 3Δx=−5Δy. Como 3 y 5 son coprimos, el salto en x debe ser múltiplo de 5."
      ],
      "practica": "¿Cuántas parejas estrictamente positivas dan 30 con esos dos tamaños?",
      "respuesta": "Una.",
      "solucion": "Solo (5,3) tiene las dos entradas mayores que cero.",
      "reto": "Con bolsas de 4 y 7 unidades se quieren 56. Se exige al menos una bolsa de cada tamaño. ¿Cuántas combinaciones hay?",
      "modelo": "Desde (14,0) la familia es (14−7t,4t). Para las dos entradas positivas solo t=1, que da siete bolsas de 4 y cuatro de 7.",
      widget: {kind:'graph',xmin:-1,xmax:11,ymin:-1,ymax:7,grid:1,axes:{xticks:2,yticks:2,xlabel:'cajas de 3',ylabel:'cajas de 5'},curves:[{f:x=>(30-3*x)/5,color:'blue'}],points:[0,5,10].map(x=>({x:()=>x,y:()=>(30-3*x)/5,color:'coral'})),label:'La recta 3x+5y=30 y sus tres puntos enteros no negativos.'}
    },
    {
      "id": "cuadrados",
      "actividades": [
        {
          "type": "multi",
          "title": "Un filtro que sí descarta",
          "prompt": "¿Cuáles de estas ecuaciones quedan descartadas solo por los restos de los cuadrados módulo 4? x e y son enteros.",
          "choices": [
            {
              "t": "x²+y² = 15",
              "ok": true
            },
            {
              "t": "x²+y² = 27",
              "ok": true
            },
            {
              "t": "x²+y² = 18",
              "why": "18 deja resto 2, que se obtiene sumando dos cuadrados impares."
            },
            {
              "t": "x²+y² = 20",
              "why": "20 deja resto 0, posible si los dos cuadrados tienen resto 0."
            }
          ],
          "explain": "Cada cuadrado deja resto 0 o 1. La suma solo puede dejar 0, 1 o 2. Los objetivos 15 y 27 dejan resto 3."
        }
      ],
      "title": "Descartar una ecuación por sus restos",
      "pregunta": "¿Qué resto deja el cuadrado de un impar al dividir entre cuatro?",
      "opciones": [
        "Uno.",
        "Tres."
      ],
      "diagnostico": "Los dos restos impares son 1 y 3. Sus cuadrados dejan resto 1.",
      "idea": "Una congruencia describe el resto tras dividir por un módulo. Si una ecuación entera no tiene solución para los restos en un módulo, tampoco tiene solución entera.",
      "pasos": [
        "Los cuadrados módulo 4 solo pueden ser 0 o 1. Al sumar dos cuadrados obtienes resto 0, 1 o 2.",
        "Por tanto x²+y²=31 no tiene solución entera: 31 deja resto 3. Pasar una prueba de restos no suele bastar para construir una solución."
      ],
      "practica": "¿Qué sucede con x²+y²=18?",
      "respuesta": "Existe solución, por ejemplo (3,3).",
      "solucion": "El resto 2 no lo impedía. El par 3,3 sí demuestra existencia.",
      "reto": "Para x²+y²=6, un alumno ve resto 2 módulo 4 y afirma que existe solución. Decide la cuestión.",
      "modelo": "Los cuadrados posibles no mayores que 6 son 0,1,4. Ninguna pareja suma 6. Pasar la prueba módulo 4 era necesario, pero insuficiente."
    },
    {
      "id": "ternas",
      "title": "Fabricar y reconocer ternas pitagóricas",
      "pregunta": "¿Cumplen 3,4,5 la relación a²+b²=c²? ¿La seguirán cumpliendo si duplicas las tres longitudes?",
      "opciones": [
        "Sí en ambos casos.",
        "Solo antes de duplicar."
      ],
      "diagnostico": "Al duplicar cada longitud, ambos miembros de la igualdad se multiplican por cuatro.",
      "idea": "Una terna pitagórica primitiva tiene lados enteros sin divisor común mayor que uno. Tomando m>n>0 coprimos y de distinta paridad, se obtiene la terna primitiva (m²−n², 2mn, m²+n²).",
      "pasos": [
        "Con m=3,n=2 obtienes 5,12,13. Comprueba 25+144=169. La identidad surge al desarrollar (m²+n²)².",
        "Para reconocer la terna a la inversa, con cateto impar a e hipotenusa c se tiene m²=(c+a)/2 y n²=(c−a)/2."
      ],
      "practica": "¿Qué parámetros generan 7,24,25?",
      "respuesta": "m=4, n=3.",
      "solucion": "Las mitades de 25+7 y de 25−7 son 16 y 9. Sus raíces son 4 y 3.",
      "reto": "Un plano marca catetos enteros 9 y 12 e hipotenusa 15. ¿Es una terna primitiva? ¿Qué terna básica y parámetros explican esas longitudes?",
      "modelo": "El divisor común es 3. Al dividir queda 3,4,5. La terna básica se obtiene con m=2,n=1 y luego se multiplican los tres lados por 3."
    }
  ]
});

course.examen.push(
{
  "leccion": "familia",
  "pregunta": "Se quieren pagar exactamente 105 unidades usando fichas de 5 y 7. Debe usarse al menos una ficha de cada clase. ¿Cuántas parejas de cantidades son posibles?",
  "solucion": "Si x e y son el número de fichas de 5 y de 7, 5x+7y=105 obliga a que y sea múltiplo de 5. Con las dos cantidades positivas, y puede valer 5 o 10 y x vale 14 o 7. Hay dos parejas.",
  "variante": "Cálculo",
  "respuesta": 2,
  "tol": 1e-06
},
{
  "leccion": "cuadrados",
  "pregunta": "El cuadrado de un entero impar menos el cuadrado de otro entero impar, ¿puede ser 20? Justifica tu respuesta para todos los enteros.",
  "solucion": "Todo cuadrado impar deja resto 1 módulo 8, porque (2k+1)²=4k(k+1)+1 y k(k+1) es par. La diferencia es múltiplo de 8, mientras que 20 deja resto 4.",
  "variante": "Justificación"
}
);
export default course;
