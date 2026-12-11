export default {
  "id": "bases-datos-relacionales",
  "title": "Bases de datos relacionales",
  "standalone": true,
  "subject": "technology",
  "stage": "Informática",
  "level": "Básico",
  "cover": "coding",
  "tagline": "Separa los datos de una biblioteca en tablas y descubre qué filas reúne cada consulta.",
  "description": "Leer una tabla como un conjunto de filas con las mismas columnas y elegir una clave primaria que identifique cada fila sin ambigüedad. Relacionar dos tablas mediante una clave foránea, decidir en qué tabla debe ir y predecir qué inserciones y borrados rechazará el sistema.",
  "palabrasClave": [
    "bases de datos",
    "consulta",
    "SQL",
    "clave primaria",
    "JOIN"
  ],
  "chapters": [
    {
      "title": "Informática · Fundamentos",
      "lessons": [
        {
          "id": "tablas-filas-columnas-y-clave-primaria",
          "title": "Tablas, filas, columnas y clave primaria",
          "summary": "Leer una tabla como un conjunto de filas con las mismas columnas y elegir una clave primaria que identifique cada fila sin ambigüedad.",
          "icon": "layers",
          "steps": [
            {
              "type": "explain",
              "title": "Observa y predice",
              "body": "La biblioteca guarda los datos de las personas socias en esta lista.\n\n| Nombre | Barrio | Año de alta |\n| --- | --- | --- |\n| Carla Ruiz | Norte | 2022 |\n| Bruno Gil | Sur | 2022 |\n| Carla Ruiz | Sur | 2024 |\n| Irene Soto | Norte | 2021 |\n\nAl margen, alguien escribió «Carla Ruiz tiene un libro sin devolver».\n\nUsando solo la hoja: (1) ¿A cuál de las dos Carla Ruiz se refiere la nota? ¿Puedes saberlo? (2) ¿Serviría añadir el barrio a la nota («Carla Ruiz, Sur»)? ¿Seguiría sirviendo si una de ellas se muda? (3) ¿Qué dato añadirías a cada línea de la hoja para que una nota así nunca fuese ambigua?",
              "notebook": {
                "model": "(1) No se puede saber: el nombre se repite. (2) Hoy serviría, porque viven en barrios distintos, pero dejaría de servir si una se muda o si se apunta otra Carla Ruiz del mismo barrio: es una coincidencia de los datos actuales, no una garantía. (3) Un número de socio distinto para cada persona, que no cambie nunca: con «socia n.º 7» la nota no admite dudas. Ese dato que identifica cada línea es lo que en una base de datos se llama clave primaria.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Una tabla reúne cosas del mismo tipo: cada fila es una cosa y cada columna, un dato sobre ella.",
              "body": "Una base de datos relacional guarda la información en tablas. La tabla socios tiene una fila por cada socio y cuatro columnas: id_socio, nombre, barrio y anio_alta. Leer una fila de izquierda a derecha es leer todo lo que se sabe de un socio: (1, Irene Soto, Norte, 2021). Leer una columna de arriba abajo es leer el mismo dato de todos: los barrios, por ejemplo.\n\n**base de datos relacional**. Conjunto de datos organizado en tablas que se relacionan entre sí por medio de valores comunes.\n\n**tabla**. Colección con nombre de filas que tienen todas las mismas columnas.\n\n**fila (o registro)**. Cada línea de una tabla; describe una sola cosa, por ejemplo un socio.\n\n**columna (o campo)**. Cada uno de los datos que se guardan de todas las filas, con un nombre, por ejemplo barrio.\n\nElige una celda cualquiera de la tabla socios y di en voz alta la frase «el [columna] del socio de esta fila es [valor]». Si la frase tiene sentido para todas las celdas de la columna, la columna está bien definida."
            },
            {
              "type": "explain",
              "title": "Todas las filas tienen las mismas columnas y cada columna admite un solo tipo de dato.",
              "body": "Al crear una tabla se decide, para cada columna, qué tipo de dato guardará: números enteros (INTEGER) en id_socio y anio_alta, texto (TEXT) en nombre y barrio. El sistema no deja guardar algo distinto en esa columna ni añadir a una fila una columna que las demás no tienen. En cada cruce de fila y columna hay un único valor: en la celda barrio de un socio cabe un barrio, no una lista de barrios.\n\n**tipo de dato**. Clase de valores que admite una columna, por ejemplo INTEGER (número entero) o TEXT (texto).\n\n**valor**. Lo que hay en el cruce de una fila y una columna.\n\nRecorre la columna anio_alta: todos los valores deben ser números enteros. Si encontraras «hace dos años» o «2022 y 2023» en una celda, la tabla no respetaría la regla."
            },
            {
              "type": "explain",
              "title": "Las filas de una tabla no tienen un orden propio.",
              "body": "En una hoja de papel hay una «primera línea» y una «tercera línea». En una tabla relacional no: el sistema no garantiza en qué orden guarda ni en qué orden devuelve las filas, salvo que se le pida expresamente que las ordene. Por eso no se puede hablar de «el socio de la fila 3»: hay que identificar cada fila por algo que esté escrito en ella.\n\nEn la figura de la lección, pulsa «Barajar filas» varias veces. La tabla sigue conteniendo exactamente la misma información. Cualquier frase que solo sea cierta para una ordenación concreta («la tercera fila es Carla Ruiz») no es una afirmación sobre la tabla."
            },
            {
              "type": "explain",
              "title": "La clave primaria es una columna (o varias juntas) cuyo valor es distinto en cada fila y nunca falta.",
              "body": "Para poder señalar una fila sin ambigüedad, cada tabla declara una clave primaria. Tiene dos propiedades: es única (no hay dos filas con el mismo valor) y es obligatoria (ninguna fila puede dejarla sin valor). En socios, la clave primaria es id_socio: decir «el socio 7» señala exactamente una fila, aunque haya dos personas llamadas Carla Ruiz.\n\n**clave primaria**. Columna o grupo de columnas que identifica cada fila de una tabla: su valor no se repite y no puede faltar. En las figuras se rotula «PK».\n\n**único**. Que no aparece en más de una fila.\n\nAplica las dos preguntas a la columna candidata: ¿hay dos filas con el mismo valor? ¿hay alguna fila sin valor? Si las dos respuestas son «no, y nunca podrá haberlas», sirve como clave primaria."
            },
            {
              "type": "explain",
              "title": "Que hoy no se repita no basta: la clave tiene que no poder repetirse nunca.",
              "body": "Una columna que podría servir de clave se llama clave candidata. En la tabla libros, hoy no se repite ningún valor de anio (2015, 2019, 2021, 2018, 2020, 2022, 2012) ni de paginas, pero nada impide que mañana llegue otro libro de 2020 o de 190 páginas: no son claves candidatas. Tampoco el título, porque dos libros distintos pueden titularse igual. Cuando ningún dato real es único con seguridad, se añade un identificador artificial, un número que solo sirve para identificar: id_libro, id_socio. A veces la clave la forman varias columnas juntas (clave compuesta): en un colegio, el número de lista se repite en cada clase, pero la pareja (clase, número de lista) no.\n\n**clave candidata**. Columna o grupo de columnas que cumple las condiciones para ser clave primaria.\n\n**identificador artificial**. Número sin significado propio que se añade a una tabla solo para identificar cada fila.\n\n**clave compuesta**. Clave formada por dos o más columnas cuyos valores, tomados juntos, no se repiten.\n\nPara cada columna candidata, intenta inventar una fila nueva y razonable que repita su valor. Si lo consigues (otro libro de 2020), no es una clave. Con id_libro no puedes: basta con dar al libro nuevo el siguiente número libre."
            },
            {
              "type": "explain",
              "title": "El sistema hace cumplir la clave primaria: rechaza la fila que la repita.",
              "body": "La clave se declara al crear la tabla: CREATE TABLE socios (id_socio INTEGER PRIMARY KEY, nombre TEXT NOT NULL, barrio TEXT, anio_alta INTEGER NOT NULL); La palabra PRIMARY KEY es una restricción: una regla que el sistema comprueba en cada cambio. Si se intenta añadir una fila con un id_socio que ya existe, la rechaza con un mensaje de error y la tabla queda como estaba. NOT NULL es otra restricción: obliga a que la columna tenga siempre valor. La columna barrio no la lleva, y por eso el barrio del socio 6 puede quedar sin valor; ese hueco se escribe NULL y se estudia en la lección 3.\n\n**restricción**. Regla declarada en la tabla que el sistema comprueba cada vez que se insertan, cambian o borran filas.\n\n**NOT NULL**. Restricción que impide dejar una columna sin valor.\n\n**NULL**. Marca de valor ausente: en esa celda no consta ningún dato.\n\n**INSERT**. Sentencia de SQL que añade filas a una tabla.\n\nEn la figura, usa «Añadir fila» con el id_socio 3 y cualquier nombre: debe aparecer el aviso de rechazo y el contador debe seguir en 7 filas. Repite con el id 8: la fila entra y el contador pasa a 8."
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "En la tabla libros (id_libro, titulo, genero, anio, paginas), decide qué columnas podrían ser clave primaria. Datos: (10, El faro de cristal, novela, 2015, 320); (11, Mapas del cielo, divulgación, 2019, 210); (12, La huerta en casa, práctico, 2021, 150); (13, Rutas de montaña, práctico, 2018, 180); (14, El último tranvía, novela, 2020, 280); (15, Números curiosos, divulgación, 2022, 240); (16, Cuentos del puerto, novela, 2012, 190).",
              "notebook": {
                "model": "Se aplican las dos preguntas a cada columna, pensando también en filas futuras. genero: se repite ya (tres novelas); no sirve. anio y paginas: hoy no se repiten, pero puede llegar otro libro de 2020 o de 190 páginas; no sirven. titulo: hoy no se repite, pero dos libros distintos pueden tener el mismo título, y la biblioteca puede tener dos ejemplares; no sirve con seguridad. id_libro: lo asigna la biblioteca, uno distinto para cada libro, y nunca falta; sirve. Resultado: la clave primaria es id_libro. Comprobación: para cada columna descartada se ha podido inventar una fila razonable que repite el valor; para id_libro, no.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Se ejecuta INSERT INTO socios (id_socio, nombre, barrio, anio_alta) VALUES (3, 'Gala Vera', 'Este', 2025); ¿Qué ocurre? ¿Cómo se corrige?",
              "notebook": {
                "model": "El sistema comprueba la restricción PRIMARY KEY de id_socio. Ya existe una fila con id_socio = 3 (Carla Ruiz, Norte), así que rechaza la inserción con un error de clave repetida (en SQLite: «UNIQUE constraint failed: socios.id_socio»). La tabla sigue teniendo 7 filas y ninguna ha cambiado. Corrección: usar un identificador libre, por ejemplo INSERT INTO socios (id_socio, nombre, barrio, anio_alta) VALUES (8, 'Gala Vera', 'Este', 2025); Ahora la fila se acepta y la tabla tiene 8 filas. Comprobación: tras el intento fallido, el socio 3 sigue siendo Carla Ruiz.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "mcq",
              "title": "Pon a prueba las dos explicaciones",
              "prompt": "¿Qué afirmación se sostiene con lo que acabas de observar?",
              "choices": [
                {
                  "t": "El nombre puede ser la clave primaria: cada persona tiene el suyo.",
                  "why": "Busca en socios las filas con nombre Carla Ruiz: hay dos, la 3 y la 7, y son personas distintas (barrios y años de alta distintos). Una clave no puede repetirse. Además un nombre puede cambiar o escribirse de dos formas; un número de socio, no."
                },
                {
                  "t": "Todas las filas tienen las mismas columnas y cada columna admite un solo tipo de dato.",
                  "ok": true
                }
              ],
              "explain": "Al crear una tabla se decide, para cada columna, qué tipo de dato guardará: números enteros (INTEGER) en id_socio y anio_alta, texto (TEXT) en nombre y barrio. El sistema no deja guardar algo distinto en esa columna ni añadir a una fila una columna que las demás no tienen. En cada cruce de fila y columna hay un único valor: en la celda barrio de un socio cabe un barrio, no una lista de barrios."
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«La clave primaria es el número de fila: la primera fila es la 1, la segunda la 2…»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Baraja las filas en la figura: la información es la misma, pero «la fila 3» ya es otra. Una tabla relacional no tiene posiciones. La clave primaria es un valor escrito dentro de la fila, que viaja con ella aunque cambie el orden.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«En libros, anio sirve de clave porque ningún año se repite.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "La clave tiene que valer para las filas que aún no existen. Intenta añadir un libro publicado en 2020: es un libro perfectamente posible y repetiría el valor. Si puedes inventar una fila razonable que repita el valor, la columna no es clave.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«Si hay dos filas con el mismo nombre, una está repetida y hay que borrarla.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Compara las filas enteras: (3, Carla Ruiz, Norte, 2022) y (7, Carla Ruiz, Sur, 2024) solo coinciden en el nombre. Son dos socias. Lo que el sistema impide es repetir la clave primaria, no repetir un nombre.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            }
          ],
          "recap": [
            "Una tabla tiene filas (una cosa cada una) y columnas (un dato cada una, con su tipo).",
            "Las filas no tienen orden propio: se identifican por sus valores.",
            "La clave primaria es única y obligatoria, y debe seguir siéndolo para cualquier fila futura.",
            "El sistema comprueba la clave en cada inserción y rechaza la fila que la repite."
          ],
          "practica": {
            "Ejercicios formales": [
              {
                "pregunta": "¿Cuántas filas y cuántas columnas tiene la tabla socios? ¿Qué representa cada fila?",
                "solucion": "7 filas y 4 columnas (id_socio, nombre, barrio, anio_alta). Cada fila representa un socio de la biblioteca."
              },
              {
                "pregunta": "¿Cuál es la clave primaria de la tabla libros? Indica las dos propiedades que debe cumplir.",
                "solucion": "id_libro. Debe ser única (ningún valor repetido) y obligatoria (ninguna fila sin valor)."
              },
              {
                "pregunta": "En la tabla socios, indica qué columnas tienen algún valor repetido y cuáles son los valores repetidos.",
                "solucion": "nombre: Carla Ruiz aparece 2 veces. barrio: Norte 2 veces y Sur 3 veces. anio_alta: 2022, 2023 y 2024 aparecen 2 veces cada uno. id_socio no tiene repeticiones: por eso es la clave primaria."
              },
              {
                "pregunta": "«La tercera fila de la tabla socios es siempre la de Carla Ruiz.»",
                "solucion": "Falso. Las filas de una tabla no tienen un orden propio: el sistema puede devolverlas en cualquier orden si no se le pide uno. Lo que es siempre cierto es que el socio con id_socio = 3 es Carla Ruiz."
              },
              {
                "pregunta": "Indica el tipo de dato adecuado (INTEGER o TEXT) para cada columna de libros: id_libro, titulo, genero, anio, paginas.",
                "solucion": "id_libro: INTEGER. titulo: TEXT. genero: TEXT. anio: INTEGER. paginas: INTEGER. Son números enteros los identificadores, los años y las cantidades; son texto los nombres y categorías."
              },
              {
                "pregunta": "¿Acepta el sistema esta inserción? INSERT INTO socios VALUES (5, 'Hugo Sanz', 'Este', 2025);",
                "solucion": "No. Ya existe una fila con id_socio = 5 (Elsa Mora). La restricción de clave primaria rechaza la fila y la tabla sigue con 7 filas."
              },
              {
                "pregunta": "¿Acepta el sistema esta inserción? INSERT INTO socios VALUES (8, 'Irene Soto', 'Norte', 2021);",
                "solucion": "Sí. El id_socio 8 no existe todavía. Que el nombre, el barrio y el año coincidan con los de la socia 1 no importa: la única columna que no puede repetirse es la clave primaria. La tabla pasa a tener 8 filas y dos socias llamadas Irene Soto."
              },
              {
                "pregunta": "En libros, los valores de paginas son 320, 210, 150, 180, 280, 240 y 190: ninguno se repite. ¿Es paginas una clave candidata?",
                "solucion": "No. Que no se repita hoy es una coincidencia: puede llegar otro libro de 190 páginas. Una clave candidata debe ser única para cualquier fila que pueda existir, no solo para las actuales."
              },
              {
                "pregunta": "Completa: una clave primaria tiene que ser ______ (no puede haber dos filas con el mismo valor) y no puede quedar ______.",
                "solucion": "Única; sin valor (vacía, NULL). Son las dos propiedades que definen la clave primaria."
              },
              {
                "pregunta": "En la figura se prueba la columna barrio como clave. Cinco filas aparecen con borde grueso y la palabra «repetido», y una con borde de puntos y la palabra «falta». ¿Qué fila queda identificada sin ambigüedad? ¿Qué dos propiedades de la clave incumple barrio?",
                "solucion": "Solo la del socio 4, Darío Peña (Este es el único barrio que aparece una vez). Las cinco «repetido» son las dos de Norte y las tres de Sur: incumple la unicidad. La de «falta» es la del socio 6, Fabio León, cuyo barrio es NULL: incumple la obligatoriedad."
              }
            ],
            "Problemas con enunciado": [
              {
                "pregunta": "Un club de ajedrez ficticio quiere una tabla jugadores con el nombre y la fecha de nacimiento de cada jugador. Alguien propone usar como clave la pareja (nombre, fecha de nacimiento). ¿Qué riesgo tiene? ¿Qué propondrías?",
                "solucion": "Es poco probable, pero dos personas pueden llamarse igual y haber nacido el mismo día; además el nombre puede escribirse de varias formas. No hay garantía de unicidad. Es más seguro añadir un identificador artificial, id_jugador, y declararlo clave primaria."
              },
              {
                "pregunta": "Una tienda guarda de cada producto su código de barras, su nombre y su precio. Suponiendo que cada producto distinto tiene un código de barras distinto y que todos los productos lo llevan, ¿qué columna elegirías como clave primaria? ¿Por qué no el precio ni el nombre?",
                "solucion": "El código de barras: bajo los supuestos del enunciado es único y nunca falta, así que es una clave candidata formada por un dato real. El precio se repite entre productos y cambia; el nombre puede coincidir entre productos de marcas o tamaños distintos."
              },
              {
                "pregunta": "En un colegio, cada clase numera a sus alumnos del 1 al 25. ¿Sirve el número de lista como clave primaria de una tabla con todos los alumnos del colegio? Si no, ¿qué combinación de columnas serviría?",
                "solucion": "No: en cada clase hay un alumno con el número 1, así que el valor se repite. Sí sirve la pareja (clase, número de lista), que es una clave compuesta: dentro de una clase no hay dos alumnos con el mismo número. También serviría un identificador artificial por alumno."
              },
              {
                "pregunta": "La tabla libros tiene 7 filas; su libro más largo tiene 320 páginas y el más antiguo es de 2012. Se insertan tres libros nuevos con los identificadores 17, 18 y 19. ¿Cuántas filas tiene ahora la tabla?",
                "solucion": "10 filas: 7 + 3. Los tres identificadores son nuevos, así que las tres inserciones se aceptan. Las páginas del libro más largo y el año del más antiguo no hacen falta."
              },
              {
                "pregunta": "Se quiere añadir a la tabla socios a otra persona llamada Carla Ruiz, del barrio Norte, dada de alta en 2026. ¿Aceptará el sistema la inserción?",
                "solucion": "No se puede saber sin conocer el id_socio que se le va a dar. Si es un número que no existe (8, por ejemplo), se acepta, aunque repita nombre y barrio con la socia 3. Si es un número entre 1 y 7, se rechaza. El nombre repetido no influye."
              },
              {
                "pregunta": "En una hoja de cálculo, Nerea identifica a cada socio por el número de la fila en que está escrito y anota en otra hoja «el de la fila 4 debe un libro». Después ordena la hoja alfabéticamente por nombre. ¿Qué problema aparece y cómo se habría evitado?",
                "solucion": "Al ordenar, cada persona cambia de fila, y «el de la fila 4» pasa a ser otra persona: la nota señala al socio equivocado. Se habría evitado con una columna id_socio escrita dentro de cada fila, que se mueve con ella al ordenar."
              },
              {
                "pregunta": "Para una tabla de clientes, un compañero propone usar el número de teléfono como clave primaria. Da dos razones por las que es una mala elección.",
                "solucion": "Por ejemplo: (1) puede faltar, porque un cliente puede no dar teléfono, y una clave no puede quedar sin valor; (2) puede repetirse, porque dos personas de una misma casa pueden compartirlo; (3) puede cambiar, y todo lo que se refiriera al cliente por su teléfono quedaría desactualizado."
              },
              {
                "pregunta": "El socio 4 se da de baja y su fila se borra. Al mes siguiente se apunta una persona nueva. ¿Le darías el número 4, que ha quedado libre, o el 8? Razona.",
                "solucion": "El sistema aceptaría los dos, porque ninguno existe en la tabla. Es más prudente dar el 8: puede haber papeles, carnés o anotaciones antiguas que digan «socio 4» y se refieran a la persona anterior. Un identificador que no se reutiliza señala siempre a la misma persona. Es una buena práctica, no una regla del sistema."
              },
              {
                "pregunta": "Una protectora de animales ficticia quiere una tabla mascotas con el nombre, la especie y el año de llegada de cada animal. Ahora mismo hay tres perras llamadas Luna. Elige una clave primaria y escribe la sentencia CREATE TABLE.",
                "solucion": "Ni el nombre ni ninguna combinación de los tres datos es única con seguridad (pueden llegar dos perras llamadas Luna el mismo año), así que se añade un identificador artificial: CREATE TABLE mascotas (id_mascota INTEGER PRIMARY KEY, nombre TEXT NOT NULL, especie TEXT NOT NULL, anio_llegada INTEGER NOT NULL);"
              },
              {
                "pregunta": "Al ejecutar INSERT INTO libros VALUES (12, 'Aves del río', 'divulgación', 2024, 130); el sistema responde con un error que menciona libros.id_libro y una restricción de unicidad. Explica qué ha pasado y cómo corregirlo.",
                "solucion": "Ya existe un libro con id_libro = 12 (La huerta en casa). La clave primaria no puede repetirse, así que la fila se rechaza y la tabla sigue con 7 filas. Se corrige usando un identificador libre: INSERT INTO libros VALUES (17, 'Aves del río', 'divulgación', 2024, 130);"
              }
            ]
          }
        },
        {
          "id": "claves-foraneas-y-relaciones-entre-tablas",
          "title": "Claves foráneas y relaciones entre tablas",
          "summary": "Relacionar dos tablas mediante una clave foránea, decidir en qué tabla debe ir y predecir qué inserciones, cambios y borrados rechazará el sistema.",
          "icon": "layers",
          "steps": [
            {
              "type": "explain",
              "title": "Observa y predice",
              "body": "La biblioteca apuntaba antes los préstamos en una única hoja con cinco columnas: fecha, socio, barrio, libro y género. Sus cuatro líneas dicen: «2026-01-08, Irene Soto, Norte, El faro de cristal, novela»; «2026-01-20, Irene Soto, Norte, Mapas del cielo, divulgación»; «2026-02-03, Bruno Gil, Sur, El faro de cristal, novela»; «2026-03-15, Irene Soto, Nrte, Números curiosos, divulgación».\n\nMirando solo la hoja: (1) Irene se muda al barrio Este. ¿Cuántas celdas hay que corregir? (2) Según la hoja, ¿en qué barrio vive Irene ahora mismo? (3) Darío Peña se hace socio hoy y todavía no ha sacado ningún libro. ¿En qué línea lo apuntas?",
              "notebook": {
                "model": "(1) Tres celdas, una por cada préstamo de Irene; si se olvida una, la hoja se contradice. (2) La hoja da dos respuestas, «Norte» y «Nrte»: alguien se equivocó al teclear por tercera vez el mismo dato, y ya no hay forma de saber cuál vale sin preguntar. (3) No hay dónde: la hoja solo tiene líneas de préstamo, así que un socio sin préstamos no cabe, salvo dejando una línea con huecos. Los tres problemas tienen la misma causa: el barrio de Irene está escrito tantas veces como préstamos ha hecho. La solución es escribir cada dato una sola vez, en la tabla que le corresponde, y unir las tablas con identificadores.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Escribir el mismo dato en varias filas permite que las copias se contradigan.",
              "body": "En la hoja única, el barrio de un socio se repite en cada uno de sus préstamos, y el género de un libro, cada vez que se presta. Esa repetición se llama redundancia. Tiene tres consecuencias: para cambiar un dato hay que tocar varias filas; si una copia se escribe mal, la hoja afirma dos cosas distintas; y no se puede apuntar un socio o un libro que aún no tenga préstamos.\n\n**redundancia**. Repetición de un mismo dato en varios lugares de una base de datos.\n\n**inconsistencia**. Situación en la que dos copias de un mismo dato dicen cosas distintas.\n\nCuenta en la hoja cuántas veces aparece la palabra que indica el barrio de Irene: tres. Si un dato sobre una sola cosa aparece más de una vez, hay redundancia."
            },
            {
              "type": "explain",
              "title": "Cada tipo de cosa va en su propia tabla, y cada dato se escribe una sola vez.",
              "body": "En la hoja se mezclaban tres tipos de cosas: personas, libros y préstamos. Se separan en tres tablas: socios (lo que se sabe de cada persona), libros (lo que se sabe de cada libro) y prestamos (lo que se sabe de cada préstamo: cuándo fue y cuántos días duró). Ahora el barrio de Irene está en una sola celda, la de su fila en socios. Si se muda, se cambia esa celda y nada más.\n\nCon las tres tablas del curso, cuenta cuántas celdas hay que cambiar si Irene se muda al barrio Este: una (la celda barrio de la fila 1 de socios). En la hoja única eran tres."
            },
            {
              "type": "explain",
              "title": "Una clave foránea es una columna que guarda la clave primaria de una fila de otra tabla.",
              "body": "Para que un préstamo diga de quién es sin repetir el nombre y el barrio, guarda solo el identificador del socio. La columna id_socio de prestamos es una clave foránea: sus valores son claves primarias de la tabla socios. El préstamo 7 tiene id_socio = 5; buscando el 5 en socios se lee que es Elsa Mora, del barrio Sur. Lo mismo ocurre con id_libro, que apunta a libros. Una clave foránea sí puede repetirse: id_socio = 1 aparece en tres préstamos, porque Irene ha hecho tres.\n\n**clave foránea**. Columna de una tabla cuyos valores deben coincidir con la clave primaria de alguna fila de otra tabla. También se llama clave ajena o externa. En las figuras se rotula «FK».\n\n**referenciar**. Apuntar a una fila de otra tabla guardando su clave primaria.\n\nToma el préstamo 5: id_socio = 3 e id_libro = 14. Busca el 3 en socios (Carla Ruiz, Norte) y el 14 en libros (El último tranvía). Has reconstruido la línea de la hoja antigua sin que ningún dato esté repetido."
            },
            {
              "type": "explain",
              "title": "El sistema rechaza cualquier cambio que deje una clave foránea apuntando a una fila que no existe.",
              "body": "Esta garantía se llama integridad referencial. La tabla referenciada se llama tabla padre (socios, libros) y la que contiene la clave foránea, tabla hija (prestamos). El sistema la protege en los dos sentidos. En la hija: no deja insertar un préstamo con id_socio = 99, porque no hay ningún socio 99, ni cambiar el id_libro de un préstamo a un libro que no existe. En la padre: no deja borrar al socio 1 mientras haya préstamos que lo referencien, porque quedarían «huérfanos». Sí deja borrar al socio 4, al que no apunta ningún préstamo.\n\n**integridad referencial**. Garantía de que toda clave foránea con valor señala una fila que existe en la tabla referenciada.\n\n**tabla padre**. La tabla referenciada por una clave foránea.\n\n**tabla hija**. La tabla que contiene la clave foránea.\n\nAntes de insertar o cambiar una fila hija, busca el valor de la clave foránea en la tabla padre: si no está, se rechaza. Antes de borrar una fila padre, busca su identificador en la columna de clave foránea de la hija: si aparece, se rechaza."
            },
            {
              "type": "explain",
              "title": "En una relación de uno a muchos, la clave foránea va en la tabla del lado «muchos».",
              "body": "Un socio puede tener muchos préstamos, pero cada préstamo es de un solo socio: es una relación de uno a muchos. La clave foránea va en prestamos (el lado «muchos»), porque cada préstamo solo necesita guardar un identificador de socio. Al revés no cabe: si socios tuviera una columna id_prestamo, Irene necesitaría guardar tres valores en una celda, y en una celda solo cabe uno.\n\n**relación de uno a muchos**. Relación entre dos tablas en la que una fila de la primera puede estar ligada a varias de la segunda, pero cada fila de la segunda solo a una de la primera. Se abrevia 1:N.\n\nHazte dos preguntas: «¿una fila de A puede tener varias de B?» y «¿una fila de B puede tener varias de A?». Si la respuesta es sí y no, la clave foránea va en B."
            },
            {
              "type": "explain",
              "title": "Una relación de muchos a muchos necesita una tabla intermedia con dos claves foráneas.",
              "body": "Entre socios y libros la respuesta a las dos preguntas es «sí»: un socio saca varios libros y un libro lo sacan varios socios. Es una relación de muchos a muchos, y la clave foránea no cabe en ninguna de las dos tablas. La solución es una tercera tabla en la que cada fila representa una pareja socio–libro: eso es exactamente prestamos, con sus dos claves foráneas. Una relación de muchos a muchos se convierte así en dos relaciones de uno a muchos. La tabla intermedia puede, además, guardar datos propios de la pareja, como la fecha y los días.\n\n**relación de muchos a muchos**. Relación en la que una fila de cada tabla puede estar ligada a varias de la otra. Se abrevia N:M.\n\n**tabla intermedia**. Tabla que representa una relación de muchos a muchos; cada una de sus filas contiene una clave foránea hacia cada una de las dos tablas relacionadas.\n\nEl libro 10 aparece en los préstamos 1 y 3 (socios 1 y 2): un libro, varios socios. El socio 1 aparece en los préstamos 1, 2 y 9 (libros 10, 11 y 15): un socio, varios libros. Las dos cosas caben porque cada pareja ocupa su propia fila."
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Usando las tres tablas, averigua quién hizo el préstamo 8, de qué barrio es, qué libro se llevó y de qué género es.",
              "notebook": {
                "model": "Se localiza en prestamos la fila con id_prestamo = 8: (8, 2, 14, 2026-03-12, 21). La clave foránea id_socio vale 2: en socios, la fila 2 es (2, Bruno Gil, Sur, 2022). La clave foránea id_libro vale 14: en libros, la fila 14 es (14, El último tranvía, novela, 2020, 280). Resultado: Bruno Gil, del barrio Sur, se llevó El último tranvía, una novela, el 12 de marzo de 2026 durante 21 días. Comprobación: cada clave foránea ha llevado a una única fila, porque apunta a una clave primaria.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Di si el sistema acepta o rechaza cada operación, por separado y sobre los datos originales: (a) INSERT INTO prestamos VALUES (10, 99, 10, '2026-03-20', 7); (b) INSERT INTO prestamos VALUES (10, 7, 16, '2026-03-20', 14); (c) DELETE FROM socios WHERE id_socio = 1; (d) DELETE FROM socios WHERE id_socio = 4;",
              "notebook": {
                "model": "(a) Rechazada: la clave foránea id_socio vale 99 y en socios no hay ninguna fila con id_socio = 99. (b) Aceptada: existen la socia 7 (Carla Ruiz, Sur) y el libro 16 (Cuentos del puerto), y el id_prestamo 10 está libre; prestamos pasa a tener 10 filas. (c) Rechazada: los préstamos 1, 2 y 9 tienen id_socio = 1; borrar a Irene los dejaría apuntando a nadie. (d) Aceptada: ningún préstamo tiene id_socio = 4; socios pasa a tener 6 filas. Comprobación: en (a) se buscó el valor en la tabla padre; en (c) y (d), el identificador en la columna de clave foránea de la tabla hija.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "mcq",
              "title": "Pon a prueba las dos explicaciones",
              "prompt": "¿Qué afirmación se sostiene con lo que acabas de observar?",
              "choices": [
                {
                  "t": "Cada tipo de cosa va en su propia tabla, y cada dato se escribe una sola vez.",
                  "ok": true
                },
                {
                  "t": "La clave foránea va en socios: una columna id_prestamo con el préstamo de cada socio.",
                  "why": "Intenta rellenar esa celda para Irene: tiene los préstamos 1, 2 y 9, y en una celda solo cabe un valor. Cada préstamo, en cambio, tiene un único socio. La clave foránea va en la tabla cuyas filas solo necesitan apuntar a una fila de la otra: el lado «muchos»."
                }
              ],
              "explain": "En la hoja se mezclaban tres tipos de cosas: personas, libros y préstamos. Se separan en tres tablas: socios (lo que se sabe de cada persona), libros (lo que se sabe de cada libro) y prestamos (lo que se sabe de cada préstamo: cuándo fue y cuántos días duró). Ahora el barrio de Irene está en una sola celda, la de su fila en socios. Si se muda, se cambia esa celda y nada más."
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«id_socio no puede repetirse en prestamos, porque es una clave.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Mira la columna id_socio de prestamos: el 1 aparece tres veces, y el sistema lo aceptó. Lo que no puede repetirse es la clave primaria de cada tabla (id_prestamo aquí, id_socio en socios). Una clave foránea se repite tantas veces como filas hijas tenga el padre.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«Para borrar a un socio basta con borrar su fila; sus préstamos se quedan como historial.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Prueba DELETE FROM socios WHERE id_socio = 2: el sistema lo rechaza, porque los préstamos 3 y 8 seguirían diciendo id_socio = 2 y ya no habría ningún socio 2 al que referirse. O se borran antes esos préstamos, o no se borra al socio.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«Es más cómodo guardar en prestamos el nombre del socio en lugar del identificador; así se lee directamente.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Un préstamo a nombre de «Carla Ruiz», ¿es de la socia 3 o de la 7? El nombre no identifica. Además, si alguien cambia de nombre o se corrige una errata, habría que cambiarlo en todos sus préstamos: vuelve la redundancia de la hoja única. El nombre se puede mostrar siempre que haga falta combinando las tablas (lección 4).",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            }
          ],
          "recap": [
            "Repetir un dato en varias filas permite que las copias se contradigan; cada dato debe estar en un solo sitio.",
            "Una clave foránea guarda la clave primaria de una fila de otra tabla; puede repetirse.",
            "El sistema rechaza insertar o modificar una referencia a una fila inexistente y borrar una fila referenciada.",
            "Uno a muchos: la clave foránea va en el lado «muchos». Muchos a muchos: tabla intermedia con dos claves foráneas."
          ],
          "practica": {
            "Ejercicios formales": [
              {
                "pregunta": "¿Qué columnas de la tabla prestamos son claves foráneas y a qué tabla apunta cada una?",
                "solucion": "id_socio apunta a socios (a su clave primaria id_socio) e id_libro apunta a libros (a su clave primaria id_libro). id_prestamo es la clave primaria de prestamos, no una clave foránea."
              },
              {
                "pregunta": "¿Quién hizo el préstamo 7 y qué libro se llevó?",
                "solucion": "La fila 7 de prestamos es (7, 5, 13, 2026-03-05, 10). El socio 5 es Elsa Mora y el libro 13 es Rutas de montaña. Respuesta: Elsa Mora se llevó Rutas de montaña."
              },
              {
                "pregunta": "¿Qué libros ha sacado el socio 3? Da los títulos.",
                "solucion": "En prestamos, las filas con id_socio = 3 son la 4, la 5 y la 6, con id_libro 12, 14 y 15. Sus títulos en libros son La huerta en casa, El último tranvía y Números curiosos. Son 3 libros."
              },
              {
                "pregunta": "¿Qué socios han sacado el libro 10? Da los nombres.",
                "solucion": "En prestamos, las filas con id_libro = 10 son la 1 (id_socio 1) y la 3 (id_socio 2). Son Irene Soto y Bruno Gil."
              },
              {
                "pregunta": "¿Acepta el sistema esta inserción? INSERT INTO prestamos VALUES (10, 99, 10, '2026-03-20', 7);",
                "solucion": "No. La clave foránea id_socio vale 99 y no existe ningún socio con ese identificador. La fila se rechaza por integridad referencial y prestamos sigue con 9 filas."
              },
              {
                "pregunta": "¿Acepta el sistema este borrado? DELETE FROM libros WHERE id_libro = 10;",
                "solucion": "No. Los préstamos 1 y 3 tienen id_libro = 10. Borrar el libro los dejaría apuntando a una fila inexistente, así que el sistema lo rechaza y libros sigue con 7 filas."
              },
              {
                "pregunta": "¿Acepta el sistema este borrado? DELETE FROM libros WHERE id_libro = 16;",
                "solucion": "Sí. Ningún préstamo tiene id_libro = 16 (Cuentos del puerto no se ha prestado nunca). La fila se borra y libros queda con 6 filas."
              },
              {
                "pregunta": "En la relación entre socios y prestamos, ¿cuál es la tabla padre y cuál la hija? ¿De qué tipo es la relación?",
                "solucion": "socios es la tabla padre (la referenciada) y prestamos la hija (la que contiene la clave foránea id_socio). Es una relación de uno a muchos: un socio puede tener varios préstamos y cada préstamo es de un solo socio."
              },
              {
                "pregunta": "«Los valores de una clave foránea no pueden repetirse.»",
                "solucion": "Falso. En prestamos, id_socio = 1 aparece tres veces (préstamos 1, 2 y 9) e id_libro = 14, dos veces (préstamos 5 y 8). La que no puede repetirse es la clave primaria."
              },
              {
                "pregunta": "En la figura se elige el libro 15. ¿Qué préstamos quedan marcados con «apunta aquí» y qué recuento se muestra? ¿Qué ocurrirá si se pulsa «Borrar» en ese libro?",
                "solucion": "Quedan marcados los préstamos 6 y 9 (los dos con id_libro = 15); el recuento es «2 préstamos». Al pulsar «Borrar» aparecerá «Rechazado: la referencian 2 préstamos» y el libro Números curiosos seguirá en la tabla."
              }
            ],
            "Problemas con enunciado": [
              {
                "pregunta": "Una clínica veterinaria ficticia guarda dueños y mascotas. Cada mascota tiene un solo dueño y un dueño puede tener varias mascotas. ¿En qué tabla va la clave foránea? Escribe las dos sentencias CREATE TABLE con, al menos, identificador y nombre.",
                "solucion": "Es una relación de uno a muchos (un dueño, muchas mascotas); la clave foránea va en el lado «muchos», mascotas. CREATE TABLE duenos (id_dueno INTEGER PRIMARY KEY, nombre TEXT NOT NULL); CREATE TABLE mascotas (id_mascota INTEGER PRIMARY KEY, nombre TEXT NOT NULL, especie TEXT NOT NULL, id_dueno INTEGER NOT NULL REFERENCES duenos(id_dueno));"
              },
              {
                "pregunta": "En un centro cívico, un alumno puede apuntarse a varios talleres y en cada taller hay varios alumnos. ¿Cuántas tablas hacen falta y qué claves foráneas tiene cada una?",
                "solucion": "Es una relación de muchos a muchos: hacen falta tres tablas. alumnos (id_alumno, nombre) y talleres (id_taller, titulo) no llevan claves foráneas. Una tabla intermedia inscripciones (id_inscripcion, id_alumno, id_taller) lleva dos: id_alumno → alumnos e id_taller → talleres. Cada fila de inscripciones es una pareja alumno–taller."
              },
              {
                "pregunta": "Una tienda apunta sus pedidos en una hoja con las columnas: n.º de pedido, fecha, nombre del cliente, dirección del cliente, importe. Un cliente con doce pedidos se muda. ¿Qué problema tiene la hoja y cómo la reorganizarías?",
                "solucion": "La dirección está escrita doce veces: hay que cambiar doce celdas y, si se olvida alguna, la hoja dará dos direcciones para la misma persona. Se separa en dos tablas: clientes (id_cliente, nombre, direccion) y pedidos (id_pedido, fecha, importe, id_cliente), con id_cliente como clave foránea hacia clientes. La dirección queda en una sola celda."
              },
              {
                "pregunta": "La biblioteca tiene 7 socios, 7 libros y 9 préstamos, tres de ellos de Irene Soto. Irene se muda al barrio Este. Con el diseño de tres tablas, ¿cuántas celdas hay que cambiar y en qué tabla? Escribe la sentencia.",
                "solucion": "Una sola celda: la columna barrio de la fila de Irene en socios. UPDATE socios SET barrio = 'Este' WHERE id_socio = 1; Los préstamos no se tocan, porque solo guardan id_socio = 1. El número de libros, el total de préstamos y cuántos son de Irene no influyen: precisamente esa es la ventaja frente a la hoja única, donde habría que cambiar tres."
              },
              {
                "pregunta": "La biblioteca quiere retirar un libro estropeado y borrar su fila de la tabla libros. ¿Lo permitirá el sistema?",
                "solucion": "Depende de qué libro sea, y el enunciado no lo dice. Si es el 16 (Cuentos del puerto), que no tiene préstamos, el borrado se acepta. Si es cualquiera de los otros seis (10 a 15), todos tienen al menos un préstamo que los referencia y el borrado se rechaza."
              },
              {
                "pregunta": "Un voluntario quiere corregir el préstamo 1 y teclea por error 20 en lugar de 10: UPDATE prestamos SET id_libro = 20 WHERE id_prestamo = 1; ¿Qué ocurre?",
                "solucion": "El sistema rechaza el cambio: no existe ningún libro con id_libro = 20 y la clave foránea quedaría sin destino. El préstamo 1 conserva id_libro = 10. La integridad referencial se comprueba también al modificar, no solo al insertar."
              },
              {
                "pregunta": "Carla Ruiz, la del barrio Sur, se lleva hoy, 20 de marzo de 2026, el libro Cuentos del puerto durante 14 días. Escribe la sentencia que registra el préstamo con el identificador 10. ¿Se acepta?",
                "solucion": "Hay que usar identificadores, no nombres: la Carla Ruiz del barrio Sur es la socia 7 y Cuentos del puerto es el libro 16. INSERT INTO prestamos VALUES (10, 7, 16, '2026-03-20', 14); Se acepta: existen la socia 7 y el libro 16, y el id_prestamo 10 está libre. prestamos pasa a tener 10 filas."
              },
              {
                "pregunta": "Alguien propone que prestamos guarde el nombre del socio en vez de id_socio, «para no tener que mirar otra tabla». Da dos razones en contra usando los datos de la biblioteca.",
                "solucion": "(1) El nombre no identifica: hay dos socias llamadas Carla Ruiz (3 y 7) y no se sabría de cuál es cada préstamo. (2) Vuelve la redundancia: el nombre de Irene estaría escrito tres veces y una errata en una de ellas crearía una «socia» inexistente. Además, el sistema ya no podría comprobar que el préstamo pertenece a un socio real."
              },
              {
                "pregunta": "Bruno Gil (socio 2) pide que se borren todos sus datos, incluidos sus préstamos. ¿En qué orden hay que ejecutar las dos sentencias DELETE y por qué? ¿Cuántas filas quedan en cada tabla?",
                "solucion": "Primero las filas hijas y después la padre: DELETE FROM prestamos WHERE id_socio = 2; y luego DELETE FROM socios WHERE id_socio = 2; En el orden contrario, el primer borrado se rechaza, porque los préstamos 3 y 8 referencian al socio 2. Al final quedan 7 filas en prestamos (9 − 2) y 6 en socios (7 − 1)."
              },
              {
                "pregunta": "Un compañero dice: «Como cada préstamo es de un libro, pongo en libros una columna id_socio con quien lo tiene y me ahorro la tabla prestamos». ¿Qué información se perdería con los datos actuales?",
                "solucion": "Un libro lo sacan varios socios a lo largo del tiempo: el libro 10 lo sacaron Irene (préstamo 1) y Bruno (préstamo 3). Con una sola celda id_socio en libros solo cabría uno; se perdería el historial, y tampoco habría dónde guardar la fecha y los días de cada préstamo. La relación entre socios y libros es de muchos a muchos y necesita la tabla intermedia."
              }
            ]
          }
        }
      ]
    },
    {
      "title": "Informática · Aplicaciones",
      "lessons": [
        {
          "id": "consultar-una-tabla-select-where-y-order-by",
          "title": "Consultar una tabla: SELECT, WHERE y ORDER BY",
          "summary": "Traducir una pregunta en español a una consulta sobre una tabla y predecir su resultado exacto, incluido el efecto de los valores ausentes y del orden.",
          "icon": "layers",
          "steps": [
            {
              "type": "explain",
              "title": "Observa y predice",
              "body": "La tabla socios completa, con sus siete filas: (1, Irene Soto, Norte, 2021), (2, Bruno Gil, Sur, 2022), (3, Carla Ruiz, Norte, 2022), (4, Darío Peña, Este, 2023), (5, Elsa Mora, Sur, 2023), (6, Fabio León, NULL, 2024), (7, Carla Ruiz, Sur, 2024). En la celda de barrio de Fabio León pone NULL: al darse de alta no indicó su barrio.\n\nSin ejecutar nada: (1) ¿Cuántos socios viven en el barrio Norte? (2) ¿Cuántos socios viven en un barrio que no es Norte? (3) Suma las dos respuestas. ¿Da 7? Si no, ¿quién falta y en cuál de los dos grupos debería estar?",
              "notebook": {
                "model": "(1) Dos: Irene Soto y Carla Ruiz (la 3). (2) Cuatro: Bruno Gil, Darío Peña, Elsa Mora y Carla Ruiz (la 7). (3) Suman 6, no 7. Falta Fabio León, y no se le puede poner en ninguno de los dos grupos: como su barrio no consta, no se sabe si vive en Norte ni si vive en otro barrio. Una base de datos hace exactamente lo mismo: ante una pregunta sobre un valor ausente no responde «sí» ni «no», sino «desconocido», y solo devuelve las filas para las que la respuesta es «sí».",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Una consulta SELECT pide columnas de una tabla y devuelve otra tabla.",
              "body": "SQL es el lenguaje con el que se pregunta a una base de datos relacional. La consulta más sencilla dice qué columnas se quieren y de qué tabla: SELECT nombre, barrio FROM socios; El resultado es una tabla nueva con las dos columnas pedidas y una fila por cada fila de socios (7). La tabla original no cambia: consultar no modifica nada. Para pedir todas las columnas se escribe un asterisco: SELECT * FROM socios; Cada consulta termina en punto y coma.\n\n**SQL**. Lenguaje estándar para definir, modificar y consultar bases de datos relacionales.\n\n**consulta**. Pregunta escrita en SQL; su respuesta es siempre una tabla, llamada resultado.\n\n**SELECT … FROM**. Parte de la consulta que indica qué columnas se quieren (SELECT) y de qué tabla (FROM).\n\nEl resultado de SELECT titulo, anio FROM libros; debe tener exactamente 2 columnas y 7 filas. Las columnas las fija SELECT; las filas, por ahora, son todas."
            },
            {
              "type": "explain",
              "title": "WHERE deja pasar solo las filas que cumplen una condición.",
              "body": "Añadiendo WHERE y una condición, el sistema examina las filas una a una y conserva solo aquellas para las que la condición es verdadera: SELECT titulo, paginas FROM libros WHERE paginas > 200; La condición se evalúa en cada fila por separado: 320 > 200, verdadero, la fila pasa; 150 > 200, falso, no pasa. Resultado: 4 filas (El faro de cristal | 320, Mapas del cielo | 210, El último tranvía | 280, Números curiosos | 240). La columna de la condición no tiene por qué estar entre las pedidas en SELECT.\n\n**WHERE**. Parte de la consulta que establece la condición que debe cumplir una fila para aparecer en el resultado.\n\n**condición**. Afirmación sobre los valores de una fila que puede ser verdadera o falsa, por ejemplo paginas > 200.\n\nTapa todas las filas menos una y pregúntate si la condición es verdadera para ella. Repítelo con las siete. Las filas con «sí» son el resultado; el orden en que las revises no influye."
            },
            {
              "type": "explain",
              "title": "Las condiciones comparan valores: los textos van entre comillas simples y deben coincidir letra por letra.",
              "body": "Los operadores de comparación son = (igual), <> (distinto), <, >, <= y >=. Los números se escriben tal cual (paginas > 200); los textos, entre comillas simples (genero = 'novela'). Sin comillas, el sistema cree que novela es el nombre de una columna y da error. La comparación de textos es exacta: 'norte' y 'Norte' son textos distintos. Las fechas escritas como AAAA-MM-DD se comparan bien como texto: '2026-02-03' < '2026-03-12'. Para un intervalo con los dos extremos incluidos existe BETWEEN: anio_alta BETWEEN 2022 AND 2023 equivale a anio_alta >= 2022 AND anio_alta <= 2023.\n\n**operador de comparación**. Signo que compara dos valores: =, <>, <, >, <=, >=.\n\n**BETWEEN a AND b**. Condición que se cumple cuando el valor está entre a y b, ambos incluidos.\n\nSELECT nombre FROM socios WHERE barrio = 'norte'; devuelve 0 filas; con 'Norte' devuelve 2. Si una consulta que «debería» dar filas no da ninguna, revisa mayúsculas, tildes y espacios del texto."
            },
            {
              "type": "explain",
              "title": "AND, OR y NOT combinan condiciones; AND se aplica antes que OR.",
              "body": "Con AND, la fila debe cumplir las dos condiciones; con OR, basta con una; NOT invierte la condición. Cuando se mezclan sin paréntesis, AND se resuelve primero, igual que la multiplicación antes que la suma. La consulta WHERE genero = 'novela' OR genero = 'práctico' AND paginas < 160 se lee como «novelas, o bien prácticos de menos de 160 páginas» y devuelve 4 libros. Con paréntesis, WHERE (genero = 'novela' OR genero = 'práctico') AND paginas < 160 significa «novelas o prácticos, y además de menos de 160 páginas» y devuelve solo 1. Ante la duda, paréntesis.\n\n**AND**. Une dos condiciones; el resultado es verdadero solo si ambas lo son.\n\n**OR**. Une dos condiciones; el resultado es verdadero si al menos una lo es.\n\n**NOT**. Invierte una condición: lo verdadero pasa a falso y lo falso a verdadero.\n\nEvalúa las dos versiones con la fila de El faro de cristal (novela, 320 páginas). Sin paréntesis: novela, verdadero; el OR ya se cumple y la fila pasa. Con paréntesis: (verdadero) AND 320 < 160, falso; no pasa."
            },
            {
              "type": "explain",
              "title": "Comparar con un valor ausente no da verdadero ni falso, sino desconocido; para buscar ausentes se usa IS NULL.",
              "body": "NULL no es un valor: es la marca de que falta el valor. Cualquier comparación en la que intervenga un NULL da como resultado «desconocido», y WHERE solo deja pasar las filas con resultado verdadero. Por eso Fabio León no aparece ni con barrio = 'Norte' ni con barrio <> 'Norte'. Tampoco con barrio = NULL, que es preguntar «¿es este valor igual a algo que no se conoce?»: la respuesta es siempre desconocido y la consulta devuelve 0 filas. Para encontrar los ausentes hay una condición especial, IS NULL (y su contraria, IS NOT NULL): SELECT nombre FROM socios WHERE barrio IS NULL; devuelve Fabio León.\n\n**desconocido**. Tercer resultado posible de una condición, además de verdadero y falso; aparece cuando interviene un NULL.\n\n**IS NULL**. Condición que es verdadera cuando la celda no tiene valor. Su contraria es IS NOT NULL.\n\nSELECT COUNT(*) FROM socios WHERE barrio = 'Norte' OR barrio <> 'Norte'; devuelve 6, no 7 (COUNT(*) cuenta filas; se estudia en la lección 5). Añadiendo OR barrio IS NULL se recuperan las 7."
            },
            {
              "type": "explain",
              "title": "Sin ORDER BY el orden del resultado no está garantizado.",
              "body": "Como las filas de una tabla no tienen orden propio (lección 1), el sistema puede devolver el resultado en cualquier orden. Para fijarlo se añade ORDER BY al final: SELECT titulo FROM libros WHERE genero = 'novela' ORDER BY anio; devuelve Cuentos del puerto (2012), El faro de cristal (2015) y El último tranvía (2020). El orden es ascendente (de menor a mayor, o alfabético) salvo que se escriba DESC. Se puede ordenar por varias columnas: la segunda desempata cuando la primera coincide. Se puede ordenar por una columna que no se muestra.\n\n**ORDER BY**. Parte final de la consulta que indica por qué columnas ordenar el resultado.\n\n**ASC / DESC**. Sentido del orden: ascendente (por defecto) o descendente.\n\nSi en un enunciado importa el orden («el más reciente primero») y la consulta no tiene ORDER BY, está incompleta, aunque al ejecutarla hoy las filas salgan «bien»."
            },
            {
              "type": "explain",
              "title": "DISTINCT elimina las filas repetidas del resultado.",
              "body": "SELECT genero FROM libros; devuelve 7 filas, una por libro, con valores repetidos. SELECT DISTINCT genero FROM libros ORDER BY genero; devuelve cada valor una sola vez: divulgación, novela, práctico (3 filas). DISTINCT compara filas completas del resultado, no una sola columna. Los valores ausentes cuentan como un valor más: SELECT DISTINCT barrio FROM socios; devuelve 4 filas (Este, Norte, Sur y NULL).\n\n**DISTINCT**. Palabra que, colocada tras SELECT, hace que cada fila distinta del resultado aparezca una sola vez.\n\nEl número de filas con DISTINCT nunca supera al de la misma consulta sin él. Para genero: 3 frente a 7."
            },
            {
              "type": "explain",
              "title": "Los valores que escribe una persona se pasan a la consulta como parámetros, no pegados al texto.",
              "body": "En un programa real, el barrio que se busca lo teclea alguien en un formulario. Si el programa construye la consulta pegando ese texto dentro del SQL, quien escribe podría alterar el significado de la consulta, porque el sistema no distingue qué parte escribió el programador y cuál el usuario. La defensa es escribir la consulta con un hueco, llamado parámetro, y entregar el valor aparte: SELECT nombre FROM socios WHERE barrio = ?; El sistema recibe por separado la consulta y el valor, y trata el valor siempre como un dato, nunca como parte de la instrucción. Esto se llama consulta parametrizada y es la práctica recomendada en cualquier programa que use una base de datos.\n\n**parámetro**. Hueco en el texto de una consulta cuyo valor se entrega aparte al ejecutarla.\n\n**consulta parametrizada**. Consulta escrita con parámetros en lugar de valores pegados al texto.\n\nMira cómo llega el valor a la consulta: si el programa une trozos de texto para formar el SQL, está mal; si la consulta lleva un hueco y el valor viaja aparte, está bien."
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Escribe una consulta que devuelva el título y las páginas de los libros que no son novela y tienen menos de 250 páginas, por orden alfabético de título. Predice el resultado.",
              "notebook": {
                "model": "Columnas pedidas: titulo y paginas. Tabla: libros. Condición: dos requisitos a la vez, unidos con AND. Orden: por titulo. SELECT titulo, paginas FROM libros WHERE genero <> 'novela' AND paginas < 250 ORDER BY titulo; Se evalúa fila a fila: 10 (novela): la primera condición es falsa, fuera. 11 (divulgación, 210): verdadero y verdadero, pasa. 12 (práctico, 150): pasa. 13 (práctico, 180): pasa. 14 (novela): fuera. 15 (divulgación, 240): pasa. 16 (novela): fuera. Ordenadas por título, el resultado tiene 4 filas y 2 columnas: La huerta en casa | 150; Mapas del cielo | 210; Números curiosos | 240; Rutas de montaña | 180. Comprobación: ninguna fila es novela y todas tienen menos de 250 páginas.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "La biblioteca quiere escribir a todos los socios que no viven en el barrio Norte, incluidos aquellos cuyo barrio no consta. Escribe la consulta y predice el resultado, ordenado por nombre.",
              "notebook": {
                "model": "La condición barrio <> 'Norte' no basta: para Fabio León (barrio NULL) da desconocido y la fila no pasa. Hay que añadir expresamente el caso ausente con OR: SELECT nombre FROM socios WHERE barrio <> 'Norte' OR barrio IS NULL ORDER BY nombre; Fila a fila: Irene (Norte): falso OR falso, fuera. Bruno (Sur): verdadero, pasa. Carla 3 (Norte): fuera. Darío (Este): pasa. Elsa (Sur): pasa. Fabio (NULL): desconocido OR verdadero, que es verdadero: pasa. Carla 7 (Sur): pasa. Resultado, 5 filas y 1 columna: Bruno Gil; Carla Ruiz; Darío Peña; Elsa Mora; Fabio León. Comprobación: 5 + los 2 de Norte = 7 socios; ahora no falta nadie.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "mcq",
              "title": "Pon a prueba las dos explicaciones",
              "prompt": "¿Qué afirmación se sostiene con lo que acabas de observar?",
              "choices": [
                {
                  "t": "Los socios que no son de Norte son 7 − 2 = 5.",
                  "why": "Ejecuta SELECT nombre FROM socios WHERE barrio <> 'Norte'; salen 4, no 5. Falta Fabio León: su barrio es NULL y la comparación da desconocido, no verdadero. Si quieres incluirlo, tienes que decirlo: OR barrio IS NULL."
                },
                {
                  "t": "WHERE deja pasar solo las filas que cumplen una condición.",
                  "ok": true
                }
              ],
              "explain": "Añadiendo WHERE y una condición, el sistema examina las filas una a una y conserva solo aquellas para las que la condición es verdadera: SELECT titulo, paginas FROM libros WHERE paginas > 200; La condición se evalúa en cada fila por separado: 320 > 200, verdadero, la fila pasa; 150 > 200, falso, no pasa. Resultado: 4 filas (El faro de cristal | 320, Mapas del cielo | 210, El último tranvía | 280, Números curiosos | 240). La columna de la condición no tiene por qué estar entre las pedidas en SELECT."
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«Para buscar los socios sin barrio escribo WHERE barrio = NULL.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Esa consulta devuelve 0 filas, y no da error que te avise. NULL no es un valor con el que se pueda comparar: «¿es igual a algo desconocido?» siempre da desconocido. La forma correcta es WHERE barrio IS NULL, que devuelve a Fabio León.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«WHERE genero = 'novela' OR genero = 'práctico' AND paginas < 160 da los libros cortos de esos dos géneros: solo La huerta en casa.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "AND se resuelve antes que OR, así que el sistema entiende «novela, o bien (práctico y de menos de 160 páginas)» y devuelve 4 libros, entre ellos El faro de cristal, de 320 páginas. Para lo que querías hacen falta paréntesis: (genero = 'novela' OR genero = 'práctico') AND paginas < 160.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«No hace falta ORDER BY: las filas salen siempre en el orden en que se insertaron.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Que ocurra hoy no es una garantía: la documentación de los sistemas dice que, sin ORDER BY, el orden no está definido y puede cambiar cuando la tabla crece o cuando el sistema elige otra forma de leerla. Si el orden importa, escríbelo.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            }
          ],
          "recap": [
            "SELECT elige columnas, WHERE elige filas y ORDER BY fija el orden; el resultado es otra tabla.",
            "WHERE solo deja pasar las filas para las que la condición es verdadera.",
            "Una comparación con NULL da desconocido; los ausentes se buscan con IS NULL.",
            "AND se resuelve antes que OR; los paréntesis evitan sorpresas.",
            "Sin ORDER BY el orden no está garantizado; DISTINCT quita repeticiones.",
            "Los valores que vienen de fuera se pasan como parámetros."
          ],
          "practica": {
            "Ejercicios formales": [
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT titulo, paginas FROM libros WHERE paginas > 200;",
                "solucion": "4 filas y 2 columnas (titulo, paginas): El faro de cristal | 320; Mapas del cielo | 210; El último tranvía | 280; Números curiosos | 240. Orden no garantizado, porque no hay ORDER BY. Los otros tres libros tienen 150, 180 y 190 páginas."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT titulo FROM libros WHERE genero = 'novela' ORDER BY anio;",
                "solucion": "3 filas y 1 columna (titulo), en este orden: Cuentos del puerto; El faro de cristal; El último tranvía. Son las tres novelas ordenadas por año ascendente (2012, 2015, 2020); el año ordena aunque no se muestre."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT nombre FROM socios WHERE barrio <> 'Norte';",
                "solucion": "4 filas y 1 columna (nombre): Bruno Gil; Darío Peña; Elsa Mora; Carla Ruiz. Orden no garantizado. Fabio León no aparece: su barrio es NULL y la comparación da desconocido."
              },
              {
                "pregunta": "Esta consulta pretende encontrar a los socios sin barrio y devuelve 0 filas. ¿Por qué? Corrígela y da el resultado. SELECT nombre FROM socios WHERE barrio = NULL;",
                "solucion": "Comparar con NULL mediante = da siempre desconocido, así que ninguna fila pasa. Corrección: SELECT nombre FROM socios WHERE barrio IS NULL; Resultado: 1 fila y 1 columna: Fabio León."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT DISTINCT genero FROM libros ORDER BY genero;",
                "solucion": "3 filas y 1 columna (genero), en este orden: divulgación; novela; práctico. Sin DISTINCT serían 7 filas, una por libro."
              },
              {
                "pregunta": "Da el resultado de cada consulta, ordenado por título. (a) SELECT titulo FROM libros WHERE genero = 'novela' OR genero = 'práctico' AND paginas < 160 ORDER BY titulo; (b) SELECT titulo FROM libros WHERE (genero = 'novela' OR genero = 'práctico') AND paginas < 160 ORDER BY titulo;",
                "solucion": "(a) 4 filas: Cuentos del puerto; El faro de cristal; El último tranvía; La huerta en casa. AND se resuelve primero: son las tres novelas más el único práctico de menos de 160 páginas. (b) 1 fila: La huerta en casa. El paréntesis obliga a que la condición de páginas se aplique a los dos géneros, y ninguna novela baja de 160."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT titulo, paginas FROM libros ORDER BY paginas DESC;",
                "solucion": "7 filas y 2 columnas, de más a menos páginas: El faro de cristal | 320; El último tranvía | 280; Números curiosos | 240; Mapas del cielo | 210; Cuentos del puerto | 190; Rutas de montaña | 180; La huerta en casa | 150. Sin WHERE salen todas las filas."
              },
              {
                "pregunta": "Escribe una consulta que devuelva el nombre y el año de alta de los socios dados de alta en 2022 o 2023, por orden alfabético de nombre. Da el resultado.",
                "solucion": "SELECT nombre, anio_alta FROM socios WHERE anio_alta BETWEEN 2022 AND 2023 ORDER BY nombre; (también vale anio_alta >= 2022 AND anio_alta <= 2023). Resultado, 4 filas y 2 columnas: Bruno Gil | 2022; Carla Ruiz | 2022; Darío Peña | 2023; Elsa Mora | 2023."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta y por qué? SELECT nombre FROM socios WHERE barrio = 'norte';",
                "solucion": "0 filas. El texto 'norte', con minúscula, no es igual a 'Norte', que es como está guardado. La comparación de textos con = es exacta. Con 'Norte' devolvería 2 filas: Irene Soto y Carla Ruiz."
              },
              {
                "pregunta": "En la figura, con la tabla socios y una sola condición sobre la columna barrio, cuatro filas aparecen con borde fino y «no cumple», dos con borde grueso y «cumple», y una con borde de puntos y «desconocido». ¿Cuál puede ser la condición? ¿Cuántas filas tiene el resultado y cuáles son?",
                "solucion": "La condición es barrio = 'Norte': la cumplen 2 filas (Irene Soto y Carla Ruiz, la socia 3), no la cumplen las 4 de Sur y Este, y la de Fabio León es desconocida por su NULL. El resultado tiene 2 filas: Irene Soto y Carla Ruiz. Ningún otro valor de barrio da exactamente dos «cumple» (Sur da 3 y Este da 1)."
              }
            ],
            "Problemas con enunciado": [
              {
                "pregunta": "La bibliotecaria quiere recomendar novelas recientes: título y año de las novelas publicadas en 2015 o después, la más reciente primero. Escribe la consulta y da el resultado.",
                "solucion": "SELECT titulo, anio FROM libros WHERE genero = 'novela' AND anio >= 2015 ORDER BY anio DESC; Resultado, 2 filas y 2 columnas: El último tranvía | 2020; El faro de cristal | 2015. Cuentos del puerto (2012) queda fuera por el año. «En 2015 o después» incluye 2015: por eso >= y no >."
              },
              {
                "pregunta": "Para la memoria mensual hacen falta los préstamos de febrero de 2026: identificador del préstamo, del socio y del libro, y fecha, por orden de identificador de préstamo. Escribe la consulta y da el resultado.",
                "solucion": "SELECT id_prestamo, id_socio, id_libro, fecha FROM prestamos WHERE fecha BETWEEN '2026-02-01' AND '2026-02-28' ORDER BY id_prestamo; Resultado, 3 filas y 4 columnas: 3 | 2 | 10 | 2026-02-03; 4 | 3 | 12 | 2026-02-10; 5 | 3 | 14 | 2026-02-10. Las fechas en formato AAAA-MM-DD se comparan correctamente como texto."
              },
              {
                "pregunta": "Se abre una sala de lectura cerca de los barrios Sur y Este y se quiere avisar a los socios de esos dos barrios. Escribe la consulta que da sus nombres por orden alfabético y da el resultado.",
                "solucion": "SELECT nombre FROM socios WHERE barrio = 'Sur' OR barrio = 'Este' ORDER BY nombre; Resultado, 4 filas y 1 columna: Bruno Gil; Carla Ruiz; Darío Peña; Elsa Mora. Se usa OR porque un socio vive en un barrio o en otro; con AND no saldría nadie, porque ningún socio tiene los dos barrios a la vez."
              },
              {
                "pregunta": "La biblioteca tiene 7 libros, 3 de ellos novelas, y el más antiguo es de 2012. Para una estantería de «lecturas de fin de semana» se quieren los libros de entre 180 y 240 páginas, ambos valores incluidos, del más corto al más largo: identificador, título y páginas. Escribe la consulta y da el resultado.",
                "solucion": "SELECT id_libro, titulo, paginas FROM libros WHERE paginas BETWEEN 180 AND 240 ORDER BY paginas; Resultado, 4 filas y 3 columnas: 13 | Rutas de montaña | 180; 16 | Cuentos del puerto | 190; 11 | Mapas del cielo | 210; 15 | Números curiosos | 240. El número de novelas y el año del libro más antiguo no se usan: la condición solo habla de páginas."
              },
              {
                "pregunta": "La dirección pregunta: «¿Cuántos socios no viven en el barrio Sur?». La consulta SELECT nombre, barrio FROM socios WHERE NOT (barrio = 'Sur') ORDER BY nombre; devuelve 3 filas. ¿Es 3 la respuesta a la pregunta?",
                "solucion": "La consulta devuelve Carla Ruiz | Norte; Darío Peña | Este; Irene Soto | Norte. Pero no se puede responder con un número exacto: falta un dato, el barrio de Fabio León. Para su fila, barrio = 'Sur' es desconocido y NOT (desconocido) sigue siendo desconocido, así que no aparece. La respuesta honrada es «3 seguro; de un cuarto socio, Fabio León, no consta el barrio, así que son 3 o 4»."
              },
              {
                "pregunta": "Un voluntario escribe SELECT titulo FROM libros WHERE genero = novela; y el sistema responde con un error que dice que no existe la columna novela. ¿Qué ha pasado? Corrige la consulta y da el número de filas del resultado.",
                "solucion": "Faltan las comillas simples. Sin ellas, el sistema interpreta novela como el nombre de una columna y no la encuentra. Corrección: SELECT titulo FROM libros WHERE genero = 'novela'; Resultado: 3 filas (El faro de cristal; El último tranvía; Cuentos del puerto; orden no garantizado)."
              },
              {
                "pregunta": "Se revisan los préstamos largos del trimestre: identificador y días de los préstamos de 14 días o más iniciados a partir del 1 de febrero de 2026, por orden de identificador. Escribe la consulta y da el resultado.",
                "solucion": "SELECT id_prestamo, dias FROM prestamos WHERE dias >= 14 AND fecha >= '2026-02-01' ORDER BY id_prestamo; Resultado, 5 filas y 2 columnas: 3 | 21; 4 | 14; 5 | 14; 8 | 21; 9 | 14. El préstamo 1 dura 14 días pero es de enero; los préstamos 6 y 7 son posteriores a febrero pero duran 7 y 10 días."
              },
              {
                "pregunta": "Para la fiesta de bienvenida se quiere la lista de socios dados de alta desde 2023, primero los más recientes y, dentro del mismo año, por orden alfabético. Escribe la consulta y da el resultado.",
                "solucion": "SELECT nombre FROM socios WHERE anio_alta >= 2023 ORDER BY anio_alta DESC, nombre; Resultado, 4 filas y 1 columna, en este orden: Carla Ruiz; Fabio León; Darío Peña; Elsa Mora. Los dos primeros son de 2024 y los dos últimos de 2023; la segunda columna de ORDER BY desempata dentro de cada año."
              },
              {
                "pregunta": "La web de la biblioteca tendrá una casilla donde cada persona escribe un barrio para ver qué socios voluntarios hay en él. Un programador propone formar la consulta uniendo el texto SELECT nombre FROM socios WHERE barrio = con lo que escriba la persona. ¿Por qué es mala idea y cuál es la forma correcta?",
                "solucion": "Porque lo que escribe la persona pasaría a formar parte de la instrucción, y el sistema no podría distinguir el dato de la consulta: un texto inesperado cambiaría su significado. La forma correcta es una consulta parametrizada: se escribe con un hueco, SELECT nombre FROM socios WHERE barrio = ?; y el texto de la casilla se entrega aparte como valor del parámetro. Así el sistema lo trata siempre como un dato que comparar, sea cual sea."
              },
              {
                "pregunta": "Dos compañeras ejecutan SELECT nombre, barrio FROM socios ORDER BY barrio, nombre; cada una en un sistema de bases de datos distinto. A una, Fabio León le sale en la primera fila; a la otra, en la última. Las otras seis filas salen en el mismo orden. ¿Alguna se ha equivocado?",
                "solucion": "Ninguna. El barrio de Fabio León es NULL y cada sistema decide dónde colocar los valores ausentes al ordenar: unos al principio (SQLite) y otros al final (PostgreSQL, por defecto). En SQLite el resultado es: Fabio León | NULL; Darío Peña | Este; Carla Ruiz | Norte; Irene Soto | Norte; Bruno Gil | Sur; Carla Ruiz | Sur; Elsa Mora | Sur. En el otro sistema, la fila de Fabio León iría la última. Las otras seis filas coinciden porque entre valores presentes el orden sí está definido."
              }
            ]
          }
        },
        {
          "id": "combinar-tablas-join",
          "title": "Combinar tablas: JOIN",
          "summary": "Combinar filas de dos o tres tablas mediante sus claves y predecir cuántas filas tendrá el resultado antes de ejecutar la consulta.",
          "icon": "layers",
          "steps": [
            {
              "type": "explain",
              "title": "Observa y predice",
              "body": "Dos tablas, una junto a otra. A la izquierda, prestamos, con sus 9 filas, en las que el socio aparece solo como número (id_socio: 1, 1, 2, 3, 3, 3, 5, 2, 1). A la derecha, socios, con sus 7 filas y los nombres. La bibliotecaria quiere una lista para el tablón con una línea por préstamo, en la que figure la fecha y el nombre de quien se llevó el libro.\n\nAntes de escribirla: (1) ¿Cuántas líneas tendrá la lista: 7, 9, 16 o 63? (2) ¿Aparecerá en ella Darío Peña? (3) ¿Cuántas veces aparecerá Irene Soto?",
              "notebook": {
                "model": "(1) 9 líneas: una por préstamo, porque cada préstamo tiene exactamente un socio. No 7 (eso sería una línea por socio), ni 16 (sumar las filas), ni 63 (todas las combinaciones posibles de un préstamo con un socio, 9 × 7, casi todas sin sentido). (2) No: Darío Peña no ha hecho ningún préstamo, así que ninguna línea lleva su nombre. (3) Tres veces, una por cada uno de sus préstamos (1, 2 y 9). Combinar tablas es precisamente esto: de todas las parejas posibles, quedarse con aquellas en las que la clave foránea de una fila coincide con la clave primaria de la otra.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Combinar dos tablas sin condición produce todas las parejas posibles de filas.",
              "body": "El punto de partida de cualquier combinación es el producto cartesiano: cada fila de la primera tabla emparejada con cada fila de la segunda. En SQL se escribe CROSS JOIN. SELECT COUNT(*) FROM socios CROSS JOIN prestamos; devuelve 63, porque hay 7 socios y 9 préstamos y 7 × 9 = 63. Casi todas esas parejas son absurdas: el préstamo 7, que es de Elsa, aparece también junto a Irene, junto a Bruno y junto a todos los demás.\n\n**producto cartesiano**. Conjunto de todas las parejas que se pueden formar tomando una fila de una tabla y una fila de otra.\n\n**CROSS JOIN**. Operación de SQL que devuelve el producto cartesiano de dos tablas.\n\nMultiplica los números de filas. Para libros CROSS JOIN socios: 7 × 7 = 49. El resultado tiene las columnas de las dos tablas, una tras otra."
            },
            {
              "type": "explain",
              "title": "JOIN … ON conserva solo las parejas que cumplen la condición de emparejamiento.",
              "body": "De las 63 parejas solo interesan aquellas en las que el préstamo es de ese socio, es decir, en las que la clave foránea coincide con la clave primaria. Eso se escribe con JOIN y una condición tras ON: SELECT prestamos.id_prestamo, socios.nombre, prestamos.fecha FROM prestamos JOIN socios ON prestamos.id_socio = socios.id_socio; El resultado tiene 9 filas: cada préstamo junto a su socio. Como las dos tablas tienen una columna llamada id_socio, hay que decir de cuál se habla escribiendo la tabla delante, separada por un punto. Este tipo de combinación se llama también INNER JOIN; las dos palabras, JOIN e INNER JOIN, significan lo mismo.\n\n**JOIN (o INNER JOIN)**. Operación que combina dos tablas y devuelve solo las parejas de filas que cumplen la condición indicada tras ON.\n\n**ON**. Palabra que introduce la condición de emparejamiento de un JOIN.\n\n**nombre cualificado**. Nombre de columna precedido del nombre de su tabla y un punto, como socios.id_socio; evita la ambigüedad cuando dos tablas tienen columnas con el mismo nombre.\n\nToma una pareja cualquiera, por ejemplo el préstamo 7 (id_socio 5) con Irene (id_socio 1): 5 = 1 es falso, se descarta. Con Elsa (id_socio 5): 5 = 5, verdadero, se conserva. Cada préstamo solo encuentra una pareja válida."
            },
            {
              "type": "explain",
              "title": "Un alias da a cada tabla un nombre corto dentro de la consulta.",
              "body": "Escribir el nombre completo de la tabla delante de cada columna alarga mucho la consulta. Se puede dar a cada tabla un alias, un apodo de una o dos letras que vale solo dentro de esa consulta: FROM prestamos p JOIN socios s ON p.id_socio = s.id_socio. A partir de ahí, p.fecha es la fecha del préstamo y s.nombre, el nombre del socio. En el resto del curso se usan siempre los mismos alias: p para prestamos, s para socios y l para libros.\n\n**alias**. Nombre corto que se da a una tabla dentro de una consulta, escrito a continuación del nombre de la tabla.\n\nLa consulta con alias debe devolver exactamente lo mismo que la escrita con los nombres completos: las mismas 9 filas."
            },
            {
              "type": "explain",
              "title": "Al emparejar una tabla hija con su tabla padre por la clave, sale una fila por cada fila hija.",
              "body": "Cada préstamo tiene un id_socio que no puede faltar (NOT NULL) y que siempre existe en socios (integridad referencial). Además, id_socio es clave primaria en socios, así que solo una fila puede coincidir. Por tanto, cada préstamo se empareja con exactamente un socio: el JOIN tiene tantas filas como la tabla hija, 9. Los socios se repiten tantas veces como préstamos tengan, y los que no tienen ninguno (4, 6 y 7) no aparecen. Si la condición de ON se equivoca de columnas, el resultado puede parecer razonable y ser falso: por eso conviene predecir el número de filas antes de ejecutar.\n\nSELECT COUNT(*) FROM prestamos p JOIN libros l ON p.id_libro = l.id_libro; debe dar 9, las mismas filas que prestamos. Si un JOIN de hija con padre da más o menos filas que la tabla hija, revisa la condición de ON."
            },
            {
              "type": "explain",
              "title": "Se pueden encadenar varios JOIN para recorrer más de dos tablas.",
              "body": "Para ver el nombre del socio y el título del libro de cada préstamo hacen falta las tres tablas. Se añade un segundo JOIN con su propia condición: SELECT p.id_prestamo, s.nombre, l.titulo FROM prestamos p JOIN socios s ON p.id_socio = s.id_socio JOIN libros l ON p.id_libro = l.id_libro ORDER BY p.id_prestamo; Siguen saliendo 9 filas: el segundo JOIN vuelve a emparejar cada préstamo con un único libro. Después del último JOIN se puede añadir WHERE y ORDER BY como en la lección 3, usando columnas de cualquiera de las tablas.\n\nLa primera fila del resultado debe ser 1 | Irene Soto | El faro de cristal, que es lo que se obtiene siguiendo a mano las dos claves foráneas del préstamo 1 (lección 2)."
            },
            {
              "type": "explain",
              "title": "LEFT JOIN conserva también las filas de la tabla izquierda que no tienen pareja y rellena con NULL.",
              "body": "Con JOIN, los socios sin préstamos desaparecen. Si se quieren ver todos los socios, tengan o no préstamos, se usa LEFT JOIN: conserva todas las filas de la tabla escrita a la izquierda y, cuando una no encuentra pareja, rellena las columnas de la tabla derecha con NULL. SELECT s.id_socio, s.nombre, p.id_prestamo FROM socios s LEFT JOIN prestamos p ON s.id_socio = p.id_socio; devuelve 12 filas: las 9 emparejadas más 3 con NULL, una por cada socio sin préstamos (Darío Peña, Fabio León y la Carla Ruiz de Sur). El orden de las tablas importa: «izquierda» es la que se escribe antes de LEFT JOIN.\n\n**LEFT JOIN (o LEFT OUTER JOIN)**. Combinación que devuelve las parejas que cumplen la condición y, además, cada fila de la tabla izquierda sin pareja, con NULL en las columnas de la tabla derecha.\n\nCuenta: filas emparejadas (9) más filas de la izquierda sin pareja (3) = 12. Con libros a la izquierda: 9 + 1 (Cuentos del puerto) = 10."
            },
            {
              "type": "explain",
              "title": "Filtrar con IS NULL después de un LEFT JOIN devuelve las filas que no tienen pareja.",
              "body": "Las filas sin pareja son las únicas en las que la clave primaria de la tabla derecha sale NULL. Pidiendo solo esas se responde a preguntas del tipo «¿quién no ha…?»: SELECT s.id_socio, s.nombre FROM socios s LEFT JOIN prestamos p ON s.id_socio = p.id_socio WHERE p.id_prestamo IS NULL; devuelve los 3 socios que nunca han sacado un libro. Una advertencia: una condición en WHERE sobre una columna de la tabla derecha distinta de IS NULL elimina las filas sin pareja, porque en ellas la comparación da desconocido; si se quiere conservar a todos, esa condición debe ir dentro de ON.\n\nLos tres identificadores que devuelve la consulta (4, 6 y 7) no deben aparecer en la columna id_socio de prestamos. Compruébalo a ojo."
            },
            {
              "type": "explain",
              "title": "filas(A CROSS JOIN B) = n_A · n_B",
              "body": "El producto cartesiano de dos tablas tiene tantas filas como el producto de sus números de filas.\n\n- **n_A**. Número de filas de la tabla A (filas)\n- **n_B**. Número de filas de la tabla B (filas)\n\nVale siempre que no haya condición de emparejamiento ni WHERE. Si una de las tablas está vacía, el resultado tiene 0 filas.\n\nEn cuanto se añade ON o WHERE: entonces n_A · n_B es solo el máximo posible."
            },
            {
              "type": "explain",
              "title": "filas(H JOIN P ON H.fk = P.pk) = n_H − n_nulos",
              "body": "Al emparejar una tabla hija con su tabla padre por la clave foránea, sale una fila por cada fila hija cuya clave foránea tiene valor.\n\n- **n_H**. Número de filas de la tabla hija H (filas)\n- **n_nulos**. Número de filas de H cuya clave foránea fk es NULL (filas)\n- **fk**. Columna de clave foránea de H (sin unidad (identificador))\n- **pk**. Clave primaria de la tabla padre P (sin unidad (identificador))\n\npk es la clave primaria de P (sin repeticiones); el sistema garantiza la integridad referencial (toda fk con valor existe en P); la consulta no tiene WHERE. Si fk está declarada NOT NULL, n_nulos = 0 y el resultado tiene exactamente n_H filas.\n\nCuando se empareja por una columna que no es clave en ninguna de las dos tablas: una fila puede encontrar varias parejas y el resultado crece (emparejar socios consigo mismos por barrio da 14 filas, no 7). También cuando la integridad referencial no está activada y hay claves foráneas que no apuntan a nada."
            },
            {
              "type": "explain",
              "title": "filas(A LEFT JOIN B ON …) = n_emparejadas + n_sin_pareja",
              "body": "Un LEFT JOIN tiene las filas del JOIN normal más una fila por cada fila de la tabla izquierda que no encuentra pareja.\n\n- **n_emparejadas**. Número de filas que devolvería el JOIN normal con la misma condición (filas)\n- **n_sin_pareja**. Número de filas de la tabla izquierda A para las que ninguna fila de B cumple la condición (filas)\n\nVale para cualquier condición de ON. La consulta no tiene WHERE.\n\nSi se añade un WHERE sobre columnas de B (salvo IS NULL), las filas sin pareja se pierden y el resultado vuelve a ser el del JOIN normal filtrado."
            },
            {
              "type": "explain",
              "title": "Una segunda biblioteca en dos tablas",
              "body": "Trabaja con las tablas Autores y Libros que aparecen aquí. ¿Cuántas filas corresponden a Luz en cada resultado? ¿Dónde aparece Leo? Cambia la opción y compruébalo.",
              "notebook": {
                "model": "Luz figura en dos filas en ambos resultados. Leo tiene cero libros, así que solo aparece al conservar a todos los autores. NULL indica que falta la coincidencia.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              },
              "widget": {
                "kind": "relaciones"
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Escribe una consulta que muestre, para cada préstamo, su identificador, el nombre del socio y el título del libro, por orden de identificador de préstamo. Predice cuántas filas tendrá y da el resultado.",
              "notebook": {
                "model": "Predicción: prestamos es hija de socios y de libros, y sus dos claves foráneas son NOT NULL, así que saldrá una fila por préstamo: 9. Consulta: SELECT p.id_prestamo, s.nombre, l.titulo FROM prestamos p JOIN socios s ON p.id_socio = s.id_socio JOIN libros l ON p.id_libro = l.id_libro ORDER BY p.id_prestamo; Resultado, 9 filas y 3 columnas: 1 | Irene Soto | El faro de cristal; 2 | Irene Soto | Mapas del cielo; 3 | Bruno Gil | El faro de cristal; 4 | Carla Ruiz | La huerta en casa; 5 | Carla Ruiz | El último tranvía; 6 | Carla Ruiz | Números curiosos; 7 | Elsa Mora | Rutas de montaña; 8 | Bruno Gil | El último tranvía; 9 | Irene Soto | Números curiosos. Comprobación: 9 filas, como se predijo; no aparecen ni los socios 4, 6 y 7 ni el libro Cuentos del puerto, que no tienen préstamos.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "¿Qué socios no han sacado nunca un libro? Escribe la consulta y da el resultado ordenado por identificador.",
              "notebook": {
                "model": "Se necesitan todos los socios, incluidos los que no tienen pareja en prestamos: LEFT JOIN con socios a la izquierda. Resultado intermedio (12 filas, columnas id_socio, nombre, id_prestamo): 1 | Irene Soto | 1; 1 | Irene Soto | 2; 1 | Irene Soto | 9; 2 | Bruno Gil | 3; 2 | Bruno Gil | 8; 3 | Carla Ruiz | 4; 3 | Carla Ruiz | 5; 3 | Carla Ruiz | 6; 4 | Darío Peña | NULL; 5 | Elsa Mora | 7; 6 | Fabio León | NULL; 7 | Carla Ruiz | NULL. Las filas sin pareja son las que tienen NULL en id_prestamo; se filtran con IS NULL: SELECT s.id_socio, s.nombre FROM socios s LEFT JOIN prestamos p ON s.id_socio = p.id_socio WHERE p.id_prestamo IS NULL ORDER BY s.id_socio; Resultado, 3 filas y 2 columnas: 4 | Darío Peña; 6 | Fabio León; 7 | Carla Ruiz. Comprobación: 12 = 9 + 3, y ninguno de los identificadores 4, 6 y 7 aparece en la columna id_socio de prestamos.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "mcq",
              "title": "Pon a prueba las dos explicaciones",
              "prompt": "¿Qué afirmación se sostiene con lo que acabas de observar?",
              "choices": [
                {
                  "t": "JOIN … ON conserva solo las parejas que cumplen la condición de emparejamiento.",
                  "ok": true
                },
                {
                  "t": "El JOIN de socios (7 filas) con prestamos (9 filas) tiene 7 + 9 = 16 filas.",
                  "why": "Un JOIN no apila tablas: forma parejas, una fila de cada tabla, puestas una al lado de la otra. Sin condición habría 7 × 9 = 63 parejas; con la condición de la clave quedan 9, una por préstamo. El 16 no aparece en ningún caso."
                }
              ],
              "explain": "De las 63 parejas solo interesan aquellas en las que el préstamo es de ese socio, es decir, en las que la clave foránea coincide con la clave primaria. Eso se escribe con JOIN y una condición tras ON: SELECT prestamos.id_prestamo, socios.nombre, prestamos.fecha FROM prestamos JOIN socios ON prestamos.id_socio = socios.id_socio; El resultado tiene 9 filas: cada préstamo junto a su socio. Como las dos tablas tienen una columna llamada id_socio, hay que decir de cuál se habla escribiendo la tabla delante, separada por un punto. Este tipo de combinación se llama también INNER JOIN; las dos palabras, JOIN e INNER JOIN, significan lo mismo."
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«En la lista de préstamos con nombre saldrán los 7 socios.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Busca a Darío Peña (socio 4) en la columna id_socio de prestamos: no está. Sin pareja, el JOIN lo descarta, igual que a Fabio León y a la Carla Ruiz de Sur. Solo aparecen 4 socios distintos, repetidos hasta sumar 9 filas. Si quieres ver a los 7, usa LEFT JOIN con socios a la izquierda.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«JOIN socios s ON p.id_prestamo = s.id_socio también funciona: no da error y salen nombres.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Esa condición empareja el préstamo 4 con el socio 4, Darío Peña, que nunca ha sacado un libro. Salen 7 filas en lugar de 9, y seis de ellas son falsas; solo acierta la del préstamo 1, y por pura casualidad. El sistema no sabe qué significan los números: eres tú quien debe emparejar la clave foránea (p.id_socio) con la clave primaria a la que apunta (s.id_socio).",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«Para ver a todos los socios con sus préstamos de marzo, si los tienen, pongo LEFT JOIN y después WHERE p.fecha >= '2026-03-01'.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Esa consulta devuelve 4 filas, no 7 o más. En las filas sin pareja, p.fecha es NULL; la comparación da desconocido y WHERE las elimina: se pierde justo lo que el LEFT JOIN conservaba. La condición sobre la tabla derecha debe ir en ON: LEFT JOIN prestamos p ON s.id_socio = p.id_socio AND p.fecha >= '2026-03-01'.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            }
          ],
          "recap": [
            "Sin condición, combinar dos tablas da todas las parejas: n_A · n_B filas.",
            "JOIN … ON conserva las parejas que casan; lo correcto es emparejar una clave foránea con su clave primaria.",
            "Hija JOIN padre por la clave da una fila por fila hija con clave foránea no nula.",
            "LEFT JOIN conserva además las filas de la izquierda sin pareja, con NULL.",
            "LEFT JOIN + IS NULL responde a «¿quién no tiene…?»."
          ],
          "practica": {
            "Ejercicios formales": [
              {
                "pregunta": "Sin ejecutar: ¿cuántas filas devuelven (a) socios CROSS JOIN prestamos y (b) libros CROSS JOIN socios?",
                "solucion": "(a) 7 × 9 = 63 filas. (b) 7 × 7 = 49 filas. En un producto cartesiano se multiplican los números de filas de las dos tablas."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT p.id_prestamo, s.nombre, p.fecha FROM prestamos p JOIN socios s ON p.id_socio = s.id_socio ORDER BY p.id_prestamo;",
                "solucion": "9 filas y 3 columnas: 1 | Irene Soto | 2026-01-08; 2 | Irene Soto | 2026-01-20; 3 | Bruno Gil | 2026-02-03; 4 | Carla Ruiz | 2026-02-10; 5 | Carla Ruiz | 2026-02-10; 6 | Carla Ruiz | 2026-03-02; 7 | Elsa Mora | 2026-03-05; 8 | Bruno Gil | 2026-03-12; 9 | Irene Soto | 2026-03-15. Una fila por préstamo, porque cada préstamo tiene exactamente un socio."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT l.titulo FROM prestamos p JOIN libros l ON p.id_libro = l.id_libro WHERE p.id_socio = 3 ORDER BY l.titulo;",
                "solucion": "3 filas y 1 columna: El último tranvía; La huerta en casa; Números curiosos. Son los títulos de los libros 14, 12 y 15, los de los préstamos 5, 4 y 6 del socio 3, en orden alfabético."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT s.nombre, s.barrio FROM prestamos p JOIN socios s ON p.id_socio = s.id_socio WHERE p.id_libro = 14 ORDER BY s.nombre;",
                "solucion": "2 filas y 2 columnas: Bruno Gil | Sur; Carla Ruiz | Norte. El libro 14 aparece en los préstamos 5 (socio 3) y 8 (socio 2)."
              },
              {
                "pregunta": "Sin ejecutar: ¿cuántas filas devuelve SELECT s.id_socio, s.nombre, p.id_prestamo FROM socios s LEFT JOIN prestamos p ON s.id_socio = p.id_socio; ? ¿Cuántas tienen NULL en id_prestamo?",
                "solucion": "12 filas: las 9 emparejadas (una por préstamo) más 3 de socios sin préstamos. Esas 3 (socios 4, 6 y 7) son las que tienen NULL en id_prestamo."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT l.titulo FROM libros l LEFT JOIN prestamos p ON l.id_libro = p.id_libro WHERE p.id_prestamo IS NULL;",
                "solucion": "1 fila y 1 columna: Cuentos del puerto. Es el único libro (el 16) que no aparece en ningún préstamo; el LEFT JOIN lo conserva con NULL y el filtro IS NULL se queda solo con él."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT p.id_prestamo, l.titulo, p.dias FROM prestamos p JOIN libros l ON p.id_libro = l.id_libro WHERE p.dias > 14 ORDER BY p.id_prestamo;",
                "solucion": "2 filas y 3 columnas: 3 | El faro de cristal | 21; 8 | El último tranvía | 21. Solo dos préstamos superan los 14 días; los de exactamente 14 no pasan, porque la condición es «mayor que»."
              },
              {
                "pregunta": "Completa la condición y di cuántas filas devuelve: SELECT COUNT(*) FROM prestamos p JOIN libros l ON ________;",
                "solucion": "ON p.id_libro = l.id_libro (la clave foránea de prestamos con la clave primaria de libros). Devuelve 9: una fila por préstamo, porque id_libro es NOT NULL y siempre existe en libros."
              },
              {
                "pregunta": "«socios LEFT JOIN prestamos y prestamos LEFT JOIN socios, con la misma condición, devuelven el mismo número de filas.»",
                "solucion": "Falso. El primero conserva todos los socios: 9 + 3 = 12 filas. El segundo conserva todos los préstamos, y todos tienen socio, así que no añade ninguna fila: 9. En un LEFT JOIN importa qué tabla se escribe a la izquierda."
              },
              {
                "pregunta": "En la figura, en modo JOIN con la condición correcta, ¿cuántas casillas marcadas hay en la columna del préstamo 6 y en qué fila están? ¿Cuántas hay en la fila del socio 7? ¿Qué cambia en esa fila al pasar a modo LEFT JOIN?",
                "solucion": "En la columna del préstamo 6 hay 1 casilla marcada, en la fila del socio 3 (Carla Ruiz, Norte): cada préstamo casa con un único socio. En la fila del socio 7 no hay ninguna. Al pasar a LEFT JOIN, esa fila recibe el borde de puntos y el rótulo «sin pareja → NULL», y aporta una fila más al resultado."
              }
            ],
            "Problemas con enunciado": [
              {
                "pregunta": "Irene Soto pide su historial de lectura: título y fecha de cada libro que se ha llevado, por orden de fecha. Escribe la consulta y da el resultado.",
                "solucion": "SELECT l.titulo, p.fecha FROM prestamos p JOIN libros l ON p.id_libro = l.id_libro JOIN socios s ON p.id_socio = s.id_socio WHERE s.nombre = 'Irene Soto' ORDER BY p.fecha; Resultado, 3 filas y 2 columnas: El faro de cristal | 2026-01-08; Mapas del cielo | 2026-01-20; Números curiosos | 2026-03-15. Como solo hay una Irene Soto, filtrar por nombre es seguro aquí; con WHERE p.id_socio = 1 no haría falta la tabla socios."
              },
              {
                "pregunta": "El club de lectura de novela quiere invitar a los socios que hayan sacado alguna novela. Escribe una consulta que dé sus nombres, sin repetir y por orden alfabético, y da el resultado.",
                "solucion": "SELECT DISTINCT s.nombre FROM prestamos p JOIN socios s ON p.id_socio = s.id_socio JOIN libros l ON p.id_libro = l.id_libro WHERE l.genero = 'novela' ORDER BY s.nombre; Resultado, 3 filas y 1 columna: Bruno Gil; Carla Ruiz; Irene Soto. Hay 4 préstamos de novelas (1, 3, 5 y 8) y Bruno hizo dos; DISTINCT evita que salga repetido."
              },
              {
                "pregunta": "Un voluntario ejecuta SELECT p.id_prestamo, s.nombre FROM prestamos p JOIN socios s ON p.id_prestamo = s.id_socio; y obtiene 7 filas, entre ellas «4 | Darío Peña». Le parece correcto. ¿Cómo sabes que no lo es sin mirar la consulta? ¿Cuál es el error?",
                "solucion": "Por dos señales: debería haber 9 filas, una por préstamo, y hay 7; y Darío Peña no ha sacado ningún libro. El error está en ON: compara el identificador del préstamo con el del socio, dos números sin relación que coinciden por casualidad del 1 al 7. La condición correcta es p.id_socio = s.id_socio; con ella, la fila del préstamo 4 es «4 | Carla Ruiz»."
              },
              {
                "pregunta": "La biblioteca tiene 7 socios, 7 libros y 9 préstamos; todo préstamo lleva obligatoriamente un libro que existe. Sin ejecutar nada, ¿cuántas filas devuelve prestamos JOIN libros por id_libro?",
                "solucion": "9 filas, una por préstamo: cada préstamo casa con exactamente un libro. El número de socios no interviene; tampoco el de libros, mientras la integridad referencial garantice que cada id_libro existe."
              },
              {
                "pregunta": "Una tienda tiene una tabla clientes con 15 filas y una tabla pedidos con 40 filas; cada pedido tiene obligatoriamente un cliente que existe. ¿Cuántas filas devuelve clientes LEFT JOIN pedidos por el identificador de cliente?",
                "solucion": "No se puede saber con esos datos: falta cuántos clientes no han hecho ningún pedido. El resultado tiene 40 filas emparejadas más una por cada cliente sin pedidos. Si todos han comprado alguna vez, 40; si 3 no han comprado nunca, 43. Como hay 15 clientes, estará entre 40 y 54."
              },
              {
                "pregunta": "Se quiere una lista de todos los socios con la fecha de su préstamo de marzo de 2026, si lo tienen. Compara: (a) SELECT s.nombre, p.fecha FROM socios s LEFT JOIN prestamos p ON s.id_socio = p.id_socio WHERE p.fecha >= '2026-03-01' ORDER BY s.id_socio; (b) SELECT s.id_socio, s.nombre, p.fecha FROM socios s LEFT JOIN prestamos p ON s.id_socio = p.id_socio AND p.fecha >= '2026-03-01' ORDER BY s.id_socio; ¿Cuál cumple el encargo? Da el resultado de las dos.",
                "solucion": "(a) devuelve 4 filas: Irene Soto | 2026-03-15; Bruno Gil | 2026-03-12; Carla Ruiz | 2026-03-02; Elsa Mora | 2026-03-05. Faltan tres socios: el WHERE elimina las filas con fecha NULL. (b) cumple el encargo, con 7 filas: 1 | Irene Soto | 2026-03-15; 2 | Bruno Gil | 2026-03-12; 3 | Carla Ruiz | 2026-03-02; 4 | Darío Peña | NULL; 5 | Elsa Mora | 2026-03-05; 6 | Fabio León | NULL; 7 | Carla Ruiz | NULL. Al estar en ON, la condición decide qué préstamos casan, pero no descarta socios."
              },
              {
                "pregunta": "Para un cartel se quiere la lista de todas las novelas con el nombre de quien las ha sacado; las que nadie ha sacado deben aparecer también. Escribe la consulta, ordenada por identificador de libro y de préstamo, y da el resultado.",
                "solucion": "SELECT l.titulo, s.nombre FROM libros l LEFT JOIN prestamos p ON l.id_libro = p.id_libro LEFT JOIN socios s ON p.id_socio = s.id_socio WHERE l.genero = 'novela' ORDER BY l.id_libro, p.id_prestamo; Resultado, 5 filas y 2 columnas: El faro de cristal | Irene Soto; El faro de cristal | Bruno Gil; El último tranvía | Carla Ruiz; El último tranvía | Bruno Gil; Cuentos del puerto | NULL. El WHERE es sobre la tabla izquierda (libros), así que no elimina la fila sin pareja. El segundo JOIN también debe ser LEFT para no perderla."
              },
              {
                "pregunta": "Llega una reclamación a nombre de «Carla Ruiz» por un libro no devuelto. La consulta SELECT p.id_prestamo, s.nombre FROM prestamos p JOIN socios s ON p.id_socio = s.id_socio WHERE s.nombre = 'Carla Ruiz' ORDER BY p.id_prestamo; devuelve 3 filas. ¿Se puede saber con ese resultado a cuál de las dos socias corresponden? ¿Qué cambiarías?",
                "solucion": "El resultado es 4 | Carla Ruiz; 5 | Carla Ruiz; 6 | Carla Ruiz, y por sí solo no dice de cuál de las dos son. Hay que mostrar la clave: añadiendo s.id_socio a SELECT se obtiene 4 | 3 | Carla Ruiz; 5 | 3 | Carla Ruiz; 6 | 3 | Carla Ruiz. Los tres son de la socia 3 (barrio Norte); la socia 7 no tiene préstamos. Para identificar a una persona se usa la clave primaria, no el nombre."
              },
              {
                "pregunta": "Para organizar coches compartidos, alguien empareja la tabla socios consigo misma por barrio: SELECT COUNT(*) FROM socios a JOIN socios b ON a.barrio = b.barrio; Hay 1 socio en Este, 2 en Norte, 3 en Sur y 1 sin barrio. ¿Cuántas filas salen? ¿Por qué no son 7?",
                "solucion": "14 filas. El barrio no es una clave: se repite, y cada socio casa con todos los de su barrio, incluido él mismo. Este: 1 × 1 = 1; Norte: 2 × 2 = 4; Sur: 3 × 3 = 9; total 14. Fabio León no casa con nadie, ni consigo mismo, porque NULL = NULL da desconocido. La regla «una fila por fila hija» solo vale cuando se empareja una clave foránea con su clave primaria."
              },
              {
                "pregunta": "La asociación vecinal del barrio Norte quiere saber qué libros de divulgación han sacado sus vecinos: nombre del socio y título, por orden de identificador de préstamo. Escribe la consulta y da el resultado.",
                "solucion": "SELECT s.nombre, l.titulo FROM prestamos p JOIN socios s ON p.id_socio = s.id_socio JOIN libros l ON p.id_libro = l.id_libro WHERE s.barrio = 'Norte' AND l.genero = 'divulgación' ORDER BY p.id_prestamo; Resultado, 3 filas y 2 columnas: Irene Soto | Mapas del cielo; Carla Ruiz | Números curiosos; Irene Soto | Números curiosos. Corresponden a los préstamos 2, 6 y 9. Las dos condiciones del WHERE usan columnas de tablas distintas; por eso hacen falta las tres tablas."
              }
            ]
          }
        },
        {
          "id": "resumir-datos-count-sum-avg-group-by-y-having",
          "title": "Resumir datos: COUNT, SUM, AVG, GROUP BY y HAVING",
          "summary": "Obtener recuentos, sumas y medias de una tabla o de cada grupo de filas, y distinguir cuándo se filtra con WHERE y cuándo con HAVING.",
          "icon": "layers",
          "steps": [
            {
              "type": "explain",
              "title": "Observa y predice",
              "body": "La tabla prestamos con sus 9 filas. La columna id_socio, leída de arriba abajo, dice: 1, 1, 2, 3, 3, 3, 5, 2, 1. La bibliotecaria quiere saber cuántos préstamos ha hecho cada socio y te da las nueve fichas de préstamo en papel.\n\n(1) ¿Qué harías con las fichas para responder? (2) ¿Cuántas líneas tendrá tu respuesta: 9, 7 o 4? (3) ¿Qué pondrá en la línea de Darío Peña, el socio 4?",
              "notebook": {
                "model": "(1) Hacer montones, uno por cada número de socio, y contar las fichas de cada montón. (2) Cuatro líneas, porque salen cuatro montones: socio 1, 3 fichas; socio 2, 2 fichas; socio 3, 3 fichas; socio 5, 1 ficha. No 9 (eso es una línea por ficha) ni 7 (no hay montón para quien no tiene fichas). (3) No hay línea para Darío Peña: sin fichas no se forma montón, así que su «cero» no aparece por ninguna parte. Una base de datos hace lo mismo: agrupa las filas que comparten un valor, devuelve una fila por grupo y no inventa grupos vacíos. Para que aparezcan los ceros hará falta combinar con la tabla de socios.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Una función de agregación convierte muchas filas en un solo valor; COUNT(*) cuenta filas.",
              "body": "Hasta ahora cada fila del resultado procedía de una fila (o de una pareja de filas) de las tablas. Una función de agregación recibe un conjunto de filas y devuelve un único valor. La más sencilla es COUNT(*), que cuenta filas: SELECT COUNT(*) FROM prestamos; devuelve una tabla de 1 fila y 1 columna con el valor 9. Si hay WHERE, se filtra primero y se cuenta después: SELECT COUNT(*) FROM prestamos WHERE dias >= 14; devuelve 6.\n\n**función de agregación**. Función que calcula un único valor a partir de un conjunto de filas: un recuento, una suma, una media, un mínimo o un máximo.\n\n**COUNT(*)**. Función de agregación que devuelve el número de filas.\n\nEjecuta la misma consulta cambiando COUNT(*) por * y cuenta las filas que salen: deben ser tantas como el número que dio COUNT(*)."
            },
            {
              "type": "explain",
              "title": "SUM, AVG, MIN y MAX resumen los valores de una columna.",
              "body": "SUM(columna) suma los valores; AVG(columna) calcula su media aritmética; MIN y MAX devuelven el menor y el mayor. Se pueden pedir varias a la vez: SELECT SUM(dias), MIN(dias), MAX(dias) FROM prestamos; devuelve 1 fila: 122 | 7 | 21. La media, SELECT AVG(dias) FROM prestamos; es 122 / 9 ≈ 13,56 días. MIN y MAX funcionan también con textos y fechas: SELECT MIN(fecha), MAX(fecha) FROM prestamos; devuelve 2026-01-08 | 2026-03-15.\n\n**SUM**. Función de agregación que suma los valores de una columna numérica.\n\n**AVG**. Función de agregación que calcula la media aritmética de los valores de una columna numérica.\n\n**MIN / MAX**. Funciones de agregación que devuelven el valor más pequeño y el más grande de una columna.\n\nSuma a mano la columna dias: 14 + 7 + 21 + 14 + 14 + 7 + 10 + 21 + 14 = 122. Divide entre 9: 13,56."
            },
            {
              "type": "explain",
              "title": "Las funciones de agregación no tienen en cuenta los valores ausentes.",
              "body": "COUNT(*) cuenta filas, tengan lo que tengan. En cambio, COUNT(columna) cuenta solo las filas en las que esa columna tiene valor, y SUM, AVG, MIN y MAX ignoran los NULL. SELECT COUNT(*), COUNT(barrio) FROM socios; devuelve 7 | 6: hay 7 socios, pero solo 6 tienen barrio. Con COUNT(DISTINCT columna) se cuentan los valores diferentes: COUNT(DISTINCT barrio) es 3 (Este, Norte, Sur). La consecuencia más importante afecta a la media: AVG divide entre el número de valores presentes, no entre el número de filas. Y si no hay ninguna fila que resumir, COUNT devuelve 0, pero SUM y AVG devuelven NULL.\n\n**COUNT(columna)**. Número de filas en las que la columna indicada no es NULL.\n\n**COUNT(DISTINCT columna)**. Número de valores diferentes, sin contar los NULL, que hay en la columna.\n\nSi COUNT(*) y COUNT(columna) dan números distintos, la diferencia es el número de NULL de esa columna: 7 − 6 = 1, el barrio de Fabio León."
            },
            {
              "type": "explain",
              "title": "GROUP BY reparte las filas en grupos y calcula el resumen de cada grupo.",
              "body": "Para obtener un recuento por socio en lugar de un recuento total se añade GROUP BY con la columna que define los grupos: SELECT id_socio, COUNT(*) FROM prestamos GROUP BY id_socio ORDER BY id_socio; El sistema junta las filas que tienen el mismo id_socio, como los montones de fichas, y aplica la función a cada grupo. El resultado tiene una fila por grupo: 1 | 3; 2 | 2; 3 | 3; 5 | 1. Solo hay grupos para los valores que aparecen en la tabla: no hay fila para los socios 4, 6 y 7. Los NULL de la columna de agrupación forman un grupo propio.\n\n**GROUP BY**. Parte de la consulta que indica por qué columna o columnas se agrupan las filas; el resultado tiene una fila por cada grupo.\n\n**grupo**. Conjunto de filas que comparten el mismo valor en las columnas indicadas en GROUP BY.\n\nLa suma de los recuentos de todos los grupos debe ser el número total de filas: 3 + 2 + 3 + 1 = 9."
            },
            {
              "type": "explain",
              "title": "En una consulta agrupada, SELECT solo puede mostrar las columnas de agrupación y funciones de agregación.",
              "body": "Cada fila del resultado representa un grupo entero. De un grupo se puede mostrar lo que es común a todas sus filas (la columna por la que se agrupó) o un resumen (COUNT, SUM…). No tiene sentido pedir, por ejemplo, la fecha: el grupo del socio 1 tiene tres fechas distintas y el sistema no sabría cuál poner. La regla práctica: toda columna que aparezca en SELECT sin función de agregación debe estar también en GROUP BY.\n\nPara cada columna de SELECT, pregúntate: «¿vale lo mismo en todas las filas del grupo?». Si no está en GROUP BY ni dentro de una función, la consulta está mal planteada."
            },
            {
              "type": "explain",
              "title": "WHERE filtra filas antes de agrupar; HAVING filtra grupos después.",
              "body": "Hay dos momentos para filtrar. WHERE actúa primero, sobre filas sueltas, antes de formar los grupos: no puede usar funciones de agregación, porque todavía no hay grupos. HAVING actúa al final, sobre los grupos ya resumidos, y sí puede usarlas. «Socios con 3 préstamos o más» es una condición sobre el grupo: SELECT id_socio, COUNT(*) FROM prestamos GROUP BY id_socio HAVING COUNT(*) >= 3; devuelve 1 | 3 y 3 | 3. «Cuántos préstamos de 14 días o más tiene cada socio» es una condición sobre cada préstamo: SELECT id_socio, COUNT(*) FROM prestamos WHERE dias >= 14 GROUP BY id_socio; devuelve 1 | 2; 2 | 2; 3 | 2. El orden de escritura es siempre SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.\n\n**HAVING**. Parte de la consulta, posterior a GROUP BY, que establece la condición que debe cumplir un grupo para aparecer en el resultado.\n\nPregúntate si la condición se puede comprobar mirando una sola fila (va en WHERE) o si hace falta haber contado o sumado el grupo entero (va en HAVING)."
            },
            {
              "type": "explain",
              "title": "Para que aparezcan los grupos vacíos se agrupa el resultado de un LEFT JOIN y se cuenta una columna de la tabla derecha.",
              "body": "Se puede agrupar el resultado de un JOIN. Para ver el nombre junto al recuento: SELECT s.id_socio, s.nombre, COUNT(*) FROM prestamos p JOIN socios s ON p.id_socio = s.id_socio GROUP BY s.id_socio, s.nombre; Pero siguen faltando los socios sin préstamos. Con LEFT JOIN desde socios aparecen, con una fila rellena de NULL cada uno. Ahí está la trampa: COUNT(*) contaría esa fila y daría 1. Hay que contar una columna de prestamos, que en esa fila es NULL y por tanto no se cuenta: SELECT s.id_socio, s.nombre, COUNT(p.id_prestamo) FROM socios s LEFT JOIN prestamos p ON s.id_socio = p.id_socio GROUP BY s.id_socio, s.nombre ORDER BY s.id_socio; Ahora salen los 7 socios y los que no tienen préstamos muestran 0. Se agrupa por id_socio además de por nombre para no mezclar a las dos Carla Ruiz.\n\nEl resultado debe tener tantas filas como la tabla izquierda (7), y la suma de los recuentos debe seguir siendo 9: 3 + 2 + 3 + 0 + 1 + 0 + 0."
            },
            {
              "type": "explain",
              "title": "AVG(x) = SUM(x) / COUNT(x)",
              "body": "La media que calcula el sistema es la suma de los valores presentes dividida entre el número de valores presentes.\n\n- **x**. Columna numérica que se resume (la de la columna (días, páginas, participantes…))\n- **AVG(x)**. Media aritmética de los valores no nulos de x (la misma que x)\n- **SUM(x)**. Suma de los valores no nulos de x (la misma que x)\n- **COUNT(x)**. Número de filas en las que x no es NULL (filas)\n\nDebe haber al menos una fila con valor en x. La división es la división ordinaria, con decimales. Si la consulta tiene GROUP BY, la fórmula se aplica a cada grupo por separado.\n\nSi se divide entre COUNT(*) en lugar de COUNT(x) y la columna tiene algún NULL: el divisor cuenta filas sin valor y la media sale más baja. Si no hay ninguna fila con valor, COUNT(x) es 0 y AVG(x) no es 0, sino NULL. Si se escribe la división en SQL con dos números enteros, algunos sistemas devuelven solo la parte entera (122 / 9 da 13)."
            },
            {
              "type": "explain",
              "title": "Σ COUNT(*) de todos los grupos = número de filas agrupadas",
              "body": "Al agrupar, cada fila va a parar a un grupo y solo a uno; por eso los recuentos de los grupos suman el total de filas que pasaron el WHERE.\n\n- **Σ**. Suma extendida a todas las filas del resultado agrupado (—)\n- **COUNT(*)**. Número de filas de cada grupo (filas)\n\nConsulta con GROUP BY y sin HAVING. Las filas con NULL en la columna de agrupación forman un grupo y también cuentan.\n\nCon HAVING, que elimina grupos enteros: la suma de los que quedan es menor. Con COUNT(columna) en lugar de COUNT(*), si la columna tiene NULL."
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "La biblioteca quiere saber cuántos libros tiene de cada género y cuál es la media de páginas de cada uno. Escribe la consulta, ordenada por género, y da el resultado.",
              "notebook": {
                "model": "Los grupos se forman por genero. De cada grupo se piden dos resúmenes: COUNT(*) y AVG(paginas). SELECT genero, COUNT(*), AVG(paginas) FROM libros GROUP BY genero ORDER BY genero; Se forman tres grupos. divulgación: libros 11 y 15 (210 y 240 páginas); 2 libros, media (210 + 240) / 2 = 225. novela: libros 10, 14 y 16 (320, 280 y 190); 3 libros, media 790 / 3 ≈ 263,33. práctico: libros 12 y 13 (150 y 180); 2 libros, media 330 / 2 = 165. Resultado, 3 filas y 3 columnas: divulgación | 2 | 225; novela | 3 | 263,33; práctico | 2 | 165. Comprobación: 2 + 3 + 2 = 7 libros, el total de la tabla.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "Se quiere una lista de todos los socios con el número de préstamos de cada uno, incluidos los que no han hecho ninguno. Escribe la consulta, ordenada por identificador, y da el resultado. Explica qué saldría con COUNT(*).",
              "notebook": {
                "model": "Deben salir los 7 socios: LEFT JOIN con socios a la izquierda. Se agrupa por socio y se cuenta una columna de prestamos, que es NULL en las filas sin pareja: SELECT s.id_socio, s.nombre, COUNT(p.id_prestamo) FROM socios s LEFT JOIN prestamos p ON s.id_socio = p.id_socio GROUP BY s.id_socio, s.nombre ORDER BY s.id_socio; Resultado, 7 filas y 3 columnas: 1 | Irene Soto | 3; 2 | Bruno Gil | 2; 3 | Carla Ruiz | 3; 4 | Darío Peña | 0; 5 | Elsa Mora | 1; 6 | Fabio León | 0; 7 | Carla Ruiz | 0. Con COUNT(*) los tres socios sin préstamos mostrarían 1 en vez de 0, porque el LEFT JOIN les asigna una fila (rellena de NULL) y COUNT(*) cuenta filas. Comprobación: 3 + 2 + 3 + 0 + 1 + 0 + 0 = 9 préstamos.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Ejemplo guiado",
              "body": "En una tabla ficticia de notas hay cuatro filas con los valores 8, 6, NULL y 10 (una alumna no se presentó y su nota no consta). ¿Qué devuelve AVG(nota)? ¿Coincide con sumar y dividir entre el número de filas?",
              "notebook": {
                "model": "SUM(nota) = 8 + 6 + 10 = 24 (el NULL se ignora). COUNT(nota) = 3; COUNT(*) = 4. AVG(nota) = SUM / COUNT(nota) = 24 / 3 = 8. Dividiendo entre el número de filas saldría 24 / 4 = 6, que equivale a contar la nota ausente como un 0. El sistema devuelve 8: la media de las notas que constan. Comprobación: COUNT(*) y COUNT(nota) difieren en 1, que es el número de NULL; esa es la señal de que las dos medias no coinciden.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "mcq",
              "title": "Pon a prueba las dos explicaciones",
              "prompt": "¿Qué afirmación se sostiene con lo que acabas de observar?",
              "choices": [
                {
                  "t": "Para ver solo los socios con 3 préstamos o más: SELECT id_socio, COUNT(*) FROM prestamos WHERE COUNT(*) >= 3 GROUP BY id_socio;",
                  "why": "El sistema da error: WHERE se aplica fila a fila, antes de agrupar, y en ese momento todavía no existe ningún recuento. Una condición sobre un resumen del grupo va después de GROUP BY, con HAVING: GROUP BY id_socio HAVING COUNT(*) >= 3."
                },
                {
                  "t": "SUM, AVG, MIN y MAX resumen los valores de una columna.",
                  "ok": true
                }
              ],
              "explain": "SUM(columna) suma los valores; AVG(columna) calcula su media aritmética; MIN y MAX devuelven el menor y el mayor. Se pueden pedir varias a la vez: SELECT SUM(dias), MIN(dias), MAX(dias) FROM prestamos; devuelve 1 fila: 122 | 7 | 21. La media, SELECT AVG(dias) FROM prestamos; es 122 / 9 ≈ 13,56 días. MIN y MAX funcionan también con textos y fechas: SELECT MIN(fecha), MAX(fecha) FROM prestamos; devuelve 2026-01-08 | 2026-03-15."
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«En la lista de todos los socios con su número de préstamos, uso LEFT JOIN y COUNT(*): Darío Peña sale con 1.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Darío no tiene préstamos; el 1 es la fila rellena de NULL que le fabrica el LEFT JOIN. COUNT(*) cuenta filas, existan o no datos en ellas. Cuenta una columna de la tabla derecha, COUNT(p.id_prestamo), que en esa fila es NULL y no suma: saldrá 0.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«La media de cuatro filas con 8, 6, NULL y 10 es 24 / 4 = 6.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Solo hay tres datos; el cuarto falta. AVG divide entre COUNT(nota) = 3 y devuelve 8. Dividir entre 4 es dar por hecho que la nota que falta es un 0, y eso es inventarse un dato.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            },
            {
              "type": "explain",
              "title": "Comprueba esta idea",
              "body": "«Para contar préstamos por socio agrupo por nombre: GROUP BY s.nombre.»\n\n¿Qué corregirías? Explica por qué.",
              "notebook": {
                "model": "Con los datos de la biblioteca, las dos Carla Ruiz caen en el mismo grupo: en la lista de todos los socios salen 6 filas en vez de 7, y «Carla Ruiz | 3» mezcla a la socia 3, que tiene 3 préstamos, con la 7, que no tiene ninguno. Agrupa siempre por la clave primaria (y añade el nombre para poder mostrarlo): GROUP BY s.id_socio, s.nombre.",
                "criteria": "Justifica tu respuesta y compárala con la explicación."
              }
            }
          ],
          "recap": [
            "Las funciones de agregación (COUNT, SUM, AVG, MIN, MAX) convierten muchas filas en un valor.",
            "COUNT(*) cuenta filas; COUNT(columna), SUM y AVG ignoran los NULL: AVG = SUM / COUNT(columna).",
            "GROUP BY devuelve una fila por grupo; no crea grupos vacíos.",
            "WHERE filtra filas antes de agrupar; HAVING filtra grupos después.",
            "Para ver los ceros: LEFT JOIN, agrupar por la clave primaria y contar una columna de la tabla derecha."
          ],
          "practica": {
            "Ejercicios formales": [
              {
                "pregunta": "¿Qué devuelven estas dos consultas? (a) SELECT COUNT(*) FROM prestamos; (b) SELECT COUNT(*) FROM prestamos WHERE dias >= 14;",
                "solucion": "Cada una devuelve 1 fila y 1 columna. (a) 9: el número de filas de prestamos. (b) 6: los préstamos 1, 3, 4, 5, 8 y 9 duran 14 días o más; los préstamos 2, 6 y 7 (7, 7 y 10 días) quedan fuera."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT COUNT(*), COUNT(barrio), COUNT(DISTINCT barrio) FROM socios;",
                "solucion": "1 fila y 3 columnas: 7 | 6 | 3. Hay 7 socios; 6 tienen barrio (el de Fabio León es NULL y no se cuenta); y hay 3 barrios diferentes (Este, Norte y Sur)."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT SUM(dias), MIN(dias), MAX(dias), AVG(dias) FROM prestamos;",
                "solucion": "1 fila y 4 columnas: 122 | 7 | 21 | 13,56 (la media exacta es 122 / 9 = 13,555…). La suma de los nueve valores de dias es 122; el menor es 7 y el mayor, 21."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT genero, COUNT(*) FROM libros GROUP BY genero ORDER BY genero;",
                "solucion": "3 filas y 2 columnas: divulgación | 2; novela | 3; práctico | 2. Una fila por género; los recuentos suman 7, el total de libros."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT id_socio, COUNT(*), SUM(dias) FROM prestamos GROUP BY id_socio ORDER BY id_socio;",
                "solucion": "4 filas y 3 columnas: 1 | 3 | 35; 2 | 2 | 42; 3 | 3 | 35; 5 | 1 | 10. Socio 1: 14 + 7 + 14 = 35. Socio 2: 21 + 21 = 42. Socio 3: 14 + 14 + 7 = 35. Socio 5: 10. Comprobación: los días suman 122 y los recuentos, 9."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT id_socio, COUNT(*) FROM prestamos GROUP BY id_socio HAVING COUNT(*) >= 3 ORDER BY id_socio;",
                "solucion": "2 filas y 2 columnas: 1 | 3; 3 | 3. De los cuatro grupos (3, 2, 3 y 1 préstamos), HAVING solo deja pasar los que tienen 3 o más."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta? SELECT id_socio, COUNT(*) FROM prestamos WHERE dias >= 14 GROUP BY id_socio ORDER BY id_socio;",
                "solucion": "3 filas y 2 columnas: 1 | 2; 2 | 2; 3 | 2. Primero WHERE descarta los préstamos 2, 6 y 7; después se agrupan los 6 restantes. El socio 5 desaparece porque su único préstamo duraba 10 días y su grupo queda vacío."
              },
              {
                "pregunta": "¿Qué devuelve esta consulta en SQLite? ¿Qué fila puede salir en otra posición en otro sistema? SELECT barrio, COUNT(*) FROM socios GROUP BY barrio ORDER BY barrio;",
                "solucion": "4 filas y 2 columnas: NULL | 1; Este | 1; Norte | 2; Sur | 3. Los socios sin barrio forman su propio grupo. La fila del NULL sale la primera en SQLite; en un sistema que ordene los ausentes al final (PostgreSQL, por defecto) saldría la última. Los recuentos suman 7."
              },
              {
                "pregunta": "Esta consulta da error. ¿Por qué? Corrígela. SELECT id_socio, COUNT(*) FROM prestamos WHERE COUNT(*) >= 3 GROUP BY id_socio;",
                "solucion": "WHERE filtra filas antes de agrupar y no puede usar funciones de agregación: cuando se aplica, aún no hay grupos que contar. La condición sobre el recuento va en HAVING, después de GROUP BY: SELECT id_socio, COUNT(*) FROM prestamos GROUP BY id_socio HAVING COUNT(*) >= 3; Resultado: 1 | 3; 3 | 3 (orden no garantizado)."
              },
              {
                "pregunta": "En la figura se agrupa por id_libro con el resumen COUNT(*), sin mover los deslizadores. ¿Cuántas cajas se forman? ¿Cuántas quedan al subir el deslizador «HAVING COUNT(*) >=» a 2, y cuáles son?",
                "solucion": "Se forman 6 cajas, una por cada libro que aparece en prestamos (10, 11, 12, 13, 14 y 15); no hay caja para el libro 16, que no tiene préstamos. Con HAVING COUNT(*) >= 2 quedan 3: las de los libros 10, 14 y 15, con 2 préstamos cada una. Las otras tres, con 1 préstamo, se marcan como «grupo descartado (HAVING)»."
              }
            ],
            "Problemas con enunciado": [
              {
                "pregunta": "Para decidir qué libros reponer, la biblioteca quiere la lista de todos sus títulos con el número de veces que se ha prestado cada uno, de más a menos y, a igualdad, por orden alfabético. Deben salir también los que no se han prestado nunca. Escribe la consulta y da el resultado.",
                "solucion": "SELECT l.titulo, COUNT(p.id_prestamo) AS veces FROM libros l LEFT JOIN prestamos p ON l.id_libro = p.id_libro GROUP BY l.id_libro, l.titulo ORDER BY veces DESC, l.titulo; Resultado, 7 filas y 2 columnas: El faro de cristal | 2; El último tranvía | 2; Números curiosos | 2; La huerta en casa | 1; Mapas del cielo | 1; Rutas de montaña | 1; Cuentos del puerto | 0. AS da nombre a la columna calculada para poder ordenar por ella. Con COUNT(*) Cuentos del puerto mostraría 1 en vez de 0."
              },
              {
                "pregunta": "El ayuntamiento pregunta cuántos días de préstamo suman los socios de cada barrio. Escribe una consulta que dé el barrio y el total de días, por orden de barrio, y da el resultado. ¿Por qué no aparece el barrio Este?",
                "solucion": "SELECT s.barrio, SUM(p.dias) FROM prestamos p JOIN socios s ON p.id_socio = s.id_socio GROUP BY s.barrio ORDER BY s.barrio; Resultado, 2 filas y 2 columnas: Norte | 70; Sur | 52. Norte: Irene (35) + Carla, la socia 3 (35). Sur: Bruno (42) + Elsa (10). El barrio Este no aparece porque su único socio, Darío Peña, no tiene préstamos y el JOIN lo descarta; lo mismo ocurre con Fabio León. Comprobación: 70 + 52 = 122."
              },
              {
                "pregunta": "¿Qué géneros se prestan más? Escribe una consulta que dé, por género, el número de préstamos y el total de días, ordenada por género, y da el resultado.",
                "solucion": "SELECT l.genero, COUNT(*), SUM(p.dias) FROM prestamos p JOIN libros l ON p.id_libro = l.id_libro GROUP BY l.genero ORDER BY l.genero; Resultado, 3 filas y 3 columnas: divulgación | 3 | 28; novela | 4 | 70; práctico | 2 | 24. El género más prestado es la novela. Comprobación: 3 + 4 + 2 = 9 préstamos y 28 + 70 + 24 = 122 días."
              },
              {
                "pregunta": "La biblioteca tiene 7 socios; el libro más largo tiene 320 páginas y los préstamos suman 122 días. Para una subvención hay que indicar cuántos socios distintos han sacado al menos un libro. Escribe la consulta y da el resultado.",
                "solucion": "SELECT COUNT(DISTINCT id_socio) FROM prestamos; Resultado: 1 fila y 1 columna, con el valor 4 (los socios 1, 2, 3 y 5). Ni las páginas ni los días hacen falta; el número de socios (7) tampoco, aunque permite deducir que 3 no han sacado nada. COUNT(*) daría 9, que son préstamos, no personas."
              },
              {
                "pregunta": "La dirección pide la duración media de los préstamos de Darío Peña (socio 4). ¿Qué devuelve SELECT AVG(dias) FROM prestamos WHERE id_socio = 4; ? ¿Es correcto responder «0 días»?",
                "solucion": "Devuelve 1 fila y 1 columna con NULL. Darío no tiene préstamos: no hay ningún dato del que calcular la media, y el sistema lo indica con NULL, no con 0. Responder «0 días» sería afirmar que sus préstamos duran cero días. Lo que sí se puede afirmar es que su número de préstamos es 0: SELECT COUNT(*) FROM prestamos WHERE id_socio = 4; devuelve 0."
              },
              {
                "pregunta": "Una voluntaria prepara la lista de todos los socios con su número de préstamos y escribe: SELECT s.nombre, COUNT(p.id_prestamo) FROM socios s LEFT JOIN prestamos p ON s.id_socio = p.id_socio GROUP BY s.nombre ORDER BY s.nombre; Obtiene 6 filas. ¿Qué falla? Da su resultado y explica la corrección.",
                "solucion": "Resultado de su consulta: Bruno Gil | 2; Carla Ruiz | 3; Darío Peña | 0; Elsa Mora | 1; Fabio León | 0; Irene Soto | 3. Hay 7 socios y salen 6 filas porque ha agrupado por nombre y las dos Carla Ruiz han caído en el mismo grupo. Corrección: agrupar por la clave primaria, GROUP BY s.id_socio, s.nombre (y mostrar s.id_socio). Así salen 7 filas, con 3 | Carla Ruiz | 3 y 7 | Carla Ruiz | 0 por separado."
              },
              {
                "pregunta": "Se quiere saber qué libros han estado prestados más de 20 días en total. Escribe una consulta que dé el identificador del libro y la suma de días, por orden de identificador, y da el resultado.",
                "solucion": "La condición es sobre la suma del grupo: va en HAVING. SELECT id_libro, SUM(dias) FROM prestamos GROUP BY id_libro HAVING SUM(dias) > 20 ORDER BY id_libro; Resultado, 3 filas y 2 columnas: 10 | 35; 14 | 35; 15 | 21. Libro 10: 14 + 21. Libro 14: 14 + 21. Libro 15: 7 + 14. Los libros 11, 12 y 13 suman 7, 14 y 10 días y no pasan."
              },
              {
                "pregunta": "La biblioteca premia a los socios que acumulan 35 días de préstamo o más. Escribe una consulta que dé nombre y total de días, por orden de identificador de socio, y da el resultado.",
                "solucion": "SELECT s.nombre, SUM(p.dias) FROM prestamos p JOIN socios s ON p.id_socio = s.id_socio GROUP BY s.id_socio, s.nombre HAVING SUM(p.dias) >= 35 ORDER BY s.id_socio; Resultado, 3 filas y 2 columnas: Irene Soto | 35; Bruno Gil | 42; Carla Ruiz | 35. Elsa Mora (10 días) no llega. «35 o más» incluye el 35: por eso >=."
              },
              {
                "pregunta": "Antes de enviar cartas, se quiere comprobar si hay nombres de socio repetidos. Escribe una consulta que dé cada nombre que aparezca más de una vez y cuántas veces aparece. Da el resultado.",
                "solucion": "SELECT nombre, COUNT(*) FROM socios GROUP BY nombre HAVING COUNT(*) > 1; Resultado, 1 fila y 2 columnas: Carla Ruiz | 2. Aquí sí interesa agrupar por nombre, porque la pregunta es precisamente sobre los nombres. El mismo patrón sirve para buscar repeticiones en cualquier columna."
              },
              {
                "pregunta": "Se quiere saber cuántos socios hicieron préstamos en marzo de 2026 y cuántos hizo cada uno. Un compañero duda entre poner la condición de la fecha en WHERE o en HAVING. ¿Dónde va? Escribe la consulta, ordenada por socio, y da el resultado.",
                "solucion": "En WHERE: que un préstamo sea de marzo se comprueba mirando una sola fila, antes de agrupar. SELECT id_socio, COUNT(*) FROM prestamos WHERE fecha >= '2026-03-01' GROUP BY id_socio ORDER BY id_socio; (no hay préstamos posteriores a marzo; si los hubiera, se usaría BETWEEN '2026-03-01' AND '2026-03-31'). Resultado, 4 filas y 2 columnas: 1 | 1; 2 | 1; 3 | 1; 5 | 1. Cuatro socios, con un préstamo cada uno en marzo (los préstamos 9, 8, 6 y 7)."
              }
            ]
          }
        }
      ]
    }
  ],
  "examen": [
    {
      "pregunta": "Hasta ahora el club se refería a cada monitor por su nombre. La secretaria propone identificarlos por el teléfono, «que es único». Con los datos de la tabla monitores, da una razón en contra de cada una de las dos opciones y di qué columna debe identificar a cada monitor y qué dos propiedades la hacen adecuada.",
      "variante": "Aplicación razonada",
      "solucion": "Nombre: puede repetirse; hoy los tres nombres son distintos, pero nada impide que se incorpore otra persona llamada Marcos, y entonces el nombre señalaría a dos filas. Teléfono: no es obligatorio; Marcos no lo tiene (NULL) y una clave no puede faltar; además puede cambiar (el propio enunciado de X04 lo muestra) o compartirse. La columna adecuada es id_monitor, la clave primaria: es única (no se repite en ninguna fila) y obligatoria (nunca falta), y lo seguirá siendo para cualquier monitor futuro porque la asigna el club.\n\n**Criterios de corrección**\n1 punto: razón contra el nombre (puede repetirse; que hoy no se repita no es garantía).\n1 punto: razón contra el teléfono basada en los datos (Marcos no tiene; una clave no puede faltar). Se acepta como complemento, no como sustituto, que puede cambiar.\n1 punto: propone id_monitor y nombra las dos propiedades (única y obligatoria).",
      "leccion": "tablas-filas-columnas-y-clave-primaria"
    },
    {
      "pregunta": "Di, para cada operación por separado y partiendo siempre de los datos originales, si el sistema la acepta o la rechaza, y por qué. Si la acepta, indica cuántas filas tiene después la tabla afectada. (a) INSERT INTO salidas VALUES (8, 9, 1, '2026-05-23', 10); (b) INSERT INTO salidas VALUES (8, 5, NULL, '2026-05-23', NULL); (c) DELETE FROM monitores WHERE id_monitor = 2; (d) DELETE FROM monitores WHERE id_monitor = 3;",
      "variante": "Aplicación razonada",
      "solucion": "(a) Rechazada: id_ruta = 9 no existe en rutas (solo hay rutas 1 a 5); la clave foránea quedaría apuntando a nada. (b) Aceptada: la ruta 5 existe; id_monitor y participantes admiten quedar sin valor, y una clave foránea sin valor no apunta a ninguna fila, así que no hay nada que comprobar. salidas pasa a tener 8 filas. (c) Rechazada: las salidas 2 y 3 tienen id_monitor = 2; borrar a Marcos las dejaría referenciando a un monitor inexistente. (d) Aceptada: ninguna salida tiene id_monitor = 3; monitores queda con 2 filas.\n\n**Criterios de corrección**\n1 punto por apartado: veredicto correcto y razón correcta.\n0,5 puntos si el veredicto es correcto pero la razón falta o es errónea.\nEn (b) y (d) se exige el número de filas resultante (8 y 2) para el punto completo.\nEn (b) se valora que se explique que una clave foránea ausente no se comprueba.",
      "leccion": "claves-foraneas-y-relaciones-entre-tablas"
    },
    {
      "pregunta": "Una familia busca una ruta que no sea de dificultad baja pero que mida menos de 15 km. Escribe una consulta que dé el nombre y los kilómetros de las rutas que le sirven, de la más corta a la más larga, y da el resultado.",
      "variante": "Aplicación razonada",
      "solucion": "SELECT nombre, km FROM rutas WHERE dificultad <> 'baja' AND km < 15 ORDER BY km; Resultado, 2 filas y 2 columnas: Lagunas | 11; Cresta Sur | 14. Hayedo y Mirador se descartan por ser de dificultad baja; Collado Norte, por medir 17 km. Las dos condiciones deben cumplirse a la vez (AND) y el orden pedido es ascendente por km.\n\n**Criterios de corrección**\n1,5 puntos: las dos condiciones correctas y unidas con AND (texto entre comillas simples).\n1 punto: columnas pedidas y orden ascendente por km.\n1,5 puntos: resultado exacto (Lagunas | 11; Cresta Sur | 14), en ese orden.\nUsar OR en lugar de AND: máximo 1 punto en la pregunta.",
      "leccion": "consultar-una-tabla-select-where-y-order-by"
    },
    {
      "pregunta": "Ane cambia de teléfono y el club quiere avisar a los demás monitores. Alguien razona: «hay 3 monitores, uno tiene el 600 111 222, así que los demás son 2», y ejecuta SELECT nombre FROM monitores WHERE telefono <> '600 111 222'; pero solo obtiene una fila. ¿Qué fila obtiene? ¿Por qué falta la otra? Escribe una consulta que devuelva a los dos, por orden alfabético, y da su resultado.",
      "variante": "Aplicación razonada",
      "solucion": "Obtiene una fila: Noa. Falta Marcos porque su teléfono es NULL: la comparación NULL <> '600 111 222' no es verdadera ni falsa, sino desconocida, y solo se devuelven las filas en las que la condición es verdadera. El razonamiento «3 − 1 = 2» da por hecho que todo monitor tiene un teléfono igual o distinto del de Ane. Consulta corregida: SELECT nombre FROM monitores WHERE telefono <> '600 111 222' OR telefono IS NULL ORDER BY nombre; Resultado, 2 filas y 1 columna: Marcos; Noa. (También es válido WHERE id_monitor <> 1, que evita el problema usando la clave.)\n\n**Criterios de corrección**\n1 punto: identifica que la fila obtenida es Noa.\n1,5 puntos: explica que la comparación con un valor ausente no es verdadera ni falsa y que por eso Marcos no pasa el filtro.\n1,5 puntos: consulta corregida (añade el caso ausente o filtra por la clave) y resultado Marcos; Noa.\nEscribir telefono = NULL o telefono <> NULL: 0 puntos en el tercer criterio.",
      "leccion": "consultar-una-tabla-select-where-y-order-by"
    },
    {
      "pregunta": "Para el calendario del club hace falta una lista de todas las salidas con su fecha, el nombre de la ruta y el nombre del monitor, por orden de fecha. La salida del 16 de mayo aún no tiene monitor asignado y debe figurar igualmente. Escribe la consulta y da el resultado. ¿Cuántas filas tendría la lista si esa salida se perdiera por el camino?",
      "variante": "Aplicación razonada",
      "solucion": "SELECT s.fecha, r.nombre, m.nombre FROM salidas s JOIN rutas r ON s.id_ruta = r.id_ruta LEFT JOIN monitores m ON s.id_monitor = m.id_monitor ORDER BY s.fecha; Resultado, 7 filas y 3 columnas: 2026-04-04 | Hayedo | Ane; 2026-04-11 | Cresta Sur | Marcos; 2026-04-18 | Hayedo | Marcos; 2026-04-25 | Lagunas | Ane; 2026-05-02 | Mirador | Ane; 2026-05-09 | Cresta Sur | Ane; 2026-05-16 | Lagunas | NULL. La unión con rutas puede ser normal, porque toda salida tiene ruta; la unión con monitores debe conservar las salidas sin pareja, porque id_monitor puede faltar. Con una unión normal también para monitores, la salida 7 desaparecería y la lista tendría 6 filas.\n\n**Criterios de corrección**\n1,5 puntos: une las tres tablas con las condiciones correctas (clave foránea con su clave primaria).\n1 punto: conserva la salida sin monitor (unión que no descarta las filas sin pareja).\n1 punto: resultado de 7 filas con NULL (o hueco señalado) en el monitor de la última.\n0,5 puntos: indica que sin esa precaución serían 6 filas.",
      "leccion": "combinar-tablas-join"
    },
    {
      "pregunta": "Sin ejecutar nada, calcula cuántas filas tendría cada resultado y justifícalo: (a) todas las combinaciones posibles de una ruta con un monitor; (b) cada salida junto a los datos de su ruta; (c) cada salida que tiene monitor junto a los datos de su monitor; (d) cada ruta junto a los datos de sus salidas, sin perder las rutas en las que no se ha hecho ninguna.",
      "variante": "Aplicación razonada",
      "solucion": "(a) 5 × 3 = 15: en un producto cartesiano se multiplican los números de filas. (b) 7: cada salida tiene obligatoriamente una ruta que existe, y id_ruta es clave primaria en rutas, así que cada salida casa con exactamente una ruta. (c) 6: hay 7 salidas, pero la salida 7 tiene id_monitor NULL y no casa con ningún monitor; 7 − 1 = 6. (d) 8: las 7 filas emparejadas más 1 fila por cada ruta sin salidas; solo Collado Norte (ruta 5) no aparece en salidas, así que 7 + 1 = 8.\n\n**Criterios de corrección**\n1 punto por apartado: número correcto (15, 7, 6, 8) con justificación.\n0,5 puntos si el número es correcto sin justificación.\nEn (c), la justificación debe mencionar la salida sin monitor; en (d), la ruta sin salidas.",
      "leccion": "combinar-tablas-join"
    },
    {
      "pregunta": "La junta quiere dos datos. (a) El nombre de las rutas en las que nunca se ha hecho una salida. (b) Cuántas salidas tiene asignadas cada monitor, con su nombre, incluidos los monitores que no tienen ninguna. Escribe una consulta para cada dato y da los resultados.",
      "variante": "Aplicación razonada",
      "solucion": "(a) SELECT r.nombre FROM rutas r LEFT JOIN salidas s ON r.id_ruta = s.id_ruta WHERE s.id_salida IS NULL; Resultado, 1 fila y 1 columna: Collado Norte. (b) SELECT m.nombre, COUNT(s.id_salida) FROM monitores m LEFT JOIN salidas s ON m.id_monitor = s.id_monitor GROUP BY m.id_monitor, m.nombre ORDER BY m.id_monitor; Resultado, 3 filas y 2 columnas: Ane | 4; Marcos | 2; Noa | 0. En (b) hay que contar una columna de salidas, no filas: con COUNT(*) Noa mostraría 1. Los recuentos suman 6 y no 7 porque la salida 7 no tiene monitor.\n\n**Criterios de corrección**\n(a) 1 punto: consulta que encuentra las filas sin pareja; 0,5 puntos: resultado Collado Norte.\n(b) 1,5 puntos: consulta que conserva a todos los monitores, agrupa y cuenta una columna de salidas; 1 punto: resultado Ane | 4; Marcos | 2; Noa | 0.\n(b) Si Noa aparece con 1 (se contaron filas): máximo 1 punto en el apartado.\n(b) Si Noa no aparece (unión normal): máximo 1 punto en el apartado.",
      "leccion": "resumir-datos-count-sum-avg-group-by-y-having"
    },
    {
      "pregunta": "En la memoria anual, el tesorero escribe: «70 participantes en 7 salidas: media de 10 por salida». La presidenta le pide la media al sistema y obtiene otro número. ¿Qué número obtiene? ¿De dónde sale la diferencia? ¿Cuál de las dos cifras describe mejor la realidad y por qué?",
      "variante": "Aplicación razonada",
      "solucion": "El sistema devuelve 11,67 (exactamente 70 / 6 = 11,666…). SELECT COUNT(*), COUNT(participantes), SUM(participantes), AVG(participantes) FROM salidas; da 7 | 6 | 70 | 11,67. La diferencia está en el divisor: hay 7 salidas, pero solo 6 tienen dato de participantes; la del 16 de mayo lo tiene a NULL porque aún no se ha cerrado la inscripción. La media del sistema divide entre los 6 valores que constan; el tesorero divide entre 7, lo que equivale a suponer que a esa salida irán 0 personas. Describe mejor la realidad 11,67, entendida como «media de las 6 salidas con inscripción cerrada»; lo correcto en la memoria es decir además que hay una salida sin dato.\n\n**Criterios de corrección**\n1 punto: da 11,67 (o 70/6).\n1,5 puntos: explica que la media se calcula con las 6 salidas que tienen dato y que la séptima no lo tiene.\n1 punto: explica que dividir entre 7 equivale a contar la salida sin dato como 0 participantes.\n0,5 puntos: propone comunicar la cifra indicando que falta un dato.",
      "leccion": "resumir-datos-count-sum-avg-group-by-y-having"
    },
    {
      "pregunta": "El club quiere destacar en su web las rutas que han reunido más de 20 participantes en total, sumando todas sus salidas. Escribe una consulta que dé el nombre de esas rutas y su total, y da el resultado. Explica, con sus cifras, por qué no aparecen Mirador, Lagunas ni Collado Norte.",
      "variante": "Aplicación razonada",
      "solucion": "SELECT r.nombre, SUM(s.participantes) FROM salidas s JOIN rutas r ON s.id_ruta = r.id_ruta GROUP BY r.id_ruta, r.nombre HAVING SUM(s.participantes) > 20; Resultado, 1 fila y 2 columnas: Hayedo | 27 (12 + 15). Totales de las demás: Cresta Sur, 6 + 8 = 14; Lagunas, 9 (su segunda salida no tiene dato de participantes y no suma); Mirador, 20. Mirador no aparece porque 20 no es «más de 20». Lagunas, porque su total es 9. Collado Norte, porque no tiene ninguna salida: no forma grupo y ni siquiera llega a evaluarse. La condición es sobre el total de cada ruta, no sobre cada salida, y por eso se aplica después de agrupar.\n\n**Criterios de corrección**\n1 punto: une salidas con rutas y agrupa por ruta.\n1 punto: suma los participantes de cada grupo.\n1 punto: aplica la condición sobre el total después de agrupar (no sobre cada salida).\n1 punto: resultado Hayedo | 27.\n1 punto: explica las tres ausencias con sus cifras (Mirador 20, no supera 20; Lagunas 9; Collado Norte sin salidas). 0,5 puntos si explica solo dos.\nFiltrar salidas con participantes > 20 antes de agrupar (resultado vacío): máximo 2 puntos en la pregunta.",
      "leccion": "resumir-datos-count-sum-avg-group-by-y-having"
    },
    {
      "pregunta": "El club quiere empezar a guardar qué senderistas se apuntan a cada salida. Un senderista puede apuntarse a muchas salidas y en cada salida hay muchos senderistas. De cada senderista solo se guardará el nombre. Diseña las tablas nuevas que hacen falta: para cada una, indica sus columnas, su clave primaria y sus claves foráneas (y a qué tabla apuntan). Explica por qué no basta con añadir una columna a la tabla salidas.",
      "variante": "Aplicación razonada",
      "solucion": "Es una relación de muchos a muchos entre senderistas y salidas: hacen falta dos tablas nuevas. senderistas (id_senderista, nombre), con clave primaria id_senderista y sin claves foráneas. inscripciones (id_inscripcion, id_salida, id_senderista), con clave primaria id_inscripcion y dos claves foráneas obligatorias: id_salida → salidas e id_senderista → senderistas. Cada fila de inscripciones representa «este senderista va a esta salida». En SQL: CREATE TABLE senderistas (id_senderista INTEGER PRIMARY KEY, nombre TEXT NOT NULL); CREATE TABLE inscripciones (id_inscripcion INTEGER PRIMARY KEY, id_salida INTEGER NOT NULL REFERENCES salidas(id_salida), id_senderista INTEGER NOT NULL REFERENCES senderistas(id_senderista)); No basta con añadir una columna id_senderista a salidas porque en una celda cabe un solo valor y cada salida tiene muchos senderistas; tampoco serviría una columna id_salida en senderistas, por la razón simétrica. (También se acepta como clave primaria de inscripciones la pareja id_salida, id_senderista.)\n\n**Criterios de corrección**\n1 punto: tabla de senderistas con clave primaria propia.\n1,5 puntos: tabla intermedia con dos claves foráneas, una hacia salidas y otra hacia senderistas.\n0,5 puntos: clave primaria de la tabla intermedia (identificador propio o pareja de claves foráneas).\n1 punto: explica por qué no sirve una sola columna en salidas (una celda, un valor; cada salida tiene muchos senderistas).\nNo se exige escribir CREATE TABLE.",
      "leccion": "claves-foraneas-y-relaciones-entre-tablas"
    }
  ],
  "fuentes": [
    {
      "title": "PostgreSQL Documentation, §2.2 Concepts",
      "url": "https://www.postgresql.org/docs/current/tutorial-concepts.html"
    },
    {
      "title": "PostgreSQL Documentation, §2.3 Creating a New Table",
      "url": "https://www.postgresql.org/docs/current/tutorial-table.html"
    },
    {
      "title": "PostgreSQL Documentation, §2.5 Querying a Table",
      "url": "https://www.postgresql.org/docs/current/tutorial-select.html"
    },
    {
      "title": "PostgreSQL Documentation, §2.6 Joins Between Tables",
      "url": "https://www.postgresql.org/docs/current/tutorial-join.html"
    },
    {
      "title": "PostgreSQL Documentation, §2.7 Aggregate Functions",
      "url": "https://www.postgresql.org/docs/current/tutorial-agg.html"
    },
    {
      "title": "PostgreSQL Documentation, §3.3 Foreign Keys",
      "url": "https://www.postgresql.org/docs/current/tutorial-fk.html"
    },
    {
      "title": "PostgreSQL Documentation, §5.5 Constraints",
      "url": "https://www.postgresql.org/docs/current/ddl-constraints.html"
    },
    {
      "title": "PostgreSQL Documentation, §7.2 Table Expressions",
      "url": "https://www.postgresql.org/docs/current/queries-table-expressions.html"
    },
    {
      "title": "PostgreSQL Documentation, §7.5 Sorting Rows (ORDER BY)",
      "url": "https://www.postgresql.org/docs/current/queries-order.html"
    },
    {
      "title": "PostgreSQL Documentation, §9.2 Comparison Functions and Operators",
      "url": "https://www.postgresql.org/docs/current/functions-comparison.html"
    },
    {
      "title": "PostgreSQL Documentation, Appendix M. Glossary",
      "url": "https://www.postgresql.org/docs/current/glossary.html"
    },
    {
      "title": "PostgreSQL Documentation, PREPARE",
      "url": "https://www.postgresql.org/docs/current/sql-prepare.html"
    },
    {
      "title": "SQLite Foreign Key Support",
      "url": "https://www.sqlite.org/foreignkeys.html"
    },
    {
      "title": "NULL Handling in SQLite",
      "url": "https://www.sqlite.org/nulls.html"
    },
    {
      "title": "SQLite: CREATE TABLE",
      "url": "https://www.sqlite.org/lang_createtable.html"
    },
    {
      "title": "SQLite: Built-in Aggregate Functions",
      "url": "https://www.sqlite.org/lang_aggfunc.html"
    },
    {
      "title": "SQLite: SELECT",
      "url": "https://www.sqlite.org/lang_select.html"
    },
    {
      "title": "SQLite C Interface: Binding Values To Prepared Statements",
      "url": "https://www.sqlite.org/c3ref/bind_blob.html"
    },
    {
      "title": "CS2023: Knowledge Areas y página del área Data Management (DM)",
      "url": "https://csed.acm.org/knowledge-areas/"
    },
    {
      "title": "Database Design – 2nd Edition (portada del libro)",
      "url": "https://opentextbc.ca/dbdesign01/"
    },
    {
      "title": "SQL Injection Prevention Cheat Sheet",
      "url": "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html"
    }
  ],
  "tablasDeTrabajo": [
    {
      "nombre": "socios",
      "columnas": [
        "id_socio (PK)",
        "nombre",
        "barrio",
        "anio_alta"
      ],
      "filas": [
        [
          1,
          "Irene Soto",
          "Norte",
          2021
        ],
        [
          2,
          "Bruno Gil",
          "Sur",
          2022
        ],
        [
          3,
          "Carla Ruiz",
          "Norte",
          2022
        ],
        [
          4,
          "Darío Peña",
          "Este",
          2023
        ],
        [
          5,
          "Elsa Mora",
          "Sur",
          2023
        ],
        [
          6,
          "Fabio León",
          null,
          2024
        ],
        [
          7,
          "Carla Ruiz",
          "Sur",
          2024
        ]
      ]
    },
    {
      "nombre": "libros",
      "columnas": [
        "id_libro (PK)",
        "titulo",
        "genero",
        "anio",
        "paginas"
      ],
      "filas": [
        [
          10,
          "El faro de cristal",
          "novela",
          2015,
          320
        ],
        [
          11,
          "Mapas del cielo",
          "divulgación",
          2019,
          210
        ],
        [
          12,
          "La huerta en casa",
          "práctico",
          2021,
          150
        ],
        [
          13,
          "Rutas de montaña",
          "práctico",
          2018,
          180
        ],
        [
          14,
          "El último tranvía",
          "novela",
          2020,
          280
        ],
        [
          15,
          "Números curiosos",
          "divulgación",
          2022,
          240
        ],
        [
          16,
          "Cuentos del puerto",
          "novela",
          2012,
          190
        ]
      ]
    },
    {
      "nombre": "prestamos",
      "columnas": [
        "id_prestamo (PK)",
        "id_socio (FK → socios)",
        "id_libro (FK → libros)",
        "fecha",
        "dias"
      ],
      "filas": [
        [
          1,
          1,
          10,
          "2026-01-08",
          14
        ],
        [
          2,
          1,
          11,
          "2026-01-20",
          7
        ],
        [
          3,
          2,
          10,
          "2026-02-03",
          21
        ],
        [
          4,
          3,
          12,
          "2026-02-10",
          14
        ],
        [
          5,
          3,
          14,
          "2026-02-10",
          14
        ],
        [
          6,
          3,
          15,
          "2026-03-02",
          7
        ],
        [
          7,
          5,
          13,
          "2026-03-05",
          10
        ],
        [
          8,
          2,
          14,
          "2026-03-12",
          21
        ],
        [
          9,
          1,
          15,
          "2026-03-15",
          14
        ]
      ]
    }
  ],
  "tablasDeExamen": [
    {
      "nombre": "rutas",
      "columnas": [
        "id_ruta (PK)",
        "nombre",
        "km",
        "dificultad"
      ],
      "filas": [
        [
          1,
          "Hayedo",
          8,
          "baja"
        ],
        [
          2,
          "Cresta Sur",
          14,
          "alta"
        ],
        [
          3,
          "Lagunas",
          11,
          "media"
        ],
        [
          4,
          "Mirador",
          5,
          "baja"
        ],
        [
          5,
          "Collado Norte",
          17,
          "alta"
        ]
      ]
    },
    {
      "nombre": "monitores",
      "columnas": [
        "id_monitor (PK)",
        "nombre",
        "telefono (opcional)"
      ],
      "filas": [
        [
          1,
          "Ane",
          "600 111 222"
        ],
        [
          2,
          "Marcos",
          null
        ],
        [
          3,
          "Noa",
          "600 333 444"
        ]
      ]
    },
    {
      "nombre": "salidas",
      "columnas": [
        "id_salida (PK)",
        "id_ruta (FK, obligatorio)",
        "id_monitor (FK, opcional)",
        "fecha",
        "participantes (opcional)"
      ],
      "filas": [
        [
          1,
          1,
          1,
          "2026-04-04",
          12
        ],
        [
          2,
          2,
          2,
          "2026-04-11",
          6
        ],
        [
          3,
          1,
          2,
          "2026-04-18",
          15
        ],
        [
          4,
          3,
          1,
          "2026-04-25",
          9
        ],
        [
          5,
          4,
          1,
          "2026-05-02",
          20
        ],
        [
          6,
          2,
          1,
          "2026-05-09",
          8
        ],
        [
          7,
          3,
          null,
          "2026-05-16",
          null
        ]
      ]
    }
  ]
};
