import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "varias-variables-complejas",
  "title": "Análisis de varias variables complejas",
  "subject": "math",
  "cover": "complex",
  "tagline": "De dos entradas complejas a las condiciones de holomorfía.",
  "description": "Aprende a interpretar un punto de dos coordenadas complejas, probar derivadas, encontrar regiones de convergencia y reconocer singularidades.",
  "lessons": [
    {
      "id": "dominios",
      "title": "Mover dos coordenadas independientes",
      "idea": "Un punto de ℂ² es una pareja (z,w) de números complejos. Un polidisco de radios r y s centrado en cero permite variar ambas coordenadas independientemente dentro de sus respectivos discos.",
      "pregunta": "Si z puede ser 1+i y w puede ser 2−i, ¿cuántas coordenadas reales has especificado?",
      "opciones": [
        "Cuatro.",
        "Dos."
      ],
      "diagnostico": "Cada número complejo incluye una parte real y otra imaginaria.",
      "pasos": [
        "Escribe z=x+iy y w=u+iv.",
        "En el polidisco de radios 2 y 3 comprueba las dos condiciones por separado: magnitud de z menor que 2 y de w menor que 3.",
        "Para (1+i,2−i), las magnitudes son √2 y √5. Las dos entran."
      ],
      "practica": "¿Está (i,3i) en el polidisco abierto de radios 2 y 3?",
      "respuesta": "No, está en la frontera.",
      "solucion": "La primera magnitud es 1, que sí es menor que 2. La segunda es exactamente 3 y el polidisco abierto exige desigualdad estricta.",
      "reto": "Un explorador puede elegir por separado dos coordenadas complejas de magnitud menor que 1. Afirma que todos sus puntos satisfacen la desigualdad estricta «la suma de los cuadrados de ambas magnitudes es menor que 1». ¿Es correcto?",
      "modelo": "No. Las dos coordenadas reales 0,9 y 0,9 cumplen las cotas independientes, pero la suma de cuadrados es 1,62. Se están confundiendo el polidisco y la bola euclídea.",
      "widget": {kind:'graph',xmin:-1.6,xmax:1.6,ymin:-1.6,ymax:1.6,grid:.5,axes:{xlabel:'z real',ylabel:'w real'},curves:[{f:x=>Math.abs(x)<=1?Math.sqrt(1-x*x):NaN,color:'blue'},{f:x=>Math.abs(x)<=1?-Math.sqrt(1-x*x):NaN,color:'blue'},{f:x=>Math.abs(x)<=1?1:NaN,color:'teal'},{f:x=>Math.abs(x)<=1?-1:NaN,color:'teal'}],readout:()=>'Corte real de la bola unidad (azul). La franja entre las dos líneas verdes, limitada además a −1 < z < 1, es el corte del polidisco.'}
    },
    {
      "id": "derivada",
      "title": "La mejor aproximación lineal compleja",
      "idea": "Para una función holomorfa el cambio pequeño se aproxima mediante una aplicación lineal sobre ℂ. En dos coordenadas, ese primer cambio tiene la forma Ah+Bk.",
      "pregunta": "Si f(z,w)=zw y solo cambia z, ¿qué factor multiplica al incremento h?",
      "opciones": [
        "El valor actual de w.",
        "El valor actual de z."
      ],
      "diagnostico": "Al fijar w, la fórmula es la de multiplicar z por una constante.",
      "pasos": [
        "Escribe (z+h)(w+k)−zw=wh+zk+hk.",
        "Los dos primeros términos son lineales en los incrementos h y k. El último contiene dos incrementos.",
        "Cerca de (1,2), el primer cambio es 2h+k. Con h=k=0,01 el residuo es 0,0001."
      ],
      "practica": "Para f(z,w)=z²+w², ¿cuál es el término lineal del cambio en (1,i)?",
      "respuesta": "2h+2ik.",
      "solucion": "Expande (1+h)²+(i+k)² y resta 1²+i². Quedan 2h+2ik+h²+k². Descarta los términos cuadráticos para la aproximación de primer orden.",
      "reto": "Un modelo propone que la función f(z,w)=z+conjugado(w) tiene derivada compleja lineal en el origen. ¿Pueden existir los coeficientes de esa aproximación?",
      "modelo": "El cambio en la segunda coordenada real k da k, de modo que el coeficiente debería valer 1. Pero un cambio k=it da −it, mientras ese coeficiente predeciría it. El error no es de orden menor que el incremento."
    },
    {
      "id": "series",
      actividades: [
        {
          "type": "mcq",
          "title": "Convergencia con fases",
          "prompt": "En la serie 1+zw+(zw)²+… tomas z=2i y w=i/4, donde i²=−1. ¿Cuál es la suma?",
          "choices": [
            {
              "t": "Diverge porque la magnitud de z es 2.",
              "why": "La potencia afecta al producto zw. Lo que decide la convergencia es la magnitud de ese producto."
            },
            {
              "t": "2/3",
              "ok": true
            },
            {
              "t": "2",
              "why": "La magnitud de la razón es 1/2, pero la razón misma es −1/2. Su signo cambia la suma."
            }
          ],
          "explain": "La razón es (2i)(i/4)=−1/2. Como su magnitud es menor que 1, la suma es 1/(1+1/2)=2/3."
        }
      ],
      "title": "Series dobles y dominios de convergencia",
      "idea": "Una serie en z y w puede depender de sus tamaños por separado o del producto. La forma de los términos decide qué región aparece.",
      "pregunta": "En 1+zw+(zw)²+…, si el producto vale 1/2, ¿podría crecer la sucesión de términos porque z sea grande?",
      "opciones": [
        "No: cada término siguiente es la mitad del anterior.",
        "Sí: basta que z supere 1."
      ],
      "diagnostico": "La razón geométrica es el producto completo, no uno solo de sus factores.",
      "pasos": [
        "Llama q=zw. La suma parcial hasta la potencia N es (1−q⁽ᴺ⁺¹⁾)/(1−q) cuando q≠1.",
        "Si la magnitud de q es menor que 1, el numerador tiende a 1. La suma es 1/(1−zw).",
        "Con z=2 y w=1/4, resulta q=1/2 y la suma es 2."
      ],
      "practica": "¿Converge la serie cuando z=i y w=i?",
      "respuesta": "No.",
      "solucion": "El producto es −1. Sus potencias alternan entre 1 y −1. El término general no tiende a cero, condición necesaria para converger.",
      "reto": "Una fórmula asigna −1 al punto (2,1) mediante F=1/(1−zw). ¿Se obtiene ese valor sumando allí la serie 1+zw+(zw)²+…?",
      "modelo": "No. La expresión racional sí está definida, pero los términos de esa serie son 1,2,4,… y no tienden a cero. La función puede existir fuera de la región donde la serie la representa."
    },
    {
      "id": "cauchy",
      "title": "Recuperar coeficientes por dos contornos",
      "idea": "La fórmula integral de Cauchy en un polidisco se obtiene aplicando la fórmula de una variable dos veces. Sobre los círculos unidad con orientación antihoraria, integrar una potencia solo conserva el exponente −1.",
      "pregunta": "Sobre dos círculos unidad, ¿qué término se conserva al integrar f(z,w)/(z²w³) en ambas variables?",
      "opciones": [
        "El término z·w² de f.",
        "El término z²w³ de f."
      ],
      "diagnostico": "Para sobrevivir, en el integrando debe quedar z elevado a −1 y w elevado a −1.",
      "pasos": [
        "Expande f=3+5zw²+7z²w.",
        "Divide cada término entre z²w³. Solo el central queda como 5/(zw).",
        "Al integrar y dividir por (2πi)² obtienes 5. En términos de derivadas es el coeficiente de Taylor, que incluye los factoriales."
      ],
      calculo: {"answer": 2},
      "practica": "Para f=2z²w³−4zw+1, se divide entre z³w⁴ y se integra con la misma normalización. ¿Qué sale?",
      "respuesta": "2.",
      "solucion": "El denominador selecciona el coeficiente de z²w³. Los términos restantes tienen en al menos una variable una potencia diferente de −1 y desaparecen al integrar.",
      "reto": "Una función holomorfa cerca del polidisco cerrado tiene coeficiente 6 en z²w³. ¿Cuánto vale en el origen la derivada mixta de orden dos en z y tres en w?",
      "modelo": "La derivación elimina los exponentes y produce los factoriales 2! y 3!. En el origen el resultado es 2 × 6 × 6=72."
    },
    {
      "id": "singularidades",
      "title": "Agujeros y conjuntos de ceros",
      "idea": "El teorema de extensión de Hartogs implica que una función holomorfa en una bola perforada de ℂ² se extiende al punto eliminado. La hipótesis exige que falte solo ese punto y que la función sea holomorfa en el resto.",
      "pregunta": "Si f=1/z en dos variables, ¿falla únicamente en (0,0)?",
      "opciones": [
        "Falla en cada punto con z=0.",
        "Falla solo si las dos coordenadas son cero."
      ],
      "diagnostico": "El denominador ignora w.",
      "pasos": [
        "Escribe tres puntos prohibidos: (0,0), (0,1/2) y (0,i/3).",
        "En cualquier bola pequeña alrededor del origen siguen faltando puntos distintos del origen.",
        "La singularidad de 1/z no cumple la hipótesis del punto aislado. En una variable sí existe un polo aislado como 1/z."
      ],
      "practica": "¿Cuáles son los puntos prohibidos por la expresión 1/(z−w)?",
      "respuesta": "Todos los pares con z=w.",
      "solucion": "Iguala a cero el denominador. Puedes tomar cualquier número complejo a y formar el punto (a,a). Así se ve que el conjunto problemático es toda una recta compleja.",
      "reto": "En una bola de ℂ² un programa elimina solo el origen y anuncia una función holomorfa en el resto con valores que crecen sin límite al acercarse a ese punto. ¿Son compatibles ambas afirmaciones?",
      "modelo": "No. Hartogs permite extenderla holomórficamente al origen. La extensión es continua allí y, por tanto, acotada en un entorno suficientemente pequeño. Alguna hipótesis del anuncio debe fallar."
    },
    {
      "id": "identidad",
      "title": "Cuándo los datos determinan una función",
      "idea": "En una variable compleja, una función holomorfa en un dominio conexo que se anula en un conjunto con un punto de acumulación dentro del dominio es idénticamente nula. En varias variables debes mirar en qué direcciones se acumulan los puntos.",
      "pregunta": "Un sensor mide f(z,w)=w en todos los puntos (z,0). ¿Observará siempre cero?",
      "opciones": [
        "Sí, aunque f pueda valer algo distinto en otros puntos.",
        "No, porque z sigue variando."
      ],
      "diagnostico": "En la recta w=0, la fórmula devuelve cero cualquiera que sea z.",
      "pasos": [
        "Compara f(z,w)=w con la función cero en un polidisco. Coinciden en todo el corte w=0, pero discrepan en (0,1/2).",
        "Supón ahora que f se anula en un producto de dos pequeños discos abiertos. Fijado w en el segundo disco, el teorema de una variable extiende el cero en z.",
        "Fija luego cualquiera de esos z. La misma razón extiende el cero en w a todo su disco. Así se cubre el polidisco."
      ],
      "practica": "¿Conocer una función holomorfa solamente en los puntos (z,z) determina su valor en todos los puntos cercanos?",
      "respuesta": "No.",
      "solucion": "Las funciones z−w y cero coinciden en todos los puntos de la diagonal y discrepan fuera de ella. La diagonal tiene dimensión compleja uno en un espacio de dimensión compleja dos.",
      "reto": "Dos funciones holomorfas en el polidisco unidad coinciden para todos los puntos (1/m,1/n), donde m y n son enteros independientes mayores que 1. ¿Pueden diferir en (i/2,i/2)?",
      "modelo": "No. Resta las funciones. Para cada n fijo, hay ceros en z=1/m que se acumulan en cero; al fijar w=1/n la diferencia se anula para todo z. Ahora fija z=i/2. Hay ceros en todos los w=1/n y por acumulación se anula también en w=i/2."
    }
  ]
});
