// Cada actividad incluye los datos que el alumno necesita, también fuera de la figura original.
const numero = new Intl.NumberFormat('es-ES', { useGrouping: false, maximumFractionDigits: 8 });
const fmt = n => numero.format(n);
const ficha = (pregunta, solucion) => ({pregunta, solucion});

function algebra(expresion,tema) {
  const expr = expresion.replace(/\\(?:blue|teal|coral|violet)\{([^{}]*)\}/g, '$1')
    .replace(/\{,\}/g, '.').replace(/−/g, '-').replace(/\\(?:,|;|!)/g, '').replace(/\s+/g, '');
  // En las figuras de triángulos, dos vértices consecutivos nombran un segmento.
  // Los distractores de análisis dimensional tampoco son premisas físicas.
  if (tema==='trig/law-of-sines' && expr==='a=BC') return ficha(
    'Identifica los lados opuestos a A y B en un triángulo ABC. Si BC mide 4, AC mide 6 y A mide 30°, ¿qué valor debe tener sen B?',
    'BC está frente a A y AC frente a B. La ley de los senos da BC/sen A=AC/sen B. Así, sen B=(6/4)sen 30°=3/4.');
  if (tema==='units/dimensions' && expr==='d=gt') return ficha(
    'Una distancia d depende solo de una aceleración g y del tiempo t mediante d=Cgᵃtᵇ, con C sin dimensiones. Determina los exponentes y explica qué parte de la ley queda abierta.',
    'La dimensión de gᵃtᵇ es longitudᵃ·tiempoᵇ⁻²ᵃ. Para obtener una longitud se requieren a=1 y b−2a=0, es decir, b=2. El análisis dimensional no fija el valor numérico de C.');
  // Solo se despejan relaciones con tres símbolos escalares distintos.
  const cociente = /^([a-zA-Z])=(?:\\[dt]?frac\{([a-zA-Z])\}\{([a-zA-Z])\}|([a-zA-Z])\/([a-zA-Z]))$/.exec(expr);
  if (cociente) {
    const [, y, n1, d1, n2, d2] = cociente, n = n1 || n2, d = d1 || d2;
    if (new Set([y,n,d]).size === 3) return ficha(
      `En la relación escalar $${expresion}$, con $${d}\\ne 0$, ¿cómo recuperarías $${d}$ conociendo $${y}$ y $${n}$? Estudia también el caso $${y}=0$.`,
      `Multiplica ambos lados por $${d}$ para obtener $${y}\\,${d}=${n}$. Si $${y}\\ne0$, queda $${d}=${n}/${y}$. Si $${y}=0$, la igualdad exige $${n}=0$ y entonces admite cualquier denominador distinto de cero.`);
  }
  const producto = /^([a-zA-Z])=([a-zA-Z])(?:\\cdot|\\times|[·×])?([a-zA-Z])$/.exec(expr);
  if (producto && new Set(producto.slice(1)).size === 3) {
    const [,z,x,y] = producto;
    return ficha(`Trabaja con la igualdad escalar $${expresion}$. Si conoces $${z}$ y $${x}$, ¿cuándo puedes determinar $${y}$ de manera única? ¿Qué ocurre si $${x}=0$?`,
      `Para $${x}\\ne0$, divide ambos miembros por $${x}$ y obtendrás $${y}=${z}/${x}$. Si $${x}=0$, el producto vale cero para cualquier $${y}$. Por tanto, con $${z}=0$ hay múltiples soluciones y con $${z}\\ne0$ ninguna.`);
  }
  // Para una función afín, el cambio se obtiene simbólicamente sin elegir un incremento arbitrario.
  const afin = /^([fgh])\(x\)=([+-]?\d*)x([+-]\d+)?$/.exec(expr);
  if (afin) {
    const [,f,a,b] = afin;
    const pendiente = a === '-' ? -1 : Number(a || 1);
    if (!pendiente) return;
    const cambio = (a === '+' ? '' : a) + 'h';
    return ficha(`Sea $${expresion}$. Partiendo de un valor $x$, desplaza la entrada hasta $x+h$. Calcula $${f}(x+h)-${f}(x)$ y explica por qué el resultado es el mismo para cualquier punto de partida.`,
      `Sustituye $x+h$ en la regla: $${f}(x+h)=${a}(x+h)${b || ''}$. Al restar $${f}(x)$ se cancelan los términos comunes y queda $${cambio}$. El cambio depende únicamente del incremento y de la pendiente $${pendiente}$.`);
  }
  const cuadrado = /^([fgh])\(x\)=x(?:\^2|\^\{2\}|²)([+-]\d+)?$/.exec(expr);
  if (cuadrado) {
    const [,f,b] = cuadrado;
    return ficha(`Sea $${expresion}$. ¿Cuánto cambia su valor al pasar de $x$ a $x+h$? Decide si dos incrementos de entrada iguales producen siempre el mismo cambio de salida.`,
      `Desarrolla $${f}(x+h)=(x+h)^2${b || ''}$ y resta $${f}(x)=x^2${b || ''}$. La diferencia es $2xh+h^2$. Para $h\\ne0$ depende de $x$, por lo que cambiar el punto de partida cambia el incremento de salida.`);
  }
}

