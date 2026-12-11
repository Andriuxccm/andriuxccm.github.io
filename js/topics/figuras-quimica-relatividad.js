// SVG helpers for the figure widget. Coordinates use the same fixed viewBox on small screens.
const tone = name => 'var(--'+name+')';
const path = (s,d,color='blue',extra={}) => s('path',{d,fill:'none',stroke:tone(color),'stroke-width':3,'stroke-linecap':'round','stroke-linejoin':'round',...extra});
const line = (s,x,y,u,v,color,extra) => path(s,`M${x} ${y} L${u} ${v}`,color,extra);
const dot = (s,x,y,r,color) => s('circle',{cx:x,cy:y,r,fill:tone(color)});
const label = (s,x,y,text,anchor='middle') => s('text',{x,y,text,'text-anchor':anchor,fill:tone('ink'),'font-size':14});
const figure = (label,h,draw) => ({kind:'figure',w:440,h,label,draw:({s})=>draw(s)});
const dashed = {'stroke-dasharray':'5 5'};

export const quiralidad = figure('Dos proyecciones de Fischer especulares. A y B ocupan los mismos extremos verticales. C y D intercambian izquierda y derecha.',201,s=>[
  line(s,220,12,220,155,'ink-3',dashed),
  ...[113,327].flatMap((x,i)=>[
    line(s,x,40,x,110,'ink-3'),line(s,x-40,75,x+40,75,'teal'),dot(s,x,75,5,'ink'),
    label(s,x,32,'A'),label(s,x,130,'B'),label(s,x-51,80,i?'D':'C'),label(s,x+51,80,i?'C':'D'),
    label(s,x,156,i?'Imagen especular':'Centro quiral')
  ]),
  label(s,220,186,'Fischer: los enlaces horizontales salen hacia ti.')
]);

export const espectroMolecular = figure('Escala cualitativa desde radio hasta ultravioleta. En el mismo sentido aumentan la energía por fotón y la separación de los niveles del modelo.',217,s=>[
  ...[
    ['Radio','Espín en un imán',12],['Microondas','Rotación',23],['Infrarrojo','Vibración',39],['Visible / UV','Electrones',70]
  ].flatMap(([region,cambio,dy],i)=>{
    const x=58+i*107,top=112-dy;
    return [line(s,x-30,112,x+30,112,'blue'),line(s,x-30,top,x+30,top,'blue'),
      line(s,x,109,x,top+3,'coral'),path(s,`M${x-4} ${top+8} l4 -5 4 5`,'coral'),
      label(s,x,139,region),label(s,x,160,cambio)];
  }),
  path(s,'M27 180 H411 l-8 -5 M411 180 l-8 5','teal'),
  label(s,220,205,'Mayor energía por fotón · menor longitud de onda')
]);

export const apoyo = figure('En caída libre la persona y la báscula caen juntas sin compresión. En la nave acelerada el suelo empuja los pies del pasajero hacia arriba.',211,s=>[
  ...[110,327].flatMap((x,i)=>{
    const y=i?8:0;
    return [
      path(s,`M${x-70} 36 v110 h140 V36`,'ink-3'),
      dot(s,x,62+y,11,'blue'),path(s,`M${x} ${76+y} v25 m-14 16 l14 -16 14 16 M${x-15} ${92+y} l15 -13 15 13`,'blue'),
      line(s,x-23,121+y,x+23,121+y,'teal'),
      path(s,i?`M${x} 130 l-7 2 14 2 -14 2 7 2 v7`:`M${x} 122 l-7 4 14 4 -14 4 7 4 v7`,'teal'),
      label(s,x,26,i?'Nave acelerada':'Caída libre'),
      label(s,x,174,i?'El suelo empuja':'Sin fuerza de apoyo'),
      label(s,x,196,i?'La báscula marca F = ma':'La báscula marca 0 N')
    ];
  }),
  path(s,'M157 61 v43 l-6 -8 M157 104 l6 -8','coral'),
  path(s,'M370 116 V76 l-6 8 M370 76 l6 8','coral')
]);

