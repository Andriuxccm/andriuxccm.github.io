const ejercicio = (pregunta, solucion) => ({pregunta, solucion});
const signo = n => n < 0 ? '−' + Math.abs(n) : '+' + n;
const termino = (a, letra) => (a === 1 ? '' : a === -1 ? '−' : a) + letra;
const afin = (a,b,letra='x') => termino(a,letra) + (b ? signo(b) : '');
const trinomio = (b,c) => 'x²' + (b ? (b<0?'−':'+')+termino(Math.abs(b),'x') : '') + (c ? signo(c) : '');
const factor = r => r === 0 ? 'x' : '(x' + signo(-r) + ')';

function banco(generar) {
  return {
    'Problemas con enunciado': Array.from({length:10}, (_,i) => generar(i,true)),
    'Ejercicios formales': Array.from({length:10}, (_,i) => generar(i,false)),
  };
}

// Las entradas indican la magnitud de entrada, su unidad y la unidad del resultado.
const medidas = [
  ['Una copistería cobra una tarifa fija por pedido y otra por página.', 'el número de páginas', 'páginas', '€'],
  ['Una máquina cuenta las piezas iniciales de una caja y las que añade en cada ciclo.', 'el número de ciclos', 'ciclos', 'piezas'],
  ['Un depósito recibe agua a caudal constante y ya contiene agua al abrir la válvula.', 'el tiempo de llenado', 'min', 'L'],
  ['Una artesana cobra un diseño inicial y una cantidad fija por cada bordado.', 'el número de bordados', 'bordados', '€'],
  ['Un torno parte de una marca y recorre la misma distancia por vuelta.', 'el número de vueltas', 'vueltas', 'mm'],
  ['Un teatro reserva varias butacas y abre después filas con la misma cantidad de sitios.', 'el número de filas abiertas', 'filas', 'butacas'],
  ['Un mensajero cobra por la recogida y por cada kilómetro de recorrido.', 'la distancia recorrida', 'km', '€'],
  ['Una bobinadora suma cable a un carrete que ya tenía varias vueltas de cable enrolladas.', 'el tiempo de funcionamiento', 's', 'm'],
  ['Una biblioteca comienza una campaña con varios libros y recibe lotes idénticos.', 'el número de lotes recibidos', 'lotes', 'libros'],
  ['Un contador digital avanza varios pulsos por cada giro y arranca con una lectura previa.', 'el número de giros', 'giros', 'pulsos'],
];

