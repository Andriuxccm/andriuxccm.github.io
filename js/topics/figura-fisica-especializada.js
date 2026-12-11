// Cada esquema muestra la situación inicial del problema antes de desarrollar sus símbolos.
export function figuraFisicaEspecializada(id) {
  const nombres = {
    magnetohidrodinamica:'Iones y electrones en igual número. Sus flechas indican distintas velocidades hacia la derecha.',
    'optica-no-lineal':'Una sinusoide y la señal que se obtiene al elevarla al cuadrado durante dos períodos.',
    'acustica-arquitectonica':'Vista en planta: sonido directo entre dos puntos y llegada reflejada desde una pared horizontal.',
    'teoria-elasticidad':'Dos barras de igual longitud con secciones distintas bajo la misma fuerza axial.',
    'dinamica-geofluidos':'Trayectorias curvas de dos corrientes de igual rapidez. La curva azul tiene radio menor.'
  };
  return {kind:'figure',w:360,h:180,label:nombres[id],draw:({s})=>{
    const col=n=>'var(--'+n+')';
    const line=(x1,y1,x2,y2,c='ink',w=3)=>s('line',{x1,y1,x2,y2,stroke:col(c),'stroke-width':w});
    const txt=(x,y,text,c='ink')=>s('text',{x,y,fill:col(c),'font-size':14,text});
    const dot=(cx,cy,r,c)=>s('circle',{cx,cy,r,fill:col(c)});
    const arrow=(x,y,d,c)=>[line(x,y,x+d,y,c),line(x+d,y,x+d-7,y-4,c),line(x+d,y,x+d-7,y+4,c)];
    if(id==='magnetohidrodinamica')return [txt(12,46,'Iones (+)'),txt(12,114,'Electrones (−)'),...[90,160,230].flatMap(x=>[dot(x,42,7,'coral'),...arrow(x+8,42,42,'coral'),dot(x,110,5,'teal'),...arrow(x+8,110,19,'teal')])];
    if(id==='optica-no-lineal'){
      const curva=(base,fn,c)=>s('polyline',{fill:'none',stroke:col(c),'stroke-width':3,points:Array.from({length:145},(_,i)=>(44+2*i)+','+(base-24*fn(i*Math.PI/36))).join(' ')});
      return [line(40,56,340,56,'ink',1),line(40,142,340,142,'ink',1),txt(10,52,'E'),txt(10,135,'E²'),curva(56,Math.sin,'blue'),curva(142,x=>Math.sin(x)**2,'teal')];
    }
    if(id==='acustica-arquitectonica')return [line(30,42,330,42),txt(210,30,'pared'),line(60,120,300,120,'blue'),line(60,120,180,42,'teal'),line(180,42,300,120,'teal'),dot(60,120,6,'coral'),dot(300,120,6,'coral'),txt(34,150,'fuente'),txt(272,150,'oyente')];
    if(id==='teoria-elasticidad')return [s('rect',{x:55,y:45,width:175,height:14,fill:col('teal')}),s('rect',{x:55,y:98,width:175,height:28,fill:col('teal')}),...arrow(230,52,58,'coral'),...arrow(230,112,58,'coral'),txt(300,58,'F'),txt(300,118,'F'),line(52,30,52,147)];
    return [s('path',{d:'M48 128A40 40 0 0 1 88 88',fill:'none',stroke:col('blue'),'stroke-width':4}),s('path',{d:'M169 128A80 80 0 0 1 249 48',fill:'none',stroke:col('teal'),'stroke-width':4}),...arrow(88,88,36,'coral'),...arrow(249,48,36,'coral'),txt(45,155,'radio pequeño'),txt(175,155,'radio grande')];
  }};
}
