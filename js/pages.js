import { planStem } from './topics/plan-stem.js';
import { lecturasDelCurso } from './topics/referencias-del-curso.js';
import { cobertura } from './topics/cobertura.js';
import { conceptos } from './topics/conceptos.js';
import { basesRamas } from './topics/bases-ramas.js';
import { matematicas, fisica, especialidadesMatematicas, otrosCursosDeRama } from './topics/ramas.js';
import { prepararCurso, cursoDeOrigen } from './topics/preparar-curso.js';
// Every page except the lesson player. A page is { head, body, mount }:
//   head: the tags setHead() writes (title, description, canonical path, structured data);
//   body: the nodes that go into #app;
//   mount({ hydrating }): browser-only work once the body is in the document (scrolling, animation,
//     layout); it may return a cleanup. hydrating is true when the body replaces the same page
//     pre-rendered by scripts/build-site.mjs.
// The build renders these same functions in Node, so building a page must not touch window or layout.
import { h, toast } from './lib/dom.js';
import { mdi, md } from './lib/md.js';
import { icons, logo } from './lib/icons.js';
import { s } from './lib/svg.js';
import { prereqParts } from './lib/prereq.js';
import { store } from './store.js';
import { materia, materias, claveMateria, archivoPortada } from './topics/materias.js';
import { areasStem, perteneceAlArea, vinculadoARama } from './topics/areas-stem.js';
import { ramasStem } from './topics/ramas-stem.js';
import { principleArt } from './art.js';
import { blackHole } from './black-hole.js';
import { programa } from './topics/programa.js';
import { formulario } from './topics/formulario.js';
import { topicReference } from './topics/reference.js';
import { topicCourse } from './topics/course.js';
import { courses } from './courses/catalog.js';
import { REPO } from './feedback.js';
import { loadWidgets } from './widgets/index.js';
import { ORIGIN, paths } from './routes.js';
import { rerender } from './router.js';

const foldSearch = value => value.toLocaleLowerCase('es').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const aliases = { logs: 'logaritmos', log: 'logaritmos', mates: 'matematicas' };
const LEVELS = ["Básico", "Intermedio", "Avanzado"];
const HOME_TITLE = "Argon Learning: aprende matemáticas y ciencias practicando";

// the catalog has every course without its lesson steps; a full course loads when a lesson opens
const coursesById = new Map(courses.map(c => [c.id, c]));
export const getCourse = id => coursesById.get(id);
export async function loadCourse(id) {
  const meta = getCourse(id);
  const source = (await import(`./courses/${meta.sourceId || id}.js`)).default;
  if (!meta.sourceId) return prepararCurso(source);
  const original = cursoDeOrigen(source);
  const lesson = original.chapters.flatMap(ch => ch.lessons).find(l => l.id === meta.sourceLesson);
  return topicCourse(original, lesson);
}
const lessonsOf = (c) => c.chapters.flatMap((ch) => ch.lessons);

// Which courses each course names as helpful background (before), and which name it (after),
// in catalogue order. Built once, from the prereq texts (js/lib/prereq.js).
let related = null;
function relatedCourses(c) {
  if (!related) {
    related = new Map(courses.map((x) => [x.id, { before: [], after: [] }]));
    for (const x of courses) {
      for (const p of x.prereq ? prereqParts(x.prereq, pathways) : []) {
        if (!p.course) continue;
        related.get(x.id).before.push(p.course);
        related.get(p.course.id).after.push(x);
      }
    }
  }
  return related.get(c.id);
}
const pathways = courses.filter(c => !c.sourceId && !c.standalone);
const topics = courses.filter(c => c.sourceId || c.standalone);
const subjectName = (c) => ({math:'Matemáticas',physics:'Ciencias naturales',health:'Ciencias de la salud',science:'Ciencias naturales',technology:'Tecnología e informática',engineering:'Ingeniería'}[c.subject]);
const sentence = (t) => (/[.!?]$/.test(t) ? t : `${t}.`);
const toTop = ({ hydrating }) => {
  if (!hydrating) window.scrollTo(0, 0);
};

// ---------- structured data (schema.org) ----------
const PUBLISHER = { '@type': 'Organization', name: 'Argon Learning', url: `${ORIGIN}/` };
const breadcrumbs = (...items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: ORIGIN + path })),
});

// ---------- theme ----------
export function applyTheme(t) {
  if (t) document.documentElement.setAttribute('data-theme', t);
  else document.documentElement.removeAttribute('data-theme');
  document.querySelector('meta[name=theme-color]').content = t === 'light' ? '#ffffff' : '#000000';
}
const isDark = () => document.documentElement.dataset.theme !== 'light';

