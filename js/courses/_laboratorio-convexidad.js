const plano = {kind:'graph',equal:true,xmin:-1,xmax:7,ymin:-1,ymax:5,grid:1,axes:{xlabel:'x',ylabel:'y'}};
const parametro = (label,min,max,step,value) => ({label,min,max,step,value,color:'teal'});
const punto = (x,y,label,color='blue') => ({x:()=>x,y:()=>y,label,color});
function region(vertices) {
  return ({plot,s}) => [s('polygon',{
    points:vertices.map(([x,y])=>[plot.X(x),plot.Y(y)].join(',')).join(' '),
    fill:'var(--blue-soft)',stroke:'var(--blue)','stroke-width':2
  })];
}

export const laboratorioConvexo = {
  segmentos:[{
    type:'interactive',title:'Haz pasar una cuerda por el clavo',
    prompt:'El vértice C está en (0,2). Desliza el extremo de la cuerda por la base hasta que la cuerda pase por P=(1,1).',
    widget:{...plano,params:{x:parametro('Posición en la base',0,4,.25,4)},
      under:region([[0,0],[4,0],[0,2]]),curves:[{param:{t0:0,t1:1,x:(t,p)=>t*p.x,y:t=>2*(1-t)},color:'teal'}],
      points:[punto(0,2,'C'),punto(1,1,'P','coral'),{x:p=>p.x,y:()=>0,label:'D',color:'teal'}],
      readout:p=>'El extremo D está en ('+p.x+'; 0).',goal:p=>p.x===2,solution:{x:2},
      hint:'P está a media altura. A esa altura la cuerda ha recorrido la mitad del desplazamiento horizontal.'},
    explain:'Con D=(2,0), el punto medio de CD es ((0+2)/2,(2+0)/2)=(1,1). Basta un segmento así para demostrar que P pertenece a la envolvente.'
  }],
  pesos:[{
    type:'interactive',title:'Construye la mezcla',
    prompt:'Los pesos en B y C mueven el punto P en horizontal y vertical. Ajusta ambos para colocar P sobre la estrella (2,1). El peso que sobra corresponde a A.',
    widget:{...plano,params:{b:parametro('Peso de B',0,1,.25,0),c:parametro('Peso de C',0,1,.25,.25)},
      under:region([[0,0],[4,0],[0,4]]),
      points:[punto(0,0,'A'),punto(4,0,'B'),punto(0,4,'C'),punto(2,1,'★','coral'),{x:p=>4*p.b,y:p=>4*p.c,label:'P',color:'teal'}],
      readout:p=>'Peso de A = '+(1-p.b-p.c)+(p.b+p.c>1?' · La mezcla queda fuera del triángulo.':''),
      goal:p=>p.b===.5 && p.c===.25,solution:{b:.5,c:.25},hint:'B aporta 4b a la coordenada horizontal. C aporta 4c a la vertical.'},
    explain:'Dos unidades hacia la derecha requieren b=1/2 y una hacia arriba requiere c=1/4. El cuarto restante recae en A. Los tres pesos suman 1.'
  }],
  semiplanos:[{
    type:'interactive',title:'Encuentra el cruce de dos vallas',
    prompt:'Desliza P por la valla vertical x=2 hasta situarlo también en el borde x+2y=6.',
    widget:{...plano,params:{y:parametro('Altura de P',0,4,.25,0)},
      under:region([[0,0],[2,0],[2,2],[0,3]]),curves:[{f:x=>(6-x)/2,color:'blue'},{param:{t0:0,t1:4,x:()=>2,y:t=>t},color:'teal'}],
      points:[{x:()=>2,y:p=>p.y,label:'P',color:'coral'}],readout:p=>'En P, x+2y = '+(2+2*p.y),
      goal:p=>p.y===2,solution:{y:2},hint:'De las seis unidades permitidas, x ya ocupa dos. Cada paso vertical añade otras dos.'},
    explain:'En P=(2,2) ambas vallas se tocan. En (2,1) se cumple la desigualdad, pero solo una valla pasa por ese punto.'
  }],
  separacion:[{
    type:'interactive',title:'Encuentra una barrera con margen',
    prompt:'Desplaza la recta x+y=k hasta dejar el triángulo azul y el punto coral en lados opuestos, sin que la recta toque ninguno.',
    widget:{...plano,params:{k:parametro('Valor de k',2,8,.25,4)},under:region([[0,0],[5,0],[1,3]]),
      curves:[{f:(x,p)=>p.k-x,color:'teal'}],points:[punto(4,3,'P','coral')],readout:p=>'La recta tiene ecuación x+y='+p.k,
      goal:p=>p.k>5 && p.k<7,solution:{k:6},hint:'Compara el mayor valor de x+y dentro del triángulo con el valor que da P. Los dos extremos deben quedar excluidos.'},
    explain:'El máximo sobre el triángulo es 5 y en P vale 7. Cualquier k estrictamente entre esos números deja un margen por ambos lados.'
  }],
  reticula:[{
    type:'numeric',title:'Cuenta antes de aplicar la fórmula',
    prompt:'Cada punto representa un cruce de coordenadas enteras. ¿Cuántos puntos distintos quedan sobre el contorno azul?',
    widget:{...plano,under:region([[0,0],[4,0],[4,3],[0,3]]),
      points:Array.from({length:20},(_,i)=>punto(i%5,Math.floor(i/5),'', 'teal'))},
    answer:14,wrong:[{v:4,why:'Las cuatro esquinas cuentan, y entre ellas hay puntos en los tramos rectos.'},{v:18,why:'Si recorres cada lado por separado cuentas cada esquina dos veces. Resta las cuatro repeticiones.'}],
    explain:'Hay cinco puntos abajo y cinco arriba. Cada lado vertical añade dos más entre sus esquinas. En total 5+5+2+2=14.'
  }]
};