function lineales(modo) {
  return banco((i, aplicada) => {
    const a=2+i%4, b=i+3, x=i+2, y=a*x+b;
    const [escena, variable, unidad, salida]=medidas[i];
    const modelo=afin(a,b);
    const historia=escena+' Llama x a '+variable+'. ';
    if (modo==='recta') {
      const datos=aplicada ? historia+'Se observan '+b+' '+salida+' para x=0 y '+y+' '+salida+' para x='+x+'.' : 'Una recta pasa por (0, '+b+') y ('+x+', '+y+').';
      return ejercicio(datos+' Obtén su pendiente, escribe la regla y predice el valor cuando x='+ (x+1)+'.',
        'Por unidad de x el cambio es ('+y+'−'+b+')/'+x+'='+a+'. La ordenada en el origen es '+b+', así que y='+modelo+'. En x='+(x+1)+' resulta '+(y+a)+(aplicada?' '+salida:'')+'.');
    }
    if (modo==='clasificar') {
      const c=i%3===0?a+1:a, d=i%3===0?b-x:i%3===1?b:b+1;
      const p=aplicada ? historia+'Dos propuestas calculan el resultado como '+modelo+' y '+afin(c,d)+'. ¿En qué valores de x coinciden? Considera las entradas no negativas del contexto.' : 'Clasifica la igualdad '+modelo+' = '+afin(c,d)+' sobre los números reales.';
      const s=c!==a ? 'Igualar ambas expresiones y restar '+a+'x da x='+x+'. En esa entrada los dos resultados son '+y+'.' : d===b ? 'Los coeficientes y los términos constantes coinciden. La igualdad se cumple para todos los valores del dominio.' : 'Al restar '+a+'x queda '+b+'='+d+', una contradicción. La igualdad carece de soluciones.';
      return ejercicio(p,s);
    }
    if (modo==='despeje') {
      return ejercicio((aplicada ? historia+'Su modelo es y='+modelo+'. ' : 'En la relación y='+modelo+', ')+'despeja x en función de y y recupera x para y='+y+'.',
        'Restar '+b+' da y−'+b+'='+a+'x. Dividir por '+a+' deja x=(y−'+b+')/'+a+'. Para y='+y+' sale x='+x+(aplicada?' '+unidad:'')+'.');
    }
    const p=aplicada ? historia+'La cantidad inicial es '+b+' '+salida+' y cada unidad de x añade '+a+' '+salida+'. Se alcanza un total de '+y+' '+salida+'. ' : '';
    if (modo==='equilibrio') {
      const extra=i%3;
      return ejercicio(aplicada ? p+'Representa el total con una igualdad. ¿Qué puedes quitar de ambos lados antes de dividir?' :
        'En '+afin(a+extra,b)+' = '+ (extra?afin(extra,y):y)+', aplica la misma operación en ambos miembros hasta aislar x.',
        (aplicada ? 'La igualdad es '+modelo+'='+y+'. ' : extra ? 'Resta '+termino(extra,'x')+' a ambos miembros. ' : '')+
        'Resta '+b+' en ambos lados y queda '+a+'x='+(y-b)+'. Al dividir por '+a+' se obtiene x='+x+(aplicada?' '+unidad:'')+'.');
    }
    if (modo==='inversas') {
      const c=i%3+2;
      return ejercicio(aplicada ? p+'Recupera x deshaciendo las operaciones en orden inverso.' : 'La máquina calcula '+c+'('+modelo+'). Su salida es '+(c*y)+'. Recupera la entrada en orden inverso.',
        (aplicada ? 'El último paso fue sumar '+b+'. ' : 'Primero divide '+(c*y)+' por '+c+' y queda '+y+'. ')+
        'Resta '+b+' para obtener '+(y-b)+' y divide por '+a+'. La entrada es '+x+(aplicada?' '+unidad:'')+'.');
    }
    return ejercicio(aplicada ? p+'¿Qué ecuación representa la situación y cuál fue el valor de x?' : 'Escribe una ecuación cuyo primer miembro sea '+a+' veces x más '+b+' y cuyo segundo miembro sea '+y+'. Resuélvela y comprueba.',
      'La ecuación es '+modelo+'='+y+'. Al restar '+b+' y dividir entre '+a+' resulta x='+x+(aplicada?' '+unidad:'')+'. Comprueba que '+a+'·'+x+'+'+b+'='+y+'.');
  });
}

const mezclas = [
  ['En un vivero cuentan', 'rosales', 'jazmines', 'flores abiertas'],
  ['Una librería prepara', 'lotes grandes', 'lotes pequeños', 'libros'],
  ['Un club guarda', 'cajas rojas', 'cajas azules', 'pelotas'],
  ['Una granja envía', 'cestas de clase A', 'cestas de clase B', 'huevos'],
  ['Un cine vende', 'entradas de patio', 'entradas de palco', 'euros'],
  ['Un taller utiliza', 'bobinas largas', 'bobinas cortas', 'metros de hilo'],
  ['Una compañía organiza', 'grupos de mañana', 'grupos de tarde', 'viajeros'],
  ['Un museo presta', 'carpetas grandes', 'carpetas pequeñas', 'láminas'],
  ['Un horno prepara', 'bandejas anchas', 'bandejas estrechas', 'panecillos'],
  ['Una tienda envía', 'paquetes grandes', 'paquetes pequeños', 'cuadernos'],
];