// ---------- shared chrome ----------
function header(active) {
  const st = store.streak();
  const themeBtn = h('button.icon-btn', {
    type: 'button',
    'aria-label': "Cambiar entre el modo claro y el oscuro",
    html: isDark() ? icons.sun : icons.moon,
    onClick: () => {
      const t = isDark() ? 'light' : 'dark';
      store.theme = t;
      applyTheme(t);
      themeBtn.innerHTML = isDark() ? icons.sun : icons.moon;
    },
  });
  return h('header.site-header',
    h('div.wrap',
      h('a.brand', { href: paths.home(), html: logo + '<span>Argon Learning</span>' }),
      h('nav.header-nav', { 'aria-label': "Navegación principal" },
        h('a', { href: paths.courses(), 'aria-current': active === 'courses' ? 'page' : null }, "Cursos")),
      h('div.header-right',
        h(`span.chip.streak${st.active ? '.is-active' : ''}`, { title: "Racha diaria", html: `${icons.flame}<span>${st.count}</span>` }),
        h('span.chip.xp', { title: "Puntos de experiencia totales", html: `${icons.bolt}<span>${store.xp}</span>` }),
        themeBtn)));
}

function footer() {
  return h('footer.site-footer',
    h('div.wrap',
      h('div', { html: `<strong style="color:var(--ink)">Argon Learning</strong>: matemáticas y ciencias interactivas y gratuitas. <a href="${paths.legal()}">Aviso legal</a> · <a href="${paths.legal()}#privacy">Privacidad</a> · Adaptación educativa independiente en español de <a href="https://openaha.org">OpenAha</a> (Kiarash Parvizi). Contenido adaptado bajo <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.es">CC BY-SA 4.0</a>` }),
      h('div',
        h('button.btn.btn-ghost.btn-sm', {
          type: 'button',
          onClick: () => {
            if (confirm("¿Quieres borrar todo el progreso, los puntos de experiencia y la racha de este dispositivo?")) {
              store.reset();
              rerender();
              toast("Se ha borrado tu progreso");
            }
          },
        }, "Borrar mi progreso"))));
}

// ---------- home ----------
export function homePage({ scrollToCourses = false } = {}) {
  const last = store.last && getCourse(store.last.courseId);
  const { art, mount: mountBlackHole } = blackHole();
  const cont = last ? continueCard(last) : null;

  const catalog = h('section.section#courses',h('div.wrap',h('h2.section-title','Cursos por materia'),
    h('a.back-link',{href:paths.temario()},'Abrir el catálogo completo'),materiaCatalog(new URLSearchParams(),true)));

  const how = h('section.section.band',
    h('div.wrap',
      h('div.section-head', h('div', h('h2.section-title', "Cómo se aprende con Argon Learning"), h('p.section-sub', "Las lecciones se basan en lo que sabemos sobre el aprendizaje: practicar, recibir una explicación en el momento y empezar por lo que podemos ver."))),
      h('div.principles',
        principle('doing', "Aprende practicando", "Antes de leer la explicación, haces una predicción, mueves una figura o resuelves un problema. Así puedes contrastar lo que pensabas con lo que ocurre."),
        principle('visual', "Primero, obsérvalo", "Primero exploras un dibujo o una simulación. Cuando aparece la fórmula, ya sabes qué representa."),
        principle("retroalimentación", "Aprende de los errores", "Cada respuesta recibe un comentario concreto al instante. Pulsa «¿Por qué?» para ver el razonamiento o inténtalo de nuevo."),
        principle('streak', "Un poco cada día", "Las lecciones duran entre 5 y 15 minutos. Vuelve cada día para mantener tu racha y ver cuánto has avanzado."))));

  // /courses/ shows the same page as the home page, so search engines are pointed to the home page
  const description = `Lecciones interactivas y gratuitas de matemáticas y ciencias: cursos ${topics.length}, desde fracciones hasta computación cuántica. Aprenda haciendo, con comentarios instantáneos. Sin cuenta, sin anuncios.`;
  return {
    head: {
      title: HOME_TITLE,
      description,
      path: paths.home(),
      jsonld: {
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'WebSite', '@id': `${ORIGIN}/#website`, name: 'Argon Learning', url: `${ORIGIN}/`, description, inLanguage: 'es', publisher: { '@id': `${ORIGIN}/#organization` } },
          { ...PUBLISHER, '@id': `${ORIGIN}/#organization`, sameAs: [REPO] },
        ],
      },
    },
    body: [header(scrollToCourses ? 'courses' : null), h('main', art, cont ? h('div.wrap', cont) : null, catalog, how), footer()],
    mount({ hydrating }) {
      if (scrollToCourses) requestAnimationFrame(() => document.getElementById('courses')?.scrollIntoView());
      else toTop({ hydrating });
      return mountBlackHole();
    },
  };
}

