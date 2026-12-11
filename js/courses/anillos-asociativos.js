import { esquemaAlgebra } from '../topics/esquemas-algebra.js';
import { cursoRama } from '../topics/curso-rama.js';

export default cursoRama({
  "id": "anillos-asociativos",
  "title": "Anillos y álgebras asociativas",
  "subject": "math",
  "cover": "linalg",
  "tagline": "De los relojes modulares a los ideales, módulos y matrices que no conmutan.",
  "description": "Empieza con sumas y productos en un reloj de seis posiciones. Después averigua qué se puede cancelar, qué operaciones pasan a un cociente y qué cambia al trabajar con matrices.",
  "lessons": [
    {
      widget: esquemaAlgebra('anillos-asociativos'),
      "id": "reloj",
      "title": "Calcular en un anillo",
      "idea": "Un anillo tiene una suma con opuestos, un producto asociativo y leyes distributivas. Aquí trabajamos con unidad 1. En el reloj módulo n los valores son restos de enteros.",
      "pregunta": "En el reloj de seis marcas, ¿puede un producto valer cero si los factores son distintos de cero?",
      "opciones": [
        "Sí, por ejemplo 2 por 3.",
        "No, al menos uno debe ser cero."
      ],
      "diagnostico": "Esa regla vale en un cuerpo. El producto 2·3 es 6, que representa el cero del reloj.",
      "pasos": [
        "Para multiplicar 4 por 5 calcula 20 y toma el resto al dividir por 6: sale 2.",
        "Una unidad es un elemento con inverso multiplicativo. Como 5·5=25 deja resto 1, el 5 es una unidad.",
        "El 2 no tiene inverso: todos sus productos dan restos pares."
      ],
      "practica": "En el reloj módulo 8, ¿es 3 una unidad? ¿Y 4?",
      "respuesta": "3 sí; 4 no",
      "solucion": "3·3=9 deja resto 1. Multiplicar por 4 solo produce restos 0 o 4.",
      "reto": "En aritmética módulo 10, un alumno cancela el 2 en 2·1=2·6 y concluye que 1=6. ¿Qué ha ocurrido?",
      "modelo": "Ambos productos dejan resto 2, pero 2 carece de inverso módulo 10. Además 2·5=0. Multiplicar por 2 puede ocultar la diferencia entre dos valores."
    },
    {
      "id": "matrices",
      "title": "Asociar y conmutar",
      "idea": "Una matriz cuadrada representa una transformación lineal. Multiplicar matrices corresponde a componer esas transformaciones; en AB se aplica B primero. Asociatividad permite reagrupar tres factores.",
      "pregunta": "¿Hace lo mismo proyectar sobre el eje horizontal y después girar que girar y luego proyectar?",
      "opciones": [
        "Puede cambiar el resultado.",
        "Sí, porque el producto de matrices es asociativo."
      ],
      "diagnostico": "Asociar cambia los paréntesis. Intercambiar el orden cambia qué operación recibe el punto primero.",
      "pasos": [
        "Sea P(x,y)=(x,0) y R(x,y)=(−y,x).",
        "Sobre (1,0), RP da primero (1,0) y luego (0,1).",
        "En cambio PR da primero (0,1) y luego (0,0). Un único vector con dos imágenes distintas prueba RP≠PR."
      ],
      "practica": "Para las mismas transformaciones, ¿a qué equivale P²?",
      "respuesta": "A P",
      "solucion": "Una vez borrada la coordenada vertical, proyectar de nuevo conserva el resultado. Una matriz con P²=P es idempotente.",
      "reto": "Si Q proyecta ortogonalmente sobre el eje vertical y P ortogonalmente sobre el horizontal, describe P+Q y PQ en el plano.",
      "modelo": "Para cada (x,y), P+Q da (x,0)+(0,y)=(x,y), la identidad. PQ aplica primero Q y luego P, por lo que da el vector cero."
    },
    {
      "id": "ideales",
      actividades: [
        {
          "type": "numeric",
          "title": "Cuenta clases distintas",
          "prompt": "En los enteros se identifican a y b si su diferencia es múltiplo de 6. ¿Cuántas clases distintas hay entre 2, −4, 8, 3 y −3?",
          "answer": 2,
          "wrong": [
            {
              "v": 5,
              "why": "Una clase puede tener varios nombres. Por ejemplo, 8 y 2 difieren en 6."
            },
            {
              "v": 3,
              "why": "Los números 3 y −3 difieren en 6, así que pertenecen a la misma clase."
            }
          ],
          "explain": "Los restos son 2, 2, 2, 3 y 3. Solo aparecen las clases de 2 y de 3."
        }
      ],
      "title": "Absorber productos y formar cocientes",
      "idea": "Un ideal bilateral es un subgrupo aditivo que absorbe productos por elementos del anillo tanto por la izquierda como por la derecha. Permite identificar dos elementos cuando su diferencia está en el ideal.",
      "pregunta": "En los enteros, ¿siguen siendo múltiplos de 4 al multiplicarlos por cualquier entero?",
      "opciones": [
        "Sí.",
        "Solo si el nuevo factor también es múltiplo de 4."
      ],
      "diagnostico": "Si el primer factor es 4k, el producto es 4 veces un entero sea cual sea el otro factor.",
      "pasos": [
        "Escribe I=4Z para todos los múltiplos de 4.",
        "Los números 3 y 7 representan la misma clase porque 7−3 pertenece a I.",
        "Al multiplicarlos por 5 se obtienen 15 y 35, y la diferencia 20 sigue en I. Así el producto no depende del representante."
      ],
      "practica": "En Z/4Z, ¿en qué clase cae el producto de las clases de −1 y 6?",
      "respuesta": "En la clase de 2",
      "solucion": "−1 equivale a 3, 6 a 2; 3·2 deja resto 2. Directamente −6 también deja resto 2.",
      "reto": "En las matrices 2×2, I consta de matrices con segunda columna cero. ¿Es un ideal bilateral?",
      "modelo": "Multiplicar por la izquierda conserva la columna cero. Multiplica por la derecha diag(1,0) por la matriz que intercambia las coordenadas: queda primera fila (0,1). La segunda columna ya no es cero. Solo es ideal por la izquierda."
    },
    {
      "id": "modulos",
      "title": "La acción sobre un módulo",
      "idea": "En un módulo, elementos del anillo actúan como escalares sobre un grupo abeliano. Se distribuyen sobre sumas y el producto de escalares actúa mediante composición. Los escalares pueden carecer de inverso.",
      "pregunta": "Si las matrices 2×2 actúan sobre columnas, ¿qué igualdad expresa la acción de su producto?",
      "opciones": [
        "(AB)v=A(Bv).",
        "(AB)v=B(Av) para cualesquiera matrices."
      ],
      "diagnostico": "El orden en la composición es parte de la definición del producto.",
      "pasos": [
        "Todo grupo abeliano es un módulo sobre Z: multiplicar por n positivo significa sumar n copias.",
        "En Z/6Z toma el elemento 2. Al sumarlo tres veces da 0.",
        "El conjunto de escalares enteros que lo anulan es 3Z, su anulador."
      ],
      "practica": "¿Qué enteros anulan al elemento 3 del módulo Z/6Z?",
      "respuesta": "Los pares",
      "solucion": "3n es múltiplo de 6 exactamente cuando n es múltiplo de 2.",
      "reto": "En un módulo, un vector v cumple 2v=0 y 3v=0. ¿Puede v ser distinto de cero?",
      "modelo": "No. Como 3−2=1, resulta v=3v−2v=0. Esta conclusión no exige poder dividir por 2 o por 3."
    }
  ]
});
