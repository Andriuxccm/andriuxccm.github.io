import { complementoK } from './practica-complemento-k.js';
import { complementoL } from './practica-complemento-l.js';
import { complementoM } from './practica-complemento-m.js';
import { complementoN } from './practica-complemento-n.js';
import { ajustes } from './practica-ajustes.js';
import { complementoA } from './practica-complemento-a.js';
import { complementoB } from './practica-complemento-b.js';
import { complementoC } from './practica-complemento-c.js';
import { complementoD } from './practica-complemento-d.js';
import { complementoE } from './practica-complemento-e.js';
import { complementoF } from './practica-complemento-f.js';
import { complementoG } from './practica-complemento-g.js';
import { complementoH } from './practica-complemento-h.js';
import { complementoI } from './practica-complemento-i.js';
import { complementoJ } from './practica-complemento-j.js';
import { familiasAlgebra } from './practica-familias-algebra.js';
import { especialidades20 } from './practica-especialidades20.js';
import { topicCourse } from './course.js';
import { cursoDeOrigen } from './preparar-curso.js';
import { terminosDePractica } from './terminos-de-practica.js';
import { modelosGraficos } from './practica-modelos-graficos.js';
import { decisiones } from './practica-decision.js';
import { argumentosDeLeccion } from './practica-argumentos.js';
import { casosDelTema } from './practica-casos.js';
import { deducciones } from './practica-deducciones.js';
import { cinematica20 } from './practica-cinematica20.js';
import { ejerciciosConFigura } from './practica-con-figura.js';
import { practicaDeRelacion } from './relations.js';
import { bicuadradas } from './practica-bicuadradas.js';
import { aceleracion20 } from './aceleracion20.js';
import { tresPuntos } from './practica-circunferencias.js';
import { algebra20 } from './practica-algebra20.js';
import { geometria20 } from './practica-geometria20.js';
import { formal } from './practica-formal.js';
import { verbal } from './practica-verbal.js';

const gruposDeAceleracion={
  'Problemas con enunciado':aceleracion20.filter(x=>x.tipo==='Enunciado'),
  'Ejercicios formales':aceleracion20.filter(x=>x.tipo==='Formal')
};

const colecciones=[ajustes,complementoA,complementoB,complementoC,complementoD,complementoE,complementoF,complementoG,complementoH,complementoI,complementoJ,complementoK,complementoL,complementoM,complementoN];
const editorialesCompletos=new Map(colecciones.flatMap(c=>Object.entries(c))
  .filter(([,b])=>b.verbales.length===10 && b.formales.length===10)
  .map(([tema,b])=>[tema,{'Problemas con enunciado':b.verbales,'Ejercicios formales':b.formales}]));
const bancos=new WeakMap();
function actividades(course,lesson) {
  if(!bancos.has(course)) bancos.set(course,new WeakMap());
  const delCurso=bancos.get(course);
  if(!delCurso.has(lesson)){
    const original={...lesson,steps:lesson.steps.filter(s=>!s.soloTaller && s.kicker!=='Reto de razonamiento')};
    const visuales=ejerciciosConFigura(original);
    const modelos=modelosGraficos(course,original);
    const argumentos=argumentosDeLeccion(original);
    delCurso.set(lesson,{
      verbales:[...modelos.verbales,...visuales.verbales,...verbal(course,original),...casosDelTema(course,original),...decisiones(course,original),...argumentos.verbales],
      formales:[...modelos.formales,...visuales.formales,...formal(course,original),...deducciones(course,original),...argumentos.formales]
    });
  }
  return delCurso.get(lesson);
}

function bancoDelTema(course,lesson) {
  const tema=course.sourceId ? course.id : course.id+'--'+lesson.id;
  if(cinematica20[tema]) return {'Problemas con enunciado':cinematica20[tema].filter(x=>x.tipo==='Enunciado'),'Ejercicios formales':cinematica20[tema].filter(x=>x.tipo==='Formal')};
  if(tema==='motion--acceleration') return gruposDeAceleracion;
  if(course.id==='ecuaciones-bicuadradas') return bicuadradas;
  if(course.id==='circunferencia-tres-puntos') return tresPuntos;
  const propio=algebra20[tema] || algebra20[course.id] || geometria20[course.id] || especialidades20[course.id] || familiasAlgebra(course.standalone ? course.id : (course.sourceId || course.id)+'/'+(course.sourceLesson || lesson.id));
  if(propio) return propio;
  const relacion=practicaDeRelacion((course.sourceId || course.id)+'/'+(course.sourceLesson || lesson.id));
  return relacion;
}

// En bancos compuestos conservamos el orden de autor entre tareas de la misma
// exigencia. Las secuencias completas redactadas para un tema ya tienen su orden.
function ordenarParaPracticar(items) {
  function exigencia(item) {
    const pregunta=item.pregunta;
    if(/contraejemplo|refut[ae]|demuestra|demostraci[oó]n|condici[oó]n necesaria|condiciones necesarias|diseña|para qu[eé] valores|seg[uú]n el (?:valor|par[aá]metro)|qué (?:otro )?dato (?:falta|pedir)|es posible determinar/iu.test(pregunta)) return 3;
    if(/justifica|defiende|compara|razona|comprueba si|error (?:cometi|de)|decide si|qué ocurriría/iu.test(pregunta)) return 2;
    if(!item.widget && !pregunta.includes('\n') && /^(?:calcula|eval[uú]a|simplifica|convierte|expresa|escribe|identifica|cuenta)\b/iu.test(pregunta)) return 0;
    return 1;
  }
  return items.slice().sort((a,b)=>exigencia(a)-exigencia(b));
}