// ---------- catálogo ----------
const branchNames = new Map();
for (const [name,id] of [...matematicas.map(([,name,id])=>[name,id]),...fisica,...especialidadesMatematicas]) {
  for (const courseId of [id,...(otrosCursosDeRama[name] || [])]) {
    const names = branchNames.get(courseId) || [];
    names.push(name);
    branchNames.set(courseId,names);
  }
}
const searchIndex = new Map();
function materiaCatalog(params = new URLSearchParams(), preview = false) {
  const campo = areasStem.find(x=>x.id===params.get('area'));
  const ramas = campo ? ramasStem.filter(r=>r.area===campo.id) : [];
  function enlaceArea(id, q, nivel) {
    const destino=new URLSearchParams();
    if(q) destino.set('q',q);
    if(nivel) destino.set('nivel',nivel);
    if(id) destino.set('area',id);
    return paths.temario()+(destino.size?'?'+destino:'');
  }
  const navegacion=h('nav.stem-areas',{'aria-label':'Áreas de estudio'},
    [{id:'',nombre:'Todas las áreas'},...areasStem].map(({id,nombre})=>
      h('a.btn.btn-secondary',{dataset:{area:id},'aria-current':id===(campo?.id || '')?'page':null},nombre)));
  const list = h('div.materias-list');
  const status = h('p.muted', {role:'status'});
  const stage = params.get('etapa') || '';
  const eligible = stage ? new Set(cursosDeEtapa(stage).map(c=>c.id)) : null;
  const query = h('input.num-input.catalog-search', {type:'search',value:params.get('q') || '',placeholder:'Buscar un tema, por ejemplo, logaritmos','aria-label':'Buscar un tema',onInput:()=>render(true)});
  function selector(label, options, key) {
    const current=params.get(key) || '';
    return h('label.catalog-control',label,h('select.num-input',{'aria-label':label,onChange:()=>render(true)},
      ...options.map(([value,name])=>h('option',{value,selected:value===current},name))));
  }
  const level=selector('Dificultad',[['','Todas'],...LEVELS.map(n=>[n,n])],'nivel');
  const rama=campo ? selector('Rama',[['','Todas las ramas'],...ramas.map(r=>[r.id,r.nombre])],'rama') : null;
  const prioritarias=campo?.id==='medicina' ? campo.materias : [];
  const ordenMaterias=[...new Set([...prioritarias,...materias])];
  const sections = new Map(ordenMaterias.map(name=>[name,[]]));
  for(const c of courses) {
    if(campo && !perteneceAlArea(c,campo)) continue;
    if(eligible && !eligible.has(c.id)) continue;
    if(params.get('coleccion')==='ramas' && !Object.hasOwn(basesRamas,c.id) && !Object.hasOwn(conceptos,c.id)) continue;
    const name=materia(c);
    if(params.has('explorar') && (name==='Química y bioquímica' || !['math','physics'].includes(c.subject))) continue;
    sections.get(name).push(c);
    if(!searchIndex.has(c.id)) {
      const areas=areasStem.filter(a=>perteneceAlArea(c,a)).map(a=>a.nombre);
      const ramasDelCurso=ramasStem.filter(r=>vinculadoARama(c,r)).map(r=>r.nombre);
      searchIndex.set(c.id,foldSearch([c.title,c.tagline,c.stage || '',name,subjectName(c),getCourse(c.sourceId)?.title || '',
        ...(c.palabrasClave || []),...areas,...ramasDelCurso,...(branchNames.get(c.id) || []),...lessonsOf(c).map(l=>l.title)].join(' ')));
    }
  }
  const available=ordenMaterias.filter(name=>sections.get(name).length);
  const area=selector('Materia',[['','Todas las materias'],...available.map(n=>[claveMateria(n),n])],'materia');
  for(const group of sections.values()) group.sort((a,b)=>LEVELS.indexOf(a.level)-LEVELS.indexOf(b.level) || a.title.localeCompare(b.title,'es',{numeric:true}));
  function render(change = false) {
    const subject=area.querySelector('select').value || '', difficulty=level.querySelector('select').value || '';
    const q=query.value || '';
    const elegida=ramas.find(r=>r.id===rama?.querySelector('select').value);
    for(const a of navegacion.querySelectorAll('a')) a.setAttribute('href',enlaceArea(a.dataset.area,q,difficulty));
    const terms=foldSearch(q).split(/\s+/).filter(Boolean).map(t=>aliases[t] || t);
    if(change && !preview) {
      const updated=new URLSearchParams(params);
      for(const [key,value] of Object.entries({materia:subject,rama:elegida?.id,nivel:difficulty,q})) value ? updated.set(key,value) : updated.delete(key);
      history.replaceState(null,'',location.pathname+(updated.size?'?'+updated:''));
    }
    const nodes=[];
    let total=0, inicioRelacionadas=false;
    for(const [name,group] of sections) {
      if(subject && claveMateria(name)!==subject) continue;
      const matches=group.filter(c=>(!difficulty || c.level===difficulty) && (!elegida || vinculadoARama(c,elegida)) && terms.every(t=>searchIndex.get(c.id).includes(t)));
      if(!matches.length) continue;
      if(prioritarias.length && !prioritarias.includes(name) && !inicioRelacionadas){
        nodes.push(h('h2.catalog-relacionadas','Materias relacionadas con medicina'));
        inicioRelacionadas=true;
      }
      total+=matches.length;
      const show=preview ? matches.slice(0,4) : matches;
      const more=new URLSearchParams({materia:claveMateria(name)});
      if(campo) more.set('area',campo.id);
      if(elegida) more.set('rama',elegida.id);
      if(q) more.set('q',q);
      if(difficulty) more.set('nivel',difficulty);
      nodes.push(h('section.materia-section',h('div.materia-heading',h('h2',name),h('span.level-count',matches.length+' '+(matches.length===1?'curso':'cursos')),
        preview && show.length<matches.length ? h('a.back-link',{href:paths.temario()+'?'+more},'Ver todos') : null),
        h('div.course-grid',show.map(courseCard))));
    }
    status.textContent=elegida && !elegida.cursos.length && !elegida.relacionados.length ? 'Rama inventariada. Todavía no tiene cursos vinculados.' :
      total===0?'Ningún curso coincide con la búsqueda.':total+' '+(total===1?'curso':'cursos');
    list.replaceChildren(...nodes);
  }
  render();
  return h('div',navegacion,h('div.catalog-controls',query,rama,area,level),status,list);
}

