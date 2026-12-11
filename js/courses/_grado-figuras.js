// Cada control modifica los datos del problema y actualiza la figura y su lectura.
const decimal = x => Number(x.toFixed(3)).toLocaleString('es-ES');
const slider = (label, min, max, step, value) => ({label,min,max,step,value,color:'teal'});
const valueAt = value => typeof value === 'function' ? value : () => value;
const point = (x,y,label='',color='coral') => ({x:valueAt(x),y:valueAt(y),label,color});
const line = (f,color='blue',extra={}) => ({f,color,...extra});
const segment = (x1,y1,x2,y2,color='teal') => ({
  color,param:{t0:0,t1:1,
    x:(t,p)=>valueAt(x1)(p)*(1-t)+valueAt(x2)(p)*t,
    y:(t,p)=>valueAt(y1)(p)*(1-t)+valueAt(y2)(p)*t}
});
const circle = radius => ({color:'blue',param:{t0:0,t1:2*Math.PI,
  x:(t,p)=>radius(p)*Math.cos(t),y:(t,p)=>radius(p)*Math.sin(t)}});
const graph = (title,xmin,xmax,ymin,ymax,options) => ({
  kind:'graph',title,xmin,xmax,ymin,ymax,height:300,grid:1,...options
});
function shade({s,plot},vertices,color='teal') {
  return s('polygon',{points:vertices.map(([x,y])=>plot.X(x)+','+plot.Y(y)).join(' '),
    fill:'var(--'+color+')',opacity:0.22});
}
const range = n => Array.from({length:n},(_,i)=>i);
function series(n,term) {
  return range(n).reduce((sum,i)=>sum+term(i+1),0);
}
const chords = [[0,0,2,0],[2,0,1,1.5],[1,1.5,0,0],[1,1.5,3.8,0]];
const letters = ['A','B','C','D'];
const stations = [[0,0],[2,0],[1,1.5],[3.8,0]];
const lattice = [[0,0],[1,0],[0,1],[1,1],[2,0],[0,2],[2,1],[1,2],[2,2]];
export const gradoFiguras = {
  'puente-demostraciones': {
    'unidad-4': graph('Los primeros impares forman cuadrados',-0.1,7.1,-0.1,7.1,{equal:true,maxWidth:375,grid:false,axes:false,
      params:{n:slider('Número de filas',1,7,1,3)},extra:ctx=>range(ctx.p.n).flatMap(i=>range(ctx.p.n).map(j=>
        shade(ctx,[[i+.06,j+.06],[i+.94,j+.06],[i+.94,j+.94],[i+.06,j+.94]],Math.max(i,j)===ctx.p.n-1?'coral':'blue'))),
      readout:({n})=>'El borde nuevo contiene **'+(2*n-1)+'** casillas. El cuadrado completo contiene **'+(n*n)+'**.'})
  },
  'grado-logica': {
    'unidad-1': graph('Clases de congruencia en la recta',-6.5,6.5,-1,1.3,{axes:{xticks:1,yticks:0},grid:false,height:185,
      params:{r:slider('Resto módulo 3',0,2,1,2)},extra:({s,plot,p})=>range(13).map(i=>{
        const x=i-6,match=((x%3)+3)%3===p.r;
        return s('circle',{cx:plot.X(x),cy:plot.Y(0),r:match?8:4,fill:match?'var(--coral)':'var(--ink-3)'});
      }),readout:({r})=>'En esta ventana tienen resto '+r+' los enteros **'+range(13).map(i=>i-6).filter(x=>((x%3)+3)%3===r).join(', ')+'**.'})
  },
  'grado-combinatoria': {
    'unidad-2': graph('Parejas de sumandos y coeficientes',-.6,2.7,-.6,2.7,{equal:true,maxWidth:330,axes:{xlabel:'a',ylabel:'b'},
      params:{k:slider('Suma buscada',0,4,1,3)},extra:({s,plot,p})=>lattice.map(([a,b])=>
        s('circle',{cx:plot.X(a),cy:plot.Y(b),r:a+b===p.k?10:4,fill:a+b===p.k?'var(--coral)':'var(--ink-3)'})),
      readout:({k})=>'Parejas de suma '+k+': **'+lattice.filter(([a,b])=>a+b===k).map(([a,b])=>'('+a+', '+b+')').join(', ')+'**.'})
  },
  'grado-grafos': {
    'unidad-1': graph('Retirar una arista del grafo',-.5,4.5,-.5,2.1,{axes:false,grid:false,
      params:{k:slider('Arista que se retira (0 = ninguna)',0,4,1,0)},points:stations.map(([x,y],i)=>point(x,y,letters[i],'blue')),
      extra:({p,s,plot})=>chords.flatMap(([a,b,c,d],i)=>p.k===i+1?[]:[s('line',{x1:plot.X(a),y1:plot.Y(b),x2:plot.X(c),y2:plot.Y(d),stroke:'var(--teal)','stroke-width':4})]),
      readout:({k})=>(k?'Se retira **'+['','AB','BC','CA','CD'][k]+'**. ':'Se mantienen las cuatro aristas. ')+(k===4?'D queda aislado y hay dos componentes.':'Todos los vértices siguen conectados.')})
  },
  'grado-lineal': {
    'unidad-3': graph('Sumar componentes en una base oblicua',-4,6,-5,5,{equal:true,maxWidth:400,
      params:{a:slider('Coeficiente de (1,1)',0,3,1,3),b:slider('Coeficiente de (1,−1)',-1,2,1,1)},
      curves:[segment(0,0,p=>p.a,p=>p.a),segment(p=>p.a,p=>p.a,p=>p.a+p.b,p=>p.a-p.b,'coral')],
      points:[point(p=>p.a+p.b,p=>p.a-p.b,'v','blue')],
      readout:({a,b})=>'Con coordenadas de base ('+a+', '+b+'), el vector en ejes cartesianos es **('+(a+b)+', '+(a-b)+')**.'})
  },
  'grado-ortonormal': {
    'unidad-1': graph('Quitar la proyección horizontal',-1,4,-.7,3.1,{equal:true,maxWidth:395,
      params:{v:slider('Componente vertical del segundo vector',0,2,.25,1)},
      curves:[segment(0,0,1,0),segment(0,0,1,p=>p.v,'blue'),segment(1,0,1,p=>p.v,'coral')],
      points:[point(1,p=>p.v,'v')],readout:({v})=>'De (1, '+decimal(v)+') se resta (1, 0). Queda **(0, '+decimal(v)+')**.'+(v===0?' El resto es cero.':' El resto es perpendicular a (1,0).')})
  },
  'grado-analisis-real': {
    'unidad-4': graph('Aproximación lineal de la exponencial',0,1.1,.8,3.2,{grid:.2,axes:{xticks:.2,yticks:.5},
      params:{x:slider('Punto de aproximación',0,1,.05,.1)},curves:[line(Math.exp),line(x=>1+x,'teal')],
      points:[point(p=>p.x,p=>Math.exp(p.x),'exp'),point(p=>p.x,p=>1+p.x,'','teal')],
      readout:({x})=>'Exponencial **'+decimal(Math.exp(x))+'**, recta **'+decimal(1+x)+'**, diferencia **'+decimal(Math.exp(x)-1-x)+'**.'})
  },
  'grado-series': {
    'unidad-1': graph('Oscilación de las sumas parciales alternadas',0,15,.4,1.05,{grid:1,gridY:.1,axes:{xlabel:'Términos',xticks:2,yticks:.1},
      params:{n:slider('Número de términos',1,15,1,4)},curves:[line(()=>Math.LN2,'teal',{dash:true})],
      extra:({s,plot,p})=>range(p.n).map(i=>s('circle',{cx:plot.X(i+1),cy:plot.Y(series(i+1,k=>(k%2?1:-1)/k)),r:4.5,fill:'var(--blue)'})),
      readout:({n})=>'Suma parcial **'+decimal(series(n,k=>(k%2?1:-1)/k))+'**. Cota del error: **1/'+(n+1)+'**. La línea marca ln(2).'})
  },
  'grado-multidimensional': {
    'unidad-1': graph('Dos caminos hacia el origen',-1,1,-1,1,{grid:.5,equal:true,maxWidth:340,
      params:{x:slider('Coordenada x de ambos puntos',.05,.95,.05,.75)},curves:[line(()=>0,'blue'),line(x=>x,'teal')],
      points:[point(p=>p.x,0,'A','blue'),point(p=>p.x,p=>p.x,'B','teal')],
      readout:({x})=>'Con x = '+decimal(x)+', en A el cociente vale **0** y en B vale **1/2**. Acerca ambos puntos al origen.'})
  },
  'grado-campos': {
    'unidad-1': graph('Dos tramos hasta el punto final',-.4,2,-.4,2.6,{grid:.5,equal:true,maxWidth:365,
      params:{t:slider('Avance por los dos tramos',0,2,.05,1)},curves:[segment(0,0,1,0),segment(1,0,1,2)],
      points:[point(p=>Math.min(p.t,1),p=>2*Math.max(0,p.t-1),'P')],
      readout:({t})=>{const x=Math.min(t,1),y=2*Math.max(0,t-1);return 'Hasta ('+decimal(x)+', '+decimal(y)+'), el cambio de potencial x²+y² es **'+decimal(x*x+y*y)+'**.';}})
  },
  'grado-afin': {
    'unidad-3': graph('Secciones horizontales del hiperboloide',-2.7,2.7,-2.7,2.7,{equal:true,maxWidth:365,
      params:{z:slider('Altura de la sección',-2,2,.1,0)},curves:[circle(({z})=>Math.hypot(1,z))],
      readout:({z})=>'La sección a altura '+decimal(z)+' es una circunferencia de radio **'+decimal(Math.hypot(1,z))+'**.'})
  },
  'grado-topologia': {
    'unidad-2': graph('Extremo izquierdo de una unión finita',-.04,1.04,-.5,.7,{height:170,grid:false,axes:{xticks:.2,yticks:0},
      params:{n:slider('Mayor índice incluido',2,14,1,3)},curves:[segment(p=>1/p.n,0,1,0,'teal')],
      extra:({s,plot,p})=>[1/p.n,1].map(x=>s('circle',{cx:plot.X(x),cy:plot.Y(0),r:6,fill:'var(--card)',stroke:'var(--teal)','stroke-width':2})),
      points:[point(p=>.5/p.n,0,'P')],readout:({n})=>'La unión de los intervalos hasta n='+n+' empieza después de **1/'+n+'**. P=1/'+(2*n)+' queda fuera.'})
  },
  'grado-diferencial': {
    'unidad-1': graph('Radio y curvatura de una circunferencia',-3.5,3.5,-3.5,3.5,{equal:true,maxWidth:370,
      params:{r:slider('Radio',.5,3,.25,1)},curves:[circle(p=>p.r),segment(0,0,p=>p.r,0,'teal')],
      readout:({r})=>'Radio **'+decimal(r)+'**, longitud **'+decimal(2*Math.PI*r)+'**, curvatura **'+decimal(1/r)+'**.'})
  },
  'grado-estructuras': {
    'unidad-1': graph('Órbita de un vértice del cuadrado',-1.6,1.6,-1.6,1.6,{equal:true,maxWidth:320,grid:false,axes:false,
      params:{k:slider('Giros de un cuarto de vuelta',0,4,1,0)},
      curves:[segment(1,1,-1,1),segment(-1,1,-1,-1),segment(-1,-1,1,-1),segment(1,-1,1,1)],
      points:[point(({k})=>[1,-1,-1,1,1][k],({k})=>[1,1,-1,-1,1][k],'P')],
      readout:({k})=>'Tras **'+k+'** cuartos de vuelta, '+(k%4===0?'P coincide con su posición inicial.':'P ocupa otro vértice de su órbita.')})
  },
  'grado-aritmetica': {
    'unidad-2': graph('Encontrar una clase que satisfaga dos congruencias',-.5,30.5,-.7,2.7,{grid:false,axes:{xticks:5,yticks:0},height:220,
      params:{n:slider('Entero candidato',0,30,1,11)},extra:({s,plot})=>range(31).flatMap(x=>
        [[3,2,1,'blue'],[5,1,2,'teal']].filter(([m,r])=>x%m===r).map(([, ,y,color])=>s('circle',{cx:plot.X(x),cy:plot.Y(y),r:4.5,fill:'var(--'+color+')'}))),
      curves:[segment(p=>p.n,.1,p=>p.n,2.4,'coral')],
      readout:({n})=>'Fila inferior: resto **'+n%3+'** módulo 3 (objetivo 2). Fila superior: resto **'+n%5+'** módulo 5 (objetivo 1).'})
  },
  'grado-laurent': {
    'unidad-1': graph('Polo y contorno de integración',-3.6,3.6,-2.8,2.8,{equal:true,maxWidth:390,
      params:{a:slider('Polo sobre el eje real',-3,3,.25,1)},curves:[circle(()=>2)],points:[point(p=>p.a,0,'a')],
      readout:({a})=>Math.abs(a)===2?'El punto está en el contorno: la integral ordinaria no está definida.':Math.abs(a)<2?'Polo interior. Para f(z)=z²+1, la integral vale **'+decimal(2*(a*a+1))+'πi**.':'Polo exterior. El integrando es holomorfo sobre el disco y la integral vale **0**.'})
  },
  'grado-fubini': {
    'unidad-1': graph('Secciones verticales de un triángulo',-.1,1.15,-.1,1.15,{equal:true,grid:.25,maxWidth:340,
      params:{x:slider('Abscisa de la sección',0,1,.05,.6)},under:ctx=>[shade(ctx,[[0,0],[1,0],[1,1]])],
      curves:[line(x=>x,'blue',{from:0,to:1}),segment(p=>p.x,0,p=>p.x,p=>p.x,'coral')],
      readout:({x})=>'En x='+decimal(x)+' la sección recorre desde y=0 hasta y='+decimal(x)+'. Longitud: **'+decimal(x)+'**.'})
  },
  'grado-funcional': {
    'unidad-3': graph('Coeficientes de una convolución discreta',-.4,2.5,-.1,3.7,{height:235,params:{k:slider('Índice de salida',0,2,1,0)},
      curves:[0,1,2].map((x,i)=>segment(x,0,x,[1,3,2][i],'teal')),points:[point(p=>p.k,p=>[1,3,2][p.k],'')],
      readout:({k})=>['En k=0 solo contribuye 1·1: **1**.','En k=1 contribuyen 1·1 y 2·1: **3**.','En k=2 solo contribuye 2·1: **2**.'][k]})
  },
  'grado-edo': {
    'unidad-2': graph('Soluciones con condiciones en ambos extremos',0,Math.PI,-3,3,{grid:.5,axes:{xticks:1,yticks:1},
      params:{b:slider('Coeficiente B',-2.5,2.5,.25,1)},curves:[line((t,{b})=>b*Math.sin(t))],points:[point(0,0),point(Math.PI,0)],
      readout:({b})=>'La curva y='+decimal(b)+' sen(t) pasa por **(0,0)** y **(π,0)**. Cambiar B conserva ambas condiciones.'})
  },
  'grado-dinamica': {
    'unidad-3': graph('Nacimiento de dos equilibrios',-2.8,2.8,-3.5,4.5,{params:{a:slider('Parámetro a',-2,4,.25,1)},
      curves:[line((x,{a})=>a-x*x)],extra:({s,plot,p})=>(p.a<0?[]:p.a===0?[0]:[-Math.sqrt(p.a),Math.sqrt(p.a)]).map(x=>
        s('circle',{cx:plot.X(x),cy:plot.Y(0),r:7,fill:'var(--coral)'})),
      readout:({a})=>a<0?'No hay ceros reales.':a===0?'El campo tiene un equilibrio en x=0.':'Equilibrios en **±'+decimal(Math.sqrt(a))+'**. El positivo atrae y el negativo repele.'})
  },
  'grado-edp-debiles': {
    'unidad-2': graph('Un perfil de Poisson con extremos fijados',0,1,-.05,.85,{grid:.25,height:240,
      params:{c:slider('Carga constante f',0,6,.5,2)},curves:[line((x,{c})=>c*x*(1-x)/2)],points:[point(0,0),point(1,0)],
      readout:({c})=>'Con −u″='+decimal(c)+' y u(0)=u(1)=0, el perfil es **u(x)='+decimal(c/2)+'x(1−x)**.'})
  },
  'grado-probabilidad': {
    'unidad-1': graph('Distribución de Y = X²',0,1,0,1.08,{grid:.25,equal:true,maxWidth:360,
      params:{y:slider('Umbral de Y',0,1,.05,.25)},axes:{xlabel:'Umbral y',ylabel:'Probabilidad'},
      curves:[line(y=>Math.sqrt(y)),line(y=>y,'teal',{dash:true})],points:[point(p=>p.y,p=>Math.sqrt(p.y))],
      readout:({y})=>'P(Y≤'+decimal(y)+') = P(X≤'+decimal(Math.sqrt(y))+') = **'+decimal(Math.sqrt(y))+'**. La diagonal compara el caso uniforme.'})
  },
  'grado-estimacion': {
    'unidad-2': graph('Verosimilitud para la muestra 1, 1, 7',1,12,-.0002,.004,{grid:1,gridY:.001,axes:{xlabel:'θ',yticks:.001},
      params:{a:slider('Extremo superior θ',1,12,.25,8)},curves:[line(()=>0,'teal',{from:1,to:7}),line(x=>1/x**3,'blue',{from:7,to:12})],
      points:[point(p=>p.a,p=>p.a<7?0:1/p.a**3)],readout:({a})=>a<7?'θ es menor que el máximo observado. Verosimilitud **0**.':'La muestra cabe en [0,θ]. Verosimilitud **'+(1/a**3).toLocaleString('es-ES',{maximumSignificantDigits:4})+'**.'})
  },
  'grado-modelos-datos': {
    'unidad-1': graph('Transformar log-odds en probabilidad',-4,4,0,1,{grid:1,gridY:.25,axes:{xlabel:'Logaritmo de las odds',ylabel:'p'},
      params:{x:slider('Logaritmo de las odds',-4,4,.1,0)},curves:[line(x=>1/(1+Math.exp(-x)))],
      points:[point(p=>p.x,p=>1/(1+Math.exp(-p.x)))],readout:({x})=>'Odds = **'+decimal(Math.exp(x))+'**. Probabilidad = **'+decimal(1/(1+Math.exp(-x)))+'**.'})
  },
  'grado-estocasticos': {
    'unidad-1': graph('Probabilidad de seguir esperando',0,60,0,1.1,{grid:10,gridY:.25,axes:{xlabel:'Minutos',ylabel:'P(espera > t)',xticks:10,yticks:.25},
      params:{t:slider('Tiempo de espera en minutos',0,60,1,20)},curves:[line(t=>Math.exp(-3*t/60))],points:[point(p=>p.t,p=>Math.exp(-p.t/20))],
      readout:({t})=>'En '+t+' minutos, la media de llegadas es **'+decimal(t/20)+'**. La probabilidad de cero llegadas es **'+decimal(Math.exp(-t/20))+'**.'})
  },
  'grado-aproximacion': {
    'unidad-4': graph('Un paso explícito desde un pico de temperatura',-1.2,1.2,-.55,1.2,{grid:.5,axes:{xticks:1,yticks:.5},
      params:{r:slider('Número de difusión r',0,.75,.05,.3)},curves:[segment(-1,0,0,1,'blue'),segment(0,1,1,0,'blue'),segment(-1,p=>p.r,0,p=>1-2*p.r,'coral'),segment(0,p=>1-2*p.r,1,p=>p.r,'coral')],
      readout:({r})=>'Azul: malla inicial, cero fuera del pico. Coral: tras un paso, el centro vale **'+decimal(1-2*r)+'** y cada vecino **'+decimal(r)+'**.'})
  },
  'grado-optimizacion': {
    'unidad-1': graph('Región factible y niveles de beneficio',-.5,4.5,-.5,4.8,{equal:true,maxWidth:375,
      params:{z:slider('Nivel de 3x+2y',0,12,.5,7)},under:ctx=>[shade(ctx,[[0,0],[2,0],[2,2],[0,4]])],
      curves:[line((x,{z})=>(z-3*x)/2,'coral'),line(x=>4-x,'blue',{from:0,to:2}),segment(2,0,2,2,'teal')],points:[point(2,2,'P')],
      readout:({z})=>z>10?'El nivel **'+decimal(z)+'** queda fuera de la región.':z===10?'El nivel **10** alcanza la región en P=(2,2).':'El nivel **'+decimal(z)+'** intersecta la región factible.'})
  },
  'grado-algoritmos': {
    'unidad-2': graph('Reducir a la mitad una lista de candidatos',0,10,0,10.5,{axes:{xlabel:'Reducciones',ylabel:'log₂(candidatos)',xticks:1,yticks:2},
      params:{k:slider('Reducciones completas',0,10,1,0)},points:range(11).map(k=>point(k,10-k,'','blue')).concat(point(p=>p.k,p=>10-p.k)),
      readout:({k})=>'Si partes de 1024 candidatos y en cada paso conservas exactamente la mitad, después de '+k+' reducciones quedan **'+2**(10-k)+'**.'})
  },
  'grado-defensa': {
    'unidad-1': graph('Parejas compatibles con un mismo producto',1,12,0,13,{params:{a:slider('Parámetro a',1,12,.25,3)},
      curves:[line(a=>12/a)],points:[point(p=>p.a,p=>12/p.a)],readout:({a})=>'En la rama positiva, a='+decimal(a)+' y b='+decimal(12/a)+' reproducen **ab=12**.'})
  }
};
