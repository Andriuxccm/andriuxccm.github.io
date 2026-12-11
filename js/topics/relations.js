import { machine } from '../courses/_figs.js';

// Each row describes a particular model and its units. Different unknowns use
// independent datasets, so remembering a previous answer cannot solve the next case.
const relations = [
  ['motion/velocity navigation/reckoning motion/position','Un tren viaja en línea recta a velocidad constante.','d|distancia recorrida|km','v|velocidad|km/h','t|tiempo de viaje|h',60,3],
  ['motion/acceleration','Un carrito acelera uniformemente en línea recta.','\\Delta v|cambio de velocidad|m/s','a|aceleración|m/s²','t|tiempo|s',3,4],
  ['forces/f-ma','La masa de un carrito permanece constante. Considera el movimiento a lo largo de la fuerza neta.','F|fuerza neta|N','m|masa|kg','a|aceleración|m/s²',4,3],
  ['forces/weight-normal gravity/other-worlds','Una caja está en un lugar donde la gravedad es uniforme.','P|peso|N','m|masa|kg','g|aceleración de la gravedad|m/s²',5,4],
  ['forces/springs','Un muelle obedece la ley de Hooke. Trabaja con magnitudes positivas.','F|magnitud de la fuerza elástica|N','k|constante elástica|N/m','x|alargamiento|m',25,0.2],
  ['energy/work','Una fuerza constante actúa en la dirección y el sentido del desplazamiento.','W|trabajo|J','F|fuerza|N','d|distancia|m',6,5],
  ['energy/power climate/kwh electricity/electric-power','Una máquina funciona con potencia constante.','E|energía transferida|J','P|potencia|W','t|tiempo|s',15,4],
  ['electricity/ohms-law','Un resistor óhmico se mantiene a temperatura constante.','V|diferencia de potencial|V','I|intensidad de corriente|A','R|resistencia|Ω',2,6],
  ['electricity/current','Por un cable circula una corriente constante.','Q|carga que atraviesa una sección|C','I|intensidad de corriente|A','t|tiempo|s',3,5],
  ['fluids/pressure materials/stress','Una fuerza perpendicular se reparte uniformemente sobre una superficie.','F|fuerza perpendicular|N','p|fuerza por unidad de área|Pa','A|área|m²',200,3],
  ['momentum/impulse','Una fuerza neta constante frena un carrito. Trabaja con las magnitudes del impulso y de la fuerza.','J|magnitud del impulso|N·s','F|magnitud de la fuerza neta|N','t|duración|s',5,3],
  ['momentum/conservation-momentum','Un carrito se desplaza en línea recta y tomamos su sentido como positivo.','p|cantidad de movimiento|kg·m/s','m|masa|kg','v|velocidad|m/s',4,6],
  ['rotation/torque machines/levers','Una fuerza se aplica perpendicularmente a una barra que gira alrededor de un eje.','M|magnitud del momento de la fuerza|N·m','F|fuerza|N','r|distancia desde el eje|m',8,2],
  ['waves/traveling-waves sound/pressure-waves','Una onda periódica avanza en un medio uniforme.','v|rapidez de propagación|m/s','f|frecuencia|Hz','\\lambda|longitud de onda|m',5,3],
  ['sampling/samples','Un sensor toma muestras a ritmo constante durante intervalos completos.','N|número de muestras|muestras','f|frecuencia de muestreo|muestras/s','t|duración|s',8,5],
  ['ratios/proportional ratios/ratios','Una frutería cobra el mismo precio por cada kilogramo.','C|coste total|€','p|precio por kilogramo|€/kg','m|masa comprada|kg',3,4],
  ['geometry/area-rearranging','Un mosaico rectangular tiene todos sus lados medidos en metros.','A|área|m²','b|base|m','h|altura perpendicular|m',8,3],
  ['reactions/moles','Una muestra contiene una sustancia pura de masa molar conocida.','m|masa de la muestra|g','M|masa molar|g/mol','n|cantidad de sustancia|mol',20,3],
  ['thermo/phases','Una sustancia pura se funde a temperatura constante y sin pérdidas de calor.','Q|energía absorbida|J','L|calor latente específico de fusión|J/kg','m|masa que se funde|kg',1200,2],
  ['electrostatics/voltage','Una carga positiva atraviesa una diferencia de potencial positiva. Se pide el aumento de energía potencial eléctrica.','\\Delta U|aumento de energía potencial|J','q|carga|C','\\Delta V|aumento de potencial|V',2,4],
  ['circular/periods','Un disco gira a ritmo constante.','N|número de vueltas|vueltas','f|frecuencia de giro|vueltas/s','t|duración|s',4,6],
];
const table = new Map(relations.flatMap(([ids,...row]) => ids.split(' ').map(id => [id,row])));
const fmt = x => Number(x.toPrecision(10)).toLocaleString('es-ES', {useGrouping:false});
export function relationUnit(key) {
  const row = table.get(key);
  if (!row) return null;
  const [context,...rest] = row;
  const [y,a,b] = rest.slice(0,3).map(col => col.split('|'));
  const [u,v] = rest.slice(3);
  const formula = '$' + y[0] + '=' + a[0] + '\\cdot ' + b[0] + '$';
  const reading = 'Multiplica ' + a[1] + ' por ' + b[1] + ' para obtener ' + y[1] + '.';
  const units = [y,a,b].map(([symbol,name,unit]) => '$'+symbol+'$ representa '+name+' y se expresa en '+unit+'.').join('\n\n');
  const val = (variable,x) => '$' + variable[0] + '=' + fmt(x).replace(',','{,}') + '$ ' + variable[2];
  const direct = (A,B) => val(a,A) + ' y ' + val(b,B);
  const inverse = (variable,other,answer,known) => ({type:'numeric',title:'Encuentra '+variable[1],unit:variable[2],answer,
    body:context,prompt:'Conoces '+val(y,answer*known)+' y '+val(other,known)+'. ¿Cuánto vale '+variable[1]+'?',
    hint:'Escribe la relación. Divide el resultado entre el factor conocido.',
    explain:formula+'. Al dividir '+fmt(answer*known)+' entre '+fmt(known)+' obtienes '+fmt(answer)+' '+variable[2]+'. Comprueba multiplicando los dos factores.'});
  return {id:'variantes',title:'Una relación, distintas incógnitas',summary:reading,icon:'layers',recap:[formula,reading],steps:[
    {type:'mcq',title:'Haz una predicción',body:context,prompt:'Si se duplica '+a[1]+' y se mantiene constante '+b[1]+', ¿qué le ocurre a '+y[1]+'?',
      choices:[{t:'Se duplica.',ok:true},{t:'Se reduce a la mitad.',why:'Los dos factores se multiplican. Mantener uno fijo y duplicar el otro duplica el producto.'}],explain:reading},
    {type:'explain',title:'Lee la fórmula',body:context+'\n\n'+formula+'\n\n'+reading+'\n\n'+units},
    {type:'numeric',title:'Usa ambos datos',widget:machine(['×'+fmt(v)],{input:fmt(u),output:'?'}),body:context,prompt:'Conoces '+direct(u,v)+'. Calcula '+y[1]+'.',answer:u*v,unit:y[2],
      hint:reading,explain:'Sustituye los dos factores en '+formula+'. Multiplica '+fmt(u)+' por '+fmt(v)+': obtienes '+fmt(u*v)+' '+y[2]+'.'},
    inverse(a,b,u+2,v+1), inverse(b,a,v+3,u+1),
    {type:'mcq',title:'¿Bastan los datos?',body:context,prompt:'Solo conoces '+val(y,u*v)+'. ¿Queda determinado un único valor de '+a[1]+'?',
      choices:[{t:'Hace falta otro dato independiente.',ok:true},{t:'Sí, el producto fija ambos factores.',why:'Un mismo producto admite varias parejas de factores.'}],
      explain:'Prueba estas dos posibilidades: '+direct(u,v)+'; también '+direct(u/2,v*2)+'. Ambas dan '+val(y,u*v)+'.'},
  ]};
}

