import { talleres0 } from './examen-talleres-0.js';
import { talleres1 } from './examen-talleres-1.js';

const finalesDeTaller=new Map();
for (const [clave,problema] of Object.entries({...talleres0,...talleres1})) {
  const [curso,leccion]=clave.split('/');
  if (!finalesDeTaller.has(curso)) finalesDeTaller.set(curso,[]);
  finalesDeTaller.get(curso).push({...problema,leccion});
}

// La clave de cada variante procede del banco editorial del curso.
const leccionesPorVariante = {
  "antes-de-contar": {"Criterio doble":"unidad-1","Cardinalidad":"unidad-3","Ordinal y cero":"unidad-4","Parte oculta":"unidad-5","Patrón":"unidad-6","Medición":"unidad-7"},
  "aritmetica-primaria": {"Inicio":"unidad-1","Igualación":"unidad-2","Capacidad":"unidad-4","Combinaciones":"unidad-5","Dato ausente":"problemas-de-transferencia"},
  "decimal-medida": {"Cero interior":"unidad-1","Dinero":"unidad-2","Superficie":"unidad-3","Volumen inverso":"unidad-3","Duración":"unidad-4"},
  "unidad-fracciones": {"Entero desconocido":"unidad-1","Suma de medidas":"unidad-2","Cuántos grupos":"unidad-3","Cambio de unidad de referencia":"unidad-1","Parte de resto":"problemas-de-transferencia"},
  "aritmetica-divisibilidad": {"Grupos máximos":"unidad-1","Primer encuentro":"unidad-2","Factores":"unidad-1","Desfase":"unidad-2","Varios tamaños":"unidad-1"},
  "manos-y-numeros": {"Reconocer sin volver a contar":"unidad-1","Entrega exacta":"unidad-2","Comparación":"unidad-3","Orientación":"unidad-4","Duración":"unidad-5","Regla inventada":"unidad-6"},
  "recta-decenas": {"Dictado":"unidad-1","Agrupaciones distintas":"unidad-2","Igualdad":"unidad-4","Escala":"unidad-1","Cantidad inicial":"unidad-5"},
  "calculo-agrupado": {"Restas con ceros":"unidad-2","Suma con dos canjes":"unidad-1","Filas y columnas":"unidad-5","División y resto":"unidad-6","Orden de operaciones":"unidad-7","Paridad":"unidad-3"},
  "medidas-cotidianas": {"Longitud inversa":"unidad-1","Instrumento":"unidad-2","Lectura de escala":"unidad-3","Reloj":"unidad-4","Calendario":"unidad-5","Cambio":"unidad-6"},
  "dibujar-y-orientarse": {"Recorrido":"unidad-5","Puntos y líneas":"unidad-2","Cierre":"unidad-1","Cuerpo y cara":"unidad-3","Direcciones":"unidad-4"},
  "angulos-y-poligonos": {"Construcción":"unidad-1","Clasificación doble":"unidad-2","Categorías inclusivas":"unidad-3","Lado ausente":"unidad-4","Datos incompatibles":"unidad-2"},
  "transformaciones-cuadricula": {"Reflexión con eje desplazado":"unidad-1","Traslación inversa":"unidad-2","Giro con centro":"unidad-2","Teselación":"unidad-3","Explicación geométrica":"unidad-1"},
  "areas-y-solidos": {"Perímetro y área":"unidad-1","Hueco":"unidad-3","Altura desconocida":"problemas-de-transferencia","Círculo y borde":"unidad-6","Desarrollo":"unidad-4","Capacidad inversa":"unidad-5"},
  "fracciones-representaciones": {"Colección":"unidad-3","Comparación":"unidad-2","Razón y fracción":"unidad-4","Operador inverso":"unidad-4","Fracción de fracción":"unidad-5"},
  "decimales-calculo": {"Alineación":"unidad-1","Producto":"unidad-3","Divisor menor que uno":"unidad-3","Escala posicional":"unidad-2","Redondeo":"unidad-4"},
  "porcentajes-proporciones": {"Porcentaje directo":"unidad-1","Precio anterior":"unidad-2","Variaciones sucesivas":"unidad-2","Tarifa fija":"unidad-3","Escala":"unidad-4"},
  "patrones-y-algoritmos": {"Patrón periódico":"unidad-1","Crecimiento":"unidad-1","Operación oculta":"unidad-2","Coordenadas y signo":"unidad-3","Potencia":"unidad-4","Depuración":"unidad-6"},
  "datos-primaria": {"Encuesta sesgada":"unidad-1","Pictograma":"unidad-2","Gráfico propio":"taller-integrado-1","Extremo":"unidad-4","Comparar distribuciones":"unidad-5","Dato insuficiente":"unidad-3"},
  "azar-primaria": {"Posible y seguro":"unidad-1","Equiprobabilidad":"unidad-2","Sin reposición":"taller-integrado-2","Frecuencia":"unidad-3","Justicia del juego":"unidad-4"},
  "historias-suma-resta": {"Parte perdida":"unidad-1","Comparación inversa":"unidad-2","Cambios sucesivos":"unidad-3","Dato sobrante":"unidad-3","Dato necesario":"unidad-4"},
  "historias-multiplicativas": {"Veces frente a diferencia":"unidad-1","Repartir objetos enteros":"unidad-2","Comprar suficiente":"unidad-2","Precio unitario":"unidad-3","Reconstruir disposición":"unidad-4"},
  "racionalizacion": {"Radical simple":"unidad-1","Dos términos":"unidad-2","Índice tres":"unidad-3","Dominio":"taller-integrado-1"},
  "ecuaciones-radicales": {"Candidato falso":"unidad-2","Dos soluciones":"unidad-1","Dos radicales":"unidad-3","Parámetro":"unidad-1"},
  "ecuaciones-bicuadradas": {"Cuatro raíces":"unidad-1","Ninguna raíz":"unidad-2","Raíz nula":"unidad-2","Inverso":"unidad-3"},
  "fracciones-algebraicas": {"Solución única":"unidad-2","Candidato excluido":"unidad-3","Variable en divisor":"problemas-de-transferencia","Problema verbal":"unidad-4"},
  "formas-de-la-recta": {"Vertical":"unidad-2","Paso entre formas":"unidad-1","Posición y ángulo":"unidad-5","Información insuficiente":"taller-integrado-1","Cortes de los ejes":"unidad-5","Paralelas o coincidentes":"unidad-4","Ángulo oblicuo":"taller-integrado-1","Perpendicular a vertical":"unidad-3"},
  "distancia-paralelas": {"Paralelas oblicuas":"unidad-2","Coincidentes":"taller-integrado-1","Punto y recta":"unidad-1","Reconstrucción":"unidad-3"},
  "recta-circunferencia": {"Secante":"unidad-1","Tangente":"unidad-1","Recta exterior":"unidad-2","Cuerda inversa":"unidad-3"},
  "dos-circunferencias": {"Dos intersecciones":"problemas-de-transferencia","Inclusión estricta":"unidad-1","Coincidencia":"unidad-3","Radio desconocido":"unidad-2"},
  "tangentes-circunferencia": {"Contacto dado":"unidad-1","Exterior":"unidad-2","Interior":"taller-integrado-1","Condición inversa":"unidad-1"},
  "circunferencia-tres-puntos": {"Tres vértices":"unidad-1","Alineación":"unidad-3","Punto repetido":"unidad-3","Verificación":"unidad-2"},
  "polinomios-ruffini": {"Término ausente":"unidad-2","Divisor cuadrático":"problemas-de-transferencia","Coeficiente desconocido":"unidad-1","Inverso":"problemas-de-transferencia"},
  "cuadraticas-inversas": {"Vértice":"problemas-de-transferencia","Familia":"unidad-3","Inversa por ramas":"taller-integrado-1","Datos insuficientes":"taller-integrado-1"},
  "matrices-parametros": {"Singular compatible":"unidad-2","Incompatible":"unidad-2","Dos parámetros":"taller-integrado-1","Solución concreta":"unidad-3"},
  "finanzas-cuotas": {"Saldo":"unidad-2","Cuota constante":"unidad-3","Tipo cero":"unidad-3","Decisión con descuento":"unidad-1"},
  "decisiones-modelos": {"Coste incremental":"unidad-1","Umbral":"unidad-2","Criterio insuficiente":"unidad-2","Sensibilidad":"unidad-2"},
  "enteros-intervalos": {"Intersección":"unidad-2","Valor absoluto":"unidad-1","Exactitud":"unidad-4","Negación":"unidad-5"},
  "errores-medicion": {"Error relativo":"unidad-1","Precisión frente a sesgo":"problemas-de-transferencia","Cota acumulada":"taller-integrado-1","Comparación":"unidad-3"},
  "porcentajes-modelos": {"Cambios sucesivos":"unidad-1","Porcentaje inverso":"unidad-1","Reparto":"unidad-3","Base desconocida":"taller-integrado-1"},
  "sistemas-metodos": {"Única":"unidad-3","Dependientes":"unidad-4","Incompatible":"unidad-4","Restricción contextual":"unidad-4"},
  "sistemas-inecuaciones": {"Intersección":"unidad-3","Variable entera":"unidad-4","Inviable":"unidad-3","Frontera estricta":"taller-integrado-1"},
  "geometria-razonamiento": {"Centro":"unidad-2","Semejanza":"unidad-1","Contraejemplo":"unidad-4","Escala inversa":"unidad-3"},
  "estadistica-agrupada": {"Frecuencia acumulada":"unidad-1","Mediana estimada":"taller-integrado-1","Anchuras distintas":"unidad-1","Cuartiles y atípicos":"unidad-2"},
  "eleccion-modelos": {"Incremento constante":"unidad-1","Factor constante":"unidad-1","Predicciones incompatibles":"unidad-4","Interpolación":"taller-integrado-1"},
  "sistemas-no-lineales": {"Dos soluciones":"unidad-2","Imposibilidad":"unidad-3","Recta y parábola":"unidad-1","Dominio físico":"unidad-2"},
  "complejos-polares": {"Cuadrante":"unidad-1","Multiplicación":"unidad-2","Raíces múltiples":"unidad-3","Argumento indefinido":"unidad-1"},
  "trigonometria-ambigua": {"Dos triángulos":"unidad-3","Ningún triángulo":"unidad-3","Solución única":"unidad-3","Ramas de un ángulo":"unidad-1","Identidad con restricción":"taller-integrado-2"},
  "asintotas-continuidad": {"Discontinuidad removible":"unidad-1","Dos asíntotas":"taller-integrado-1","Oblicua":"unidad-2","Salto":"unidad-3"},
  "derivacion-teoremas": {"Implícita":"unidad-2","Teorema del valor medio":"unidad-3","Hipótesis":"unidad-3","Función inversa":"unidad-2","Reglas compuestas":"unidad-1"},
  "tecnicas-integracion": {"Sustitución":"unidad-1","Por partes":"unidad-2","Fracciones parciales":"unidad-3","Función trigonométrica inversa":"taller-integrado-1","Área y signo":"unidad-5","Elección entre dos integrandos":"taller-integrado-2","Simetría":"unidad-1","Área entre curvas":"unidad-4","Media de una magnitud":"unidad-4"},
  "geometria-espacio": {"Distancia a plano":"unidad-4","Intersección":"unidad-2","Paralelismo":"problemas-de-transferencia","Punto más cercano":"unidad-4","Plano por puntos":"unidad-1","Rectas alabeadas":"unidad-3"},
  "probabilidad-aproximaciones": {"Cola binomial":"unidad-1","Corrección por continuidad":"unidad-2","Evento raro":"unidad-3","Dependencia":"unidad-1"},
  "estadistica-bidimensional": {"Residuo":"unidad-3","Correlación y escala":"unidad-2","Extrapolación":"unidad-3","Sin variación":"taller-integrado-1"},
  "intervalos-muestra": {"Media con σ conocida":"unidad-1","Media con σ desconocida":"unidad-2","Planificación":"unidad-3","Sesgo y tamaño":"taller-integrado-1"},
  "optimos-regiones": {"Vértice":"taller-integrado-1","Óptimos múltiples":"unidad-1","No acotado":"unidad-2","Producción entera":"unidad-3"},
  "modelos-sociales": {"Beneficio":"unidad-3","Impuesto marginal":"problemas-de-transferencia","Tasa cambiante":"unidad-1"},
  "planificacion-redes": {"Camino mínimo":"unidad-2","Precedencia":"unidad-1","Cuello de botella":"taller-integrado-1","Criterios enfrentados":"taller-integrado-1"},
  "repartos-elecciones": {"Mayoría":"unidad-2","Restos":"unidad-1","Divisores":"unidad-1","Segunda vuelta":"unidad-3"},
  "operaciones-radicales": {"Suma":"unidad-2","Dominio":"unidad-4","Índice impar":"unidad-3","Error de regla":"taller-integrado-1"},
  "exponenciales-ecuaciones": {"Bases iguales":"unidad-1","Bases distintas":"taller-integrado-1","Decrecimiento":"unidad-4","Incompatible":"unidad-3"},
  "volumenes-secciones": {"Capacidad interior":"unidad-1","Escala inversa":"unidad-3","Sección":"unidad-2","Datos insuficientes":"unidad-3"},
  "trigonometria-terreno": {"Elevación":"unidad-3","Depresión":"unidad-1","Distancia oblicua":"unidad-1","Medida insuficiente":"unidad-2"},
  "proyecciones-simetrias": {"Pie":"unidad-1","Reflejo vertical":"unidad-2","Eje inverso":"unidad-3","Punto fijo":"unidad-3"},
  "progresiones-inversas": {"Término desconocido":"unidad-1","Suma":"problemas-de-transferencia","Razón ambigua":"unidad-2","Índice imposible":"unidad-1"},
  "muestreo-azar": {"Sin reposición":"unidad-2","Con reposición":"unidad-2","Promedio ponderado":"unidad-3","Representatividad":"unidad-1"},
  "puente-universidad": {"Indexación":"taller-integrado-1","Cambio de límites":"unidad-1","Dato insuficiente":"taller-integrado-2","Comprobación":"unidad-6"},
  "analisis-medida": {"Medibilidad":"unidad-1","Reconstrucción":"unidad-2","Intercambio de límite":"unidad-3","Límite monótono":"unidad-3"},
  "complejo-holomorfas": {"Derivada":"unidad-1","Distintas direcciones":"unidad-1","Integral":"unidad-2","Dato singular":"unidad-2"},
  "edp-contornos": {"Dos datos iniciales":"unidad-3","Difusión":"unidad-2","Transporte":"unidad-1","Compatibilidad":"unidad-3"},
  "analisis-uniforme": {"Dominio":"unidad-1","Extremo":"unidad-1","Derivadas":"unidad-2"},
  "tfg-modelizacion": {"Validación":"unidad-2","Sensibilidad":"taller-integrado-2","Decisión":"problemas-de-transferencia"},
  "puente-demostraciones": {"Existencia y dominio":"taller-integrado-1","Unicidad":"unidad-1","Contraejemplo":"unidad-2","Inducción":"unidad-3"},
  "grado-logica": {"Cociente":"unidad-1","Contraejemplo":"unidad-1","Orden parcial":"unidad-2"},
  "grado-combinatoria": {"Restricciones":"unidad-2","Doble conteo":"unidad-1","Dato inverso":"unidad-1","Solapamiento":"taller-integrado-2"},
  "grado-grafos": {"Construcción":"unidad-3","Imposibilidad":"unidad-3","Capacidad":"unidad-2","Puentes":"unidad-1"},
  "grado-lineal": {"Parámetro":"unidad-4","Cambio de base":"unidad-3","Dualidad":"unidad-3","Inversa posible":"unidad-1"},
  "grado-ortonormal": {"Reconstrucción":"unidad-1","Pivote":"unidad-4","Forma cuadrática":"unidad-2","Dependencia":"unidad-1"},
  "grado-analisis-real": {"Supremo":"unidad-1","Cuantificadores":"unidad-2","Resto":"unidad-4","Compacidad":"unidad-3"},
  "grado-series": {"Extremos":"unidad-2","Necesidad":"unidad-1","Cota":"problemas-de-transferencia","Comparación":"unidad-1"},
  "grado-multidimensional": {"Local y global":"unidad-3","Diferenciabilidad":"unidad-1","Relación implícita":"unidad-3","Cambio de área":"unidad-2"},
  "grado-campos": {"Orientación":"unidad-2","Forma alternada":"unidad-3","Dominio perforado":"unidad-1"},
  "grado-afin": {"Incidencia":"unidad-2","Dualidad":"problemas-de-transferencia","Invertibilidad":"unidad-1","Clasificación":"unidad-3"},
  "grado-topologia": {"Separación":"unidad-1","Completitud":"taller-integrado-2","Frontera":"unidad-1","Cociente":"unidad-3"},
  "grado-diferencial": {"Longitud":"unidad-1","Torsión":"problemas-de-transferencia","Normal":"unidad-2"},
  "grado-estructuras": {"Núcleo e imagen":"unidad-2","Ideales":"unidad-3","Cociente":"unidad-3","Tamaño de órbita":"unidad-1"},
  "grado-aritmetica": {"Imposibilidad":"unidad-1","Congruencias":"unidad-2","Factorización":"unidad-3","Automorfismos":"unidad-3"},
  "grado-laurent": {"Removible":"problemas-de-transferencia","Esencial":"problemas-de-transferencia","Selección de polos":"unidad-1","Corona":"unidad-2"},
  "grado-fubini": {"Rectángulo":"unidad-1","Dominio variable":"taller-integrado-2","Hipótesis":"unidad-3"},
  "grado-funcional": {"Proyección":"problemas-de-transferencia","Base hilbertiana":"problemas-de-transferencia","Transformación":"unidad-3","Norma de operador":"unidad-2"},
  "grado-edo": {"Primer orden":"unidad-1","Contorno":"unidad-2","Resonancia incompatible":"unidad-2","Intervalo máximo":"unidad-1"},
  "grado-dinamica": {"Estabilidad":"unidad-1","Caso límite":"unidad-2","Parámetro":"unidad-3","Perturbación":"problemas-de-transferencia"},
  "grado-edp-debiles": {"Forma débil":"unidad-2","Clasificación":"unidad-1","Compatibilidad":"taller-integrado-2","Discretización":"problemas-de-transferencia"},
  "grado-probabilidad": {"Dependencia":"unidad-2","Normalización":"unidad-3","Inversa de distribución":"unidad-1","Condicional":"unidad-2"},
  "grado-estimacion": {"Eficiencia":"problemas-de-transferencia","Máxima verosimilitud":"unidad-2","Prueba de signos":"unidad-3","Sesgo":"problemas-de-transferencia"},
  "grado-modelos-datos": {"Interpretación":"unidad-1","Validación temporal":"unidad-3","Descomposición":"unidad-2","Confusión":"taller-integrado-2"},
  "grado-estocasticos": {"Llegadas":"unidad-1","Equilibrio":"unidad-2","Condicionamiento":"unidad-3"},
  "grado-aproximacion": {"Redondeo":"unidad-1"},
  "grado-optimizacion": {"Óptimo múltiple":"unidad-1","Relajación":"unidad-3","Frontera":"unidad-2","Transporte":"problemas-de-transferencia"},
  "grado-algoritmos": {"Complejidad esperada":"taller-integrado-1","Representación":"unidad-2","Invariante":"unidad-1","Límite de una prueba":"unidad-1"},
  "grado-defensa": {"Sensibilidad":"unidad-2","Reproducibilidad":"taller-integrado-1"},
  "topologia-algebraica": {"Recubrimiento":"taller-integrado-1","Matriz de bordes":"taller-integrado-2","Lazos y orden":"unidad-3","Límite del invariante":"unidad-2"},
  "topologia-diferencial": {"Transversalidad":"taller-integrado-1","Grado":"taller-integrado-1","Clasificación local":"unidad-3","Hipótesis":"taller-integrado-2"},
  "geometria-riemanniana": {"Longitud":"unidad-1","Geodésica":"taller-integrado-1","Curvatura":"unidad-2","Camino inverso":"problemas-de-transferencia"},
  "geometria-algebraica": {"Anillo":"taller-integrado-1","Carta":"taller-integrado-2","Multiplicidad":"problemas-de-transferencia"},
  "algebra-conmutativa": {"Dimensión":"taller-integrado-1","Descomposición":"taller-integrado-2"},
  "representaciones": {"Proyección":"unidad-2","Multiplicidad":"taller-integrado-2","Ortogonalidad":"unidad-3","Cuerpo":"unidad-2"},
  "numeros-algebraicos": {"Factorización":"unidad-1","Carácter":"taller-integrado-2","Serie":"taller-integrado-2","Obstrucción":"unidad-1"},
  "combinatoria-avanzada": {"Recuperación":"taller-integrado-1","Intersecciones":"unidad-2","Extremal":"taller-integrado-2","Información insuficiente":"unidad-2"},
  "categorias": {"Naturalidad":"taller-integrado-1","Límite":"taller-integrado-2","Otra categoría":"unidad-2"},
  "operadores": {"Autoadjunción":"unidad-3","Compacidad":"unidad-2","Espectro":"taller-integrado-1","Contraejemplo":"unidad-3"},
  "variaciones": {"Extremo libre":"problemas-de-transferencia","Restricción":"taller-integrado-2","Segunda variación":"taller-integrado-1","Estacionariedad insuficiente":"unidad-1"},
  "distribuciones-generalizadas": {"Convolución":"unidad-1","Convergencia":"taller-integrado-2","Solución fundamental":"taller-integrado-1","No unicidad":"unidad-3"},
  "control-optimo": {"Coste de oportunidad":"taller-integrado-1","Estado doble":"taller-integrado-2","Continuo":"unidad-1"},
  "actuarial": {"Reserva":"unidad-3","Agregación":"unidad-2","Dependencia":"unidad-2"},
  "didactica-matematica": {"Diagnóstico":"unidad-1","Diseño":"unidad-2","Datos":"taller-integrado-2","Transferencia":"unidad-2"},
  "aprendizaje-estadistico": {"Sesgo y varianza":"taller-integrado-2","Fuga":"unidad-1","Garantía":"unidad-1"},
  "computacion-cientifica": {"Rigidez":"taller-integrado-1","Reproducibilidad":"unidad-3","Verificación":"unidad-2"},
  "logica-computabilidad": {"Construcción":"taller-integrado-1","Reconocimiento":"taller-integrado-2"},
  "optimizacion-discreta": {"Ramificación":"taller-integrado-1","Emparejamiento":"taller-integrado-2","Aproximación":"unidad-3","Corte inválido":"unidad-1"},
  "teoria-juegos": {"Cambio de pagos":"taller-integrado-1","Mezcla":"unidad-2","Bienestar":"unidad-3","Información":"taller-integrado-2"},
  "informacion-codigos": {"Decodificación":"taller-integrado-1","Información mutua":"taller-integrado-2","Capacidad":"unidad-1","Ambigüedad":"problemas-de-transferencia"},
  "criptografia-matematica": {"Dominio":"unidad-3","Exponente":"taller-integrado-1","Corrección":"taller-integrado-1","Modelo de privacidad":"taller-integrado-2"},
  "financiera-valoracion": {"Estructura temporal":"problemas-de-transferencia","Duración":"unidad-3","Convexidad":"unidad-3","Datos faltantes":"taller-integrado-2"}
};

