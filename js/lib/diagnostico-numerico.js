export function margenNumerico(valor, absoluto, relativo) {
  if (absoluto != null) return absoluto;
  const magnitud=Math.abs(valor);
  if (relativo != null) return magnitud*relativo;
  if (magnitud===0) return 1e-6;
  return Math.min(1e-6,magnitud*1e-3)+magnitud*1e-9;
}

const texto = x => x.toLocaleString('es-ES', {maximumSignificantDigits:8,useGrouping:false});
export function diagnosticoNumerico(valor, esperado, margen, unidad='') {
  if (!Number.isFinite(valor) || !Number.isFinite(esperado)) return '';
  if (esperado !== 0 && Math.abs(valor + esperado) <= margen) {
    return 'Tu resultado tiene la magnitud esperada y el signo contrario. Revisa qué representa el sentido positivo en el enunciado.';
  }
  if (valor && esperado && Math.sign(valor) === Math.sign(esperado)) {
    for(const factor of [10,100,1000]){
      const grande=Math.abs(valor-esperado*factor)<=margen;
      const pequeno=Math.abs(valor*factor-esperado)<=margen;
      if(grande || pequeno) {
        const obs=grande?'es '+factor+' veces el esperado':'es la parte 1/'+factor+' del esperado';
        return 'Tu resultado '+obs+'. '+(unidad?'Comprueba la escala y expresa la respuesta en '+unidad+'.':'Revisa el valor posicional y las escalas de los datos.');
      }
    }
  }
  return 'Has obtenido '+texto(valor)+(unidad?' '+unidad:'')+'. El valor esperado es '+(valor<esperado?'mayor':'menor')+'.';
}
