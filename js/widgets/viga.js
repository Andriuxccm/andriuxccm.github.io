import {h} from '../lib/dom.js';
import {s,svgRoot} from '../lib/svg.js';
// Viga ideal en equilibrio plano. Masa despreciable y una carga puntual vertical.
export function viga(box){
  const pos=h('input',{type:'range',min:0,max:6,step:.25,value:3,'aria-label':'Distancia de la carga al apoyo A'});
  const svg=svgRoot(480,195),valor=h('output'),resultado=h('p',{'aria-live':'polite'});
  svg.setAttribute('aria-label','Viga horizontal de seis metros con articulación en A, rodillo en B y una carga que se puede desplazar.');
  const txt=(x,y,text)=>s('text',{x,y,text,fill:'#f0f3f6','text-anchor':'middle','font-size':15});
  function flecha(x,y,longitud,signo,color){
    if(!longitud)return [];
    const extremo=y+longitud*signo;
    return s('path',{d:'M'+x+' '+y+' V'+extremo+' m-5 '+(-7*signo)+' l5 '+(7*signo)+' 5 '+(-7*signo),
      stroke:color,'stroke-width':3,fill:'none'});
  }
  function dibujar(){
    const a=Number(pos.value),b=10*a/6,r=10-b,x=48+64*a;
    svg.replaceChildren(s('rect',{width:480,height:195,rx:14,fill:'#080d13'}),
      s('path',{d:'M48 99 H432',stroke:'#c3cfda','stroke-width':8}),
      s('path',{d:'M48 105l-12 17h24z M432 105l-12 17h24z',stroke:'#d7dce2',fill:'#26343c'}),
      ...[426,438].map(cx=>s('circle',{cx,cy:127,r:4,stroke:'#d7dce2',fill:'none'})),
      txt(48,154,'A'),txt(432,154,'B'),txt(x,23,'10 kN'),flecha(x,31,60,1,'#ff977f'),
      txt(240,185,'Luz entre los apoyos · 6 m'));
    for(const [xp,reaccion] of [[68,r],[412,b]])if(reaccion>0)svg.append(flecha(xp,100+6*reaccion,6*reaccion,-1,'#75e0cc'));
    valor.textContent=a.toLocaleString('es')+' m desde A';
    resultado.textContent='Reacción vertical en A: '+r.toLocaleString('es',{maximumFractionDigits:2})+' kN. En B: '+b.toLocaleString('es',{maximumFractionDigits:2})+' kN. La suma sostiene los 10 kN de la carga.';
  }
  pos.oninput=dibujar;
  box.append(svg,h('label','Mueve la carga ',pos,' ',valor),resultado);
  dibujar();
  return {};
}