export function casosRelacion(key, seed) {
  const row=table.get(key);
  if (!row) return [];
  const [context,yCol,aCol,bCol,u,v]=row;
  const [y,a,b]=[yCol,aCol,bCol].map(c=>c.split('|'));
  const value=(c,x)=>fmt(x)+' '+c[2];
  const known=(c,x)=>c[1]+' = '+value(c,x);
  return [y,a,b].map((target,index)=>{
    const A=u*(2+(seed+index)%4), B=v*(2+(seed+index*2)%3), Y=A*B;
    const dados=[[a,A,b,B],[y,Y,b,B],[y,Y,a,A]][index];
    const respuesta=[Y,A,B][index];
    return {pregunta:context+' Se han registrado dos datos: '+known(dados[0],dados[1])+' y '+known(dados[2],dados[3])+'. ¿Qué valor tiene la magnitud «'+target[1]+'»?',
      solucion:'La relación es $'+y[0]+'='+a[0]+'\\cdot '+b[0]+'$. '+(index===0?'Multiplica los factores.':'Divide el producto por el factor conocido.')+' Sale '+value(target,respuesta)+'. La igualdad se comprueba con '+fmt(A)+' × '+fmt(B)+' = '+fmt(Y)+'.',
      respuesta,unidad:target[2],variante:index===0?'Resultado':'Dato de partida'};
  }).concat({pregunta:context+' Un registro solo conserva este dato: '+known(y,u*v*6)+'. ¿Qué valores de «'+a[1]+'» y «'+b[1]+'» son compatibles? ¿Hay una sola respuesta?',
    solucion:'Por ejemplo, '+known(a,u*2)+' con '+known(b,v*3)+', o '+known(a,u*3)+' con '+known(b,v*2)+'. Ambos productos coinciden. Otra medida independiente permitiría distinguirlos.',variante:'Datos insuficientes'});
}

