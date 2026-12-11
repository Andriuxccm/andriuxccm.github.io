const r = String.raw;
function choice(title, prompt, right, wrong, why, explain) {
  return {type:'mcq', title, prompt, choices:[{t:right,ok:true},{t:wrong,why}], explain};
}
function note(title, body, widget) { return {type:'explain',title,body,widget}; }
function num(title, prompt, answer, explain, unit='') {
  return {type:'numeric',title,prompt,answer,tol:0.0001,unit,explain};
}
function lesson(id,title,summary,steps,recap) {return {id,title,summary,steps,recap:[recap],icon:'layers'};}
function exam(leccion,pregunta,solucion,respuesta,unidad='') {
  return {leccion,pregunta,solucion,respuesta,unidad,tol:0.0001,variante:respuesta===undefined?'Justificación':'Cálculo'};
}
const analyser = {
  kind:'graph',xmin:0,xmax:180,ymin:0,ymax:1.04,grid:30,gridY:.25,
  axes:{xlabel:'ángulo (°)',ylabel:'probabilidad de +'},
  params:{a:{min:0,max:180,step:5,value:60,label:'Ángulo entre aparatos',color:'teal'}},
  curves:[{f:a=>Math.cos(a*Math.PI/360)**2,color:'blue'}],
  points:[{x:p=>p.a,y:p=>Math.cos(p.a*Math.PI/360)**2,color:'teal'}],
  readout:p=>'De 100 partículas, la media prevista en la salida + es '+Math.round(100*Math.cos(p.a*Math.PI/360)**2)+'.'
};
const visibility = {
  kind:'graph',xmin:0,xmax:360,ymin:0,ymax:1,grid:90,gridY:.25,
  axes:{xlabel:'fase relativa (°)',ylabel:'probabilidad de + en X'},
  params:{v:{min:0,max:1,step:.1,value:1,label:'Coherencia conservada',color:'violet'}},
  curves:[{f:(a,p)=>(1+p.v*Math.cos(a*Math.PI/180))/2,color:'violet'}],
  readout:p=>'Al variar la fase, la probabilidad recorre de '+((1-p.v)/2).toFixed(2)+' a '+((1+p.v)/2).toFixed(2)+'.'
};
const boxes = {
  kind:'figure',w:440,h:165,label:'Dos detectores al final de las dos salidas del analizador.',
  draw:({s})=>[
    s('path',{d:'M24 82H181 M232 82L327 36H370 M232 82L327 129H370',fill:'none',stroke:'var(--blue)','stroke-width':4}),
    ...[42,70,98,126].map(cx=>s('circle',{cx,cy:82,r:5,fill:'var(--coral)'})),
    s('rect',{x:163,y:48,width:80,height:70,rx:9,fill:'var(--teal)'}),
    s('text',{x:203,y:90,'text-anchor':'middle',text:'Z',fill:'var(--ink)','font-size':26}),
    ...[[36,'+'],[129,'−']].map(([cy,t])=>s('text',{x:379,y:cy+6,text:t,fill:'var(--ink)','font-size':25}))
  ]
};
export default {
  id:'estados-cuanticos', standalone:true, stage:'Física avanzada', subject:'physics', level:'Avanzado',cover:'quantum',
  title:'Medición cuántica y estados mixtos',tagline:'Del espín de un átomo a la tomografía de un estado cuántico.',
  description:'Un mismo haz de átomos puede dar mitad y mitad en un aparato y un resultado seguro en otro. Descubre qué puedes reconstruir midiendo muchas copias. Para los últimos retos conviene manejar cuadrados, raíces y promedios.',
  chapters:[
    {title:'Preparar y medir un espín',lessons:[
      lesson('dos-salidas','Dos detectores y un átomo','Predice qué ocurre cuando vuelves a medir.',[
        note('Un átomo cada vez','Un haz de átomos de plata atraviesa un analizador. En nuestro modelo ideal, el campo separa el haz en dos caminos. Cada átomo queda registrado una vez. ¿Cuántas marcas puede dejar un único átomo?',boxes),
        choice('Cuenta impactos','Llegan 100 átomos y se registran 37 en la salida superior. Los detectores capturan todos los átomos. ¿Cuántos quedaron abajo?','63','50','Las dos cuentas de esta tanda deben sumar 100.','Se registró una sola salida por átomo. La cuenta inferior es 100 − 37.'),
        note('Qué mide el aparato','El espín es una propiedad cuántica de momento angular. Para espín ½, su componente en la dirección elegida tiene dos valores. Llamaremos + y − a sus dos resultados. Z será el nombre de la primera dirección.'),
        choice('Dos aparatos seguidos','Solo dejas pasar la salida + de Z hacia otro aparato Z idéntico. Nada altera el espín entre ambos. ¿Qué predices?','Todas salen por +.','Se reparten por igual.','El primer filtro ha preparado una salida concreta.','Una medida ideal repetida de inmediato en el mismo eje reproduce el resultado.'),
        num('Frecuencia observada','En otra preparación, 140 de 200 impactos dan +. ¿Qué fracción decimal de la muestra da +?',.7,'Divide 140 entre el total, 200. La frecuencia estima una probabilidad y puede fluctuar entre tandas.')
      ],'Preparar una salida permite predecir la medida ideal siguiente en el mismo eje.'),
      lesson('ejes','Girar el analizador','Distingue contar respecto al haz inicial de contar solo los átomos que pasaron.',[
        note('Prueba tres direcciones','El primer filtro prepara + en Z. Antes de mover el segundo analizador, predice la salida + cuando los aparatos apuntan igual, en perpendicular y en sentidos opuestos.',analyser),
        note('El ángulo que entra en la cuenta',r`Si $\theta$ es el ángulo entre el eje preparado y el eje medido, la probabilidad del resultado + vale $P_+=\cos^2(\theta/2)$. Para $60^\circ$, toma la mitad, $30^\circ$. Su coseno es $\sqrt{3}/2$. Al cuadrarlo queda $3/4$. La probabilidad restante, $1/4$, corresponde a −.`),
        num('Trabaja hacia atrás','Salen en promedio 90 átomos por + por cada tanda. La probabilidad de esa salida es 0,75. ¿Cuántos entran por tanda?',120,'Si entran N, se espera 0,75N=90. Dividir 90 por 0,75 da 120.'),
        choice('Un filtro intermedio','Preparas +Z. Un filtro X perpendicular conserva solo +X. Al volver a medir Z, ¿qué ocurre con los que pasaron X?','La mitad en promedio da +Z.','Todos dan +Z.','El último filtro ha preparado +X.','El ángulo entre X y Z es 90°. El cuadrado de cos(45°) es ½.'),
        num('Dos pérdidas sucesivas','Entran 240 átomos +Z en un filtro +X perpendicular y después en un filtro +Z. ¿Cuántos se espera que atraviesen ambos filtros?',60,'De 240 sobreviven en promedio 120 al filtro X y 60 al segundo filtro Z.')
      ],'Para probabilidades sucesivas cuenta en cada filtro los átomos que de verdad llegaron a él.')
    ]},
    {title:'Amplitudes y energía',lessons:[
      lesson('amplitud','Sumar caminos y medir','Distingue un cambio de signo observable de uno invisible.',[
        choice('Un resultado para distinguir dos haces','Con dos preparaciones distintas obtienes 50 % de + en Z. ¿Es suficiente para asegurar que las preparaciones tendrán las mismas estadísticas en todos los ejes?','Hace falta otra dirección.','Sí, con suficientes átomos en Z basta.','Medir más veces el mismo eje mejora la precisión para ese eje.','Por ejemplo, preparar +X y preparar −X dan ambas 50 % en Z. En X se distinguen con certeza.'),
        note('Dos números describen un estado puro',r`Escribimos $|\psi\rangle=a|+Z\rangle+b|-Z\rangle$. Los dos símbolos entre barras y ángulos nombran estados de referencia. Los coeficientes $a$ y $b$ se llaman amplitudes. Su módulo al cuadrado da la probabilidad de cada salida Z. Para amplitudes reales basta elevar al cuadrado. Deben sumar $|a|^2+|b|^2=1$.`),
        num('Normaliza una pareja','Las amplitudes reales de +Z y −Z tienen proporción 3 a 4. ¿Qué probabilidad tiene +Z?',.36,'Los cuadrados dan pesos 9 y 16. Divide 9 entre 25. Las amplitudes normalizadas son 3/5 y 4/5.'),
        note('Cambiar la dirección',r`Para la salida +X combina las amplitudes de Z antes de cuadrar: $P(+X)=|(a+b)/\sqrt{2}|^2$. Con $a=b=1/\sqrt{2}$, la suma dividida por $\sqrt{2}$ es 1. Si solo $b$ cambia de signo, la suma es cero. Si ambos signos cambian, cambia el signo de la suma, pero su módulo se conserva.`),
        num('Una marca de fase','Un haz tiene amplitudes reales 3/5 y −4/5 en Z. ¿Qué probabilidad da +X?',.02,'La suma vale −1/5. El cuadrado de (−1/5)/√2 es 1/50.')
      ],'La fase relativa puede observarse eligiendo la base de medida adecuada.'),
      lesson('energia','Medias, dispersión y evolución','Predice una media que ningún detector puede marcar.',[
        choice('Lee un histograma','Un detector de energía solo marca 1 o 5 eV. Tras muchas medidas, la media es 3 eV. ¿Debe haber marcado alguna vez 3 eV?','Puede obtenerse esa media sin registrar 3 eV.','Una lectura tiene que coincidir con la media.','Dos lecturas, 1 y 5, ya promedian 3.','Una media describe el conjunto de resultados.'),
        note('Calcula la media y la anchura',r`El electronvoltio (eV) mide energía. Cada energía $E_i$ tiene probabilidad $p_i$. La media es $\mu=\sum_i p_i E_i$: multiplica cada lectura posible por su probabilidad y suma. La varianza $\sum_i p_i(E_i-\mu)^2$ mide la dispersión. Su raíz cuadrada $\Delta E$ recupera la unidad eV. Con 1 y 5 igualmente probables, las desviaciones son −2 y +2, la varianza es 4 y la dispersión es 2 eV.`),
        num('Lecturas desiguales','Los resultados posibles son 2 y 8 eV. El segundo aparece con probabilidad 1/3. ¿Cuál es la energía media?',4,'La primera salida pesa 2/3. La media es 2·(2/3)+8·(1/3)=4 eV.','eV'),
        note('Un reloj de fase',r`En un sistema aislado de energías fijas $E_1,E_2$, las amplitudes de energía conservan su módulo. La magnitud del cambio de fase relativa tras el tiempo $t$ es $|E_2-E_1|t/\hbar$ en radianes. Aquí $\hbar=h/(2\pi)$ y $h$ es la constante de Planck. Una vuelta son $2\pi$ radianes. El período es $T=h/|E_2-E_1|$ si ambas amplitudes son distintas de cero y las energías difieren.`),
        num('Dos relojes','Un sistema de dos niveles tarda 12 ns en recuperar su fase relativa. Otro tiene el triple de separación energética. ¿Cuál es su período?',4,'El período es inversamente proporcional a la separación. Divide 12 entre 3.','ns')
      ],'Una fase relativa puede evolucionar aunque las probabilidades medidas en energía sean constantes.')
    ]},
    {title:'Reconstruir un estado',lessons:[
      lesson('mezclas','Coherencia y matrices de densidad','Separa dos fuentes que dan las mismas cuentas en Z.',[
        choice('Dos cajas cerradas','La caja A siempre emite +X. La B prepara +Z o −Z al azar con igual probabilidad. ¿Qué dirección permite distinguir sus estadísticas?','X','Z','Las dos fuentes dan mitad y mitad en Z.','A da siempre +X. En B, cualquiera de las dos preparaciones Z da 50 % de +X.'),
        note('Cuatro casillas',r`Una matriz de densidad $\rho$ es una tabla que resume predicciones. En la base Z, para un estado puro con amplitudes $a,b$, su diagonal contiene $|a|^2, |b|^2$. La esquina superior derecha contiene $ab^*$ y la inferior su conjugado. El asterisco cambia el signo de la parte imaginaria. Para una mezcla, construye la tabla de cada preparación, multiplica cada tabla por su probabilidad y suma casilla a casilla.`),
        note('Una diferencia que sí se puede medir',r`Un haz +X tiene las cuatro casillas iguales a ½. Una mezcla al 50 % de +Z y −Z tiene la misma diagonal, pero las esquinas fuera de ella son cero. Para una tabla con esquina superior derecha $c$, se obtiene $P(+X)=1/2+\operatorname{Re}(c)$; $\operatorname{Re}$ toma la parte real. Al perder la coherencia desaparece el contraste de la oscilación. Varía el control para verlo.`,visibility),
        num('Reconstruir una casilla','La probabilidad de +X es 0,83. ¿Cuánto vale la parte real de la esquina superior derecha de la matriz en Z?',.33,'Resta 0,5 a 0,83. Las medidas en X no fijan por sí solas su parte imaginaria.'),
        choice('¿Puede representar una preparación?',r`Una tabla tiene diagonal ½, ½ y ambas esquinas iguales a 0,7. ¿Puede ser una matriz de densidad?`,'Es imposible.','Sí, porque su diagonal suma 1.','También hay que comprobar que toda probabilidad esté entre 0 y 1.','P(+X)=0,5+0,7=1,2. Una sola predicción imposible descarta la tabla.'),
        note('Una fuente con dos etiquetas','Una fuente prepara +X en tres de cada cuatro emisiones, en promedio, y +Z en el cuarto restante. Anota la preparación en una etiqueta clásica. Para predecir la medida en X sin mirar la etiqueta, imagina 400 emisiones. Esperas 300 preparadas en +X y 100 en +Z.'),
        num('Contar los resultados positivos','Con esas cantidades esperadas, ¿cuántas detecciones +X esperas entre las 400 emisiones?',350,'Las 300 preparaciones +X dan resultado positivo con certeza. De las 100 preparadas en +Z esperas otras 50 positivas.'),
        note('Leer la etiqueta después de medir','Entre las 350 detecciones positivas esperadas, 50 proceden de +Z. Para un átomo elegido entre los positivos, la probabilidad de encontrar esa etiqueta es 50/350=1/7. Seleccionar una salida cambia las proporciones de preparaciones que contiene.')
      ],'Las entradas fuera de la diagonal pueden cambiar lo que se observa al girar el aparato.'),
      lesson('tomografia','Tomografía y datos insuficientes','Combina tres orientaciones y comprueba si el estado es físico.',[
        choice('Cómo repartir los átomos','Dispones de muchas copias idénticas. ¿Cómo obtendrías las probabilidades originales en X, Y y Z?','Dividiría las copias en tres grupos y mediría un eje por grupo.','Mediría consecutivamente X, Y y Z en cada copia.','El primer aparato puede alterar las estadísticas de los siguientes.','Tres grupos permiten observar la misma preparación inicial en tres direcciones.'),
        note('El vector de Bloch',r`Para cada eje $j$, convierte la probabilidad de + en un desequilibrio $r_j=2P(+j)-1$. Es la probabilidad de + menos la de −. Los tres números forman el vector de Bloch. Para probabilidades ideales deben cumplir $r_x^2+r_y^2+r_z^2\leq 1$. La igualdad caracteriza los estados puros de espín ½. El interior representa estados mixtos.`),
        note('Un ejemplo completo','Con probabilidades (0,8; 0,5; 0,9) en X, Y y Z, los desequilibrios son (0,6; 0; 0,8). Sus cuadrados suman 0,36+0+0,64=1. Para un estado de espín ½, la pureza es (1+suma de cuadrados)/2. Vale 1 aquí y ½ en el centro.'),
        num('Del detector a la pureza','Las probabilidades ideales de + en X, Y y Z son 0,5, 0,8 y 0,5. ¿Cuál es la pureza?',.68,'El vector es (0; 0,6; 0). Su longitud al cuadrado es 0,36. La pureza es (1+0,36)/2.'),
        choice('Una tanda pequeña','Tres muestras pequeñas dan frecuencias que sitúan la estimación fuera de la bola de Bloch. ¿Qué conclusión está justificada?','Conviene estudiar la incertidumbre de muestreo y la calibración.','Se ha preparado un estado físico con longitud mayor que 1.','Las frecuencias de una muestra pequeña pueden diferir de las probabilidades ideales.','Repite con más copias y controla errores del aparato antes de interpretar el ajuste.')
      ],'La tomografía usa copias independientes. La bola de Bloch permite contrastar la coherencia de las probabilidades.')
    ]}
  ],
  examen:[
    exam('mezclas','Una fuente prepara únicamente +X y +Z con proporciones desconocidas. Un analizador ideal de X da resultado negativo con probabilidad 0,15. ¿Qué porcentaje de las emisiones de la fuente se prepara en +Z?', 'Todas las salidas negativas proceden de +Z, que produce ese resultado con probabilidad 1/2. Si f es la fracción +Z, entonces f/2=0,15. Así, el 30 % de las emisiones se prepara en +Z.',30,'%'),
    exam('dos-salidas','Una fuente prepara +Z. Un detector Z perfecto registra 1000 átomos inmediatamente después. ¿Cuántos resultados − se esperan?', 'La preparación es un estado propio del mismo aparato. La probabilidad de −Z es cero.',0),
    exam('ejes','Un haz de 800 átomos +Z pasa por un filtro girado 60° respecto de Z que conserva +. Los supervivientes pasan por un filtro +Z. ¿Cuántos se esperan al final?', 'En cada paso la probabilidad de pasar es cos²(30°)=3/4. Quedan en promedio 800·(3/4)²=450.',450),
    exam('amplitud','En la base Z, las amplitudes reales de una fuente son 4/5 y 3/5. ¿Qué probabilidad tiene la salida −X?', 'Para +X, la suma de las amplitudes da 7/5 y la probabilidad es 49/50. Su complemento es 1/50.',.02),
    exam('energia','Un aparato solo distingue 1 y 7 eV. La media ideal de sus lecturas es 2,5 eV. ¿Qué probabilidad corresponde a la energía mayor?', 'Si p es la probabilidad de 7 eV, entonces 1·(1−p)+7p=2,5. Resulta p=0,25.',.25),
    exam('energia','Dos componentes de energía no nulas acumulan una fase relativa de π radianes en 6 ns, con separación energética constante. ¿Tras cuántos ns desde el inicio se recupera por primera vez la fase inicial?', 'π representa media vuelta. Para 2π se requiere el doble de tiempo.',12,'ns'),
    exam('mezclas','Una fuente elige +X en el 70 % de las emisiones y −X en el resto. ¿Cuánto vale la parte real de la esquina superior derecha de su matriz en Z?', 'Al medir X se obtiene + con probabilidad 0,7. Entonces Re(c)=0,7−0,5=0,2.',.2),
    exam('tomografia','En una preparación de espín ½, P(+X)=P(+Z)=0,5 exactamente. ¿Se puede deducir que la preparación es una mezcla al 50 % de +Z y −Z? Fundamenta tu decisión con dos preparaciones posibles.', 'La mezcla propuesta y el estado puro +Y producen esos mismos resultados en X y Z. En Y, la mezcla da mitad y mitad mientras que el puro da siempre +. Falta la medida en Y.'),
    exam('tomografia','Una ficha atribuye a un mismo espín ½ probabilidades ideales P(+X)=0,9, P(+Y)=0,9 y P(+Z)=0,5. ¿Puede corresponder a una preparación? Justifica tu respuesta.', 'El vector sería (0,8; 0,8; 0), cuya longitud al cuadrado es 1,28. Sale de la bola física. Los datos se presentan como probabilidades exactas, por lo que la ficha es incompatible.')
  ]
};