function fracciones(expresion) {
  const normal = expresion.replace(/\s+/g,'').replace(/\\[dt]?frac(\d)(\d)/g, '$1/$2')
    .replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/g, '$1/$2');
  const par = /^(\d+)\/(\d+)=(\d+)\/(\d+)$/.exec(normal);
  if (!par) return;
  const [a,b,c,d] = par.slice(1).map(Number);
  if (!a || !b || !c || !d || a===c || a*d!==b*c) return;
  return ficha(`Una recta numérica está dividida en ${b} partes iguales por unidad y otra en ${d}. ¿Coincide la marca ${a} de la primera con la marca ${c} de la segunda, si ambas parten de cero y las unidades tienen igual longitud? Justifícalo sin aproximar con decimales.`,
    `Las posiciones son $${a}/${b}$ y $${c}/${d}$. Al llevarlas al denominador común $${b}\\cdot${d}$, sus numeradores son $${a}\\cdot${d}=${a*d}$ y $${c}\\cdot${b}=${b*c}$. Señalan el mismo punto.`);
}

function red(w) {
  if (!w.nodes?.length || w.nodes.length>16 || !w.edges?.length || w.edges.length>24) return;
  const nombres = w.nodes.map((n,i)=>String(n[2] ?? i+1));
  if (new Set(nombres).size !== nombres.length) return;
  const grados = nombres.map(()=>0);
  for (const [a,b] of w.edges) {
    if (!Number.isInteger(a) || !Number.isInteger(b) || a<0 || b<0 || a>=nombres.length || b>=nombres.length) return;
    grados[a]++; grados[b]++;
  }
  const aristas = w.edges.map(([a,b])=>nombres[a]+'–'+nombres[b]).join(', ');
  return ficha(`Una red no dirigida tiene los vértices ${nombres.join(', ')} y las aristas ${aristas}. Anota el grado de cada vértice. ¿Cómo puedes comprobar el recuento sin volver a recorrer la red vértice por vértice?`,
    `Los grados son ${nombres.map((n,i)=>n+' ('+grados[i]+')').join(', ')}. Suman ${grados.reduce((a,b)=>a+b,0)}. Cada una de las ${w.edges.length} aristas aporta dos extremos, así que la suma debe ser el doble del número de aristas.`);
}

function balanza(w) {
  if (!w.left || !w.right || w.left.y || w.right.y) return;
  const [a,b,c,d] = [w.left.x ?? 0,w.left.c ?? 0,w.right.x ?? 0,w.right.c ?? 0];
  if (![a,b,c,d].every(n=>Number.isSafeInteger(n) && n>=0) || a===c) return;
  const x = (d-b)/(a-c);
  if (!Number.isSafeInteger(x) || x<=0) return;
  const plato = (cajas,pesas)=>[cajas && (cajas===1?'una caja':cajas+' cajas'), pesas && (pesas===1?'una pesa':pesas+' pesas')].filter(Boolean).join(' y ') || 'un plato vacío';
  return ficha(`Una balanza está en equilibrio. A la izquierda hay ${plato(a,b)}. A la derecha hay ${plato(c,d)}. Las cajas pesan todas lo mismo y cada pesa vale una unidad. Escribe una ecuación y calcula el peso de una caja.`,
    `Con $x$ como peso de la caja, el equilibrio exige $${a}x+${b}=${c}x+${d}$. Reúne las cajas a un lado y las pesas al otro: $(${a}-${c})x=${d}-${b}$. Sale $x=${x}$ y ambos platos pesan ${a*x+b} unidades.`);
}