export const tiempoPropio = figure('Diagrama espaciotemporal local. La trayectoria del reloj une la salida en el origen con la llegada a 900 m y 5 microsegundos. Las líneas punteadas permiten leer las dos coordenadas.',218,s=>[
  path(s,'M65 27 V165 H391','ink-3'),label(s,65,19,'t (µs)'),
  label(s,372,205,'x (m)'),label(s,52,183,'0'),
  path(s,'M65 47 H307 V165','ink-3',dashed),label(s,48,53,'5'),label(s,307,186,'900'),
  line(s,65,165,307,47,'teal'),dot(s,65,165,5,'blue'),dot(s,307,47,5,'coral'),
  label(s,315,38,'Llegada'),label(s,112,157,'Salida'),label(s,198,80,'Reloj viajero')
]);

export const lenteDebil = figure('La luz de la fuente pasa junto a la masa y llega al observador. La prolongación punteada de su último tramo sitúa una imagen aparente por encima de la fuente.',203,s=>[
  line(s,51,24,219,63,'coral',dashed),
  path(s,'M51 109 L193 69 Q213 62 226 65 L397 105','teal'),
  path(s,'M144 78 l10 2 -7 7 M323 83 l10 7 -12 2','teal'),
  dot(s,51,109,6,'blue'),dot(s,51,24,5,'coral'),dot(s,212,119,15,'blue'),dot(s,397,105,6,'ink'),
  label(s,64,131,'Fuente real'),label(s,62,15,'Imagen aparente'),label(s,212,153,'Masa'),label(s,385,132,'Observador'),
  line(s,72,177,106,177,'coral',dashed),label(s,118,182,'Prolongación de la dirección de llegada','start')
]);

export const interferometro = figure('Los dos brazos del interferómetro parten del divisor. Las marcas discontinuas indican posiciones iniciales de los espejos. Un espejo avanza 3 fm y el perpendicular retrocede 3 fm, con desplazamientos exagerados.',220,s=>[
  path(s,'M42 163 H138 V67 M138 163 H364','teal'),
  line(s,126,175,150,151,'violet'),
  line(s,117,43,159,43,'ink-3',dashed),line(s,117,67,159,67,'blue'),
  line(s,339,144,339,181,'ink-3',dashed),line(s,364,144,364,181,'blue'),
  path(s,'M182 43 v24 l-4 -5 M182 67 l4 -5','coral'),label(s,195,61,'−3 fm','start'),
  path(s,'M339 127 h25 l-6 -4 M364 127 l-6 4','coral'),label(s,350,112,'+3 fm'),
  label(s,55,187,'Luz'),label(s,140,201,'Divisor'),label(s,271,21,'Espejos: antes (···) y después (—)')
]);

export const fuentesCampo = figure('Sección plana esquemática de dos fuentes. En el fluido en reposo las flechas de presión en las dos direcciones tienen igual longitud. En el haz, el flujo de energía sigue una dirección.',200,s=>[
  label(s,107,27,'Fluido ideal en reposo'),label(s,333,27,'Haz de radiación'),
  s('rect',{x:84,y:73,width:46,height:46,fill:tone('teal'),opacity:.28}),
  path(s,'M107 48 v22 l-4 -5 M107 70 l4 -5 M107 144 v-22 l-4 5 M107 122 l4 5 M59 96 h22 l-5 -4 M81 96 l-5 4 M155 96 h-22 l5 -4 M133 96 l5 4','blue'),
  ...[71,96,121].map(y=>path(s,`M267 ${y} H387 l-7 -5 M387 ${y} l-7 5`,'coral')),
  label(s,108,170,'Igual presión en cada eje'),label(s,330,170,'Flujo en una dirección')
]);
