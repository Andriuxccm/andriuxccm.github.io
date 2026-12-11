const r=String.raw;
const note=(title,body,widget)=>({type:'explain',title,body,widget});
const question=(title,prompt,right,wrong,why,explain)=>({type:'mcq',title,prompt,choices:[{t:right,ok:true},{t:wrong,why}],explain});
const number=(title,prompt,answer,explain,unit='')=>({type:'numeric',title,prompt,answer,explain,unit,tol:.0001});
const lesson=(id,title,summary,steps,recap)=>({id,title,summary,steps,recap:[recap],icon:'layers'});
const exam=(leccion,pregunta,solucion,respuesta,unidad='')=>({leccion,pregunta,solucion,respuesta,unidad,tol:.0001,variante:respuesta===undefined?'Justificación':'Cálculo'});

const modes={
  kind:'graph',xmin:0,xmax:1,ymin:-2.1,ymax:2.1,grid:.25,gridY:1,
  axes:{xlabel:'posición / longitud',ylabel:'altura'},
  params:{a:{min:-1,max:1,step:.25,value:0,label:'Amplitud del segundo modo',color:'violet'}},
  curves:[{f:x=>Math.sin(Math.PI*x),color:'teal',dash:'6 5'},
    {f:(x,p)=>Math.sin(Math.PI*x)+p.a*Math.sin(2*Math.PI*x),color:'violet'}],
  readout:p=>'El segundo modo pesa '+p.a.toFixed(2)+'. Observa la altura en la mitad y en los cuartos.'
};
const energies={
  kind:'graph',xmin:0,xmax:8,ymin:0,ymax:10,grid:2,
  axes:{xlabel:'momento × c (eV)',ylabel:'energía (eV)'},
  params:{m:{min:0,max:6,step:1,value:3,label:'Energía en reposo (eV)',color:'blue'}},
  curves:[{f:(x,p)=>Math.hypot(x,p.m),color:'blue'},{f:x=>x,color:'teal',dash:'5 5'}],
  readout:p=>'En reposo la energía es '+p.m+' eV. La diagonal corresponde a masa cero.'
};
export default {
  id:'campos-cuanticos',standalone:true,stage:'Física avanzada',subject:'physics',level:'Avanzado',cover:'quantum',
  title:'Teoría cuántica de campos',tagline:'Modos, cuantos, creación de partículas e interferencia de amplitudes.',
  description:'¿Cómo puede una colisión terminar con más partículas de las que entraron? Empieza dibujando dos ondas y termina comprobando qué resultados de una colisión permiten las leyes físicas.',
  chapters:[
    {title:'Del dibujo a una partícula',lessons:[
      lesson('modos','Un valor en cada lugar','Explora qué información se pierde si solo observas el centro.',[
        note('Haz una fotografía de una cuerda','Imagina una cuerda fija en ambos extremos. En una fotografía, cada punto tiene una altura. Un campo escalar clásico asigna un número a cada lugar y momento, igual que la altura en este ejemplo. La curva verde muestra una sola joroba. Antes de mover el control, adivina si cambiará el centro de la curva violeta.',modes),
        question('Buscar una diferencia','Dos fotografías de una cuerda coinciden en ambos extremos y en el centro. ¿Podrían diferir en otras posiciones?','Sí, por ejemplo a un cuarto de su longitud.','No, esos tres puntos fijan toda la fotografía.','Un modo con dos lóbulos tiene altura cero en los tres puntos.','Puedes sumar ese modo: deja intactas esas lecturas y cambia las alturas intermedias.'),
        note('Contar medias ondas',r`Un **modo** es un patrón que puede oscilar con su propia frecuencia. Para una cuerda ideal de longitud $L$ fija en los extremos, caben $n$ medias ondas: $L=n\lambda/2$. La letra $\lambda$ es la distancia de una cresta a la siguiente. En el tercer modo de una cuerda de 6 m, cada media onda ocupa 2 m y la longitud de onda es 4 m. La cuerda sirve para visualizar la descomposición en modos de un campo libre.`),
        number('Reconstruir el patrón','Una cuerda ideal de 3 m fija en los extremos vibra con longitud de onda 1,5 m. ¿Cuántas medias ondas caben?',4,'La media onda ocupa 0,75 m. En 3 m caben cuatro.')
      ],'Un patrón completo puede descomponerse en modos. Medir un solo punto no suele determinar sus amplitudes.'),
      lesson('cuantos','Una escalera de ocupación','Cuenta energía de excitación en uno y en varios modos.',[
        question('Saltos observados','Un modo de un resonador en una cavidad ideal intercambia energía en paquetes de 2 eV. Parte sin excitaciones y absorbe tres paquetes. ¿Cuánta energía ha ganado?','6 eV','8 eV','Cuenta los saltos efectuados desde el estado inicial.','El incremento es tres veces 2 eV. Cada paquete añade una excitación al modo.'),
        note('Qué se cuantiza',r`Para un modo bosónico libre de frecuencia $f$, cada cuanto añade $hf$. La constante de Planck $h$ convierte frecuencia en energía. La ocupación $n$ cuenta cuantos: 0, 1, 2… Un fotón es un cuanto del campo electromagnético. Para el oscilador ideal, $E_n=(n+1/2)hf$. Al restar la energía del vacío $E_0$, queda $n hf$. Un eV es una unidad de energía.`),
        note('Lee un estado con dos entradas','Para dos modos con energías por cuanto de 2 y 5 eV, el par (3,1) indica tres cuantos del primero y uno del segundo. Respecto al vacío, la energía es 3·2+1·5=11 eV. El número total de cuantos es 4.'),
        number('Recupera una ocupación','Un sistema contiene 17 eV por encima del vacío. Hay un cuanto en un modo de 5 eV y el resto de la energía está en un modo de 3 eV por cuanto. ¿Cuántos cuantos ocupa este último?',4,'Quedan 17−5=12 eV. Dividir por 3 eV por cuanto da 4.'),
        question('Energía repetida','Dos modos cuestan 2 y 4 eV por cuanto. ¿La energía de excitación 4 eV identifica un único estado de ocupación?','No. Son posibles (2,0) y (0,1).','Sí. Solo cabe un cuanto de 4 eV.','Dos cuantos de 2 eV también suman 4 eV.','Distintos repartos de ocupación pueden compartir energía.')
      ],'Cuenta los cuantos modo a modo y especifica si la energía se mide respecto al vacío.'),
      lesson('dispersion','Qué energía lleva un cuanto libre','Reconoce qué dato conserva información sobre la masa.',[
        note('Dos excitaciones con el mismo momento','En la gráfica, compara la energía de las dos curvas cuando el momento es cero. Después aumenta la energía en reposo. ¿Dónde se separan más las curvas?',energies),
        note('Leer la relación relativista',r`Para una partícula libre, $E^2=(pc)^2+(mc^2)^2$. Aquí $E$ es energía total, $p$ es el módulo del momento lineal, $m$ la masa y $c$ la velocidad de la luz. Tanto $pc$ como $mc^2$ tienen unidades de energía. Si valen 4 y 3 eV, suma sus cuadrados, 16+9=25, y toma la raíz positiva: 5 eV. En reposo queda $E=mc^2$.`),
        number('Identificar una masa','Un cuanto libre tiene energía total 13 eV y pc=12 eV. ¿Cuál es su energía en reposo?',5,'La diferencia de cuadrados es 169−144=25 eV². Su raíz da 5 eV.','eV'),
        question('Comprobar una lectura','Un informe de una partícula libre afirma que E=4 eV y pc=5 eV. ¿Es compatible con una masa real no negativa?','Es incompatible.','Sí, si la masa es muy pequeña.','Con masa cero ya se necesita E=5 eV.','El cuadrado de la energía en reposo saldría 16−25, que es negativo.')
      ],'La masa se reconstruye usando la energía total y el módulo del momento de la misma partícula.')
    ]},
    {title:'Cuando los campos interactúan',lessons:[
      lesson('umbrales','Crear partículas conservando energía y momento','Decide si una reacción supera su umbral y si respeta la carga.',[
        question('Cuenta la carga','Dos fotones, ambos de carga cero, producen un electrón de carga −1 y un positrón de carga +1, en unidades de carga elemental. ¿Qué pasa con la carga total?','Sigue siendo cero.','Ahora vale 2 porque hay dos partículas cargadas.','Suma las cargas con signo.','La carga se conserva aunque cambien los tipos de partículas. El positrón es la antipartícula del electrón.'),
        note('El marco del centro de momento','En este marco el momento total es cero. Una colisión debe aportar, como mínimo, la suma de las energías en reposo de sus productos. El exceso puede convertirse en energía cinética. Dos fotones de igual energía y sentidos opuestos tienen momento total cero. Un solo fotón libre tiene momento distinto de cero, de modo que no puedes tratarlo como dos fotones opuestos.'),
        number('Un par en movimiento','En el centro de momento hay 14 MeV de energía inicial. Los dos únicos productos tienen energías en reposo de 4 y 6 MeV. ¿Cuánta energía cinética total queda?',4,'Resta la suma de las energías en reposo a la energía disponible: 14−4−6=4 MeV.','MeV'),
        note('Choques de frente con energías distintas',r`Para dos fotones de energías $E_1,E_2$ que chocan de frente, la energía disponible en el centro de momento es $W=2\sqrt{E_1E_2}$. Se obtiene porque la energía total en el laboratorio es $E_1+E_2$ y el momento neto multiplicado por $c$ tiene módulo $|E_1-E_2|$. Resta los cuadrados y queda $4E_1E_2$. La energía disponible puede ser menor que la suma registrada en el laboratorio.`),
        number('Comprueba dos haces','Dos fotones de 1 y 9 MeV chocan de frente. ¿Qué energía tienen disponible en su centro de momento?',6,'La raíz de 1·9 es 3. Multiplica por dos para obtener 6 MeV.','MeV'),
        note('Reconstruir una partícula fugaz','Una partícula desaparece y solo quedan dos fotones que viajan en sentidos opuestos. El detector mide 4 y 1 MeV. Para reconstruir la energía en reposo de la partícula original, conserva tanto la energía como el momento de todo el sistema.'),
        number('Leer el impulso del par','En ese suceso, toma como positiva la dirección del fotón de 4 MeV. ¿Cuánto vale el momento total multiplicado por c?',3,'Cada fotón tiene pc de magnitud igual a su energía. Sus contribuciones tienen sentidos opuestos, así que quedan 4−1=3 MeV.','MeV'),
        number('Volver al sistema en reposo','La energía total registrada es 5 MeV y el momento total por c es 3 MeV. ¿Qué energía en reposo tenía la partícula?',4,'La relación de dispersión da la raíz de 5²−3², que vale 4 MeV. La diferencia entre 5 y 4 MeV era energía cinética de la partícula original.','MeV')
      ],'Las leyes de conservación pueden excluir una reacción. Para asignarle una probabilidad también necesitas la interacción.'),
      lesson('amplitudes','Dos alternativas para un mismo resultado','Predice interferencia y explica qué cambia si queda un registro.',[
        question('Una predicción que se anula','Dos contribuciones reales a la amplitud del mismo resultado indistinguible valen +0,3 y −0,3. ¿Qué esperas si se combinan de forma coherente?','El resultado tiene probabilidad cero.','El signo negativo no cambia nada y las probabilidades se suman.','El signo interviene antes de calcular la probabilidad.','Las amplitudes opuestas se cancelan.'),
        note('Cómo leer los diagramas',r`Un diagrama de Feynman organiza contribuciones a un cálculo. En un modelo con alternativas coherentes para el mismo resultado final, $P=|A_1+A_2|^2$ si las amplitudes están normalizadas para ese resultado. $A_1,A_2$ pueden ser complejas. Para amplitudes reales, suma con sus signos y eleva al cuadrado. Cada línea interna forma parte de la expresión matemática; el detector solo registra resultados de entrada y salida.`),
        number('Un detector ideal','En un modelo normalizado hay dos contribuciones reales +0,5 y −0,2 a la amplitud del mismo resultado indistinguible. ¿Cuál es su probabilidad?',.09,'La amplitud neta es 0,3. Su cuadrado es 0,09.'),
        note('Qué cambia al dejar una marca','Si el entorno almacena dos registros perfectamente distinguibles que identifican las alternativas, los estados finales completos son distintos. Cuando solo contamos el detector, sumamos las probabilidades de esos resultados excluyentes. Con las magnitudes anteriores resulta 0,25+0,04=0,29. En ausencia de tal marca había interferencia.'),
        number('Repite con registro','Las amplitudes normalizadas de dos resultados con marcas distinguibles son 0,4 y −0,3. Ambos encienden el mismo detector. ¿Con qué probabilidad se enciende?',.25,'Las marcas distinguen resultados completos distintos. Suma 0,16 y 0,09.')
      ],'La posibilidad física de distinguir los resultados completos determina si las alternativas interfieren.')
    ]}
  ],
  examen:[
    exam('umbrales','Dos partículas idénticas se desintegran por separado en dos fotones. En el primer suceso ambos fotones tienen 6 MeV y sentidos opuestos. En el segundo también viajan en sentidos opuestos y uno tiene 4 MeV. ¿Cuántos MeV tiene el otro?', 'El primer par tiene momento total cero, así que la energía en reposo es 12 MeV. En el segundo suceso la misma energía en reposo cumple 12²=4·4·E. Resulta E=9 MeV.',9,'MeV'),
    exam('modos','Una cuerda fija de 5 m presenta cinco medias ondas de un solo modo. ¿Cuál es su longitud de onda?', 'Cada media onda ocupa 1 m. La distancia entre dos crestas consecutivas es 2 m.',2,'m'),
    exam('cuantos','Una cavidad contiene exactamente cinco cuantos repartidos en dos modos de 2 y 5 eV por cuanto. La excitación total es 19 eV. ¿Cuántos cuantos hay en el modo de mayor frecuencia?', 'Con cinco cuantos de 2 eV habría 10 eV. Cada traslado al modo más caro añade 3 eV. La diferencia es 9 eV, así que hay tres cuantos de 5 eV.',3),
    exam('dispersion','Una partícula libre tiene energía cinética 2 MeV y energía en reposo 3 MeV. ¿Cuánto vale el módulo de su momento multiplicado por c?', 'La energía total es 5 MeV. Resta a 25 el cuadrado de 3 y toma la raíz positiva. Resulta 4 MeV.',4,'MeV'),
    exam('umbrales','Dos fotones chocan de frente. Uno tiene 2 MeV. Los productos propuestos tienen energías en reposo que suman 8 MeV. ¿Qué energía mínima necesita el otro fotón para alcanzar el umbral cinemático?', 'En el umbral W=8. De 64=4·2·E₂ se deduce E₂=8 MeV.',8,'MeV'),
    exam('umbrales','Un informe dice que una reacción necesariamente se observará porque conserva la energía y la carga. ¿Qué argumentos faltan?', 'Comprueba también el momento y las restantes leyes de conservación pertinentes. Incluso una reacción cinemáticamente permitida necesita una interacción con amplitud distinta de cero y condiciones experimentales para detectarla.'),
    exam('amplitudes','Para una misma salida, dos alternativas indistinguibles aportan amplitudes reales de valor absoluto 0,2 y 0,4. ¿Qué dos probabilidades se obtienen según sus signos relativos?', 'Si los signos coinciden, (0,2+0,4)²=0,36. Si son opuestos, (0,2−0,4)²=0,04. Las magnitudes por sí solas dejan abierta la respuesta.'),
    exam('amplitudes','De 5000 ensayos independientes, ¿en cuántos se espera un destello si las dos únicas formas de producirlo dejan marcas distinguibles y sus amplitudes normalizadas valen 0,1 y −0,3?', 'Las probabilidades suman 0,01+0,09=0,10. Se esperan 500 destellos.',500)
  ]
};
