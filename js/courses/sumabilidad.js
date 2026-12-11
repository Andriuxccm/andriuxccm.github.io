import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "sumabilidad",
  "title": "Series infinitas y métodos de sumabilidad",
  "cover": "series",
  "subject": "math",
  "tagline": "Cuando las sumas parciales oscilan, ¿qué información conservan sus promedios?",
  "description": "Empieza con pagos y devoluciones de una moneda. Investiga convergencia ordinaria, medias de Cesàro, amortiguación de Abel y los límites de cada método.",
  "lessons": [
    {
      "id": "sumas",
      "title": "Saldos tras cada pago",
      "idea": "Una serie se estudia mediante sus sumas parciales. Sₙ es el saldo después de los primeros n términos. Converger significa que todos los saldos suficientemente tardíos se acercan tanto como se quiera al mismo número.",
      "pregunta": "¿Sumar sucesivamente 1, −1, 1, −1 produce saldos cada vez más cercanos a un único número?",
      "opciones": [
        "No, los saldos alternan entre 1 y 0.",
        "Sí, porque cada pareja suma cero."
      ],
      "diagnostico": "Agrupar por parejas oculta lo que ocurre después de un número impar de pagos.",
      "pasos": [
        "Anota los saldos de los cuatro primeros pagos: 1, 0, 1, 0.",
        "Los índices pares dan siempre cero. Los impares dan siempre uno. Estas dos subsecuencias no comparten límite."
      ],
      "practica": "¿Qué pasa con los saldos si los pagos son 1, 0, 0, 0…?",
      "respuesta": "Convergen a 1.",
      "solucion": "Todos los saldos desde el primer pago valen 1.",
      "reto": "Una sucesión de pagos deja saldo 2 los días pares y 2+1/n el día impar n. ¿Existe un saldo límite?",
      "modelo": "Sí, 2. La desviación máxima respecto de 2 a partir del día N es como mucho 1/N y puede hacerse arbitrariamente pequeña."
    },
    {
      "id": "medias",
      widget: {kind:'graph',xmin:0,xmax:12,ymin:-0.2,ymax:1.2,grid:1,gridY:0.25,axes:{xlabel:'n',ylabel:'valor'},label:'Saldos alternos en azul y sus medias en coral.',points:Array.from({length:12},(_,i)=>i+1).flatMap(n=>[{x:()=>n,y:()=>n%2,color:'blue'},{x:()=>n,y:()=>Math.ceil(n/2)/n,color:'coral'}])},
      "title": "Promediar los saldos",
      "idea": "La media de Cesàro σₙ es (S₁+…+Sₙ)/n. Se promedian los saldos acumulados. Si las medias convergen, su límite es la suma de Cesàro.",
      "pregunta": "Si los saldos alternan 1 y 0, ¿qué media dan los primeros cien?",
      "opciones": [
        "0,5",
        "0"
      ],
      "diagnostico": "Hay cincuenta unos entre cien saldos.",
      "pasos": [
        "Con 2k saldos hay k unos y k ceros. Al dividir por 2k sale 1/2.",
        "Con 2k+1 saldos hay k+1 unos. La media (k+1)/(2k+1) también tiende a 1/2."
      ],
      calculo: {"answer": 4},
      "practica": "Si los saldos se alternan entre 6 y 2, ¿cuál es el límite de sus medias?",
      "respuesta": "4.",
      "solucion": "Cada pareja aporta 8. Un último saldo aislado cambia la media en una cantidad que tiende a cero.",
      "reto": "Los saldos repiten 3, 0, 0, 3, 0, 0… ¿Qué dirías a quien publica «el saldo se estabiliza en 1»?",
      "modelo": "El saldo no se estabiliza: reaparecen 3 y 0. Su promedio tiende a 1, porque cada bloque de tres aporta 3 y un bloque incompleto pesa cada vez menos."
    },
    {
      "id": "abel",
      actividades: [
        {
          "type": "mcq",
          "title": "Una pausa entre pagos",
          "prompt": "Una serie repite el bloque 1, 0, −1, 0. Al sumar con el peso rⁿ desde n=0 y llevar r a 1 por debajo, ¿qué valor resulta?",
          "choices": [
            {
              "t": "1/2",
              "ok": true
            },
            {
              "t": "0",
              "why": "Cada bloque sin pesos suma 0, pero el límite se toma después de sumar la serie ponderada para r<1."
            },
            {
              "t": "1",
              "why": "El primer pago no es el único que cuenta: la resta reaparece con peso r²."
            }
          ],
          "explain": "La serie ponderada es 1−r²+r⁴−r⁶+…=1/(1+r²). Al acercarse r a 1 su límite es 1/2."
        }
      ],
      "title": "Dar menos peso al futuro",
      "idea": "La suma de Abel parte de F(r)=a₀+a₁r+a₂r²+… y examina qué ocurre al acercar r a 1 desde abajo. Primero se suma con r fijo.",
      "pregunta": "Para 0<r<1, ¿qué sucede con el peso rⁿ de los términos muy tardíos?",
      "opciones": [
        "Se aproxima a cero.",
        "Se aproxima a uno."
      ],
      "diagnostico": "Cada potencia multiplica de nuevo por un número menor que uno.",
      "pasos": [
        "Para los términos 1,−1,1,−1,… resulta la geométrica 1−r+r²−…=1/(1+r).",
        "Al acercar r a 1 desde abajo el valor tiende a 1/2. Sustituir r=1 antes de sumar volvería a la serie oscilante."
      ],
      calculo: {"answer": 1},
      "practica": "Para 2,−2,2,−2,… ¿qué valor resulta al amortiguar y luego quitar la amortiguación?",
      "respuesta": "1.",
      "solucion": "F(r)=2/(1+r), cuyo límite por la izquierda en 1 es 1.",
      "reto": "Un sensor emite 1,−2,1 y después solo ceros. ¿Qué valor da el procedimiento de Abel? ¿Coincide con el saldo final?",
      "modelo": "F(r)=1−2r+r²=(1−r)² tiende a cero. La suma finita también vale cero."
    },
    {
      "id": "limites",
      "title": "Cuándo falla el procedimiento",
      "idea": "Un método de sumabilidad extiende ciertas sumas. Sus condiciones y la clase de series a las que se aplica importan.",
      "pregunta": "Si cada pago es 1, ¿el simple hecho de promediar los saldos produce un límite finito?",
      "opciones": [
        "No.",
        "Sí, porque todos los pagos son iguales."
      ],
      "diagnostico": "Lo que se promedia crece: los saldos son 1,2,3,…",
      "pasos": [
        "Para pagos constantes 1, la media de los primeros n saldos es (n+1)/2. Crece sin cota.",
        "La suma amortiguada es 1/(1−r). También crece sin cota al acercarse r a 1."
      ],
      "practica": "Si unos pocos saldos iniciales se alteran y después la lista de saldos vuelve a ser idéntica, ¿cambia el límite de sus medias?",
      "respuesta": "No.",
      "solucion": "La diferencia entre las medias es una constante dividida por n para todo n suficientemente grande.",
      "reto": "Una contable añade un pago extra inicial de 10 y deja todos los pagos posteriores iguales. ¿Se conserva el límite de las medias de saldos?",
      "modelo": "Cada saldo posterior aumenta en 10. Si el límite existía aumenta en 10. Cambiar un pago no equivale a cambiar solo un saldo."
    },
{
  "id": "regularidad",
  "title": "Por qué un promedio respeta un límite",
  "idea": "Un método de sumabilidad es regular cuando conserva las sumas de las series convergentes. Para las medias de Cesàro basta estudiar qué pasa cuando los saldos Sₙ se aproximan a un valor S.",
  "pregunta": "Una sucesión de saldos empieza en un millón y luego todos sus valores son exactamente 2. ¿Se acercan sus medias a 2?",
  "opciones": [
    "Sí, aunque muy despacio al principio.",
    "No, el primer millón cambia el límite de forma permanente."
  ],
  "diagnostico": "Un dato fijo ocupa una fracción 1/n del promedio después de n observaciones.",
  "pasos": [
    "Separa una lista en un tramo inicial fijo y una cola donde todos los saldos están a menos de ε de S. La contribución total del tramo fijo al error medio se divide entre n.",
    "La cola aporta un error medio de magnitud a lo sumo ε porque cada término está dentro de ese margen. Al crecer n, el primer término desaparece y ε podía elegirse tan pequeño como se quisiera."
  ],
  "practica": "Los primeros tres saldos son 100 y los demás son 4. ¿Cuánto se aparta de 4 la media tras n≥3 saldos?",
  "respuesta": "288/n.",
  "solucion": "Cada uno de los tres primeros saldos aporta un exceso de 96. La suma total del exceso es 288.",
  "reto": "Una sucesión de saldos tiende a 5 y un programa informa que sus medias convergen a 3. ¿Pueden ser ciertos ambos límites bajo la media aritmética ordinaria de todos los saldos?",
  "modelo": "No. Una vez fijada una cola arbitrariamente próxima a 5, su peso domina el promedio y el peso del comienzo tiende a cero. Hay que revisar los datos, los pesos o la conclusión de convergencia."
}
  ]
});