function sistemas(modo) {
  return banco((i,aplicada) => {
    const [escena,primero,segundo,unidad]=mezclas[i];
    const a=i%4+3, b=a-1-(i%2), x=i+2, y=i%3+2, n=x+y, total=a*x+b*y;
    const contexto=escena+' '+primero+' y '+segundo+'. Hay '+n+' en total. Cada unidad del primer tipo aporta '+a+' '+unidad+' y cada unidad del segundo, '+b+'. El total es '+total+' '+unidad+'. ';
    const eq='x+y='+n+', '+a+'x+'+termino(b,'y')+'='+total;
    const metodo={sustitucion:'por sustitución',grafica:'mediante el punto de corte de las dos rectas',inversa:'mediante la matriz inversa',metodos:'por reducción'}[modo];
    const pregunta=(aplicada ? contexto+'Calcula las dos cantidades ' : 'Resuelve en los reales el sistema '+eq+' ')+metodo+'.';
    const inicio=aplicada?'Con x para el primer tipo e y para el segundo se obtiene '+eq+'. ':'';
    let pasos;
    if(modo==='grafica') pasos='Las rectas son y='+n+'−x e y=('+total+'−'+a+'x)/'+b+'. Sus pendientes son distintas. Su punto de corte es ('+x+', '+y+'), que satisface ambas ecuaciones.';
    else if(modo==='inversa') pasos='La matriz de coeficientes tiene determinante '+b+'−'+a+'='+(b-a)+'. Su inversa tiene filas ('+b+', −1) y (−'+a+', 1), todas divididas por '+(b-a)+'. Aplicarla a ('+n+', '+total+') da ('+x+', '+y+').';
    else if(modo==='sustitucion') pasos='Despeja y='+n+'−x. Al sustituir, '+a+'x+'+b+'('+n+'−x)='+total+', de donde '+termino(a-b,'x')+'='+(total-b*n)+'. Así x='+x+' e y='+y+'.';
    else pasos='Resta '+b+' veces la primera ecuación de la segunda. Así '+termino(a-b,'x')+'='+(total-b*n)+', de donde x='+x+'. La primera ecuación da y='+y+'.';
    return ejercicio(pregunta,inicio+pasos+(aplicada?' Se cuentan '+x+' del primer tipo y '+y+' del segundo.':''));
  });
}

const curvas = [
  ['la altura de una pelota respecto a una barandilla', 'el tiempo en segundos', 'm'],
  ['el beneficio de un puesto', 'el número de lotes vendidos', '€'],
  ['la altura del perfil de un arco respecto a un travesaño', 'la abscisa en metros', 'm'],
  ['el margen de producción sobre el objetivo', 'el número de turnos', 'piezas'],
  ['la señal de un detector respecto a su nivel de referencia', 'la posición sobre una guía en metros', 'mV'],
  ['el saldo de una feria al cerrar la caja', 'el precio de una entrada en euros', '€'],
  ['el desnivel de un cable respecto a una marca', 'la distancia horizontal en metros', 'cm'],
  ['la diferencia entre dos lecturas de temperatura', 'el tiempo en minutos', '°C'],
  ['la desviación respecto al nivel previsto de un depósito', 'el tiempo en horas', 'L'],
  ['la diferencia de altura entre dos perfiles de una pista', 'la abscisa en metros', 'cm'],
];

