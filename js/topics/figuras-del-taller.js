function grupos(filas, texto, colors=['blue','teal']) {
  return {kind:'figure',w:460,h:120,label:texto,draw:({s})=>filas.flatMap((n,row)=>
    Array.from({length:n},(_,i)=>s('circle',{cx:28+28*i,cy:34+45*row,r:10,fill:'var(--'+colors[row]+')'})))};
}
function plano(n, label, shapes) {
  return {kind:'graph',label,xmin:-6*n,xmax:12*n,ymin:-6*n,ymax:6*n,equal:true,grid:2*n,axes:{xlabel:'x',ylabel:'y'},
    extra:({plot,s})=>shapes.map(([type,x,y,a,b,color])=>{
      if(type==='circle')return s('circle',{cx:plot.X(x),cy:plot.Y(y),r:Math.abs(plot.X(x+a)-plot.X(x)),fill:'none',stroke:'var(--'+(color||'blue')+')','stroke-width':3});
      if(type==='point')return s('circle',{cx:plot.X(x),cy:plot.Y(y),r:5,fill:'var(--coral)'});
      return s('line',{x1:plot.X(x),y1:plot.Y(y),x2:plot.X(a),y2:plot.Y(b),stroke:'var(--teal)','stroke-width':3});
    })};
}
export function figurasDelTaller(id,n) {
  switch(id) {
    case 'antes-de-contar':
    case 'manos-y-numeros':
      return grupos([2*n+1,n],'Cada ficha azul representa un plato. Cada ficha verde representa una cuchara.');
    case 'azar-primaria':
      return grupos([3,n],'Dos filas representan las cantidades por color. La primera fila corresponde a las bolas amarillas y la segunda a las verdes.',['amber','teal']);
    case 'recta-circunferencia':
      return plano(n,'Una recta horizontal corta la circunferencia de radio '+5*n+'.',[['circle',0,0,5*n],['line',-6*n,3*n,8*n,3*n]]);
    case 'dos-circunferencias':
      return plano(n,'Dos circunferencias de igual radio se cortan en dos puntos.',[['circle',0,0,5*n],['circle',6*n,0,5*n,null,'teal'],['point',0,0],['point',6*n,0]]);
    case 'tangentes-circunferencia':
      return plano(n,'El centro, el punto exterior y un radio perpendicular a la tangente forman un triángulo rectángulo.',[['circle',0,0,3*n],['point',5*n,0],['point',0,0],['line',0,0,1.8*n,2.4*n],['line',5*n,0,1.8*n,2.4*n]]);
    case 'circunferencia-tres-puntos':
      return {kind:'graph',label:'Tres vértices de un triángulo rectángulo.',xmin:-n,xmax:7*n,ymin:-n,ymax:9*n,equal:true,grid:n,
        points:[{x:0,y:0},{x:6*n,y:0},{x:0,y:8*n}].map(p=>({x:()=>p.x,y:()=>p.y,color:'coral'}))};
    case 'asintotas-continuidad':
      return {kind:'graph',label:'Una recta con un hueco en la abscisa '+n+'.',xmin:n-3,xmax:n+3,ymin:2*n-3,ymax:2*n+3,grid:1,
        curves:[{f:x=>x+n,color:'blue'}],extra:({s,plot})=>s('circle',{cx:plot.X(n),cy:plot.Y(2*n),r:6,fill:'var(--card)',stroke:'var(--blue)','stroke-width':3})};
    default:return undefined;
  }
}
