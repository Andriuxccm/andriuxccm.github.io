const tex = String.raw;
const idea = (title, body) => ({type:'explain',title,body});
const pregunta = (title,prompt,right,wrong,why,explain) => ({
  type:'mcq',title,prompt,choices:[{t:right,ok:true},{t:wrong,why}],explain
});
const calcula = (title,prompt,answer,explain,extra={}) => ({type:'numeric',title,prompt,answer,explain,...extra});
const razona = (title,body,model) => ({type:'explain',title,body,notebook:{model,criteria:'Justifica tu conclusión con los datos y comprueba las condiciones del modelo.'}});
const unidad = (id,title,summary,steps,recap) => ({id,title,summary,steps,recap:[recap],icon:'layers'});

export const logAplicaciones = [
  unidad('modelos-inversos','Reconstruir un proceso a partir de mediciones','A partir de dos lecturas positivas, estima el ritmo, el valor inicial y el instante de cruce.',[
    pregunta('¿Qué se conserva?','Un contador marca 6, 9 y 13,5 en instantes separados una hora. ¿Qué patrón ves?',
      'Cada lectura es 1,5 veces la anterior.','Se suma siempre 3.','La segunda diferencia es 4,5.',
      'Una razón constante entre lecturas igualmente espaciadas es compatible con crecimiento exponencial.'),
    idea('Qué representa cada símbolo',tex`En $Y(t)=A e^{kt}$, $t$ es el tiempo desde el origen elegido, $Y(t)$ la magnitud observada, $A=Y(0)>0$ el valor inicial, $e$ la base natural y $k$ la tasa continua. Si $t$ se expresa en horas, $k$ se mide en horas inversas. Un $k$ negativo describe decaimiento.`),
    idea('Dos lecturas eliminan la incógnita inicial',tex`A las horas 2 y 5 se observan 10 y 80. Al dividir las dos ecuaciones desaparece $A$: $80/10=e^{k(5-2)}$. Toma el logaritmo natural y divide por las tres horas: $k=\ln(8)/3=\ln(2)$ por hora. La lectura se duplica cada hora. Para retroceder de la hora 2 a la hora 0 divide 10 por 4. Así $A=2{,}5$.`),
    calcula('Encuentra el cruce','En ese contador, ¿en qué hora se alcanza por primera vez 40?',4,'Desde la hora 2 se requieren dos duplicaciones para pasar de 10 a 40. También puedes resolver 2,5·2ᵗ=40.'),
    calcula('Cambia el sentido','Un sensor baja de 96 unidades a 24 en diez horas según un modelo exponencial. ¿Cuántas horas tarda en reducirse a la mitad?',5,'El descenso de 96 a 24 equivale a dos mitades sucesivas, cada una de la misma duración.'),
    razona('Una predicción con información incompleta','Un depósito tenía 100 litros ayer y hoy tiene 90. ¿Puedes garantizar el día exacto en que llegará a 50 litros?',
      'Hace falta conocer la ley de pérdida. Con una fuga constante de diez litros por día llegaría a 50 al quinto día desde la primera lectura. Con una pérdida del diez por ciento diario, alcanzaría 50 tras ln(0,5)/ln(0,9), aproximadamente 6,58 días en el modelo continuo. Ambas leyes encajan con las dos lecturas.')
  ],'Para separar tasa e inicio necesitas una ley de evolución y suficientes lecturas.'),
  unidad('ajuste-logaritmico','Elegir entre una gráfica semilogarítmica y una doblemente logarítmica','Compara modelos exponenciales y de potencia y examina el error que mide un ajuste.',[
    pregunta('Predice una tercera medición','A distancias 1 y 2, un instrumento marca 3 y 12. Si la lectura es proporcional al cuadrado de la distancia, ¿qué esperas a distancia 4?',
      '48','24','Duplicar una distancia multiplica su cuadrado por cuatro.','La prueba a distancia 4 ayuda a distinguir esta ley de otras que también pasan por las dos primeras lecturas.'),
    idea('Un eje transformado',tex`Para $y=Ae^{kx}$ se obtiene $\ln y=\ln A+kx$. Dibuja $x$ en horizontal y $\ln y$ en vertical: la pendiente es $k$ y la altura en $x=0$ es $\ln A$. Si esa altura es 2, el factor inicial es $e^2$. Expresa siempre las magnitudes en unidades fijas antes de tomar sus valores numéricos.`),
    idea('Dos ejes transformados',tex`Para $y=Cx^p$, con $C,x,y>0$, dibuja $u=\ln x$ y $v=\ln y$. La recta $v=\ln C+pu$ tiene pendiente $p$. Entre $(1,3)$ y $(2,12)$ la pendiente es $\ln(12/3)/\ln(2/1)=2$. El exponente 2 indica que al duplicar $x$, $y$ se multiplica por cuatro.`),
    calcula('Recupera el exponente','Un modelo de potencia pasa por (2,5) y (8,40). ¿Cuál es su exponente?',1.5,'La entrada se multiplica por 4 y la salida por 8. Resuelve 4ᵖ=8. Como 4=2² y 8=2³, resulta 2p=3.'),
    idea('Ajustar una nube de puntos',tex`Con varias mediciones transformadas $(u_i,v_i)$, busca la recta $v=a+bu$ que minimice la suma de los cuadrados de los residuos $v_i-a-bu_i$. Si los $u_i$ varían, $b=\sum (u_i-\bar u)(v_i-\bar v)/\sum (u_i-\bar u)^2$ y $a=\bar v-b\bar u$. Las barras indican medias y la suma recorre las observaciones. Para los puntos transformados (0,1), (1,3), (2,4), las medias son 1 y 8/3. El numerador vale 3 y el denominador 2, así que la pendiente es 1,5 y el intercepto es 7/6.`),
    pregunta('¿Qué error estás minimizando?','Un modelo predice 10 en lugar de 20 y 100 en lugar de 200. Al tomar logaritmos, ¿qué residuo tiene mayor magnitud?',
      'Tienen la misma magnitud.','El segundo es diez veces mayor.','Eso ocurre al restar las lecturas en su escala original.',
      'En ambos casos el residuo es ln(observado/predicho)=ln 2. El ajuste logarítmico da importancia a los factores de error.'),
    razona('Un dato igual a cero','Un detector registra intensidades 2, 1 y 0 a tres distancias. ¿Basta añadir uno a todo y ajustar una ley de potencia a las mediciones originales?',
      'El logaritmo de cero queda fuera del dominio real. Al añadir uno se estaría modelizando y+1. Conviene averiguar si el cero es real, un redondeo o un valor por debajo del umbral del detector. Esa información cambia el modelo y la interpretación de la pendiente.')
  ],'La elección de los ejes determina el significado de la pendiente, del intercepto y de los residuos.'),
  unidad('escalas-relativas','Leer niveles en decibelios y reconstruir intensidades','Compara factores, suma fuentes independientes y detecta cuándo falta la referencia.',[
    pregunta('Predice la suma','Dos fuentes independientes producen por separado la misma intensidad en un detector. Al encender ambas, ¿por qué factor cambia la intensidad respecto de una sola?',
      '2','4','Se suman dos intensidades iguales. Para ondas coherentes habría que considerar la fase.','Dos aportes de intensidad I dan un total 2I.'),
    idea('Traducir una razón de intensidades',tex`El nivel de intensidad es $L=10\log_{10}(I/I_0)$ en decibelios (dB). $I$ es la intensidad medida e $I_0$ la intensidad de referencia positiva en las mismas unidades. Si $I=1000I_0$, entonces $L=30$ dB. Al invertir la fórmula se obtiene $I=I_0\,10^{L/10}$.`),
    calcula('Dos mediciones con la misma referencia','Una lectura pasa de 40 a 60 dB. ¿Por qué factor se multiplicó la intensidad?',100,'Resta los niveles: 20 dB. Divide entre 10 y eleva 10 al resultado. Dos decenas de decibelios representan un factor 100.'),
    idea('Sumar varias fuentes',tex`Dos fuentes independientes de 50 dB dan cada una $10^5 I_0$. Juntas dan $2\cdot10^5 I_0$. Su nivel es $10(\log_{10}2+5)\approx53{,}01$ dB. El valor cero de esta escala corresponde a $I=I_0$.`),
    calcula('Una medición inversa','Diez fuentes independientes e iguales producen juntas 74 dB. ¿Cuántos dB produciría una sola en el mismo punto?',64,'Diez intensidades iguales suman diez veces una. El nivel del conjunto supera en 10 log₁₀(10)=10 dB al de una fuente.'),
    razona('Compara dos aparatos','Un aparato marca 30 dB y otro marca 20 dB con referencias distintas. ¿Qué medición corresponde a la intensidad mayor?',
      'Hace falta la relación entre las referencias. Las intensidades son 1000 veces la primera referencia y 100 veces la segunda. Si la segunda referencia es veinte veces la primera, la segunda intensidad supera a la primera.')
  ],'Una diferencia de niveles con la misma referencia representa una razón de intensidades.'),
  unidad('calculo-log','Derivar, integrar y medir la sensibilidad relativa','Necesitas las reglas de la cadena y de la potencia. Aplica los logaritmos a pendientes, áreas y elasticidad.',[
    pregunta('Observa una duplicación',tex`La altura de una curva es $\ln x$. Si partes de $x=2$ o de $x=20$ y duplicas la entrada, ¿en cuál de los dos casos sube más la altura?`,
      'Sube lo mismo.','Sube más al partir de 20.','El incremento vertical es el logaritmo del cociente de las entradas.','En ambos casos se suma ln 2. Esa misma subida se reparte en un tramo horizontal más ancho al partir de 20.'),
    idea('Pendiente local',tex`Escribe $y=\ln x$ como $e^y=x$. Al derivar respecto de $x$ sale $e^y y'=1$. Como $e^y=x$, queda $y'=1/x$ para $x>0$. Si el argumento también cambia, la regla de la cadena da $(\ln u(x))'=u'(x)/u(x)$ donde $u(x)>0$.`),
    calcula('Una función dentro de otra',tex`La altura es $f(x)=\ln(1+x^2)$. ¿Cuál es su pendiente en $x=2$?`,0.8,'El argumento vale 5 y su derivada 2x vale 4. La pendiente es 4/5.'),
    idea('Integrar y comprobar el dominio',tex`Una primitiva de $1/x$ es $\ln|x|$ en cada intervalo que evita cero. Por ejemplo $\int_2^6 dx/x=\ln 6-\ln 2=\ln 3$. En el intervalo negativo, $\ln|x|=\ln(-x)$ tiene derivada $(-1)/(-x)=1/x$. Una integral que atraviesa cero exige estudiar los límites laterales por separado.`),
    pregunta('Un paso inválido',tex`Una persona calcula $\int_{-1}^1 dx/x$ restando dos valores de $\ln|x|$ y obtiene cero. ¿Converge esa integral impropia ordinaria?`,
      'No, los dos lados divergen por separado.','Sí, porque los extremos dan lo mismo.','La función presenta una singularidad dentro del intervalo.',
      'El lado negativo tiende a menos infinito y el positivo a más infinito. Una cancelación con cortes simétricos define otro concepto, el valor principal.'),
    idea('Una variable en la base y en el exponente',tex`Para $y=x^x$ con $x>0$, toma logaritmos: $\ln y=x\ln x$. Deriva ambos lados: $y'/y=\ln x+1$. Multiplica por $y$ para recuperar $y'=x^x(\ln x+1)$.`),
    calcula('Interpreta una variación porcentual',tex`Si $y=3x^4$ para $x>0$, ¿cuánto vale la elasticidad $E=(x/y)(dy/dx)$?`,4,'La derivada es 12x³. Al multiplicar por x/(3x⁴), queda 4. Cerca de cualquier punto, un cambio pequeño del 1 % en x produce aproximadamente un 4 % en y.'),
    razona('Exacto o aproximado','En el modelo anterior x sube un 10 %. ¿Es exactamente el 40 % el aumento de y?',
      'El factor exacto en y es 1,1⁴=1,4641. El aumento es 46,41 %. La elasticidad describe una aproximación local. El logaritmo registra exactamente el cambio como ln(y₂/y₁)=4 ln(x₂/x₁).')
  ],'El cociente entre la derivada de una cantidad positiva y esa cantidad mide su ritmo relativo.'),
  unidad('log-complejo','Por qué el logaritmo complejo tiene ramas','Necesitas números complejos, radianes y la forma polar. Sigue un punto alrededor del origen.',[
    pregunta('Una vuelta completa',tex`Un punto recorre el círculo unidad desde 1 y vuelve a 1. ¿Qué ángulos en radianes representan la posición final?`,
      'Tanto 0 como 2π.','Solamente 0.','Las coordenadas se repiten al dar una vuelta completa.','Añadir cualquier múltiplo entero de 2π conserva el punto.'),
    idea('Invertir la exponencial',tex`Para $z\ne0$, escribe $z=r e^{i\theta}$, donde $r=|z|>0$ es la distancia al origen, $i^2=-1$ y $\theta$ un ángulo de $z$. Buscamos todos los $w=u+iv$ tales que $e^w=z$. El módulo de $e^w$ es $e^u$, así que $u=\ln r$. Sus ángulos posibles dan $v=\theta+2\pi k$ con $k$ entero.`),
    calcula('Recupera el ángulo','Para z=−i, elige el argumento entre −π y π. ¿Cuál es su coeficiente al expresarlo como múltiplo de π?',-0.5,'Desde el eje real positivo, gira un cuarto de vuelta en sentido horario. El argumento es −π/2 y el módulo es 1.'),
    idea('Elegir una rama',tex`Una rama escoge un único valor de forma continua en un dominio. La rama principal holomorfa habitual excluye el eje real negativo y el cero; allí toma $-\pi<\operatorname{Arg}z<\pi$ y $\operatorname{Log}z=\ln|z|+i\operatorname{Arg}z$. Al acercarse a un punto del eje excluido por arriba o por abajo, los ángulos llegan a $\pi$ y a $-\pi$. Esa diferencia explica el corte.`),
    pregunta('Pon a prueba la regla del producto',tex`Toma $z=w=e^{3\pi i/4}$. En la rama principal, ¿qué argumento tiene $zw$?`,
      '−π/2','3π/2','El ángulo 3π/2 queda fuera del intervalo elegido.','Al sumar los ángulos sale 3π/2. Al restar una vuelta completa se obtiene −π/2. Por eso Log z + Log w difiere de Log(zw) en 2πi.'),
    calcula('Cuántas vueltas','Un punto de módulo constante parte de 1 y da tres vueltas completas en sentido antihorario. Si sigues continuamente su ángulo, ¿cuánto aumenta la parte imaginaria del logaritmo en unidades de π?',6,'Cada vuelta aumenta el ángulo seguido en 2π. Tras tres vueltas el aumento es 6π. El punto geométrico ha regresado al inicio.'),
    razona('Una elección imposible','¿Podrías asignar continuamente un único logaritmo en todo el plano complejo excepto en cero? Argumenta siguiendo el círculo unidad.',
      'Partiendo de un valor elegido en 1, una vuelta continua obliga a añadir 2πi. Al regresar al mismo punto, una función de valor único tendría que dar exactamente el valor inicial. Los dos requisitos son incompatibles. Al cortar el dominio puedes impedir ese recorrido cerrado alrededor del origen.')
  ],'Para invertir la exponencial compleja hay que precisar el dominio y cómo se elige el ángulo.')
];

