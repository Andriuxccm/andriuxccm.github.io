import { h } from '../lib/dom.js';
import { s, svgRoot } from '../lib/svg.js';

// Un glóbulo rojo recorre el circuito de un adulto tras el nacimiento.
const estaciones = [
  ['Venas cavas', 'Las dos venas cavas traen sangre desde el cuerpo hasta la aurícula derecha.', 74, 164],
  ['Aurícula derecha', 'La cavidad superior derecha recibe esa sangre. En una vista de frente queda a tu izquierda.', 160, 153],
  ['Válvula tricúspide', 'Durante el llenado, la sangre pasa por la válvula tricúspide hacia el ventrículo derecho.', 160, 191],
  ['Ventrículo derecho', 'Cuando se contrae, aumenta la presión dentro de esta cavidad.', 160, 226],
  ['Válvula pulmonar', 'La sangre sale cuando la presión ventricular supera la que hay al otro lado de esta válvula.', 112, 220],
  ['Arterias pulmonares', 'El tronco pulmonar se divide en dos arterias que llevan la sangre hacia los pulmones.', 49, 100],
  ['Capilares pulmonares', 'En estos vasos finos, la sangre toma oxígeno del aire de los alvéolos y cede dióxido de carbono.', 245, 42],
  ['Venas pulmonares', 'La sangre que acaba de pasar por los pulmones se dirige a la aurícula izquierda.', 419, 100],
  ['Aurícula izquierda', 'Esta cavidad recibe la sangre de las venas pulmonares.', 313, 153],
  ['Válvula mitral', 'Durante el llenado, la sangre atraviesa la válvula mitral para pasar al ventrículo izquierdo.', 313, 191],
  ['Ventrículo izquierdo', 'Al contraerse, genera la presión que impulsa la sangre hacia la aorta.', 313, 226],
  ['Válvula aórtica', 'La sangre sale del ventrículo izquierdo a través de la válvula aórtica.', 349, 248],
  ['Aorta', 'La aorta y sus ramas distribuyen sangre a los órganos.', 411, 291],
  ['Capilares del cuerpo', 'En los tejidos, la sangre entrega parte de su oxígeno. Las venas recogen la sangre y el recorrido se repite.', 234, 328],
];
const fresco='#ff957e', retorno='#7dc6ef';
const trazo=(d, color, attrs={})=>s('path',{d, stroke:color, 'stroke-width':4, fill:'none','stroke-linecap':'round','stroke-linejoin':'round',...attrs});
const rotulo=(x,y,nombre,size=15)=>s('text',{x,y,text:nombre,'text-anchor':'middle',fill:'#f6f7fb','font-size':size,'font-weight':600});
function camara(x,y,nombre,color) {
  return [s('rect',{x:x-40,y:y-22,width:80,height:44,rx:16,fill:'#131d29',stroke:color,'stroke-width':2}), rotulo(x,y+5,nombre)];
}
function compararValvulas(box) {
  const fases=['Llenado ventricular','Contracción antes de la salida','Expulsión de sangre','Relajación antes del llenado'];
  const selector=h('select.num-input',{'aria-label':'Fase del latido'},fases.map((fase,i)=>h('option',{value:i},fase)));
  const salida=h('div',{'aria-live':'polite'});
  function dibujar(){
    const fase=Number(selector.value);
    const svg=svgRoot(470,155);
    svg.setAttribute('aria-label','Apertura de las válvulas durante la fase seleccionada');
    svg.append(s('rect',{width:470,height:155,fill:'#080d13',rx:16}));
    for(const [i,nombre] of ['Tricúspide','Mitral','Pulmonar','Aórtica'].entries()) {
      const x=61+i*116, abierta=i<2?fase===0:fase===2;
      svg.append(rotulo(x,31,nombre),trazo('M'+(x-22)+' 48v62 M'+(x+22)+' 48v62','#8999a3'),
        trazo(abierta?'M'+(x-22)+' 67l9 23 M'+(x+22)+' 67l-9 23':'M'+(x-22)+' 67l22 10 22 -10',abierta?retorno:fresco),
        rotulo(x,137,abierta?'Abierta':'Cerrada'));
      if(abierta) svg.append(trazo('M'+x+' 54v43m-5 -6 5 6 5 -6','#fff',{'stroke-width':2}));
    }
    salida.replaceChildren(svg,h('p',[
      'La presión de las aurículas supera la de los ventrículos. Entra sangre por la tricúspide y la mitral.',
      'La presión ventricular ya ha cerrado las válvulas de entrada. Todavía no supera la presión arterial y las cuatro están cerradas.',
      'La presión ventricular supera la de las arterias de salida. La sangre atraviesa las válvulas pulmonar y aórtica.',
      'La presión arterial ha cerrado las válvulas de salida. Las de entrada se abrirán cuando la presión ventricular baje por debajo de la auricular.'
    ][fase]));
  }
  selector.onchange=dibujar;
  box.append(h('label','Elige la fase del latido ',selector),salida);
  dibujar();
}
function compararCaudales(box) {
  const control=(nombre)=>h('input',{type:'range',min:4,max:6,step:.25,value:5,'aria-label':nombre});
  const derecho=control('Salida del ventrículo derecho'), izquierdo=control('Salida del ventrículo izquierdo');
  const informe=h('p',{'aria-live':'polite'});
  const valorD=h('output'),valorI=h('output');
  function calcular(){
    const d=Number(derecho.value),i=Number(izquierdo.value),cambio=d-i;
    valorD.textContent=d.toLocaleString('es')+' L/min';
    valorI.textContent=i.toLocaleString('es')+' L/min';
    informe.textContent=cambio===0?'En un minuto entra el mismo volumen que sale. El volumen del circuito pulmonar se mantiene estable.':
      'En un minuto '+(cambio>0?'se acumulan ':'se pierden ')+Math.abs(cambio).toLocaleString('es')+' L en el circuito pulmonar. Una diferencia sostenida rompe el equilibrio del modelo.';
  }
  derecho.oninput=calcular;
  izquierdo.oninput=calcular;
  box.append(h('p','Modelo de un minuto con dos circuitos en serie. Cada control indica cuántos litros bombea un ventrículo por minuto.'),
    h('p',h('label','Hacia los pulmones ',derecho,' ',valorD)),
    h('p',h('label','Hacia el cuerpo ',izquierdo,' ',valorI)),informe);
  calcular();
}
export function circulacion(box,spec) {
  if(spec.vista==='valvulas') { compararValvulas(box); return {}; }
  if(spec.vista==='caudales') { compararCaudales(box); return {}; }
  const svg=svgRoot(470,360);
  svg.setAttribute('aria-label','Esquema frontal del circuito. El corazón derecho se ve a la izquierda. Arriba están los pulmones y abajo los tejidos del cuerpo.');
  svg.append(s('rect',{width:470,height:360,rx:18,fill:'#080d13'}),
    trazo('M224 328 H83 Q74 328 74 315 V165 Q74 153 94 153 H120',retorno),
    trazo('M160 175 V205',retorno),
    trazo('M120 226 H65 Q49 226 49 207 V62 Q49 42 70 42 H226',retorno),
    trazo('M258 42 H400 Q419 42 419 62 V134 Q419 153 398 153 H353',fresco),
    trazo('M313 175 V205',fresco),
    trazo('M337 241 Q358 255 389 255 Q411 255 411 278 V311 Q411 328 391 328 H255',fresco),
    rotulo(235,25,'Pulmones'),rotulo(235,353,'Tejidos del cuerpo'),
    rotulo(160,113,'Lado derecho'),rotulo(313,113,'Lado izquierdo'),
    ...camara(160,153,'Aurícula',retorno),...camara(160,226,'Ventrículo',retorno),
    ...camara(313,153,'Aurícula',fresco),...camara(313,226,'Ventrículo',fresco));
  for(const tubo of svg.querySelectorAll('path')) {
    if(tubo.getAttribute('stroke')===retorno) tubo.setAttribute('stroke-dasharray','7 5');
  }
  for(const [x,color,relleno] of [[85,retorno,'#080d13'],[383,fresco,fresco]]) {
    svg.append(s('circle',{cx:x,cy:42,r:4,stroke:color,fill:relleno,'stroke-width':2}),
      rotulo(x,74,color===retorno?'O₂ bajo':'O₂ alto',14));
  }
  // Las flechas muestran el sentido aunque el lector no distinga los colores.
  for(const [x,y,a,color] of [[74,272,-90,retorno],[101,153,0,retorno],[160,188,90,retorno],[49,110,-90,retorno],[142,42,0,retorno],[331,42,0,fresco],[419,110,90,fresco],[380,153,180,fresco],[313,188,90,fresco],[411,291,90,fresco],[332,328,180,fresco],[133,328,180,retorno]]) {
    svg.append(trazo('M-5 -4 L1 0 L-5 4',color,{transform:'translate('+x+' '+y+') rotate('+a+')'}));
  }
  for(const [x,y] of [[235,42],[235,328]]) {
    for(let i=-1;i<=1;i++) svg.append(trazo('M-25 0 Q-12 '+(14*i)+' 0 '+(6*i)+' T25 0','#e4bcaa',{transform:'translate('+x+' '+y+')','stroke-width':1.7}));
  }
  const indicador=s('circle',{r:9,fill:'none',stroke:'#fff','stroke-width':3});
  svg.append(indicador);
  const detalle=h('p',{'aria-live':'polite'});
  const selector=h('select.num-input',{'aria-label':'Tramo del recorrido'},estaciones.map(([nombre],i)=>h('option',{value:i},(i+1)+'. '+nombre)));
  const siguiente=h('button.btn.btn-secondary',{type:'button',onclick:()=>cambiar((selector.selectedIndex+1)%estaciones.length)},'Seguir la sangre →');
  function cambiar(i) {
    selector.selectedIndex=i;
    const [nombre,texto,x,y]=estaciones[i];
    indicador.setAttribute('cx',x);
    indicador.setAttribute('cy',[1,3,8,10].includes(i)?y-14:y);
    detalle.textContent=nombre+'. '+texto;
  }
  selector.onchange=()=>cambiar(selector.selectedIndex);
  cambiar(spec.inicio || 0);
  const imagen='/img/anatomia/corazon-es.svg';
  const lamina=h('details.guide-part',{open:spec.vista==='anatomia'},h('summary','Ver las estructuras en un corte del corazón'),
    h('a',{href:imagen,target:'_blank',rel:'noopener'},h('img',{src:imagen,loading:'lazy',width:893,height:703,
      style:{width:'100%',height:'auto',background:'#fff'},alt:'Corte frontal rotulado del corazón. Las aurículas están sobre los ventrículos. El lado derecho del cuerpo aparece a la izquierda de la lámina.'})),
    h('p.muted','Ilustración de ZooFari. ',h('a',{href:'https://commons.wikimedia.org/wiki/File:Heart_diagram-es.svg'},'Original en Wikimedia Commons'),
      ' · ',h('a',{href:'https://creativecommons.org/licenses/by-sa/3.0/'},'CC BY-SA 3.0')));
  if(spec.vista==='anatomia') box.append(lamina);
  box.append(svg,h('div.catalog-controls',selector,siguiente),detalle);
  if(spec.vista!=='anatomia') box.append(lamina);
  return {};
}
