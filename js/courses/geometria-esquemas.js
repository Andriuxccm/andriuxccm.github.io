import {cursoRama} from '../topics/curso-rama.js';

const course=cursoRama({
  "id": "geometria-esquemas",
  "title": "Geometría de esquemas",
  "cover": "topology",
  "tagline": "Qué ve una ecuación además de sus soluciones numéricas.",
  "description": "Trabaja con ideales primos, abiertos básicos, funciones locales y cambios de anillo. Descubre por qué dos figuras con los mismos puntos pueden guardar información distinta.",
  "subject": "math",
  "lessons": [
    {
      "id": "primos",
      "title": "Puntos definidos por ideales",
      "idea": "El ideal (n) contiene los múltiplos de n. Un ideal propio P es primo si ab en P exige a en P o b en P. El espectro Spec(A) toma los ideales primos de A como puntos.",
      "pregunta": "En los enteros, 6 pertenece a (6). ¿Eso obliga a que 2 o 3 pertenezca a (6)?",
      "opciones": [
        "No.",
        "Sí."
      ],
      "diagnostico": "Ninguno de los dos es múltiplo de 6.",
      "pasos": [
        "En Z, (2) es primo: si un producto es par, uno de sus factores es par. En cambio (6) falla con 2·3.",
        "También (0) es primo en Z porque un producto de enteros solo vale cero si un factor es cero. Este punto no corresponde a elegir un número primo positivo."
      ],
      "practica": "¿Es (9) un punto de Spec(Z)?",
      "respuesta": "No.",
      "solucion": "3·3 pertenece a (9), pero 3 no pertenece.",
      "reto": "En Z/6Z se consideran los ideales generados por 2 y por 3. ¿Son puntos del espectro? Justifica la decisión.",
      "modelo": "Los cocientes por ellos son respectivamente los cuerpos de dos y tres elementos. Un ideal es primo si su cociente no tiene divisores de cero. Ambos son puntos."
    },
    {
      "id": "abiertos",
      "title": "Preguntar dónde una función no se anula",
      "idea": "El abierto básico D(f) consta de los primos P que no contienen f. Los puntos en los que f se anula forman el cerrado V(f). Esta definición da sentido a «anularse» en cualquier anillo con unidad.",
      "pregunta": "En Spec(Z), ¿pertenece el punto (5) al lugar donde 10 no se anula?",
      "opciones": [
        "No.",
        "Sí."
      ],
      "diagnostico": "La clase de 10 módulo 5 es cero.",
      "pasos": [
        "En Spec(Z), V(6) contiene (2) y (3), los primos que contienen 6. El punto (0) no contiene 6.",
        "Para un primo P, fg no pertenece a P precisamente si ni f ni g pertenecen. Por eso D(fg)=D(f)∩D(g)."
      ],
      "practica": "¿Contiene D(0) algún punto?",
      "respuesta": "No.",
      "solucion": "Todo ideal contiene 0.",
      "reto": "¿En qué puntos de Spec(Z) fallan a la vez las condiciones «4 no se anula» y «6 no se anula»?",
      "modelo": "Se necesita un primo que contenga a 4 y a 6. Solo (2) cumple ambas. El punto (0) no contiene ninguno de los dos enteros.",
      "widget": {kind:'figure',w:450,h:165,label:"Puntos de Spec(Z) que contienen el entero seis.",draw:({s})=>[[0, 1, "(2)"], [1, 1, "(3)"], [2, 1, "(5)"], [0, 0, "6 ≡ 0"], [1, 0, "6 ≡ 0"], [2, 0, "6 ≡ 1"]].flatMap(([col,row,text])=>[s('rect',{x:18+col*140,y:18+(1-row)*70,width:126,height:52,rx:9,fill:row?'var(--teal-soft)':'var(--blue-soft)',stroke:row?'var(--teal)':'var(--blue)','stroke-width':2}),s('text',{x:81+col*140,y:51+(1-row)*70,'text-anchor':'middle',fill:'var(--ink)','font-size':18,text})])}
    },
    {
      "id": "localizar",
      "actividades": [
        {
          "type": "multi",
          "title": "Qué denominadores están disponibles",
          "prompt": "En Z[1/6], ¿cuáles de estas fracciones se pueden representar como un entero dividido por una potencia de 6?",
          "choices": [
            {
              "t": "5/8",
              "ok": true
            },
            {
              "t": "7/9",
              "ok": true
            },
            {
              "t": "1/5",
              "why": "Ninguna potencia de 6 es múltiplo de 5."
            },
            {
              "t": "3/14",
              "why": "Ya está simplificada y su denominador conserva el factor 7, que nunca aparece en 6ⁿ."
            }
          ],
          "explain": "Como 6 = 2·3, se admiten denominadores reducidos cuyos únicos factores primos sean 2 y 3. Comprueba 5/8 = 135/216 y 7/9 = 28/36."
        }
      ],
      "title": "Qué divisiones están permitidas",
      "idea": "Localizar A en f significa añadir el inverso de f. En el anillo A_f escribes elementos a/fⁿ con n≥0. El esquema afín asocia a D(f) las funciones de ese anillo.",
      "pregunta": "Si trabajas donde x no se anula, ¿tiene sentido permitir 1/x?",
      "opciones": [
        "Sí.",
        "No, porque no es polinomio."
      ],
      "diagnostico": "Al restringir el dominio podemos ampliar las funciones admitidas.",
      "pasos": [
        "En Z[1/2], 3/8 existe porque 8=2³. En cambio 1/3 no puede expresarse como entero dividido por una potencia de 2.",
        "La igualdad 1/3=a/2ⁿ implicaría 2ⁿ=3a, imposible en los enteros. Localizar no convierte siempre el anillo en un cuerpo."
      ],
      "practica": "¿Está 5/12 en Z[1/6]?",
      "respuesta": "Sí.",
      "solucion": "5/12=15/36, y 36 es una potencia de 6.",
      "reto": "Un alumno dice que permitir 1/10 en Z no permite 1/2 porque 2 no es potencia de 10. ¿Qué función del anillo resuelve la duda?",
      "modelo": "5/10 es 1/2. Los denominadores pueden simplificarse. En Z[1/10] también existe 1/5 como 2/10."
    },
    {
      "id": "espesor",
      "actividades": [
        {
          "type": "numeric",
          "title": "Inversión con una dirección infinitesimal",
          "prompt": "En R[ε]/(ε²), la inversa de 1+4ε tiene la forma 1+bε. ¿Qué valor exige b?",
          "answer": -4,
          "wrong": [
            {
              "v": 4,
              "why": "El producto daría 1+8ε. Para obtener la unidad, el término lineal debe desaparecer."
            },
            {
              "v": 0,
              "why": "ε no desaparece por sí solo: únicamente ε² vale cero."
            }
          ],
          "hint": "Expande el producto y compara su coeficiente de ε con el de la unidad.",
          "explain": "(1+4ε)(1+bε) = 1+(4+b)ε+4bε². El último término se anula. Para que quede 1 se necesita b = −4."
        }
      ],
      "title": "Puntos iguales, funciones distintas",
      "idea": "El anillo de números duales k[ε]/(ε²) tiene elementos a+bε. ε es no nulo pero ε²=0. El esquema conserva ese dato en las funciones aunque todo ideal primo contenga a ε.",
      "pregunta": "En un cuerpo, si t²=0, ¿qué valor tiene t?",
      "opciones": [
        "Cero.",
        "Puede ser un número no nulo."
      ],
      "diagnostico": "Los cuerpos no tienen divisores de cero.",
      "pasos": [
        "El anillo tiene un único primo, (ε), con cociente k. El espectro de k también tiene un solo punto.",
        "Distingue ambos anillos probando (1+ε)²=1+2ε en característica distinta de 2. Un valor en el punto no recupera la parte infinitesimal."
      ],
      "practica": "Sobre R, ¿qué vale (2+3ε)(1+4ε)?",
      "respuesta": "2+11ε.",
      "solucion": "Distribuye y elimina el término 12ε².",
      "reto": "Dos espacios tienen un solo punto. En uno de sus anillos hay un elemento no nulo cuyo cuadrado es cero y en el otro el anillo es un cuerpo. ¿Pueden ser isomorfos como esquemas afines?",
      "modelo": "No. Un isomorfismo de anillos conservaría la existencia de ese elemento nilpotente. Una biyección de puntos no basta."
    },
    {
      "id": "morfismos",
      "title": "Leer hacia dónde va la flecha",
      "idea": "Un homomorfismo con unidad φ:A→B induce Spec(B)→Spec(A). Envía un primo Q de B a su preimagen φ⁻¹(Q). Las funciones van en sentido contrario a los puntos.",
      "pregunta": "El mapa de anillos Z→Z/5Z reduce módulo 5. ¿De qué espectro procede el punto que vas a transportar por preimagen?",
      "opciones": [
        "De Spec(Z/5Z).",
        "De Spec(Z)."
      ],
      "diagnostico": "La preimagen de un ideal se toma desde el anillo de llegada al de salida.",
      "pasos": [
        "El único primo de Z/5Z es el ideal cero. Su preimagen en Z es el núcleo de la reducción, (5).",
        "Más en general, Spec(A/I) identifica los primos de A que contienen I. Esto explica por qué imponer ecuaciones selecciona un cerrado."
      ],
      "practica": "Con Z→Z/2Z, ¿a qué punto va el único primo del anillo de llegada?",
      "respuesta": "A (2).",
      "solucion": "Los enteros que se vuelven cero al reducir son los múltiplos de 2.",
      "reto": "Sea φ:R[x]→R[t] con x↦t². ¿Qué punto de Spec(R[x]) corresponde al primo (t−3)?",
      "modelo": "La preimagen son los polinomios f con f(t²) evaluado en t=3 igual a cero. Eso equivale a f(9)=0. Se obtiene el ideal (x−9)."
    }
  ]
});
course.examen.push({
  "leccion": "abiertos",
  "pregunta": "¿Cuántos puntos de Spec(Z) pertenecen a V(30)?",
  "respuesta": 3,
  "solucion": "Un ideal primo de Z que contiene 30 debe contener uno de sus factores primos 2, 3 o 5. Son tres ideales. El ideal cero no contiene 30.",
  "variante": "Cálculo independiente"
});
export default course;
