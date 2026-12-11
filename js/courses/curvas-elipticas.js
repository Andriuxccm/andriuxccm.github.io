import {cursoRama} from '../topics/curso-rama.js';

const course=cursoRama({
  "id": "curvas-elipticas",
  "title": "Curvas elípticas y la ley de grupo",
  "cover": "curves",
  "subject": "math",
  "tagline": "De una cúbica lisa a sumar puntos y contar soluciones en un cuerpo finito.",
  "description": "Dibuja una cúbica, corta la curva con una recta y después reconstruye la misma operación en un reloj de restos. Distingue los casos donde la regla exige una tangente o el punto del infinito.",
  "lessons": [
    {
      "id": "suavidad",
      "title": "Cuándo una cúbica define una curva elíptica",
      "pregunta": "En y²=x³−x, ¿el punto (0,0) pertenece a la curva?",
      "opciones": [
        "Sí.",
        "No, porque ambas coordenadas son cero."
      ],
      "diagnostico": "Al sustituir, los dos miembros valen cero.",
      "idea": "En los reales, una ecuación corta de Weierstrass es y²=x³+ax+b. Con el punto del infinito O define una curva elíptica si 4a³+27b²≠0. Esto impide raíces repetidas en la cúbica y puntos singulares.",
      "pasos": [
        "Para y²=x³−x se tiene a=−1 y b=0. El criterio da −4, distinto de cero. Los tres ceros reales de x³−x son −1,0,1.",
        "Para y²=x³, a=b=0 y el criterio falla. En el origen se anulan ambas derivadas de y²−x³, una señal de singularidad."
      ],
      "practica": "¿Pasa el criterio y²=x³+1 sobre los reales?",
      "respuesta": "Sí.",
      "solucion": "a=0 y b=1 dan 27≠0. Que existan puntos con y=0 no implica que la curva sea singular.",
      "reto": "Un catálogo incluye y²=x³−3x+2 entre sus curvas elípticas reales. ¿Es correcta la clasificación? Encuentra el punto problemático.",
      "modelo": "4(−3)³+27·2²=−108+108=0. El polinomio es (x−1)²(x+2). El punto (1,0) es singular."
    },
    {
      "id": "cuerda",
      "title": "Sumar dos puntos distintos",
      "pregunta": "La recta que une P y Q corta la cúbica en un tercer punto R. En la regla usual, ¿la suma es R o su reflejo en el eje x?",
      "opciones": [
        "El reflejo de R.",
        "R directamente."
      ],
      "diagnostico": "Reflejar cambia el signo de y y conserva la ecuación de la curva.",
      "idea": "Para puntos con x₁≠x₂, calcula la pendiente m=(y₂−y₁)/(x₂−x₁). La suma tiene x₃=m²−x₁−x₂ e y₃=m(x₁−x₃)−y₁. Las fórmulas expresan intersección y reflexión.",
      "pasos": [
        "En y²=x³−x+1 toma P=(0,1), Q=(1,1). Ambos cumplen la ecuación. La pendiente es cero y x₃=−1.",
        "La recta horizontal corta también en (−1,1). Reflejar da P+Q=(−1,−1). Sustituye para comprobar que la suma sigue en la curva."
      ],
      "practica": "En esa misma curva suma (0,−1) y (1,−1).",
      "respuesta": "El resultado es (−1,1).",
      "solucion": "La pendiente vuelve a ser cero, el tercer corte es (−1,−1) y su reflejo cambia el signo de y.",
      "reto": "En y²=x³−x, dos puntos distintos son (−1,0) y (1,0). ¿Qué punto resulta al sumarlos? ¿Cambia al invertir el orden?",
      "modelo": "La recta es y=0 y su tercer corte es (0,0), que coincide con su reflejo. Invertir el orden deja la misma recta y la misma suma.",
      widget: {kind:'graph',xmin:-1.6,xmax:1.75,ymin:-2.1,ymax:2.1,equal:true,grid:1,axes:{xlabel:'x',ylabel:'y'},curves:[{f:x=>Math.sqrt(x**3-x+1),color:'blue'},{f:x=>-Math.sqrt(x**3-x+1),color:'blue'},{f:x=>1,color:'teal'}],points:[-1,0,1].map(x=>({x:()=>x,y:()=>1,color:'coral'})),label:'La cúbica y²=x³−x+1 y los tres cortes con la recta y=1.'}
    },
    {
      "id": "tangente",
      "actividades": [
        {
          "type": "numeric",
          "title": "Duplicar con pendiente negativa",
          "prompt": "En la curva real y² = x³−2x+1, se toma P = (0,1). ¿Cuál es la abscisa del punto 2P?",
          "answer": 1,
          "wrong": [
            {
              "v": -1,
              "why": "−1 es la pendiente de la tangente, no la abscisa del resultado."
            },
            {
              "v": 0,
              "why": "En este caso la tangente no es vertical. Su tercera intersección tiene una abscisa distinta de cero."
            }
          ],
          "hint": "La abscisa del doble es la pendiente al cuadrado menos dos veces la abscisa inicial.",
          "explain": "P cumple la ecuación. En P la pendiente es (3·0²−2)/(2·1) = −1. La abscisa del doble es (−1)²−2·0 = 1. La tangente y = 1−x da el tercer punto (1,0), que coincide con su reflejo."
        }
      ],
      "title": "Duplicar un punto",
      "pregunta": "Para P+P, ¿puedes calcular la pendiente de una cuerda tomando el cociente de dos diferencias nulas?",
      "opciones": [
        "No.",
        "Sí, la pendiente es cero."
      ],
      "diagnostico": "0/0 no determina un valor. Al acercarse los puntos la cuerda se convierte en tangente.",
      "idea": "Si y≠0, la derivada de la ecuación da 2y·dy/dx=3x²+a. Para duplicar P usa m=(3x²+a)/(2y) y luego las fórmulas de la cuerda con los dos puntos iguales.",
      "pasos": [
        "En y²=x³−x+1, P=(0,1) da m=−1/2 y x₃=1/4.",
        "La otra coordenada vale y₃=(−1/2)(−1/4)−1=−7/8. Comprueba 49/64=(1/4)³−1/4+1."
      ],
      "practica": "En y²=x³+1, ¿qué obtienes al duplicar P=(0,1)?",
      "respuesta": "(0,−1).",
      "solucion": "La pendiente tangente es cero y x₃=0. La regla de reflexión cambia 1 por −1.",
      "reto": "Sobre y²=x³−x+1, una persona afirma que el doble de (1,1) es (−1,1). Comprueba las dos coordenadas.",
      "modelo": "La pendiente es (3−1)/2=1. Se obtiene x₃=1−2=−1 e y₃=1·(1+1)−1=1. El resultado sí es correcto."
    },
    {
      "id": "infinito",
      "title": "Tratar los casos verticales",
      "pregunta": "¿Qué ocurre con la cuerda entre (2,y) y (2,−y) si y no es cero?",
      "opciones": [
        "Es vertical.",
        "Es horizontal."
      ],
      "diagnostico": "Las dos abscisas son iguales y las ordenadas son opuestas.",
      "idea": "A la cúbica se le añade un punto ideal O que actúa como elemento neutro. Una recta vertical encuentra ese punto en la descripción proyectiva. Así −(x,y)=(x,−y) y P+(−P)=O.",
      "pasos": [
        "En y²=x³−x el punto P=(1,0) es su propio inverso. La tangente es vertical y 2P=O.",
        "Con O+P=P, las sumas de copias de P alternan entre P para un número impar y O para un número par. A esto se le llama tener orden dos."
      ],
      "practica": "¿Es O el mismo punto que (0,0) en toda curva?",
      "respuesta": "No.",
      "solucion": "O es el punto añadido. Cuando (0,0) pertenece a la cúbica es un punto ordinario con coordenadas finitas.",
      "reto": "En y²=x³+1, se sabe que P=(0,1) y 2P=(0,−1). ¿Qué son 3P y 5P?",
      "modelo": "Como 2P=−P, se obtiene 3P=O. Entonces 5P=3P+2P=(0,−1)."
    },
    {
      "id": "finito",
      "actividades": [
        {
          "type": "multi",
          "title": "Sumandos que se anulan",
          "prompt": "En y² = x³−x sobre el cuerpo de cinco elementos, ¿cuáles de estos puntos son su propio inverso bajo la ley del grupo?",
          "choices": [
            {
              "t": "(1,0)",
              "ok": true
            },
            {
              "t": "(4,0)",
              "ok": true
            },
            {
              "t": "(2,1)",
              "why": "Es un punto de la curva y su inverso es (2,4)."
            },
            {
              "t": "(3,2)",
              "why": "Su inverso es (3,3), ya que −2 equivale a 3 módulo 5."
            }
          ],
          "explain": "Negar un punto afín conserva x y cambia y por −y. Para que y = −y módulo 5 se necesita y = 0. En las opciones, (1,0) y (4,0) satisfacen la ecuación y la condición."
        }
      ],
      "title": "Llevar la curva a un reloj de cinco posiciones",
      "pregunta": "Módulo 5, ¿cuántas soluciones tiene y²=4?",
      "opciones": [
        "Dos, y=2 e y=3.",
        "Solo y=2."
      ],
      "diagnostico": "3²=9 también deja resto 4.",
      "idea": "Sobre el cuerpo finito de cinco elementos todas las operaciones se hacen módulo 5. Los cuadrados de 0,1,2,3,4 son 0,1,4,4,1. Se cuentan los puntos afines y después se añade O. El criterio de lisura debe comprobarse también módulo 5.",
      "pasos": [
        "Para y²=x³−x, el lado derecho toma los restos 0,0,1,4,0 al recorrer x=0,1,2,3,4. Es una curva lisa porque −4 no es cero módulo 5.",
        "Hay respectivamente 1,1,2,2,1 soluciones en y. Son 7 puntos finitos y 8 al incluir O."
      ],
      "practica": "En esta curva sobre el cuerpo de cinco elementos, ¿cuántos puntos finitos tienen orden dos?",
      "respuesta": "Tres.",
      "solucion": "Los puntos con y=0 son (0,0),(1,0),(4,0). Cada uno es su propio inverso.",
      "reto": "Cuenta los puntos de y²=x³+1 sobre el cuerpo de cinco elementos, incluido O. ¿Qué comprobación previa hace falta para llamarla elíptica?",
      "modelo": "El criterio da 27≡2, distinto de cero. Los restos del lado derecho son 1,2,4,3,0. Admiten 2,0,2,0,1 ordenadas. Con O el total es 6."
    }
  ]
});

course.examen.push(
{
  "leccion": "finito",
  "pregunta": "Sobre el cuerpo de siete elementos se propone y²=x³−x. ¿Cuántas soluciones finitas hay, excluyendo el punto O?",
  "solucion": "Los cuadrados módulo 7 son 0,1,2 y 4. Al recorrer x=0,1,2,3,4,5,6, el lado derecho deja restos 0,0,6,3,4,1,0. Hay respectivamente 1,1,0,0,2,2,1 valores posibles de y. En total son siete.",
  "variante": "Cálculo",
  "respuesta": 7,
  "tol": 1e-06
},
{
  "leccion": "infinito",
  "pregunta": "Sobre la curva real y²=x³−x se anota una suma igual a O formada por dos puntos finitos con abscisas distintas. ¿Puede ser correcto ese registro?",
  "solucion": "No. Para dos puntos finitos con distintas abscisas la cuerda tiene pendiente finita y la suma es un punto finito. La suma O exigiría que los puntos fueran inversos, con la misma abscisa.",
  "variante": "Justificación"
}
);
export default course;
