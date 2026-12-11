function parejas(texto) {
  return texto.trim().split('\n').map(linea => {
    const [pregunta, solucion] = linea.split(' | ');
    return { pregunta, solucion };
  });
}

export const geometria20 = {
  'formas-de-la-recta': {
    'Problemas con enunciado': parejas(String.raw`
Una rampa empieza a 30 cm de altura y sube 5 cm por cada metro horizontal. Escribe la altura $h$ en centímetros al recorrer $x$ metros horizontales. | La ordenada inicial es 30 y la pendiente es 5 cm/m. La recta que modela la rampa es $h=30+5x$ para los valores de $x$ que cubre la rampa.
En un plano en metros, una valla recta pasa por $(2,1)$ y $(6,3)$. Si se prolonga hasta $x=8$, ¿cuál será allí su coordenada $y$? | La pendiente es $(3-1)/(6-2)=1/2$. La forma punto-pendiente es $y-1=(x-2)/2$, que al sustituir $x=8$ da $y=4$ m.
Un ascensor recorre en sección vertical el segmento que une $(4,1)$ y $(4,17)$, en metros. Describe su recorrido con una ecuación y una restricción. | La coordenada horizontal vale siempre 4 y la vertical varía entre las de las dos paradas. El recorrido es $x=4$, con $1\le y\le17$.
Un barco parte de $(1,-2)$ km y avanza con velocidad constante $(3,4)$ km/h. Un puerto está en $(10,10)$ km. ¿Cuándo pasa por él? | La trayectoria es $(x,y)=(1,-2)+t(3,4)$, con $t$ en horas. De $1+3t=10$ resulta $t=3$ y entonces $-2+4t=10$. Pasa a las 3 h de partir.
Una tubería recta sigue $2x+3y=18$ en el primer cuadrante de un plano en metros. ¿Dónde atraviesa los ejes y cuánto mide el tramo entre ambos? | Si $y=0$, entonces $x=9$. Si $x=0$, entonces $y=6$. Los cruces son $(9,0)$ y $(0,6)$, separados por $\sqrt{9^2+6^2}=3\sqrt{13}$ m.
Un ciclista sigue la vía $y=2x+1$. Por el punto $(3,0)$ se construye un cruce perpendicular. ¿Dónde se encontrarán las dos vías? | El cruce tiene pendiente $-1/2$ y ecuación $y=-(x-3)/2$. Al igualar las dos expresiones de $y$ se obtiene $5x=1$ y, en consecuencia, el cruce está en $(1/5,7/5)$.
En un plano en metros, la frontera de una parcela pasa por $(1,4)$ y tiene dirección $(2,-3)$. ¿En qué lado de la frontera queda un olivo en $(4,1)$ respecto al almacén en $(0,0)$? | Un normal es $(3,2)$, así que la frontera cumple $3x+2y-11=0$. En el olivo el miembro izquierdo vale 3 y en el almacén vale $-11$. Quedan en lados opuestos.
Una cortadora se mueve de $A=(2,6)$ a $B=(8,2)$, en centímetros. ¿Qué coordenadas debes programar para detenerla cuando haya completado tres cuartas partes del segmento? | Un punto del segmento es $A+t(B-A)=(2+6t,6-4t)$, con $0\le t\le1$. Para $t=3/4$ se obtiene $(13/2,3)$ cm.
Un terreno triangular está limitado por los ejes positivos y una linde recta que pasa por $(3,4)$ y corta el eje horizontal en $(9,0)$, en metros. ¿Qué área encierra? | La pendiente de la linde es $-4/6=-2/3$, de modo que $y=-(2/3)(x-9)$. Corta el eje vertical en $(0,6)$. El triángulo tiene área $9\cdot6/2=27$ m².
Dos vehículos parten simultáneamente de $(0,0)$ y $(4,0)$, en kilómetros, con velocidades constantes $(2,1)$ y $(-1,1)$ km/h. ¿Coinciden en el cruce de sus trayectorias? | Sus posiciones a la hora $t$ son $(2t,t)$ y $(4-t,t)$. Igualar las abscisas da $3t=4$ y las ordenadas también coinciden a esa hora. Se encuentran en $(8/3,4/3)$ km tras 1 h 20 min.
`),
    'Ejercicios formales': parejas(String.raw`
Escribe la forma explícita de $3x+y-7=0$ e identifica pendiente y ordenada en el origen. | Al despejar queda $y=-3x+7$. Su pendiente es $-3$ y su ordenada en el origen es 7.
Obtén la forma punto-pendiente y la general de la recta por $(-2,3)$ de pendiente 4. | La primera es $y-3=4(x+2)$. Al desarrollar y reagrupar se obtiene $4x-y+11=0$.
Pasa $(x,y)=(2,-1)+t(4,3)$, $t\in\mathbb R$, a ecuaciones paramétricas y continua. | Por componentes se obtiene $x=2+4t$, $y=-1+3t$. Despejando el mismo parámetro queda $(x-2)/4=(y+1)/3$.
Da una ecuación general de la recta por $(-3,4)$ y $(2,4)$, y un vector normal. | Los puntos comparten ordenada. La ecuación es $y-4=0$ y un normal es $(0,1)$.
Halla la forma segmentaria de $4x-3y=12$ y los dos cortes con los ejes. | Dividir por 12 da $x/3+y/(-4)=1$. Los cortes son $(3,0)$ y $(0,-4)$.
Escribe en forma vectorial la recta $5x+2y=1$ usando un punto de coordenadas enteras. | El punto $(1,-2)$ satisface la ecuación. El vector $(2,-5)$ es perpendicular al normal $(5,2)$. Así, $(x,y)=(1,-2)+t(2,-5)$, con $t\in\mathbb R$.
Encuentra $k$ para que $(k,2)$ esté en la recta $(x,y)=(-1,5)+t(3,-2)$. | De $2=5-2t$ sale $t=3/2$. Por tanto $k=-1+3(3/2)=7/2$.
Obtén la mediatriz de $A=(-2,1)$ y $B=(4,5)$ en forma general. | El punto medio es $(1,3)$ y $B-A=(6,4)$ es normal a la mediatriz. De $6(x-1)+4(y-3)=0$ resulta $3x+2y-9=0$.
Clasifica según $a$ las rectas $ax+y=2$ y $2x+ay=4$ como secantes, paralelas distintas o coincidentes. | El determinante es $a^2-2$, así que son secantes salvo para $a=\pm\sqrt2$. En esos dos casos el segundo normal es $a$ veces el primero y $4\ne2a$. Son paralelas distintas. Ningún valor da coincidencia.
Halla todas las rectas que pasan por $(2,3)$ y cortan los ejes positivos formando con ellos un triángulo de área 12. | Sean $u,v$ los cortes positivos. La forma segmentaria impone $2/u+3/v=1$ y el área exige $uv=24$. Sustituir $v=24/u$ da $(u-4)^2=0$. La única recta es $x/4+y/6=1$.
`),
  },
  'tangentes-circunferencia': {
    'Problemas con enunciado': parejas(String.raw`
Una rueda de radio 3 cm se apoya en una mesa. En un dibujo, su centro está en $(0,3)$ y el contacto en $(0,0)$. ¿Qué recta representa la mesa? | El radio que une el centro con el contacto es vertical. La tangente en el contacto es horizontal y pasa por el origen, luego la mesa sigue $y=0$.
En un plano en metros, una rotonda tiene centro $(2,1)$ y radio 4. Una acera recta toca su punto más oriental. ¿Qué ecuación tiene? | El punto oriental es $(6,1)$. El radio hasta él es horizontal, así que la acera es la vertical $x=6$.
Un disco gira alrededor de $(0,0)$. Una gota sale tangencialmente del borde en $(3,4)$. ¿Cuál es la recta de salida? | El radio $(3,4)$ sirve de normal a la tangente. De $3(x-3)+4(y-4)=0$ se obtiene $3x+4y=25$. El sentido de giro fijaría cuál de los dos sentidos de la recta sigue la gota.
Un cable recto se tensa desde un poste situado a 13 m del centro de un depósito circular de radio 5 m hasta tocar su borde tangencialmente. ¿Cuánto cable hay entre el poste y el contacto? | El radio al contacto es perpendicular al cable. En el triángulo rectángulo, la hipotenusa mide 13 m y un cateto mide 5 m. El cable mide $\sqrt{13^2-5^2}=12$ m.
Un láser sigue $3x+4y=26$ en un tablero en centímetros. ¿Cuánto hay que trasladarlo perpendicularmente hacia el origen para que roce un círculo de centro $(0,0)$ y radio 5 cm? | La distancia inicial del centro a la recta es $26/5$ cm. Para alcanzar la tangencia debe bajar a 5 cm. La traslación mínima mide $1/5$ cm y deja la recta $3x+4y=25$.
La trayectoria de una fresa debe ser paralela a $y=x$ y tocar una pieza circular de centro $(2,-1)$ y radio 3 cm. ¿Qué dos trayectorias admite el plano en centímetros? | Escribe $y=x+b$. La distancia del centro a cada recta es $\lvert2-(-1)+b\rvert/\sqrt2$. Al igualarla a 3 queda $b=-3\pm3\sqrt2$. Cada signo da una trayectoria.
Una orilla recta sigue $y=0$ y una boya está en $(4,6)$, en metros. Una barrera circular de radio 5 m ha de pasar por la boya y tocar la orilla desde $y>0$. ¿Dónde puede quedar el centro? | La tangencia obliga al centro a ser $(h,5)$. Pasar por la boya exige $(h-4)^2+(5-6)^2=25$. Así, los centros son $(4\pm2\sqrt6,5)$ m.
Desde el mirador $(10,0)$ km se trazan las dos visuales tangentes al borde de una reserva circular $x^2+y^2=25$. ¿En qué puntos tocan el borde? | Para un contacto $(u,v)$, la tangente tiene ecuación $ux+vy=25$. Pasar por el mirador obliga a $10u=25$. Del círculo resulta $v^2=75/4$. Los puntos son $(5/2,\pm5\sqrt3/2)$ km.
Una correa abierta se apoya en el mismo lado de dos poleas de radios 7 y 3 cm, cuyos centros están separados 10 cm. ¿Cuánto mide el tramo recto entre contactos? | Los radios en los contactos son perpendiculares al tramo y apuntan al mismo lado. La diferencia de radios es 4 cm. El segmento entre centros tiene componentes perpendiculares de 4 cm y de la longitud buscada. Esta vale $\sqrt{10^2-4^2}=2\sqrt{21}$ cm.
Una vía sigue $y=2$ y toca en $(5,2)$ el borde de una plaza circular que también pasa por $(1,0)$, en metros. ¿Dónde está el centro y cuánto mide el radio? | El radio del contacto es vertical, luego el centro es $(5,k)$. Igualar sus distancias al cuadrado a los dos puntos da $(k-2)^2=16+k^2$. Así $k=-3$, el centro es $(5,-3)$ m y el radio mide 5 m.
`),
    'Ejercicios formales': parejas(String.raw`
Halla la tangente a $x^2+y^2=16$ en $(0,-4)$. | El radio termina verticalmente en $(0,-4)$, por lo que la tangente es la horizontal $y=-4$.
Decide si $x=5$ es tangente a $(x-2)^2+(y+1)^2=9$ y da el contacto si existe. | La distancia del centro $(2,-1)$ a la recta es 3 y coincide con el radio. El pie de la perpendicular es $(5,-1)$.
Escribe la tangente a $(x-1)^2+(y+2)^2=25$ en $(4,2)$. | El radio es $(3,4)$ y tiene longitud 5. La tangente cumple $3(x-4)+4(y-2)=0$, equivalente a $3x+4y=20$.
Determina las dos tangentes a $x^2+y^2=10$ paralelas a $3x+y=0$. | Tienen forma $3x+y=c$ y distan $\lvert c\rvert/\sqrt{10}$ del origen. Al igualar a $\sqrt{10}$ se obtiene $3x+y=\pm10$.
Encuentra el contacto de $4x-3y=25$ con $x^2+y^2=25$. | El contacto es el pie de la perpendicular trazada desde el origen. Está sobre la dirección $(4,-3)$, y ese mismo vector tiene norma 5 y verifica la recta. Por tanto es $(4,-3)$.
Determina las tangentes a $x^2+y^2=4$ que pasan por $(2,3)$. | La vertical $x=2$ toca en $(2,0)$. Para una recta $y-3=m(x-2)$ la condición es $(3-2m)^2=4(1+m^2)$, de donde $m=5/12$. La segunda tangente es $5x-12y+26=0$.
Calcula $r>0$ si $x+2y=7$ es tangente a la circunferencia de centro $(-1,1)$ y radio $r$. Obtén el punto de contacto. | La distancia es $r=\lvert-1+2-7\rvert/\sqrt5=6/\sqrt5$. Desde el centro se avanza $6/5$ veces el normal $(1,2)$ hasta llegar a la recta. El contacto es $(1/5,17/5)$.
Clasifica el número de tangentes reales desde $(a,0)$ a $x^2+y^2=9$. | La distancia al centro es $\lvert a\rvert$. Hay dos si $\lvert a\rvert>3$, una si $\lvert a\rvert=3$ y ninguna si $\lvert a\rvert<3$, según el punto sea exterior, del borde o interior.
Encuentra todas las circunferencias tangentes a ambos ejes, con centro en el primer cuadrante, que pasan por $(2,1)$. | Los centros son $(r,r)$, con $r>0$. Imponer $(2-r)^2+(1-r)^2=r^2$ da $r^2-6r+5=0$, luego $r=1$ o $r=5$. Las ecuaciones son $(x-1)^2+(y-1)^2=1$ y $(x-5)^2+(y-5)^2=25$.
Justifica que los puntos de contacto de las dos tangentes desde $P=(a,b)$ a $x^2+y^2=r^2$ están en $ax+by=r^2$ si $a^2+b^2>r^2>0$. | Para cada contacto $T=(u,v)$, los vectores $T$ y $P-T$ son perpendiculares. Su producto escalar da $au+bv=u^2+v^2=r^2$. Como los contactos son distintos, la recta obtenida es la que los une.
`),
  },
  'distancia-paralelas': {
    'Problemas con enunciado': parejas(String.raw`
Dos raíles de una maqueta siguen $x=3$ y $x=8$ en un tablero graduado en centímetros. ¿Cuál es la longitud del separador más corto que cabe entre ellos? | Los raíles son verticales y un separador mínimo es horizontal. Su longitud es $8-3=5$ cm.
Un canal recto tiene sus orillas en $y=-2$ e $y=7$, en metros. Se quiere tender una pasarela perpendicular. ¿Cuánto debe medir? | La perpendicular es vertical, así que recorre la diferencia de ordenadas $7-(-2)=9$ m.
Un corredor en un plano en metros está entre $3x+4y=10$ y $3x+4y=25$. ¿Cuál es su anchura? | El normal $(3,4)$ tiene longitud 5. La separación perpendicular es $(25-10)/5=3$ m.
Dos líneas de pintura siguen $y=x$ e $y=x+4$ en un suelo cuadriculado en metros. Un operario mide 4 m en dirección vertical. ¿Cuál es la separación perpendicular? | La diferencia vertical de 4 m se proyecta en la dirección normal unitaria $(-1,1)/\sqrt2$. Su componente en esa dirección mide $4/\sqrt2=2\sqrt2$ m.
Dos líneas de nivel rectas en un mapa están dadas por $4x-2y=8$ y $2x-y=9$, en centímetros. Si 1 cm representa 100 m, ¿qué distancia horizontal real las separa como mínimo? | Divide la primera ecuación por 2 para obtener $2x-y=4$. La distancia en el mapa es $(9-4)/\sqrt5=\sqrt5$ cm. En el terreno corresponde a $100\sqrt5$ m.
Dos rodillos forman un paso limitado por $5x+12y=9$ y $5x+12y=61$, en centímetros. ¿Cabe un disco de diámetro 4,2 cm sin deformarse? | El paso mide $(61-9)/13=4$ cm de anchura. El diámetro excede esa anchura en 0,2 cm y el disco no cabe.
Una valla está en $3x-4y=6$, en metros. Otra ha de quedar paralela a 8 m, hacia donde aumenta $3x-4y$. ¿Qué ecuación debe usar el topógrafo? | Las paralelas son $3x-4y=c$. Para avanzar 8 m en la dirección del normal unitario, el valor de $c$ crece $8\sqrt{3^2+(-4)^2}=40$. La segunda valla es $3x-4y=46$.
Un desagüe debe quedar centrado entre dos bordillos rectos $2x+y=-4$ y $2x+y=11$, en metros. ¿Dónde irá y a qué distancia estará de cada uno? | En el interior de la franja, el desagüe sigue el valor medio $2x+y=7/2$. La distancia a cualquiera es $(15/2)/\sqrt5=3\sqrt5/2$ m.
Una pieza tiene bordes $x+2y=3$ y $x+2y=13$, en centímetros. Una fresa circular de radio 1 cm ha de quedar entre los bordes. ¿Cuál es la franja permitida para su centro si se admite el contacto? | Cada borde requiere una holgura del centro de al menos 1 cm. El valor de $x+2y$ cambia $\sqrt5$ por centímetro perpendicular. La franja es $3+\sqrt5\le x+2y\le13-\sqrt5$.
Las paredes de un túnel recto están en $3x+4y=5$ y $3x+4y=35$, en metros. Una tubería cruza desde una pared hasta la otra siguiendo la dirección $(1,0)$. ¿Qué longitud de tubería queda dentro y en cuánto supera la anchura del túnel? | El valor de $3x+4y$ aumenta 3 por metro horizontal. Para aumentar 30 necesita 10 m de tubería. La anchura perpendicular es $30/5=6$ m, así que la tubería la supera en 4 m.
`),
    'Ejercicios formales': parejas(String.raw`
Calcula la distancia entre $x=-4$ y $x=1$. | Sobre cualquier perpendicular horizontal la diferencia de abscisas es $\lvert1-(-4)\rvert=5$.
Halla la distancia entre $y=3$ e $y=-5$ y exhibe un par de puntos que la alcance. | Los puntos $(0,3)$ y $(0,-5)$ están sobre las rectas y los une una perpendicular de longitud 8. Esa es la distancia.
Calcula la separación entre $3x+4y-2=0$ y $3x+4y+8=0$. | Tienen el mismo normal $(3,4)$. La distancia es $\lvert8-(-2)\rvert/5=2$.
Halla la distancia entre $2x-y=3$ y $-6x+3y=12$. | Divide la segunda por $-3$. Queda $2x-y=-4$, así que la distancia es $\lvert3-(-4)\rvert/\sqrt5=7/\sqrt5$.
Decide la distancia entre $9x-6y=12$ y $3x-2y=4$. | La primera se reduce a la segunda al dividir por 3. Representan la misma recta, luego la distancia es 0.
Encuentra $k$ si la distancia de $8x+15y=k$ a $8x+15y=7$ vale 2. | Como el normal mide 17, se cumple $\lvert k-7\rvert/17=2$. Por tanto $k=41$ o $k=-27$.
Calcula la distancia entre las rectas $(x,y)=(1,2)+t(4,-3)$ y $(x,y)=(-1,4)+s(8,-6)$. | Los directores son proporcionales. Un normal común es $(3,4)$, que da las ecuaciones $3x+4y=11$ y $3x+4y=13$. Distan $2/5$.
Halla el vector de traslación de menor norma que lleva $3x-4y=2$ a $3x-4y=17$. | La traslación $(u,v)$ debe cumplir $3u-4v=15$. La de menor norma es paralela a $(3,-4)$, luego vale $(15/25)(3,-4)=(9/5,-12/5)$. Su longitud es 3.
Dadas $y=mx+1$ e $y=mx+5$, ¿para qué pendientes reales hay exactamente 2 unidades de separación? | En forma general tienen normal $(m,-1)$ y constantes que difieren en 4. De $4/\sqrt{m^2+1}=2$ resulta $m=\pm\sqrt3$.
Demuestra la fórmula de la distancia de $ax+by=c_1$ a $ax+by=c_2$ para $(a,b)\ne(0,0)$. | Desde cualquier punto de la primera, avanza $t(a,b)$ siguiendo la perpendicular. Al llegar a la segunda se cumple $c_1+t(a^2+b^2)=c_2$. La longitud de ese desplazamiento es $\lvert t\rvert\sqrt{a^2+b^2}=\lvert c_2-c_1\rvert/\sqrt{a^2+b^2}$. Todo otro desplazamiento añade una componente paralela y tiene al menos esa longitud.
`),
  },
  'recta-circunferencia': {
    'Problemas con enunciado': parejas(String.raw`
Un jardín redondo tiene radio 6 m. Un sendero recto pasa por el centro. ¿Qué longitud del sendero queda dentro del jardín? | Sus extremos en el borde son opuestos y el tramo es un diámetro. Mide $2\cdot6=12$ m.
Un poste está en el centro de un estanque de radio 5 m. Una cuerda recta pasa a 3 m del poste de un borde al otro. ¿Cuánto mide la cuerda? | La perpendicular desde el poste parte la cuerda por la mitad. Cada mitad mide $\sqrt{5^2-3^2}=4$ m. La cuerda completa mide 8 m.
Una pista circular de radio 4 km tiene centro en el origen. Una carretera sigue $y=5$ en el mismo plano. ¿Cuántas veces cruza la pista y a qué distancia mínima queda del borde? | La carretera pasa a 5 km del centro, más que el radio. No hay cruces y la distancia mínima al borde es $5-4=1$ km.
Un túnel recto sigue $y=1$ bajo un parque cuya frontera es $(x-2)^2+(y-1)^2=36$, en metros. ¿Dónde pasa bajo la frontera? | Al poner $y=1$ queda $(x-2)^2=36$. Los dos puntos de paso son $(-4,1)$ y $(8,1)$ m.
Un barco navega hacia el este desde $(-8,3)$ km a 2 km/h. Un faro en el origen es visible a una distancia de hasta 5 km. ¿Entre qué instantes, contados desde la salida, podrá verlo? | A la altura $y=3$ el borde del alcance cumple $x^2=25-9=16$. El barco entra en $x=-4$ y sale en $x=4$. Como $x=-8+2t$, puede verlo desde $t=2$ h hasta $t=6$ h, incluidos los extremos.
Un rodillo circular de radio 5 cm tiene centro en $(1,2)$, en centímetros. Una regla se alinea sobre $3x+4y=36$. ¿Corta su contorno o solo lo toca? | En el centro vale $3x+4y=11$ y la distancia a la regla es $(36-11)/5=5$ cm. Hay un único contacto. Avanzando un radio en la dirección $(3,4)/5$ se llega a $(4,6)$.
Una carcasa circular de radio 10 cm recibe un corte recto a 6 cm del centro. Se desplaza el corte 2 cm más lejos del centro, en dirección perpendicular. ¿Cuánto disminuye el tramo cortado? | Antes medía $2\sqrt{100-36}=16$ cm. Después mide $2\sqrt{100-64}=12$ cm. El corte se acorta 4 cm.
Una antena cubre un disco de radio 13 km. Una carretera recta tiene 10 km de recorrido dentro de la cobertura y se prolonga fuera a ambos lados. ¿A qué distancia mínima de la antena pasa? | Desde el centro hasta el punto medio del tramo cubierto hay una perpendicular de longitud $d$. La semicuerda mide 5 km, luego $d=\sqrt{13^2-5^2}=12$ km.
En una mesa cuadriculada en centímetros, una bola rueda sobre el segmento de $(4,3)$ a $(8,3)$. Una marca circular cumple $x^2+y^2=25$. ¿Cuántas veces toca la bola la marca si se modela como un punto y se cuenta el inicio? | La recta completa $y=3$ corta la marca en $x=\pm4$. El segmento solo contiene $4\le x\le8$, por lo que hay un contacto en el punto inicial $(4,3)$.
Un dron parte de $(1,2)$ km con velocidad constante $(3,4)$ km/h y vuela dentro de una zona circular de centro $(1,0)$ km y radio 5 km. ¿Cuándo abandona la zona? | La posición es $(1+3t,2+4t)$. En la frontera cumple $(3t)^2+(2+4t)^2=25$, o $25t^2+16t-21=0$. Sus raíces son $(-8\pm\sqrt{589})/25$. La salida ocurre en la positiva, $(\sqrt{589}-8)/25$ h después del inicio.
`),
    'Ejercicios formales': parejas(String.raw`
Halla los cortes de $y=0$ con $x^2+y^2=49$. | Al sustituir $y=0$ resulta $x=\pm7$. Los cortes son $(-7,0)$ y $(7,0)$.
Clasifica la recta $x=-2$ respecto de $(x-1)^2+(y+1)^2=9$. | El centro $(1,-1)$ está a 3 unidades de la recta, justo el radio. Es tangente y el contacto es $(-2,-1)$.
Resuelve el sistema $y=x$ y $x^2+y^2=18$. | Al sustituir resulta $2x^2=18$. Los puntos solución son $(3,3)$ y $(-3,-3)$.
Calcula los cortes de $y=x+1$ con $x^2+y^2=5$. | Sustituir da $2x^2+2x-4=0$, o $(x+2)(x-1)=0$. Los puntos son $(-2,-1)$ y $(1,2)$.
Determina la longitud de la cuerda que $3x+4y=15$ recorta en $x^2+y^2=25$. | La distancia del centro a la recta es $15/5=3$. Por Pitágoras, la semicuerda mide $\sqrt{25-9}=4$ y la cuerda mide 8.
Clasifica $y=k$ respecto de $x^2+(y-2)^2=16$ para todo $k\in\mathbb R$. | Compara $\lvert k-2\rvert$ con 4. Es secante para $-2<k<6$, tangente para $k=-2$ o $k=6$ y exterior para $k<-2$ o $k>6$.
Obtén los extremos de la cuerda de $x^2+y^2=25$ sobre $3x+4y=15$ sin resolver una cuadrática. | El pie de la perpendicular es $(9/5,12/5)$ y la semicuerda mide 4. Desplazarse en ambos sentidos por el unitario $(4,-3)/5$ da $(5,0)$ y $(-7/5,24/5)$.
Halla $k$ para que $x-y=k$ corte $x^2+y^2=25$ en una cuerda de longitud 6. | La semicuerda mide 3, así que la distancia al centro es $\sqrt{25-9}=4$. De $\lvert k\rvert/\sqrt2=4$ se obtiene $k=\pm4\sqrt2$.
¿Qué parte de la semirrecta $(x,y)=(-6,8)+t(3,-4)$, $t\ge0$, pertenece al disco $x^2+y^2\le25$? | La posición equivale a $(t-2)(3,-4)$. Su norma es $5\lvert t-2\rvert$. Se exige $\lvert t-2\rvert\le1$, de modo que $1\le t\le3$. Los extremos son $(-3,4)$ y $(3,-4)$.
Clasifica según $m$ el número de puntos comunes de $y=mx+2$ y $x^2+y^2=1$. | Sustituir da $(1+m^2)x^2+4mx+3=0$. El discriminante es $4(m^2-3)$. Hay dos puntos si $\lvert m\rvert>\sqrt3$, uno si $\lvert m\rvert=\sqrt3$ y ninguno si $\lvert m\rvert<\sqrt3$.
`),
  },
  'dos-circunferencias': {
    'Problemas con enunciado': parejas(String.raw`
Dos monedas de radios 2 cm y 3 cm se apoyan planas sobre una mesa. Sus centros están a 6 cm. ¿Qué distancia queda entre sus bordes? | Sobre el segmento que une los centros, los radios ocupan $2+3=5$ cm. La separación mínima entre los bordes es $6-5=1$ cm.
Dos ruedas en un mismo plano, de radios 12 y 8 cm, se tocan exteriormente. ¿Qué distancia debe haber entre sus ejes? | El punto de contacto está sobre el segmento que une los centros. Las distancias desde él a los ejes son los radios, luego los ejes deben quedar a $12+8=20$ cm.
Un plato de radio 10 cm tiene un dibujo circular de radio 4 cm cuyo centro está a 3 cm del centro del plato. ¿Toca el dibujo el borde y cuál es su margen mínimo? | El extremo más alejado del dibujo está a $3+4=7$ cm del centro del plato. El borde exterior queda a 10 cm, por lo que queda un margen mínimo de 3 cm.
Dos aspersores riegan discos de radios 5 y 4 m. Sus centros están separados 7 m. ¿Cuántas marcas se necesitan para señalar todos los puntos donde se cruzan los dos bordes? | La distancia 7 está entre la diferencia de radios $5-4=1$ y la suma $5+4=9$. Los bordes son secantes y se necesitan dos marcas.
Dos pistas circulares comparten centro en una plaza, con radios de 15 y 20 m. ¿Puede un corredor pasar por un punto común de las dos líneas? ¿Cuál es la menor distancia entre ellas? | Cada punto de una línea dista 15 m del centro y cada punto de la otra dista 20 m. No comparten puntos. Sobre cualquier radio, la separación mínima es $20-15=5$ m.
Dos sensores situados en $(0,0)$ y $(8,0)$ km registran un emisor a 5 km de cada uno. ¿Qué posiciones son compatibles con ambas medidas? | La igualdad de distancias sitúa el emisor en la mediatriz $x=4$. De $4^2+y^2=25$ salen $(4,3)$ y $(4,-3)$ km.
Una junta circular de radio 3 cm cabe dentro de un aro de radio 8 cm y es tangente interiormente a él. El aro tiene centro $(0,0)$ y el centro de la junta está sobre el semieje horizontal positivo. ¿Dónde se produce el contacto? | Los centros están a $8-3=5$ cm, por lo que el de la junta es $(5,0)$. Desde él se avanza su radio hacia la derecha. El contacto es $(8,0)$ cm.
Dos depósitos de planta circular tienen en el plano radios de 5 m y centros separados 6 m. Sus contornos se cortan. ¿Cuánto mide el segmento recto entre los cruces? | Al ser iguales los radios, la cuerda común corta por la mitad el segmento entre centros y es perpendicular a él. Dista 3 m de cada centro, de modo que la semicuerda mide $\sqrt{25-9}=4$ m. Entre cruces hay 8 m.
Un punto de muestreo está en ambas líneas de costa circulares de un modelo. Los centros están en $(0,0)$ y $(5,0)$ km, y los radios respectivos son 5 km y $\sqrt{20}$ km. Si el punto está al norte del eje horizontal, ¿cuáles son sus coordenadas? | Restar $(x-5)^2+y^2=20$ de $x^2+y^2=25$ da $10x-25=5$, así que $x=3$. En el primer contorno resulta $y=\pm4$. El dato del norte selecciona $(3,4)$ km.
Dos ondas circulares se expanden con radios $2t$ y $t$ metros, a partir de centros fijos separados 9 m. Para $t>0$ en segundos, ¿durante qué intervalo se cruzan en dos puntos? | Dos cruces requieren que la diferencia de radios sea menor que 9 y la suma, mayor. Esto da $t<9$ y $3t>9$. Se cruzan en dos puntos para $3<t<9$ s. A los 3 s son tangentes exteriores y a los 9 s, interiores.
`),
    'Ejercicios formales': parejas(String.raw`
Clasifica $x^2+y^2=4$ y $(x-6)^2+y^2=9$ según su posición relativa. | Sus centros distan 6 y la suma de radios vale $2+3=5$. Son exteriores sin puntos comunes.
¿Cuántos puntos comparten $x^2+y^2=16$ y $2x^2+2y^2=32$? | Dividir la segunda por 2 reproduce la primera. Son coincidentes y comparten todos sus puntos, infinitos.
Calcula el punto de contacto de $x^2+y^2=9$ y $(x-5)^2+y^2=4$. | La distancia entre centros es $5=3+2$. El contacto exterior está a 3 unidades del origen en dirección al segundo centro. Es $(3,0)$.
Clasifica $x^2+y^2=36$ y $(x-2)^2+y^2=9$. | Los radios son 6 y 3, y la distancia entre centros es 2. Como $2+3<6$, la segunda queda dentro de la primera sin contacto.
Halla el eje radical de $x^2+y^2=13$ y $(x-4)^2+y^2=5$. | Iguala las potencias $x^2+y^2-13=(x-4)^2+y^2-5$. Al cancelar los términos cuadráticos queda $8x=24$, o $x=3$.
Resuelve $x^2+y^2=25$ y $x^2+(y-6)^2=25$. | Restar las ecuaciones da $12y=36$, luego $y=3$. En la primera se obtiene $x=\pm4$. Los puntos son $(-4,3)$ y $(4,3)$.
Determina los puntos comunes de $x^2+y^2=5$ y $(x-2)^2+(y-2)^2=1$. | Al restar queda $x+y=3$. Sustituir $y=3-x$ en la primera da $(x-1)(x-2)=0$. Los puntos son $(1,2)$ y $(2,1)$.
Para $a\ge0$, clasifica $x^2+y^2=16$ y $(x-a)^2+y^2=4$ para todos los valores de $a$. | Los centros distan $a$ y los radios son 4 y 2. Para $0\le a<2$ una queda dentro de la otra sin contacto, y son concéntricas si $a=0$. En $a=2$ hay tangencia interior. Para $2<a<6$ son secantes. En $a=6$ hay tangencia exterior, y para $a>6$ son exteriores.
Halla los radios $r>0$ para los que $(x-8)^2+y^2=r^2$ es tangente a $x^2+y^2=9$. | La distancia entre centros es 8. Para tangencia exterior, $3+r=8$ da $r=5$. Para tangencia interior, $\lvert r-3\rvert=8$ solo admite el radio positivo $r=11$.
Dos circunferencias secantes tienen centros $(0,0)$ y $(d,0)$ con $d>0$, y radios $R$ y $r$, respectivamente. Deduce las coordenadas de sus cortes. | Sus ecuaciones son $x^2+y^2=R^2$ y $(x-d)^2+y^2=r^2$. Restar da $2dx-d^2=R^2-r^2$, así que $u=(d^2+R^2-r^2)/(2d)$ es la abscisa común. Los cortes son $(u,\pm\sqrt{R^2-u^2})$. La hipótesis de dos cortes distintos garantiza $R^2-u^2>0$.
`),
  },
};