export function temarioPage(params = new URLSearchParams(), path = paths.temario()) {
  if(params.get('plan')==='stem') {
    const body=h('main.page-enter.section',h('div.wrap',
      h('a.back-link',{href:paths.temario()},'Volver al catálogo'),
      h('h1','Plan de ampliación STEM'),
      h('p.section-sub','Temas propuestos para desarrollar. Abre una rama para consultar sus cursos previstos, los conocimientos previos y la fuente del programa.'),
      planStem.map(area=>h('section.materia-section',h('h2',area.nombre),
        area.ramas.map(r=>h('details',h('summary',r.nombre),
          r.prerrequisitos.length ? h('p','Conocimientos previos: '+r.prerrequisitos.join(', ')) : null,
          h('ul',r.cursos.map(c=>h('li',c))),h('a.back-link',{href:r.fuente},'Consultar la fuente de esta rama')))))));
    return {head:{title:'Plan de ampliación STEM · Argon Learning',description:'Ramas y cursos previstos.',path},body:[header('courses'),body,footer()],mount:toTop};
  }
  const stage=params.get('etapa');
  const area=areasStem.find(a=>a.id===params.get('area'));
  return {head:{title:(area?.nombre || 'Cursos por materia')+' · Argon Learning',description:'Cursos de matemáticas y ciencias organizados por temas.',path},
    body:[header('courses'),h('main.page-enter.section',h('div.wrap',
      h('h1',stage || area?.nombre || (params.get('coleccion')==='ramas' ? 'Cursos de ramas y especialidades' : 'Cursos por materia')),area ? null : h('a.btn.btn-secondary',{href:paths.temario()+'?explorar=1'},'Explorar ramas de matemáticas y física'),
      area ? null : h('p.section-sub',h('a.back-link',{href:stage?path:paths.temario()+'?programa=1'},stage?'Todas las materias':'Consultar el programa y los exámenes por etapa')),
      h('p',h('a.back-link',{href:paths.temario()+'?plan=stem'},'Consultar el plan de ampliación STEM')),materiaCatalog(params))),footer()],mount:toTop};
}

