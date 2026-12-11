// Figures use the same graph engine, marks and controls as the original lessons.
const num = n => Number(n.toFixed(3)).toLocaleString('es-ES');
const curve = (f, color = 'blue', range = {}) => ({f, color, ...range});
const point = (x, y, color = 'coral', label = '') => ({
  x: typeof x === 'function' ? x : () => x,
  y: typeof y === 'function' ? y : () => y,
  color, label,
});
const slider = (min, max, step, value, label) => ({min,max,step,value,label,color:'teal'});
function graph(xmin,xmax,ymin,ymax,options) {
  return {kind:'graph',xmin,xmax,ymin,ymax,height:300,grid:1,
    axes:{xlabel:'x',ylabel:'y',xticks:1,yticks:1},...options};
}
function segment(x0,y0,x1,y1,color='teal') {
  return {color,param:{t0:0,t1:1,x:t=>x0+t*(x1-x0),y:t=>y0+t*(y1-y0)}};
}
function marks(ctx, values, height, color) {
  const {s,plot}=ctx;
  return values.map(x=>s('circle',{cx:plot.X(x),cy:plot.Y(height),r:5,fill:'var(--'+color+')'}));
}
function span({s,plot},a,b,y,color) {
  return s('line',{x1:plot.X(a),x2:plot.X(b),y1:plot.Y(y),y2:plot.Y(y),stroke:'var(--'+color+')','stroke-width':5,'stroke-linecap':'round'});
}
function bars(values, ymax, ylabel) {
  return graph(0,values.length,0,ymax,{grid:0,axes:{yticks:1,ylabel},
    extra:({s,plot})=>values.flatMap(([label,v,color],i)=>[
      s('rect',{x:plot.X(i+0.18),y:plot.Y(v),width:plot.X(i+0.82)-plot.X(i+0.18),height:plot.Y(0)-plot.Y(v),rx:3,fill:'var(--'+color+')'}),
      s('text',{x:plot.X(i+0.5),y:plot.Y(0)+22,'text-anchor':'middle',class:'tick',text:label}),
    ]),
  });
}
function shaded(a,b,f,color) {
  return ({s,plot})=>{
    const xy=[[plot.X(a),plot.Y(0)]];
    for(let i=0;i<=80;i++) {
      const x=a+(b-a)*i/80;
      xy.push([plot.X(x),plot.Y(f(x))]);
    }
    xy.push([plot.X(b),plot.Y(0)]);
    return s('polygon',{points:xy.map(p=>p.join(',')).join(' '),fill:'var(--'+color+')',opacity:0.23});
  };
}
const circle = (cx,cy,r) => ({color:'blue',param:{t0:0,t1:2*Math.PI,x:t=>cx+r*Math.cos(t),y:t=>cy+r*Math.sin(t)}});
const axesMinutes={xlabel:'Tiempo',ylabel:'Cantidad',xticks:1,yticks:5};

