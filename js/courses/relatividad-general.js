import { apoyo, tiempoPropio, lenteDebil, interferometro, fuentesCampo } from '../topics/figuras-quimica-relatividad.js';
import { aperturas, vocabulario } from '../topics/relatividad-general.js';

const idea = (title, body, widget) => ({type:'explain',title,body,widget});
const compara = (title,prompt,right,other,why,explain) => ({type:'mcq', title,prompt,
  choices:[{t:right,ok:true},{t:other,why}],explain});
const numero = (title,prompt,answer,unit,hint,explain,wrong,tol=0.00001) => ({
  type:'numeric',title,prompt,answer,unit,hint,explain,tol,wrong:wrong?[{v:wrong[0],why:wrong[1]}]:[]
});
function lesson(id,title,summary,steps,recap) {
  const [prompt,model]=aperturas[id];
  const [term,definition]=vocabulario[id];
  return {id,title,summary,icon:'layers',recap,steps:[
    {type:'explain',title:'Haz una predicción',body:prompt,notebook:{model,criteria:'Contrasta tu predicción con el razonamiento.'}},
    idea(term,definition),...steps]};
}

const ascensor = lesson('ascensor','La gravedad dentro de un ascensor','Distingue peso, apoyo y caída libre.',[
  compara('Lee la báscula','En una cápsula en caída libre ideal, una persona suelta una maleta. ¿Qué marca una báscula entre sus pies y el suelo?','Cero.','El mismo peso que en casa.','Para que marque peso, el suelo debe empujar los pies. Aquí el suelo cae con la persona.','La báscula mide la fuerza de apoyo. En caída libre sigue habiendo gravedad y la lectura es cero.'),
  idea('Reproduce la lectura','Imagina un muelle entre dos plataformas. Si el suelo empuja tus pies, comprimes el muelle. En el espacio lejano, un cohete con aceleración constante también empuja tus pies. Para un pasajero de masa m, la fuerza de apoyo F en ese cohete es F = ma a velocidades pequeñas. La unidad de fuerza es el newton, igual a kg·m/s².',apoyo),
  numero('Una nave lejos de los planetas','Un pasajero de 40 kg recibe 120 N del suelo de su nave. La nave viaja lejos de cuerpos masivos y a velocidad pequeña. ¿Cuál es la aceleración?',3,'m/s²','¿Cuántos newtons de empuje hay por kilogramo?','Divide el empuje por la masa. 120 N / 40 kg = 3 m/s². Una aceleración menor necesitaría menos empuje.',[4800,'Multiplicar fuerza por masa no da una aceleración.']),
  idea('Hasta dónde llega el ascensor','El principio de equivalencia es local. Un experimento suficientemente pequeño y breve en caída libre reproduce la física de un laboratorio inercial. Al comparar dos puntos separados podemos medir diferencias de gravedad. Sigue con las dos sondas para ver cómo.')
],['Una báscula mide apoyo. Un acelerómetro mide aceleración propia.','El principio de equivalencia se aplica localmente.']);

const mareas = lesson('mareas','Dos sondas y las fuerzas de marea','Reconoce curvatura comparando trayectorias vecinas.',[
  idea('Dos flechas hacia un centro','Las sondas parten a la misma altura, separadas lateralmente. Las flechas muestran la dirección inicial de su aceleración. Al apuntar ambas al centro del planeta, convergen.',{kind:'figure',w:400,h:215,label:'Dos sondas a igual radio con flechas convergentes hacia el centro del planeta.',draw:({s})=>[
    s('circle',{cx:200,cy:175,r:28,fill:'var(--blue)'}),
    ...[130,270].map(x=>s('circle',{cx:x,cy:32,r:9,fill:'var(--teal)'})),
    ...[130,270].map(x=>s('path',{d:'M'+x+' 44 L'+(x<200?159:241)+' 103',fill:'none',stroke:'var(--coral)','stroke-width':4})),
    s('path',{d:'M149 96 L159 103 L159 91 M241 91 L241 103 L251 96',stroke:'var(--coral)',fill:'none','stroke-width':4})]}),
  compara('Cambia la orientación','Ahora una sonda está justo encima de la otra y ambas parten en reposo respecto al planeta. ¿Qué ocurre inicialmente con su separación radial?','Crece.','Disminuye siempre.','La sonda inferior se acelera más hacia el centro. Distingue la alineación radial de la lateral.','La sonda inferior se adelanta hacia el centro. El estiramiento radial acompaña a la convergencia lateral.'),
  idea('De dos lecturas a un número','Con el sentido hacia el centro tomado como positivo, resta la aceleración exterior a la interior. Si lees 8,001 y 8,000 m/s², la diferencia vale 0,001 m/s². Para dos puntos separados radialmente una distancia pequeña L a radio r, el modelo de campo débil da una magnitud aproximada 2GML/r³. G es la constante gravitatoria y M la masa esférica central.'),
  numero('Diseña otra pareja','Dos sondas separadas radialmente 10 m miden 0,006 m/s² de diferencia. A igual radio medio, ¿cuántos metros deben separarse para medir 0,018 m/s²? Ambas separaciones son muy pequeñas frente al radio.',30,'m','A radio fijo, ¿qué factor cambia en la expresión de marea?','Triplicar la diferencia requiere triplicar L. De 10 m se pasa a 30 m.',[3,'Tres es el factor por el que cambia la distancia. Falta aplicarlo a la separación inicial.'])
],['La aceleración relativa depende de la dirección de la separación.','Una medida de marea compara movimientos libres próximos.']);

