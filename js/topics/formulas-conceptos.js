export const formulasConceptos = {
  "epiciclos": [
    {
      "nombre": "La posición de un punto sobre dos ruedas",
      "formula": "\\vec r(t)=R(\\cos\\theta,\\sin\\theta)+a(\\cos\\phi,\\sin\\phi)",
      "simbolos": "El vector r(t) une el origen con el punto en el instante t. R es el radio de la rueda grande y a el de la pequeña. θ y φ son los ángulos de ambos radios relativos al mismo eje horizontal. El coseno da la componente horizontal y el seno la vertical.",
      "condiciones": "Los círculos están en el mismo plano. Si el ángulo de la rueda pequeña se mide respecto del primer radio, suma primero ese ángulo relativo a θ para obtener φ.",
      "ejemplo": "Con R=4, a=2, θ=90° y φ=180°, el centro pequeño está en (0,4). Súmale el segundo desplazamiento (−2,0) para obtener (−2,4)."
    }
  ],
  "radiacion-termica": [
    {
      "nombre": "Potencia emitida por un cuerpo negro",
      "formula": "P=\\sigma A T^4",
      "simbolos": "P es la energía emitida por segundo, en vatios. A es el área emisora en metros cuadrados y T la temperatura absoluta en kelvin. La constante de Stefan-Boltzmann σ vale aproximadamente 5,67·10⁻⁸ W/(m²·K⁴).",
      "condiciones": "Es la potencia total emitida por un cuerpo negro de temperatura uniforme. Para calcular la pérdida neta habría que considerar también la radiación recibida.",
      "ejemplo": "Con A=1 m² y T=300 K, eleva primero 300 a la cuarta potencia. Multiplica 8,1·10⁹ por 5,67·10⁻⁸. Resultan unos 459 W."
    }
  ],
  "cuaterniones": [
    {
      "nombre": "Medir un cuaternión",
      "formula": "q=a+bi+cj+dk,\\qquad \\lVert q\\rVert=\\sqrt{a^2+b^2+c^2+d^2}",
      "simbolos": "q es el cuaternión. a es su parte real. b, c y d son los coeficientes reales de las unidades imaginarias i, j y k. Las dos barras indican la norma, una longitud siempre mayor o igual que cero.",
      "condiciones": "Vale para cualquier cuaternión con componentes reales. Para representar un giro con el cuaternión unitario asociado a q, q debe ser distinto de cero.",
      "ejemplo": "Si q=1+2i+2j, la cuarta componente vale cero. Los cuadrados suman 1+4+4+0=9. Su norma es 3 y al dividir q entre 3 obtienes un cuaternión unitario."
    }
  ],
  "geometria-tropical": [
    {
      "nombre": "Comparar rutas y encadenar tramos",
      "formula": "a\\oplus b=\\min(a,b),\\qquad a\\odot b=a+b",
      "simbolos": "a y b representan costes. El signo ⊕ elige el menor de dos costes posibles. El signo ⊙ combina los costes de dos tramos consecutivos. min significa «el menor valor».",
      "condiciones": "Aquí se usa la convención tropical de mínimo. Los tramos consecutivos deben tener costes aditivos y expresarse en las mismas unidades.",
      "ejemplo": "Si dos caminos alternativos cuestan 4 y 7, llegar al cruce cuesta como mínimo 4. Si el tramo común cuesta después 3, el viaje completo cuesta 4+3=7."
    }
  ],
  "infinitesimales": [
    {
      "nombre": "Pendiente mediante la parte estándar",
      "formula": "f'(x)=\\operatorname{st}\\!\\left(\\frac{f(x+\\varepsilon)-f(x)}{\\varepsilon}\\right)",
      "simbolos": "x es el punto real donde buscamos la pendiente y f su función. ε es un incremento infinitesimal distinto de cero. El numerador mide el cambio de altura. st toma el número real infinitamente próximo al cociente. f′ designa la derivada.",
      "condiciones": "Se evalúa la extensión hiperreal de f. Si f es derivable en un punto interior x, el cociente es finito y su parte estándar es la misma para cualquier ε admisible.",
      "ejemplo": "Para f(x)=x² y x=3, el cambio de altura es 6ε+ε². Divide por ε antes de tomar la parte estándar. Queda 6+ε y su parte estándar es 6."
    }
  ],
  "cevianas": [
    {
      "nombre": "Cuándo concurren tres cevianas",
      "formula": "\\frac{BD}{DC}\\,\\frac{CE}{EA}\\,\\frac{AF}{FB}=1",
      "simbolos": "A, B y C son los vértices del triángulo. D está en BC, E en CA y F en AB. Cada pareja de letras representa la longitud de un segmento. Concurrir significa que AD, BE y CF pasan por el mismo punto.",
      "condiciones": "Esta versión del teorema de Ceva usa puntos interiores de los lados de un triángulo no degenerado. Si un punto cae en una prolongación hay que distinguir las razones dirigidas.",
      "ejemplo": "Si BD/DC=2 y CE/EA=3/4, el producto parcial vale 3/2. Para que las tres rectas concurran, AF/FB debe valer 2/3."
    }
  ],
  "inversion-circular": [
    {
      "nombre": "El radio fija un producto de distancias",
      "formula": "OP\\cdot OP'=R^2",
      "simbolos": "O es el centro y R el radio positivo de la inversión. P es el punto de partida y P′ su imagen. OP y OP′ son las distancias desde O. Ambos puntos están en la misma semirrecta que parte de O.",
      "condiciones": "La fórmula se aplica a P distinto del centro. Todas las longitudes deben expresarse en la misma unidad.",
      "ejemplo": "Si R=6 cm y OP=9 cm, el producto debe valer 36 cm². Divide 36 entre 9 para hallar OP′=4 cm. Marca la imagen a esa distancia en la dirección de P."
    }
  ],
  "ondaletas-haar": [
    {
      "nombre": "Separar dos muestras y recuperarlas",
      "formula": "m=\\frac{a+b}{2},\\quad d=\\frac{a-b}{2},\\quad a=m+d,\\quad b=m-d",
      "simbolos": "a y b son dos muestras consecutivas. m es su promedio y d la mitad de la diferencia, con signo. m recoge el nivel común y d permite reconstruir el contraste.",
      "condiciones": "Esta es la normalización por mitades. La versión ortonormal divide por la raíz cuadrada de 2 y tiene otras fórmulas de reconstrucción.",
      "ejemplo": "Para a=8 y b=2 obtienes m=5 y d=3. Si conservas ambos valores, recuperas 5+3=8 y 5−3=2. Si borras d, las dos muestras reconstruidas valen 5."
    }
  ]
};