function cuadraticas(modo) {
  return banco((i,aplicada) => {
    const h=i+5, d=1+i%4, r=h-d, s=h+d, prod=r*s;
    const f=trinomio(-2*h,prod), y='−x²+'+(2*h)+'x−'+prod;
    const [medida,variable,unidad]=curvas[i];
    const situacion='Un modelo representa '+medida+' en '+unidad+'. La variable x representa '+variable+' y se considera x≥0. ';
    const datos=aplicada ? situacion+'El modelo es y='+y+'. ' : 'Sea f(x)='+f+' sobre los reales. ';
    if(modo==='vieta') {
      return ejercicio(aplicada ? situacion+'La curva se anula en x='+r+' y x='+s+'. Su coeficiente de x² es −1. Reconstruye el modelo.' :
        'Un polinomio mónico de grado dos tiene raíces que suman '+(2*h)+' y cuyo producto vale '+prod+'. Reconstruye el polinomio e identifica las raíces.',
        (aplicada?'Con coeficiente principal −1 se obtiene y=−'+factor(r)+factor(s)+'='+y+'.':'Por las relaciones de Viète, f(x)='+f+'. Factorizar da '+factor(r)+factor(s)+', con raíces '+r+' y '+s+'.'));
    }
    if(modo==='parabola') {
      const t=r+1, reflejo=2*h-t, altura=d*d-(t-h)**2;
      return ejercicio(datos+'Determina el eje de simetría. ¿Qué valor de x es el reflejo de x='+t+' y qué valor toma allí la función?',
        'El eje es x=−b/(2a)='+h+'. Reflejar x='+t+' da 2·'+h+'−'+t+'='+reflejo+'. La función toma el mismo valor en ambas abscisas, '+(aplicada?altura:-altura)+(aplicada?' '+unidad:'')+'.');
    }
    if(modo==='vertice' || modo==='extremo') {
      return ejercicio(datos+(modo==='vertice'?'Completa el cuadrado y localiza el vértice.':'¿En qué valor de x se alcanza el extremo y cuánto vale? Justifica que es un extremo global en el dominio.'),
        (aplicada ? 'La función equivale a y=−(x−'+h+')²+'+d*d+'. El cuadrado es no negativo y puede anularse en x='+h+', que pertenece al dominio. El máximo vale '+d*d+' '+unidad+'.' :
          'Se tiene f(x)=(x−'+h+')²−'+d*d+'. El cuadrado alcanza su mínimo cero en x='+h+'. El vértice es ('+h+', −'+d*d+'), mínimo global.'));
    }
    if(modo==='diferencias') {
      const valor=x=>aplicada ? -(x-r)*(x-s) : (x-r)*(x-s);
      const v=[0,1,2,3].map(valor), salto=v[1]-v[0], segunda=aplicada?-2:2;
      return ejercicio((aplicada?situacion:'Una sucesión tiene término general cuadrático. ')+(aplicada?'Se supone un modelo cuadrático. ':'')+
        'Para x=0, 1, 2, 3 se obtienen respectivamente '+v.join(', ')+'. Calcula las segundas diferencias, reconstruye la fórmula y predice el dato para x=4.',
        'La primera diferencia inicial es '+salto+' y las siguientes son '+(salto+segunda)+' y '+(salto+2*segunda)+'. Su incremento constante es '+segunda+'. En ax²+bx+c esto da a='+segunda/2+', c='+v[0]+' y b='+salto+'−('+segunda/2+')='+(salto-segunda/2)+'. La fórmula es '+(aplicada?y:f)+' y el siguiente valor es '+valor(4)+(aplicada?' '+unidad:'')+'.');
    }
    if(modo==='cortes') {
      const k=i%3-1;
      const recta=afin(2*h,-h*h+k);
      return ejercicio((aplicada?situacion+'Se comparan dos predicciones para esa medida. ':'Sobre los reales, ')+
        'las curvas son y=x² e y='+recta+'. ¿Cuántos puntos comparten? Da las coordenadas de todos.',
        'Igualar las dos expresiones y completar el cuadrado da (x−'+h+')²='+k+'. '+
        (k<0?'El cuadrado nunca es negativo. No hay puntos comunes.':k===0?'Hay un único punto, ('+h+', '+h*h+'). Las curvas son tangentes.':
          'Las abscisas son '+(h-1)+' y '+(h+1)+'. En la parábola se obtienen ('+(h-1)+', '+((h-1)**2)+') y ('+(h+1)+', '+((h+1)**2)+').'));
    }
    if(modo==='parametro') {
      return ejercicio((aplicada ? situacion+'La curva tiene la forma y=−x²+'+(2*h)+'x+k. ' : 'Considera f(x)=x²−'+(2*h)+'x+k. ')+
        'Determina k para que el eje horizontal toque la curva en un único punto. ¿Dónde ocurre?',
        'El discriminante debe ser cero. Esto da '+((2*h)**2)+(aplicada?'+4k':'−4k')+'=0, luego k='+(aplicada?-h*h:h*h)+'. La forma de cuadrado perfecto es '+(aplicada?'−':'')+'(x−'+h+')². El único corte es ('+h+', 0).');
    }
    return ejercicio(datos+(aplicada?'¿En qué dos valores de x se alcanza el nivel cero? ':'Resuelve f(x)=0. ')+(modo==='formula'?'Usa la fórmula general y comprueba el discriminante.':'Utiliza una factorización.'),
      (aplicada?'Multiplicar la ecuación por −1 da '+f+'=0. ':'')+
      (modo==='formula'?'El discriminante es '+(2*h)+'²−4·'+prod+'='+(4*d*d)+'. Por tanto x=('+(2*h)+'±'+(2*d)+')/2.':
        'La suma de las raíces es '+(2*h)+' y su producto es '+prod+', así que el polinomio factoriza como '+factor(r)+factor(s)+'.')+
      ' Las raíces son '+r+' y '+s+(aplicada?', ambas en el dominio del modelo.':'.'));
  });
}

