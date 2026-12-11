// Activities share the lesson player's figure and graph widgets, including its slider controls.
const W = 480;
const H = 176;
const ink = c => 'var(--' + c + ')';
const series = (length, draw) => Array.from({ length }, (_, i) => draw(i));
const line = (s, x1, y1, x2, y2, c = 'ink-3', width = 3) =>
  s('line', { x1, y1, x2, y2, stroke: ink(c), 'stroke-width': width, 'stroke-linecap': 'round' });
const dot = (s, cx, cy, r, color = 'blue') => s('circle', { cx, cy, r, fill: ink(color) });
function rect(s, x, y, width, height, color, outline = 'ink-3', rx = 2) {
  return s('rect', { x, y, width, height, rx, fill: color ? ink(color) : 'none', stroke: ink(outline), 'stroke-width': 2 });
}
const label = (s, x, y, text, size = 17) =>
  s('text', { x, y, text, 'text-anchor': 'middle', fill: ink('ink'), style: 'font-size:' + size + 'px;font-weight:650' });
const polygon = (s, points, c) =>
  s('polygon', { points: points.map(p => p.join(',')).join(' '), stroke: ink(c), fill: ink(c), 'fill-opacity': 0.25, 'stroke-width': 3 });
const picture = (title, draw) => ({ kind: 'figure', w: W, h: H, maxWidth: W, label: title, draw: ({ s }) => draw(s) });
function control(title, name, max, initial, draw, min = 0) {
  return { kind: 'graph', title, width: W, height: H, maxWidth: W, pad: 0, xmin: 0, xmax: W, ymin: 0,
    ymax: H, grid: false, axes: false, params: { n: { min, max, value: initial, step: 1, label: name, color: 'teal' } },
    extra: ({ s, p }) => draw(s, p.n) };
}
function cells(s, cols, rows, size, x, y, filled = cols * rows, color = 'teal') {
  return series(cols * rows, i => rect(s, x + (i % cols) * size, y + Math.floor(i / cols) * size,
    size, size, i < filled ? color : null, 'ink-3', 0));
}
function track(s, from, to, markers = [], blanks = []) {
  const x = n => 42 + (n - from) * 396 / (to - from);
  return [line(s, 36, 90, 445, 90),
    series(to - from + 1, i => [line(s, x(from + i), 82, x(from + i), 98),
      label(s, x(from + i), 126, blanks.includes(from + i) ? '□' : String(from + i))]),
    markers.map(([value, name, c]) => [dot(s, x(value), 90, 7, c), label(s, x(value), 63, name)])];
}
function clock(s, hour, minute) {
  const at = (turn, radius) => [240 + radius * Math.sin(turn * Math.PI * 2), 87 - radius * Math.cos(turn * Math.PI * 2)];
  return [s('circle', { cx: 240, cy: 87, r: 77, fill: 'none', stroke: ink('ink-3'), 'stroke-width': 3 }),
    series(12, i => { const [x,y] = at(i / 12, 61); return label(s, x, y + 5, String(i || 12), 14); }),
    line(s, 240, 87, ...at((hour + minute / 60) / 12, 37), 'coral', 6),
    line(s, 240, 87, ...at(minute / 60, 53), 'blue', 4), dot(s, 240, 87, 5, 'ink')];
}
function bar(s, name, count, y, color, x = 145, width = 18) {
  return [label(s, 79, y + 17, name), rect(s, x, y, width * count, 25, color, color, 3)];
}
function fractionStrip(s, denominator, numerator, x, y, width, c) {
  const each = width / denominator;
  return series(denominator, i => rect(s, x + i * each, y, each, 37, i < numerator ? c : null, 'ink-3', 0));
}
function frame(s, n, x, y, cols = 5, capacity = 10) {
  return series(capacity, i => [rect(s, x + (i % cols) * 32, y + Math.floor(i / cols) * 32, 32, 32, null, 'ink-3', 0),
    i < n ? dot(s, x + (i % cols) * 32 + 16, y + Math.floor(i / cols) * 32 + 16, 11, 'blue') : []]);
}
function buttonShape(s, x, y, kind, color, active = true) {
  const fill = active ? color : 'ink-3';
  return [kind === 'square' ? rect(s, x - 21, y - 21, 42, 42, fill, fill, 5) : dot(s, x, y, 23, fill),
    dot(s, x - 6, y, 3, 'card'), dot(s, x + 6, y, 3, 'card')];
}
function buttons(s, setting, four = false) {
  const set = [['round','coral'], ['square','coral'], ['round','blue'], ...(four ? [['square','blue']] : [])];
  return set.map(([shape,c], i) => buttonShape(s, 80 + i * 105, 85, shape, c,
    setting === 0 || (setting === 1 ? c === 'coral' : setting === 2 ? shape === 'round' : c === 'coral' && shape === 'round')));
}
function childAndHat(s, x, withHat) {
  return [dot(s, x, 88, 18, 'teal'), rect(s, x - 17, 108, 34, 36, 'teal', 'teal', 8),
    withHat ? [polygon(s, [[x-23,73],[x,43],[x+23,73]], 'coral'), line(s,x-24,74,x+24,74,'coral',5)] : []];
}
const earlier = {
  'unidad-1': control('Tres botones. Cambia la regla para destacar los rojos o los redondos.', 'Regla: todos · rojos · redondos', 2, 0, buttons),
  'unidad-2': control('Reparte dos gorros entre tres muñecos.', 'Gorros repartidos', 2, 0,
    (s,n) => [series(3, i => childAndHat(s, 112 + i * 130, i < n)), series(2-n,i=>polygon(s,[[30+i*46,41],[45+i*46,18],[60+i*46,41]],'coral'))]),
  'unidad-3': control('Cinco botones siguen en la fila al cambiar la separación.', 'Separación entre botones', 4, 0,
    (s,n) => series(5, i => buttonShape(s, 240 + (i - 2) * (50 + n * 10), 85, 'round', 'teal'))),
  'unidad-4': control('Una fila de tres personas. Mueve la marca hasta la tercera.', 'Posición señalada', 3, 1,
    (s,n) => [series(3,i=>childAndHat(s,110+i*130,false)), polygon(s,[[100+(n-1)*130,40],[120+(n-1)*130,40],[110+(n-1)*130,55]],'coral')],1),
  'unidad-5': control('Una taza tapa parte de una colección de cinco fichas.', 'Fichas escondidas', 5, 2,
    (s,n) => [series(5-n,i=>dot(s,60+i*46,111,15,'blue')), polygon(s,[[298,126],[311,56],[386,56],[400,126]],'teal'),
      line(s,290,127,408,127,'teal',6), label(s,350,154,'Taza')]),
  'unidad-6': control('Sigue visualmente el patrón palma, pie, pie.', 'Pasos visibles', 8, 6,
    (s,n) => series(n,i=>[i%3===0 ? dot(s,46+i*55,77,14,'blue') : rect(s,34+i*55,65,24,24,'coral','coral'),
      label(s,46+i*55,123,i%3===0?'Palma':'Pie',14)]),1),
  'unidad-7': control('Mueve los cuatro bloques para medir el tablero sin huecos.', 'Hueco entre bloques', 4, 3,
    (s,n) => [rect(s,72,48,240,26,'teal','teal'),series(4,i=>rect(s,72+i*(60+n*8),87,60,37,'blue','ink-3',1)),
      line(s,72,36,72,136,'coral',2)]) };
