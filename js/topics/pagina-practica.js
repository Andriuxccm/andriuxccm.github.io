import { tablasDelCurso } from '../lib/tablas-del-curso.js';
import { parseNum } from '../steps.js';
import { diagnosticoNumerico, margenNumerico } from '../lib/diagnostico-numerico.js';
import { teoriaEspecialidades20 } from './practica-especialidades20.js';
import { h } from '../lib/dom.js';
import { md } from '../lib/md.js';
import { fragments } from '../lib/prose-fragments.js';
import { paths } from '../routes.js';
import { loadWidgets, createWidget } from '../widgets/index.js';
import { ejerciciosDePractica } from './ejercicios-de-practica.js';

export function paginaPractica(course,lesson) {
  const grupos=ejerciciosDePractica(course,lesson);
  const contenido=h('div');
  const selector=h('select.num-input',{'aria-label':'Ejercicio de práctica'});
  const ejercicios=[];
  let figura, revision=0;
  for(const [nombre,items] of Object.entries(grupos)){
    if(!items.length) continue;
    const grupo=h('optgroup',{label:nombre});
    for(const [i,item] of items.entries()){
      grupo.append(h('option',{value:ejercicios.length},nombre+' · '+(i+1)+' de '+items.length));
      ejercicios.push({...item,posicion:i});
    }
    selector.append(grupo);
  }

  function mostrar(index) {
    figura?.destroy?.();
    const version=++revision;
    const item=ejercicios[index];
    selector.value=String(index);
    const key='argon:practica:'+course.id+'/'+lesson.id+'/'+item.pregunta;
    const campo=h('textarea.num-input.reasoning-input',{rows:4});
    try {campo.value=sessionStorage.getItem(key)||'';} catch {}
    campo.oninput=()=>{try{sessionStorage.setItem(key,campo.value);}catch{}};
    const pasos=fragments(item.solucion);
    const pistas=h('div.prose',{'aria-live':'polite'});
    let paso=0;
    const ayuda=h('button.btn.btn-secondary',{type:'button',onclick:()=>{
      pistas.append(h('div',{html:md(pasos[paso++])}));
      if(paso===pasos.length-1) ayuda.hidden=true;
    }},'Ver un paso del razonamiento');
    const vista=h('div.figure');
    contenido.replaceChildren();
    if(item.bancoTema) contenido.append(h('p.muted','Banco del tema · '+item.bancoTema));
    if(item.procedencia) contenido.append(h('p.muted','Práctica del curso · '+item.procedencia));
    contenido.append(h('div.prose',{html:md(item.pregunta)}));
    if(item.widget){
      contenido.append(vista);
      loadWidgets(item.widget).then(()=>{
        if(version===revision && vista.isConnected) figura=createWidget(vista,item.widget,{onChange(){}});
      }).catch(()=>{if(version===revision) vista.textContent='La figura no se ha podido cargar.';});
    }
    if(Number.isFinite(item.respuesta)){
      const entrada=h('input.num-input',{type:'text',inputmode:'decimal',autocomplete:'off'});
      const aviso=h('div.prose',{'role':'status'});
      try {entrada.value=sessionStorage.getItem(key+'/valor')||'';} catch {}
      entrada.oninput=()=>{aviso.replaceChildren();try{sessionStorage.setItem(key+'/valor',entrada.value);}catch{}};
      const corregir=()=>{
        const v=parseNum(entrada.value);
        if(v==null){aviso.textContent='Introduce un número o una fracción.';return;}
        const margen=margenNumerico(item.respuesta,item.tol,item.relTol);
        const ok=Math.abs(v-item.respuesta)<=margen;
        const error=item.errores?.find(x=>Math.abs(v-x.v)<=(x.tol??margen));
        const msg=ok?'El resultado coincide. Comprueba también tu razonamiento.':error?.why || diagnosticoNumerico(v,item.respuesta,margen,item.unidad) || 'Revisa el cálculo y vuelve a probar.';
        aviso.innerHTML=md(msg);
      };
      contenido.append(h('label','Resultado'+(item.unidad?' ('+item.unidad+')':''),entrada),h('button.btn.btn-secondary',{type:'button',onclick:corregir},'Comprobar el resultado'),aviso);
    }
    const autonomia=item.posicion>=7;
    contenido.append(h('label',autonomia?'Resuelve por tu cuenta y justifica tu respuesta':'Tu solución y razonamiento',campo));
    if(pasos.length>1 && !autonomia) contenido.append(ayuda,pistas);
    contenido.append(h('details.guide-part',h('summary','Comparar con la solución'),h('div.prose',{html:md(item.solucion)})),
      index+1<ejercicios.length?h('button.btn',{onclick:()=>{mostrar(index+1);selector.focus();}},'Siguiente ejercicio'):h('a.btn',{href:paths.lesson(course.id,lesson.id)},'Volver a la lección'));
  }

  const teoria=teoriaEspecialidades20[course.id];
  const reglas=teoria?.length?h('details.guide-part',h('summary','Consultar la teoría del tema'),teoria.map(t=>h('section',h('h3',t.titulo),h('div.prose',{html:md(t.texto)})))):null;
  selector.onchange=()=>mostrar(Number(selector.value));
  const enlaces=lesson.steps.flatMap((step,i)=>step.widget && step.type!=='explain'
    ? [h('li',h('a',{href:paths.lesson(course.id,lesson.id,i+1)},step.title || 'Actividad '+(i+1)))] : []);
  return {
    head:{title:'Práctica · '+lesson.title+' · Argon Learning',noindex:true},
    body:[h('main.wrap.exam-page',h('a.back-link',{href:paths.lesson(course.id,lesson.id)},'Volver a la lección'),h('h1','Práctica · '+lesson.title),
      reglas,tablasDelCurso(course),ejercicios.length?selector:h('p','Esta lección todavía no tiene un banco independiente.'),contenido,
      enlaces.length?h('details.guide-part',h('summary','Actividades con figura de la lección'),h('ul',enlaces)):null)],
    mount(){
      if(ejercicios.length) mostrar(0);
      return ()=>{revision++;figura?.destroy?.();};
    }
  };
}