const parcelas=['un patio','una alfombra','un mural','una pantalla','un invernadero','un tablero','un marco exterior','un telón','una explanada','un escenario'];
function expresiones(modo) {
  return banco((i,aplicada) => {
    const a=2+i%4,b=3+i,n=i+2,area=trinomio(a+b,a*b);
    const escena='Las dimensiones de '+parcelas[i]+' rectangular, en metros, son ';
    if(modo==='terminos' || modo==='letras' || modo==='distribuir') {
      const lados='x+'+a+' y '+b;
      const base=2*(a+b);
      if(modo==='letras') return ejercicio(aplicada ? escena+lados+', con x>0. Escribe su perímetro como expresión de x y evalúalo para x='+n+' m.' :
        'Define P como el doble de la suma de x+'+a+' y '+b+'. Escribe P mediante x y evalúa en x='+n+'.',
        'P=2(x+'+a+'+'+b+')=2x+'+base+'. Para x='+n+' resulta P='+(2*n+base)+(aplicada?' m':'')+'.');
      if(modo==='distribuir') return ejercicio(aplicada ? escena+lados+', con x>0. Una junta divide el lado largo en segmentos de x y '+a+' m. Calcula el área de las dos partes y recupera la expresión factorizada.' :
        'Expande '+b+'(x+'+a+'). ¿Qué factor común permite deshacer el desarrollo?',
        'Por la distributiva, los dos sumandos son '+b+'x y '+a*b+(aplicada?' m²':'')+'. Al sumar y extraer '+b+' se obtiene '+b+'x+'+a*b+'='+b+'(x+'+a+').');
      return ejercicio(aplicada ? escena+lados+', con x>0. Escribe la suma de sus cuatro lados y agrupa los términos semejantes.' :
        'Reduce (x+'+a+')+'+b+'+(x+'+a+')+'+b+' agrupando términos semejantes.',
        'Las dos apariciones de x dan 2x. Los términos constantes suman 2·'+a+'+2·'+b+'='+base+'. La expresión reducida es 2x+'+base+(aplicada?' metros.':'.'));
    }
    if(modo==='patron') {
      const total=j=>j*j+(a+b)*j+a*b;
      return ejercicio((aplicada ? 'Para el diseño por etapas de '+parcelas[i]+', la etapa n≥1 forma una cuadrícula con n+'+a+' filas y n+'+b+' columnas. ¿Cuántas baldosas hay en la etapa '+n+'? ' :
        'Una sucesión para n≥1 está dada por (n+'+a+')(n+'+b+'). Calcula su término de índice '+n+'. ')+
        'Obtén el incremento de la etapa n a la n+1.',
        'El total es n²+'+(a+b)+'n+'+a*b+', por lo que la etapa '+n+' contiene '+total(n)+' unidades. Sustituye n+1 y resta el total anterior. Se obtiene 2n+'+(1+a+b)+'.');
    }
    if(modo==='truco') {
      return ejercicio(aplicada ? 'En el turno '+(i+1)+' de un juego se elige un entero secreto, se le suma '+a+', se multiplica el resultado por '+b+' y al final se restan '+b+' veces el número secreto. ¿Puede el presentador adivinar el resultado antes de conocer el número?' :
        'Demuestra para todo real x que '+b+'(x+'+a+')−'+b+'x es constante. ¿Qué valor habría que restar a esa expresión para obtener siempre cero?',
        'Para un valor inicial x, distribuir el factor da '+b+'x+'+(a*b)+'−'+b+'x='+(a*b)+'. '+(aplicada?'El presentador puede anunciar '+(a*b)+' para cualquier entero elegido.':'Para que quede cero hay que restar '+(a*b)+'.'));
    }
    if(modo==='identidad') {
      const exacto=i%2===0, c=a*b+(exacto?0:1), candidato=trinomio(a+b,c);
      return ejercicio((aplicada?escena+'x+'+a+' y x+'+b+', con x>0. Una ficha propone que el área siempre es '+candidato+' m². ':'Se propone la identidad (x+'+a+')(x+'+b+')='+candidato+' para todo real x. ')+
        'Decide si es cierta. Demuéstrala o presenta un contraejemplo admisible.',
        'Desarrollar el producto da '+area+'. '+(exacto?'Los coeficientes coinciden término a término, luego la igualdad vale para todo x del dominio.':
          'Con x=1, el producto vale '+((1+a)*(1+b))+' y la expresión propuesta vale '+((1+a)*(1+b)+1)+'. Es un contraejemplo.'));
    }
    return ejercicio(aplicada ? escena+'x+'+a+' y x+'+b+', con x>0. Expresa su área como polinomio. ¿Qué área tendría para x='+n+'?' :
      'Desarrolla (x+'+a+')(x+'+b+') y comprueba la igualdad en x='+n+'.',
      'Los productos parciales son x², '+b+'x, '+a+'x y '+a*b+'. Su suma es '+area+'. Sustituir x='+n+' da '+((n+a)*(n+b))+(aplicada?' m²':'')+'.');
  });
}

