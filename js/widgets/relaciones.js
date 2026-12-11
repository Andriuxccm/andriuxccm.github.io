import {h} from '../lib/dom.js';
export function relaciones(box){
  const autores=[[1,'Ada'],[2,'Luz'],[3,'Leo']], libros=[['L1','Mareas',2],['L2','Prismas',1],['L3','Órbitas',2]];
  const tabla=(titulo,cabecera,filas)=>h('table.md-table',h('caption',titulo),h('thead',h('tr',cabecera.map(t=>h('th',{scope:'col'},t)))),h('tbody',filas.map(f=>h('tr',f.map(t=>h('td',String(t)))))));
  const selector=h('select.num-input',{'aria-label':'Filas de autores que se conservan'},
    h('option',{value:'inner'},'Solo autores con libros'),h('option',{value:'left'},'Todos los autores'));
  const resultado=h('div',{'aria-live':'polite'});
  function cruzar(){
    const filas=autores.flatMap(([id,nombre])=>{
      const obras=libros.filter(x=>x[2]===id);
      return obras.length?obras.map(l=>[nombre,l[1]]):selector.value==='left'?[[nombre,'NULL']]:[];
    });
    resultado.replaceChildren(tabla('Resultado',['Autor','Título'],filas));
  }
  selector.onchange=cruzar;
  box.append(tabla('Autores',['id','nombre'],autores),tabla('Libros',['id','título','autor_id'],libros),
    h('label','Une autores.id con libros.autor_id ',selector),resultado);
  cruzar();
  return {};
}
