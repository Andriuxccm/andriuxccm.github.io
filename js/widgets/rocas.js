import {h} from '../lib/dom.js';
import {s,svgRoot} from '../lib/svg.js';
const rutas={
  'Magma':[['Enfriamiento y cristalización','Roca ígnea']],
  'Roca ígnea':[['Meteorización, erosión y depósito','Sedimento'],['Calor y presión sin fusión','Roca metamórfica'],['Fusión','Magma']],
  'Sedimento':[['Compactación y cementación','Roca sedimentaria']],
  'Roca sedimentaria':[['Meteorización, erosión y depósito','Sedimento'],['Calor y presión sin fusión','Roca metamórfica'],['Fusión','Magma']],
  'Roca metamórfica':[['Fusión','Magma'],['Meteorización, erosión y depósito','Sedimento']]
};
export function rocas(box){
  let estado='Magma',historial=[estado];
  const controles=h('div.catalog-controls'),ruta=h('p',{'aria-live':'polite'});
  const figura=svgRoot(480,160);
  const linea=(d,color)=>s('path',{d,stroke:color,'stroke-width':3,fill:'none'});
  const colorFondo={'Magma':'#6c2a15','Sedimento':'#15191d','Roca ígnea':'#23242b','Roca sedimentaria':'#49392e','Roca metamórfica':'#343847'};
  function ilustrar(){
    figura.setAttribute('aria-label','Muestra esquemática de '+estado.toLowerCase());
    figura.replaceChildren(s('rect',{x:80,y:8,width:320,height:113,rx:14,fill:colorFondo[estado]}));
    if(estado==='Roca ígnea' || estado==='Sedimento'){
      for(let i=0;i<32;i++){
        const x=98+(i%8)*39+(i%3)*3, y=22+Math.floor(i/8)*25+(i%4);
        figura.append(estado==='Sedimento' ? s('ellipse',{cx:x,cy:y,rx:6+i%4,ry:4+i%3,fill:i%2?'#b99672':'#dec5a1'}) :
          s('path',{d:'M'+x+' '+y+'l9 -5 5 7 -6 8 -8 -2z',fill:i%3===0?'#aaa0a4':i%3===1?'#8a7772':'#4b5360'}));
      }
    } else {
      for(let i=0;i<5;i++){
        const y=22+i*19;
        const forma=estado==='Roca sedimentaria'?'l73 3 65 -1 81 4 72 -2':estado==='Magma'?'q52 -20 97 0t97 0t97 0':'q30 16 60 0t60 0t60 0t60 0t50 0';
        figura.append(linea('M94 '+y+' '+forma,estado==='Magma'?'#ff9b53':estado==='Roca metamórfica'?'#bdadcc':'#c6a385'));
      }
    }
    figura.append(s('text',{x:240,y:147,text:estado,fill:'#fff','font-size':18,'text-anchor':'middle'}));
  }
  function dibujar(){
    ilustrar();
    ruta.textContent=historial.join(' → ');
    controles.replaceChildren(...rutas[estado].map(([proceso,destino])=>h('button.btn.btn-secondary',{type:'button',onclick:()=>{
      historial.push(proceso,destino);estado=destino;dibujar();}},proceso)));
  }
  box.append(h('p','Sigue una porción de material. Elige un proceso que pueda transformarla.'),figura,ruta,controles,
    h('button.btn.btn-ghost',{type:'button',onclick:()=>{estado='Magma';historial=[estado];dibujar();}},'Volver al magma inicial'));
  dibujar();
  return {};
}