const metrica = lesson('metrica','Métrica, tiempo propio y geodésicas','Pasa de dos sucesos a la lectura de un reloj.',[
  idea('Primero cuenta pulsos','Un reloj de luz cuenta viajes de ida y vuelta entre dos espejos. Los sucesos que marca un reloj viajero pertenecen a su trayectoria, también llamada línea de universo. Una geodésica es la trayectoria que sigue localmente un cuerpo de prueba en caída libre sin empuje.'),
  idea('Una regla para medir','En un laboratorio inercial local, con un reloj que viaja a velocidad constante entre dos sucesos, su tiempo propio vale $\\Delta\\tau=\\sqrt{(\\Delta t)^2-(\\Delta x/c)^2}$. La letra griega tau nombra el tiempo del reloj viajero. Δt es el tiempo del laboratorio, Δx el desplazamiento sobre un eje y c la rapidez de la luz. Divide primero la distancia por c para poder restar cuadrados de tiempos.',tiempoPropio),
  numero('Un reloj entre dos balizas','Un reloj viaja uniformemente entre dos balizas separadas 900 m. En el laboratorio inercial transcurren 5 microsegundos. La luz recorre 300 m cada microsegundo. ¿Qué tiempo marca el reloj viajero?',4,'microsegundos','Convierte 900 m en el tiempo que necesitaría la luz.','El cociente 900/300 vale 3 microsegundos. La raíz de 25 − 9 es 4 microsegundos.',[2,'El tiempo propio se obtiene restando los cuadrados y tomando la raíz.']),
  compara('Cambiar de mapa','Dos mapas asignan coordenadas diferentes a los mismos sucesos de una misma trayectoria. ¿Qué debe coincidir?','La lectura acumulada por el reloj que siguió esa trayectoria.','Los números de todas las coordenadas.','Una etiqueta de coordenadas depende del mapa y de las unidades elegidas.','La métrica transforma desplazamientos de coordenadas en medidas físicas. El tiempo propio de la misma trayectoria es independiente del mapa.'),
  idea('Une tramos diminutos','En geometría curva cambia la regla local de un lugar a otro. La métrica se escribe con coeficientes g que dependen del suceso. Calcula el tiempo propio de cada pequeño tramo y suma a lo largo del camino del reloj. En el límite de tramos muy pequeños, esta suma es una integral.')
],['El tiempo propio depende de la trayectoria y es independiente de las coordenadas.','La luz sigue trayectorias nulas. Un reloj con masa sigue trayectorias temporales.']);

