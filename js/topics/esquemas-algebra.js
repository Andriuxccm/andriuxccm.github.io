// Cada dibujo presenta los objetos que se manipulan en la primera lección.
export function esquemaAlgebra(id) {
  const figuras={
    'orden-reticulos':['Diagrama de los divisores de seis. El 1 está abajo, 2 y 3 en medio y 6 arriba.',({line,dot})=>[
      line(150,144,82,88),line(150,144,218,88),line(82,88,150,32),line(218,88,150,32),
      dot(150,144,'1'),dot(82,88,'2'),dot(218,88,'3'),dot(150,32,'6')]],
    'algebra-universal':['Árbol de un término. La operación superior combina x con otra operación que recibe y y e.',({line,dot})=>[
      line(150,34,72,93),line(150,34,208,93),line(208,93,164,151),line(208,93,247,151),
      dot(150,34,'★'),dot(72,93,'x'),dot(208,93,'★'),dot(164,151,'y'),dot(247,151,'e')]],
    'anillos-asociativos':['Reloj modular de seis marcas. Pasos de dos recorren las marcas 0, 2 y 4.',({s,dot,line})=>{
      const pts=Array.from({length:6},(_,k)=>[150+67*Math.sin(k*Math.PI/3),88-67*Math.cos(k*Math.PI/3)]);
      return [s('circle',{cx:150,cy:88,r:67,stroke:'var(--blue)',fill:'none','stroke-width':3}),
        ...[0,2,4].map(k=>line(...pts[k],...pts[(k+2)%6])),...pts.map(([x,y],k)=>dot(x,y,String(k)))];
    }],
    'algebras-no-asociativas':['Una tabla de un producto. La fila da el primer factor, la columna el segundo. Por ejemplo a por b da a y b por a da cero.',({line,label})=>[
      line(98,45,230,45),line(122,18,122,142),label(158,31,'a'),label(207,31,'b'),
      label(98,77,'a'),label(158,77,'b'),label(207,77,'a'),label(98,125,'b'),label(158,125,'0'),label(207,125,'0')]],
    'algebra-homologica':['Triángulo con las aristas orientadas de A a B, de B a C y de C a A.',({arrow,dot})=>[
      arrow(65,130,137,43),arrow(163,43,235,130),arrow(220,142,82,142),dot(60,142,'A'),dot(150,30,'B'),dot(240,142,'C')]],
    'teoria-k':['Dos filas de fichas representan el par de dimensiones 5 y 2. Las dos primeras columnas se emparejan, dejando tres fichas arriba.',({s,line,label})=>[
      label(30,55,'E'),label(30,128,'F'),line(78,61,78,112),line(122,61,122,112),...
      [5,2].flatMap((n,row)=>Array.from({length:n},(_,i)=>s('circle',{cx:78+44*i,cy:48+74*row,r:12,fill:'var(--'+(row?'teal':'blue')+')'})))]],
    'grupos-lie':['Un círculo con el radio inicial hacia la derecha y una flecha vertical tangente en su extremo.',({s,line,arrow,label})=>[
      s('circle',{cx:150,cy:94,r:60,stroke:'var(--blue)',fill:'none','stroke-width':3}),
      line(150,94,210,94),arrow(210,94,210,34),label(151,119,'O')]]
  };
  const [label,draw]=figuras[id];
  return {kind:'figure',w:300,h:176,label,draw:({s})=>{
    const line=(x1,y1,x2,y2)=>s('line',{x1,y1,x2,y2,stroke:'var(--teal)','stroke-width':3});
    const text=(x,y,t)=>s('text',{x,y:y+6,'text-anchor':'middle',fill:'var(--ink)','font-size':18,text:t});
    const dot=(x,y,t)=>[s('circle',{cx:x,cy:y,r:17,fill:'var(--card)',stroke:'var(--blue)','stroke-width':3}),text(x,y,t)];
    const arrow=(x,y,u,v)=>{
      const d=Math.hypot(u-x,v-y),a=(u-x)/d,b=(v-y)/d;
      return [line(x,y,u,v),line(u,v,u-10*a+5*b,v-10*b-5*a),line(u,v,u-10*a-5*b,v-10*b+5*a)];
    };
    return draw({s,line,label:text,dot,arrow}).flat(Infinity);
  }};
}
