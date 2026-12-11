const r = String.raw;

export const aceleracion20 = [
  {
    tipo: 'Enunciado',
    pregunta: 'Un tren entra en una recta a 54 km/h. Diez segundos después avanza en el mismo sentido a 72 km/h. Calcula su aceleración media tomando el sentido de marcha como positivo.',
    solucion: r`Al dividir entre 3,6, las velocidades pasan a 15 y 20 m/s. La aceleración media es $(20-15)/10=+0{,}5$ m/s².`,
  },
  {
    tipo: 'Enunciado',
    pregunta: 'Un sensor toma la derecha como sentido positivo. Un patinador pasa de 4 m/s hacia la izquierda a 2 m/s hacia la derecha en 3 s. ¿Cuál es la aceleración media y hacia dónde apunta?',
    solucion: r`La velocidad inicial es $-4$ m/s y la final es $+2$ m/s. El cambio es $2-(-4)=6$ m/s, así que la aceleración media es $+2$ m/s², hacia la derecha.`,
  },
  {
    tipo: 'Enunciado',
    pregunta: 'Una cinta parte del reposo y aumenta uniformemente su velocidad hasta 6 m/s en 4 s. Mantiene esa velocidad otros 3 s. ¿Cuánto avanza una caja que viaja con la cinta sin deslizar?',
    solucion: r`El área bajo la gráfica de velocidad consta de un triángulo de $4\cdot6/2=12$ m y un rectángulo de $3\cdot6=18$ m. La caja avanza 30 m.`,
  },
  {
    tipo: 'Enunciado',
    pregunta: 'Dos corredoras avanzan por calles paralelas en sentidos opuestos y las separan 84 m. Ana corre a 4 m/s y Luz a 3 m/s, ambas a ritmo constante. ¿En qué instante quedan a la par y a qué distancia de la salida de Ana?',
    solucion: r`La separación disminuye a $4+3=7$ m/s. Tardan $84/7=12$ s. Ana recorre 48 m y Luz 36 m. Las dos distancias suman los 84 m iniciales.`,
  },
  {
    tipo: 'Enunciado',
    pregunta: 'Un carro de reparto avanza a 8 m/s cuando recibe una señal. Mantiene esa velocidad durante 0,75 s y después frena uniformemente a razón de 2 m/s cada segundo hasta quedar en reposo. ¿Cuánto recorre desde la señal?',
    solucion: r`Antes de frenar recorre $8\cdot0{,}75=6$ m. La frenada dura $8/2=4$ s, con velocidad media de 4 m/s, y añade 16 m. El recorrido total es de 22 m.`,
  },
  {
    tipo: 'Enunciado',
    pregunta: 'Una cámara está 15 m por encima del punto desde el que se lanza una pelota verticalmente hacia arriba a 20 m/s. Con gravedad de 10 m/s² y sin aire, ¿cuándo pasa por la cámara y en qué sentido en cada paso?',
    solucion: r`Con el eje hacia arriba, $20t-5t^2=15$ da $(t-1)(t-3)=0$. En ambos instantes la pelota sigue en vuelo. Al cabo de 1 s lleva $20-10=+10$ m/s y sube. Al cabo de 3 s lleva $20-30=-10$ m/s y baja.`,
  },
  {
    tipo: 'Enunciado',
    pregunta: 'Una ciclista pasa por una marca a 3 m/s y mantiene ese ritmo. Cuatro segundos después, un segundo ciclista parte de esa marca desde el reposo por una calle paralela y acelera a 3 m/s². ¿Cuánto tarda en alcanzarla desde su propia salida? ¿Dónde ocurre?',
    solucion: r`La primera lleva 12 m de ventaja. Con $u$ en segundos desde la segunda salida, $1{,}5u^2=12+3u$, luego $(u-4)(u+2)=0$. Solo $u=4$ s pertenece al recorrido. Se ponen a la par a 24 m de la marca, 8 s después del paso de la primera.`,
  },
  {
    tipo: 'Enunciado',
    pregunta: 'Dos gotas se desprenden del mismo punto con un segundo de diferencia. El suelo queda 80 m más abajo. Desprecia el aire y usa una gravedad de 10 m/s². ¿Qué distancia las separa dos segundos después de soltarse la segunda?',
    solucion: r`La primera lleva 3 s cayendo y ha bajado $5\cdot3^2=45$ m. La segunda lleva 2 s y ha bajado $5\cdot2^2=20$ m. Las dos siguen en el aire y las separan 25 m.`,
  },
  {
    tipo: 'Enunciado',
    pregunta: 'Una corredora lleva 8 m de ventaja y avanza a 4 m/s. Desde el reposo, un patinador acelera a 2 m/s² durante 3 s en una pista paralela y luego mantiene su rapidez. ¿Cuándo está por primera vez a la altura de la corredora, contando desde que arrancó el patinador?',
    solucion: r`En los primeros 3 s el patinador recorre 9 m y la corredora llega a 20 m. Aún los separan 11 m. Desde entonces cierran la distancia a $6-4=2$ m/s y tardan otros 5,5 s. Se emparejan a los 8,5 s, en la posición $8+4\cdot8{,}5=42$ m.`,
  },
  {
    tipo: 'Enunciado',
    pregunta: 'Dos carros van por carriles paralelos. El delantero mantiene 5 m/s. El trasero parte 12 m por detrás a 11 m/s y frena uniformemente a razón de 2 m/s cada segundo hasta pararse. ¿Llega a emparejarse con el delantero? Calcula la mínima separación longitudinal.',
    solucion: r`La diferencia entre sus velocidades se anula a los $(11-5)/2=3$ s. Hasta entonces el trasero recupera una distancia igual al área triangular $6\cdot3/2=9$ m. Quedan 3 m de separación. Después el delantero va más rápido, incluso cuando el trasero termina de parar, así que nunca se emparejan.`,
  },
  {
    tipo: 'Formal',
    pregunta: r`En $v=v_0+a\,t$, toma $v_0=-3$ m/s, $a=1{,}5$ m/s² y $t=4$ s. Calcula $v$ y el instante en que cambia de sentido.`,
    solucion: r`A los 4 s, $v=-3+1{,}5\cdot4=+3$ m/s. La recta cruza el cero cuando $-3+1{,}5t=0$, a los 2 s. A partir de ahí el movimiento es en sentido positivo.`,
  },
  {
    tipo: 'Formal',
    pregunta: r`La posición en metros viene dada por $x(t)=7-2t+3t^2$, con $t$ en segundos. Identifica $x_0$, $v_0$ y $a$ comparando coeficientes. Obtén $x(2)-x(0)$.`,
    solucion: r`En $x=x_0+v_0t+\tfrac12 at^2$, los coeficientes dan $x_0=7$ m, $v_0=-2$ m/s y $a=6$ m/s². Como $x(2)=15$ m, el desplazamiento es $15-7=8$ m.`,
  },
  {
    tipo: 'Formal',
    pregunta: r`A partir de $v=v_0+at$ y $\Delta x=(v_0+v)t/2$, elimina $t$ para $a\ne0$. Evalúa $\Delta x$ para $v_0=9$ m/s, $v=3$ m/s y $a=-3$ m/s².`,
    solucion: r`Sustituye $t=(v-v_0)/a$. El producto $(v+v_0)(v-v_0)$ da $v^2-v_0^2$, así que $\Delta x=(v^2-v_0^2)/(2a)=(9-81)/(-6)=12$ m.`,
  },
  {
    tipo: 'Formal',
    pregunta: r`Sea $v(t)=6-2t$ en m/s con $0\le t\le5$ s. Usa las áreas de la gráfica para calcular el desplazamiento y la distancia recorrida.`,
    solucion: r`La velocidad cruza el cero en $t=3$ s. El área hasta allí es $6\cdot3/2=9$ m y la del tramo final es $-4\cdot2/2=-4$ m. El desplazamiento es $9-4=5$ m y la distancia es $9+4=13$ m.`,
  },
  {
    tipo: 'Formal',
    pregunta: r`Para dos móviles, $x_A(t)=2t^2$ y $x_B(t)=32-4t$, con posición en metros y $t\ge0$ en segundos. Halla el instante y la posición del encuentro en forma exacta.`,
    solucion: r`Al igualar posiciones queda $t^2+2t-16=0$. Las raíces son $-1\pm\sqrt{17}$. El tiempo válido es $\sqrt{17}-1$ s. Al sustituirlo en $x_B$ resulta $36-4\sqrt{17}$ m.`,
  },
  {
    tipo: 'Formal',
    pregunta: r`Una partícula cae hasta $y=0$ con $y(t)=h+ut-gt^2/2$, donde $h>0$, $u>0$ y $g>0$. Despeja el tiempo de llegada y determina el signo de su velocidad al llegar.`,
    solucion: r`La cuadrática da $t=(u\pm\sqrt{u^2+2gh})/g$. Como la raíz cuadrada supera a $u$, solo el signo más da un tiempo posterior a la suelta. Entonces $v=u-gt=-\sqrt{u^2+2gh}<0$, hacia abajo.`,
  },
  {
    tipo: 'Formal',
    pregunta: r`En unidades SI, $x_A(t)=4t$ para $t\ge0$. B espera en el origen hasta $t=2$ s y luego sigue $x_B(t)=(t-2)^2$. Encuentra el primer alcance posterior a la salida de B y justifica la elección de raíz.`,
    solucion: r`Al igualar $4t=(t-2)^2$ salen $t=4\pm2\sqrt3$ s. La menor, unos 0,54 s, queda fuera del tramo $t\ge2$. El alcance ocurre en $4+2\sqrt3$ s desde la partida de A, o $2+2\sqrt3$ s desde la de B. Ambos están en $16+8\sqrt3$ m.`,
  },
  {
    tipo: 'Formal',
    pregunta: r`Dos sensores registran $x(1)=5$ m y $x(3)=21$ m para la trayectoria $x(t)=v_0t+at^2/2$, con $t$ en segundos. Reconstruye $v_0$ y $a$, y predice $x(4)$.`,
    solucion: r`Con valores en el SI, $v_0+a/2=5$ y $v_0+3a/2=7$, tras dividir la segunda lectura por 3. Restando sale $a=2$ m/s² y sustituyendo, $v_0=4$ m/s. A los 4 s, $x=4\cdot4+4^2=32$ m.`,
  },
  {
    tipo: 'Formal',
    pregunta: r`La separación longitudinal es $s(t)=d-6t+t^2$ durante $0\le t\le5$ s, con las magnitudes en el SI y $d>0$. ¿Para qué $d$ se anula la separación justo cuando se igualan las velocidades? ¿Cuándo ocurre?`,
    solucion: r`Completa el cuadrado: $s(t)=(t-3)^2+d-9$. La velocidad relativa $2t-6$ se anula en $t=3$ s, dentro del tramo. Allí $s=d-9$, por lo que la condición es $d=9$ m. La raíz es doble y los móviles quedan a la par un solo instante.`,
  },
  {
    tipo: 'Formal',
    pregunta: r`A lleva ventaja $d>0$ y mantiene velocidad $w$. B parte del reposo, acelera a $a>0$ durante $T>0$ y después conserva $aT$. Supón $0<w<aT$. Deduce la condición para que el primer alcance ocurra durante la aceleración y da el tiempo de alcance en ambos regímenes.`,
    solucion: r`Al final de la aceleración, A está en $d+wT$ y B en $aT^2/2$. Si $aT^2/2\ge d+wT$, la única raíz positiva de $at^2/2=d+wt$ es $t=(w+\sqrt{w^2+2ad})/a\le T$. Si queda distancia al cambiar de tramo, la velocidad de cierre es $aT-w>0$. El tiempo total es $T+(d+wT-aT^2/2)/(aT-w)$. En la frontera las dos expresiones dan $T$.`,
  },
];
