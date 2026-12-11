const tex = String.raw;

function caso(leccion, pregunta, solucion, respuesta, unidad) {
  return {leccion, repasoLeccion:leccion, pregunta, solucion, variante:'Resolución independiente', respuesta, unidad};
}

export function examenLogaritmos(seed) {
  const b = 2 + (seed >>> 0) % 4;
  const p = 2 + (seed >>> 1) % 3;
  const k = b ** p;
  const m = 2 + (seed >>> 2) % 5;
  return [
    caso('contrastar-casos','Dos sensores muestran el logaritmo decimal de la misma intensidad respecto de sus propias referencias. Para una lámpara, el primero marca 2 y el segundo 1. Para otra lámpara, el primero marca 5. ¿Cuánto marcará el segundo si mantiene su referencia?',
      'La primera lámpara tiene intensidad 100 veces la primera referencia y 10 veces la segunda. La segunda referencia es, por tanto, 10 veces la primera. Para la otra lámpara la intensidad equivale a 100 000 primeras referencias, o 10 000 segundas referencias. La lectura será 4.',4),
    caso('graficas','Una función exponencial de base positiva pasa por (−2, 9). ¿Por qué punto pasa su inversa a altura −2? ¿Es creciente o decreciente esa inversa?',
      'La inversa intercambia las coordenadas, así que pasa por (9, −2). De b⁻²=9 se obtiene b=1/3. Entre 0 y 1, las potencias decrecen al aumentar el exponente, y la inversa conserva ese sentido.'),
    caso('taller-razonado','Un alumno asegura que al duplicar x, el número log₁₀(x) se duplica para todo x positivo. Juzga la afirmación y describe cómo cambia realmente el resultado.',
      'Con x=1 el valor inicial es 0 y el nuevo valor es log₁₀(2), que es positivo. La diferencia es siempre log₁₀(2), porque log₁₀(2x)=log₁₀(2)+log₁₀(x).'),
    caso('reto','Un archivo tenía 6 MB a las 9:00 y 24 MB a las 13:00. ¿Permiten esas dos lecturas saber a qué hora alcanzó 12 MB? Compara dos procesos que puedan explicar los datos.',
      'Con un factor de crecimiento constante, el tamaño se duplica cada dos horas y alcanza 12 MB a las 11:00. Con crecimiento lineal suma 4,5 MB por hora y llega a 12 MB a las 10:20. Las dos lecturas por sí solas no determinan el proceso.'),

    caso('valores',tex`¿Qué valor exacto tiene $\log_{${b}}(1/\sqrt{${b}})$?`,
      tex`La raíz equivale a elevar a $1/2$. Al invertirla queda $${b}^{-1/2}$, por lo que el exponente buscado es $-1/2$.`,-0.5),
    caso('propiedades',tex`Para dos números positivos A y B sabes que $\log_{${b}} A=${p}$ y $\log_{${b}} B=${m}$. ¿Cuánto vale $\log_{${b}}(A^2/\sqrt{B})$?`,
      tex`El cuadrado duplica el primer logaritmo y la raíz divide el segundo entre dos. El cociente resta ambos resultados. Se obtiene $2\cdot${p}-${m}/2=${2*p-m/2}$.`,2*p-m/2),
    caso('propiedades',tex`Una alumna propone que $\ln(x^2)=2\ln x$ para todo $x$ real distinto de cero. Decide si su regla sirve en todo el conjunto y, si hace falta, corrígela.`,
      tex`Prueba $x=-1$. La izquierda vale cero y la derecha carece de valor real. Para $x\ne0$ siempre se cumple $x^2=|x|^2$ con $|x|>0$. La identidad válida en todo ese dominio es $\ln(x^2)=2\ln|x|$.`),
    caso('inicio',tex`Una máquina multiplica por $${b}$ la cantidad inicial cada vez que pulsas un botón. Partiendo de 1, terminas con $${k}$. ¿Cuántas pulsaciones hiciste?`,
      tex`Tras $n$ pulsaciones tienes $${b}^n$. La cantidad final es $${b}^{${p}}$, así que $n=${p}$. El logaritmo cuenta aquí las pulsaciones.`,p),
    caso('ecuaciones-compuestas',tex`¿Cuántos valores positivos de $x$ satisfacen $(\log_3 x)^2-\log_3(x^2)=3$ y cuáles son?`,
      tex`Para $x>0$, llama $u=\log_3 x$. Entonces $u^2-2u-3=0$, o sea $(u-3)(u+1)=0$. Los exponentes son 3 y −1. Las dos soluciones son 27 y $1/3$. Ambas satisfacen el dominio.`),
    caso('inecuaciones',tex`¿Para qué $x$ real se cumple $\log_x 4>1$?`,
      tex`La base exige $x>0$ y $x\ne1$. Para $0<x<1$ el logaritmo de 4 es negativo. Para $x>1$ el logaritmo es creciente y $1=\log_x x$. La condición equivale a $4>x$. La solución es $(1,4)$.`),
    caso('parametros',tex`Para un parámetro real $t$, considera $\ln(x+1)-\ln x=t$. ¿Cuántas soluciones reales hay según el valor de $t$?`,
      tex`Necesitas $x>0$. El miembro izquierdo es $\ln(1+1/x)$, que siempre es positivo. Con $t\le0$ no hay solución. Con $t>0$, $1+1/x=e^t$ da exactamente una: $x=1/(e^t-1)>0$.`),
    caso('dominio',tex`¿Para qué valores reales de $x$ está definida $\ln((x-2)/(x+1))$? ¿Cuáles se perderían al escribir $\ln(x-2)-\ln(x+1)$?`,
      tex`El cociente es positivo cuando numerador y denominador tienen igual signo. Esto ocurre en $(-\infty,-1)\cup(2,\infty)$. En $-1$ se dividiría entre cero y en 2 el argumento sería cero. La diferencia escrita exige ambos argumentos positivos, así que pierde todos los $x<-1$.`),
    caso('ecuaciones-compuestas',tex`¿Cuántas soluciones reales distintas tiene $\log_{${b}}(x^2-1)=\log_{${b}}(${k})$ y cuáles son?`,
      tex`La base es válida y el logaritmo es inyectivo. Los argumentos deben coincidir: $x^2=1+${k}$. Las dos raíces $\pm\sqrt{${k+1}}$ sirven, pues su argumento es $${k}>0$.`),
    caso('ecuaciones',tex`Resuelve $\log_2 x+\log_2(x+2)=3$ en los reales.`,
      tex`El dominio exige $x>0$. En él, $x(x+2)=8$ equivale a la ecuación. Factoriza como $(x-2)(x+4)=0$. Solo queda $x=2$, y al comprobarlo se obtiene $1+2=3$.`,2),
    caso('inecuaciones',tex`¿Qué valores reales satisfacen $\log_{1/${b}}(x-${m})\ge -1$?`,
      tex`El argumento debe ser positivo. La base está entre cero y uno, así que el logaritmo es decreciente. Como $(1/${b})^{-1}=${b}$, se necesita $0<x-${m}\le${b}$. El intervalo es $(${m},${m+b}]$.`),
    caso('parametros',tex`Una máquina debe resolver $\log_2(x-a)+\log_2(x+a)=0$ para un parámetro real $a$. ¿Para qué valores de $a$ habrá solución y qué valor devolverá?`,
      tex`El dominio simultáneo es $x>|a|$. El producto de los argumentos debe valer 1, de modo que $x^2=a^2+1$. La raíz positiva supera siempre a $|a|$ y la negativa nunca entra en el dominio. Para cada $a$ real se devuelve $\sqrt{a^2+1}$.`),
    caso('aproximacion',tex`Una calculadora solo muestra $\log_{10}7\approx0{,}8451$ y $\log_{10}3\approx0{,}4771$. ¿Cuánto vale $\log_7 3$ redondeado a dos decimales?`,
      tex`Si $7^x=3$, tomar logaritmos decimales da $x\log_{10}7=\log_{10}3$. El cociente $0{,}4771/0{,}8451$ vale aproximadamente $0{,}5646$, que redondea a $0{,}56$. Como $1<3<7$, debe quedar entre 0 y 1.`,0.56),
    caso('graficas-transformadas',tex`La curva $y=\log_b(x-h)$ tiene asíntota vertical $x=2$ y pasa por $(6,2)$. ¿Qué base positiva tiene?`,
      tex`La asíntota fija $h=2$. El punto exige $\log_b4=2$, luego $b^2=4$. Solo $b=2$ es una base válida. El dominio es $x>2$.`,2),
    caso('modelos-inversos',tex`Un depósito recibe 100 litros en el instante cero. Luego solo pierde líquido, siempre la misma fracción por hora. Quedan 64 litros a las 2 horas. ¿En qué primera hora entera queda menos de la mitad del volumen inicial?`,
      tex`Si $r$ es el factor horario, $r^2=0{,}64$ da $r=0{,}8$. La desigualdad es $0{,}8^t<0{,}5$. El cruce ocurre hacia las 3,11 horas. A las 3 quedan 51,2 litros y a las 4 quedan 40,96. La primera hora entera es la cuarta.`,4,'horas'),
    caso('modelos',tex`Dos archivos pasan de 1 MB a 4 MB y de 4 MB a 16 MB, respectivamente. Sus tiempos inicial y final son iguales. ¿Bastan las dos lecturas de cada archivo para asegurar que la velocidad instantánea de crecimiento fue constante? Justifica tu respuesta.`,
      tex`Se conoce el mismo factor final/inicial, 4. Faltan lecturas intermedias. Tanto un aumento lineal como un proceso que permanezca casi todo el tiempo en el tamaño inicial y crezca al final encajan con esos extremos. La razón de tamaños no fija la evolución instantánea.`),
    caso('escalas-relativas',tex`Un detector asigna $L=10\log_{10}(I/I_0)$ a la intensidad positiva $I$, con referencia fija $I_0$. Dos fuentes independientes aportan igual intensidad y las intensidades se suman. ¿En cuántos decibelios aumenta la lectura respecto a una sola fuente? Redondea a dos decimales.`,
      tex`Si cada fuente aporta $I$, juntas aportan $2I$. La diferencia entre lecturas es $10\log_{10}(2I/I_0)-10\log_{10}(I/I_0)=10\log_{10}2\approx3{,}01$ dB.`,3.01,'dB'),
    caso('ajuste-logaritmico',tex`En un gráfico con coordenadas $u=\ln x$, $v=\ln y$, las observaciones siguen exactamente la recta $v=2u+\ln3$. En las unidades originales, ¿qué valor de $y$ corresponde a $x=5$?`,
      tex`Se tiene $\ln y=2\ln x+\ln3=\ln(3x^2)$. Al invertir el logaritmo resulta $y=3x^2$. Para $x=5$, $y=75$.`,75),
    caso('calculo-log',tex`La curva $y=\ln(1+x^2)$ se dibuja en ejes de la misma escala. ¿Qué pendiente tiene su recta tangente en $x=2$?`,
      tex`Para $u=1+x^2$, la derivada de $\ln u$ es $u'/u$. Aquí $u'=2x$ y en $x=2$ se obtiene $4/5$. La ordenada sería $\ln5$, una cantidad distinta de la pendiente.`,0.8),
    caso('calculo-log',tex`¿Cuál es el área exacta bajo $y=1/x$ entre $x=3$ y $x=12$? ¿Qué ocurre si ambos extremos se multiplican por el mismo factor positivo?`,
      tex`El área es $\int_3^{12}dx/x=\ln12-\ln3=\ln4$. Si el factor es $c>0$, el nuevo cociente de extremos es $12c/(3c)=4$. El área se conserva.`),
    caso('log-complejo',tex`¿Cuáles son todos los números complejos $w$ para los que $e^w=-i$? ¿Cuál tiene parte imaginaria en $(-\pi,\pi]$?`,
      tex`El módulo del resultado es 1, por lo que la parte real de $w$ vale $\ln1=0$. El ángulo de $-i$ es $-\pi/2$ salvo vueltas completas. Las soluciones son $w=i(-\pi/2+2\pi k)$ para todo entero $k$. El valor en el intervalo indicado es $-i\pi/2$.`),
    caso('log-complejo',tex`Para $z=e^{3\pi i/4}$, calcula el valor principal del logaritmo de $z^2$ y compáralo con el doble del valor principal del logaritmo de $z$. Toma los argumentos en $(-\pi,\pi]$.`,
      tex`El argumento principal de $z$ es $3\pi/4$. El argumento de $z^2$ es $3\pi/2$ módulo $2\pi$, cuyo representante principal es $-\pi/2$. Ambos módulos son 1. Los resultados son $-i\pi/2$ y $3i\pi/2$, respectivamente. Difieren en una vuelta, $2\pi i$.`)
  ];
}