// Se limita a los modelos físicos y geométricos cuyas magnitudes y unidades
// están declaradas arriba. Los ejercicios conservan esas unidades en cada dato.
export function practicaDeRelacion(key) {
  const row=table.get(key);
  if(!row)return;
  const [context,yCol,aCol,bCol,A,B]=row;
  const [y,a,b]=[yCol,aCol,bCol].map(c=>c.split('|'));
  const resultado=A*B;
  const dato=(col,v)=>col[1]+' = '+fmt(v)+' '+col[2];
  const modelo='$'+y[0]+'='+a[0]+'\\cdot '+b[0]+'$';
  const formal=(pregunta,solucion)=>({pregunta:modelo+'. '+pregunta,solucion});
  const caso=(pregunta,solucion)=>({pregunta:context+' '+pregunta,solucion});
  const sym=c=>'$'+c[0]+'$';
  const [Y,U,V]=[y,a,b].map(sym);
  return {
    'Problemas con enunciado':[
      caso('La ficha de una medición anota '+dato(a,A)+' y '+dato(b,2*B)+'. ¿Cuánto vale '+y[1]+'?', 'Multiplica los dos datos. '+fmt(A)+' × '+fmt(2*B)+' = '+fmt(2*resultado)+' '+y[2]+'.'),
      caso('Se registran '+dato(y,6*resultado)+' y '+dato(a,2*A)+'. ¿Qué valor falta en el registro?', 'Falta '+b[1]+'. Al dividir '+fmt(6*resultado)+' entre '+fmt(2*A)+' se obtienen '+fmt(3*B)+' '+b[2]+'.'),
      caso('Hay que conseguir '+dato(y,4*resultado)+' manteniendo '+dato(b,B)+'. ¿Cuánto debe valer '+a[1]+'?', 'La incógnita es el primer factor. Divide el resultado entre el segundo. Sale '+dato(a,4*A)+'.'),
      caso('En dos ensayos se obtiene el mismo resultado. En el segundo, '+a[1]+' vale cuatro veces lo que valía en el primero. ¿Qué ha pasado con '+b[1]+' si los datos son positivos?', 'El producto debe conservarse. Al cuadruplicar el primer factor, el segundo ha de quedar en una cuarta parte. Así los factores de cambio dan 4 × ¼ = 1.'),
      caso('El registro A da '+dato(a,A)+' y '+dato(b,6*B)+'. El registro B da '+dato(a,3*A)+' y '+dato(b,2*B)+'. ¿En cuál es mayor '+y[1]+'?', 'Ambos productos valen '+fmt(6*resultado)+' '+y[2]+'. Comparar solo el primer dato conduciría a escoger B por error.'),
      caso('Una persona anota '+dato(a,2*A)+', '+dato(b,3*B)+' y '+dato(y,5*resultado)+'. ¿Pueden ser las tres lecturas exactas?', 'Los dos factores predicen '+dato(y,6*resultado)+'. El registro es incompatible. Esa discrepancia por sí sola no identifica cuál de los tres datos se anotó mal.'),
      caso('Solo se conserva '+dato(y,12*resultado)+'. Propón dos reconstrucciones posibles de los datos iniciales.', 'Sirven '+dato(a,3*A)+' con '+dato(b,4*B)+', o '+dato(a,4*A)+' con '+dato(b,3*B)+'. Dan el mismo producto.'),
      caso('El valor de '+a[1]+' está entre '+fmt(A)+' y '+fmt(2*A)+' '+a[2]+'. El de '+b[1]+' está entre '+fmt(2*B)+' y '+fmt(3*B)+' '+b[2]+'. Si las cotas pueden combinarse libremente, ¿cuáles son los valores extremos de '+y[1]+'?', 'Los dos factores son positivos. El mínimo combina los dos menores y vale '+dato(y,2*resultado)+'. El máximo combina los mayores y vale '+dato(y,6*resultado)+'.'),
      caso('Dos equipos miden '+y[1]+'. Uno sobreestima '+a[1]+' en un 20 % y subestima '+b[1]+' en un 20 %. El otro mide ambos valores exactamente. ¿Coinciden los resultados calculados?', 'Los factores de error son 1,20 y 0,80. Su producto es 0,96. El primer equipo calcula un valor un 4 % inferior al exacto.'),
      caso('Dos informes registran el mismo '+y[1]+' en momentos distintos. Alguien concluye que los otros dos datos tampoco cambiaron. ¿Qué medición adicional permitiría comprobarlo?', 'Mide el mismo factor en ambos momentos. Si resulta idéntico y es positivo, el otro queda fijado al dividir por ese factor. Sin la medición, un factor podría duplicarse y el otro reducirse a la mitad.')
    ],
    'Ejercicios formales':[
      formal('Escribe la igualdad con los valores '+dato(a,A)+' y '+dato(b,B)+'.','La sustitución da '+fmt(A)+' × '+fmt(B)+' = '+fmt(resultado)+' '+y[2]+'.'),
      formal('Aísla '+U+' suponiendo '+V+' distinto de cero.','Divide ambos lados entre '+V+'. El primer factor queda igual al cociente entre el resultado y el segundo factor.'),
      formal('Expresa el segundo factor en función de los otros dos y explica la restricción del cociente.',V+' es el cociente de '+Y+' entre '+U+'. La división exige un primer factor distinto de cero.'),
      formal('Para dos ternas positivas, expresa el cociente entre los resultados en función de los cocientes entre factores.','Al dividir las dos igualdades se obtiene resultado₂/resultado₁ = (factor₁ del segundo caso / factor₁ del primero) × (factor₂ del segundo caso / factor₂ del primero).'),
      formal('Completa dos pares de factores positivos con producto '+fmt(8*resultado)+'. Para el primer par se fija '+dato(a,A)+' y para el segundo '+dato(b,2*B)+'.','Los pares, en las unidades del modelo, son ('+fmt(A)+', '+fmt(8*B)+') y ('+fmt(4*A)+', '+fmt(2*B)+').'),
      formal('¿Qué le ocurre al producto si ambos factores se multiplican por el mismo número positivo k?','Al sustituir, el producto queda multiplicado por k²: hay un factor k procedente de cada magnitud.'),
      formal('Si el producto se triplica y el primer factor se duplica, determina la razón entre el segundo factor final y el inicial.','El cociente entre productos vale 3. Es 2 veces el cociente buscado, que por tanto es 3/2.'),
      formal('¿Se cumple que el producto de las medias de dos pares siempre iguala la media de sus productos? Prueba los pares (1,2) y (3,4) en unidades coherentes.','Los productos son 2 y 12, cuya media es 7. Las medias de los factores son 2 y 3; su producto es 6. El contraejemplo refuta la igualdad general.'),
      formal('Con '+Y+' fijado en un valor positivo K, describe todas las soluciones reales positivas para los otros dos factores.','Elige libremente el primer factor t>0. El segundo ha de valer K/t. Cada par (t,K/t) funciona y cualquier solución positiva se obtiene así. Si una magnitud es discreta, conserva solo los pares admisibles.'),
      formal('Los factores cambian en proporciones relativas p y q. Deduce el cambio relativo exacto del producto inicial no nulo.','Los factores nuevos son (1+p) y (1+q) veces los iniciales. El producto cambia en (1+p)(1+q)−1 = p+q+pq. El término pq importa si los cambios son grandes.')
    ]
  };
}