function puntos(w) {
  if (w.axes===false || w.axes?.xfmt || w.axes?.yfmt || !w.points?.length) return;
  const p = Object.fromEntries(Object.entries(w.params || {}).map(([k,v])=>[k,v.value]));
  const valor = v => typeof v==='function' ? v(p) : v;
  const pares = w.points.filter(pt=>!pt.visible || valor(pt.visible)).map(pt=>[valor(pt.x),valor(pt.y)])
    .filter(([x,y])=>[x,y].every(n=>Number.isFinite(n) && Math.abs(n)<=1e5 && Math.abs(n*100-Math.round(n*100))<1e-8)
      && x >= (w.xmin ?? -5) && x <= (w.xmax ?? 5) && y >= (w.ymin ?? -5) && y <= (w.ymax ?? 5));
  const a=pares[0], b=pares.find(pt=>a && a[0]!==pt[0] && a[1]!==pt[1]);
  if (!b) return;
  const xy = pt => '('+pt.map(fmt).join(' | ')+')';
  const mitad = [(a[0]+b[0])/2,(a[1]+b[1])/2];
  return ficha(`Dos marcas del diagrama tienen coordenadas (horizontal | vertical) ${xy(a)} y ${xy(b)}. Si las unes con un segmento recto, ¿en qué coordenadas queda su punto medio?`,
    `Promedia cada coordenada por separado. La horizontal es [(${fmt(a[0])}) + (${fmt(b[0])})]/2 = ${fmt(mitad[0])}. La vertical es [(${fmt(a[1])}) + (${fmt(b[1])})]/2 = ${fmt(mitad[1])}. El punto medio del segmento queda en ${xy(mitad)}.`);
}

// Solo conversiones lineales: también son válidas si el dato original es una diferencia.
const escalas = {
  'm/s':['km/h',3.6,'Un kilómetro tiene 1000 metros y una hora tiene 3600 segundos.'],
  'km/s':['m/s',1000,'En el mismo segundo, cada kilómetro recorrido equivale a 1000 metros.'],
  'm²':['cm²',10000,'Cada metro de lado equivale a 100 centímetros, así que un metro cuadrado contiene 100 × 100 centímetros cuadrados.'],
  'cm²':['mm²',100,'Un centímetro equivale a 10 milímetros en cada una de las dos direcciones del área.'],
  'cm³':['mm³',1000,'Un centímetro equivale a 10 milímetros en cada una de las tres direcciones del volumen.'],
  'm³':['L',1000,'Un cubo de un metro de lado contiene 10 × 10 × 10 cubos de un decímetro de lado. Cada uno tiene un volumen de un litro.'],
  'km':['m',1000,'Un kilómetro equivale a 1000 metros.'],
  'm':['cm',100,'Un metro equivale a 100 centímetros.'],
  'cm':['mm',10,'Un centímetro equivale a 10 milímetros.'],
  'µm':['nm',1000,'Un micrómetro contiene 1000 nanómetros.'],
  'kJ':['J',1000,'El prefijo kilo- representa un factor 1000.'],
  'kW':['W',1000,'El prefijo kilo- representa un factor 1000.'],
  'kPa':['Pa',1000,'El prefijo kilo- representa un factor 1000.'],
  'MHz':['Hz',1000000,'Un megahercio equivale a un millón de ciclos por segundo.'],
  'mA':['A',0.001,'Mil miliamperios equivalen a un amperio.'],
  'ms':['s',0.001,'Mil milisegundos equivalen a un segundo.'],
  '%':['unidades por unidad',0.01,'Un porcentaje expresa una cantidad por cada cien unidades de referencia.'],
};

