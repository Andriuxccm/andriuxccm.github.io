const azul = 'var(--blue)', verde = 'var(--teal)', tinta = 'var(--ink)', gris = 'var(--ink-2)';
function figura(label, draw) { return {kind:'figure',w:480,h:195,label,draw}; }
function linea(s,x1,y1,x2,y2,color=gris,discontinua=false) {
  return s('line',{x1,y1,x2,y2,stroke:color,'stroke-width':3,'stroke-dasharray':discontinua?'6 5':null});
}
function rotulo(s,x,y,text,anchor='middle') {
  return s('text',{x,y,text,fill:tinta,'text-anchor':anchor,'font-size':15});
}
function camino(s,d,color) {
  return s('path',{d,fill:'none',stroke:color,'stroke-width':4,'stroke-linecap':'round','stroke-linejoin':'round'});
}
const cuadricula=figura('Plano de coordenadas y plano físico. Dos casillas verticales miden cuatro unidades físicas.',({s})=>{
  const trazos=[];
  for(const [x,alto,titulo] of [[56,44,'Coordenadas'],[286,88,'Medida física']]){
    for(let i=0;i<=3;i++) trazos.push(linea(s,x+25*i,144,x+25*i,144-alto,gris,true));
    for(let j=0;j<=2;j++) trazos.push(linea(s,x,144-j*alto/2,x+75,144-j*alto/2,gris,true));
    trazos.push(camino(s,'M '+x+' 144 h 75 v -'+alto,azul),linea(s,x,144,x+75,144-alto,verde),
      rotulo(s,x+37,169,titulo),rotulo(s,x+37,137,'3'),rotulo(s,x+92,149-alto/2,alto===44?'2':'4'));
  }
  return trazos;
});
const cilindro=figura('Un círculo rodea al cilindro y una línea recta sube por su costado. Una tira rectangular reproduce la superficie abierta.',({s})=>[
  s('ellipse',{cx:103,cy:50,rx:52,ry:16,fill:'none',stroke:gris,'stroke-width':3}),
  linea(s,51,50,51,148),linea(s,155,50,155,148),camino(s,'M51 148 A52 16 0 0 0 155 148',gris),
  s('ellipse',{cx:103,cy:100,rx:52,ry:16,fill:'none',stroke:azul,'stroke-width':3}),
  linea(s,103,66,103,164,verde),rotulo(s,102,188,'Cilindro'),
  s('rect',{x:258,y:45,width:165,height:104,fill:'none',stroke:gris,'stroke-width':2}),
  linea(s,258,97,423,97,azul),linea(s,333,45,333,149,verde),rotulo(s,340,175,'Superficie abierta')
]);
const paralelo=figura('Sección de una esfera. Un radio oblicuo y su proyección horizontal forman un triángulo. La proyección llega desde el eje hasta el paralelo.',({s})=>[
  s('circle',{cx:159,cy:98,r:76,fill:'none',stroke:gris,'stroke-width':3}),
  linea(s,159,12,159,182,gris,true),linea(s,80,98,242,98,gris,true),
  linea(s,159,98,197,32,azul),linea(s,159,32,197,32,verde),
  camino(s,'M185 98 A26 26 0 0 0 172 75',azul),
  rotulo(s,193,85,'φ'),rotulo(s,158,188,'Sección por el eje'),
  linea(s,265,76,293,76,azul),rotulo(s,302,81,'R · radio de la esfera','start'),
  linea(s,265,112,293,112,verde),rotulo(s,302,117,'r · radio del paralelo','start')
]);
const latitudMovil = {
  kind:'graph',title:'Explora el radio de cada paralelo en una sección por el eje',axes:false,grid:false,
  equal:true,xmin:-1.3,xmax:1.3,ymin:-1.16,ymax:1.16,pad:12,maxWidth:380,
  params:{phi:{min:-90,max:90,step:5,value:0,label:'Latitud',format:v=>v+'°'}},
  extra:({plot,p,s})=>{
    const angulo=p.phi*Math.PI/180, x=plot.X(Math.cos(angulo)), y=plot.Y(Math.sin(angulo));
    const cx=plot.X(0),cy=plot.Y(0);
    return [
      s('circle',{cx,cy,r:plot.X(1)-cx,fill:'none',stroke:gris,'stroke-width':2}),
      linea(s,cx,plot.Y(1.1),cx,plot.Y(-1.1),gris,true),linea(s,plot.X(-1.1),cy,plot.X(1.1),cy,gris,true),
      linea(s,cx,cy,x,y,azul),linea(s,cx,y,x,y,verde),s('circle',{cx:x,cy:y,r:6,fill:tinta})
    ];
  },
  readout:p=>'Radio del paralelo en una esfera de 10 cm: '+(10*Math.cos(p.phi*Math.PI/180)).toLocaleString('es-ES',{maximumFractionDigits:2})+' cm'
};
const copias=figura('Dos segmentos parten de A y llegan a copias del mismo punto B a izquierda y derecha de la costura, en una lámina desenrollada.',({s})=>[
  linea(s,32,145,448,145),linea(s,32,55,448,55),...[120,264,408].map(x=>linea(s,x,44,x,155,gris,true)),
  linea(s,264,145,168,55,azul),linea(s,264,145,312,55,verde),
  ...[[168,55,'B (−4,4)'],[312,55,'B (2,4)'],[264,145,'A (0,0)']].map(([x,y,name])=>[
    s('circle',{cx:x,cy:y,r:5,fill:tinta}),rotulo(s,x,y===145?174:39,name)])
]);
function eleccion(title,prompt,choices,explain,widget) {
  return {type:'mcq',title,prompt,choices:choices.map(([t,why])=>why?{t,why}:{t,ok:true}),explain,widget};
}
function explica(title,body,widget) { return {type:'explain',title,body,widget}; }
function numero(title,prompt,answer,explain,errors=[]) {
  return {type:'numeric',title,prompt,answer,explain,wrong:errors.map(([v,why])=>({v,why}))};
}
function cuaderno(title,body,model,criteria) {
  return {type:'explain',title,body,notebook:{model,criteria}};
}
const metrica = {
  id:'unidad-1',title:'Medir con una métrica',icon:'layers',
  summary:'Convierte las casillas de un mapa en distancias y mide un camino cuya rapidez cambia.',
  steps:[
    eleccion('¿Qué diagonal mide más?','En este mapa cada casilla representa un metro de este a oeste y dos metros de sur a norte. ¿Qué paseo recto es más largo?',[
      ['Tres casillas al este y dos al norte.','Mide √(3²+4²)=5 m. Compara esa distancia con la de la otra diagonal.'],
      ['Dos casillas al este y tres al norte.']], 'El segundo paseo tiene catetos de 2 y 6 metros. Su diagonal mide √40, más de 6 metros.',cuadricula),
    explica('Una regla para cada punto','Imagina una flecha que marca tu dirección y tu rapidez en este instante. Se llama vector tangente. La métrica g es la regla que mide las flechas en cada punto. Si v tiene componentes (a,b) en nuestro mapa, g(v,v)=a²+4b². El 4 aparece porque un paso vertical mide 2 metros y 2²=4.'),
    numero('De la regla a la distancia','En el mismo mapa, ¿cuántos metros mide el desplazamiento recto de tres casillas al este y dos al norte?',5,'Las distancias horizontal y vertical son 3 y 4. El cuadrado de la diagonal es 9+16=25 y la longitud es √25=5.',[[25,'Ese es el cuadrado de la longitud. Toma la raíz positiva.'],[7,'Ese recorrido dobla una esquina. La pregunta pide la diagonal.']]),
    explica('Medir mientras caminas','Una ruta γ(t)=(x(t),y(t)) da tu posición en cada instante t. La prima en x′ e y′ significa cambio por unidad de tiempo. La rapidez es v(t)=√(x′²+4y′²). Para hallar la longitud L se suman los pequeños recorridos v(t)·dt. Esta suma continua se escribe L=∫ v(t) dt, entre la salida y la llegada.'),
    cuaderno('Misma ruta, distinto reloj','De t=0 a t=1, Inés sigue γ(t)=(3t,2t) y Omar sigue η(t)=(3t²,2t²). ¿Quién recorre más? Comprueba tu respuesta calculando las dos rapideces.','Inés lleva componentes (3,2) y rapidez 5. Omar lleva (6t,4t), con rapidez √(36t²+64t²)=10t para t≥0. Las longitudes son 5·1 y ∫₀¹10t dt=[5t²]₀¹=5 metros. Omar acelera, pero ambos recorren la misma diagonal una vez.','Compara la longitud total aunque las rapideces al salir sean distintas.'),
    eleccion('Elegir una regla admisible','¿Podría a²−b² ser el cuadrado de la longitud para toda flecha?',[
      ['Sí, si nos limitamos a dibujar flechas cortas.','Para una flecha vertical (0,b) se obtiene −b², incluso al elegir un b muy pequeño distinto de cero.'],
      ['No, una flecha vertical daría un valor negativo.']], 'La métrica riemanniana debe dar un cuadrado estrictamente positivo para toda flecha distinta de cero. En el vector cero da cero.')
  ],
  recap:['La métrica convierte las componentes de una velocidad en rapidez. Integrar la rapidez da la longitud del recorrido.']
};
const curvatura = {
  id:'unidad-2',title:'Curvatura intrínseca',icon:'layers',
  summary:'Investiga qué puede medir una hormiga que vive en una superficie.',
  steps:[
    eleccion('Enrolla el mapa','Dibuja dos puntos y una raya entre ellos en una hoja. Enróllala sin estirarla. Si pegas un hilo sobre la raya, ¿necesitas ahora más hilo?',[
      ['Sí, porque la raya puede verse curva desde fuera.','El hilo se apoya en la misma tinta. Enrollar sin estirar conserva la distancia a lo largo de cada trazo.'],['Necesito la misma cantidad.']], 'La longitud que mide la hormiga pertenece a la geometría intrínseca de la hoja. La separación en línea recta por el aire sí puede cambiar.',cilindro),
    explica('Dos maneras de doblarse','En un punto, corta la superficie con planos que contengan la perpendicular a ella. Cada corte deja una curva. La mayor y la menor de sus curvaturas con signo se llaman curvaturas principales, k₁ y k₂. El signo indica hacia qué lado gira el corte con respecto a la perpendicular elegida.'),
    explica('Del cilindro a la esfera','Un círculo de radio R tiene curvatura de magnitud 1/R. En el cilindro, el corte alrededor es circular y el corte a lo largo del eje es recto, con curvatura 0. La curvatura gaussiana K=k₁·k₂ vale 0. En la esfera ambos cortes principales son círculos del mismo radio y se doblan hacia el mismo lado. Su producto es 1/R².'),
    numero('Un cambio de escala','El radio de una esfera aumenta de 2 a 6 metros. ¿Por cuánto se divide su curvatura gaussiana?',9,'Pasa de 1/4 a 1/36 m⁻². Cada curvatura principal se divide por 3 y su producto por 9.',[[3,'Ese es el cambio de cada factor. El producto contiene dos.']]),
    eleccion('Sillas y cuencos','En un punto, una superficie se dobla hacia arriba al caminar al norte y hacia abajo al caminar al este. Esas son sus dos direcciones principales. ¿Qué signo tiene K?',[
      ['Negativo.'],['Cero, porque las dos curvas se compensan.','K multiplica los valores con signo. Un factor positivo y otro negativo producen un valor negativo.']], 'Ese punto tiene forma de silla. Invertir la perpendicular cambia ambos signos y deja el producto intacto.'),
    cuaderno('Medir desde dentro','Traza en una esfera dos caminos desde el polo norte hasta el ecuador, separados por 90° de longitud. Únelos por el tramo corto del ecuador. ¿Cuánto suman los tres ángulos interiores? ¿Por qué importa que uses estos caminos?','Los dos meridianos se encuentran en el polo con 90°. Cada uno corta el ecuador a 90°. La suma es 270°. Los tres lados son arcos de círculos máximos, las líneas más rectas de la esfera. En el plano un triángulo de lados rectos sumaría 180°. Con lados curvados a voluntad también cambiaría la suma en el plano.','Identifica los tres ángulos e indica la condición sobre los lados.')
  ],
  recap:['K combina dos curvaturas principales. La esfera tiene K positivo, el cilindro tiene K cero y una silla tiene K negativo en su punto de silla.']
};
const esfera = {
  id:'unidad-3',title:'Longitud de un paralelo',icon:'layers',
  summary:'Relaciona un giro en el mapa con los kilómetros recorridos por una ruta esférica.',
  steps:[
    eleccion('Caminar alrededor del eje','Dos viajeras dan una vuelta completa a una esfera. Una sigue el ecuador y la otra el paralelo de 60° norte. ¿Quién camina más?',[
      ['La del ecuador.'],['Las dos recorren lo mismo, pues giran 360°.','Una vuelta completa en una rueda pequeña recorre menos distancia que en una grande. Cambia la distancia al eje.']], 'El radio del círculo que siguen es su distancia al eje de giro. Ese radio disminuye al acercarse a un polo.',paralelo),
    explica('Localiza el radio que necesitas','La latitud φ se mide desde el plano del ecuador hasta el radio que llega al punto. En el dibujo, R es la hipotenusa y r es su proyección horizontal. El coseno de un ángulo es el cateto adyacente dividido por la hipotenusa. Por eso r/R=cos φ y r=R cos φ. El cateto del dibujo y el radio verde tienen igual longitud porque ambos miden la distancia horizontal entre las mismas verticales.',paralelo),
    explica('Prueba con los dos hemisferios','Antes de mover el control, predice qué ocurrirá con el radio verde al pasar de 45° N a 45° S. Compara los valores. Luego busca la latitud en la que el punto llega al eje y el radio desaparece.',latitudMovil),
    numero('Prueba la escala con un paralelo','Una esfera tiene radio 10 cm. A 60° de latitud, ¿qué radio tiene el círculo del paralelo, en centímetros? Usa cos 60°=0,5.',5,'Multiplica 10 por 0,5. El paralelo tiene 5 cm de radio y una vuelta entera mide 10π cm.',[[10,'Ese es el radio de la esfera. En este paralelo solo cuenta su proyección horizontal.']]),
    explica('Del giro al arco','La longitud geográfica λ indica cuánto has girado alrededor del eje. Su cambio se escribe Δλ. Un radián es el giro cuyo arco mide exactamente un radio. Así, al seguir el paralelo, la longitud recorrida es s=r·|Δλ| con el giro en radianes. Media vuelta son π radianes y 90° son π/2. Si R=2 y φ=60°, entonces r=1 y un cuarto de vuelta mide π/2.'),
    eleccion('Camino fijado o llegada libre','Dos personas salen del mismo punto de una esfera. Una debe seguir un paralelo a 60° N hasta alcanzar otra longitud. La otra puede elegir cualquier camino de superficie al mismo destino. Para dos puntos distintos del paralelo, ¿quién puede acortar el recorrido?',[
      ['Quien puede elegir el recorrido.'],['Nadie, porque cualquier arco de circunferencia es el más corto.','En una esfera las rutas localmente más cortas siguen círculos cuyo plano pasa por el centro. El plano de este paralelo está desplazado.']], 'Un círculo máximo resulta de cortar la esfera por un plano que pasa por su centro. Entre puntos distintos y no opuestos, el más corto de sus dos arcos da la distancia de superficie.'),
    cuaderno('Ruta inversa','En una esfera de radio 8 km, una vuelta completa siguiendo un paralelo mide 8π km. ¿Qué latitudes podrían ser? Comprueba los dos extremos posibles de la escala.','De 2πr=8π se obtiene r=4 km. Así cos φ=4/8=1/2 y φ puede ser 60° N o 60° S. En el ecuador, r=8 y la vuelta mide 16π km. En los polos r=0 y el paralelo se reduce a un punto.','Incluye ambos hemisferios y comprueba la escala en el ecuador y en un polo.')
  ],
  recap:['Para una ruta de latitud constante r=R cos φ. Un giro de magnitud α radianes recorre rα. El camino más corto entre extremos puede abandonar el paralelo.']
};
const desarrollo = {
  id:'problemas-de-transferencia',title:'Elegir la vuelta adecuada en un cilindro',icon:'layers',
  summary:'Compara rutas que cruzan una costura y decide cuándo dos caminos diferentes alcanzan la misma distancia mínima.',
  steps:[
    eleccion('Dos puntos con el mismo nombre','Imagina botellas idénticas con una etiqueta rectangular enrollada. Al repetir la etiqueta desenrollada una al lado de otra, ¿qué representan las dos letras B del dibujo?',[
      ['Dos puntos distintos del cilindro.','B reaparece cada vuelta completa. Al enrollar el papel, ambas marcas se superponen.'],['Dos copias de un mismo destino.']], 'La coordenada horizontal mide distancia alrededor del cilindro. Sumarle el perímetro devuelve al mismo punto de la superficie.',copias),
    explica('Extiende la etiqueta','Llama C al perímetro del cilindro y h a la diferencia de altura. Si B aparece en x=a y A en x=0, las copias de B están en a+kC, con k un entero que cuenta vueltas adicionales con signo. En cada copia, la recta desde A es el camino más corto del plano. Al enrollar de nuevo, su longitud se conserva.'),
    explica('Compara dos llegadas','En el dibujo, C=6, h=4 y a=2. Para k=0 el desplazamiento horizontal es 2 y la longitud es √(2²+4²)=√20. Para k=−1 el desplazamiento es −4 y la longitud es √32. Las demás copias quedan a 8 unidades horizontales o más. El mínimo es √20.',copias),
    numero('Cruzar la costura','La etiqueta mide 12 cm de ancho. Una marca está en x=1 y otra en x=10, con 4 cm de diferencia de altura. ¿Cuánto mide el hilo más corto sobre el costado, en centímetros?',5,'La diferencia horizontal directa es 9. Por la costura es 9−12=−3. Al desplegar la etiqueta el hilo forma una diagonal de catetos 3 y 4, cuya longitud es 5.',[[3,'Esa es solo la separación horizontal. También hay 4 cm de desnivel.'],[7,'Siete es la longitud del recorrido que dobla una esquina. Una diagonal acorta ese recorrido.']]),
    eleccion('Dos mínimos','Con perímetro 6 y desnivel 4, los extremos están separados por media vuelta. ¿Cuántas rutas distintas alcanzan la distancia mínima?',[
      ['Solo una, porque una distancia tiene un único valor.','Dos caminos diferentes pueden medir lo mismo. Las dos copias más próximas tienen desplazamientos opuestos.'],['Dos.']], 'Los desplazamientos son 3 y −3. Ambos segmentos miden √(9+16)=5 y al enrollarlos recorren lados distintos.'),
    cuaderno('Detecta qué dato falta','Una etiqueta cilíndrica mide 8 cm de ancho. Un punto está a 0 cm de altura y otro a 3 cm. ¿Qué valores mínimo y máximo podría tener su distancia más corta sobre el costado, al variar la posición horizontal del segundo punto?','La menor separación horizontal posible es 0, cuando los puntos están en la misma vertical. La mayor separación horizontal entre copias más cercanas es media vuelta, 4. Las distancias extremas son 3 y √(4²+3²)=5 cm. El desnivel por sí solo permite un intervalo de respuestas.','Justifica por qué una separación horizontal de más de media vuelta siempre deja otra ruta más corta.')
  ],
  recap:['En el desarrollo plano, compara las copias del destino. Gana la que queda más cerca en horizontal. A media vuelta empatan dos.']
};
function examen(leccion,pregunta,solucion,respuesta) {
  return {leccion,pregunta,solucion,variante:'Resolución independiente',...(respuesta===undefined?{}:{respuesta})};
}
export default {
  id:'geometria-riemanniana',
  base:"grado-diferencial",title:'Geometría riemanniana: longitud y curvatura',
  stage:'Especializaciones',standalone:true,subject:'math',cover:'geometry',level:'Avanzado',
  tagline:'Distancias, curvatura y caminos sobre superficies.',
  description:'¿Cómo medirías tu mundo si vivieras sobre la superficie de una esfera? Empieza con un mapa de casillas, enrolla una hoja y descubre por qué dos rutas distintas pueden ser igual de cortas.',
  chapters:[{title:'Medir sobre una superficie',lessons:[metrica,curvatura,esfera]},
    {title:'Práctica de transferencia',lessons:[desarrollo]}],
  examenAdicional:[
    examen(metrica.id,'En un terreno plano, cada casilla horizontal representa 1 m y cada vertical 3 m. Sara camina en línea recta desde (1,2) hasta (9,4). ¿Cuántos metros camina?','Hay 8 casillas horizontales y 2 verticales. En metros son 8 y 6. La diagonal mide √(64+36)=10 m.',10),
    examen(metrica.id,'Un vehículo sigue (x,y)=(0,t³), de t=0 a t=2. Una unidad vertical del mapa equivale a 2 metros. ¿Cuántos metros recorre y qué rapidez tiene al llegar si t se mide en segundos?','La altura aumenta de 0 a 8 unidades y recorre 16 m. La rapidez en metros por segundo es 2·3t², que al llegar vale 24 m/s. La rapidez final supera la media de 8 m/s.'),
    examen(curvatura.id,'Una pieza tiene en cierto punto curvaturas principales de −0,5 cm⁻¹ y 0,2 cm⁻¹. Se fabrica una copia con todas las longitudes duplicadas. ¿Qué curvatura gaussiana tiene la copia en el punto correspondiente y qué forma local indica?','Cada curvatura principal se divide por 2. El producto en la copia vale (−0,25)(0,1)=−0,025 cm⁻². Los signos opuestos corresponden a una silla.'),
    examen(curvatura.id,'Se desconoce el radio de una esfera redonda. Un explorador dibuja un triángulo con vértices en el polo norte y en dos puntos del ecuador separados 90° de longitud; sus lados son arcos menores de círculos máximos. ¿Permiten sus tres ángulos determinar el radio?','Los tres ángulos son rectos para cualquier radio. Por ejemplo, radios 1 y 10 dan el mismo triángulo angular con lados de distintas longitudes. Hace falta un dato de escala, como la longitud de un lado.'),
    examen(esfera.id,'Un vehículo recorre 3π km en un cuarto de vuelta a lo largo del paralelo de latitud 60° de un planeta esférico. ¿Cuál es el radio del planeta en kilómetros?','El giro es π/2. Por tanto el radio del paralelo es 3π/(π/2)=6 km. Como cos 60°=1/2, el radio del planeta es 12 km.',12),
    examen(esfera.id,'Dos estaciones de una esfera de radio 3 km están a 60° N y en meridianos separados 180°. ¿Cuánto se recorre por el paralelo entre ellas? ¿Cuál es la distancia mínima de superficie?','El paralelo tiene radio 3/2 y su media vuelta mide 3π/2 km. Las estaciones y el polo norte pertenecen al mismo círculo máximo. Por el polo recorres dos arcos de 30°, en total π/3 rad. Esa ruta mide 3·π/3=π km y es el arco menor.'),
    examen(desarrollo.id,'Un tubo tiene 14 cm de perímetro. En su lámina abierta dos marcas están en (1,2) y (10,14), en centímetros. ¿Cuánto mide la ruta mínima sobre el costado?','La diferencia de alturas es 12. Las dos diferencias horizontales candidatas son 9 y 9−14=−5. La menor longitud es √(5²+12²)=13 cm.',13),
    examen(desarrollo.id,'Dos puntos de un tubo están a alturas que difieren en 8 cm. Existen exactamente dos caminos de longitud mínima sobre su costado y cada uno mide 10 cm. ¿Cuál es el perímetro del tubo?','Un empate entre las copias más cercanas significa media vuelta de separación. El desplazamiento horizontal de cada ruta tiene magnitud √(10²−8²)=6 cm. El perímetro es el doble, 12 cm.',12)
  ]
};