export function ejerciciosDePractica(course,lesson) {
  if(lesson.practica) return lesson.practica;
  // Un itinerario y el curso desglosado enseñan el mismo objetivo. Recuperar su
  // inicio conserva ese objetivo incluso si los demás capítulos tratan otra materia.
  if(!course.standalone && !course.sourceId){
    const original=cursoDeOrigen(course);
    const unidad=original.chapters.flatMap(ch=>ch.lessons).find(l=>l.id===lesson.id);
    const tema=topicCourse(original,unidad);
    return ejerciciosDePractica(tema,tema.chapters[0].lessons[0]);
  }
  const editorial=editorialesCompletos.get(course.sourceId ? course.id : course.id+'--'+lesson.id);
  if(editorial) return Object.fromEntries(Object.entries(editorial).map(([tipo,items])=>
    [tipo,items.map(item=>({...item,bancoTema:course.title}))]));
  const especifico=bancoDelTema(course,lesson);
  if(especifico){
    const titulo=course.sourceId || course.standalone ? course.title : lesson.title;
    const esIntroduccion=lesson.id==='inicio' || (!course.sourceId && !course.standalone);
    const locales=esIntroduccion ? null : actividades(course,lesson);
    const resultado={};
    const usados=new Set();
    for(const [nombre,items] of Object.entries(especifico)){
      const tipo=nombre==='Ejercicios formales'?'formales':'verbales';
      const propios=locales?.[tipo] || [];
      const elegidos=[];
      for(const x of propios){
        if(!usados.has(x.pregunta) && !Object.values(especifico).some(bank=>bank.some(e=>e.pregunta===x.pregunta))){
          elegidos.push(x);
          usados.add(x.pregunta);
        }
        if(elegidos.length===4)break;
      }
      const objetivos=terminosDePractica([lesson.title,lesson.summary,...(lesson.recap || [])].filter(Boolean).join(' '));
      const huecos=10-elegidos.length;
      const candidatos=items.map((item,i)=>({item,i,puntos:esIntroduccion ? 0 : [...terminosDePractica(item.pregunta)].filter(t=>objetivos.has(t)).length}));
      const banco=candidatos.filter(x=>!usados.has(x.item.pregunta)).sort((a,b)=>b.puntos-a.puntos).slice(0,huecos).sort((a,b)=>a.i-b.i);
      for(const {item} of banco){elegidos.push({...item,bancoTema:titulo});usados.add(item.pregunta);}
      resultado[nombre]=elegidos;
    }
    return resultado;
  }
  const hermanas=course.chapters.find(ch=>ch.lessons.includes(lesson))?.lessons || [];
  const unidades=[...new Set([...hermanas,...course.chapters.flatMap(ch=>ch.lessons)])];
  const practica=actividades(course,lesson);
  const claveTema=course.sourceId || course.standalone ? course.id : course.id+'--'+lesson.id;
  const nuevos=colecciones.map(c=>c[claveTema]).filter(Boolean);
  const complementos=unidades.filter(l=>l!==lesson).map(l=>({titulo:l.title, banco:actividades(course,l)}));
  function delTema(tipo) {
    const editorial=nuevos.flatMap(b=>b[tipo]).map(x=>({...x,bancoTema:course.title}));
    return [...practica[tipo],...editorial,...complementos.flatMap(({titulo,banco})=>
      banco[tipo].map(item=>({...item,procedencia:titulo})))];
  }
  const clave=item=>item.pregunta.trim().toLocaleLowerCase('es').replace(/\s+/g,' ');
  function unicos(tipo){
    const porPregunta=new Map();
    for(const item of delTema(tipo)){
      if(!item?.pregunta?.trim() || !item.solucion?.trim()) continue;
      const k=clave(item);
      if(!porPregunta.has(k))porPregunta.set(k,item);
    }
    return porPregunta;
  }
  const problemas=unicos('verbales'), formales=unicos('formales');
  // Reservar para cada grupo los ejercicios que solo encajan en él evita perder
  // preguntas cuando ambas clasificaciones reconocen un mismo enunciado.
  const escritos=[...problemas.values()].slice(0,10);
  const usados=new Set(escritos.map(clave));
  let disponibles=[...formales.values()].filter(i=>!usados.has(clave(i)));
  if(disponibles.length<10){
    const suplentes=[...problemas.values()].filter(i=>!usados.has(clave(i)) && !formales.has(clave(i)));
    for(let i=escritos.length-1;i>=0 && suplentes.length && disponibles.length<10;i--){
      const k=clave(escritos[i]);
      if(!formales.has(k))continue;
      usados.delete(k);
      escritos[i]=suplentes.shift();
      usados.add(clave(escritos[i]));
      disponibles.push(formales.get(k));
    }
    disponibles=[...formales.values()].filter(i=>!usados.has(clave(i)));
  }
  return {'Problemas con enunciado':ordenarParaPracticar(escritos),'Ejercicios formales':ordenarParaPracticar(disponibles.slice(0,10))};
}