function unidades(s) {
  if (s.type!=='numeric' || !Number.isFinite(s.answer) || s.answer===0) return;
  const escala=escalas[s.unit];
  if (!escala) return;
  const [unidad,factor,razon]=escala;
  const valor=s.answer*factor;
  // Respeta la precisión escrita: nunca conviertas un resultado diminuto en cero por redondeo.
  if (![s.answer,valor].every(n=>Math.abs(n)<1e10 && Number(n.toFixed(8))!==0 && Math.abs(n-Number(n.toFixed(8)))<Math.abs(n)*1e-12)) return;
  const problema = [s.body,s.prompt].filter(Boolean).join('\n\n');
  if (!s.prompt || !s.explain || s.title==='Expresa el resultado en otra unidad' || dependencia.test(problema)) return;
  return {...ficha(problema+'\n\nExpresa también la respuesta en '+unidad+' y justifica la conversión.',
    s.explain+'\n\n'+razon+' El resultado equivale a '+fmt(s.answer)+' × '+fmt(factor)+' = '+fmt(valor)+' '+unidad+'.'),
    ...(s.widget ? {widget:s.widget} : {})};
}

function extremos(texto) {
  const bloque=texto.match(/(?:^|\n)(\|[^\n]*\|\s*\n\|[:|\s-]+\|\s*\n(?:\|[^\n]*\|(?:\n|$))+)/);
  if (!bloque) return;
  const [titulos,,...filas]=bloque[1].trim().split('\n').map(l=>l.trim().slice(1,-1).split('|').map(v=>v.trim()));
  if (titulos.length<2 || filas.length<2 || filas.length>12 || !titulos[0] || filas.some(f=>!f[0] || f.length!==titulos.length)) return;
  if (new Set(filas.map(f=>f[0])).size!==filas.length) return;
  for (let j=1;j<titulos.length;j++) {
    if (!titulos[j]) continue;
    const medidas=filas.map(f=>/^([−-]?\d+(?:[.,]\d+)?)\s*(%|m|cm|km|s|Pa|eV|kg|Hz)?$/.exec(f[j]));
    if (medidas.some(v=>!v) || new Set(medidas.map(v=>v[2])).size!==1) continue;
    const valores=medidas.map(v=>Number(v[1].replace('−','-').replace(',','.')));
    const menor=Math.min(...valores), mayor=Math.max(...valores);
    if (menor===mayor || !valores.every(n=>Number.isSafeInteger(Math.round(n*1e8)))) continue;
    const etiqueta=n=>filas.filter((f,i)=>valores[i]===n).map(f=>f[0]).join(', ');
    const tabla=['| '+titulos[0]+' | '+titulos[j]+' |','|---|---|',...filas.map(f=>'| '+f[0]+' | '+f[j]+' |')].join('\n');
    const unidad=medidas[0][2] ? ' '+medidas[0][2] : '';
    return ficha('Localiza todas las filas donde la segunda columna alcanza su mínimo o su máximo. ¿Qué diferencia separa los dos extremos?\n\n'+tabla,
      `El mínimo de ${fmt(menor)}${unidad} corresponde a ${etiqueta(menor)}. El máximo de ${fmt(mayor)}${unidad} corresponde a ${etiqueta(mayor)}. La diferencia es ${fmt(mayor)} − (${fmt(menor)}) = ${fmt(mayor-menor)}${unidad===' %'?' puntos porcentuales':unidad}.`);
  }
}

function tablaVerdad(texto) {
  if (!/\|\s*P\s*\|\s*Q\s*\|\s*P y Q\s*\|\s*P o Q\s*\|/i.test(texto)) return;
  return ficha('Construye la columna de «no (P y Q)» para las parejas (V,V), (V,F), (F,V) y (F,F). ¿Qué operación entre «no P» y «no Q» reproduce exactamente la columna?',
    'La columna vale F, V, V, V. Para que la conjunción falle basta con que una de las proposiciones sea falsa. Por eso «(no P) o (no Q)» reproduce los cuatro valores.');
}

function tablaDeOperacion(texto) {
  const lineas = texto.split('\n').filter(l=>/^\s*\|.*\|\s*$/.test(l)).map(l=>l.trim().slice(1,-1).split('|').map(s=>s.trim()));
  const encabezado = lineas[0]?.slice(1);
  if (!encabezado || encabezado.length<2 || encabezado.length>6 || new Set(encabezado).size!==encabezado.length) return;
  const filas=lineas.slice(2);
  if (filas.length!==encabezado.length || !filas.every((f,i)=>f[0]===encabezado[i] && f.length===encabezado.length+1 && f.slice(1).every(x=>encabezado.includes(x)))) return;
  const neutro=encabezado.find((e,i)=>encabezado.every((x,j)=>filas[i][j+1]===x && filas[j][i+1]===x));
  if (!neutro) return;
  const tabla=lineas.map(f=>'| '+f.join(' | ')+' |').join('\n');
  return ficha('En esta tabla la fila indica el primer operando y la columna el segundo. Encuentra el elemento neutro por ambos lados y justifica tu elección.\n\n'+tabla,
    `El neutro es ${neutro}. Su fila devuelve, en orden, ${encabezado.join(', ')}. Su columna devuelve esos mismos elementos en el orden de las filas. Así, al operar con ${neutro} a cualquiera de los lados, se conserva el otro elemento.`);
}

