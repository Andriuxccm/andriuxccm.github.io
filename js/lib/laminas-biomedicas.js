// Esquemas originales. Las proporciones explican relaciones y no representan una escala física.
const turquesa='#7ddaca', coral='#ffa78f', oro='#f9c76c', lila='#b6a4ef', azul='#85bdfa';
const punto=(x,y,r,fill,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
const trazo=(d,c,w=2,f='none')=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round"/>`;
function celula(i){
  const fondo=trazo('M35 88 C30 41 75 13 145 20 C187 15 247 22 276 59 C310 103 274 143 219 153 C153 164 83 165 49 136 Q30 117 35 88Z',turquesa,3,'#102525');
  const nucleo=punto(99,80,31,'#372e51',lila)+punto(104,76,10,lila);
  const reticulo=[0,1,2].map(n=>trazo(`M131 ${48+n*12}q23 -13 38 3t21 3`,azul,4)+punto(148,41+n*12,2.4,oro)).join('');
  const golgi=[0,1,2].map(n=>trazo(`M181 ${94+n*8}q20 13 39 -3`,coral,3.8)).join('')+punto(229,104,4,coral)+punto(242,97,5,coral);
  const mito=trazo('M71 121q20 -14 42 2t-1 14q-18 6 -39 -3t-2 -13z',oro,2,'#432f1c')+trazo('M79 127q7 -9 12 1t9 0t9 3',oro,2);
  const xy=[[99,80,36],[156,62,29],[209,105,35],[96,128,26]];
  const [x,y,r]=xy[i];
  return fondo+nucleo+reticulo+golgi+mito+`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-dasharray="4 4" stroke-width="1.8"/>`;
}
function embrion(i){
  const etapas=[[46,73],[122,73],[202,73],[279,73]];
  const botones=etapas.map(([x,y],j)=>punto(x,y,31,'#19242a',j===i?'#fff':'#435b62')).join('');
  const cigoto=punto(46,73,23,'#53413a',coral)+punto(46,73,6,lila);
  const division=[[112,63],[131,63],[112,82],[131,82]].map(([x,y])=>punto(x,y,9.3,'#4e406b',lila)).join('');
  const blastocisto=Array.from({length:13},(_,n)=>{const a=n*2*Math.PI/13;return punto(202+21*Math.cos(a),73+21*Math.sin(a),4.8,turquesa);}).join('')+punto(188,69,4.7,lila)+punto(192,75,5,lila)+punto(187,79,4,lila);
  const capas=[turquesa,coral,oro].map((c,n)=>trazo('M259 '+(61+11*n)+'q20 7 39 0',c,5)).join('');
  return botones+cigoto+division+blastocisto+capas+[1,2,3].map(n=>trazo('M'+(n*78-1)+' 73h12m-4 -4 4 4-4 4','#697d87',1.8)).join('');
}
function virion(i){
  const e=trazo('M141 31l55 4 35 45-14 48-47 21-55-20-18-49z',i===1?'#fff':azul,3.2,'#13263a');
  const cara=trazo('M141 31l7 46 48-42 M148 77l83 3 M148 77l22 72 M148 77l-33 52 M97 80l51 -3',azul,1.3);
  const acido=trazo('M134 98c9 -32 23 25 36 -7s16 25 23 -4',i===0?'#fff':oro,4);
  const envoltura=`<ellipse cx="164" cy="87" rx="83" ry="76" stroke="${i===2?'#fff':turquesa}" fill="none" stroke-width="4"/>`;
  const superficie=Array.from({length:16},(_,n)=>{const a=2*Math.PI*n/16,x=Math.cos(a),y=Math.sin(a);return trazo(`M${164+83*x} ${87+76*y}l${7*x} ${7*y}`,coral,2.5)+punto(164+91*x,87+84*y,2.8,coral);}).join('');
  const anticuerpo=i===3 ? trazo('M48 51l14 17 20 -7 M62 68l-7 21',lila,6):'';
  return envoltura+superficie+e+cara+acido+anticuerpo;
}
export const laminas={
  celula:{titulo:'Una célula humana secretora',dibujo:celula,partes:[
    ['Núcleo','Localiza el círculo punteado. En el núcleo se conserva la mayor parte del ADN. Para fabricar una proteína se puede copiar la información de un gen a ARN mensajero.'],
    ['Retículo rugoso','Los puntos representan ribosomas. Algunos ribosomas se asocian al retículo al fabricar proteínas destinadas a la secreción o a ciertas membranas.'],
    ['Aparato de Golgi','Estas cisternas reciben proteínas del retículo, las modifican y las clasifican. Una vesícula puede llevar su carga hasta la membrana.'],
    ['Mitocondria','El borde interior plegado representa las crestas. Allí tienen lugar etapas que permiten producir gran parte del ATP en muchas células. El ATP suministra energía para el trabajo celular.']]},
  embrion:{titulo:'Del cigoto a las tres capas embrionarias',dibujo:embrion,partes:[
    ['Cigoto','La fecundación origina una célula. La edad posfecundación se cuenta desde ese suceso. El esquema compara etapas y omite las diferencias de tamaño.'],
    ['Segmentación','Las primeras divisiones reparten el citoplasma entre células más pequeñas. Al principio aumenta el número de células mientras el volumen total cambia poco.'],
    ['Blastocisto','Rodeando la cavidad se distingue una capa celular externa. La masa celular interna se agrupa hacia un polo. En esta etapa comienza la implantación en el endometrio.'],
    ['Gastrulación','En la tercera semana posfecundación se establecen tres capas a partir del epiblasto. En este corte simplificado, de arriba abajo se representan ectodermo, mesodermo y endodermo.']]},
  virus:{titulo:'Un virión con envoltura, en corte esquemático',dibujo:virion,partes:[
    ['Genoma','La línea ondulada representa material genético. Según el virus, su genoma es ADN o ARN. La forma de la línea es una convención gráfica.'],
    ['Cápside','Las piezas azules representan una cubierta de proteínas que protege el material genético. Existen cápsides de distintas formas.'],
    ['Envoltura','Esta partícula tiene una membrana externa con proteínas en su superficie. También existen virus sin envoltura.'],
    ['Reconocimiento','La Y representa un anticuerpo cerca de una estructura que puede reconocer. La forma de Y por sí sola no determina qué antígeno reconoce.']]},
};
export function portadaBiomedica(nombre){
  const l=laminas[nombre];
  return l.dibujo(nombre==='virus'?0:2)+`<text x="160" y="188" text-anchor="middle" fill="#ecf1f0" font-family="system-ui,sans-serif" font-size="13">${{celula:'Una célula por dentro',embrion:'Del cigoto a tres capas',virus:'Dentro de un virión'}[nombre]}</text>`;
}

function neurona(){
  return trazo('M60 75l-18 -22 -12 -4 M44 54l3 -14 M60 80l-30 6 -12 12 M55 87l-7 24 M64 81q16 -12 20 1t30 9q13 4 25 -4',oro,3)+punto(62,80,10,oro)+punto(62,80,4,'#744a19');
}
function fibras(){
  return [0,1,2].map(n=>trazo('M174 '+(60+n*17)+'q36 -12 99 -1',coral,8)+[0,1,2,3,4,5].map(k=>trazo('M'+(190+k*13)+' '+(51+n*17)+'v8','#733e3d',2)).join('')).join('');
}
laminas.especializacion={titulo:'Dos formas de aprovechar la misma información genética',partes:[
  ['Neurona','Las prolongaciones de esta neurona reciben señales y permiten transmitirlas a distancia.'],
  ['Fibra muscular','Dentro de una fibra muscular hay haces de proteínas que pueden deslizarse unos respecto a otros y generar tensión. Las bandas representan su organización repetida.']
],dibujo:i=>neurona()+fibras()+trazo(i===0?'M18 127h125':'M166 127h119','#fff',3)};
function tejido(i){
  if(i===0) return Array.from({length:10},(_,k)=>trazo('M'+(31+k*26)+' 54h24v51h-24z',turquesa,1.8,'#193b39')+punto(43+k*26,87,5,lila)).join('')+trazo('M28 110h263',oro,3);
  if(i===1) return [0,1,2,3,4].map(n=>trazo('M25 '+(53+n*14)+'q60 -27 124 1t144 -2',oro,2)).join('')+[[50,68],[138,98],[231,54]].map(([x,y])=>punto(x,y,7,lila)).join('');
  return i===2?fibras():neurona();
}
laminas.tejidos={titulo:'Cuatro tejidos, cuatro formas de organizar células',dibujo:tejido,partes:[
  ['Epitelial','Células contiguas forman una lámina sobre una membrana basal.'],
  ['Conjuntivo','Las células están separadas por una matriz extracelular que puede contener fibras.'],
  ['Muscular','Los haces alargados representan fibras contráctiles paralelas.'],
  ['Nervioso','La neurona dibujada forma parte de una red de células, entre ellas las células gliales.']
]};
function innata(i){
  const piel=Array.from({length:10},(_,k)=>k===5&&i>0?'':trazo('M'+(20+k*28)+' 70h26v24h-26z',turquesa,1.4,'#1c3734')).join('');
  const astilla=i===0?'':trazo('M174 35l-10 60 -3 -46z',oro,2,oro);
  const defensa=punto(i===2?162:111,121,15,'#403956',lila)+punto(i===2?158:107,120,5,lila);
  return piel+astilla+defensa+[0,1,2].map(n=>punto(150+n*7,i===0?47:101+n*4,2.4,coral)).join('');
}
laminas.innata={titulo:'La barrera cutánea y la respuesta local',dibujo:innata,partes:[
  ['Barrera intacta','La capa continua de células dificulta la entrada de microbios.'],
  ['Rotura de la barrera','Una astilla rompe la continuidad de la piel. Los puntos representan material microbiano.'],
  ['Respuesta local','Las células inmunitarias responden a señales de daño y a patrones microbianos. Algunas rodean e ingieren partículas.']
]};
function adaptativa(i){
  if(i===2){
    const curva1=trazo('M35 138q30 0 42 -20t25 0q8 11 30 12',azul,3);
    const curva2=trazo('M151 132q12 -76 38 -83t34 31q9 24 48 32',oro,3);
    return trazo('M28 32v113h259','#789399')+curva1+curva2+punto(35,145,4,azul)+punto(151,145,4,oro);
  }
  const b=punto(82,91,36,'#173c3b',turquesa)+punto(77,88,21,'#265b58');
  const y=(x,y)=>trazo('M'+x+' '+y+'l6 8 8 -8m-8 8v11',oro,3);
  if(i===0)return b+y(142,71)+y(165,83)+y(192,59)+punto(228,87,16,'#433443',coral);
  return b+punto(189,92,49,'#31293c',lila)+punto(202,95,21,'#59476a')+trazo('M139 82v12l6 2 M108 82l11 6-7 9',oro,4)+trazo('M146 78l-6 4',coral,3);
}
laminas.adaptativa={titulo:'Anticuerpos, linfocitos y memoria',dibujo:adaptativa,partes:[
  ['Anticuerpos','Una célula plasmática derivada de un linfocito B libera anticuerpos (figuras en Y). Estos pueden reconocer antígenos accesibles fuera de las células.'],
  ['Linfocito T','Un linfocito T citotóxico puede reconocer fragmentos de antígeno presentados por una célula infectada y desencadenar la muerte de esa célula.'],
  ['Memoria','El eje horizontal representa tiempo y el vertical cantidad de anticuerpos. Los puntos marcan dos exposiciones al mismo antígeno. En este ejemplo la segunda respuesta crece antes y alcanza un máximo más alto.']
]};
