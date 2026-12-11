const comunes=new Set(('aquel aquello ambas algun algunos bien cada calcula cambios cantidad ciertas compara comprobar concreta concreto cual cuando curso datos decide decir define demuestra desde diferencia ejemplo encuentra entre entonces escribe esta estas este esto estos explica forma hacer halla hacia hecho idea identifica igual indica infiere interpreta lado lectura leccion mismo misma modelo muestra observa ocurre otra otras otro otros para parte paso podemos poder posible presenta primero problema propone puede puntos pregunta prueba razon realiza relacion representa resuelve resultado saber segun segunda segundo seria siguiente situacion solo supone tema tiene toma todas todos tres utiliza valor varios verificar vuelve').split(' '));
export function terminosDePractica(texto) {
  const tokens=texto.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().match(/[a-z]{4,}/g)||[];
  return new Set(tokens.filter(t=>!comunes.has(t)).map(t=>t.replace(/(?:es|s)$/,'')));
}
