import { h } from './dom.js';

// Algunas actividades consultan el mismo conjunto de datos durante todo el curso.
export function tablasDelCurso(curso, examen=false) {
  const datos=examen ? curso?.tablasDeExamen : curso?.tablasDeTrabajo;
  if (!datos?.length) return null;
  const tablas=datos.map(({nombre,columnas,filas})=>
    h('div.tabla-desplazable',{tabindex:0,role:'region','aria-label':'Tabla '+nombre},
      h('table.md-table',h('caption',nombre),
        h('thead',h('tr',columnas.map(col=>h('th',{scope:'col'},col)))),
        h('tbody',filas.map(fila=>h('tr',fila.map(v=>h('td',v===null?'NULL':String(v)))))))));
  return h('details.guide-part',h('summary',examen?'Consultar los datos del club de senderismo':'Consultar los datos de la biblioteca'),...tablas);
}
