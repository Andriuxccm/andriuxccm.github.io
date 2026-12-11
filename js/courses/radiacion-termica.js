import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "radiacion-termica",
  "title": "Radiación térmica y espectro del cuerpo negro",
  "cover": "heat",
  "subject": "physics",
  "tagline": "Por qué un objeto caliente cambia de color y cómo leer su espectro.",
  "description": "Parte de una cavidad caliente, compara curvas y aprende dónde sirven las aproximaciones clásicas y dónde hace falta la cuantización.",
  capitulos:{
        "primero": "Medir un espectro térmico",
        "segundo": "Dónde falla la descripción clásica",
        "corte": 3
      },
  "lessons": [
    {
      "id": "espectro",
      "title": "Separar la energía por colores",
      "idea": "Un espectro indica cuánta potencia cae en cada intervalo de frecuencia o longitud de onda. Un cuerpo negro ideal absorbe toda la radiación incidente. En equilibrio su espectro térmico queda fijado por su temperatura absoluta.",
      "pregunta": "Dos lámparas entregan la misma potencia total. ¿Tienen necesariamente el mismo color?",
      "opciones": [
        "No, pueden repartir la energía entre frecuencias distintas.",
        "Sí, el color mide potencia total."
      ],
      "diagnostico": "El total deja fuera cómo se distribuye la luz.",
      "pasos": [
        "Una banda de 2 THz con densidad aproximadamente constante de 3 W/THz aporta 6 W. La densidad y la potencia de una banda llevan unidades distintas.",
        "Suma las potencias de las bandas para el total. La misma suma admite distintas distribuciones. Para un espectro continuo se integra la densidad."
      ],
      "practica": "Dos bandas tienen anchuras de 1 y 4 THz y densidades constantes de 2 y 1 W/THz. ¿Cuál aporta más potencia?",
      "respuesta": "La segunda, con 4 W frente a 2 W.",
      "solucion": "La altura por sí sola no determina el área de una banda.",
      "reto": "Un instrumento registra 5 W en una banda de 1 THz y 8 W en otra de 4 THz. ¿En qué banda es mayor la densidad media?",
      "modelo": "En la primera: 5 W/THz frente a 2 W/THz. La segunda recoge más potencia total porque es más ancha."
    },
    {
      "id": "maximo",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "El máximo del espectro por unidad de longitud de onda se desplaza de 6 a 2 micrómetros. ¿Por qué factor cambia la temperatura absoluta del cuerpo negro?",
        "answer": 3.0,
        "wrong": [
          {
            "v": 0.3333333333,
            "why": "Si el máximo se desplaza hacia ondas más cortas, la temperatura sube."
          }
        ],
        "explain": "La ley de Wien mantiene constante el producto de temperatura y longitud de onda del máximo. La longitud se divide entre tres y la temperatura se triplica."
      }],
      "title": "Localizar el máximo del espectro",
      "idea": "La ley de desplazamiento de Wien es λmáx T=b. λmáx es la posición del pico de la densidad por longitud de onda, T se expresa en Kelvin y b≈2,90·10⁻³ m·K.",
      "pregunta": "Al calentar un cuerpo negro, ¿el máximo del espectro por unidad de longitud de onda va a longitudes más largas o más cortas?",
      "opciones": [
        "Más cortas.",
        "Más largas."
      ],
      "diagnostico": "La temperatura y la longitud de onda del máximo son inversamente proporcionales.",
      "pasos": [
        "A 2900 K, λmáx≈0,00290/2900 m=10⁻⁶ m, es decir, 1 µm.",
        "A 5800 K, sale 0,5 µm. El espectro sigue siendo ancho. El máximo no es la única longitud emitida."
      ],
      calculo: {"answer": 290, "unit": "K", "tol": 1},
      "practica": "Si el máximo está en 10 µm, ¿cuál es aproximadamente la temperatura?",
      "respuesta": "290 K.",
      "solucion": "Convierte 10 µm a 10⁻⁵ m y divide b por ese valor.",
      "reto": "Dos espectros ideales por longitud de onda tienen picos en 600 y 900 nm. ¿Qué temperatura relativa tienen sus fuentes?",
      "modelo": "La primera tiene 900/600=1,5 veces la temperatura de la segunda. Para esta comparación no hace falta el valor de b."
    },
    {
      "id": "potencia",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "Duplicas el área emisora de un cuerpo negro y mantienes la temperatura absoluta. ¿Por qué factor cambia la potencia total emitida?",
        "answer": 2.0,
        "wrong": [
          {
            "v": 16.0,
            "why": "La cuarta potencia afecta a la temperatura. En este experimento cambia el área."
          }
        ],
        "explain": "P=σAT⁴. Cada metro cuadrado emite lo mismo que antes y hay el doble de metros cuadrados."
      }],
      "title": "De temperatura a potencia",
      "idea": "Para un cuerpo negro, P=AσT⁴. A es área emisora, σ la constante de Stefan y Boltzmann y P la potencia emitida por todas las longitudes de onda. Aquí se cuenta emisión, no el balance con el ambiente.",
      "pregunta": "Una esfera duplica su temperatura absoluta y conserva su área. ¿Basta con duplicar la potencia que emite?",
      "opciones": [
        "No, la emisión térmica crece más deprisa.",
        "Sí, la potencia es proporcional a la temperatura."
      ],
      "diagnostico": "La temperatura entra elevada a la cuarta potencia.",
      "pasos": [
        "Duplicar T multiplica T⁴ por 16. Si además el área se reduce a la mitad, el producto sube por un factor 8.",
        "En un recinto negro a la misma temperatura, el cuerpo sigue emitiendo y absorbiendo. El flujo neto de calor radiativo es cero en equilibrio."
      ],
      "practica": "Dos cuerpos negros a igual temperatura tienen áreas 3 y 9. ¿Qué razón guardan sus potencias emitidas?",
      "respuesta": "La mayor emite el triple.",
      "solucion": "El factor σT⁴ es el mismo.",
      "reto": "Dos esferas negras tienen igual potencia emitida. La segunda tiene cuatro veces el radio de la primera. ¿Qué relación hay entre sus temperaturas?",
      "modelo": "El área se multiplica por 16. Para compensar, la cuarta potencia de T se divide entre 16, así que la segunda tiene la mitad de la temperatura."
    },
    {
      "id": "clasico",
      "title": "Qué falla en el extremo de alta frecuencia",
      "idea": "La ley clásica de Rayleigh y Jeans predice una densidad de energía por frecuencia uν=8πν²kT/c³. ν es frecuencia, k la constante de Boltzmann y c la rapidez de la luz. Describe bien el extremo de frecuencia baja de un cuerpo negro.",
      "pregunta": "Si cada banda de igual anchura aporta más energía que la anterior y esa tendencia sigue creciendo sin límite, ¿puede ser finita la energía total?",
      "opciones": [
        "No.",
        "Sí, basta con que las bandas sean delgadas."
      ],
      "diagnostico": "Al sumar bandas de anchura fija con contribuciones cada vez mayores la suma diverge.",
      "pasos": [
        "A temperatura fija, duplicar ν cuadruplica la densidad predicha. Al integrar ν² desde cero hasta un corte F se obtiene F³/3.",
        "Dejar crecer F sin límite da una energía infinita. Los espectros medidos caen en el extremo de alta frecuencia, de modo que aquel modelo no sirve para extrapolar allí."
      ],
      calculo: {"answer": 27},
      "practica": "Si el corte se triplica, ¿qué factor predice esa integral clásica para la energía total bajo el corte?",
      "respuesta": "27.",
      "solucion": "Depende del cubo del límite superior.",
      "reto": "Un modelo reproduce el extremo de onda larga y al integrarlo sobre todas las frecuencias da energía infinita. ¿Obliga eso a descartar su uso para una banda estrecha de baja frecuencia?",
      "modelo": "No. Puede conservar precisión local en su régimen. La divergencia invalida su extrapolación global y exige contrastar la banda concreta."
    },
    {
      "id": "cuantos",
      actividades:[{
        "type": "numeric",
        "title": "Cambia una condición",
        "prompt": "En dos cavidades, cada fotón de la segunda tiene el doble de frecuencia que uno de la primera. Diez fotones de la primera transportan la misma energía que ¿cuántos de la segunda?",
        "answer": 5.0,
        "wrong": [
          {
            "v": 20.0,
            "why": "Cada fotón de la segunda lleva más energía. Se necesitan menos para el mismo total."
          }
        ],
        "explain": "Con E=hν, cada fotón de la segunda transporta dos unidades de la primera. Diez dividido entre dos da cinco."
      }],
      widget: {kind:'graph',xmin:0,xmax:8,ymin:0,ymax:6,grid:1,axes:{xlabel:'hν/(kT)',ylabel:'densidad relativa'},curves:[{f:x=>x*x,color:'coral'},{f:x=>x===0?0:x**3/Math.expm1(x),color:'blue'}],label:'Densidad espectral por frecuencia en unidades escaladas. La ley clásica en coral crece, mientras la curva de Planck en azul cae a alta frecuencia.'},
      "title": "Elegir una aproximación",
      "idea": "En la ley de Planck, el parámetro x=hν/(kT) compara la energía de un cuanto hν con kT. La ocupación media del modo es 1/(exp(x)−1). x no tiene unidades.",
      "pregunta": "Si un cuanto de energía es mucho mayor que la energía térmica característica, ¿esperas muchos cuantos de ese modo en equilibrio?",
      "opciones": [
        "No, es raro excitarlo.",
        "Sí, todos los modos reciben el mismo número."
      ],
      "diagnostico": "El coste energético de la excitación importa.",
      "pasos": [
        "Cuando x es pequeño, exp(x)−1≈x. La energía media hν/(exp(x)−1) se aproxima entonces a kT, el límite clásico.",
        "Cuando x es grande, el denominador aumenta rápidamente y la excitación queda suprimida. Así se elimina la divergencia clásica."
      ],
      "practica": "Si ν se duplica a T fija, ¿cómo cambia x?",
      "respuesta": "Se duplica.",
      "solucion": "h y k son constantes y ν está en el numerador.",
      "reto": "Dos cuerpos se comparan a frecuencias ν y 3ν. El segundo está a triple temperatura absoluta. ¿Es igual su ocupación media por modo? ¿Y la energía media por modo?",
      "modelo": "El cociente ν/T es el mismo, así que la ocupación coincide. Cada cuanto del segundo caso lleva el triple de energía, por lo que su energía media por modo es triple."
    }
  ]
});