export const secundariaFiguras = {
  'enteros-intervalos': {
    'unidad-1': graph(-5,5,-1,2,{axes:{xticks:1},grid:0,params:{x:slider(-3,2,1,-3,'Planta actual')},
      points:[point(-3,0,'blue'),point(p=>p.x,0,'coral')],extra:c=>span(c,-3,c.p.x,0,'teal'),
      readout:p=>'Desde −3 hasta '+num(p.x)+' hay '+num(p.x+3)+' plantas.'}),
    'unidad-2': graph(-1,11,-1,3,{axes:{xticks:1},grid:0,extra:c=>[
      span(c,0,8,2,'blue'),span(c,5,10,1,'teal'),...marks(c,[0],2,'blue'),...marks(c,[10],1,'teal'),
      ...[[8,2,'blue'],[5,1,'teal']].map(([x,y,color])=>c.s('circle',{cx:c.plot.X(x),cy:c.plot.Y(y),r:6,fill:'var(--card)',stroke:'var(--'+color+')','stroke-width':2}))],
      readout:()=>'Arriba, temperaturas admisibles para la máquina. Abajo, temperaturas admisibles para la pieza. Un extremo hueco queda excluido.'}),
  },
  'errores-medicion': {
    'unidad-2': graph(3,3.4,-1,2,{axes:{xticks:0.05},grid:0,params:{x:slider(3.05,3.35,0.01,3.15,'Medida antes de redondear')},points:[point(p=>p.x,0)],readout:p=>'Medición '+num(p.x)+' m · pantalla '+num(Math.floor(p.x*10+0.50000001)/10)+' m'}),
  },
  'porcentajes-modelos': {
    'unidad-3': graph(0,10,0,32,{grid:0,axes:{xlabel:'GB',ylabel:'Euros',xticks:1,yticks:5},curves:[curve(x=>6+2*x),curve(x=>3*x,'teal')],params:{g:slider(0,10,1,2,'Consumo (GB)')},points:[point(p=>p.g,p=>6+2*p.g,'blue'),point(p=>p.g,p=>3*p.g,'teal')],readout:p=>'Con cuota fija: '+num(6+2*p.g)+' €. Sin cuota fija: '+num(3*p.g)+' €.'}),
  },
  'sistemas-metodos': {
    'unidad-2': graph(0,10,0,26,{grid:0,axes:{xlabel:'Consumo',ylabel:'Coste',xticks:1,yticks:4},curves:[curve(x=>4+2*x),curve(x=>10+x,'teal')],params:{x:slider(0,10,1,1,'Consumo')},points:[point(p=>p.x,p=>4+2*p.x,'blue'),point(p=>p.x,p=>10+p.x,'teal')],readout:p=>'Costes: '+num(4+2*p.x)+' y '+num(10+p.x)+'.'}),
  },
  'sistemas-inecuaciones': {
    'unidad-2': graph(-3,4,-4,8,{curves:[curve(x=>(x-2)*(x+1))],params:{x:slider(-3,4,0.25,0,'Abscisa')},points:[point(p=>p.x,p=>(p.x-2)*(p.x+1))],readout:p=>'Producto de los factores: '+num((p.x-2)*(p.x+1))+'.'}),
    'unidad-3': graph(0,9,0,9,{curves:[curve(x=>8-x),curve(()=>2,'teal')],under:shaded(0,6,x=>8-x,'blue'),extra:({s,plot})=>s('polygon',{points:[[0,2],[6,2],[0,8]].map(([x,y])=>plot.X(x)+','+plot.Y(y)).join(' '),fill:'var(--teal)',opacity:0.3}),readout:()=>'La zona más oscura cumple las dos restricciones dentro del primer cuadrante.'}),
  },
  'geometria-razonamiento': {
    'unidad-1': graph(-0.5,6.5,-0.5,4.5,{equal:true,axes:false,grid:0,curves:[segment(0,0,6,0,'blue'),segment(6,0,0,4,'blue'),segment(0,4,0,0,'blue'),segment(0,8/3,4,0)],points:[point(0,0,'blue','A'),point(6,0,'blue','B'),point(0,4,'blue','C'),point(4,0,'teal','D'),point(0,8/3,'teal','E')]}),
  },
  'estadistica-agrupada': {
    'unidad-1': graph(0,30,0,3,{axes:{xlabel:'Clase',ylabel:'Densidad',xticks:10,yticks:1},grid:0,extra:({s,plot})=>[[0,10,2,'blue'],[10,30,1,'teal']].map(([a,b,y,c])=>s('rect',{x:plot.X(a),y:plot.Y(y),width:plot.X(b)-plot.X(a),height:plot.Y(0)-plot.Y(y),fill:'var(--'+c+')',opacity:0.6})),readout:()=>'La base mide 10 unidades en la primera clase y 20 en la segunda.'}),
  },
  'eleccion-modelos': {
    'unidad-1':graph(0,3.5,0,30,{grid:0,axes:axesMinutes,points:[[0,3],[1,6],[2,12],[3,24]].map(([x,y])=>point(x,y,'blue')),readout:()=>'Observaciones en cuatro instantes consecutivos.'}),
  },
  'sistemas-no-lineales': {
    'unidad-1':graph(-3,3,-2,7,{curves:[curve(x=>x*x),curve(x=>x+2,'teal')],readout:()=>'Parábola y=x² y recta y=x+2.'}),
    'unidad-3':graph(-4,4,-4,8,{params:{k:slider(-3,3,0.25,-2,'Ordenada k')},curves:[curve(x=>x*x),curve((x,p)=>2*x+p.k,'teal')],readout:p=>'Compara y=x² con y=2x+('+num(p.k)+').'}),
  },
  'complejos-polares': {
    'unidad-1':graph(-2,2,-2,2,{equal:true,axes:{xlabel:'Real',ylabel:'Imaginaria',xticks:1,yticks:1},points:[point(-1,1,'coral','−1+i')],curves:[segment(0,0,-1,1)]}),
    'unidad-3':graph(-2.5,2.5,-2.5,2.5,{equal:true,curves:[circle(0,0,2)],points:[Math.PI/3,Math.PI,5*Math.PI/3].map(t=>point(2*Math.cos(t),2*Math.sin(t),'teal')),readout:()=>'Todos los puntos quedan a la misma distancia del origen.'}),
  },
  'trigonometria-ambigua': {
    'unidad-1':graph(-1.5,1.5,-1.5,1.5,{equal:true,curves:[circle(0,0,1),curve(()=>0.5,'teal')],points:[point(Math.sqrt(3)/2,0.5),point(-Math.sqrt(3)/2,0.5)],readout:()=>'La altura de ambos puntos en la circunferencia unidad es 1/2.'}),
  },
  'asintotas-continuidad': {
    'unidad-2':graph(-6,6,-6,6,{curves:[curve(x=>x,'muted',{dash:true}),curve(x=>x+1/x,'blue',{to:-0.05}),curve(x=>x+1/x,'blue',{from:0.05})],readout:()=>'La línea discontinua representa y=x.'}),
  },
  'derivacion-teoremas': {
    'unidad-3':graph(0,3.5,-1,11,{curves:[curve(x=>x*x),curve(x=>4*x-3,'teal',{from:1,to:3}),curve((x,p)=>2*p.c*(x-p.c)+p.c*p.c,'coral')],params:{c:slider(1,3,0.1,1.5,'Punto de tangencia')},points:[point(1,1,'teal'),point(3,9,'teal'),point(p=>p.c,p=>p.c*p.c,'coral')],readout:p=>'Pendiente secante: 4. Pendiente tangente: '+num(2*p.c)+'.'}),
  },
  'tecnicas-integracion': {
    'unidad-5':graph(-1.2,1.2,-1.2,1.2,{curves:[curve(x=>x)],under:c=>[shaded(-1,0,x=>x,'coral')(c),shaded(0,1,x=>x,'teal')(c)],readout:()=>'Las regiones tienen la misma superficie y se encuentran a lados opuestos del eje.'}),
  },
  'geometria-espacio': {
    'unidad-4':graph(-1,3,-3,5,{equal:true,axes:{xlabel:'x',ylabel:'z',xticks:1,yticks:1},curves:[curve(()=>1,'blue'),segment(1,4,1,-2)],points:[point(1,4,'coral','P'),point(1,1,'teal','H'),point(1,-2,'coral','P′')],readout:()=>'Corte a y=2. El plano z=1 aparece como una recta horizontal.'}),
  },
  'probabilidad-aproximaciones':{
    'unidad-1':bars([['Fracaso',0.7,'blue'],['Éxito',0.3,'teal']],1,'Probabilidad'),
  },
  'estadistica-bidimensional':{
    'unidad-2':graph(0,4,0,6,{points:[point(1,2),point(2,2),point(3,5),point(2,3,'teal','Media')],curves:[curve(()=>3,'muted',{dash:true})]}),
  },
  'intervalos-muestra':{
    'unidad-1':graph(1,145,0,13,{grid:0,axes:{xlabel:'Tamaño n',ylabel:'Error estándar',xticks:12,yticks:2},curves:[curve(x=>12/Math.sqrt(x))],params:{n:slider(1,144,1,36,'Tamaño muestral')},points:[point(p=>p.n,p=>12/Math.sqrt(p.n))],readout:p=>'σ/√n = '+num(12/Math.sqrt(p.n))+'.'}),
  },
  'optimos-regiones':{
    'unidad-1':graph(0,7,0,7,{curves:[curve(x=>6-x,'teal',{from:0,to:6}),curve((x,p)=>p.b/2-x,'coral',{dash:true})],under:shaded(0,6,x=>6-x,'teal'),params:{b:slider(0,14,1,4,'Beneficio')},readout:p=>'La recta discontinua une combinaciones con beneficio '+p.b+'.'}),
  },
  'modelos-sociales':{
    'unidad-1':graph(0,20,-100,55,{grid:0,axes:{xlabel:'Unidades',ylabel:'Beneficio',xticks:2,yticks:20},curves:[curve(x=>-x*x+16*x-15)],params:{q:slider(0,20,1,4,'Unidades vendidas')},points:[point(p=>p.q,p=>-p.q*p.q+16*p.q-15)],readout:p=>'Beneficio = '+num(-p.q*p.q+16*p.q-15)+'.'}),
  },
  'planificacion-redes':{
    'unidad-1':graph(0,8,-0.5,3.5,{grid:0,axes:{xlabel:'Días',xticks:1},extra:c=>[span(c,0,3,3,'blue'),span(c,0,5,2,'teal'),span(c,5,7,1,'coral'),...[[0.25,3,'A'],[0.25,2,'B'],[5.25,1,'C']].map(([x,y,t])=>c.s('text',{x:c.plot.X(x),y:c.plot.Y(y)-8,class:'tick',text:t}))],readout:()=>'Las tareas A y B comienzan juntas. C espera a que acaben ambas.'}),
  },
  'repartos-elecciones':{
    'unidad-2':bars([['A',41,'blue'],['B',35,'teal'],['C',24,'coral']],50,'Votos'),
  },
  'operaciones-radicales':{
    'unidad-3':graph(-4,4,-1,5,{curves:[curve(x=>Math.sqrt(x*x))],params:{x:slider(-4,4,0.5,-3,'Valor de x')},points:[point(p=>p.x,p=>Math.sqrt(p.x*p.x))],readout:p=>'x² = '+num(p.x*p.x)+'; √(x²) = '+num(Math.abs(p.x))+'.'}),
  },
  'exponenciales-ecuaciones':{
    'unidad-3':graph(-2,3.4,0,75,{grid:0,axes:{xlabel:'Tiempo',ylabel:'Lectura',xticks:1,yticks:10},curves:[curve(x=>10+2*3**x),curve(()=>40,'teal'),curve(()=>10,'muted',{dash:true})],readout:()=>'La horizontal superior es el objetivo de 40 y la inferior es el nivel de fondo.'}),
  },
  'volumenes-secciones':{
    'unidad-2':graph(-3.5,3.5,-0.5,6.5,{equal:true,grid:0,axes:false,curves:[segment(0,6,-3,0,'blue'),segment(0,6,3,0,'blue'),segment(-3,0,3,0,'blue')],params:{h:slider(0,6,0.25,3,'Distancia desde el vértice')},extra:c=>span(c,-c.p.h/2,c.p.h/2,6-c.p.h,'coral'),readout:p=>'Corte axial: diámetro de la sección '+num(p.h)+'; diámetro de la base 6.'}),
  },
  'trigonometria-terreno':{
    'unidad-1':graph(-0.8,4,-0.8,5,{equal:true,grid:0,axes:false,curves:[segment(0,0,3,0,'muted'),segment(3,0,3,4,'teal'),segment(0,0,3,4,'coral')],points:[point(0,0,'blue','θ'),point(3,4,'coral')],readout:()=>'Escalera: 5 m. Altura de la ventana: 4 m. El ángulo marcado está en el suelo.'}),
  },
  'proyecciones-simetrias':{
    'unidad-2':graph(-2,5,-2,6,{equal:true,curves:[curve(x=>x+2),segment(3,1,-1,5)],points:[point(3,1,'coral','P'),point(1,3,'teal','H'),point(-1,5,'coral','P′')],readout:()=>'El eje de simetría pasa por el punto medio del segmento PP′.'}),
  },
  'progresiones-inversas':{
    'unidad-1':graph(0,8,0,35,{grid:0,axes:{xlabel:'Fila',ylabel:'Asientos',xticks:1,yticks:5},points:[point(3,18,'teal'),point(7,30,'teal')],readout:()=>'Los cuatro saltos entre las filas observadas tienen el mismo tamaño.'}),
  },
  'muestreo-azar':{
    'unidad-2':bars([['Rojas antes',3,'coral'],['Azules antes',2,'blue'],['Rojas después',2,'coral'],['Azules después',2,'blue']],4,'Bolas'),
  },
};