const relojes = lesson('relojes','Relojes, luz y gravedad de Schwarzschild','Compara tiempos cerca de una masa esférica.',[
  idea('El tamaño que fija la escala','Para una masa M esférica y sin giro, escribe $r_s=2GM/c^2$. G es la constante gravitatoria, c la rapidez de la luz y rₛ el radio de Schwarzschild. En el vacío exterior, un reloj fijo a radio r mayor que rₛ avanza un tiempo propio $\\Delta\\tau=\\Delta t\\sqrt{1-r_s/r}$. Δt es el tiempo de referencia de un reloj fijo muy lejano. Aquí “fijo” exige sostener el reloj contra la caída.'),
  idea('Mueve el reloj','Lee en el eje horizontal el radio en múltiplos de rₛ. El eje vertical da los segundos del reloj fijo por cada segundo lejano. Antes de mover el punto, predice hacia qué valor se acerca al alejarse.',{kind:'graph',xmin:1,xmax:9,ymin:0,ymax:1.05,gridX:1,gridY:.2,axes:{xlabel:'r/rₛ',ylabel:'factor'},params:{r:{min:1.05,max:9,step:.05,value:2,label:'Radio en múltiplos de rₛ'}},curves:[{f:x=>Math.sqrt(1-1/x),color:'blue'}],points:[{x:p=>p.r,y:p=>Math.sqrt(1-1/p.r),color:'coral'}]}),
  numero('Tiempo en la estación','Una estación permanece fija en el exterior de una masa esférica sin rotación. Allí rₛ/r = 0,36. Mientras transcurren 50 segundos muy lejos, ¿cuántos segundos acumula la estación?',40,'s','El factor del reloj es la raíz de la fracción que queda al restar 0,36 a uno.','1 − 0,36 = 0,64. Su raíz es 0,8. La estación acumula 50 × 0,8 = 40 segundos.',[32,'El cociente de tiempos contiene una raíz cuadrada.']),
  compara('Interpreta el límite','Una persona que cae libremente cruza el horizonte de un agujero negro grande. ¿Puede concluir que su propio reloj se detiene allí a partir de la fórmula para relojes fijos?','No, su reloj está cayendo y registra tiempo propio.','Sí, todos los relojes se detienen localmente en el horizonte.','La fórmula utilizada exige un reloj sostenido a radio fijo fuera del horizonte.','La persona puede cruzarlo en un tiempo propio finito. Un observador distante recibe las señales emitidas muy cerca del horizonte cada vez más retrasadas y corridas al rojo.')
],['Especifica quién lleva cada reloj y si permanece fijo o cae.','La comparación estática exige vacío exterior, simetría esférica y ausencia de rotación.']);

const lentes = lesson('lentes','Cómo la gravedad desvía la luz','Relaciona imágenes observadas, masas y distancias.',[
  idea('Reconstruye la dirección','Un telescopio asocia la imagen con la dirección por la que llega la luz. Si la gravedad cambia el camino, prolongar hacia atrás esa última dirección coloca la imagen en otra posición aparente. Una alineación simétrica puede producir un anillo.',lenteDebil),
  idea('Una lente puntual débil','La desviación pequeña en radianes es aproximadamente $\\alpha=4GM/(bc^2)=2r_s/b$. Alfa es el ángulo total, b el parámetro de impacto y rₛ la longitud 2GM/c². La aproximación exige que b sea mucho mayor que rₛ. Escribe ambas longitudes en la misma unidad antes de dividir.'),
  numero('Un rayo lejano','Para una lente puntual rₛ vale 3 km y un rayo llega con b = 6 000 km. ¿Cuál es la desviación aproximada en milirradianes? Un milirradián es la milésima parte de un radián.',1,'mrad','¿Qué fracción de radián da dos veces el radio dividido por la distancia transversal?','2 × 3 / 6 000 = 0,001 radianes. Al convertir se obtiene 1 milirradián.',[0.001,'Ese número expresa el ángulo en radianes.']),
  compara('¿Hay un dato único?','En una lente débil solo conoces el ángulo total de desviación. ¿Puedes determinar la masa con ese único dato?','Hace falta una distancia transversal u otra medida independiente.','Sí, el ángulo fija siempre una única masa.','Una masa doble con b doble produce la misma desviación.','El ángulo fija un cociente M/b. Diferentes pares de masa y distancia reproducen esa misma medida.')
],['La lente cambia la dirección aparente de la fuente.','Una medida de ángulo puede determinar una combinación de parámetros.']);

