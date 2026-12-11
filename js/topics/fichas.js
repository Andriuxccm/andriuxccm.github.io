import { formulasConceptos } from './formulas-conceptos.js';
import { formulasMatematicasConceptos } from './formulas-matematicas-conceptos.js';
import { formulasRamasMatematicas } from './formulas-ramas-matematicas.js';
import { formulasFisicaConceptos } from './formulas-fisica-conceptos.js';

export const fichas = {
  ...formulasConceptos,
  ...formulasMatematicasConceptos,
  ...formulasRamasMatematicas,
  ...formulasFisicaConceptos,

  "functions--logarithms": [
    {
      "nombre": "Definición de logaritmo",
      "formula": "\\log_b x=y\\iff b^y=x",
      "simbolos": "b es la base, x el argumento e y el exponente.",
      "condiciones": "En números reales se exige b positiva, b distinta de 1 y x positivo.",
      "ejemplo": "Como 3 elevado a 4 es 81, el logaritmo de 81 en base 3 es 4."
    },
    {
      "nombre": "Cambio de base",
      "formula": "\\log_b x=\\frac{\\ln x}{\\ln b}",
      "simbolos": "ln es el logaritmo natural. En el numerador va el argumento y en el denominador la base.",
      "condiciones": "Usa la misma clase de logaritmo arriba y abajo. El denominador debe ser distinto de cero.",
      "ejemplo": "Para estimar el exponente que convierte 2 en 20, divide ln(20) entre ln(2). Sale aproximadamente 4,32."
    }
  ],
  "topologia-algebraica": [
    {
      "nombre": "Grupo de homología",
      "formula": "H_k=\\ker\\partial_k/\\operatorname{im}\\partial_{k+1}",
      "simbolos": "k es la dimensión y ∂ es el operador borde. El núcleo reúne los ciclos y la imagen los bordes.",
      "condiciones": "Se necesita un complejo de cadenas. Aplicar el borde dos veces da cero.",
      "ejemplo": "El contorno de un triángulo es un ciclo. Si la cara también pertenece al complejo, ese ciclo es un borde."
    }
  ],
  "topologia-diferencial": [
    {
      "nombre": "Dimensión de un nivel regular",
      "formula": "\\dim f^{-1}(y)=m-n",
      "simbolos": "m y n son las dimensiones del dominio y del espacio de llegada de f. El nivel reúne los puntos enviados a y.",
      "condiciones": "El nivel debe ser no vacío y la diferencial debe ser sobreyectiva en cada punto del nivel.",
      "ejemplo": "Para f(x,y)=x²+y², el nivel 1 es una curva de dimensión 1. En el origen el rango baja."
    }
  ],
  "geometria-riemanniana": [
    {
      "nombre": "Longitud de una curva",
      "formula": "L=\\int_a^b\\sqrt{g_{\\gamma(t)}(\\dot\\gamma(t),\\dot\\gamma(t))}\\,dt",
      "simbolos": "γ es el camino, t es su parámetro y g mide el producto escalar en cada punto.",
      "condiciones": "La métrica es positiva definida y el camino es suave por tramos.",
      "ejemplo": "En el plano euclídeo, ir en línea recta de (0,0) a (3,4) da longitud 5."
    }
  ],
  "geometria-algebraica": [
    {
      "nombre": "Singularidad de una curva plana",
      "formula": "F=F_x=F_y=0",
      "simbolos": "F es el polinomio de la curva. Los subíndices indican sus derivadas parciales.",
      "condiciones": "Este criterio corresponde a una curva plana dada por una ecuación reducida sobre los reales o complejos.",
      "ejemplo": "En y²−x³=0, las dos parciales se anulan en el origen."
    }
  ],
  "algebra-conmutativa": [
    {
      "nombre": "Igualdad en un cociente",
      "formula": "a+I=b+I\\iff a-b\\in I",
      "simbolos": "I es un ideal del anillo y a+I es la clase de a.",
      "condiciones": "Los representantes deben pertenecer al mismo anillo y se comparan respecto al mismo ideal.",
      "ejemplo": "En los enteros módulo 6, 14 y 2 representan la misma clase porque su diferencia es 12."
    }
  ],
  "representaciones": [
    {
      "nombre": "Composición de acciones",
      "formula": "\\rho(gh)=\\rho(g)\\rho(h)",
      "simbolos": "g y h son elementos del grupo. ρ asigna a cada uno una transformación lineal invertible.",
      "condiciones": "Las matrices se expresan en la misma base y el orden del producto importa.",
      "ejemplo": "Dos giros de un cuarto de vuelta en el plano dan un giro de media vuelta."
    }
  ],
  "numeros-algebraicos": [
    {
      "nombre": "Norma en un cuerpo cuadrático",
      "formula": "N(a+b\\sqrt d)=a^2-db^2",
      "simbolos": "a y b son racionales. Se multiplica el número por su conjugado.",
      "condiciones": "d es un entero libre de cuadrados distinto de 0 y 1.",
      "ejemplo": "La norma de 3+2√2 es 9−8=1."
    }
  ],
  "combinatoria-avanzada": [
    {
      "nombre": "Coeficiente de un producto",
      "formula": "[x^n]A(x)B(x)=\\sum_{k=0}^n a_k b_{n-k}",
      "simbolos": "a y b son las sucesiones de coeficientes. Los corchetes extraen el coeficiente de grado n.",
      "condiciones": "Las potencias son enteras no negativas. En una serie formal no hace falta evaluar x.",
      "ejemplo": "En (1+x+x²)², el coeficiente de x² es 3 por las parejas (0,2), (1,1) y (2,0)."
    }
  ],
  "categorias": [
    {
      "nombre": "Flecha al producto",
      "formula": "\\pi_1\\circ u=f,\\quad\\pi_2\\circ u=g",
      "simbolos": "π₁ y π₂ son proyecciones. f y g salen del mismo objeto. u reúne las dos flechas.",
      "condiciones": "El producto exige que exista una única u para cada par f,g.",
      "ejemplo": "En conjuntos, si f(t)=t y g(t)=t², entonces u(t)=(t,t²)."
    }
  ],
  "operadores": [
    {
      "nombre": "Norma de operador",
      "formula": "\\lVert T\\rVert=\\sup_{\\lVert x\\rVert\\le1}\\lVert Tx\\rVert",
      "simbolos": "T es una aplicación lineal y el supremo mide la mayor amplificación sobre la bola unidad.",
      "condiciones": "Las normas de partida y llegada deben estar especificadas. La norma es finita para operadores acotados.",
      "ejemplo": "En la recta con valor absoluto, multiplicar por −3 tiene norma 3."
    }
  ],
  "variaciones": [
    {
      "nombre": "Ecuación de Euler–Lagrange",
      "formula": "\\partial_y L-\\frac{d}{dt}\\partial_{y'}L=0",
      "simbolos": "L es el integrando del funcional, y la trayectoria e y′ su derivada.",
      "condiciones": "Condición necesaria en un extremo interior suficientemente regular con extremos fijos.",
      "ejemplo": "Si L=(y′)², la ecuación da y″=0. Los candidatos son rectas."
    }
  ],
  "distribuciones-generalizadas": [
    {
      "nombre": "Derivada de una distribución",
      "formula": "\\langle T',\\varphi\\rangle=-\\langle T,\\varphi'\\rangle",
      "simbolos": "T actúa sobre funciones de prueba φ. La prima es la derivada.",
      "condiciones": "La función de prueba es suave y tiene soporte compacto.",
      "ejemplo": "Para el escalón de Heaviside, integrar −φ′ desde 0 hasta infinito da φ(0), que es la acción de la delta."
    }
  ],
  "control-optimo": [
    {
      "nombre": "Coste de una trayectoria",
      "formula": "J(u)=\\int_0^T L(x(t),u(t),t)\\,dt+\\Phi(x(T))",
      "simbolos": "u es el control, x el estado, L el coste por unidad de tiempo y Φ el coste final.",
      "condiciones": "El control debe respetar la dinámica y las restricciones del problema.",
      "ejemplo": "Con L=2 durante tres horas y coste terminal 5, el coste total es 11 en las mismas unidades."
    }
  ],
  "actuarial": [
    {
      "nombre": "Prima pura de un periodo",
      "formula": "P=\\mathbb E[S]=\\sum_i p_i s_i",
      "simbolos": "S es el pago aleatorio, s sus valores posibles y p sus probabilidades.",
      "condiciones": "Sin descuento, gastos ni recargos. Las probabilidades suman uno.",
      "ejemplo": "Un pago de 100 con probabilidad 0,02 y cero en los demás casos tiene media 2."
    }
  ],
  "didactica-matematica": [
    {
      "nombre": "Contrastar una regla con un contraejemplo",
      "formula": "",
      "simbolos": "Una afirmación universal debe cumplirse en cada caso permitido.",
      "condiciones": "El ejemplo elegido debe satisfacer las condiciones de la afirmación.",
      "ejemplo": "Ante «multiplicar siempre aumenta», prueba 8 por un medio. El resultado es 4."
    }
  ],
  "aprendizaje-estadistico": [
    {
      "nombre": "Pérdida cuadrática media",
      "formula": "\\mathrm{ECM}=\\frac1n\\sum_{i=1}^n(y_i-\\hat y_i)^2",
      "simbolos": "n cuenta los casos, y es el valor observado e ŷ su predicción.",
      "condiciones": "Para estimar el rendimiento fuera de muestra, separa estos casos de los usados durante el ajuste.",
      "ejemplo": "Con errores −1 y 3 se obtiene (1+9)/2=5."
    }
  ],
  "computacion-cientifica": [
    {
      "nombre": "Orden observado por refinamiento",
      "formula": "p\\approx\\frac{\\log(e_h/e_{h/2})}{\\log 2}",
      "simbolos": "h es el tamaño de paso y e el error medido con la misma norma.",
      "condiciones": "Supone errores positivos y régimen aproximadamente proporcional a h elevado a p.",
      "ejemplo": "Al pasar de 0,04 a 0,01 tras dividir el paso por dos, el orden observado es 2."
    }
  ],
  "logica-computabilidad": [
    {
      "nombre": "Decidir un lenguaje",
      "formula": "",
      "simbolos": "Un decisor acepta las palabras que pertenecen al lenguaje y rechaza las restantes.",
      "condiciones": "Debe detenerse en todas las entradas.",
      "ejemplo": "Un reconocedor que termina cuando encuentra una coincidencia aún necesita resolver qué hace si nunca la encuentra."
    }
  ],
  "optimizacion-discreta": [
    {
      "nombre": "Cota por relajación",
      "formula": "z_{\\rm rel}\\le z_{\\rm ent}",
      "simbolos": "En minimización, z rel y z ent son los valores óptimos relajado y entero.",
      "condiciones": "La relajación conserva el objetivo y amplía el conjunto factible. En maximización cambia la desigualdad.",
      "ejemplo": "Una cota inferior de 4,3 implica coste al menos 5 si todos los costes factibles son enteros."
    }
  ],
  "teoria-juegos": [
    {
      "nombre": "Utilidad de una mezcla",
      "formula": "U=p u_1+(1-p)u_2",
      "simbolos": "p es la probabilidad de la primera acción y u₁,u₂ son los pagos frente a una estrategia rival fijada.",
      "condiciones": "p está entre cero y uno. Los pagos deben usar la misma escala.",
      "ejemplo": "Si p=0,25 y los pagos son 8 y 0, la utilidad esperada vale 2."
    }
  ],
  "informacion-codigos": [
    {
      "nombre": "Entropía en bits",
      "formula": "H=-\\sum_i p_i\\log_2 p_i",
      "simbolos": "p es la distribución de los símbolos. La base del logaritmo determina la unidad.",
      "condiciones": "Las probabilidades suman 1 y el término con p=0 cuenta como cero.",
      "ejemplo": "Dos símbolos equiprobables producen un bit por símbolo."
    }
  ],
  "criptografia-matematica": [
    {
      "nombre": "Inverso en aritmética modular",
      "formula": "ax\\equiv1\\pmod m\\iff m\\mid(ax-1)",
      "simbolos": "a es el número, x un candidato a inverso y m el módulo.",
      "condiciones": "Para m mayor que 1 existe inverso si a y m son coprimos.",
      "ejemplo": "3 por 5 es 15. Como 15−1 es múltiplo de 7, 5 es inverso de 3 módulo 7."
    }
  ],
  "financiera-valoracion": [
    {
      "nombre": "Valor actual de flujos",
      "formula": "V_0=\\sum_{t=1}^n\\frac{C_t}{(1+i)^t}",
      "simbolos": "C es el flujo al final de cada periodo, i el tipo efectivo por periodo y n la cantidad de periodos.",
      "condiciones": "Tipo constante, superior a −1. Fechas y frecuencia deben coincidir con el tipo.",
      "ejemplo": "Un cobro de 110 en un periodo con tipo del 10 % tiene valor actual 100."
    }
  ],
  "antes-de-contar": [
    {
      "nombre": "Agrupar y emparejar",
      "formula": "",
      "simbolos": "Un criterio es la pista que eliges para separar objetos, como el color. Una pareja reúne un objeto de cada grupo.",
      "condiciones": "Usa la misma pista durante una clasificación. Para comparar, empareja cada objeto una sola vez.",
      "ejemplo": "Pon una cuchara junto a cada plato. Si sobran dos platos, hay dos platos más que cucharas."
    },
    {
      "nombre": "Contar y conservar",
      "formula": "",
      "simbolos": "La última palabra al contar dice cuántos hay en total. Cero significa que no queda ninguno.",
      "condiciones": "Toca cada objeto una vez. Si solo los mueves, la cantidad se conserva.",
      "ejemplo": "Cuenta cuatro botones y sepáralos. Hay cuatro aunque la fila sea más larga."
    },
    {
      "nombre": "Partir, repetir y medir",
      "formula": "",
      "simbolos": "Partir una colección consiste en repartir sus objetos entre grupos. En un patrón hay un trozo que vuelve a empezar.",
      "condiciones": "Al medir una longitud, repite unidades iguales sin dejar huecos ni montarlas unas sobre otras.",
      "ejemplo": "Una cinta ocupa tres bloques iguales. Si apartas dos bloques y queda uno, siguen siendo tres bloques."
    }
  ],
  "aritmetica-primaria": [
    {
      "nombre": "Cambio e inicio",
      "formula": "F=I+C",
      "simbolos": "I es la cantidad inicial, C lo que llega y F lo que hay al final. El signo igual indica que ambos lados valen lo mismo.",
      "condiciones": "Si se quitan objetos, réstalos al inicio. Para deshacer una llegada, resta lo que llegó al final.",
      "ejemplo": "Llegaron 4 cartas y ahora hay 13. Antes había 13−4=9."
    },
    {
      "nombre": "División con resto",
      "formula": "D=dq+r",
      "simbolos": "D es el total, d es el tamaño de un grupo, q es el número de grupos completos y r es el resto.",
      "condiciones": "Con objetos enteros y d positivo, el resto es menor que d y puede ser cero. Si d cuenta grupos, q cuenta objetos por grupo.",
      "ejemplo": "Con 26 personas y coches de 4 plazas, 26=4×6+2. Se necesitan siete coches."
    },
    {
      "nombre": "Filas y combinaciones",
      "formula": "N=ab",
      "simbolos": "a cuenta las filas y b los objetos de cada fila. N es el total.",
      "condiciones": "Para contar combinaciones, cada opción del primer grupo debe poder combinarse con cada opción del segundo.",
      "ejemplo": "Con 3 camisetas y 2 pantalones puedes formar 3×2=6 conjuntos."
    }
  ],
  "decimal-medida": [
    {
      "nombre": "Valor de posición",
      "formula": "1=10\\times0{,}1=100\\times0{,}01",
      "simbolos": "Una décima es una de diez partes iguales de la unidad. Una centésima es una de cien.",
      "condiciones": "Compara cantidades en la misma unidad. El cero entre cifras mantiene el lugar de las demás.",
      "ejemplo": "3,05 € son 3 euros y 5 céntimos. 3,50 € son 3 euros y 50 céntimos."
    },
    {
      "nombre": "Cambiar de unidad de área o volumen",
      "formula": "1\\,\\mathrm{m}^2=10\\,000\\,\\mathrm{cm}^2,\\quad 1\\,\\mathrm{m}^3=1\\,000\\,000\\,\\mathrm{cm}^3",
      "simbolos": "m es metro y cm es centímetro. El ² cuenta dos dimensiones y el ³ cuenta tres.",
      "condiciones": "Un metro contiene 100 centímetros. Aplica ese factor en cada dimensión.",
      "ejemplo": "Un cuadrado de 1 m de lado tiene 100 filas de 100 cm², en total 10 000 cm²."
    },
    {
      "nombre": "Duración y cambio",
      "formula": "D=F-I,\\quad C=E-P",
      "simbolos": "F e I son el instante final e inicial. E es dinero entregado, P el precio y C el cambio.",
      "condiciones": "Expresa los instantes en la misma unidad, contando también los días si cruzas medianoche. Expresa los importes en la misma moneda.",
      "ejemplo": "De 9:50 a 10:15 van 10+15=25 minutos. Al pagar 3,40 € con 5 € vuelven 1,60 €."
    }
  ],
  "unidad-fracciones": [
    {
      "nombre": "Reconstruir el entero",
      "formula": "U=p\\div a\\times b",
      "simbolos": "p es una cantidad que representa a de las b partes iguales del entero U.",
      "condiciones": "a y b son enteros positivos. Divide primero por a para hallar una parte.",
      "ejemplo": "Si 12 fichas son tres quintos del montón, un quinto son 4 y el montón tiene 20."
    },
    {
      "nombre": "Sumar con partes del mismo tamaño",
      "formula": "\\frac{a}{d}+\\frac{b}{d}=\\frac{a+b}{d}",
      "simbolos": "d indica en cuántas partes iguales se corta el entero. a y b cuentan partes.",
      "condiciones": "Usa la misma unidad y el mismo denominador. Si difieren los denominadores, busca primero fracciones equivalentes.",
      "ejemplo": "Medio litro más un cuarto son dos cuartos más un cuarto, es decir, tres cuartos de litro."
    },
    {
      "nombre": "Dividir para saber cuántas porciones caben",
      "formula": "\\frac{a}{b}\\div\\frac{c}{d}=\\frac{a}{b}\\times\\frac{d}{c}",
      "simbolos": "La primera fracción es la cantidad disponible. La segunda es el tamaño de una porción.",
      "condiciones": "Ambas deben referirse a la misma unidad. Los denominadores y el tamaño de la porción han de ser distintos de cero.",
      "ejemplo": "En tres cuartos de litro caben seis porciones de un octavo: tres cuartos son seis octavos."
    }
  ],
  "aritmetica-divisibilidad": [
    {
      "nombre": "Máximo común divisor",
      "formula": "\\operatorname{MCD}(a,b)",
      "simbolos": "a y b son dos cantidades enteras positivas. El MCD es el mayor entero que divide ambas sin resto.",
      "condiciones": "Para calcularlo con primos, conserva los factores comunes con el menor exponente.",
      "ejemplo": "12=2²×3 y 18=2×3². Con 12 rojas y 18 azules salen 6 bolsas iguales con 2 rojas y 3 azules."
    },
    {
      "nombre": "Mínimo común múltiplo",
      "formula": "\\operatorname{mcm}(a,b)",
      "simbolos": "El mcm es el menor múltiplo positivo que comparten a y b. Un múltiplo de a se obtiene al multiplicar a por un entero.",
      "condiciones": "Para hallar la próxima coincidencia con el mcm, los ciclos deben empezar juntos y mantener periodos constantes.",
      "ejemplo": "Dos luces parpadean juntas ahora y repiten cada 6 y 8 segundos. Vuelven a coincidir a los 24 segundos."
    }
  ],
  "manos-y-numeros": [
    {
      "nombre": "Preparar una cantidad",
      "formula": "",
      "simbolos": "Emparejar consiste en dar una pieza a cada destinatario. Puedes reconocer cantidades pequeñas de un vistazo y comprobarlas al contar.",
      "condiciones": "Para preparar una cantidad exacta, para de entregar cuando hayas llegado a la cantidad pedida.",
      "ejemplo": "Ves dos puntos arriba y dos abajo. Para dar cuatro fichas, pon una sobre cada punto."
    },
    {
      "nombre": "Comparar longitudes y recorridos",
      "formula": "",
      "simbolos": "El inicio es el lugar desde donde se compara o se empieza a andar. Un giro cambia hacia dónde miras.",
      "condiciones": "Para comparar dos tiras rectas, alinea sus comienzos. Para seguir un camino, acuerda dónde empiezas y hacia dónde miras.",
      "ejemplo": "Desde la puerta, mira a la ventana. Avanza un paso y gira a tu derecha."
    },
    {
      "nombre": "Crear un patrón",
      "formula": "",
      "simbolos": "El motivo es el trocito que repites siempre en el mismo orden.",
      "condiciones": "Muestra dos repeticiones completas para enseñar cuál es tu regla.",
      "ejemplo": "Da una palmada y dos pisadas. Repite palmada, pisada, pisada. Después de las dos pisadas toca una palmada."
    }
  ],
  "recta-decenas": [
    {
      "nombre": "Agrupar y desagrupar",
      "formula": "10\\,\\text{unidades}=1\\,\\text{decena}",
      "simbolos": "Unidad es un objeto suelto. Decena es un grupo de diez. Diez decenas forman una centena.",
      "condiciones": "Al cambiar diez unidades por una decena se conserva la cantidad.",
      "ejemplo": "En 47 hay 4 decenas y 7 unidades. Si añades 3 unidades, formas una decena más y obtienes 50."
    },
    {
      "nombre": "Completar diez",
      "formula": "8+5=(8+2)+3",
      "simbolos": "Los paréntesis indican qué se junta primero. Separamos 5 en 2 y 3 porque a 8 le faltan 2 para llegar a 10.",
      "condiciones": "Conserva las partes del sumando al separarlo. En esta estrategia se elige una decena cercana.",
      "ejemplo": "Para 29+6, pasa 1 de las 6 unidades a 29. Queda 30+5=35."
    },
    {
      "nombre": "Igualdad y huecos",
      "formula": "a+b=c",
      "simbolos": "a y b son las partes y c el total. La igualdad se puede leer de izquierda a derecha o al revés.",
      "condiciones": "Para hallar una parte oculta, quita del total la parte conocida.",
      "ejemplo": "8+7=10+□. Ambos lados deben valer 15. En el hueco corresponde 5."
    }
  ],
  "calculo-agrupado": [
    {
      "nombre": "Reagrupación decimal",
      "formula": "1\\,\\text{centena}=10\\,\\text{decenas}=100\\,\\text{unidades}",
      "simbolos": "Una centena es un paquete de cien y una decena es un paquete de diez.",
      "condiciones": "Suma o resta columnas de igual valor. Al abrir un paquete, descuéntalo de la columna de origen.",
      "ejemplo": "402−18: abre una centena en diez decenas y una de ellas en diez unidades. Quedan 3 centenas, 9 decenas y 12 unidades. Al restar quedan 384."
    },
    {
      "nombre": "Distribuir una multiplicación",
      "formula": "a(b+c)=ab+ac",
      "simbolos": "a es el factor que multiplica tanto a b como a c. Escribir ab equivale a a×b.",
      "condiciones": "Divide un factor en sumandos cómodos y suma todos los productos parciales.",
      "ejemplo": "23×14=23×(10+4)=230+92=322."
    },
    {
      "nombre": "Dobles, mitades y paridad",
      "formula": "2n=n+n",
      "simbolos": "n es un número entero de objetos. 2n es su doble y se reparte en dos grupos de n.",
      "condiciones": "Un entero es par si se puede repartir en dos grupos iguales sin sobrante. Un impar deja una unidad.",
      "ejemplo": "14=2×7 es par. En 15 hay dos grupos de 7 y sobra uno."
    },
    {
      "nombre": "Comprobación de una división",
      "formula": "D=dq+r",
      "simbolos": "D es dividendo, d divisor, q cociente y r resto.",
      "condiciones": "Para división entera con d positivo hacen falta tanto D=dq+r como 0≤r<d.",
      "ejemplo": "97÷6 da 16 y sobra 1 porque 6×16+1=97 y 1 es menor que 6."
    },
    {
      "nombre": "Orden de las operaciones",
      "formula": "",
      "simbolos": "Los paréntesis piden resolver su interior primero. Luego vienen productos y divisiones, después sumas y restas.",
      "condiciones": "Entre operaciones del mismo nivel, sigue el orden de izquierda a derecha.",
      "ejemplo": "18÷3×2=6×2=12. En cambio, 18÷(3×2)=18÷6=3."
    }
  ],
  "medidas-cotidianas": [
    {
      "nombre": "Leer una regla o escala",
      "formula": "L=f-i",
      "simbolos": "i es la marca inicial, f la final y L la longitud medida.",
      "condiciones": "Comprueba cuánto vale cada intervalo y usa una sola unidad. El inicio puede estar en una marca distinta de cero.",
      "ejemplo": "Un lápiz empieza en 2,3 cm y acaba en 9,1 cm. Mide 9,1−2,3=6,8 cm."
    },
    {
      "nombre": "Horas, minutos y calendario",
      "formula": "1\\,\\mathrm{h}=60\\,\\mathrm{min},\\quad 1\\,\\text{día}=24\\,\\mathrm{h}",
      "simbolos": "h significa hora y min significa minuto. Una semana tiene siete días.",
      "condiciones": "Para contar tiempo transcurrido, cuenta los intervalos entre las fechas. Los meses pueden tener diferente duración.",
      "ejemplo": "Desde el lunes a las 23:40 hasta el martes a las 00:15 pasan 20+15=35 minutos."
    },
    {
      "nombre": "Compra y devolución",
      "formula": "C=E-P",
      "simbolos": "E es el dinero entregado, P el precio total y C el cambio que deben devolverte.",
      "condiciones": "Usa euros o céntimos en toda la cuenta. Un euro son cien céntimos. Si E es menor que P, falta dinero.",
      "ejemplo": "Pagas 5 € por una libreta de 3,75 €. Te devuelven 1,25 €, por ejemplo, 1 €, 20 céntimos y 5 céntimos."
    }
  ],
  "dibujar-y-orientarse": [
    {
      "nombre": "Punto, segmento y semirrecta",
      "formula": "",
      "simbolos": "Un punto señala una posición. Un segmento une dos extremos en línea recta. Una semirrecta sale de un punto y continúa sin fin en un sentido.",
      "condiciones": "Un dibujo en papel solo puede mostrar parte de una recta o de una semirrecta.",
      "ejemplo": "La ruta recta entre dos paradas tiene dos extremos. La representas con un segmento."
    },
    {
      "nombre": "Paralelas y perpendiculares",
      "formula": "",
      "simbolos": "Dos rectas paralelas distintas de un plano nunca se cortan. Dos perpendiculares se cortan formando cuatro ángulos rectos.",
      "condiciones": "Imagina las rectas prolongadas. Dos segmentos cortos pueden no tocarse aunque sus rectas sí se corten.",
      "ejemplo": "En una hoja rectangular los bordes opuestos son paralelos y dos bordes vecinos son perpendiculares."
    },
    {
      "nombre": "Leer un plano",
      "formula": "",
      "simbolos": "La leyenda explica los símbolos. Una flecha de orientación muestra la dirección acordada.",
      "condiciones": "Fija el punto desde el que empiezas y si izquierda y derecha se refieren al plano o a quien camina.",
      "ejemplo": "Si el norte está arriba y miras al sur, tu derecha apunta al oeste, a la izquierda del plano."
    }
  ],
  "angulos-y-poligonos": [
    {
      "nombre": "Medir un giro",
      "formula": "1\\,\\text{vuelta}=360^\\circ,\\quad \\tfrac14\\,\\text{vuelta}=90^\\circ",
      "simbolos": "El signo ° significa grados. El vértice es el punto donde se juntan los lados del ángulo.",
      "condiciones": "Pon el centro del transportador en el vértice. Escoge la escala que empieza en cero sobre el primer lado.",
      "ejemplo": "Si la lectura da 40° en una escala y 140° en la otra, un giro menor que un ángulo recto corresponde a 40°."
    },
    {
      "nombre": "Ángulos de un triángulo",
      "formula": "A+B+C=180^\\circ",
      "simbolos": "A, B y C representan las medidas de los tres ángulos interiores.",
      "condiciones": "Se aplica a triángulos planos. Un triángulo puede clasificarse a la vez por sus lados y por sus ángulos.",
      "ejemplo": "Si hay dos ángulos de 50°, el tercero mide 180°−100°=80°. Es isósceles y acutángulo."
    },
    {
      "nombre": "Perímetro",
      "formula": "P=l_1+l_2+\\cdots+l_n",
      "simbolos": "P es la longitud del contorno. Cada l representa la longitud de un lado y n es el número de lados.",
      "condiciones": "Cuenta cada borde del polígono una vez y usa la misma unidad. Si falta un lado, resta los conocidos del perímetro.",
      "ejemplo": "Un cuadrilátero de perímetro 22 cm tiene lados conocidos de 4, 5 y 7 cm. El cuarto mide 22−16=6 cm."
    }
  ],
  "transformaciones-cuadricula": [
    {
      "nombre": "Reflejar y girar",
      "formula": "",
      "simbolos": "En un reflejo, el eje queda a mitad de camino entre un punto y su imagen, en perpendicular. En un giro, cada punto conserva su distancia al centro.",
      "condiciones": "Un giro necesita centro, ángulo y sentido. Los puntos situados sobre el eje del reflejo permanecen fijos.",
      "ejemplo": "Una marca a dos casillas a la izquierda de un eje vertical queda a dos a la derecha al reflejarla."
    },
    {
      "nombre": "Traslación",
      "formula": "(x,y)\\longmapsto(x+a,y+b)",
      "simbolos": "x e y indican posición horizontal y vertical. a es el desplazamiento horizontal y b el vertical.",
      "condiciones": "Todos los puntos reciben el mismo desplazamiento. Si derecha y arriba son positivas, izquierda y abajo llevan signo negativo.",
      "ejemplo": "Desplazar (4,1) tres pasos a la izquierda y dos arriba da (1,3)."
    },
    {
      "nombre": "Cubrir el plano",
      "formula": "",
      "simbolos": "Una teselación cubre una región con piezas que encajan sin huecos ni solapamientos.",
      "condiciones": "Alrededor de un punto interior, los ángulos de las piezas que se reúnen deben sumar una vuelta completa.",
      "ejemplo": "Cuatro esquinas cuadradas encajan en el centro porque 4×90°=360°."
    }
  ],
  "areas-y-solidos": [
    {
      "nombre": "Área de rectángulos y paralelogramos",
      "formula": "A=bh",
      "simbolos": "A es área, b la base y h la distancia perpendicular a ella hasta el lado opuesto.",
      "condiciones": "Mide ambas longitudes en la misma unidad. En un paralelogramo inclinado, el lado oblicuo puede diferir de la altura.",
      "ejemplo": "Si la base mide 6 cm y la altura 4 cm, caben o se recomponen 24 cuadrados de 1 cm²."
    },
    {
      "nombre": "Área de un triángulo",
      "formula": "A=\\frac{bh}{2}",
      "simbolos": "b es la base elegida y h es la distancia perpendicular del vértice opuesto a la recta de esa base.",
      "condiciones": "Combina cada base con su propia altura. Si conoces A y b, recupera h dividiendo 2A por b.",
      "ejemplo": "Con 15 cm² y base 6 cm, duplica 15 para obtener 30 y divide por 6. La altura es 5 cm."
    },
    {
      "nombre": "Área de una figura con huecos",
      "formula": "A=A_{\\mathrm{exterior}}-A_{\\mathrm{huecos}}",
      "simbolos": "El área exterior cuenta toda la figura rellena. El área de los huecos cuenta la parte retirada.",
      "condiciones": "Si hay varios huecos separados, suma sus áreas. Cuenta cada parte una sola vez.",
      "ejemplo": "De una cartulina rectangular de 8 por 5 cm se retira un cuadrado de lado 2 cm. Quedan 40−4=36 cm²."
    },
    {
      "nombre": "Prisma rectangular: volumen y superficie",
      "formula": "V=abc,\\quad S=2(ab+ac+bc)",
      "simbolos": "a, b y c son las tres dimensiones perpendiculares. V cuenta cubos unidad. S cuenta cuadrados que recubren sus seis caras.",
      "condiciones": "La segunda fórmula supone que se incluyen todas las caras. Para una caja abierta, resta la cara que falta.",
      "ejemplo": "Una caja cerrada de 2×3×4 cm ocupa 24 cm³. Sus seis caras suman 2×(6+8+12)=52 cm²."
    },
    {
      "nombre": "Circunferencia y círculo",
      "formula": "L=2\\pi r=\\pi d,\\quad A=\\pi r^2",
      "simbolos": "L es la longitud del borde y A el área interior. El radio r va del centro al borde. El diámetro d cruza el centro y vale 2r. π es la razón constante L/d, aproximadamente 3,14.",
      "condiciones": "Usa longitudes en una sola unidad. El área se expresa en unidades cuadradas.",
      "ejemplo": "Un disco de diámetro 10 cm tiene radio 5 cm. El borde mide 10π cm y la cara ocupa 25π cm²."
    }
  ],
  "fracciones-representaciones": [
    {
      "nombre": "Una parte del total",
      "formula": "p=U\\times\\frac{a}{b}",
      "simbolos": "U es el entero de referencia, b el número de partes iguales y a cuántas de esas partes tomas. p es la cantidad obtenida.",
      "condiciones": "El denominador b debe ser positivo. En una colección de objetos indivisibles, comprueba si puedes formar las partes sin cortar objetos.",
      "ejemplo": "Tres cuartos de 20 canicas son 20÷4×3=15 canicas."
    },
    {
      "nombre": "Fracciones equivalentes",
      "formula": "\\frac{a}{b}=\\frac{ak}{bk}",
      "simbolos": "a y b son numerador y denominador. k multiplica a ambos por igual.",
      "condiciones": "b y k no pueden ser cero. Para simplificar con enteros, divide numerador y denominador por un divisor común.",
      "ejemplo": "3/4 y 9/12 caen en el mismo punto de la recta. Multiplicar por 3 parte cada cuarto en tres."
    },
    {
      "nombre": "Una parte de otra parte",
      "formula": "\\frac{a}{b}\\times\\frac{c}{d}=\\frac{ac}{bd}",
      "simbolos": "a/b indica qué parte tomas de la cantidad c/d. Los productos de arriba y abajo dan la fracción del entero original.",
      "condiciones": "b y d son positivos. Distingue la parte intermedia del entero de partida.",
      "ejemplo": "La mitad de tres quintos de una pizza son tres décimos: corta en dos cada quinto y toma tres piezas pequeñas."
    }
  ],
  "decimales-calculo": [
    {
      "nombre": "Sumar y restar decimales",
      "formula": "",
      "simbolos": "Alinea unidades con unidades, décimas con décimas y centésimas con centésimas. Puedes añadir ceros al final de la parte decimal.",
      "condiciones": "Convierte primero a la misma unidad. Si hace falta, cambia una unidad de un orden por diez del orden siguiente.",
      "ejemplo": "4,2−0,37=4,20−0,37=3,83."
    },
    {
      "nombre": "Escalar por potencias de diez",
      "formula": "10\\times0{,}1=1,\\quad 0{,}1\\div10=0{,}01",
      "simbolos": "Multiplicar por diez da a cada cifra un valor diez veces mayor. Dividir por diez da un valor diez veces menor.",
      "condiciones": "Escribe ceros cuando haga falta para conservar el lugar de las cifras.",
      "ejemplo": "0,048×100=4,8. Al deshacerlo, 4,8÷100=0,048."
    },
    {
      "nombre": "Producto y cociente decimal",
      "formula": "\\frac{a}{b}=\\frac{10a}{10b}",
      "simbolos": "a es el dividendo y b el divisor. Multiplicar ambos por diez conserva el cociente.",
      "condiciones": "b debe ser distinto de cero. Repite el cambio si hay varias cifras decimales en el divisor. En un producto, compensa cada factor de diez usado.",
      "ejemplo": "4,2÷0,06=420÷6=70. Para multiplicar 0,7×0,3, calcula 7×3 y divide entre 100: sale 0,21."
    },
    {
      "nombre": "Error al redondear",
      "formula": "e\\leq\\frac{u}{2}",
      "simbolos": "e es la distancia positiva o cero entre el valor real y el redondeado. u es la unidad del último lugar conservado.",
      "condiciones": "Esta cota vale al redondear al múltiplo más cercano de u. Recortar las cifras sin redondear tiene otra cota.",
      "ejemplo": "Si redondeas 3,146 a centésimas queda 3,15. El error 0,004 no supera 0,005, la mitad de una centésima."
    }
  ],
  "porcentajes-proporciones": [
    {
      "nombre": "Calcular parte y porcentaje",
      "formula": "p=T\\frac{r}{100},\\quad r=\\frac{100p}{T}",
      "simbolos": "T es el total de referencia. r es el número del porcentaje. p es la parte obtenida.",
      "condiciones": "Para recuperar r, el total debe ser distinto de cero. Señala siempre de qué total hablas.",
      "ejemplo": "Si hay 6 fichas verdes en una bolsa de 24, ocupan 100×6÷24=25 % de la bolsa."
    },
    {
      "nombre": "Deshacer un descuento",
      "formula": "F=I(1-r/100),\\quad I=\\frac{F}{1-r/100}",
      "simbolos": "I es el precio inicial. r es el porcentaje de descuento y F el precio final.",
      "condiciones": "El descuento se calcula sobre I. Para recuperar I a partir de F y r, el descuento debe ser menor del 100 %.",
      "ejemplo": "Tras descontar el 20 %, pagas 36 €. Se conserva el 80 %, así que el precio original era 36÷0,8=45 €."
    },
    {
      "nombre": "Proporción y cuota fija",
      "formula": "y=kx,\\quad y=c+kx",
      "simbolos": "x cuenta unidades, k es el precio por unidad, c es una cuota fija e y es el importe total.",
      "condiciones": "La primera relación es proporcional si k es constante. La segunda incluye una cuota incluso con cero unidades.",
      "ejemplo": "Con 3 € de cuota y 2 € por viaje, cuatro viajes cuestan 3+2×4=11 €. Ocho viajes cuestan 19 €."
    },
    {
      "nombre": "Escala de un plano",
      "formula": "R=nD",
      "simbolos": "En una escala 1:n, D mide la distancia en el dibujo, n indica cuántas veces se amplía y R es la distancia real.",
      "condiciones": "Usa primero la misma unidad en el plano y en la realidad. Después convierte al tamaño de unidad que te convenga.",
      "ejemplo": "A escala 1:500, 7 cm representan 3500 cm, es decir, 35 m."
    }
  ],
  "patrones-y-algoritmos": [
    {
      "nombre": "Crecimiento a saltos iguales",
      "formula": "v_n=v_1+(n-1)d",
      "simbolos": "v₁ es el primer valor, n es el puesto empezando por 1 y d es el cambio fijo por paso. vₙ es el valor en el puesto n.",
      "condiciones": "Solo se aplica cuando el mismo cambio se repite en todos los pasos.",
      "ejemplo": "En 4, 7, 10… el salto es 3. El quinto valor es 4+4×3=16."
    },
    {
      "nombre": "Deshacer una cadena",
      "formula": "",
      "simbolos": "Una operación inversa deshace otra. Recorre los pasos de la historia empezando por el último.",
      "condiciones": "Para deshacer una multiplicación mediante división, el factor que conoces debe ser distinto de cero.",
      "ejemplo": "Multipliqué un número por 3 y sumé 5; obtuve 26. Resta 5 y después divide 21 por 3: empecé con 7."
    },
    {
      "nombre": "Potencias",
      "formula": "a^n=\\underbrace{a\\times a\\times\\cdots\\times a}_{n\\ \\text{factores}}",
      "simbolos": "a es la base o factor repetido; n es el exponente e indica cuántas veces aparece como factor.",
      "condiciones": "Esta regla de producto repetido corresponde a exponentes enteros positivos. Con exponente 1 aparece un solo factor.",
      "ejemplo": "3⁴=3×3×3×3=81. El 4 dice cuántos factores hay."
    },
    {
      "nombre": "Seguir y probar un algoritmo",
      "formula": "",
      "simbolos": "Una secuencia da el orden, una condición decide entre caminos y un bucle repite instrucciones.",
      "condiciones": "Comprueba el estado inicial, qué cambia en cada paso y cuándo parar. Prueba también el caso de cero repeticiones.",
      "ejemplo": "Empieza en (2,1) y repite tres veces «sube una casilla». Terminas en (2,4). Si repites cero veces, sigues en (2,1)."
    }
  ],
  "datos-primaria": [
    {
      "nombre": "Escala de un pictograma",
      "formula": "T=nv",
      "simbolos": "n cuenta los dibujos y v indica cuánto vale cada dibujo completo. T es la cantidad representada.",
      "condiciones": "Lee la leyenda antes de contar. Usa medios dibujos solo cuando se admitan e interpreten con la misma escala.",
      "ejemplo": "Si un dibujo representa cuatro libros, dos dibujos y medio representan 2,5×4=10 libros."
    },
    {
      "nombre": "Media aritmética",
      "formula": "\\bar{x}=\\frac{x_1+\\cdots+x_n}{n}",
      "simbolos": "Cada x es un dato y n cuenta cuántos datos hay. La media es el reparto igual de su suma.",
      "condiciones": "Cuenta todas las observaciones, incluidas las repetidas. Debe haber al menos una.",
      "ejemplo": "Para 2, 2, 5 y 11, la suma es 20. Si se repartiera por igual tocarían 5."
    },
    {
      "nombre": "Mediana y moda",
      "formula": "",
      "simbolos": "Ordena los datos. La mediana es el valor central o, si hay dos centrales, su media. La moda es el valor con mayor frecuencia.",
      "condiciones": "Usa datos numéricos para promediar dos centrales. Varias categorías pueden compartir la frecuencia máxima.",
      "ejemplo": "En 2, 2, 5 y 11, los centrales son 2 y 5: mediana 3,5. El valor más repetido es 2."
    },
    {
      "nombre": "Rango",
      "formula": "R=x_{\\max}-x_{\\min}",
      "simbolos": "R es la distancia entre el dato mayor y el menor. Los subíndices máx. y mín. señalan esos extremos.",
      "condiciones": "Al comparar grupos, recoge la misma magnitud y utiliza las mismas unidades. Un extremo aislado puede aumentar mucho el rango.",
      "ejemplo": "En 2, 2, 5 y 11 el rango es 11−2=9. Si 11 cambia a 31, el rango pasa a 29."
    }
  ],
  "azar-primaria": [
    {
      "nombre": "Probabilidad por recuento",
      "formula": "P(A)=\\frac{f}{n}",
      "simbolos": "A es el suceso, f cuenta resultados favorables y n todos los resultados posibles.",
      "condiciones": "Los resultados contados deben tener la misma probabilidad y n debe ser positivo. Un suceso imposible tiene probabilidad 0 y uno seguro, 1.",
      "ejemplo": "Con dos monedas equilibradas e independientes hay cuatro pares ordenados igualmente probables. En dos aparece exactamente una cara: 2/4=1/2."
    },
    {
      "nombre": "Frecuencia relativa",
      "formula": "h=\\frac{k}{N}",
      "simbolos": "N es el número de ensayos y k cuántas veces ocurrió el suceso. h es la frecuencia relativa observada.",
      "condiciones": "Hace falta al menos un ensayo. Al predecir nuevos ensayos supone que se mantienen las condiciones. La predicción es aproximada.",
      "ejemplo": "Con 18 rojos en 60 giros, h=0,30. En otros 50 giros, 0,30×50=15 es una estimación."
    }
  ],
  "historias-suma-resta": [
    {
      "nombre": "Parte oculta y comparación",
      "formula": "T=a+b,\\quad D=M-m",
      "simbolos": "T reúne las partes a y b. M es la cantidad mayor, m la menor y D la diferencia.",
      "condiciones": "Las partes sumadas no deben solaparse. En una comparación, identifica quién tiene más aunque el enunciado pregunte por la otra persona.",
      "ejemplo": "Luz tiene 18 cromos, cinco más que Ali. Ali tiene 18−5=13. Entre ambas hay 31."
    },
    {
      "nombre": "Encadenar cambios",
      "formula": "F=I+E-S",
      "simbolos": "I es la cantidad inicial, E todo lo que entra, S todo lo que sale y F el resultado.",
      "condiciones": "Usa los cambios del mismo conjunto y en la misma unidad. Para una respuesta única deben conocerse o poder deducirse los datos necesarios.",
      "ejemplo": "Quedan 14 después de recibir 6 y regalar 4. Deshaz los cambios: 14+4−6=12 al inicio."
    }
  ],
  "historias-multiplicativas": [
    {
      "nombre": "Comparación multiplicativa",
      "formula": "M=kR",
      "simbolos": "R es la cantidad de referencia; k el número de veces que se toma y M el resultado.",
      "condiciones": "El factor k compara cantidades de la misma magnitud. Para recuperar R por división, k debe ser distinto de cero.",
      "ejemplo": "Una cuerda mide 24 m y es tres veces tan larga como otra. La otra mide 24÷3=8 m."
    },
    {
      "nombre": "Precio por unidad",
      "formula": "u=\\frac{P}{q}",
      "simbolos": "P es el precio del paquete, q es la cantidad comprada y u el coste de una unidad.",
      "condiciones": "Convierte antes a la misma unidad de cantidad en todos los paquetes. q debe ser positiva.",
      "ejemplo": "Una bolsa de 750 g cuesta 3 €. Como pesa 0,75 kg, cuesta 3÷0,75=4 €/kg."
    },
    {
      "nombre": "Filas, columnas y sobrantes",
      "formula": "T=fc+r",
      "simbolos": "f cuenta filas completas, c objetos por fila y r los sobrantes. T es el total.",
      "condiciones": "Para filas iguales con c positivo, exige 0≤r<c. Si r=0, los posibles tamaños de fila son divisores de T.",
      "ejemplo": "Con 42 plantas y filas de 6, haces 7 filas sin resto. Si solo sabes que hay 42 plantas, también podrían ser 3 filas de 14."
    }
  ],
  "racionalizacion": [
    {
      "nombre": "Conjugado y raíces de índice mayor",
      "formula": "(u+v)(u-v)=u^2-v^2,\\qquad \\frac1{\\sqrt[n]{a^k}}=\\frac{\\sqrt[n]{a^{n-k}}}{a}",
      "simbolos": "u y v son los términos del binomio. n es el índice de la raíz, a la base y k el exponente. El conjugado cambia el signo entre los términos.",
      "condiciones": "En un cociente, el denominador y el factor por el que se amplifica deben ser distintos de cero. La segunda fórmula se presenta con a positivo y 0<k<n.",
      "ejemplo": "Para 1/(3+√5), multiplica arriba y abajo por 3−√5. El denominador es 9−5=4 y queda (3−√5)/4."
    }
  ],
  "ecuaciones-radicales": [
    {
      "nombre": "Aislar y comprobar una raíz",
      "formula": "\\sqrt{F(x)}=G(x)\\ \\Longleftrightarrow\\ G(x)\\ge0\\ \\text{ y }\\ F(x)=G(x)^2",
      "simbolos": "x es la incógnita. F es el radicando y G la expresión del segundo miembro. La raíz cuadrada principal siempre es no negativa.",
      "condiciones": "F y G deben estar definidas. Si elevas al cuadrado sin controlar el signo, comprueba los candidatos en la ecuación inicial.",
      "ejemplo": "√(x+2)=x da x²−x−2=0. Los candidatos son 2 y −1. Solo 2 cumple que el segundo miembro sea no negativo."
    }
  ],
  "ecuaciones-bicuadradas": [
    {
      "nombre": "Sustituir el cuadrado de la incógnita",
      "formula": "t=x^2,\\quad at^2+bt+c=0,\\quad t=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}",
      "simbolos": "a, b y c son los coeficientes de ax⁴+bx²+c. t representa x². El signo ± recoge dos posibilidades.",
      "condiciones": "a≠0. Para soluciones reales se exige discriminante no negativo y t≥0. Si t=0 se obtiene únicamente x=0.",
      "ejemplo": "x⁴−5x²+4=0 da (t−1)(t−4)=0. Las raíces reales son −2, −1, 1 y 2."
    }
  ],
  "fracciones-algebraicas": [
    {
      "nombre": "Igualdad entre fracciones",
      "formula": "\\frac{A}{B}=\\frac{C}{D}\\ \\Longleftrightarrow\\ AD=BC\\quad(BD\\ne0)",
      "simbolos": "A y C son numeradores; B y D son denominadores. Todos pueden depender de x.",
      "condiciones": "Anota primero los valores que anulan algún denominador. Mantén esas exclusiones aunque un factor se simplifique.",
      "ejemplo": "(x²−1)/(x−1)=2 exige x≠1. Simplificar da x+1=2, pero el único candidato está excluido. No hay solución."
    }
  ],
  "formas-de-la-recta": [
    {
      "nombre": "Formas equivalentes de una recta",
      "formula": "(x,y)=P+t(u,v),\\quad x=x_0+tu,\\ y=y_0+tv,\\quad\\frac{x-x_0}{u}=\\frac{y-y_0}{v},\\quad Ax+By+C=0,\\quad y-y_0=m(x-x_0),\\quad y=mx+b",
      "simbolos": "P=(x₀,y₀) es un punto. (u,v) es un vector director no nulo; t recorre los reales. (A,B) es normal a la recta. m=v/u es la pendiente y b la ordenada en el origen.",
      "condiciones": "La forma continua escrita necesita u y v distintos de cero. Si u=0 la recta es x=x₀ y carece de pendiente finita. Si v=0 es y=y₀. Para la forma general, A y B no pueden ser ambos cero.",
      "ejemplo": "Por (2,1) con dirección (0,3) se tiene x=2, y=1+3t. La ecuación general es x−2=0. Por dos puntos distintos, resta sus coordenadas para obtener un director."
    }
  ],
  "distancia-paralelas": [
    {
      "nombre": "Ángulo y distancias en el plano",
      "formula": "d(P,r)=\\frac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}},\\quad d(r,s)=\\frac{|C_2-C_1|}{\\sqrt{A^2+B^2}},\\quad \\cos\\theta=\\frac{|\\mathbf u\\cdot\\mathbf v|}{\\|\\mathbf u\\|\\|\\mathbf v\\|}",
      "simbolos": "P=(x₀,y₀). A,B,C son los coeficientes de r. u y v son vectores directores de las dos rectas. θ es el menor ángulo entre ellas.",
      "condiciones": "Para restar constantes en dos paralelas, escribe antes ambas ecuaciones con los mismos A y B. Los vectores directores deben ser no nulos. Dos rectas secantes del plano tienen distancia mínima cero.",
      "ejemplo": "Para 3x+4y−2=0 y 6x+8y+6=0, divide la segunda por 2. La distancia es |3−(−2)|/5=1."
    }
  ],
  "recta-circunferencia": [
    {
      "nombre": "Comparar una recta con una circunferencia",
      "formula": "(x-h)^2+(y-k)^2=r^2,\\quad d=\\frac{|Ah+Bk+C|}{\\sqrt{A^2+B^2}}",
      "simbolos": "(h,k) es el centro, r el radio y d la distancia perpendicular del centro a la recta Ax+By+C=0.",
      "condiciones": "r>0 y (A,B) distinto de (0,0). Si d<r hay dos cortes. Si d=r la recta es tangente. Si d>r es exterior.",
      "ejemplo": "Para centro (1,2), radio 3 y recta x=4, d=|1−4|=3. La tangencia ocurre en (4,2)."
    }
  ],
  "dos-circunferencias": [
    {
      "nombre": "Posición relativa de dos circunferencias",
      "formula": "d=\\sqrt{(h_2-h_1)^2+(k_2-k_1)^2},\\quad L=|r_1-r_2|,\\quad U=r_1+r_2",
      "simbolos": "d separa los centros (h₁,k₁) y (h₂,k₂). L es la diferencia absoluta de radios y U su suma.",
      "condiciones": "Para radios positivos: d>U significa exteriores; d=U tangentes exteriores; L<d<U secantes; 0<d=L tangentes interiores; d<L una dentro de otra sin tocarse. Si d=0 y los radios son iguales, coinciden.",
      "ejemplo": "Con radios 5 y 2, los umbrales son 3 y 7. A distancia 4 hay dos cortes; a distancia 3 las circunferencias se tocan por dentro."
    }
  ],
  "tangentes-circunferencia": [
    {
      "nombre": "Tangente en un punto y tangentes desde el exterior",
      "formula": "(T-O)\\cdot(X-T)=0,\\quad (T-O)\\cdot(P-T)=0,\\quad \\|T-O\\|^2=r^2,\\quad PT=\\sqrt{OP^2-r^2}",
      "simbolos": "O es el centro, r el radio, T el punto de contacto, X un punto variable de la tangente y P el punto exterior dado. El punto indica producto escalar.",
      "condiciones": "En el primer caso T ya está dado y debe pertenecer a la circunferencia. Desde P exterior se resuelven conjuntamente perpendicularidad y pertenencia para hallar dos puntos T. Desde la circunferencia hay una tangente y desde el interior ninguna. La forma vectorial admite verticales.",
      "ejemplo": "En x²+y²=25, el radio hasta (3,4) es (3,4). La tangente es 3(x−3)+4(y−4)=0. Para P=(5,5) los contactos son (5,0) y (0,5), con tangentes x=5 e y=5."
    }
  ],
  "circunferencia-tres-puntos": [
    {
      "nombre": "Circunferencia determinada por tres puntos",
      "formula": "x^2+y^2+Dx+Ey+F=0,\\quad O=(-D/2,-E/2),\\quad r^2=(D^2+E^2)/4-F",
      "simbolos": "D, E y F son tres coeficientes desconocidos. O es el centro y r es el radio. Sustituye cada punto para obtener tres ecuaciones lineales.",
      "condiciones": "Tres puntos distintos no alineados determinan una única circunferencia. Tres distintos alineados no están en ninguna circunferencia. Si un punto se repite, quedan menos condiciones distintas.",
      "ejemplo": "Para (0,0), (4,0), (0,2), el primer punto da F=0, el segundo D=−4 y el tercero E=−2. El centro es (2,1) y el radio √5."
    }
  ],
  "polinomios-ruffini": [
    {
      "nombre": "División y teorema del resto",
      "formula": "P(x)=(x-a)Q(x)+P(a)",
      "simbolos": "P es el dividendo, x−a el divisor y Q el cociente. P(a) es el resto numérico.",
      "condiciones": "Ruffini en esta forma usa divisores mónicos de grado uno. Escribe cero para cada potencia ausente. a es raíz exactamente cuando P(a)=0.",
      "ejemplo": "En P=x³−4x se usa la fila 1,0,−4,0. Como P(2)=0, dividir por x−2 da Q=x²+2x."
    }
  ],
  "cuadraticas-inversas": [
    {
      "nombre": "Vértice, raíces y reconstrucción",
      "formula": "f(x)=a(x-h)^2+k,\\quad h=-\\frac b{2a},\\quad k=f(h),\\quad x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}",
      "simbolos": "a, b y c son los coeficientes en ax²+bx+c. (h,k) es el vértice. b²−4ac es el discriminante.",
      "condiciones": "a≠0. Un discriminante positivo da dos raíces reales distintas; cero da una doble; negativo no da raíces reales. Con el vértice conocido hace falta otro punto fuera de su eje para fijar a.",
      "ejemplo": "Vértice (2,−1) y punto (4,7) dan 7=a·4−1. Así a=2 y f(x)=2(x−2)²−1."
    }
  ],
  "matrices-parametros": [
    {
      "nombre": "Clasificación por rangos",
      "formula": "AX=b,\\quad r=\\operatorname{rg}(A),\\quad s=\\operatorname{rg}([A\\mid b])",
      "simbolos": "A es la matriz de coeficientes. X reúne las incógnitas, b los términos independientes. r y s son el número de pivotes tras escalonar.",
      "condiciones": "Si r<s el sistema es incompatible. Si r=s=n, número de incógnitas, la solución es única. Si r=s<n hay infinitas soluciones reales. Antes de dividir por una expresión con parámetro, estudia cuándo vale cero.",
      "ejemplo": "Para x+y=1 y x+ay=1, restar da (a−1)y=0. Si a≠1, queda (1,0). Si a=1, cualquier (1−t,t) sirve."
    }
  ],
  "finanzas-cuotas": [
    {
      "nombre": "Capitalización y cuota constante",
      "formula": "C_n=C_0(1+i)^n,\\qquad Q=\\frac{C_0 i}{1-(1+i)^{-n}}",
      "simbolos": "C₀ es el capital inicial, Cₙ el acumulado, i la tasa efectiva por período, n el número de períodos y Q la cuota al final de cada período.",
      "condiciones": "La cuota supone interés constante, pagos iguales y sin gastos añadidos. Para i=0 se usa Q=C₀/n. Alinea tasa y frecuencia de pago.",
      "ejemplo": "Si se prestan 100 a dos períodos al 10 % por período, Q=10/(1−1/1,1²)≈57,62. La última cuota puede ajustarse por el redondeo."
    }
  ],
  "decisiones-modelos": [
    {
      "nombre": "Puntuación ponderada",
      "formula": "S_j=\\sum_i w_i s_{ij},\\quad \\sum_i w_i=1",
      "simbolos": "sᵢⱼ puntúa la opción j en el criterio i. wᵢ es el peso de ese criterio. Sⱼ es la puntuación final.",
      "condiciones": "Expresa las puntuaciones en escalas comparables orientadas de modo que más sea mejor. Los pesos son no negativos. Un criterio obligatorio debe comprobarse aparte.",
      "ejemplo": "Con pesos 0,7 y 0,3, la opción (8,4) obtiene 6,8 y la opción (6,9) obtiene 6,9. La elección depende de esos pesos."
    }
  ],
  "enteros-intervalos": [
    {
      "nombre": "Valor absoluto e intervalos",
      "formula": "|x-c|\\le r\\ \\Longleftrightarrow\\ c-r\\le x\\le c+r",
      "simbolos": "x es el valor variable, c es el centro y r es la distancia máxima admitida. Los corchetes indican extremos incluidos.",
      "condiciones": "r≥0. Para una desigualdad estricta los extremos quedan fuera. Intersecar intervalos significa cumplir ambas condiciones.",
      "ejemplo": "|x−2|≤3 da [−1,5]. Si además x>0, la intersección es (0,5]."
    }
  ],
  "errores-medicion": [
    {
      "nombre": "Error absoluto y relativo",
      "formula": "E_a=|m-v|,\\qquad E_r=\\frac{E_a}{|v|},\\qquad E_{\\%}=100 E_r",
      "simbolos": "m es la medida, v el valor de referencia, Eₐ el error absoluto con las unidades de v y Eᵣ el error relativo sin unidades.",
      "condiciones": "Para error relativo se necesita v≠0. Un único error frente a una referencia no mide la repetibilidad de un instrumento.",
      "ejemplo": "Una medida de 19,8 cm para una referencia de 20 cm tiene error absoluto 0,2 cm y relativo 0,2/20=0,01, un 1 %."
    }
  ],
  "porcentajes-modelos": [
    {
      "nombre": "Variación inversa y mezclas",
      "formula": "V_f=V_i(1+p),\\quad V_i=\\frac{V_f}{1+p},\\quad c=\\frac{m_1c_1+m_2c_2}{m_1+m_2}",
      "simbolos": "Vᵢ y V𝒇 son valor inicial y final. p es el cambio expresado en tanto por uno, negativo para descuentos. m₁ y m₂ son las masas y c₁, c₂ las concentraciones en masa.",
      "condiciones": "Para invertir el cambio se exige p≠−1. Para mezclar se conservan masas y se usan concentraciones en la misma escala, con masa total positiva.",
      "ejemplo": "Tras un descuento del 20 % quedan 48 euros. Divide por 0,8 para recuperar los 60 euros iniciales."
    }
  ],
  "sistemas-metodos": [
    {
      "nombre": "Dos ecuaciones lineales",
      "formula": "ax+by=e,\\quad cx+dy=f,\\quad \\Delta=ad-bc,\\quad x=\\frac{ed-bf}{\\Delta},\\quad y=\\frac{af-ec}{\\Delta}",
      "simbolos": "x e y son incógnitas. a,b,c,d son coeficientes y e,f términos independientes. Δ es el determinante del sistema.",
      "condiciones": "Las fracciones necesitan Δ≠0. Si Δ=0, compara las filas completas por reducción para distinguir incompatibilidad y coincidencia.",
      "ejemplo": "En x+y=7, x−y=1, suma las ecuaciones para obtener 2x=8. Después y=3."
    }
  ],
  "sistemas-inecuaciones": [
    {
      "nombre": "Desigualdades y cambio de sentido",
      "formula": "a<b,\\ k<0\\ \\Longrightarrow\\ ka>kb,\\qquad S=S_1\\cap S_2",
      "simbolos": "a y b son valores ordenados; k es un factor negativo. S₁ y S₂ son los conjuntos de soluciones de dos restricciones simultáneas.",
      "condiciones": "Al multiplicar o dividir por una expresión de signo desconocido, estudia sus signos por intervalos. Los ceros del denominador siempre quedan fuera.",
      "ejemplo": "−2x<6 da x>−3. Si además x≤2, queda (−3,2]."
    }
  ],
  "geometria-razonamiento": [
    {
      "nombre": "Semejanza y cambio de escala",
      "formula": "k=\\frac{L'}L,\\quad A'=k^2 A,\\quad V'=k^3 V",
      "simbolos": "k es el cociente positivo de longitudes correspondientes. L, A y V designan longitud, área y volumen de la figura original; la prima indica la figura semejante.",
      "condiciones": "Las figuras deben ser semejantes. Duplicar una sola dimensión no permite aplicar la regla cúbica a un sólido.",
      "ejemplo": "Si todas las longitudes de una maqueta pasan a ser el triple, una zona de 4 cm² pasa a 36 cm² y un volumen de 4 cm³ pasa a 108 cm³."
    }
  ],
  "estadistica-agrupada": [
    {
      "nombre": "Histograma y media aproximada",
      "formula": "h_i=\\frac{f_i}{a_i},\\quad m_i=\\frac{L_i+U_i}{2},\\quad \\bar x\\approx\\frac{\\sum_i f_i m_i}{\\sum_i f_i}",
      "simbolos": "fᵢ es la frecuencia, aᵢ la anchura del intervalo, Lᵢ y Uᵢ sus extremos, mᵢ la marca de clase y hᵢ la altura o densidad.",
      "condiciones": "Con anchos diferentes, el área de cada barra debe representar la frecuencia. Usar la marca en lugar de cada observación da una aproximación.",
      "ejemplo": "Un intervalo [10,14) con 12 observaciones tiene marca 12 y altura 12/4=3 observaciones por unidad."
    }
  ],
  "eleccion-modelos": [
    {
      "nombre": "Reconocer crecimiento en datos",
      "formula": "y_{n+1}-y_n=d,\\qquad \\frac{y_{n+1}}{y_n}=q,\\qquad (g\\circ f)(x)=g(f(x))",
      "simbolos": "yₙ es el dato en la posición n; d es incremento constante y q razón constante. En una composición f actúa primero y g después.",
      "condiciones": "Para inferir un modelo a partir de diferencias o razones, comprueba que las abscisas estén igualmente espaciadas. El cociente necesita yₙ≠0. Una tabla finita admite varios modelos.",
      "ejemplo": "Para tiempos 0,1,2 y valores 5,10,20, las razones son 2. El modelo 5·2ˣ ajusta esos puntos, pero los datos por sí solos no prueban su validez futura."
    }
  ],
  "sistemas-no-lineales": [
    {
      "nombre": "Reducir suma y producto a una cuadrática",
      "formula": "x+y=S,\\quad xy=P\\ \\Longrightarrow\\ t^2-St+P=0",
      "simbolos": "x e y son los números buscados; S es su suma y P su producto. Cada raíz t de la cuadrática representa uno de ellos.",
      "condiciones": "Con datos reales, S²−4P debe ser no negativo para obtener números reales. Si las incógnitas tienen papeles distintos, conserva ambos órdenes cuando proceda.",
      "ejemplo": "Si x+y=7 y xy=10, la cuadrática es t²−7t+10=(t−2)(t−5). Los pares ordenados posibles son (2,5) y (5,2)."
    }
  ],
  "complejos-polares": [
    {
      "nombre": "Módulo, potencia y raíces complejas",
      "formula": "z=r(\\cos\\theta+i\\sin\\theta),\\quad z^n=r^n(\\cos n\\theta+i\\sin n\\theta),\\quad \\theta_k=\\frac{\\theta+2k\\pi}{n}",
      "simbolos": "i cumple i²=−1. r es el módulo y θ el argumento en radianes. Para las raíces n-ésimas, θₖ es cada argumento y el módulo de cada raíz es la raíz n-ésima de r.",
      "condiciones": "Para z≠0 se obtienen n raíces distintas tomando k=0,…,n−1, con n entero positivo. El cero tiene raíz cero y argumento indefinido.",
      "ejemplo": "Para las raíces cúbicas de 8, el módulo es 2 y los argumentos son 0, 2π/3 y 4π/3."
    }
  ],
  "trigonometria-ambigua": [
    {
      "nombre": "Ley de los senos y soluciones suplementarias",
      "formula": "\\frac a{\\sin A}=\\frac b{\\sin B},\\quad \\sin B=\\frac{b\\sin A}{a},\\quad K=\\frac12 ab\\sin C",
      "simbolos": "a, b son los lados opuestos a los ángulos A, B. C es el ángulo comprendido entre a y b. K es el área.",
      "condiciones": "Con 0<sen B<1, prueba el valor principal y su suplementario; conserva solo ángulos positivos cuya suma con A sea menor que 180°. Si sen B>1 no existe triángulo.",
      "ejemplo": "A=30°, a=5 y b=8 dan sen B=0,8. B≈53,13° o 126,87° y en ambos casos queda sitio para un tercer ángulo."
    }
  ],
  "asintotas-continuidad": [
    {
      "nombre": "Continuidad y asíntota oblicua",
      "formula": "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)=f(a),\\quad m=\\lim_{x\\to\\infty}\\frac{f(x)}x,\\quad b=\\lim_{x\\to\\infty}(f(x)-mx)",
      "simbolos": "a es el punto estudiado. Los signos − y + indican aproximación desde la izquierda o la derecha. y=mx+b es la recta candidata en el infinito.",
      "condiciones": "Para continuidad interior deben coincidir los dos límites y el valor. Para la asíntota oblicua, m y b deben ser finitos y m distinto de cero. Estudia cada infinito por separado.",
      "ejemplo": "f(x)=(x²+1)/x=x+1/x. Al crecer x, la diferencia f(x)−x tiende a 0 y la asíntota es y=x."
    }
  ],
  "derivacion-teoremas": [
    {
      "nombre": "Reglas de derivación y teorema del valor medio",
      "formula": "(uv)'=u'v+uv',\\quad (u/v)'=\\frac{u'v-uv'}{v^2},\\quad (f\\circ g)'=(f'\\circ g)g',\\quad f'(c)=\\frac{f(b)-f(a)}{b-a}",
      "simbolos": "La prima indica derivada. u, v, f y g son funciones. a,b son extremos con a<b; c es algún punto interior.",
      "condiciones": "El cociente exige v≠0. Para el teorema, f debe ser continua en [a,b] y derivable en (a,b). Si además f(a)=f(b), se obtiene Rolle y f′(c)=0.",
      "ejemplo": "Para f(x)=x² en [1,3], la tasa media es (9−1)/2=4. Como f′(x)=2x, el punto garantizado es c=2."
    }
  ],
  "tecnicas-integracion": [
    {
      "nombre": "Sustitución, partes, área y media",
      "formula": "u=g(x),\\ du=g'(x)\\,dx,\\quad \\int u\\,dv=uv-\\int v\\,du,\\quad A=\\int_a^b |f-g|\\,dx,\\quad f_{\\rm med}=\\frac1{b-a}\\int_a^b f(x)\\,dx",
      "simbolos": "u es la nueva variable en sustitución. En partes u y v son funciones elegidas. A representa el área entre dos gráficas; fₘₑ𝒹 es el valor medio.",
      "condiciones": "En una integral definida, cambia también los límites si cambias de variable. Divide en los cruces al quitar el valor absoluto. Para el valor medio, b>a e integral existente.",
      "ejemplo": "Entre y=x e y=0 desde −1 hasta 1, se suman los dos triángulos de área 1/2. El área vale 1, aunque la integral de x vale 0."
    }
  ],
  "geometria-espacio": [
    {
      "nombre": "Plano, corte y distancia",
      "formula": "\\mathbf n=(B-A)\\times(C-A),\\quad \\mathbf n\\cdot(X-A)=0,\\quad X=P+t\\mathbf v,\\quad d(P,\\pi)=\\frac{|\\mathbf n\\cdot(P-A)|}{\\|\\mathbf n\\|}",
      "simbolos": "A,B,C son tres puntos del plano π. n es una normal, × el producto vectorial y · el escalar. P es un punto y v es el director de una recta.",
      "condiciones": "Tres puntos alineados dan n=0 y no fijan plano único. Para cortar la recta con el plano, sustituye X. Si n·v=0, la recta es paralela al plano o está contenida en él.",
      "ejemplo": "En el plano z=2 toma A=(0,0,2) y n=(0,0,1). Desde P=(1,3,7) la distancia es |7−2|=5."
    }
  ],
  "probabilidad-aproximaciones": [
    {
      "nombre": "Binomial, normal y corrección de continuidad",
      "formula": "P(X=k)=\\binom nk p^k(1-p)^{n-k},\\quad \\mu=np,\\quad \\sigma=\\sqrt{np(1-p)},\\quad P(X\\le k)\\approx\\Phi\\!\\left(\\frac{k+0.5-\\mu}{\\sigma}\\right)",
      "simbolos": "n es el número de ensayos, p la probabilidad de éxito, k el número de éxitos, μ la media y σ la desviación típica. Φ acumula probabilidad de la normal estándar.",
      "condiciones": "Binomial supone ensayos independientes con dos resultados y p fija. Comprueba que éxitos y fracasos esperados sean suficientemente numerosos antes de aproximar. La aproximación puede ser peor en colas extremas.",
      "ejemplo": "Con n=100 y p=0,5, μ=50 y σ=5. Para como máximo 54 éxitos, el límite continuo es 54,5 y se usa Φ(0,9)."
    }
  ],
  "estadistica-bidimensional": [
    {
      "nombre": "Covarianza y recta de regresión",
      "formula": "s_{xy}=\\frac1n\\sum_i(x_i-\\bar x)(y_i-\\bar y),\\quad b=\\frac{s_{xy}}{s_x^2},\\quad \\hat y=\\bar y+b(x-\\bar x)",
      "simbolos": "(xᵢ,yᵢ) son pares de datos. Las barras indican medias. sₓ² es la varianza de x con divisor n; b es la pendiente y ŷ la predicción de y.",
      "condiciones": "Se exige variación en x para estimar la pendiente. Usa el mismo divisor para covarianza y varianza. La asociación no demuestra causalidad y extrapolar añade incertidumbre.",
      "ejemplo": "Para (1,3), (2,5), (3,7), cada unidad de x suma dos a y. Las medias son 2 y 5 y la recta ajustada es ŷ=5+2(x−2)."
    }
  ],
  "intervalos-muestra": [
    {
      "nombre": "Intervalo normal y tamaño de muestra",
      "formula": "\\bar x\\pm z_{1-\\alpha/2}\\frac{\\sigma}{\\sqrt n},\\qquad n\\ge\\left(\\frac{z_{1-\\alpha/2}\\sigma}{E}\\right)^2",
      "simbolos": "x̄ es la media observada, σ la desviación poblacional conocida, n el tamaño muestral, z el cuantil normal y E el margen de error deseado.",
      "condiciones": "Muestreo aleatorio independiente y población normal o aproximación suficientemente justificada. Si σ es desconocida, el método cambia. Redondea n hacia arriba.",
      "ejemplo": "Para un 95 %, σ=10 y margen E=2, calcula (1,96·10/2)²=96,04. Se necesitan al menos 97 observaciones."
    }
  ],
  "optimos-regiones": [
    {
      "nombre": "Objetivo lineal y restricciones",
      "formula": "Z=c_1x+c_2y,\\qquad a_i x+b_i y\\le d_i",
      "simbolos": "x e y son decisiones. Z es el objetivo y c₁,c₂ sus ganancias o costes por unidad. Cada índice i identifica una restricción con límite dᵢ.",
      "condiciones": "En un polígono factible cerrado y acotado, un óptimo lineal se alcanza en algún vértice. Una arista completa puede ser óptima. Verifica factibilidad y si se exigen enteros.",
      "ejemplo": "Para x≥0, y≥0 y x+y≤4, maximizar 2x+2y da 8 en cada punto del segmento entre (4,0) y (0,4)."
    }
  ],
  "modelos-sociales": [
    {
      "nombre": "Ingreso, beneficio y acumulación",
      "formula": "I(q)=q\\,p(q),\\quad B(q)=I(q)-C(q),\\quad Q(b)-Q(a)=\\int_a^b v(t)\\,dt",
      "simbolos": "q es cantidad vendida, p el precio por unidad, I el ingreso, C el coste y B el beneficio. v(t) es un flujo por unidad de tiempo y Q una cantidad acumulada.",
      "condiciones": "El equilibrio económico exige B=0. Conserva solo cantidades admisibles. Un flujo debe estar en unidades compatibles con el tiempo de integración.",
      "ejemplo": "Si p(q)=10−q y C(q)=16, el equilibrio cumple q(10−q)=16. Las cantidades q=2 y q=8 dan ingreso 16."
    }
  ],
  "planificacion-redes": [
    {
      "nombre": "Inicio más temprano y camino crítico",
      "formula": "I_j=\\max_{i\\in\\mathrm{pred}(j)} F_i,\\qquad F_j=I_j+d_j",
      "simbolos": "Iⱼ es el inicio más temprano de la tarea j, Fⱼ su final, dⱼ su duración y pred(j) el conjunto de sus predecesoras obligatorias.",
      "condiciones": "En una red de precedencias sin ciclos, una tarea inicial empieza en cero. Si hay personal o máquinas compartidos, las precedencias por sí solas pueden subestimar la duración.",
      "ejemplo": "Dos tareas de 3 y 5 horas empiezan juntas. Una tarea posterior de 2 horas requiere ambas. Empieza en la hora 5 y acaba en la 7."
    }
  ],
  "repartos-elecciones": [
    {
      "nombre": "Cuotas y restos mayores",
      "formula": "q_i=\\frac{S v_i}{\\sum_j v_j},\\qquad a_i=\\lfloor q_i\\rfloor,\\qquad r_i=q_i-a_i",
      "simbolos": "S es el número entero de puestos, vᵢ el número de votos, qᵢ la cuota ideal, aᵢ la parte entera inicialmente asignada y rᵢ el resto.",
      "condiciones": "La suma de votos debe ser positiva. Reparte los puestos sobrantes en orden de resto descendente y acuerda cómo resolver empates. Este procedimiento corresponde al método de restos mayores.",
      "ejemplo": "Para 5 puestos y votos 50,30,20, las cuotas son 2,5; 1,5 y 1. Tras asignar 2,1,1 sobra un puesto y hay empate entre los dos primeros."
    }
  ],
  "operaciones-radicales": [
    {
      "nombre": "Extraer factores y sumar radicales",
      "formula": "\\sqrt{a^2b}=|a|\\sqrt b,\\quad u\\sqrt b+v\\sqrt b=(u+v)\\sqrt b,\\quad \\sqrt[n]{a^m}=a^{m/n}\\quad(a>0)",
      "simbolos": "b es el radicando que permanece dentro de la raíz, a un factor, u y v coeficientes, n el índice y m el exponente.",
      "condiciones": "En reales, b≥0 para la raíz cuadrada. Conserva el valor absoluto al extraer a. Solo suma coeficientes cuando las raíces ya simplificadas son iguales.",
      "ejemplo": "√72−√8=6√2−2√2=4√2. Para una variable que puede ser negativa, √(x²) vale |x|."
    }
  ],
  "exponenciales-ecuaciones": [
    {
      "nombre": "Recuperar tiempo o tasa de crecimiento",
      "formula": "V(t)=C+Aq^t,\\quad t=\\frac{\\ln((V-C)/A)}{\\ln q},\\quad q=\\left(\\frac{V-C}{A}\\right)^{1/t}",
      "simbolos": "C es el nivel fijo, A la cantidad inicial por encima de ese nivel, q el factor por período y t el número de períodos. ln es el logaritmo natural.",
      "condiciones": "Para despejar t se necesita A≠0, q>0 distinto de 1 y (V−C)/A positivo. Para despejar q con la fórmula indicada, t≠0.",
      "ejemplo": "Si V=5+3·2ᵗ alcanza 29, resta primero 5 y divide por 3. Queda 2ᵗ=8 y por tanto t=3."
    }
  ],
  "volumenes-secciones": [
    {
      "nombre": "Volumen de sólidos y huecos",
      "formula": "V_{\\rm prisma}=A_b h,\\quad V_{\\rm piramide}=\\frac13 A_b h,\\quad V_{\\rm restante}=V_{\\rm exterior}-V_{\\rm hueco}",
      "simbolos": "Aᵦ es el área de la base y h la altura perpendicular. La primera fórmula también vale para un cilindro y la segunda para un cono.",
      "condiciones": "El hueco restado debe estar dentro del sólido. Usa unidades de longitud coherentes. Las secciones paralelas de pirámides y conos son semejantes y sus áreas varían con el cuadrado de la escala.",
      "ejemplo": "Un cilindro de radio 3 y altura 4 con hueco cilíndrico coaxial de radio 1 y la misma altura conserva 4π(9−1)=32π unidades cúbicas."
    }
  ],
  "trigonometria-terreno": [
    {
      "nombre": "Altura, distancia horizontal e inclinación",
      "formula": "\\tan\\theta=\\frac{h-h_0}{d},\\quad h=h_0+d\\tan\\theta,\\quad \\sin\\theta=\\frac{\\text{cateto opuesto}}{\\text{hipotenusa}}",
      "simbolos": "θ es el ángulo respecto de la horizontal, h la altura buscada, h₀ la del instrumento y d la distancia horizontal. La hipotenusa es el lado opuesto al ángulo recto.",
      "condiciones": "Este modelo supone puntos de apoyo al mismo nivel y objeto vertical. Distingue distancia horizontal y distancia inclinada. Comprueba grados o radianes en la calculadora.",
      "ejemplo": "Con instrumento a 1,5 m, distancia horizontal 20 m y elevación 30°, la altura es 1,5+20·tan30°≈13,05 m."
    }
  ],
  "proyecciones-simetrias": [
    {
      "nombre": "Pie de una perpendicular y punto simétrico",
      "formula": "H=A+\\frac{(P-A)\\cdot v}{v\\cdot v}v,\\qquad P'=2H-P",
      "simbolos": "A es un punto de la recta, v su vector director, P el punto a proyectar, H el pie de la perpendicular y P′ el reflejo. El punto entre vectores es el producto escalar.",
      "condiciones": "v≠0. Para una recta desplazada resta A antes de proyectar y vuelve a sumarlo al final. H debe ser el punto medio de P y P′.",
      "ejemplo": "Reflejar (2,5) en y=1 da pie H=(2,1) y reflejo (2,−3). La distancia de ambos puntos al eje es 4."
    }
  ],
  "progresiones-inversas": [
    {
      "nombre": "Recuperar diferencia o razón",
      "formula": "a_n=a_1+(n-1)d,\\quad d=\\frac{a_j-a_i}{j-i},\\quad a_n=a_1q^{n-1},\\quad q^{j-i}=\\frac{a_j}{a_i}",
      "simbolos": "aᵢ y aⱼ son términos en posiciones i y j, con j>i. d es la diferencia aritmética y q la razón geométrica.",
      "condiciones": "Para la razón por cociente se necesita aᵢ≠0. Si j−i es par, un cociente positivo admite dos razones reales de signo opuesto salvo que se exija crecimiento positivo.",
      "ejemplo": "Si a₂=6 y a₄=24 en una progresión geométrica, q²=4. Tanto q=2 como q=−2 satisfacen esos datos."
    }
  ],
  "muestreo-azar": [
    {
      "nombre": "Probabilidad condicionada y muestreo sin reposición",
      "formula": "P(A\\mid B)=\\frac{P(A\\cap B)}{P(B)},\\qquad P(A\\cap B)=P(B)P(A\\mid B)",
      "simbolos": "A y B son sucesos. A∩B indica que ocurren ambos. La barra vertical expresa que ya se sabe que ocurrió B.",
      "condiciones": "Para condicionar se exige P(B)>0. Sin reposición hay que actualizar los recuentos en cada extracción. En una tabla usa como denominador el total del grupo condicionado.",
      "ejemplo": "De 5 fichas, 3 son verdes. Sin reposición, la probabilidad de dos verdes seguidas es (3/5)(2/4)=3/10."
    }
  ],
  "puente-universidad": [
    {
      "nombre": "Sumas y productos finitos",
      "formula": "\\sum_{i=1}^{n}a_i=a_1+\\cdots+a_n,\\quad\\prod_{i=1}^{n}a_i=a_1\\cdots a_n",
      "simbolos": "i es el índice que recorre los enteros desde 1 hasta n; aᵢ es el término en esa posición.",
      "condiciones": "Aquí n es un entero positivo. Las letras independientes del índice representan parámetros fijos.",
      "ejemplo": "Para aᵢ=i+2 y n=3 los términos son 3, 4 y 5. Su suma es 12 y su producto es 60."
    },
    {
      "nombre": "Negar una proposición cuantificada",
      "formula": "\\neg(\\forall x\\,\\exists y\\,P(x,y))\\iff\\exists x\\,\\forall y\\,\\neg P(x,y)",
      "simbolos": "∀ se lee «para todo»; ∃, «existe»; ¬ significa negación y P es una propiedad.",
      "condiciones": "Conserva el dominio y el orden de las variables. Al pasar la negación cambia cada cuantificador.",
      "ejemplo": "Negar «cada alumno resolvió algún reto» da «algún alumno no resolvió ninguno»."
    }
  ],
  "analisis-medida": [
    {
      "nombre": "Integral de una función simple",
      "formula": "\\int s\\,d\\mu=\\sum_{j=1}^{m}c_j\\mu(E_j)",
      "simbolos": "s toma el valor cⱼ en Eⱼ. μ(Eⱼ) es la medida de ese conjunto.",
      "condiciones": "Usa una partición en conjuntos medibles disjuntos. Para valores con signo se exige que no se resten dos cantidades infinitas.",
      "ejemplo": "En [0,3], una función vale 2 en [0,1] y 5 en (1,3]. Su integral es 2×1+5×2=12."
    },
    {
      "nombre": "Convergencia dominada",
      "formula": "\\lim_{n\\to\\infty}\\int f_n\\,d\\mu=\\int f\\,d\\mu",
      "simbolos": "f es el límite puntual salvo un conjunto de medida cero. Una dominante g acota los valores absolutos de todas las fₙ.",
      "condiciones": "Las funciones han de ser medibles y debe existir una misma g integrable para toda la sucesión.",
      "ejemplo": "En [0,1], xⁿ converge a 0 salvo en x=1 y está dominada por 1. Sus integrales 1/(n+1) tienden a cero."
    }
  ],
  "complejo-holomorfas": [
    {
      "nombre": "Ecuaciones de Cauchy–Riemann",
      "formula": "u_x=v_y,\\qquad u_y=-v_x",
      "simbolos": "Se escribe f(x+iy)=u(x,y)+iv(x,y). Los subíndices indican derivadas parciales.",
      "condiciones": "Son necesarias para la diferenciabilidad compleja en un punto. Para el recíproco basta que u y v sean diferenciables como funciones reales en ese punto.",
      "ejemplo": "Para f(z)=z² se obtiene u=x²−y² y v=2xy. Se cumplen 2x=2x y −2y=−2y en todo el plano."
    },
    {
      "nombre": "Teorema de los residuos",
      "formula": "\\oint_\\gamma f(z)\\,dz=2\\pi i\\sum_j\\operatorname{Res}(f,a_j)",
      "simbolos": "γ es la curva; aⱼ son las singularidades interiores. El residuo es el coeficiente de (z−aⱼ)⁻¹ en la serie de Laurent local.",
      "condiciones": "Para esta versión, γ es simple, cerrada, recorrida en sentido antihorario y regular a trozos. f es holomorfa dentro y sobre γ salvo singularidades aisladas interiores finitas.",
      "ejemplo": "Para f(z)=1/(z−2) sobre la circunferencia de centro 0 y radio 3, el único residuo vale 1 y la integral es 2πi."
    }
  ],
  "edp-contornos": [
    {
      "nombre": "Transporte a velocidad constante",
      "formula": "u_t+c u_x=0,\\qquad u(x,t)=g(x-ct)",
      "simbolos": "g es el perfil inicial, c la velocidad y u(x,t) el valor en posición x y tiempo t.",
      "condiciones": "Perfil diferenciable en la recta y c constante. Con fronteras, controla si la característica llega antes a una frontera de entrada.",
      "ejemplo": "Si g(x)=x² y c=3, en (7,2) llega el valor inicial de x=7−6=1: u=1."
    },
    {
      "nombre": "Modo del calor",
      "formula": "u(x,t)=e^{-\\kappa(n\\pi/L)^2t}\\sin(n\\pi x/L)",
      "simbolos": "κ es la difusividad, L la longitud del segmento y n el número entero positivo del modo.",
      "condiciones": "Resuelve uₜ=κuₓₓ con κ>0 y temperatura nula en ambos extremos. El dato inicial debe ser el seno mostrado para usar un único modo.",
      "ejemplo": "En [0,π], con κ=1 y perfil inicial sen(2x), la amplitud en t es e⁻⁴ᵗ."
    }
  ],
  "analisis-uniforme": [
    {
      "nombre": "Convergencia uniforme",
      "formula": "\\sup_{x\\in D}\\lvert f_n(x)-f(x)\\rvert\\longrightarrow0",
      "simbolos": "D es el dominio, n el índice y el supremo mide el mayor error posible, incluso si no se alcanza.",
      "condiciones": "Un mismo índice de corte debe controlar el error en todos los puntos de D.",
      "ejemplo": "Para fₙ(x)=x/n en [0,1] el peor error frente a 0 es 1/n. En toda la recta el error no admite esa cota."
    },
    {
      "nombre": "Derivar el límite",
      "formula": "f'=\\lim_{n\\to\\infty}f_n'",
      "simbolos": "f es el límite de las funciones; la prima indica derivación.",
      "condiciones": "Una versión suficiente en [a,b] exige funciones de clase C¹, convergencia de fₙ en un punto y convergencia uniforme de sus derivadas. Entonces fₙ converge uniformemente y el límite tiene esa derivada.",
      "ejemplo": "fₙ(x)=x+x²/n en [0,1] vale 0 en x=0 y sus derivadas 1+2x/n convergen uniformemente a 1."
    }
  ],
  "tfg-modelizacion": [
    {
      "nombre": "Error absoluto medio en validación",
      "formula": "\\operatorname{MAE}=\\frac1m\\sum_{j=1}^{m}\\lvert y_j-\\hat y_j\\rvert",
      "simbolos": "m cuenta observaciones reservadas, yⱼ es el dato observado y ŷⱼ es la predicción.",
      "condiciones": "Reserva la validación antes del ajuste y utiliza ejemplos representativos del uso previsto. La métrica queda en la unidad de y.",
      "ejemplo": "Para predicciones 8, 11 y 14 frente a observaciones 10, 10 y 11, el error medio es (2+1+3)/3=2."
    }
  ],
  "puente-demostraciones": [
    {
      "nombre": "Contraposición",
      "formula": "(P\\Rightarrow Q)\\iff(\\neg Q\\Rightarrow\\neg P)",
      "simbolos": "P es la hipótesis, Q la conclusión y ¬ indica negación.",
      "condiciones": "Respeta el dominio original. El recíproco Q⇒P es una afirmación distinta que requiere prueba propia.",
      "ejemplo": "Para demostrar que n² par implica n par, prueba que n=2k+1 da n²=2(2k²+2k)+1 impar."
    },
    {
      "nombre": "Existencia y unicidad",
      "formula": "\\exists !x\\,P(x)\\iff\\exists x\\,[P(x)\\land\\forall y\\,(P(y)\\Rightarrow y=x)]",
      "simbolos": "∃! se lee «existe exactamente uno»; P es la propiedad que se exige.",
      "condiciones": "Construye o demuestra la existencia de un objeto y prueba después que cualquiera con la propiedad coincide con él.",
      "ejemplo": "En los reales, 2x+1=5 tiene la solución 2. Toda solución satisface 2x=4 y, al dividir por 2, coincide con ella."
    }
  ],
  "grado-logica": [
    {
      "nombre": "Una operación en un cociente",
      "formula": "[a]\\star[b]=[a*b]",
      "simbolos": "[a] denota la clase de a. * opera sobre representantes y ⋆ sobre clases.",
      "condiciones": "Para que esté bien definida, si a es equivalente a a′ y b a b′, también a*b debe ser equivalente a a′*b′.",
      "ejemplo": "Módulo 3, cambiar 1 por 4 en 1+2 cambia 3 por 6. Ambas sumas están en la clase de 0."
    }
  ],
  "grado-combinatoria": [
    {
      "nombre": "Distribuir objetos idénticos",
      "formula": "\\#\\{(x_1,\\ldots,x_k):\\sum x_i=n,\\ x_i\\ge0\\}=\\binom{n+k-1}{k-1}",
      "simbolos": "n cuenta objetos y k cajas distinguibles. xᵢ es la cantidad en la caja i. El coeficiente binomial cuenta posiciones para separadores.",
      "condiciones": "n es entero no negativo y k entero positivo. Las cajas admiten cero objetos y carecen de cota superior.",
      "ejemplo": "Repartir 5 fichas idénticas entre 3 cajas da (7 sobre 2)=21 repartos."
    },
    {
      "nombre": "Contar con repeticiones",
      "formula": "\\binom{n}{n_1,\\ldots,n_k}=\\frac{n!}{n_1!\\cdots n_k!}",
      "simbolos": "nᵢ es la cantidad de símbolos idénticos del tipo i. El factorial n! es el producto de los enteros de 1 a n; 0!=1.",
      "condiciones": "Las cantidades son enteras no negativas y suman n. Importa el orden de los símbolos.",
      "ejemplo": "Con A, A, B y C hay 4!/2!=12 palabras de cuatro letras."
    }
  ],
  "grado-grafos": [
    {
      "nombre": "Flujo máximo y corte mínimo",
      "formula": "\\max_f v(f)=\\min_{S:\\,s\\in S,\\,t\\notin S}\\sum_{u\\in S,v\\notin S}c(u,v)",
      "simbolos": "s es la fuente y t el sumidero. v(f) es el valor del flujo. c(u,v) es la capacidad de un arco que sale del lado S del corte.",
      "condiciones": "Red finita con capacidades no negativas y conservación en vértices intermedios. Un flujo y un corte del mismo valor certifican optimalidad.",
      "ejemplo": "En s→a→t con capacidades 5 y 3 se pueden enviar 3. El corte S={s,a} tiene capacidad 3, así que ese flujo es máximo."
    },
    {
      "nombre": "Criterio de Hall",
      "formula": "\\lvert N(S)\\rvert\\ge\\lvert S\\rvert\\quad\\text{para todo }S\\subseteq X",
      "simbolos": "X es una parte de un grafo bipartito y N(S) los vecinos de sus vértices en la otra parte.",
      "condiciones": "Para grafos bipartitos finitos, esta condición equivale a que haya un emparejamiento que cubra X.",
      "ejemplo": "Si tres alumnos solo pueden optar entre los mismos dos horarios, el conjunto de esos tres viola Hall y no habrá asignación distinta para todos."
    }
  ],
  "grado-lineal": [
    {
      "nombre": "Dimensión del núcleo y de la imagen",
      "formula": "\\dim V=\\dim\\ker T+\\dim\\operatorname{im}T",
      "simbolos": "T es una aplicación lineal con dominio V. El núcleo contiene los vectores enviados a cero y la imagen, todas las salidas posibles.",
      "condiciones": "El dominio debe tener dimensión finita para esta cuenta de dimensiones enteras.",
      "ejemplo": "Si una matriz con cinco columnas tiene rango 3, su núcleo tiene dimensión 5−3=2."
    },
    {
      "nombre": "Cadena de Jordan",
      "formula": "(A-\\lambda I)v_1=0,\\qquad (A-\\lambda I)v_{j+1}=v_j",
      "simbolos": "λ es el autovalor, I la identidad y v₁ un autovector no nulo; los siguientes son autovectores generalizados.",
      "condiciones": "Cada ecuación para el siguiente eslabón debe ser resoluble. Para una forma de Jordan completa se requiere que el polinomio característico se descomponga sobre el cuerpo usado.",
      "ejemplo": "Si A tiene filas (2,1) y (0,2), al restar 2I se obtiene una matriz que envía e₂ a e₁ y e₁ a cero."
    }
  ],
  "grado-ortonormal": [
    {
      "nombre": "Factorización QR",
      "formula": "A=QR,\\qquad Q^*Q=I",
      "simbolos": "Las columnas de Q son ortonormales. R es triangular superior. El asterisco indica traspuesta conjugada, o traspuesta en el caso real.",
      "condiciones": "La versión reducida con diagonal positiva de R y tantas columnas de Q como de A presupone columnas linealmente independientes.",
      "ejemplo": "Para columnas (1,0) y (1,1), al restar a la segunda su proyección sobre la primera queda (0,1). Q es la identidad y R=A."
    },
    {
      "nombre": "Condicionamiento en norma euclídea",
      "formula": "\\kappa_2(A)=\\frac{\\sigma_{\\max}(A)}{\\sigma_{\\min}(A)}",
      "simbolos": "σ máxima y mínima son los valores singulares extremos. El cociente mide sensibilidad en el peor caso.",
      "condiciones": "Para resolver un sistema cuadrado de modo único se requiere que A sea invertible; entonces el denominador es positivo.",
      "ejemplo": "Para A diagonal con entradas 100 y 0,1, κ₂=100/0,1=1000."
    }
  ],
  "grado-analisis-real": [
    {
      "nombre": "Resto de Taylor de Lagrange",
      "formula": "\\lvert f(x)-T_n(x)\\rvert\\le\\frac{M\\lvert x-a\\rvert^{n+1}}{(n+1)!}",
      "simbolos": "Tₙ es el polinomio de Taylor de grado n centrado en a. M acota el valor absoluto de la derivada de orden n+1 entre a y x.",
      "condiciones": "Una condición suficiente es que f sea de clase Cⁿ⁺¹ en ese intervalo y que M sea una cota válida en todo él.",
      "ejemplo": "Para sen(x) en 0, usa T₂(x)=x y M=1. En x=0,1 el error queda por debajo de 0,001/6."
    },
    {
      "nombre": "Criterio de Cauchy",
      "formula": "\\forall\\varepsilon>0\\ \\exists N\\ \\forall m,n\\ge N:\\ \\lvert x_m-x_n\\rvert<\\varepsilon",
      "simbolos": "ε es la tolerancia; N fija cuándo dos términos suficientemente tardíos deben estar cerca entre sí.",
      "condiciones": "En los reales toda sucesión de Cauchy converge. En un espacio métrico general se necesita completitud para esa conclusión.",
      "ejemplo": "Para xₙ=1/n y m,n≥101 la diferencia es menor que 1/100."
    }
  ],
  "grado-series": [
    {
      "nombre": "Resto de una serie alternada",
      "formula": "\\lvert S-S_N\\rvert\\le b_{N+1}",
      "simbolos": "S es la suma de la serie alternada con términos de magnitud bₙ y Sₙ su suma parcial. La cota es la magnitud del primer término omitido.",
      "condiciones": "Las magnitudes son no negativas, decrecen hasta cero y los signos alternan.",
      "ejemplo": "Para 1−1/2+1/3−…, tomando 100 términos, el error es como máximo 1/101."
    },
    {
      "nombre": "Radio de una serie de potencias",
      "formula": "\\frac1R=\\limsup_{n\\to\\infty}\\sqrt[n]{\\lvert a_n\\rvert}",
      "simbolos": "aₙ es el coeficiente de (x−c)ⁿ; c es el centro y R el radio. limsup es el límite superior.",
      "condiciones": "La serie converge absolutamente dentro del radio y diverge fuera. Estudia por separado la frontera. Un límite superior cero da radio infinito.",
      "ejemplo": "Para coeficientes 3ⁿ se obtiene 1/R=3 y R=1/3."
    }
  ],
  "grado-multidimensional": [
    {
      "nombre": "Linealización y matriz jacobiana",
      "formula": "f(a+h)=f(a)+Df(a)h+o(\\lVert h\\rVert)",
      "simbolos": "h es un desplazamiento, Df(a) es la diferencial representada por la matriz de derivadas parciales. El resto dividido por la norma de h tiende a cero.",
      "condiciones": "Se necesita diferenciabilidad total en a. La mera existencia de derivadas parciales en el punto no es suficiente.",
      "ejemplo": "Para f(x,y)=xy en (2,3) la parte lineal es 3h₁+2h₂. El resto h₁h₂ es de orden menor que la longitud del paso."
    },
    {
      "nombre": "Función inversa local",
      "formula": "D(f^{-1})(f(a))=[Df(a)]^{-1}",
      "simbolos": "f⁻¹ es la inversa local y D la diferencial. Las matrices se evalúan en puntos correspondientes.",
      "condiciones": "f va entre abiertos euclídeos de igual dimensión, es C¹ cerca de a y el determinante de Df(a) no es cero.",
      "ejemplo": "Para f(x,y)=(2x,y+x), la inversa es (u/2,v−u/2). Su jacobiana tiene filas (1/2,0) y (−1/2,1)."
    }
  ],
  "grado-campos": [
    {
      "nombre": "Teorema de Stokes",
      "formula": "\\oint_{\\partial S}F\\cdot dr=\\iint_S(\\nabla\\times F)\\cdot n\\,dS",
      "simbolos": "F es un campo vectorial, ∂S el borde, n la normal unitaria y ∇×F el rotacional.",
      "condiciones": "Superficie orientada regular a trozos, campo C¹ y borde con la orientación inducida por la regla de la mano derecha.",
      "ejemplo": "Para F=(−y/2,x/2,0) el rotacional es (0,0,1). En el disco unidad orientado hacia arriba, la circulación antihoraria vale π."
    },
    {
      "nombre": "Cambio de variables",
      "formula": "\\int_{T(U)}g(x)\\,dx=\\int_U g(T(u))\\,\\lvert\\det DT(u)\\rvert\\,du",
      "simbolos": "T cambia coordenadas; el determinante de su jacobiana da el factor local de volumen.",
      "condiciones": "Una hipótesis suficiente es que T sea un difeomorfismo C¹ entre abiertos y que g sea integrable. Para volumen se usa valor absoluto.",
      "ejemplo": "T(u,v)=(2u,3v) multiplica el área por 6. La imagen del cuadrado unidad tiene área 6."
    }
  ],
  "grado-afin": [
    {
      "nombre": "Incidencia proyectiva",
      "formula": "\\ell^{\\mathsf T}p=0",
      "simbolos": "p=(X,Y,W) representa un punto y ℓ=(a,b,c) una recta. La ecuación significa aX+bY+cW=0.",
      "condiciones": "Cada triple es distinto del vector cero y se identifica con cualquier múltiplo no nulo. Con W=0 el punto es del infinito.",
      "ejemplo": "El punto (1,0,0) pertenece a todas las rectas y=k, representadas por (0,1,−k). Es su dirección horizontal común."
    }
  ],
  "grado-topologia": [
    {
      "nombre": "Frontera de un conjunto",
      "formula": "\\partial A=\\overline A\\cap\\overline{X\\setminus A}",
      "simbolos": "X es el espacio ambiente, las barras indican clausura y ∂A es la frontera. Cada entorno del punto toca A y su complemento.",
      "condiciones": "La clausura y el complemento deben tomarse en el mismo espacio topológico.",
      "ejemplo": "En la recta, la frontera de [0,1) es {0,1}. Solo 0 pertenece al conjunto."
    },
    {
      "nombre": "Entornos en un producto",
      "formula": "U\\times V=\\{(x,y):x\\in U,\\ y\\in V\\}",
      "simbolos": "U y V son abiertos de los dos factores. Sus productos forman una base de la topología producto de dos espacios.",
      "condiciones": "Un conjunto del producto es abierto si cada uno de sus puntos está contenido en uno de esos rectángulos que permanezca dentro de él.",
      "ejemplo": "Dentro del disco abierto unidad, (0,0) tiene el entorno (−1/2,1/2)×(−1/2,1/2): hasta sus esquinas quedan a distancia menor que 1."
    }
  ],
  "grado-diferencial": [
    {
      "nombre": "Curvatura y torsión",
      "formula": "\\kappa=\\frac{\\lVert r'\\times r''\\rVert}{\\lVert r'\\rVert^3},\\quad\\tau=\\frac{(r'\\times r'')\\cdot r'''}{\\lVert r'\\times r''\\rVert^2}",
      "simbolos": "r(t) es una curva del espacio; las primas son derivadas en t. κ mide cuánto cambia la dirección tangente y τ el giro del plano osculador.",
      "condiciones": "Para κ se exige curva regular C². Para τ, C³ y producto vectorial r′×r″ no nulo; el signo sigue la orientación usual del espacio.",
      "ejemplo": "La hélice r(t)=(cos t,sen t,t) tiene velocidad de norma √2 y producto r′×r″ de norma √2. Resultan κ=1/2 y τ=1/2."
    },
    {
      "nombre": "Primera forma fundamental",
      "formula": "ds^2=E\\,du^2+2F\\,du\\,dv+G\\,dv^2",
      "simbolos": "Para una superficie parametrizada por r(u,v), E=rᵤ·rᵤ, F=rᵤ·rᵥ y G=rᵥ·rᵥ. ds mide longitud sobre la superficie.",
      "condiciones": "La parametrización es regular: los dos vectores tangentes son independientes.",
      "ejemplo": "Para el plano r(u,v)=(u,v,u) se tiene E=2, F=0 y G=1. Un desplazamiento (du,0) mide √2 veces el valor absoluto de du."
    }
  ],
  "grado-estructuras": [
    {
      "nombre": "Órbita y estabilizador",
      "formula": "\\lvert G\\rvert=\\lvert Gx\\rvert\\,\\lvert G_x\\rvert",
      "simbolos": "G es un grupo finito que actúa, Gx la órbita de x y Gₓ el subgrupo de elementos que fijan x.",
      "condiciones": "Las barras cuentan elementos. Para grupos infinitos la formulación usa el índice del estabilizador.",
      "ejemplo": "Las ocho simetrías del cuadrado llevan un vértice a cuatro posibles vértices. Su estabilizador tiene 8/4=2 elementos."
    },
    {
      "nombre": "Primer teorema de isomorfía",
      "formula": "G/\\ker\\varphi\\cong\\operatorname{im}\\varphi",
      "simbolos": "φ es un homomorfismo, su núcleo reúne los elementos enviados al neutro y su imagen todas las salidas.",
      "condiciones": "El núcleo de un homomorfismo de grupos es normal, por eso existe el cociente. Para identificarlo con todo el codominio hace falta sobreyectividad.",
      "ejemplo": "El mapa de enteros a sus restos módulo 5 tiene núcleo 5ℤ e imagen los cinco restos. El cociente ℤ/5ℤ reproduce su grupo aditivo."
    }
  ],
  "grado-aritmetica": [
    {
      "nombre": "Ecuación diofántica lineal",
      "formula": "\\exists x,y\\in\\mathbb Z:\\ ax+by=c\\quad\\Longleftrightarrow\\quad\\gcd(a,b)\\mid c",
      "simbolos": "a,b,c son enteros, d es el máximo común divisor positivo de a y b. La notación d∣c significa que c es un múltiplo de d.",
      "condiciones": "a y b no son ambos cero. Dada una solución (x₀,y₀), todas se obtienen sumando t(b/d,−a/d) con t entero.",
      "ejemplo": "6x+9y=3 tiene solución (−1,1). Todas son (−1+3t,1−2t). Para un término derecho 4 no habría ninguna."
    },
    {
      "nombre": "Teorema chino del resto",
      "formula": "x\\equiv a\\pmod m,\\quad x\\equiv b\\pmod n",
      "simbolos": "Una congruencia expresa que dos enteros tienen el mismo resto. m y n son los módulos.",
      "condiciones": "Si m y n son positivos y coprimos, el sistema tiene una clase de soluciones única módulo mn.",
      "ejemplo": "x≡2 módulo 3 y x≡3 módulo 5 dan x=8. Todos los enteros 8+15t son soluciones."
    }
  ],
  "grado-laurent": [
    {
      "nombre": "Fórmula integral de Cauchy",
      "formula": "f^{(n)}(a)=\\frac{n!}{2\\pi i}\\oint_\\gamma\\frac{f(z)}{(z-a)^{n+1}}\\,dz",
      "simbolos": "a es el punto interior, n el orden de derivada, i la unidad imaginaria y γ la curva que rodea a a.",
      "condiciones": "f holomorfa en un abierto que contiene una curva de Jordan regular a trozos y su interior; γ se recorre en sentido positivo y n es entero no negativo.",
      "ejemplo": "Para f(z)=z², a=1 y n=1, la integral de z²/(z−1)² alrededor de un círculo que encierra 1 vale 2πi·2=4πi."
    },
    {
      "nombre": "Serie de Laurent y polos",
      "formula": "f(z)=\\sum_{k=-\\infty}^{\\infty}a_k(z-a)^k",
      "simbolos": "a es el centro y aₖ los coeficientes. Los términos de exponente negativo forman la parte principal.",
      "condiciones": "La serie corresponde a una corona concreta. Para clasificar la singularidad aislada en a, usa la expansión en un disco perforado alrededor de a.",
      "ejemplo": "En (z−2)⁻³+4(z−2)⁻¹+1, el polo en 2 es de orden 3 y el residuo es 4."
    }
  ],
  "grado-fubini": [
    {
      "nombre": "Tonelli y Fubini",
      "formula": "\\int_{X\\times Y} f\\,d(\\mu\\times\\nu)=\\int_X\\left(\\int_Y f(x,y)\\,d\\nu(y)\\right)d\\mu(x)",
      "simbolos": "μ y ν son medidas de los factores; la integral interior fija x. Puede intercambiarse el orden de los factores.",
      "condiciones": "En espacios de medida σ-finitos, Tonelli vale para f medible no negativa, incluso con resultado infinito. Fubini vale para f absolutamente integrable.",
      "ejemplo": "En el cuadrado unidad con f(x,y)=xy, la integral interior en y da x/2 y la exterior da 1/4. En orden inverso sale lo mismo."
    },
    {
      "nombre": "Convergencia monótona",
      "formula": "0\\le f_n\\uparrow f\\quad\\Longrightarrow\\quad\\int f_n\\,d\\mu\\uparrow\\int f\\,d\\mu",
      "simbolos": "La flecha ascendente indica crecimiento punto a punto hasta el límite.",
      "condiciones": "Las funciones son medibles y no negativas. La integral límite puede ser infinita.",
      "ejemplo": "En la recta, fₙ indica el intervalo [0,n]. Las integrales son n y aumentan hasta la medida infinita de [0,∞)."
    }
  ],
  "grado-funcional": [
    {
      "nombre": "Proyección ortogonal",
      "formula": "P_V f=\\sum_{j=1}^{m}\\langle f,e_j\\rangle e_j",
      "simbolos": "V es un subespacio con base ortonormal e₁,…,eₘ. Pᵥf es su punto más cercano a f.",
      "condiciones": "Se usa producto interno lineal en el primer argumento. La fórmula finita supone V de dimensión finita y el espacio ambiente de Hilbert.",
      "ejemplo": "En L²[0,1] la constante 1 tiene norma 1. La proyección de x² sobre las constantes es la integral de x², igual a 1/3."
    },
    {
      "nombre": "Transformada de Laplace",
      "formula": "\\mathcal L f(s)=\\int_0^\\infty e^{-st}f(t)\\,dt",
      "simbolos": "t es tiempo, s el parámetro real o complejo y el factor exponencial pondera la función.",
      "condiciones": "Indica el semiplano de convergencia. Una condición suficiente para convergencia absoluta es continuidad a trozos y crecimiento de orden exponencial a con Re(s)>a.",
      "ejemplo": "Para f(t)=e²ᵗ, la integral vale 1/(s−2) cuando la parte real de s supera 2."
    }
  ],
  "grado-edo": [
    {
      "nombre": "Existencia y unicidad local",
      "formula": "y'=f(t,y),\\qquad y(t_0)=y_0",
      "simbolos": "f da la pendiente, t₀ el instante inicial e y₀ el valor inicial.",
      "condiciones": "Picard–Lindelöf garantiza solución local única si f es continua cerca del dato y localmente Lipschitz en y, uniformemente en t allí. La falta de esa hipótesis no decide por sí sola el resultado.",
      "ejemplo": "Para y′=2y e y(0)=3, f es Lipschitz en y con constante 2 y la única solución es 3e²ᵗ."
    },
    {
      "nombre": "Sistema lineal autónomo",
      "formula": "x(t)=e^{At}x(0)",
      "simbolos": "A es una matriz constante y e elevado a At es la exponencial matricial. x(0) es el estado inicial.",
      "condiciones": "Para x′=Ax sin término externo. Si todos los autovalores tienen parte real negativa, el origen es asintóticamente estable.",
      "ejemplo": "Para A diagonal con entradas −1 y −3, cada componente decae con factor e⁻ᵗ o e⁻³ᵗ."
    }
  ],
  "grado-dinamica": [
    {
      "nombre": "Estabilidad en una iteración",
      "formula": "F(p)=p,\\quad \\lvert F'(p)\\rvert<1\\Rightarrow p\\text{ atractor local}",
      "simbolos": "p es el punto fijo y F la aplicación de un paso. La magnitud de F′ mide la amplificación lineal de pequeños desplazamientos.",
      "condiciones": "Para una iteración unidimensional C¹ cerca de p. Si la magnitud supera 1 es repulsor; si vale 1 se necesita otro argumento.",
      "ejemplo": "Para F(x)=x/2, p=0 y las distancias se reducen a la mitad en cada iteración."
    },
    {
      "nombre": "Ciclo de periodo dos",
      "formula": "F(F(p))=p,\\quad F(p)\\ne p",
      "simbolos": "F(F(p)) aplica dos veces el paso. La desigualdad impide confundir el ciclo con un punto fijo.",
      "condiciones": "En una función diferenciable, la derivada de la segunda iteración en p es F′(F(p))F′(p). Su magnitud menor que 1 da atracción local.",
      "ejemplo": "Para F(x)=1−x, 0 pasa a 1 y vuelve a 0. La derivada del doble paso es 1 y la distancia entre órbitas se conserva."
    }
  ],
  "grado-edp-debiles": [
    {
      "nombre": "Clasificación de segundo orden",
      "formula": "A u_{xx}+2B u_{xy}+C u_{yy},\\qquad \\Delta=B^2-AC",
      "simbolos": "A,B,C son coeficientes de la parte principal en dos variables. El coeficiente completo de la derivada mixta es 2B.",
      "condiciones": "Con esta convención: Δ<0 elíptica, Δ=0 parabólica si la parte principal no es nula y Δ>0 hiperbólica. Si cambian los coeficientes, clasifica en cada punto.",
      "ejemplo": "Para uₓₓ−4uᵧᵧ=0 salen A=1, B=0 y C=−4. El discriminante 4 es positivo."
    },
    {
      "nombre": "Forma débil de Poisson",
      "formula": "\\int_\\Omega\\nabla u\\cdot\\nabla v\\,dx=\\int_\\Omega f v\\,dx\\qquad(v\\in H_0^1(\\Omega))",
      "simbolos": "Ω es el dominio, u la incógnita, f la fuente y v una función de prueba. H₀¹ incorpora traza nula en fronteras regulares.",
      "condiciones": "Para −Δu=f con contorno de Dirichlet homogéneo se busca u en H₀¹. En un dominio acotado y con f en L² las dos integrales están definidas.",
      "ejemplo": "En (0,1), u=x(1−x) cumple u=0 en los extremos y −u″=2. Al integrar por partes, la contribución del borde desaparece y queda la integral de 2v."
    }
  ],
  "grado-probabilidad": [
    {
      "nombre": "Densidad bajo transformación",
      "formula": "f_Y(y)=\\sum_{x:\\,g(x)=y}\\frac{f_X(x)}{\\lvert g'(x)\\rvert}",
      "simbolos": "X tiene densidad fₓ, Y=g(X) y se suman todas las preimágenes admisibles del valor y.",
      "condiciones": "Versión para ramas monótonas diferenciables con inversa diferenciable en los valores considerados. Los puntos críticos requieren tratamiento separado.",
      "ejemplo": "Si X es uniforme en (−1,1) e Y=X², para 0<y<1 contribuyen ±√y. La densidad total es 1/(2√y)."
    },
    {
      "nombre": "Covarianza",
      "formula": "\\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y]",
      "simbolos": "E es esperanza. La covarianza compara las desviaciones de dos variables respecto de sus medias.",
      "condiciones": "Basta con segundos momentos finitos. La independencia implica covarianza cero. El recíproco no vale en general.",
      "ejemplo": "Para X uniforme en (−1,1) e Y=X², E[X]=E[X³]=0, luego la covarianza es cero aunque Y se obtiene de X."
    }
  ],
  "grado-estimacion": [
    {
      "nombre": "Sesgo y error cuadrático medio",
      "formula": "\\operatorname{ECM}(\\hat\\theta)=\\operatorname{Var}(\\hat\\theta)+(E[\\hat\\theta]-\\theta)^2",
      "simbolos": "θ es el parámetro verdadero, θ̂ su estimador y la diferencia entre su esperanza y θ es el sesgo.",
      "condiciones": "El segundo momento debe existir. Entre estimadores insesgados del mismo parámetro, menor varianza significa menor ECM.",
      "ejemplo": "Dos estimadores insesgados de una media con varianzas 4 y 1 tienen ECM de 4 y 1, respectivamente."
    },
    {
      "nombre": "Potencia de un contraste",
      "formula": "\\operatorname{potencia}(\\theta)=P_\\theta(\\text{rechazar }H_0)=1-\\beta(\\theta)",
      "simbolos": "β(θ) es la probabilidad de no rechazar la hipótesis nula H₀ cuando el parámetro verdadero θ pertenece a la alternativa.",
      "condiciones": "Especifica tanto la regla de decisión como el valor alternativo. La potencia puede variar con ese valor y con el tamaño muestral.",
      "ejemplo": "Si con una alternativa concreta se dejan pasar 15 de cada 100 casos en promedio, β=0,15 y la potencia es 0,85."
    }
  ],
  "grado-modelos-datos": [
    {
      "nombre": "Regresión logística",
      "formula": "\\log\\frac{p}{1-p}=\\beta_0+\\beta_1x",
      "simbolos": "p es la probabilidad condicional del resultado 1, β₀ es el intercepto y β₁ el cambio en el logaritmo de las odds por unidad de x. Las odds son p/(1−p).",
      "condiciones": "La respuesta es binaria y la relación lineal se postula para el logaritmo de las odds. En modelos múltiples la interpretación supone las demás variables fijas.",
      "ejemplo": "Si β₀=0 y β₁=ln 2, en x=0 sale p=1/2. En x=1 las odds son 2 y p=2/3."
    },
    {
      "nombre": "Descomposición de ANOVA",
      "formula": "SC_T=\\sum_j n_j(\\bar y_j-\\bar y)^2+\\sum_j\\sum_i(y_{ij}-\\bar y_j)^2",
      "simbolos": "SCₜ es la suma total de cuadrados; nⱼ es el tamaño del grupo, ȳⱼ su media y ȳ la media global.",
      "condiciones": "La identidad vale al agrupar todas las observaciones una vez. Una prueba F clásica añade hipótesis sobre independencia, varianza y distribución de los errores.",
      "ejemplo": "Con grupos (1,3) y (5,7), las medias son 2 y 6 y la global 4. La variación entre grupos es 16 y la interna 4. Total 20."
    }
  ],
  "grado-estocasticos": [
    {
      "nombre": "Llegadas de Poisson",
      "formula": "P(N(t)=k)=e^{-\\lambda t}\\frac{(\\lambda t)^k}{k!}",
      "simbolos": "N(t) cuenta llegadas en una ventana de duración t; λ es la tasa por unidad de tiempo y k es el recuento buscado.",
      "condiciones": "Proceso de Poisson homogéneo de tasa λ constante y positiva, con incrementos independientes. k es entero no negativo.",
      "ejemplo": "A dos llamadas por hora, la probabilidad de ninguna en media hora es e⁻¹, pues λt=1."
    },
    {
      "nombre": "Martingala compensada",
      "formula": "M_t=N(t)-\\lambda t,\\qquad E[M_t\\mid\\mathcal F_s]=M_s\\quad(s\\le t)",
      "simbolos": "ℱₛ recoge la información hasta s. Restamos al recuento su tendencia media λt.",
      "condiciones": "Se usa la información natural del proceso de Poisson o una filtración para la cual los incrementos futuros conservan su media condicional λ(t−s).",
      "ejemplo": "Si λ=3 y a las dos horas hay 8 llegadas, M₂=2. La esperanza condicional de M₃ sigue siendo 2."
    }
  ],
  "grado-aproximacion": [
    {
      "nombre": "Diferencia centrada",
      "formula": "f'(x)\\approx\\frac{f(x+h)-f(x-h)}{2h}",
      "simbolos": "h es el paso y los dos valores rodean al punto x. El cociente aproxima la pendiente.",
      "condiciones": "Con derivada tercera acotada cerca de x el error de truncamiento es de orden h². En aritmética finita un paso muy pequeño puede amplificar el redondeo.",
      "ejemplo": "Para f(x)=x³ en x=1 el cociente vale 3+h². Con h=0,1 resulta 3,01 en lugar de 3."
    },
    {
      "nombre": "Spline cúbica natural",
      "formula": "S(x_i)=y_i,\\quad S''(x_0)=S''(x_n)=0",
      "simbolos": "Los xᵢ son nodos ordenados y los yᵢ datos. S es cúbica por tramos. La doble prima indica segunda derivada.",
      "condiciones": "Los nodos deben ser distintos. Se exige continuidad de S, S′ y S″ en las uniones. Las dos condiciones de extremos seleccionan la spline natural.",
      "ejemplo": "Con datos (0,1),(1,3),(2,5), la recta S(x)=1+2x los interpola y tiene segunda derivada cero. Ya es la spline natural."
    }
  ],
  "grado-optimizacion": [
    {
      "nombre": "Condiciones de Karush–Kuhn–Tucker",
      "formula": "\\nabla f(x)+\\sum_i\\lambda_i\\nabla g_i(x)=0,\\quad g_i(x)\\le0,\\quad\\lambda_i\\ge0,\\quad\\lambda_i g_i(x)=0",
      "simbolos": "Se minimiza f. Cada gᵢ define una restricción de desigualdad y λᵢ es su multiplicador.",
      "condiciones": "Para un óptimo local diferenciable son necesarias bajo una condición de cualificación apropiada. Para un problema convexo diferenciable son suficientes para el mínimo global.",
      "ejemplo": "Minimiza (x−2)² con x≤1. En x=1, el gradiente de f vale −2 y el de g=x−1 vale 1. Elegir λ=2 satisface todas las condiciones."
    },
    {
      "nombre": "Certificar un mínimo por dualidad",
      "formula": "d\\le p,\\qquad d=p\\Rightarrow\\text{optimalidad}",
      "simbolos": "p es el valor de una solución primal factible del problema de mínimo y d el de una solución dual factible que aporta una cota inferior.",
      "condiciones": "La pareja debe corresponder al mismo par de problemas primal y dual. La conclusión por igualdad solo usa dualidad débil.",
      "ejemplo": "Una ruta factible cuesta 84 y un certificado dual demuestra que cualquier ruta cuesta al menos 84. El coste óptimo es 84."
    }
  ],
  "grado-algoritmos": [
    {
      "nombre": "Coste esperado",
      "formula": "E[C]=\\sum_i p_i c_i",
      "simbolos": "cᵢ es el coste de un caso y pᵢ su probabilidad. El resultado mide coste medio bajo ese modelo.",
      "condiciones": "Los casos deben cubrir las posibilidades sin solaparse y las probabilidades sumar 1. El peor caso puede superar la media.",
      "ejemplo": "Si la clave aparece con igual probabilidad en cada una de cuatro posiciones, la búsqueda secuencial necesita (1+2+3+4)/4=2,5 comparaciones de media."
    },
    {
      "nombre": "Invariante y terminación",
      "formula": "\\{I\\land B\\}\\ S\\ \\{I\\}",
      "simbolos": "I es el invariante, B la condición del bucle y S el cuerpo. La expresión afirma que ejecutar S conserva I cuando B vale.",
      "condiciones": "Además de conservar I, establécelo al inicio y deduce la poscondición de I y la negación de B. Para terminación exhibe una cantidad natural que disminuya en cada paso.",
      "ejemplo": "Al sumar los primeros n datos, después de i pasos el acumulador es su suma parcial. El número de elementos pendientes n−i decrece hasta cero."
    }
  ],
  "grado-defensa": [
    {
      "nombre": "Sensibilidad relativa local",
      "formula": "\\kappa(p)=\\left\\lvert\\frac{p}{y(p)}\\,y'(p)\\right\\rvert",
      "simbolos": "p es el parámetro, y(p) la predicción y y′ su sensibilidad absoluta. κ aproxima la amplificación del cambio relativo.",
      "condiciones": "La función ha de ser diferenciable cerca del valor estudiado y tanto p como y(p) deben ser distintos de cero para interpretar cambios relativos. La aproximación es local.",
      "ejemplo": "Si y=p² con p=3, κ=2. Subir p un 1 % aumenta y aproximadamente un 2 %; el cambio exacto es 2,01 %."
    },
    {
      "nombre": "Identificabilidad estructural",
      "formula": "g(\\theta_1)=g(\\theta_2)\\Rightarrow\\theta_1=\\theta_2",
      "simbolos": "g transforma parámetros en observaciones ideales. La implicación expresa que los datos previstos distinguen los parámetros.",
      "condiciones": "Fija el dominio admisible, el diseño experimental y qué salidas se observan. El ruido y la precisión afectan además a la identificabilidad práctica.",
      "ejemplo": "Si solo se observa g(a,b)=ab, (1,6) y (2,3) producen 6. El producto está identificado; sus dos factores por separado, con ese diseño, no."
    }
  ]
};
