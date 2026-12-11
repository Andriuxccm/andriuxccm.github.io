// Geometry in model coordinates keeps radii and perpendicular distances to scale.
const plane = (xmin,xmax,ymin,ymax,shapes,label) => ({
  kind:'graph', equal:true, xmin,xmax,ymin,ymax, grid:1, axes:{xlabel:'x',ylabel:'y'}, label,
  extra:({plot,s}) => shapes.map(([kind,a,b,c,d,color='blue']) => {
    const x=plot.X(a), y=plot.Y(b);
    if(kind==='p') return s('circle',{cx:x,cy:y,r:5,fill:'var(--coral)'});
    if(kind==='c') return s('circle',{cx:x,cy:y,r:Math.abs(plot.X(a+c)-x),fill:'none',stroke:'var(--'+(d||'blue')+')','stroke-width':3});
    return s('line',{x1:x,y1:y,x2:plot.X(c),y2:plot.Y(d),stroke:'var(--'+color+')','stroke-width':3});
  })
});
export const ejesDePotencia = {
  radiosIguales:plane(-6,12,-6,6,[['c',0,0,5],['c',6,0,5,'teal'],['p',0,0],['p',6,0]],'Dos circunferencias de radio 5, con centros en (0,0) y (6,0).'),
  potenciaIgual:plane(-6,11,-6,6,[['c',0,0,5],['c',6,0,Math.sqrt(13),'teal'],['l',4,-6,4,6,'violet'],['p',4,3],['p',4,-3]],'El eje radical x=4 contiene los dos puntos de corte (4,3) y (4,−3).'),
  sinCortes:plane(-2,10,-3,3,[['c',0,0,1],['c',8,0,1,'teal'],['p',0,0],['p',8,0]],'Dos circunferencias de radio 1 con sus centros separados 8 unidades.')
};
const shapes=(items,label)=>({kind:'figure',w:460,h:150,label,draw:({s})=>items.map(([shape,x,y,color])=>
  shape==='circle'?s('circle',{cx:x,cy:y,r:16,fill:'var(--'+color+')'}):s('rect',{x:x-15,y:y-15,width:30,height:30,rx:4,fill:'var(--'+color+')'}))});
export const figures={
 'formas-de-la-recta':plane(-3,7,-4,5,[['l',-2,11/3,7,-7/3],['p',2,1],['p',5,-1]],'Recta por los puntos (2,1) y (5,−1).'),
 'distancia-paralelas':plane(-3,5,0,8,[['l',-3,2,5,2],['l',-3,7,5,7,'teal'],['l',1,2,1,7,'coral']],'Segmento perpendicular entre las horizontales y=2 e y=7.'),
 'recta-circunferencia':plane(-6,6,-6,6,[['c',0,0,5],['l',-6,3,6,3,'teal'],['p',-4,3],['p',4,3]],'Una recta horizontal corta la circunferencia de radio cinco.'),
 'dos-circunferencias':plane(-6,11,-6,6,[['c',0,0,5],['c',8,0,2,'teal'],['p',0,0],['p',8,0]],'Dos circunferencias exteriores con sus centros marcados.'),
 'tangentes-circunferencia':plane(-6,6,-6,7,[['c',0,0,5],['l',0,0,3,4,'teal'],['l',-1,7,6,1.75,'coral'],['p',3,4]],'La tangente en (3,4) es perpendicular al radio.'),
 'circunferencia-tres-puntos':plane(-3,7,-2,8,[['c',2,3,Math.sqrt(13)],['p',0,0],['p',4,0],['p',0,6],['l',2,-1,2,7,'teal'],['l',-2,3,6,3,'teal']],'La intersección de las mediatrices es el centro.'),
 'antes-de-contar':shapes([['circle',110,75,'coral'],['square',225,75,'coral'],['circle',340,75,'blue']],'Un botón rojo redondo, uno rojo cuadrado y uno azul redondo.'),
 'racionalizacion':plane(-0.4,2,-0.4,2,[['l',0,0,0,Math.SQRT2],['l',0,Math.SQRT2,Math.SQRT2,Math.SQRT2],['l',Math.SQRT2,Math.SQRT2,Math.SQRT2,0],['l',Math.SQRT2,0,0,0],['l',1/Math.SQRT2,0,1/Math.SQRT2,Math.SQRT2,'coral']],'El cuadrado de área dos dividido en dos rectángulos de área uno.')
};
figures['ecuaciones-bicuadradas'] = {
  kind:'graph',label:'La curva y=x⁴−5x²+4 y sus cortes con el eje horizontal.',xmin:-2.3,xmax:2.3,ymin:-3,ymax:5,grid:1,
  axes:{xlabel:'x',ylabel:'y'},curves:[{f:x=>x**4-5*x*x+4,color:'blue'}]
};
figures['ecuaciones-radicales'] = {
  kind:'graph',label:'Las gráficas de y=√(x+5)+1 e y=4 se cortan en la solución.',xmin:-5,xmax:7,ymin:0,ymax:5,grid:1,
  axes:{xlabel:'x',ylabel:'y'},curves:[{f:x=>Math.sqrt(x+5)+1,color:'blue'},{f:()=>4,color:'teal'}]
};
figures['fracciones-algebraicas'] = {
  kind:'graph',label:'La recta y=x+1 con un punto excluido en (1,2).',xmin:-3,xmax:4,ymin:-2,ymax:5,grid:1,axes:{xlabel:'x',ylabel:'y'},
  curves:[{f:x=>x+1,color:'blue'}],extra:({s,plot})=>s('circle',{cx:plot.X(1),cy:plot.Y(2),r:6,fill:'var(--card)',stroke:'var(--blue)','stroke-width':3})
};