export function programaPage(initialStage = '') {
  const view = h('div');
  const render = (search = '') => {
    const terms = foldSearch(search).split(/\s+/).filter(Boolean);
    const sections = [];
    for (const [stage, blocks] of Object.entries(programa)) {
      const displayed = [];
      const associated = new Set(blocks.flatMap(b => b.ids));
      const extra = courses.filter(c => c.stage === stage && !associated.has(c.id));
      const rows = [...blocks];
      if (extra.length) rows.push({ name:'Más cursos de esta etapa', details:[], ids:extra.map(c => c.id) });
      for (const row of rows) {
        const links = row.ids.map(getCourse).filter(Boolean);
        const context = foldSearch([stage,row.name,...row.details].join(' '));
        const hits = links.filter(c => {
          const content = foldSearch([c.title,c.tagline,...lessonsOf(c).map(l=>l.title)].join(' '));
          return terms.every(t => context.includes(t) || content.includes(t));
        });
        if (!hits.length) continue;
        displayed.push(h('details.guide-part',{open: terms.length > 0},h('summary',row.name),
          ...row.details.map(line => h('p.prose',{html:md(line)})),
          h('ul',hits.map(c=>{
            const lessons = terms.length ? lessonsOf(c).filter(l=>terms.every(t=>foldSearch(l.title).includes(t))) : [];
            return h('li',h('a',{href:paths.course(c.id)},c.title),
              lessons.length ? h('ul',lessons.map(l=>h('li',h('a',{href:curriculumHref(c,l.id)},l.title)))) : null);
          }))));
      }
      if (displayed.length) sections.push(h('details.step-guide',{open:terms.length > 0 || stage === initialStage},
        h('summary',stage),...displayed, courses.some(c=>c.standalone && c.stage===stage) ? h('a.btn',{href:paths.temario()+'?examen='+encodeURIComponent(stage)},'Examen de la etapa') : null));
    }
    view.replaceChildren(...(sections.length ? sections : [h('p','No se han encontrado temas con esa búsqueda.')]));
  };
  const search = h('input.num-input.catalog-search',{type:'search',placeholder:'Buscar, por ejemplo, circunferencia o Primaria',
    'aria-label':'Buscar en el temario',onInput:e=>render(e.target.value)});
  render();
  return {head:{title:'Matemáticas por etapa · Argon Learning',description:'Temas y ejercicios desde la escuela hasta las especializaciones universitarias.',path:paths.temario()},
    body:[header(),h('main.page-enter.section',h('div.wrap',h('a.back-link',{href:paths.courses()},'Todos los cursos'),
      h('h1','Matemáticas por etapa'),h('p.section-sub','Abre una etapa para consultar su temario y acceder a los cursos disponibles.'),search,view)),footer()],mount:toTop};
}

// ---------- Créditos y privacidad de la edición española ----------
export function legalPage() {
  const page = h('section.text-page.wrap',
    h('h1', 'Créditos y privacidad'),
    h('p', 'Argon Learning es una adaptación educativa independiente en español de ',
      h('a', {href:'https://openaha.org'}, 'OpenAha'), ', el proyecto original de Kiarash Parvizi.'),
    h('p', 'Esta edición traduce y amplía el material con cursos, ilustraciones y ejercicios. ',
      h('a', {href:'/LICENSE-CONTENT.md'}, 'Licencias del contenido'), ' · ',
      h('a', {href:'/LICENSE'}, 'Licencia del código MIT')),
    h('h2#privacy', 'Privacidad'),
    h('p', 'Tu progreso y tus preferencias se guardan en este navegador. Puedes borrarlos desde el pie de página.'),
    h('p', 'GitHub Pages aloja esta edición. ',
      h('a', {href:'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement'}, 'Privacidad de GitHub')),
    h('p', 'El botón «Proponer una mejora» abre GitHub. Tú decides si publicas la sugerencia en el ',
      h('a', {href: REPO + '/issues'}, 'repositorio de Argon Learning'), '.'));
  return {
    head: {title:'Créditos y privacidad · Argon Learning', description:'Origen, licencias y privacidad de esta edición.', path:paths.legal(), noindex:true},
    body: [header(), h('main.page-enter', page), footer()],
    mount: ({ hydrating }) => {
      const target = location.hash && document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
      else toTop({ hydrating });
    },
  };
}

// ---------- page not found ----------
// course: set when the address names a known course but a lesson it doesn't have
export function notFoundPage(course = null) {
  const page = h('section.text-page.wrap',
    h('div.eyebrow', "error 404"),
    h('h1', "Página no encontrada"),
    h('p', course
      ? `${course.title} no tiene ninguna lección en esta dirección. Es posible que se le haya cambiado el nombre o se haya movido.`
      : "No hay ninguna página en esta dirección. Es posible que se haya movido o que el enlace tenga un error tipográfico."),
    h('div.about-cta',
      course ? h('a.btn', { href: paths.course(course.id) }, `Ir a ${course.title}`) : h('a.btn', { href: paths.courses() }, "Explorar los cursos"),
      h('a.btn.btn-secondary', { href: paths.home() }, "Volver al inicio")));
  return {
    head: { title: "Página no encontrada · Argon Learning", description: "No hay ninguna página en esta dirección.", noindex: true },
    body: [header(), h('main.page-enter', page), footer()],
    mount: toTop,
  };
}

