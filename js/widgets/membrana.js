import {h} from '../lib/dom.js';
import {s,svgRoot} from '../lib/svg.js';
// Modelo discreto para comparar concentraciones en dos volúmenes iguales.
export function membrana(box){
  let izquierda=9;
  const canal=h('input',{type:'checkbox'}),paso=h('button.btn',{type:'button'},'Avanzar un intervalo');
  const svg=svgRoot(480,155),mensaje=h('p',{'aria-live':'polite'});
  svg.setAttribute('aria-label','Dos compartimentos de volumen igual separados por una membrana. Cada punto representa la misma cantidad de soluto.');
  function dibujar(){
    svg.replaceChildren(s('rect',{width:480,height:155,fill:'#080d13',rx:14}));
    for(const [x,n] of [[43,izquierda],[287,10-izquierda]]){
      for(let j=0;j<n;j++) svg.append(s('circle',{cx:x+(j%3)*53,cy:35+Math.floor(j/3)*26,r:7,fill:'#8ddfcd'}));
      svg.append(s('text',{x:x+52,y:141,text:n+' de 10',fill:'#fff','font-size':16,'text-anchor':'middle'}));
    }
    svg.append(s('path',{d:canal.checked?'M240 7v44 M240 95v52':'M240 7v140',stroke:'#ffa78a','stroke-width':9}));
  }
  canal.onchange=()=>{dibujar();mensaje.textContent=canal.checked?'El paso para el soluto está abierto. Predice en qué sentido habrá transporte neto.':'El paso para el soluto está cerrado.';};
  paso.onclick=()=>{
    if(!canal.checked){mensaje.textContent='Las partículas siguen moviéndose en su compartimento. Esta membrana cerrada impide que lo atraviesen.';return;}
    if(izquierda>5){izquierda--;mensaje.textContent='El balance del intervalo equivale al paso de una partícula a la derecha. Comprueba cómo cambian ambas concentraciones.';}
    else mensaje.textContent='En equilibrio sigue habiendo pasos en ambos sentidos. Sus efectos se compensan en promedio.';
    dibujar();
  };
  box.append(svg,h('label',canal,' Abrir el canal al soluto'),h('div.catalog-controls',paso,h('button.btn.btn-secondary',{type:'button',onclick:()=>{
    izquierda=9;canal.checked=false;mensaje.textContent='Se ha restaurado la distribución inicial.';dibujar();}},'Reiniciar')),mensaje);
  dibujar();return {};
}