// Las preguntas de argumento conservan las hipótesis del problema de origen.
const argumentos = {
  'circular/loops': [
    'Calcula la rapidez de un carrito en el punto inferior de un bucle vertical de radio 8 m cuando el asiento ejerce una fuerza normal de tres veces su peso. Usa g = 9,8 m/s².',
    'En el fondo, la normal apunta hacia el centro y el peso hacia fuera. Por tanto N−mg=mv²/r. Al sustituir N=3mg resulta v²=2gr=156,8 m²/s², así que v≈12,52 m/s.'
  ],
  'finanzas-cuotas/unidad-3': [
    'Calcula la cuota constante que amortiza 420 € en dos pagos al final de dos periodos. Cada periodo, el saldo pendiente aumenta un 10 % antes del pago.',
    'Llama C a cada pago. Tras el primero quedan 462−C euros y tras el segundo quedan 1,1(462−C)−C. Para cancelar la deuda se exige 508,2−2,1C=0. Sale C=242 €. La comprobación da saldos de 220 € y 0 €.'
  ],
  'logic/if-then': [
    'Una carta lleva una letra por una cara y un número por la otra. La regla dice «vocal implica par». Escribe una regla equivalente que empiece por la cara numérica y describe la carta que refutaría ambas.',
    'La contrapositiva es «impar implica consonante», suponiendo que las letras se clasifican en vocales y consonantes y los números son enteros. Una carta con vocal e impar hace falsas las dos reglas. Una consonante con par es compatible con ambas.'
  ],
  'logic/knights-knaves': [
    'Cada caballero siempre dice la verdad y cada bribón siempre miente. A afirma «los dos somos bribones». B guarda silencio. Si después B dijera «somos del mismo tipo», ¿sería coherente con la primera frase?',
    'A no puede ser caballero, pues entonces estaría diciendo que él mismo miente. Por tanto A es bribón y su frase es falsa. B tiene que ser caballero. Como son de tipos distintos, B mentiría al afirmar que son del mismo tipo. Las dos declaraciones son incompatibles.'
  ],
  'logic/sets': [
    'En una clase hay 30 personas a las que les gusta el té, 25 a las que les gusta el café y 45 a las que les gusta alguna de las dos bebidas. Marca por separado las regiones «solo té», «solo café» y «ambos». ¿Permiten estos datos rellenar también la región exterior?',
    'La suma 30 + 25 cuenta dos veces a quienes están en ambos grupos. La intersección tiene 55 − 45 = 10 personas. Solo té son 30 − 10 = 20 y solo café son 25 − 10 = 15. Para rellenar la región exterior falta saber cuántas personas hay en total en la clase.'
  ],
  'logic/fallacies': [
    'Todos los gatos son mamíferos. Tom es mamífero. Escribe dos casos que satisfagan ambas premisas y den respuestas opuestas a la pregunta «¿Tom es gato?».',
    'Tom puede ser un gato o puede ser un perro. En ambos casos todos los gatos siguen siendo mamíferos y Tom también lo es. Solo en el primer caso es gato. Las premisas por sí solas dejan abierta la conclusión.'
  ],
  'logic/induction': [
    'Para probar por inducción que 1 + 2 + … + n = n(n+1)/2, un alumno comprueba el caso n=1 y después escribe directamente la fórmula con k+1 en lugar de k. ¿Qué igualdad falta justificar y cómo se obtiene?',
    'Hay que enlazar la hipótesis para k con la suma siguiente. Se añade k+1 a ambos miembros y se factoriza: k(k+1)/2 + (k+1) = (k+1)(k+2)/2. Esta operación parte de lo que ya se puede suponer para k.'
  ],
  'logic/pigeonhole': [
    'Al repartir n+1 objetos en n casillas, alguna casilla recibe al menos dos objetos. Para n positivo, demuestra que el número n+1 es el menor que garantiza esa conclusión.',
    'Con n+1 objetos, una distribución con a lo sumo uno por casilla alojaría como máximo n objetos. Con exactamente n objetos hay una distribución con uno en cada casilla y ninguna repetición. Con menos de n también se puede evitar la repetición.'
  ],
  'grado-grafos/unidad-1': [
    'Un triángulo ABC se une a D únicamente por CD. Describe qué pasa con las componentes conexas si, en vez de CD, suprimes AC. ¿Qué recorrido sirve de certificado?',
    'Las cuatro letras siguen en una sola componente: A llega hasta C pasando por B, y desde C se llega a D. La ruta A–B–C reemplaza a la arista AC. En cambio, al borrar CD el vértice D queda aislado.'
  ],
  'algebra-universal/firma': [
    'El árbol de un término representa x ★ (y ★ e). Enumera sus hojas y escribe la expresión que saldría si mantuvieras su orden y agruparas primero x e y. ¿En qué condiciones puedes identificar ambas expresiones?',
    'Las hojas, de izquierda a derecha, son x, y, e. El segundo árbol representa (x ★ y) ★ e. La asociatividad garantiza que ambos valores coincidan para todos los valores de las hojas. Una firma con una operación binaria no impone por sí sola esa ley.'
  ],
  'orden-reticulos/comparar': [
    'Ordena los divisores positivos de 6 por divisibilidad. ¿Cuáles pueden ocupar el segundo puesto de una lista que respete todas las comparaciones de ese orden? Da todas las listas posibles.',
    'El 1 debe ir antes de los demás y el 6 al final. Ni 2 divide a 3 ni 3 divide a 2. Por eso las dos listas posibles son (1, 2, 3, 6) y (1, 3, 2, 6).'
  ],
  'algebra-homologica/frontera': [
    'Orienta un triángulo de A a B, de B a C y de C a A. Escribe la frontera de la suma de las tres aristas. Si quitas la arista de C a A, ¿qué frontera queda?',
    'La frontera es extremo final menos extremo inicial. La suma completa da (B−A)+(C−B)+(A−C)=0. Al suprimir la última, la frontera queda C−A. Los vértices inicial y final del camino abierto ya no se cancelan.'
  ],
  'teoria-k/diferencias': [
    'Un par (5,2) representa una diferencia formal de dimensiones. Construye su inverso aditivo como otro par y demuestra la cancelación usando la suma por componentes.',
    'Intercambia las dimensiones para obtener (2,5). Su suma con (5,2) es (7,7), cuya diferencia es cero. En general, (a,b)+(b,a)=(a+b,a+b) representa la clase cero.'
  ],
  'representaciones/unidad-1': [
    'El grupo tiene elementos e y s con s²=e. Clasifica todas las imágenes posibles de s en una representación real de dimensión uno.',
    'La imagen de e es 1. Si s actúa multiplicando por un escalar a, la relación exige a²=1. Sobre los reales las dos soluciones son 1 y −1. Ambas son invertibles y sí satisfacen la relación.'
  ],
  'representaciones/unidad-2': [
    'La reflexión s(x,y)=(x,−y) actúa sobre el plano real. Clasifica las rectas por el origen que son invariantes.',
    'Una dirección (u,v) de una recta invariante debe cumplir (u,−v)=k(u,v). Si u y v fueran ambos distintos de cero, harían falta a la vez k=1 y k=−1. Cuando v=0 funciona k=1 y cuando u=0 funciona k=−1. Solo los dos ejes son invariantes.'
  ],
};

