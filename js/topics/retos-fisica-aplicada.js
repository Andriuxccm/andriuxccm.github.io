// Cada familia cambia los datos y conserva los supuestos físicos de su lección.
export function extrasFisicaAplicada(id,seed=1) {
  const n=2+Math.abs(Math.trunc(seed))%8;
  const item=(leccion,pregunta,solucion,respuesta)=>[{leccion,pregunta,solucion,respuesta,tol:0.0001,variante:'Datos variables'}];
  switch(id) {
    case 'instrumentacion-metrologia': {
      const reading=(1+n/10).toFixed(1).replace('.',',');
      return item('calibracion','Una sonda lineal da 1 V a 10 °C y 2 V a 30 °C. Ahora marca '+reading+' V. ¿Cuántos grados Celsius indica la calibración?',
        'Cada voltio adicional representa 20 °C. La lectura supera el voltio en '+(n/10).toLocaleString('es')+' V, así que a 10 °C se añaden '+2*n+' °C.',10+2*n);
    }
    case 'fisica-computacional':
      return item('muestreo','Un rectángulo de área 50 cm² contiene una figura. De 1000 puntos uniformes independientes, '+(100*n)+' caen en ella. ¿Cuál es la estimación del área de la figura en cm²?',
        'La fracción que cae dentro es '+n+'/10. Se multiplica por los 50 cm² del rectángulo.',5*n);
    case 'sistemas-complejos': {
      const pct=n*10;
      return item('umbral','Dos enlaces independientes en serie conectan una sonda con su estación. Cada enlace funciona en el '+pct+' % de los ensayos. ¿En qué porcentaje de ensayos esperas comunicación de extremo a extremo?',
        'Deben estar operativos ambos enlaces. El producto de sus probabilidades es ('+n+'/10)². En porcentaje resulta '+n*n+' %.',n*n);
    }
    case 'fisica-atomica-molecular':
      return item('rotacion','En un rotor rígido ideal, el primer salto de J=0 a J=1 cuesta '+2*n+' meV. ¿Qué energía en meV corresponde al salto de J=2 a J=3?',
        'El primer salto cuesta 2B, luego B='+n+' meV. Los niveles J=2 y J=3 valen 6B y 12B, y su diferencia es 6B.',6*n);
    case 'materia-condensada':
      return item('transporte','Una barra óhmica da '+(n+1)+' Ω a 1 cm entre contactos y '+(3*n+1)+' Ω a 3 cm. La sección y la contribución fija de contactos se mantienen. ¿Cuántos ohmios medirías a 5 cm?',
        'Los 2 cm adicionales aumentan la lectura en '+(2*n)+' Ω. Añadir otros 2 cm aporta la misma cantidad. La nueva lectura será '+(5*n+1)+' Ω.',5*n+1);
    case 'biofisica-medicion':
      return item('palanca','Una maqueta del brazo sostiene '+(2*n)+' N perpendicularmente a 0,30 m de su eje. El cable que lo equilibra tiene brazo efectivo de 0,05 m. Desprecia el peso de la barra. ¿Cuántos newtons de tensión debe soportar el cable?',
        'La pesa produce un momento de '+(0.6*n).toLocaleString('es',{maximumFractionDigits:2})+' N·m. La tensión por 0,05 m debe igualarlo. La razón de brazos es 6, así que la tensión es seis veces el peso.',12*n);
    default: return [];
  }
}