const early = {
  'unidad-1': picture('Dos puntos arriba y uno abajo.', s=>[dot(s,207,58,18),dot(s,270,58,18),dot(s,239,119,18)]),
  'unidad-2': control('Pasa fichas de la caja al plato para entregar exactamente cuatro.', 'Fichas en el plato', 7, 0,
    (s,n)=>[rect(s,22,32,204,108,null,'ink-3',8),rect(s,252,32,204,108,null,'teal',24),
      series(7-n,i=>dot(s,55+(i%4)*44,65+Math.floor(i/4)*44,13)),series(n,i=>dot(s,284+(i%4)*44,65+Math.floor(i/4)*44,13,'teal')),
      label(s,124,165,'Caja'),label(s,354,165,'Plato')]),
  'unidad-3': control('Desplaza los inicios de las cintas hasta situarlos en la misma línea.', 'Alinear extremos', 4, 0,
    (s,n)=>[line(s,65,18,65,156,'ink-3',2), [205,155,268].map((w,i)=>rect(s,65+(4-n)*[16,28,2][i],30+45*i,w,25,['teal','blue','coral'][i]))]),
  'unidad-4': control('Mueve la pelota hasta colocarla bajo el asiento.', 'Posición de la pelota', 3, 0,
    (s,n)=>[line(s,176,68,176,30,'teal',9),line(s,176,68,270,68,'teal',9),line(s,181,70,181,136,'teal',8),line(s,263,70,263,136,'teal',8),
      dot(s, [84,140,223,352][n],118,16,'coral')]),
  'unidad-5': picture('Dos canciones empiezan en la misma línea y terminan en instantes distintos.',
    s=>[bar(s,'Canción A',7,45,'teal'),bar(s,'Canción B',12,99,'blue'),line(s,145,30,145,143,'ink-3',2)]),
  'unidad-6': control('Un collar repite una cuenta grande y dos pequeñas.', 'Cuentas en el collar', 9, 4,
    (s,n)=>[line(s,29,92,448,92),series(n,i=>dot(s,49+i*47,92,i%3===0?19:10,i%3===0?'blue':'teal'))],1),
  'unidad-7': control('Encuentra botones rojos, redondos o con las dos características.', 'Regla: todos · rojos · redondos · ambos', 3, 0,(s,n)=>buttons(s,n,true)) };