const rasgoFormal = /(?:\$|[=²³√∈∩∪⇒∀∃]|\b(?:ecuaci[oó]n|despeja|polinomio|factoriza|matriz|matrices|subespacio|homomorfismo|isomorfismo|funci[oó]n|asíntota|derivada|autovalor|conjunto|cuantificador|premisa|fracci[oó]n|sumando|cociente|producto|divisor|múltiplo|triángulo|circunferencia|primos?|demostraci[oó]n|contraejemplo|invariantes?|teorema|secuencia|patr[oó]n|algoritmo|proposici[oó]n|hipótesis|predicado)\b)/iu;
const dependencia = /\b(?:anterior(?:es)?|esa misma|ese mismo|el mismo caso|en este caso|en ese|bajo esa|bajo esta|con esos|con estos datos|(?:es[ae]s?|estas) (?:matriz|expresión|hipótesis|supuestos|curva|recta|función|gráfica|figura|modelo|puntos|valores)|la figura|el dibujo|el gráfico|la gráfica mostrada|arrastr[ae]|deslizador|simulaci[oó]n|control deslizante|en la pantalla|has obtenido|acabas de|que obtuviste)\b/iu;
function actividadEscrita(s) {
  if (s.widget || s.prediction || s.reviewPrediction || s.type==='interactive' || s.kicker==='Taller guiado' || s.kicker==='Contrasta los casos') return;
  const pregunta=[s.body,s.prompt].filter(Boolean).join('\n\n');
  if (!pregunta || !rasgoFormal.test(pregunta) || dependencia.test(pregunta)) return;
  if (s.type==='order' && s.items?.length>1 && s.explain) {
    const mezclados=[s.items.at(-1),...s.items.slice(0,-1)];
    return ficha(pregunta+'\n\n'+mezclados.map(x=>'- '+x).join('\n'),
      s.items.map((x,i)=>(i+1)+'. '+x).join('\n')+'\n\n'+s.explain);
  }
  if (s.type==='mcq' || s.type==='multi') {
    const correctas=s.choices?.filter(c=>c.ok).map(c=>c.t);
    if (!correctas?.length || !s.explain) return;
    return ficha(pregunta+'\n\n'+s.choices.map(c=>'- '+c.t).join('\n'),correctas.join(' · ')+'\n\n'+s.explain);
  }
  if (s.type==='numeric' && Number.isFinite(s.answer) && s.explain) {
    return {...ficha(pregunta,(s.display || fmt(s.answer))+(s.unit?' '+s.unit:'')+'.\n\n'+s.explain),respuesta:s.answer,unidad:s.unit,tol:s.tol,relTol:s.relTol,errores:s.wrong};
  }
  if (s.notebook?.model && /(?:[¿?]|\b(?:calcula|representa|demuestra|encuentra|escribe|justifica|determina|describe|deduce|clasifica)\b)/iu.test(pregunta)) {
    return ficha(pregunta,s.notebook.model);
  }
}

