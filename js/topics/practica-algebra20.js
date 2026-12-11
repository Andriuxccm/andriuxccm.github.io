function parejas(texto) {
  return texto.trim().split('\n').map(linea => {
    const [pregunta, solucion] = linea.split(' | ');
    return { pregunta, solucion };
  });
}

export const algebra20 = {
  racionalizacion: {
    'Problemas con enunciado': parejas(String.raw`
Una placa rectangular tiene 18 cm² de área y mide $\sqrt 2$ cm de ancho. Expresa su longitud exacta con denominador racional. | Divide el área entre el ancho. Al multiplicar arriba y abajo por $\sqrt 2$, la longitud queda $18/\sqrt 2=18\sqrt 2/2=9\sqrt 2$ cm.
Un cable de 5 m forma la diagonal de un panel cuadrado. ¿Cuánto mide cada lado? Da el valor exacto con denominador racional. | El lado $s$ cumple $s\sqrt 2=5$. Al dividir y racionalizar se obtiene $s=5\sqrt 2/2$ m.
Un dron recorre 12 m en $2\sqrt 3$ s a velocidad constante. Escribe su rapidez de modo que solo tengas que multiplicar un entero por una raíz. | La rapidez es $12/(2\sqrt 3)=6/\sqrt 3$. Multiplicando por $\sqrt 3/\sqrt 3$ se obtienen $2\sqrt 3$ m/s.
Una tira rectangular de 7 m² tiene un ancho de $\sqrt 5+2$ m. Calcula su longitud exacta sin raíces en el denominador. | El conjugado del ancho es $\sqrt 5-2$. Como $(\sqrt 5+2)(\sqrt 5-2)=1$, la longitud es $7(\sqrt 5-2)$ m.
Un móvil avanza 4 m cada $\sqrt 7-\sqrt 3$ segundos. ¿Qué rapidez constante debes programar, expresada como suma de dos raíces? | Multiplica $4/(\sqrt 7-\sqrt 3)$ por el conjugado arriba y abajo. El denominador vale $7-3=4$. La rapidez es $\sqrt 7+\sqrt 3$ m/s.
Un cubo ocupa 3 m³. Para calibrar una maqueta necesitas el inverso de la longitud de su arista, con denominador entero. ¿Qué valor usas? | La arista mide $\sqrt[3]{3}$ m. Para completar un cubo en el denominador se multiplica por $\sqrt[3]{9}/\sqrt[3]{9}$. El inverso vale $\sqrt[3]{9}/3$ m⁻¹.
Dos impresoras procesan una hoja en $\sqrt 5+1$ y $\sqrt 5-1$ minutos, respectivamente. Si ambas trabajan a la vez sobre hojas distintas, ¿cuántas hojas procesan en promedio por minuto? | Suma las tasas, que son los inversos de los tiempos. Al racionalizar, sus valores son $(\sqrt 5-1)/4$ y $(\sqrt 5+1)/4$. Juntas procesan $\sqrt 5/2$ hojas por minuto.
Un mosaico tiene 25 m² y pasará a tener 26 m² al agrandarlo sin perder su forma cuadrada. Obtén una expresión exacta que permita calcular el incremento del lado sin restar dos longitudes parecidas. | El incremento mide $\sqrt{26}-5$ m. Al multiplicar por $(\sqrt{26}+5)/(\sqrt{26}+5)$ resulta $(26-25)/(\sqrt{26}+5)=1/(\sqrt{26}+5)$ m.
En un diseño, el área de un cuadrado aumenta de $A$ a $A+h$ cm², con $A>0$ y $h>0$. ¿Cuánto aumenta su lado por cada cm² añadido? Evita restar raíces en el resultado. | Divide el cambio de lado entre el de área. El conjugado transforma $(\sqrt{A+h}-\sqrt A)/h$ en $h/[h(\sqrt{A+h}+\sqrt A)]$, es decir, $1/(\sqrt{A+h}+\sqrt A)$ cm por cm².
Tres baldosas cuadradas tienen áreas consecutivas de $n$, $n+1$ y $n+2$ cm², con $n$ entero positivo. ¿Qué salto entre dos lados consecutivos es mayor? Justifícalo sin aproximaciones decimales. | Cada diferencia de lados tiene por numerador 1 al multiplicar por su conjugado. Los denominadores son $\sqrt{n+1}+\sqrt n$ y $\sqrt{n+2}+\sqrt{n+1}$. El primero es menor y ambos son positivos, así que el salto del primer lado al segundo es mayor.
`),
    'Ejercicios formales': parejas(String.raw`
Racionaliza $5/\sqrt 3$. | Multiplica por $\sqrt 3/\sqrt 3$. El resultado es $5\sqrt 3/3$.
Simplifica $8/\sqrt{32}$ hasta dejar un denominador racional. | Dado que $\sqrt{32}=4\sqrt 2$, queda $2/\sqrt 2=\sqrt 2$.
Racionaliza $\sqrt 6/(3\sqrt 2)$ y reduce el resultado. | Al multiplicar por $\sqrt 2/\sqrt 2$ resulta $\sqrt{12}/6=2\sqrt 3/6=\sqrt 3/3$.
Expresa $6/(4-\sqrt{10})$ sin radicales en el denominador. | Multiplica por el conjugado $4+\sqrt{10}$ arriba y abajo. El denominador vale $16-10=6$, así que queda $4+\sqrt{10}$.
Simplifica $(\sqrt 7-\sqrt 2)/(\sqrt 7+\sqrt 2)$ racionalizando el denominador. | El denominador se convierte en $7-2=5$ y el numerador en $(\sqrt 7-\sqrt 2)^2=9-2\sqrt{14}$. El resultado es $(9-2\sqrt{14})/5$.
Racionaliza $3/\sqrt[3]{4}$. | Como $4\cdot2=8$, basta multiplicar por $\sqrt[3]{2}/\sqrt[3]{2}$. Se obtiene $3\sqrt[3]{2}/2$.
Simplifica $1/(\sqrt 3-1)-1/(\sqrt 3+1)$. | Los inversos racionalizados son $(\sqrt 3+1)/2$ y $(\sqrt 3-1)/2$. Al restarlos queda 1.
Racionaliza $1/(\sqrt x-2)$ e indica el dominio real de la identidad. | Se necesita $x\ge0$ y $x\ne4$. Como el conjugado $\sqrt x+2$ es positivo, se puede multiplicar por él arriba y abajo en todo el dominio. Queda $(\sqrt x+2)/(x-4)$.
Da una expresión con denominador racional de $1/(\sqrt x+3)$ válida para cada valor de su dominio, incluido $x=9$. | Para $x\ge0$ y $x\ne9$ sirve $(\sqrt x-3)/(x-9)$. En $x=9$ el conjugado se anula y la expresión original vale $1/6$. Ambas reglas juntas cubren el dominio.
Racionaliza $1/(1+\sqrt[3]{2})$ mediante la identidad de la suma de cubos. | En $(a+b)(a^2-ab+b^2)=a^3+b^3$ toma $a=1$ y $b=\sqrt[3]{2}$. Multiplicar arriba y abajo por $1-\sqrt[3]{2}+\sqrt[3]{4}$ deja $(1-\sqrt[3]{2}+\sqrt[3]{4})/3$.
`),
  },
  'ecuaciones-radicales': {
    'Problemas con enunciado': parejas(String.raw`
Un huerto cuadrado necesita 28 m de valla para rodearlo. ¿Qué área debes introducir en un programa que calcula el lado como la raíz cuadrada del área? | Si $A$ es el área en m², $4\sqrt A=28$. Cada lado mide 7 m, luego $A=49$ m². Su perímetro es $4\sqrt{49}=28$ m.
El tiempo de vaciado de una cubeta, en minutos, se calcula como $3\sqrt h$, donde $h$ es la profundidad inicial en centímetros. ¿Con qué profundidad tardará 12 min? | Al dividir por 3 se obtiene $\sqrt h=4$. La profundidad es $h=16$ cm. Sustituirla da $3\sqrt{16}=12$ min.
Dos jardines cuadrados contiguos comparten un tramo del mismo lado. Sus lados miden 2 m y $\sqrt A$ m, y colocados en línea cubren en total 11 m. ¿Qué área tiene el segundo? | Las longitudes se suman, así que $2+\sqrt A=11$. Quedan 9 m para el lado del segundo jardín y su área mide 81 m².
Un sendero recto cruza en diagonal un prado rectangular de 12 m de ancho. Si el sendero mide 13 m, ¿qué longitud tiene el prado? | Por Pitágoras, $\sqrt{12^2+L^2}=13$. Elevando al cuadrado queda $L^2=25$. La longitud positiva es 5 m, que da una diagonal de $\sqrt{169}=13$ m.
Una pieza cuadrada tiene un área desconocida. Al añadirle 7 cm² y mantener la forma cuadrada, el lado crece 1 cm. ¿Cuál era el área? | Si $A\ge0$ es el área inicial en cm², entonces $\sqrt{A+7}=\sqrt A+1$. Al cuadrar queda $7=2\sqrt A+1$. Se obtiene $A=9$ cm² y los lados pasan de 3 a 4 cm.
Un taller corta dos cuadrados cuyas áreas se diferencian en 12 cm². La suma de los lados es 6 cm. ¿Qué áreas tienen? | Si los lados son $u$ y $v$, con $u>v$, se cumple $(u-v)(u+v)=12$. Puesto que $u+v=6$, su diferencia es 2. Los lados son 4 y 2 cm y las áreas, 16 y 4 cm².
Dos sensores dan, a los $t$ segundos de su encendido, lecturas de $\sqrt{t+6}$ y $t$ en la misma escala. ¿Cuándo coinciden? | Para $t\ge0$, cuadrar $\sqrt{t+6}=t$ da $(t-3)(t+2)=0$. El instante admisible es 3 s. En él ambas lecturas valen 3.
Un punto de una guía horizontal está a distancia $\sqrt{x^2+9}$ m de una lámpara y a distancia $x+1$ m de una marca, con $x\ge0$ en metros. ¿Cuándo son iguales esas distancias? | Los dos miembros son positivos. Al cuadrar se obtiene $x^2+9=x^2+2x+1$, luego $x=4$ m. Ambas distancias miden 5 m.
Se reparten 50 m² de tela entre dos paneles cuadrados, uno de ellos de área al menos igual a la del otro. ¿Pueden sumar 10 m sus lados? En caso afirmativo, determina ambas áreas. | Con lados $u,v\ge0$, se requiere $u^2+v^2=50$ y $u+v=10$. Al cuadrar la suma se obtiene $uv=25$, por lo que $(u-v)^2=50-50=0$. Cada lado mide 5 m y cada área es de 25 m².
Un software modela la anchura de una plaza, en metros, como $\sqrt{A+4}-\sqrt A$ para un parámetro de área $A\ge0$. ¿Puede obtener una anchura de 3 m? Explica qué sucedería si se cuadrara la ecuación sin mirar los signos. | Aislar una raíz da $\sqrt{A+4}=3+\sqrt A$. Al cuadrar queda $6\sqrt A=-5$, imposible. Volver a cuadrar produciría el candidato $25/36$, pero entonces la diferencia real sería $13/6-5/6=4/3$ m.
`),
    'Ejercicios formales': parejas(String.raw`
Resuelve $\sqrt{2x+1}=5$ en los reales. | El dominio exige $x\ge-1/2$. Al cuadrar se obtiene $2x+1=25$, luego $x=12$. La raíz original vale 5.
Determina las soluciones reales de $\sqrt{7-x}=0$. | La raíz vale cero exactamente cuando el radicando es cero. Se obtiene $x=7$, extremo del dominio $x\le7$.
Resuelve $\sqrt{3x-2}=\sqrt{x+6}$. | Ambas raíces existen si $x\ge2/3$. Sus radicandos deben coincidir, por lo que $3x-2=x+6$ da $x=4$. Los dos valen 10 al sustituir.
Resuelve $\sqrt{x+2}=x$. | El miembro derecho exige $x\ge0$. Cuadrar da $(x-2)(x+1)=0$. Solo $x=2$ satisface la ecuación original.
Halla todas las soluciones reales de $\sqrt{x^2-6x+9}=2$. | La raíz equivale a $\lvert x-3\rvert$. Luego $x-3=2$ o $x-3=-2$. Las soluciones son 5 y 1.
Resuelve $\sqrt{2x+3}=x-3$. | Hace falta $x\ge3$. Al cuadrar resulta $x^2-8x+6=0$, con candidatos $4\pm\sqrt{10}$. Solo $4+\sqrt{10}$ cumple la condición. Allí ambos miembros son no negativos, de modo que el cuadrado conserva la igualdad.
Resuelve $\sqrt{x+5}-\sqrt{x-3}=2$. | En $x\ge3$ se puede escribir $\sqrt{x+5}=2+\sqrt{x-3}$. Elevar al cuadrado da $4=4\sqrt{x-3}$, luego $x=4$. Se comprueba $3-1=2$.
Resuelve $\sqrt{x+1}+\sqrt{4-x}=3$. | El dominio es $[-1,4]$. Al cuadrar queda $5+2\sqrt{(x+1)(4-x)}=9$. Por tanto $(x+1)(4-x)=4$, o $x(3-x)=0$. Tanto 0 como 3 dan raíces que suman 3.
Resuelve en los reales $\sqrt{x+2}=\sqrt{2x-1}-1$. | Aísla $\sqrt{2x-1}=1+\sqrt{x+2}$. Al cuadrar queda $x-4=2\sqrt{x+2}$, que exige $x\ge4$. El segundo cuadrado da $x^2-12x+8=0$. Solo $x=6+2\sqrt7$ supera 4 y todas las operaciones son reversibles en ese intervalo.
Clasifica según $a\in\mathbb R$ el número de soluciones de $\sqrt{x+1}=a-x$. | Pon $u=\sqrt{x+1}\ge0$. Como $x=u^2-1$, la ecuación equivale a $a=u^2+u-1$. Esa función crece estrictamente para $u\ge0$ y recorre $[-1,\infty)$. Hay una solución si $a\ge-1$ y ninguna si $a<-1$.
`),
  },
  'fracciones-algebraicas': {
    'Problemas con enunciado': parejas(String.raw`
Se distribuyen $18n$ lápices entre $6n$ estuches por igual, con $n$ entero positivo. ¿Cuántos lápices van en cada estuche? | El reparto da $18n/(6n)=3$ lápices por estuche. Se puede cancelar $n$ porque es positivo.
Un pedido de $n$ camisetas cuesta 8 € por prenda y 12 € de envío en total. Expresa el coste medio por camiseta y calcúlalo para seis camisetas. | Para $n$ entero positivo, el coste medio es $(8n+12)/n=8+12/n$ euros. Con seis camisetas resulta $8+2=10$ € por unidad.
Un rectángulo tiene $x^2+5x$ cm² de área y $x$ cm de base, con $x>0$. ¿Cuánto mide de alto? | Divide el área entre la base. Como $x^2+5x=x(x+5)$ y $x>0$, la altura mide $x+5$ cm.
Un marco cuadrado tiene lado exterior $x$ cm y una abertura cuadrada de 3 cm de lado, con $x>3$. Su material se funde y se transforma sin pérdidas en una placa del mismo espesor y de base $x-3$ cm. ¿Qué altura tendrá? | La placa conserva los $x^2-9$ cm² de material. Al dividir por su base y factorizar se obtiene $(x-3)(x+3)/(x-3)=x+3$ cm.
Un contrato reparte 120 € entre $n$ participantes. Si se apunta uno más, ¿en cuánto baja el pago de cada participante original? | Para $n$ entero positivo, la rebaja es $120/n-120/(n+1)$. Un denominador común da $120[(n+1)-n]/[n(n+1)]=120/[n(n+1)]$ euros.
Una fuente llena un depósito en $t$ horas y otra, en $2t$ horas. Si abren las dos a la vez con caudal constante, ¿cuánto tardan en llenar un depósito vacío? | Para $t>0$ suman $1/t+1/(2t)=3/(2t)$ depósitos por hora. El tiempo para un depósito es el inverso de esa tasa, $2t/3$ horas.
Una ciclista recorre la misma distancia de ida y vuelta a velocidades constantes de $v$ y $v+4$ km/h, con $v>0$. Encuentra una fracción para la rapidez media de todo el recorrido. | Si cada tramo mide $d>0$, divide $2d$ entre $d/v+d/(v+4)$. Cancelar $d$ y reducir el denominador común da $2v(v+4)/(2v+4)=v(v+4)/(v+2)$ km/h.
Un fabricante paga 240 € de preparación y 6 € por pieza. Vende todas las piezas a 10 € cada una. ¿Cuál es la menor cantidad de piezas que debe vender para que el beneficio medio sea estrictamente positivo? | Para $n$ piezas, el beneficio medio es $(10n-6n-240)/n=(4n-240)/n$. Como $n$ es un entero positivo, debe cumplirse $4n>240$. La menor cantidad es 61 piezas.
Dos máquinas completan juntas un lote en 2 h. Por separado, una tarda 3 h más que la otra. ¿Cuánto tarda cada una si trabaja a ritmo constante? | Si la rápida tarda $t>0$, las tasas cumplen $1/t+1/(t+3)=1/2$. Al multiplicar por $2t(t+3)$ queda $t^2-t-6=0$. Solo la raíz positiva $t=3$ es admisible. Los tiempos son 3 y 6 h.
Un autobús gasta 180 € por viaje. Con cierto número de pasajeros, el coste por persona sería 1 € menor si se sumaran seis personas. ¿Cuántos pasajeros había inicialmente? | Para $n$ entero positivo, $180/n-180/(n+6)=1$. Esto da $n(n+6)=1080$, o $(n-30)(n+36)=0$. Había 30 pasajeros. El coste individual pasaría de 6 a 5 €.
`),
    'Ejercicios formales': parejas(String.raw`
Simplifica $12x^2/(18x)$ e indica su dominio. | Se requiere $x\ne0$. Cancelar $6x$ en ambos términos de la fracción deja $2x/3$ en ese dominio.
Reduce $(x^2-16)/(x-4)$ conservando las restricciones iniciales. | Factoriza el numerador como $(x-4)(x+4)$. El cociente coincide con $x+4$ para $x\ne4$.
Suma $2/(x+1)+3/(x-1)$ en una sola fracción. | El dominio excluye $x=\pm1$. Sobre $x^2-1$ queda el numerador $2(x-1)+3(x+1)=5x+1$. La suma es $(5x+1)/(x^2-1)$.
Simplifica el producto $\dfrac{x^2-1}{x^2}\cdot\dfrac{x}{x+1}$. | Los denominadores originales excluyen 0 y $-1$. Factorizar $x^2-1=(x-1)(x+1)$ y cancelar da $(x-1)/x$ para $x\notin\{-1,0\}$.
Divide $\dfrac{x-2}{x+5}$ entre $\dfrac{x^2-4}{x+5}$ y conserva el dominio de la división. | Se exige $x\ne-5$ y que el divisor sea distinto de cero, de modo que también se excluye $x=\pm2$. Multiplicar por el inverso y cancelar deja $1/(x+2)$ en ese dominio.
Descompón $\dfrac{5x+1}{(x-1)(x+2)}$ como $\dfrac{A}{x-1}+\dfrac{B}{x+2}$. | Para $x\ne1,-2$, la identidad exige $5x+1=A(x+2)+B(x-1)$. Comparar coeficientes da $A+B=5$ y $2A-B=1$, luego $A=2$ y $B=3$.
Resuelve $\dfrac{x+1}{x-2}=\dfrac{3}{x-2}$. | El dominio exige $x\ne2$. Multiplicar por $x-2$ da $x+1=3$. El único candidato es precisamente el valor excluido, por lo que la ecuación carece de soluciones.
Simplifica $\dfrac{1/x-1/y}{x-y}$ indicando todas las restricciones. | Se necesitan $x\ne0$, $y\ne0$ y $x\ne y$. El numerador equivale a $(y-x)/(xy)$ y la división por $x-y$ deja $-1/(xy)$.
Resuelve $\dfrac{x^2-4}{x-2}\le0$ en el dominio original. | Se excluye $x=2$. El cociente se reduce a $x+2$ en los demás puntos, y $x+2\le0$ equivale a $x\le-2$. El extremo $-2$ pertenece al dominio.
Para cada $a\in\mathbb R$, resuelve $\dfrac{x^2-a^2}{x-a}=2a+1$. | Siempre se exige $x\ne a$. La ecuación reducida es $x+a=2a+1$, de donde $x=a+1$. Este valor difiere de $a$ para todo $a$ real, luego siempre hay exactamente una solución.
`),
  },
  'functions--logarithms': {
    'Problemas con enunciado': parejas(String.raw`
Una hoja se dobla por la mitad repetidamente y cada pliegue duplica el número de capas. Si parte de una capa, ¿cuántos pliegues producen 32 capas? | Tras $n$ pliegues hay $2^n$ capas. Como $2^5=32$, se necesitan $\log_2 32=5$ pliegues.
Un archivo de 1 MB se comprime en etapas. En cada etapa su tamaño pasa a ser una décima parte del anterior. ¿Cuántas etapas hacen falta para llegar a 0,001 MB? | El tamaño tras $n$ etapas es $10^{-n}$ MB. Como $0{,}001=10^{-3}$, se obtiene $n=-\log_{10}(0{,}001)=3$.
Una colonia empieza con 200 organismos y se duplica cada hora. ¿Cuándo alcanzaría 3200 organismos siguiendo ese modelo? | Escribe $200\cdot2^t=3200$ con $t$ en horas. Queda $2^t=16$, luego $t=\log_2 16=4$ h.
Un juego muestra la puntuación $P=\log_{10}(N)$ cuando se han recogido $N>0$ monedas. ¿Por qué factor debe aumentar el número de monedas para ganar dos puntos? | La ganancia es $\log_{10}(N_2/N_1)=2$. Luego $N_2/N_1=10^2=100$. Se necesita multiplicar por 100 las monedas.
Un sonómetro usa $L=10\log_{10}(I/I_0)$ dB con la misma referencia $I_0>0$ en dos ensayos. La intensidad se triplica en el segundo. ¿Cuánto sube el nivel? | Al restar los niveles se cancelan las referencias y queda $10\log_{10}(I_2/I_1)=10\log_{10}3$. La subida es de unos 4,77 dB.
Un pigmento conserva el 80 % de su intensidad al término de cada exposición. ¿Tras cuántas exposiciones completas quedará por primera vez menos de la mitad de la intensidad inicial? | Se busca $(0{,}8)^n<0{,}5$. Al dividir por $\ln(0{,}8)<0$, queda $n>\ln(0{,}5)/\ln(0{,}8)\approx3{,}11$. Se requieren cuatro exposiciones.
Un termómetro mide 80 °C al inicio y se enfría según $T(t)=20+60e^{-0{,}2t}$, con $t$ en minutos. ¿Cuándo marcará 35 °C? | La diferencia respecto a 20 °C habrá bajado de 60 a 15 °C. Así $e^{-0{,}2t}=1/4$. Tomar logaritmos da $t=5\ln 4\approx6{,}93$ min.
Dos servidores tienen capacidades de $40\cdot2^t$ y $90\cdot(1{,}5)^t$ TB después de $t$ años, con $t\ge0$. ¿Cuándo igualará el primero al segundo según estas proyecciones continuas? | Divide por $40(1{,}5)^t$, que es positivo. Resulta $(4/3)^t=9/4$, luego $t=\ln(9/4)/\ln(4/3)\approx2{,}82$ años.
Una cámara traduce la exposición $E$ en una lectura $S=a\log_2(E/E_0)+b$, con $E_0>0$. Marca 5 cuando $E=E_0$ y 11 cuando $E=4E_0$. ¿Qué exposición produce una lectura de 14? | La primera lectura da $b=5$ y la segunda, $2a+5=11$, así que $a=3$. Para leer 14 se necesita $\log_2(E/E_0)=3$, es decir, $E=8E_0$.
Un programa de búsqueda reduce a la mitad el máximo número de candidatos en cada ronda, redondeando hacia arriba si es impar. ¿Qué tamaño máximo de lista inicial garantiza que quede un único candidato tras siete rondas? ¿Qué pasa con un candidato inicial más? | Al retroceder una ronda, el mayor tamaño que podía dar como máximo $m$ candidatos era $2m$. Siete pasos hacia atrás desde 1 dan $2^7=128$. Con 129 se obtienen 65, 33, 17, 9, 5, 3 y 2, por lo que hace falta una octava ronda. El número mínimo de rondas para $N\ge1$ candidatos es $\lceil\log_2 N\rceil$.
`),
    'Ejercicios formales': parejas(String.raw`
Escribe $5^3=125$ en forma logarítmica y evalúa $\log_5 1$. | La igualdad equivale a $\log_5 125=3$. Como $5^0=1$, también $\log_5 1=0$.
Calcula $\log_4(1/8)$ sin calculadora. | Si $4^u=1/8$, entonces $2^{2u}=2^{-3}$. Igualar exponentes da $u=-3/2$.
Determina dominio, asíntota vertical y corte con el eje horizontal de $f(x)=\log_3(x-2)$. | El argumento debe ser positivo, así que $x>2$. Al acercarse a 2 por la derecha la función tiende a $-\infty$, luego la asíntota es $x=2$. En $x=3$ el argumento vale 1 y el corte es $(3,0)$.
Condensa $2\ln x-\ln(x+1)$ en un solo logaritmo e indica el dominio original. | Los argumentos originales exigen $x>0$. En ese dominio se obtiene $\ln(x^2/(x+1))$ por las reglas de la potencia y el cociente.
Encuentra la inversa de $f(x)=2+\log_{1/2} x$ y sus conjuntos de partida y llegada. | La función original va de $(0,\infty)$ a $\mathbb R$. Si $y-2=\log_{1/2}x$, entonces $x=(1/2)^{y-2}$. La inversa es $f^{-1}(y)=(1/2)^{y-2}$, de $\mathbb R$ a $(0,\infty)$.
Resuelve $\log_2(x-1)+\log_2(x-3)=3$. | Se exige $x>3$. Al combinar los logaritmos queda $(x-1)(x-3)=8$, es decir, $(x-5)(x+1)=0$. Solo $x=5$ pertenece al dominio.
Resuelve $\log_{1/3}(2x-1)\ge-1$. | El logaritmo de base menor que 1 es decreciente. Debe cumplirse $0<2x-1\le(1/3)^{-1}=3$, de donde $1/2<x\le2$.
Halla todas las bases $b$ que verifican $\log_b 16=2\log_4 2$. | El segundo miembro vale $2\cdot(1/2)=1$. Así $\log_b16=1$ equivale a $b=16$. Esta base cumple $b>0$ y $b\ne1$.
Resuelve $(\log_2 x)^2-3\log_2 x+2=0$. | Pon $u=\log_2 x$ con $x>0$. Se obtiene $(u-1)(u-2)=0$, por lo que $x=2^1=2$ o $x=2^2=4$. Ambos argumentos son positivos.
Determina según $k\in\mathbb R$ cuántas soluciones tiene $\ln(x-1)+\ln(5-x)=k$. | En $1<x<5$ se necesita $(x-1)(5-x)=e^k$. El producto es $4-(x-3)^2$ y toma valores de $(0,4]$. Hay dos soluciones para $k<\ln4$, una para $k=\ln4$ y ninguna para $k>\ln4$. Cuando hay dos son $3\pm\sqrt{4-e^k}$, ambas interiores al dominio.
`),
  },
};
