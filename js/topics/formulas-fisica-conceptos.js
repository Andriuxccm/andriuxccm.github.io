export const formulasFisicaConceptos = {
  "magnetohidrodinamica": [
    {
      "nombre": "Transporte y difusión del campo magnético",
      "formula": "\\mathrm{Rm}=\\frac{UL}{\\eta_\\mathrm{m}}",
      "simbolos": "Rm es el número de Reynolds magnético, sin unidades. U mide la rapidez del fluido en m/s, L la longitud de la estructura en m y ηₘ la difusividad magnética en m²/s.",
      "condiciones": "Compara transporte y difusión en un fluido conductor descrito por la magnetohidrodinámica, con difusividad aproximadamente uniforme en la escala elegida.",
      "ejemplo": "Con U=4 m/s, L=6 m y ηₘ=3 m²/s, el transporte tarda 6/4=1,5 s. La difusión tarda 6²/3=12 s. El cociente 12/1,5=8 coincide con Rm=4×6/3=8."
    }
  ],
  "optica-no-lineal": [
    {
      "nombre": "Frecuencia de la luz generada al mezclar dos ondas",
      "formula": "\\nu_3=\\nu_1+\\nu_2",
      "simbolos": "ν₁ y ν₂ son las frecuencias de las ondas de entrada. ν₃ es la frecuencia de la nueva onda. Las tres se miden en hercios (Hz) o en un mismo múltiplo como el terahercio (THz).",
      "condiciones": "Se aplica al proceso de suma de frecuencias en un medio óptico no lineal. La igualdad expresa conservación de energía. La eficiencia también depende de la respuesta del material y del ajuste de fase.",
      "ejemplo": "Al mezclar 190 THz con 240 THz, cada fotón de salida recibe la suma de las energías de los dos fotones iniciales. La frecuencia generada es 190+240=430 THz."
    }
  ],
  "acustica-arquitectonica": [
    {
      "nombre": "Tiempo de reverberación de Sabine",
      "formula": "T_{60}\\approx 0.161\\,\\frac{V}{A},\\qquad A=\\sum_i \\alpha_i S_i",
      "simbolos": "T₆₀ es el tiempo en segundos que tarda el nivel sonoro en caer 60 dB. V es el volumen en m³. Para cada superficie i, Sᵢ es su área en m² y αᵢ la fracción de energía absorbida, sin unidades. A se mide en m² de absorción equivalente. El factor 0,161 tiene unidades de s/m.",
      "condiciones": "Es una aproximación para un campo sonoro bien mezclado, absorción media baja y pérdidas en el aire pequeñas. Usa los coeficientes de absorción a la frecuencia estudiada.",
      "ejemplo": "Una sala de 300 m³ tiene 200 m² de superficie con α=0,10 y 100 m² con α=0,20. A=20+20=40 m². Tras apagar la fuente, la caída de 60 dB tarda aproximadamente 0,161×300/40=1,21 s."
    }
  ],
  "teoria-elasticidad": [
    {
      "nombre": "Ley de Hooke en una barra a tracción",
      "formula": "\\sigma=E\\varepsilon,\\qquad \\sigma=\\frac{F}{A},\\quad \\varepsilon=\\frac{\\Delta L}{L_0}",
      "simbolos": "σ es la tensión normal en pascales (Pa), E el módulo de Young en Pa y ε la deformación longitudinal sin unidades. F es la fuerza axial en newtons, A la sección inicial en m², ΔL el alargamiento y L₀ la longitud inicial, ambos en m.",
      "condiciones": "La barra es homogénea, la tracción es uniaxial y la deformación es pequeña y elástica. Mide lejos de los puntos de agarre.",
      "ejemplo": "Con F=40 N y A=4 mm²=0,000004 m², la tensión es 10 MPa. Si E=50 GPa, la deformación es 10/50 000=0,0002. Una barra de 1 m se alarga 0,2 mm."
    }
  ],
  "dinamica-geofluidos": [
    {
      "nombre": "Número de Rossby",
      "formula": "\\mathrm{Ro}=\\frac{U}{\\lvert f\\rvert L}",
      "simbolos": "Ro es el número de Rossby, sin unidades. U es la rapidez horizontal característica en m/s, L es la escala horizontal en m y f es el parámetro de Coriolis local, en s⁻¹. Las barras indican su magnitud.",
      "condiciones": "Compara inercia y rotación a escala regional, donde f es aproximadamente constante y distinto de cero. Un Ro pequeño favorece un papel importante de la rotación.",
      "ejemplo": "Una corriente de 0,5 m/s varía en 50 km, con un parámetro de Coriolis de magnitud 0,0001 s⁻¹. Convierte 50 km en 50 000 m. Calcula 0,0001×50 000=5 m/s y divide 0,5/5=0,1."
    }
  ],
  "eter-interferometria": [
    {
      "nombre": "Contar franjas por un cambio de camino óptico",
      "formula": "N=\\frac{\\lvert\\Delta d_{\\rm opt}\\rvert}{\\lambda_0}",
      "simbolos": "N es el desplazamiento del patrón medido en franjas, sin unidades. Δdₒₚₜ es el cambio de la diferencia de caminos ópticos entre los brazos y λ₀ la longitud de onda de la luz en el vacío. Usa la misma unidad de longitud en ambos.",
      "condiciones": "Se usa con luz coherente casi monocromática y sin cambios adicionales de fase al reflejarse. La diferencia de caminos ya debe incluir las idas y vueltas.",
      "ejemplo": "En aire con índice aproximadamente uno, desplazar un espejo 150 nm alarga 300 nm la ida y vuelta por ese brazo. Con λ₀=600 nm, el patrón se corre 300/600=0,5 franjas."
    }
  ],
  "teoria-calorico": [
    {
      "nombre": "Balance al mezclar dos masas de agua",
      "formula": "T_f=\\frac{m_1T_1+m_2T_2}{m_1+m_2}",
      "simbolos": "m₁ y m₂ son las dos masas de agua, expresadas en la misma unidad. T₁ y T₂ son sus temperaturas iniciales. Tf es la temperatura final común. Usa °C en todas las temperaturas o K en todas.",
      "condiciones": "Ambas porciones siguen líquidas, con igual calor específico aproximadamente constante. Se desprecian el intercambio con el exterior y la energía absorbida por el recipiente. El balance se explica por conservación de la energía.",
      "ejemplo": "Si 0,3 kg a 20 °C se mezclan con 0,1 kg a 60 °C, el numerador es 0,3×20+0,1×60=12. Al dividir por 0,4 kg se obtienen 30 °C, más cerca de la temperatura de la masa mayor."
    }
  ],
  "modelo-drude": [
    {
      "nombre": "Conductividad eléctrica de Drude",
      "formula": "\\sigma=\\frac{nq^2\\tau}{m}",
      "simbolos": "σ es la conductividad en siemens por metro (S/m), n el número de portadores por m³, q la carga de uno en culombios, τ el tiempo de relajación del momento en s y m la masa del portador en kg.",
      "condiciones": "El modelo supone portadores equivalentes y una respuesta lineal a un campo constante, con un único tiempo medio de relajación.",
      "ejemplo": "Con n=10²⁸ m⁻³, carga de magnitud 1,6×10⁻¹⁹ C, τ=10⁻¹⁴ s y m=9,1×10⁻³¹ kg, el numerador es 2,56×10⁻²⁴ en unidades SI. Al dividir por la masa se obtiene aproximadamente 2,8×10⁶ S/m."
    }
  ],
  "modelo-debye": [
    {
      "nombre": "Capacidad calorífica vibracional a baja temperatura",
      "formula": "C_{V,\\mathrm{vib}}\\approx\\beta T^3",
      "simbolos": "Cᵥ,ᵥᵢᵦ indica la capacidad calorífica vibracional de la muestra a volumen constante, en julios por kelvin (J/K). T es la temperatura absoluta en K. Para toda la muestra, β se mide en J/K⁴.",
      "condiciones": "Se aplica al régimen de Debye de un sólido tridimensional con temperatura muy inferior a la temperatura de Debye. Si el material tiene portadores móviles, su contribución electrónica se cuenta aparte.",
      "ejemplo": "Para β=0,2 mJ/K⁴ y T=3 K, calcula primero 3³=27. La capacidad calorífica vibracional vale aproximadamente 0,2×27=5,4 mJ/K."
    }
  ],
  "dinamica-radiativa": [
    {
      "nombre": "Luz que sale de una capa emisora y absorbente",
      "formula": "I_{\\rm sal}=I_{\\rm ent}e^{-\\tau}+S(1-e^{-\\tau})",
      "simbolos": "Las intensidades específicas de entrada y salida se indican con I y su subíndice. S es la función fuente. Las tres se miden, por ejemplo, en W/(m²·sr·Hz). τ es la profundidad óptica, sin unidades. e es la base de la exponencial.",
      "condiciones": "Sigue una dirección y una frecuencia fijas en una capa con función fuente constante y absorción positiva. La exponencial de −τ es la fracción transmitida del haz de entrada.",
      "ejemplo": "Si entra una intensidad de 10 unidades, la función fuente vale 6 unidades y la capa transmite una cuarta parte, llegan 10/4=2,5 del fondo y 6×3/4=4,5 de la propia capa. En total salen 7 unidades."
    }
  ],
  "optica-anisotropa": [
    {
      "nombre": "Desfase entre los ejes de una lámina",
      "formula": "\\lvert\\Delta\\phi\\rvert=\\frac{2\\pi\\,\\lvert\\Delta n\\rvert\\,d}{\\lambda_0}",
      "simbolos": "Δφ es la diferencia de fase en radianes. Δn es la diferencia entre los índices de refracción de los dos modos, sin unidades. d es el espesor de la lámina y λ₀ la longitud de onda en el vacío, en las mismas unidades. π es la constante pi.",
      "condiciones": "Supone incidencia normal, índices uniformes y dos polarizaciones propias que se propagan a lo largo del mismo espesor. La fórmula da la magnitud del desfase acumulado.",
      "ejemplo": "Con d=25 µm, una diferencia de índices de 0,006 y λ₀=0,60 µm, la diferencia de camino es 0,15 µm. Es un cuarto de longitud de onda, así que el desfase vale 2π/4=π/2 radianes."
    }
  ],
  "superfluidez": [
    {
      "nombre": "Corriente de masa de dos componentes",
      "formula": "j=\\rho_\\mathrm{n}v_\\mathrm{n}+\\rho_\\mathrm{s}v_\\mathrm{s}",
      "simbolos": "j es la corriente de masa por unidad de área en kg/(m²·s). ρₙ y ρₛ son las densidades normal y superfluida en kg/m³. vₙ y vₛ son sus velocidades proyectadas sobre el eje del canal, en m/s.",
      "condiciones": "Se usa en la descripción de dos fluidos del helio-4 líquido por debajo de su transición superfluida. Elige un mismo sentido positivo para las dos velocidades.",
      "ejemplo": "Si ρₙ=30 kg/m³ y vₙ=+0,4 m/s, la corriente normal vale +12 kg/(m²·s). Para que j sea cero con ρₛ=120 kg/m³, hace falta vₛ=−12/120=−0,1 m/s."
    }
  ],
  "fisica-de-polimeros": [
    {
      "nombre": "Tamaño de una cadena ideal",
      "formula": "\\sqrt{\\langle R^2\\rangle}=b\\sqrt{N}",
      "simbolos": "R es la distancia en línea recta entre los extremos. Los signos ⟨ ⟩ indican el promedio sobre las conformaciones. N es el número de segmentos y b su longitud. El resultado tiene las mismas unidades que b.",
      "condiciones": "La cadena tiene segmentos de igual longitud con orientaciones independientes e isótropas. Se desprecian la exclusión de volumen y las interacciones que favorecen configuraciones particulares.",
      "ejemplo": "Una cadena de 144 segmentos de 0,5 nm mide 72 nm al recorrer su contorno. Para hallar la raíz del promedio de R², toma la raíz de 144 y multiplica por 0,5. El tamaño típico es 6 nm."
    }
  ],
  "movimiento-browniano-langevin": [
    {
      "nombre": "Desplazamiento cuadrático medio en un eje",
      "formula": "\\langle[x(t)-x(0)]^2\\rangle=2Dt",
      "simbolos": "x(t) y x(0) son las posiciones final e inicial en un eje, en metros. t es el tiempo transcurrido en s y D el coeficiente de difusión en m²/s. Los signos ⟨ ⟩ indican el promedio de los cuadrados de los desplazamientos.",
      "condiciones": "Usa el régimen difusivo, a tiempos largos frente a la relajación de la velocidad, sin deriva apreciable ni confinamiento en el intervalo considerado. La igualdad describe una dimensión.",
      "ejemplo": "Con D=0,6 µm²/s y t=5 s, el promedio de los cuadrados es 2×0,6×5=6 µm². Su raíz da una distancia típica de aproximadamente 2,45 µm, aunque el desplazamiento medio sea cero."
    }
  ],
  "medios-porosos": [
    {
      "nombre": "Caudal y diferencia de carga hidráulica",
      "formula": "Q=KA\\,\\frac{H_\\mathrm{ent}-H_\\mathrm{sal}}{L}",
      "simbolos": "Q es el caudal en m³/s, positivo hacia la salida. K es la conductividad hidráulica en m/s y A la sección total en m². Las cargas hidráulicas H en los extremos y la longitud L se miden en metros.",
      "condiciones": "Esta forma de la ley de Darcy supone un material saturado de conductividad uniforme, sección constante y flujo estacionario unidimensional en régimen laminar.",
      "ejemplo": "En 5 m de material, la carga baja de 3,5 a 3,0 m. Con K=0,002 m/s y A=0,4 m², la pendiente vale 0,5/5=0,1. El caudal resulta 0,002×0,4×0,1=0,00008 m³/s, equivalentes a 0,08 litros por segundo."
    }
  ],
  "mecanica-analitica": [
    {
      "nombre": "Lagrangiano de una masa sujeta a un muelle",
      "formula": "L=\\frac12m\\dot x^2-\\frac12kx^2",
      "simbolos": "L es el lagrangiano en julios (J), m la masa en kg, x el desplazamiento desde el equilibrio en m y ẋ la velocidad en m/s. k es la rigidez en N/m.",
      "condiciones": "Movimiento en una dimensión con muelle ideal, coordenada medida desde el equilibrio y elección de energía potencial cero en x=0.",
      "ejemplo": "Para m=1 kg, velocidad de 2 m/s, k=8 N/m y x=0,5 m, la energía cinética vale 2 J y la potencial vale 1 J. El lagrangiano vale 2−1=1 J."
    }
  ],
  "campos-electromagneticos": [
    {
      "nombre": "Inducción en una bobina",
      "formula": "\\mathcal E=-N\\frac{d\\Phi_B}{dt}",
      "simbolos": "ℰ es la fuerza electromotriz, en voltios. N es el número de vueltas. Φᴮ es el flujo del campo magnético a través de una vuelta en webers, y t es el tiempo en segundos. La derivada mide el ritmo de cambio de ese flujo.",
      "condiciones": "Se supone que cada vuelta enlaza el mismo flujo. Escoge el sentido de recorrido y la normal con la regla de la mano derecha. El signo expresa la oposición al cambio del flujo.",
      "ejemplo": "Para 20 vueltas, el flujo por vuelta aumenta uniformemente de 1 a 4 mWb en 0,1 s. El cambio por segundo es 0,003/0,1=0,03 Wb/s. La tensión inducida en el sentido elegido es −20×0,03=−0,6 V."
    }
  ],
  "geofisica": [
    {
      "nombre": "Profundidad de una interfaz por eco sísmico",
      "formula": "d=\\frac{vt}{2}",
      "simbolos": "d es la profundidad en m, v la rapidez de la onda en la capa en m/s y t el tiempo total de ida y vuelta en s.",
      "condiciones": "Onda que incide verticalmente en una interfaz horizontal. Se supone rapidez uniforme y emisión y registro en el mismo punto de la superficie.",
      "ejemplo": "Si un eco llega tras 0,8 s y la onda viaja a 2500 m/s, ha recorrido 2000 m en total. La mitad, 1000 m, es la profundidad de la interfaz."
    }
  ],
  "materia-blanda": [
    {
      "nombre": "Presión capilar de una gota esférica",
      "formula": "\\Delta p=\\frac{2\\gamma}{R}",
      "simbolos": "Δp es la presión interior menos la exterior, en pascales. γ es la tensión superficial en N/m y R es el radio de curvatura en m.",
      "condiciones": "Para una gota esférica con una sola interfaz de tensión superficial uniforme, en equilibrio. Una película de jabón tiene dos caras y exige contar ambas.",
      "ejemplo": "Con γ=0,03 N/m y una gota de radio 2 mm, convierte el radio a 0,002 m. La presión interior excede a la exterior en 2×0,03/0,002=30 Pa."
    }
  ],
  "instrumentacion-metrologia": [
    {
      "nombre": "Incertidumbre estándar de una diferencia",
      "formula": "u(x-y)=\\sqrt{u_x^2+u_y^2}",
      "simbolos": "x e y son dos mediciones de la misma magnitud. uₓ y uᵧ son sus incertidumbres estándar. La incertidumbre del resultado se expresa en las unidades de las medidas.",
      "condiciones": "Válida cuando los errores no están correlacionados. Una calibración compartida puede introducir correlación y exigir un término adicional.",
      "ejemplo": "Dos longitudes tienen incertidumbres estándar de 6 mm y 8 mm. La suma de sus varianzas es 36+64=100 mm². La incertidumbre de la diferencia es 10 mm."
    }
  ],
  "fisica-computacional": [
    {
      "nombre": "Orden observado de convergencia",
      "formula": "p\\approx\\frac{\\ln(E_h/E_{h/2})}{\\ln 2}",
      "simbolos": "p es el orden de convergencia, sin unidades. h es el paso de la malla o del tiempo. Eₕ y Eₕ/₂ representan las magnitudes de los errores con paso h y con paso h/2. Usa la misma unidad para ambos. ln es el logaritmo natural.",
      "condiciones": "Compara con una solución de referencia. Los errores deben ser positivos y estar en el régimen donde domina un término proporcional a h elevado a p.",
      "ejemplo": "Con un paso de 0,2 s se observa un error de 0,12 m. Con 0,1 s el error baja a 0,03 m. La razón de errores es 4 y ln(4)/ln(2)=2. El orden observado es dos."
    }
  ],
  "sistemas-complejos": [
    {
      "nombre": "Tamaño esperado de una generación",
      "formula": "\\mathbb{E}[Z_n]=Z_0R^n",
      "simbolos": "Z₀ es el número inicial de elementos activos. Zₙ es el número en la generación n. R es el número medio de sucesores por elemento activo y E indica que se calcula el valor esperado de la cantidad entre corchetes. Son recuentos sin unidad física.",
      "condiciones": "Modelo de ramificación con media R constante, sin solapes entre descendientes ni agotamiento de elementos disponibles. El promedio puede ser decimal.",
      "ejemplo": "Si comienzan 8 nodos y cada uno activa 1,5 en promedio, la primera generación tiene media 8×1,5=12 y la segunda 12×1,5=18 nodos."
    }
  ],
  "fisica-atomica-molecular": [
    {
      "nombre": "Niveles de rotación de una molécula",
      "formula": "E_J=BJ(J+1),\\qquad B=\\frac{\\hbar^2}{2I}",
      "simbolos": "Eⱼ es la energía del nivel y B la constante rotacional en unidades de energía. J es un entero no negativo. ℏ es la constante reducida de Planck en J·s e I el momento de inercia en kg·m². Con estas unidades, B sale en julios.",
      "condiciones": "Modelo de rotor rígido lineal, con momento de inercia fijo. Se omiten deformación centrífuga y acoplamientos con otros movimientos.",
      "ejemplo": "Con B=0,6 meV, el nivel J=1 tiene energía 0,6×1×2=1,2 meV y el nivel J=2 tiene 0,6×2×3=3,6 meV. Para pasar del primero al segundo se absorben 2,4 meV."
    }
  ],
  "materia-condensada": [
    {
      "nombre": "Ley de Bragg para planos cristalinos",
      "formula": "2d\\sin\\theta=n\\lambda",
      "simbolos": "d es la separación de planos en m o nm. θ es el ángulo entre el haz y los planos. n es el orden de reflexión, un entero positivo. λ es la longitud de onda en la misma unidad que d.",
      "condiciones": "Máximo de interferencia constructiva en una familia de planos periódicos, con dispersión elástica. En algunos instrumentos se lee el ángulo entre los haces, que es 2θ.",
      "ejemplo": "Con λ=0,12 nm y primer orden a θ=30°, el seno vale 0,5. Despejando, d=0,12/(2×0,5)=0,12 nm."
    }
  ],
  "biofisica-medicion": [
    {
      "nombre": "Momento de una fuerza sobre una palanca",
      "formula": "\\lvert M\\rvert=F d_\\perp",
      "simbolos": "M es el momento de la fuerza alrededor del eje en N·m. F es la magnitud de la fuerza en newtons y d⊥ la distancia perpendicular desde el eje a su línea de acción en metros.",
      "condiciones": "Para una palanca que gira alrededor de un eje fijo con fuerzas en un plano perpendicular a él. El sentido del giro determina el signo al sumar momentos.",
      "ejemplo": "Una pesa de 20 N cuya línea de acción pasa a 0,15 m del eje ejerce 3 N·m. Para equilibrarla con un brazo perpendicular de 0,05 m se necesitan 3/0,05=60 N en el sentido opuesto de giro."
    }
  ],
  "optica-cuantica": [
    {
      "nombre": "Coincidencias normalizadas a retardo cero",
      "formula": "g^{(2)}(0)\\simeq\\frac{P(AB)}{P(A)P(B)}",
      "simbolos": "P(A) y P(B) son las probabilidades de clic de cada detector por ventana. P(AB) es la probabilidad de dos clics en la misma ventana. g de segundo orden es una correlación sin unidades.",
      "condiciones": "Estimación con divisor de haz y dos detectores, iguales ventanas temporales y baja ocupación. Coincidencias accidentales, ruido y tiempo muerto pueden alterar la medición.",
      "ejemplo": "En 1000 ventanas se registran 100 clics en A, 80 en B y 4 coincidencias. Las probabilidades son 0,1, 0,08 y 0,004. El cociente 0,004/(0,1×0,08)=0,5."
    }
  ],
  "astroparticulas": [
    {
      "nombre": "Flujo diferencial medio por intervalo",
      "formula": "\\overline{J}=\\frac{N}{\\mathcal{X}\\,\\Delta E}",
      "simbolos": "J es el flujo diferencial medio, por ejemplo en partículas/(m²·s·sr·GeV). N es el recuento en el intervalo tras corregir el fondo. X es la exposición efectiva en m²·s·sr y ΔE la anchura del intervalo en GeV.",
      "condiciones": "Aproximación para un intervalo donde la exposición es casi constante o se ha calculado una exposición media apropiada. La exposición incluye el área, el tiempo, el ángulo sólido y la eficiencia pertinente.",
      "ejemplo": "Con 120 sucesos netos en un intervalo de 4 GeV y exposición de 10 m²·s·sr, divide primero 120/10=12 y luego 12/4=3 partículas/(m²·s·sr·GeV)."
    }
  ],
  "relatividad-numerica": [
    {
      "nombre": "Distancia que recorre la señal en un paso de malla",
      "formula": "C=\\frac{\\lvert a\\rvert\\Delta t}{\\Delta x}",
      "simbolos": "C es el número de Courant, sin unidades. a es la velocidad de propagación en unidades de longitud por tiempo, Δt el paso temporal y Δx la separación de puntos de la malla.",
      "condiciones": "En un modelo de advección compara la distancia de propagación con una celda. El límite de estabilidad depende del método numérico y de sus velocidades características.",
      "ejemplo": "Con rapidez de 3 unidades por segundo, celdas de 0,6 unidades y paso de 0,1 s, la señal recorre 0,3 unidades. C=0,3/0,6=0,5, es decir, media celda por paso."
    }
  ],
  "fenomenos-criticos": [
    {
      "nombre": "Crecimiento de la longitud de correlación",
      "formula": "\\xi\\simeq \\xi_0\\lvert t\\rvert^{-\\nu},\\qquad t=\\frac{T-T_c}{T_c}",
      "simbolos": "ξ es la longitud de correlación, ξ₀ una escala de longitud y ν un exponente positivo sin unidades. T es la temperatura y T꜀ la temperatura crítica, ambas en kelvin. t es la temperatura reducida, sin unidades.",
      "condiciones": "Aproximación cerca de una transición continua y dentro del régimen de escala. En una muestra finita, la ley deja de describir un crecimiento sin límite al acercarse ξ al tamaño de la muestra.",
      "ejemplo": "Con ξ₀=0,8 nm y ν=1, si T=303 K y T꜀=300 K, t=3/300=0,01. La longitud de correlación estimada es 0,8/0,01=80 nm."
    }
  ],
  "astronomia-observacional": [
    {
      "nombre": "Distancia a partir del paralaje anual",
      "formula": "d_{\\rm pc}=\\frac{1}{p_{\\rm arcsec}}",
      "simbolos": "d es la distancia en pársecs (pc) y p el ángulo de paralaje anual en segundos de arco. El paralaje es la semiamplitud del desplazamiento aparente al observar desde la órbita terrestre.",
      "condiciones": "Relación astronómica de ángulo pequeño, útil cuando la medición del paralaje es positiva y su incertidumbre relativa es pequeña. Usa el paralaje, no el recorrido angular completo entre extremos.",
      "ejemplo": "Un desplazamiento angular total de 0,08 segundos de arco entre extremos da un paralaje de 0,04 segundos de arco. La distancia estimada es 1/0,04=25 pc."
    }
  ],
  "fotonica-guiada": [
    {
      "nombre": "Potencia después de una guía con pérdidas",
      "formula": "P_{\\rm sal}=P_{\\rm ent}10^{-\\alpha L/10}",
      "simbolos": "P de entrada y P de salida son potencias en W o mW. α es la atenuación de potencia en decibelios por unidad de longitud, por ejemplo dB/km. L es la longitud en la unidad correspondiente, en ese caso km.",
      "condiciones": "Atenuación uniforme a la longitud de onda de interés, sin ganancia. Añade pérdidas de conexiones por separado si no están incluidas en α.",
      "ejemplo": "Una guía de 2 km con α=5 dB/km acumula 10 dB de pérdida. El factor de potencia es 10⁻¹=0,1. De los 4 mW que entran llegan 0,4 mW."
    }
  ]
};