export const figurasTransferencia = {
  'formas-de-la-recta': plane(-1,6,-1,6,[['l',-1,5.75,6,0.5],['l',0,0,2.4,3.2,'teal'],['p',0,5],['p',4,2]],'La senda pasa por dos puntos. El segmento verde llega a ella desde el origen en perpendicular.'),
  'distancia-paralelas': plane(-4,5,-4,5,[['l',-4,3.25,5,-3.5],['l',-3,5,5,-1,'teal'],['l',0.12,0.16,1.32,1.76,'coral']],'Dos paralelas con vector normal (3,4) y un segmento perpendicular que las une.'),
  'recta-circunferencia': plane(-1,6,-2,6,[['c',2,1,2],['l',-1,5.75,6,0.5,'teal'],['p',2,1]],'Un camino recto junto a un lago circular de radio dos.'),
  'dos-circunferencias': plane(-6,12,-6,6,[['c',0,0,5],['c',6,0,5,'teal'],['p',0,0],['p',6,0]],'Dos circunferencias de igual radio cuyos centros distan seis unidades.'),
  'tangentes-circunferencia': plane(-5,6,-5,6,[['c',0,0,4],['p',4,3],['p',0,0]],'Un punto exterior y una circunferencia de radio cuatro centrada en el origen.'),
  'circunferencia-tres-puntos': plane(-2,5,-4,4,[['p',3,1],['p',2,2],['p',0,-2]],'Tres puntos del plano por los que debe pasar una circunferencia.'),
  'ecuaciones-bicuadradas': {kind:'graph',label:'Curva y=x⁴−7x²+10.',xmin:-2.7,xmax:2.7,ymin:-4,ymax:12,grid:1,axes:{xlabel:'x',ylabel:'y'},curves:[{f:x=>x**4-7*x*x+10,color:'blue'}]},
  'ecuaciones-radicales': {kind:'graph',label:'Las gráficas de y=√(2x+3) e y=x.',xmin:-2,xmax:6,ymin:-2,ymax:6,grid:1,axes:{xlabel:'x',ylabel:'y'},curves:[{f:x=>Math.sqrt(2*x+3),color:'blue'},{f:x=>x,color:'teal'}]}
};
