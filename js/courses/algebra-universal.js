import { esquemaAlgebra } from '../topics/esquemas-algebra.js';
import { cursoRama } from '../topics/curso-rama.js';

export default cursoRama({
  "id": "algebra-universal",
  "title": "Álgebra universal",
  "subject": "math",
  "cover": "logic",
  "tagline": "Operaciones, identidades, subálgebras, congruencias y estructuras libres.",
  "description": "Una misma regla de construcción describe relojes, listas y sistemas lógicos. Descubre qué propiedades dependen de la operación elegida y cuáles sobreviven al cambiar de representación.",
  "lessons": [
    {
      widget: esquemaAlgebra('algebra-universal'),
      "id": "firma",
      "title": "Reconocer la firma",
      "idea": "La firma especifica qué operaciones hay y cuántas entradas acepta cada una. Una constante es una operación de cero entradas. La firma permite construir expresiones antes de conocer sus valores.",
      "pregunta": "Un sistema tiene una constante e y una operación binaria ★. ¿Es e★(e★e) una expresión válida?",
      "opciones": [
        "Sí, cada ★ recibe dos entradas.",
        "No, e no puede repetirse."
      ],
      "diagnostico": "La firma restringe el número de entradas, no cuántas veces aparece una constante.",
      "pasos": [
        "Dibuja x★(y★e) como un árbol con ★ en la raíz y x en la primera rama.",
        "En la segunda rama hay otro ★ con hijos y,e.",
        "Si e=0, ★ es la suma, x=2 e y=5, evalúa desde las hojas: 5+0=5 y 2+5=7."
      ],
      calculo: {"answer": 4},
      "practica": "Con la misma firma, interpreta ★ como resta y e como 0. Calcula 5★(2★1).",
      "respuesta": "4",
      "solucion": "La rama interior vale 1; la exterior es 5−1=4. La firma por sí sola no dice que ★ sea asociativa.",
      "reto": "Una firma contiene solo una operación unaria f y una constante z. ¿Se puede formar un término que use dos variables distintas?",
      "modelo": "No. Se comienza por una sola hoja y cada aplicación de f añade un padre con un único hijo. Para unir dos ramas se necesitaría una operación con varias entradas."
    },
    {
      "id": "subalgebras",
      "title": "Cerrar un conjunto",
      "idea": "Una subálgebra contiene las constantes y los resultados de aplicar las operaciones a sus propios elementos. La subálgebra generada por unas semillas es la menor que las contiene.",
      "pregunta": "En los enteros con suma y constante 0, ¿los pares negativos por sí solos son subálgebra?",
      "opciones": [
        "No, falta la constante 0.",
        "Sí, la suma nunca produce un impar."
      ],
      "diagnostico": "Cerrar la suma no garantiza incluir las constantes de la firma.",
      "pasos": [
        "Parte de la semilla 2 junto con 0 y suma elementos ya obtenidos.",
        "Aparecen 4, 6, 8 y todos los pares no negativos.",
        "Ninguna suma de esas semillas es negativa. Si la firma incluyera negación, aparecerían también los pares negativos."
      ],
      "practica": "Con suma, negación y 0 en los enteros, ¿qué genera el 3?",
      "respuesta": "Todos los múltiplos enteros de 3",
      "solucion": "Las sumas producen múltiplos positivos, la negación da los negativos y 0 está incluido. Ninguna operación sale del conjunto.",
      "reto": "En los enteros con suma y 0, una alumna asegura que 4 y 6 generan todos los pares no negativos. ¿Qué ocurre con el 2?",
      "modelo": "Toda combinación 4a+6b con a,b naturales es cero o al menos cuatro. El 2 queda fuera, así que su afirmación falla."
    },
    {
      "id": "homomorfismos",
      actividades: [
        {
          "type": "mcq",
          "title": "Dos operaciones que comparar",
          "prompt": "La regla f(n)=2n manda enteros a enteros. ¿Cuáles de las operaciones suma y producto conserva para todos los enteros?",
          "choices": [
            {
              "t": "Ninguna.",
              "why": "Para cualesquiera a y b se cumple 2(a+b)=2a+2b."
            },
            {
              "t": "Solo la suma.",
              "ok": true
            },
            {
              "t": "Las dos.",
              "why": "Con 1 y 1, f(1·1)=2 y f(1)f(1)=4. Un contraejemplo basta para el producto."
            }
          ],
          "explain": "Compara cada operación por separado. La distributividad prueba que la suma se conserva para todas las entradas. El par (1,1) refuta la conservación del producto."
        }
      ],
      "title": "Transportar operaciones",
      "idea": "Un homomorfismo es una función que respeta cada operación y cada constante. Para una operación binaria significa f(x★y)=f(x)◆f(y), donde ◆ opera en el sistema de destino.",
      "pregunta": "Si cambias cada entero por su resto al dividir por 3, ¿puedes sumar antes o después del cambio?",
      "opciones": [
        "Sí, tomando la suma del destino módulo 3.",
        "No, porque el resto olvida información."
      ],
      "diagnostico": "Puede perder información y conservar la operación.",
      "pasos": [
        "Toma 5 y 8. Su suma es 13 y su resto es 1.",
        "Sus restos son 2 y 2. La suma modular da 4 módulo 3, es decir, 1.",
        "En general, si x=3a+r e y=3b+s, la diferencia entre x+y y r+s es múltiplo de 3."
      ],
      "practica": "¿Respeta la suma ordinaria la función f(x)=x+1 en los enteros?",
      "respuesta": "No",
      "solucion": "Con x=y=0, f(0+0)=1 pero f(0)+f(0)=2. Tampoco preserva la constante cero.",
      "reto": "Una función manda cada lista de letras a su longitud. La operación de listas es concatenar, la de números es sumar y hay lista vacía. ¿Qué estructura preserva?",
      "modelo": "Concatenar una lista de longitud m con una de longitud n produce longitud m+n. La vacía tiene longitud 0. Es homomorfismo de estas estructuras."
    },
    {
      "id": "congruencias",
      "title": "Identificar sin ambigüedad",
      "idea": "Una congruencia es una relación de equivalencia compatible con todas las operaciones. Así se puede operar con clases eligiendo cualquier representante.",
      "pregunta": "Si identificas enteros del mismo signo, ¿puedes sumar sus clases sin ambigüedad?",
      "opciones": [
        "No, un positivo más un negativo puede tener signos distintos.",
        "Sí, porque cada entero tiene un único signo."
      ],
      "diagnostico": "Tener una partición no hace compatibles sus clases con la suma.",
      "pasos": [
        "Toma (+2)+(−1)=+1 y (+1)+(−2)=−1. Las entradas pertenecen a las mismas dos clases, los resultados no.",
        "En cambio la igualdad de paridad sí es compatible: cambiar un representante por otro altera la suma en un par.",
        "Las dos clases resultantes forman el cociente, con par+impar=impar e impar+impar=par."
      ],
      "practica": "¿La igualdad de paridad respeta la negación?",
      "respuesta": "Sí",
      "solucion": "Si x−y es par, entonces (−x)−(−y)=−(x−y) también es par.",
      "reto": "Se define x~y si f(x)=f(y) para un homomorfismo f que conserva una operación binaria. ¿Por qué puedes operar con esas clases?",
      "modelo": "Si f(x)=f(x′) y f(y)=f(y′), al operar las imágenes se obtiene el mismo valor. La compatibilidad de f convierte ese valor en la imagen tanto de x★y como de x′★y′."
    },
    {
      "id": "libres",
      "title": "Construcciones libres",
      "idea": "En el monoide libre de palabras, la operación es concatenar y la identidad es la palabra vacía. Elegir la imagen de cada letra determina una sola función que preserva la operación.",
      "pregunta": "Si a vale 2 y b vale 5 en el monoide aditivo de naturales, ¿puedes elegir libremente el valor de ab?",
      "opciones": [
        "No, tiene que ser 7.",
        "Sí, ab es una palabra nueva."
      ],
      "diagnostico": "Preservar concatenación obliga a sumar las imágenes de sus letras.",
      "pasos": [
        "Divide aba en a, b y a.",
        "Envía las letras a 2, 5 y 2. Al concatenarlas en el origen se suman en el destino y dan 9.",
        "La palabra vacía debe enviarse a 0. Así queda fijada la imagen de cada palabra finita."
      ],
      "practica": "Con las mismas imágenes, ¿puedes distinguir ab de ba mediante esa función?",
      "respuesta": "No",
      "solucion": "En el destino 2+5=5+2. Las palabras siguen siendo distintas en el monoide libre.",
      "reto": "Si se exige la identidad aa=a en el origen, ¿puede a seguir enviándose a 2 en los naturales con suma?",
      "modelo": "La igualdad obligaría a que 2+2=2 en el destino. Como falla, esa elección de imagen ya no define un homomorfismo del sistema con la identidad impuesta."
    }
  ]
});