const ondas = lesson('ondas','Detectar ondas gravitacionales','Relaciona la deformación de dos brazos con una señal medible.',[
  idea('Compara dos brazos','Un interferómetro envía luz por dos brazos perpendiculares y combina los haces al regresar. Cuando cambia la diferencia de tiempos de viaje, cambia la interferencia de la luz. Para una onda débil con la orientación adecuada, un brazo se alarga mientras el otro se acorta.'),
  idea('De la señal a la longitud','Para un solo brazo definimos aquí la variación fraccional $\\varepsilon=\\Delta L/L$. L es la longitud inicial, ΔL su cambio y épsilon el cociente. Para pasar del cociente al desplazamiento, multiplica por L. Para dos brazos inicialmente iguales con cambios opuestos, el cambio de la diferencia de longitudes es el doble del cambio de un brazo.',interferometro),
  numero('Cambios opuestos','Un brazo aumenta en 3 femtómetros mientras el brazo perpendicular disminuye en 3 femtómetros. Antes eran iguales. ¿En cuántos femtómetros excede ahora el primero al segundo?',6,'fm','Imagina un brazo con un incremento positivo y otro con uno negativo.','La diferencia entre +3 y −3 es 6 femtómetros.',[0,'La suma de los cambios se anula. La pregunta compara las longitudes finales.']),
  compara('Comprueba una señal','En un único detector aparece un pico al mismo tiempo que una vibración local registrada por un sismómetro. ¿Qué evidencia conviene buscar para atribuirlo a una fuente astronómica?','Una señal compatible en detectores alejados y descartar perturbaciones instrumentales.','Un pico muy alto en el detector afectado basta.','Una perturbación local intensa también puede producir un pico grande.','Compara formas y retrasos de llegada compatibles con la propagación de una onda. Examina también los sensores ambientales de cada detector.')
],['Distingue el cambio de un brazo de la diferencia entre ambos.','Un indicio local gana fuerza al contrastarlo con observaciones independientes.']);

const campo = lesson('campo','Qué dicen las ecuaciones de Einstein','Aprende a leer la relación entre energía, presión y geometría.',[
  idea('Qué significa cada lado','Las ecuaciones de campo se escriben $G_{\\mu\\nu}+\\Lambda g_{\\mu\\nu}=(8\\pi G/c^4)T_{\\mu\\nu}$. Los índices griegos seleccionan direcciones de espacio o tiempo. El tensor de Einstein, con dos índices, resume una parte de la curvatura. La letra G sin índices es la constante de gravitación. La métrica g mide intervalos y Λ es la constante cosmológica.'),
  idea('Dónde entran presión y energía','T es el tensor de energía y momento. Sus componentes incluyen la densidad de energía, el flujo de momento y las presiones. Para un observador en reposo con un fluido ideal, la presión actúa igual en todas las direcciones. En un haz de radiación hay una dirección privilegiada y el flujo de energía también importa.',fuentesCampo),
  compara('Los fotones cuentan','Dentro de una caja hay radiación que transporta energía. ¿Contribuye esa radiación al tensor de energía y momento?','Sí, incluye energía y momento de la radiación.','No, solo cuentan las partículas con masa en reposo.','Los fotones transportan energía y momento aunque carezcan de masa en reposo.','La fuente gravitatoria recoge también la energía y el momento transportados por los campos.'),
  idea('Construye un modelo','Para estudiar una estrella idealizada, escoge simetría esférica y especifica la distribución de materia o su relación entre presión y densidad. Busca una métrica que satisfaga las ecuaciones y que encaje con el exterior. De esa métrica obtén una predicción, por ejemplo el tiempo entre señales recibidas lejos.'),
  compara('Toma datos antes de resolver','Dos equipos eligen materia local idéntica en sus pequeñas regiones de estudio. ¿Garantiza eso todas las mismas mediciones de curvatura?','También cuentan las condiciones iniciales o de contorno.','La materia en un punto fija toda la geometría por sí sola.','Hasta en vacío son posibles ondas o mareas. Hay que determinar qué solución corresponde al entorno.','Las ecuaciones relacionan campos y derivadas. Resolverlas requiere información que seleccione una solución física.')
],['Lee por separado geometría, fuentes y condiciones iniciales o de contorno.','En vacío puede existir curvatura y propagarse una onda gravitacional.']);

export default {
  id:'relatividad-general',subject:'physics',title:'Relatividad general',level:'Avanzado',cover:'spacetime',
  tagline:'Del ascensor en caída libre a los relojes, las lentes y las ondas gravitacionales.',
  description:'Suelta una manzana en un ascensor imaginario. Sigue después dos sondas, compara relojes y decide qué medición permitiría reconocer una geometría curva. Los primeros experimentos se pueden pensar sin fórmulas.',
  prereq:'Espaciotiempo',
  chapters:[
    {title:'Experimentos que caben en una nave',summary:'Caída libre, mareas y medidas de tiempo.',lessons:[ascensor,mareas,metrica]},
    {title:'Leer el cielo con relojes y luz',summary:'Relojes estáticos, lentes y señales de ondas.',lessons:[relojes,lentes,ondas]},
    {title:'De la evidencia al modelo',summary:'Interpreta los términos y los límites de la ecuación de campo.',lessons:[campo]}
  ]
};
