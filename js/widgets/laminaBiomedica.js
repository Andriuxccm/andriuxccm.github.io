import { h } from '../lib/dom.js';
import { svgRoot } from '../lib/svg.js';
import { laminas } from '../lib/laminas-biomedicas.js';
export function laminaBiomedica(box,{modelo,inicio=0}){
  const lamina=laminas[modelo];
  const figura=svgRoot(320,173);
  const opciones=h('select.num-input',{'aria-label':'Explorar el esquema'},lamina.partes.map(([nombre],n)=>h('option',{value:n},nombre)));
  const descripcion=h('p',{'aria-live':'polite'});
  function mostrar(){
    const n=Number(opciones.value);
    figura.innerHTML=lamina.dibujo(n);
    figura.setAttribute('aria-label',lamina.titulo+' · '+lamina.partes[n][0]);
    descripcion.textContent=lamina.partes[n][1];
  }
  opciones.value=String(inicio);
  opciones.onchange=mostrar;
  box.append(h('h3',lamina.titulo),figura,h('label','Explorar el esquema ',opciones),descripcion);
  mostrar();
  return {};
}
