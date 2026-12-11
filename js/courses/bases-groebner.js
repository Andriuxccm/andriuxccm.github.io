import {cursoRama} from '../topics/curso-rama.js';

const course=cursoRama({
  "id": "bases-groebner",
  "title": "Bases de Gröbner",
  "cover": "algebra",
  "tagline": "Cómo decidir si una ecuación se deduce de otras.",
  "description": "Aprende a ordenar términos, dividir polinomios en varias letras y eliminar incógnitas. Trabajaremos con coeficientes racionales.",
  "subject": "math",
  "lessons": [
    {
      "id": "orden",
      "title": "Elegir un término líder",
      "idea": "Un monomio es un producto como x²y³. Su par de exponentes es (2,3). Un orden monomial permite escoger un término líder, respeta la multiplicación y no admite descensos infinitos.",
      "pregunta": "Con orden lexicográfico x antes que y, ¿qué monomio tiene prioridad: x o y⁹?",
      "opciones": [
        "x.",
        "y⁹."
      ],
      "diagnostico": "En este orden se compara primero el exponente de x, independientemente del grado total.",
      "pasos": [
        "Compara x²y y xy⁵ por sus exponentes de x: 2 gana a 1. Si ambos tienen el mismo exponente de x, mira el de y.",
        "En 3xy−2x²y+y⁸ el monomio líder es x²y y el término líder completo es −2x²y. Cambiar el orden puede cambiar el líder."
      ],
      "practica": "¿Cuál es el líder de x³+y⁴ si ordenas primero por grado total?",
      "respuesta": "y⁴.",
      "solucion": "Su grado 4 supera el grado 3 de x³.",
      "reto": "Un informe da x² como líder de x²+y³ y otro da y³. ¿Se contradicen necesariamente?",
      "modelo": "No. El orden lexicográfico con x primero da x². Cualquier orden que priorice el grado total da y³. Hay que conocer el orden elegido.",
      "widget": {kind:'figure',w:450,h:165,label:"Exponentes de los monomios líderes en una cuadrícula.",draw:({s})=>[[0, 0, "1"], [1, 0, "x"], [2, 0, "x²"], [0, 1, "y"], [1, 1, "xy"], [2, 1, "x²y"]].flatMap(([col,row,text])=>[s('rect',{x:18+col*140,y:18+(1-row)*70,width:126,height:52,rx:9,fill:row?'var(--teal-soft)':'var(--blue-soft)',stroke:row?'var(--teal)':'var(--blue)','stroke-width':2}),s('text',{x:81+col*140,y:51+(1-row)*70,'text-anchor':'middle',fill:'var(--ink)','font-size':18,text})])}
    },
    {
      "id": "division",
      "title": "Reducir un monomio cada vez",
      "idea": "Para reducir un término líder, cada exponente del divisor debe caber en el del término. Resta el múltiplo del divisor que cancela ese término.",
      "pregunta": "¿Puede x²y dividir exactamente a xy⁴ como monomios de un polinomio?",
      "opciones": [
        "No.",
        "Sí, porque el segundo tiene mayor grado total."
      ],
      "diagnostico": "El exponente de x del dividendo es solo 1. Necesitarías una potencia negativa de x.",
      "pasos": [
        "Divide x²+y por x−y con orden lexicográfico y x primero. Resta x(x−y) para obtener xy+y.",
        "Resta y(x−y). Queda y²+y. Ninguno de sus términos es divisible por x, de modo que ya es resto."
      ],
      "practica": "Reduce x²−y² con el mismo divisor.",
      "respuesta": "El resto es cero.",
      "solucion": "El cociente es x+y, pues (x+y)(x−y)=x²−y².",
      "reto": "En Q[x,y] se impone x=y+1. ¿Qué expresión solo en y representa x²−2x? ¿Es idénticamente cero con esa restricción?",
      "modelo": "(y+1)²−2(y+1)=y²−1. No se anula para todos los y admisibles, aunque sí para y=1 o −1."
    },
    {
      "id": "choque",
      "actividades": [
        {
          "type": "multi",
          "title": "Cierra un conflicto de reducción",
          "prompt": "Con orden lexicográfico x > y, toma f = x²−y y g = xy−2. Al formar yf−xg, ¿qué afirmaciones son correctas?",
          "choices": [
            {
              "t": "Desaparece el término x²y.",
              "ok": true
            },
            {
              "t": "Queda 2x−y².",
              "ok": true
            },
            {
              "t": "Queda x−y porque basta restar los polinomios originales.",
              "why": "Para cancelar los líderes x² y xy, primero deben llevarse al mismo múltiplo."
            },
            {
              "t": "El resultado es cero porque ambos términos líderes se cancelan.",
              "why": "Los términos de menor orden, −y² y +2x, no se cancelan entre sí."
            }
          ],
          "explain": "yf = x²y−y² y xg = x²y−2x. Al restar el segundo del primero, el signo de −2x se invierte."
        }
      ],
      "title": "Resolver dos reducciones que compiten",
      "idea": "Para polinomios mónicos f y g, toma el mínimo común múltiplo L de sus monomios líderes. El polinomio S=(L/LM(f))f−(L/LM(g))g cancela el conflicto en L. LM significa monomio líder.",
      "pregunta": "Si dos divisores tienen el mismo término líder, ¿su diferencia puede revelar una regla más corta?",
      "opciones": [
        "Sí, sus líderes se cancelan.",
        "No, sus diferencias quedan fuera del ideal."
      ],
      "diagnostico": "Un ideal contiene las diferencias de sus elementos.",
      "pasos": [
        "Con f=x²−y y g=xy−1, los líderes son x² y xy. L=x²y. Calcula yf−xg=x−y².",
        "Sin ese nuevo divisor, x−y² no puede reducirse con los dos líderes antiguos. El algoritmo de Buchberger añade el resto no nulo y revisa los nuevos pares."
      ],
      "practica": "Para f=x−y y g=x−1, ¿qué diferencia elimina x?",
      "respuesta": "1−y.",
      "solucion": "Sus líderes son ambos x y f−g=1−y.",
      "reto": "Las relaciones son x²=y y xy=1. Dos reducciones de x²y terminan respectivamente en y² y x. ¿Qué condición adicional debe satisfacer cualquier solución?",
      "modelo": "Las dos expresiones representan el mismo x²y. Por tanto x=y². Es una consecuencia de las relaciones originales, aunque no apareciera al comienzo."
    },
    {
      "id": "pertenencia",
      "actividades": [
        {
          "type": "numeric",
          "title": "Un resto constante",
          "prompt": "En Q[x,y] usa la base de Gröbner {x−y, y²−2} con orden lexicográfico x > y. ¿Qué constante queda al reducir x² + xy + y²?",
          "answer": 6,
          "wrong": [
            {
              "v": 0,
              "why": "Las relaciones hacen que cada uno de los tres sumandos represente 2. Ninguno se anula."
            },
            {
              "v": 4,
              "why": "Revisa los tres términos: al sustituir x por y, también xy se convierte en y²."
            }
          ],
          "hint": "Elimina primero toda aparición de x. Después reduce las potencias de y.",
          "explain": "x se reduce a y, así que los tres términos suman 3y². Al reducir y² a 2 queda 6."
        }
      ],
      "title": "Leer correctamente un resto",
      "idea": "Una base de Gröbner tiene líderes que generan todo el ideal de monomios líderes. Para un orden fijado, el resto completamente reducido es entonces único. Un elemento está en el ideal exactamente cuando ese resto es cero.",
      "pregunta": "¿Un resto distinto de cero ante una lista cualquiera de generadores descarta automáticamente la pertenencia al ideal?",
      "opciones": [
        "No.",
        "Sí."
      ],
      "diagnostico": "La lista puede omitir líderes necesarios para reducir ese elemento.",
      "pasos": [
        "Para el ideal (x−y,y²), con orden lexicográfico y x primero, los líderes x e y² son coprimos. Este conjunto es una base de Gröbner.",
        "Reduce xy: al restar y(x−y) queda y²; al restar el segundo generador queda cero. En cambio x se reduce a y, que es irreducible."
      ],
      "practica": "¿Qué clase representa x²+x en ese cociente?",
      "respuesta": "La de y.",
      "solucion": "Sustituye x por y y después reduce y² a cero.",
      "reto": "En Q[x,y]/(x−y,y²), alguien concluye que y=0 porque y²=0. ¿Qué decide la forma normal de y?",
      "modelo": "Su forma normal es y, distinta de cero. Es una clase no nula cuyo cuadrado es cero. Los valores en puntos ordinarios no detectan por sí solos esta diferencia."
    },
    {
      "id": "eliminar",
      "title": "Pasar de dos incógnitas a una",
      "idea": "Un orden de eliminación permite obtener ecuaciones solo en las variables que quedan. Con orden lexicográfico y x primero, los elementos de la base sin x generan el ideal de eliminación en y.",
      "pregunta": "Si ya sabes x=y², ¿qué relación en y se deduce de xy=1?",
      "opciones": [
        "y³=1.",
        "y²=1."
      ],
      "diagnostico": "En xy todavía hay un factor y además de los dos de x.",
      "pasos": [
        "Para x²−y y xy−1 aparece x−y² y luego y³−1. El sistema triangular x=y², y³=1 cumple las dos ecuaciones originales.",
        "Sobre los reales la única raíz de y³=1 es 1, con x=1. Sobre los complejos hay tres raíces distintas y un x asociado a cada una."
      ],
      "practica": "¿Cuántas parejas reales satisfacen x=y² y y³=−8?",
      "respuesta": "Una: (4,−2).",
      "solucion": "La función cubo es estrictamente creciente en los reales.",
      "reto": "Para x²−y=0, xy−1=0 se anuncian tres soluciones reales porque el polinomio de eliminación tiene grado tres. ¿Qué falta comprobar?",
      "modelo": "El grado no cuenta raíces reales. y³−1=(y−1)(y²+y+1), cuyo segundo factor no tiene raíces reales. Solo queda (1,1)."
    }
  ]
});
course.examen.push({
  "leccion": "eliminar",
  "pregunta": "Un sistema real cumple x=y² e xy=8. ¿Cuánto vale x?",
  "respuesta": 4,
  "solucion": "Se tiene y³=8 y por tanto y=2. Al sustituir en x=y² resulta 4.",
  "variante": "Cálculo independiente"
});
export default course;
