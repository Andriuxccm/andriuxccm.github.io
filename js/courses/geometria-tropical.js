import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "geometria-tropical",
  "title": "Álgebra y geometría tropical",
  "cover": "functions",
  "subject": "math",
  "tagline": "Cuando elegir el camino más barato se convierte en una operación algebraica.",
  "description": "Cambia las reglas de suma y producto. Descubre cómo aparecen caminos mínimos, polinomios a trozos y rectas con tres brazos.",
  capitulos:{
        "primero": "Costes, caminos y funciones",
        "segundo": "Empates de mínimo y cancelaciones",
        "corte": 3
      },
  "lessons": [
    {
      "id": "costes",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Dos rutas cuestan 4 y 7 antes de llegar al mismo cruce. Desde allí hay un único tramo que cuesta 3. ¿Cuál es el coste mínimo completo?",
        "answer": 7.0,
        "wrong": [
          {
            "v": 14.0,
            "why": "Las rutas iniciales son alternativas. Solo recorres una de ellas antes del último tramo."
          }
        ],
        "explain": "El mejor coste al cruce es min(4,7)=4. Añade el coste común del último tramo y resulta 4+3=7."
      }],
      "title": "Dos maneras de combinar trayectos",
      "idea": "En la convención tropical de mínimo, a⊕b significa min(a,b) y a⊗b significa a+b ordinario. La primera operación elige alternativas y la segunda encadena tramos.",
      "pregunta": "Si dos billetes alternativos cuestan 4 y 7 euros y solo comprarás uno, ¿cuál es el coste mínimo?",
      "opciones": [
        "4.",
        "11."
      ],
      "diagnostico": "Solo sumarías los costes si ambos tramos fueran obligatorios.",
      "pasos": [
        "Dos rutas alternativas de costes 5 y 2 dan 5⊕2=2. Si ambas continúan por un tramo de coste 3, el mejor precio completo es 2⊗3=5.",
        "También puedes alargar primero cada ruta y luego elegir: min(5+3,2+3)=5. Esta igualdad explica la distributividad."
      ],
      calculo: {"answer": 7},
      "practica": "¿Cuánto es (3⊕8)⊗4?",
      "respuesta": "7.",
      "solucion": "El mínimo es 3 y el tramo común añade 4.",
      "reto": "Una red permite ir directo por 11 o pasar por dos tramos de 4 y 6. ¿Qué coste mínimo obtienes y qué representa el 0 tropical multiplicativo?",
      "modelo": "La ruta indirecta cuesta 10 y gana. El número ordinario 0 es neutro para ⊗: añadir un tramo gratuito deja igual el coste."
    },
    {
      "id": "matrices",
      "title": "Encontrar caminos de dos tramos",
      "idea": "En matrices tropicales, la entrada (i,j) del producto es el mínimo sobre k de Aᵢₖ+Bₖⱼ. k recorre los lugares donde se puede cambiar de tramo. Un enlace ausente tiene coste +∞.",
      "pregunta": "Si el mejor primer tramo termina en una estación sin conexión al destino, ¿siempre sirve para la mejor ruta completa?",
      "opciones": [
        "No, hay que respetar la estación intermedia.",
        "Sí, basta con elegir cada tramo más barato por separado."
      ],
      "diagnostico": "Dos tramos solo se encadenan cuando comparten el punto intermedio.",
      "pasos": [
        "Desde A a los cambios X e Y cuesta 2 y 5. Desde X e Y al destino cuesta 8 y 1. Las opciones compatibles cuestan 10 y 6.",
        "El mínimo es 6. Tomar 2 y 1 daría 3, pero esos tramos corresponden a cambios diferentes y no forman un camino."
      ],
      calculo: {"answer": 6},
      "practica": "Desde P a X cuesta 3 y a Y cuesta 4. Desde X al final no hay enlace y desde Y cuesta 2. ¿Cuál es la respuesta?",
      "respuesta": "6.",
      "solucion": "La alternativa vía X tiene coste infinito en este modelo.",
      "reto": "Con cambios X e Y, los costes iniciales son 1 y 4 y los finales 8 y 5. Un registro dice coste mínimo 9. ¿Puedes deducir dónde se hizo el cambio?",
      "modelo": "No. Ambas opciones cuestan 9. El valor mínimo por sí solo no identifica un camino único."
    },
    {
      "id": "polinomios",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Para f(x)=min(2x,x+3), ¿en qué valor de x se produce el cambio de pendiente?",
        "answer": 3.0,
        "wrong": [
          {
            "v": 0.0,
            "why": "El cambio exige que ambos términos se igualen. En cero valen 0 y 3."
          }
        ],
        "explain": "Iguala 2x con x+3. La solución es x=3. A la izquierda domina la recta de pendiente 2 y a la derecha la de pendiente 1."
      }],
      "title": "Dibujar una expresión tropical",
      "idea": "Un polinomio tropical en una variable da el mínimo de varias rectas de pendientes enteras no negativas. En cada intervalo domina la recta que queda más baja.",
      "pregunta": "En esta aritmética, ¿x⊗x representa la parábola ordinaria x²?",
      "opciones": [
        "No, representa 2x.",
        "Sí, todo cuadrado dibuja una parábola."
      ],
      "diagnostico": "El producto tropical es la suma ordinaria.",
      "pasos": [
        "Considera f(x)=min(2x,x+1,4). Para x=0 domina 2x y para x=2 el mínimo es 3, dado por x+1. Los otros dos términos valen 4.",
        "Las piezas activas cambian en x=1 y x=3. La intersección de las rectas 2x y 4 en x=2 no es un cambio: ambas están sobre la recta activa."
      ],
      "practica": "¿Cuánto vale f(−1) y qué término lo da?",
      "respuesta": "−2, dado por 2x.",
      "solucion": "Los tres candidatos son −2, 0 y 4.",
      "reto": "Para g(x)=min(3x,x+2,8), ¿en qué puntos cambia la pendiente del gráfico?",
      "modelo": "A x=1 cambian 3x y x+2, ambos por debajo de 8. A x=6 se igualan x+2 y 8 por debajo de 3x. El cruce de 3x y 8 por sí solo no añade otro punto."
    },
    {
      "id": "recta",
      widget: {kind:'graph',equal:true,xmin:-3,xmax:3,ymin:-3,ymax:3,grid:1,axes:{xlabel:'x',ylabel:'y'},curves:[{param:{t0:0,t1:3,x:t=>t,y:t=>0},color:'blue'},{param:{t0:0,t1:3,x:t=>0,y:t=>t},color:'teal'},{param:{t0:0,t1:3,x:t=>-t,y:t=>-t},color:'coral'}],label:'Los tres brazos del lugar de empates de mínimo en min(0,x,y).'},
      "title": "Una recta con tres brazos",
      "idea": "La curva tropical de un polinomio es el lugar donde el mínimo se alcanza en al menos dos términos. Para min(0,x,y) aparecen tres semirrectas.",
      "pregunta": "Para (x,y)=(2,0), ¿cuántas entradas alcanzan el mínimo en min(0,x,y)?",
      "opciones": [
        "Dos.",
        "Una."
      ],
      "diagnostico": "La entrada fija 0 y el valor de y coinciden.",
      "pasos": [
        "Si empatan 0 y x, hace falta x=0 e y≥0. Si empatan 0 e y, hace falta y=0 y x≥0.",
        "Si empatan x e y, hace falta x=y≤0. En (0,0) se encuentran los tres brazos."
      ],
      "practica": "¿Está (−2,−2) sobre esa curva? ¿Y (−2,0)?",
      "respuesta": "Sí el primero. No el segundo.",
      "solucion": "En el primero hay dos mínimos −2. En el segundo hay uno solo.",
      "reto": "En la curva de min(2,x,y+1), ¿dónde se juntan los tres brazos?",
      "modelo": "Los tres términos deben valer 2. Se obtiene x=2 e y=1. Al sustituir se confirma el triple empate."
    },
    {
      "id": "valoraciones",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "La valoración de una serie es el menor exponente con coeficiente distinto de cero. ¿Cuál es la valoración de (t²+t⁵)+(−t²+3t⁴)?",
        "answer": 4.0,
        "wrong": [
          {
            "v": 2.0,
            "why": "Los términos de grado dos tienen signos opuestos. Comprueba qué sobrevive al sumarlos."
          }
        ],
        "explain": "Se cancelan t² y −t². Queda 3t⁴+t⁵. Su primer término no nulo tiene exponente 4."
      }],
      "title": "De exponentes a geometría",
      "idea": "La valoración v de una serie no nula es su menor exponente con coeficiente no nulo. En un producto las valoraciones se suman. En una suma, v(f+g)≥min(v(f),v(g)), tomando v(0)=+∞.",
      "pregunta": "En una serie de potencias, si sumas dos términos principales opuestos del mismo grado, ¿puede aumentar el primer exponente no nulo?",
      "opciones": [
        "Sí, si se cancelan.",
        "No, siempre gana el menor sin excepción."
      ],
      "diagnostico": "Los términos de igual exponente se combinan con sus coeficientes y pueden desaparecer.",
      "pasos": [
        "Si f=t²+t⁵ y g=−t²+t³, ambas valoraciones son 2. Al sumar quedan t³+t⁵ y la valoración sube a 3.",
        "Con exponentes iniciales distintos el término más bajo no puede cancelarse. Por eso un empate entre mínimos es necesario para que una suma de varios términos sea cero."
      ],
      "practica": "Si f empieza en t⁴ y g en t⁷, ¿en qué grado empieza su producto?",
      "respuesta": "En grado 11.",
      "solucion": "Multiplicar los primeros coeficientes no nulos produce un término en t¹¹.",
      "reto": "Un polinomio evaluado da tres series no nulas de valoraciones 1, 2 y 2. ¿Puede ser cero su suma? ¿Y bastaría cambiar la lista a 1,1,2 para asegurarlo?",
      "modelo": "Con 1,2,2 queda un único término del grado más bajo y la suma no es cero. Con 1,1,2 hay posibilidad de cancelación inicial, pero los coeficientes y los grados siguientes deciden si se anula todo."
    }
  ]
});
