const tau=2*Math.PI;
const color=t=>['blue','teal','coral'][Math.floor(((t-Math.PI/2+tau)%tau)/(tau/3))];
function tramo(t0,t1) {
  const puntos=[];
  const n=Math.max(8,Math.ceil(90*(t1-t0)));
  for(let i=0;i<=n;i++) {
    const t=t0+(t1-t0)*i/n,radio=53+22*Math.cos(3*t);
    puntos.push((i?'L':'M')+(150+radio*Math.cos(2*t)).toFixed(2)+' '+(92-radio*Math.sin(2*t)).toFixed(2));
  }
  return puntos.join(' ');
}
function trebol(coloreado) {
  return {kind:'figure',w:300,h:185,label:coloreado?'Trébol con sus tres arcos en colores distintos. En cada cruce se distinguen los tres colores.':'Una cuerda cerrada con tres cruces. La interrupción en cada cruce señala la hebra inferior.',draw:({s})=>{
    const caminos=[];
    const pintar=(d,c,w)=>caminos.push(s('path',{d,fill:'none',stroke:'var(--'+c+')','stroke-width':w,'stroke-linecap':'round'}));
    for(let i=0;i<3;i++) {
      const t=Math.PI/2+i*tau/3;
      pintar(tramo(t,t+tau/3),coloreado?color(t+0.1):'blue',6);
    }
    for(let i=0;i<3;i++) {
      const t=Math.PI/6+i*tau/3;
      pintar(tramo(t-0.09,t+0.09),'card',13);
      pintar(tramo(t-0.12,t+0.12),coloreado?color(t):'blue',6);
    }
    return caminos;
  }};
}
const concepto=(title,body)=>({type:'explain',title,body});
const decidir=(title,prompt,right,wrong,why,explain,widget)=>({type:'mcq',title,prompt,choices:[{t:right,ok:true},{t:wrong,why}],explain,widget});
const calcular=(title,prompt,answer,err,why,explain)=>({type:'numeric',title,prompt,answer,tol:0,wrong:[{v:err,why}],explain});
const examen=(leccion,pregunta,solucion,respuesta)=>({leccion,pregunta,solucion,variante:respuesta===undefined?'Justificación':'Cálculo',...(respuesta===undefined?{}:{respuesta,tol:0})});
export default {
  id:'teoria-nudos',standalone:true,stage:'Especializaciones',subject:'math',level:'Avanzado',cover:'topology',
  title:'Teoría de nudos y enlaces',tagline:'Lee una cuerda cerrada, transforma su diagrama y demuestra cuándo dos nudos son distintos.',
  description:'Imagina dos aros de cuerda que puedes mover en el aire. ¿Podrías convencer a otra persona de que son imposibles de separar? Empieza siguiendo una hebra con el dedo. Al final podrás construir argumentos con colores y números de enlace.',
  chapters:[{title:'Leer y transformar un nudo',lessons:[
    {id:'seguir',title:'Seguir una cuerda en un dibujo',icon:'layers',summary:'Distinguir componentes, arcos y cruces.',steps:[
      decidir('Sigue la hebra','Elige un punto del trébol y recorre la cuerda con el dedo. En cada cruce sigue la misma hebra. ¿Cuántas cuerdas completas recorres?','Una','Tres','Las tres zonas redondeadas son partes de la misma cuerda. En el cruce continúa por la dirección con la que llegabas.','Al recorrer las tres zonas vuelves al punto inicial sin saltar de hebra.',trebol(false)),
      concepto('Qué representa el hueco','Un **nudo** es una sola curva cerrada en el espacio, sin extremos ni puntos en que se atraviese a sí misma. Un **diagrama** es una vista plana. El espacio en blanco corta el trazo de la hebra que pasa por debajo. En el espacio real sigue entera.'),
      decidir('Un dato que falta','En una fotografía, dos trazos se cruzan y ambos continúan sin hueco. ¿Puedes reconstruir cuál está delante?','Hace falta una indicación de altura','El trazo más inclinado siempre está delante','La pendiente cambia al girar el papel. No codifica la altura.','Podemos levantar cualquiera de las hebras sobre la otra y obtener la misma sombra.'),
      concepto('Nombrar las piezas','Cada cuerda cerrada es una **componente**. Varias forman un **enlace**. Un **arco** de un diagrama va de un paso inferior al siguiente. Mientras la hebra pasa por encima puede continuar el mismo arco.'),
      calcular('Dividir la cuerda','Una sola hebra cerrada tiene cinco pasos inferiores distintos. ¿Cuántos arcos separan?',5,6,'En una cuerda abierta aparecería un tramo adicional al final. Aquí el último tramo vuelve al primer corte.','Marca los cinco pasos inferiores. De cada marca parte un tramo hasta la marca siguiente.')
    ],recap:['Seguir una componente exige mantener la continuidad de la hebra también cuando el dibujo la oculta.']},
    {id:'mover',title:'Tres movimientos de Reidemeister',icon:'layers',summary:'Qué cambios en el papel pueden hacerse sin cortar la cuerda.',steps:[
      decidir('Un aro visto de lado','Una persona hace un pequeño rizo en un tramo libre de un aro de cuerda. En la sombra aparece un cruce más. ¿Sigue siendo el mismo nudo?','Sí, se puede retirar ese rizo','No, cada cruce nuevo crea un nudo','Deshacer el gesto devuelve la hebra a su posición inicial sin cortarla.','El movimiento de **tipo I** introduce o retira un rizo aislado.'),
      concepto('Dos cruces a la vez','En el **tipo II** una hebra se desliza sobre otra y en el papel aparece una pareja de cruces. Para retirarla debe haber una pequeña región libre entre ambos, y la misma hebra ha de pasar por encima en ambos cruces.'),
      decidir('Una pareja engañosa','Dos hebras bordean una pequeña región vacía. La hebra A pasa por encima en el primer cruce y por debajo en el segundo. ¿Puedes cancelar estos dos cruces directamente?','No se cumple la condición del tipo II','Sí, porque hay exactamente dos cruces','Contarlos no comprueba qué hebra queda arriba.','Al empujar A hacia un lado chocaría con B si intentase mantenerse arriba en un cruce y abajo en el otro.'),
      concepto('Pasar un tercer tramo','En el **tipo III** una hebra pasa por encima de un cruce entre otras dos, o por debajo de ambas. Cambia el orden en que se ven los cruces y se conservan sus tres alturas relativas. El número de cruces queda igual. El teorema de Reidemeister garantiza que los diagramas del mismo nudo ordinario se conectan por estos tres movimientos y deformaciones en el papel.'),
      calcular('Auditar una transformación','Una secuencia parte de 8 cruces. Retira un rizo, introduce una pareja de tipo II y hace tres movimientos de tipo III. ¿Cuántos cruces aparecen al final?',9,12,'Cada movimiento de tipo III cambia la disposición de tres cruces pero no su cantidad.','La cuenta final es 8−1+2=9.')
    ],recap:['Los tipos I, II y III cambian localmente el diagrama y conservan el tipo de nudo.']}
  ]},{title:'Construir pruebas con invariantes',lessons:[
    {id:'colores',title:'Demostrar que un trébol está anudado',icon:'layers',summary:'Seguir una regla local de colores y extraer una conclusión global.',steps:[
      decidir('Tres colores en un cruce','El dibujo asigna un color a cada arco. Sigue los dos lados de la hebra inferior y mira la hebra superior. ¿Qué ocurre en cada cruce del trébol?','Aparecen tres colores distintos','Los dos lados inferiores siempre tienen el mismo color','La hebra se puede dividir en dos arcos al pasar por debajo. Sigue sus dos lados por separado.','Cada una de las tres regiones de cruce reúne los tres colores.',trebol(true)),
      concepto('La regla de Fox','Dispón de tres colores. En cada cruce permite tres colores iguales o tres distintos. Una coloración es **no constante** si en el conjunto del diagrama aparecen al menos dos colores. En el aro simple sin cruces hay un único arco, de modo que todas sus coloraciones son constantes.'),
      calcular('Completar un color','Los colores son 0, 1 y 2. En un cruce, el arco superior tiene color 2 y un lado inferior tiene color 0. ¿Qué color debe llevar el otro lado inferior?',1,2,'Habría dos segmentos de color 2 y uno de color 0. Esa mezcla incumple la regla.','Ya hay dos colores distintos. El tercero debe ser el único que falta.'),
      concepto('Comprobar una regla con números','Llama $a,b$ a los colores inferiores y $c$ al superior. La regla equivale a que $a+b$ y $2c$ tengan igual resto al dividir por 3. Así, conocido un color de entrada $a$, el de salida es el resto de $2c-a$. Si pasas bajo el mismo color dos veces, vuelves a $a$. Eso explica por qué la pareja de tipo II conserva las coloraciones.'),
      concepto('Convertir el color en una prueba','En un rizo de tipo I el color del nuevo tramo queda fijado al del antiguo. En un tipo III, escribe $R_c(a)=2c-a$ con los restos módulo 3. En los dos recorridos se obtiene el mismo color porque $R_d(R_c(a))=R_{R_d(c)}(R_d(a))=a-2c+2d$. Así las coloraciones se corresponden en ambos sentidos durante los tres movimientos. La existencia de una no constante es un **invariante**, una propiedad que conserva cualquier diagrama del mismo nudo.'),
      decidir('Hasta dónde llega una prueba','El trébol admite una coloración no constante y el aro simple no. ¿Qué queda demostrado?','Son nudos distintos','Todo nudo que admite tres colores es un trébol','Compartir una propiedad con el trébol no identifica por completo un nudo.','Si fueran el mismo nudo, los movimientos conservarían la existencia de esa coloración.')
    ],recap:['Valores diferentes de un invariante prueban que hay tipos distintos. Coincidir en uno deja la clasificación abierta.']},
    {id:'enlaces',title:'Cuánto se enlazan dos componentes',icon:'layers',summary:'Orientar dos cuerdas y leer el número de enlace.',steps:[
      decidir('Escoger los cruces relevantes','Hay un aro azul y otro verde. El azul tiene además un rizo en una zona alejada del verde. ¿Debe contar ese rizo para medir cómo se enlazan los dos?','Solo interesan los cruces entre colores','Debe contar todo cruce del dibujo','El rizo se puede retirar sin tocar el aro verde.','Un cruce entre hebras de la misma componente se descarta para este cálculo.'),
      concepto('Asignar un signo','Elige un sentido de recorrido en cada componente y dibuja flechas en un papel que miras de frente. Adopta esta convención. Gira la flecha de la hebra superior hasta la de la inferior por el camino más corto. Escribe +1 para un giro antihorario y −1 para uno horario. Mantén la convención durante toda la cuenta.'),
      calcular('Una cadena de dos aros','En un dibujo orientado hay dos cruces entre componentes, ambos de signo +1. El **número de enlace** es la mitad de la suma de esos signos. ¿Cuánto da?',1,2,'Has sumado las contribuciones. Falta tomar la mitad.','Suma 1+1 y divide por dos. Dos aros separados pueden dibujarse sin cruces entre ellos, con valor cero.'),
      concepto('Por qué se conserva','El tipo I solo involucra una componente. Si un tipo II involucra ambas, crea un signo positivo y otro negativo. El tipo III conserva cada signo. Por eso el número de enlace se mantiene en un enlace orientado. Cambiar el sentido de una sola componente invierte todos los signos entre componentes.'),
      decidir('Interpretar el cero','Dos cuerdas cerradas tienen número de enlace cero. ¿Esta cuenta por sí sola demuestra que se pueden separar?','Se necesita más información','El cero siempre demuestra que están separadas','Una suma cero también puede proceder de contribuciones que se cancelan. El enlace de Whitehead es un ejemplo inseparable con valor cero.','Un valor distinto de cero sí impide separar los aros. El cero deja abierta esa posibilidad.'),
      concepto('Cambiar qué hebra queda arriba','En un modelo de dos aros orientados se puede abrir un cierre, pasar una hebra a través de la otra y cerrarla. Si se hace en un cruce entre componentes, la flecha que antes era superior pasa a ser inferior. El giro cambia de sentido y el signo de ese cruce se invierte. Es una intervención física distinta de deformar los aros cerrados.'),
      calcular('Seguir una intervención','Antes de abrir el cierre hay cuatro cruces entre los aros, todos positivos. Se intercambian las alturas en uno solo. ¿Qué número de enlace queda?',1,3,'Quedan tres cruces positivos, pero el cuarto aporta −1 y todavía falta tomar la mitad.','La nueva lista de signos es +1,+1,+1,−1. La suma vale 2 y su mitad vale 1.'),
      concepto('Decidir qué se ha probado','El valor inicial era 2 y el final es 1. El cambio en un cruce entre componentes modifica el número de enlace en una unidad. Mientras el valor siga siendo distinto de cero, los dos aros aún no se pueden separar por deformación.')
    ],recap:['Solo se suman los signos de cruces entre las dos componentes orientadas.']}
  ]}],
  examen:[
    examen('enlaces','Dos componentes orientadas tienen número de enlace −4. Se permite intercambiar qué hebra pasa por encima en un cruce cada vez, además de deformar las cuerdas. ¿Qué cota inferior para la cantidad de intercambios exige el número de enlace para llegar a dos aros separados?', 'Los aros separados dan 0. Cada intercambio entre componentes cambia el valor en una unidad y cada autocruce lo deja igual. Para subir de −4 a 0 hacen falta al menos cuatro intercambios. Alcanzar cero por sí solo no garantiza que ya estén separados.',4),
    examen('seguir','Un registro enumera ocho visitas a cruces durante una vuelta completa por un nudo. En cada cruce se ha pasado una vez por arriba y otra por abajo. ¿Cuántos cruces hay?', 'En cada cruce hay dos visitas. Ocho visitas corresponden a cuatro cruces.',4),
    examen('seguir','En una sombra con tres lóbulos, un compañero asegura que hay tres cuerdas. ¿Qué información buscarías para comprobarlo?', 'Busca la continuidad de cada hebra en los cruces. Recorre una componente completa, márcala y empieza otras solo si quedan tramos sin marcar. Los lóbulos no cuentan las componentes.'),
    examen('mover','Un diagrama de 7 cruces se transforma en uno de 4. Solo se han retirado rizos y parejas de tipo II, con exactamente dos movimientos. ¿Cuántas parejas se retiraron?', 'Se retiraron tres cruces en total. Los tamaños de los dos movimientos han de ser 1 y 2. Se retiró una pareja.',1),
    examen('mover','Dos fotos muestran seis cruces cada una. ¿Basta esa coincidencia para afirmar que representan el mismo nudo?', 'No. La cuenta de una proyección puede cambiar al deformar un mismo nudo. Para demostrar equivalencia sirve una secuencia válida de movimientos que conecte los diagramas.'),
    examen('colores','En un cruce se ven los colores 2 y 0 en los lados inferiores. ¿Qué color lleva la hebra superior?', 'Al ser distintos, deben aparecer los tres colores. La hebra superior lleva 1.',1),
    examen('colores','Un diagrama tiene únicamente tres coloraciones válidas con tres colores etiquetados. Otro tiene nueve. ¿Pueden representar el mismo nudo?', 'No. Las coloraciones se prolongan de manera reversible con cada movimiento de Reidemeister. Los dos recuentos tendrían que coincidir.'),
    examen('enlaces','Dos componentes orientadas tienen cinco cruces positivos y un cruce negativo entre ellas. Una componente también se cruza dos veces consigo misma. ¿Cuál es el número de enlace?', 'Se descartan los autocruces. La mitad de 5−1 da 2.',2),
    examen('enlaces','Un dibujo de dos aros orientados da −3. Se invierte el recorrido de ambos. ¿Cuál es la nueva lectura?', 'Invertir una sola componente cambiaría todos los signos. Invertir ambas los cambia dos veces y devuelve −3.',-3)
  ]
};
