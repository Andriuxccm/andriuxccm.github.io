const slider=(label,min,max,step,value)=>({label,min,max,step,value,color:'teal'});
const f=(rule,color='blue')=>({f:rule,color});
const punto=(x,y,label,color='coral')=>({x,y,label,color});
const decimal=x=>x.toLocaleString('es-ES',{maximumFractionDigits:3,useGrouping:false});
function grafica(label,xmin,xmax,ymin,ymax,options) {
  return {kind:'graph',label,xmin,xmax,ymin,ymax,axes:{xlabel:'x',ylabel:'y'},height:260,...options};
}

function tabla(label,encabezados,filas) {
  const w=540, ancho=w/encabezados.length;
  return {kind:'figure',label,w,h:50*(filas.length+1),draw:({s})=>
    [encabezados,...filas].map((fila,i)=>fila.map((texto,j)=>[
      s('rect',{x:j*ancho+2,y:50*i+2,width:ancho-4,height:46,rx:4,fill:i?'var(--card)':'var(--blue)'}),
      s('text',{x:(j+.5)*ancho,y:i*50+31,'text-anchor':'middle',fill:i?'var(--ink)':'var(--bg)',text:texto,'font-size':16})
    ]))};
}
const polinomio=x=>x**3-3*x-2;
export const figurasEtapa={
  'polinomios-ruffini':grafica('Valor de x³−3x−2 en una abscisa que puedes mover.',-2.5,2.7,-6,9,{
    params:{a:slider('Abscisa de prueba',-2,2.5,.25,0)},curves:[f(polinomio)],
    points:[punto(p=>p.a,p=>polinomio(p.a),'P')],
    readout:p=>'x = '+decimal(p.a)+' · P(x) = '+decimal(polinomio(p.a))
  }),
  'cuadraticas-inversas':grafica('Parábolas con raíces −3 y 2. Cambia el factor y observa qué puntos siguen fijos.',-4,3,-14,14,{
    params:{k:slider('Factor a',-2,2,.5,1)},curves:[f((x,p)=>p.k*(x-2)*(x+3))],
    points:[punto(()=>-3,()=>0,'A'),punto(()=>2,()=>0,'B')],
    readout:p=>p.k===0?'Con a = 0 el polinomio vale cero en todos los puntos y deja de ser cuadrático.':'a = '+decimal(p.k)
  }),
  'puente-universidad':tabla('Los tres valores del índice generan tres sumandos con a igual a dos.',['i','i + a','Con a = 2'],[['1','1 + a','1 + 2'],['2','2 + a','2 + 2'],['3','3 + a','3 + 2']]),
  'matrices-parametros':grafica('Las rectas x+y=2 y x+ay=3. Mueve a y observa el caso a=1.',-4,5,-4,6,{
    params:{a:slider('Coeficiente a',.5,3,.25,2)},
    curves:[f(x=>2-x),f((x,p)=>(3-x)/p.a,'coral')],
    readout:p=>'Azul: x + y = 2 · Naranja: x + '+decimal(p.a)+'y = 3'
  }),
  'finanzas-cuotas':tabla('Dos fechas distintas del mismo capital con un interés anual del cinco por ciento.',['Hoy','Al cabo de un año'],[['C','1,05 × C'],['¿Cuánto?','105 €']]),
  'decisiones-modelos':grafica('Coste total de producción y los puntos correspondientes a tres y cuatro piezas.',0,5,95,139,{
    axes:{xlabel:'piezas',ylabel:'coste'},curves:[f(x=>100+2*x+x*x)],
    points:[punto(()=>3,()=>115,'A'),punto(()=>4,()=>124,'B')]
  }),
  'analisis-medida':tabla('Dos sucesos y sus complementos al observar el resultado de un dado.',['Suceso','Resultados','Complemento'],[['A: par','2, 4, 6','1, 3, 5'],['B: mayor que 4','5, 6','1, 2, 3, 4'],['A ∪ B','2, 4, 5, 6','1, 3']]),
  'complejo-holomorfas':grafica('Compara el incremento h y su conjugado en los ejes real e imaginario.',-2,2,-2,2,{
    equal:true,axes:{xlabel:'Re',ylabel:'Im'},params:{via:slider('Camino (0 real, 1 imaginario)',0,1,1,1),t:slider('Tamaño del incremento',.25,1.5,.25,1)},
    points:[punto(p=>p.via?0:p.t,p=>p.via?p.t:0,'h'),punto(p=>p.via?0:p.t,p=>p.via?-p.t:0,'conj(h)','teal')],
    readout:p=>p.via?'Las partes imaginarias tienen signos opuestos.':'Los dos puntos coinciden en el eje real.'
  }),
  'edp-contornos':grafica('Un pulso suave avanza sin deformarse dos unidades por cada unidad de tiempo.',-3,8,-.25,1.25,{
    params:{t:slider('Tiempo',0,3,.25,0)},curves:[f(x=>Math.exp(-x*x),'coral'),f((x,p)=>Math.exp(-((x-2*p.t)**2)))],
    readout:p=>'Naranja: perfil inicial · Azul: perfil en t = '+decimal(p.t)
  }),
  'analisis-uniforme':grafica('La familia x elevada a n entre cero y uno. Compara puntos interiores con el extremo derecho.',0,1,0,1.1,{
    grid:.25,params:{n:slider('Exponente n',1,32,1,2)},curves:[f((x,p)=>x**p.n)],
    points:[punto(()=>.9,p=>.9**p.n,'A'),punto(()=>1,()=>1,'B','teal')],
    readout:p=>'x = 0,9: altura '+decimal(.9**p.n)+' · x = 1: altura 1'
  }),
  'tfg-modelizacion':tabla('Un registro muestra llegadas e inicios de atención. La diferencia de horas permite calcular la espera.',['Llegada','Inicio','Mesas abiertas'],[['9:00','9:06','1'],['9:05','9:12','1'],['11:00','11:04','2']])
};
