// Cada familia genera un enunciado independiente y un caso que obliga a revisar sus hipótesis.
const num = (leccion,pregunta,solucion,respuesta) => ({leccion,pregunta,solucion,respuesta,tol:0.00001,variante:'Datos variables'});
const abierto = (leccion,pregunta,solucion) => ({leccion,pregunta,solucion,variante:'Validez del modelo'});
const entero = n => n.toLocaleString('es-ES',{useGrouping:false});
export function extrasAnalisis(id,seed=1) {
  const k=2+(Math.abs(Math.trunc(seed))%8);
  switch(id) {
    case 'teoria-potencial': {
      const t=10+2*k;
      return [
        num('bordes',`Una placa circular está en equilibrio y sin fuentes. Su borde consta de cuatro arcos iguales. Tres están a ${t} °C y el cuarto a ${t+4*k} °C. ¿Cuántos grados Celsius marca un sensor en el centro?`,`Los arcos entran con peso 1/4 en la media del centro. La temperatura es [3·${t}+${t+4*k}]/4=${t+k} °C.`,t+k),
        abierto('fuentes','En un disco se fija todo el borde a 0 °C. Un técnico encuentra 5 °C en el centro y afirma que el termómetro está averiado. Solo se sabe que la temperatura es estacionaria. ¿Se puede asegurar que está averiado?','Falta comprobar que no haya fuentes internas y que sea aplicable el modelo armónico. Por ejemplo, en el disco unidad u=5(1−x²−y²) vale cero en el borde y cinco en el centro. Su laplaciano es −20 y corresponde a una fuente para la convención −Δu=f.')
      ];
    }
    case 'varias-variables-complejas': {
      const t=k+1;
      return [
        num('derivada',`La salida f(z,w)=z²w se observa en (z,w)=(${k},1). El dispositivo pasa al punto (${k}+t,1+${t}t). ¿Cuál es la tasa de cambio de la salida respecto de t en t=0?`,`Expande (${k}+t)²(1+${t}t). El coeficiente lineal es 2·${k}+${k}²·${t}=${2*k+k*k*t}; los términos en t² o potencias mayores no aportan a esa derivada.`,2*k+k*k*t),
        abierto('identidad','En el polidisco unidad, f y g son holomorfas y coinciden tanto en los puntos (z,0) como en los puntos (0,w). ¿Determinan esas dos familias el valor común en (1/2,1/2)?','No. Escoge f=zw y g=0. Coinciden en los dos ejes pero valen respectivamente 1/4 y 0 en el punto indicado. Hay dos cortes completos, pero no un producto de dos pequeños discos enteros.')
      ];
    }
    case 'funciones-especiales':
      return [
        num('legendre',`Un perfil tiene la forma f=a+bP₂, con P₂=(3x²−1)/2. Las lecturas son f(0)=${k} y f(1)=${4*k}. ¿Cuánto vale b?`,`Como P₂(0)=−1/2 y P₂(1)=1, las lecturas difieren en 3b/2. La diferencia es ${3*k}; por tanto b=${2*k}.`,2*k),
        abierto('bessel','En una membrana circular de borde fijo y rapidez de onda conocida se mide una sola resonancia radial. Sin identificar su orden, ¿queda determinado el radio de la membrana?','No. El valor observado determina k=2πf/c. Para cada cero positivo j de J₀, el radio R=j/k cumpliría la misma condición de borde kR=j. Hay que identificar el modo u obtener un dato adicional.')
      ];
    case 'ecuaciones-diferencias-funcionales': {
      const base=2*k;
      return [
        num('segundo-orden',`Una secuencia cumple xₙ₊₂=3xₙ₊₁−2xₙ. Se conocen x₁=${base+2} y x₃=${base+8}. ¿Cuál era x₀?`,`La solución general es A+B·2ⁿ. La diferencia entre los datos es 6, igual a B·(8−2), así que B=1. Luego A=${base}. El valor inicial es ${base+1}.`,base+1),
        abierto('funcionales','Una aplicación conoce f(1)=1 y verifica f(x+y)=f(x)+f(y) para todos los reales. ¿Es suficiente comprobar que f coincide con x en una lista arbitrariamente larga de racionales para justificar el paso a todos los reales por límites?','No. En los racionales la aditividad y f(1)=1 ya fijan f(q)=q. Para intercambiar el límite con f hay que justificar una hipótesis de regularidad, como continuidad en cero. Aumentar la lista de racionales no demuestra esa hipótesis.')
      ];
    }
    case 'armonico-abstracto':
      return [
        num('coeficientes',`En una rueda de cuatro luces, el promedio de los valores es ${3*k} y el coeficiente del patrón alternante (1,−1,1,−1) calculado por promedio es ${k}. ¿Qué suma de intensidades tienen las posiciones pares 0 y 2?`,`Sea P la suma en posiciones pares e I la de impares. Entonces P+I=4·${3*k} y P−I=4·${k}. Al sumar ambas igualdades se obtiene P=${8*k}.`,8*k),
        abierto('caracteres','Un filtro de una rueda de ocho posiciones asigna a un paso la fase −1. A partir del valor del carácter en una posición desconocida, ¿puede identificarla entre las ocho?','No. El carácter solo detecta la paridad. Da +1 en las cuatro posiciones pares y −1 en las cuatro impares. Su periodicidad es menor que la de la rueda.')
      ];
    case 'transformadas-integrales':
      return [
        num('fourier',`Un pulso es constante y no negativo durante ${k} segundos y nulo fuera de ese tramo. La transformada con la convención del curso vale ${3*k*k} en frecuencia angular cero. ¿Cuál es la altura del pulso?`,`La transformada en cero es el área: altura × ${k}=${3*k*k}. La altura vale ${3*k}.`,3*k),
        abierto('inversa','Se sabe que una señal causal y continua tiene transformada de Laplace F(1)=1. Un compañero reconstruye la señal constante 1. ¿Es la única posibilidad?','No. Esa constante tiene transformada 1/s. La señal 2exp(−t) tiene transformada 2/(s+1), que también vale 1 en s=1. Un solo valor de la transformada no determina la señal.')
      ];
    case 'ecuaciones-integrales':
      return [
        num('fredholm',`Para todo x de [0,1] se cumple y(x)=${3*k}x−∫₀¹ y(t)dt. ¿Cuánto vale y(1)?`,`Si A es la integral, integrar la ecuación da A=${3*k}/2−A, así que A=${entero(3*k)}/4. En x=1 sale ${3*k}−${3*k}/4=${9*k}/4.`,9*k/4),
        abierto('reconocer','Dos sensores iguales publican la misma integral de una tasa continua durante un minuto, pero no dan ninguna lectura intermedia. ¿Está determinada la tasa instantánea en la mitad del minuto?','No. Normaliza el minuto al intervalo [0,1]. Las tasas 1 y 1+cos(2πt) tienen ambas integral 1. En t=1/2 toman valores distintos, 1 y 0. Un valor final acumulado difiere de conocer la función acumulada completa.')
      ];
    default: return [];
  }
}
