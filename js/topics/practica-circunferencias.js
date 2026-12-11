function leer(texto){
  return texto.trim().split('\n').map(line=>{const [pregunta,solucion]=line.split('|');return {pregunta,solucion};});
}
export const tresPuntos={
  'Problemas con enunciado':leer(`
Una plaza redonda pasa por tres mojones (0,0), (8,0) y (0,6), en metros. ¿Dónde está el centro y cuánto mide el radio?|Los dos primeros puntos obligan a que el centro tenga x=4. El primero y el tercero obligan a y=3. La distancia desde (4,3) al origen es 5 m.
Dos árboles están en (−3,0) y (3,0). ¿Basta para decidir dónde colocar un aspersor equidistante de ambos?|El aspersor puede estar en cualquier punto (0,t). Por ejemplo, (0,0) queda a 3 unidades de ambos y (0,4) a 5. Hace falta otra condición independiente.
Un arco de puente pasa por (−4,0), (0,2) y (4,0). ¿Está su centro por encima de la calzada y=0?|Por simetría está en (0,k). Las distancias al cuadrado son 16+k² y (2−k)². Igualarlas da k=−3. El centro queda por debajo y el radio vale 5.
Una antena debe quedar a igual distancia de tres estaciones de una vía recta, en los kilómetros 1, 4 y 9. ¿Puede instalarse en algún punto del plano?|La mediatriz del tramo de 1 a 4 pasa por el km 2,5. La del tramo de 4 a 9 pasa por el km 6,5. Ambas son perpendiculares a la vía y distintas. No se cortan.
Una excavación encuentra marcas en (1,1), (7,1) y (4,4). ¿Cuál fue el diámetro de la rueda que dejó las tres marcas?|El centro tiene x=4. Si es (4,k), iguala 9+(k−1)²=(k−4)². Sale k=1. El radio es 3 y el diámetro es 6.
Tres boyas están en (0,0), (4,0) y (0,4). Una cuarta aparece en (4,4). ¿Encaja en el mismo borde circular?|El centro fijado por las tres primeras es (2,2), con radio al cuadrado 8. Para la cuarta se obtiene (4−2)²+(4−2)²=8. Sí encaja.
En un mapa, tres puntos de una rotonda determinan un radio de 3 cm. La escala es 1:500. ¿Cuánto mide el perímetro real?|El radio real mide 1500 cm, es decir, 15 m. La longitud del borde es 2πr=30π m. La escala se aplica a longitudes.
Un topógrafo registra (2,0), (2,0) y (0,2) como tres marcas del borde. ¿Puede certificar un centro único?|Hay solo dos lugares distintos. (0,0) y (2,2) distan 2 unidades de ambos. Existen infinitos centros sobre la mediatriz.
Una moneda pasa por (0,0), (4,0) y (2,2). Tras moverla 5 unidades a la derecha y una hacia abajo, ¿cuál es su nueva ecuación?|El centro original es (2,0) y el radio es 2, como se comprueba con las tres distancias. El centro nuevo es (7,−1). La ecuación es (x−7)²+(y+1)²=4.
Un arco pasa por (−1,0) y (1,0). La altura medida en el centro del tramo cambia de 1 a 0,1. ¿En qué caso es mayor el radio?|Para la altura h, el centro (0,k) cumple 1+k²=(h−k)² y k=(h²−1)/(2h). Para h=1 sale radio 1. Para h=0,1 sale k=−4,95 y radio 5,05. El segundo arco es más plano.
`),
  'Ejercicios formales':leer(`
Halla la circunferencia por (5,0), (0,5) y (−5,0).|Los extremos horizontales sitúan el centro sobre x=0. Igualar distancias a (5,0) y (0,5) da y=0. La ecuación es x²+y²=25.
Obtén la mediatriz de A=(2,−1) y B=(2,5).|El punto medio es (2,2). AB es vertical, así que su mediatriz es la horizontal y=2.
Para A=(1,1), B=(5,3), escribe una condición lineal sobre el centro (h,k).|(h−1)²+(k−1)²=(h−5)²+(k−3)². Al cancelar cuadrados queda 8h+4k=32, o 2h+k=8.
Determina D, E y F si x²+y²+Dx+Ey+F=0 pasa por (0,0), (2,0) y (0,6).|El origen da F=0. Los otros puntos dan 4+2D=0 y 36+6E=0. Así D=−2 y E=−6.
Recupera centro y radio de x²+y²−6x+4y−12=0.|Completa cuadrados: (x−3)²+(y+2)²=12+9+4=25. Centro (3,−2) y radio 5.
¿Son concíclicos (0,0), (6,0), (0,8) y (7,7)?|Los tres primeros dan centro (3,4) y radio 5. El último punto dista √(4²+3²)=5. Sí.
Para qué t determinan (0,0), (2,2) y (3,t) una circunferencia única?|Los dos primeros definen la recta y=x. El tercero sale de ella precisamente cuando t≠3. En esos casos hay tres puntos distintos no alineados.
Halla el centro por (1,2), (4,3) y (2,5).|Al igualar distancias al primer punto resultan 3h+k=10 y h+3k=12. Resolviendo, h=9/4 y k=13/4. Los tres cuadrados de distancia valen 25/8.
¿Cuándo tiene exactamente tres soluciones distintas en x la condición (x,0) perteneciente a una misma circunferencia?|Nunca. Al sustituir y=0 en la ecuación de una circunferencia se obtiene una cuadrática mónica en x. Tiene como máximo dos raíces reales distintas.
Deriva el radio de la circunferencia que pasa por (−a,0), (a,0) y (0,b), con a>0, b>0.|El centro es (0,k). De a²+k²=(b−k)² resulta k=(b²−a²)/(2b). El radio b−k=(a²+b²)/(2b), positivo bajo las hipótesis.
`)
};
