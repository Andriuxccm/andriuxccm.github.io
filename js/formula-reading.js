import { h } from './lib/dom.js';

const names = {
  '+':'más', '−':'menos', '×':'por', '·':'por', '/':'dividido entre', '=':'igual a', '≠':'distinto de',
  '≈':'aproximadamente igual a', '≤':'menor o igual que', '≥':'mayor o igual que', '<':'menor que','>':'mayor que',
  'π':'pi', 'θ':'theta', 'α':'alfa', 'β':'beta', 'γ':'gamma', 'λ':'lambda', 'μ':'mu', 'ρ':'rho',
  'ω':'omega', 'Ω':'omega mayúscula', 'Δ':'delta mayúscula', 'Σ':'sigma mayúscula','σ':'sigma',
  '∞':'infinito', '→':'tiende a o conduce a', '±':'más o menos', '∝':'es proporcional a',
  'sin':'seno', 'cos':'coseno', 'tan':'tangente', 'ln':'logaritmo natural', 'log':'logaritmo',
  '∏':'producto', '∮':'integral sobre un recorrido cerrado', 'lim':'límite', 'limsup':'límite superior',
  'liminf':'límite inferior', 'det':'determinante', 'max':'máximo', 'min':'mínimo',
  '∀':'para todo', '∃':'existe', '∉':'no pertenece a', '⊆':'es subconjunto de',
  '∅':'conjunto vacío', '⇔':'si y solo si', '⇒':'implica', '↦':'se transforma en',
  '∇':'nabla', '∼':'similar o asintóticamente equivalente según el contexto',
  '≡':'equivalente o idéntico según el contexto', '∠':'ángulo',
  'φ':'fi', 'ϕ':'fi', 'ε':'épsilon', 'ϵ':'épsilon', 'δ':'delta', 'κ':'kappa', 'τ':'tau', 'ν':'nu',
  'ψ':'psi', 'Ψ':'psi mayúscula', 'ℝ':'los números reales', 'ℂ':'los números complejos',
  'ℕ':'los números naturales', 'ℤ':'los números enteros', 'ℚ':'los números racionales',
  '∑':'sumatorio', '∫':'integral', '∂':'derivada parcial', '∈':'pertenece a', '∩':'intersección','∪':'unión',
};
function read(node) {
  const ch = [...node.children];
  const val = i => ch[i] ? read(ch[i]) : '';
  switch (node.localName) {
    case 'semantics': return val(0);
    case 'annotation': case 'mphantom': return '';
    case 'mfrac': return '(' + val(0) + ') dividido entre (' + val(1) + ')';
    case 'msqrt': return 'raíz cuadrada de (' + ch.map(read).join(' ') + ')';
    case 'mroot': return 'raíz de índice ' + val(1) + ' de (' + val(0) + ')';
    case 'msup': return val(0) + ' elevado a (' + val(1) + ')';
    case 'msub': return val(0) + (ch[0].textContent === 'log' ? ' en base ' : ' subíndice ') + val(1);
    case 'munder': return val(0) + ' con ' + val(1);
    case 'mover': return val(0) + ' con ' + val(1) + ' encima';
    case 'munderover': return val(0) + ' desde ' + val(1) + ' hasta ' + val(2);
    case 'msubsup':
      if (['∑','∏','∫','∮'].includes(ch[0]?.textContent)) return val(0) + ' desde ' + val(1) + ' hasta ' + val(2);
      return val(0) + ' subíndice ' + val(1) + ' con superíndice ' + val(2);
    case 'mtr': return 'fila: ' + ch.map(read).join(', ');
    default: return ch.length ? ch.map(read).filter(Boolean).join(' ') : (names[node.textContent] || node.textContent);
  }
}

// Bind a name only when the lesson explicitly gives one; e.g. "donde $k$ es la constante".
function definitions(step, lesson, sources) {
  const found = new Map();
  for (const other of [step, ...(lesson?.steps || [])]) {
    const prose = [other.body, other.after, other.explain].filter(Boolean).join('\n');
    const patterns = [
      { re: /(?:^|[\s,(])\$([a-zA-Z]|\\[a-zA-Z]+)\$\s+(?:representa|denota|mide|indica|es)\s+((?:el|la|los|las|un|una)\s+[^$;:.!?\n,]{2,75})(?=[;:.!?\n,]|$)/gi, symbol:1, meaning:2 },
      { re: /\*\*([\p{L}][\p{L} -]{1,48})\*\*\s*\(\$([a-zA-Z]|\\[a-zA-Z]+)\$\)/gu, symbol:2, meaning:1 },
    ];
    for (const pattern of patterns) for (const m of prose.matchAll(pattern.re)) {
      const symbol = m[pattern.symbol];
      const isToken = sources.some(src => (src.match(/\\[a-zA-Z]+|[a-zA-Z]/g)||[]).includes(symbol));
      if (!isToken) continue;
      const meaning = m[pattern.meaning].replace(/\*+/g,'').trim();
      const label = symbol.replace(/^\\/,'') + ' — ' + meaning;
      found.set(label, 'En «'+other.title+'»: '+label);
    }
  }
  return [...found.values()];
}

// Read only math already on screen. Symbols with field-dependent meanings are
// explained using the author's adjacent prose when the step actually defines them.
export function formulaReading(container, step, lesson) {
  const formulas = [...container.querySelectorAll(':scope > .prose .katex, :scope > .prompt .katex, .numeric .lhs .katex')];
  if (!formulas.length) return null;
  const panel = h('details.guide-part', h('summary', 'Cómo se lee la fórmula'));
  panel.addEventListener('toggle', () => {
    if (!panel.open || panel.childElementCount > 1) return;
    const seen = new Set();
    for (const formula of formulas) {
      const math = formula.querySelector('math');
      const source = math?.querySelector('annotation')?.textContent;
      if (!math || !source || seen.has(source)) continue;
      seen.add(source);
      panel.append(h('div.prose', formula.cloneNode(true), h('p', read(math))));
    }
    const symbols = definitions(step, lesson, [...seen]);
    if (symbols.length) panel.append(h('ul', symbols.map(s => h('li', s))));
  });
  return panel;
}