function principle(art, title, text) {
  return h('article.tcard.principle', h('div.art', { html: principleArt[art] }), h('h3', title), h('p', text));
}

function imagenPortada(c, loading='lazy') {
  return h('img', {src:archivoPortada(c), width:3840, height:2160, alt:'', loading, decoding:'async'});
}
function courseCard(c) {
  const pr = store.courseProgress(c);
  const lessons = pr.total;
  return h(`a.tcard.course-card.subject-${c.subject}`, { href: paths.course(c.id) },
    h('div.cover', imagenPortada(c)),
    h('div.body',
      h('div.eyebrow', `${c.sourceId ? getCourse(c.sourceId).title : subjectName(c)} · ${c.level}`),
      h('h3', c.title),
      h('p.tagline', c.tagline),
      h('div.meta',
        pr.done ? h('div.progress', h('span', { style: { width: pr.pct * 100 + '%' } })) : h('span', `${lessons} lecciones`),
        pr.done ? h('span', `${pr.done}/${lessons}`) : h('span', `${c.chapters.length} ${c.chapters.length === 1 ? "capítulo" : "capítulos"}`))));
}

function nextLesson(c) {
  return lessonsOf(c).find((l) => !store.lesson(c.id, l.id)?.done) || null;
}
function curriculumHref(c, lessonId) {
  return paths.lesson(c.id, lessonId);
}

function nextLessonHref(c) {
  const n = nextLesson(c);
  return n ? curriculumHref(c, n.id) : paths.course(c.id);
}

function continueCard(c) {
  const n = nextLesson(c);
  const pr = store.courseProgress(c);
  return h(`a.tcard.continue-card.subject-${c.subject}`, { href: nextLessonHref(c) },
    h('div.cover', imagenPortada(c)),
    h('div',
      h('div.eyebrow', "Seguir aprendiendo"),
      h('h3', n ? n.title : c.title),
      h('div', { class: 'muted', style: { fontSize: '15px' } }, `Lecciones ${c.title} · ${pr.done}/${pr.total}`)),
    h('span.btn.btn-sm', n ? "Retomar" : "Repasar"));
}