export function formal(course, lesson) {
  const casos = new Map();
  function agregar(tipo, ejercicio, limite=1) {
    if (!ejercicio) return;
    const lista=casos.get(tipo) || [];
    if (lista.length>=limite || lista.some(c=>c.pregunta===ejercicio.pregunta)) return;
    lista.push(ejercicio);
    casos.set(tipo,lista);
  }
  const origen=course.sourceId || course.id;
  const tema=origen+'/'+(course.sourceLesson || lesson.id);
  if (!course.sourceId || lesson.id==='inicio') {
    const argumento=argumentos[tema];
    if (argumento) agregar('argumento',ficha(...argumento));
  }
  for (const s of lesson.steps || []) {
    const widget=s.widget;
    if (widget?.kind==='balance') agregar('balanza',balanza(widget));
    if (widget?.kind==='network') agregar('red',red(widget));
    if (widget?.kind==='graph' && course.subject==='math') agregar('puntos',puntos(widget));
    for (const texto of [s.body,s.prompt,s.explain,s.after,s.notebook?.model]) {
      if (typeof texto!=='string') continue;
      if (texto.includes('|')) {
        agregar('verdad',tablaVerdad(texto));
        agregar('operación',tablaDeOperacion(texto));
        agregar('extremos',extremos(texto));
      }
      for (const [,expr] of texto.matchAll(/[$]{1,2}([^$\n]{1,140})[$]{1,2}/g)) {
        agregar('álgebra',algebra(expr.trim(),tema),2);
        agregar('fracciones',fracciones(expr));
      }
    }
  }
  for (const s of lesson.steps || []) {
    // Los pasos de un taller adaptan el mismo problema a varias consignas.
    // Una sola ficha conserva su argumento sin contar esas consignas como casos distintos.
    if (s.kicker==='Taller') agregar('taller',actividadEscrita(s));
    else agregar('resolución',actividadEscrita(s),10);
  }
  for (const s of lesson.steps || []) agregar('unidades',unidades(s));
  return [...casos.values()].flat();
}
