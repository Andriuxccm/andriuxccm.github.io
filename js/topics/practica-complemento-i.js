export const complementoI = {};

function fichas(texto) {
  return texto.trim().split('\n').filter(Boolean).map(linea => {
    const [pregunta, solucion] = linea.split(' | ');
    if (!pregunta || !solucion) throw new Error('Ejercicio incompleto: ' + linea);
    return { pregunta, solucion };
  });
}
function tema(id, relatos, simbolos = '') {
  complementoI[id] = { verbales: fichas(relatos), formales: fichas(simbolos) };
}

tema('bonding--valence', `
Un taller usa puntos de Lewis para un átomo neutro de oxígeno del grupo 16. ¿Cuántas fichas debe colocar alrededor del símbolo? | En los elementos principales del grupo 16 hay seis electrones de valencia. Se dibujan seis puntos.
Una tarjeta compara litio y sodio, ambos del grupo 1. Aunque difieren en número total de electrones, ¿por qué sus símbolos de Lewis neutros llevan igual cantidad de puntos? | Cada uno tiene un electrón en su capa externa. El símbolo cuenta valencia, sin representar las capas internas.
Una ilustración asigna al átomo neutro de helio ocho electrones para completar su capa. ¿Qué capacidad tiene realmente esa primera capa? | La capa n=1 solo posee el orbital 1s, con espacio para dos electrones. En el helio ya está completa.
`, `
De la configuración 1s²2s²2p³, cuenta los electrones de valencia del átomo neutro. | La capa más externa es n=2 y contiene 2+3=5 electrones.
Un ion Mg²⁺ se forma a partir de Mg neutro con 12 electrones. ¿Cuántos electrones quedan? | Pierde dos electrones y quedan diez.
¿Cuántos electrones de valencia suman los átomos neutros de NH₃ para un dibujo de Lewis? | N aporta cinco y los tres H uno cada uno. El total es ocho.
Cuenta los electrones de valencia disponibles en OH⁻. | O aporta seis, H uno y la carga negativa añade otro. Hay ocho.
¿Qué cambia en el recuento de valencia al pasar de NH₃ a NH₄⁺? | Para NH₄⁺ se suman 5+4 y se resta 1 por la carga. Resultan ocho, igual que en NH₃.
Para un halógeno del grupo 17 describe la configuración externa ns²npˣ en su estado fundamental. | Hay siete electrones de valencia. Tras dos en s quedan cinco en p, por tanto x=5.
`);
tema('bonding--ionic', `
Un escaparate representa una unidad de MgCl₂ con un Mg²⁺ y un solo Cl⁻. ¿Qué pieza falta para que la unidad sea neutra? | Con un cloruro queda carga +1. Se necesita un segundo Cl⁻ para compensar el +2 del magnesio.
En una red ideal de NaCl se duplica el número de cationes y también el de aniones. ¿Cambia la fórmula empírica por duplicarse la muestra? | La proporción sigue siendo uno a uno. La fórmula mínima continúa siendo NaCl.
Una muestra de sal iónica pura conduce cuando se funde y apenas conduce en sólido. ¿Qué cambia en la movilidad de las cargas? | En el cristal los iones ocupan posiciones de red. En el líquido pueden desplazarse y transportar carga.
Una maqueta muestra cada Na⁺ rodeado de varios Cl⁻ en el sólido. ¿Se deduce que existe una molécula individual de NaCl por cada pareja dibujada? | La red es extensa y cada ion interacciona con varios vecinos. NaCl indica la proporción global.
Dos cristales ideales tienen iguales cargas iónicas pero distancias entre vecinos diferentes. En el modelo de un par puntual, ¿qué par experimenta mayor atracción? | La magnitud de la fuerza electrostática es proporcional a 1/r². El par con menor separación experimenta mayor fuerza.
`, `
Halla los subíndices mínimos para un compuesto neutro de Al³⁺ y O²⁻. | El mínimo total común de cargas es seis. Dos Al³⁺ y tres O²⁻ dan Al₂O₃.
`);
tema('bonding--covalent', `
Dos bolitas de H comparten un par en una maqueta de H₂. ¿Debe anotarse un electrón o dos al contar los que rodean cada H en Lewis? | Los dos electrones compartidos cuentan para el dueto de cada H. Solo hay dos electrones físicos en total, no cuatro.
Una exhibición dice que un enlace covalente siempre distribuye la densidad por igual. ¿Serviría HCl como contraejemplo? | Sí. Cl atrae con mayor intensidad la densidad electrónica y el enlace covalente es polar.
Un modelo representa Cl₂ con un enlace simple. ¿Qué tipo de polaridad produce la diferencia de electronegatividad entre esos dos centros? | Ninguna diferencia entre átomos idénticos. En esa molécula aislada el enlace es apolar.
Un catálogo suma los dos enlaces polares de CO₂ y concluye que la molécula lineal debe ser polar. ¿Por qué hay que revisar la suma? | Los dipolos de enlace tienen igual magnitud y sentidos opuestos. La suma vectorial se anula en la estructura simétrica.
Una alumna identifica tres enlaces N–H en NH₃ y pregunta si usan los ocho electrones de valencia disponibles. ¿Dónde están los restantes? | Los tres enlaces usan seis electrones compartidos. El par restante es un par libre del N.
`, `
Cuenta pares enlazantes y libres en el oxígeno de H₂O según Lewis. | Forma dos enlaces O–H y conserva dos pares libres. Alrededor de O se cuentan ocho electrones.
Dibuja verbalmente el enlace en F₂ con 14 electrones de valencia. | Un par forma el enlace F–F. Los doce electrones restantes se distribuyen en tres pares libres sobre cada F.
¿Cuántos electrones compartidos contienen cuatro enlaces covalentes simples de CH₄? | Cada enlace tiene dos electrones. Los cuatro enlaces contienen ocho electrones compartidos.
En NH₄⁺ hay cuatro enlaces N–H. Cuenta los electrones alrededor del N y los pares libres de N. | Los cuatro pares compartidos completan ocho electrones alrededor de N. No queda un par libre sobre él.
Si el orden de enlace pasa de uno a dos en un dibujo de Lewis para el mismo par de átomos, ¿en cuánto aumenta el número de electrones compartidos? | Se incorpora un segundo par compartido, dos electrones adicionales en la representación.
`);
tema('bonding--multiple', `
Una vitrina tiene un modelo de eteno y otro de etino. ¿En cuál colocarías dos pares de orbitales p mutuamente perpendiculares formando dos enlaces π? | En el etino. Su triple enlace C≡C incluye un enlace σ y dos enlaces π.
Un diseñador propone tres enlaces σ independientes entre los mismos dos carbonos del etino. ¿Qué cambio harías en la explicación del modelo habitual? | Solo uno se describe como solapamiento frontal σ. Los dos adicionales corresponden a solapamientos laterales π.
Una maqueta de eteno muestra los dos grupos CH₂ en planos perpendiculares. ¿Qué interacción de un enlace doble ideal pierde al torcerlos 90°? | Los orbitales p dejan de estar paralelos y se pierde el solapamiento lateral que estabiliza la parte π.
Un dibujo de CO₂ marca dos enlaces dobles. ¿Cuántos pares enlazantes debería contar el guía entre C y los dos oxígenos en conjunto? | Cada C=O aporta dos pares compartidos. En total hay cuatro pares enlazantes.
Un estudiante cita «un doble enlace es exactamente el doble de fuerte que uno simple» sin aportar energías. ¿Por qué no puede deducirlo solo del nombre? | El orden de enlace cuenta pares compartidos. El enlace σ y el π no tienen por qué aportar iguales energías y también influye el entorno molecular.
Dos tarjetas muestran C–C y C≡C en hidrocarburos comparables. ¿Cuál es razonable asociar con menor distancia de enlace? | En estos casos el mayor orden de enlace suele acompañarse de una distancia menor. El triple enlace es el más corto.
Una actividad pide reconocer dónde puede haber dos configuraciones geométricas distinguibles. ¿Por qué CHCl=CHCl ofrece una posibilidad que CH₂=CH₂ no ofrece? | En el primero cada carbono del doble enlace tiene dos sustituyentes diferentes. La restricción de rotación permite distinguir configuraciones. En el segundo los dos H de cada carbono son iguales.
`, `
Descompón el enlace doble ideal de O₂ en contribuciones σ y π del modelo de enlace localizado. | Un enlace doble contiene un σ y un π. Este recuento localizado no describe por sí solo todas las propiedades magnéticas de O₂.
Para N≡N, calcula el número de electrones enlazantes compartidos y los pares libres restantes en Lewis. | El triple comparte seis de diez electrones de valencia. Los cuatro restantes forman un par libre en cada N.
Cuenta los enlaces σ y π en H₂C=CH₂. | Hay cuatro σ C–H y un σ C–C, cinco σ en total. El doble añade un π.
Cuenta los enlaces σ y π en H–C≡C–H. | Los dos C–H y el eje C–C forman tres σ. El triple añade dos π.
En H₂C=C=CH₂, ¿cuántas unidades de orden de enlace usa el carbono central? | Posee dos enlaces dobles. Sus órdenes suman cuatro y no queda valencia para H.
Compara el número de pares compartidos en C–N, C=N y C≡N. | Los órdenes son uno, dos y tres. Representan uno, dos y tres pares compartidos, respectivamente.
En la estructura H₂C=O, calcula el número de enlaces σ contando también C–H. | Hay dos σ C–H y un σ C–O. El enlace π de C=O no añade otro σ.
Una cadena H₂C=CH–C≡CH tiene un enlace doble y un triple. Cuenta solo sus enlaces π. | El doble aporta uno y el triple dos. En conjunto hay tres enlaces π.
`);
tema('bonding--formal','',`
En un dibujo de Lewis, un N de valencia 5 tiene un par libre y dos enlaces dobles. Calcula su carga formal y comprueba si ese dibujo respeta el octeto. | La carga formal es 5−2−4=−1. Sin embargo, alrededor del N se cuentan diez electrones. Para N del segundo periodo ese dibujo viola el octeto ordinario.
`);
tema('bonding--resonance', `
Un cartel representa el ozono con dos fórmulas que intercambian el enlace simple y el doble. ¿Qué cambiaría en el cartel para evitar que parezcan dos conectividades distintas? | Se conservan las posiciones y conexiones O–O–O. Solo cambia la asignación de electrones. Las fórmulas contribuyen a una estructura electrónica deslocalizada.
`, `
En tres contribuyentes equivalentes de CO₃²⁻ aparece un doble enlace y dos simples por contribuyente. ¿Qué orden promedio se asigna a un enlace C–O? | Para cada posición, los órdenes suman 2+1+1. Dividir por tres da 4/3.
¿Qué magnitudes deben coincidir entre contribuyentes de resonancia de la misma especie? | La conectividad nuclear, el número total de electrones y la carga neta se conservan. Pueden cambiar las cargas formales individuales y la colocación de pares electrónicos.
¿Son CH₃CH₂OH y CH₃OCH₃ contribuyentes de resonancia? | No. Cambian las conexiones de los átomos, incluido el enlace O–H. Son isómeros constitucionales.
`);
tema('bonding--metallic', `
Una lámina de cobre conduce electricidad sin que sus núcleos recorran el circuito. ¿Qué portadores intervienen en el modelo metálico? | Electrones deslocalizados pueden desplazarse bajo un campo. Los iones de la red oscilan alrededor de sus posiciones.
Un metal se lamina al aplicar presión sin separarse inmediatamente en cristales pequeños. ¿Qué permite el modelo de enlace metálico al desplazarse planos atómicos? | La atracción colectiva por electrones deslocalizados puede conservar cohesión tras un deslizamiento. La estructura real y sus defectos también intervienen en la deformación.
Dos piezas de la misma longitud y de igual metal tienen secciones distintas. A igual temperatura, ¿cuál ofrece menor resistencia? | Para resistividad uniforme, R=ρL/A. La pieza de mayor sección ofrece menor resistencia.
Una muestra metálica transmite calor desde un extremo aunque no circule una corriente eléctrica neta impuesta. ¿Qué partículas pueden transportar energía? | Los electrones móviles transportan energía y también contribuyen las vibraciones de la red. No hace falta una corriente neta para que exista flujo térmico.
`);
tema('imf--forces', `
En una demostración se evapora agua sin descomponer sus moléculas. ¿Qué interacciones se superan principalmente al separar las moléculas? | Se vencen interacciones intermoleculares, incluidos puentes de hidrógeno. Los enlaces covalentes O–H de cada molécula se conservan.
Una vitrina muestra moléculas polares y apolares. ¿Puede marcar «sin dispersión» en la sección polar? | No. Las fluctuaciones electrónicas producen fuerzas de dispersión en ambas secciones, aunque en las polares haya además otras interacciones.
`, `
En un modelo de dipolos permanentes, ¿describe una carga neta cero la ausencia de momento dipolar? | No necesariamente. Dos cargas opuestas separadas tienen suma cero y forman un dipolo con momento de magnitud qd.
Compara una atracción ion–dipolo y una dipolo–dipolo por los participantes. | En la primera intervienen un ion y una molécula polar. En la segunda, dos dipolos permanentes sin necesidad de carga neta.
La molécula lineal ideal O=C=O tiene dos dipolos de enlace opuestos e iguales. ¿Qué interacciones pueden quedar aunque su dipolo total sea cero? | Se anulan los dipolos de enlace como vectores. Permanecen la dispersión y, según el entorno, contribuciones multipolares o inducidas.
`);
tema('imf--dispersion', `
Una guía afirma que dos átomos de argón solo se atraerían si tuvieran dipolos permanentes. ¿Qué mecanismo falta? | Las fluctuaciones instantáneas de la nube electrónica inducen dipolos correlacionados en átomos vecinos y originan atracción de dispersión.
Una colección compara Ne y Xe. ¿Por qué es razonable esperar mayor dispersión en Xe bajo condiciones comparables? | Su nube electrónica es más grande y polarizable. Las fluctuaciones pueden producir interacciones de dispersión más intensas.
Dos isómeros hidrocarbonados del mismo tamaño molecular tienen formas alargada y compacta. ¿Por qué la forma puede influir en sus temperaturas de ebullición? | Una forma alargada puede permitir más contacto entre moléculas. Además del número de electrones, el empaquetamiento afecta a la atracción colectiva.
`, `
En el modelo U=−C₆/r⁶ con C₆ positivo, halla la razón de magnitudes al duplicar r. | La nueva magnitud es C₆/(2r)⁶, es decir, 1/64 de la inicial.
Con dos pares a la misma distancia r, uno tiene C₆ triple. ¿Cómo cambian signo y magnitud de U=−C₆/r⁶? | El signo sigue siendo negativo y la magnitud se triplica.
`);
tema('imf--hbonds', `
Una molécula de etanol contacta con agua. ¿Qué rasgo de su grupo OH permite que actúe a la vez como donante y aceptor de puentes de hidrógeno? | El H unido a O puede donarse en la interacción y los pares libres del O pueden aceptar un puente de otra molécula.
Una muestra de éter dimetílico tiene un O, pero carece de enlaces O–H. ¿Puede aceptar un puente de hidrógeno procedente de agua? | Sí. Sus pares libres en O permiten aceptar la interacción. El éter carece de un OH propio para donarla por esa vía.
En un dibujo, un puente de hidrógeno se traza desde el H de O–H hacia el O de otra molécula. ¿Debe borrarse el enlace covalente O–H original? | No. El puente añade una interacción con el aceptor sin convertir automáticamente el H en un protón libre ni romper el enlace covalente original.
Un equipo compara agua y metano a presión ordinaria. ¿Qué diferencia en sus interacciones ayuda a explicar que el agua hierva a temperatura mucho mayor? | El agua forma redes extensas de puentes de hidrógeno. El metano apolar presenta sobre todo dispersión.
Una maqueta de hielo ocupa más espacio que una masa igual de agua líquida cerca de 0 °C. ¿Cómo ayuda la estructura a entenderlo? | Los puentes de hidrógeno organizan el hielo ordinario en una red abierta. El mismo número de moléculas ocupa mayor volumen y su densidad es menor.
`, `
En O–H···N, identifica el átomo donante, el H implicado y el átomo aceptor. | El O que lleva H es el donante. Su H apunta al N, que actúa como aceptor si dispone de un par libre.
¿Cuántos H unidos a oxígeno ofrece una molécula de agua como donantes potenciales? | Tiene dos enlaces O–H y por tanto dos H que pueden participar como donantes en una red.
En NH₃ neutro, señala el rasgo que permite aceptar un puente de hidrógeno. | El N conserva un par libre que puede interactuar con un H donante de otra molécula.
Compara el modelo ordinario de NH₃ y NH₄⁺ por disponibilidad de un par libre en N. | NH₃ tiene un par libre. En NH₄⁺ el N forma cuatro enlaces y carece de ese par aceptor.
¿Clasificarías O–H dentro de una molécula y H···O entre moléculas como el mismo enlace? | El primero es un enlace covalente intramolecular. El segundo es la interacción de puente de hidrógeno con un aceptor.
`);
tema('imf--phases', `
Un recipiente abierto contiene agua hirviendo a presión externa constante. Al seguir aportando calor, ¿por qué puede mantenerse casi fija su temperatura mientras quede líquido puro? | El calor se emplea en el cambio de fase. A presión fija, la coexistencia líquido–vapor ocurre a la temperatura de ebullición correspondiente.
Se lleva una muestra de hielo a una presión inferior a la del punto triple del agua y se calienta a presión constante. ¿Puede atravesar una región de líquido estable? | No. A esa presión el diagrama de equilibrio no tiene región líquida estable. El sólido puede pasar por sublimación al vapor.
Una planta ajusta la presión de una cámara hasta igualar la presión de vapor del líquido a su temperatura actual. ¿Qué condición para la ebullición se ha alcanzado? | La presión de vapor iguala la presión externa. Pueden mantenerse burbujas de vapor en el líquido, con las salvedades de nucleación.
Un excursionista observa que el agua hierve a menor temperatura en altura. ¿Qué cambia en el equilibrio? | Disminuye la presión atmosférica. La presión de vapor alcanza ese valor externo a una temperatura menor.
Una muestra en un recipiente cerrado tiene líquido y vapor de una sustancia pura a temperatura fija. Se reduce lentamente el volumen sin agotar ninguna fase. ¿Qué tendencia esperas en presión y cantidad de líquido? | En coexistencia la presión sigue el valor de saturación de esa temperatura. Parte del vapor se condensa y aumenta la cantidad de líquido.
Un dibujo prolonga la frontera de equilibrio líquido–vapor más allá del punto crítico. ¿Qué corregirías? | La curva termina en el punto crítico. Más allá se puede pasar de condiciones parecidas a gas a otras parecidas a líquido sin cruzar esa frontera.
`, `
Nombra la transición inversa a la sublimación. | Es deposición o sublimación inversa, el paso directo de vapor a sólido.
En una curva de calentamiento a presión fija, calcula el calor de fusión de 0,25 kg si Lf=300 kJ/kg. | Q=mLf=0,25×300=75 kJ.
Una muestra de 0,4 kg libera 800 kJ al condensar a temperatura fija. Halla la magnitud del calor latente específico. | L=800/0,4=2000 kJ/kg.
¿Cuántas fases de una sustancia pura coexisten en su punto triple ordinario? | Tres fases: sólido, líquido y vapor, en equilibrio a esa presión y temperatura.
Para una sustancia pura con dos fases en equilibrio, aplica la regla de Gibbs F=C−P+2. | Con C=1 y P=2 queda F=1. Al fijar una variable intensiva independiente, la otra queda vinculada por la curva de coexistencia.
Si evaporar un mol requiere +35 kJ/mol a cierta temperatura, ¿qué entalpía molar corresponde a condensarlo en las mismas condiciones? | La transformación inversa cambia el signo. La entalpía molar de condensación es −35 kJ/mol.
Distingue calor sensible Q=mcΔT y calor latente Q=mL en un cambio de fase a temperatura fija. | En un tramo monofásico la variación de temperatura determina el primero. Durante la coexistencia a temperatura fija, la masa que cambia de fase determina el segundo.
En una curva normal de presión de vapor frente a temperatura, ¿cómo se obtiene la temperatura de ebullición a 50 kPa? | Localiza 50 kPa en el eje de presión y su intersección con la curva de saturación. La coordenada de temperatura es la buscada, si existe coexistencia líquido–vapor.
`);
tema('imf--colligative', `
Dos soluciones ideales diluidas contienen igual molalidad de azúcares no volátiles que no se disocian. ¿Cuál tendrá mayor descenso crioscópico en el mismo disolvente? | El descenso depende de la molalidad efectiva de partículas. Con i=1 en ambas y el mismo disolvente, se predice el mismo descenso.
Una muestra ideal de NaCl se disocia por completo. ¿Por qué puede deprimir más la congelación que una solución equimolal de glucosa? | Cada unidad de NaCl da dos iones, mientras una molécula de glucosa permanece como una partícula. En el límite ideal el factor de partículas es doble.
Una persona añade a un disolvente puro un soluto no volátil ideal. ¿Por qué disminuye la presión parcial de vapor del disolvente? | La fracción molar del disolvente disminuye. Por la ley de Raoult, su presión parcial es esa fracción multiplicada por la presión del disolvente puro.
`, `
Con Kf=1,86 K·kg/mol, m=0,20 mol/kg e i=1, calcula el descenso crioscópico. | ΔTf=iKfm=1×1,86×0,20=0,372 K.
Un descenso ideal de 0,60 K con Kf=2,0 K·kg/mol e i=1 corresponde a qué molalidad? | m=0,60/2,0=0,30 mol/kg de disolvente.
Si la fracción molar del disolvente es 0,95 y su presión pura es 20 kPa, calcula su presión parcial ideal. | La ley de Raoult da 0,95×20=19 kPa.
Expresa la presión osmótica de un soluto ideal diluido con concentración c, temperatura absoluta T y factor i. | π=icRT. La elección de unidades de R debe concordar con c y la presión solicitada.
¿Cuántas partículas ideales genera una unidad de CaCl₂ completamente disociada y cuál es su i límite? | Se forman un Ca²⁺ y dos Cl⁻. En el límite de disociación completa e idealidad, i=3.
`);
tema('acids--bronsted', `
En un dibujo, NH₃ recibe un protón del agua y pasa a NH₄⁺. ¿Qué especie actuó como ácido de Brønsted en esa transferencia? | El agua donó el protón y se convirtió en OH⁻. NH₃ lo aceptó y actuó como base.
Una ficha muestra HCO₃⁻ pasando a CO₃²⁻ y otra HCO₃⁻ pasando a H₂CO₃. ¿Por qué la misma especie recibe dos etiquetas? | Al perder H⁺ actúa como ácido y al ganarlo actúa como base. Es anfiprótica.
Una etiqueta llama «par conjugado» a H₂CO₃ y CO₃²⁻ en una sola transferencia de protón. ¿Qué pareja usarías en el primer paso? | H₂CO₃ pierde un solo protón y forma HCO₃⁻. H₂CO₃/HCO₃⁻ sí difieren en un H⁺.
`, `
Escribe la base conjugada de HSO₄⁻. | Al retirar H⁺ queda SO₄²⁻. La carga disminuye en una unidad.
Escribe el ácido conjugado de CH₃COO⁻. | Añadir H⁺ produce CH₃COOH y la carga neta pasa de −1 a cero.
En HA+B ⇌ A⁻+BH⁺, identifica los dos pares conjugados. | HA/A⁻ corresponde al donante y su base conjugada. BH⁺/B corresponde al aceptor y su ácido conjugado.
Completa NH₄⁺+H₂O ⇌ NH₃+X conservando átomos y carga. | NH₄⁺ cede H⁺ al agua. X es H₃O⁺, con lo que se conserva la carga +1.
Una base de carga −2 recibe un protón. ¿Qué carga tiene su ácido conjugado? | Se añade una carga positiva sin cambiar el resto de la especie. La carga final es −1.
`);
tema('acids--strength', `
Dos disoluciones ideales tienen la misma concentración inicial de dos ácidos monopróticos. Sus pKa son 3 y 6. ¿Cuál tiene mayor Ka y por qué factor? | Ka=10^(−pKa). El ácido de pKa 3 tiene una Ka mil veces mayor que el de pKa 6.
Una botella contiene un ácido débil concentrado y otra un ácido fuerte muy diluido. ¿Puede ordenarse su pH solo por las palabras fuerte y débil? | La fuerza describe el equilibrio de ionización, mientras el pH también depende de la concentración y otras condiciones. Las etiquetas por sí solas no bastan.
Una profesora compara dos bases conjugadas de ácidos con pKa 4 y 9 en el mismo medio. ¿Cuál corresponde al ácido más débil? | El pKa 9 indica menor Ka. Su base conjugada es más fuerte que la del ácido de pKa 4 en el mismo disolvente y temperatura.
Un informe duplica la concentración analítica de un ácido débil y anuncia que su constante Ka también se duplica. ¿Qué condición determina Ka? | Para una reacción y medio dados, la constante termodinámica se fija a la temperatura considerada. Cambiar la concentración cambia el equilibrio alcanzado, no duplica Ka.
Una ficha considera completamente ionizado un ácido fuerte monoprótico a 0,010 mol/L en agua ideal y desprecia la autoionización. ¿Qué [H₃O⁺] esperas? | Un protón por molécula produce aproximadamente 0,010 mol/L de H₃O⁺ en ese modelo.
`, `
Convierte Ka=10⁻⁵ en pKa. | pKa=−log₁₀Ka=5.
Dos ácidos difieren en una unidad de pKa. ¿Qué razón de constantes Ka corresponde? | Cada unidad de pKa representa un factor diez. El de pKa menor tiene Ka diez veces mayor.
A 25 °C usa Kw=10⁻¹⁴ para hallar Kb de la base conjugada de un ácido con Ka=2×10⁻⁶. | Kb=Kw/Ka=0,5×10⁻⁸=5×10⁻⁹.
Para HA ⇌ H⁺ + A⁻ escribe Ka usando actividades. | Ka=a(H⁺)a(A⁻)/a(HA). En disoluciones suficientemente diluidas pueden aproximarse las actividades mediante concentraciones referidas al estándar.
`);
tema('acids--weak-ph', `
Una disolución ideal de ácido monoprótico tiene C=0,10 M y Ka=10⁻⁵. Si la disociación es pequeña y la autoionización del agua despreciable, estima el pH. | [H⁺]≈√(KaC)=√10⁻⁶=10⁻³ M. El pH aproximado es 3 y la fracción disociada es cercana al 1 %.
En una muestra de ácido débil con C=0,010 M se mide [H⁺]=0,0010 M y se ignoran otras fuentes de protones. ¿Se disoció alrededor del 1 % o del 10 %? | La fracción es 0,0010/0,010=0,10. Se disoció aproximadamente el 10 %.
Un equipo estima [H⁺]≈√(KaC) y obtiene un valor mayor que C para un ácido monoprótico donde se desprecia el agua. ¿Qué supuesto debe abandonar? | El ácido no puede aportar más de C protones por litro. La aproximación C−x≈C ha fallado. Debe resolver Ka=x²/(C−x) con el balance correcto.
Dos muestras del mismo ácido débil permanecen en el régimen de disociación pequeña. La segunda tiene una concentración cien veces menor. ¿Cómo cambia aproximadamente su pH? | [H⁺] escala como √C. Dividir C por cien divide [H⁺] por diez, lo que aumenta el pH en una unidad.
`);
tema('acids--buffers', `
Un tampón ideal contiene cantidades iguales de ácido débil HA y A⁻. ¿Qué pH indica Henderson–Hasselbalch si el pKa es 4,8? | El cociente A⁻/HA es uno y su logaritmo vale cero. El pH es 4,8.
Un tampón contiene 6 mmol de A⁻ y 4 mmol de HA. Se añade 1 mmol de ácido fuerte con volumen despreciable. ¿Qué razón A⁻/HA queda tras la neutralización? | El ácido consume 1 mmol de A⁻ y crea 1 de HA. Quedan 5 y 5 mmol, razón uno.
Un tampón contiene 3 mmol de HA y 7 mmol de A⁻. Recibe 2 mmol de base fuerte. ¿Qué componente consume la base y qué cociente se obtiene? | La base consume 2 mmol de HA y forma 2 de A⁻. Quedan 1 y 9 mmol, con A⁻/HA=9.
Dos tubos tienen el mismo cociente base/ácido, pero uno contiene diez veces más cantidad de cada componente en igual volumen. ¿Poseen la misma capacidad frente a una adición de ácido? | El pH inicial ideal es parecido. El más concentrado puede consumir más ácido antes de alterar mucho el cociente, por lo que tiene mayor capacidad.
Un alumno añade 8 mmol de ácido fuerte a un tampón con 2 mmol de A⁻ y 2 de HA. ¿Puede aplicar directamente la fórmula del tampón al estado final? | Se agotan los 2 mmol de A⁻ y sobran 6 mmol de ácido fuerte. El exceso debe entrar explícitamente en el cálculo del pH.
Se diluye por igual un tampón ideal que conserva suficiente concentración para despreciar la contribución del agua. ¿Por qué el pH puede cambiar poco aunque haya menos materia amortiguadora por litro? | Al diluir, las concentraciones de HA y A⁻ bajan en la misma proporción y su cociente persiste. Cada litro contiene menos componente disponible para neutralizar un añadido.
`);
tema('acids--titration', `
Una valoración neutraliza 25,0 mL de ácido monoprótico con 20,0 mL de base 0,100 mol/L en equivalencia. ¿Qué concentración tenía el ácido? | La base aportó 0,00200 mol. Por estequiometría 1:1 esos eran los moles de ácido. Dividir por 0,0250 L da 0,0800 mol/L.
`, `
En la semiequivalencia de una valoración ideal de HA débil con base fuerte, relaciona pH y pKa. | Se neutraliza la mitad del HA inicial y se forma igual cantidad de A⁻ que de HA restante. La razón uno da pH=pKa.
`);
tema('acids--indicators', `
Dos indicadores ofrecen transiciones entre pH 3–4 y 8–9. Una valoración presenta su salto brusco de 7,7 a 9,5. ¿Qué indicador seguirías para situar el volumen de equivalencia? | El intervalo 8–9 está contenido en el salto. Su cambio de color ocurre cerca de equivalencia, mientras el otro vira fuera de esa región.
`, `
Para un indicador HIn ⇌ H⁺+In⁻, calcula In⁻/HIn cuando pH=pKa−1 bajo idealidad. | La razón es 10^(pH−pKa)=0,1. Hay unas diez partes de HIn por una de In⁻.
Si la forma ácida de un indicador es amarilla y la básica azul, ¿cuál predomina a pH muy superior al pKa? | Predomina In⁻, la forma desprotonada. El color se aproxima al azul.
Una mezcla ideal contiene nueve partes de In⁻ por una de HIn. Expresa pH−pKa. | Por Henderson–Hasselbalch, pH−pKa=log₁₀9≈0,95.
Diferencia punto final visual y punto de equivalencia estequiométrico. | El punto final corresponde al viraje observado. La equivalencia se fija por las cantidades que exige la reacción. Su diferencia contribuye al error de indicador.
`);
tema('trig--soh-cah-toa', `
Una pasarela recta mide 10 m de longitud y salva 3 m de altura. ¿Qué razón del ángulo con el suelo puedes obtener sin medir la proyección horizontal? | La altura es el cateto opuesto y la pasarela la hipotenusa. Por tanto sen θ=3/10=0,3.
`);
tema('trig--special-angles', `
Una escuadra de 45° tiene hipotenusa de 10 cm. ¿Qué longitud marca cualquiera de sus dos catetos? | Cada uno mide 10/√2=5√2 cm por la proporción 1:1:√2.
Un tejado forma 30° con el suelo. Sigues 8 m sobre el faldón recto. ¿Cuánto has subido verticalmente? | La subida es 8 sen30°=4 m.
Un triángulo equilátero de lado 12 cm se corta por una altura para construir dos plantillas. ¿Cuánto mide esa altura? | La mitad de la base mide 6 cm. La altura es √(12²−6²)=6√3 cm.
Un mástil inclina una varilla unitaria 60° sobre el eje horizontal positivo. ¿Qué componente es mayor, horizontal o vertical? | Son cos60°=1/2 y sen60°=√3/2. La vertical es mayor.
`);
tema('trig--unit-circle', `
Un marcador gira desde el eje x positivo hasta 210° en una rueda unitaria. ¿Qué signos deben tener sus dos coordenadas? | El ángulo cae en el tercer cuadrante. Tanto cos210° como sen210° son negativos.
Una rueda da una vuelta completa y 45° más. ¿Qué coordenadas muestra su punto indicador si el radio es uno? | La vuelta completa no cambia la posición. A 45° las coordenadas son (√2/2,√2/2).
Una cámara refleja respecto al eje horizontal el punto de ángulo θ del círculo unitario. ¿Cómo cambian las lecturas coseno y seno? | La abscisa permanece y la ordenada cambia de signo. El ángulo reflejado es −θ módulo una vuelta.
`);
tema('trig--radians', `
Una rueda de radio 0,4 m gira 1,5 rad. ¿Qué longitud recorre un punto del borde a lo largo de la circunferencia? | El arco es rθ=0,4×1,5=0,6 m.
Una plataforma giratoria da tres cuartos de vuelta. ¿Qué lectura en radianes equivale a ese giro positivo? | Una vuelta son 2π rad. Tres cuartos de vuelta son 3π/2 rad.
Un mecanismo gira a 2 rad/s durante 9 s. ¿Ha dado exactamente tres vueltas? | Recorre 18 rad. Tres vueltas son 6π≈18,85 rad. Aún no alcanza la tercera.
`);
tema('trig--sine-waves', `
La altura de una boya sigue h(t)=4+0,8sen(πt/3) en metros y segundos. ¿Qué separación vertical hay entre su punto más bajo y el más alto? | La amplitud es 0,8 m a cada lado de la media. La diferencia pico a pico es 1,6 m.
Un sensor ajusta s(t)=2sen(5t) con t en segundos y fase en radianes. ¿Cuánto tiempo tarda en repetirse un ciclo? | El argumento debe aumentar en 2π. El periodo es 2π/5 s, aproximadamente 1,26 s.
`);
tema('trig--law-of-cosines', `
Dos caminos de 7 km y 9 km parten del mismo cruce y forman 60°. ¿Qué distancia recta une sus extremos? | Por cosenos, d²=7²+9²−2×7×9×0,5=67. La distancia es √67 km.
Una parcela triangular tiene lados 5, 6 y 9 m. ¿Es agudo el ángulo opuesto al lado de 9 m? | Su coseno es (25+36−81)/(2×5×6)=−1/3. Al ser negativo, el ángulo es obtuso.
`);
tema('trig--law-of-sines', `
En un plano triangular, un lado de 6 m se opone a 30° y el lado desconocido se opone a 45°. ¿Cuánto mide el desconocido? | La razón lado/seno vale 6/(1/2)=12. El otro lado mide 12 sen45°=6√2 m.
Un levantamiento devuelve sen B=1,15 a partir de las medidas de un triángulo. ¿Qué debería hacer el topógrafo antes de buscar un arco seno? | Ningún ángulo real tiene seno superior a uno. Las medidas o su correspondencia con los lados resultan incompatibles y deben comprobarse.
Dos lados de una vela se oponen a ángulos de 40° y 60°. ¿Cuál es mayor sin medir las longitudes? | Los lados son proporcionales a los senos de los ángulos opuestos. En este intervalo sen60° supera a sen40°, así que es mayor el lado opuesto a 60°.
`);
tema('trig--area-sine', `
Dos bordes de un parterre triangular miden 6 y 10 m con ángulo comprendido de 30°. ¿Qué área se plantará? | A=ab sen C/2=6×10×0,5/2=15 m².
Un marco articulado conserva lados de 4 y 7 cm. ¿Qué ángulo comprendido maximiza el área triangular que delimitan? | El área es 14 sen C. Su máximo es 14 cm² al formar un ángulo de 90°.
Dos parcelas triangulares comparten lados de 5 y 8 m con ángulos comprendidos de 40° y 140°. ¿Qué parcela tiene mayor área? | Los ángulos son suplementarios y tienen el mismo seno. Ambas áreas valen 20 sen40° m².
Un cartel atribuye 31 m² a un terreno triangular con dos lados de 6 y 10 m. ¿Puede bastar algún ángulo entre esos lados para lograrlo? | El área máxima sería 6×10/2=30 m². El dato de 31 m² es incompatible.
`, `
Despeja sen C de A=ab sen C/2 cuando a y b son positivos. | Multiplica por dos y divide por ab. Queda sen C=2A/(ab), que no puede superar uno.
Con lados 3 y 8 y un ángulo comprendido de 120°, expresa el área exacta. | El área es 12 sen120°=12√3/2=6√3 unidades cuadradas.
`);
tema('quantum--duality', `
Una pantalla registra impactos localizados de partículas individuales en una doble rendija. Tras muchos impactos aparece una figura de interferencia. ¿Qué observa el experimento en cada escala? | Cada detección ocurre en una región localizada. La distribución acumulada de muchos sucesos refleja las probabilidades de interferencia en las condiciones coherentes del experimento.
Dos haces tienen partículas con cantidades de movimiento p y 2p en magnitud. ¿Qué haz tiene mayor longitud de onda de de Broglie? | λ=h/p. El de menor momento tiene longitud de onda doble.
La luz de un detector cambia de frecuencia f a 3f. Si ambos haces son monocromáticos, ¿qué ocurre con la energía por fotón? | Por E=hf, cada fotón del segundo haz tiene energía triple. La potencia total depende también del flujo de fotones.
`, `
Usando E=hf y c=λf en vacío, expresa E en función de λ. | Sustituye f=c/λ. Se obtiene E=hc/λ.
`);
tema('quantum--uncertainty', `
Dos preparaciones se describen con desviaciones estándar de posición σ y σ/2. ¿Cómo cambia la cota inferior de la dispersión de momento permitida por Heisenberg? | La cota es ℏ/(2Δx). Al reducir Δx a la mitad, el mínimo permitido de Δp se duplica.
Un informe llama «error de calibración» a toda la dispersión de posición y momento de un estado. ¿Resolvería un aparato perfecto la desigualdad fundamental? | La desigualdad se aplica a las distribuciones del propio estado. Un instrumento ideal puede reducir errores técnicos sin eliminar esa relación.
Un paquete preparado casi como una onda de momento bien definido ocupa una región muy extensa. ¿Es coherente con la relación posición–momento? | Sí. Una dispersión estrecha en momento exige suficiente extensión en posición. Una onda de momento exactamente definido es un límite ideal deslocalizado.
Una estudiante conoce solo que ΔxΔp es mayor que ℏ/2. ¿Puede saber las dos dispersiones individuales? | El producto impone una restricción y admite muchas parejas. Haría falta al menos información independiente sobre una de ellas.
`, `
Si Δx=a>0, escribe la menor Δp compatible con ΔxΔp≥ℏ/2. | Divide por a. El límite inferior es ℏ/(2a), alcanzable solo en estados apropiados.
Comprueba las dimensiones de ΔxΔp. | Longitud por momento da m·kg·m/s=kg·m²/s, las dimensiones de una acción.
Un estado mínimo tiene ΔxΔp=ℏ/2. Si se preparan Δx nueva=3Δx y Δp nueva=Δp/3, ¿sigue satisfaciéndose la igualdad numérica? | Los factores 3 y 1/3 se cancelan. El producto calculado conserva ℏ/2.
Para Δx=2 nm, expresa la cota inferior de Δk si p=ℏk. | ΔxΔk≥1/2. Por tanto Δk≥1/(4 nm)=0,25 nm⁻¹.
¿Se deduce la igualdad ΔxΔp=ℏ/2 para todos los estados? | La relación general es una desigualdad. Muchos estados tienen productos estrictamente mayores que el mínimo.
`);
tema('quantum--box', `
Una simulación presenta una partícula en una caja infinita unidimensional de longitud L. Si se duplica la anchura manteniendo masa y nivel, ¿qué pasa con la energía? | En este modelo Eₙ es proporcional a n²/L². Al duplicar L, la energía se divide entre cuatro.
Un estudiante intenta seleccionar n=0 en la caja infinita. ¿Por qué no corresponde al estado fundamental físico? | La solución espacial sen(nπx/L) sería cero en todos los puntos y no podría normalizarse. El primer nivel corresponde a n=1.
Dos pantallas muestran los niveles n=1 y n=3 de la misma caja infinita. ¿Qué razón de energías se observaría? | La energía escala con n². El nivel 3 tiene nueve veces la energía del nivel 1.
`, `
Con Eₙ=n²E₁ para la caja ideal, calcula E₃−E₂. | La diferencia es (9−4)E₁=5E₁.
`);
tema('quantum--spin', `
Una preparación ideal selecciona espín arriba a lo largo de z. Se repite inmediatamente la misma medida sin evolución intermedia. ¿Qué se espera? | El estado está en el autoestado correspondiente. La repetición ideal devuelve arriba con probabilidad uno.
Una preparación de espín 1/2 tiene estado arriba en x y se mide en z. ¿Debe cada partícula dar arriba en z por haber dado antes arriba en otro eje? | Los ejes corresponden a observables distintos. Para arriba en x, los resultados arriba y abajo en z son equiprobables.
`, `
Enumera los dos valores propios de S_z para espín 1/2. | Son +ℏ/2 y −ℏ/2.
Calcula ⟨S_z⟩ si las probabilidades de +ℏ/2 y −ℏ/2 son 3/4 y 1/4. | La media es (3/4−1/4)ℏ/2=ℏ/4.
Un estado normalizado tiene amplitudes 1/√2 e i/√2 en la base z. Calcula las probabilidades. | Los cuadrados de los módulos son ambos 1/2. La fase relativa no cambia esas probabilidades en esta base.
`);
tema('infinity--countable', `
Un teatro imaginario numera sus filas con los naturales positivos y reserva las pares. ¿Cómo reasignaría al espectador de fila n una fila reservada sin que dos espectadores compartan fila? | Envíalo a 2n. Cada fila par tiene una única preimagen, su mitad. Se establece una biyección.
Una biblioteca guarda dos colecciones infinitas numeradas desde 1. ¿Cómo combinarlas en una única lista que llegue a cada libro? | Coloca los libros de la primera en posiciones impares y los de la segunda en pares, respetando sus números. Cada libro aparece a distancia finita del principio.
Un archivo contiene todos los enteros, incluidos números negativos. ¿Por qué empezar en cero y contar solo hacia arriba no lo enumera completo? | Esa regla omite los negativos. Una enumeración completa es 0, 1, −1, 2, −2, 3, −3, y así sucesivamente.
Dos índices naturales positivos identifican cada asiento de una cuadrícula infinita. ¿Por qué conviene ordenar por suma de índices en vez de acabar primero la primera fila? | Cada diagonal de suma fija contiene un número finito de asientos. Se llega a cualquier pareja cuando se alcanza su suma, mientras una fila infinita nunca se acaba.
Un catálogo contiene todas las palabras finitas sobre dos símbolos. ¿Se puede numerar sin omitir ninguna aun cuando no haya longitud máxima? | Ordena primero por longitud y dentro de cada longitud por orden alfabético. Cada nivel es finito y toda palabra llega en un nivel finito.
Una estudiante afirma que hay menos naturales positivos tras eliminar los primeros diez. ¿Qué correspondencia comprobarías para comparar cardinalidades? | La aplicación n↦n+10 empareja los naturales positivos con los que empiezan en once. Es inyectiva y cubre el segundo conjunto.
Una imprenta admite manuscritos finitos que usan un alfabeto finito. Otra admite secuencias binarias infinitas. ¿Puede el argumento de ordenar por longitud enumerar ambas colecciones? | Funciona para las cadenas finitas. Las secuencias infinitas no pertenecen a ningún nivel de longitud finita y el argumento diagonal muestra que no forman un conjunto numerable.
`);
tema('infinity--paradoxes', `
Un hotel infinito con habitaciones 1,2,3,… tiene ocupación completa. Llegan dos huéspedes adicionales. ¿Cómo reasignarías las habitaciones para alojarlos sin expulsar a nadie? | Traslada simultáneamente al ocupante de n a n+2. Las habitaciones 1 y 2 quedan libres y cada antiguo huésped sigue teniendo una habitación distinta.
`);
tema('infinity--square', `
Un museo argumenta que un cuadrado debe contener más puntos que un segmento porque tiene área positiva. ¿Qué confunde al comparar sus cardinalidades? | Área y cardinalidad miden propiedades diferentes. Un segmento y un cuadrado reales no degenerados tienen la cardinalidad del continuo pese a la diferencia dimensional.
Una demostración entrelaza dígitos decimales de dos coordenadas y omite que 0,5000… y 0,4999… representan el mismo número. ¿Por qué debe fijar una convención? | Una misma coordenada tendría dos secuencias de dígitos y podría producir salidas distintas. Hay que usar representaciones canónicas y verificar el tratamiento de los casos ambiguos antes de afirmar una correspondencia.
`);
tema('infinity--cantorset', `
Una artista retira el tercio central abierto de cada segmento que queda. Tras dos rondas sobre una cinta de longitud 1, ¿qué longitud total permanece? | Cada ronda conserva dos tercios de la longitud previa. Después de dos queda (2/3)²=4/9.
Un alumno elimina también los puntos 1/3 y 2/3 al construir el conjunto de Cantor. ¿Qué parte del procedimiento estándar ha cambiado? | Los tercios centrales eliminados son abiertos. Sus extremos se conservan y pertenecen al conjunto final.
Una exposición muestra que la longitud remanente tiende a cero y concluye que no queda ningún punto. ¿Qué puntos concretos refutan esa conclusión? | Los extremos 0 y 1 nunca se eliminan. La medida cero no equivale a conjunto vacío.
Un programa representa cada elección sucesiva de tercio izquierdo o derecho con L o R. ¿Por qué una sucesión infinita de elecciones determina un punto? | Los intervalos cerrados elegidos quedan anidados y sus longitudes son 3^(−n), que tienden a cero. La intersección contiene exactamente un punto.
Un registro de coordenadas ternarias contiene 0,020202… en base tres. ¿Pasa las pruebas sucesivas que definen el conjunto de Cantor? | Solo aparecen 0 y 2. Cada dígito elige un tercio lateral en su nivel y el punto permanece en todas las etapas.
`);
tema('infinity--cover-rationals', `
Un taller enumera los racionales q₁,q₂,… de [0,1] y desea cubrir qₙ con un intervalo de longitud ε/2ⁿ alrededor de él. ¿Qué presupuesto total de longitud necesita? | La serie desde n=1 suma ε. La longitud de la unión no supera esa suma, incluso si hay solapamientos.
Una compañera reparte a cada racional de una lista infinita una cinta de idéntica longitud positiva. ¿Garantiza cubrirlos con suma total menor que 1? | La suma de infinitas longitudes iguales y positivas diverge. Para controlar la suma hay que usar longitudes decrecientes y sumables.
Una cuadrícula dibuja un racional en cada intervalo abierto y concluye que los racionales tienen longitud total uno en [0,1]. ¿Qué dos propiedades distingue un recubrimiento pequeño? | La densidad garantiza presencia en cada intervalo. Al ser numerables se pueden cubrir con intervalos de suma arbitrariamente pequeña, de modo que su medida es cero.
Un equipo usa longitudes ε/4, ε/8, ε/16,… para cubrir una lista de racionales. ¿Se agotará un presupuesto ε? | La suma geométrica es (ε/4)/(1−1/2)=ε/2. Al centrar un intervalo en cada término de la lista cubre todos y todavía sobra la mitad del presupuesto.
`);
tema('nim--positions', `
Hay cinco fichas en una pila. Se pueden retirar una o dos por turno y gana quien retira la última. ¿Qué jugada deja una posición perdedora al rival? | Las posiciones con múltiplos de tres son perdedoras. Retira dos y deja tres. Después de la respuesta del rival podrás completar el grupo de tres.
En un juego finito sin empates, una posición tiene dos movimientos y ambos dejan al rival en posiciones ganadoras. ¿Qué anotarías en la tabla de estrategia? | Es perdedora para quien mueve, porque cualquier elección entrega una posición ganadora al contrario suponiendo juego óptimo.
`, `
En juego normal sin movimientos legales, clasifica la posición terminal para quien debe mover. | Es perdedora: no puede hacer la jugada requerida.
En una pila de seis con retiradas de una a tres fichas y última jugada ganadora, encuentra una jugada a una posición perdedora. | Basta dejar cuatro, múltiplo de cuatro. Se retiran dos fichas.
En un grafo de juego acíclico, ¿cuántas opciones perdedoras para el siguiente jugador bastan para declarar ganadora una posición? | Una sola basta, porque quien mueve puede elegirla aunque las demás den ventaja al rival.
`);
tema('nim--nim', `
En Nim normal hay montones de tamaños 1, 4 y 5. ¿Conviene elegir esa posición para empezar contra alguien que juega óptimamente? | 1 XOR 4 XOR 5=0. Una posición no terminal con suma nim cero es perdedora para quien mueve primero.
Una mesa tiene montones de 2 y 6 fichas. Se puede reducir un solo montón cada turno. ¿Cómo dejarías una posición de dos montones iguales? | Reduce el de 6 a 2 retirando cuatro. Dos montones iguales tienen XOR cero y permiten responder simétricamente.
`);
tema('nim--wythoff', `
En Wythoff normal hay montones de 3 y 3. Se puede retirar de uno solo o la misma cantidad positiva de ambos. ¿Puede ganarse en un turno? | Sí. Retirar tres de cada montón lleva a (0,0) y deja al rival sin jugada.
Dos montones contienen 1 y 2 fichas en Wythoff normal. ¿Por qué quien va a mover carece de jugada ganadora? | Puede dejar un montón vacío y otro no vacío, (1,1) o (0,1). En cada caso el rival puede vaciar la mesa con una sola jugada.
Un tablero permite ir de (4,6) a (2,3) en un solo turno retirando de ambos montones. ¿Respeta la regla de Wythoff? | Se retirarían dos del primero y tres del segundo. Las cantidades deben ser iguales cuando se tocan ambos montones, por lo que la jugada es ilegal.
Un jugador recibe (2,3). ¿Puede dejar la pareja perdedora (1,2) modificando ambos montones? | Retira una ficha de cada uno. La diferencia se conserva y el rival recibe (1,2).
Se propone responder en Wythoff igualando siempre los montones positivos, como en Nim de dos pilas. ¿Qué jugada del rival arruina esa estrategia? | Si quedan (k,k) con k positivo, el rival puede retirar k de ambos en el mismo turno y ganar.
En un tablero de Wythoff se destaca el movimiento diagonal. ¿Qué cantidad entre los tamaños a y b permanece constante en ese movimiento y puede cambiar si se vacía parte de un solo montón? | La diferencia b−a se conserva al restar k a los dos. Reducir solo uno cambia esa diferencia.
`, `
Las parejas perdedoras de Wythoff son (⌊nφ⌋,⌊nφ⌋+n) con φ≈1,618. Calcula la pareja de n=2. | ⌊3,236⌋=3 y el segundo valor es 3+2=5. La pareja es (3,5).
Con la misma fórmula (⌊nφ⌋,⌊nφ⌋+n), calcula la diferencia de componentes para cualquier n natural. | Al restar se cancela la parte entera y queda n.
¿Se puede ir de (5,8) a (3,6) en un turno legal de Wythoff? | Ambas componentes disminuyen en dos. Es una jugada diagonal legal.
De (0,b) con b>0, ¿cuál es la jugada ganadora inmediata bajo la convención normal? | Retirar las b fichas del único montón no vacío. La posición (0,0) es perdedora para quien recibe el turno.
`);
tema('rotation--inertia', `
Dos masas iguales se colocan a distancias r y 2r del eje de una plataforma. Si se pueden tratar como puntos, ¿qué masa aporta más momento de inercia? | La más alejada aporta m(2r)²=4mr², cuatro veces la contribución de la otra.
`, `
Dos masas puntuales m se fijan en extremos opuestos a distancia a del eje. Calcula I. | Cada una aporta ma². La suma es 2ma².
Un cuerpo tiene ICM=0,30 kg·m² y masa 2 kg. Para un eje paralelo a 0,5 m del centro de masa, halla I. | El teorema de ejes paralelos da I=0,30+2×0,5²=0,80 kg·m².
`);
tema('rotation--flywheels', `
Un volante ideal con momento de inercia fijo duplica su velocidad angular. ¿Cómo se compara su energía cinética rotacional con la inicial? | E=Iω²/2. Duplicar ω multiplica la energía por cuatro.
Dos volantes almacenan igual energía. El segundo tiene cuatro veces el momento de inercia. ¿Qué velocidad angular necesita respecto al primero? | Para E fija, ω varía como 1/√I. El segundo necesita la mitad de velocidad angular.
Una máquina entrega 150 J a un volante inicialmente en reposo y las pérdidas suman 30 J. ¿Cuánta energía cinética gana? | El balance da 150−30=120 J de aumento de energía cinética rotacional.
`);
tema('rotation--ladder', `
Una escalera uniforme de peso 200 N descansa sobre suelo horizontal y pared lisa vertical. Sin carga adicional, ¿qué componente vertical de reacción ejerce el suelo? | La pared lisa solo ejerce fuerza horizontal. El suelo debe sostener los 200 N de peso en equilibrio vertical.
Una persona sube por una escalera que permanece en reposo contra una pared lisa. ¿Por qué aumenta la reacción horizontal de la pared conforme la persona se aleja del pie? | El brazo horizontal del peso de la persona crece. Se necesita mayor par opuesto de la reacción de la pared para equilibrarlo.
Una escalera uniforme sin carga forma 45° con el suelo y se apoya en una pared lisa. Si la fricción estática máxima es 0,4 veces la normal del suelo, ¿puede quedar en equilibrio? | El mínimo es μ=1/(2tan45°)=0,5. El máximo de fricción disponible es insuficiente.
Un estudiante calcula los pares de una escalera respecto a su pie. ¿Qué fuerzas de contacto desaparecen de esa ecuación aunque sigan presentes en el balance de fuerzas? | La normal y la fricción del suelo aplicadas en el pie tienen brazo nulo respecto a ese punto.
`, `
Para una escalera uniforme de longitud L y peso W, escribe el brazo del peso respecto al pie cuando forma θ con el suelo. | El peso es vertical y actúa en el centro. Su brazo es la separación horizontal (L/2)cos θ.
Una pared lisa ejerce reacción horizontal H en el extremo de una escalera inclinada a θ. ¿Qué magnitud tiene su par respecto al pie? | El brazo perpendicular es la altura L sen θ. El par es H L sen θ.
Iguala los pares para una escalera uniforme sin persona contra pared lisa. Despeja H. | H L sen θ=W(L/2)cos θ. Así H=(W/2)cot θ.
Si la reacción horizontal de una pared lisa es 60 N y no hay más fuerzas horizontales salvo la fricción del suelo, da la magnitud de esa fricción en reposo. | El equilibrio horizontal exige dos fuerzas iguales y contrarias. La magnitud de la fricción es 60 N.
Una escalera y su carga pesan 500 N. En suelo horizontal y pared lisa, con μs=0,35, calcula la fricción estática máxima. | La normal del suelo es 500 N. La fricción máxima es 0,35×500=175 N.
Usa μmín=1/(2tan θ) para una escalera uniforme sin carga. Si μ=0,5, ¿cuál es el menor θ admisible entre 0° y 90°? | Se exige tan θ≥1. El mínimo es 45°.
`);
tema('voting--methods','',`
Una elección por pluralidad registra 17 primeras preferencias para A, 15 para B y 12 para C. ¿Hay ganador por pluralidad y mayoría absoluta? | A tiene más primeras preferencias. Hay 44 votos y para mayoría absoluta hacen falta más de 22, así que no la alcanza.
Con puntuación Borda 2,1,0 para tres candidatos, calcula los puntos de B en cuatro papeletas A>B>C y tres B>C>A. | B recibe cuatro veces 1 y tres veces 2. Suma 10 puntos.
En una segunda vuelta entre A y B hay 23 papeletas que prefieren A a B y 19 que prefieren B a A. ¿Influye ahora la posición de C en ellas? | Solo importa la comparación relativa A–B de quienes participan. Con esos recuentos gana A por cuatro votos.
`);
tema('voting--paradoxes', `
Tres grupos del mismo tamaño prefieren A>B>C, B>C>A y C>A>B. ¿Puede el comité ordenar a los tres por todas las mayorías por pares? | Dos grupos prefieren A a B, dos B a C y dos C a A. Estas mayorías forman un ciclo, incompatible con un orden colectivo transitivo que las respete todas.
Una ganadora de pluralidad recibió 40 primeras preferencias de 100. ¿Puede perder un duelo directo frente al segundo candidato? | Sí. Si los otros 60 votantes prefieren al segundo frente a ella, perderá 40 a 60 pese a encabezar las primeras preferencias.
Una comisión define vencedor de Condorcet como quien vence a cada rival por mayoría estricta. A empata con B y vence a C. ¿Basta para proclamar a A? | Falta una victoria estricta sobre B. El empate impide cumplir la definición indicada.
`, `
En un ciclo A vence a B, B a C y C a A, ¿hay vencedor de Condorcet entre los tres? | Cada candidato pierde al menos un duelo. Ninguno vence a todos.
¿Cuántos duelos no ordenados hay que comprobar para comparar cuatro candidatos distintos dos a dos? | Se eligen dos de cuatro. Hay 4×3/2=6 duelos.
En un perfil con preferencias estrictas y cinco votantes, ¿puede empatar una comparación entre dos candidatos si todos votan? | No. Los votos se reparten entre dos opciones y su total impar impide repartirlos en dos enteros iguales.
Si A vence 6 a 4 a B y B vence 7 a 3 a C, ¿determinan esos márgenes por sí solos que A vence a C? | No hay transitividad automática de la mayoría. Por ejemplo, tres papeletas A>B>C, tres C>A>B y cuatro B>C>A dan esos márgenes y C vence a A por 7 a 3.
¿Qué exige unanimidad o Pareto para una pareja A,B cuando todos sitúan A por encima de B? | El orden social debe colocar A por encima de B para esa pareja.
Un procedimiento compara A y B solo por cómo cada persona ordena A frente a B. ¿Qué independencia expresa para esa pareja? | Si no cambian esas comparaciones individuales A–B, otras posiciones de C no deben cambiar la comparación colectiva A–B. Es independencia de alternativas irrelevantes.
`);
tema('voting--irv','',`
En la primera ronda de voto alternativo, A tiene 8, B 7 y C 4. Las cuatro papeletas de C sitúan B segundo. ¿Cuál es la siguiente ronda sin papeletas agotadas? | C tiene el menor número y queda eliminado. B pasa a 11 frente a 8 de A y obtiene mayoría de 19 votos.
`);
tema('vectors--arrows', `
Un robot pasa de la baldosa (3,−1) a la baldosa (−2,5). ¿Qué flecha de desplazamiento registrarías sin mencionar la posición de partida? | Resta inicio a final por componentes. El desplazamiento es (−5,6), cinco unidades a la izquierda y seis hacia arriba.
`);
tema('vectors--adding','',`
Halla w para que (4,−3)+w=(−1,2). | Resta el primer vector de la suma: w=(−1−4,2−(−3))=(−5,5).
`);
tema('vectors--dot-product', `
Una maleta se desplaza 3 m horizontalmente mientras una fuerza de 10 N tira a 60° respecto al desplazamiento. ¿Qué trabajo realiza esa fuerza? | El producto escalar da W=10×3×cos60°=15 J.
Un vagón se mueve al este y recibe una fuerza hacia el norte. ¿Qué trabajo instantáneo aporta esa fuerza durante un pequeño desplazamiento puramente oriental? | Fuerza y desplazamiento son perpendiculares. Su producto escalar es cero.
Un dron avanza según d=(2,1) m y una fuerza constante es F=(−1,3) N. ¿Ayuda esa fuerza a aumentar la energía cinética mediante trabajo positivo en ese tramo? | F·d=−2+3=1 J. La aportación de esa fuerza es positiva, aunque el efecto total dependerá de las demás.
Una cámara mira en la dirección unitaria (0,1). Un punto está en la dirección v=(3,−4) desde la cámara. ¿Queda delante según la prueba de proyección con signo? | El producto v·(0,1)=−4 es negativo. Queda en el semiplano posterior.
Un técnico proyecta la velocidad (6,2) m/s sobre la dirección unitaria (1,0) de un carril. ¿Qué lectura obtiene? | La componente con signo es (6,2)·(1,0)=6 m/s. La componente perpendicular no contribuye.
Dos perfiles de preferencia se representan por vectores unitarios. Su producto escalar es −0,5. ¿El ángulo entre ellos es agudo u obtuso? | Para vectores unitarios el producto es el coseno del ángulo. Un coseno negativo indica un ángulo obtuso, en este caso 120°.
`);
tema('vectors--matrices', `
Un programa lleva el vector horizontal unitario a (2,1) y el vertical unitario a (0,3) mediante una transformación lineal. ¿Qué píxel corresponde al vector (3,2)? | Por linealidad combina tres veces la primera imagen con dos veces la segunda. Obtiene (6,3)+(0,6)=(6,9).
`);
tema('vectors--cross', `
Un panel rectangular tiene dos aristas perpendiculares de 2 m y 5 m en el plano horizontal. ¿Qué describe el módulo del producto vectorial de sus aristas? | Es el área del paralelogramo, aquí 2×5=10 m². El vector resultante es perpendicular al panel.
Una fuerza de 6 N se aplica perpendicularmente al extremo de una llave de 0,25 m. ¿Qué magnitud de momento produce? | El momento es r⃗×F⃗ y su módulo vale rF sen90°=1,5 N·m.
Un diseñador intercambia el orden de dos aristas al calcular la normal exterior de un triángulo. ¿Qué le pasa a la dirección de la normal? | El producto vectorial cambia de signo al intercambiar sus factores. La orientación se invierte, aunque el área calculada con el módulo no cambie.
Dos rieles tienen direcciones u=(1,2,3) y v=(2,4,6). ¿Serviría u×v para definir una normal unitaria? | v es múltiplo de u. El producto es cero y no puede normalizarse para obtener una dirección.
`);
tema('thermochem--bonds', `
Una clase usa la estimación ΔH≈energía de enlaces rotos menos energía de enlaces formados. Si romper requiere 840 kJ/mol y formar libera 950 kJ/mol, ¿qué indica el signo? | ΔH≈840−950=−110 kJ/mol. La estimación describe un proceso exotérmico.
Dos tablas de energías medias de enlace dan resultados ligeramente distintos para una misma reacción. ¿Por qué una estimación con promedios no tiene que reproducir la entalpía exacta? | Las energías de enlace dependen del entorno molecular. Un promedio de muchas moléculas pierde parte de esa información y se refiere habitualmente a especies gaseosas.
Un cartel atribuye la liberación de calor de una reacción a que romper enlaces libera energía. ¿Qué etapa del balance debe corregirse? | Romper un enlace requiere energía. La reacción libera calor si formar los enlaces de los productos libera más de lo invertido en romper los iniciales.
`);
tema('thermochem--formation', `
Una tabla asigna ΔHf°=0 al O₂ gaseoso en su estado estándar de referencia. ¿Puede concluir el lector que romper su enlace no cuesta energía? | El cero es una referencia de formación del elemento en ese estado. La disociación en átomos es otro proceso y requiere energía.
Un museo escribe la formación estándar del agua líquida produciendo dos moles de H₂O. ¿Qué ajuste exige la definición de entalpía molar de formación? | Debe referirse a un mol de compuesto: H₂(g)+½O₂(g)→H₂O(l). Si se escriben dos moles, el cambio total de entalpía se duplica.
En una reacción A→B, ambas especies tienen el mismo coeficiente y ΔHf° de −15 y −46 kJ/mol, respectivamente. ¿Qué cambio estándar se espera por mol de reacción? | Resta la suma de reactivos a la de productos: −46−(−15)=−31 kJ/mol de reacción.
Una hoja sustituye sin aviso el dato de H₂O(l) por el de H₂O(g). ¿Por qué puede cambiar la predicción de entalpía de reacción? | Son estados físicos diferentes. La diferencia entre sus entalpías de formación incluye la vaporización a la temperatura considerada.
`);
tema('thermochem--entropy', `
Un juego permite cuatro microestados equiprobables para una configuración y dieciséis para otra. ¿Cuál tiene mayor entropía de Boltzmann y por cuánto? | S=kB ln Ω. La segunda supera a la primera en kB ln(16/4)=kB ln 4.
Un gas ideal se expande isotérmicamente al doble de volumen en un recipiente. ¿Qué signo tiene el cambio de entropía del gas? | El espacio disponible aumenta. Para n moles ΔS=nR ln 2, que es positivo.
Un bloque caliente cede una pequeña cantidad Q a un foco más frío. ¿Por qué puede aumentar la entropía total aunque disminuya la del cuerpo caliente? | Para focos de temperaturas casi constantes, los cambios son −Q/Tcaliente y +Q/Tfrío. El segundo tiene mayor magnitud y la suma es positiva.
Una sustancia pura funde reversiblemente a 300 K absorbiendo 6,0 kJ/mol. ¿Cuánto cambia su entropía molar? | En la transición reversible ΔS=Qrev/T=6000/300=20 J/(mol·K).
Un informe deduce que cualquier proceso con ΔS del sistema negativa está prohibido. ¿Qué frontera del balance conviene ampliar? | La segunda ley se aplica a sistema más entorno aislado en conjunto. La disminución del sistema es compatible con un aumento igual o mayor en el entorno.
`);
tema('waveoptics--singleslit', `
Una pantalla lejana registra la difracción de una rendija. Si la anchura se reduce a la mitad con la misma luz, ¿qué ocurre con el ancho del máximo central para ángulos pequeños? | Los primeros mínimos satisfacen θ≈λ/a. Al reducir a a/2 se duplica el ángulo y también el ancho central aproximado en la misma pantalla.
Dos haces de 450 y 600 nm atraviesan la misma rendija. ¿Cuál tiene el primer mínimo más lejos del centro de la pantalla en régimen de Fraunhofer? | Para el primer mínimo, sen θ=λ/a. La mayor longitud de onda corresponde a un ángulo mayor, siempre que el mínimo exista.
Un alumno marca el centro como mínimo de orden cero porque a sen θ=0 en θ=0. ¿Qué observará en una rendija uniformemente iluminada? | En el eje las contribuciones de la rendija llegan en fase y forman el máximo central. La regla de mínimos usa órdenes enteros no nulos.
`, `
Una rendija de 0,20 mm recibe luz de 500 nm. Estima la posición del primer mínimo en una pantalla a 2 m para ángulos pequeños. | y≈Lλ/a=2×5×10⁻⁷/(2×10⁻⁴)=0,005 m, es decir, 5 mm desde el centro.
`);
tema('waveoptics--newton-rings', `
En anillos de Newton observados por reflexión con una película de aire y contacto ideal en el centro, ¿por qué puede verse oscuro el centro? | En la película de espesor cero no hay diferencia geométrica de camino. Una de las reflexiones introduce una inversión de fase y las contribuciones interfieren destructivamente.
Una lente plano-convexa de radio de curvatura R se reemplaza por otra de radio 4R conservando λ y el orden del anillo oscuro en aire. ¿Cómo cambia su radio? | rₘ=√(mλR). Multiplicar R por cuatro duplica el radio del anillo.
Una cámara ve que los anillos oscuros contiguos se aproximan entre sí hacia fuera. ¿Se deduce que su orden deja de avanzar de uno en uno? | El orden sigue aumentando de uno en uno. Como r crece con √m, los incrementos de r disminuyen, mientras los de r² son constantes.
Dos imágenes con la misma lente y el mismo orden oscuro en aire usan luz de 400 y 625 nm. ¿Qué factor tienen los radios de la segunda respecto a la primera? | El radio escala con √λ. La razón √(625/400)=25/20=1,25.
`, `
Si rₘ²=mλR para anillos oscuros ideales en aire, despeja λ usando dos órdenes consecutivos. | Resta rₘ₊₁²−rₘ²=λR. Por tanto λ=(rₘ₊₁²−rₘ²)/R.
`);
tema('automata--elementary', `
Un tablero elemental binario actualiza cada celda usando izquierda, centro y derecha. ¿Cuántas filas debe tener la tabla para cubrir todas las vecindades posibles? | Cada una de tres posiciones toma dos valores. Hay 2³=8 vecindades y se necesita una salida para cada una.
Una alumna recorre la fila de izquierda a derecha y usa vecinos ya actualizados para calcular la celda siguiente. ¿Coincide esto con la evolución síncrona habitual? | En la evolución síncrona todas las salidas se calculan sobre la misma fila anterior. Conviene guardarlas en una fila separada y sustituirlas al terminar.
Dos simulaciones de la misma regla finita difieren solo cerca de los extremos. Una enlaza ambos extremos y la otra deja ceros fuera. ¿Qué decisión explica la diferencia? | Las condiciones de borde cambian la vecindad de las celdas extremas y, con el tiempo, pueden propagar diferencias hacia el interior.
`, `
¿Cuántas reglas distintas asignan un bit de salida a cada vecindad binaria de tres celdas? | Hay ocho entradas y dos posibles salidas por entrada. El número de tablas es 2⁸=256.
Si la salida es siempre igual al bit central, ¿qué le ocurre a una fila cualquiera tras dos pasos síncronos? | La primera actualización copia cada celda y la segunda hace lo mismo. La fila permanece idéntica.
En un autómata de radio uno, ¿a qué distancia máxima puede influir una modificación local tras cuatro pasos síncronos? | La influencia avanza como máximo una posición por paso. En cuatro pasos alcanza a lo sumo cuatro posiciones a cada lado.
`);
tema('automata--rule30', `
En una ficha, la regla 30 está escrita como 00011110 para las vecindades 111,110,101,100,011,010,001,000 en ese orden. ¿Qué salidas corresponden a 100 y 110? | Lee la cuarta y la segunda cifra, respectivamente. Para 100 sale 1 y para 110 sale 0.
Un monitor usa una única celda 1 sobre un fondo de ceros infinito. Con regla 30, las vecindades 001,010,100 producen 1 y 000 produce 0. ¿Qué se ve tras un paso? | Solo la celda inicial y sus dos vecinas tienen alguna de las tres vecindades activas. La nueva fila contiene tres unos contiguos rodeados de ceros.
`);
tema('circular--artificial-gravity', `
Una maqueta de estación gira a velocidad angular constante. Un sensor está a 2 m del eje y otro a 5 m. ¿Qué razón guardan sus aceleraciones centrípetas? | Como a=ω²r, la del sensor exterior es 5/2 veces la del interior.
Una estación ideal aumenta cuatro veces su radio y quiere conservar la misma aceleración en el borde. ¿Qué ajuste de velocidad angular necesita? | Como ω=√(a/r), al cuadruplicar r debe reducir ω a la mitad.
`);
tema('circular--conical', `
Un péndulo cónico gira en un círculo horizontal. ¿Qué componente de la tensión compensa el peso y cuál cambia la dirección del movimiento? | La componente vertical equilibra mg. La horizontal apunta al centro y proporciona la fuerza centrípeta.
Una bola de peso 6 N gira con su cuerda a 60° de la vertical, sin subir ni bajar. ¿Qué tensión ideal marca la cuerda? | T cos60°=6 N. Como el coseno es 1/2, la tensión es 12 N.
Una fotografía muestra el mismo ángulo de inclinación en dos péndulos cónicos de masas distintas y con igual radio. ¿Necesitan la misma rapidez bajo la misma gravedad? | Al dividir las ecuaciones de fuerza se obtiene tan θ=v²/(rg). La masa se cancela y la rapidez requerida coincide.
`, `
Combina T sen θ=mv²/r y T cos θ=mg para despejar v. | Divide ambas ecuaciones y obtén tan θ=v²/(rg). La rapidez es √(rg tan θ).
Un péndulo cónico de longitud L se inclina θ desde la vertical. Expresa el radio horizontal. | La proyección horizontal de la cuerda mide r=L sen θ.
`);
tema('epidemics--threshold', `
En un modelo poblacional homogéneo de aula, R₀=2 y la fracción susceptible es 0,4. Con Re=R₀S/N, ¿la variable de casos activos crece o decrece al principio de ese escenario? | El número efectivo del modelo es 2×0,4=0,8. Al ser menor que uno, el compartimento activo disminuye en la dinámica media indicada.
Dos gráficas de un modelo SIR muestran Re=1,3 y Re=0,7 en un instante con casos activos. ¿En cuál es positiva la pendiente instantánea de I si las demás hipótesis del modelo se cumplen? | En el SIR homogéneo, el signo de la pendiente de I corresponde a Re−1. Es positivo en la primera y negativo en la segunda.
Un curso usa R₀=4 en un modelo homogéneo simple y mantiene f como fracción susceptible. ¿Para qué valor de f se sitúa exactamente en el umbral Re=1? | En este modelo Re=4f. La igualdad ocurre en f=1/4. Es una propiedad del modelo bajo mezcla homogénea, no una previsión individual.
`);
tema('epidemics--endemic', `
Una gráfica poblacional estilizada muestra un número positivo y constante en el compartimento activo. ¿Implica eso que nadie entra ni sale del compartimento? | En un equilibrio endémico los flujos de entrada y salida se compensan. Ambos pueden ser distintos de cero mientras el total permanece constante.
Una simulación SIR cerrada tiene inmunidad permanente y ninguna reposición de susceptibles. ¿Puede sostener indefinidamente un equilibrio con I positivo y transmisiones que consumen susceptibles? | Cada nueva transmisión reduce S sin un flujo de reposición. Un estado permanente con ese consumo y con todos los compartimentos constantes es incompatible con estas ecuaciones.
En un equilibrio poblacional estilizado salen 14 individuos por semana del compartimento activo y no hay otros flujos aparte de entradas y salidas. ¿Qué flujo de entrada presupone la gráfica horizontal de I? | Para que el cambio neto sea cero deben entrar también 14 por semana. Describe un balance de compartimentos y no identifica qué individuo cambia de estado.
`);
tema('relatividad-general--mareas', `
Dos masas en caída libre siguen trayectorias inicialmente paralelas cerca de un planeta. Una caída de laboratorio elimina la lectura de peso local, pero cambia su separación. ¿Qué mide ese cambio relativo? | Mide el efecto de marea, debido a la diferencia espacial del campo. Elegir un marco local en caída libre no elimina las diferencias sobre una extensión finita.
Dos sondas separadas radialmente comparan aceleraciones gravitatorias de magnitudes 9,000 y 8,998 m/s², ambas hacia el planeta. ¿Cuál es la magnitud de la diferencia local registrada? | Resta las aceleraciones en el mismo eje y sentido. La magnitud de la diferencia es 0,002 m/s², no el promedio de ambas.
Un equipo reduce a la mitad la separación entre dos sensores en una región con gradiente aproximadamente uniforme. ¿Cómo cambiará la diferencia de aceleración medida? | A primer orden, Δa≈(da/dr)Δr. Con el gradiente fijo, reducir Δr a la mitad también reduce a la mitad la diferencia.
`);
tema('relatividad-general--metrica', `
Un reloj en reposo en un laboratorio inercial registra 5 µs entre dos sucesos que ocurren junto a él. Otro observador les asigna posiciones diferentes. ¿Qué intervalo mide directamente el reloj que estuvo presente en ambos? | Mide el tiempo propio de su trayectoria entre los dos sucesos. Otros marcos pueden asignar un tiempo coordenado diferente conservando el intervalo espaciotemporal.
`, `
Con la convención ds²=c²dt²−dx² en una dirección espacial, evalúa ds² para dx=c dt. | Sustituir da c²dt²−c²dt²=0. La separación es nula, como para un rayo de luz en el vacío en coordenadas inerciales.
`);
tema('relatividad-general--relojes','',`
En un campo débil estático, dos relojes estacionarios difieren en potencial ΔΦ=Φalto−Φbajo>0. Usando Δritmo/ritmo≈ΔΦ/c², ¿qué signo tiene el adelanto del reloj alto? | La fracción es positiva. En esta aproximación, el reloj a mayor potencial acumula más tiempo propio para la comparación indicada.
`);
tema('curves--brachistochrone', `
Dos carriles sin rozamiento parten y terminan en los mismos puntos a distintas alturas. ¿Por qué el carril más corto no tiene por qué dar el viaje más rápido para una cuenta que parte del reposo? | La rapidez depende de la caída vertical acumulada. Un camino inicialmente más empinado puede ganar rapidez antes y compensar una longitud mayor.
Un museo presenta la cicloide como solución de la braquistócrona clásica. ¿Qué hipótesis cambian si la cuenta rueda con rozamiento disipativo considerable en vez de deslizar sin pérdidas? | Cambia la relación de energía que determina la rapidez a cada altura. El resultado clásico supone gravedad uniforme y deslizamiento sin disipación, por lo que requiere un nuevo modelo para esas pérdidas.
`);
tema('curves--width', `
Un rodillo convexo de ancho constante mide 8 cm entre dos tablas paralelas en cualquier orientación. ¿Debe ser un círculo? | Hay figuras convexas no circulares de ancho constante, como el triángulo de Reuleaux. La separación constante no fija una forma circular.
Un fabricante compara un círculo y una figura convexa de Reuleaux con el mismo ancho w. ¿Qué afirma el teorema de Barbier sobre la longitud del borde? | Ambos perímetros son πw. La igualdad de perímetro no afirma que sus áreas o curvaturas sean iguales.
Una plantilla triangular ordinaria queda atrapada entre dos guías paralelas al girar. ¿Cómo comprobarías si tiene ancho constante sin medir desde un centro supuesto? | En cada orientación se mide la distancia perpendicular entre las dos rectas paralelas de apoyo. Si alguna pareja da una distancia distinta, el ancho no es constante.
`);
tema('optimization--knapsack', `
Una mochila admite 5 kg. Hay un objeto indivisible de 3 kg y valor 7, y dos de 2,5 kg y valor 5 cada uno. ¿Conviene elegir primero el objeto de mayor valor por sí solo? | El de 3 kg deja 2 kg, insuficientes para los demás, y da valor 7. Los dos pequeños caben juntos y dan 10. En la variante indivisible, el mayor valor individual no asegura el óptimo.
Un transporte admite 6 kg y solo hay una copia de cada paquete. A pesa 6 kg y vale 10, B pesa 4 kg y vale 8 y C pesa 2 kg y vale 5. ¿Qué combinación maximiza el valor? | B+C pesa 6 kg y vale 13, más que A. Cualquier combinación con A y otro objeto excede la capacidad.
`, `
En mochila 0–1, formula la decisión para un objeto de peso w y valor v cuando la capacidad c≥w. | El óptimo tras considerar el objeto es el máximo entre el óptimo anterior a capacidad c y v más el óptimo anterior a capacidad c−w. Ambas ramas usan el estado anterior para no repetirlo.
Tres objetos indivisibles pueden incluirse o excluirse independientemente. ¿Cuántos subconjuntos debe considerar una búsqueda exhaustiva antes de filtrar por peso? | Cada objeto tiene dos estados. Hay 2³=8 subconjuntos, incluido el vacío.
`);
tema('units--sigfigs', `
Una balanza muestra 2,030 g. ¿Qué informa el último cero al escribir la lectura tal como aparece en la pantalla? | Es una posición decimal registrada y cuenta como cifra significativa. La lectura tiene cuatro cifras significativas.
Un catálogo redondea una longitud de 0,004786 m a dos cifras significativas. ¿Qué valor debe imprimir? | Las primeras cifras significativas son 4 y 7. La siguiente es 8 y redondea el 7 a 8. Queda 0,0048 m.
Una regla produce 12,4 cm y otra 0,36 cm. Usando la regla escolar de redondear una suma al decimal menos preciso, ¿qué total publicarías? | La suma sin redondear es 12,76 cm. La primera lectura llega a décimas, así que se publica 12,8 cm.
`);
tema('flight--propulsion','',`
En el modelo ideal de chorro con caudales iguales a la entrada y la salida y sin término de presión, calcula T para ṁ=8 kg/s y aumento de rapidez de 15 m/s. | T=ṁΔv=8×15=120 N.
Si la eficiencia propulsiva ideal es η=2/(1+vⱼ/v), evalúala para vⱼ=3v con v>0. | η=2/(1+3)=1/2, o 50 %.
En el modelo T=ṁΔv, ¿qué cambio de caudal mantiene T si Δv se reduce a la mitad? | El producto debe ser constante. Se duplica el caudal másico.
`);
tema('solids--euler-formula', `
Una maqueta convexa sin agujeros tiene 8 vértices y 12 aristas. ¿Cuántas caras debe anotar el museo? | Por V−E+F=2, resulta F=2−8+12=6.
Una alumna divide una cara cuadrilateral de un poliedro convexo trazando una diagonal entre vértices existentes. ¿Cambia V−E+F? | V permanece, E aumenta en uno y F también aumenta en uno. Los cambios se cancelan.
`);
tema('sampling--filters', `
Un registrador reemplaza tres mediciones consecutivas 2, 11 y 2 por su media para suavizar un pico. ¿Qué valor muestra en el centro y qué detalle queda atenuado? | La media es (2+11+2)/3=5. La lectura extrema baja de 11 a 5 y pierde parte de su contraste, incluso si el pico era una señal real.
`);
