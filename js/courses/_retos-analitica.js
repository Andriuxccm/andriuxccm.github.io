const number = (title, prompt, answer, hint, explain, mistakes = []) => ({
  type:'numeric', title, prompt, answer, hint, explain, wrong:mistakes.map(([v,why])=>({v,why}))
});
const reasoning = (title,body,model) => ({type:'explain',title,body,notebook:{model,criteria:'Comprueba las condiciones y justifica tus pasos.'}});
const tasks = {
 'racionalizacion':[
  number('Recupera un coeficiente','Tras racionalizar $12/(2+\\sqrt{2})$, el resultado es $a+b\\sqrt{2}$. ¿Cuánto vale $a$?',12,'Multiplica por el conjugado arriba y abajo.','El denominador es $4-2=2$. Arriba queda $12(2-\\sqrt{2})$. Simplifica hasta $12-6\\sqrt{2}$.',[[24,'Ya has desarrollado el numerador. Aún debes dividir por 2.']]),
  reasoning('Comprueba el dominio','Racionaliza $1/(\\sqrt{x}-2)$ y decide para qué valores reales sirve tu resultado.','Exige $x\\ge0$ y $x\\ne4$. Multiplica por el conjugado. Obtienes $(\\sqrt{x}+2)/(x-4)$. El conjugado es positivo en todo ese dominio.'),
 ],
 'ecuaciones-radicales':[
  number('Un problema de área','El lado de un cuadrado de área $x+6$ mide exactamente $x$ metros. Si las áreas se expresan en metros cuadrados, ¿cuál es su lado?',3,'La longitud debe ser positiva. Expresa el área usando el lado.','Iguala $x^2=x+6$. Factoriza $(x-3)(x+2)=0$. Descarta $-2$ por ser una longitud negativa.'),
  reasoning('Detecta una ecuación imposible','Un compañero eleva al cuadrado ambos miembros de $\\sqrt{x+4}=-2$ y entrega $x=0$. Explica qué pasó.','En el dominio real la raíz principal es no negativa. Al cuadrar se pierde el signo de la derecha. Sustituye cero: el primer miembro es 2, que no es −2.'),
 ],
 'ecuaciones-bicuadradas':[
  number('Recupera el término independiente','La bicuadrada $x^4-13x^2+c=0$ tiene una raíz $x=2$. ¿Cuánto vale $c$?',36,'Sustituye 2 sin confundir su cuadrado con su cuarta potencia.','$16-52+c=0$, por lo que $c=36$. Al factorizar aparecen $x^2=4$ y $x^2=9$.'),
  reasoning('Decide cuándo faltan datos','Sabes que 2 es raíz de una bicuadrada mónica. ¿Puedes recuperar sus cuatro raíces? Da dos ecuaciones compatibles.','La simetría garantiza −2, pero el otro factor es desconocido. Tanto $(x^2-4)(x^2-1)=0$ como $(x^2-4)(x^2-9)=0$ cumplen el dato.'),
 ],
 'fracciones-algebraicas':[
  number('Una fracción en cada miembro','Resuelve $2/(x-1)=3/(x+1)$. Introduce el valor de x.',5,'Excluye 1 y −1 antes de multiplicar.','Queda $2x+2=3x-3$, así que $x=5$. En la original ambos miembros dan un medio.'),
  reasoning('Una identidad restringida','¿Qué soluciones tiene $(x^2-9)/(x-3)=x+3$? Razona tu respuesta.','El dominio excluye 3. Factoriza el numerador como $(x-3)(x+3)$. La igualdad se cumple para todos los reales excepto 3.'),
 ],
 'formas-de-la-recta':[
  number('Del vector al intercepto','Una recta pasa por $(4,-1)$ y tiene vector director $(2,3)$. ¿A qué altura corta el eje vertical?',-7,'En la forma paramétrica, impón x=0 y encuentra el parámetro.','$x=4+2t=0$ da $t=-2$. Sustituye en $y=-1+3t$ y obtienes −7.'),
  reasoning('Elige una forma que funcione','Halla la recta por (−2,1) y (−2,9) en forma general y paramétrica. ¿Admite forma explícita y=mx+b?','La dirección es vertical. En forma general $x+2=0$. Una parametrización es $(x,y)=(-2,1)+t(0,8)$. Para una misma x hay varias alturas, así que no existe pendiente finita.'),
 ],
 'distancia-paralelas':[
  number('Dos lindes en un plano','En un mapa en metros las lindes son $8x+6y=20$ y $4x+3y=-5$. ¿Qué distancia perpendicular las separa?',3,'Pon las ecuaciones con los mismos coeficientes de x e y.','Divide la primera por dos. La diferencia de constantes es 15. Divide por $\\sqrt{4^2+3^2}=5$ para obtener 3 metros.'),
  reasoning('¿Se puede medir solo con las pendientes?','Dos líneas distintas tienen pendiente 2. ¿Queda fijada su distancia? Da dos ejemplos.','Las parejas $y=2x$, $y=2x+1$ e $y=2x$, $y=2x+2$ tienen distancias $1/\\sqrt{5}$ y $2/\\sqrt{5}$. Hace falta la separación de sus términos constantes u otro dato equivalente.'),
 ],
 'recta-circunferencia':[
  number('Recupera una constante','La recta $3x+4y=k$, con k positivo, es tangente a la circunferencia de centro (1,0) y radio 2. ¿Cuánto vale k?',13,'Iguala la distancia del centro a la recta a 2.','La distancia es $|3-k|/5$. Al igualar a 2 salen k=13 o k=−7. El signo exigido selecciona 13.'),
  reasoning('Clasifica sin dibujar a escala','Compara la recta $y=x+4$ con $x^2+y^2=8$. Calcula el posible punto común.','Al sustituir, $x^2+(x+4)^2=8$ da $2(x+2)^2=0$. Hay una raíz doble: el punto (−2,2). La recta es tangente.'),
 ],
 'dos-circunferencias':[
  number('Radios desconocidos','Dos circunferencias son tangentes exteriormente, sus centros distan 11 y el radio mayor supera al menor en 3. ¿Cuánto mide el menor?',4,'La suma de radios vale 11. Representa el mayor como r+3.','$r+(r+3)=11$ da $r=4$. El mayor vale 7 y su suma comprueba la tangencia.'),
  reasoning('Un dato, dos posibilidades','Dos circunferencias de radios 5 y 2 son tangentes. ¿Cuánto distan los centros? Explica si la respuesta es única.','Si son tangentes exteriores la distancia es 7. Si la pequeña queda dentro de la grande es 3. Falta precisar qué tipo de tangencia hay.'),
 ],
 'tangentes-circunferencia':[
  number('Tangente en un punto desplazado','Centro (1,2), punto de contacto (4,6). En la forma $3x+4y=c$, ¿qué valor tiene c?',36,'Comprueba el vector radio y sustituye el punto de contacto.','El radio es (3,4), normal a la tangente. El punto satisface $3·4+4·6=36$.'),
  reasoning('Halla las dos ecuaciones','Desde (0,10) calcula ambas tangentes a $x^2+y^2=36$. Comprueba también la vertical.','La familia finita es $y=mx+10$. La distancia al origen es $10/\\sqrt{1+m^2}=6$. Resulta $m^2=16/9$, así que $y=10+4x/3$ e $y=10-4x/3$. La vertical x=0 pasa por el centro y es secante.'),
 ],
 'circunferencia-tres-puntos':[
  number('Reconstruye el radio desde tres puntos','Encuentra el radio al cuadrado de la circunferencia por (5,1), (2,4) y (−1,1).',9,'Dos de los puntos tienen la misma altura. Halla la mediatriz de su segmento.','La mediatriz de (5,1) y (−1,1) es x=2. Para que (2,k) equidiste de (5,1) y (2,4), impón $9+(k-1)^2=(k-4)^2$. Sale k=1. El radio es 3 y su cuadrado es 9.'),
  reasoning('Datos sin lados horizontales','Halla la ecuación por (1,2), (2,−1) y (−1,−2). Comprueba los tres puntos.','El primer y tercer punto son opuestos, pero esa observación sola no fija el centro. Los tres satisfacen $x^2+y^2=5$ y no son colineales. La unicidad garantiza que esa es la circunferencia buscada.'),
 ]
};
export function finalAnalitica(id) {
  const steps=tasks[id];
  return {id:'reto-final',title:'Problemas de aplicación',icon:'layers',summary:steps[0].title,steps,recap:[steps[1].notebook.model]};
}
