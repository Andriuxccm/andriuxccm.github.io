import { referenciasEspecialidades } from './referencias-especialidades.js';
import { referenciasDeConsulta } from './referencias-de-consulta.js';
import { referenciasMatematicas } from './referencias-matematicas.js';
import { referenciasCiencias } from './referencias-ciencias.js';
import { conceptos } from './conceptos.js';

const referenciaPorCurso={
  motion:['OpenStax · Caída libre','https://openstax.org/books/university-physics-volume-1/pages/3-5-free-fall'],
  derivatives:['OpenStax · Aplicaciones de las derivadas','https://openstax.org/books/calculus-volume-1/pages/4-introduction'],
  heat:['OpenStax · Temperatura y calor','https://openstax.org/books/university-physics-volume-2/pages/1-introduction'],
  thermo:['OpenStax · Equilibrio térmico, calor y cambios de fase','https://openstax.org/books/university-physics-volume-2/pages/1-introduction'],
  'topologia-algebraica':['Allen Hatcher · Algebraic Topology','https://pi.math.cornell.edu/~hatcher/AT/ATpage.html']
};

export function lecturasDelCurso(c) {
  const fuentes = c.id==='functions--logarithms' ? [
    {title:'OpenStax · Funciones logarítmicas (6.3)',url:'https://openstax.org/books/algebra-and-trigonometry-2e/pages/6-3-logarithmic-functions'},
    {title:'OpenStax · Gráficas (6.4)',url:'https://openstax.org/books/algebra-and-trigonometry-2e/pages/6-4-graphs-of-logarithmic-functions'},
    {title:'OpenStax · Propiedades (6.5)',url:'https://openstax.org/books/algebra-and-trigonometry-2e/pages/6-5-logarithmic-properties'},
    {title:'OpenStax · Ecuaciones (6.6)',url:'https://openstax.org/books/algebra-and-trigonometry-2e/pages/6-6-exponential-and-logarithmic-equations'}
  ] : c.fuentes || conceptos[c.id]?.fuentes || [];
  const idOrigen=c.sourceId || c.id;
  const ref=referenciaPorCurso[idOrigen] || (['racionalizacion','ecuaciones-radicales','fracciones-algebraicas','operaciones-radicales','algebra','powers'].includes(idOrigen) ? ['OpenStax · Potencias, radicales, polinomios y expresiones racionales','https://openstax.org/books/algebra-and-trigonometry-2e/pages/1-introduction-to-prerequisites'] : null);
  const manual = referenciasMatematicas[c.id] || referenciasCiencias[c.id] ||
    referenciasMatematicas[idOrigen] || referenciasCiencias[idOrigen];
  const lecturas = [...fuentes];
  const especialidad=referenciasEspecialidades[c.id] || referenciasEspecialidades[idOrigen];
  const consulta=referenciasDeConsulta[c.id] || referenciasDeConsulta[idOrigen];
  for (const lectura of [manual, especialidad, consulta, ref && {title:ref[0],url:ref[1]}]) {
    if (lectura && !lecturas.some(f=>f.url===lectura.url)) lecturas.push(lectura);
  }
  return lecturas;
}
