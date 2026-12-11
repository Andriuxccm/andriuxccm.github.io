function table(label, columns, rows) {
  const w = 480, cell = (w-24)/columns.length, ht=49;
  return {kind:'figure',w,h:ht*(rows.length+1)+16,maxWidth:w,label,
    draw:({s})=>[columns,...rows].flatMap((row,i)=>row.flatMap((value,j)=>{
      const x=12+j*cell, y=8+i*ht;
      return [s('rect',{x:x+2,y,width:cell-4,height:ht-3,rx:5,fill:i?'var(--card)':'var(--blue)',stroke:'var(--line)'}),
        s('text',{x:x+cell/2,y:y+ht/2+6,'text-anchor':'middle',style:'font-size:17px;font-weight:650',fill:i?'var(--ink)':'var(--bg)',text:value})];
    }))};
}
function curve(label, fn, xmin, xmax, ymin, ymax) {
  return {kind:'graph',label,xmin,xmax,ymin,ymax,grid:1,axes:{xlabel:'x',ylabel:'y'},curves:[{f:fn,color:'blue'}]};
}
const triangle={kind:'figure',w:480,h:190,label:'Dos triángulos con las mismas aristas. Solo el segundo contiene la cara interior.',
  draw:({s})=>[0,1].flatMap(i=>{const x=28+236*i;
    const points=[[x+85,25],[x+10,147],[x+160,147]];
    return [s('polygon',{points:points.map(p=>p.join(',')).join(' '),fill:i?'var(--teal)':'none','fill-opacity':0.28,stroke:'var(--blue)','stroke-width':4}),
     ...points.map(([cx,cy])=>s('circle',{cx,cy,r:6,fill:'var(--coral)'})),
     s('text',{x:x+85,y:180,'text-anchor':'middle',class:'lbl',text:i?'Cara incluida':'Solo el borde'})];})};
export const especialidadFiguras={
 'topologia-algebraica':triangle,
 'topologia-diferencial':{kind:'graph',label:'Nivel circular de radio uno',xmin:-1.6,xmax:1.6,ymin:-1.6,ymax:1.6,equal:true,grid:1,axes:{xlabel:'x',ylabel:'y'},extra:({s,plot})=>s('circle',{cx:plot.X(0),cy:plot.Y(0),r:Math.abs(plot.X(1)-plot.X(0)),fill:'none',stroke:'var(--blue)','stroke-width':3})},
 'geometria-riemanniana':table('Dos incrementos y sus contribuciones a la longitud al cuadrado.',['Dirección','Incremento','Aporte'],[['Horizontal','3','3²'],['Vertical','2','4 · 2²']]),
 'geometria-algebraica':{kind:'graph',label:'Los dos ejes forman el conjunto de ceros de xy.',xmin:-3,xmax:3,ymin:-3,ymax:3,grid:1,axes:{xlabel:'x',ylabel:'y'},extra:({s,plot})=>[[ -3,0,3,0],[0,-3,0,3]].map(([x,y,a,b])=>s('line',{x1:plot.X(x),y1:plot.Y(y),x2:plot.X(a),y2:plot.Y(b),stroke:'var(--blue)','stroke-width':4}))},
 'algebra-conmutativa':table('Clases de restos de varios enteros módulo seis.',['Entero','Resto al dividir por 6'],[['2','2'],['3','3'],['2 × 3','0']]),
 'representaciones':table('Acción de una reflexión sobre un vector y sobre su imagen.',['Vector','Una reflexión','Dos reflexiones'],[['(1,0)','(1,0)','(1,0)'],['(0,1)','(0,−1)','(0,1)']]),
 'numeros-algebraicos':table('Producto de dos enteros gaussianos conjugados.',['×','1','−i'],[['1','1','−i'],['i','i','1']]),
 'combinatoria-avanzada':table('Combinaciones de fichas de valores uno y dos con suma cuatro.',['Fichas de 2','Fichas de 1','Total'],[['0','4','4'],['1','2','4'],['2','0','4']]),
 'categorias':table('Dominios y codominios de dos flechas componibles.',['Flecha','Origen','Destino'],[['f','A','B'],['g','B','C']]),
 'operadores':table('Efecto de escalar solo la primera coordenada sobre dos vectores unitarios.',['Entrada','Salida','Longitud'],[['(1,0)','(3,0)','3'],['(0,1)','(0,1)','1']]),
 'variaciones':curve('Trayectoria recta entre los extremos fijados (0,0) y (1,1).',x=>x,0,1,0,1),
 'distribuciones-generalizadas':table('Cada delta lee un valor de la función de prueba en su punto.',['Punto','Valor de φ'],[['0','φ(0)'],['2','7']]),
 'control-optimo':curve('Posición en función del tiempo con velocidad constante máxima uno.',t=>t,0,3,0,3),
 'actuarial':table('Posibles prestaciones del contrato y probabilidades.',['Suceso','Probabilidad','Pago'],[['Ocurre','0,1','100'],['No ocurre','0,9','0']]),
 'didactica-matematica':{kind:'figure',w:480,h:150,label:'Dos tiras de igual longitud, divididas en cuatro y en ocho partes. Una porción de cada tira está coloreada.',
  draw:({s})=>[4,8].flatMap((n,i)=>Array.from({length:n},(_,j)=>s('rect',{x:20+j*440/n,y:20+i*65,width:440/n,height:40,fill:j===0?'var(--teal)':'var(--card)',stroke:'var(--ink-3)','stroke-width':2})))},
 'aprendizaje-estadistico':table('La misma persona figura en dos observaciones.',['Persona','Día','Medición'],[['A','Lunes','1'],['A','Martes','2'],['B','Lunes','3']]),
 'computacion-cientifica':table('El paso disminuye a la mitad y el error observado pasa de 0,08 a 0,02.',['Paso','Error'],[['h','0,08'],['h/2','0,02']]),
 'logica-computabilidad':table('Distinción entre una respuesta positiva y una búsqueda que continúa.',['Paso','Enumeración'],[['1','Primera prueba'],['2','Segunda prueba'],['…','Siguientes pruebas']]),
 'optimizacion-discreta':table('Candidatos enteros y comprobación de la restricción.',['x','2x','¿2x ≤ 5?'],[['1','2','Sí'],['2','4','Sí'],['3','6','No']]),
 'teoria-juegos':table('Pagos de los dos jugadores al elegir A o B.',['Fila / columna','A','B'],[['A','(1,1)','(0,0)'],['B','(0,0)','(1,1)']]),
 'informacion-codigos':table('Cuatro resultados de dos lanzamientos independientes.',['Primero','Segundo','Probabilidad'],[['Cara','Cara','1/4'],['Cara','Cruz','1/4'],['Cruz','Cara','1/4'],['Cruz','Cruz','1/4']]),
 'financiera-valoracion':table('Flujos de un activo en dos fechas de pago.',['Fecha','Pago'],[['Fin del año 1','5'],['Fin del año 2','105']]),
 'criptografia-matematica':table('Resultados de multiplicar por tres y reducir módulo siete.',['Entrada','3 × entrada','Residuo'],[['1','3','3'],['3','9','2'],['5','15','1']])
};
