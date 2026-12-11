// Las materias organizan las tarjetas. Un tema interdisciplinar puede aparecer
// en varias áreas sin que cambien su dirección ni el progreso del estudiante.
import { materia } from './materias.js';
import { ramasStem } from './ramas-stem.js';

export const areasStem = [
  {id:'matematicas', nombre:'Matemáticas', materias:['Aritmética y medida','Geometría','Álgebra y ecuaciones','Funciones y trigonometría','Cálculo y análisis','Probabilidad y estadística','Combinatoria, grafos y teoría de números','Lógica, fundamentos y topología','Modelización y métodos numéricos','Economía, decisiones y juegos']},
  {id:'ciencias', nombre:'Ciencias naturales', materias:['Mecánica y fluidos','Ondas, sonido y óptica','Electricidad y magnetismo','Termodinámica y física moderna','Astronomía y ciencias de la Tierra','Química y bioquímica'], cursos:['epidemics','populations','procesos-biologicos']},
  {id:'tecnologia', nombre:'Tecnología e informática', materias:['Informática y ciencia de datos'], cursos:['graphics','quantumcomp','semiconductors']},
  {id:'ingenieria', nombre:'Ingeniería', materias:[], cursos:['electricity','machines','materials','grid','control','control-optimo','rc','flight','rockets','acustica-arquitectonica','fotonica-guiada','semiconductors','instrumentacion-metrologia','teoria-elasticidad','medios-porosos']},
  {id:'medicina', nombre:'Medicina y ciencias de la salud', materias:['Biología celular y molecular','Embriología humana','Virología e inmunología','Anatomía y fisiología humanas'], cursos:['bodyphysics','drugs','epidemics','biofisica-medicion']}
];

const cursosPorArea = new Map(areasStem.map(area=>[area.id,new Set([
  ...(area.cursos || []),...ramasStem.filter(r=>r.area===area.id).flatMap(r=>r.cursos)
])]));
const relacionadosPorArea=new Map(areasStem.map(a=>[a.id,new Set(ramasStem.filter(r=>r.area===a.id).flatMap(r=>r.relacionados))]));
export function vinculadoARama(c,r) {
  return r.cursos.includes(c.id) || r.cursos.includes(c.sourceId) || r.relacionados.includes(c.id);
}
export function perteneceAlArea(curso, area) {
  const ids=cursosPorArea.get(area.id);
  return area.materias.includes(materia(curso)) || ids.has(curso.id) || ids.has(curso.sourceId) || relacionadosPorArea.get(area.id).has(curso.id);
}