function laboratorio(title,prompt,widget,explain) {
  return {type:'interactive',title,prompt,widget:{kind:'graph',...widget},explain};
}

const practicasVisuales = {
  'modelos-inversos': laboratorio('Ajusta el ritmo a las observaciones',
    'Los puntos azules representan un cultivo que tenía 3 unidades al inicio y 12 dos horas después. Ajusta el factor de crecimiento por hora hasta que la curva pase por ambas mediciones.',{
      xmin:0,xmax:2.5,ymin:0,ymax:18,gridX:.5,gridY:3,axes:{xlabel:'horas',ylabel:'cantidad'},
      params:{factor:{min:1,max:3,step:.25,value:1.25,label:'Factor por hora',color:'teal'}},
      points:[{x:()=>0,y:()=>3,color:'blue'},{x:()=>2,y:()=>12,color:'blue'}],
      curves:[{f:(x,p)=>3*p.factor**x,color:'teal'}],
      readout:p=>'Predicción a las dos horas: '+(3*p.factor**2).toLocaleString('es-ES')+' unidades.',
      goal:p=>p.factor===2,solution:{factor:2},hint:'En dos horas el factor total es 4. El mismo factor horario se aplica dos veces.'
    },'La curva que pasa por los puntos tiene factor horario 2. La tasa continua equivalente vale ln 2 por hora.'),
  'ajuste-logaritmico': laboratorio('Mide la pendiente de una ley de potencia',
    'La señal vale 3 cuando x=1 y 24 cuando x=2. En esta gráfica ambos ejes usan logaritmos de base 2. Mueve la pendiente para pasar por las dos observaciones.',{
      xmin:-.25,xmax:1.5,ymin:0,ymax:6,grid:.5,axes:{xlabel:'log₂ x',ylabel:'log₂ y'},
      params:{pendiente:{min:0,max:4,step:.25,value:1,label:'Pendiente',color:'teal'}},
      points:[{x:()=>0,y:()=>Math.log2(3),color:'blue'},{x:()=>1,y:()=>Math.log2(24),color:'blue'}],
      curves:[{f:(u,p)=>Math.log2(3)+u*p.pendiente,color:'teal'}],
      readout:p=>'Al duplicar x, el factor estimado en la señal es '+(2**p.pendiente).toLocaleString('es-ES',{maximumFractionDigits:2})+'.',
      goal:p=>p.pendiente===3,solution:{pendiente:3},hint:'La segunda señal es ocho veces la primera. Busca la potencia de 2 que vale 8.'
    },'La recta sube tres unidades cuando avanza una. En los ejes originales la ley es y=3x³.'),
  'escalas-relativas': laboratorio('Lee una escala de intensidad',
    'El eje horizontal muestra cuántas veces supera una intensidad a la referencia. Mueve el punto por la curva hasta conseguir un nivel de 10 dB.',{
      xmin:0,xmax:20,ymin:-1,ymax:15,gridX:2,gridY:2,axes:{xlabel:'I/I₀',ylabel:'nivel en dB'},
      params:{ratio:{min:1,max:20,step:1,value:2,label:'Razón de intensidades',color:'teal'}},
      curves:[{f:x=>x>0?10*Math.log10(x):NaN,from:()=>1,color:'blue'}],
      points:[{x:p=>p.ratio,y:p=>10*Math.log10(p.ratio),color:'teal'}],
      readout:p=>'Nivel: '+(10*Math.log10(p.ratio)).toLocaleString('es-ES',{maximumFractionDigits:2})+' dB.',
      goal:p=>p.ratio===10,solution:{ratio:10},hint:'Diez decibelios son diez veces un logaritmo igual a uno.'
    },'Una intensidad diez veces mayor que la referencia tiene nivel 10 dB. Al duplicar esa intensidad hasta veinte veces la referencia, el nivel solo llega a unos 13 dB.'),
  'calculo-log': laboratorio('Mueve la tangente',
    'La curva azul es ln x. Desplaza el punto de contacto hasta que la recta tangente suba media unidad por cada unidad horizontal.',{
      xmin:0,xmax:6,ymin:-2,ymax:3,grid:1,axes:{xlabel:'x',ylabel:'y'},
      params:{x0:{min:.5,max:5,step:.25,value:1,label:'Punto de contacto',color:'teal'}},
      curves:[{f:x=>x>0?Math.log(x):NaN,from:()=>.1,color:'blue'},{f:(x,p)=>Math.log(p.x0)+(x-p.x0)/p.x0,color:'teal'}],
      points:[{x:p=>p.x0,y:p=>Math.log(p.x0),color:'teal'}],
      readout:p=>'Pendiente: '+(1/p.x0).toLocaleString('es-ES',{maximumFractionDigits:3}),
      goal:p=>p.x0===2,solution:{x0:2},hint:'La pendiente es el inverso de la abscisa del contacto.'
    },'La derivada de ln x en x=2 vale 1/2. Al mover el contacto hacia la derecha, la curva sigue creciendo con una pendiente menor.'),
  'log-complejo': laboratorio('Cruza el corte del argumento',
    'El punto azul gira en sentido antihorario. Lleva el ángulo recorrido hasta 3π/2 y compara su valor con el argumento principal del mismo punto.',{
      equal:true,xmin:-1.5,xmax:1.5,ymin:-1.5,ymax:1.5,grid:.5,axes:{xlabel:'Re',ylabel:'Im'},
      params:{giro:{min:0,max:2,step:.125,value:.25,label:'Ángulo recorrido en múltiplos de π',color:'teal'}},
      curves:[{param:{t0:0,t1:2*Math.PI,x:t=>Math.cos(t),y:t=>Math.sin(t)},color:'blue'}],
      points:[{x:p=>Math.cos(Math.PI*p.giro),y:p=>Math.sin(Math.PI*p.giro),color:'teal'}],
      readout:p=>p.giro===1?'En el eje real negativo. Este corte está excluido de la rama.':'Argumento principal: '+(p.giro>1?p.giro-2:p.giro).toLocaleString('es-ES')+'π.',
      goal:p=>p.giro===1.5,solution:{giro:1.5},hint:'Tres medios de π equivalen a tres cuartos de vuelta.'
    },'Al terminar el giro de 3π/2 el punto está en −i. El ángulo principal es −π/2. La diferencia es una vuelta completa.')
};

for (const lesson of logAplicaciones) {
  lesson.steps.splice(3,0,practicasVisuales[lesson.id]);
}
