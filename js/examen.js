import { tablasDelCurso } from './lib/tablas-del-curso.js';
import { h } from './lib/dom.js';
import { md } from './lib/md.js';
import { diagnosticoNumerico, margenNumerico } from './lib/diagnostico-numerico.js';
import { parseNum } from './steps.js';
import { fragments } from './lib/prose-fragments.js';
import { paths } from './routes.js';
import { lecturaPrimaria } from './lib/lectura.js';
import { preguntasExamen } from './topics/banco-examen.js';

function permutar(n, seed) {
  const order=Array.from({length:n},(_,i)=>i);
  let state=seed>>>0;
  for(let i=n-1;i>0;i--){
    state=(Math.imul(state,1664525)+1013904223)>>>0;
    const j=Math.floor((state/4294967296)*(i+1));
    [order[i],order[j]]=[order[j],order[i]];
  }
  return order;
}
function clavePregunta(q) {
  let hash=2166136261;
  for (const ch of [q.curso||'', q.leccion, q.pregunta].join(' / ')) {
    hash=Math.imul(hash ^ ch.codePointAt(0),16777619);
  }
  return 'p'+(hash>>>0).toString(36);
}

function coincide(q,txt) {
  const v=parseNum(txt);
  const margen=margenNumerico(q.respuesta,q.tol,q.relTol);
  return Number.isFinite(v) && Math.abs(v-q.respuesta)<=margen;
}