// ---------- course ----------
export function coursePage(c) {
  const pr = store.courseProgress(c);
  const n = nextLesson(c);
  const all = lessonsOf(c);
  const base = c.base || basesRamas[c.id] || conceptos[c.id]?.base;
  const lecturas = lecturasDelCurso(c);
  const mins = all.reduce((a, l) => a + l.minutes, 0);

  const hero = h('section.course-hero',
    h('div.wrap',
      h('div',
        h('a.back-link', { href: paths.courses(), html: icons.left + "<span>Todos los cursos</span>" }),
        h('div.eyebrow', { style: { marginTop: '22px' } }, `${subjectName(c)} · ${c.level}`),
        h('h1', c.title),
        h('div.desc', { html: md(c.description) }),
        c.standalone ? h('a.back-link',{href:paths.temario()+'?etapa='+encodeURIComponent(c.stage)},c.stage) : null,
        c.sourceId ? h('a.back-link', { href: paths.course(c.sourceId) }, getCourse(c.sourceId).title) : null,
        h('div.course-stats',
          h('span', { html: `${icons.book}${all.length} lecciones` }),
          h('span', { html: `${icons.clock}≈${Math.round(mins / 5) * 5} min de lecciones` }),
          h('span', { html: `${icons.check}${pr.done}/${pr.total} completadas` })),
        h('div', { style: { display: 'flex', gap: '12px', flexWrap: 'wrap' } },
          h('a.btn', { href: curriculumHref(c, (n || all[0]).id) }, pr.done === 0 ? "Empezar el curso" : n ? "Continuar" : "Repasar desde el principio"),
          base ? h('a.back-link',{href:paths.course(base)},'Repasar la base · '+getCourse(base).title) : null,
          c.prereq ? h('span.muted.prereq', "Conocimientos previos recomendados: ", prereqParts(c.prereq, pathways).map((p) => (p.course ? h('a', { href: paths.course(p.course.id) }, p.course.title) : p.text))) : null)),
      h('a.cover', {href:archivoPortada(c), target:'_blank', rel:'noopener',
        'aria-label':'Ampliar la portada de '+c.title+' en 4K', title:'Ampliar portada en 4K'}, imagenPortada(c,'eager'))));

  const chapters = h('div.chapters.wrap');
  let lessonNum = 0;
  c.chapters.forEach((ch, ci) => {
    const path = h('ol.path');
    ch.lessons.forEach((l) => {
      const k = lessonNum++;
      const done = store.lesson(c.id, l.id)?.done;
      const isNext = n && n.id === l.id;
      const off = [0, 1, 1.5, 1, 0, -1, -1.5, -1][k % 8];
      const nodeIcon = done ? icons.check : isNext ? icons.play : icons[l.icon] || icons.star;
      path.append(
        h('li.path-item', { style: { '--off': off } },
          h('div.node-col',
            h(`a.node${done ? '.is-done' : ''}${isNext ? '.is-next' : ''}`, { href: curriculumHref(c, l.id), 'aria-label': `${l.title}${done ? " (completada)" : ''}`, html: nodeIcon })),
          h('a.node-label', { href: curriculumHref(c, l.id) },
            h('strong', l.title),
            h('span', l.summary || `${l.nSteps} pasos`)),
          h('a.back-link',{href:paths.practice(c.id,l.id),'aria-label':'Abrir los 20 ejercicios de '+l.title},'Práctica · 20 ejercicios'),
          !c.sourceId && !c.standalone ? h('a.back-link', { href: paths.course(c.id + '--' + l.id) }, 'Profundizar en este tema') : null));
    });
    chapters.append(
      h('section.chapter',
        h('div.chapter-head', h('div.num', String(ci + 1)), h('div', h('h2', ch.title), ch.summary ? h('p', ch.summary) : null)),
        path));
  });

  // courses that name this one as helpful background: where a learner can go next
  const { before, after: relatedAfter } = relatedCourses(c);
  const siblings = c.sourceId ? getCourse(c.sourceId).chapters.find(ch => ch.lessons.some(l => l.id === c.sourceLesson)).lessons : [];
  const after = c.sourceId ? siblings.filter(l => l.id !== c.sourceLesson).map(l => getCourse(c.sourceId + '--' + l.id)) : relatedAfter;
  const next = after.length
    ? h('section.section.next-courses',
      h('div.wrap',
        h('div.section-head', h('div', h('h2.section-title', c.sourceId ? "Temas del mismo capítulo" : "Cursos que continúan este tema"), h('p.section-sub', c.sourceId ? getCourse(c.sourceId).title : `Estos cursos se apoyan en lo que has aprendido en ${c.title}.`))),
        h('div.course-grid', after.map(courseCard))))
    : null;

  const url = ORIGIN + paths.course(c.id);
  const suffix = ` Curso interactivo gratuito con lecciones prácticas ${all.length}.`;
  const tagline = sentence(c.tagline);
  return {
    head: {
      title: `${c.title} · Curso interactivo gratuito · Argon Learning`,
      description: tagline.length + suffix.length <= 160 ? tagline + suffix : tagline,
      path: paths.course(c.id),
      jsonld: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Course',
            '@id': url,
            name: c.title,
            description: tagline,
            url,
            provider: PUBLISHER,
            inLanguage: 'es',
            isAccessibleForFree: true,
            educationalLevel: c.level,
            timeRequired: `PT${mins}M`,
            syllabusSections: c.chapters.map((ch) => ({ '@type': 'Syllabus', name: ch.title, description: ch.summary })),
            ...(before.length ? { coursePrerequisites: before.map((p) => ({ '@type': 'Course', '@id': ORIGIN + paths.course(p.id), name: p.title })) } : {}),
          },
          breadcrumbs(['Argon Learning', paths.home()], [c.title, paths.course(c.id)]),
        ],
      },
    },
    body: [header(), h(`main.page-enter.subject-${c.subject}`, hero, cobertura(c,loadCourse), formulario(c,loadCourse), c.sourceId ? topicReference(c,loadCourse) : null, chapters, h('section.wrap.chapter',h('h2','Examen final'),h('p','Resuelve los problemas por tu cuenta. Podrás consultar las soluciones después de entregar.'),h('a.btn',{href:paths.exam(c.id)},'Abrir examen final')), lecturas.length ? h('section.wrap.chapter', h('h2','Para seguir leyendo'),h('ul',lecturas.map(f=>h('li',h('a',{href:f.url},f.title))))) : null, next), footer()],
    mount({ hydrating }) {
      toTop({ hydrating });
      requestAnimationFrame(() => drawPaths(chapters));
      // fetch the course and the widgets of the lesson the main button opens, so it starts at once
      const first = n || all[0];
      loadCourse(c.id)
        .then((full) => loadWidgets(lessonsOf(full).find((l) => l.id === first.id)))
        .catch(() => {});
      const onResize = () => drawPaths(chapters);
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    },
  };
}

