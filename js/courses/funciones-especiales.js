import {cursoRama} from '../topics/curso-rama.js';

export default cursoRama({
  "id": "funciones-especiales",
  "title": "Funciones especiales",
  "subject": "math",
  "cover": "series",
  "tagline": "De una tabla de factoriales a los modos de una membrana.",
  "description": "Descubre cuatro familias de funciones y el papel de la normalización, los pesos y las condiciones en los extremos.",
  "lessons": [
    {
      "id": "gamma",
      "title": "Una función entre factoriales",
      "idea": "Para x positivo, Γ(x) es la integral de t elevado a x−1 por exp(−t), desde cero hasta infinito. Al integrar por partes se obtiene Γ(x+1)=xΓ(x).",
      "pregunta": "Si Γ(1)=1, ¿qué factor lleva de Γ(3) a Γ(4)?",
      "opciones": [
        "3",
        "4"
      ],
      "diagnostico": "En la relación Γ(x+1)=xΓ(x), el argumento anterior es 3.",
      "pasos": [
        "Empieza con Γ(1)=1.",
        "Obtienes Γ(2)=1, Γ(3)=2 y Γ(4)=6.",
        "Para enteros positivos, Γ(n)=(n−1)!, con un desplazamiento de una unidad respecto al factorial."
      ],
      "practica": "Si Γ(1/2)=√π, ¿cuánto vale Γ(5/2)?",
      "respuesta": "3√π/4.",
      "solucion": "Sube de 1/2 a 3/2 multiplicando por 1/2. Sube de 3/2 a 5/2 multiplicando por 3/2. El producto total es 3/4.",
      "reto": "Una tabla dice Γ(a)=12 y Γ(a+1)=30, con a positivo. ¿Qué valor de a implican estos dos datos por la recurrencia? ¿Basta para validar la tabla?",
      "modelo": "La razón 30/12=2,5 exige a=5/2. Pero Γ(5/2)=3√π/4 no es 12. Los datos respetan una razón y aun así son incompatibles con la normalización de Γ."
    },
    {
      "id": "beta",
      "title": "Una integral con dos extremos",
      "idea": "La integral beta B(a,b) suma t elevado a a−1 por (1−t) elevado a b−1 entre cero y uno. Para a,b positivos converge y B(a,b)=Γ(a)Γ(b)/Γ(a+b).",
      "pregunta": "Al intercambiar a y b, ¿cambia el área bajo ese peso?",
      "opciones": [
        "No: el gráfico se refleja respecto a t=1/2.",
        "Sí: un extremo se vuelve infinito en todos los casos."
      ],
      "diagnostico": "Cambiar la variable t por 1−t intercambia los extremos y conserva el área.",
      "pasos": [
        "Para a=2 y b=3 escribe t(1−t)².",
        "Con las gamma obtienes Γ(2)Γ(3)/Γ(5)=1·2/24=1/12.",
        "La sustitución t↦1−t muestra que B(3,2) tiene el mismo valor."
      ],
      "practica": "¿Qué constante C hace que el área bajo C·t²(1−t) entre cero y uno sea 1?",
      "respuesta": "C=12.",
      "solucion": "El área sin el factor es B(3,2)=1/12. Multiplicar por 12 produce una densidad normalizada.",
      "reto": "Dos alumnas proponen normalizar en (0,1) los pesos t elevado a −1/2 y t elevado a −1. ¿Pueden hacerlo con una constante positiva finita?",
      "modelo": "El primero tiene integral 2 y admite constante 1/2. La integral del segundo desde ε hasta 1 vale −log(ε) y crece sin límite cuando ε baja a cero. No hay tal constante para el segundo."
    },
    {
      "id": "legendre",
      actividades: [
        {
          "type": "numeric",
          "title": "Mide el peso de un modo",
          "prompt": "En [−1,1], una señal f cumple ∫fP₂=6/5 y ∫P₂²=2/5. ¿Cuál es el coeficiente de P₂ en su desarrollo en polinomios de Legendre?",
          "answer": 3,
          "wrong": [
            {
              "v": 1.2,
              "why": "Es el solapamiento sin normalizar. Divide por la integral de P₂²."
            },
            {
              "v": 0.48,
              "why": "Has multiplicado por la norma al cuadrado. Para aislar el coeficiente se divide por ella."
            }
          ],
          "explain": "La ortogonalidad elimina los otros modos en ∫fP₂. Queda el coeficiente buscado multiplicado por 2/5. El cociente (6/5)/(2/5) vale 3."
        }
      ],
      "title": "Distinguir formas por su solapamiento",
      "idea": "En [−1,1], los primeros polinomios de Legendre son P₀=1, P₁=x y P₂=(3x²−1)/2. Su producto integrado vale cero cuando se comparan dos órdenes distintos. Eso se llama ortogonalidad.",
      "pregunta": "¿Puede una función distinta de cero tener promedio cero en [−1,1]?",
      "opciones": [
        "Sí, si las áreas con signo se compensan.",
        "No, toda área es positiva."
      ],
      "diagnostico": "La integral ordinaria cuenta negativamente la parte bajo el eje.",
      "pasos": [
        "Integra P₂: la integral de x² en [−1,1] vale 2/3 y la de 1 vale 2.",
        "La combinación (3·2/3−2)/2 da cero. Por eso P₂ es ortogonal a P₀.",
        "Para extraer el coeficiente de Pₖ en un polinomio, integra el producto con Pₖ y divide por la integral de Pₖ²."
      ],
      "practica": "Reescribe 3x² usando solo P₀ y P₂.",
      "respuesta": "P₀+2P₂.",
      "solucion": "La definición de P₂ da 2P₂=3x²−1. Suma una unidad, que es P₀. Puedes comprobarlo en x=0 y en x=1.",
      "reto": "Un perfil f=a+b·x satisface ∫f=6 y ∫xf=−2 en [−1,1]. ¿Cuánto valen a y b?",
      "modelo": "La integral de x es cero. Por tanto 2a=6 y a=3. La segunda integral es b por la integral de x², que vale 2/3. Sale b=−3.",
      "widget": {kind:'graph',xmin:-1,xmax:1,ymin:-1.1,ymax:1.1,grid:.5,axes:{xlabel:'x',ylabel:'valor'},curves:[{f:x=>x,color:'teal'},{f:x=>(3*x*x-1)/2,color:'blue'}],readout:()=>'Azul: P₂. Verde: P₁. Compara los signos y las zonas a ambos lados de cero.'}
    },
    {
      "id": "bessel",
      "title": "Ondas en un disco",
      "idea": "En una membrana circular, un modo radial regular de orden cero tiene forma J₀(kr). Aquí r es la distancia al centro y k fija la escala de la oscilación. Un borde fijo de radio R exige J₀(kR)=0.",
      "pregunta": "Si se duplica R manteniendo el mismo modo radial, ¿cómo cambia k?",
      "opciones": [
        "Se reduce a la mitad.",
        "Se duplica."
      ],
      "diagnostico": "El producto kR debe seguir valiendo el mismo cero de J₀.",
      "pasos": [
        "El primer cero positivo es aproximadamente 2,4048.",
        "En un disco de radio 0,40 m, k₁=2,4048/0,40=6,012 por metro.",
        "Si la rapidez de onda es c, la frecuencia angular vale ω=ck y la frecuencia en ciclos por segundo es ω/(2π)."
      ],
      calculo: {"answer": 0.8, "unit": "m"},
      "practica": "Si k=3,006 por metro en el primer modo, ¿cuál es el radio?",
      "respuesta": "0,80 m.",
      "solucion": "El borde impone kR≈2,4048. La división 2,4048/3,006 da 0,80. La unidad de longitud cancela la de k.",
      "reto": "Una membrana circular con borde fijo tiene radio 1 m y rapidez de onda 10 m/s. Dos resonancias radiales tienen ceros 2,4048 y 5,5201. ¿Cuánto vale la diferencia entre sus frecuencias, en Hz?",
      "modelo": "Los números de onda son 2,4048 y 5,5201 por metro. La diferencia angular es 10·(5,5201−2,4048)=31,153 rad/s. Al dividir por 2π se obtienen aproximadamente 4,96 Hz."
    },
    {
      "id": "hermite",
      "title": "Una base adaptada a un peso gaussiano",
      "idea": "Los polinomios de Hermite en la convención física empiezan con H₀=1 y H₁=2x. Su ortogonalidad emplea el peso exp(−x²) en toda la recta. La recurrencia es Hₙ₊₁=2xHₙ−2nHₙ₋₁.",
      "pregunta": "Al promediar x con un peso simétrico respecto a cero sobre toda la recta, ¿qué sucede?",
      "opciones": [
        "Las contribuciones de puntos opuestos se compensan.",
        "El promedio queda positivo porque el peso es positivo."
      ],
      "diagnostico": "El peso coincide en x y −x pero la cantidad x cambia de signo.",
      "pasos": [
        "Para n=1, la recurrencia da H₂=2x(2x)−2=4x²−2.",
        "Para n=2, calcula H₃=2x(4x²−2)−4(2x)=8x³−12x.",
        "H₃ es impar. Su producto con H₀ y con el peso par es impar y su integral converge a cero sobre toda la recta."
      ],
      "practica": "Con la misma convención, expresa x² en términos de H₀ y H₂.",
      "respuesta": "x²=H₂/4+H₀/2.",
      "solucion": "Despeja x² en H₂=4x²−2. La constante 1/2 equivale a media copia de H₀.",
      "reto": "Un ajuste representa p(x)=2x³ como combinación de H₃ y H₁. ¿Cuáles son los coeficientes?",
      "modelo": "Un cuarto de H₃ aporta 2x³−3x. Añade 3x con tres medios de H₁. Por tanto p=H₃/4+3H₁/2."
    }
  ]
});
