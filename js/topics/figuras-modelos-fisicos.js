const tinta = 'var(--ink)', azul = 'var(--blue, #7995ff)', verde = 'var(--teal, #45bba9)', coral = 'var(--coral, #fc9879)';
const figura = (label, draw) => ({kind:'figure', w:380, h:180, label, draw});
const trazo = (s, points, stroke, width=4) => s('polyline',{points,stroke,fill:'none','stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round'});
const disco = (s,x,y,r,fill) => s('circle',{cx:x,cy:y,r,fill});
const texto = (s,x,y,text) => s('text',{x,y,text,fill:tinta,'font-size':15,'text-anchor':'middle'});

export const figuras = {
  'dinamica-radiativa': figura('Dos parches del cielo con el mismo brillo por unidad de área aparente, vistos en distintas direcciones.',({s,arrow})=>[
    disco(s,70,50,16,coral), disco(s,70,119,32,coral),
    arrow(103,51,277,85,{color:azul,width:2}),arrow(107,117,277,91,{color:verde,width:2}),
    s('rect',{x:284,y:69,width:12,height:40,rx:4,fill:tinta}),texto(s,290,136,'detector'),texto(s,84,172,'dos regiones del cielo')
  ]),
  'optica-anisotropa': figura('Un único campo eléctrico se alinea con el eje horizontal del cristal. El eje vertical es perpendicular.',({s,arrow})=>[
    s('rect',{x:85,y:18,width:190,height:120,rx:8,fill:azul,opacity:.10}),
    arrow(180,112,180,30,{color:verde,width:2}),arrow(101,107,260,107,{color:tinta,width:2}),
    arrow(180,107,244,107,{color:coral,width:6}),texto(s,177,163,'campo en el eje horizontal')
  ]),
  'superfluidez': figura('Dos contribuciones opuestas al flujo de masa del mismo líquido en un canal.',({s,arrow})=>[
    trazo(s,'35,41 345,41',tinta,2),trazo(s,'35,143 345,143',tinta,2),
    arrow(100,72,270,72,{color:coral,width:5}),arrow(270,115,100,115,{color:azul,width:5}),
    texto(s,190,28,'componente normal'),texto(s,190,169,'componente superfluida')
  ]),
  'fisica-de-polimeros': figura('Una cadena dibuja un zigzag. El segmento recto entre sus extremos es más corto que el contorno.',({s})=>{
    const nodos=[[45,105],[95,75],[145,105],[195,75],[245,105],[295,75]];
    return [s('line',{x1:45,y1:105,x2:295,y2:75,stroke:verde,'stroke-width':2,'stroke-dasharray':'5 5'}),
      trazo(s,nodos.map(p=>p.join(',')).join(' '),azul),nodos.map(([x,y])=>disco(s,x,y,6,coral)),texto(s,178,150,'cinco tramos de igual longitud')];
  }),
  'movimiento-browniano-langevin': figura('Tres trayectorias parten del mismo punto. Dos terminan en posiciones opuestas y una en cero.',({s,arrow})=>[
    arrow(43,83,345,83,{color:tinta,width:1}),arrow(45,147,45,19,{color:tinta,width:1}),
    trazo(s,'45,83 91,71 133,76 173,48 214,64 252,41 295,38',azul),
    trazo(s,'45,83 91,97 133,88 173,107 214,99 252,123 295,128',coral),
    trazo(s,'45,83 91,82 133,94 173,78 214,86 252,71 295,83',verde),
    texto(s,305,156,'tiempo'),texto(s,95,21,'posición')
  ]),
  'medios-porosos': figura('Dos bloques con huecos. A la izquierda tres cavidades están aisladas. A la derecha un camino conecta ambas caras.',({s})=>{
    const bloques=[30,211].map(x=>s('rect',{x,y:31,width:138,height:100,rx:7,fill:tinta,opacity:.15}));
    return [bloques,...[[60,62],[109,96],[136,56]].map(([x,y])=>disco(s,x,y,12,azul)),
      trazo(s,'212,92 239,75 261,92 291,61 319,78 348,65',verde,9),
      ...[[239,75],[261,92],[291,61],[319,78]].map(([x,y])=>disco(s,x,y,10,verde)),
      texto(s,100,156,'poros aislados'),texto(s,280,156,'poros conectados')];
  })
};
