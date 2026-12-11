const dots = (count, y, color, {plot,s}) => Array.from({length:count}, (_,i) =>
  s('circle',{cx:plot.X(i+1),cy:plot.Y(y),r:10,fill:'var(--'+color+')'}));

const numberPairs = {
  type:'interactive', title:'Un gorro para cada muñeco',
  prompt:'La fila azul representa cinco muñecos. Añade o quita gorros en la fila de abajo hasta que cada muñeco tenga pareja.',
  widget:{kind:'graph',xmin:0,xmax:9,ymin:0,ymax:3,axes:false,height:185,
    params:{n:{value:2,min:0,max:8,step:1,label:'Gorros',color:'teal'}},
    extra:ctx=>[...dots(5,2,'blue',ctx),...dots(ctx.p.n,1,'teal',ctx)],
    readout:p=>'Muñecos: 5 · Gorros: '+p.n, goal:p=>p.n===5,solution:{n:5},hint:'Mira qué muñecos siguen sin gorro. Añade uno por cada hueco.'},
  explain:'Cada ficha de arriba queda delante de una ficha de abajo. Hay cinco parejas y no sobra ningún gorro.'};

const tangent = {
  type:'interactive',title:'Del corte a la tangencia',prompt:'Sube la recta horizontal desde el centro hasta que toque la circunferencia de radio tres en un único punto.',
  widget:{kind:'graph',xmin:-5,xmax:5,ymin:-4,ymax:5,equal:true,grid:1,axes:{xlabel:'x',ylabel:'y'},
    params:{b:{min:0,max:4,value:0,step:0.25,label:'Altura de la recta',color:'teal'}},
    curves:[{f:(x,p)=>p.b,color:'teal'}],
    extra:({plot,s})=>s('circle',{cx:plot.X(0),cy:plot.Y(0),r:plot.X(3)-plot.X(0),fill:'none',stroke:'var(--blue)','stroke-width':3}),
    readout:p=>'Distancia del centro a la recta: '+p.b.toLocaleString('es-ES'),goal:p=>p.b===3,solution:{b:3},hint:'Compara la altura de la recta con el radio. Por encima de la circunferencia ya no hay contacto.'},
  explain:'Con y=3 queda x²=9−3²=0. Solo se obtiene (0,3). Antes había dos cortes y después no queda ninguno.'};

const tolerance = {
  type:'interactive',title:'Encierra todas las oscilaciones',prompt:'La sucesión alterna entre 1/n y −1/n. Haz que todos los términos desde el índice N queden estrictamente dentro de la banda de radio 0,25. Elige el menor N posible.',
  widget:{kind:'graph',xmin:0,xmax:11,ymin:-1.1,ymax:1.1,gridX:1,gridY:0.25,axes:{xlabel:'n',ylabel:'valor'},
    params:{n:{min:1,max:10,value:1,step:1,label:'Primer índice de la cola'}},
    curves:[{f:()=>0.25,color:'teal'},{f:()=>-0.25,color:'teal'}],
    extra:({p,plot,s})=>Array.from({length:10},(_,i)=>s('circle',{cx:plot.X(i+1),cy:plot.Y((-1)**(i+1)/(i+1)),r:5,fill:i+1>=p.n?'var(--blue)':'var(--ink-3)'})),
    goal:p=>p.n===5,solution:{n:5},hint:'Para n=4 el punto cae en el borde. Después, el valor absoluto 1/n sigue disminuyendo.'},
  explain:'Para n=4 se alcanza exactamente 0,25. Desde n=5 se cumple 1/n≤1/5<0,25, incluso más allá de los puntos dibujados.'};

const risk = {
  type:'interactive',title:'Ajusta una prima pura',prompt:'Se pagarán 100 unidades con probabilidad 0,06 y cero en los demás casos. Ajusta la prima para que el saldo medio por contrato, antes de gastos, sea cero.',
  widget:{kind:'graph',xmin:0,xmax:11,ymin:-7,ymax:6,grid:1,axes:{xlabel:'prima',ylabel:'saldo medio'},
    params:{v:{min:0,max:10,value:2,step:1,label:'Prima'}},curves:[{f:x=>x-6,color:'teal'}],
    points:[{x:p=>p.v,y:p=>p.v-6,color:'coral'}],readout:p=>'Prima: '+p.v+' · Saldo medio: '+(p.v-6),
    goal:p=>p.v===6,solution:{v:6},hint:'Imagina cien contratos y calcula cuántos pagos de cien se esperan.'},
  explain:'El coste esperado es 0,06 × 100 = 6. Cobrar 6 equilibra la media. En una cartera pequeña el saldo observado puede ser positivo o negativo.'};

export const practicasManipulables = {
  'antes-de-contar':numberPairs,'recta-circunferencia':tangent,'grado-analisis-real':tolerance,'actuarial':risk
};