export function paginaExamen(c, loadCourse, stageCourses) {
  const area=h('section.chapter'), title=stageCourses?'Examen de la etapa':'Examen final';
  const back=stageCourses?paths.temario()+'?etapa='+encodeURIComponent(c.stage):paths.course(c.id);
  const page=h('main.wrap.exam-page.page-enter',h('a.back-link',{href:back},stageCourses?'Volver a la etapa':'Volver al curso'),
    h('h1',title),area);
  return {head:{title:title+' · Argon Learning',description:'Problemas independientes. Las soluciones se muestran después de entregar el examen.',path:stageCourses?paths.temario():paths.exam(c.id)},
    body:[page],mount(){
      let disposed=false, reading=null;
      const key='openaha:examen:v1:'+c.id;
      const fresh=()=>({seed:Math.floor(Math.random()*2147483646)+1,index:0,respuestas:{},razones:{},revision:{},rectificaciones:{},entregado:false});
      let draft=fresh(), items=[],source;
      try{const saved=JSON.parse(localStorage.getItem(key));if(saved && Number.isInteger(saved.seed) && saved.respuestas && saved.razones)draft={...fresh(),...saved};}catch{}
      const save=()=>{try{localStorage.setItem(key,JSON.stringify(draft));}catch{}};
      const objetivo=item=>[item.curso || c.id,item.repasoCurso ? '' : item.repasoLeccion || item.leccion].join('/');
      const prep=()=>{const bank=stageCourses ? stageCourses.flatMap((course,n)=>{
        const rows=preguntasExamen(course,source.get(course.sourceId||course.id)||course,draft.seed);
        return [{...rows[(draft.seed+n)%rows.length],curso:course.id,repasoTema:!!course.sourceId}];
      }) : preguntasExamen(c,source,draft.seed);
        const focus=new Set(draft.objetivos || []);
        const selected=focus.size ? bank.filter(item=>focus.has(objetivo(item))) : bank;
        const pool=selected.length ? selected : bank;
        items=permutar(pool.length,draft.seed).map(i=>({...pool[i],clave:clavePregunta(pool[i])}));
      if (!draft.clavesEstables) {
        for(const campo of ['respuestas','razones','revision']) {
          const values=draft[campo];
          draft[campo]=Object.fromEntries(items.flatMap((item,i)=>Object.hasOwn(values,i)?[[item.clave,values[i]]]:[]));
        }
        draft.clavesEstables=true;
      }
      draft.index=Math.max(0,Math.min(draft.index||0,items.length-1));};
      const write=(text)=>h('div.prose',{html:md(text)});
      function render(){
        reading?.stop(); reading=null;
        if(!items.length){area.replaceChildren(h('p','No se han podido cargar los problemas.'));return;}
        area.replaceChildren();
        const i=draft.index,q=items[i],numeric=Number.isFinite(q.respuesta);
        const numericTotal=items.filter(x=>Number.isFinite(x.respuesta)).length;
        const numericRight=items.filter((x,k)=>Number.isFinite(x.respuesta) && coincide(x,draft.respuestas[x.clave])).length;
        const done=items.filter(item=>draft.respuestas[item.clave]?.trim()).length;
        const jump=h('select.num-input',{'aria-label':'Ir al problema',onChange:e=>move(Number(e.target.value))},
          items.map((item,k)=>h('option',{value:k},'Problema '+(k+1)+(draft.respuestas[item.clave]?.trim()?' · respondido':''))));
        jump.value=String(i);
        area.append(jump);
        if(draft.entregado){
          area.append(h('p.muted',done+' respuestas entregadas de '+items.length+'. '+(numericTotal ? 'Resultados numéricos correctos: '+numericRight+' de '+numericTotal+'. ' : '')+'Compara las explicaciones abiertas con sus soluciones.'));
          if(draft.anterior)area.append(h('p.muted','Intento anterior: '+draft.anterior.respondidas+' respuestas entregadas'+(draft.anterior.numericas?' y '+draft.anterior.aciertos+' de '+draft.anterior.numericas+' resultados numéricos correctos':'')+'.'));
        }
        if(draft.objetivos?.length)area.append(h('p.muted','Práctica de los objetivos pendientes del intento anterior.'));
        const heading=h('h2',{tabindex:'-1'},'Problema '+(i+1)+' de '+items.length);
        const question=write(q.pregunta);
        area.append(heading,question);
        const tablas=tablasDelCurso(stageCourses ? source.get(q.curso) : source,true);
        if(tablas) area.append(tablas);
        reading=lecturaPrimaria(c,[q.pregunta]); if(reading)area.append(reading.button);
        function move(n){draft.index=n;save();render();area.querySelector('h2').focus();}
        if(!draft.entregado){
          const input=numeric?h('input.num-input',{type:'text',inputmode:'decimal','aria-label':'Resultado'}):h('textarea.num-input.reasoning-input',{rows:4,'aria-label':'Tu respuesta'});
          if(c.stage==='Entrada a la escuela') area.append(h('p.muted','Puedes responder en voz alta. Una persona que te acompañe puede anotar tus palabras.'));
          const fieldLabel=numeric?'Resultado'+(q.unidad?' ('+q.unidad+')':''):'Tu respuesta y razonamiento';
          input.value=draft.respuestas[q.clave]||'';
          const status=h('p.muted',done+' respuestas de '+items.length);
          input.addEventListener('input',()=>{draft.respuestas[q.clave]=input.value;save();status.textContent=items.filter(item=>draft.respuestas[item.clave]?.trim()).length+' respuestas de '+items.length;});
          area.append(h('label',fieldLabel,input));
          if(numeric){
            const why=h('textarea.num-input.reasoning-input',{rows:2,'aria-label':'Tu razonamiento'});
            why.value=draft.razones[q.clave]||'';
            why.oninput=()=>{draft.razones[q.clave]=why.value;save();};
            area.append(h('label','Tu razonamiento',why));
          }
          area.append(status);
        }else{
          area.append(h('h3','Tu respuesta'),h('p',draft.respuestas[q.clave]?.trim()||'Sin respuesta'));
          if(draft.razones[q.clave])area.append(h('p',draft.razones[q.clave]));
          if(numeric && draft.respuestas[q.clave]?.trim()){
            const value=parseNum(draft.respuestas[q.clave]),tol=margenNumerico(q.respuesta,q.tol,q.relTol);
            area.append(h('p',Number.isFinite(value)&&Math.abs(value-q.respuesta)<=tol?'El resultado numérico coincide.':diagnosticoNumerico(value,q.respuesta,tol,q.unidad)||'La respuesta escrita no se ha podido interpretar como número.'));
          }
          const moves=fragments(q.solucion);
          const worked=moves.length>1 ? h('ol.guide-actions',moves.map(line=>h('li.prose',{html:md(line)}))) : write(q.solucion);
          area.append(h('h3','Solución razonada'),worked,h('p.muted',q.variante),
            h('a.back-link',{href:q.repasoCurso ? paths.course(q.curso || c.id) : paths.lesson(q.curso || c.id, q.repasoLeccion || (q.repasoTema || c.sourceId ? 'inicio' : q.leccion))},q.repasoCurso ? 'Repasar el curso' : 'Repasar la lección'));
        }
        const nav=h('div.exam-actions');
        if(i>0)nav.append(h('button.btn',{onclick:()=>move(i-1)},'Anterior'));
        if(i+1<items.length)nav.append(h('button.btn',{onclick:()=>move(i+1)},'Siguiente'));
        area.append(nav);
        if(draft.entregado){
          const feedback=h('p.muted');
          const rating=h('select.num-input',{'aria-label':'Cómo resolví el problema',onChange:e=>{
            draft.revision[q.clave]=e.target.value;save();balance();
          }},h('option',{value:''},'Seleccionar'),h('option',{value:'solo'},'Lo resolví y puedo justificarlo'),
          h('option',{value:'parcial'},'Me faltó justificar un paso'),h('option',{value:'repasar'},'Necesito volver a practicar'));
          rating.value=draft.revision[q.clave]||'';
          function balance(){
            const counts=items.map(item=>draft.revision[item.clave]);
            const abiertas=items.filter(item=>!Number.isFinite(item.respuesta) && draft.respuestas[item.clave]?.trim() && !draft.revision[item.clave]);
            feedback.textContent='En tu autoevaluación: '+counts.filter(v=>v==='solo').length+' justificados, '+counts.filter(v=>v==='parcial').length+' parciales y '+counts.filter(v=>v==='repasar').length+' para repasar. Respuestas abiertas pendientes de revisión: '+abiertas.length+'.';
          }
          balance();
          const correction=h('textarea.num-input.reasoning-input',{rows:3});
          correction.value=draft.rectificaciones[q.clave] || '';
          correction.oninput=()=>{draft.rectificaciones[q.clave]=correction.value;save();};
          area.append(h('details.guide-part',{open:!!correction.value},h('summary','Anotar una corrección'),
            h('label','¿Qué paso cambiarías y cómo comprobarías el resultado?',correction)));
          area.append(h('label','Compara tus datos, tu procedimiento y tu conclusión con la solución.',rating),feedback);
        }
        if(!draft.entregado){
          const submit=h('button.btn',{onclick:()=>{
            const count=items.filter(item=>draft.respuestas[item.clave]?.trim()).length;
            const dialog=h('div.guide-part',h('p','Has respondido '+count+' de '+items.length+'. Al entregar podrás comparar todas tus respuestas con las soluciones.'),
              h('button.btn',{onclick:()=>{draft.entregado=true;move(0);}},'Confirmar entrega'),
              h('button.btn',{onclick:()=>{dialog.remove();submit.hidden=false;}},'Seguir resolviendo'));
            submit.hidden=true;area.append(dialog);dialog.querySelector('button').focus();
          }},'Entregar examen');nav.append(submit);
        }else{
          function nuevoIntento(objetivos){
            const seed=draft.seed+1;
            draft={...fresh(),seed,objetivos,anterior:{respondidas:done,numericas:numericTotal,aciertos:numericRight}};
            prep();save();render();
          }
          function pendientes(){
            return [...new Set(items.filter(item=>!draft.respuestas[item.clave]?.trim()
              || (Number.isFinite(item.respuesta) && !coincide(item,draft.respuestas[item.clave]))
              || (!Number.isFinite(item.respuesta) && !draft.revision[item.clave])
              || ['parcial','repasar'].includes(draft.revision[item.clave])).map(objetivo))];
          }
          if(!stageCourses){
            const focusButton=h('button.btn.btn-secondary',{onclick:()=>nuevoIntento(pendientes())},'Practicar los objetivos pendientes');
            focusButton.hidden=!pendientes().length;
            area.querySelector('[aria-label="Cómo resolví el problema"]').addEventListener('change',()=>{focusButton.hidden=!pendientes().length});
            nav.append(focusButton);
          }
          nav.append(h('button.btn',{onclick:()=>nuevoIntento([])},'Empezar otro intento'));
        }
      }
      area.append(h('p','Cargando problemas…'));
      const loading=stageCourses
        ? Promise.all([...new Set(stageCourses.map(item=>item.sourceId || item.id))].map(async id=>[id,await loadCourse(id)])).then(data=>new Map(data))
        : loadCourse(c.sourceId||c.id);
      loading.then(result=>{if(disposed)return;source=result;prep();render();}).catch(()=>{if(!disposed)area.replaceChildren(h('p','No se ha podido abrir el examen. Recarga la página para volver a intentarlo.'));});
      return ()=>{disposed=true;reading?.stop();};
    }};
}
