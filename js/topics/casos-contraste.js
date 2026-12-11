export const casosContraste = {
  "algebra/patterns": {
    "pregunta": "Una fila de cuadrados hechos con palillos comparte el lado entre vecinos. Solo se dispone de 41 palillos. ¿Pueden usarse todos en una sola fila sin partir ninguno?",
    "solucion": "El primer cuadrado usa cuatro y cada nuevo agrega tres. Para n cuadrados hacen falta 3n+1. Como 41−1 no es múltiplo de tres, no se puede.",
    "variante": "Cambio de condiciones"
  },
  "geometry/angles-lines": {
    "pregunta": "Dos rectas se cortan. Un rayo divide uno de los ángulos en partes de 27° y 34°. ¿Cuánto mide cada uno de los otros tres ángulos originales?",
    "solucion": "El ángulo dividido mide 61°. Su opuesto también mide 61° y cada vecino mide 180°−61°=119°.",
    "variante": "Cambio de condiciones"
  },
  "coding/conditions": {
    "pregunta": "Una caja automática cobra 5 € de envío para pedidos por debajo de 30 € y cero a partir de 30 €. Al probar 29,99 €, 30 € y 30,01 €, ¿qué tres cargos comprobarías?",
    "solucion": "5 €, 0 € y 0 €. La igualdad pertenece al tramo de envío gratuito. Estas entradas distinguen un error en el límite de un error en todo el tramo.",
    "variante": "Cambio de condiciones"
  },
  "circles/tangents": {
    "pregunta": "Desde P salen dos segmentos tangentes a una misma circunferencia, hasta A y B. PA mide 7 cm. Se afirma que el perímetro del triángulo PAB es siempre 21 cm. ¿Qué puedes concluir?",
    "solucion": "PB también mide 7 cm por igualdad de tangentes desde P. El lado AB depende del ángulo y del radio. Sin más datos el perímetro es 14+AB, que no tiene por qué ser 21.",
    "variante": "Cambio de condiciones"
  },
  "graphs/shortest": {
    "pregunta": "Una red tiene enlaces AB=1, BD=12, AC=4 y CD=4. Solo existen esos cuatro enlaces. Alguien toma siempre el enlace más corto que sale de A. ¿Minimiza así la distancia hasta D?",
    "solucion": "La ruta por B suma 13 y la ruta por C suma 8. Escoger el enlace inicial más corto no minimiza necesariamente la ruta completa.",
    "variante": "Cambio de condiciones"
  },
  "graphs/coloring": {
    "pregunta": "Cinco localidades forman un anillo de carreteras sin diagonales. Se quiere asignar un color por localidad de modo que cada carretera una colores distintos. ¿Bastan dos colores?",
    "solucion": "Al alternarlos, la quinta localidad queda del mismo color que la primera y son vecinas. Hacen falta tres; por ejemplo A,B,A,B,C.",
    "variante": "Cambio de condiciones"
  },
  "graphs/hamilton": {
    "pregunta": "Un grafo en estrella tiene un centro y cuatro hojas, cada una unida solo al centro. ¿Existe una ruta cerrada que visite una sola vez cada vértice antes de regresar al inicial?",
    "solucion": "No. En un ciclo cada vértice visitado necesita dos aristas incidentes distintas. Cada hoja tiene grado uno.",
    "variante": "Cambio de condiciones"
  },
  "fractals/self-similar": {
    "pregunta": "Una figura se reemplaza en cada paso por tres copias a escala 1/2 sin solaparse en área. Tras dos pasos, ¿qué fracción del área inicial ocupa el conjunto?",
    "solucion": "Cada copia ocupa un cuarto y hay tres. En cada paso queda 3/4 del área anterior. Después de dos, quedan 9/16.",
    "variante": "Cambio de condiciones"
  },
  "groups/symmetries": {
    "pregunta": "Un rectángulo con lados diferentes lleva una marca en el centro de su lado superior. ¿Qué simetrías del rectángulo conservan además la marca?",
    "solucion": "La identidad y la reflexión en el eje que atraviesa la marca y el centro. El giro de 180° y la otra reflexión llevan la marca al lado opuesto.",
    "variante": "Cambio de condiciones"
  },
  "markov/matrices": {
    "pregunta": "Una máquina tiene estados A y B. Desde A va a B con probabilidad 0,3 y desde B va a A con 0,6. Si al inicio la mitad de las máquinas está en cada estado, ¿qué fracción se espera en A al siguiente instante?",
    "solucion": "Permanece en A el 70 % de la primera mitad y llega a A el 60 % de la segunda. La fracción esperada es 0,35+0,30=0,65.",
    "variante": "Cambio de condiciones"
  },
  "markov/text": {
    "pregunta": "En un modelo de palabras, después de «el» siempre puede venir «gato» o «perro». Un compañero dice que, como hay dos opciones, «gato» debe tener probabilidad 1/2. ¿Se deduce?",
    "solucion": "No. La lista de opciones no fija sus pesos. Son compatibles tanto probabilidades 0,5 y 0,5 como 0,9 y 0,1. Hacen falta frecuencias o probabilidades de transición.",
    "variante": "Cambio de condiciones"
  },
  "bonding/multiple": {
    "pregunta": "Dos átomos en un dibujo de Lewis comparten tres pares de electrones. Un compañero dice que el enlace reúne tres electrones. ¿Cuántos hay en la zona compartida?",
    "solucion": "Seis electrones. Cada par contiene dos, de modo que un enlace triple representa tres pares compartidos.",
    "variante": "Cambio de condiciones"
  },
  "organic/skeletal": {
    "pregunta": "Un dibujo esquelético muestra una cadena abierta, sin ramificaciones ni heteroátomos, con cuatro segmentos rectos unidos sucesivamente. ¿Cuántos carbonos se representan?",
    "solucion": "Cinco. Se cuentan ambos extremos y los tres vértices interiores; el número de segmentos cuenta los enlaces entre carbonos.",
    "variante": "Cambio de condiciones"
  },
  "organic/naming": {
    "pregunta": "Una cadena lineal de seis carbonos lleva un metilo en el segundo carbono contado desde un extremo. ¿Representan 2-metilhexano y 5-metilhexano dos estructuras diferentes en este caso?",
    "solucion": "No. Se ha numerado la misma estructura desde extremos opuestos. Para el nombre se escoge el localizador más bajo, 2.",
    "variante": "Cambio de condiciones"
  },
  "organic/functional": {
    "pregunta": "Un dibujo contiene un oxígeno unido por enlaces simples a dos carbonos y ningún enlace O–H. ¿Es suficiente para llamar alcohol al compuesto por ese oxígeno?",
    "solucion": "No. Un alcohol requiere un grupo OH unido al carbono adecuado. El fragmento C–O–C descrito puede corresponder a un éter.",
    "variante": "Cambio de condiciones"
  },
  "mechanisms/synthesis": {
    "pregunta": "Un esquema de conectividad muestra al principio y al final el mismo número de átomos de carbono y oxígeno. ¿Basta esa coincidencia para afirmar que ambos dibujos representan la misma molécula?",
    "solucion": "No. Conservar los conteos no garantiza que coincidan los enlaces ni la disposición espacial. Hay que comparar la conectividad y, cuando corresponda, la estereoquímica.",
    "variante": "Cambio de condiciones"
  },
  "spectroscopy/solve": {
    "pregunta": "Un informe solo aporta la fórmula C₂H₆O y propone etanol como única respuesta posible. ¿Qué parte del informe está justificada?",
    "solucion": "La fórmula es compatible con etanol, pero también con dimetiléter. Hace falta evidencia estructural adicional, por ejemplo una señal compatible con O–H interpretada junto con otras observaciones.",
    "variante": "Cambio de condiciones"
  },
  "spacetime/diagrams": {
    "pregunta": "En un diagrama donde el eje horizontal mide años luz y el vertical años, dos eventos están en (0,0) y (3,5) en el mismo marco. ¿Puede un reloj que viaje a velocidad constante pasar por ambos eventos? ¿Qué rapidez necesitaría?",
    "solucion": "Necesitaría 3 años luz en 5 años, una rapidez de 0,6c. Es inferior a c, de modo que un reloj material ideal puede pasar por ambos eventos.",
    "variante": "Lectura de coordenadas"
  }
};
