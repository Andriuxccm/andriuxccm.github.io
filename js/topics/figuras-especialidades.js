const ink='var(--ink)',blue='var(--blue)',coral='var(--coral)',teal='var(--teal)';
function dibujo(label,draw) {
  return {kind:'figure',w:460,h:190,label,draw:({s})=>{
    const linea=(x1,y1,x2,y2,color=ink,grosor=3)=>s('line',{x1,y1,x2,y2,stroke:color,'stroke-width':grosor});
    const punto=(x,y,r,color)=>s('circle',{cx:x,cy:y,r,fill:color});
    const texto=(x,y,text)=>s('text',{x,y,text,'text-anchor':'middle',fill:ink,'font-size':15});
    const trazo=(d,color)=>s('path',{d,fill:'none',stroke:color,'stroke-width':3});
    return draw({s,linea,punto,texto,trazo});
  }};
}
export const optica_cuantica=dibujo('Una fuente emite un fotón hacia un divisor. Las dos salidas posibles terminan en detectores A y B.',({linea,punto,texto})=>[
  punto(48,108,10,coral),linea(64,108,217,108,coral),linea(205,128,245,88,blue,7),
  linea(226,108,382,108,teal),linea(226,104,226,35,teal),punto(392,108,11,teal),punto(226,25,11,teal),
  texto(53,150,'fuente'),texto(227,151,'divisor'),texto(391,146,'A'),texto(260,30,'B')
]);
export const astroparticulas=dibujo('Un mensajero neutro sigue un camino recto. Para comparar, un mensajero cargado del mismo origen alcanza otro punto siguiendo una trayectoria curvada.',({linea,punto,texto,trazo})=>[
  punto(38,117,10,coral),linea(49,117,385,117,teal),trazo('M49 117 Q175 122 245 75 T389 35',blue),
  punto(389,117,7,teal),punto(389,35,7,blue),texto(50,150,'fuente'),texto(313,145,'neutro'),texto(281,38,'con carga')
]);
export const relatividad_numerica=dibujo('Tres cortes espaciales sucesivos. A la izquierda se asignan las mismas etiquetas espaciales a las líneas verticales. Las líneas azules muestran otra elección de etiquetas entre cortes.',({linea,texto})=>[
  ...[42,87,132].map(y=>linea(48,y,404,y,ink,2)),
  ...[83,116,149].map(x=>linea(x,42,x,132,teal)),
  ...[240,275,310].map(x=>linea(x+36,42,x,132,blue)),
  texto(421,46,'t₂'),texto(421,92,'t₁'),texto(421,137,'t₀'),
  texto(118,164,'etiquetas fijas'),texto(300,164,'etiquetas desplazadas')
]);
export const fenomenos_criticos=dibujo('Dos filas de ocho espines tienen cuatro flechas hacia arriba y cuatro hacia abajo. Una fila muestra dos grupos y la otra alterna.',({linea,texto,trazo})=>[
  ...[[1,1,1,1,-1,-1,-1,-1],[1,-1,1,-1,1,-1,1,-1]].flatMap((fila,j)=>fila.flatMap((signo,i)=>{
    const x=56+i*47,y=60+j*72, extremo=y-signo*17, color=signo>0?blue:coral;
    return [linea(x,y+signo*15,x,extremo,color,4),trazo('M'+(x-6)+' '+(extremo+signo*9)+'l6 '+(-signo*9)+' 6 '+(signo*9),color)];
  })),texto(226,178,'arriba = +1     abajo = −1')
]);
export const astronomia_observacional=dibujo('Diagrama sin escala de dos observaciones desde lados opuestos de la órbita. Las líneas de visión atraviesan la estrella cercana y continúan hasta diferentes posiciones del fondo.',({linea,punto,texto})=>[
  linea(80,151,344,31,blue),linea(344,151,80,31,teal),linea(55,31,370,31,ink,1),
  punto(80,151,8,blue),punto(344,151,8,teal),punto(212,91,9,coral),
  texto(208,18,'fondo lejano'),texto(271,95,'estrella'),texto(85,179,'posición A'),texto(342,179,'posición B')
]);
export const fotonica_guiada=dibujo('Un rayo de luz recorre el núcleo de una guía rebotando en las interfaces superior e inferior. La perpendicular a la interfaz superior se indica en el primer rebote.',({s,linea,trazo,texto})=>[
  s('rect',{x:20,y:48,width:420,height:82,fill:blue,opacity:.13}),linea(20,48,440,48,teal),linea(20,130,440,130,teal),
  trazo('M22 104L125 48 268 130 411 48',coral),linea(125,29,125,94,ink,1.3),
  texto(174,30,'normal'),texto(340,92,'núcleo'),texto(228,161,'revestimiento')
]);