function polinomios(modo) {
  return banco((i,aplicada)=>{
    const a=2+i%4,b=1+i,r=i%3, c=i%2 ? 0 : i+2;
    const q=trinomio(b,c), f='x³'+(b-a? (b>a?'+':'−')+termino(Math.abs(b-a),'x²'):'')+
      (c-a*b? (c>a*b?'+':'−')+termino(Math.abs(c-a*b),'x'):'')+(r-a*c?signo(r-a*c):'');
    if(modo==='ceros') {
      const t=a+1, multiplicidad=1+i%3, potencia=['','', '²','³'][multiplicidad];
      return ejercicio((aplicada ? 'Un perfil longitudinal de '+parcelas[i]+' tiene altura con signo y=' : 'Considera el polinomio P(x)=')+
        factor(a)+potencia+factor(t)+'. Identifica el grado y los ceros. ¿Cambia el signo al pasar por cada cero?',
        'El grado es '+(multiplicidad+1)+'. En '+a+' la multiplicidad es '+multiplicidad+' y '+(multiplicidad%2?'hay':'no hay')+' cambio de signo. En '+t+' la raíz es simple y sí cambia el signo. El producto no tiene más ceros.');
    }
    return ejercicio((aplicada ? 'Para las medidas de '+parcelas[i]+', un programa usa el polinomio P(x)='+f+
      '. Quiere guardar el cálculo como (x−'+a+')Q(x)+R, con R constante. ' : 'Divide P(x)='+f+' entre x−'+a+'. ')+
      'Halla el cociente y el resto y decide si la división es exacta.',
      'La lista completa de coeficientes es 1, '+(b-a)+', '+(c-a*b)+', '+(r-a*c)+'. Con '+a+
      ', la regla de Ruffini produce 1, '+b+', '+c+', '+r+'. Así Q(x)='+q+' y R='+r+'. Por el teorema del resto P('+a+')='+r+'. '+(r===0?'La división es exacta.':'El resto es distinto de cero.'));
  });
}

