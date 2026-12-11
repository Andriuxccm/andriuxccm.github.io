// Cada familia cambia los datos del problema y conserva las hipótesis del modelo.
const familias = new Map();
function familia(temas, plantear) {
  for (const tema of temas.split(' ')) {
    if (!familias.has(tema)) familias.set(tema, []);
    familias.get(tema).push(plantear);
  }
}
const fmt = n => n.toLocaleString('es-ES',{useGrouping:false,maximumFractionDigits:6});

familia('powers/roots geometry/pythagoras geometry/coordinates', n => [
  `En una cuadrícula cada casilla mide 1 cm de lado. Un segmento une (1, 2) con (${1+3*n}, ${2+4*n}). ¿Cuánto mide el segmento?`,
  5*n,'cm', `Las diferencias de coordenadas son ${3*n} y ${4*n} cm. Son los catetos de un triángulo rectángulo. La suma de sus cuadrados vale ${25*n*n} cm². La raíz positiva da ${5*n} cm.`
]);
familia('powers/doubling functions/exponential', n => [
  `Una pantalla actualiza su contador una vez por minuto y lo duplica cada vez. Tras ${n} actualizaciones marca ${3*2**n}. ¿Qué marcaba justo antes de la primera?`,
  3,'',`Tras ${n} actualizaciones el valor inicial se ha multiplicado por ${2**n}. Recorre los cambios hacia atrás dividiendo entre dos cada vez. Desde ${3*2**n} se vuelve a 3.`
]);
familia('functions/piecewise algebra/letters equations/writing-equations', n => [
  `Un alquiler cuesta 8 € por las primeras dos horas juntas. Cada hora completa adicional tiene un precio fijo. Una reserva de ${n+2} horas completas cuesta ${8+3*n} €. ¿Cuánto costaría reservar ${n+4} horas completas?`,
  8+3*(n+2),'€',`Después de las primeras dos horas se cobraron ${3*n} € por ${n} horas. Son 3 € por hora adicional. La segunda reserva dura dos horas más y cuesta 6 € más, es decir, ${8+3*(n+2)} €.`
]);
familia('algebra/distributive algebra/brackets equations/strange-solutions', n => [
  `Dos presupuestos para una fiesta de x personas son A = ${n}(x+2) euros y B = ${n}x+${2*n+1} euros. ¿Cuánto más cuesta B que A para cualquier grupo?`,
  1,'€',`En A, cada una de las ${n} partes incluye x euros y otros 2. Así A = ${n}x+${2*n}. La parte que depende del grupo es idéntica en B. La diferencia fija es 1 €.`
]);
familia('circles/tangents geometry/pythagoras', n => [
  `Una fuente circular de radio ${5*n} m tiene un centro O. Desde P, situado a ${13*n} m de O, parte un sendero recto que toca la fuente en un único punto T. ¿Cuánto mide PT?`,
  12*n,'m',`El radio OT forma un ángulo recto con el sendero en T. OP es la hipotenusa. PT² = ${13*n}² − ${5*n}² = ${144*n*n}. La longitud positiva es ${12*n} m.`
]);
familia('numbers/gcd ratios/ratios', n => [
  `Una biblioteca reparte ${8*n} cuadernos y ${12*n} lápices en el mayor número posible de paquetes idénticos sin sobrantes. ¿Cuántos lápices lleva cada paquete?`,
  3,'',`El número de paquetes debe dividir ambas cantidades. El máximo común divisor es ${4*n}. Repartir los ${12*n} lápices entre esos ${4*n} paquetes deja tres en cada uno; cada paquete recibe también dos cuadernos.`
]);
familia('probability/expected-value probability/trees', n => [
  `En una bolsa hay dos tarjetas que dan ${3*n} puntos cada una y una que resta 3 puntos. Se extrae una al azar y se devuelve a la bolsa. A largo plazo, ¿qué saldo medio por extracción cabe esperar?`,
  2*n-1,'puntos',`Las tres tarjetas son equiprobables. Dos resultados aportan en total ${6*n} puntos y el tercero aporta −3. Repartir el saldo ${6*n-3} entre tres da ${2*n-1} puntos por extracción.`
]);
familia('graphs/trees graphs/handshake', n => [
  `Una red conexa sin ciclos une ${n+4} edificios. A cada extremo de cada enlace se instala un indicador. ¿Cuántos indicadores hacen falta?`,
  2*(n+3),'',`Una red conexa sin ciclos es un árbol. Partiendo de un edificio, cada edificio nuevo se une mediante un único enlace. Hay ${n+3} enlaces. Cada uno tiene dos extremos, así que hacen falta ${2*(n+3)} indicadores.`
]);
familia('linalg/eigen', n => [
  `Una transformación lineal deja intacta la dirección del vector (1,1) y lo transforma en (${n},${n}). Tras aplicar esa transformación dos veces a (1,1), ¿cuánto vale la primera coordenada?`,
  n*n,'',`La primera aplicación multiplica el vector por ${n}. Por linealidad, al aplicar la transformación a ${n}(1,1) se obtiene ${n} veces la imagen de (1,1). El resultado es (${n*n},${n*n}).`
]);
familia('integrals/definite-integral integrals/integral-applications derivatives/motion-calculus', n => [
  `Un robot avanza a 3 m/s durante ${2*n} segundos, se detiene y vuelve hacia atrás a 2 m/s durante ${n} segundos. ¿Qué desplazamiento tiene al final, tomando la ida como positiva?`,
  4*n,'m',`La ida aporta +${6*n} m y el regreso aporta −${2*n} m. El desplazamiento es la suma con signo, +${4*n} m. La distancia recorrida, en cambio, suma las longitudes y da ${8*n} m.`
]);
familia('energy/elastic forces/springs', n => [
  `Dos muelles ideales se estiran desde su longitud natural hasta el mismo alargamiento. Sus constantes son ${n} N/m y ${3*n} N/m. El primero almacena 2 J. ¿Cuánta energía almacena el segundo?`,
  6,'J',`Con un muelle ideal, E = kx²/2. Al mantener x fijo se mantiene el factor x²/2. La segunda constante es tres veces la primera, por lo que la energía es tres veces 2 J, es decir, 6 J.`
]);
familia('electricity/parallel electricity/ohms-law', n => [
  `Dos resistores iguales de ${6*n} Ω se conectan en paralelo a una fuente ideal de ${3*n} V. ¿Qué corriente total entrega la fuente?`,
  1,'A',`Cada resistor está conectado a la misma tensión. Por cada rama circulan ${3*n}/${6*n} A = 0,5 A. La fuente entrega la suma de las dos ramas, 1 A.`
]);
familia('fluids/depth fluids/pressure', n => [
  `En un líquido quieto de densidad constante, dos sensores separados verticalmente por 2 m registran una diferencia de presión de ${2*n} kPa. ¿Qué diferencia registrarán dos sensores separados por 5 m en el mismo líquido y lugar?`,
  5*n,'kPa',`La diferencia entre presiones cumple Δp = ρgΔh. La presión exterior se cancela. El incremento por metro es ${n} kPa, así que en 5 m la diferencia es ${5*n} kPa.`
]);
familia('thermo/heat thermo/temperature', n => [
  `Un recipiente aislado mezcla ${n} kg de agua a 20 °C con ${2*n} kg de agua a 50 °C. El recipiente absorbe una cantidad despreciable de calor y el calor específico es constante. ¿Qué temperatura alcanza la mezcla?`,
  40,'°C',`El agua caliente tiene el doble de masa. Por cada grado que pierde, el agua fría gana dos. De los 30 grados de diferencia, la caliente baja 10 y la fría sube 20. Ambas llegan a 40 °C.`
]);
familia('light/reflection', n => [
  `Un rayo de luz incide sobre un espejo plano formando ${n+18}° con la superficie. ¿Qué ángulo forma el rayo reflejado con la perpendicular al espejo?`,
  90-(n+18),'°',`La superficie y su perpendicular forman 90°. El ángulo de incidencia medido desde la perpendicular vale 90° − ${n+18}° = ${72-n}°. En la reflexión especular el ángulo de salida con esa perpendicular es el mismo.`
]);
familia('quantum/photons', n => [
  `Dos haces monocromáticos en el vacío tienen longitudes de onda ${200*n} nm y ${400*n} nm. ¿Cuántos fotones del segundo haz tienen en total la energía de un fotón del primero?`,
  2,'',`La energía de un fotón es E = hc/λ. Al duplicar la longitud de onda se reduce a la mitad la energía por fotón. Hacen falta dos del segundo haz para igualar la energía de uno del primero.`
]);
familia('relativity/time-dilation spacetime/twins', n => [
  `Dos destellos se producen en el mismo punto de una nave inercial. Su reloj mide ${4*n} s entre ellos. Para un laboratorio inercial la nave viaja a 0,6 veces la rapidez de la luz. ¿Qué intervalo separa los destellos en los relojes sincronizados del laboratorio?`,
  5*n,'s',`El reloj de la nave está presente en ambos sucesos y mide el tiempo propio. El factor de dilatación es 1/√(1−0,6²) = 1/0,8 = 1,25. El intervalo en el laboratorio es 1,25 × ${4*n} s = ${5*n} s.`
]);

export function problemasDeModelo(key, seed) {
  const generar = familias.get(key);
  if (!generar) return [];
  const n = 2 + (seed >>> 0) % 7;
  return generar.map(plantear => {
    const [pregunta,respuesta,unidad,solucion] = plantear(n);
    return {pregunta,respuesta,unidad,solucion,variante:'Aplicación en otro contexto'};
  });
}