function toUnits(list) {
  return Object.fromEntries(list.map((spec, i) => ['unidad-' + (i + 1), spec]));
}
const numberLine = (title, a, b, markers, blanks) => picture(title, s => track(s, a, b, markers, blanks));
const grids = (title, cols, rows, cell) => picture(title, s => cells(s, cols, rows, cell, (W - cols * cell) / 2, (H - rows * cell) / 2));
export const escuelaFiguras = {
  'antes-de-contar': earlier, 'manos-y-numeros': early,
  'recta-decenas': toUnits([
    numberLine('Recta del veinte al veintitrés con dos huecos.',20,23,[],[21,22]),
    picture('Una decena completa y siete unidades.',s=>[frame(s,10,38,53),frame(s,7,260,53)]),
    control('Llena los huecos de la primera bandeja con fichas que llegan.', 'Fichas nuevas en la primera bandeja',2,0,
      (s,n)=>[frame(s,8+n,35,55),frame(s,5-n,255,55)]),
    picture('Los dos lados de una igualdad: ocho más cuatro y un hueco más cinco.',
      s=>[label(s,124,100,'8 + 4',32),label(s,240,100,'=',32),label(s,350,100,'□ + 5',32)]),
    control('Completa una fila de siete marcas hasta once.', 'Personas que llegan',4,0,
      (s,n)=>series(7+n,i=>dot(s,35+i*40,90,12,i<7?'blue':'coral'))) ]),
  'calculo-agrupado': toUnits([
    picture('Siete y ocho fichas representadas en dos bandejas de diez.',s=>[frame(s,7,35,53),frame(s,8,255,53)]),
    picture('Seis decenas y tres unidades antes del canje.',s=>[series(6,i=>cells(s,1,10,10,40+i*30,32)),series(3,i=>rect(s,280+i*28,84,12,12,'coral'))]),
    control('Catorce fichas se organizan por parejas.', 'Parejas formadas',7,0,
      (s,n)=>series(14,i=>dot(s,i<2*n?45+Math.floor(i/2)*62:45+((i-2*n)%7)*62,i<2*n?43+(i%2)*30:111+Math.floor((i-2*n)/7)*30,10,i<2*n?'teal':'blue'))),
    control('Añade la sexta fila a cinco filas de siete.', 'Filas de siete',6,5,(s,n)=>cells(s,7,n,20,169,22),1),
    picture('Un rectángulo de anchura 14 separado en 10 y 4, con altura común 23.',s=>[rect(s,118,36,164,103,'teal'),rect(s,282,36,66,103,'blue'),
      label(s,200,25,'10'),label(s,315,25,'4'),label(s,91,92,'23')]),
    picture('Dos grandes lotes de 120 y una cantidad restante de 35 cartas.',s=>[rect(s,43,59,148,45,'teal'),rect(s,191,59,148,45,'teal'),rect(s,339,59,43,45,'coral'),
      label(s,117,136,'120'),label(s,265,136,'120'),label(s,361,136,'35')]),
    picture('Tres grupos con cuatro cuentas azules y dos verdes cada uno.',s=>series(3,i=>[rect(s,32+i*147,37,124,92,null),series(6,j=>dot(s,59+i*147+(j%3)*34,65+Math.floor(j/3)*36,11,j<4?'blue':'teal'))])) ]),
  'medidas-cotidianas': toUnits([
    numberLine('Los extremos del lápiz están en 2 y 9 centímetros.',0,11,[[2,'Inicio','teal'],[9,'Fin','coral']]),
    picture('Dos recipientes de diferente forma que requieren comparar capacidad.',s=>[rect(s,80,40,58,100,null,'blue'),rect(s,268,69,106,71,null,'teal')]),
    picture('La escala de cien a doscientos mililitros tiene cinco intervalos iguales.',s=>[line(s,60,88,410,88),series(6,i=>line(s,60+i*70,76,60+i*70,100)),label(s,60,133,'100 mL'),label(s,410,133,'200 mL'),dot(s,200,88,7,'coral'),label(s,200,58,'¿?')]),
    control('Observa el avance del minutero y la aguja horaria desde las ocho.', 'Minutos después de las ocho',12,6,(s,n)=>clock(s,8,n*5)),
    picture('El calendario cambia de abril a mayo al pasar del 30 al 1.',s=>['29 abr.','30 abr.','1 may.','2 may.'].map((t,i)=>[rect(s,34+i*106,53,92,60,null,'teal'),label(s,80+i*106,89,t)])),
    picture('Monedas que permiten contar dos euros y treinta y cinco céntimos.',s=>['1 €','1 €','20 c','10 c','5 c'].map((t,i)=>[dot(s,61+i*89,87,i<2?30:24,i<2?'amber':'coral'),label(s,61+i*89,93,t)])) ]),
  'dibujar-y-orientarse':toUnits([
    control('Cierra la línea acercando el extremo al punto inicial.', 'Cerrar la línea',4,0,(s,n)=>[line(s,142,125,225,39,'teal',5),line(s,225,39,329,125,'teal',5),line(s,329,125,329-(n+1)*187/5,125,'teal',5)]),
    picture('Un segmento con puntos que marcan sus extremos.',s=>[line(s,97,103,360,61,'blue',4),dot(s,97,103,7,'coral'),dot(s,360,61,7,'coral')]),
    picture('Una caja con una cara cuadrada destacada.',s=>[polygon(s,[[160,51],[251,51],[251,142],[160,142]],'blue'),
      polygon(s,[[160,51],[196,22],[287,22],[251,51]],'teal'),polygon(s,[[251,51],[287,22],[287,113],[251,142]],'violet')]),
    picture('Dos calles perpendiculares y un cuadrado que marca el ángulo recto.',s=>[line(s,86,87,393,87,'blue',5),line(s,240,18,240,151,'teal',5),
      line(s,240,72,255,72),line(s,255,72,255,87)]),
    picture('Un plano con la fuente, el banco y la dirección norte hacia arriba.',s=>[cells(s,5,3,34,152,34,0),dot(s,203,119,9,'blue'),dot(s,271,85,9,'coral'),label(s,115,123,'Fuente'),label(s,356,90,'Banco'),label(s,239,22,'N ↑')]) ]),
};
function bars(values, names, title, colors = ['teal','blue']) {
  return picture(title,s=>values.map((n,i)=>bar(s,names[i],n,25+115*i/Math.max(1,values.length-1),colors[i%colors.length],145,220/Math.max(...values))));
}
function angleRays(s,degrees) {
  const a=degrees*Math.PI/180, cx=167,cy=137;
  return [line(s,cx,cy,389,cy,'blue',4),line(s,cx,cy,cx+130*Math.cos(a),cy-130*Math.sin(a),'teal',4),
    s('path',{d:'M'+(cx+55)+' '+cy+' A55 55 0 0 0 '+(cx+55*Math.cos(a))+' '+(cy-55*Math.sin(a)),
      stroke:ink('coral'),fill:'none','stroke-width':3}),dot(s,cx,cy,5,'ink')];
}
function chartColumns(s, values, names, step) {
  const max=Math.ceil(Math.max(...values)/step)*step, baseline=138, amplitude=100;
  const dx=320/values.length;
  return [series(max/step+1,i=>[line(s,91,baseline-amplitude*i*step/max,422,baseline-amplitude*i*step/max,'ink-3',1),label(s,66,baseline-amplitude*i*step/max+4,String(i*step),13)]),
    values.map((n,i)=>[rect(s,102+dx*i,baseline-amplitude*n/max,dx*.55,amplitude*n/max,i%2?'teal':'blue'),label(s,102+dx*i+dx*.27,163,names[i],13)])];
}
Object.assign(escuelaFiguras,{
  'angulos-y-poligonos':toUnits([
    control('Abre o cierra un ángulo medido desde la semirrecta horizontal.', 'Ángulo en grados',150,60,(s,n)=>angleRays(s,n),15),
    picture('Triángulo rectángulo con dos catetos de igual longitud.',s=>[polygon(s,[[166,133],[166,36],[263,133]],'teal'),
      line(s,166,117,182,117),line(s,182,117,182,133),line(s,160,82,173,82,'coral'),line(s,215,127,215,139,'coral')]),
    picture('Dos cuadriláteros con cuatro lados iguales, uno con cuatro ángulos rectos.',s=>[rect(s,89,47,83,83,null,'blue'),
      polygon(s,[[244,88],[321,41],[398,88],[321,135]],'teal')]),
    picture('Parcela triangular con dos lados conocidos y el tercero oculto.',s=>[polygon(s,[[120,137],[232,27],[354,137]],'teal'),label(s,142,78,'7 m'),label(s,318,77,'9 m'),label(s,236,163,'¿?')]) ]),
  'transformaciones-cuadricula':toUnits([
    control('Sitúa el reflejo al otro lado del eje manteniendo la distancia horizontal.', 'Distancia del punto derecho al eje',4,0,
      (s,n)=>[cells(s,10,3,28,100,42,0),line(s,240,26,240,145,'blue',4),dot(s,184,84,8,'teal'),dot(s,240+28*n,84,8,'coral')]),
    control('Traslada el triángulo tres casillas a la derecha y una arriba.', 'Posición: salida · llegada',1,0,
      (s,n)=>[cells(s,10,5,21,130,30,0),polygon(s,[[151,114],[193,114],[151,72]],'teal'),
        polygon(s,[[151+n*63,114-n*21],[193+n*63,114-n*21],[151+n*63,72-n*21]],'coral')]),
    control('Reúne cuatro esquinas cuadradas alrededor de un mismo vértice.', 'Cuadrados colocados',4,1,
      (s,n)=>[series(n,i=>rect(s,240+[-46,0,0,-46][i],88+[-46,-46,0,0][i],46,46,['teal','coral','blue','violet'][i],'ink-3',0)),dot(s,240,88,4,'ink')],1) ]),
  'areas-y-solidos':toUnits([
    grids('Tres filas de cuatro cuadrados unitarios.',4,3,35),
    picture('Base horizontal, altura perpendicular y lado inclinado del paralelogramo.',s=>[polygon(s,[[105,131],[285,131],[351,43],[171,43]],'teal'),
      line(s,171,43,171,131,'coral'),label(s,195,157,'6 cm'),label(s,199,92,'4 cm'),label(s,116,75,'5 cm')]),
    picture('Planta rectangular de cinco por cuatro casillas con un hueco de dos por una.',s=>[cells(s,5,4,30,162,28),rect(s,252,28,60,30,'card','coral',0)]),
    picture('Desarrollo de un prisma con tres caras rectangulares y dos bases triangulares.',s=>[series(3,i=>rect(s,150+i*54,64,54,49,null,'blue',0)),polygon(s,[[204,64],[258,64],[231,20]],'teal'),polygon(s,[[204,113],[258,113],[231,157]],'teal')]),
    picture('Caja rectangular con sus tres medidas.',s=>[rect(s,125,69,145,67,null,'teal',0),polygon(s,[[125,69],[186,31],[331,31],[270,69]],'blue'),
      polygon(s,[[270,69],[331,31],[331,98],[270,136]],'violet'),label(s,198,161,'4 dm'),label(s,96,109,'2 dm'),label(s,338,132,'3 dm')]),
    picture('El radio une centro y borde. El diámetro cruza el centro entre dos extremos.',s=>[s('circle',{cx:235,cy:84,r:60,fill:'none',stroke:ink('teal'),'stroke-width':4}),line(s,175,84,295,84,'blue'),line(s,235,84,235,24,'coral',4),dot(s,235,84,4,'ink'),label(s,262,56,'3 cm')]) ]),
  'fracciones-representaciones':toUnits([
    picture('Cuatro trozos desiguales arriba y cuatro del mismo tamaño abajo.',s=>[[30,80,40,130],[70,70,70,70]].map((widths,j)=>{let x=96;return widths.map((w,i)=>{const a=rect(s,x,29+j*77,w,42,i===0?'teal':null,'ink-3',0);x+=w;return a;});})),
    picture('La unidad se divide en cuatro partes y la recta continúa más allá de uno.',s=>[line(s,45,95,432,95),series(7,i=>line(s,52+61*i,85,52+61*i,105)),label(s,52,134,'0'),label(s,296,134,'1'),dot(s,357,95,8,'coral')]),
    picture('Tres cuartos y seis octavos ocupan la misma longitud.',s=>[fractionStrip(s,4,3,92,32,296,'teal'),fractionStrip(s,8,6,92,103,296,'blue')]),
    picture('Tres barras del mismo tamaño cortadas en cuatro trozos cada una.',s=>series(3,i=>fractionStrip(s,4,1,100,15+i*53,280,'teal'))),
    picture('Una hoja marca dos tercios de las columnas. La mitad de esa zona está sombreada.',s=>series(2,i=>series(3,j=>rect(s,127+j*75,36+i*52,75,52,j<2?(i===0?'teal':'blue'):null,'ink-3',0)))) ]),
  'decimales-calculo':toUnits([
    picture('Posiciones alineadas para sumar 1,80 y 0,35 metros.',s=>[label(s,240,38,'Unidades  ·  Décimas  ·  Centésimas'),label(s,240,88,'1          8          0',25),label(s,240,132,'0          3          5',25)]),
    picture('Una fila de diez bolsas idénticas.',s=>[series(10,i=>rect(s,29+i*43,61,34,48,'teal','teal',9)),label(s,240,141,'Cada bolsa pesa 0,38 kg')]),
    picture('Tres medios kilos alineados forman un kilo y medio.',s=>[series(3,i=>[rect(s,68+i*115,50,115,52,i===1?'blue':'teal','ink-3',0),label(s,125+i*115,136,'0,5 kg')])]),
    picture('De 2,40 a 2,50 en diez pasos. Una marca señala 2,47.',s=>[line(s,62,90,418,90),series(11,i=>line(s,62+i*35.6,81,62+i*35.6,99)),dot(s,62+7*35.6,90,7,'coral'),label(s,62,132,'2,40'),label(s,418,132,'2,50'),label(s,311,63,'2,47')]) ]),
  'porcentajes-proporciones':toUnits([
    control('Pinta casillas de una cuadrícula de cien.', 'Casillas pintadas',100,25,(s,n)=>cells(s,10,10,14,170,15,n)),
    picture('Cien casillas representan el precio completo. Quince se distinguen como descuento.',s=>[cells(s,10,10,14,170,15,15,'coral')]),
    picture('Cuatro bolsas del mismo precio con un coste conjunto de seis euros.',s=>[series(4,i=>rect(s,78+i*81,42,65,58,'teal','teal',9)),label(s,230,138,'6 € en total')]),
    picture('Tres centímetros consecutivos del plano, cada uno equivalente a dos metros reales.',s=>series(3,i=>[rect(s,81+i*103,57,103,36,null,'blue',0),label(s,132+i*103,49,'1 cm'),label(s,132+i*103,125,'2 m')])) ]),
  'patrones-y-algoritmos':toUnits([
    picture('Un patrón alterna dos colores. Otro añade dos puntos en cada grupo.',s=>[series(6,i=>dot(s,78+i*60,42,13,i%2?'blue':'coral')),
      series(4,i=>series((i+1)*2,j=>dot(s,77+i*94+(j%2)*18,91+Math.floor(j/2)*17,6,'teal')))]),
    picture('Un dato desconocido entra en una máquina que triplica y suma cuatro.',s=>[label(s,52,91,'?'),line(s,73,86,113,86),rect(s,113,59,86,54,'teal','teal'),label(s,156,91,'×3'),line(s,199,86,255,86),rect(s,255,59,86,54,'blue','blue'),label(s,298,91,'+4'),line(s,341,86,392,86),label(s,423,91,'19')]),
    picture('Un recorrido sale de (−2,1) y avanza tres casillas a la derecha y dos abajo.',s=>[cells(s,8,4,29,116,30,0),line(s,232,26,232,149,'ink',2),line(s,111,88,355,88,'ink',2),line(s,174,59,261,59,'teal',5),line(s,261,59,261,117,'coral',5),dot(s,174,59,5,'blue'),dot(s,261,117,5,'coral')]),
    control('Una cuadrícula se divide en cuatro casillas por cada casilla anterior.', 'Rondas de división',3,1,(s,n)=>{const side=2**n;return cells(s,side,side,128/side,176,24);}),
    control('La ficha puede avanzar dos casillas antes de encontrar el muro.', 'Avances realizados',2,0,(s,n)=>[cells(s,4,1,65,110,53,0),rect(s,305,53,65,65,'ink-3'),dot(s,142.5+65*n,85.5,17,'teal')]),
    picture('Traza de una suma: estado inicial 1 y dos instrucciones de sumar 2.',s=>[label(s,74,89,'1',26),line(s,102,83,186,83),label(s,144,61,'+2'),label(s,226,89,'3',26),line(s,257,83,341,83),label(s,299,61,'+2'),label(s,392,89,'5',26)]) ]),
  'datos-primaria':toUnits([
    picture('Una tabla con ocho casillas permite registrar una respuesta por participante.',s=>[series(8,i=>[rect(s,56+(i%4)*94,20+Math.floor(i/4)*75,88,62,null,'teal',4),label(s,100+(i%4)*94,58+Math.floor(i/4)*75,String(i+1))])]),
    picture('Tres iconos de bicicleta. La leyenda asigna cuatro alumnos a cada uno.',s=>[series(3,i=>{const x=57+i*135;return [s('circle',{cx:x,cy:89,r:16,fill:'none',stroke:ink('blue'),'stroke-width':3}),s('circle',{cx:x+55,cy:89,r:16,fill:'none',stroke:ink('blue'),'stroke-width':3}),line(s,x,89,x+18,59,'teal'),line(s,x+18,59,x+35,89,'teal'),line(s,x+35,89,x,89,'teal'),line(s,x+35,89,x+47,62,'teal'),line(s,x+47,62,x+55,89,'teal')];}),label(s,240,147,'1 bicicleta representa 4 alumnos')]),
    picture('Cuatro barras representan 2, 3, 3 y 8 hojas.',s=>chartColumns(s,[2,3,3,8],['A','B','C','D'],2)),
    picture('Cinco tiempos se colocan en orden del menor al mayor.',s=>[10,11,12,13,54].map((n,i)=>[rect(s,35+i*84,59,74,52,null,'teal'),label(s,72+i*84,92,String(n))])),
    picture('Tantos de dos equipos durante cuatro partidos.',s=>[label(s,89,44,'Partido'),label(s,89,93,'Equipo A'),label(s,89,139,'Equipo B'),series(4,i=>[label(s,191+i*66,44,String(i+1)),label(s,191+i*66,93,'4'),label(s,191+i*66,139,String(1+2*i))])]) ]),
  'azar-primaria':toUnits([
    picture('Una bolsa transparente contiene tres bolas verdes y una roja.',s=>[rect(s,109,32,262,111,null,'ink-3',22),series(4,i=>dot(s,155+i*56,90,19,i<3?'teal':'coral'))]),
    picture('Las seis caras posibles de un dado equilibrado.',s=>series(6,i=>{const x=26+i*73;const layouts=[[[1,1]],[[0,0],[2,2]],[[0,0],[1,1],[2,2]],[[0,0],[0,2],[2,0],[2,2]],[[0,0],[0,2],[1,1],[2,0],[2,2]],[[0,0],[0,1],[0,2],[2,0],[2,1],[2,2]]];return [rect(s,x,60,59,59,null,'ink-3',8),layouts[i].map(([a,b])=>dot(s,x+14+a*15,74+b*15,4,'ink'))];})),
    bars([7,3],['Cara','Cruz'],'Siete caras y tres cruces observadas en diez lanzamientos.'),
    picture('Seis caras equiprobables. Las caras 1 y 2 ganan para Ana y las otras para Dani.',s=>series(6,i=>[rect(s,36+i*68,52,61,53,i<2?'teal':'coral'),label(s,66+i*68,85,String(i+1)),label(s,66+i*68,135,i<2?'Ana':'Dani',15)])) ])
});
Object.assign(escuelaFiguras, {
  'aritmetica-primaria':toUnits([
    picture('Cinco cromos que quedan y tres regalados en dos grupos.',s=>[series(8,i=>rect(s,51+i*45+(i>4?16:0),57,32,55,i<5?'teal':'coral')),label(s,158,143,'Quedan'),label(s,354,143,'Regalados')]),
    control('Pasa canicas del grupo de doce al de ocho para igualarlos.', 'Canicas que pasan de Lola a Ana',4,0,
      (s,n)=>[label(s,55,67,'Lola'),label(s,55,119,'Ana'),series(12-n,i=>dot(s,105+i*29,62,10,'teal')),series(8+n,i=>dot(s,105+i*29,113,10,'blue'))]),
    picture('Veinticuatro galletas dispuestas en seis grupos de cuatro.',s=>series(6,i=>[rect(s,25+i*73,46,65,79,null,'ink-3',8),series(4,j=>dot(s,42+i*73+(j%2)*30,68+Math.floor(j/2)*31,10,'amber'))])),
    picture('Grupos de cuatro asientos con veintiséis plazas ocupadas.',s=>series(7,i=>[rect(s,21+i*63,48,57,79,null,'blue',8),series(4,j=>dot(s,36+i*63+(j%2)*25,70+Math.floor(j/2)*34,8,i*4+j<26?'teal':'ink-3'))])),
    picture('Tres filas por dos columnas representan las combinaciones posibles.',s=>[cells(s,2,3,37,206,28),label(s,242,161,'Dos pantalones por camiseta')]) ]),
  'decimal-medida':toUnits([
    picture('Dos centenas se muestran como cuadrículas y las cinco unidades como casillas sueltas.',s=>[cells(s,10,10,9,47,45),cells(s,10,10,9,155,45),series(5,i=>rect(s,284+i*22,84,12,12,'coral'))]),
    picture('Una escala de precios entre 2,40 y 2,50 euros sitúa ambos importes.',s=>[line(s,55,90,423,90),series(11,i=>line(s,55+i*36.8,84,55+i*36.8,97)),label(s,55,125,'2,40 €'),dot(s,239,90,7,'teal'),label(s,239,61,'2,45 €'),dot(s,423,90,7,'coral'),label(s,415,125,'2,50 €')]),
    picture('Un metro cuadrado se divide en cien cuadrados de un decímetro de lado.',s=>[cells(s,10,10,13,170,24,100,'teal'),label(s,235,174,'1 m')]),
    control('Avanza desde las 9:45, de cinco en cinco minutos.', 'Pasos de cinco minutos',10,0,
      (s,n)=>clock(s,9+Math.floor((45+5*n)/60),(45+5*n)%60)) ]),
  'unidad-fracciones':toUnits([
    picture('Cinco grupos iguales; en los tres primeros se ven las doce piezas conocidas.',s=>series(5,i=>[rect(s,39+i*81,45,75,79,null,'ink-3',6),
      i<3?series(4,j=>dot(s,60+i*81+29*(j%2),68+31*Math.floor(j/2),10,'blue')):label(s,76+i*81,92,'?')])),
    picture('La misma unidad se parte en medios, tercios y sextos.',s=>[fractionStrip(s,2,1,77,12,326,'teal'),fractionStrip(s,3,1,77,68,326,'blue'),fractionStrip(s,6,0,77,124,326,'blue')]),
    picture('Un litro y medio se representa en seis cuartos de litro.',s=>[fractionStrip(s,4,4,38,64,256,'teal'),fractionStrip(s,2,2,294,64,128,'blue'),
      label(s,166,135,'1 litro'),label(s,358,135,'Medio litro')]) ]),
  'aritmetica-divisibilidad':toUnits([
    picture('Dieciocho peras y veinticuatro manzanas distribuidas en dos filas de grupos contables.',s=>[label(s,62,65,'Peras'),label(s,62,121,'Manzanas'),
      series(18,i=>dot(s,127+(i%12)*23,43+Math.floor(i/12)*19,8,'teal')),series(24,i=>dot(s,127+(i%12)*23,106+Math.floor(i/12)*19,8,'coral'))]),
    picture('Dos líneas de tiempo con marcas cada seis y cada ocho minutos hasta veinticuatro.',s=>[label(s,66,59,'Cada 6'),label(s,66,105,'Cada 8'),
      line(s,119,53,419,53),line(s,119,99,419,99),series(5,i=>dot(s,119+i*75,53,6,'blue')),series(4,i=>dot(s,119+i*100,99,6,'coral')),label(s,119,143,'0'),label(s,419,143,'24 min')]) ])
});
Object.assign(escuelaFiguras, {
  'historias-suma-resta': toUnits([
    picture('Dos cuadernos de cuarenta y veinticinco hojas.',s=>[rect(s,85,33,117,112,null,'teal',8),rect(s,268,33,117,112,null,'blue',8),label(s,144,95,'40 hojas'),label(s,326,95,'25 hojas')]),
    picture('Nueve piezas de Eva y una fila con tres más para Dani.',s=>[label(s,64,61,'Eva'),label(s,64,120,'Dani'),
      series(9,i=>dot(s,120+i*27,56,9,'teal')),series(12,i=>dot(s,120+i*27,115,9,i<9?'blue':'coral'))]),
    picture('Un autobús cambia el número de viajeros al pasar por dos momentos de la parada.',s=>[label(s,85,90,'24',25),line(s,113,80,209,80,'teal',4),label(s,163,61,'Bajan 5'),label(s,235,90,'?'),line(s,261,80,354,80,'blue',4),label(s,310,61,'Suben 8'),label(s,395,90,'?',25)]),
    control('Reparte dieciocho piezas entre dos cajas y busca distribuciones distintas.', 'Piezas en la primera caja',18,8,
      (s,n)=>[rect(s,22,25,206,125,null,'blue'),rect(s,251,25,206,125,null,'teal'),series(n,i=>dot(s,47+(i%6)*31,50+Math.floor(i/6)*36,9,'blue')),
        series(18-n,i=>dot(s,276+(i%6)*31,50+Math.floor(i/6)*36,9,'teal'))]) ]),
  'historias-multiplicativas': toUnits([
    picture('Una longitud y otra formada por tres copias de la primera.',s=>[rect(s,76,37,96,28,'teal'),series(3,i=>rect(s,76+i*96,92,96,28,'blue','ink-3',0)),label(s,124,80,'7 cm')]),
    picture('Once barras de pan. Se han agrupado ocho por parejas y quedan tres barras.',s=>[series(4,i=>[rect(s,44+i*96,23,85,58,null,'teal'),rect(s,57+i*96,37,59,12,'amber'),rect(s,57+i*96,55,59,12,'amber')]),series(3,i=>rect(s,81+i*109,112,92,21,'amber'))]),
    picture('Tres cuadernos iguales cuestan doce euros juntos.',s=>[series(3,i=>rect(s,100+i*103,38,77,69,null,'blue',5)),label(s,240,143,'12 € en total')]),
    grids('Una disposición rectangular reúne siete filas de seis plantas.',6,7,18) ])
});