// connect lesson nodes with a dotted curve
function drawPaths(container) {
  container.querySelectorAll('ol.path').forEach((ol) => {
    ol.querySelector('.path-svg')?.remove();
    const nodes = [...ol.querySelectorAll('.node')];
    if (nodes.length < 2) return;
    const base = ol.getBoundingClientRect();
    const pts = nodes.map((n) => {
      const r = n.getBoundingClientRect();
      return { x: r.left - base.left + r.width / 2, y: r.top - base.top + r.height / 2 };
    });
    let d = `M${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i];
      const my = (a.y + b.y) / 2;
      d += ` C${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}`;
    }
    const svg = s('svg', { class: 'path-svg', width: base.width, height: base.height }, s('path', { d }));
    ol.prepend(svg);
  });
}

// ---------- lesson ----------
// The lesson player (js/lesson.js) draws the page; this is its <head>. c and l come from the catalog.
export function lessonHead(c, l) {
  const path = paths.lesson(c.id, l.id);
  return {
    title: `${l.title} · ${c.title} · Argon Learning`,
    description: `Lección interactiva gratuita ${l.summary ? `${sentence(l.summary)} ` : ''}Pertenece a ${c.title}. Tiene ${l.nSteps} pasos y dura unos ${l.minutes} minutos, más el tiempo que dediques a la práctica.`,
    path,
    jsonld: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'LearningResource',
          '@id': ORIGIN + path,
          name: l.title,
          ...(l.summary ? { description: l.summary } : {}),
          url: ORIGIN + path,
          learningResourceType: "Lección interactiva",
          provider: PUBLISHER,
          inLanguage: 'es',
          isAccessibleForFree: true,
          educationalLevel: c.level,
          timeRequired: `PT${l.minutes}M`,
          isPartOf: { '@type': 'Course', '@id': ORIGIN + paths.course(c.id), name: c.title },
        },
        breadcrumbs(['Argon Learning', paths.home()], [c.title, paths.course(c.id)], [l.title, path]),
      ],
    },
  };
}

// What a lesson's address shows before the player starts, written into the page by the build: an outline
// for search engines, link previews and browsers without JavaScript. Where JavaScript runs (html.js),
// css/components.css hides it and the player replaces it.
// c and l come from the catalog; full is the lesson with its steps and recap.
export function lessonOutline(c, l, full) {
  const all = lessonsOf(c);
  const i = all.findIndex((x) => x.id === l.id);
  const [prev, next] = [all[i - 1], all[i + 1]];
  return h('div.lesson-static',
    header(),
    h('main',
      h('article.text-page.lesson-outline.wrap',
        h('a.back-link', { href: paths.course(c.id), html: `${icons.left}<span>${c.title}</span>` }),
        h('div.eyebrow', `${subjectName(c)} · ${c.level} · Lección ${i + 1} de ${all.length}`),
        h('h1', l.title),
        l.summary ? h('p.lead', l.summary) : null,
        h('p', `Una lección interactiva con ${l.nSteps} pasos, aproximadamente ${l.minutes} minutos: usted predice, arrastra y resuelve, con comentarios instantáneos sobre cada respuesta. Se ejecuta en su navegador y necesita JavaScript.`),
        h('h2', "Qué aprenderás"),
        h('ul', full.recap.map((r) => h('li', { html: mdi(r) }))),
        h('h2', "Pasos"),
        h('ol', full.steps.filter((st) => st.title).map((st) => h('li', { html: mdi(st.title) }))),
        h('nav.lesson-pager', { 'aria-label': "Lecciones" },
          prev ? h('a', { href: paths.lesson(c.id, prev.id), rel: 'prev' }, `Anterior: ${prev.title}`) : null,
          next ? h('a', { href: paths.lesson(c.id, next.id), rel: 'next' }, `Siguiente: ${next.title}`) : h('a', { href: paths.course(c.id) }, `Volver a ${c.title}`)))),
    footer());
}

export function cursosDeEtapa(stage) {
  if (!Object.hasOwn(programa,stage)) return stage ? courses.filter(c=>c.standalone && c.stage===stage) : [];
  const ids=new Set(programa[stage].flatMap(b=>b.ids));
  return courses.filter(c=>ids.has(c.id) || (c.standalone && c.stage===stage));
}

export function ramasPage(params=new URLSearchParams()) {
  return {
    head:{title:'Ramas de matemáticas y física · Argon Learning',path:paths.temario(),description:'Cursos interactivos ordenados por materia.'},
    body:[header('courses'),h('main.page-enter.section',h('div.wrap',
      h('a.back-link',{href:paths.temario()},'Todos los cursos'),
      h('h1','Ramas de matemáticas y física'),
      h('p',h('a.back-link',{href:paths.temario()+'?coleccion=ramas'},'Ver la colección de ramas y especialidades')),
      h('p',h('a.back-link',{href:paths.temario()+'?plan=stem'},'Consultar el plan de ampliación STEM')),materiaCatalog(params))),footer()],
    mount:toTop
  };
}
