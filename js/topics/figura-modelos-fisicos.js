export function figuraModelosFisicos(id) {
  const labels={
    'eter-interferometria':'Un divisor de haz envía luz por dos brazos perpendiculares de longitud L hasta espejos de retorno.',
    'teoria-calorico':'Dos cuerpos en un recipiente aislado, uno a 20 °C y otro a 60 °C.',
    'modelo-drude':'Sobre el movimiento aleatorio de los electrones se superpone una deriva media hacia la izquierda.',
    'modelo-debye':'Densidad de modos acústicos en tres dimensiones. Crece con el cuadrado de la frecuencia hasta el corte.'
  };
  return {kind:'figure',w:360,h:180,label:labels[id],draw:({s})=>{
    const col=n=>'var(--'+n+')';
    const line=(x1,y1,x2,y2,c='ink',w=3)=>s('line',{x1,y1,x2,y2,stroke:col(c),'stroke-width':w});
    const txt=(x,y,text,c='ink')=>s('text',{x,y,fill:col(c),'font-size':14,text});
    if(id==='eter-interferometria')return [line(22,120,298,120,'teal'),line(150,120,150,30,'blue'),line(137,133,163,107,'ink',5),line(132,28,168,28,'ink',6),line(300,104,300,136,'ink',6),txt(168,72,'L'),txt(220,106,'L'),txt(18,146,'fuente'),txt(120,156,'divisor')];
    if(id==='teoria-calorico')return [s('rect',{x:25,y:25,width:310,height:125,fill:'none',stroke:col('ink'),'stroke-width':4}),s('rect',{x:67,y:63,width:101,height:55,fill:col('blue'),opacity:.5}),s('rect',{x:168,y:63,width:101,height:55,fill:col('coral'),opacity:.6}),txt(94,94,'20 °C'),txt(197,94,'60 °C')];
    if(id==='modelo-drude')return [[78,160,242].flatMap((x,i)=>[s('circle',{cx:x,cy:67+(i%2)*18,r:9,fill:col('blue')}),line(x-8,67+(i%2)*18,x-28,67+(i%2)*18,'teal'),line(x-28,67+(i%2)*18,x-22,62+(i%2)*18,'teal'),line(x-28,67+(i%2)*18,x-22,72+(i%2)*18,'teal')]),txt(56,132,'Deriva media de electrones (−)')].flat();
    return [line(50,145,320,145),line(50,145,50,20),s('path',{d:'M50 145 Q165 145 280 35 L280 145 Z',fill:col('teal'),opacity:.3}),s('path',{d:'M50 145 Q165 145 280 35 L280 145',fill:'none',stroke:col('blue'),'stroke-width':4}),txt(12,28,'g(ω)'),txt(265,166,'ωD'),txt(306,166,'ω')];
  }};
}