function parametros() {
  return banco((i,aplicada)=>{
    const n=i+3,d=i%3;
    return ejercicio((aplicada?'Dos sensores de '+parcelas[i]+' miden las magnitudes reales x e y con signo. El primero registra x+y='+n+' y el segundo x+ky='+(n+d)+'. ':'Discute sobre los reales x+y='+n+', x+ky='+(n+d)+'. ')+
      'Determina para qué valores de k se recupera una pareja única y clasifica el caso singular.',
      'Resta las filas para obtener (k−1)y='+d+'. Para k≠1, y='+d+'/(k−1) y x='+n+'−y. Para k=1, '+
      (d===0?'la segunda fila se reduce a 0=0. Los dos rangos son 1 y las soluciones son (x, '+n+'−x) con x real.':
        'la segunda fila se reduce a 0='+d+'. La matriz de coeficientes tiene rango 1 y la ampliada, rango 2. El sistema es incompatible.'));
  });
}

const objetivos = new Map([
  ['equations/balance-scales', () => lineales('equilibrio')],
  ['equations/undoing', () => lineales('inversas')],
  ['equations/writing-equations', () => lineales('modelar')],
  ['equations/formulas', () => lineales('despeje')],
  ['equations/strange-solutions', () => lineales('clasificar')],
  ['equations/two-scales', () => sistemas('sustitucion')],
  ['equations/lines-cross', () => sistemas('grafica')],
  ['functions/lines', () => lineales('recta')],
  ['functions/parabolas', () => cuadraticas('parabola')],
  ['linalg/inverses', () => sistemas('inversa')],
  ['algebra/letters', () => expresiones('letras')],
  ['algebra/terms', () => expresiones('terminos')],
  ['algebra/distributive', () => expresiones('distribuir')],
  ['algebra/brackets', () => expresiones('producto')],
  ['algebra/patterns', () => expresiones('patron')],
  ['algebra/tricks', () => expresiones('truco')],
  ['algebra/identities', () => expresiones('identidad')],
  ['quadratics/factoring', () => cuadraticas('factorizar')],
  ['quadratics/completing-square', () => cuadraticas('vertice')],
  ['quadratics/formula', () => cuadraticas('formula')],
  ['quadratics/polynomials', () => polinomios('ceros')],
  ['quadratics/vieta', () => cuadraticas('vieta')],
  ['quadratics/applications', () => cuadraticas('extremo')],
  ['quadratics/differences', () => cuadraticas('diferencias')],
  ['polinomios-ruffini', () => polinomios('division')],
  ['sistemas-metodos', () => sistemas('metodos')],
  ['sistemas-no-lineales', () => cuadraticas('cortes')],
  ['cuadraticas-inversas', () => cuadraticas('parametro')],
  ['matrices-parametros', parametros],
]);

export function familiasAlgebra(clave) {
  return objetivos.get(clave)?.();
}
