// Cada versión conserva el modelo físico y cambia dos datos coherentes del enunciado.
const decimal = n => n.toLocaleString('es-ES',{maximumFractionDigits:5,useGrouping:false});
function caso(leccion,pregunta,solucion,respuesta,unidad='') {
  return [{leccion,pregunta,solucion,respuesta,unidad,tol:0.0001,variante:'Datos variables'}];
}

export function extrasEspecialidadesFisica(id,seed=1) {
  const variante=Math.abs(Math.trunc(seed));
  const a=variante%5, b=Math.floor(variante/5)%5;
  switch(id) {
    case 'optica-cuantica': {
      const anuncios=200+100*b, accidentales=4+a, porcentaje=40+5*a;
      const detecciones=anuncios*porcentaje/100+accidentales;
      return caso('heraldo','En '+anuncios+' pulsos anunciados se registran '+detecciones+' coincidencias. Una medición independiente de igual duración estima '+accidentales+' coincidencias accidentales. ¿Qué porcentaje de anuncios cuenta con una coincidencia asociada a la fuente?',
        'Las coincidencias asociadas se estiman en '+detecciones+'−'+accidentales+'='+(detecciones-accidentales)+'. Entre '+anuncios+' anuncios representan un '+porcentaje+' %.',porcentaje,'%');
    }
    case 'astroparticulas': {
      const conteo=40+8*b, eficiencia=40+10*a, total=conteo*100/eficiencia;
      return caso('sabores','Una observación registra '+conteo+' señales de un sabor de neutrino. En esa banda energética la eficiencia calibrada es del '+eficiencia+' % y el fondo es despreciable. ¿Cuál es la estimación del número medio de llegadas que explicaría ese recuento? Redondea a la décima.',
        'Si N es el número medio de llegadas, N × '+decimal(eficiencia/100)+'='+conteo+'. La estimación redondeada es '+decimal(Math.round(total*10)/10)+'. Es una inferencia sobre una media, no un recuento exacto de partículas perdidas.',Math.round(total*10)/10);
    }
    case 'relatividad-numerica': {
      const limite=50+2*b, correccion=2+2*a, cercano=limite+2*correccion, lejano=limite+correccion;
      return caso('extraccion','Una amplitud reescalada, medida a tiempos retardados equivalentes, es '+cercano+' en el radio r y '+lejano+' en 2r. Según la calibración, el único sesgo que queda es inversamente proporcional al radio. ¿Qué amplitud correspondería a un observador en el límite de radios grandes?',
        'Al doblarse el radio, el sesgo queda en la mitad. La diferencia '+cercano+'−'+lejano+'='+correccion+' es el sesgo que aún tiene la medida lejana. El valor extrapolado es '+lejano+'−'+correccion+'='+limite+'.',limite);
    }
    case 'fenomenos-criticos': {
      const campo=(1+b)/100, chi=3+a, magnetizacion=campo*chi;
      return caso('respuesta','Cerca de campo cero, una muestra tiene magnetización por sitio +'+decimal(magnetizacion)+' en campo +'+decimal(campo)+' y −'+decimal(magnetizacion)+' en campo −'+decimal(campo)+'. La respuesta es lineal en ese intervalo. ¿Qué susceptibilidad por sitio indican los datos en esas unidades?',
        'El cambio de magnetización entre ambos campos es '+decimal(2*magnetizacion)+' y el cambio de campo '+decimal(2*campo)+'. Su cociente vale '+chi+'.',chi);
    }
    case 'astronomia-observacional': {
      const estrella=10000, vecina=1000*(b+1), radio=5+a, perdida=radio*radio, total=estrella+vecina;
      return caso('transito','Una estrella uniforme y su compañera constante aportan juntas '+total+' cuentas/s fuera del tránsito. La compañera aporta '+vecina+'. Durante el tránsito completo de un planeta opaco, el total desciende a '+(total-perdida)+'. ¿Qué porcentaje del radio de la estrella transitada mide el radio del planeta?',
        'La estrella transitada aporta '+estrella+' cuentas/s fuera del tránsito. La caída es '+perdida+', por lo que bloquea una fracción '+decimal(perdida/estrella)+' de su área proyectada. La raíz cuadrada de esa fracción da '+decimal(radio/100)+' del radio, es decir, '+radio+' %.',radio,'%');
    }
    case 'fotonica-guiada': {
      const libre=50*(1+b), ancho=2+a, frecuencia=180+6*b, q=frecuencia*1000/ancho;
      return caso('anillo','Cerca de '+frecuencia+' THz, una guía en anillo presenta picos de transmisión separados '+libre+' GHz. Cada pico tiene '+ancho+' GHz de ancho a media altura. ¿Qué factor de calidad tiene uno de esos picos? Redondea a la unidad.',
        'La frecuencia central es '+(frecuencia*1000)+' GHz. Se divide entre el ancho de un pico, '+ancho+' GHz, para obtener Q≈'+Math.round(q)+'. La separación entre picos informa sobre el tiempo de vuelta, no sobre Q.',Math.round(q));
    }
    default: return [];
  }
}