// Cada problema incluye los datos que verá el alumno antes de la corrección.
const problemas = {
  'antes-de-contar': [
    ['unidad-2','Hay una taza para Inés, otra para Leo y otra para Pau. Llega Sara con una taza. ¿Cómo comprobarías sin contar que cada persona puede beber a la vez?', 'Entrega la taza nueva a Sara. Las tres parejas anteriores siguen juntas. Cada persona tiene exactamente una taza y ninguna queda sin dueño.'],
  ],
  'aritmetica-primaria': [
    ['unidad-3','Tienes 18 rotuladores. Ana quiere tres cajas con igual cantidad. Félix quiere cajas con tres rotuladores en cada una. ¿Qué significa el 6 en cada pedido?', 'En el primero, cada caja contiene 6 rotuladores porque 3 × 6 = 18. En el segundo, hay 6 cajas, cada una con 3 rotuladores. El número coincide y la unidad cambia.'],
  ],
  'decimal-medida': [
    ['problemas-de-transferencia','Una baldosa cuadrada tiene 0,3 m de lado. Una copia tiene todos sus lados el doble de largos. ¿Cuántas originales cubren la copia y cuánto mide el área de esta?', 'En cada borde de la copia caben dos lados originales. Hay dos filas de dos baldosas. Cada original mide 0,09 m² y las cuatro juntas 0,36 m².'],
  ],
  'aritmetica-divisibilidad': [
    ['problemas-de-transferencia','Dos talleres reúnen a 18 y a 24 personas. Cada taller forma equipos iguales del mayor tamaño posible, sin mezclar talleres ni dejar personas sueltas. Luego suenan dos avisos cada 18 y 24 minutos. Parten juntos. ¿Cuántas personas tiene cada equipo y cuánto tarda el siguiente aviso conjunto?', 'El tamaño divide ambas cantidades. Los divisores comunes son 1, 2, 3 y 6: caben 6 por equipo. El aviso debe caer en ambas listas de múltiplos. El primero positivo es 72 minutos, tras cuatro y tres intervalos respectivamente.'],
  ],
  'manos-y-numeros': [
    ['unidad-7','Hay un pez amarillo pequeño, una estrella amarilla grande y un pez azul grande. Busca algo grande y amarillo. Si la pista cambia a «grande o amarillo», ¿qué puedes escoger?', 'Con las dos pistas a la vez solo sirve la estrella. Con que se cumpla una pista basta: el pez pequeño es amarillo, la estrella cumple ambas y el pez azul es grande.'],
  ],
  'recta-decenas': [
    ['unidad-3','Hay 8 personas en una fila y llegan 7 más. Dos de las que llegan se ponen junto a las primeras ocho. ¿Cuántas hay ahora entre los dos grupos? ¿Por qué?', 'En el primer grupo hay 8 + 2 = 10. De las siete quedan 5. Juntas son 10 + 5 = 15. Cambiar a dos personas de grupo conserva el total.'],
  ],
  'calculo-agrupado': [
    ['unidad-4','Se borró la columna del 7 de una tabla de multiplicar. En la fila del 9 aún se leen 54 bajo el 6 y 72 bajo el 8. ¿Qué número ocupaba el hueco y cómo lo compruebas?', 'En esa fila cada columna añade un grupo de 9. Desde 54 se llega a 63 y luego a 72. Desde el otro lado, 72 − 9 también da 63.'],
  ],
  'medidas-cotidianas': [
    ['problemas-de-transferencia','Dos probetas tienen marcas igualmente espaciadas. En A, diez huecos separan 20 y 40 mL. En B hay cuatro huecos entre esos mismos valores. ¿Cuál permite distinguir mejor 28 mL de 30 mL?', 'En A cada hueco vale (40 − 20)/10 = 2 mL. Los dos niveles caen en marcas consecutivas. En B cada hueco vale 5 mL y 28 queda entre marcas, así que A permite una lectura directa más fina.'],
  ],
  'dibujar-y-orientarse': [
    ['problemas-de-transferencia','Desde la fuente, la escuela queda dos calles al oeste y una al sur. El parque está una calle al este de la fuente. Desde el parque, ¿cómo llegarías a la escuela?', 'Primero vuelve una calle al oeste hasta la fuente. Sigue dos al oeste y una al sur. El desplazamiento completo es tres calles al oeste y una al sur.'],
  ],
  'angulos-y-poligonos': [
    ['problemas-de-transferencia','Un lado horizontal de un triángulo apunta hacia la izquierda desde un vértice. La escala del transportador que empieza ahí marca 35° hasta el segundo lado. El otro ángulo de la base también mide 35°. Clasifica el triángulo por ángulos y lados.', 'La escala correcta parte del lado inicial y da 35°. El ángulo restante mide 180° − 70° = 110°. Por ese ángulo es obtusángulo. Los dos ángulos iguales tienen lados opuestos iguales, de modo que es isósceles.'],
  ],
  'transformaciones-cuadricula': [
    ['problemas-de-transferencia','Un brazo gira sobre (2,1). Su punta comienza en (5,2). Tras un cuarto de vuelta en sentido antihorario, ¿dónde queda?', 'Desde el centro hasta la punta hay 3 pasos a la derecha y 1 arriba. El cuarto de vuelta convierte ese desplazamiento en 1 a la izquierda y 3 arriba. Desde (2,1) se llega a (1,4).'],
  ],
  'areas-y-solidos': [
    ['unidad-2','Dos copias de un mismo triángulo encajan sin solaparse y forman un rectángulo de 8 por 5 cm. Al mover una de las copias a otra mesa, ¿qué superficie ocupa por sí sola?', 'El rectángulo ocupa 8 × 5 = 40 cm². Las dos piezas tienen la misma forma y tamaño, por lo que corresponden 20 cm² a cada una. Moverla conserva la superficie.'],
  ],
  'fracciones-representaciones': [
    ['unidad-1','Un dibujo muestra dos tartas iguales, cada una dividida en cuatro porciones iguales. Se pintan tres porciones. ¿Qué parte de una tarta se pintó? ¿Qué parte de las dos juntas?', 'Una tarta contiene cuatro porciones. Tres porciones son 3/4 de una tarta. Si el todo son las dos juntas, hay ocho porciones y se ha pintado 3/8.'],
  ],
  'decimales-calculo': [
    ['problemas-de-transferencia','En una cinta de 6,3 m se marcan tramos de 0,35 m. Luis cambia las dos medidas a centímetros y Eva solo cambia la longitud total. ¿Qué recuento tiene sentido y cuántos tramos completos caben?', 'Luis compara 630 cm con 35 cm. Como 35 × 18 = 630, caben 18 tramos. Eva dividiría números en unidades diferentes. Convertir ambas medidas multiplica los dos números por 100 y conserva el cociente.'],
  ],
  'porcentajes-proporciones': [
    ['problemas-de-transferencia','En una liquidación, un abrigo con un 25 % de rebaja cuesta 54 €. Otro cuesta 68 € antes de aplicar el mismo descuento. ¿Cuál de los dos sale más barato y en cuánto?', 'El segundo conserva el 75 % de 68 €: cuesta 51 €. Es 3 € más barato que el primero. Como comprobación, el precio original del primero era 54/0,75 = 72 €, mayor que 68 €.'],
  ],
  'patrones-y-algoritmos': [
    ['unidad-5','Un juego empieza en 1. En cada turno, si el número es par, baja a su mitad; si es impar, aumenta en 3. ¿Qué muestra la pantalla después de tres turnos?', 'El primer valor, 1, es impar: pasa a 4. En el segundo turno 4 es par: pasa a 2. En el tercero 2 es par: termina en 1. La condición se comprueba de nuevo en cada turno.'],
  ],
  'datos-primaria': [
    ['problemas-de-transferencia','Una caja contiene sobres con 1, 1, 2, 2 y 14 tarjetas. ¿Qué número de tarjetas por sobre permitiría repartirlas por igual? ¿Qué número describe mejor un sobre típico?', 'En total hay 20 tarjetas, que repartidas entre cinco dan 4 por sobre. Ordenadas las cantidades, la central es 2. La mediana 2 describe mejor el centro de los sobres observados, pues uno solo eleva mucho la media.'],
  ],
  'azar-primaria': [
    ['problemas-de-transferencia','Se lanzan dos monedas equilibradas e independientes, una roja y otra azul. En el cuaderno aparecen «dos caras, una cara, ninguna cara». ¿Tienen las tres anotaciones la misma probabilidad?', 'Distingue los colores. Los cuatro resultados equiprobables son cara–cara, cara–cruz, cruz–cara y cruz–cruz. Dos resultados dan una cara y solo uno da cada extremo. Las probabilidades son 1/4, 1/2 y 1/4.'],
  ],
  'historias-suma-resta': [
    ['problemas-de-transferencia','Una caja termina con 23 libros. Por la mañana salieron 8 y por la tarde entraron algunos. Al empezar había 19. ¿Cuántos entraron por la tarde?', 'Después de la salida quedaban 19 − 8 = 11. Para llegar de 11 a 23 entraron 12. Al reconstruir la historia, 19 − 8 + 12 = 23.'],
  ],
  'historias-multiplicativas': [
    ['problemas-de-transferencia','Con 52 personas se preparan equipos completos de seis. En otra salida viajan 52 personas en vehículos con seis plazas para pasajeros. ¿Cuántos equipos completos y cuántos vehículos hacen falta?', '52 = 8 × 6 + 4. Salen ocho equipos completos y cuatro personas quedan fuera de ellos. En la salida las cuatro también viajan: hacen falta nueve vehículos.'],
  ],
  "racionalizacion": [
    ["problemas-de-transferencia", "Un rectángulo de área 8 tiene un lado de longitud √t−2 para t>4. ¿Cuánto mide el otro lado si quieres dejar el denominador sin raíces y para qué valores representa una longitud?", "La otra longitud es 8/(√t−2). Como √t+2 es positiva, multiplica numerador y denominador por ella. Resulta 8(√t+2)/(t−4). La figura requiere t>4 para que su primer lado sea positivo."],
  ],
  "ecuaciones-radicales": [
    ["problemas-de-transferencia", "¿En qué puntos coinciden las curvas y=x−2 e y=√(x+4)?", "La raíz es no negativa, así que x≥2. Al cuadrar resulta x²−4x+4=x+4, o x(x−5)=0. Solo x=5 cumple la restricción y ambas alturas valen 3. El único punto es (5,3)."],
  ],
  "ecuaciones-bicuadradas": [
    ["problemas-de-transferencia", "En una maqueta la altura h debe cumplir h⁴−13h²+36=0. El hueco admite alturas positivas menores que 2,5 m. Si h se mide en metros, ¿qué pieza encaja?", "El producto (h²−4)(h²−9) debe anularse. Las cuatro raíces son −3, −2, 2 y 3. Las negativas no son alturas y 3 supera la cota. Solo encaja la pieza de 2 m."],
  ],
  "fracciones-algebraicas": [
    ["unidad-1", "Un sensor devuelve (t²−16)/(t²−4t). Su manual dice que el valor simplificado es (t+4)/t. ¿Tiene sentido sustituir t=0, 4 y −4 en el sensor original?", "El denominador original es t(t−4), por lo que 0 y 4 quedan excluidos. Cancelar el factor t−4 solo vale fuera de esos dos valores. En t=−4 el numerador es cero, el denominador no y la lectura es 0."],
  ],
  "formas-de-la-recta": [
    ["problemas-de-transferencia", "Una tubería recta pasa por (−1,4) y (2,0), en metros. Describe su eje con una ecuación cuyo vector normal tenga longitud uno. ¿A qué distancia del origen queda el eje?", "El desplazamiento es (3,−4). Un vector perpendicular es (4,3), de longitud 5. Al sustituir cualquiera de los puntos se obtiene 4x+3y=8. La forma normal es (4/5)x+(3/5)y=8/5. La separación perpendicular al origen es 8/5 m."],
  ],
  "distancia-paralelas": [
    ["problemas-de-transferencia", "Dos marcas paralelas de una pista satisfacen 8x+6y=5 y 4x+3y=15, con coordenadas en metros. ¿Cuánto mide el recorrido más corto de una marca a otra?", "Primero expresa ambas como 4x+3y=constante. En la primera la constante es 2,5 y en la segunda, 15. El vector (4,3) tiene longitud 5: avanzar un metro en esa dirección unitaria aumenta la constante en 5. La separación es (15−2,5)/5=2,5 m."],
  ],
  "recta-circunferencia": [
    ["problemas-de-transferencia", "Un camino recto y=x−1 llega a un jardín con borde x²+y²=13. ¿En qué puntos entra y sale?", "Sustituye y por x−1: x²+(x−1)²=13. Al simplificar resulta x²−x−6=0, con raíces 3 y −2. Las coordenadas son (3,2) y (−2,−3). Ambas satisfacen el camino y el borde."],
  ],
  "tangentes-circunferencia": [
    ["unidad-3", "Una cámara está en (3,6). Un depósito circular ocupa x²+y²≤9. ¿Cuáles son las dos líneas visuales que rozan su borde?", "La recta vertical x=3 toca en (3,0). Para las demás escribe y=m(x−3)+6. La distancia del origen a la recta debe ser 3. Así (6−3m)²=9(1+m²), que da m=3/4. La otra recta es y=(3/4)x+15/4."],
  ],
  "circunferencia-tres-puntos": [
    ["problemas-de-transferencia", "Un plato se ha roto. Tres puntos de su borde están en (0,1), (2,5) y (5,2). ¿Cuál era su centro y cuánto medía el radio?", "Llama (h,k) al centro. Igualar los cuadrados de sus distancias a los dos primeros puntos da h+2k=7. Igualar las distancias al primero y al tercero da 5h+k=14. Al resolver se obtiene h=7/3 y k=7/3. El radio es √[(7/3)²+(4/3)²]=√65/3."],
  ],
  "cuadraticas-inversas": [
    ["unidad-1", "Dos sensores registran los ceros de una función cuadrática en −2 y 5. Cuando x=0 registran y=20. ¿Qué función concuerda con las tres medidas?", "Los ceros exigen f(x)=a(x+2)(x−5). En x=0 se cumple −10a=20, luego a=−2. Al desarrollar, f(x)=−2x²+6x+20."],
    ["unidad-2", "Se reserva un rectángulo de 70 m² cuyo largo supera en 3 m al ancho. ¿Qué dimensiones tendrá?", "Si el ancho es w, entonces w(w+3)=70. La ecuación (w+10)(w−7)=0 da −10 y 7. El ancho positivo es 7 m y el largo 10 m. Su producto es 70."],
  ],
  "matrices-parametros": [
    ["unidad-1", "Una máquina busca x,y que cumplan x+y=2 y x+ty=2t. ¿Qué informa para cada valor real de t?", "Al restar queda (t−1)y=2(t−1). Si t≠1, y=2 y x=0. Para t=1 ambas mediciones son la misma: cualquier par con x+y=2 sirve. Dividir desde el principio por t−1 perdería esta familia."],
  ],
  "finanzas-cuotas": [
    ["problemas-de-transferencia", "Una cooperativa presta 900 € por tres periodos y cobra un 10 % al final de cada periodo sobre el saldo pendiente, justo antes del pago. ¿Qué pago constante exacto cancela la deuda?", "Llama C a la cuota. Hoy los tres pagos valen C/1,1 + C/1,1² + C/1,1³. La suma debe ser 900 €. Así C=900·1,1³/(1,1²+1,1+1) €, aproximadamente 361,90 € antes de ajustar el redondeo final."],
  ],
  "enteros-intervalos": [
    ["unidad-3", "Una regla está graduada con el número exacto 0,1 seguido de infinitos seises. ¿Cómo escribirías esa marca como fracción irreducible?", "Si x=0,1666…, 10x=1,666… y 100x=16,666… . Las partes decimales coinciden en las últimas dos igualdades. Al restar queda 90x=15 y por tanto x=1/6."],
  ],
  "errores-medicion": [
    ["unidad-2", "Un instrumento redondea al milímetro más próximo, resolviendo las mitades hacia arriba. Muestra 37 mm. ¿Pudo medir 36,5 mm? ¿Y 37,5 mm? Da el intervalo completo.", "36,5 se redondea a 37 y sí pudo ser la medida. 37,5 sube a 38. Las posibles lecturas sin redondear forman [36,5,37,5) mm."],
  ],
  "porcentajes-modelos": [
    ["unidad-2", "Se mezclan 200 g de una disolución al 5 % en masa y 300 g de otra al 15 % del mismo soluto, sin pérdidas. ¿Qué porcentaje tiene la mezcla?", "La primera aporta 10 g de soluto y la segunda 45 g. En 500 g de mezcla quedan 55 g de soluto. La fracción 55/500 equivale al 11 %. Las cantidades desiguales explican por qué no basta promediar 5 y 15."],
    ["unidad-4", "Hay 400 g de disolución con 30 g de sal. ¿Cuánta agua pura debe evaporarse para que la sal represente el 10 % de la masa restante?", "La sal sigue pesando 30 g. Para que sea una décima parte, la masa final debe ser 300 g. Se evaporan 100 g de agua. Quedan 30/300=10 %."],
  ],
  "sistemas-metodos": [
    ["unidad-1", "Un almacén tiene cajas grandes y pequeñas, 24 en total. Hay tres cajas pequeñas más que el doble de grandes. ¿Cuántas hay de cada clase?", "Si hay g grandes, hay 2g+3 pequeñas. El total da g+2g+3=24, por lo que g=7 y hay 17 pequeñas. Ambas condiciones se verifican."],
    ["unidad-2", "Dos depósitos contienen inicialmente 50 y 14 litros. El primero pierde 2 litros por minuto y el segundo recibe 4. ¿Cuándo coinciden sus niveles y cuánto contiene cada uno?", "Las cantidades tras t minutos son 50−2t y 14+4t. Coinciden si 36=6t. A los 6 minutos contienen 38 litros cada uno."],
  ],
  "sistemas-inecuaciones": [
    ["unidad-1", "Una cámara de frío parte de 12 °C y baja a razón de 3 °C por hora. ¿Desde qué instante marca como máximo −3 °C?", "Después de t horas marca 12−3t. Exigir 12−3t≤−3 da −3t≤−15. Al dividir por un número negativo cambia el sentido y resulta t≥5. A las 5 horas alcanza justo el límite."],
    ["unidad-2", "Una expresión (x−4)/(x+1) se considera segura cuando es negativa o cero. ¿Qué lecturas reales se admiten?", "Los valores que separan casos son −1 y 4. A la izquierda de −1 numerador y denominador son negativos, así que el cociente es positivo. Entre −1 y 4 tienen signos distintos. En 4 el cociente es cero. El dominio seguro es (−1,4]."],
  ],
  "estadistica-agrupada": [
    ["unidad-3", "Dos máquinas llenan cinco botellas cada una. A produce 48, 49, 50, 51 y 52 cL. B produce 40, 45, 50, 55 y 60 cL. ¿Qué indicaría comparar solo las medias? ¿Qué máquina es más uniforme?", "Ambas suman 250 cL en cinco botellas y tienen media 50 cL. A se aparta como máximo 2 cL del centro y B hasta 10. Los rangos 4 y 20 cL confirman que A dispersa menos sus medidas."],
    ["unidad-4", "Un informe solo cuenta cuatro tiempos en [0,10) y cuatro en [10,20), medidos en minutos. ¿Puede recuperarse la media exacta? Justifica tu decisión con dos conjuntos de datos posibles.", "Cuatro tiempos de 1 y cuatro de 11 dan una media de 6 min. Cuatro tiempos de 9 y cuatro de 19 dan 14 min. La misma tabla admite ambas medias. Los puntos medios solo producirían una estimación."],
  ],
  "eleccion-modelos": [
    ["unidad-2", "Un aparato combina las operaciones f(x)=√(x−1) y g(t)=1/(t−2), en ese orden. ¿Para qué entradas reales puede mostrar g(f(x))?", "La raíz exige x≥1. El denominador impide √(x−1)=2, lo que excluye x=5. Las entradas son [1,5) y (5,∞)."],
    ["unidad-3", "Una sonda convierte una temperatura T en una señal S=1,5T+8 para −4≤T≤20. ¿Qué señales puede recibir su programa y cómo reconstruye T a partir de S?", "La regla es creciente y en los extremos da 2 y 38. Para 2≤S≤38 la temperatura es (S−8)/1,5. Sustituir ese valor en la regla original devuelve S."],
  ],
  "sistemas-no-lineales": [
    ["unidad-4", "Una parábola y=ax²+b pasa por (1,5) y (2,11). Una recta horizontal tiene altura 5. ¿Cuáles son los puntos donde se encuentran?", "Los datos dan a+b=5 y 4a+b=11. Restar produce 3a=6, de modo que a=2 y b=3. La altura 5 exige 2x²+3=5, así que los cruces son (−1,5) y (1,5)."],
  ],
  "complejos-polares": [
    ["unidad-4", "Un movimiento multiplica todos los puntos complejos por z. Al repetirlo tres veces el efecto es multiplicar por −8. ¿Qué factores z son posibles?", "El módulo debe cumplir r³=8 y por tanto r=2. Los argumentos cumplen 3θ=π+2kπ. Tres opciones distintas módulo 2π son π/3, π y 5π/3. Cada una, con módulo 2, produce el efecto observado."],
  ],
  "trigonometria-ambigua": [
    ["unidad-2", "Un ángulo θ está entre 180° y 270° y su coseno es −7/25. ¿Cuánto vale cos(θ/2)?", "La mitad pertenece al segundo cuadrante, donde el coseno es negativo. Su cuadrado es (1+cos θ)/2=(1−7/25)/2=9/25. Por el signo del cuadrante se obtiene −3/5."],
    ["unidad-4", "Dos lados de un triángulo miden 6 y 10 cm. El área es 15 cm². ¿Está determinado el ángulo comprendido?", "El área vale (6·10/2)sen θ. Entonces sen θ=1/2. Entre 0° y 180° hay dos valores posibles, 30° y 150°. Ambos forman un triángulo y dan la misma área."],
  ],
  "asintotas-continuidad": [
    ["unidad-4", "Un sensor registra f(1)=−2 y f(3)=4. ¿Puedes asegurar que en algún instante entre 1 y 3 valió cero? ¿Qué cambia si conoces que f es continua durante todo ese intervalo?", "Los dos datos permiten una señal que salte de −2 a 4 sin pasar por cero. Si la señal es continua en [1,3], el teorema del valor intermedio garantiza al menos un cero entre 1 y 3, aunque no dice exactamente dónde."],
  ],
  "derivacion-teoremas": [
    ["unidad-4", "Una pista tiene perfil h(x)=x³−3x. ¿En qué puntos cambia entre subir y bajar y en cuáles cambia de concavidad?", "h′(x)=3(x²−1) es positiva antes de −1, negativa entre −1 y 1 y positiva después de 1. Hay un máximo local en (−1,2) y un mínimo local en (1,−2). h″(x)=6x cambia de signo en x=0: (0,0) es un punto de inflexión."],
    ["unidad-5", "Una placa rectangular tiene perímetro 24 cm. Por diseño, uno de sus lados x debe medir entre 2 y 5 cm, incluidos ambos extremos. ¿Cuál es la mayor área permitida?", "El otro lado mide 12−x. El área x(12−x) tiene derivada 12−2x positiva en todo [2,5]. El mayor valor se alcanza en x=5, con lado restante 7 y área 35 cm². El cuadrado de lado 6 queda fuera del diseño."],
  ],
  "geometria-espacio": [
    ["unidad-5", "Los tres bordes de una caja oblicua que parten del origen llegan a (1,0,0), (1,2,0) y (0,1,3), en metros. ¿Qué volumen encierra y qué ángulo forman los dos primeros bordes?", "La base en z=0 tiene área 1·2=2 m². La altura perpendicular del tercer borde es 3 m, por lo que el volumen es 6 m³. Para los dos primeros vectores el producto escalar es 1 y sus longitudes son 1 y √5: el ángulo es arccos(1/√5), unos 63,4°."],
    ["unidad-6", "Tres planos cumplen x+y=3, y+z=4 y x+2y+z=7. ¿Cuál es su intersección? ¿Cómo cambia si el último miembro derecho pasa de 7 a 8?", "La tercera parte izquierda suma las otras dos. Con 7 no añade condiciones. Tomando y=t se obtiene la recta (3−t,t,4−t). Con 8 la suma de las dos primeras contradice la tercera y la intersección es vacía."],
  ],
  "estadistica-bidimensional": [
    ["unidad-1", "En un taller hay 12 aprendices y 8 docentes. Llevan gafas 3 aprendices y 4 docentes. Se elige una persona al azar. ¿Qué probabilidad hay de que lleve gafas? Si resulta ser docente, ¿cuál es ahora la probabilidad?", "En total llevan gafas 7 de 20, así que la probabilidad marginal es 7/20. Saber que es docente restringe los casos a 8. Entre ellos hay 4 con gafas, así que la probabilidad condicionada es 1/2."],
    ["unidad-4", "En dos carreras, Ana y Bea aciertan respectivamente 8 de 10 y 63 de 90 en la fácil, y 36 de 90 y 3 de 10 en la difícil. ¿Quién acierta una proporción mayor en cada carrera? ¿Y en el total?", "En la fácil Ana supera a Bea por 80 % frente a 70 %. En la difícil también, por 40 % frente a 30 %. Al juntar resultados Ana tiene 44/100 y Bea 66/100. Bea acumuló más intentos en la prueba fácil y eso invierte el orden total."],
  ],
  "intervalos-muestra": [
    ["unidad-4", "Una encuesta voluntaria obtiene 900 respuestas afirmativas entre 1.000 visitas a una web. ¿Bastan esos datos para afirmar que en toda la ciudad el apoyo ronda el 90 % con margen pequeño?", "El 90 % describe a quienes respondieron. Faltan un mecanismo de selección representativo de la ciudad y datos del alcance de la encuesta. Aumentar el número de respuestas voluntarias puede reducir fluctuaciones y dejar intacto el sesgo de selección."],
  ],
  "modelos-sociales": [
    ["unidad-2", "Entran visitantes a un museo a una tasa de 12+2t personas por hora durante las primeras 3 horas. Nadie sale y al abrir hay 5 personas. ¿Cuántas habrá al cabo de las tres horas según el modelo?", "La tasa varía con el tiempo. Su integral entre 0 y 3 es [12t+t²] de 0 a 3, que vale 45 visitantes. Añade las 5 personas iniciales: habrá 50."],
  ],
  "planificacion-redes": [
    ["unidad-3", "Dos reparaciones independientes duran 4 y 5 horas, pero necesitan al mismo técnico durante todo el trabajo. Una revisión de 2 horas requiere ambas terminadas. ¿Cuál es el tiempo mínimo total?", "Al compartir técnico las dos reparaciones deben hacerse en serie, en cualquier orden, durante 9 horas. Entonces puede empezar la revisión y termina a las 11 horas. La precedencia sola habría sugerido erróneamente que ambas podían comenzar a la vez."],
  ],
  "operaciones-radicales": [
    ["unidad-1", "Una baldosa cuadrada tiene área 108 cm². ¿Cuánto mide su lado en forma exacta con el radical simplificado y cómo lo verificas?", "108=36·3. La raíz positiva es √36·√3=6√3 cm. Al elevarla al cuadrado se recupera 36·3=108 cm²."],
  ],
  "exponenciales-ecuaciones": [
    ["unidad-2", "Busca todos los valores reales de x que hacen 9ˣ−10·3ˣ+9=0.", "Llama t a 3ˣ, que es positivo. Como 9ˣ=t², la ecuación es (t−1)(t−9)=0. De 3ˣ=1 resulta x=0 y de 3ˣ=9, x=2. Ambas satisfacen la igualdad."],
  ],
  "progresiones-inversas": [
    ["unidad-3", "Dos colonias tienen 3 individuos el día cero. A añade seis al día y B duplica su tamaño cada día. ¿Cuándo supera B por primera vez a A, contando solo días enteros?", "Para los días 0, 1, 2 y 3, A tiene 3, 9, 15 y 21 individuos. B tiene 3, 6, 12 y 24. La primera superioridad estricta de B ocurre el día 3."],
  ],
  "puente-universidad": [
    ["unidad-3", "Se afirma que f(x)=5x−1 es continua en 2. Para una tolerancia ε>0 en la salida, ¿qué tolerancia en x garantiza esa afirmación para todos los puntos cercanos?", "f(2)=9 y la distancia entre la salida y 9 es 5 veces la distancia de x a 2. Tomar δ=ε/5 asegura que si esta última distancia es menor que δ, la primera es menor que ε. Esto sirve para toda ε positiva."],
    ["unidad-2", "Se afirma «para cada natural n hay un natural m mayor que n con P(m)». ¿Qué tendría que ocurrir para invalidar la afirmación?", "Tendría que existir algún n para el que todos los naturales m mayores que n incumplan P. Un único m que incumpla P no basta, porque otro m posterior podría cumplirla."],
    ["unidad-4", "Para f(x)=x² en la recta real, ¿qué imagen tiene [−2,1] y qué preimagen tiene [1,4]?", "Los cuadrados de [−2,1] recorren de 0 a 4, incluidos ambos extremos. Para la preimagen se pide 1≤x²≤4: sirven [−2,−1] y [1,2]."],
    ["unidad-5", "Una medición impone (a−3)x=a²−9. Clasifica todas las soluciones reales para cada ajuste a.", "El segundo miembro factoriza como (a−3)(a+3). Cuando a≠3 se obtiene x=a+3. En a=3 la igualdad original es 0=0 y todo real es solución."],
  ],
  "grado-logica": [
    ["unidad-3", "En el modelo con dominio {0,1} y relación R verdadera solo en (0,1) y (1,0), ¿son verdaderas «para todo x existe y con R(x,y)» y «existe y para todo x con R(x,y)»?", "Sí a la primera: para cada x sirve el otro elemento. Para la segunda, ningún y sirve para ambos valores de x porque R(y,y) es falsa. El orden de los cuantificadores cambia lo exigido."],
    ["unidad-4", "Se pretende listar todas las sucesiones infinitas de ceros y unos en filas numeradas por los naturales. ¿Cómo decidir si una lista así podría ser completa?", "Construye una sucesión cuyo término n sea 1 menos el término n de la fila n. No coincide con ninguna fila: difiere de cada una en la posición que lleva su número. Toda lista propuesta deja fuera al menos esa sucesión."],
  ],
  "grado-combinatoria": [
    ["unidad-3", "¿Cuántas palabras distintas pueden formarse con todas las letras de BANANA, aunque no figuren en el diccionario?", "Hay seis posiciones. Escoge tres de ellas para A, entre las tres restantes escoge dos para N y la última queda para B. Hay 20·3=60 palabras distintas."],
  ],
  "grado-lineal": [
    ["unidad-2", "En el plano real se identifican puntos que difieren en un múltiplo de (1,1). ¿Representa el eje horizontal a cada clase exactamente una vez?", "Para (a,b), restar b(1,1) produce (a−b,0), un representante horizontal. Si dos puntos horizontales difieren en t(1,1), la componente vertical obliga a t=0. Luego son iguales. Es una descomposición en suma directa."],
  ],
  "grado-ortonormal": [
    ["unidad-3", "Una transformación manda (x,y) a (5x,0,02y). ¿Qué medidas de alargamiento extremo tiene? Si se reconstruye la entrada, ¿qué efecto tiene un error de 0,01 en la segunda coordenada de salida?", "Los ejes ortogonales se escalan por 5 y 0,02. Son los valores singulares máximo y mínimo y su cociente es 250. Al invertir se divide la segunda coordenada por 0,02. Un error de 0,01 pasa a 0,5 en la entrada."],
  ],
  "grado-analisis-real": [
    ["problemas-de-transferencia", "Un programa reemplaza cos(0,1) por 0,995, en radianes. ¿Puede garantizar un error inferior a 0,000005 sin consultar el valor del coseno?", "El polinomio de Taylor de grado tres en cero es 1−x²/2 y en 0,1 vale 0,995. La cuarta derivada es cos x y su valor absoluto no supera 1. El resto está acotado por 0,1⁴/24, aproximadamente 0,000004167, menor que el límite."],
  ],
  "grado-multidimensional": [
    ["problemas-de-transferencia", "El par de lecturas (u,v)=(x²+y,y) procede de un punto próximo a (2,1). ¿Hay una reconstrucción única en ese entorno? ¿Y en todo el plano?", "La diferencia u−v es x². Cerca de (2,1), x es positivo y se recupera como √(u−v), mientras y=v. La lectura (5,1) corresponde también a (−2,1) fuera de ese entorno, así que falla la unicidad global."],
  ],
  "grado-campos": [
    ["problemas-de-transferencia", "Un disco de radio 3 está en el plano z=0. Sobre el borde se recorre el campo (−y,x,0) en sentido horario visto desde z positivo. ¿Qué circulación produce en una vuelta?", "El rotacional es (0,0,2). La orientación horaria corresponde a normal hacia abajo. El producto con esa normal vale −2 y el área es 9π. La circulación es −18π."],
  ],
  "grado-topologia": [
    ["unidad-2", "En el espacio (0,1) toma los abiertos Uₙ=(1/n,1), n≥2. ¿Cubren todo el espacio? ¿Puede una selección finita seguir cubriéndolo?", "Cada x>0 pertenece a Uₙ cuando n>1/x. En un conjunto finito de índices hay un máximo N y, como los abiertos crecen, su unión es U_N. Queda fuera 1/(2N). Es una cubierta abierta sin subcubierta finita."],
  ],
  "grado-diferencial": [
    ["unidad-3", "Un cilindro circular tiene radio 2. En un punto, ¿qué magnitudes tienen sus dos curvaturas principales? ¿La circunferencia horizontal que pasa por él es geodésica?", "La normal no cambia a lo largo de una generatriz: la curvatura principal axial es 0. En la dirección circular su magnitud es 1/2. Al desarrollar el cilindro, una circunferencia horizontal se vuelve una recta horizontal. Por tanto es una geodésica local."],
  ],
  "grado-aritmetica": [
    ["unidad-4", "En F₂[t]/(t²+t+1) llama α a la clase de t. ¿Qué elemento multiplicado por α produce 1 y por qué el cociente es un cuerpo?", "La relación es α²+α+1=0. En característica dos, α(α+1)=1, por lo que su inverso es α+1. El cuadrático no se anula ni en 0 ni en 1, por lo que es irreducible sobre F₂ y el cociente es un cuerpo."],
  ],
  "grado-laurent": [
    ["unidad-3", "La aplicación z↦z³ envía el origen al origen. ¿En qué puntos conserva localmente los ángulos orientados entre curvas regulares?", "Su derivada es 3z². Fuera de cero la diferencial multiplica por un complejo no nulo, que gira y escala sin cambiar ángulos. En cero la derivada se anula y la función triplica los argumentos de los rayos, de modo que allí no es conforme."],
  ],
  "grado-fubini": [
    ["unidad-2", "En [0,1], f vale 1 salvo en los racionales, donde vale 6, y g vale 1 en todos los puntos. ¿Coinciden sus integrales de Lebesgue? ¿Coinciden en todo punto?", "Los puntos donde difieren forman un conjunto numerable y de medida cero. Por tanto coinciden casi en todas partes y sus dos integrales valen 1. En un racional, por ejemplo 1/2, sus valores sí difieren."],
  ],
  "grado-funcional": [
    ["unidad-1", "En el espacio de sucesiones de soporte finito con norma ℓ², define xₙ con las primeras n entradas 1,1/2,…,1/n y ceros después. ¿Bastan las distancias cada vez menores entre sus colas para que tenga límite en ese espacio?", "Para m>n la distancia al cuadrado es la suma de 1/k² entre n+1 y m, que tiende uniformemente a cero al crecer n. La sucesión es de Cauchy. Su único límite posible tendría entrada 1/k para todo k y soporte infinito. El espacio de soporte finito no es completo."],
    ["unidad-4", "Una señal vale cero hasta t=2 y luego toma el valor e⁻⁽ᵗ⁻²⁾. ¿Cuál es su transformada de Laplace para s real y dónde converge?", "La integral unilateral empieza en 2. Con u=t−2 queda e^(−2s) por la integral de e^(−(s+1)u) desde 0 hasta infinito. Converge si s>−1 y vale e^(−2s)/(s+1)."],
  ],
  "grado-edo": [
    ["unidad-3", "Un sistema cumple x′=−2x, y′=y. ¿Vuelven al origen todas las trayectorias que empiezan muy cerca? Describe las que sí vuelven.", "Las soluciones son x(t)=x₀e^(−2t) e y(t)=y₀eᵗ. El primer término siempre decae, pero el segundo crece en magnitud salvo que y₀=0. Solo se acercan al origen los puntos del eje x. El equilibrio es de tipo silla."],
  ],
  "grado-estimacion": [
    ["unidad-1", "Para un modelo uniforme entre 0 y θ se registran 2, 4 y 6. ¿Qué θ igualaría la media del modelo con la observada? ¿Concuerda con que 6 haya podido observarse?", "La media muestral es 4. La media teórica del uniforme es θ/2. Igualarlas exige θ=8. El dato mayor, 6, pertenece a [0,8], de modo que el ajuste es compatible con el rango observado."],
  ],
  "grado-estocasticos": [
    ["problemas-de-transferencia", "Un contador N(t) sigue un proceso de Poisson de tasa 4 por hora. Tras observar toda la historia hasta la hora s<t, ¿qué valor medio condicional tiene N(t)−4t? ¿Define una martingala?", "Los incrementos posteriores a s son independientes de la historia y tienen media 4(t−s). Así, la media condicional es N(s)+4(t−s)−4t=N(s)−4s. El proceso compensado es integrable, adaptado y cumple la igualdad de martingala."],
  ],
  "grado-aproximacion": [
    ["unidad-2", "Dos tramos lineales unen (0,0), (1,2) y (2,1). ¿Qué valor interpolan en 1,5 y qué regularidad pierde la curva al pasar por 1?", "Entre x=1 y x=2 el valor baja de 2 a 1. A medio camino vale 1,5. Los tramos se tocan, pero sus pendientes son 2 y −1 y las derivadas laterales no coinciden. El interpolante es continuo y no derivable en el nudo."],
    ["unidad-3", "Se estima f′(1) para f(x)=x² con [f(1+h)−f(1)]/h. En aritmética exacta, ¿cómo depende el error de h? Si cada medición puede errar en 0,001, ¿ayuda siempre disminuir h?", "El cociente exacto es 2+h y la derivada vale 2, así que el error de truncamiento tiene magnitud abs(h). Los dos errores de medición pueden sumarse hasta 0,002 en el numerador: aportan hasta 0,002/abs(h). Un paso demasiado pequeño amplifica el ruido."],
    ["unidad-4", "Una malla actualiza cada temperatura interior según T nueva=(1−2r)·T central+r·T izquierda+r·T derecha. Si los vecinos están a 0 y el centro a 10, ¿qué predicen r=0,3 y r=0,6? ¿Cuál respeta el intervalo anterior?", "Con r=0,3 queda 4. Con r=0,6 queda −2, por debajo de las tres temperaturas de entrada. Cuando 0≤r≤1/2 los tres pesos son no negativos y suman uno: una actualización no puede salir del intervalo de entrada."],
  ],
  "grado-algoritmos": [
    ["unidad-3", "Dos equipos comparan búsquedas aleatorias y uno descarta los ensayos lentos antes de publicar su media. ¿Qué registro y qué diseño permitirían comprobar una comparación justa?", "Fija antes las entradas, la medida de coste y el número de repeticiones. Conserva todos los resultados, las semillas y las versiones. Usa entradas comparables para ambos métodos y varias semillas independientes. Una sola semilla facilita repetir un ensayo, pero no mide la variabilidad."],
  ],
  "grado-defensa": [
    ["unidad-1", "Un contador informa únicamente del total x+y=18. Un informe estima x=10 e y=8 como valores únicos. ¿Qué observación permitiría distinguir esa propuesta de x=9 e y=9?", "El total de ambos pares es 18, así que resulta insuficiente. Una lectura separada de x o una segunda relación independiente como x−y los distingue: las diferencias serían 2 y 0, respectivamente."],
  ],
  "topologia-algebraica": [
    ["unidad-1", "Una superficie triangulada cerrada y conexa tiene 8 caras triangulares y 6 vértices. Cada arista pertenece exactamente a dos caras. ¿Cuántas aristas tiene y cuál es su característica de Euler?", "Las caras aportan 3·8=24 incidencias cara–arista. Cada arista se cuenta dos veces, así que hay 12 aristas. La característica es V−E+F=6−12+8=2."],
  ],
  "topologia-diferencial": [
    ["unidad-1", "Para f(x,y)=x²−y², ¿es 1 un valor regular? ¿Y 0? Describe qué ves cerca del origen en el nivel cero.", "El gradiente (2x,−2y) solo se anula en el origen. Como allí f=0, ningún punto del nivel 1 es crítico y 1 es regular. En cambio 0 es un valor crítico. Su nivel está formado por y=x e y=−x, que se cruzan en el origen."],
    ["unidad-2", "Dos coordenadas de la misma curva son u y v=eᵘ. En u=0 la velocidad du/dt es −3. ¿Qué velocidad mediría la coordenada v y dónde existe la transformación inversa?", "Por la regla de la cadena dv/dt=eᵘ·du/dt. En u=0 da −3. El cambio lleva la recta real al intervalo positivo, donde la inversa log v es suave. En v≤0 esa inversa real no existe."],
  ],
  "geometria-riemanniana": [
    ["unidad-3", "Una esfera de radio 10 cm tiene un paralelo situado a 60° de latitud norte. ¿Qué longitud tiene una vuelta completa a lo largo de ese paralelo?", "En una sección por el eje, el radio del paralelo es la proyección horizontal del radio de la esfera: 10 cos 60°=5 cm. La longitud de una vuelta es 2π·5=10π cm."],
  ],
  "geometria-algebraica": [
    ["unidad-1", "En el plano real, ¿qué conjunto de puntos satisface xy−2y=0? ¿Qué puntos satisfacen además x+y=3?", "Factorizar y(x−2)=0 muestra la unión del eje y=0 con la recta x=2. En la primera rama la segunda condición impone x=3; en la otra impone y=1. Los puntos son (3,0) y (2,1)."],
    ["unidad-2", "Para la cúbica F(x,y)=y²−x³−x²=0 sobre los reales, ¿qué puntos son singulares?", "Se requiere F=Fₓ=Fᵧ=0. Como Fᵧ=2y, y debe ser cero. Fₓ=−3x²−2x se anula en 0 y −2/3. Al sustituir en F, solo el origen pertenece a la curva y es singular."],
    ["unidad-3", "En la recta afín, ¿cuántos puntos tiene x²+1=0 sobre ℝ, sobre ℂ y sobre el cuerpo de cinco elementos?", "En ℝ un cuadrado no puede valer −1. En ℂ hay dos raíces, i y −i. Módulo 5 se pide x²=4 y las soluciones son 2 y 3. La ecuación es la misma y los puntos dependen del cuerpo."],
  ],
  "algebra-conmutativa": [
    ["unidad-1", "En ℤ compara los ideales (7) y (15). ¿Para cuáles obliga ab perteneciente al ideal a que al menos uno de a,b pertenezca a él?", "7 es primo: si divide ab, divide algún factor. Luego (7) es un ideal primo. El producto 3·5 está en (15) y ninguno de los dos factores pertenece a (15), de modo que (15) no es primo."],
    ["unidad-2", "Se permiten fracciones de enteros con denominador potencia de 3. ¿Pasan a ser invertibles 9 y 2? Justifica tus dos decisiones.", "9 tiene inverso 1/9, que sí pertenece al anillo. Si 2 tuviera inverso a/3ⁿ, resultaría 2a=3ⁿ, imposible porque una potencia de 3 es impar."],
    ["unidad-3", "En ℝ[x]/(x²−1), ¿son iguales las clases de x³+2 y x+2? ¿Tienen inverso las clases de x y de x−1?", "La diferencia x³−x=x(x²−1) es nula en el cociente. Allí x²=1 y x es su propio inverso. En cambio (x−1)(x+1)=0 con x+1 no nulo. Por tanto x−1 es divisor de cero y no es invertible."],
  ],
  "representaciones": [
    ["unidad-1", "Una simetría g del cuadrado es un giro de 90° alrededor del origen. En el plano actúa por (x,y)↦(−y,x). ¿Qué matriz representa g en la base usual y qué comprueba que respeta la relación g⁴=e?", "Las imágenes de los dos vectores base son (0,1) y (−1,0); forman las columnas de la matriz. Dos aplicaciones dan (−x,−y), y otras dos devuelven (x,y). Así su cuarta potencia es la identidad, como exige la relación."],
  ],
  "combinatoria-avanzada": [
    ["unidad-1", "En el producto (1+x+x²)(1+x²+x⁴), ¿qué cuenta el coeficiente de x⁴ y cuánto vale?", "Al escoger un término de cada factor, los exponentes se suman. Para obtener 4 sirven 0+4 y 2+2. Cada elección tiene coeficiente 1, así que el coeficiente total es 2."],
    ["unidad-3", "Tres cajas distintas reciben siete fichas idénticas. Cada caja admite hasta cuatro. ¿Cuántos repartos hay?", "Sin tope hay C(9,2)=36 repartos. Para una caja con al menos cinco fichas reserva cinco y distribuye las dos restantes de C(4,2)=6 maneras. Hay tres cajas y nunca pueden exceder el límite dos a la vez. Quedan 36−18=18 repartos."],
  ],
  "categorias": [
    ["unidad-1", "Hay funciones f:A→B, g:C→B y h:B→D. ¿Cuáles de h∘f, f∘g y h∘g están definidas a partir solo de esos tipos?", "h∘f y h∘g existen pues f y g terminan en B, dominio de h. La primera va de A a D y la segunda de C a D. Para f∘g haría falta que la llegada de g permitiera entrar en A, algo que no se ha supuesto."],
    ["unidad-3", "A cada grupo se le asocia su conjunto subyacente y a cada homomorfismo su misma función. Si g∘f es un homomorfismo compuesto, ¿qué imagen tiene y qué ocurre con las identidades?", "Para cualquier elemento x, olvidar la estructura lleva el compuesto a x↦g(f(x)), que coincide con componer las dos funciones subyacentes. La identidad sigue enviando cada elemento a sí mismo. Se conservan composición e identidades: es un funtor."],
  ],
  "operadores": [
    ["unidad-1", "En ℝ² con norma euclídea, T(x,y)=(−3y,x). ¿Cuál es la mayor razón entre la longitud de salida y la de entrada no nula y en qué dirección se alcanza?", "La razón al cuadrado es (9y²+x²)/(x²+y²), a lo sumo 9. Para x=0, y≠0, vale 9. La norma del operador es 3 y se alcanza sobre el eje vertical."],
  ],
  "variaciones": [
    ["unidad-2", "Entre curvas suaves en [0,1] con y(0)=0 e y(1)=3, se mide J(y)=∫₀¹(y′)². ¿Qué trayectoria minimiza J y cómo certificas que es un mínimo global?", "La ecuación de Euler–Lagrange da y″=0. Con los extremos, y=3t. Para cualquier otra curva escribe y=3t+η con η(0)=η(1)=0. Al integrar (3+η′)² el término cruzado es 6[η]₀¹=0 y queda 9+∫(η′)²≥9."],
    ["unidad-3", "Se admiten curvas con y(0)=1, y(1)=2 e integral de y fijada. De las perturbaciones η₁=t(1−t) y η₂=t(1−t)(t−1/2), ¿cuáles sirven para y+εη con cualquier ε?", "Ambas se anulan en los extremos. Para conservar la integral también hace falta ∫η=0. η₁ es positiva en el interior y no lo cumple. η₂ cambia de signo simétricamente al reflejar t en 1−t y su integral es cero."],
  ],
  "distribuciones-generalizadas": [
    ["unidad-2", "Una señal vale −1 para x<2 y 4 para x>2. ¿Cuál es su derivada en el sentido de distribuciones y qué resultado produce al aplicarla a una prueba φ?", "La señal es constante a intervalos y en 2 da un salto de 5. Integrar por partes en cada lado del salto da −∫fφ′=5φ(2). La derivada es 5δ₂."],
  ],
  "control-optimo": [
    ["unidad-2", "Una máquina alcanza el destino en un minuto gastando 9 unidades de energía o en tres minutos gastando 3. Si se minimiza energía más λ veces los minutos, con λ≥0, ¿qué opción conviene?", "Los costes son 9+λ y 3+3λ. Se igualan cuando 6=2λ, es decir, λ=3. Por debajo de 3 conviene la lenta, por encima la rápida y en 3 empatan."],
    ["unidad-3", "Un móvil parte de 0 y satisface x′=u con −2≤u≤2. Debe estar en 9 a las cuatro unidades de tiempo. ¿Hay algún plan admisible y cuál es el primer instante en que podría llegar?", "El mayor desplazamiento en cuatro unidades es 2·4=8, así que el encargo es inviable. Mantener u=2 alcanza 9 en 4,5 unidades, y la cota de velocidad demuestra que es el primer instante posible."],
  ],
  "actuarial": [
    ["unidad-1", "Una póliza paga 500 dentro de dos años solo si ocurre un evento de probabilidad 0,2. El factor de descuento de hoy a esa fecha es 0,9. ¿Cuál es el valor actual esperado del pago?", "Si ocurre, el valor de hoy es 500·0,9=450; si no, es cero. Al ponderar los dos valores actuales por su probabilidad se obtiene 0,2·450+0,8·0=90."],
  ],
  "aprendizaje-estadistico": [
    ["unidad-2", "Se selecciona el modelo que minimiza error de entrenamiento más λ por cada parámetro. A tiene error 12 y dos parámetros. B tiene error 8 y seis parámetros. ¿Qué modelo elige cada valor de λ≥0?", "A cuesta 12+2λ y B, 8+6λ. Se igualan en λ=1. Para λ menor que 1 domina el menor error de B; para λ mayor que 1 domina la menor complejidad de A."],
    ["unidad-3", "En 200 pacientes hay 10 positivos. Un clasificador que siempre indica «negativo» acierta el 95 %. ¿Qué porcentaje de positivos y qué porcentaje de negativos detecta?", "Marca mal los 10 positivos: sensibilidad 0/10=0 %. Marca bien los 190 negativos: especificidad 190/190=100 %. La precisión global 190/200 oculta que se pierden todos los casos positivos."],
  ],
  "computacion-cientifica": [
    ["unidad-1", "Una simulación da 5,40 con paso h, 5,10 con h/2 y 5,025 con h/4. Si predomina un término de error Chᵖ, ¿qué orden y qué valor límite sugieren esas cifras?", "Las diferencias sucesivas son 0,30 y 0,075. Su cociente 4 sugiere 2ᵖ=4 y p=2. El último error estimado es 0,075/(4−1)=0,025. Al restarlo a 5,025 se estima el límite 5. La conclusión depende del modelo de error."],
  ],
  "logica-computabilidad": [
    ["unidad-1", "Un programa acepta una palabra si encuentra una prueba dentro de una enumeración infinita y nunca responde cuando no hay prueba. ¿Reconoce o decide el conjunto de palabras con prueba?", "Reconoce el conjunto si toda prueba válida aparece en la enumeración y solo se aceptan pruebas correctas. Decidir exigiría además terminar y rechazar para toda palabra sin prueba. La búsqueda descrita no ofrece esa terminación."],
    ["unidad-2", "En aritmética, las expresiones «2+3» y «5» son cadenas distintas. ¿Significa esto que la igualdad 2+3=5 es falsa? Distingue la parte sintáctica y la semántica.", "La sintaxis distingue las cadenas y determina si forman términos válidos. La semántica asigna a cada término un valor en un modelo. En los naturales con suma usual ambos denotan el número 5 y la igualdad es verdadera."],
    ["unidad-3", "Una búsqueda examina los enteros n, n+1,… hasta encontrar un múltiplo de 7, con n≥0. ¿Qué cota de pasos permite asegurar que termina para toda entrada?", "Cada bloque de siete enteros consecutivos incluye exactamente un múltiplo de 7. Desde n hasta n+6 se encuentra uno. Bastan como máximo siete comprobaciones, incluida la de n."],
  ],
  "optimizacion-discreta": [
    ["unidad-2", "Un objeto de peso 2 vale 5, otro de peso 3 vale 8 y otro de peso 4 vale 10. En una mochila de capacidad 5 cada objeto puede tomarse una sola vez. ¿Cuál es el valor óptimo y qué comparación lo certifica?", "Si se toma el de peso 4, queda una plaza y el valor es 10. Si se deja fuera, caben juntos los otros dos y aportan 13. Ninguna selección que los omita puede mejorar 13, pues los valores son positivos. El óptimo es 13."],
  ],
  "teoria-juegos": [
    ["unidad-1", "Ana escoge U o D y Bea L o R. Los pagos (Ana,Bea) son UL=(2,2), UR=(0,3), DL=(3,0) y DR=(1,1). ¿Qué resultados son equilibrios de Nash en estrategias puras?", "Para Ana, D mejora a U frente a ambas decisiones de Bea. Para Bea, R mejora a L frente a ambas decisiones de Ana. La única pareja de mejores respuestas mutuas es (D,R). Nadie puede mejorar cambiando sola."],
  ],
  "informacion-codigos": [
    ["unidad-2", "Las palabras válidas de un código binario son 00000 y 11100. ¿Cuántos errores arbitrarios de bit puede detectar con seguridad? ¿Y corregir?", "Difieren en tres posiciones: distancia mínima 3. Con uno o dos cambios no se alcanza la otra palabra válida, así que detecta hasta dos. Las bolas de radio uno no se tocan. Con dos cambios hay mensajes recibidos compatibles con ambas palabras a distancia como máximo dos: solo corrige uno con garantía."],
    ["unidad-3", "Un alfabeto se codifica como A=0, B=10 y C=11. Sin espacios entre símbolos, ¿qué texto representa 011100? ¿Puede tener otra lectura?", "El cero inicial es A. Los dos unos siguientes son C; después 10 es B y el cero final es A. Sale ACBA. Ninguna palabra de código es prefijo de otra, por lo que la lectura desde el principio es única."],
  ],
  "criptografia-matematica": [
    ["unidad-1", "En un reloj de once posiciones, una rueda transforma x en 7x módulo 11. Si marca 4 después de la transformación, ¿qué posición había antes?", "Como 7·8=56≡1 módulo 11, multiplicar por 8 deshace la transformación. La entrada es 8·4=32≡10 módulo 11. Al verificar, 7·10=70≡4."],
    ["unidad-2", "Sobre las tres fichas A, B y C, P intercambia A y B y Q intercambia B y C. ¿Dónde termina A si se aplica primero P y después Q? ¿Qué ocurre al invertir el orden?", "Primero P envía A a B y después Q envía B a C. Al invertir el orden Q deja A fija y luego P la envía a B. Los destinos C y B son distintos y componer estas dos permutaciones depende del orden."],
  ],
  "financiera-valoracion": [
    ["unidad-1", "Un bono paga 40 al cabo de un año y 140 al cabo de dos. Los factores de descuento para hoy son 0,95 y 0,88. ¿Cuánto valen ambos pagos juntos hoy?", "Cada pago requiere el factor de su vencimiento. El primero vale 38 y el segundo 123,20. Juntos valen 161,20 en la misma moneda de los pagos."],
    ["unidad-2", "Un activo cuesta 10 hoy y pagará 8 o 14. Otro cuesta 1 y pagará 1 en ambos escenarios. ¿Qué cartera reproduce un contrato que paga 0 en el primero y 6 en el segundo y cuánto cuesta?", "Para cantidades a y b se requieren 8a+b=0 y 14a+b=6. Al restar se obtiene a=1 y después b=−8. Comprar una unidad del activo y pedir prestadas ocho unidades del otro cuesta 10−8=2 y reproduce ambos pagos."],
  ],
  "unidad-fracciones": [
    ["taller-integrado-2", "Una jarra contiene 7/8 L. Se llenan vasos de 1/3 L hasta que ya no quede para otro vaso entero. ¿Cuántos vasos completos salen, qué cantidad sobra y qué fracción de otro vaso llenaría?", "Dos vasos consumen 2/3 L. Quedan 7/8−2/3=5/24 L. Como cada vaso admite 8/24 L, el resto llena 5/8 de otro vaso."],
  ],
  "dos-circunferencias": [
    ["taller-integrado-1", "Dos aros tienen centros en (0,0) y (4,0). El primero tiene radio 7 y el segundo radio r>0. ¿Qué radios producen exactamente un punto de contacto? Identifica ese punto en cada caso.", "Los centros distan 4. La tangencia exterior exigiría 7+r=4 y es imposible. Para tangencia interior la diferencia de radios vale 4, lo que da r=3 o r=11. En el primer caso se tocan en (7,0). En el segundo, en (−7,0)."],
  ],
  "polinomios-ruffini": [
    ["taller-integrado-1", "Un polinomio P deja resto 5 al dividirlo entre x−2 y resto −1 al dividirlo entre x+1. ¿Cuál es el resto al dividir P entre (x−2)(x+1)?", "El resto tiene grado menor que dos. Escríbelo como ax+b. En 2 y −1 coincide con P, así que 2a+b=5 y −a+b=−1. Restar da 3a=6 y b=1. El resto es 2x+1."],
  ],
  "decisiones-modelos": [
    ["problemas-de-transferencia", "Un taller puede producir 10 piezas por 130 € o 11 por 146 €. Un comprador ofrece 15 € por la undécima pieza. Las primeras diez ya se han vendido. ¿Conviene aceptar el encargo si solo importa el beneficio?", "La pieza adicional cuesta 146−130=16 €, un euro más que el ingreso extra. Rechazar el encargo deja un beneficio un euro mayor. El coste medio inicial de 13 € no mide el efecto de fabricar otra pieza."],
  ],
  "geometria-razonamiento": [
    ["problemas-de-transferencia", "Una ampliación lleva A=(1,1) a A′=(−2,−2) y B=(2,0) a B′=(−4,0). ¿Dónde está el centro y qué le ocurre a un área de 3 cm²?", "Las rectas AA′ y BB′ se cruzan en el origen. Cada vector desde ese centro se multiplica por −2, así que la imagen aparece en el rayo opuesto y duplica la longitud. El área se multiplica por el cuadrado de la razón: resulta 12 cm²."],
  ],
  "tecnicas-integracion": [
    ["problemas-de-transferencia", "Un ascensor tiene velocidad v(t)=t−2 m/s desde t=0 hasta t=4. ¿Cuánto cambia su altura, qué distancia recorre y cuál es su velocidad media?", "La velocidad pasa de −2 a 0 y luego a 2. Cada mitad forma un triángulo de área 2 bajo la gráfica en valor absoluto. El cambio neto es −2+2=0 m, la distancia es 2+2=4 m y la velocidad media es 0/4=0 m/s."],
  ],
  "probabilidad-aproximaciones": [
    ["problemas-de-transferencia", "En 400 ensayos independientes con probabilidad 1/2 de éxito se aprueba con al menos 210 éxitos. ¿Qué probabilidad aproximada de aprobar da una aproximación normal que tenga en cuenta las cuentas enteras?", "La media es 200 y la desviación es √(400·0,5·0,5)=10. El primer entero admitido, 210, está representado por la zona a partir de 209,5. El valor tipificado es 0,95 y la cola superior normal vale aproximadamente 0,171."],
  ],
  "optimos-regiones": [
    ["problemas-de-transferencia", "Se eligen x,y reales no negativos con 2x+y≤8 y x+y≤5. ¿Cuál es el máximo de 3x+2y y cómo sabes que ningún otro punto lo supera?", "Sumar las dos restricciones produce 3x+2y≤13. Las dos fronteras se cruzan en x=3, y=2, que es admisible y alcanza 13. La cota y el punto que la alcanza certifican el óptimo."],
  ],
  "repartos-elecciones": [
    ["problemas-de-transferencia", "Hay tres puestos. Dos listas reciben 50 votos cada una y se aplica cuota de Hare con mayores restos. ¿Está determinado el reparto sin ninguna regla adicional?", "La cuota es 100/3. Cada lista recibe inicialmente la parte entera de 1,5, un puesto. Queda uno y ambas tienen resto 0,5. El método necesita una regla de desempate para decidir entre 2–1 y 1–2."],
  ],
  "volumenes-secciones": [
    ["problemas-de-transferencia", "Un cajón rectangular abierto tiene 12 cm de largo, 10 de ancho y 8 de alto por fuera. Sus paredes y su fondo tienen 1 cm de espesor. ¿Qué volumen de agua cabe hasta el borde?", "La longitud y la anchura pierden dos espesores: quedan 10 y 8 cm. Al estar abierto solo se descuenta el fondo en altura, que queda en 7 cm. El volumen interior es 10·8·7=560 cm³ o 560 mL."],
  ],
  "trigonometria-terreno": [
    ["problemas-de-transferencia", "Una persona observa la punta de una torre desde dos puntos del mismo terreno horizontal, alineados con su base. En el más cercano el ángulo es 45° y, al alejarse 12 m, es 30°. El instrumento está a 1,5 m del suelo. ¿Cuál es la altura de la torre?", "Llama d a la distancia cercana y H a la altura por encima del instrumento. Como tan 45°=1, H=d. Para la segunda posición H/(d+12)=1/√3. De ahí d=12/(√3−1)=6(√3+1). La altura total es 1,5+6(√3+1) m."],
  ],
  "proyecciones-simetrias": [
    ["problemas-de-transferencia", "Una lámpara está en (5,0) y un raíl sigue la recta y=2x. ¿Qué punto del raíl queda más cerca de la lámpara y dónde se vería esta al reflejarla en él?", "Los puntos del raíl son (t,2t). La perpendicular desde la lámpara debe tener producto escalar cero con (1,2), así que (5−t)−4t=0. El pie es (1,2). Es el punto medio entre la lámpara y su imagen, que está en 2(1,2)−(5,0)=(−3,4)."],
  ],
  "muestreo-azar": [
    ["problemas-de-transferencia", "Se elige a un alumno al azar entre dos. Ana lleva dos rotuladores rojos y Bea uno rojo y cuatro verdes. La persona elegida entrega al azar uno de los suyos. ¿Qué probabilidad hay de que sea rojo?", "Cada persona tiene probabilidad 1/2 de ser elegida. Con Ana la probabilidad condicional es 1 y con Bea es 1/5. El total es 1/2+1/10=3/5. Contar tres rojos entre siete correspondería a sortear directamente un rotulador de la colección conjunta."],
  ],
  "analisis-medida": [
    ["problemas-de-transferencia", "En un espacio con tres átomos disjuntos A,B,C se mide μ(A∪B)=0,7 y μ(B∪C)=0,8. La masa total es 1. ¿Qué masas tienen los tres átomos?", "El complemento de A∪B es C, así que μ(C)=0,3. Análogamente μ(A)=0,2. Luego μ(B)=1−0,2−0,3=0,5. Las tres masas son no negativas y reconstruyen las dos medidas."],
  ],
  "complejo-holomorfas": [
    ["problemas-de-transferencia", "Para f(x+iy)=x²−y²+2ixy+3i, ¿existe derivada compleja en todo punto y qué valor tiene en 1+i?", "Se reconoce f(z)=z²+3i. Desarrollar f(z+h)−f(z)=2zh+h² y dividir entre h da límite 2z con independencia de la dirección. En 1+i vale 2+2i. También se cumplen uₓ=vᵧ=2x y uᵧ=−vₓ=−2y en todo el plano."],
  ],
  "edp-contornos": [
    ["problemas-de-transferencia", "Una cuerda con extremos fijos en 0 y π satisface uₜₜ=uₓₓ. Parte de u(x,0)=2 sen(2x) y uₜ(x,0)=4 sen(2x). ¿Qué perfil tendrá en t=π/4?", "El modo espacial sen(2x) respeta los extremos. Su amplitud A cumple A″+4A=0, con A(0)=2 y A′(0)=4. Resulta A(t)=2cos(2t)+2sen(2t). Al llegar a π/4 vuelve a valer 2: el perfil es 2sen(2x)."],
  ],
  "analisis-uniforme": [
    ["problemas-de-transferencia", "Para fₙ(x)=x/(n+x), n≥1, ¿puede un solo índice n asegurar fₙ(x)<0,01 para todo x≥0? ¿Qué cambia en [0,2]?", "En toda la semirrecta el punto x=n da 1/2, por grande que sea n. En [0,2] la función crece con x, así que basta 2/(n+2)<0,01. Cualquier n≥199 cumple la desigualdad estricta. El dominio cambia la posibilidad de una cota uniforme."],
  ],
  "tfg-modelizacion": [
    ["unidad-1", "Un colegio afirma que «el nuevo horario funciona mejor». Tienes registros de llegadas entre septiembre y diciembre. ¿Qué pregunta concreta podrías evaluar y qué comparación sería necesaria antes de atribuir un efecto al horario?", "Una pregunta medible es si bajó el porcentaje de llegadas más de cinco minutos tarde. Define días, alumnado y forma de contar. Compara periodos equivalentes y, si es posible, grupos con y sin cambio. Vacaciones o transporte pueden explicar una diferencia incluso sin efecto causal del horario."],
  ],
  "puente-demostraciones": [
    ["unidad-4", "Una pantalla redondea (1+1/1000)² a dos decimales y muestra 1,00. ¿Demuestra eso que la expresión vale 1? Da la diferencia exacta.", "El número es (1001/1000)²=1002001/1000000. Supera a 1 en 2001/1000000. El redondeo conserva poca precisión y puede mostrar la misma salida para valores distintos."],
  ],
  "grado-grafos": [
    ["problemas-de-transferencia", "A puede ocupar los puestos 1 y 2, B solo el 1 y C los puestos 2 y 3. Un ensayo deja a B sin puesto tras asignar A al 1 y C al 2. ¿Puede completarse la asignación y por qué ya es máxima?", "Reasigna C al 3, A al 2 y B al 1. No se repiten ni personas ni puestos. El tamaño es tres y no puede superar el número total de personas, por lo que la asignación es máxima."],
  ],
  "grado-series": [
    ["taller-integrado-2", "Las sumas parciales de una serie son Sₙ=2−(1/3)ⁿ para n≥1. ¿Qué suma tiene y cuánto queda pendiente tras los tres primeros términos?", "La suma de la serie es el límite de Sₙ. Como (1/3)ⁿ tiende a cero, vale 2. Tras tres términos queda 2−S₃=(1/3)³=1/27."],
  ],
  "grado-afin": [
    ["taller-integrado-2", "Un constructor calcula R=2A−B con puntos A=(3,2) y B=(1,5). ¿Dónde está R y por qué la construcción sigue siendo la misma al trasladar el origen?", "Resulta R=(5,−1). Si ambas coordenadas cambian en el mismo vector v, entonces 2(A+v)−(B+v)=R+v. Los coeficientes suman uno, así que el resultado cambia como un punto y es independiente de la elección de origen."],
  ],
  "grado-estructuras": [
    ["problemas-de-transferencia", "En ℝ[x]/(x²+1), ¿cuánto vale (2+x)(1−x) y qué inverso tiene 1−x?", "El producto antes de reducir es 2−x−x². En el cociente x²=−1 y queda 3−x. Como (1−x)(1+x)=2, el inverso de 1−x es (1+x)/2."],
  ],
  "grado-dinamica": [
    ["taller-integrado-1", "Una transformación intercambia dos puntos y sus derivadas allí valen −3 y 1/6. ¿Qué efecto tienen muchas vueltas completas sobre una perturbación pequeña y cuándo vuelve al mismo lado?", "La derivada de una vuelta completa es el producto −3·(1/6)=−1/2. En la aproximación lineal la magnitud se reduce a la mitad con cada vuelta y cambia de lado. Tras dos vueltas completas queda en el lado inicial con un cuarto de la magnitud."],
  ],
  "grado-edp-debiles": [
    ["taller-integrado-1", "En (0,1), la función u(x)=x²−x se anula en los extremos. Para toda prueba suave v que también se anula allí, ¿qué f constante cumple ∫u′v′=∫fv?", "Al integrar por partes el primer miembro se obtiene [u′v]₀¹−∫u″v. El término de borde se anula porque v vale cero en ambos extremos. Como u″=2, queda ∫(−2)v y por tanto f=−2."],
  ],
  "grado-probabilidad": [
    ["problemas-de-transferencia", "X es uniforme en [−2,2] e Y=X². ¿Cuál es la probabilidad de que Y esté entre 1 y 9/4?", "Corresponde a X entre −3/2 y −1 o entre 1 y 3/2. Cada intervalo mide 1/2. La longitud favorable es 1 y la longitud total 4, así que la probabilidad es 1/4. Contar solo la raíz positiva daría la mitad."],
  ],
  "grado-modelos-datos": [
    ["problemas-de-transferencia", "Un grupo registra 1 y 3; otro, 5 y 7. ¿Qué parte de la suma total de cuadrados respecto a la media procede de diferencias entre medias de los grupos?", "La media global es 4 y las de grupo son 2 y 6. La suma entre grupos es 2(2−4)²+2(6−4)²=16. La suma dentro es 1+1+1+1=4. De la suma total 20, la parte entre grupos representa 16/20=80 %."],
  ],
  "grado-optimizacion": [
    ["taller-integrado-2", "En la recta se propone x=0 como mínimo tanto de x⁴ como de −x⁴ porque su derivada se anula allí. ¿Qué conclusión permite cada función?", "Ambas tienen derivada cero y segunda derivada cero en el origen. Para todo x≠0, x⁴>0 y −x⁴<0. El origen es mínimo estricto global de la primera y máximo estricto global de la segunda. La estacionariedad sola no decide."],
  ],
  "numeros-algebraicos": [
    ["unidad-2", "Se desarrolla formalmente (1+2⁻ˢ+2⁻²ˢ+⋯)(1+3⁻ˢ+3⁻²ˢ+⋯). ¿Aparecen los términos 12⁻ˢ y 10⁻ˢ y con qué coeficientes?", "Los productos producen términos n⁻ˢ con n=2ᵃ3ᵇ y a,b no negativos. Como 12=2²·3 aparece exactamente una vez. El número 10 tiene factor primo 5, así que su coeficiente es cero."],
    ["unidad-3", "Una suma parcial de una serie real vale exactamente 1,46 y se sabe que el resto tiene valor absoluto como máximo 0,03. ¿Qué valores de la suma puedes descartar entre 1,42, 1,48 y 1,50? ¿Puedes afirmar que vale 1,46?", "El valor total está en [1,43,1,49]. Se descartan 1,42 y 1,50. El valor 1,48 es compatible con la cota. Para afirmar igualdad con 1,46 haría falta demostrar que el resto es exactamente cero."],
  ],
  "didactica-matematica": [
    ["unidad-3", "Una alumna escribe «32−18=26» y explica que quitó el número pequeño al grande en cada columna. ¿Qué muestra su explicación y qué tarea permitiría comprobar tu interpretación?", "Su procedimiento encaja con 8−2=6 y 3−1=2, tratando las cifras como independientes. Pídele representar 32 con decenas y unidades y retirar 18 objetos. Observa si cambia una decena por diez unidades. Un nuevo caso que exija ese cambio comprueba si ha entendido el valor posicional."],
  ],
};

export function evaluacionEtapas(c, source, bank) {
  const correspondencias = leccionesPorVariante[c.id];
  if (!c.standalone || source.examen || !correspondencias) return bank;
  const revisado = bank.map(item => {
    if (item.leccion !== 'taller-integrado-1' || item.repasoLeccion) return item;
    const destino = correspondencias[item.variante];
    return destino ? {...item, repasoLeccion: destino} : {...item, repasoCurso: true};
  });
  for (const [leccion, pregunta, solucion] of problemas[c.id] || []) {
    revisado.push({leccion, pregunta, solucion, variante: 'Aplicación independiente'});
  }
  return revisado.concat(finalesDeTaller.get(c.id) || []);
}
